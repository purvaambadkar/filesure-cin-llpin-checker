# CIN Checker Project

## 1. Project overview

**CIN Checker** is a browser-based bulk validation tool for Indian Company Identification Numbers (CIN) and Limited Liability Partnership Identification Numbers (LLPIN). The application is branded **FileSure** in the interface and lets a user enter multiple identifiers, check their structural formats, view decoded CIN segments, and export the results as CSV.

This is a client-side format checker. It does **not** query the Ministry of Corporate Affairs (MCA), verify that an identifier is registered, or confirm a company's active status.

## 2. Implemented functionality

- Accepts one CIN or LLPIN per line.
- Ignores blank lines.
- Normalizes identifiers to uppercase before validation.
- Classifies valid values as `CIN`, `LLPIN`, or `Unknown`.
- Reports an entry-level error for empty or malformed values.
- Decodes valid CIN values into listing status, industry code, state code, incorporation year, and company type code.
- Displays aggregate counts for identifiers checked, valid formats, and invalid formats.
- Exports all checked results to `filesure-validation-results.csv`.
- Sanitizes CSV cells that begin with `=`, `+`, `-`, `@`, tab, or carriage return.
- Uses a responsive interface with a validation table and reset action.

## 3. Technology stack

| Area | Technology |
| --- | --- |
| UI library | React 19 |
| Language | TypeScript 6 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Unit testing | Vitest 5 |
| Linting | ESLint 10 with TypeScript and React Hooks rules |
| Package management | npm |

## 4. Architecture

### Component structure

```text
src/
  main.tsx          React entry point
  App.tsx           Interface, validation state, results table, CSV export
  validator.ts      Identifier validation and CIN decoding
  validator.test.ts Vitest unit tests
  index.css         Global Tailwind CSS entry and base styles
  App.css           Legacy/template component styles, not used by the current App UI
```

### Validation flow

```text
Textarea input
  -> split on new lines
  -> trim and remove blank lines
  -> validateIdentifier(value, sequential id)
  -> Result object
  -> React result state
  -> summary cards and results table
  -> optional CSV export
```

`validateIdentifier` in [src/validator.ts](../src/validator.ts) is the central implementation. It:

1. Trims and uppercases the input.
2. Tests a 21-character CIN pattern.
3. Tests the `AAA-1234` LLPIN pattern.
4. Returns a typed `Result` object containing normalized value, type, validity, error, and applicable decoded fields.

## 5. CIN format implementation

A CIN is considered structurally valid when it matches:

```text
^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$
```

| Segment | Source positions | Meaning used by the app |
| --- | --- | --- |
| Listing | Character 1 | `L` = Listed, `U` = Unlisted |
| Industry code | Characters 2-6 | `industryCode` |
| State code | Characters 7-8 | `state` |
| Incorporation year | Characters 9-12 | `year` |
| Company type | Characters 13-15 | `companyType` |
| Registration sequence | Characters 16-21 | Not decoded into a named field |

Example:

```text
L17110MH1973PLC019786
```

- Listing: Listed
- Industry code: `17110`
- State code: `MH`
- Year: `1973`
- Company type: `PLC`

This structure check does not validate position-specific MCA rules beyond the regular expression.

## 6. LLPIN format implementation

An LLPIN is considered structurally valid when it matches:

```text
^[A-Z]{3}-[0-9]{4}$
```

Example:

```text
AAA-1234
```

The app formats neither the LLPIN nor the result against a live registry.

## 7. Setup and execution

### Prerequisites

- Node.js
- npm

### Install

From the `cin-checker` project directory:

```powershell
npm.cmd install
```

In PowerShell on Windows, use `npm.cmd` to avoid script-execution policy blocking `npm.ps1`. In other terminal environments, use `npm` instead.

### Development server

```powershell
npm.cmd run dev
```

Open the local URL reported by Vite, usually `http://localhost:5173`.

### Production build

```powershell
npm.cmd run build
```

The build runs `tsc -b` and then `vite build`. The deployable output is placed in `dist/`, which is excluded by `.gitignore`.

### Test and lint

```powershell
npm.cmd test
npm.cmd run lint
```

The project currently passes 6 Vitest tests and the ESLint command. These results were verified on 2027-01-01.

## 8. Repository structure

Key paths:

- [README.md](../README.md)
- [package.json](../package.json)
- [src/App.tsx](../src/App.tsx)
- [src/validator.ts](../src/validator.ts)
- [src/validator.test.ts](../src/validator.test.ts)
- [ai-chats/](./)

Generated directories such as `node_modules` and `dist` are ignored.

## 9. Limitations

- No MCA/API integration.
- No registration lookup or active-status lookup.
- No persistent database or backend.
- No authentication or account system.
- Format validation can reject malformed input but cannot prove an identifier is assigned to an active entity.
