/** Generate readable scene scale-bar ticks for a linear world-to-screen scale. */
export function scaleBarLength(worldUnitsPerPixel:number,targetPixels=100):{worldLength:number;pixels:number;label:string}{
 if(!(worldUnitsPerPixel>0)||!(targetPixels>0))throw new RangeError("Scale and target pixel length must be positive.");
 const raw=worldUnitsPerPixel*targetPixels,power=Math.pow(10,Math.floor(Math.log10(raw))),n=raw/power;
 const nice=(n<1.5?1:n<3.5?2:n<7.5?5:10)*power;
 return{worldLength:nice,pixels:nice/worldUnitsPerPixel,label:nice.toLocaleString(undefined,{maximumSignificantDigits:3})};
}
