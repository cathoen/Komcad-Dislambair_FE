import { env } from "$env/dynamic/private";
import { fail } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import type { Actions } from "./$types";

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
        const berandaRes = await fetch(`${env.BASE_URL}/admin/beranda/acara`, {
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
                    message: berandaData.message || "Failed to fetch beranda acara data",
                },
            };
        }

        const roleRes = await fetch(`${env.BASE_URL}/admin/${userID}/role`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        });

        const roleData = await roleRes.json();

        if (!roleRes.ok) {
            return {
                status: roleRes.status,
                body: {
                    message: roleData.message || "Failed to fetch role data",
                },
            };
        }

        const profilRes = await fetch(`${env.BASE_URL}/admin/${userID}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        const profilData = await profilRes.json();

        let profileImageUrl: string | null = null;
        let profileName: string | null = null;

        if (profilRes.ok && profilData?.data) {
            profileName = profilData.data.nama;
            if(profilData?.data?.profil) {
                profileImageUrl = `${env.IMAGE_URL}/${profilData.data.profil}`;
            }
        }

        return {
            beranda: berandaData,
            roleData,
            profileImageUrl,
            profileName,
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

export const actions: Actions = {
    default: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }

        const formData = await request.formData();
        const acr1 = formData.get("acr1");
        const acr2 = formData.get("acr2");
        const acr3 = formData.get("acr3");
        const acr4 = formData.get("acr4");

        const acaraData = [
            { id_acara: Number(acr1), pilih_acara: 1 },
            { id_acara: Number(acr2), pilih_acara: 2 },
            { id_acara: Number(acr3), pilih_acara: 3 },
            { id_acara: Number(acr4), pilih_acara: 4 },
        ];

        try {
            const res = await fetch(`${env.BASE_URL}/admin/beranda/acara`, {
                method: "PUT",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(acaraData),
                
            });

            const result = await res.json();

            if (!res.ok) {
                return fail(500, { success: false, message: "Gagal update beranda acara" });
            }

            return {
                success: true,
                message: "Beranda acara berhasil diperbarui!",
            };
        } catch (err: any) {
            console.error("POST error:", err);
            return {
                status: 500,
                message: "Internal server error",
            };
        }
    }
};