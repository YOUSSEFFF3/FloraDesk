import { cities } from "./plants.js";
import { getMeteo } from "./meteoApi.js";

const METEO_SEARCH_BTN=document.querySelector(".affiche-ville")
const METEO_SEARCH_INPUT=document.querySelector(".combobox-input")

let villeMenu=document.querySelector("#cityList")
function villeButton() {
    cities.forEach(element => {
        villeMenu.innerHTML+=
        `<option value="${element.city}" data-id="${element.id}">${element.city}</option>`       
    });   
}
let citie_name="ocean"
let longetud=0
let latutud=0
villeButton()
METEO_SEARCH_INPUT.addEventListener("input", (e) => {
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
METEO_SEARCH_BTN.addEventListener("click",async (e)=>{
    try {
        const meteo = await getMeteo(latutud,longetud)
        let current_Weather =meteo.current
        console.log(meteo)
        document.querySelector(".citie-Name").innerHTML=citie_name
        document.querySelector(".temperature").innerHTML=current_Weather.apparent_temperature+" °C"
        document.querySelector(".Vent").innerHTML=current_Weather.wind_speed_10m+" Km/h"
        document.querySelector(".Precipitation").innerHTML=current_Weather.precipitation+" mm"
        document.querySelector(".pourcentage-pluie").innerHTML=current_Weather.relative_humidity_2m+" %"
    } catch (error) {
        console.error(error)
    }
})
// 