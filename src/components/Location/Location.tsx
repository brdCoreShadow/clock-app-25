import { IClockData } from "@/utils/types";
import * as SC from "./LocationStyled"

const Location:React.FC<Partial<IClockData>> = ({city, country}) => {
    return ( 
        <SC.MainCon>
            <p>in {city}, {country}</p>
        </SC.MainCon>
     );
}
 
export default Location;