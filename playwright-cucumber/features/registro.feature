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
