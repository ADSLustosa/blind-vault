# Development

## On the main machine

**Requirements:** Docker, VS Code with the [Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) extension and, on Windows, WSL 2 with the repository cloned inside the Linux file system.

```bash
git clone git@github.com:ADSLustosa/blind-vault.git
cd blind-vault
ssh-add -l || ssh-add   # unlock the signing key before opening VS Code
code .
```

Then run **Dev Containers: Reopen in Container** (F1). The first start downloads the image and installs the dependencies.

### Commit signing

VS Code forwards the SSH agent to the container, so the private key stays on the host. [`setup-git-signing.sh`](../.devcontainer/setup-git-signing.sh) points Git to the public key in the agent. If the agent has no key, or more than one, it changes nothing and explains what to do.

## On a light machine

The same container runs in [GitHub Codespaces](https://github.com/codespaces), in the browser or in VS Code, so the work happens on GitHub's computers. Choose the 2-core machine and stop it when you finish: personal accounts have a free monthly quota, and usage is blocked when it ends if there is no payment method on file.

To get verified commits there, enable **GPG verification** for this repository in the Codespaces settings of your GitHub account.

## Commands

| Command             | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `npm run check`     | Everything below, in one go                        |
| `npm run lint`      | Lint and formatting (`npm run lint:fix` corrects)  |
| `npm run typecheck` | Type-checks every workspace                        |
| `npm test`          | Tests of every workspace                           |
| `npm run test:env`  | Tests the commit signing setup with throwaway keys |
| `npm run brand`     | Regenerates the visuals in `assets/`               |
