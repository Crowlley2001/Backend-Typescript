/** @type {import('ts-jest').JestConfigWithTsJest} */
const { createDefaultPreset } = require('ts-jest');

const tsJestTransformCfg = createDefaultPreset().transform;

module.exports = {
  testEnvironment: "node",
  extensionsToTreatAsEsm: ['.ts'],
  transform: {
    ...tsJestTransformCfg,
  },
  moduleNameMapper: {
   
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
};