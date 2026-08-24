import { LoginForm } from "./login-form";

export default function StaffLoginPage() {
  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <h1 className="text-xl font-bold text-slate-900">City Budget Office sign-in</h1>
      <p className="mt-1 text-sm text-slate-500">
        Demo placeholder login — not real authentication.
      </p>
      <div className="mt-6">
        <LoginForm />
      </div>
    </div>
  );
}
