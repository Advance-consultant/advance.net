# SheetJS Community Edition

`xlsx-0.20.3.tgz` was downloaded over HTTPS from the official, versioned distribution:
https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz

SHA-256: `8dc73fc3b00203e72d176e85b50938627c7b086e607c682e8d3c22c02bb99fe8`

The npm lockfile also records the tarball integrity. Keep this tarball with the
frontend when copying or committing the project; `npm ci` resolves it locally.
The Apache 2.0 license and notices are included in the unmodified archive.

The vendor recommends this distribution and vendoring:
https://docs.sheetjs.com/docs/getting-started/installation/nodejs/

The public npm `xlsx@0.18.5` is obsolete. This update preserves the application's
existing SheetJS APIs and fixes the prototype-pollution and ReDoS issues patched
in 0.19.3 and 0.20.2 respectively. It does not imply immunity from future issues.
Monitor the official security advisories: https://git.sheetjs.com/sheetjs/sheetjs/security

Verification: `npm test` includes real XLSX write/read round trips for all three
export workflows; the local browser smoke test also downloads and reads a workbook.
