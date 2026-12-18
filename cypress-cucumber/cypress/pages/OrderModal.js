/**
 * Page Object del modal "Place order" y del modal de confirmación de compra.
 */
class OrderModal {
  elements = {
    modal: () => cy.get('#orderModal'),
    txtNombre: () => cy.get('#name'),
    txtPais: () => cy.get('#country'),
    txtCiudad: () => cy.get('#city'),
    txtTarjeta: () => cy.get('#card'),
    txtMes: () => cy.get('#month'),
    txtAnio: () => cy.get('#year'),
    btnPurchase: () => cy.get('#orderModal button[onclick="purchaseOrder()"]'),
    // Modal de confirmación (SweetAlert)
    confirmacion: () => cy.get('.sweet-alert', { timeout: 15000 }),
    tituloConfirmacion: () => cy.get('.sweet-alert h2'),
    detalleConfirmacion: () => cy.get('.sweet-alert p.lead'),
    btnOk: () => cy.get('.sweet-alert button.confirm'),
  };

  diligenciar(cliente) {
    this.elements.txtNombre().should('be.visible').type(cliente.nombre);
    this.elements.txtPais().type(cliente.pais);
    this.elements.txtCiudad().type(cliente.ciudad);
    this.elements.txtTarjeta().type(cliente.tarjeta);
    this.elements.txtMes().type(cliente.mes);
    this.elements.txtAnio().type(cliente.anio);
  }

  comprar() {
    this.elements.btnPurchase().click();
  }

  cerrarConfirmacion() {
    this.elements.btnOk().click();
  }
}

export default new OrderModal();
