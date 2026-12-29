#!/usr/bin/env bash
# Prova o .devcontainer/setup-git-signing.sh com um agente SSH e chaves
# descartáveis, num HOME temporário: o ambiente de quem roda não é tocado.
set -euo pipefail

setup="$(cd "$(dirname "$0")/.." && pwd)/.devcontainer/setup-git-signing.sh"
work="$(mktemp -d)"
trap 'ssh-agent -k >/dev/null 2>&1 || true; rm -rf "$work"' EXIT

unset SSH_AUTH_SOCK SSH_AGENT_PID
eval "$(ssh-agent -s)" >/dev/null
ssh-keygen -q -t ed25519 -N '' -C first -f "$work/first"
ssh-keygen -q -t ed25519 -N '' -C second -f "$work/second"

new_home() {
  export HOME="$work/home-$1"
  export GIT_CONFIG_GLOBAL="$HOME/.gitconfig"
  mkdir -p "$HOME"
  git config --global user.name Test
  git config --global user.email test@example.com
}
missing_path() {
  git config --global gpg.format ssh
  git config --global commit.gpgsign true
  git config --global user.signingkey /home/nobody-here/.ssh/id_ed25519.pub
}
key() { git config --global user.signingkey || true; }
ok() { echo "ok   - $1"; }
fail() {
  echo "FAIL - $1" >&2
  exit 1
}

new_home unconfigured
bash "$setup" >/dev/null
if [[ -n "$(key)" ]]; then fail "no signing configured is left alone"; fi
ok "no signing configured is left alone"

new_home existing
missing_path
git config --global user.signingkey "$work/first.pub"
bash "$setup" >/dev/null
if [[ "$(key)" != "$work/first.pub" ]]; then fail "a key file that exists is kept"; fi
ok "a key file that exists is kept"

new_home empty-agent
missing_path
bash "$setup" 2>/dev/null
if [[ "$(key)" == key::* ]]; then fail "an empty agent changes nothing"; fi
ok "an empty agent changes nothing"

ssh-add -q "$work/first"
new_home signs
missing_path
git init -q --template= "$work/repo"
if git -C "$work/repo" commit -q --allow-empty -m before 2>/dev/null; then
  fail "the problem exists before the setup"
fi
ok "the problem exists before the setup"
bash "$setup" >/dev/null
git -C "$work/repo" commit -q --allow-empty -m after
git -C "$work/repo" verify-commit HEAD 2>/dev/null || fail "commit is signed and verified"
ok "commit is signed and verified"

ssh-add -q "$work/second"
new_home two-keys
missing_path
bash "$setup" 2>/dev/null
if [[ "$(key)" == key::* ]]; then fail "two keys are never guessed between"; fi
ok "two keys are never guessed between"
