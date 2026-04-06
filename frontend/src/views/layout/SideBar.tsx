import { Bars3Icon } from "@heroicons/react/20/solid";
import clsx from "clsx";
import { useState } from "react";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/navigation";
import Routes from "@/Routes";
import { Button } from "@/components/ui/button";
import { ShieldUserIcon } from "@/components/icons/ShieldUserIcon";
import { SettingsIcon } from "@/components/icons/SettingsIcon";
import { HomeIcon } from "@/components/icons/HomeIcon";
import { useSnapshot } from "valtio";
import { sessionState } from "@/session.state";

const SideBar = () => {
  const [expanded, setExpanded] = useState<boolean>(true);
  const { t } = useTranslation(["common"]);
  const router = useRouter();
  const snap = useSnapshot(sessionState);

  return (
    <div
      className={clsx(
        "flex h-full shrink-0 overflow-hidden duration-300 p-2 gap-3 transition-all ease-in-out",
        {
          " flex-col w-[180px]": expanded,
          "w-12": !expanded,
        }
      )}
    >
      <Button
        variant="ghost"
        className="w-8 h-8 !p-[5px] shrink-0"
        onClick={() => setExpanded(!expanded)}
      >
        <Bars3Icon className="w-5 h-5" />
      </Button>
      {expanded && (
        <div>
          <Button variant="ghost" onClick={() => router.push(Routes.Home)}>
            <HomeIcon /> {t("common:Dashboard")}
          </Button>
          <Button variant="ghost" onClick={() => router.push(Routes.Settings)}>
            <SettingsIcon /> {t("common:Settings")}
          </Button>
          {snap.admin && (
            <Button
              variant="ghost"
              onClick={() => router.push(Routes.AdminPanel)}
            >
              <ShieldUserIcon />
              {t("adminPanel")}
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default SideBar;
