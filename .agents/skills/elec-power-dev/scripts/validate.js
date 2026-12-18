#!/usr/bin/env node
/**
 * Validation script for Elec_Power project.
 * Checks JavaScript syntax in all inline <script> blocks across Portal + Units 1-7,
 * and validates Google Apps Script (.gs) files.
 */
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();

const htmlFiles = [
  'index.html',
  'Unit1/index.html',
  'Unit2/index.html',
  'Unit3/index.html',
  'Unit4/index.html',
  'Unit5/index.html',
  'Unit6/index.html',
  'Unit7/index.html'
];

const gsFiles = [
  'Master_Code.gs',
  'Unit1/Code.gs',
  'Unit2/Code.gs',
  'Unit3/Code.gs',
  'Unit4/Code.gs',
  'Unit5/Code.gs',
  'Unit6/Code.gs',
  'Unit7/Code.gs'
];

let failed = 0;

function checkHtmlScripts(relPath) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    console.error(`[MISSING] ${relPath}`);
    failed++;
    return;
  }
  const html = fs.readFileSync(fullPath, 'utf8');
  const scriptMatches = html.match(/<script[\s\S]*?<\/script>/gi) || [];
  let combined = '';
  for (const block of scriptMatches) {
    if (!/\bsrc\s*=/i.test(block.slice(0, block.indexOf('>')))) {
      combined += block.replace(/<\/?script[^>]*>/gi, '') + '\n';
    }
  }
  try {
    new Function(combined);
    console.log(`[OK] ${relPath}`);
  } catch (err) {
    console.error(`[FAIL] ${relPath}: ${err.message}`);
    failed++;
  }
}

function checkGsFile(relPath) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    console.error(`[MISSING] ${relPath}`);
    failed++;
    return;
  }
  const code = fs.readFileSync(fullPath, 'utf8');
  try {
    new Function(code);
    console.log(`[OK] ${relPath}`);
  } catch (err) {
    console.error(`[FAIL] ${relPath}: ${err.message}`);
    failed++;
  }
}

console.log('=== Validating HTML inline scripts ===');
htmlFiles.forEach(checkHtmlScripts);

console.log('\n=== Validating Google Apps Script files ===');
gsFiles.forEach(checkGsFile);

if (failed > 0) {
  console.error(`\nFAILED: ${failed} file(s) had errors.`);
  process.exit(1);
} else {
  console.log('\nALL CHECKS PASSED (16 files verified).');
}
