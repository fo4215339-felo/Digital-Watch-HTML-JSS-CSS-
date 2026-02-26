function updateclock(){

    const now = new Date();
    const hours = now.getHours().toString().padStart(2,0);
    const meridian= hours>=12 ? "PM":"Am";
    const minutes = now.getMinutes().toString().padStart(2,0);
    const seconds = now.getSeconds().toString().padStart(2,0);
    const timeString = `${hours}:${minutes}:${seconds},${meridian}`
    document.getElementById("clock").textContent=timeString;
}

updateclock();
setInterval(updateclock,1000);