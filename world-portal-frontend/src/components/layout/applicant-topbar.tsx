"use client";

import * as React from "react";
import Link from "next/link";

import { ArrowUpRight, LogOut, Menu, Sparkles, X } from "lucide-react";

import { NotificationCenter } from "@/components/common/notification-center";
import { ApplicantRail } from "@/components/layout/applicant-sidebar";
import { PlatformDots } from "@/components/layout/platform-dots";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { worldStreetSignIn } from "@/content/applicant";
import { useApplicantSession } from "@/features/applicant/hooks/use-applicant-session";
import { PlatformSwitcher, PlatformSwitcherPanel } from "@/ws/nav/platform-switcher";

export function ApplicantTopbar() {
  const [open, setOpen] = React.useState(false);
  const [switchOpen, setSwitchOpen] = React.useState(false);
  const avatar = React.useRef<HTMLButtonElement>(null);

  const {
    email,
    isAuthenticated,
    monogram,
    displayName: name,
    signOut,
  } = useApplicantSession();

  return (
    <header className="sticky top-0 z-40">
      {/* The DS's liquid glass on its own layer, so the switcher's panel inside the bar never sits under a
          backdrop-filter ancestor (glass on glass). The glass draws its own rim, so no border. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 liquid-glass"
      />
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-6">
        {/* Below lg there's no sidebar, so the switcher sits in the bar. */}
        <span className="contents lg:hidden">
          <PlatformSwitcher current="embassy" name="E-Embassy" variant="bar" />
        </span>
        {/* Mobile navigation toggle */}
        <div className="flex items-center gap-3 lg:hidden">
          <Drawer open={open} onOpenChange={setOpen} direction="left">
            <DrawerTrigger asChild>
              <Button variant="ghost" size="icon-sm" aria-label="Open navigation">
                <Menu />
              </Button>
            </DrawerTrigger>
            <DrawerContent className="bg-background text-foreground">
              <DrawerTitle className="sr-only">Applicant navigation</DrawerTitle>
              <div className="flex h-full flex-col">
                <div className="flex justify-end px-3 pt-3">
                  <DrawerClose asChild>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Close navigation"
                      className="text-foreground hover:bg-muted/60"
                    >
                      <X />
                    </Button>
                  </DrawerClose>
                </div>
                <ApplicantRail
                  bare
                  className="min-h-0 flex-1"
                  onNavigate={() => setOpen(false)}
                />
              </div>
            </DrawerContent>
          </Drawer>
        </div>

        <div className="hidden items-center gap-2 text-xs font-medium text-muted-foreground lg:flex">
          <span className="font-semibold text-foreground">Applicant Portal</span>
          <span>·</span>
          <span>Welcome back, {name}</span>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <NotificationCenter recipientId={email} recipientType="APPLICANT" />

          <Button
            asChild
            variant="ghost"
            size="sm"
            className="hidden text-muted-foreground sm:inline-flex"
          >
            <Link href="/">
              View site
              <ArrowUpRight className="size-3.5" />
            </Link>
          </Button>

          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
            <Link href="/hire">
              <Sparkles className="mr-1 size-3.5 text-primary" />
              Hire a Pro
            </Link>
          </Button>

          {/* Every platform's nine dots, next to the account picture (signed in or not). */}
          <PlatformDots
            current="embassy"
            name="E-Embassy"
            className="text-foreground"
          />

          {isAuthenticated ? (
            <div className="flex items-center gap-2 border-l border-border/60 pl-3">
              {/* The account menu: "Switch platform" opens the shared panel under this picture. */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    ref={avatar}
                    type="button"
                    aria-label={`Account menu for ${name}`}
                    className="grid size-8 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary"
                  >
                    {monogram}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="flex flex-col gap-0.5">
                    <span className="truncate text-sm font-semibold capitalize">
                      {name}
                    </span>
                    <span className="truncate text-xs font-normal text-muted-foreground">
                      Applicant
                    </span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={() => setSwitchOpen(true)}>
                    Switch platform
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    variant="destructive"
                    onSelect={() => void signOut()}
                  >
                    <LogOut />
                    {worldStreetSignIn.signOutLabel}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <PlatformSwitcherPanel
                open={switchOpen}
                onOpenChange={setSwitchOpen}
                anchor={avatar}
                current="embassy"
                name="E-Embassy"
                homeHref="/"
              />
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
