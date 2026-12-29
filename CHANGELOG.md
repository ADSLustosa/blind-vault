# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Dev container with Node 26, pre-commit and commit signing through the forwarded SSH agent. The private key never enters the container.
- CI with quality checks, secret scan and a job that builds the dev container and runs every check inside it.
- Visual identity of its own, a military bunker: animated banner, field map and cutaway in English and Portuguese, generated from code and covered by tests.
- Threat model, attack matrix and design decisions.
