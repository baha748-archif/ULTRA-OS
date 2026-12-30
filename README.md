<div align="center">

# ULTRA OS

### A small, bootable Debian Live starting point.

Try a minimal Linux system from a USB drive. No installation required.

[Visit the project site](https://baha748-archif.github.io/ULTRA-OS/) ·
[Browse releases](https://github.com/baha748-archif/ULTRA-OS/releases) ·
[العربية](README.ar.md) · [Read the getting-started guide](#try-it)

<img src="docs/assets/og-card.svg" alt="ULTRA OS — a small, bootable Linux starting point" width="900">

![Build](https://github.com/baha748-archif/ULTRA-OS/actions/workflows/build.yml/badge.svg?branch=main)
![Latest release](https://img.shields.io/github/v/release/baha748-archif/ULTRA-OS?include_prereleases&label=latest%20release)
![License](https://img.shields.io/badge/license-not%20published-lightgrey)

</div>

> **Early preview:** ULTRA OS is a work in progress. The current image is a
> text-only Debian Live system for 64-bit PCs. It does not include a graphical
> desktop or an installer.

## What it is

ULTRA OS is a small Debian-based live system that boots from a USB drive and
gives you a temporary Linux command line without changing your computer's
installed operating system. It is built with Debian Live tools and a short,
reviewable package list.

| | Current image |
| --- | --- |
| Project version | 2.0 (pre-release in development) |
| Base | Debian 12 (Bookworm) |
| Architecture | 64-bit PC (`amd64`) |
| Boot | Legacy BIOS and UEFI; Secure Boot must be disabled |
| Interface | Console / command line |
| Install to disk | Not available yet |

## Download

Download the `.iso` and matching `.sha256` file from
[GitHub Releases](https://github.com/baha748-archif/ULTRA-OS/releases). The
first public image is not published yet; successful version tags will publish
their ISO automatically.
The [project site](https://baha748-archif.github.io/ULTRA-OS/) shows the latest
published version and direct download links.

Always verify the ISO before writing it to a USB drive:

```bash
sha256sum --check ultra-os-2.0.0-alpha.1-amd64.iso.sha256
```

The checksum file and ISO must be in the same directory. The filename above is
an example; use the exact filenames from the release.

## Try it

1. Download the ISO and its checksum from the same release.
2. Verify the checksum using the command above.
3. Write the ISO to a USB drive using a trusted image writer, such as GNOME
   Disks or balenaEtcher. **Writing an image erases the selected USB drive.**
4. Restart your PC, choose the USB drive in its boot menu, and turn off Secure
   Boot if your firmware requires it.
5. Choose the live option. The live session runs from the USB drive and memory;
   it is not an installer.

## Build from source

Build on an `amd64` Linux host with Docker installed and running:

```bash
docker run --rm --privileged \
  --volume "$PWD:/workspace" \
  --workdir /workspace \
  debian:bookworm \
  bash -Eeuo pipefail -c '
    apt-get update
    apt-get install --yes --no-install-recommends \
      ca-certificates debian-archive-keyring debootstrap dosfstools \
      genisoimage grub-efi-amd64-bin isolinux live-build mtools \
      squashfs-tools syslinux syslinux-common syslinux-utils xorriso
    bash scripts/build.sh
  '
```

The build checks that the resulting hybrid ISO has BIOS and UEFI boot entries,
then writes the image and a SHA-256 checksum to `dist/`. Review
[`config/packages.list`](config/packages.list) to see what is included.

## Project status

This is an early, community-facing project—not a production-ready operating
system. The first priority is making the live image dependable and documenting
exactly what it can and cannot do. There is no desktop, disk installer,
Secure-Boot signature, or published license yet. Until a license is added,
please do not assume the ULTRA OS project code can be reused or redistributed.

## Project goals

- Keep the live image lightweight.
- Make the first boot straightforward and well documented.
- Keep system configuration and included packages transparent.

## Contribution

To contribute and collaborate, contact
[abc6491862@gmail.com](mailto:abc6491862@gmail.com), open an
[issue](https://github.com/baha748-archif/ULTRA-OS/issues/new/choose), or read
the [contribution guide](CONTRIBUTING.md).

## Acknowledgements

ULTRA OS is built on Debian and Debian Live. We are grateful to the Debian
project and the maintainers of the software included in the image.
