# agy-guard-plugin

**AGY Guard** is a security plugin for Google Antigravity featuring a `PreToolUse` command-safety hook (`hooks.json`), always-on safety rules (`rules/AGENTS.md`), and a structured `security-audit` skill.

## Features
- **`PreToolUse` Guard Hook** (`scripts/guard.js`): Blocks destructive commands (`rm -rf /`, `git push --force main`, `curl | sh`, `chmod 777`, secret exfiltration).
- **`security-audit` Skill**: Step-by-step security review covering secrets, injection, auth boundaries, and actionable remediation.
- **`rules/AGENTS.md`**: Always-on secret hygiene and least-privilege guidelines.

## Install
Clone into your Antigravity plugins directory:

```bash
git clone https://github.com/heavyless/agy-guard-plugin ~/.gemini/config/plugins/agy-guard
```
