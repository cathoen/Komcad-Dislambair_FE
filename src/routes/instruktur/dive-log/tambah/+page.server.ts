import { env } from '$env/dynamic/private';
import type { Actions } from './$types';
import { redirect, fail } from '@sveltejs/kit';

export const actions: Actions = {
    tambah: async ({ request, cookies, fetch }) => {
        const token = cookies.get("token");
        const userID = cookies.get("userID") as string;
        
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
            id_member: parseInt(userID),
            nama: formData.get('nama'),
            tanggal_mulai: formData.get('tanggal_mulai'),
            tanggal_selesai: formData.get('tanggal_selesai'),
            type: formData.get('tipe')
        };

        console.log(JSON.stringify(body), body);

        const res = await fetch(`${env.BASE_URL}/instruktur/profil/divelog`, {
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

        throw redirect(303, `/instruktur/dive-log/${response.data.id_dive_log}/detail`);
    }
};
