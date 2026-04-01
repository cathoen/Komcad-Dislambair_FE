import { env } from "$env/dynamic/private";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ fetch, cookies, params }) => {
    const token = cookies.get("token");
    const userID = cookies.get("userID");
    const id = params.id;
    const id_log = params.id_log;

    if (!token) {
        return {
            status: 401,
            body: {
                message: "Unauthorized: token missing",
            },
        };
    }

    try {
        const diveLogRes = await fetch(`${env.BASE_URL}/admin/member/${id_log}/divelog/detail`, {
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

        const biodataRes = await fetch(`${env.BASE_URL}/admin/member/${id}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        const biodataData = await biodataRes.json();

        if (!biodataRes.ok) {
            return {
                status: biodataRes.status,
                body: {
                    message: biodataData.message || "Failed to fetch profil data",
                },
            };
        }

        return {
            diveLogData,
            biodataData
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