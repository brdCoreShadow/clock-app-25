import { IChildProps, ITime, IToggle } from "@/utils/types";
import * as SC from "./TimeLayoutStyled";

const TimeLayout: React.FC<IChildProps & Partial<ITime> & Partial <IToggle>> = ({
  children,
  dayPart,
  isShare
}) => {
  return <SC.MainCon dayPart={dayPart} isShare={isShare}>{children}</SC.MainCon>;
};

export default TimeLayout;
