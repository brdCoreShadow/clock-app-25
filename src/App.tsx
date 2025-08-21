import { useEffect, useState } from "react";
import * as SC from "./AppStyled";
import CurrentTime from "./components/CurrentTime/CurrentTime";
import DayPart from "./components/DayPart/DayPart";
import Location from "./components/Location/Location";
import QuoteBtn from "./components/QuoteBtn/QuoteBtn";
import TimeLayout from "./layouts/TimeLayout/TimeLayout";
import { getGeoLocation, getTime } from "./utils/services";

const App: React.FC = () => {
const [timeZone, setTimeZone] = useState< {}| null>(null)

  useEffect(() => {
  
    const fetchGeo = async () => {
      try {
        const geoLocation = await getGeoLocation();

        const city = geoLocation.location.city.name;
        console.log();
      } catch (error) {
        console.error(error);
      }
    };

    fetchGeo();
  }, []);

  return (
    <SC.AppStyled>
      <TimeLayout>
        <DayPart />
        <CurrentTime />
        <Location />
        <QuoteBtn />
      </TimeLayout>
    </SC.AppStyled>
  );
};

export default App;
