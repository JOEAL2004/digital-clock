const clock=document.querySelector("#time");
const greeting=document.querySelector("#greeting");
const day=document.querySelector("#day");
const date=document.querySelector("#date");
const togglebutton=document.querySelector('#toggle-format');
const themeButton =
document.querySelector("#theme-toggle");
themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (
        document.body.classList.contains("dark-mode")
    ) {

        themeButton.textContent =
        "☀️ Light Mode";

    } else {

        themeButton.textContent =
        "🌙 Dark Mode";

    }

});
let is24hours=true;

function updateClock(){
  
   let now=new Date();
  const days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const months=["January","February","March","April","May","June","July","August","September","October","November","December"];
  const currentDay=now.getDay();
  const currentDate=now.getDate();
  const currentMonth=now.getMonth();
  const currentYear=now.getFullYear();
  day.textContent=days[currentDay];
  date.textContent=`${months[currentMonth]} ${currentDate}, ${currentYear}`;
  
if(now.getHours()<12){
    greeting.textContent="Good morning";
  } else if(now.getHours()<18){
    greeting.textContent="Good afternoon";
  } else {
    greeting.textContent="Good evening";
  } 
 
  
  let hours=now.getHours();
  let periods="";
  let minutes=now.getMinutes();
  let seconds=now.getSeconds();
  if(!is24hours){
    periods=hours>=12?"PM":"AM";
    hours=hours%12;
    hours=hours==0?12:hours;
  }
      if(hours<10){
        hours='0'+hours;
      }
      if(minutes<10){
        minutes='0'+minutes;
      }
      if(seconds<10){
        seconds='0'+seconds;
      }

  clock.textContent=is24hours?`${hours}:${minutes}:${seconds}`:`${hours}:${minutes}:${seconds} ${periods}`;
}
updateClock();
setInterval(updateClock,1000);
togglebutton.addEventListener('click',function(){
  is24hours=!is24hours;
  if (is24Hour) {
    toggleButton.textContent = "🕒 Switch to 12-Hour";
} else {
    toggleButton.textContent = "🕓 Switch to 24-Hour";
}
updateClock();
});