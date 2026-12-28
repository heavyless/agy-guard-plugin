---
name: security-audit
description: Perform a structured security audit on a codebase covering secrets exposure, command injection, auth boundaries, and dependency risks.
---

# Security Audit Workflow

## 1. Secret & Credential Hygiene
- Scan tracked files and recent git history for API keys, private keys, JWT secrets, and hardcoded passwords.
- Verify `.env` and local secret files are listed in `.gitignore`.

## 2. Injection & Execution Surfaces
- Check shell execution wrappers (`exec`, `spawn`, `subprocess`, `os.system`) for unsanitized user input.
- Check SQL queries for string interpolation instead of parameterized bindings.
- Check path joins for directory traversal (`../`).

## 3. Auth & Access Control
- Confirm protected endpoints verify authentication AND authorization (ownership/role checks).
- Verify CORS, CSRF, and cookie flags (`HttpOnly`, `Secure`, `SameSite`).

## 4. Output Format
Produce a prioritized report grouped by **Critical**, **High**, **Medium**, and **Low**, with exact `file:line` references and minimal drop-in fixes.
