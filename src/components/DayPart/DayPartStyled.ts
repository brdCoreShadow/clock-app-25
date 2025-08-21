import styled from "@emotion/styled";

export const MainCon = styled.div`
  position: relative;
  z-index: 1;

  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;

  margin-bottom: 40px;

  & > p {
    text-transform: uppercase;

    font-size: 20px;
    line-height: 1.1;
    letter-spacing: 4px;

    color: #fff;
  }
`;

export const IconThumb = styled.div`
  width: 24px;
  height: 24px;

  margin-right: 16px;
`;
