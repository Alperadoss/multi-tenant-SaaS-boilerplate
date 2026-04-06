import { LoaderIcon } from "./icons/LoaderIcon";
import clsx from "clsx";

export default function Loading({ className }: { className?: string }) {
  return <LoaderIcon className={clsx("animate-slowSpin w-5 h-5", className)} />;
}
