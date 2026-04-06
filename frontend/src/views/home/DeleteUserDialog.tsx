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
import { deleteUser, User } from "@/utils/axios/requests/users";
import { toast } from "sonner";
import { useTranslation } from "next-i18next";

interface DeleteUserDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    user: User | null;
}

export function DeleteUserDialog({ open, onOpenChange, user }: DeleteUserDialogProps) {
    const { t } = useTranslation(["common"]);
    const queryClient = useQueryClient();

    const { mutate, isLoading } = useMutation({
        mutationFn: (userId: string) => deleteUser(userId),
        onSuccess: () => {
            toast.success(t("userDeletedSuccess"));
            queryClient.invalidateQueries({ queryKey: ["users"] });
            onOpenChange(false);
        },
        onError: (error: any) => {
            if (error.response?.data?.code === "ADMIN_DELETE_FORBIDDEN") {
                toast.error(t("cannotDeleteAdmin"));
            } else if (error.response?.data?.code === "USER_NOT_FOUND") {
                toast.error(t("userNotFound"));
            } else {
                toast.error(t("errorDeletingUser"));
            }
        },
    });

    const handleDelete = () => {
        if (user) {
            mutate(user._id);
        }
    };
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="bg-white sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{t("deleteUser")}</DialogTitle>
                    <DialogDescription>
                        {user ? t("deleteUserConfirmation", { name: user.name }) : ""}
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