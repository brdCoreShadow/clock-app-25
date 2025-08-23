import { IClockData, IDateInfo } from "@/utils/types";
import * as SC from "./DataListStyled"

const DataList:React.FC<Partial <IClockData> & IDateInfo> = ({timezone, dayOfWeek, dayOfYear, weekNumber}) => {
  return (
    <SC.List>
      <li>
        <p>current timezone</p>
        <h3>{timezone}</h3>
      </li>
      <li>
        <p>day of the year</p>
        <h3>{dayOfYear}</h3>
      </li>
      <li>
        <p>day of the week</p>
        <h3>{dayOfWeek}</h3>
      </li>
      <li>
        <p>week number</p>
        <h3>{weekNumber}</h3>
      </li>
    </SC.List>
  );
};

export default DataList;
