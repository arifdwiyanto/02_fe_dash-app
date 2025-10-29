"use client";

import * as React from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ISignUpPageProps { }

const SignUpPage: React.FunctionComponent<ISignUpPageProps> = (props) => {
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [loading, setLoading] = React.useState(false);

    const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!email || !password) {
            alert("Email and password are required.");
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters.");
            return;
        }

        setLoading(true);

        try {
            // const APP_ID = "D94D6766-200E-402B-8994-0E56330466AF";
            // const REST_KEY = "B39367EE-546C-4402-8EC1-0E1F804BBA07";

            // const url = `https://api.backendless.com/${APP_ID}/${REST_KEY}/data/accounts`;
            const url = `https://risibleproduce-us.backendless.app/api/data/accounts`;

            const payload = { email, password };

            const resp = await axios.post(url, payload, {
                headers: {
                    "Content-Type": "application/json"
                },
            });

            console.log("Record saved to 'accounts':", resp.data);
            alert("Sign up successful!");
            setEmail("");
            setPassword("");
        } catch (err) {
            let message = "Sign up failed. Please try again.";
            if (axios.isAxiosError(err)) {
                if (err.response) {
                    message = `Error ${err.response.status}: ${JSON.stringify(err.response.data)}`;
                } else if (err.request) {
                    message = "No response from server. Possible network or CORS issue.";
                } else {
                    message = err.message;
                }
            } else if (err instanceof Error) {
                message = err.message;
            }
            console.error("Error during sign up:", err);
            alert(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-96 bg-white p-6 shadow rounded-2xl m-auto">
            <h2 className="text-xl font-bold mb-4">Sign Up</h2>
            <form className="space-y-4" onSubmit={handleSignUp}>
                <Input
                    type="email"
                    placeholder="Input Email"
                    value={email}
                    required
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                />
                <Input
                    type="password"
                    placeholder="Input Password"
                    value={password}
                    required
                    minLength={6}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                />
                <Button type="submit" disabled={loading}>{loading ? 'Signing up...' : 'Sign Up'}</Button>
            </form>
        </div>
    );
};
export default SignUpPage;