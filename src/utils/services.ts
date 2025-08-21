import axios from "axios";
import { geolocation, worldTime } from "./api";

export const getTime = async () => {
  try {
    const response = await axios.get(
      "https://timezone.abstractapi.com/v1/current_time/?api_key=757ec6b5d4734d5ca80ddd680775c937&location=Oxford, United Kingdom"
    );

    return response;
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error;
  }
};

export const getGeoLocation = async () => {
    try {
        const response = await axios.get(geolocation)

        return response.data.data
    } catch (error) {
        console.error("Fetch data error:", error)
        throw error
    }
}
