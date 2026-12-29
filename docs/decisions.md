# Design decisions

Each entry records what was decided, why, and what it costs.

## 1. The server is hostile

**Decision.** The client treats every answer from the server as untrusted, including settings and public keys.

**Why.** "The server cannot read the data" is the common promise and it is not enough: the 2026 research shows vaults broken by servers that only lie. Starting from the stronger attacker shapes every later choice.

**Cost.** More checks in the client, no server-side search, and limits that must be stated openly.

## 2. Two secrets and sign-in by signature

**Decision.** Keys come from the master password and a random 128-bit device key, through Argon2id and HKDF. The device signs a challenge to sign in, and the server stores only the public key.

**Why.** Without the device key, anyone with the database could guess weak master passwords offline. With it, guessing is not practical. A signature also means that nothing reusable is sent or stored.

**Alternative.** OPAQUE (RFC 9807) hides the password during sign-in, but the secret used here already has 128 bits of randomness, so the gain is small for an extra protocol and dependency.

**Cost.** A new device needs the device key, which is part of the recovery kit. Losing the master password and the kit means losing the vault.

## 3. PostgreSQL only

**Decision.** Sessions, challenges and rate limits live in PostgreSQL, with no separate cache.

**Why.** The load of a personal vault does not justify a second service. One service means less to run, secure and explain, and a lighter environment.

**Cost.** Expired rows need cleaning, and a high-traffic version would need to revisit this.

## 4. The dev container is the environment

**Decision.** Development happens in the dev container, on the desktop or in GitHub Codespaces, and CI runs the checks in the same container. The container has no access to Docker on the host.

**Why.** Every machine gets the same Linux and the same versions. Access to the Docker socket would give the container control over the host.

**Cost.** Integration tests use a database service next to the container instead of Testcontainers.

## 5. No cost to run or to try

**Decision.** Every tool and service has to be free. The attack lab runs entirely in the browser, on GitHub Pages, with a simulated hostile server. The API runs locally.

**Why.** Anyone can try the lab without an account or an installation, and there is no server to pay for or to leak data.

**Cost.** The public page demonstrates the attacks and the defenses, not a hosted vault.
