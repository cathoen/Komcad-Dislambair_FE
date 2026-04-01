import { env } from "$env/dynamic/private";
import { fail, redirect } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";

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

        const skillRes = await fetch(`${env.BASE_URL}/admin/skill/${id}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        });

        const skillData = await skillRes.json();

        if (!skillRes.ok) {
            return {
                status: skillRes.status,
                body: {
                    message: skillData.message || "Failed to fetch skill data",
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
            skillData,
            profileImageUrl,
            profileName
        };
    } catch (error) {
        console.error("Error fetching skill:", error);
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

        const nama = formData.get('nama') as string;
        const tingkat_kesulitan = formData.get('tingkat_kesulitan') as string;
        const deskripsi = formData.get('deskripsi') as string;
        const foto = formData.get('foto') as File || null;

        if (!deskripsi || !tingkat_kesulitan || !nama) {
            return fail(400, { error: 'Nama, tingkat kesulitan, dan deskripsi wajib diisi' });
        }

        const sendForm = new FormData();
        sendForm.append('nama', nama);
        sendForm.append('tingkat_kesulitan', tingkat_kesulitan);
        sendForm.append('deskripsi', deskripsi);
        sendForm.append('foto', foto);

        const response = await fetch(`${env.BASE_URL}/admin/skill/${id}`, {
            method: 'PUT',
            headers: {
                    Authorization: `Bearer ${token}`,
                },
            body: sendForm
        });

        if (!response.ok) {
            const resData = await response.json();
            return fail(response.status, { error: resData.message || 'Gagal mengubah skill' });
        }

        throw redirect(303, '/admin/skill');
    }
};