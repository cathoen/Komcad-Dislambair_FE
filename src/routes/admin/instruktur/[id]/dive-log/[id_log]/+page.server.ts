import { env } from "$env/dynamic/private";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ fetch, cookies, params }) => {
    const token = cookies.get("token");
    const id = params.id;
    const id_log = params.id_log

    if (!token) {
        return {
            status: 401,
            body: {
                message: "Unauthorized: token missing",
            },
        };
    }

    try {
        const diveLogRes = await fetch(`${env.BASE_URL}/admin/instruktur/${id_log}/divelog/detail`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        const diveLogData = await diveLogRes.json();

        if (!diveLogRes.ok) {
            return {
                status: diveLogRes.status,
                body: {
                    message: diveLogData.message || "Failed to fetch profil data",
                },
            };
        }

        return {
            diveLogData,
            id
        };
    } catch (error) {
        console.error("Error fetching profil:", error);
        return {
            status: 500,
            body: {
                message: "Internal server error",
            },
        };
    }
};