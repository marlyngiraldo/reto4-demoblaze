/**
 * Page Object de la página principal: categorías y listado de productos.
 */
class HomePage {
  elements = {
    categoria: (nombre) => cy.contains('#itemc', nombre),
    tarjetasProducto: () => cy.get('#tbodyid .card'),
    producto: (nombre) => cy.contains('#tbodyid .card-title a', nombre),
    lnkCarrito: () => cy.get('#cartur'),
  };

  visitar() {
    cy.visit('/index.html');
    this.elements.tarjetasProducto().should('have.length.greaterThan', 0);
  }

  navegarACategoria(nombre) {
    this.elements.categoria(nombre).click();
  }

  seleccionarProducto(nombre) {
    this.elements.producto(nombre).should('be.visible').click();
  }

  irAlCarrito() {
    this.elements.lnkCarrito().click();
  }
}

export default new HomePage();
