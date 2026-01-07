"use client";

import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { BorderBeam } from "@/components/ui/border-beam";

import { useAppDispatch } from "@/hooks/use-store";
import { useLoginMutation } from "@/redux/features/auth/authApi";
import { setCredentials, setOtpType } from "@/redux/features/auth/authSlice";
import SocialSignin from "@/components/auth/social-login";
import { SigninFormData, SigninSchema } from "@/validators/auth";

export default function Login(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [login, { isLoading }] = useLoginMutation();
  const [showPassword, setShowPassword] = React.useState(false);

  const form = useForm<SigninFormData>({
    resolver: zodResolver(SigninSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: SigninFormData) {
    try {
      const res = await login(values).unwrap();

      if (res.success) {
        dispatch(
          setCredentials({
            email: res.data?.email,
            id: res.data?.id,
            name: res.data?.name,
            role: res.data?.role,
          })
        );
        dispatch(setOtpType({ otpType: "email-verification" }));
        toast.success(res?.message as string);
        router.push("/email-verify");
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong.");
    }
  }

  return (
    <Card className="max-w-md w-full relative overflow-hidden border-0 shadow-tertiary dark:shadow-tertiary">
      <CardHeader>
        <CardTitle className="text-2xl font-semibold">
          Sign in to your account
        </CardTitle>
        <CardDescription>
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-primary hover:underline">
            Sign up
          </Link>
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            {/* Email */}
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

            {/* Password */}
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="flex justify-between">
                    <FieldLabel>Password *</FieldLabel>
                    <Link
                      href="/forgot-password"
                      className="text-sm text-primary hover:underline">
                      Forgot password?
                    </Link>
                  </div>

                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      type={showPassword ? "text" : "password"}
                      placeholder="Your password"
                      autoComplete="off"
                      aria-invalid={fieldState.invalid}
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton
                        type="button"
                        onClick={() => setShowPassword((p) => !p)}
                        className="bg-transparent hover:bg-transparent dark:hover:bg-transparent">
                        {showPassword ? (
                          <EyeOff className="size-4 text-muted-foreground" />
                        ) : (
                          <Eye className="size-4 text-muted-foreground" />
                        )}
                      </InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>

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
            disabled={isLoading}
            className="w-full mt-4">
            {isLoading ? (
              <>
                <Spinner />
                <span className="ml-2">Signing in...</span>
              </>
            ) : (
              "Sign in"
            )}
          </Button>
        </form>

        <SocialSignin />
      </CardContent>

      <BorderBeam
        duration={4}
        size={300}
        reverse
        className="from-transparent via-primary-600 to-transparent"
      />
    </Card>
  );
}
