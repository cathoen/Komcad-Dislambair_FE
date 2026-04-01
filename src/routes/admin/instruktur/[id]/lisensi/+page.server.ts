import { env } from "$env/dynamic/private";
import { fail } from "@sveltejs/kit";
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
        const lsRes = await fetch(`${env.BASE_URL}/admin/instruktur/${id}/sertifikat`, {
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

        const orgRes = await fetch(`${env.BASE_URL}/admin/organisasi`, {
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
                    message: orgData.message || "Failed to fetch organisasi data",
                },
            };
        }

        const skillRes = await fetch(`${env.BASE_URL}/admin/skill`, {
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
                    message: skillData.message || "Failed to fetch skill data",
                },
            };
        }

        const namaRes = await fetch(`${env.BASE_URL}/admin/instruktur/${id}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        const namaData = await namaRes.json();

        if (!namaRes.ok) {
            return {
                status: namaRes.status,
                body: {
                    message: namaData.message || "Failed to fetch profil data",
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
            data : lsData,
            nama : namaData,
            orgData,
            skillData,
            roleData,
            profileImageUrl,
            profileName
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

        const res = await fetch(`${env.BASE_URL}/admin/instruktur/${id}/sertifikat-hapus`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        if (!res.ok) {
            return { success: false, message: "Gagal menghapus lisensi / sertifikat" };
        }

        return { success: true };
    },

    verif: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");
        const userID = cookies.get("userID");

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }
        
        const form = await request.formData();
        const id = form.get("id");

        const res = await fetch(`${env.BASE_URL}/admin/instruktur/${id}/sertifikat-verif`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                id_admin: Number(userID),
            }),
        });

        if (!res.ok) {
            return { success: false, message: `Gagal mengverifikasi lisensi / sertifikat` };
        }

        return { success: true };
    },

    upload: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");
        const userID = cookies.get("userID") as string;

        if (!token || !userID) {
            return fail(401, { message: "Unauthorized: token atau userID hilang" });
        }

        const formData = await request.formData();

        const id_instruktur = formData.get("id_instruktur") as string;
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
        uploadForm.append("id_admin", userID);
        uploadForm.append("nama", nama_ls);
        uploadForm.append("no", id_ls);
        uploadForm.append("tanggal", tgl);
        uploadForm.append("id_organisasi", instansi);
        uploadForm.append("nama_instruktur", nama_instruktur);
        uploadForm.append("noreg_instruktur", noreg_instruktur);
        uploadForm.append("skill", JSON.stringify(selectedSkills));
        uploadForm.append("tipe", type);
        if (foto_ls && foto_ls.size > 0) {
            uploadForm.append("file", foto_ls);
        }

        try {
            const res = await fetch(`${env.BASE_URL}/admin/instruktur/${id_instruktur}/sertifikat`, {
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