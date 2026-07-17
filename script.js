      let country="Asia/Kolkata";
        const options={ weekday:'long' , year: 'numeric',month:'long',day:'numeric'};
        setInterval(() => {
    let a = new Date();
    let time = a.toLocaleTimeString("en-US", {
        timeZone: country
    });
    let date = a.toLocaleDateString("en-US", {
        timeZone: country,
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
    document.getElementById("time").innerHTML =
        time + "<br>on " + date;
}, 1000);
         function changeCountry(timezone,countryName){
            country=timezone;
         document.getElementById("countryInfo").innerHTML="This is the current time of "+countryName+".";
         }