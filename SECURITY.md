# Security Policy — ExamSaathi

## Secret Handling Rules
- Never commit `.env`, database credentials, JWT secrets, or `ADMIN_API_TOKEN` to Git.
- Rotate `ADMIN_API_TOKEN` and DB passwords immediately if accidentally exposed.

## Reporting a Vulnerability
If you discover a security vulnerability (authentication bypass, data leak between coaching batches, XSS/SQLi, or exposed credentials):
1. Do **not** open a public GitHub issue with exploit details.
2. Report it privately via the ExamSaathi Contact channel or directly to the repository maintainer with steps to reproduce.
3. We will acknowledge and patch confirmed security issues as top priority.
