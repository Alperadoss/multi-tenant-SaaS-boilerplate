import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteLocation } from "@/utils/axios/requests/locations";
import { toast } from "sonner";
import { useTranslation } from "next-i18next";

interface Location {
    id: string;
    name: string;
}

interface DeleteLocationDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    location: Location | null;
}

export function DeleteLocationDialog({ open, onOpenChange, location }: DeleteLocationDialogProps) {
    const { t } = useTranslation(["common"]);
    const queryClient = useQueryClient();

    const { mutate, isLoading } = useMutation({
        mutationFn: (locationId: string) => deleteLocation(locationId),
        onSuccess: () => {
            toast.success(t("locationDeletedSuccess"));
            queryClient.invalidateQueries({ queryKey: ["locations"] });
            onOpenChange(false);
        },
        onError: (error: any) => {
            if (error.response?.data?.code === "LOCATION_NOT_FOUND") {
                toast.error(t("locationNotFound"));
            } else if (error.response?.data?.code === "ADMIN_REQUIRED") {
                toast.error(t("adminRequiredForDelete"));
            } else {
                toast.error(t("errorDeletingLocation"));
            }
        },
    });

    const handleDelete = () => {
        if (location) {
            mutate(location.id);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="bg-white sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{t("deleteLocation")}</DialogTitle>
                    <DialogDescription>
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                        {t("Cancel")}
                    </Button>
                    <Button
                        variant="destructive"
                        onClick={handleDelete}
                        disabled={isLoading}
                    >
                        {isLoading ? t("Loading_Data") : t("Delete")}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
