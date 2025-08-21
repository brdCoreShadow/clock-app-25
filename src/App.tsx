import { useEffect, useState } from "react";
import * as SC from "./AppStyled";
import CurrentTime from "./components/CurrentTime/CurrentTime";
import DayPart from "./components/DayPart/DayPart";
import Location from "./components/Location/Location";
import QuoteBtn from "./components/QuoteBtn/QuoteBtn";
import TimeLayout from "./layouts/TimeLayout/TimeLayout";
import { getGeoLocation } from "./utils/services";
import { IClockData } from "./utils/types";

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [clockData, setClockData] = useState<IClockData | null>(null);

  useEffect(() => {
    const fetchGeo = async () => {
      try {
        const geoLocation = await getGeoLocation();

        const code = geoLocation.timezone.code;
        const city = geoLocation.location.city.name;
        const timeZone = geoLocation.timezone.id;
        const country = geoLocation.location.country.alpha2;

        setClockData({ code, city, timeZone, country });
      } catch (error) {
        console.error(error);
      }
    };

    fetchGeo();
  }, []);

  console.log(clockData);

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
