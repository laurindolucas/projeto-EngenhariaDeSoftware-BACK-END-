import express from "express";
import { fetchWeather, listHistory, clearHistoryData } from "../controllers/weatherController.js"; 
const router = express.Router();

router.get("/city", fetchWeather);
router.get("/history", listHistory);
router.delete("/history", clearHistoryData); 
export default router;