import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { GetStaticProps } from "next";
import ForgotPasswordView from "@/views/forgotPassword/ForgotPasswordView";
import AuthWrapper from "@/components/AuthWrapper";

export default function ForgotPassword() {
  return (
    <AuthWrapper requireAuth={false}>
      <ForgotPasswordView />
    </AuthWrapper>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale || "en", ["common"])),
    },
  };
};
