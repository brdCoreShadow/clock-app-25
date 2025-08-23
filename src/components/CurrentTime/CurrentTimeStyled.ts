import styled from "@emotion/styled";

export const MainCon = styled.div`
  position: relative;

  z-index: 1;

  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: flex-start;

  margin-bottom: 40px;

  & > h3 {
    margin-right: 16px;

    font-size: 100px;
    letter-spacing: -2.5px;
    font-weight: 700;

    color: #fff;

    @media (min-width: 768px) {
      margin-right: 32px;

      font-size: 200px;
      letter-spacing: -5px;
    }
  }

  & > p {
    transform: translate(0, -12px);

    text-transform: uppercase;

    font-size: 20px;
    line-height: 1.73;
    font-weight: 300;

    color: #fff;

    opacity: 0.5;

    @media (min-width: 768px) {
      transform: translate(0, -24px);

      font-size: 40px;
    }
  }
`;
