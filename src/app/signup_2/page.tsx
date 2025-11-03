"use client";

import * as React from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface ISignUpPageProps { }

const SignUpPage: React.FunctionComponent<ISignUpPageProps> = (props) => {
    const router = useRouter();
    const emailRef = React.useRef<HTMLInputElement>(null);
    const passwordRef = React.useRef<HTMLInputElement>(null);

    const onBtSignup = async () => {
        try {
            if (emailRef.current?.value && passwordRef.current?.value) {
                const res = await axios.post(
                    "https://risibleproduce-us.backendless.app/api/data/accounts",
                    {
                        email: emailRef.current.value,
                        password: passwordRef.current.value,
                    }
                );
                alert(`Welcome ${res.data.email}`);
                router.push("/");
            } else {
                alert("Fill in all form");
            }
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="w-96 bg-white p-6 shadow rounded-2xl m-auto">
            <h2 className="text-xl font-bold mb-4">Sign Up</h2>
            <form className="space-y-4" onSubmit={onBtSignup}>
                <Input
                    // cast as any because your Input component must support forwarded refs
                    ref={emailRef as any}
                    type="email"
                    placeholder="Input Email"
                    required
                />
                <Input
                    ref={passwordRef as any}
                    type="password"
                    placeholder="Input Password"
                    required
                    minLength={6}
                />
                <Button type="submit">Submit
                </Button>
            </form>
        </div>
    );
}