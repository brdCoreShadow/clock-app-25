import { IToggle } from "@/utils/types";
import * as SC from "./QuoteBtnStyled"

const QuoteBtn:React.FC<IToggle> = ({isShare, toggleShare}) => {
    return ( 
        <SC.BtnStyled onClick={toggleShare} isShare={isShare}>{!isShare ? "more" : "less"}</SC.BtnStyled>
     );
}
 
export default QuoteBtn;