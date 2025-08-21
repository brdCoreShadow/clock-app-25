import * as SC from "./DayPartStyled";

import sunIcon from "../../assets/images/icon-sun.svg";
import moonIcon from "../../assets/images/icon-moon.svg";

const DayPart: React.FC = () => {
  return (
    <SC.MainCon>
      <SC.IconThumb>
        <img src={sunIcon} alt="day_part_icon" />
      </SC.IconThumb>
      <p>good morning</p>
    </SC.MainCon>
  );
};

export default DayPart;
