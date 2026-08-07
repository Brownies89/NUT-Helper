import type { ReactNode } from "react";

interface AppLayoutProps {
    children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
    return (
        <main className="min-h-screen bg-slate-100">
            {children}
        </main>
    );
}