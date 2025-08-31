const resultado = document.getElementById("resultado")
const sumaBoton = document.getElementById("suma")
const restaBoton = document.getElementById("resta")
const multiplicacionBoton = document.getElementById("multiplicacion")
const divisionBoton = document.getElementById("division")

sumaBoton.addEventListener("click", suma);
restaBoton.addEventListener("click", resta);
multiplicacionBoton.addEventListener("click", multiplicacion);
divisionBoton.addEventListener("click", division);

function suma(){
    const num1 = document.getElementById("num1").value
    const num2 = document.getElementById("num2").value
    return resultado.innerHTML = parseFloat(num1) + parseFloat(num2)
}
function resta(){
    const num1 = document.getElementById("num1").value
    const num2 = document.getElementById("num2").value
    return resultado.innerHTML = parseFloat(num1) - parseFloat(num2)
}
function multiplicacion(){
    const num1 = document.getElementById("num1").value
    const num2 = document.getElementById("num2").value
    return resultado.innerHTML = parseFloat(num1) * parseFloat(num2)
}
function division(){
    const num1 = document.getElementById("num1").value
    const num2 = document.getElementById("num2").value
    return resultado.innerHTML = parseFloat(num1) / parseFloat(num2)
}