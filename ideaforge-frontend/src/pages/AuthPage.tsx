import { SignIn } from "@clerk/clerk-react";

export default function AuthPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>

            <div className="w-full max-w-md relative z-10 flex flex-col items-center">
                <SignIn fallbackRedirectUrl="/dashboard" signUpFallbackRedirectUrl="/dashboard" />
            </div>
        </div>
    );
}
