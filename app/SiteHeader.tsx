import { Button } from "@/components/ui/button";
import {
  OrganizationSwitcher,
  Show,
  SignInButton,
  SignUpButton,
  useAuth,
  UserButton,
} from "@clerk/nextjs";
import { Organization } from "@clerk/nextjs/server";
import { usePathname } from "next/dist/client/components/navigation";
import Image from "next/image";
import Link from "next/link";

const SiteHeader = () => {
  const pathname = usePathname();
  const { isSignedIn } = useAuth();
  const isLandingPage = pathname === "/";
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-18 items-center justify-between border-b border/white/6 bg-background/70 px-6 backdrop-blur-md md:px-10">
      <Link
        href={isSignedIn && !isLandingPage ? "/dashboard" : "/"}
        className="flex items-center"
      >
        <Image
          src="/brand/logo-navbar-dark.png"
          alt="Outpost"
          width={314}
          height={160}
          className="h-9 w-auto"
          preload
        />
      </Link>
      {isLandingPage && (
        <nav className="hidden text-sm  text-muted-foreground gap-8 md:flex items-center">
          <Link
            className="transition-colors hover:text-foreground"
            href="#product"
          >
            Product
          </Link>
          <Link
            className="transition-colors hover:text-foreground"
            href="#how-it-works"
          >
            How it works
          </Link>
          <Link
            className="transition-colors hover:text-foreground"
            href="#pricing"
          >
            Pricing
          </Link>
        </nav>
      )}
      <div className="flex items-center gap-4">
        <Show when="signed-out">
          <SignInButton mode="modal">
            <Button variant="ghost" size="sm">
              Sign in
            </Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button variant="ghost" size="sm">
              Sign up
            </Button>
          </SignUpButton>
        </Show>
        <Show when="signed-in">
          <OrganizationSwitcher
            afterCreateOrganizationUrl="/dashboard"
            afterSelectOrganizationUrl="/dashboard"
          />
          {isLandingPage && (
            <Button asChild size="sm">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          )}
          <UserButton />
        </Show>
      </div>
    </header>
  );
};

export default SiteHeader;
