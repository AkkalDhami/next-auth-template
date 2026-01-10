"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Eye, EyeOff, CheckIcon, XIcon } from "lucide-react";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Spinner } from "@/components/ui/spinner";
import { BorderBeam } from "@/components/ui/border-beam";

import {
  ChangePasswordFormData,
  ResetPasswordFormData,
  ResetPasswordSchema,
} from "@/validators/auth";
import { useAppDispatch, useAppSelector } from "@/hooks/use-store";
import { setOtpType } from "@/redux/features/auth/authSlice";

interface ResetPasswordFormProps extends React.HTMLAttributes<HTMLFormElement> {
  onsubmit: (data: ResetPasswordFormData) => Promise<void>;
  isChangePassword?: boolean;
}

export function ResetPasswordForm({
  onsubmit,
  isChangePassword = false,
}: ResetPasswordFormProps) {
  const dispatch = useAppDispatch();
  const { user, otpType } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (otpType !== "password-reset") redirect("/signin");
  }, [otpType]);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<ResetPasswordFormData>({
    resolver: zodResolver(ResetPasswordSchema),
    mode: "onTouched",
    defaultValues: {
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const handleFormSubmit: SubmitHandler<ChangePasswordFormData> = async (
    data
  ) => {
    if (otpType !== "password-reset") {
      return toast.error("Please request forgot password first.");
    }
    try {
      if (!user?.email) {
        return toast.error("Email is required.");
      }
      await onsubmit({ ...data, email: user.email });
      dispatch(setOtpType({ otpType: null }));
    } catch (err: any) {
      toast.error(err.message || "Something went wrong.");
    }
  };

  const checkStrength = (pass: string) => {
    const rules = [
      { regex: /.{8,}/, text: "Password must be at least 8 characters" },
      { regex: /[0-9]/, text: "Password must contain at least 1 number" },
      {
        regex: /[a-z]/,
        text: "Password must contain at least 1 lowercase letter",
      },
      {
        regex: /[A-Z]/,
        text: "Password must contain at least 1 uppercase letter",
      },
    ];
    return rules.map((r) => ({ met: r.regex.test(pass), text: r.text }));
  };

  const getStrengthColor = (score: number) => {
    if (score <= 1) return "red";
    if (score === 2) return "orange";
    if (score === 3) return "yellow";
    return "green";
  };

  const getStrengthText = (score: number) => {
    if (score <= 1) return "Weak password";
    if (score === 2) return "Fair password";
    if (score === 3) return "Good password";
    return "Strong password";
  };

  return (
    <Card className="relative w-full max-w-md border-0 shadow-tertiary dark:shadow-tertiary overflow-hidden">
      <CardHeader>
        <CardTitle className="text-xl sm:text-2xl font-semibold">
          Reset Your Password
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={form.handleSubmit(handleFormSubmit)}
          className="space-y-4">
          <FieldGroup>
            {/* New password */}
            <Controller
              name="newPassword"
              control={form.control}
              render={({ field, fieldState }) => {
                const strength = checkStrength(field.value || "");
                const score = strength.filter((r) => r.met).length;

                return (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>New Password *</FieldLabel>

                    <InputGroup>
                      <InputGroupInput
                        {...field}
                        type={showPassword ? "text" : "password"}
                        placeholder="Your new password"
                        autoComplete="off"
                        aria-invalid={fieldState.invalid}
                      />
                      <InputGroupAddon align="inline-end">
                        <InputGroupButton
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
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

                    {/* Strength bar */}
                    <div
                      className="mt-2 h-3 w-full overflow-hidden rounded bg-border"
                      role="progressbar"
                      aria-valuenow={score}
                      aria-valuemin={0}
                      aria-valuemax={4}>
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: `${(score / 4) * 100}%`,
                          backgroundColor: getStrengthColor(score),
                        }}
                      />
                    </div>

                    <p className="mt-2 text-sm font-medium">
                      {getStrengthText(score)}. Must contain:
                    </p>

                    <ul className="mt-2 space-y-2">
                      {strength.map((req, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          {req.met ? (
                            <CheckIcon className="size-4 text-green-500" />
                          ) : (
                            <XIcon className="size-4 text-muted-foreground/80" />
                          )}
                          <span
                            className={
                              req.met
                                ? "text-sm text-green-600"
                                : "text-sm text-muted-foreground"
                            }>
                            {req.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Field>
                );
              }}
            />

            {/* Confirm password */}
            <Controller
              name="confirmNewPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Confirm New Password *</FieldLabel>

                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm new password"
                      autoComplete="off"
                      aria-invalid={fieldState.invalid}
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton
                        type="button"
                        onClick={() => setShowConfirmPassword((v) => !v)}
                        className="bg-transparent hover:bg-transparent dark:hover:bg-transparent">
                        {showConfirmPassword ? (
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

          <Button type="submit" size="lg" className="w-full">
            {form.formState.isSubmitting ? (
              <>
                <Spinner />
                <span className="ml-2">Please wait…</span>
              </>
            ) : (
              `${isChangePassword ? "Change" : "Reset"} Password`
            )}
          </Button>
        </form>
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
