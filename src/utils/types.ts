export interface IChildProps {
    children:React.ReactNode;
}

export interface IClockData {
    code:string;
    city:string;
    country:string;
    timeZone:string;
}

export interface ITime {
    currentHours:string;
    currentMinutes:string;
}