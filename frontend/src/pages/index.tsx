import LoginView from "@/views/login/LoginView";
import { GetServerSideProps } from "next";
import { getCookies } from "cookies-next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export const getServerSideProps: GetServerSideProps = async ({
  req,
  res,
  locale,
}) => {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? "en", ["common"])),
      cookies: getCookies({ req, res }),
    },
  };
};

export default function Home() {
  return <LoginView />;
}
