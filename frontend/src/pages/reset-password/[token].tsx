import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetServerSideProps } from "next";
import ResetPasswordView from "@/views/resetPassword/ResetPasswordView";
import AuthWrapper from "@/components/AuthWrapper";

export default function ResetPassword() {
  return (
    <AuthWrapper requireAuth={false}>
      <ResetPasswordView />
    </AuthWrapper>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ locale, params }) => {
  // We need to use getServerSideProps instead of getStaticProps because we need access to the token parameter
  const { token } = params || {};

  // If there's no token, redirect to the login page
  if (!token) {
    return {
      redirect: {
        destination: '/',
        permanent: false,
      },
    };
  }

  return {
    props: {
      ...(await serverSideTranslations(locale || "en", ["common"])),
    },
  };
};
