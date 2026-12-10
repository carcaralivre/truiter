#!/bin/sh
set -eu
exec sh "$(dirname "$0")/release.sh" sources
