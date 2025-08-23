import styled from "@emotion/styled";

export const List = styled.ul`
  & > li {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  & > li:not(:last-of-type) {
    margin-bottom: 16px;
  }

  & p {
    text-transform: uppercase;

    font-size: 10px;
    line-height: 1.5;
    letter-spacing: 2px;

    color: #303030;
  }

  & h3 {
    font-size: 20px;
    line-height: 1.2;
    font-weight: 700;

    color: #303030;
  }
`;
