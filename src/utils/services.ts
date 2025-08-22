import axios from "axios";
import { geolocation, quotes } from "./api";

export const getGeoLocation = async () => {
  try {
    const response = await axios.get(geolocation);

  return response.data
   
  } catch (error) {
    console.error("Fetch data error:", error);
    throw error;
  }
};

export const getRandomQuote = async () => {
  try {
    const response = await axios.get(quotes);

    return response.data;
  } catch (error) {
    console.error("quote error:", error);
  }
};
