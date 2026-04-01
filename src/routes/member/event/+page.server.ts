import { env } from "$env/dynamic/private";
import { fail } from "@sveltejs/kit";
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
        const eventRes = await fetch(`${env.BASE_URL}/member/profil/${userID}/event`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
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
            event: eventData,
            profileImageUrl,
        };
    } catch (error) {
        console.error("Error fetching event:", error);
        return {
            status: 500,
            body: {
                message: "Internal server error",
            },
        };
    }
};

export const actions: Actions = {
    tambah: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }
        
        const form = await request.formData();
        const question = form.get("question");
        const answer = form.get("answer");

        const res = await fetch(`${env.BASE_URL}/admin/beranda/faq`, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ question, answer }),
        });

        if (!res.ok) {
            return fail(500, { success: false, message: "Gagal menambahkan FAQ" });
        }

        return { success: true };
    },

    batal: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }

        const form = await request.formData();
        const id = form.get("id");
        const type = form.get("type");
        const alasan = form.get("alasan") as string;

        const uploadForm = new FormData();
		uploadForm.append("alasan", alasan);

        const res = await fetch(`${env.BASE_URL}/member/${type}/batal/${id}`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
            body: uploadForm
        });

        if (!res.ok) {
            return { success: false, message: "Gagal membatalkan event" };
        }

        return { success: true };
    },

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

        const res = await fetch(`${env.BASE_URL}/admin/beranda/faq/${id}/delete`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        if (!res.ok) {
            return { success: false, message: "Gagal menghapus FAQ" };
        }

        return { success: true };
    }
};