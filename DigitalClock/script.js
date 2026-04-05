const clock=document.getElementById("clock");

// arrow function
setInterval(()=>{
    let date=new Date();
    clock.innerHTML=date.toLocaleTimeString();
},1000);


// traditional function

// setInterval(function(){
//     let date=new Date();
//     clock.innerHTML=date.toLocaleTimeString();
// },1000);