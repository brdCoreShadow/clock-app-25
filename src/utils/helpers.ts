import { ITime } from "./types";

export const getCurrentTime = ():ITime => {
  const now = new Date();

  const hours = now.getHours();

  const minutes = now.getMinutes();

  let currentHours
  let currentMinutes

  if (hours < 10) {
    currentHours = "0"+hours
  } else {
    currentHours = ""+hours
  }

  if (minutes < 10) {
    currentMinutes = "0"+minutes
  } else {
    currentMinutes= ""+minutes
  }

  return {currentHours, currentMinutes}
};
