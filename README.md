# Impresa Facture downloads

| App               | Download                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------- |
| Production        | [Current production installers](https://github.com/aladinez/impresa-facture-releases/releases/tag/production) |
| Staging (testing) | [Current staging installers](https://github.com/aladinez/impresa-facture-releases/releases/tag/staging)       |

Choose one installer: **Windows x64 EXE**, **Mac Apple Silicon DMG**, or **Mac Intel DMG**. Update archives, JSON files and GitHub's generated source archives do not need manual installation.

Both apps check for signed updates at startup, download automatically, then show **Installer et redémarrer**. Staging and production use separate API environments and update feeds. Save your work before restarting.

Production installers are customer releases under the owner’s accepted unsigned OS distribution policy. Apple notarization and Windows Authenticode are deferred until requested. Tauri updates remain signed. Keep system security settings enabled.

## Release process

1. Merge the application PR after **Validate** passes.
2. Production desktop installers are built from the exact tested commit and stored in a draft archive with a SHA-256 checksum, then production approval is offered. Staging remains paused to reduce hosting costs.
3. Approve the single **production** Environment request. Production customer web and API deploy (keeping `@app/admin` paused unless separately promoted) and production desktop publishes with the **same version and source commit**.
4. The production workflow succeeds after the prepared desktop files publish and the public update feed is verified. Its summary links the installers.

Only approve the latest candidate. No manual workflow dispatch, version entry or second production approval is required in the normal flow.

The runtime controller scripts are maintained in the private application repository and synchronized here automatically with each ready staging candidate. The protected workflow is installed separately through a reviewed maintainer change; routine bot pushes do not modify workflow files. Application source, updater private keys and customer data remain private. Production data is never copied from staging.

## One-time credentials and recovery

The private application's Actions secret `RELEASE_ASSETS_TOKEN` needs Contents read/write on this releases repository. The protected production job uses its own `GITHUB_TOKEN` to publish already prepared production files; it needs no token or access to the private repository. Keep the existing required reviewer and bypass restrictions.

For failed builds/uploads, rerun the failed jobs. Production verifies the prepared archive checksum before changing web/API and publishes desktop afterward. Published installers are never overwritten; retries can finish a failed channel upload. The obsolete `DESKTOP_DISPATCH_TOKEN` is no longer used.

`Impresa release automation` is the commit author used by the existing repository-scoped deploy key. It prepares candidates and synchronizes this controller; it does not approve production or create a GitHub account.

## Admin-only candidates

An isolated admin change can queue an admin scope through the same protected workflow. The summary names its admin revision and the required customer API/web baseline. After owner approval, staging and that baseline are rechecked, only admin deploys, and desktop steps validate the candidate then leave installers and update feeds unchanged. Shared/API/dependency/infrastructure changes retain the complete release and checksum-pinned desktop preparation. Candidate/controller synchronization never modifies this repository's workflow or reviewer settings.
