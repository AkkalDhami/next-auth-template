"use client";

import AppLogo from "@/components/layouts/app-logo";
import AuthHeader from "@/components/layouts/auth-header";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const path = usePathname();

  const maxWidthPaths = [
    "/recruiter-profile",
    "/applicant-profile",
    "/user-role",
    "/company-profile-complete",
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
        )}
      />
      {/* Radial gradient for the container to give a faded look */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black"></div>
      <div
        className={`my-5 relative  w-full ${
          maxWidthPaths.includes(path) ? "max-w-4xl" : "max-w-md"
        }`}>
        <div className="flex items-center justify-center mb-4">
          <AppLogo />
        </div>
        <AuthHeader />
        {children}
      </div>
    </div>
  );
}
