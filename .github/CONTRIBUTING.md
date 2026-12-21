# Contributing to Ignite UI for jQuery

This repository holds all of Ignite UI for jQuery: the open-source controls, the commercial controls, the ASP.NET
MVC and ASP.NET Core wrappers, the samples, some apps and the build. [`LICENSE`](../LICENSE) says which files are open
source. [`docs/development.md`](../docs/development.md) describes the layout and how to build, lint and test.

## Issues

Open an issue with one of the forms:

| Form | For |
|---|---|
| Bug | something that does not work as it should |
| Feature request | something the product should be able to do |
| Question | how to do something with the controls |
| Work item | build, test and maintenance work, by the people who work on this repository |

A good bug report has the smallest code that shows the problem, the expected and the actual result, and the versions.

Add the label of the control or area to the issue too (`grid`, `combo`, `themes`, …). A pull request gets these
labels by itself (see [Changes](#changes)).

## Status labels

The `status:` labels say where an issue or a pull request stands. Set them as you go, and remove the one before.

### Development, on issues and pull requests

| Label | When |
|---|---|
| `status: in-review` | The first status of an issue. Set it if it is missing. |
| `status: in-development` | You start to work on the issue. Assign it to yourself if nobody has it. |
| `status: resolved` | You have fixed it and there is an open pull request for every branch it applies to. |

A review can also end without a fix. Then one of these is the only status:

| Label | When |
|---|---|
| `status: by-design` | What the issue describes is how the feature is meant to work. |
| `status: third-party-issue` | It is a problem, but its cause is not in our code, for example in how a browser renders or runs scripts. |
| `status: not-to-fix` | The cause is in our code, but it stays as it is, because a fix would need a change of the design and be very risky. |
| `status: cannot-reproduce` | The steps do not show the problem. |
| `status: duplicate` | Another issue describes the same. Link to it in a comment. |

### Testing, on pull requests

| Label | When |
|---|---|
| `status: awaiting-test` | The first status of a pull request. Set it when you open one. |
| `status: in-test` | You start to test the pull request. |
| `status: verified` | You have tested it, the issue is fixed, and the automated tests it needs are in. |
| `status: not-fixed` | You have tested it and can still reproduce the issue. Assign the developer again. |

### Localization, on issues and pull requests

| Label | When |
|---|---|
| `status: pending-localization` | The change adds or changes texts that need a translation. Keep the other status, and assign someone to translate. |
| `status: localized` | The translations are in this pull request, or were merged with another one. |

## Severity

Every bug gets a `severity:` label. When in doubt, start with medium; a developer looks at it again while investigating.

| Label | Meaning |
|---|---|
| `severity: low` | Not or barely noticeable, in uncommon use. The feature works. |
| `severity: medium` | Noticeable, but only in scenarios that are not common. The main functions of the feature work; new behavior or integrations can be affected. |
| `severity: high` | Noticeable in common scenarios. It affects users significantly, and one or more of the main functions of the feature do not work as they should. |
| `severity: critical` | In the core scenarios (80% of the use). Users notice it at once and cannot go on, for example because an exception is thrown or the UI breaks. |

## Changes

1. **Branch** from `master`, in this repository (`<user>/<topic>`) or in a fork.
2. **Make the change**, for one issue only. Open another issue for anything else you find. Public options, methods,
   events, global names and the files of the packages stay as they are, unless the issue asks for it.
3. **Test it.** A bug fix has a test that fails without it and passes with it; new code has tests that cover it.
   [`tests/README.md`](../tests/README.md) says how to write them. CI fails when the coverage falls.
4. **Document** new public options, methods and events in their doc comments, as the
   [API documentation guidelines](https://github.com/IgniteUI/ignite-ui/wiki/API-Documentation-Guidelines) describe.
   English and Japanese texts ship together.
5. **Add an entry** under *Unreleased* in [`CHANGELOG.md`](../CHANGELOG.md), if the change fixes a bug or adds a feature
   in the controls or the wrappers. The comment at the top of the file says how.
6. **Run the checks:**

   ```bash
   npm ci
   npm run lint
   npm test
   ```

7. **Commit** with a message of the form `type(scope): summary`, with the control or area as the scope:
   `fix(igHGrid): pass callbacks to each grid`.
8. **Open a pull request** against `master`, with a title of the same form. The description names the issue it closes
   (`Closes #123`), or `Part of #123` when more is left to do. The template asks what you verified and what you could
   not.

Remember the labels: `status: resolved` on the issue, once there is a pull request for every branch it applies to, and
`status: awaiting-test` on the pull request. The labels of the controls and areas are set for you: a workflow
(`label-pull-requests.yml`) adds them when the pull request is opened, from the files it changes. A pull request from
a fork gets them when a maintainer runs that workflow for it.

A pull request is merged when its checks pass, it is approved, and it has been tested and has `status: verified`.

**From a fork:** the commands above work without access to Infragistics' private package feed. `npm ci` then leaves out
the data visualization modules, `npm test` the specs that need them, and `npm run build` builds the product without
them; the [development guide](../docs/development.md#without-access-to-the-private-feed) says what it contains. The tests and the
product build among the checks of the pull request still need the feed, and fail for a fork at present. Say in the pull
request what you could not run.

### Fixes for earlier versions

The branches named after a version (`24.1`, `23.1`, …) are for the service releases of that version. When a fix applies to
several versions, make it in the oldest one first and take it from there to each newer one and to `master`:

1. Branch from the oldest version it applies to, and open a pull request against that version's branch.
2. Branch from the next version, take the commit over with `git cherry-pick <commit>`, and open a pull request
   against that version's branch.
3. Repeat the second step up to `master`.

## Testing a pull request

1. Set `status: in-test` on the pull request.
2. On the branch the pull request goes into, follow the steps of the issue and see the problem. Check that the issue
   describes it correctly.
3. Check out the pull request merged into that branch, as CI builds it:

   ```bash
   git fetch https://github.com/IgniteUI/ignite-ui.git +refs/pull/<number>/merge
   git checkout -q FETCH_HEAD
   ```

   To change something, check out the pull request's own branch instead: `gh pr checkout <number>`.
4. Follow the steps again, and say in the pull request what you tried and what happened.
5. Set `status: verified` when the issue is fixed, or `status: not-fixed` when you can still reproduce it.
