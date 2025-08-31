//Funcion FOR
const resultado = document.getElementById('resultado');
const tablaboton = document.getElementById('tablanum');

tablaboton.addEventListener("click", tablas);

function tablas(){
    const num = document.getElementById('numinput').value;
    // Limpiamos el resultado anterior
    resultado.innerHTML = '';

    for (let i = 1; i <= 10; i++) {
        const item = document.createElement('li');
        item.textContent = `${num} x ${i} = ${num * i}`;
        resultado.appendChild(item);
    }
}