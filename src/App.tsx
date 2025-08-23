import { useEffect, useState } from "react";
import * as SC from "./AppStyled";
import CurrentTime from "./components/CurrentTime/CurrentTime";
import DayPart from "./components/DayPart/DayPart";
import Location from "./components/Location/Location";
import QuoteBtn from "./components/QuoteBtn/QuoteBtn";
import TimeLayout from "./layouts/TimeLayout/TimeLayout";
import { getGeoLocation, getRandomQuote } from "./utils/services";
import { IClockData, IQuote, ITime } from "./utils/types";
import Loading from "./components/Loading/Loading";
import { getCurrentTime } from "./utils/helpers";
import RandomQuote from "./components/RandomQuote/RandomQuote";
import { useToggle } from "./hooks/useToggle";
import DataLayout from "./layouts/DataLayout/DataLayout";
import DataList from "./components/DataList/DataList";

const App: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [clockData, setClockData] = useState<IClockData | null>(null);
  const [currentTime, setCurrentTime] = useState<ITime | null>(null);
  const [randomQuote, setRandomQuote] = useState<IQuote | null>(null);

  const { isShare, toggleShare } = useToggle();

  const fetchRandomQuote = async () => {
    try {
      const randomQuote = await getRandomQuote();
      setRandomQuote(randomQuote);
    } catch (error) {
      console.error("quote error:", error);
    }
  };

  const handleToggleQuote = () => {
    if (!isShare) {
      toggleShare();
      fetchRandomQuote();
    } else {
      toggleShare();
      setRandomQuote(null);
    }
  };

  const refreshQuote = () => {
    fetchRandomQuote();
  };

  useEffect(() => {
    const fetchGeo = async () => {
      try {
        const geoLocation = await getGeoLocation();

        const code = geoLocation.countryCode;
        const city = geoLocation.city;
        const timeZone = geoLocation.timezone;
        const country = geoLocation.country;

        setClockData({ code, city, timeZone, country });
        setLoading(false);
      } catch (error) {
        console.error(error);
      }
    };

    fetchGeo();
  }, []);

  useEffect(() => {
    const currentTime = getCurrentTime();

    setCurrentTime(currentTime);
  }, []);

  useEffect(() => {
    setInterval(() => {
      const currentTime = getCurrentTime();

      setCurrentTime(currentTime);
    }, 60000);
  });

  if (loading || !clockData || !currentTime) {
    return (
      <SC.AppStyled>
        <Loading />
      </SC.AppStyled>
    );
  }

  const { code, city, country } = clockData;
  const { currentHours, currentMinutes, dayPart } = currentTime;

  return (
    <SC.AppStyled>
      <TimeLayout dayPart={dayPart} isShare={isShare}>
        {isShare && randomQuote && (
          <RandomQuote
            author={randomQuote.author}
            quote={randomQuote.quote}
            refresh={refreshQuote}
          />
        )}
        <div>
          <DayPart dayPart={dayPart} />
          <CurrentTime
            code={code}
            currentHours={currentHours}
            currentMinutes={currentMinutes}
          />
          <Location city={city} country={country} />
          <QuoteBtn toggleShare={handleToggleQuote} isShare={isShare} />
        </div>
      </TimeLayout>
      {!isShare && (
        <DataLayout>
          <DataList />
        </DataLayout>
      )}
    </SC.AppStyled>
  );
};

export default App;
