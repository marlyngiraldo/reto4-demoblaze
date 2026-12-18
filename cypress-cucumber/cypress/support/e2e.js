// Archivo de soporte global de Cypress (se carga antes de cada feature).

// Demoblaze lanza en ocasiones errores JS propios del sitio que no afectan el flujo
// probado; se ignoran para que no rompan la ejecución.
Cypress.on('uncaught:exception', () => false);
