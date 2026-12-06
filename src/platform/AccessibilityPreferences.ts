export interface AccessibilityPreferences{reducedMotion:boolean;highContrast:boolean;largeText:boolean;keyboardHints:boolean;}
export const DEFAULT_ACCESSIBILITY:Readonly<AccessibilityPreferences>={reducedMotion:false,highContrast:false,largeText:false,keyboardHints:true};
/** Read browser preferences safely; callers decide how to apply them to UI. */
export function detectAccessibilityPreferences():AccessibilityPreferences{
 const m=typeof window!=="undefined"&&typeof window.matchMedia==="function";
 return{...DEFAULT_ACCESSIBILITY,reducedMotion:m?window.matchMedia("(prefers-reduced-motion: reduce)").matches:false,highContrast:m?window.matchMedia("(prefers-contrast: more)").matches:false};
}
