/**
 * Valida el formato de un email
 * @param {string} email
 * @returns {boolean}
 */
function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

console.log(validarEmail("usuario@example.com"));
console.log(validarEmail("correo-invalido"));

