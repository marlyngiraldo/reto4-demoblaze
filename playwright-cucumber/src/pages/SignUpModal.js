const BasePage = require('./BasePage');

/**
 * Page Object del modal "Sign up".
 */
class SignUpModal extends BasePage {
  constructor(page) {
    super(page);
    this.modal = page.locator('#signInModal');
    this.txtUsuario = page.locator('#sign-username');
    this.txtPassword = page.locator('#sign-password');
    this.btnSignUp = page.locator('#signInModal button[onclick="register()"]');
  }

  async esperarVisible() {
    await this.txtUsuario.waitFor({ state: 'visible' });
  }

  async diligenciar(usuario, password) {
    await this.esperarVisible();
    await this.txtUsuario.fill(usuario);
    await this.txtPassword.fill(password);
  }

  /** Confirma el registro y devuelve el texto del alert que muestra el sitio. */
  async confirmar() {
    return this.accionConAlerta(() => this.btnSignUp.click());
  }

  /** Flujo completo, reutilizado como precondición en otros escenarios. */
  async registrar(usuario, password) {
    await this.diligenciar(usuario, password);
    const mensaje = await this.confirmar();
    await this.modal.waitFor({ state: 'hidden' });
    return mensaje;
  }
}

module.exports = SignUpModal;
