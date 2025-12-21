let hour = document.querySelector(".hour");
let min = document.querySelector(".min");
let sec = document.querySelector(".sec");
let dh=document.querySelector(".dh");
let dm=document.querySelector(".dm");
let ds=document.querySelector(".ds");

setInterval(() => {
    let time = new Date();
    let h = time.getHours();
    let m = time.getMinutes();
    let s = time.getSeconds();

    // Corrected formulas for 12-hour analog clock rotation
    let hrotation = 30 * h + m / 2; 
    let mrotation = 6 * m;
    let srotation = 6 * s;

    // Corrected template literal syntax (using backticks ``) and variable names
    hour.style.transform = `rotate(${hrotation}deg)`;
    min.style.transform = `rotate(${mrotation}deg)`;
    sec.style.transform = `rotate(${srotation}deg)`;
    dh.innerHTML=(h<10?'0'+h:h)>12?h-=12:h;
    dm.innerHTML=m<10?'0'+m:m;;
    ds.innerHTML=s<10?'0'+s:s;;
}, 1000); // Added an interval time (1000ms for per second update)

