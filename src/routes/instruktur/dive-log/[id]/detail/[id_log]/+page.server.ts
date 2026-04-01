import { env } from "$env/dynamic/private";
import { redirect } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ fetch, cookies, params }) => {
    const token = cookies.get("token");
    const userID = cookies.get("userID");
    const id = params.id_log;

    if (!token) {
        return {
            status: 401,
            body: {
                message: "Unauthorized: token missing",
            },
        };
    }

    try {
        const diveLogRes = await fetch(`${env.BASE_URL}/instruktur/profil/${id}/logbook/detail`, {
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

        const profilRes = await fetch(`${env.BASE_URL}/instruktur/profil/profil/${userID}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        const profilData = await profilRes.json();

        let profileImageUrl: string | null = null;

        if (profilRes.ok && profilData?.data?.profil) {
            profileImageUrl = `${env.IMAGE_URL}/${profilData.data.profil}`;
        }

        return {
            diveLogData,
            profileImageUrl,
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
