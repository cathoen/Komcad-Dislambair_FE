import { env } from "$env/dynamic/private";
import { fail, redirect } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ fetch, cookies, params }) => {
    const token = cookies.get("token");
    const userID = cookies.get("userID");
    const paramsID = params.id;

    if (!token) {
        return {
            status: 401,
            body: {
                message: "Unauthorized: token missing",
            },
        };
    }

    try {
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

        const diveSpotRes = await fetch(`${env.BASE_URL}/admin/dive-spot/${paramsID}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        });

        const diveSpotData = await diveSpotRes.json();

        if (!diveSpotRes.ok) {
            return {
                status: diveSpotRes.status,
                body: {
                    message: diveSpotData.message || "Failed to fetch diveSpot data",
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
            roleData,
            diveSpotData,
            profileImageUrl,
            profileName
        };
    } catch (error) {
        console.error("Error fetching dive spot data:", error);
        return {
            status: 500,
            body: {
                message: "Internal server error",
            },
        };
    }
};

export const actions: Actions = {
    ubah: async ({ request, fetch, cookies, params }) => {
        const token = cookies.get("token");
        const id = params.id;

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }
        
        const formData = await request.formData();

        const payload = {
            nama: formData.get("nama") as string,
            deskripsi: formData.get("deskripsi") as string,
            lokasi: formData.get("lokasi") as string,
            tingkat_kesulitan: formData.get("tingkat_kesulitan") as string,
            jenis_air: formData.get("jenis_air") as string,
            jenis_perairan: formData.get("jenis_perairan") as string,
            akses: formData.get("akses") as string,
            kedalaman_min: formData.get("kedalaman_min") as string,
            kedalaman_max: formData.get("kedalaman_max") as string,
        };

        if (!payload.nama || !payload.deskripsi || !payload.lokasi || !payload.tingkat_kesulitan || !payload.jenis_air || !payload.jenis_perairan || !payload.akses || !payload.kedalaman_min || !payload.kedalaman_max) {
            return fail(400, { error: "Nama, deskripsi, lokasi, tingkat kesulitan, jenis air, jenis perairan, akses, kedalaman min, dan kedalaman max wajib diisi" });
        }

        const response = await fetch(`${env.BASE_URL}/admin/dive-spot/${id}`, {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const resData = await response.json();
            return fail(response.status, { error: resData.message || 'Gagal mengubah dive spot' });
        }

        throw redirect(303, '/admin/dive-spot');
    }
};