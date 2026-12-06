export interface PrivacySettings{externalAnalytics:boolean;saveLocalPreferences:boolean;shareCrashReports:boolean;}
export const DEFAULT_PRIVACY_SETTINGS:Readonly<PrivacySettings>={externalAnalytics:false,saveLocalPreferences:true,shareCrashReports:false};
/** Explicit opt-in gate for optional telemetry. */
export function maySendTelemetry(settings:PrivacySettings,consentGiven:boolean):boolean{return settings.externalAnalytics&&consentGiven;}
