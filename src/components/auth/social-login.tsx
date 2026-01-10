"use client";
import React from "react";
import { Button } from "../ui/button";
import { IconBrandGoogle } from "@tabler/icons-react";

function SocialSignin() {
  // const { data: session } = useSession();
  // console.log({ session });
  return (
    <form>
      <div className="flex flex-col mt-5 gap-4">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-zinc-500/30" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-4 text-muted-foreground">Or</span>
          </div>
        </div>
        <div className="">
          <Button
            // formAction={signInWithGoogle}
            variant="outline"
            size={"lg"}
            className="w-full">
            <div className="flex items-center gap-2">
              <IconBrandGoogle />
              <span>Continue With Google</span>
            </div>
          </Button>
        </div>
      </div>
    </form>
  );
}

export default SocialSignin;
