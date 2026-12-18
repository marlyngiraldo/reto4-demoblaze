import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import HomePage from '../../pages/HomePage';
import ProductPage from '../../pages/ProductPage';
import CartPage from '../../pages/CartPage';

Given('que el cliente se encuentra en la página principal de Demoblaze', () => {
  HomePage.visitar();
});

When('navega a la categoría {string}', (categoria) => {
  HomePage.navegarACategoria(categoria);
});

When('selecciona el producto {string}', (producto) => {
  HomePage.seleccionarProducto(producto);
  ProductPage.validarProductoCargado(producto);
});

When('agrega el producto al carrito', () => {
  // Se registra un stub para capturar el alert() nativo que lanza el sitio.
  const alertStub = cy.stub().as('alerta');
  cy.on('window:alert', alertStub);
  ProductPage.agregarAlCarrito();
});

Then('se muestra la alerta {string}', (mensaje) => {
  cy.get('@alerta', { timeout: 15000 }).should('have.been.calledWithMatch', mensaje);
});

Then('el carrito contiene el producto {string} con precio {string}', (producto, precio) => {
  HomePage.irAlCarrito();
  CartPage.validarProducto(producto, precio);
});
