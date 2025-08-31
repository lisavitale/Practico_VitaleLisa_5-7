//Funcion WHILE
const resultado = document.getElementById('resultado');
const numeroInput = document.getElementById('numeroInput');
const numContar = document.getElementById('numContar');

numContar.addEventListener('click', () => {
    const numero = parseInt(numeroInput.value);
    let contador = 1;
    let textoWhile = ' ';
    // En este ejemplo, el bucle se ejecutará mientras la variable 'contador'
    // sea menor or igual que el 'numero' que el usuario ingresó.
    // En cada repetición (iteración), se añade el número a la cadena de texto
    // y se incrementa el contador en 1.
    while (contador <= numero) {
        textoWhile += contador + ' ';
        contador++; // Es crucial incrementar el contador para evitar un bucle infinito.
    }
    // Cuando 'contador' es mayor que 'numero', la condición se vuelve falsa y el bucle termina.
    resultado.textContent = textoWhile;
});