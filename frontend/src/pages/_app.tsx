import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { appWithTranslation } from "next-i18next";
import { Toaster } from "sonner";
import AuthWrapper from "@/components/AuthWrapper";
import { useRouter } from "next/router";
import Routes from "@/Routes";
import Layout from "@/components/Layout";

const App = ({ Component, pageProps }: AppProps) => {
  const [queryClient] = useState(() => new QueryClient());
  const router = useRouter();

  // Determine if the current route requires authentication
  const requireAuth = ![
    Routes.Login,
    Routes.ForgotPassword,
    Routes.ResetPassword,
  ].includes(router.pathname);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthWrapper requireAuth={requireAuth}>
        {requireAuth ? (
          <Layout>
            <Component {...pageProps} />
          </Layout>
        ) : (
          <Component {...pageProps} />
        )}
      </AuthWrapper>
      <Toaster richColors />
    </QueryClientProvider>
  );
};

export default appWithTranslation(App);
