# Overview  
Ignite UI for jQuery Full version accepts contributions, as long as they follow the guidelines explained below. When contributing you would have to follow these steps:

1. Fork the repository
2. Perform the changes in your fork
3. Create a pull request with your changes and reference the issue you're working on

Your pull request will undergo a review and if approved will be merged. All checks for the pull request should pass before a pull request is merged.

In order to perform all the necessary checks before pulling your changes in, you need to run  

    npm ci
    npm run build

# Workflow
When working on an issue for the Ignite UI for jQuery repository, you need to be aware of and to follow a correct status workflow. Since there's no labels like we have on GitHub, please follow these guidelines.

## Development - applicable to pull requests
1. Set the review status of the PR to `Wait for author`

## Testing - applicable to pull requests
1. After you test the PR, if it's approved for merging (the issue is fixed), change the status from `Wait for author` to `Approve`.

# Fixing a bug  
When fixing a bug you need to follow these guidelines:

1. Leave a comment above your change in the format `<initials> <date> <Issue Number|Issue Link> <Comment for the change>`
   * e.g. `K.D. June 28th, 2016 #1234 Adding this comment as an example`
   * e.g. `K.D. June 28th, 2016 https://github.com/IgniteUI/ignite-ui/issues/1234 Adding this comment as an example`
2. Write unit tests that cover your change. The test should fail prior to your change and pass after it
3. Run `npm run lint` and `npm test` and make sure they both pass
4. Pull request your changes and reference the issue. Use the following title/description format.
   * Title: `<Issue Number> <Change Title>` Description: `closes <Issue Number> <Longer Description>`
   * e.g. Title: `#123 Changing foo to bar` Description: `closes #123`
5. Don't forget to make the necessary status updates, as described in the workflow section.

When bug fixes are applicable to multiple branches, there will be additional steps between 3 and 4. So if let’s say we have a 16.2, 17.1, and a master branch the process will look like this:

1.	If the bug is in 16.2, then switch the branch your branching from to 16.2. For code example purposes let's say the new branch is called `fixing-bug-162`.
2.	Commit your changes to your `fixing-bug-162` branch.
3.	Push and PR to the 16.2 branch.
4.	Switch to the 17.1 branch.
5.  Create a new branch.  For code example purposes let's say the new branch is called `fixing-bug-171`.
6.  Cherry pick your commit from the `fixing-bug-162` branch: `git cherry-pick fixing-bug-162`
7.  Push to your `fixing-bug-171` branch and PR to the 17.1 branch.
8.	Repeat steps 4-7 for all other applicable branches including `master`.

# New feature development
In order to contribute code to a new feature, you need to follow these guidelines.

1. Work on implementation in your fork
2. Follow a test-driven development process (TDD) to ensure full code coverage, or make sure that you include unit tests that cover all of the newly added code
3. Document all newly added public methods, events, and options [Documentation Guideline](https://github.com/IgniteUI/ignite-ui/wiki/API-Documentation-Guidelines)
4. Make sure all static code analysis and unit tests pass before opening a pull request
5. Reference the issue you've been working on in your pull request
6. Don't forget to make the necessary status updates, as described in the workflow section.

# Testing a PR
In order to test a pull request that is awaiting test, perform the following actions.

1. Checkout the master branch locally. *Depending on the PR target this can also be a version branch.*
2. Verify that the issue describes correctly the current behavior of the feature/control.
3. If you reproduce the issue, checkout the pull request locally.

  Replace the `<PULL_ID>` with the respective pull number in the following:
  ```bash
  git fetch IgniteUI +refs/pull/<PULL_ID>/merge
  git checkout -qf FETCH_HEAD
  ```
  > Note that the above assumes the remote for this repo is "IgniteUI" but "https://github.com/IgniteUI/ignite-ui.git" can be used as well. This uses a detached and temporary ref to quickly get PR merged state the same as the CI builds so there's no branch to dispose of after switching away. If you do want to make some changes, consider creating a branch from the pull request one or check out the [Checking out pull requests locally](https://help.github.com/articles/checking-out-pull-requests-locally/) article.
4. Verify that the expected behavior is observed with the changes in the pull request.
5. Return the pull request in a not fixed state if you're still reproducing the issue.
6. Don't forget to make the necessary status updates, as described in the workflow section.
