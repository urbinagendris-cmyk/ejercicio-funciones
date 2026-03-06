function calcukarSalarioNeto() {

}
function calcularSalarioBruto() {
    
}
function calcularAuxilioTransporte() {


}
function calcularValorHorasExtras() {

}
function calcularDeducciones() {

}


let valorHora =Number(prompt("Ingrese el valor de la hora: "))
let cantidadHoras = Number(prompt("Ingrese la cantidad de horas trabajadas"));


let repetir = true;
while (!repetir) {
    calcularSalarioBruto();
    let opcion = prompt("Desea resgistrar otro salario? 1. Si 2. No");
    if (opcion === "2") {
        repetir = false;     
    }
}