let contador = 0;
function aumentarContador() {
    contador++;
    document.getElementById("titulo").innerText = contador;
    // innertex > atualiza um valor q ja exista ou cria um valor
}


function diminuirContador() {
    contador--;
    document.getElementById("titulo").innerText = contador;


}

function aumentarPlacar() {
    contador++;
    document.getElementById("tatu").innerText = contador;
}

function diminuirPlacar() {
    contador--;
    document.getElementById("tatu").innerText = contador;
}