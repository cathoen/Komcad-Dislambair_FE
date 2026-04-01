import { env } from "$env/dynamic/private";
import { fail, redirect } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";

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
         const acaraRes = await fetch(`${env.BASE_URL}/admin/acara/${id}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        });

        const acaraData = await acaraRes.json();

        if (!acaraRes.ok) {
            return {
                status: acaraRes.status,
                body: {
                    message: acaraData.message || "Failed to fetch acara data",
                },
            };
        }

        const skillRes = await fetch(`${env.BASE_URL}/admin/skill`, {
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
            acaraData,
            skillData,
            roleData,
            profileImageUrl,
            profileName
        };
    } catch (error) {
        console.error("Error fetching lisensi dan serifikat:", error);
        return {
            status: 500,
            body: {
                message: "Internal server error",
            },
        };
    }
};

export const actions: Actions = {
    edit: async ({ request, cookies, params, fetch }) => {
        const token = cookies.get("token");
        const userID = cookies.get("userID") as string;
        const id = params.id

        if (!token) {
            return {
                status: 401,
                body: {
                    message: "Unauthorized: token missing",
                },
            };
        }
        const formData = await request.formData();

        const nama = formData.get('nama')?.toString() ?? '';
        const deskripsi = formData.get('deskripsi')?.toString() ?? '';
        const lokasi = formData.get('lokasi')?.toString() ?? '';
        const harga = formData.get('harga')?.toString() ?? '';
        const tanggal_mulai = formData.get('tgl_mulai')?.toString() ?? '';
        const tanggal_selesai = formData.get('tgl_selesai')?.toString() ?? '';
        const jumlah_pertemuan = formData.get('jmlh_pertemuan')?.toString() ?? '';
        const instruktur = formData.get('instruktur')?.toString() ?? '';
        const jam = formData.get('jam')?.toString() ?? '';
        const durasi = formData.get('durasi')?.toString() ?? '';
        const jmlh_penyelaman = formData.get('jmlh_penyelaman')?.toString() ?? '';
        const titik_kumpul = formData.get('titik_kumpul')?.toString() ?? '';
        const maxdiver_guide = formData.get('maxdiver_guide')?.toString() ?? '';
        const deskripsi_sorotan = formData.get('deskripsi_sorotan')?.toString() ?? '';
        const sorotan1 = formData.get('sorotan1')?.toString() ?? '';
        const sorotan2 = formData.get('sorotan2')?.toString() ?? '';
        const sorotan3 = formData.get('sorotan3')?.toString() ?? '';
        const sorotan4 = formData.get('sorotan4')?.toString() ?? '';
        const sorotan5 = formData.get('sorotan5')?.toString() ?? '';

        const foto1 = formData.get('foto1') as File;
        const foto2 = formData.get('foto2') as File;
        const foto3 = formData.get('foto3') as File;
        const foto4 = formData.get('foto4') as File;

        const selectedSkills = JSON.stringify(JSON.parse(formData.get('selectedSkills')?.toString() ?? '[]'));
        const paketInclude = JSON.stringify(JSON.parse(formData.get('paketTermasuk')?.toString() ?? '[]'));
        const paketExclude = JSON.stringify(JSON.parse(formData.get('paketTermasuk1')?.toString() ?? '[]'));
        const sdank = JSON.stringify(JSON.parse(formData.get('syaratTermasuk')?.toString() ?? '[]'));

        const data = new FormData();
        data.append('id_admin', userID);
        data.append('nama', nama);
        data.append('deskripsi', deskripsi);
        data.append('lokasi', lokasi);
        data.append('tanggal_mulai', tanggal_mulai);
        data.append('tanggal_selesai', tanggal_selesai);
        data.append('nominal', harga);
        data.append('instruktur', instruktur);
        data.append('jmlh_pertemuan', jumlah_pertemuan);
        data.append('skill', selectedSkills);
        data.append('paket_include', paketInclude);
        data.append('paket_exclude', paketExclude);
        data.append('sdank', sdank);
        data.append('jam_keberangkatan', jam);
        data.append('durasi', durasi);
        data.append('jmlh_penyelaman', jmlh_penyelaman);
        data.append('titik_kumpul', titik_kumpul);
        data.append('max_diverguide', maxdiver_guide);
        data.append('deskripsi_sorotan', deskripsi_sorotan);
        data.append('sorotan1', sorotan1);
        data.append('sorotan2', sorotan2);
        data.append('sorotan3', sorotan3);
        data.append('sorotan4', sorotan4);
        data.append('sorotan5', sorotan5);

        if (foto1 && foto1.size > 0) {
            data.append('foto1', foto1);
        }
        if (foto2 && foto2.size > 0) {
            data.append('foto2', foto2);
        }
        if (foto3 && foto3.size > 0) {
            data.append('foto3', foto3);
        }
        if (foto4 && foto4.size > 0) {
            data.append('foto4', foto4);
        }

        const res = await fetch(`${env.BASE_URL}/admin/acara/${id}`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: data
        });

        if (!res.ok) {
        const error = await res.json();
        return fail(res.status, { message: error.message });
        }

        throw redirect(303, '/admin/acara/' + id);
    }
};