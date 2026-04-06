import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslation } from "next-i18next";
import { toast } from "sonner";
import { useResetPassword } from "@/pages/api/useResetPassword";
import Routes from "@/Routes";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import Loading from "@/components/Loading";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

// Define the form schema with Zod
const resetPasswordSchema = z
  .object({
    newPassword: z.string().min(6, {
      message: "Password must be at least 6 characters",
    }),
    confirmPassword: z.string().min(6, {
      message: "Password must be at least 6 characters",
    }),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

const ResetPasswordView = () => {
  const router = useRouter();
  const { token } = router.query;
  const { t } = useTranslation(["common"]);

  // Initialize react-hook-form with zod resolver
  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  const { mutate: resetPassword, isLoading } = useResetPassword({
    onSuccess: () => {
      toast.success(t("common:passwordResetSuccess"));
      // Redirect to login page after successful reset
      setTimeout(() => {
        void router.push(Routes.Login);
      }, 2000);
    },
    onError: (error) => {
      if (error.response?.status === 400) {
        toast.error(t("common:invalidOrExpiredToken"));
      } else {
        toast.error(t("common:unknownError"));
      }
    },
  });

  const onSubmit = (values: ResetPasswordFormValues) => {
    if (!isLoading && token) {
      resetPassword({
        token: token as string,
        newPassword: values.newPassword,
      });
    }
  };

  // If no token is present in the URL, show an error
  if (!token && typeof window !== 'undefined') {
    toast.error(t("common:invalidResetLink"));
    void router.push(Routes.Login);
    return null;
  }

  return (
    <div className="w-full flex flex-col justify-between min-h-screen">
      <Header />
      <div className="flex items-center justify-center flex-1 p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>{t("common:resetPasswordTitle")}</CardTitle>
            <CardDescription>{t("common:resetPasswordDesc")}</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="newPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("common:newPassword")}</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="********" 
                          type="password" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("common:confirmPassword")}</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="********" 
                          type="password" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isLoading}
                >
                  {isLoading ? <Loading /> : t("common:resetPassword")}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
};

export default ResetPasswordView;
