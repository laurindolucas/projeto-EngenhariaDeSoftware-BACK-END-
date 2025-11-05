import axios from "axios";
import { Weather } from "../models/weatherModel.js";

const WEATHER_API_KEY = "88fb1367ca32cd633aaaa9802008440e";

export async function getWeatherByCity(city) {
  const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${city},BR&limit=1&appid=${WEATHER_API_KEY}`;
  const geoRes = await axios.get(geoUrl);
  if (!geoRes.data.length) throw new Error("Cidade não encontrada");
  const { lat, lon } = geoRes.data[0];

  const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric&lang=pt_br`;
  const weatherRes = await axios.get(weatherUrl);
  const data = weatherRes.data;

  const entry = await Weather.create({
    city,
    state: data.sys.country,
    temperature: data.main.temp,
    description: data.weather[0].description,
  });

  return entry;
}

export async function getHistory() {
  return await Weather.findAll({ order: [["date", "DESC"]], limit: 10 });
}
