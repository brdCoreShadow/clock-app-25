import * as SC from "./DataLayoutStyled"

import { IChildProps } from "@/utils/types";

const DataLayout: React.FC<IChildProps> = ({ children }) => {
  return <SC.LayoutStyled>{children}</SC.LayoutStyled>;
};

export default DataLayout;
