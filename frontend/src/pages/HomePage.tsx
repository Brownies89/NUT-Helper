import { useEffect, useState } from "react";
import { ping } from "../services/api";

export default function HomePage() {
    const [status, setStatus] = useState("Checking...");
    const [version, setVersion] = useState("");

    useEffect(() => {
        async function checkBackend() {
            try {
                const data = await ping();

                setStatus("🟢 Connected");
                setVersion(data.version);
            } catch {
                setStatus("🔴 Offline");
            }
        }

        checkBackend();
    }, []);

    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl">

                <h1 className="text-4xl font-bold">
                    NUT-Helper
                </h1>

                <p className="mt-6 font-semibold">
                    Backend Status
                </p>

                <p className="mt-2">
                    {status}
                </p>

                {version && (
                    <p className="mt-4 text-sm text-slate-500">
                        Version {version}
                    </p>
                )}

            </div>
        </div>
    );
}