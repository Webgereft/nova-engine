/** Planck spectral radiance per wavelength, SI units; wavelength in metres, temperature in kelvin. */
export function planckRadiance(wavelengthM:number,temperatureK:number):number{
 if(!(wavelengthM>0)||!(temperatureK>0))throw new RangeError("Wavelength and temperature must be positive.");
 const h=6.62607015e-34,k=1.380649e-23,c=299792458;
 const x=h*c/(wavelengthM*k*temperatureK);
 if(x>700)return 0;
 return (2*h*c*c)/(Math.pow(wavelengthM,5)*Math.expm1(x));
}
/** Wien displacement law, peak wavelength in metres. */
export function wienPeakWavelength(temperatureK:number):number{
 if(!(temperatureK>0))throw new RangeError("Temperature must be positive.");
 return 2.897771955e-3/temperatureK;
}
