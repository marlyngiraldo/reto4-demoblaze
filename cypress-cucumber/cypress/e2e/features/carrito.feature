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
