const { setWorldConstructor, World } = require('@cucumber/cucumber');

/**
 * World personalizado: comparte el navegador, la página y los datos
 * entre los steps de un mismo escenario.
 */
class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.context = null;
    this.page = null;
    this.pages = {};        // instancias de Page Objects
    this.testData = {};     // datos generados durante el escenario (usuario, mensajes, etc.)
  }
}

setWorldConstructor(CustomWorld);
