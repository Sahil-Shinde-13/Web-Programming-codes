const msg = document.getElementById("msg");
const loc = document.getElementById("loc");



function getLocation(){
    msg.innerText = "Your Location: ";
    loc.innerText = "Fetching Location.....";

    navigator.geolocation.getCurrentPosition((res)=>{
       const latitude = res.coords.latitude;
       const longitude = res.coords.longitude;
       loc.innerText = `Latitude: ${latitude}, Longitude: ${longitude}`;
       console.log(latitude);
       console.log(longitude);
       
       
       
    }, (err)=>{
        loc.innerText = err.message;
    });
}