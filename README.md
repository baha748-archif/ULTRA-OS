
# ULTRA OS

A Debian-based operating system.

## Version
1.0

## Architecture
Debian GNU/Linux, amd64

## Components
- Debian Live bootable ISO
- Live system with a console interface
- Custom package list and automated build workflow

## Project Goals
- Lightweight system
- Simple interface
- System customization
- Bootable ISO release

## Status
Development

## Build

Install Debian's `ca-certificates`, `debian-archive-keyring`, `live-build`,
`debootstrap`, `genisoimage`, `squashfs-tools`, `syslinux`, `syslinux-utils`,
`grub-efi-amd64-bin`, and `xorriso` packages, then run the build as root:

```bash
sudo bash scripts/build.sh
```

The build creates `dist/ultra-os-1.0-amd64.iso` and its SHA-256 checksum.
The ISO is a hybrid bootable Debian Live image for amd64 systems (Legacy BIOS,
UEFI with Secure Boot disabled, and USB boot); it currently provides a console
interface and does not install itself to disk.
