import styled from "@emotion/styled";

export const AppStyled = styled.div`
min-width: 325px;
height: 100vh;

@media (min-width: 1280px){
    max-width: 1280px;

    margin-left: auto;
    margin-right: auto;
}
`

export const DeskFlexCon = styled.div`
display: flex;
flex-direction: row;
align-items: center;
justify-content: space-between;
`