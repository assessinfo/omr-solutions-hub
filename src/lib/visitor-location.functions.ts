import { createServerFn } from "@tanstack/react-start";
import { getRequest, setResponseHeader } from "@tanstack/react-start/server";
import { normaliseVisitorLocation } from "./visitor-location";

/** Only approximate country/city, never IPs, coordinates or a saved visitor profile. */
export const getVisitorLocation = createServerFn({ method: "GET" }).handler(async () => {
  setResponseHeader("Cache-Control", "private, no-store");
  const request = getRequest() as Request & { cf?: { country?: unknown; city?: unknown } };
  return normaliseVisitorLocation(
    request.cf?.country ?? request.headers.get("cf-ipcountry"),
    request.cf?.city ?? request.headers.get("cf-ipcity"),
  );
});