import Header from "../layout/Header";
import Footer from "../layout/Footer";
import Loading from "@/components/Loading";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { useAuthLogin } from "@/pages/api/useAuthLogin";
import Routes from "@/Routes";
import { sessionState, updateSession } from "@/session.state";
import { useTranslation } from "next-i18next";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useSnapshot } from "valtio";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

interface FieldValues {
  email: string;
  password: string;
}

const LoginView = () => {
  const router = useRouter();
  const { t } = useTranslation(["common"]);
  const { isAuthenticated } = useSnapshot(sessionState);
  const queryClient = useQueryClient();
  if (isAuthenticated) {
    void router.replace(Routes.Home);
  }
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FieldValues>();

  const { mutate: login, isLoading: isSigningIn } = useAuthLogin({
    onSuccess: (data) => {
      // Update session state with the updateSession function
      updateSession(data);
      queryClient.refetchQueries(["auth-me"]); // Refetch auth-me query
      void router.replace(Routes.Home);
    },
    onError: (error) => {
      if (error.response?.status === 401) {
        toast.error(t("InvalidEmailOrPassword"));
        return;
      }
      toast.error(t("UnknownError"));
    },
  });

  const onSubmit = (values: FieldValues) => {
    if (!isSigningIn) {
      login(values);
    }
  };

  return (
    <div className="w-full flex flex-col justify-between min-h-screen">
      <Header />
      <div className="h-[664px] w-full items-center justify-center flex">
        <div className="z-20 flex w-[405px] flex-col items-start gap-6 rounded-2xl border-[1px] bg-white p-5">
          <div>
            <div className="text-2xl font-medium">{t("common:loginTitle")}</div>
            <div className="text-sm font-normal text-grayNeutral-500">
              {t("common:loginDesc")}
            </div>
          </div>
          <div className="w-full">
            <form
              className="flex flex-col gap-4 text-sm w-full"
              onSubmit={handleSubmit(onSubmit)}
            >
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="email">{t("common:Email")}</Label>
                <Input
                  type="email"
                  id="email"
                  placeholder={t("common:emailPlaceholder")}
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                />
              </div>

              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="password">{t("common:Password")}</Label>
                <Input
                  type="password"
                  id="password"
                  placeholder="********"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                />
              </div>
              <Button
                type="button"
                className="self-end"
                variant="link"
                onClick={() => router.push(Routes.ForgotPassword)}
              >
                {t("common:forgotPassword")}
              </Button>

              <Button variant="outline" disabled={isSigningIn}>
                {isSigningIn ? <Loading /> : t("common:LoginBtn")}
              </Button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default LoginView;
