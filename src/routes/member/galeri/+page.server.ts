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
        const galleryRes = await fetch(`${env.BASE_URL}/member/gallery`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        const galleryData = await galleryRes.json();

        if (!galleryRes.ok) {
            return {
                status: galleryRes.status,
                body: {
                    message: galleryData.message || "Failed to fetch gallery data",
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
            data: galleryData,
            profileImageUrl,
        };
    } catch (error) {
        console.error("Error fetching gallery:", error);
        return {
            status: 500,
            body: {
                message: "Internal server error",
            },
        };
    }
};