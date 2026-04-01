import { env } from "$env/dynamic/private";
import type { PageServerLoad } from "./$types";
import type { Actions } from "./$types";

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
        const berandaRes = await fetch(`${env.BASE_URL}/admin/beranda/gallery`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        });

        const berandaData = await berandaRes.json();

        if (!berandaRes.ok) {
            return {
                status: berandaRes.status,
                body: {
                    message: berandaData.message || "Failed to fetch beranda gallery data",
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
            beranda: berandaData,
            roleData,
            profileImageUrl,
            profileName,
        };
    } catch (error) {
        console.error("Error fetching beranda:", error);
        return {
            status: 500,
            body: {
                message: "Internal server error",
            },
        };
    }
};

export const actions: Actions = {
    default: async ({ request, cookies }) => {
        const token = cookies.get("token");

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }

        const formData = await request.formData();
        const judul = formData.get("judul") as string;
        const deskripsi = formData.get("deskripsi") as string;
        const foto1 = formData.get("foto1") as File | null;
        const foto2 = formData.get("foto2") as File | null;
        const foto3 = formData.get("foto3") as File | null;
        const foto4 = formData.get("foto4") as File | null;

        const uploadForm = new FormData();
        uploadForm.append("judul", judul);
        uploadForm.append("deskripsi", deskripsi);
        if (foto1 && foto1.size > 0) {
            uploadForm.append("foto1", foto1);
        }
        if (foto2 && foto2.size > 0) {
            uploadForm.append("foto2", foto2);
        }
        if (foto3 && foto3.size > 0) {
            uploadForm.append("foto3", foto3);
        }
        if (foto4 && foto4.size > 0) {
            uploadForm.append("foto4", foto4);
        }

        try {
            const res = await fetch(`${env.BASE_URL}/admin/beranda/gallery`, {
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
                    message: result.message || "Gagal update beranda",
                };
            }

            return {
                success: true,
                message: "Beranda berhasil diperbarui!",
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