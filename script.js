let body=document.querySelector('body');
let hourDive=document.querySelector('.hour');
let minutediv=document.querySelector(".minute");
let seconddiv=document.querySelector(".second");
let moniter=document.querySelector(".moniter")
setInterval(()=>{
    let date=new Date()
    let hours=date.getHours();
    let minute=date.getMinutes();
    let second=date.getSeconds();
     minutediv.innerHTML=`${minute.toString().padStart(2,"0")}`
     seconddiv.innerHTML=`${second.toString().padStart(2,"0")}`
    if(hours>=12){
        moniter.innerHTML="PM"
    }
    else{
          moniter.innerHTML="AM"
    }
    if(hours>12){
    let newHoure=hours-12
    hourDive.innerHTML=`${newHoure.toString().padStart(2,"0")}`
    }
    else{
          hourDive.innerHTML=`${hours.toString().padStart(2,"0")}`
    }
},1000)
 




