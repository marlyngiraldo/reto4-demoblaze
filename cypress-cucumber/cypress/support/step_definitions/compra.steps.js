import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import HomePage from '../../pages/HomePage';
import ProductPage from '../../pages/ProductPage';
import CartPage from '../../pages/CartPage';
import OrderModal from '../../pages/OrderModal';

// Precondición: el producto se agrega al carrito por UI reutilizando los Page Objects.
Given('que el cliente tiene el producto {string} en el carrito', (producto) => {
  const alertStub = cy.stub().as('alertaCarrito');
  cy.on('window:alert', alertStub);

  HomePage.visitar();
  HomePage.seleccionarProducto(producto);
  ProductPage.validarProductoCargado(producto);
  ProductPage.agregarAlCarrito();
  cy.get('@alertaCarrito', { timeout: 15000 }).should('have.been.calledWithMatch', 'Product added');

  CartPage.visitar();
  CartPage.elements.filaProducto(producto).should('be.visible');
});

When('abre el formulario de pedido desde el carrito', () => {
  CartPage.abrirFormularioPedido();
  OrderModal.elements.modal().should('be.visible');
});

When('diligencia los datos de la orden con la información del cliente', () => {
  cy.fixture('cliente').then((cliente) => {
    cy.wrap(cliente).as('cliente');
    OrderModal.diligenciar(cliente);
  });
});

When('confirma la compra', () => {
  OrderModal.comprar();
});

Then('se muestra el modal de confirmación {string}', (titulo) => {
  OrderModal.elements.confirmacion().should('be.visible');
  OrderModal.elements.tituloConfirmacion().should('have.text', titulo);
});

Then('el modal muestra el nombre del cliente y el monto {string}', (monto) => {
  cy.get('@cliente').then((cliente) => {
    OrderModal.elements
      .detalleConfirmacion()
      .should('contain.text', `Amount: ${monto} USD`)
      .and('contain.text', `Name: ${cliente.nombre}`)
      .and('contain.text', `Card Number: ${cliente.tarjeta}`);
  });
  OrderModal.cerrarConfirmacion();
});
