import { setCookie } from "cookies-next";
import { snapshot, subscribe } from "valtio";

export default function createStateHydration(cookieName: string, state: any) {
  subscribe(state, () => {
    setCookie(cookieName, snapshot(state));
  });

  return function hydrate(cookies?: { state?: string }) {
    if (cookies?.[cookieName as keyof typeof cookies]) {
      try {
        const cookieValue = cookies[cookieName as keyof typeof cookies] as string;
        const decodedValue = cookieValue.startsWith("%")
          ? decodeURIComponent(cookieValue)
          : cookieValue;
        Object.assign(state, JSON.parse(decodedValue));
      } catch (e) {
        console.error("Failed to hydrate state", e);
      }
    }
  };
}
