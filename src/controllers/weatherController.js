import { getWeatherByCity, getHistory } from "../services/weatherService.js";
import { Weather } from "../models/weatherModel.js";
export const fetchWeather = async (req, res) => {
  try {
    const { city } = req.query;
    if (!city) return res.status(400).json({ error: "Cidade obrigatória" });
    const data = await getWeatherByCity(city);
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const listHistory = async (req, res) => {
  try {
    const history = await getHistory();
    res.status(200).json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const clearHistoryData = async (req, res) => {
    try {
        await Weather.destroy({
            where: {}, 
            truncate: true 
        });
        res.status(200).json({ message: "Histórico limpo com sucesso." });
    } catch (err) {
        console.error("Erro ao limpar histórico:", err);
        res.status(500).json({ error: "Erro interno ao limpar histórico." });
    }
};