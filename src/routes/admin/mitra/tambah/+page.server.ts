import { env } from "$env/dynamic/private";
import { fail, redirect } from "@sveltejs/kit";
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
            roleData,
            profileImageUrl,
            profileName
        };
    } catch (error) {
        console.error("Error fetching mitra:", error);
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
        
        const formData = await request.formData();

        const nama = formData.get('nama') as string;
        const email = formData.get('email') as string;
        const no_telp = formData.get('no_telp') as string;
        const lokasi = formData.get('lokasi') as string;
        const jenis = formData.get('jenis') as string;
        const alamat = formData.get('alamat') as string;
        const bahasa = formData.get('bahasa') as string;
        const deskripsi = formData.get('deskripsi') as string;
        const kegiatan = formData.get('kegiatan') as string;
        const instagram = formData.get('instagram') as string;
        const facebook = formData.get('facebook') as string;
        const tiktok = formData.get('tiktok') as string;

        const jamOperasionalRaw = formData.get('jam_operasional');
        let jamOperasional: { hari: string; jam_buka: string; jam_tutup: string; libur?: boolean }[] = [];

        try {
        jamOperasional = JSON.parse(jamOperasionalRaw as string);
        } catch (e) {
        return fail(400, { error: 'Format jam_operasional tidak valid.' });
        }

        const jamOperasionalClean = jamOperasional.map(({ hari, jam_buka, jam_tutup }) => ({
        hari,
        jam_buka,
        jam_tutup
        }));

        const sendForm = new FormData();

        sendForm.append('nama', nama);
        sendForm.append('email', email);
        sendForm.append('no_telp', no_telp);
        sendForm.append('lokasi', lokasi);
        sendForm.append('jenis', jenis);
        sendForm.append('alamat', alamat);
        sendForm.append('bahasa', bahasa);
        sendForm.append('deskripsi', deskripsi);
        sendForm.append('kegiatan', kegiatan);
        sendForm.append('instagram', instagram);
        sendForm.append('facebook', facebook);
        sendForm.append('tiktok', tiktok);
        sendForm.append('jam_operasional', JSON.stringify(jamOperasionalClean));

        const fotoFields = ['foto1', 'foto2', 'foto3', 'foto4'];
        for (const field of fotoFields) {
            const file = formData.get(field);
            if (!(file instanceof File) || file.size === 0) {
                return fail(400, { missing: `Field ${field} is required` });
            }
        }

        for (const field of fotoFields) {
            const file = formData.get(field) as File;
            sendForm.append(field, file);
        }

        const response = await fetch(`${env.BASE_URL}/admin/mitra/`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: sendForm
        });

        if (!response.ok) {
            const resData = await response.json();
            return fail(response.status, { error: resData.message || 'Gagal menambahkan mitra' });
        }

        throw redirect(303, '/admin/mitra');
    }
};