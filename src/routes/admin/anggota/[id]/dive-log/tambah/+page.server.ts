import { env } from '$env/dynamic/private';
import type { Actions, PageServerLoad } from './$types';
import { redirect, fail } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ fetch, cookies, params }) => {
    const token = cookies.get("token");
    const userID = cookies.get("userID");
    const id = params.id

    if (!token) {
        return {
            status: 401,
            body: {
                message: "Unauthorized: token missing",
            },
        };
    }

    try {
        const biodataRes = await fetch(`${env.BASE_URL}/admin/member/${id}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        const biodataData = await biodataRes.json();

        if (!biodataRes.ok) {
            return {
                status: biodataRes.status,
                body: {
                    message: biodataData.message || "Failed to fetch profil data",
                },
            };
        }

        return {
            data : biodataData,
        };
    } catch (error) {
        console.error("Error fetching profil:", error);
        return {
            status: 500,
            body: {
                message: "Internal server error",
            },
        };
    }
};

export const actions: Actions = {
    tambah: async ({ request, cookies, fetch, params }) => {
        const token = cookies.get("token");
        const id = params.id;
        
        if (!token) {
            return {
                status: 401,
                body: {
                    message: "Unauthorized: token missing",
                },
            };
        }

        const formData = await request.formData();

        const body = {
            id_member: parseInt(id),
            nama: formData.get('nama'),
            tanggal_mulai: formData.get('tanggal_mulai'),
            tanggal_selesai: formData.get('tanggal_selesai'),
            type: formData.get('tipe')
        };

        console.log(JSON.stringify(body), body);

        const res = await fetch(`${env.BASE_URL}/admin/member/divelog`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        });

        if (!res.ok) {
            const errorData = await res.json();
            return fail(res.status, { message: errorData.message ?? 'Gagal menambahkan dive log' });
        }

        const response = await res.json();
        const diveLogId = response.data?.id_dive_log;
        if (!diveLogId) {
            return fail(500, { message: 'ID dive log tidak ditemukan dalam respons' });
        }

        throw redirect(303, `/admin/anggota/${id}/dive-log/${response.data.id_dive_log}/detail`);
    }
};
