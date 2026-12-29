# Threat model

This document says what blind-vault defends, against whom, and where the defense ends. Everything here is a design target until the roadmap stage that delivers it is merged. The [attack matrix](attack-matrix.md) tracks the status of each attack.

## The question

Most vaults that call themselves zero-knowledge answer this: _can the server read my passwords?_

blind-vault answers a harder one: _what happens when the server lies?_ A server that cannot read the vault can still weaken settings, swap entries, delete items or replay old data. Researchers showed in 2026 that this breaks widely used products ([Scarlata et al., USENIX Security 2026](https://eprint.iacr.org/2026/058)).

## What is protected

| Asset                                                   | Goal                                             |
| ------------------------------------------------------- | ------------------------------------------------ |
| Master password                                         | Never leaves the device, in any form             |
| Saved logins (names, usernames, passwords, URLs, notes) | Confidential, and any change is detected         |
| Structure of the vault                                  | A removed, repeated or swapped item is detected  |
| Account                                                 | Nobody signs in with data stolen from the server |

## Who attacks

| Attacker              | Can do                                                               | In scope            |
| --------------------- | -------------------------------------------------------------------- | ------------------- |
| Hostile server        | Read, change, drop, reorder and replay everything it stores or sends | Yes, main adversary |
| Database thief        | Read a full copy of the database and guess passwords offline         | Yes                 |
| Network attacker      | Everything TLS does not prevent                                      | Yes                 |
| Malicious website     | Send requests from the user's browser                                | Yes                 |
| Malware on the device | Read the memory of the browser                                       | No                  |

## Trust boundary

![Cutaway of a bunker. The user's device is underground and trusted. The API, PostgreSQL and the attack lab are on the hostile surface. Only sealed data passes between them.](../assets/architecture.svg)

Everything underground runs on the user's device. Everything on the surface is treated as hostile, including our own API.

## Planned defenses

1. **Two secrets.** The vault key comes from the master password and from a random 128-bit device key. A stolen database cannot be attacked by guessing passwords alone.
2. **The client sets the rules.** Key derivation settings come from a short list built into the client. A weaker setting sent by the server is refused.
3. **Sign-in by signature.** The device signs a one-time challenge. The server stores a public key and has no password hash to leak.
4. **Items tied to their place.** Each item is encrypted as a whole with authenticated encryption, bound to its vault, its identifier and its version. Moving it somewhere else makes it unreadable.
5. **Signed list.** The device signs the list of items with a counter that only goes up. Missing, repeated or older items do not match.
6. **One format.** There is no legacy mode to fall back to. An unknown version is an error.

## Accepted limits

- **A new device cannot detect a full rollback.** With no earlier state to compare, it accepts an old but complete and validly signed vault. Devices that have already seen a newer version refuse it.
- **The server delivers the web application.** Hostile JavaScript would defeat every defense above. Reproducible builds and a public check make tampering detectable by whoever checks, but do not prevent it.
- **Metadata remains.** The server still sees how many items exist, their approximate size and when they change.
- **Availability is not protected.** A hostile server can refuse to answer or delete everything. The defense is an exported backup.
- **No external audit.** The project composes well-known primitives and does not invent any, but it has not been reviewed by a third party.
