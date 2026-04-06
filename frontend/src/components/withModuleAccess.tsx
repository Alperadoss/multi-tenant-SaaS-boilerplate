import { ComponentType } from "react";
import { useSnapshot } from "valtio";
import { sessionState } from "@/session.state";
import { useSession } from "@/hooks/useSession";
import Loading from "@/components/Loading";
import AccessDenied from "@/components/AccessDenied";

export default function withModuleAccess<P extends object>(
  Component: ComponentType<P>,
  requiredModule: string
) {
  return function ProtectedComponent(props: P) {
    const snap = useSnapshot(sessionState);
    const { isLoading } = useSession();

    const hasAccess =
      snap.admin || snap.accessedModules?.includes(requiredModule) || false;

    if (isLoading) return <Loading />;
    if (!hasAccess) return <AccessDenied moduleName={requiredModule} />;
    return <Component {...props} />;
  };
}
