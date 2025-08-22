export interface IChildProps {
  children: React.ReactNode;
}

export interface IClockData {
  code: string;
  city: string;
  country: string;
  timeZone: string;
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