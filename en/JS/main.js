const HuaTioMeVion = document.getElementById("huatiomevion");
const HuaTioMeVion1 = document.getElementById("huatiomevion1")
const KanKin0 = document.getElementById("kankin0");
const KanKin1 = document.getElementById("kankin1");
const KanKin2 = document.getElementById("kankin2");
const KanKin3 = document.getElementById("kankin3");

const VinNuTuaVinKosVionNo = 1200;
const TuaVin = performance.now();
var MuVin = performance.now();
var VinJaJonTuaVin = MuVin-TuaVin;



function TuaVinKosTion(MuVin){
    VinJaJonTuaVin = MuVin-TuaVin;
    if(VinJaJonTuaVin<=VinNuTuaVinKosVionNo){
        HuaTioMeVion.style.opacity= 1-(Math.cos((VinJaJonTuaVin/VinNuTuaVinKosVionNo)*Math.PI/2-0.5*Math.PI));
        requestAnimationFrame(TuaVinKosTion);
    }
    if(VinJaJonTuaVin>VinNuTuaVinKosVionNo){
        HuaTioMeVion.style.zIndex=0;
        HuaTioMeVion.style.display = "none";
        return;
    }

    
}
//This JS animation was only a practice piece; CSS animations really are easier to use.

function HuaTioMeVion1KosVion(){
    HuaTioMeVion1.style.animation = "huatiomevion1kosvion 0.5s ease-in forwards";
}

function doc(){
    HuaTioMeVion1KosVion();
    setTimeout(()=>{window.location.href="doc.html";},500);
}
function cor(){
    HuaTioMeVion1KosVion();
    setTimeout(()=>{window.location.href="cor.html";},500);
}
function qq(){
    alert("The Discord is https://discord.gg/zaAvQKnnC; welcome to join! Let's develop Vaslanvio together!");
}

KanKin0.onclick=cor;
KanKin1.onclick=doc;
KanKin2.onclick=qq;
KanKin3.onclick=()=>{
    HuaTioMeVion1KosVion();
    setTimeout(()=>{window.location.href="./text/main.html";},500);
}

requestAnimationFrame(TuaVinKosTion);

var wordonline = document.createElement("button");
wordonline.id = "wordonline";
document.body.appendChild(wordonline);
wordonline.textContent = "Online vocabulary";
wordonline.onclick=()=>{
    blackdiv.style.animation = "black 0.5s ease-out forwards";
    setTimeout(()=>{window.location.href="./word.html";},500);
}

var grammar = document.createElement("button");
grammar.id = "grammar";
document.body.appendChild(grammar);
grammar.textContent = "Grammar document";
grammar.className = "kankin";
grammar.onclick=()=>{
    blackdiv.style.animation = "black 0.5s ease-out forwards";
    setTimeout(()=>{window.location.href="./grammar.html";},500);
}

var blackdiv = document.createElement("div");
blackdiv.id = "blackdiv";
document.body.appendChild(blackdiv);

var babel = document.createElement("img");
babel.id = "babel";
babel.src = "./picture/babel.webp";
document.body.appendChild(babel);

window.addEventListener("pageshow",(evt)=>{
    if(evt.persisted){
        blackdiv.style.animation="none";
        blackdiv.style.opacity=0;
        HuaTioMeVion1.style.animation="none";
        HuaTioMeVion1.style.opacity=0;
    }
});

var puzzle = document.createElement("button");
puzzle.id = "puzzle";
puzzle.textContent = "Mini-game: Rebuilding Babel";
document.body.appendChild(puzzle);
puzzle.onclick = ()=>{
    blackdiv.style.animation = "black 0.5s ease-out forwards";
    setTimeout(()=>{window.location.href="./littleprogramme/puzzle.html";},500);
}
