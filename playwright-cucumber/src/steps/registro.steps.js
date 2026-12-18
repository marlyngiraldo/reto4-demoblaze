const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { generarUsuarioUnico } = require('../utils/dataFactory');

Given('que el usuario se encuentra en la página principal de Demoblaze', async function () {
  await this.pages.home.abrir();
});

When('abre el formulario de registro', async function () {
  await this.pages.home.abrirRegistro();
  await this.pages.signUp.esperarVisible();
});

When('ingresa un nombre de usuario único y la contraseña {string}', async function (password) {
  this.testData.usuario = generarUsuarioUnico();
  this.testData.password = password;
  await this.pages.signUp.diligenciar(this.testData.usuario, password);
  this.attach(`Usuario generado: ${this.testData.usuario}`, 'text/plain');
});

When('confirma el registro', async function () {
  this.testData.mensajeAlerta = await this.pages.signUp.confirmar();
});

Then('se muestra el mensaje de alerta {string}', async function (mensajeEsperado) {
  expect(this.testData.mensajeAlerta).toBe(mensajeEsperado);
});
