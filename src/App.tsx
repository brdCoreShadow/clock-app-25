import * as SC from "./AppStyled";
import CurrentTime from "./components/CurrentTime/CurrentTime";
import DayPart from "./components/DayPart/DayPart";
import Location from "./components/Location/Location";
import QuoteBtn from "./components/QuoteBtn/QuoteBtn";
import TimeLayout from "./layouts/TimeLayout/TimeLayout";

const App: React.FC = () => {
  return (
    <SC.AppStyled>
      <TimeLayout>
        <DayPart/>
        <CurrentTime/>
        <Location/>
        <QuoteBtn/>
      </TimeLayout>
    </SC.AppStyled>
  );
};

export default App;
