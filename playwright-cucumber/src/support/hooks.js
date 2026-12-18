const fs = require('fs');
const path = require('path');
const { BeforeAll, AfterAll, Before, After, Status, setDefaultTimeout } = require('@cucumber/cucumber');
const playwright = require('playwright');
const config = require('./config');
const HomePage = require('../pages/HomePage');
const SignUpModal = require('../pages/SignUpModal');
const LoginModal = require('../pages/LoginModal');

setDefaultTimeout(config.defaultTimeout);

let browser;

BeforeAll(async function () {
  fs.mkdirSync(config.screenshotsDir, { recursive: true });
  browser = await playwright[config.browser].launch({
    headless: config.headless,
    slowMo: config.slowMo,
  });
});

Before(async function () {
  // Contexto nuevo por escenario = cookies/sesión limpias (escenarios independientes)
  this.context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  this.page = await this.context.newPage();
  this.pages = {
    home: new HomePage(this.page, config.baseUrl),
    signUp: new SignUpModal(this.page),
    login: new LoginModal(this.page),
  };
});

After(async function (scenario) {
  // EVIDENCIA: screenshot automático cuando el escenario falla.
  // Se guarda en reports/screenshots y además se adjunta al reporte HTML de Cucumber.
  if (scenario.result && scenario.result.status === Status.FAILED && this.page) {
    const safeName = scenario.pickle.name.replace(/[^a-zA-Z0-9-_]+/g, '_');
    const filePath = path.join(config.screenshotsDir, `FALLO_${safeName}_${Date.now()}.png`);
    const image = await this.page.screenshot({ path: filePath, fullPage: true });
    this.attach(image, 'image/png');
    this.attach(`URL al momento del fallo: ${this.page.url()}`, 'text/plain');
  }
  if (this.context) await this.context.close();
});

AfterAll(async function () {
  if (browser) await browser.close();
});
