import styled from "@emotion/styled";

import bgDayPic from "../../assets/images/mobile/bg-image-daytime.jpg";

export const MainCon = styled.div`
  position: relative;

  padding-top: 80px;
  padding-bottom: 82px;
  padding-left: 16px;
  padding-right: 16px;

  background-image: url(${bgDayPic});

  &::before {
    display: inline-block;

    content: "";

    position: absolute;

    top: 0;
    left: 0;

    width: 100%;
    height: 100%;

    background-color: #000;

    opacity: 0.3;
  }
`;

