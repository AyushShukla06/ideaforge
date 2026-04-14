import { Outlet, Navigate, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useAuth } from "@clerk/clerk-react";
import { useEffect } from "react";

export default function MainLayout() {
    const { isLoaded, isSignedIn } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isLoaded && isSignedIn) {
            const onboardingComplete = localStorage.getItem("ideaforge_onboarding_complete") === "true";
            if (!onboardingComplete) {
                navigate("/onboarding");
            }
        }
    }, [isLoaded, isSignedIn, navigate]);

    if (!isLoaded) {
        return <div className="min-h-screen flex items-center justify-center bg-background text-white">Loading...</div>;
    }

    if (!isSignedIn) {
        return <Navigate to="/auth" />;
    }

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar />
                <main className="flex-1 overflow-y-auto bg-background/50">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
