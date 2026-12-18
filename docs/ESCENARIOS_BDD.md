# Tarea 1 – Escenarios BDD (Gherkin)

Sitio bajo prueba: https://www.demoblaze.com/index.html

4 escenarios en formato **Given / When / Then**, cada uno sobre una funcionalidad distinta. Los 4 están automatizados (2 por herramienta).

| # | Funcionalidad | Escenario | Herramienta | Archivo |
|---|---|---|---|---|
| 1 | Registro de usuario + validación de alerta | Registro exitoso de un usuario nuevo | Playwright | `playwright-cucumber/features/registro.feature` |
| 2 | Login | Inicio de sesión exitoso con credenciales válidas | Playwright | `playwright-cucumber/features/login.feature` |
| 3 | Navegación por categorías + agregar al carrito | Agregar un celular al carrito desde la categoría Phones | Cypress | `cypress-cucumber/cypress/e2e/features/carrito.feature` |
| 4 | Proceso de compra + validación de modal | Compra exitosa de un producto del carrito | Cypress | `cypress-cucumber/cypress/e2e/features/compra.feature` |

---

## Escenario 1 – Registro de usuario (Playwright)

```gherkin
@registro @playwright
Feature: Registro de usuario en Demoblaze
  Como visitante de la tienda Demoblaze
  Quiero crear una cuenta de usuario
  Para poder iniciar sesión y realizar compras

  Scenario: Registro exitoso de un usuario nuevo
    Given que el usuario se encuentra en la página principal de Demoblaze
    When abre el formulario de registro
    And ingresa un nombre de usuario único y la contraseña "Reto4*2026"
    And confirma el registro
    Then se muestra el mensaje de alerta "Sign up successful."
```

## Escenario 2 – Login (Playwright)

```gherkin
@login @playwright
Feature: Inicio de sesión en Demoblaze
  Como usuario registrado de Demoblaze
  Quiero iniciar sesión con mis credenciales
  Para acceder a mi cuenta y comprar productos

  Scenario: Inicio de sesión exitoso con credenciales válidas
    Given que existe un usuario registrado con la contraseña "Reto4*2026"
    When el usuario inicia sesión con sus credenciales
    Then el menú muestra el mensaje "Welcome" seguido de su nombre de usuario
    And se muestra la opción "Log out" en el menú
```

## Escenario 3 – Agregar al carrito (Cypress)

```gherkin
@carrito @cypress
Feature: Agregar productos al carrito de compras
  Como cliente de la tienda Demoblaze
  Quiero navegar por categorías y agregar productos al carrito
  Para comprarlos posteriormente

  Scenario: Agregar un celular al carrito desde la categoría Phones
    Given que el cliente se encuentra en la página principal de Demoblaze
    When navega a la categoría "Phones"
    And selecciona el producto "Samsung galaxy s6"
    And agrega el producto al carrito
    Then se muestra la alerta "Product added"
    And el carrito contiene el producto "Samsung galaxy s6" con precio "360"
```

## Escenario 4 – Proceso de compra (Cypress)

```gherkin
@compra @cypress
Feature: Proceso de compra en Demoblaze
  Como cliente de la tienda Demoblaze
  Quiero completar el formulario de pedido
  Para finalizar la compra de los productos de mi carrito

  Scenario: Compra exitosa de un producto del carrito
    Given que el cliente tiene el producto "Sony vaio i5" en el carrito
    When abre el formulario de pedido desde el carrito
    And diligencia los datos de la orden con la información del cliente
    And confirma la compra
    Then se muestra el modal de confirmación "Thank you for your purchase!"
    And el modal muestra el nombre del cliente y el monto "790"
```

---

### Criterios de diseño
- **Independencia:** cada escenario crea sus propias precondiciones (usuario nuevo, producto en carrito); ningún escenario depende de otro ni de datos fijos en el sitio.
- **Datos únicos:** el usuario se genera con timestamp para evitar el error *"This user already exist."*.
- **Lenguaje de negocio:** los pasos describen el comportamiento, no los clics ni los selectores (eso vive en los Page Objects).
- **Tags:** permiten ejecutar por herramienta (`@playwright`, `@cypress`) o por funcionalidad (`@registro`, `@login`, `@carrito`, `@compra`).
