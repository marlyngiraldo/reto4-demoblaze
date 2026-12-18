/**
 * Page Object del carrito (cart.html).
 * Columnas de la tabla: 0 imagen | 1 título | 2 precio | 3 acción (Delete)
 */
class CartPage {
  elements = {
    filas: () => cy.get('#tbodyid tr', { timeout: 20000 }),
    filaProducto: (nombre) => cy.contains('#tbodyid tr', nombre, { timeout: 20000 }),
    total: () => cy.get('#totalp'),
    btnPlaceOrder: () => cy.contains('button', 'Place Order'),
  };

  visitar() {
    cy.visit('/cart.html');
  }

  validarProducto(nombre, precio) {
    this.elements.filaProducto(nombre).within(() => {
      cy.get('td').eq(1).should('have.text', nombre);
      cy.get('td').eq(2).should('have.text', precio);
    });
  }

  abrirFormularioPedido() {
    this.elements.filas().should('have.length.greaterThan', 0);
    this.elements.btnPlaceOrder().click();
  }
}

export default new CartPage();
