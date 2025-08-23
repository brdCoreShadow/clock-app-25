import * as SC from "./DataListStyled"

const DataList:React.FC = () => {
  return (
    <SC.List>
      <li>
        <p>current timezone</p>
        <h3>europe/london</h3>
      </li>
      <li>
        <p>day of the year</p>
        <h3>295</h3>
      </li>
      <li>
        <p>day of the week</p>
        <h3>5</h3>
      </li>
      <li>
        <p>week number</p>
        <h3>42</h3>
      </li>
    </SC.List>
  );
};

export default DataList;
