# Contributing to ULTRA OS

Thanks for helping improve ULTRA OS. The project is an early Debian Live
command-line image for amd64; contributions should keep its scope and current
limitations clear.

## Before opening an issue

- Search existing issues for the same problem or idea.
- Include the release tag, PC architecture, firmware mode (BIOS or UEFI), and
  the exact steps or commands needed to reproduce a bug.
- Do not include passwords, private keys, or other sensitive information.

## Before opening a pull request

- Keep changes focused and explain why they help users.
- Update the README or project site if user-facing behavior changes.
- Run the checks that apply to your change:

  ```bash
  bash -n scripts/build.sh
  bash -n auto/config
  git diff --check
  ```

- For changes to the image build, build the ISO in a Debian Bookworm container
  using the command in the README, then verify its checksum and boot entries.

Pull requests are reviewed before merging. Please do not promise a release date
or claim support for hardware that has not been tested.
