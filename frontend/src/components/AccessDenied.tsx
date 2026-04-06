import { useTranslation } from "next-i18next";
import { useRouter } from "next/navigation";
import Routes from "@/Routes";
import { Button } from "@/components/ui/button";

interface AccessDeniedProps {
  moduleName: string;
}

const AccessDenied = ({ moduleName }: AccessDeniedProps) => {
  const { t } = useTranslation(["common"]);
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 p-8">
      <h2 className="text-2xl font-bold">{t("common:NoAccessTitle")}</h2>
      <p className="text-gray-600 text-center">
        {t("common:NoAccessModuleMessage", { module: moduleName })}
      </p>
      <Button onClick={() => router.push(Routes.Home)}>
        {t("common:BackToHome")}
      </Button>
    </div>
  );
};

export default AccessDenied;
