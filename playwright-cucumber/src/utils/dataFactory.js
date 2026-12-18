/**
 * Genera un nombre de usuario único para que el registro no falle
 * con "This user already exist." al ejecutar las pruebas varias veces.
 */
function generarUsuarioUnico(prefijo = 'reto4qa') {
  const random = Math.random().toString(36).substring(2, 7);
  return `${prefijo}_${Date.now()}_${random}`;
}

module.exports = { generarUsuarioUnico };
