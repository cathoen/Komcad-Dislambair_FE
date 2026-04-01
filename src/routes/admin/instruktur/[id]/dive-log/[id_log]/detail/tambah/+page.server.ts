import { env } from '$env/dynamic/private';
import { redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch, cookies, params }) => {
    const id = params.id_log;
    const id_member = params.id;

    return {
        id,
        id_member
    };
};

export const actions: Actions = {
    tambah: async ({ request, cookies, params, fetch }) => {
        const token = cookies.get("token");
        const id = params.id_log;
        const id_member = params.id;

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
            id_dive_log: Number(id),
            nama: formData.get('nama'),
            tanggal: formData.get('tanggal'),
            lokasi: formData.get('lokasi'),
            jenis: formData.get('jenis'),
            kedalaman_max: Number(formData.get('kedalaman_max')),
            durasi: Number(formData.get('durasi')),
            suhu_udara: Number(formData.get('suhu_udara')),
            suhu_permukaan: Number(formData.get('suhu_permukaan')),
            suhu_dasar: Number(formData.get('suhu_dasar')),
            pakaian: formData.get('pakaian'),
            berat: Number(formData.get('berat')),
            status_berat: formData.get('status_berat'),
            peralatan_tambahan: formData.get('peralatan_tambahan'),
            jenis_tangki: formData.get('jenis_tangki'),
            ukuran_tangki: Number(formData.get('ukuran_tangki')),
            oksigen: Number(formData.get('oksigen')),
            nitrogen: Number(formData.get('nitrogen')),
            helium: Number(formData.get('helium')),
            tekanan_awal: Number(formData.get('tekanan_awal')),
            tekanan_akhir: Number(formData.get('tekanan_akhir')),
            volume_digunakan: Number(formData.get('volume_digunakan')),
            jenis_air: formData.get('jenis_air'),
            jenis_perairan: formData.get('jenis_perairan'),
            jarak_pandang: formData.get('jarak_pandang'),
            visibilitas: Number(formData.get('visibilitas')),
            gelombang_air: formData.get('gelombang_air'),
            arus_air: formData.get('arus_air'),
            hentakan_air: formData.get('hentakan_air'),
            nama_buddy: formData.get('nama_buddy'),
            nama_divemaster: formData.get('nama_divemaster'),
            catatan: formData.get('catatan')
        };

            const res = await fetch(`${env.BASE_URL}/admin/instruktur/logbook`, {
                method: 'POST',
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify(body)
            });

            const result = await res.json();

            if (!res.ok) {
                return {
                    status: res.status,
                    error: true,
                    message: result.message || 'Gagal menambahkan logbook'
                };
            }

            throw redirect(303, `/admin/instruktur/${id_member}/dive-log/${id}/detail`);
    }
};
