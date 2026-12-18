const BasePage = require('./BasePage');

/**
 * Page Object de la página principal (index.html) y su barra de navegación.
 */
class HomePage extends BasePage {
  constructor(page, baseUrl) {
    super(page);
    this.baseUrl = baseUrl;

    // Localizadores
    this.lnkSignUp = page.locator('#signin2');
    this.lnkLogin = page.locator('#login2');
    this.lnkLogout = page.locator('#logout2');
    this.lblNombreUsuario = page.locator('#nameofuser');
    this.listaProductos = page.locator('#tbodyid .card');
  }

  async abrir() {
    await this.page.goto(`${this.baseUrl}/index.html`);
    await this.listaProductos.first().waitFor({ state: 'visible' });
  }

  async abrirRegistro() {
    await this.lnkSignUp.click();
  }

  async abrirLogin() {
    await this.lnkLogin.click();
  }
}

module.exports = HomePage;
