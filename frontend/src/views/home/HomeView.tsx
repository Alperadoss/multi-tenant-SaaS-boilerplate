import { useSnapshot } from "valtio";
import { sessionState } from "@/session.state";
import { useTranslation } from "next-i18next";

const HomeView = () => {
  const snap = useSnapshot(sessionState);
  const { t } = useTranslation(["common"]);

  return (
    <div className="flex flex-col items-center justify-center h-full gap-6 p-8">
      <h1 className="text-3xl font-bold">
        {t("common:Welcome")}, {snap.name || "User"}
      </h1>
      <p className="text-gray-600 text-center max-w-md">
        This is your dashboard. Add your own modules and features to get started.
      </p>
      {snap.accessedModules && snap.accessedModules.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border p-4 w-full max-w-md">
          <h3 className="font-semibold mb-2">Enabled Modules</h3>
          <div className="flex flex-wrap gap-2">
            {snap.accessedModules.map((mod) => (
              <span
                key={mod}
                className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full"
              >
                {mod}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeView;
