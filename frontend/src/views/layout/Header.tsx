import { sessionState, logout as clearSession } from "@/session.state";
import { useSnapshot } from "valtio";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "next-i18next";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";
import { useAuthLogout } from "@/pages/api/useAuthLogout";
import Routes from "@/Routes";
import { useRouter } from "next/navigation";

const Header = () => {
  let { email } = useSnapshot(sessionState);
  const { t } = useTranslation(["common"]);
  const router = useRouter();

  const { mutate: logout, isLoading: isLoggingOut } = useAuthLogout({
    onSuccess: () => {
      clearSession();

      toast.success("Logged out successfully", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });

      void router.replace(Routes.Login);
    },
    onError: (error) => {
      console.error("Logout failed:", error);
      toast.error("There was an error logging out.", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    },
  });

  const handleLogout = () => {
    if (!isLoggingOut) {
      logout({});
    }
  };

  return (
    <div className="w-full h-16 flex bg-primary justify-between items-center shrink-0 p-4 z-20">
      <div className="font-bold p-2 rounded-sm text-sm text-primary-foreground">
        SaaS Boilerplate
      </div>
      {email && (
        <div className="flex gap-4 items-center">
          <Button
            onClick={handleLogout}
            disabled={isLoggingOut}
            variant="secondary"
          >
            {t("common:Logout")}
          </Button>

          <LanguageSwitcher />
        </div>
      )}
    </div>
  );
};

export default Header;
