import { ELEMENTS } from '../src/data/elements.js';
import { CATEGORIES } from '../src/data/categories.js';
import { MOLECULES } from '../src/data/molecules.js';
import { ROADMAPS } from '../src/data/roadmaps.js';
import { I18N } from '../src/data/i18n.js';

const symbols = new Set();
const atomicNumbers = new Set();
const gridCoords = new Set();

console.log('Running Periodic Table of ML & MLOps integrity checks...');

for (const el of ELEMENTS) {
  if (!el.symbol || symbols.has(el.symbol)) {
    throw new Error(`Invalid or duplicate symbol: ${el.symbol}`);
  }
  if (!Number.isInteger(el.atomicNumber) || atomicNumbers.has(el.atomicNumber)) {
    throw new Error(`Invalid or duplicate atomicNumber: ${el.atomicNumber}`);
  }
  if (!CATEGORIES[el.category]) {
    throw new Error(`Unknown category "${el.category}" for ${el.name}`);
  }
  const coord = `${el.period}-${el.group}`;
  if (gridCoords.has(coord)) {
    throw new Error(`Periodic grid collision at Period ${el.period}, Group ${el.group} (${el.name})`);
  }
  if (!el.docsUrl || !el.docsUrl.startsWith('https://')) {
    throw new Error(`Invalid docsUrl for ${el.name}: ${el.docsUrl}`);
  }
  symbols.add(el.symbol);
  atomicNumbers.add(el.atomicNumber);
  gridCoords.add(coord);
}

for (const mol of MOLECULES) {
  for (const sym of mol.elements) {
    if (!symbols.has(sym)) {
      throw new Error(`Molecule "${mol.name}" references unknown symbol: ${sym}`);
    }
  }
}

for (const rm of ROADMAPS) {
  for (const sym of rm.steps) {
    if (!symbols.has(sym)) {
      throw new Error(`Roadmap "${rm.id}" references unknown symbol: ${sym}`);
    }
  }
}

const enKeys = Object.keys(I18N.en);
const elKeys = Object.keys(I18N.el);
if (enKeys.length !== elKeys.length) {
  throw new Error(`i18n mismatch: EN has ${enKeys.length} keys, EL has ${elKeys.length} keys`);
}

console.log(`✓ Validation Passed: ${ELEMENTS.length} elements, ${MOLECULES.length} molecules, ${ROADMAPS.length} roadmaps, ${enKeys.length} i18n keys.`);
