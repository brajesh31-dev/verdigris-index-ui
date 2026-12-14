# Release checks

The exact main revision must pass gallery/browser and offline pack tests, Pages, CodeQL, dependency, secret and malware checks. Confirm the live Pages revision marker and no unresolved issues or pull requests. Dispatch the GitHub Release with that full revision and check the version tag, component and umbrella archives, source ZIP and checksums.

Then publish and authenticate installations from GitHub Packages for each exact version. GitHub Releases, Pages, GitHub Packages and any GitHub-based CDN are separate. Public npm is owner-managed and is not a target of these workflows.
