let button=document.getElementById("btn");
let input=document.getElementById("city-input");
let citytime=document.getElementById("city-time");
let citytemp=document.getElementById("city-temp");
let cityname=document.getElementById("city-name");

async function get(cityname) {
    let promise= await fetch(`https://api.weatherapi.com/v1/current.json?key=d4cdd2483c5248daa0054642262006&q=${cityname}&aqi=yes`);
    return await promise.json();
    
}
button.addEventListener("click", async() =>
    {
    const value=input.value;
    const result=await get(value);
   cityname.innerText  =`${result.location.name},${result.location.region} ,${result.location.country}`
   citytime.innerText= `${result.location.localtime}`;
   citytemp.innerText=`${result.current.temp_c}`;
   
     
});