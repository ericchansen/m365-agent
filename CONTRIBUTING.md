# Contributing

Thanks for your interest in contributing! This repo is an open-source reference for publishing agents to Microsoft 365 Copilot.

## How to Help

- **Try a path** and report if it works (or doesn't) — file an issue
- **Add screenshots** to the no-code paths (01, 03, 05)
- **Fix bugs** in the code paths (02, 04, 06, 07)
- **Improve docs** — especially the comparison table

## Structure

Each path is self-contained in `paths/XX-name/`. Don't add cross-path dependencies.

## Code Style

- TypeScript paths: use strict mode, ESM imports
- Python paths: type hints, ruff for formatting
- All paths: minimal dependencies, no frameworks unless required by the path itself
