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

        const mitraRes = await fetch(`${env.BASE_URL}/admin/mitra/${id}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        });

        const mitraData = await mitraRes.json();

        if (!mitraRes.ok) {
            return {
                status: mitraRes.status,
                body: {
                    message: mitraData.message || "Failed to fetch mitra data",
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
            mitraData,
            profileImageUrl,
            profileName
        };
    } catch (error) {
        console.error("Error fetching mitra data:", error);
        return {
            status: 500,
            body: {
                message: "Internal server error",
            },
        };
    }
};

export const actions: Actions = {
    edit: async ({ request, fetch, cookies, params }) => {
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
        const foto1 = formData.get('foto1') as File | null;
        const foto2 = formData.get('foto2') as File | null;
        const foto3 = formData.get('foto3') as File | null;
        const foto4 = formData.get('foto4') as File | null;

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
        sendForm.append('foto1', foto1 || "");
        sendForm.append('foto2', foto2 || "");
        sendForm.append('foto3', foto3 || "");
        sendForm.append('foto4', foto4 || "");

        const response = await fetch(`${env.BASE_URL}/admin/mitra/${id}`, {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: sendForm
        });

        if (!response.ok) {
            const resData = await response.json();
            return fail(response.status, { error: resData.message || 'Gagal mengubah mitra' });
        }

        throw redirect(303, '/admin/mitra');
    }
};