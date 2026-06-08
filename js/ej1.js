function verificar(){
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let correo = document.getElementById("correo").value;
    let edad = document.getElementById("edad").value;
    if(
        nombre == "" ||
        apellido == "" ||
        correo == "" ||
        edad == ""
    ){
        alert("Debe llenar todos los campos");
    }
    else{
        alert("Formulario enviado correctamente");
        document.getElementById("nombre").value = "";
        document.getElementById("apellido").value = "";
        document.getElementById("correo").value = "";
        document.getElementById("edad").value = "";
    }
}