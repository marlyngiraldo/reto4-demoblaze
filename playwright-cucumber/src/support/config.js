// Parámetros de ejecución. Se pueden sobrescribir con variables de entorno (útil en Jenkins).
module.exports = {
  baseUrl: process.env.BASE_URL || 'https://www.demoblaze.com',
  headless: (process.env.HEADLESS || 'true').toLowerCase() !== 'false',
  browser: process.env.BROWSER || 'chromium', // chromium | firefox | webkit
  slowMo: Number(process.env.SLOW_MO || 0),
  defaultTimeout: Number(process.env.STEP_TIMEOUT || 60000),
  screenshotsDir: 'reports/screenshots',
};
