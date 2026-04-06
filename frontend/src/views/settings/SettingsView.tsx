import { useTranslation } from "next-i18next";
import CompanyForm from "./CompanyForm";
import { useSession } from "@/hooks/useSession";

const SettingsView = () => {
  const { t } = useTranslation(["common"]);
  const {
    session: { companyId },
    isLoading,
  } = useSession();

  if (isLoading && !companyId) {
    return (
      <div className="flex flex-col flex-1 p-4 overflow-auto items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!companyId) {
    return null;
  }
  return (
    <main className="flex flex-col flex-1 p-4 overflow-auto">
      <h2 className="text-xl font-semibold mb-5">{t("common:Settings")}</h2>
      <h3> {t("common:setting.Company_Settings")}</h3>
      <CompanyForm companyId={companyId} />
    </main>
  );
};

export default SettingsView;
