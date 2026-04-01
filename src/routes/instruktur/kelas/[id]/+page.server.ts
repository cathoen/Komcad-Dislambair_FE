import { env } from "$env/dynamic/private";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ fetch, cookies, params }) => {
    const token = cookies.get("token");
    const userID = cookies.get("userID");
    const id = params.id;


    if (!token) {
        return {
            status: 401,
            body: {
                message: "Unauthorized: token missing",
            },
        };
    }

    try {
        const kelasRes = await fetch(`${env.BASE_URL}/instruktur/kelas/${id}/detail`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        const kelasData = await kelasRes.json();

        if (!kelasRes.ok) {
            return {
                status: kelasRes.status,
                body: {
                    message: kelasData.message || "Failed to fetch kelas data",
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
            data: kelasData,
            profileImageUrl,
            profileName
        };
    } catch (error) {
        console.error("Error fetching kelas:", error);
        return {
            status: 500,
            body: {
                message: "Internal server error",
                detail: error instanceof Error ? error.message : String(error),
            },
        };
    }
};