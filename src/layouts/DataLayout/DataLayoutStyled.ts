import styled from "@emotion/styled";

export const LayoutStyled = styled.div`
padding-top: 48px;
padding-bottom: 48px;
padding-left: 16px;
padding-right: 16px;

background-color: rgba(128, 128, 128, 0.5);

@media (min-width: 768px){
    padding-top: 112px;
    padding-bottom: 112px;
    padding-left: 64px;
    padding-right: 64px;
}

@media (min-width: 1280px){
    padding-top: 80px;
    padding-bottom: 68px;
    padding-left: 164px;
    padding-right: 164px;
}
`