// ESTRELLAS FUGACES
function crearEstrella(){
    const estrella = document.createElement("div");
    estrella.classList.add("estrella");
    estrella.style.left = Math.random() * window.innerWidth + "px";
    estrella.style.top = Math.random() * 200 + "px";
    document.body.appendChild(estrella);
    setTimeout(()=>{ estrella.remove(); }, 3000);
}
setInterval(crearEstrella, 300);

// CORAZONES Y FLORES LATERALES
function crearCorazon(){
    const cor = document.createElement("div");
    cor.classList.add("corazon");
    cor.innerText = "❤️";
    cor.style.left = Math.random()*60 + "px";
    cor.style.top = window.innerHeight + "px";
    document.querySelector(".izquierda").appendChild(cor);
    setTimeout(()=>{ cor.remove(); }, 6000);
}
setInterval(crearCorazon, 400);

function crearFlor(){
    const flor = document.createElement("div");
    flor.classList.add("flor");
    flor.innerText = "🌸";
    flor.style.left = Math.random()*60 + "px";
    flor.style.top = window.innerHeight + "px";
    document.querySelector(".derecha").appendChild(flor);
    setTimeout(()=>{ flor.remove(); }, 7000);
}
setInterval(crearFlor, 500);

// TEXTO DE PANTALLA SECUNDARIA
const texto = `Hoy, en el Día de la Mujer, quiero tomar un momento para decirte algo que quizás no escuchas lo suficiente: admiro y respeto profundamente la mujer que eres. Sé que ser mujer no es fácil, que cargar con expectativas, desafíos y momentos difíciles es parte de la vida, y aun así tú lo haces con una fuerza y una dignidad que me inspiran.

Cada día veo cómo enfrentas la vida con valentía, cómo te mantienes firme ante lo que otros tal vez no podrían, y cómo, a pesar de todo, mantienes tu esencia, tu ternura y tu luz. Esa capacidad de ser fuerte y sensible a la vez, de luchar por lo que quieres y al mismo tiempo cuidar de quienes te rodean, es algo que me deja sin palabras.

Quiero que recuerdes siempre que eres increíblemente valiosa, que tu fuerza interior es admirable y que nadie puede quitarte la grandeza que llevas dentro. No solo eres una mujer fuerte, sino también hermosa en su manera de ser, auténtica y capaz de iluminar cualquier lugar con su presencia.

Estoy orgulloso de conocerte, de cada momento compartido y de ver, incluso en los detalles más pequeños, la grandeza de la mujer que eres. Te quiero mucho, y quiero que sepas que siempre voy a celebrar tus logros, tus esfuerzos y la persona increíble que eres. Que nunca olvides tu fuerza, tu valor y la capacidad que tienes de hacer del mundo un lugar mejor simplemente siendo tú.

Gracias por ser tan valiosa, tan auténtica y tan maravillosa. Hoy y siempre, quiero que sientas que eres admirada, respetada y muy querida. 🌸💛

Te quiero, Foster 💜`;

document.querySelector(".boton").addEventListener("click", ()=>{
    document.getElementById("pantallaCompleta").style.display = "flex";
    maquinaEscribir(texto, document.getElementById("textoCompleto"), 0);
});

// MÁQUINA DE ESCRIBIR
function maquinaEscribir(texto, elemento, i){
    if(i < texto.length){
        elemento.innerHTML += texto.charAt(i);
        i++;
        setTimeout(()=>{maquinaEscribir(texto, elemento, i)}, 20);
    }
}

// CERRAR PANTALLA SECUNDARIA AL HACER CLIC
document.getElementById("pantallaCompleta").addEventListener("click", ()=>{
    document.getElementById("pantallaCompleta").style.display = "none";
    document.getElementById("textoCompleto").innerHTML = "";
});