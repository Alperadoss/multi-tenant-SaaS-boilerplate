import { AvatarIcon } from "@/components/icons/AvatarIcon";
import { Button } from "@/components/ui/button";
import Routes from "@/Routes";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getUsers, User } from "@/utils/axios/requests/users";
import { getLocations } from "@/utils/axios/requests/users";
import { useSession } from "@/hooks/useSession";
import { useTranslation } from "next-i18next";
import { AddUserDialog } from "./AddUserDialog";
import { ChangeLocationsDialog } from "./ChangeLocationsDialog";
import { DeleteUserDialog } from "./DeleteUserDialog";
import { Skeleton } from "@/components/ui/skeleton";
import { DeleteLocationDialog } from "./DeleteLocationDialog";
import { AddLocationDialog } from "./AddLocationDialog";

const AdminPanel = () => {
  const { t } = useTranslation(["common"]);
  const router = useRouter();
  const { session } = useSession();
  const [activeTab, setActiveTab] = useState("users"); // "users" or "locations"

  // State for dialog controls
  const [addUserDialogOpen, setAddUserDialogOpen] = useState(false);
  const [addLocationDialogOpen, setAddLocationDialogOpen] = useState(false);
  const [changeLocationsDialogOpen, setChangeLocationsDialogOpen] = useState(false);
  const [deleteUserDialogOpen, setDeleteUserDialogOpen] = useState(false);
  const [deleteLocationDialogOpen, setDeleteLocationDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<any>(null);

  // Fetch users
  const { data: usersData, isLoading: isUsersLoading } = useQuery({
    queryKey: ["users"],
    queryFn: () => getUsers(),
    enabled: !!session?.userId,
  });

  // Fetch locations for mapping location IDs to names
  const { data: locationsResponse, isLoading: isLocationsLoading } = useQuery({
    queryKey: ["locations"],
    queryFn: () => getLocations(session?.companyId || ""),
    enabled: !!session?.companyId,
  });

  const locations = locationsResponse?.locations ?? [];

  const getLocationNames = (locationIds: string[]) => {
    if (locations.length === 0) return "";

    return locationIds
      .map((id) => {
        const location = locations.find((l) => l.id === id);
        return location ? location.name : id;
      })
      .join(", ");
  };

  const getUsersForLocation = (locationId: string) => {
    if (!usersData) return "";

    const usersWithAccess = usersData.users.filter(
      (user) => user.accessedLocations && user.accessedLocations.includes(locationId)
    );

    return usersWithAccess.map((user) => user.name).join(", ");
  };

  const handleChangeLocations = (user: User) => {
    setSelectedUser(user);
    setChangeLocationsDialogOpen(true);
  };

  const handleDeleteUser = (user: User) => {
    setSelectedUser(user);
    setDeleteUserDialogOpen(true);
  };

  const handleDeleteLocation = (location: any) => {
    setSelectedLocation(location);
    setDeleteLocationDialogOpen(true);
  };

  const locationsArray = locations;

  return (
    <div className="pt-5 px-4 md:px-10 xl:px-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h2 className="text-2xl font-bold mb-4 md:mb-0">
          {t("common:adminPanel")}
        </h2>
        <Button variant="outline" onClick={() => router.push(Routes.Home)}>
          {t("common:Back")}
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border p-4 mb-8">
        {/* Tab Navigation */}
        <div className="border-b mb-4">
          <div className="flex">
            <button
              className={`py-2 px-4 font-medium ${
                activeTab === "users"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab("users")}
            >
              {t("common:users")}
            </button>
            <button
              className={`py-2 px-4 font-medium ${
                activeTab === "locations"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab("locations")}
            >
              {t("common:Locations")}
            </button>
          </div>
        </div>

        {/* Users Tab Content */}
        {activeTab === "users" && (
          <>
            {isUsersLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Button
                  variant="outline"
                  className="m-2"
                  onClick={() => setAddUserDialogOpen(true)}
                >
                  {t("common:addUser")}
                </Button>
                <table className="w-full">
                  <thead className="text-left text-sm bg-gray-50">
                    <tr className="border-b">
                      <th className="p-3">{t("common:Name")}</th>
                      <th className="p-3">{t("common:Email")}</th>
                      <th className="p-3">{t("common:authorizedLocations")}</th>
                      <th className="p-3">{t("common:Actions")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersData?.users && usersData.users.length > 0 ? (
                      usersData.users.map((user) => (
                        <tr
                          key={user._id}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="p-3">
                            <div className="flex items-center gap-3">
                              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-gray-50">
                                <AvatarIcon className="h-5 w-5 text-gray-500" />
                              </div>
                              <div className="font-medium">{user.name}</div>
                              {user.admin && (
                                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                                  {t("common:admin")}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="p-3">{user.email}</td>
                          <td className="p-3">
                            {getLocationNames(user.accessedLocations || [])}
                          </td>
                          <td className="p-3">
                            <div className="flex gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-blue-600"
                                onClick={() => handleChangeLocations(user)}
                              >
                                {t("common:changeLocations")}
                              </Button>
                              {!user.admin && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-red-600"
                                  onClick={() => handleDeleteUser(user)}
                                >
                                  {t("common:Delete")}
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={4}
                          className="p-4 text-center text-gray-500"
                        >
                          {t("common:noUsers")}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* Locations Tab Content */}
        {activeTab === "locations" && (
          <>
            {isLocationsLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Button
                  className="m-2"
                  variant="outline"
                  onClick={() => setAddLocationDialogOpen(true)}
                >
                  {t("common:AddLocation")}
                </Button>
                <table className="w-full">
                  <thead className="text-left text-sm bg-gray-50">
                    <tr className="border-b">
                      <th className="p-3">{t("common:Name")}</th>
                      <th className="p-3">{t("common:users")}</th>
                      <th className="p-3">{t("common:Actions")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {locationsArray.length > 0 ? (
                      locationsArray.map((location) => (
                        <tr
                          key={location.id}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="p-3">
                            <div className="flex items-center gap-3">
                              <div className="font-medium">{location.name}</div>
                            </div>
                          </td>
                          <td className="p-3">{getUsersForLocation(location.id)}</td>
                          <td className="p-3">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600"
                              onClick={() => handleDeleteLocation(location)}
                            >
                              {t("common:Delete")}
                            </Button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={3}
                          className="p-4 text-center text-gray-500"
                        >
                          {t("common:noLocations")}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>

      {/* Dialogs */}
      <AddUserDialog
        open={addUserDialogOpen}
        onOpenChange={setAddUserDialogOpen}
      />

      <AddLocationDialog
        open={addLocationDialogOpen}
        onOpenChange={setAddLocationDialogOpen}
      />

      <ChangeLocationsDialog
        open={changeLocationsDialogOpen}
        onOpenChange={setChangeLocationsDialogOpen}
        user={selectedUser}
      />

      <DeleteUserDialog
        open={deleteUserDialogOpen}
        onOpenChange={setDeleteUserDialogOpen}
        user={selectedUser}
      />
      <DeleteLocationDialog
        open={deleteLocationDialogOpen}
        onOpenChange={setDeleteLocationDialogOpen}
        location={selectedLocation}
      />
    </div>
  );
};

export default AdminPanel;
