#!/usr/bin/env bash
# Faz a assinatura de commits funcionar dentro do contêiner.
#
# O VS Code copia o .gitconfig para o contêiner, mas o caminho da chave que está
# nele só existe na máquina. A chave privada continua fora: o agente SSH,
# repassado pelo VS Code, é quem assina. Aqui o Git recebe só a chave pública.
set -euo pipefail

format="$(git config --global gpg.format || true)"
signing_key="$(git config --global user.signingkey || true)"

if [[ "$format" != "ssh" || -z "$signing_key" ]]; then
  echo "git signing: nothing to do (no SSH signing key configured)"
  exit 0
fi
if [[ "$signing_key" == key::* || -f "${signing_key/#\~/$HOME}" ]]; then
  echo "git signing: already configured"
  exit 0
fi

# Sem agente ou sem chave, "ssh-add -L" sai com erro: a lista fica vazia.
keys="$(ssh-add -L 2>/dev/null | grep '^ssh-' || true)"
count="$(grep -c . <<<"$keys" || true)"

if [[ "$count" -ne 1 ]]; then
  echo "git signing: expected 1 key in the SSH agent, found $count." >&2
  echo "Unlock the key on the host (ssh-add) and reopen the container, or run:" >&2
  echo '  git config --global user.signingkey "key::<public key>"' >&2
  exit 0
fi

git config --global user.signingkey "key::$keys"

# Permite conferir as próprias assinaturas com "git log --show-signature".
mkdir -p "$HOME/.ssh"
chmod 700 "$HOME/.ssh"
signers="$HOME/.ssh/allowed_signers"
printf '%s %s\n' "$(git config --global user.email)" "$keys" >"$signers"
git config --global gpg.ssh.allowedSignersFile "$signers"
echo "git signing: ready"
