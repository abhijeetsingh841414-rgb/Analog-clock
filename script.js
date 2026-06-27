const clockMark = document.querySelector('.clock');
let hr = document.getElementById('hour');
let min = document.getElementById('min');
let sec = document.getElementById('sec');
let tickSound = document.getElementById('tick-sound');

for(let i = 0; i < 60; i++){
    if(i % 5 === 0) continue;
    let mark = document.createElement('mark');
    mark.classList.add('mark');
    mark.style.transform = `rotate(${i * 6}deg)`;
    clockMark.appendChild(mark);
}

// function startClock(){
//     displayTime();
//     setInterval(displayTime, 1000);
// }

function displayTime(){

    let date = new Date();

    // let today =date.getDate();
    // document.getElementById('date').innerText =today;

    document.getElementById('date').innerText = `${date.getDate()}/${date.getMonth()}/${date.getFullYear()}`;

    let hh = date.getHours();
    let mm = date.getMinutes();
    let ss = date.getSeconds();

    let hRotation = 30*hh + mm/2;
    let mRotation = 6*mm;
    let sRotation = 6*ss;

    hr.style.transform = `rotate(${hRotation}deg)`;
    min.style.transform = `rotate(${mRotation}deg)`;
    sec.style.transform = `rotate(${sRotation}deg)`;

    tickSound.currentTime = 0;
    tickSound.play();

}

setInterval(displayTime, 1000)