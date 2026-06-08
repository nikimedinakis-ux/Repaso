function convertir(){
    let numero = document.getElementById("numero").value;
    let origen = parseInt(document.getElementById("origen").value);
    let destino = parseInt(document.getElementById("destino").value);
    if(numero == ""){
        alert("Ingrese un número");
        return;
    }
    let decimal = parseInt(numero, origen);
    if(isNaN(decimal)){
        alert("Número no válido para esa base");
        return;
    }
    let resultado = decimal.toString(destino);
    document.getElementById("resultado").value =
    resultado.toUpperCase();
    document.getElementById("numero").value = "";
    document.getElementById("origen").selectedIndex = 0;
    document.getElementById("destino").selectedIndex = 0;
}