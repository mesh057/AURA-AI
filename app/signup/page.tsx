import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
export default function SignupPage(){return <main className="container max-w-lg py-16"><p className="text-blue-300 text-sm uppercase tracking-widest">Join the community</p><h1 className="text-4xl font-black mt-2 mb-8">Create your account</h1><Suspense><AuthForm mode="signup"/></Suspense></main>}
