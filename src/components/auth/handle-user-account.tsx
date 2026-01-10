import {
  useDeleteAccountMutation,
  useLogoutMutation,
  useReactivateAccountMutation,
} from "@/redux/features/auth/authApi";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

import { Button } from "../ui/button";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/hooks/use-store";
import { logoutUser } from "@/redux/features/auth/authSlice";
import { IUser } from "@/types/user";

function HandleUserAccount({ user }: { user: Partial<IUser> }) {
  const [reactivateAccount, { isLoading: isReactivating }] =
    useReactivateAccountMutation();
  const [deleteAccount, { isLoading }] = useDeleteAccountMutation();
  const [logout, { isLoading: loggingOut }] = useLogoutMutation();

  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleDeleteAccount = async (type: "soft" | "hard") => {
    try {
      const res = await deleteAccount({ type }).unwrap();
      console.log(res);
      if (res.success) {
        toast.success(res.data?.message as string);
      }
    } catch (error: unknown) {
      toast.error(error?.data?.message);
      console.log(error);
    }
  };

  const handleLogOut = async () => {
    try {
      const res = await logout().unwrap();
      console.log(res);
      if (res.success) {
        toast.success(res.message as string);
        dispatch(logoutUser());
        router.push("/signin");
      }
    } catch (error: unknown) {
      toast.error((error?.data?.message as string) || "Something went wrong.");
      console.log(error);
    }
  };
  const handleReactivateAccount = async () => {
    try {
      const res = await reactivateAccount().unwrap();
      if (res.success) {
        toast.success(res.message as string);
      }
    } catch (error: unknown) {
      toast.error((error?.data?.message as string) || "Something went wrong.");
      console.log(error);
    }
  };

  return (
    <div className="flex items-center gap-4">
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Button
          variant={"outline"}
          disabled={loggingOut}
          onClick={() => handleLogOut()}
          className={cn(
            "border border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground",
            "bg-destructive/10 hover:bg-destructive/20 dark:bg-destructive/10 dark:hover:bg-destructive/20"
          )}>
          {loggingOut ? "Logging out..." : "Logout"}
        </Button>
      </motion.div>
      {user.isDeleted && (
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button disabled={isLoading} onClick={handleReactivateAccount}>
            {isReactivating ? "Processing..." : "Reactivate Account"}
          </Button>
        </motion.div>
      )}
      {!user.isDeleted && (
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            variant={"outline"}
            disabled={isLoading}
            onClick={() => handleDeleteAccount("soft")}
            className={cn(
              "border border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground",
              "bg-destructive/10 hover:bg-destructive/20 dark:bg-destructive/10 dark:hover:bg-destructive/20"
            )}>
            {isLoading ? "Processing..." : "Deactivate Account"}
          </Button>
        </motion.div>
      )}
      {!user.isDeleted && (
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            variant={"destructive"}
            disabled={isLoading}
            onClick={() => handleDeleteAccount("hard")}>
            {isLoading ? "Processing..." : "Delete Account"}
          </Button>
        </motion.div>
      )}
    </div>
  );
}

export { HandleUserAccount };
