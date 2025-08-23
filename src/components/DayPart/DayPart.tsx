import * as SC from "./DayPartStyled";

import sunIcon from "../../assets/images/icon-sun.svg";
import moonIcon from "../../assets/images/icon-moon.svg";
import { ITime } from "@/utils/types";
import { useScreenSize } from "@/hooks/useScreenSize";

const DayPart: React.FC<Partial<ITime>> = ({ dayPart }) => {
  const { isTablet } = useScreenSize();

  return (
    <SC.MainCon>
      <SC.IconThumb>
        <img
          src={dayPart === "good evening" ? moonIcon : sunIcon}
          alt="day_part_icon"
        />
      </SC.IconThumb>
      {isTablet ? <p>{dayPart}, it's currently</p> : <p>{dayPart}</p>}
    </SC.MainCon>
  );
};

export default DayPart;
