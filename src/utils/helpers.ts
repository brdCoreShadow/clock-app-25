import { ITime } from "./types";

export const getCurrentTime = ():ITime => {
  const now = new Date();

  const hours = now.getHours();

  const minutes = now.getMinutes();

  let currentHours
  let currentMinutes
  let dayPart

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

  if(hours >= 5 && hours < 12){
    dayPart = "good morning"
  } else if(hours >= 12 && hours < 18){
    dayPart = "good afternoon"
  } else {
    dayPart = "good evening"
  }

  return {currentHours, currentMinutes, dayPart}
};

