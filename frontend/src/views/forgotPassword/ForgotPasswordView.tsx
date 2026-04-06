import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslation } from "next-i18next";
import { toast } from "sonner";
import { useForgotPassword } from "@/pages/api/useForgotPassword";
import Routes from "@/Routes";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import Loading from "@/components/Loading";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

// Define the form schema with Zod
const forgotPasswordSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address",
  }),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

const ForgotPasswordView = () => {
  const router = useRouter();
  const { t } = useTranslation(["common"]);

  // Initialize react-hook-form with zod resolver
  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const { mutate: forgotPassword, isLoading } = useForgotPassword({
    onSuccess: () => {
      toast.success(t("common:passwordResetEmailSent"));
      // Redirect to login page after successful submission
      setTimeout(() => {
        void router.push(Routes.Login);
      }, 500);
    },
    onError: (error) => {

      if (error.response?.data?.code === "PASSWORD_RESET_ALREADY_REQUESTED") {
        toast.error(t("common:passwordResetAlreadyRequested"));
      } else if (error.response?.status === 404) {
        toast.error(t("common:emailNotFound"));
      } else {
        toast.error(t("common:unknownError"));
      }
    },
  });

  const onSubmit = (values: ForgotPasswordFormValues) => {
    if (!isLoading) {
      forgotPassword({ email: values.email });
    }
  };

  return (
    <div className="w-full flex flex-col justify-between min-h-screen">
      <Header />
      <div className="flex items-center justify-center flex-1 p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>{t("common:forgotPasswordTitle")}</CardTitle>
            <CardDescription>{t("common:forgotPasswordDesc")}</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("common:Email")}</FormLabel>
                      <FormControl>
                        <Input
                          placeholder={t("common:emailPlaceholder")}
                          type="email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.push(Routes.Login)}
                  >
                    {t("common:Back")}
                  </Button>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? <Loading /> : t("common:sendResetLink")}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
};

export default ForgotPasswordView;
