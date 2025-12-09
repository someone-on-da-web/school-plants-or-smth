
let myimage=document.querySelector("#planta1");
let myimage2=document.querySelector("#planta2");
let myimage3=document.querySelector("#planta3");
let myimage4=document.querySelector("#planta4");
let myimage5=document.querySelector("#planta5");
let myimage6=document.querySelector("#planta6");
let numerot = 1;
let numerol = 1;
let numerof = 1;
let numerom = 1;

let tomagoal = 0; 
let limogoal = 0; 
let mangogoal = 0; 
let florgoal = 0;


let cantidadestomateras = 0;
let cantidadesfloreras = 0;
let cantidadesmangeras = 0;
let cantidadeslimoneras = 0;

function date(){
let pap = prompt("que dias es?");
let papm = prompt("que mes es?");
let papa = prompt("que año es?");
let mensajeh1=document.getElementById("dias");
mensajeh1.textContent= pap + "/" + papm + "/" + papa;
}

function pen(){
let seg = prompt("que debemos hacer?");
let mensajeh1=document.getElementById("pwe");
mensajeh1.textContent= seg;
}

function goals(){
tomagoal = parseInt(prompt("cuantos tomates?")); 
limogoal = parseInt(prompt("cuantos limones?"));
mangogoal = parseInt(prompt("cuantos mangos?"));
florgoal = parseInt(prompt("cuantas flores?"));



if (!tomagoal) {
        alert("Operacion cancelada.");
        return;
    }
    if (!limogoal) {
        alert("Operacion cancelada.");
        return;
    }
    if (!florgoal) {
        alert("Operacion cancelada.");
        return;
    }
    if (!mangogoal) {
        alert("Operacion cancelada.");
        return;
    }
    

let mensajeh1=document.getElementById("tomateg");
mensajeh1.textContent="meta de tomates = " + tomagoal;

let mensajeh2=document.getElementById("limoneg");
mensajeh2.textContent="meta de limones = " + limogoal;

let mensajeh3=document.getElementById("floreg");
mensajeh3.textContent="meta de flores = " + florgoal;

let mensajeh4=document.getElementById("mangog");
mensajeh4.textContent="meta de mangos = " + mangogoal;
}

function tomate(){
if (florgoal === 0 ) {
            alert("pon una meta primero");
}
else {
myimage.src="tomate.png";

let mensajeht=document.getElementById("catidadt");
cantidadestomateras = numerot++;
mensajeht.textContent=cantidadestomateras;
}
}

function flore(){
    if (florgoal === 0 ) {
            alert("pon una meta primero");
}
else {
myimage2.src="flor.png";

let mensajeht=document.getElementById("catidadf");
cantidadesfloreras = numerof++;
mensajeht.textContent=cantidadesfloreras;
}
}

function mengo(){
    if (florgoal === 0 ) {
            alert("pon una meta primero");
}
else {
myimage3.src="mango.png";

let mensajeht=document.getElementById("catidadm");
cantidadesmangeras = numerom++;
mensajeht.textContent=cantidadesmangeras;

}
}

function limone(){
    if (florgoal === 0 ) {
            alert("pon una meta primero");
}
else {
myimage4.src="limon.png";


let mensajeht=document.getElementById("catidadl");
cantidadeslimoneras = numerol++;
mensajeht.textContent=cantidadeslimoneras;
}
}

function cut1(){
    if (florgoal === 0 ) {
            alert("pon una meta primero");
}
else {
    if (myimage.src.endsWith("tomate.png")) {
myimage.src="nada.png";
let mensajeh1=document.getElementById("tomatesc");
mensajeh1.textContent="tomates = " + cantidadestomateras;

}

if (cantidadestomateras >= tomagoal ) {
            alert("meta de tomates alcanzada");
            let mensajeh1=document.getElementById("tomateg");
            mensajeh1.textContent="meta de tomates = yap!";

}

        numerot = 0;
        cantidadestomateras = 0;
        document.getElementById("catidadt").textContent = cantidadestomateras;

}
}

function cut2(){
    if (florgoal === 0 ) {
            alert("pon una meta primero");
}
else {
if (myimage2.src.endsWith("flor.png")) {
myimage2.src="nada.png";

let mensajeh1=document.getElementById("floresc");
mensajeh1.textContent="flores = " + cantidadesfloreras;
}
if (cantidadesfloreras >= florgoal ) {
            alert("meta de flores alcanzada");
            let mensajeh1=document.getElementById("floreg");
            mensajeh1.textContent="meta de flores = yap!";

}
        numerof = 0;
        cantidadesfloreras = 0;
        document.getElementById("catidadf").textContent = cantidadesfloreras;
}
}

function cut3(){

if (florgoal === 0 ) {
            alert("pon una meta primero");
}
else {
    
if (myimage3.src.endsWith("mango.png")) {
myimage3.src="nada.png";

let mensajeh1=document.getElementById("mangosc");
mensajeh1.textContent="mangos = " + cantidadesmangeras;
}
if (cantidadesmangeras >= mangogoal ) {
            alert("meta de mangos alcanzada");

            let mensajeh1=document.getElementById("mangog");
            mensajeh1.textContent="meta de mangos = yap!";

}

        numerom = 0;
        cantidadesmangeras = 0;
        document.getElementById("catidadm").textContent = cantidadesmangeras;
}
}

function cut4(){
    if (florgoal === 0 ) {
            alert("pon una meta primero");
}
else {
    if (myimage4.src.endsWith("limon.png")) {

let mensajeh1=document.getElementById("limonesc");
mensajeh1.textContent="limones = " + cantidadeslimoneras;
}

if (cantidadeslimoneras >= limogoal ) {
            alert("meta de limones alcanzada");

            let mensajeh1=document.getElementById("limoneg");
            mensajeh1.textContent="meta de limones = yap!";

}

        numerol = 0;
        cantidadeslimoneras = 0;
        document.getElementById("catidadl").textContent = cantidadeslimoneras;
}
}