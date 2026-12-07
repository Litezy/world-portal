"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { applicantNav } from "@/config/applicant-navigation";
import { WsRail } from "@/ws/nav/rail";

/**
 * The shared WorldStreet rail (ws-nav kit): the platform switcher is its title, the console's links come from
 * applicantNav. The account lives in the top bar's avatar menu, so there is no profile card here.
 * `bare` for the phone drawer, which is already glass.
 */
export function ApplicantRail({
  bare,
  className,
  onNavigate,
}: {
  bare?: boolean;
  className?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <WsRail
      current="embassy"
      name="E-Embassy"
      homeHref="/"
      linkAs={Link}
      bare={bare}
      className={className}
      sections={[
        {
          label: "Applicant Console",
          items: applicantNav.map(({ title, href, icon: Icon, exact }) => {
            const active = exact ? pathname === href : pathname.startsWith(href);
            return {
              href,
              label: title,
              active,
              onClick: onNavigate,
              icon: <Icon className="size-[18px]" strokeWidth={active ? 2.2 : 1.9} />,
            };
          }),
        },
      ]}
    />
  );
}

export function ApplicantSidebar() {
  return (
    <div className="hidden lg:block">
      <ApplicantRail />
    </div>
  );
}
