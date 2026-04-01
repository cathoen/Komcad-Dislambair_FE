import { env } from "$env/dynamic/private";
import type { PageServerLoad } from "./$types";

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
        const berandaRes = await fetch(`${env.BASE_URL}/member/`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        const berandaData = await berandaRes.json();

        if (!berandaRes.ok) {
            return {
                status: berandaRes.status,
                body: {
                    message: berandaData.message || "Failed to fetch beranda data",
                },
            };
        }

        const profilRes = await fetch(`${env.BASE_URL}/member/profil/profil/${userID}`, {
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
            beranda: berandaData,
            profileImageUrl,
        };
    } catch (error) {
        console.error("Error fetching beranda:", error);
        return {
            status: 500,
            body: {
                message: "Internal server error",
            },
        };
    }
};
