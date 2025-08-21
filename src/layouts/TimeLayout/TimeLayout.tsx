import { IChildProps } from "@/utils/types";
import * as SC from "./TimeLayoutStyled";

const TimeLayout: React.FC<IChildProps> = ({ children }) => {
  return (
  
    <SC.MainCon>
        {children}
       
        </SC.MainCon>
 
  )
};

export default TimeLayout;
