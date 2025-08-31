//funcion SWITCH CASE
const numeroInput = document.getElementById('numeroInput');
const evaluarBtn = document.getElementById('evaluarBtn');
const resultadoSwitch = document.getElementById('resultadoSwitch');

evaluarBtn.addEventListener('click', () => {
    const numero = parseInt(numeroInput.value);

    // Validamos que el número esté en el rango esperado
    if (isNaN(numero) || numero < 1 || numero > 3) {
        resultadoSwitch.textContent = 'Por favor, ingresa un número válido del 1 al 3.';
        return; // Detenemos la ejecución si el número no es válido
    }

    let mensaje;

    // ----- Ejemplo de SWITCH CASE -----
    // La declaración 'switch' evalúa una expresión y, dependiendo del resultado,
    // ejecuta la cláusula 'case' correspondiente.
    switch (numero) {
        case 1:
            mensaje = 'Elegiste el número uno.';
            break;
        case 2:
            mensaje = 'Elegiste el número dos.';
            break;
        case 3:
            mensaje = 'Elegiste el número tres.';
            break;
        default:
            // El caso 'default' se ejecuta si no hay ninguna coincidencia.
            // Aunque la validación de arriba previene esto, es una buena práctica incluirlo.
            mensaje = 'Número no reconocido.';
            break;
    }

    resultadoSwitch.textContent = mensaje;
});