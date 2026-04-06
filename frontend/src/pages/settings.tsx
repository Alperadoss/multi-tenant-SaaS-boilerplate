import React from "react";
import { GetServerSideProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { getCookies } from "cookies-next";
import SettingsView from "@/views/settings/SettingsView";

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

const SettingsPage = () => {
  return <SettingsView />;
};

export default SettingsPage;
