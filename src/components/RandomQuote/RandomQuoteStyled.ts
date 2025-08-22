import styled from "@emotion/styled";

export const MainCon = styled.div`
  position: relative;
  z-index: 1;

  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: space-between;

  margin-bottom: 148px;

  & > div{
    max-width: 80%;
  }

  & p {

    margin-bottom: 12px;

    font-size: 18px;
    line-height: 1.5;

    color: #fff;
  }

  & h3 {
    font-size: 18px;
    font-weight: 700;
    line-height: 1.5;

    color: #fff;
  }

  & > button {
    margin-top: 10px;

    background-color: transparent;

    & > img {
      width: 18px;
      height: 18px;
    }
  }
`;
