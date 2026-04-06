import { useEffect } from "react";
import { useAuthMe } from "@/pages/api/useAuthMe";
import { sessionState, logout } from "@/session.state";
import { useSnapshot } from "valtio";
import { useRouter } from "next/router";
import Routes from "@/Routes";

interface UseSessionOptions {
  required?: boolean;
  redirectTo?: string;
  onUnauthenticated?: () => void;
}

export const useSession = (options: UseSessionOptions = {}) => {
  const { required, redirectTo = Routes.Login, onUnauthenticated } = options;
  const router = useRouter();
  const snap = useSnapshot(sessionState);
  const { data: user, isLoading, isError, refetch } = useAuthMe({
    // Only run the query if we don't already have a session and we're not on the login page
    enabled: !snap.isAuthenticated,
    // Don't refetch on window focus if we already have a session
    refetchOnWindowFocus: !snap.isAuthenticated,
    // The updateSession function is called inside the useAuthMe hook
    // so we don't need to update the session state here
    onError: () => {
      // Clear session state on error
      logout();

      if (onUnauthenticated) {
        onUnauthenticated();
      }
    },
  });

  useEffect(() => {
    // If authentication is required and we're not loading
    if (required && !isLoading && !snap.isAuthenticated) {
      // Redirect to login page if not authenticated
      void router.replace(redirectTo);
    }
  }, [required, isLoading, snap.isAuthenticated, router, redirectTo]);

  return {
    session: snap,
    isAuthenticated: snap.isAuthenticated,
    isLoading,
    isError,
    refetch,
  };
};
