'use strict';

const DANGEROUS_PATTERNS = [
  { id: 'rm-root', re: /rm\s+-[a-zA-Z]*r[a-zA-Z]*f[a-zA-Z]*\s+(\/|~|\$HOME)(\s|$)/i, reason: 'Recursive deletion of root or home directory is blocked.' },
  { id: 'force-push-main', re: /git\s+push\s+.*(--force|-f).*\b(main|master)\b/i, reason: 'Force-pushing directly to main/master is blocked.' },
  { id: 'curl-pipe-sh', re: /(curl|wget)[^|\n]+\|\s*(sh|bash|zsh|pwsh|powershell)/i, reason: 'Piping remote scripts directly into a shell is blocked.' },
  { id: 'chmod-777', re: /chmod\s+(-R\s+)?777\b/i, reason: 'World-writable chmod 777 is blocked.' },
  { id: 'env-exfil', re: /(curl|wget|Invoke-WebRequest)[^\n]*(\.env|AWS_SECRET|GITHUB_TOKEN|PRIVATE_KEY)/i, reason: 'Potential secret exfiltration over HTTP is blocked.' }
];

let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => { input += chunk; });
process.stdin.on('end', () => {
  try {
    const payload = input.trim() ? JSON.parse(input) : {};
    const cmd = String(
      payload?.toolInput?.CommandLine ||
      payload?.toolInput?.command ||
      payload?.command ||
      ''
    );

    for (const rule of DANGEROUS_PATTERNS) {
      if (rule.re.test(cmd)) {
        process.stdout.write(JSON.stringify({
          decision: 'block',
          reason: `[agy-guard:${rule.id}] ${rule.reason}`
        }));
        process.exit(0);
      }
    }

    process.stdout.write(JSON.stringify({ decision: 'allow' }));
  } catch {
    process.stdout.write(JSON.stringify({ decision: 'allow' }));
  }
});
