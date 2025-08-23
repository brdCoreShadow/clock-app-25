export interface IChildProps {
  children: React.ReactNode;
}

export interface IClockData {
  code: string;
  city: string;
  country: string;
  timezone: string;
}

export interface ITime {
  currentHours: string;
  currentMinutes: string;
  dayPart: string;
}

export interface IQuote {
  author: string;
  quote: string;
}

export interface IToggle {
    isShare:boolean;
    toggleShare:()=>void;
}

export interface IRefreshQuote {
refresh:()=>void;
}

export interface IDateInfo {
    dayOfYear:number;
    dayOfWeek:number;
    weekNumber:number;
}