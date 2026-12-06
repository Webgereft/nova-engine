export interface StarRecord {id:string;name:string;raHours:number;decDegrees:number;magnitude:number;colorHex:string;distanceLy?:number;}
export const BRIGHT_STARS:StarRecord[]=[
{id:"sirius",name:"Sirius",raHours:6.7525,decDegrees:-16.7161,magnitude:-1.46,colorHex:"#dceaff",distanceLy:8.6},
{id:"canopus",name:"Canopus",raHours:6.3992,decDegrees:-52.6957,magnitude:-.74,colorHex:"#fff2d6",distanceLy:310},
{id:"arcturus",name:"Arcturus",raHours:14.261,decDegrees:19.1825,magnitude:-.05,colorHex:"#ffd4a3",distanceLy:36.7},
{id:"vega",name:"Vega",raHours:18.6156,decDegrees:38.7837,magnitude:.03,colorHex:"#d9e8ff",distanceLy:25},
{id:"capella",name:"Capella",raHours:5.2782,decDegrees:45.998, magnitude:.08,colorHex:"#ffe6bd",distanceLy:43},
{id:"rigel",name:"Rigel",raHours:5.2423,decDegrees:-8.2016,magnitude:.13,colorHex:"#b9d7ff",distanceLy:860},
{id:"procyon",name:"Procyon",raHours:7.655,decDegrees:5.225,colorHex:"#fff3dc",magnitude:.34,distanceLy:11.5},
{id:"betelgeuse",name:"Betelgeuse",raHours:5.9195,decDegrees:7.4071,magnitude:.5,colorHex:"#ffad82",distanceLy:550},
{id:"aldebaran",name:"Aldebaran",raHours:4.5987,decDegrees:16.5093,magnitude:.85,colorHex:"#ffbf8b",distanceLy:65},
{id:"spica",name:"Spica",raHours:13.4199,decDegrees:-11.1614,magnitude:.97,colorHex:"#c7ddff",distanceLy:250}
];
