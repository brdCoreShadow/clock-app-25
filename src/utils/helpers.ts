import { ITime } from "./types";

export const getCurrentTime = (): ITime => {
  const now = new Date();

  const hours = now.getHours();

  const minutes = now.getMinutes();

  let currentHours;
  let currentMinutes;
  let dayPart;

  if (hours < 10) {
    currentHours = "0" + hours;
  } else {
    currentHours = "" + hours;
  }

  if (minutes < 10) {
    currentMinutes = "0" + minutes;
  } else {
    currentMinutes = "" + minutes;
  }

  if (hours >= 5 && hours < 12) {
    dayPart = "good morning";
  } else if (hours >= 12 && hours < 18) {
    dayPart = "good afternoon";
  } else {
    dayPart = "good evening";
  }

  return { currentHours, currentMinutes, dayPart };
};

export const getDateInfo = () => {
  const date = new Date();
  const start = new Date(date.getFullYear(), 0, 0);
  const diff =
    date.getTime() -
    start.getTime() +
    (start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000;
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

  const dayOfWeek = date.getDay();

  const weekNumber = Math.ceil(dayOfYear / 7);

  return { dayOfYear, dayOfWeek, weekNumber };
};

