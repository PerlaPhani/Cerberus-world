import * as reporter from 'multiple-cucumber-html-reporter';

reporter.generate({
  jsonDir: 'reports/cucumber-json',
  reportPath: 'reports/cucumber-html-report',
  metadata: {
    browser: { name: 'chrome', version: 'latest' },
    device: 'Local Machine',
    platform: { name: 'macOS', version: 'Sequoia' },
  },
  customData: {
    title: 'Cerberus World — Cypress Test Report',
    data: [
      { label: 'Project',     value: 'Cerberus World' },
      { label: 'Release',     value: '1.0.0' },
      { label: 'Framework',   value: 'Cypress + TypeScript + Cucumber BDD' },
      { label: 'Execution',   value: 'Feature-level parallel' },
      { label: 'Executed',    value: new Date().toISOString() },
    ],
  },
});

console.log('Report generated: reports/cucumber-html-report/index.html');
