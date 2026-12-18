/**
 * Página base: comportamiento común a todos los Page Objects.
 */
class BasePage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Ejecuta una acción que dispara un alert() nativo del navegador,
   * captura su texto, lo acepta y devuelve el mensaje.
   * Demoblaze usa alerts para registro, login fallido y carrito.
   */
  async accionConAlerta(accion, timeout = 15000) {
    const dialogPromise = this.page.waitForEvent('dialog', { timeout });
    await accion();
    const dialog = await dialogPromise;
    const mensaje = dialog.message();
    await dialog.accept();
    return mensaje;
  }
}

module.exports = BasePage;
