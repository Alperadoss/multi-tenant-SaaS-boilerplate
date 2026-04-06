import { ReactNode, useEffect } from "react";
import { useSession } from "@/hooks/useSession";
import { useRouter } from "next/router";
import Routes from "@/Routes";
import { hydrateSessionState } from "@/session.state";
import { LoaderIcon } from "./icons/LoaderIcon";
import { getCookies } from "cookies-next";

interface AuthWrapperProps {
  children: ReactNode;
  requireAuth?: boolean;
}

/**
 * AuthWrapper component that handles authentication state
 * It hydrates the session state from localStorage on mount
 * If requireAuth is true, it will redirect to login if user is not authenticated
 */
const AuthWrapper = ({ children, requireAuth }: AuthWrapperProps) => {
  const router = useRouter();

  // Hydrate session state from localStorage on mount
  useEffect(() => {
    hydrateSessionState(getCookies());
  }, []);

  // Use the session hook to check authentication
  const { isAuthenticated, isLoading } = useSession({
    required: requireAuth,
    redirectTo: Routes.Login,
  });
  // Public routes that don't require authentication
  const isPublicRoute = router.pathname === Routes.Login;
  // If we're on a public route, render the children regardless of auth state
  if (isPublicRoute) {
    return <>{children}</>;
  }
  // If auth is required but we're still loading, you might want to show a loading state
  if (requireAuth && isLoading) {
    return (
      <main className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
        <LoaderIcon className="w-6 h-6 animate-spin" />
      </main>
    );
  }

  // If auth is required and user is not authenticated, the useSession hook will handle the redirect
  // If auth is not required or user is authenticated, render the children
  return <>{children}</>;
};

export default AuthWrapper;
