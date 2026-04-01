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

        const fasilitasRes = await fetch(`${env.BASE_URL}/admin/fasilitas`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        });

        const fasilitasData = await fasilitasRes.json();

        if (!fasilitasRes.ok) {
            return {
                status: fasilitasRes.status,
                body: {
                    message: fasilitasData.message || "Failed to fetch fasilitas data",
                },
            };
        }

        const kelasRes = await fetch(`${env.BASE_URL}/admin/kelas/${id}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        });

        const kelasData = await kelasRes.json();

        if (!kelasRes.ok) {
            return {
                status: kelasRes.status,
                body: {
                    message: kelasData.message || "Failed to fetch kelas data",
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
            token,
            roleData,
            skillData,
            fasilitasData,
            kelasData,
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

        const nama = formData.get('nama')?.toString() ?? '';
        const deskripsi = formData.get('deskripsi')?.toString() ?? '';
        const lokasi = formData.get('lokasi')?.toString() ?? '';
        const harga = formData.get('harga')?.toString() ?? '';
        const tanggal_mulai = formData.get('tgl_mulai')?.toString() ?? '';
        const tanggal_selesai = formData.get('tgl_selesai')?.toString() ?? '';
        const jumlah_pertemuan = formData.get('jmlh_pertemuan')?.toString() ?? '';
        const instruktur = formData.get('instruktur')?.toString() ?? '';
        const ketentuan_prasyarat = formData.get('ketentuan_prasyarat')?.toString() ?? '';
        const ketentuan_waktu = formData.get('ketentuan_waktu')?.toString() ?? '';
        const ketentuan_umur = formData.get('ketentuan_umur')?.toString() ?? '';
        const ketentuan_kesehatan = formData.get('ketentuan_kesehatan')?.toString() ?? '';
        const ketentuan_kedalaman = formData.get('ketentuan_kedalaman')?.toString() ?? '';

        const foto_kelas = formData.get('foto_kelas') as File;
        const foto_jadwal = formData.get('foto_jadwal') as File;

        const selectedSkills = JSON.stringify(JSON.parse(formData.get('selectedSkills')?.toString() ?? '[]'));
        const fasilitasKelas = JSON.stringify(JSON.parse(formData.get('fasilitasKelas')?.toString() ?? '[]'));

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
        data.append('fasilitas', fasilitasKelas);
        data.append('ketentuan_prasyarat', ketentuan_prasyarat);
        data.append('ketentuan_waktu', ketentuan_waktu);
        data.append('ketentuan_umur', ketentuan_umur);
        data.append('ketentuan_kesehatan', ketentuan_kesehatan);
        data.append('ketentuan_kedalaman', ketentuan_kedalaman);

        if (foto_kelas && foto_kelas.size > 0) {
        data.append('foto', foto_kelas);
        }

        if (foto_jadwal && foto_jadwal.size > 0) {
        data.append('foto_jadwal', foto_jadwal);
        }

        const res = await fetch(`${env.BASE_URL}/admin/kelas/${id}`, {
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

        throw redirect(303, '/admin/kelas/' + id);
    }
};