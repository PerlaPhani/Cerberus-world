import * as reporter from 'multiple-cucumber-html-reporter';

reporter.generate({
  jsonDir: 'reports/cucumber-json',
  reportPath: 'reports/cucumber-html-report',
  metadata: {
    browser: {
      name: 'chromium',
      version: 'latest',
    },
    device: 'Local Machine',
    platform: {
      name: 'macOS',
      version: 'Sequoia',
    },
  },
  customData: {
    title: 'Cerberus World — Playwright Test Report',
    data: [
      { label: 'Project',   value: 'Cerberus World' },
      { label: 'Release',   value: '1.0.0' },
      { label: 'Framework', value: 'Playwright + TypeScript + Cucumber BDD' },
      { label: 'Executed',  value: new Date().toISOString() },
    ],
  },
});

console.log('Cucumber HTML report generated at: reports/cucumber-html-report/index.html');
