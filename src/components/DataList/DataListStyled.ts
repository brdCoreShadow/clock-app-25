import styled from "@emotion/styled";

export const List = styled.ul`
@media (min-width: 768px){
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
}

  & > li {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;

    @media (min-width: 768px){
        display: inline-block;
    }
  }

  & > li:not(:last-of-type) {
    margin-bottom: 16px;

    @media (min-width: 768px){
        margin-bottom: 0;
    }
  }

  & p {
    text-transform: uppercase;

    font-size: 10px;
    line-height: 1.5;
    letter-spacing: 2px;

    color: #303030;

    @media (min-width: 768px){
        margin-bottom: 12px;

        font-size: 15px;
        letter-spacing: 3px;
    }
  }

  & h3 {
    font-size: 20px;
    line-height: 1.2;
    font-weight: 700;

    color: #303030;

    @media (min-width: 768px){
        font-size: 56px;
        line-height: normal;
    }
  }
`;
