export async function fetchWithCSRF<T>(
    url: string,
    options: Omit<RequestInit, "body"> & { body?: any } = {}
): Promise<T> {
    // Hämta CSRF-token från backend
    const token = await fetch("http://localhost:3000/csrf-token", {
        credentials: 'include'
    }).then((r) => r.text());

    // Om användaren skickat in ett objekt, serialisera det
    const body =
        options.body && typeof options.body === "object"
            ? JSON.stringify(options.body)
            : options.body;

    const res = await fetch(`http://localhost:3000${url}`, {
        method: 'POST',
        credentials: 'include', // skickar cookies
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-Token': token,
            ...(options.headers || {}),
        },
        body: JSON.stringify(options.body || {})
    });

    if (!res.ok) throw new Error("Request failed");
    return res.text() as Promise<T>;
}