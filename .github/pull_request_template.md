## What and why

<!-- What changes and why. One issue per pull request: "Closes #123". -->

## Verified

<!-- What you ran and checked: commands, the build, `npm test` and the jQuery lines, browsers, manual steps. -->

## Not verified

<!-- What you could not check and why, e.g. a build that is not wired to the monorepo yet or no access to the private feed. Write "Nothing" if everything was checked. -->

## Checklist

- [ ] `CHANGELOG.md` has an entry under Unreleased, if this fixes a bug or adds a feature in the controls or the MVC and ASP.NET Core wrappers.
- [ ] No credentials in code, configuration, comments or commit messages.
- [ ] No renamed or moved distribution files, and no changed public widget APIs, options, events or global names, unless the issue asks for it.
- [ ] English and Japanese both still work, if output, packaging or localization changed.
- [ ] No build output, `node_modules`, NuGet `packages` folders, tool executables, database files or binaries of 1 MB or more.
- [ ] `CLAUDE.md` and `docs/development.md` are updated, if this changes how something is built or tested.
