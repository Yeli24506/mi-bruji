function aceptar() {

    document.getElementById("inicio").style.display = "none";

    document.getElementById("final").style.display = "block";

    lluviaCorazones();

}

function rechazar() {

    document.getElementById("respuesta").innerHTML =
    "¿Segura, mi brujita? 🥺❤️";

}

function lluviaCorazones() {

    setInterval(function() {

        let corazon = document.createElement("div");

        corazon.classList.add("lluvia");

        corazon.innerHTML = "❤️";

        corazon.style.left = Math.random() * 100 + "vw";

        document.body.appendChild(corazon);

        setTimeout(function() {
            corazon.remove();
        }, 4000);

    }, 250);

}