const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { generarUsuarioUnico } = require('../utils/dataFactory');

// Precondición: se crea un usuario nuevo por UI (reutilizando el POM de registro)
// para que el escenario sea independiente y no dependa de datos fijos.
Given('que existe un usuario registrado con la contraseña {string}', async function (password) {
  this.testData.usuario = generarUsuarioUnico();
  this.testData.password = password;

  await this.pages.home.abrir();
  await this.pages.home.abrirRegistro();
  const mensaje = await this.pages.signUp.registrar(this.testData.usuario, password);
  expect(mensaje, 'La precondición de registro falló').toBe('Sign up successful.');
  this.attach(`Usuario de prueba: ${this.testData.usuario}`, 'text/plain');
});

When('el usuario inicia sesión con sus credenciales', async function () {
  await this.pages.home.abrirLogin();
  await this.pages.login.iniciarSesion(this.testData.usuario, this.testData.password);
});

Then('el menú muestra el mensaje {string} seguido de su nombre de usuario', async function (saludo) {
  await expect(this.pages.home.lblNombreUsuario).toBeVisible({ timeout: 15000 });
  await expect(this.pages.home.lblNombreUsuario).toHaveText(`${saludo} ${this.testData.usuario}`);
});

Then('se muestra la opción {string} en el menú', async function (opcion) {
  await expect(this.pages.home.lnkLogout).toBeVisible();
  await expect(this.pages.home.lnkLogout).toHaveText(opcion);
});
