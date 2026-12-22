#!/usr/bin/env bash
# Build both packages, install the built files in an empty folder, test those.
set -euo pipefail
cd "$(dirname "$0")"
out=$(mktemp -d)
trap 'rm -rf "${out:?}"' EXIT
cp -rL python typescript "$out/"

cd "$out/typescript"
npm install --silent --no-audit --no-fund --no-package-lock
npm run --silent build
npm pack --silent --pack-destination "$out"
mkdir "$out/js" && cd "$out/js"
echo '{"type":"module"}' > package.json
npm install --silent --no-audit --no-fund "$out"/regelex-sdk-*.tgz
cp -r "$out/typescript/test" .
node --test
cat > use.ts <<'TS'
import { Regelex } from "@regelex/sdk";
const act = await new Regelex().getAct({ celex: "32016R0679" });
// @ts-expect-error celex is required
await new Regelex().getAct({});
const requested: string = act.requested;
TS
"$out/typescript/node_modules/.bin/tsc" --noEmit --strict --target es2022 --module nodenext use.ts

cd "$out/python"
uv build --quiet --out-dir "$out/dist"
cd "$out"
uv run --quiet --no-project --isolated --with "$out"/dist/*.whl --with pytest pytest -q python/tests

if [ -n "${1:-}" ]; then mkdir -p "$1" && cp "$out"/*.tgz "$out"/dist/*.whl "$out"/dist/*.tar.gz "$1"; fi
