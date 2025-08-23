import styled from "@emotion/styled";

import bgDayPicMob from "../../assets/images/mobile/bg-image-daytime.jpg";
import bgNightPicMob from "../../assets/images/mobile/bg-image-nighttime.jpg";
import bgDayPicTab from "../../assets/images/tablet/bg-image-daytime.jpg"
import bgNightPicTab from "../../assets/images/tablet/bg-image-nighttime.jpg"

import { ITime, IToggle } from "@/utils/types";

export const MainCon = styled.div<Partial<ITime> & Partial<IToggle>>`
  position: relative;

  height: ${({ isShare }) => isShare && "100vh"};

  display: ${({ isShare }) => (isShare ? "flex" : "block")};
  flex-direction: column;
  justify-content: space-between;

  padding-top: ${({ isShare }) => (isShare ? "32px" : "80px")};
  padding-bottom: ${({ isShare }) => (isShare ? "32px" : "80px")};

  padding-left: 16px;
  padding-right: 16px;

  background-image: ${({ dayPart }) =>
    dayPart === "good evening"
      ? `url(${bgNightPicMob})`
      : `url(${bgDayPicMob})`};
  background-size: cover;

  @media (min-width: 768px) {
    height: ${({ isShare }) => isShare && "1024px"};

    padding-top: ${({ isShare }) => (isShare ? "64px" : "64px")};
    padding-bottom: ${({ isShare }) => (isShare ? "64px" : "118px")};
    padding-left: 64px;
    padding-right: 128px;

     background-image: ${({ dayPart }) =>
    dayPart === "good evening"
      ? `url(${bgNightPicTab})`
      : `url(${bgDayPicTab})`};
  }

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
