import { cities } from "../Data/plants.js";
import { getMeteo } from "../api/meteoApi.js";

const meteo_search_btn = document.querySelector(".affiche-ville")
const meteo_search_input = document.querySelector(".combobox-input")

let villeMenu = document.querySelector("#cityList")
function villeButton() {
    cities.forEach(element => {
        villeMenu.innerHTML +=
            `<option value="${element.city}">`
    });
}
let citie_name = "ocean"
let longetud = 0
let latutud = 0
villeButton()
meteo_search_input.addEventListener("input", (e) => {
    const citie = cities.find(c => c.city === e.target.value)
    if (citie) {
        latutud = citie.lat
        longetud = citie.long
        citie_name = citie.city
    } else {
        latutud = 0
        longetud = 0
        citie_name = "ocean"
         
    }
})
meteo_search_btn.addEventListener("click", async (e) => {
    try {
         if ((latutud == 0)&&(longetud == 0)) {
        throw new Error("Oops.location undefind")
        } 
        const meteo = await getMeteo(latutud, longetud)
        let current_Weather = meteo.current
        console.log(meteo)
        document.querySelector(".citie-Name").innerHTML = citie_name
        document.querySelector(".temperature").innerHTML = current_Weather.apparent_temperature + " °C"
        document.querySelector(".Vent").innerHTML = current_Weather.wind_speed_10m + " Km/h"
        document.querySelector(".Precipitation").innerHTML = current_Weather.precipitation + " mm"
        document.querySelector(".pourcentage-pluie").innerHTML = current_Weather.relative_humidity_2m + " %"
   
    } catch (error) { 
        Swal.fire({
            icon: "error",
            title: error.message,
            text: "sorry , we cant get this location so we deside to let you try again" ,
        });
    }
})
// 
