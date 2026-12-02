# Secure Online Store

A security audit of a web shop against OWASP ASVS, and the hardened version that came out of it.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Flask](https://img.shields.io/badge/Flask-3-000000?logo=flask&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)
![OWASP](https://img.shields.io/badge/OWASP-ASVS%204.0.2-000000?logo=owasp&logoColor=white)

![The shop's main page](docs/shop.png)

<sub>The hardened shop, running locally.</sub>

## About

The shop sells DETI merchandise. It was checked requirement by requirement against OWASP ASVS 4.0.2, then hardened.
Information Security course (Segurança Informática e nas Organizações), University of Aveiro, 2023/24.

| Folder | Contents |
|---|---|
| `app_org/` | the shop before the audit |
| `app_sec/` | the hardened shop |
| `analysis/` | the ASVS checklist, screenshots of tool results, and the report (`Relatório_SIO_P2.pdf`) |

![ASVS results](analysis/ASVS%20Results.png)

## What the hardened version adds

- Sign-in with Google for existing accounts, with the ID token verified on the server.
- Passwords between 12 and 128 characters, checked on the server.
- Upper-case, lower-case and digit rules in the browser, with a strength meter.
- A check against breached passwords (Have I Been Pwned).
- `Cache-Control: no-store` on responses.
- A terms and conditions page.

Both versions already hash passwords with bcrypt, clean user input with bleach and load Flask-Limiter.

## The audit

The ASVS checklist was worked through by hand, with help from automated tools:

| Tool | Finds |
|---|---|
| OWASP ZAP | web vulnerabilities, by scanning the running app |
| Bandit | security issues in the Python code |
| Snyk | vulnerable dependencies |
| Nikto | web server misconfigurations |
| Safety | known vulnerabilities in Python packages |

## Getting started

### Prerequisites

- Python 3 and Node.js

### Run

```bash
# backend, on http://127.0.0.1:5000
cd app_sec/backend
pip install -r requirements.txt
python app_sec.py
```

```bash
# frontend, on http://localhost:3000 (second terminal, from the repository root)
cd app_sec
npm install
npm start
```

If `npm start` stops with an `allowedHosts` error, start it with `DANGEROUSLY_DISABLE_HOST_CHECK=true npm start`.

Replace `app_sec` with `app_org` to run the original shop.
