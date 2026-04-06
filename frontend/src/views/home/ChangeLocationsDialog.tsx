import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { assignLocationsToUsers, getLocations, removeLocationsFromUsers, User } from "@/utils/axios/requests/users";
import { toast } from "sonner";
import { useTranslation } from "next-i18next";
import { useSession } from "@/hooks/useSession";
import { Label } from "@/components/ui/label";

interface ChangeLocationsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User | null;
}

export function ChangeLocationsDialog({ open, onOpenChange, user }: ChangeLocationsDialogProps) {
  const { t } = useTranslation(["common"]);
  const queryClient = useQueryClient();
  const { session } = useSession();
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);

  const { data: locationsResponse, isLoading: isLocationsLoading } = useQuery({
    queryKey: ["locations", session?.companyId],
    queryFn: () => getLocations(session?.companyId || ""),
    enabled: !!session?.companyId && open,
  });

  useEffect(() => {
    if (user && open) {
      setSelectedLocations(user.accessedLocations || []);
    }
  }, [user, open]);

  const assignMutation = useMutation({
    mutationFn: assignLocationsToUsers,
    onSuccess: () => {
      toast.success(t("common:locationsUpdatedSuccess"));
      queryClient.invalidateQueries({ queryKey: ["users"] });
      onOpenChange(false);
    },
    onError: () => {
      toast.error(t("common:errorUpdatingLocations"));
    },
  });

  const removeMutation = useMutation({
    mutationFn: removeLocationsFromUsers,
    onSuccess: () => {
      toast.success(t("common:locationsUpdatedSuccess"));
      queryClient.invalidateQueries({ queryKey: ["users"] });
      onOpenChange(false);
    },
    onError: () => {
      toast.error(t("common:errorUpdatingLocations"));
    },
  });

  const handleToggleLocation = (locationId: string) => {
    setSelectedLocations(prev => {
      if (prev.includes(locationId)) {
        return prev.filter(id => id !== locationId);
      } else {
        return [...prev, locationId];
      }
    });
  };

  const handleSave = () => {
    if (!user) return;

    const currentLocations = user.accessedLocations || [];
    const locationsToAdd = selectedLocations.filter(locationId => !currentLocations.includes(locationId));
    const locationsToRemove = currentLocations.filter(locationId => !selectedLocations.includes(locationId));

    if (locationsToAdd.length > 0) {
      assignMutation.mutate({
        userIds: [user._id],
        locationIds: locationsToAdd,
      });
    }

    if (locationsToRemove.length > 0) {
      removeMutation.mutate({
        userIds: [user._id],
        locationIds: locationsToRemove,
      });
    }

    if (locationsToAdd.length === 0 && locationsToRemove.length === 0) {
      onOpenChange(false);
    }
  };

  const isLoading = assignMutation.isLoading || removeMutation.isLoading || isLocationsLoading;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-white">
        <DialogHeader>
          <DialogTitle>{t("common:changeLocationAccess")}</DialogTitle>
          <DialogDescription>
            {user ? t("common:changeLocationAccessDescription", { name: user.name }) : ""}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <h3 className="mb-4 text-sm font-medium">{t("common:selectLocations")}</h3>
          {isLocationsLoading ? (
            <div>{t("common:Loading_Data")}</div>
          ) : locationsResponse && locationsResponse.locations && locationsResponse.locations.length > 0 ? (
            <div className="space-y-2">
              {locationsResponse.locations.map((location) => (
                <div key={location.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={location.id}
                    checked={selectedLocations.includes(location.id)}
                    onCheckedChange={() => handleToggleLocation(location.id)}
                  />
                  <Label htmlFor={location.id} className="cursor-pointer">{location.name}</Label>
                </div>
              ))}
            </div>
          ) : (
            <div>{t("common:noLocations")}</div>
          )}
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            {t("common:Cancel")}
          </Button>
          <Button onClick={handleSave} disabled={isLoading}>
            {isLoading ? t("common:Loading_Data") : t("common:Save")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
