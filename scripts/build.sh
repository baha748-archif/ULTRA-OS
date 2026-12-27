#!/usr/bin/env bash

set -Eeuo pipefail

readonly PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
readonly DIST_DIR="${DIST_DIR:-${PROJECT_ROOT}/dist}"
readonly SETTINGS_FILE="${PROJECT_ROOT}/config/settings.conf"
readonly PACKAGES_FILE="${PROJECT_ROOT}/config/packages.list"
readonly OUTPUT_NAME="${OUTPUT_NAME:-ultra-os-1.0.tar.gz}"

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

mkdir -p "${DIST_DIR}"
tmp_dir="$(mktemp -d)"
trap 'rm -rf "${tmp_dir}"' EXIT

package_dir="${tmp_dir}/ultra-os"
mkdir -p "${package_dir}/config"

cp "${SETTINGS_FILE}" "${PACKAGES_FILE}" "${package_dir}/config/"
cp "${PROJECT_ROOT}/README.md" "${package_dir}/README.md"

packages="$(sed '/^[[:space:]]*#/d; /^[[:space:]]*$/d' "${PACKAGES_FILE}")"
if [[ -z "${packages}" ]]; then
    fail "Package list is empty"
fi

printf 'ULTRA OS %s\nBase: %s\nPackages:\n%s\n' \
    "${Version}" "${Base}" "${packages}" > "${package_dir}/MANIFEST.txt"

output="${DIST_DIR}/${OUTPUT_NAME}"
tar -C "${tmp_dir}" -czf "${output}" ultra-os

sha256sum "${output}" > "${output}.sha256"

log "Built ${output}"
log "SHA-256: $(cut -d' ' -f1 "${output}.sha256")"
