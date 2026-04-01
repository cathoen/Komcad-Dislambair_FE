import { env } from "$env/dynamic/private";
import { fail } from "@sveltejs/kit";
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
        const berandaRes = await fetch(`${env.BASE_URL}/admin/beranda/fasilitas`, {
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
                    message: berandaData.message || "Failed to fetch beranda data",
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
    ubah: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");
    
        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }
    
        const form = await request.formData();
        const judul = form.get("judul") as string;
        const gambar = form.get("gambar") as File | null;
    
        const uploadForm = new FormData();
        uploadForm.append("judul", judul);
        if (gambar && gambar.size > 0) {
            uploadForm.append("gambar", gambar);
        }
    
        const res = await fetch(`${env.BASE_URL}/admin/beranda/fasilitas`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
            body: uploadForm
        });
    
        const result = await res.json();
    
        if (!res.ok) {
            return { success: false, message: "Gagal memperbarui Fasilitas" };
        }
    
        return { success: true };
    },

    tambah: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }
        
        const form = await request.formData();
        const nama = form.get("nama") as string;
        const deskripsi = form.get("deskripsi") as string;
        const gambar = form.get("gambar") as File | null;

        const uploadForm = new FormData();
		uploadForm.append("nama", nama);
		uploadForm.append("deskripsi", deskripsi);
		if (gambar && gambar.size > 0) {
			uploadForm.append("gambar", gambar);
		}

        const res = await fetch(`${env.BASE_URL}/admin/beranda/fasilitas-fas`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
            body: uploadForm
        });

        if (!res.ok) {
            return fail(500, { success: false, message: "Gagal menambahkan Fasilitas" });
        }

        return { success: true };
    },

    edit: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }
        
        const form = await request.formData();
        const id = form.get("id") as string;
        const nama = form.get("nama") as string;
        const deskripsi = form.get("deskripsi") as string;
        const gambar = form.get("gambar") as File | null;

        const uploadForm = new FormData();
        uploadForm.append("id", id);
        uploadForm.append("nama", nama);
        uploadForm.append("deskripsi", deskripsi);
        if (gambar && gambar.size > 0) {
            uploadForm.append("gambar", gambar);
        }

        const res = await fetch(`${env.BASE_URL}/admin/beranda/fasilitas-fas/${id}`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
            body: uploadForm
        });

        if (!res.ok) {
            return fail(500, { success: false, message: "Gagal memperbarui Fasilitas" });
        }

        return { success: true };
    },

    hapus: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");
        const form = await request.formData();
        const id = form.get("id");

        const res = await fetch(`${env.BASE_URL}/admin/beranda/fasilitas-fas/${id}/delete`, {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
            },
        });

        if (!res.ok) {
            const errorBody = await res.text();
            console.error("Delete error:", errorBody);
            return { success: false, message: "Gagal menghapus Fasilitas" };
        }
        

        return { success: true };
    }
};