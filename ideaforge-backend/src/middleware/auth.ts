import { NextFunction, Request, Response } from "express";
import { ClerkExpressRequireAuth } from "@clerk/clerk-sdk-node";
import dotenv from "dotenv";

dotenv.config();

// RequireAuth middleware ensures the user is authenticated.
// It will populate req.auth with the user's Clerk ID and session info.
export const requireAuth = ClerkExpressRequireAuth({
    // Optional: Handle unauthorized requests gracefully
    onError: (err: any) => {
        console.error("Authentication Error:", err.message);
        throw new Error("Unauthorized access. Please log in.");
    },
});

export const requireAuthOrContinue = (req: Request, res: Response, next: NextFunction) => {
    // You can also use ClerkExpressWithAuth if you want to allow unauthenticated users
    // but still verify the token if present.
    next();
};
