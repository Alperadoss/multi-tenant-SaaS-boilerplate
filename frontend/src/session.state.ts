import { proxy } from "valtio";
import createStateHydration from "./utils/createStateHydration";
export interface SessionState {
  userId: string | null;
  email: string | null;
  companyId: string | null;
  accessedLocations: string[] | null;
  isAuthenticated: boolean;
  admin: boolean;
  name: string;
  accessedModules: string[] | null;

}

export const sessionState = proxy<SessionState>({
  userId: null,
  email: null,
  companyId: null,
  accessedLocations: null,
  isAuthenticated: false,
  admin: false,
  name: "",
  accessedModules: null,
});

export const hydrateSessionState = createStateHydration(
  "sessionState",
  sessionState
);

// Update the session state with user data
export function updateSession(userData: {
  userId: string;
  email: string;
  companyId: string;
  admin: boolean;
  name: string;
  accessedLocations?: string[];
  accessedModules?: string[];
}) {
  sessionState.userId = userData.userId;
  sessionState.email = userData.email;
  sessionState.companyId = userData.companyId;
  sessionState.admin = userData.admin;
  sessionState.name = userData.name;
  if (userData.accessedLocations) {
    sessionState.accessedLocations = userData.accessedLocations;
  }
  if (userData.accessedModules) {
    sessionState.accessedModules = userData.accessedModules;
  }
  sessionState.isAuthenticated = true;
}

// Clear the session state
export function logout() {
  sessionState.userId = null;
  sessionState.email = null;
  sessionState.companyId = null;
  sessionState.accessedLocations = null;
  sessionState.accessedModules = null;
  sessionState.isAuthenticated = false;
  sessionState.admin = false;
  sessionState.name = "";
}
