// Eagerly re-exported: dynamic import() of this tiny modal wrapper was
// intermittently failing with "Cannot find module" on entry pages after
// deploys. Keeping this module as the import target preserves all call sites
// while guaranteeing the module is part of the main client bundle.
export { default } from './EditEntryHandler';
