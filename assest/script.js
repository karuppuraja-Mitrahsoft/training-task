function validation(){
     
    const now = new Date();

    document.getElementById("current-year").innerHTML= now.getFullYear();
    document.getElementById("current-month").innerHTML= now.getMonth() + 1;
    document.getElementById("current-date").innerHTML= now.getDate();
    document.getElementById("current-hour").innerHTML = now.getHours();
    document.getElementById("current-minute").innerHTML = now.getMinutes();
    document.getElementById("current-second").innerHTML = now.getSeconds();
    document.getElementById("current-millisec").innerHTML= now.getMilliseconds();
    document.getElementById("local-date-time").innerHTML= now.toLocaleString();
    document.getElementById("utc").innerHTML= now.toUTCString();
    document.getElementById("utc-milliseconds").innerHTML= now.getUTCMilliseconds();

}
function reset(){
   document.getElementById("current-year").innerHTML="";
    document.getElementById("current-month").innerHTML="";
    document.getElementById("current-date").innerHTML="";
    document.getElementById("current-hour").innerHTML ="";
    document.getElementById("current-minute").innerHTML ="";
    document.getElementById("current-second").innerHTML ="";
    document.getElementById("current-millisec").innerHTML="";
    document.getElementById("local-date-time").innerHTML="";
    document.getElementById("utc").innerHTML= "";
    document.getElementById("utc-milliseconds").innerHTML= "";
}