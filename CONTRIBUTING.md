# Contributing to isleward-addons

Thanks for your interest in improving this project.

## Scope

This repository contains standalone userscript addons for Isleward. Contributions should prioritize:

- readability,
- stability across game updates,
- low-overhead client-side performance,
- clear documentation.

## Ways to contribute

- Bug fixes
- Addon improvements
- Documentation clarifications
- New addons that follow existing userscript patterns

## Development guidelines

1. Keep addons self-contained unless shared logic is clearly repeated.
2. Favor low-risk refactors over broad rewrites.
3. Avoid introducing frameworks or heavy dependencies.
4. Add or update documentation when behavior changes.

## Pull request process

1. Fork and create a feature branch.
2. Make focused changes.
3. Run syntax checks (for example: `node --check <file>.js`).
4. Update `CHANGELOG.md` under `Unreleased`.
5. Open a PR using the template.

## Coding style

- Use meaningful constant names for user-tunable settings.
- Add comments only where intent is non-obvious.
- Preserve existing userscript metadata headers.
- Avoid hidden side effects in event handlers.

## Reporting bugs

Please use the bug-report issue template and include:

- addon name,
- browser + userscript manager,
- exact steps to reproduce,
- expected vs actual behavior,
- any console errors.

## Code of conduct

Be respectful and constructive in all project interactions.
