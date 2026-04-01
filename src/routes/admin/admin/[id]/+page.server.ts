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
        const adminRes = await fetch(`${env.BASE_URL}/admin/admin/${paramsID}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        });

        const adminData = await adminRes.json();

        if (!adminRes.ok) {
            return {
                status: adminRes.status,
                body: {
                    message: adminData.message || "Failed to fetch admin data",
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
            adminData,
            roleData,
            profileImageUrl,
            profileName
        };
    } catch (error) {
        console.error("Error fetching admin data:", error);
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
            username: formData.get("username") as string,
            no_telp: formData.get("no_telp") as string,
            gender: formData.get("gender") as string,
            asal: formData.get("asal") as string,
            tipe_admin: formData.get("tipe_admin") as string,
        };

        if (!payload.nama || !payload.username || !payload.no_telp || !payload.gender || !payload.asal || !payload.tipe_admin) {
            return fail(400, { error: "Nama, username, no telp, gender, asal, dan tipe admin wajib diisi" });
        }

        const response = await fetch(`${env.BASE_URL}/admin/admin/${id}`, {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const resData = await response.json();
            return fail(response.status, { error: resData.message || 'Gagal mengubah admin' });
        }

        throw redirect(303, '/admin/admin');
    }
};