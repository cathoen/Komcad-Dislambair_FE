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

        const eventRes = await fetch(`${env.BASE_URL}/admin/event`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        });

        const eventData = await eventRes.json();

        if (!eventRes.ok) {
            return {
                status: eventRes.status,
                body: {
                    message: eventData.message || "Failed to fetch event data",
                },
            };
        }

        const galleryRes = await fetch(`${env.BASE_URL}/admin/gallery/${id}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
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
            eventData,
            galleryData,
            profileImageUrl,
            profileName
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

        const kegiatanValue = formData.get('kegiatan') as string;
        const foto = formData.get('foto') as File;

        if (!kegiatanValue || !foto) {
            return fail(400, { error: 'Kegiatan dan foto wajib diisi' });
        }

        const [id_kegiatan, tipe] = kegiatanValue.split('|');

        const sendForm = new FormData();
        sendForm.append('id_kegiatan', id_kegiatan);
        sendForm.append('tipe', tipe);
        sendForm.append('foto', foto);

        const response = await fetch(`${env.BASE_URL}/admin/gallery/${id}`, {
            method: 'PUT',
            headers: {
                    Authorization: `Bearer ${token}`,
                },
            body: sendForm
        });

        if (!response.ok) {
            const resData = await response.json();
            return fail(response.status, { error: resData.message || 'Gagal mengubah gallery' });
        }

        throw redirect(303, '/admin/gallery');
    }
};