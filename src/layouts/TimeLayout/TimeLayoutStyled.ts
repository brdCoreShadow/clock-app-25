import styled from "@emotion/styled";

import bgDayPicMob from "../../assets/images/mobile/bg-image-daytime.jpg";
import bgNightPicMob from "../../assets/images/mobile/bg-image-nighttime.jpg";
import bgDayPicTab from "../../assets/images/tablet/bg-image-daytime.jpg";
import bgNightPicTab from "../../assets/images/tablet/bg-image-nighttime.jpg";
import bgDayPicDesk from "../../assets/images/desktop/bg-image-daytime.jpg";
import bgNightPicDesk from "../../assets/images/desktop/bg-image-nighttime.jpg";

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

    padding-top: 64px;
    padding-bottom: ${({ isShare }) => (isShare ? "64px" : "118px")};
    padding-left: 64px;
    padding-right: 128px;

    background-image: ${({ dayPart }) =>
      dayPart === "good evening"
        ? `url(${bgNightPicTab})`
        : `url(${bgDayPicTab})`};
  }

  @media (min-width: 1280px) {
    height: ${({ isShare }) => isShare && "100vh"};

    padding-bottom: ${({ isShare }) => (isShare ? "64px" : "60px")};
    padding-left: 164px;
    padding-right: 164px;

    background-image: ${({ dayPart }) =>
      dayPart === "good evening"
        ? `url(${bgNightPicDesk})`
        : `url(${bgDayPicDesk})`};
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
