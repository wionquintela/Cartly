export const APP_MODE = process.env.EXPO_PUBLIC_APP_MODE ?? "online";

export const IS_OFFLINE = APP_MODE === "offline";
export const IS_ONLINE = APP_MODE === "online";
