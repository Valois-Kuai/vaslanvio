const KanKin0 = document.getElementById("d0");
const KanKin1 = document.getElementById("d1");
const KanKin2 = document.getElementById("d2");
const KanKin3 = document.getElementById("d3");
const KanKin4 = document.getElementById("d4");
const HuaTioMeVion = document.getElementById("huatiomevion");

function DownLoad(sus){
    const a = document.createElement("a");

    if(sus==0){
        a.href="./file/vaslanvio.xlsx";
        a.download="vaslanvio.xlsx";
    }
    if(sus==1){
        a.href="./file/vaslanvio-font-and-codepoints.rar";
        a.download="vaslanvio-font-and-codepoints.rar";
    }
    if(sus==2){
        a.href="./file/vaslanvio-character-etymology.xlsx";
        a.download="vaslanvio-character-etymology.xlsx";
    }
    if(sus==3){
        a.href="./file/vaslanvio-optional-grammar-rules.pdf";
        a.download="vaslanvio-optional-grammar-rules.pdf";
    }
    
    if(sus==4){
        a.href="./file/vaslanvio-vocabulary.xlsx";
        a.download="vaslanvio-vocabulary.xlsx";
    }
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

KanKin0.onclick = () => DownLoad(0); //I really can't understand this so-called closure style
KanKin1.onclick = () => DownLoad(1);
KanKin2.onclick = () => DownLoad(2);
KanKin4.onclick = () => DownLoad(4);

setTimeout(()=>{
    HuaTioMeVion.style.zIndex=0;
    HuaTioMeVion.style.display = "none";
},500)

