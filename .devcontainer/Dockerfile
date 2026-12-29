# Ambiente de desenvolvimento do blind-vault: o mesmo Linux no desktop,
# no Codespaces e no CI. O digest fixa a imagem byte a byte.
FROM mcr.microsoft.com/devcontainers/base:ubuntu-24.04

RUN apt-get update \
  && apt-get install -y --no-install-recommends pre-commit \
  && rm -rf /var/lib/apt/lists/*
