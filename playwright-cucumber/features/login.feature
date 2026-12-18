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
