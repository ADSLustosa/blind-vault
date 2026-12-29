# Attack matrix

The paper [_Zero Knowledge (About) Encryption_](https://eprint.iacr.org/2026/058) (Scarlata, Torrisi, Backendal and Paterson, USENIX Security 2026) describes 25 attacks by a malicious server against Bitwarden, LastPass and Dashlane. This project uses them as a specification: each class that applies becomes a test that must fail against a naive client and be refused by blind-vault.

The identifiers are the paper's: `BW` for Bitwarden, `LP` for LastPass, `DL` for Dashlane. Current versions of these products may behave differently.

## Attacks that apply

| Class                   | Paper                              | What the server tries                                              | Planned defense                                          | Stage | Status  |
| ----------------------- | ---------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------- | ----- | ------- |
| Weaker key derivation   | BW07, LP04, DL04                   | Lower the cost of guessing the master password                     | Settings list built into the client, plus the device key | 2     | Planned |
| Field and item swapping | BW05, LP02                         | Move encrypted data to another field or item                       | Whole item encrypted, bound to its identifier            | 3     | Planned |
| Leak through icons      | BW06, LP03                         | Place a password where the URL should be and read the icon request | Bound items, and no icon requests at all                 | 3     | Planned |
| Exposed metadata        | BW04, LP06                         | Read or change names, URLs and dates                               | Every field sealed and authenticated, with padded sizes  | 3     | Planned |
| Malleable vault         | LP05                               | Change encrypted data without being noticed                        | Authenticated encryption only                            | 3     | Planned |
| Replay and removal      | DL01                               | Repeat, reorder or drop changes                                    | Signed list with a counter                               | 4     | Planned |
| Legacy formats          | BW10, BW11, BW12, DL03, DL05, DL06 | Push the client to an older, weaker mode                           | A single format, with no fallback                        | 3     | Planned |

That covers 17 of the 25 attacks.

## Attacks that do not apply

The other 8 target features that blind-vault does not have. They are listed so the count is clear, not as defenses.

| Feature                                   | Paper                  |
| ----------------------------------------- | ---------------------- |
| Account recovery by an administrator, SSO | BW01, BW02, BW03, LP01 |
| Sharing and organizations                 | BW08, BW09, LP07, DL02 |

## Attacks added by this project

| Class              | What the attacker tries                     | Planned defense                                                                                      | Stage | Status  |
| ------------------ | ------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ----- | ------- |
| Rollback           | Return an old, valid copy of the vault      | Highest version seen is kept on the device ([limit](threat-model.md#accepted-limits) on new devices) | 4     | Planned |
| Sign-in replay     | Reuse a captured sign-in                    | Single-use challenge                                                                                 | 5     | Planned |
| Database theft     | Sign in or guess passwords with stolen data | Public keys only, plus the device key                                                                | 5     | Planned |
| Hostile JavaScript | Serve a modified application                | Reproducible build and public check, detection only                                                  | 10    | Planned |
