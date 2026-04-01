import { env } from "$env/dynamic/private";
import { fail } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ fetch, cookies, params }) => {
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
        const adminRes = await fetch(`${env.BASE_URL}/admin/admin/`, {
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
        console.error("Error fetching admin:", error);
        return {
            status: 500,
            body: {
                message: "Internal server error",
            },
        };
    }
};

export const actions: Actions = {
    hapus: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");
        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }
        
        const form = await request.formData();
        const id = form.get("id");

        const res = await fetch(`${env.BASE_URL}/admin/admin/${id}/delete`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        if (!res.ok) {
            return { success: false, message: "Gagal menghapus admin" };
        }

        return { success: true };
    }
};