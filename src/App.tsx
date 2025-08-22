import { useEffect, useState } from "react";
import * as SC from "./AppStyled";
import CurrentTime from "./components/CurrentTime/CurrentTime";
import DayPart from "./components/DayPart/DayPart";
import Location from "./components/Location/Location";
import QuoteBtn from "./components/QuoteBtn/QuoteBtn";
import TimeLayout from "./layouts/TimeLayout/TimeLayout";
import { getGeoLocation } from "./utils/services";
import { IClockData, ITime } from "./utils/types";
import Loading from "./components/Loading/Loading";
import { getCurrentTime } from "./utils/helpers";

const App: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [clockData, setClockData] = useState<IClockData | null>(null);
  const [currentTime, setCurrentTime] = useState<ITime | null>(null)

  useEffect(() => {
    const fetchGeo = async () => {
      try {
        const geoLocation = await getGeoLocation();

        const code = geoLocation.timezone.code;
        const city = geoLocation.location.city.name;
        const timeZone = geoLocation.timezone.id;
        const country = geoLocation.location.country.alpha2;

        setClockData({ code, city, timeZone, country });
        setLoading(false);
      } catch (error) {
        console.error(error);
      }
    };

    fetchGeo();
  }, []);

  useEffect (() => {
    const currentTime = getCurrentTime()

    setCurrentTime(currentTime)
    
  }, [])

  if (loading || !clockData || !currentTime) {
    return (
      <SC.AppStyled>
        <Loading />
      </SC.AppStyled>
    );
  }

  const { code, city, country } = clockData;
  const {currentHours, currentMinutes} = currentTime;

  return (
    <SC.AppStyled>
      <TimeLayout>
        <DayPart />
        <CurrentTime code={code} currentHours={currentHours} currentMinutes={currentMinutes}/>
        <Location city={city} country={country}/>
        <QuoteBtn />
      </TimeLayout>
    </SC.AppStyled>
  );
};

export default App;
