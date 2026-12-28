# AGY Guard Safety Rules

- Never print, echo, log, or commit contents of `.env`, private keys (`.pem`, `.key`), or tokens.
- Never run destructive filesystem wipes or force-pushes to `main`/`master` without explicit user confirmation.
- Prefer least-privilege file permissions and pinned dependency versions.
- When handling untrusted input in shell commands, quote variables and avoid `eval` or `curl | sh`.
