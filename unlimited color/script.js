const start=document.getElementById("start");
const stop=document.getElementById("stop");

const randomColor=()=>{
const hex='0123456789abcdef';
let color='#';
for(let i=0;i<6;i++){
    color+=hex[Math.floor(Math.random()*16)];
}
 return color;
};


let stoppls;
const startChangeColor=function(){
    if(stoppls==null){
        stoppls = setInterval(changeColor,1000);

    }
        

 function changeColor(){
    document.body.style.backgroundColor=randomColor();
 }
}

const stopChangeColor = function(){
    clearInterval(stoppls);
    stoppls=null;
}



start.addEventListener("click",startChangeColor)
stop.addEventListener("click",stopChangeColor)