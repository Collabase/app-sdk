import { resolve } from "node:path";

import { scaffoldProject, ScaffoldError } from "./scaffold";
import { EXIT_CODES } from "./exit-codes";

const name = process.argv[2];

if (!name) {
    process.stderr.write("Usage: npm create collabase-app <name>\n");
    process.exit(EXIT_CODES.USAGE);
}

try {
    const { files } = await scaffoldProject({ name, targetDir: resolve(process.cwd(), name) });
    process.stdout.write(`Created ${files.length} files in ${name}.\nNext: cd ${name} && npm install\n`);
} catch (error) {
    if (!(error instanceof ScaffoldError)) throw error;
    process.stderr.write(`${error.message}\n`);
    process.exit(error.exitCode);
}
