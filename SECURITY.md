# Security policy

Report suspected vulnerabilities privately using the [GitHub vulnerability report form](https://github.com/Shubham-Pote/Techathon-3.0/security/advisories/new). If you cannot access the form, use the public contact email linked on the [maintainer's GitHub profile](https://github.com/Shubham-Pote). Public issues are for ordinary bugs.

Provide the affected revision, component, reproduction steps with synthetic data, and potential impact. Remove farmer profiles, phone numbers, OTPs, access tokens, and credentials from any screenshots or logs.

Keep the PostgreSQL connection string, JWT signing secret, and Gemini API key in the server environment. Vite's `VITE_*` configuration is public to the browser. The current OTP flow is a development simulation and should use fictional phone numbers.
