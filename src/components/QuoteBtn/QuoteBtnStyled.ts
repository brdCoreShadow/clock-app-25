import { IToggle } from "@/utils/types";
import styled from "@emotion/styled";

export const BtnStyled = styled.button<Partial<IToggle>>`
  position: relative;

  padding-top: 16px;
  padding-bottom: 16px;
  padding-left: 20px;
  padding-right: 60px;

  text-transform: uppercase;

  font-size: 16px;
  line-height: 1.4;
  letter-spacing: 5px;
  font-weight: 700;

  background-color: #fff;

  color: #000;

  border-radius: 12px;

  &::after {
    position: absolute;

    display: inline-block;

    content: "";

    top: 0;
    right: 0;

    transform: ${({ isShare }) =>
      isShare
        ? "translate(-8px, 8px) rotate(180deg)"
        : "translate(-8px, 8px) rotate(0)"};

    width: 40px;
    height: 40px;

    background-color: #303030;

    background-image: url("data:image/svg+xml;utf8,<svg width='40' height='40' xmlns='http://www.w3.org/2000/svg'><g fill='none' fill-rule='evenodd'><circle fill='%23303030' cx='20' cy='20' r='20'/><path stroke='%23FFF' stroke-width='2' d='M14 23l6-6 6 6'/></g></svg>");

    border-radius: 50%;
  }

  &:hover,
  &:focus,
  &:active {
    cursor: pointer;
  }
`;
