import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
export default function LoginPage(){return <main className="container max-w-lg py-16"><p className="text-blue-300 text-sm uppercase tracking-widest">Welcome back</p><h1 className="text-4xl font-black mt-2 mb-8">Sign in to TechPulse</h1><Suspense><AuthForm mode="login"/></Suspense></main>}