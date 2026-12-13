# Security Rules (mandatory)

1. **Never commit secrets**: `.env` files, API keys, tokens, exchange or broker keys, client data, personal data.
2. **Before every commit or push**, run `gitleaks protect --staged`. If anything is found, stop and tell the user to rotate it.
3. **Read secrets from environment variables only.** Never hardcode them.
4. **Use only fake or sanitized sample data.**
5. **Never push to `main`.** Work on a branch and show the user the diff first.
6. **Ask the user before** connecting a new repo, widening network access, or adding dependencies.
7. **If a secret was ever committed, treat it as leaked: rotate it.** Rewriting history is not enough.
