const { defineConfig } = require('cypress');
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');
const { createEsbuildPlugin } = require('@badeball/cypress-cucumber-preprocessor/esbuild');

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL || 'https://www.demoblaze.com',
    specPattern: 'cypress/e2e/features/**/*.feature',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1366,
    viewportHeight: 768,
    defaultCommandTimeout: 15000,
    pageLoadTimeout: 60000,
    retries: { runMode: 1, openMode: 0 },

    // ===== EVIDENCIAS =====
    screenshotOnRunFailure: true,             // screenshot automático en cada fallo
    screenshotsFolder: 'reports/screenshots',
    video: true,                              // video de cada feature ejecutado
    videosFolder: 'reports/videos',
    trashAssetsBeforeRuns: true,

    // Reporte JUnit (lo consume Jenkins). El reporte HTML de Cucumber se configura
    // en .cypress-cucumber-preprocessorrc.json
    reporter: 'junit',
    reporterOptions: {
      mochaFile: 'reports/junit/cypress-junit-[hash].xml',
      toConsole: false,
    },

    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);
      on('file:preprocessor', createBundler({ plugins: [createEsbuildPlugin(config)] }));
      return config;
    },
  },
});
