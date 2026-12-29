<div align="center">

<img src="assets/banner.svg" alt="blind-vault: the password vault that treats its own server as the enemy. A steel vault door with cipher rings refuses three attacks." width="100%">

<br>

[![License](https://img.shields.io/github/license/ADSLustosa/blind-vault?style=for-the-badge&color=E0A63A)](LICENSE)
![Node](https://img.shields.io/badge/node-%3E%3D26%20%3C27-5C6638?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-5C6638?style=for-the-badge&logo=typescript&logoColor=white)
![Signed commits](https://img.shields.io/badge/commits-signed-5C6638?style=for-the-badge&logo=git&logoColor=white)
[![CI](https://img.shields.io/github/actions/workflow/status/ADSLustosa/blind-vault/ci.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=CI)](https://github.com/ADSLustosa/blind-vault/actions/workflows/ci.yml)
![Status](https://img.shields.io/badge/status-stage%201%20of%2010-E2492F?style=for-the-badge)

**English** · [Português](README.pt-BR.md)

[In plain language](#-in-plain-language) ·
[Architecture](#-architecture) ·
[Security](#-security-design) ·
[Roadmap](#-roadmap) ·
[Getting started](#-getting-started) ·
[Documentation](#-documentation)

</div>

---

> [!NOTE]
> **In development, stage 1 of 10.** The images show the finished product. The [roadmap](#-roadmap) shows what already works. Do not store real passwords here.

## 💡 In plain language

> For recruiters, managers and anyone without a technical background. The technical part starts at [Architecture](#-architecture).

### What is it?

A password vault keeps all your passwords in one place, behind a single master password. The usual promise is that **the company cannot read them**.

blind-vault asks what comes next: **what if the company's server is hacked and starts lying to you?** It could swap your saved logins, delete one without telling you, or quietly weaken the lock. In 2026, researchers showed that attacks like these work against vaults used by millions of people.

blind-vault is being built so that your own device catches the lie and refuses it.

![Field map of how blind-vault works. At home base, your device locks each login. The sealed crate crosses enemy territory, the server, which has no password and no key. At the checkpoint, your device opens valid crates and refuses tampered ones.](assets/how-it-works.svg)

### An analogy

Think of an army that must send **sealed crates through enemy territory**:

| In the field                                             | In blind-vault                                            |
| -------------------------------------------------------- | --------------------------------------------------------- |
| The crate is locked at the base, and the key stays there | Your device encrypts everything **before sending it**     |
| Every crate has a numbered seal                          | Each login is **tied to its place**, so a swap is noticed |
| The checkpoint has a signed list of the crates           | A missing or repeated login **does not match the list**   |
| The guard on the way works blindfolded                   | The server has **no password and no key**                 |

### Try to break it

The project will include an **Attack Lab**, a page where you play the hacked server. You take command of the enemy, choose an attack and watch it run against two vaults: a typical one, which falls, and blind-vault, which refuses it and explains why. It will run in the browser, with nothing to install.

### Why it matters

Trust is usually a promise on a website. Here it becomes something anyone can test.

---

## 🧱 Architecture

![Cutaway of a bunker. On the hostile surface: the API, PostgreSQL and the attack lab. Underground, on the user's device: the vault app, the cipher room, the local password model and the delivery inspection. Only sealed data passes through the blast door.](assets/architecture.svg)

| Component             | Technology                         | Responsibility                                                        |
| --------------------- | ---------------------------------- | --------------------------------------------------------------------- |
| `packages/vault-core` | TypeScript, Web Crypto, Argon2id   | Keys, sealed items, signed list. Runs only on the device              |
| `apps/web`            | React, Vite                        | Vault application, passkey unlock, recovery kit                       |
| `apps/api`            | NestJS on Fastify, PostgreSQL      | Sign-in by challenge and storage of sealed data                       |
| Attack Lab            | Static page on GitHub Pages        | Hostile server, naive client and blind-vault, side by side            |
| Password model        | Small model running in the browser | Estimates how predictable a password is, including Brazilian patterns |
| `tools/brand`         | TypeScript, no dependencies        | Generates the animated visuals of this page                           |

The reasons behind these choices, and what each one costs, are in [docs/decisions.md](docs/decisions.md).

---

## 🔐 Security design

The server is the main adversary. The design starts from the 25 attacks described in [_Zero Knowledge (About) Encryption_](https://eprint.iacr.org/2026/058) (USENIX Security 2026): 17 apply to this project and become tests, and 8 target features it does not have.

| The hostile server tries to                  | Planned defense                                                                                          |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Weaken the protection of the master password | The client accepts only its own list of safe settings, and a 128-bit device key is added to the password |
| Swap logins or fields                        | Each item is encrypted as a whole and bound to its identifier and version                                |
| Delete, repeat or reorder items              | List signed by the device, with a counter                                                                |
| Return an old copy of the vault              | The device remembers the newest version it has seen                                                      |
| Force an older, weaker format                | There is only one format                                                                                 |
| Use a stolen database to sign in             | Sign-in by signature: the server stores only a public key                                                |

**What it does not solve:** a new device cannot detect a complete old copy, and the server still delivers the web application. These and other limits are in the [threat model](docs/threat-model.md#accepted-limits). Other projects also defend against malicious servers. The focus here is making each attack visible and repeatable.

---

## 🗺️ Roadmap

| Stage | Scope                                                             | Status    |
| ----- | ----------------------------------------------------------------- | --------- |
| 1     | Repository, dev container, CI, visual identity and threat model   | In review |
| 2     | Keys: master password, device key, Argon2id and HKDF              | Planned   |
| 3     | Sealed items: authenticated encryption bound to context           | Planned   |
| 4     | Signed list: removal, replay and rollback                         | Planned   |
| 5     | API: sign-up, sign-in by challenge, sealed storage                | Planned   |
| 6     | Vault application                                                 | Planned   |
| 7     | Recovery kit, password change and passkey unlock                  | Planned   |
| 8     | Attack Lab, public in the browser                                 | Planned   |
| 9     | Local password model, compared with zxcvbn                        | Planned   |
| 10    | Verifiable delivery, end-to-end tests, documentation and `v1.0.0` | Planned   |

---

## 🚀 Getting started

**Requirements:** Docker and VS Code with the Dev Containers extension.

```bash
git clone https://github.com/ADSLustosa/blind-vault.git
cd blind-vault
code .   # then F1 → "Dev Containers: Reopen in Container"
```

Inside the container, one command runs every check:

```bash
npm run check
```

The environment, commit signing and GitHub Codespaces are explained in [docs/development.md](docs/development.md).

### Engineering practices

- **Attack first.** Each defense starts as an attack that succeeds in a test, and is done when the attack is refused.
- **Same environment everywhere.** The desktop, Codespaces and CI use one dev container.
- **Controlled supply chain.** GitHub Actions pinned by commit, exact npm versions, a 7-day wait before updates, install scripts disabled and secret scanning.
- **Signed history.** Conventional Commits, signed, through reviewed pull requests.
- **Tested visuals.** The images are generated by code, and CI fails if they do not match it.

---

## 📚 Documentation

| Document                                       | Contents                                                 |
| ---------------------------------------------- | -------------------------------------------------------- |
| [docs/threat-model.md](docs/threat-model.md)   | What is protected, against whom, and the accepted limits |
| [docs/attack-matrix.md](docs/attack-matrix.md) | The 25 published attacks and the status of each defense  |
| [docs/decisions.md](docs/decisions.md)         | Design decisions, alternatives and costs                 |
| [docs/development.md](docs/development.md)     | Environment, commit signing and commands                 |
| [SECURITY.md](SECURITY.md)                     | How to report a vulnerability                            |
| [CHANGELOG.md](CHANGELOG.md)                   | Release history                                          |

---

## 📄 License

[MIT](LICENSE) © ADSLustosa
