function mostrarSeleccion() {
    var radios = document.getElementsByName('opciones');
    
    for (var i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            
            document.getElementById('resultado').textContent = 'Selección: ' + radios[i].value;
            break;
        }
    }
}
