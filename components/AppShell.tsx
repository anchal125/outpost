"use client";

import SiteHeader from "@/app/SiteHeader";
import { usePathname } from "next/dist/client/components/navigation";

const AppShell = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const isFullScreenRoute =
    pathname?.startsWith("/workspace") || pathname?.startsWith("/shared");

  if (isFullScreenRoute) {
    return <>{children}</>;
  }
  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col pt-18">{children}</div>
    </>
  );
};

export default AppShell;
