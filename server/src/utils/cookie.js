import { env } from "../config/env.js";

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export const getCookieOptions = (includeMaxAge = true) => {
  const options = {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? "none" : "strict",
    path: "/",
  };
  if (includeMaxAge) {
    options.maxAge = SEVEN_DAYS_MS;
  }
  return options;
};

export const setAuthCookie = (res, name, token) => {
  res.cookie(name, token, getCookieOptions(true));
};

export const clearAuthCookie = (res, name) => {
  res.clearCookie(name, getCookieOptions(false));
};

export const setNoStoreHeaders = (res) => {
  res.set({
    "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
    Pragma: "no-cache",
    Expires: "0",
  });
};
