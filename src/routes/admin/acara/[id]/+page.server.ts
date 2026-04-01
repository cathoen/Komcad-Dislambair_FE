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

        const anggotaRes = await fetch(`${env.BASE_URL}/admin/acara/${id}/anggota`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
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
            anggotaData,
            roleData,
            profileImageUrl,
            profileName
        };
    } catch (error) {
        console.error("Error fetching acara data:", error);
        return {
            status: 500,
            body: {
                message: "Internal server error",
            },
        };
    }
};

export const actions: Actions = {
    hapus: async ({ request, fetch, cookies, params }) => {
        const token = cookies.get("token");
        const id = params.id;

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }
        
        const form = await request.formData();

        const res = await fetch(`${env.BASE_URL}/admin/acara/${id}/hapus`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        if (!res.ok) {
            return { success: false, message: "Gagal menghapus acara" };
        }

        throw redirect(303, "/admin/acara");
    },

    konfirmasi: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }
        
        const form = await request.formData();
        const id = form.get("id");
        const verif2 = form.get("konfirmasi");
        const verif = Number(verif2);

        const res = await fetch(`${env.BASE_URL}/admin/acara/${id}/verifikasi-pembayaran`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ verif }),
        });

        if (!res.ok) {
            return { success: false, message: "Gagal memverifikasi pembayaran acara" };
        }

        return { success: true };
    },

    tolak: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }
        
        const form = await request.formData();
        const id = form.get("id");

        const res = await fetch(`${env.BASE_URL}/admin/acara/${id}/verifikasi-pembatalan`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        if (!res.ok) {
            return { success: false, message: "Gagal menyelesaikan acara" };
        }

        return { success: true };
    },

    batal: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }

        const formData = await request.formData();
        const id = formData.get("id");
		const foto = formData.get("fileInput") as File | null;

		const uploadForm = new FormData();
		if (foto && foto.size > 0) {
			uploadForm.append("bukti_pengembalian", foto);
		}

		try {
			const res = await fetch(`${env.BASE_URL}/admin/acara/${id}/upload-pengembalian`, {
				method: "PUT",
				headers: {
					Authorization: `Bearer ${token}`,
				},
				body: uploadForm
			});

			const result = await res.json();

			if (!res.ok) {
				return {
					status: res.status,
					message: result.message || "Gagal menyetujui pembatalan acara",
				};
			}

			return {
				success: true,
				message: "Berhasil menyetujui pembatalan acara",
			};
		} catch (err: any) {
			console.error("POST error:", err);
			return {
				status: 500,
				message: "Internal server error",
			};
		}
    },

    upload: async ({ request, fetch, cookies, params }) => {
        const token = cookies.get("token");
        const userID = cookies.get("userID") as string;

        if (!token || !userID) {
            return fail(401, { message: "Unauthorized: token atau userID hilang" });
        }

        const formData = await request.formData();

        const id_member = formData.get("id_member") as string;
        const id_anggota = formData.get("id_anggota") as string;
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
        uploadForm.append("id_member", id_member);
        uploadForm.append("id_anggota", id_anggota);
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
            const res = await fetch(`${env.BASE_URL}/admin/acara/sertifikat`, {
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