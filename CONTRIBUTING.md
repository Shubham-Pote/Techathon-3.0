# Contributing to Krishiculture

Keep each change focused on a specific issue or improvement. For local setup, see the [README](README.md).

- Use Node.js 22 and install dependencies from the checked-in lockfiles.
- Frontend changes should preserve keyboard navigation, mobile usability, and the available translations. Use `npm run build` in `Client/`.
- Backend changes should preserve validation and the API's response shapes. Use `npm run build` in `Server/` with a local PostgreSQL configuration.
- Verify UI changes in a browser and explain which routes, languages, and screen sizes you exercised. Use fictional farmer information.
- Never commit real environment values, database credentials, API keys, JWT secrets, private profiles, or generated browser review output.
- Report vulnerabilities privately using the [security policy](SECURITY.md).

Before opening a pull request, summarize the intended behavior, the commands and tests run, and any configuration or rollout changes. Include screenshots for interface changes without personal data.
