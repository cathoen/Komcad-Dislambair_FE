import { env } from "$env/dynamic/private";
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
        const anggotaRes = await fetch(`${env.BASE_URL}/instruktur/acara/${id}/anggota`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        const anggotaData = await anggotaRes.json();

        if (!anggotaRes.ok) {
            return {
                status: anggotaRes.status,
                body: {
                    message: anggotaData.message || "Failed to fetch anggota data",
                },
            };
        }

        const presensiRes = await fetch(`${env.BASE_URL}/instruktur/acara/${id}/presensi`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        const presensiData = await presensiRes.json();

        if (!presensiRes.ok) {
            return {
                status: presensiRes.status,
                body: {
                    message: presensiData.message || "Failed to fetch presensi data",
                },
            };
        }

        const acaraRes = await fetch(`${env.BASE_URL}/instruktur/acara/${id}/detail`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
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

        const profilRes = await fetch(`${env.BASE_URL}/instruktur/profil/profil/${userID}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        const profilData = await profilRes.json();

        let profileImageUrl: string | null = null;
        let profileName: string | null = null;

        if (profilRes.ok && profilData?.data) {
            profileName = profilData.data.nama_instruktur;
            if(profilData?.data?.profil) {
                profileImageUrl = `${env.IMAGE_URL}/${profilData.data.profil}`;
            }
        }
        return {
            data: anggotaData,
            presensiData,
            acaraData,
            profileImageUrl,
            profileName
        };
    } catch (error) {
        console.error("Error fetching anggota:", error);
        return {
            status: 500,
            body: {
                message: "Internal server error",
                detail: error instanceof Error ? error.message : String(error),
            },
        };
    }
};

export const actions: Actions = {
    penilaian: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }
        
        const form = await request.formData();
        const id = form.get("id");
        const penilaian2 = form.get("penilaian");
        const penilaian = Number(penilaian2);
        const alasan_penilaian = form.get("alasan");

        const res = await fetch(`${env.BASE_URL}/instruktur/acara/${id}/penilaian`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ penilaian, alasan_penilaian }),
        });

        if (!res.ok) {
            return { success: false, message: "Gagal memperbarui penilaian" };
        }

        return { success: true };
    },

    absen: async ({ request, fetch, cookies, params }) => {
        const token = cookies.get("token");
        const id = params.id;

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }

        const formData = await request.formData();

        const idPertemuan = Number(formData.get('id_pertemuan'));
        const presensiRaw = formData.get('presensi');

        if (!presensiRaw) {
            return {
                success: false,
                message: 'Data presensi kosong'
            };
        }

        let presensiObj: Record<number, number> = {};
        try {
            presensiObj = JSON.parse(presensiRaw.toString());
        } catch (error) {
            return {
                success: false,
                message: 'Gagal parse data presensi'
            };
        }

        const id_peserta = Object.keys(presensiObj).map((id) => Number(id));
        const status = Object.values(presensiObj).map((val) => Number(val));

        const payload = {
            id_peserta,
            status,
            pertemuan: idPertemuan
        };

        try {
            const res = await fetch(`${env.BASE_URL}/instruktur/acara/${id}/presensi`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                return {
                    success: false,
                    message: 'Gagal kirim presensi ke backend'
                };
            }

            return {
                success: true,
                message: 'Presensi berhasil dikirim'
            };
        } catch (error) {
            return {
                success: false,
                message: 'Terjadi kesalahan saat mengirim data ke backend'
            };
        }
    }
}