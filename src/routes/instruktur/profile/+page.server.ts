import { env } from "$env/dynamic/private";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ fetch, cookies }) => {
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
        const biodataRes = await fetch(`${env.BASE_URL}/instruktur/profil/${userID}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        const biodataData = await biodataRes.json();

        if (!biodataRes.ok) {
            return {
                status: biodataRes.status,
                body: {
                    message: biodataData.message || "Failed to fetch profil data",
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
            data: biodataData,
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
    update: async ({ request, cookies }) => {
        const token = cookies.get("token");
        const userID = cookies.get("userID");

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }

        const formData = await request.formData();
        const nama = formData.get("nama") as string;
        const noreg = formData.get("noreg") as string;
        const tempat_lahir = formData.get("tempat_lahir") as string;
        const jenis_kelamin = formData.get("jenis_kelamin") as string;
        const tgl_lahir = formData.get("tgl_lahir") as string;
        const bln_lahir = formData.get("bln_lahir") as string;
        const thn_lahir = formData.get("thn_lahir") as string;
        const no_telp = formData.get("no_telp") as string;
        const email = formData.get("email") as string;
        const password_lama = formData.get("password_lama") as string;
        const password_baru = formData.get("password_baru") as string;
        const alamat = formData.get("alamat") as string;
        const kota = formData.get("kota") as string;
        const kode_pos = formData.get("kode_pos") as string;

        const bulanAngka = bln_lahir.toString().padStart(2, "0");
        const tanggalLahirFormatted = `${thn_lahir}-${bulanAngka}-${tgl_lahir.padStart(2, "0")}`;

        const uploadForm = new FormData();
        uploadForm.append("nama_instruktur", nama);
        uploadForm.append("noreg_instruktur", noreg);
        uploadForm.append("tempat_lahir", tempat_lahir);
        uploadForm.append("gender", jenis_kelamin);
        uploadForm.append("tanggal_lahir", tanggalLahirFormatted);
        uploadForm.append("password_lama", password_lama);
        uploadForm.append("password_baru", password_baru);
        uploadForm.append("no_telp", no_telp);
        uploadForm.append("email", email);
        uploadForm.append("alamat", alamat);
        uploadForm.append("asal", kota);
        uploadForm.append("kode_pos", kode_pos);

        try {
            const res = await fetch(`${env.BASE_URL}/instruktur/profil/${userID}`, {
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
                    message: result.message || "Gagal update profil",
                };
            }

            return {
                success: true,
                message: "Profil berhasil diperbarui!",
            };
        } catch (err: any) {
            console.error("POST error:", err);
            return {
                status: 500,
                message: "Internal server error",
            };
        }
    },

    change: async ({ request, cookies }) => {
        const token = cookies.get("token");
        const userID = cookies.get("userID");

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }

        const formData = await request.formData();
        const profil = formData.get("profil") as File;

        const uploadForm = new FormData();
        if (profil && profil.size > 0) {
            uploadForm.append("profil", profil);
        }

        try {
            const res = await fetch(`${env.BASE_URL}/instruktur/profil/profil/${userID}`, {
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
                    message: result.message || "Gagal update profil",
                };
            }

            return {
                success: true,
                message: "Profil berhasil diperbarui!",
            };
        } catch (err: any) {
            console.error("POST error:", err);
            return {
                status: 500,
                message: "Internal server error",
            };
        }
    },

    delete: async ({ request, cookies }) => {
        const token = cookies.get("token");
        const userID = cookies.get("userID");

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }

        try {
            const res = await fetch(`${env.BASE_URL}/instruktur/profil/profil/${userID}/delete`, {
                method: "PUT",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {    
                return {
                    status: res.status,
                    message: "Gagal menghapus profil",
                };
            }

            return {
                success: true,
                message: "Profil berhasil dihapus!",
            };
        } catch (err: any) {
            console.error("POST error:", err);
            return {
                status: 500,
                message: "Internal server error",
            };
        }
    }
};