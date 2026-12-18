/**
 * Page Object del detalle de producto (prod.html).
 */
class ProductPage {
  elements = {
    nombre: () => cy.get('#tbodyid .name'),
    precio: () => cy.get('#tbodyid .price-container'),
    btnAgregarCarrito: () => cy.contains('#tbodyid a.btn-success', 'Add to cart'),
  };

  validarProductoCargado(nombre) {
    this.elements.nombre().should('have.text', nombre);
  }

  agregarAlCarrito() {
    this.elements.btnAgregarCarrito().should('be.visible').click();
  }
}

export default new ProductPage();
