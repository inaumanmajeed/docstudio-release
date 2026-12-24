#!/usr/bin/env node
import { realpathSync } from 'node:fs';
import { stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { CONFIG_FILENAME, renderConfigFile } from './config-file.js';
async function exists(path) {
    try {
        await stat(path);
        return true;
    }
    catch {
        return false;
    }
}
export async function runInit(cwd, log) {
    const target = join(cwd, CONFIG_FILENAME);
    if (await exists(target)) {
        log(`${CONFIG_FILENAME} already exists, left unchanged`);
        return;
    }
    await writeFile(target, renderConfigFile(), 'utf8');
    log(`wrote ${CONFIG_FILENAME}`);
}
async function main() {
    const command = process.argv[2];
    if (command !== 'init') {
        process.stderr.write('usage: docstudio init\n');
        process.exitCode = 1;
        return;
    }
    await runInit(process.cwd(), (line) => {
        process.stdout.write(`${line}\n`);
    });
}
function isInvokedDirectly() {
    if (process.argv[1] === undefined)
        return false;
    try {
        return import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href;
    }
    catch {
        return false;
    }
}
const invokedDirectly = isInvokedDirectly();
if (invokedDirectly) {
    main().catch((error) => {
        process.stderr.write(`${String(error)}\n`);
        process.exitCode = 1;
    });
}
