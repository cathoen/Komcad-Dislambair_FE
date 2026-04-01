import { env } from "$env/dynamic/private";
import { fail } from "@sveltejs/kit";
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
        const lsRes = await fetch(`${env.BASE_URL}/instruktur/profil/sertifikat/${userID}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        const lsData = await lsRes.json();

        if (!lsRes.ok) {
            return {
                status: lsRes.status,
                body: {
                    message: lsData.message || "Failed to fetch lisensi dan sertifikat data",
                },
            };
        }

        const orgRes = await fetch(`${env.BASE_URL}/instruktur/profil/organisasi`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        const orgData = await orgRes.json();

        if (!orgRes.ok) {
            return {
                status: orgRes.status,
                body: {
                    message: orgData.message || "Failed to fetch lisensi dan sertifikat data",
                },
            };
        }

        const skillRes = await fetch(`${env.BASE_URL}/instruktur/profil/skill`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        const skillData = await skillRes.json();

        if (!skillRes.ok) {
            return {
                status: skillRes.status,
                body: {
                    message: skillData.message || "Failed to fetch lisensi dan sertifikat data",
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
            data: lsData,
            orgData,
            skillData,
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
    upload: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");
        const userID = cookies.get("userID");

        if (!token || !userID) {
            return fail(401, { message: "Unauthorized: token atau userID hilang" });
        }

        const formData = await request.formData();

        const id_instruktur = userID as string;
        const nama_ls = formData.get("nama_ls") as string;
        const id_ls = formData.get("id_ls") as string;
        const tgl = formData.get("tgl") as string;
        const instansi = formData.get("instansi") as string;
        const nama_instruktur = formData.get("nama_instruktur") as string;
        const noreg_instruktur = formData.get("noreg_instruktur") as string;
        const foto_ls = formData.get("foto_ls") as File;
        const selectedSkillsRaw = formData.getAll("selectedSkills");
        const selectedSkills = selectedSkillsRaw.map((id) => Number(id));

        const type = formData.get("type") as string;

        const uploadForm = new FormData();
        uploadForm.append("id_instruktur", id_instruktur);
        uploadForm.append("nama", nama_ls);
        uploadForm.append("no", id_ls);
        uploadForm.append("tanggal", tgl);
        uploadForm.append("id_instruktur", userID);
        uploadForm.append("id_organisasi", instansi);
        uploadForm.append("nama_instruktur", nama_instruktur);
        uploadForm.append("noreg_instruktur", noreg_instruktur);
        uploadForm.append("skill", JSON.stringify(selectedSkills));
        uploadForm.append("tipe", type);
        if (foto_ls && foto_ls.size > 0) {
            uploadForm.append("file", foto_ls);
        }

        try {
            const res = await fetch(`${env.BASE_URL}/instruktur/profil/sertifikat`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: uploadForm,
            });

            const result = await res.json();

            if (!res.ok) {
                return fail(res.status, { message: result.message || "Gagal menambahkan sertifikat!" });
            }

            return {
                success: true,
                message: "Sertifikat berhasil ditambahkan!",
            };
        } catch (error) {
            return fail(500, { message: "Terjadi kesalahan saat mengirim data." });
        }
    }
};