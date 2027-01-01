# CIN Checker / FileSure

CIN Checker is a React and TypeScript application for bulk structural validation of Indian CIN and LLPIN identifiers. It displays decoded CIN details and supports CSV export.

## Features

- Validate multiple CIN or LLPIN values, one per line.
- Normalize lowercase CIN input to uppercase.
- Identify CIN, LLPIN, and unknown formats.
- Decode valid CIN listing, industry, state, year, and company type segments.
- Display aggregate valid and invalid counts.
- Export results to CSV.
- Reset input and results.

## Important limitation

The app performs structural format checks only. It does not query the MCA registry and does not verify registration or active company status.

## Technologies

- React 19
- TypeScript 6
- Vite 8
- Tailwind CSS 4
- Lucide React
- Vitest 5
- ESLint 10

## Run locally

From the project root, install dependencies and start the Vite development server:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`.

`npm.cmd` avoids PowerShell's script-execution policy blocking `npm.ps1`. In other terminal environments, use `npm` in place of `npm.cmd`.

## Validation scripts

```powershell
npm.cmd test
npm.cmd run lint
npm.cmd run build
```

Verified locally:

- 6 Vitest tests passed.
- ESLint passed.
- Production build passed.

## Project structure

```text
src/
  App.tsx           Main interface and CSV export
  validator.ts      CIN/LLPIN validation
  validator.test.ts Unit tests
  main.tsx          React entry point
  index.css         Global styles
ai-chats/           Project and AI-assistance documentation
```

## Documentation

- [Detailed project overview](ai-chats/CIN%20Checker%20Project.md)
- [Submission checklist](ai-chats/Submission%20Checklist.md)
- [AI conversation archive](ai-chats/README.md)

## Example identifiers

```text
L17110MH1973PLC019786
AAA-1234
```

## GitHub repository

https://github.com/purvaambadkar/filesure-cin-llpin-checker
