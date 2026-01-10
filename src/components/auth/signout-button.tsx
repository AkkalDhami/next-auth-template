"use client";

import React from "react";
import { Button } from "../ui/button";
import { LogOut } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import toast from "react-hot-toast";
import { useAppDispatch } from "@/hooks/use-store";
import { redirect, useRouter } from "next/navigation";
import { useLogoutMutation } from "@/redux/features/auth/authApi";
import { logoutUser } from "@/redux/features/auth/authSlice";

export default function SignoutButton({ size = "lg" }: { size?: "sm" | "lg" }) {
  const [logout, { isLoading }] = useLogoutMutation();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const handleLogout = async () => {
    try {
      const res = await logout().unwrap();
      console.log(res);
      if (res?.success) {
        toast.success(res.message as string);
        dispatch(logoutUser());
        router.push("/signin");
      }
    } catch (err: unknown) {
      console.log(err);
      toast.error(
        err?.data?.message || "Something went wrong. Please try again."
      );
    }
  };

  return (
    <Button
      size={size}
      onClick={handleLogout}
      variant={"destructive"}
      className="w-full ">
      {isLoading ? (
        <>
          <Spinner />
          Logging out...
        </>
      ) : (
        <>
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </>
      )}
    </Button>
  );
}
