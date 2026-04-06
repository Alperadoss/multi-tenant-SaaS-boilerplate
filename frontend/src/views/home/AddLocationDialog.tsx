import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createLocation } from "@/utils/axios/requests/locations";
import { toast } from "sonner";
import { useTranslation } from "next-i18next";
import { useSession } from "@/hooks/useSession";
import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface AddLocationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddLocationDialog({ open, onOpenChange }: AddLocationDialogProps) {
  const { t } = useTranslation(["common"]);
  const queryClient = useQueryClient();
  const { session } = useSession();
  const [locationName, setLocationName] = useState("");

  const { mutate, isLoading } = useMutation({
    mutationFn: () =>
      createLocation({
        name: locationName,
        companyId: session?.companyId || "",
      }),
    onSuccess: () => {
      toast.success(t("locationCreatedSuccess"));
      queryClient.invalidateQueries({ queryKey: ["locations"] });
      setLocationName("");
      onOpenChange(false);
    },
    onError: (error: any) => {
      if (error.response?.data?.code === "ADMIN_REQUIRED") {
        toast.error(t("adminRequiredForCreate"));
      } else if (error.response?.data?.code === "COMPANY_NOT_FOUND") {
        toast.error(t("companyNotFound"));
      } else {
        toast.error(t("errorCreatingLocation"));
      }
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (locationName.trim().length < 2) {
      toast.error(t("locationNameTooShort"));
      return;
    }
    mutate();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t("AddLocation")}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">{t("locationName")}</Label>
            <Input
              id="name"
              value={locationName}
              onChange={(e) => setLocationName(e.target.value)}
              placeholder=""
              required
              minLength={2}
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              {t("Cancel")}
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? t("Loading_Data") : t("Add_Entry")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
