# Security policy

> **Do not store real passwords in blind-vault.** It is a portfolio project in development and has not been audited by a third party.

## Reporting a vulnerability

Please report vulnerabilities privately through [GitHub Security Advisories](https://github.com/ADSLustosa/blind-vault/security/advisories/new). Do not open a public issue.

Include the commit, the steps to reproduce and the impact you observed. You will receive an acknowledgement within 5 business days.

## Scope

In scope: the code in this repository and its default configuration. The server is assumed hostile, so "a malicious server can…" is a valid report, unless the [threat model](docs/threat-model.md#accepted-limits) already lists it as an accepted limit.

Out of scope: a compromised device or browser, denial of service by the server, and issues in third-party dependencies that are already public.
