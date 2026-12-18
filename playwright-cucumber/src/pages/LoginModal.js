const BasePage = require('./BasePage');

/**
 * Page Object del modal "Log in".
 */
class LoginModal extends BasePage {
  constructor(page) {
    super(page);
    this.modal = page.locator('#logInModal');
    this.txtUsuario = page.locator('#loginusername');
    this.txtPassword = page.locator('#loginpassword');
    this.btnLogin = page.locator('#logInModal button[onclick="logIn()"]');
  }

  async iniciarSesion(usuario, password) {
    await this.txtUsuario.waitFor({ state: 'visible' });
    await this.txtUsuario.fill(usuario);
    await this.txtPassword.fill(password);
    await this.btnLogin.click();
  }
}

module.exports = LoginModal;
