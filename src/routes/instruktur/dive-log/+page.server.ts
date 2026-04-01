import { env } from "$env/dynamic/private";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ fetch, cookies }) => {
    const token = cookies.get("token");
    const userID = cookies.get("userID");

    if (!token) {
        return {
            status: 401,
            body: {
                message: "Unauthorized: token missing",
            },
        };
    }

    try {
        const divesLogRes = await fetch(`${env.BASE_URL}/instruktur/profil/${userID}/dive-log`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        const divesLogData = await divesLogRes.json();

        if (!divesLogRes.ok) {
            return {
                status: divesLogRes.status,
                body: {
                    message: divesLogData.message || "Failed to fetch profil data",
                },
            };
        }

        const diveLogRes = await fetch(`${env.BASE_URL}/instruktur/profil/${userID}/divelog`, {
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
        let profileName: string | null = null;

        if (profilRes.ok && profilData?.data) {
            profileName = profilData.data.nama_instruktur;
            if(profilData?.data?.profil) {
                profileImageUrl = `${env.IMAGE_URL}/${profilData.data.profil}`;
            }
        }
        return {
            divesLogData,
            diveLogData,
            profileImageUrl,
            profileName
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