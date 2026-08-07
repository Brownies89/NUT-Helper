const API_BASE_URL = import.meta.env.VITE_API_URL;

export async function ping() {
    const response = await fetch(`${API_BASE_URL}/ping`);

    if (!response.ok) {
        throw new Error("Unable to reach backend.");
    }

    return response.json();
}