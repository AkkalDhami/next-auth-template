"use client";

import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import OtpInput from "@/components/auth/input-otp";
import SocialSignin from "@/components/auth/social-login";
import { BorderBeam } from "@/components/ui/border-beam";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

import { useAppDispatch, useAppSelector } from "@/hooks/use-store";
import {
  useRequestOtpMutation,
  useVerifyOtpMutation,
} from "@/redux/features/auth/authApi";
import { setCredentials, setOtpType } from "@/redux/features/auth/authSlice";

const formSchema = z.object({
  email: z.string().email("Valid email is required."),
});

type FormValues = z.infer<typeof formSchema>;

export default function Page(): React.JSX.Element {
  const [getEmail, setGetEmail] = React.useState("");
  const [otp, setOtp] = React.useState("");

  const dispatch = useAppDispatch();
  const router = useRouter();
  const { user } = useAppSelector((state) => state.auth);

  const [requestOtp, { isLoading: otpLoading }] = useRequestOtpMutation();
  const [verifyOtp, { isLoading: verifyOtpLoading }] = useVerifyOtpMutation();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit(values: FormValues) {
    try {
      const res = await requestOtp({
        email: values.email,
        type: "password-reset",
      }).unwrap();

      if (res.success) {
        toast.success(res?.message as string);
        setGetEmail(values.email);
        dispatch(setOtpType({ otpType: "password-reset" }));
        dispatch(setCredentials({ email: values.email }));
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong.");
    }
  }

  async function handleOTPSubmit() {
    try {
      const res = await verifyOtp({
        email: getEmail || (user?.email as string),
        otpCode: otp,
        otpType: "password-reset",
      }).unwrap();

      if (res.success) {
        toast.success(res?.message as string);
        router.push("/reset-password");
      }
    } catch (error: any) {
      toast.error(
        error?.data?.data || error?.data?.message || "Something went wrong."
      );
    }
  }

  return (
    <>
      {getEmail.trim() === "" ? (
        <Card className="max-w-md w-full border-0 shadow-tertiary dark:shadow-tertiary relative overflow-hidden">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold">
              Forgot Password?
            </CardTitle>
            <CardDescription>
              Enter your email and we&apos;ll send you an OTP to reset your
              password.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <FieldGroup>
                <Controller
                  name="email"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>Email *</FieldLabel>
                      <Input
                        {...field}
                        placeholder="john@example.com"
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>

              <Button
                type="submit"
                size="lg"
                disabled={otpLoading}
                className="w-full mt-4">
                {otpLoading ? (
                  <>
                    <Spinner />
                    <span className="ml-2">Getting reset code...</span>
                  </>
                ) : (
                  "Get Reset Code"
                )}
              </Button>
            </form>

            <div className="mt-4 text-sm text-muted-foreground">
              Remember password?{" "}
              <Link href="/signin" className="text-primary hover:underline">
                Sign in
              </Link>
            </div>

            <SocialSignin />
          </CardContent>

          <BorderBeam
            duration={4}
            size={300}
            reverse
            className="from-transparent via-primary-600 to-transparent"
          />
        </Card>
      ) : (
        <Card className="max-w-[420px] w-full border-0 shadow-tertiary dark:shadow-tertiary relative overflow-hidden">
          <CardHeader className="px-3 sm:px-6">
            <CardTitle className="text-2xl font-semibold">
              Email Verification Required
            </CardTitle>
            <CardDescription>
              A verification code has been sent to{" "}
              <span className="text-primary">&lt;{getEmail}&gt;</span>. Enter
              the code below to continue.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-3 sm:px-6">
            <OtpInput length={6} onChangeOtp={setOtp} />

            <Button
              onClick={handleOTPSubmit}
              disabled={
                otp.length !== 6 ||
                otpLoading ||
                verifyOtpLoading ||
                !getEmail.trim()
              }
              className="w-full mt-3">
              {verifyOtpLoading ? (
                <>
                  <Spinner />
                  <span className="ml-2">Verifying...</span>
                </>
              ) : (
                "Verify OTP"
              )}
            </Button>

            <div className="mt-3 text-sm text-muted-foreground">
              Didn&apos;t receive the code?{" "}
              <span
                onClick={() => onSubmit({ email: getEmail })}
                className="text-primary hover:underline cursor-pointer">
                {otpLoading ? "Sending..." : "Resend"}
              </span>
            </div>
          </CardContent>

          <BorderBeam
            duration={4}
            size={300}
            reverse
            className="from-transparent via-primary to-transparent"
          />
        </Card>
      )}
    </>
  );
}
