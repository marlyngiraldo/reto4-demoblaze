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
