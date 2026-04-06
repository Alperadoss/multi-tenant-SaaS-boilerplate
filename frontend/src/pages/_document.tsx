import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <title>SaaS Boilerplate</title>
        <meta
          name="description"
          content="Multi-tenant SaaS boilerplate with authentication, RBAC, and module entitlements"
        />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
