import * as SC from "./CurrentTimeStyled";

import { IClockData, ITime } from "@/utils/types";

const CurrentTime: React.FC<Partial<IClockData> & Partial<ITime>> = ({ code, currentHours, currentMinutes }) => {
  return (
    <SC.MainCon>
      <h3>{currentHours}:{currentMinutes}</h3>
      <p>{code}</p>
    </SC.MainCon>
  );
};

export default CurrentTime;
