import * as SC from "./RandomQuoteStyled";

import { IQuote, IRefreshQuote } from "@/utils/types";

import refreshIcon from "../../assets/images/icon-refresh.svg"

const RandomQuote: React.FC<IQuote & IRefreshQuote> = ({ author, quote, refresh }) => {
  return (
    <SC.MainCon>
      <div>
        <p>{quote}</p>
        <h3>{author}</h3>
      </div>
      <button type="button" onClick={refresh}>
        <img src={refreshIcon} alt="refresh" />
      </button>
    </SC.MainCon>
  );
};

export default RandomQuote;
