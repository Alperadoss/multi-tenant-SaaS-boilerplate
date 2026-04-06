import { getCookies } from "cookies-next";
import { GetServerSideProps } from "next";
import HomeView from "@/views/home/HomeView";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export const getServerSideProps: GetServerSideProps = async ({
  req,
  res,
  locale,
}) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
    cookies: getCookies({ req, res }),
  },
});

export default function Page() {


  return <HomeView />;
}
