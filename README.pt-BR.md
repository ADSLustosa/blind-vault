<div align="center">

<img src="assets/banner.pt-BR.svg" alt="blind-vault: o cofre de senhas que trata o próprio servidor como inimigo. Uma porta de aço com anéis de cifra recusa três ataques." width="100%">

<br>

[![License](https://img.shields.io/github/license/ADSLustosa/blind-vault?style=for-the-badge&color=E0A63A)](LICENSE)
![Node](https://img.shields.io/badge/node-%3E%3D26%20%3C27-5C6638?style=for-the-badge&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-5C6638?style=for-the-badge&logo=typescript&logoColor=white)
![Signed commits](https://img.shields.io/badge/commits-assinados-5C6638?style=for-the-badge&logo=git&logoColor=white)
[![CI](https://img.shields.io/github/actions/workflow/status/ADSLustosa/blind-vault/ci.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=CI)](https://github.com/ADSLustosa/blind-vault/actions/workflows/ci.yml)
![Status](https://img.shields.io/badge/status-etapa%201%20de%2010-E2492F?style=for-the-badge)

[English](README.md) · **Português**

[Em linguagem simples](#-em-linguagem-simples) ·
[Arquitetura](#-arquitetura) ·
[Segurança](#-projeto-de-segurança) ·
[Roadmap](#-roadmap) ·
[Como executar](#-como-executar) ·
[Documentação](#-documentação)

</div>

---

> [!NOTE]
> **Em desenvolvimento, etapa 1 de 10.** As imagens mostram o produto final. O [roadmap](#-roadmap) mostra o que já funciona. Não guarde senhas reais aqui.

## 💡 Em linguagem simples

> Para recrutadores, gestores e quem não é da área técnica. A parte técnica começa em [Arquitetura](#-arquitetura).

### O que é?

Um cofre de senhas guarda todas as suas senhas em um só lugar, atrás de uma única senha mestra. A promessa de costume é que **a empresa não consegue lê-las**.

O blind-vault faz a pergunta seguinte: **e se o servidor da empresa for invadido e começar a mentir para você?** Ele poderia trocar seus logins de lugar, apagar um deles sem avisar ou enfraquecer a fechadura em silêncio. Em 2026, pesquisadores mostraram que ataques assim funcionam contra cofres usados por milhões de pessoas.

O blind-vault está sendo construído para que o seu próprio aparelho perceba a mentira e a recuse.

![Mapa de campo de como o blind-vault funciona. Na base, o seu aparelho tranca cada login. A caixa lacrada cruza o território inimigo, o servidor, que não tem senha nem chave. No posto de controle, o seu aparelho abre as caixas válidas e recusa as adulteradas.](assets/how-it-works.pt-BR.svg)

### Uma analogia

Pense em um exército que precisa mandar **caixas lacradas por território inimigo**:

| No campo                                              | No blind-vault                                                      |
| ----------------------------------------------------- | ------------------------------------------------------------------- |
| A caixa é trancada na base, e a chave fica lá         | O aparelho cifra tudo **antes de enviar**                           |
| Cada caixa tem um lacre numerado                      | Cada login fica **preso ao seu lugar**, então uma troca é percebida |
| O posto de controle tem uma lista assinada das caixas | Um login que sumiu ou se repetiu **não bate com a lista**           |
| O guarda do caminho trabalha vendado                  | O servidor **não tem senha nem chave**                              |

### Tente invadir

O projeto terá um **Attack Lab**, uma página em que você faz o papel do servidor invadido. Você assume o comando do inimigo, escolhe um ataque e o vê rodar contra dois cofres: um comum, que cai, e o blind-vault, que recusa e explica o motivo. Vai funcionar no navegador, sem instalar nada.

### Por que importa

Confiança costuma ser uma promessa em um site. Aqui, ela vira algo que qualquer pessoa pode testar.

---

## 🧱 Arquitetura

![Corte de um bunker. Na superfície hostil: a API, o PostgreSQL e o laboratório de ataques. No subsolo, no aparelho do usuário: o aplicativo do cofre, a sala de cifras, o modelo local de senhas e a inspeção da entrega. Só dados lacrados passam pela porta blindada.](assets/architecture.pt-BR.svg)

| Componente            | Tecnologia                           | Responsabilidade                                                 |
| --------------------- | ------------------------------------ | ---------------------------------------------------------------- |
| `packages/vault-core` | TypeScript, Web Crypto, Argon2id     | Chaves, itens lacrados e lista assinada. Roda só no aparelho     |
| `apps/web`            | React, Vite                          | Aplicativo do cofre, desbloqueio com passkey, kit de recuperação |
| `apps/api`            | NestJS com Fastify, PostgreSQL       | Login por desafio e armazenamento dos dados lacrados             |
| Attack Lab            | Página estática no GitHub Pages      | Servidor hostil, cliente ingênuo e blind-vault, lado a lado      |
| Modelo de senhas      | Modelo pequeno que roda no navegador | Estima o quanto uma senha é previsível, com padrões brasileiros  |
| `tools/brand`         | TypeScript, sem dependências         | Gera os visuais animados desta página                            |

Os motivos dessas escolhas, e o custo de cada uma, estão em [docs/decisions.md](docs/decisions.md) (em inglês).

---

## 🔐 Projeto de segurança

O servidor é o principal adversário. O projeto parte dos 25 ataques descritos em [_Zero Knowledge (About) Encryption_](https://eprint.iacr.org/2026/058) (USENIX Security 2026): 17 se aplicam aqui e viram testes, e 8 miram recursos que o projeto não tem.

| O servidor hostil tenta                | Defesa planejada                                                                                            |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Enfraquecer a proteção da senha mestra | O cliente só aceita a própria lista de ajustes seguros, e uma chave de 128 bits do aparelho se soma à senha |
| Trocar logins ou campos de lugar       | Cada item é cifrado por inteiro e preso ao seu identificador e à sua versão                                 |
| Apagar, repetir ou reordenar itens     | Lista assinada pelo aparelho, com contador                                                                  |
| Devolver uma cópia antiga do cofre     | O aparelho lembra a versão mais nova que já viu                                                             |
| Forçar um formato antigo e mais fraco  | Só existe um formato                                                                                        |
| Usar um banco roubado para entrar      | Login por assinatura: o servidor guarda só uma chave pública                                                |

**O que ele não resolve:** um aparelho novo não detecta uma cópia antiga e completa, e o servidor ainda entrega o aplicativo web. Esses e outros limites estão no [modelo de ameaças](docs/threat-model.md#accepted-limits) (em inglês). Outros projetos também se defendem de servidores maliciosos. O foco deste é tornar cada ataque visível e repetível.

---

## 🗺️ Roadmap

| Etapa | Escopo                                                                | Situação   |
| ----- | --------------------------------------------------------------------- | ---------- |
| 1     | Repositório, dev container, CI, identidade visual e modelo de ameaças | Em revisão |
| 2     | Chaves: senha mestra, chave do aparelho, Argon2id e HKDF              | Planejada  |
| 3     | Itens lacrados: cifragem autenticada e presa ao contexto              | Planejada  |
| 4     | Lista assinada: remoção, repetição e volta no tempo                   | Planejada  |
| 5     | API: cadastro, login por desafio, armazenamento lacrado               | Planejada  |
| 6     | Aplicativo do cofre                                                   | Planejada  |
| 7     | Kit de recuperação, troca de senha e desbloqueio com passkey          | Planejada  |
| 8     | Attack Lab, público e no navegador                                    | Planejada  |
| 9     | Modelo local de senhas, comparado com o zxcvbn                        | Planejada  |
| 10    | Entrega verificável, testes de ponta a ponta, documentação e `v1.0.0` | Planejada  |

---

## 🚀 Como executar

**Requisitos:** Docker e VS Code com a extensão Dev Containers.

```bash
git clone https://github.com/ADSLustosa/blind-vault.git
cd blind-vault
code .   # depois F1 → "Dev Containers: Reopen in Container"
```

Dentro do contêiner, um comando roda todas as verificações:

```bash
npm run check
```

O ambiente, a assinatura de commits e o GitHub Codespaces estão em [docs/development.md](docs/development.md) (em inglês).

### Práticas de engenharia

- **O ataque vem primeiro.** Cada defesa começa como um ataque que funciona em um teste e termina quando ele é recusado.
- **O mesmo ambiente em todo lugar.** O desktop, o Codespaces e o CI usam um só dev container.
- **Dependências sob controle.** GitHub Actions fixadas por commit, versões exatas no npm, espera de 7 dias antes de atualizar, scripts de instalação desligados e busca por segredos.
- **Histórico assinado.** Conventional Commits, assinados, por meio de pull requests revisados.
- **Visuais testados.** As imagens são geradas por código, e o CI falha se não corresponderem a ele.

---

## 📚 Documentação

| Documento (em inglês)                          | Conteúdo                                             |
| ---------------------------------------------- | ---------------------------------------------------- |
| [docs/threat-model.md](docs/threat-model.md)   | O que é protegido, contra quem, e os limites aceitos |
| [docs/attack-matrix.md](docs/attack-matrix.md) | Os 25 ataques publicados e a situação de cada defesa |
| [docs/decisions.md](docs/decisions.md)         | Decisões de projeto, alternativas e custos           |
| [docs/development.md](docs/development.md)     | Ambiente, assinatura de commits e comandos           |
| [SECURITY.md](SECURITY.md)                     | Como relatar uma vulnerabilidade                     |
| [CHANGELOG.md](CHANGELOG.md)                   | Histórico de versões                                 |

---

## 📄 Licença

[MIT](LICENSE) © ADSLustosa
