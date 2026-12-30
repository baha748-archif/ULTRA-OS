#!/usr/bin/env bash

set -Eeuo pipefail

readonly PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
readonly DIST_DIR="${DIST_DIR:-${PROJECT_ROOT}/dist}"
readonly SETTINGS_FILE="${PROJECT_ROOT}/config/settings.conf"
readonly PACKAGES_FILE="${PROJECT_ROOT}/config/packages.list"

log() {
    printf '[ULTRA OS] %s\n' "$*"
}

fail() {
    printf '[ULTRA OS] Error: %s\n' "$*" >&2
    exit 1
}

if [[ ! -f "${SETTINGS_FILE}" ]]; then
    fail "Missing settings file: ${SETTINGS_FILE}"
fi

if [[ ! -f "${PACKAGES_FILE}" ]]; then
    fail "Missing package list: ${PACKAGES_FILE}"
fi

source "${SETTINGS_FILE}"

if [[ "${Base:-}" != "Debian" ]]; then
    fail "Unsupported base system: ${Base:-unset}"
fi

if [[ -z "${Version:-}" ]]; then
    fail "Version is not configured"
fi

if [[ "${GITHUB_REF_TYPE:-}" == "tag" && "${GITHUB_REF_NAME:-}" != "v${Version}" ]]; then
    fail "Release tag ${GITHUB_REF_NAME:-unset} does not match configured version v${Version}"
fi

if [[ -z "${Distribution:-}" || -z "${Architecture:-}" ]]; then
    fail "Distribution and architecture must be configured"
fi

if [[ "${ImageType:-}" != "iso-hybrid" ]]; then
    fail "Unsupported image type: ${ImageType:-unset}"
fi

if [[ "${EUID}" -ne 0 ]]; then
    fail "Live-build requires root; rerun with sudo"
fi

if ! command -v lb >/dev/null 2>&1; then
    fail "live-build is not installed; install live-build and the ISO boot tools"
fi

if ! command -v sha256sum >/dev/null 2>&1; then
    fail "sha256sum is required"
fi

if ! command -v xorriso >/dev/null 2>&1; then
    fail "xorriso is required to verify the bootable ISO"
fi

packages="$(sed '/^[[:space:]]*#/d; /^[[:space:]]*$/d' "${PACKAGES_FILE}")"
if [[ -z "${packages}" ]]; then
    fail "Package list is empty"
fi

mkdir -p "${DIST_DIR}"
tmp_dir="$(mktemp -d)"
trap 'rm -rf "${tmp_dir}"' EXIT

mkdir -p "${tmp_dir}/config/package-lists"
printf '%s\n' "${packages}" > "${tmp_dir}/config/package-lists/ultra-os.list.chroot"

log "Building Debian ${Distribution} ${Architecture} live ISO"
(
    cd "${tmp_dir}"
    lb config \
        --mode debian \
        --distribution "${Distribution}" \
        --architectures "${Architecture}" \
        --binary-images "${ImageType}" \
        --bootloaders "syslinux grub-efi" \
        --firmware-chroot false \
        --mirror-bootstrap "http://deb.debian.org/debian" \
        --mirror-chroot "http://deb.debian.org/debian" \
        --mirror-chroot-security "http://security.debian.org/debian-security" \
        --mirror-binary "http://deb.debian.org/debian" \
        --mirror-binary-security "http://security.debian.org/debian-security" \
        --bootappend-live "boot=live components"
    lb build
)

mapfile -t images < <(find "${tmp_dir}" -maxdepth 1 -type f -name '*.iso' -print)
if [[ "${#images[@]}" -ne 1 ]]; then
    fail "Expected one ISO image, found ${#images[@]}"
fi

output="${DIST_DIR}/ultra-os-${Version}-${Architecture}.iso"
cp "${images[0]}" "${output}"
if ! boot_info="$(xorriso -indev "${output}" -report_el_torito plain 2>&1)"; then
    fail "Could not inspect the generated ISO boot catalog"
fi
if ! grep -q 'El Torito boot img' <<< "${boot_info}"; then
    fail "Generated ISO has no El Torito boot image"
fi
if ! grep -E 'El Torito boot img.*BIOS' <<< "${boot_info}" >/dev/null; then
    fail "Generated ISO has no BIOS boot image"
fi
if ! grep -E 'El Torito boot img.*UEFI' <<< "${boot_info}" >/dev/null; then
    fail "Generated ISO has no UEFI boot image"
fi

(
    cd "${DIST_DIR}"
    sha256sum "$(basename "${output}")"
) > "${output}.sha256"

log "Built bootable image ${output}"
log "SHA-256: $(cut -d' ' -f1 "${output}.sha256")"
