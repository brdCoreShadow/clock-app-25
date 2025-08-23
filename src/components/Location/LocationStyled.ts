import styled from "@emotion/styled";

export const MainCon = styled.div`
  position: relative;
  z-index: 1;

  margin-bottom: 48px;

  @media (min-width: 768px) {
    margin-bottom: 80px;
  }

  @media (min-width: 1280px){
    margin-bottom: 0;
  }

  & > p {
    text-transform: uppercase;

    font-size: 15px;
    line-height: 1.1;
    letter-spacing: 3px;
    font-weight: 700;

    color: #fff;

    @media (min-width: 768px){
        font-size: 24px;
        line-height: 1.1;
        letter-spacing: 4.8px;
    }
  }
`;
