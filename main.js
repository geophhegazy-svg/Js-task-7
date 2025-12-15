function updateClock(){
let time = new Date();
let hours = time.getHours();
let minutes = time.getMinutes();
let seconds = time.getSeconds();
let ampm = "" ;
if (hours === 0 ){
    hours = 12 ;
    ampm = "AM"
}else if (hours < 10 ){
    hours =` 0${hours}`;
}else if (hours <12 ){
    hours =` ${hours}`;
    ampm = "AM"
}else if (hours >= 12 ){
    hours = hours -12 ;
    ampm = "PM";
    if (hours < 10 ){
        hours =` 0${hours}`;
    }else{
        hours =` ${hours}`;
    }
};

if (minutes < 10 ){
    minutes =`0${minutes}`;
};

if (seconds < 10 ){
    seconds =`0${seconds}`;
}
document.getElementById("clock").innerHTML =(`${hours}:${minutes}:${seconds} ${ampm}`);
};
setInterval(updateClock,1000);

updateClock()


