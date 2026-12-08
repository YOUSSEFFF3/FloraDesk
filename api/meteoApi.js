const URL= "https://api.open-meteo.com/v1/forecast"
export async function getMeteo(lat, long) {
  const response = await axios.get(URL, {
    params: {
      latitude: lat,
      longitude: long,
      current: "temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature,is_day,precipitation",
      timezone: "auto",
      temperature_unit: "celsius",
      wind_speed_unit: "kmh"
    }
  })
  return response.data
}
function alphabetPosition(text) {
  let array =text.split("")
  let sortedText=array.toLowerCase().trim()

  return text;
}