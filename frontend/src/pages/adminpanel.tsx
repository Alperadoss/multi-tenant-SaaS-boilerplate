import { getCookies } from "cookies-next";
import { GetServerSideProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import AdminView from "@/views/adminPanel/AdminView";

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
  return <AdminView />;
}
