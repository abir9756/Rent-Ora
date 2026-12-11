import { EyeOff, Lock, Mail, Phone, UserPlus, UserRound } from "lucide-react"

import {
  AuthButton,
  AuthDivider,
  AuthField,
  AuthFooter,
  AuthHeader,
  GoogleButton,
  PasswordHint,
  UploadBox,
} from "@/components/auth/auth-form"
import { AuthShell } from "@/components/auth/auth-shell"

const passwordRules = [
  "Must be at least 8 characters long",
  "Include at least one uppercase letter",
  "Include at least one number",
]

const SignUpPage = () => {
  return (
    <AuthShell variant="signup">
      <AuthHeader
        icon={UserPlus}
        title="Create Account"
        subtitle="Join RENTORA today"
      />

      <form className="mt-5 space-y-3.5">
        <AuthField
          id="fullName"
          label="Full Name"
          icon={UserRound}
          required
          placeholder="Enter your full name"
        />
        <AuthField
          id="email"
          label="Email Address"
          icon={Mail}
          required
          type="email"
          placeholder="Enter your email address"
        />
        <AuthField
          id="phone"
          label="Phone Number"
          icon={Phone}
          required
          type="tel"
          placeholder="Enter your phone number"
        />

        <UploadBox />

        <AuthField
          id="password"
          label="Password"
          icon={Lock}
          required
          type="password"
          placeholder="Create a strong password"
          trailing={<EyeOff className="size-4 text-white/40" />}
        />

        <PasswordHint rules={passwordRules} />

        <AuthButton className="mt-1">Sign Up</AuthButton>
      </form>

      <div className="mt-4 space-y-4">
        <AuthDivider />
        <GoogleButton />
        <AuthFooter
          prompt="Already have an account?"
          href="/signIn"
          label="Sign In"
        />
      </div>
    </AuthShell>
  )
}

export default SignUpPage
