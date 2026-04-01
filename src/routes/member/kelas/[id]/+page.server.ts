import { env } from "$env/dynamic/private";
import { fail } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ fetch, cookies, params }) => {
    const token = cookies.get("token");
    const userID = cookies.get("userID");
    const kelasID = params.id;

    if (!token) {
        return {
            status: 401,
            body: {
                message: "Unauthorized: token missing",
            },
        };
    }

    try {
        const kelasRes = await fetch(`${env.BASE_URL}/member/kelas/${kelasID}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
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

        const profilRes = await fetch(`${env.BASE_URL}/member/profil/profil/${userID}`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        const profilData = await profilRes.json();

        let profileImageUrl: string | null = null;

        if (profilRes.ok && profilData?.data?.profil) {
            profileImageUrl = `${env.IMAGE_URL}/${profilData.data.profil}`;
        }

        return {
            data: kelasData,
            profileImageUrl,
        };
    } catch (error) {
        console.error("Error fetching kelas:", error);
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
        const userID = cookies.get("userID") as string;

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }

        const formData = await request.formData();
        const idKelas = formData.get("idKelas") as string;
        const fileInput = formData.get("fileInput") as File;

        console.log(idKelas);

        const uploadForm = new FormData();
        uploadForm.append("id_kelas", idKelas);
        uploadForm.append("id_member", userID);
        if (fileInput && fileInput.size > 0) {
            uploadForm.append("bukti_pembayaran", fileInput);
        }

        try {
            const res = await fetch(`${env.BASE_URL}/member/kelas/`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: uploadForm
            });

            const result = await res.json();
            console.log("POST result:", result);

            if (!res.ok) {
                return fail(500, { status: res.status, message: result.message || "Gagal daftar kelas"});
            }

            return {
                success: true,
                message: "Kelas berhasil didaftar!",
            };
        } catch (err: any) {
            console.error("POST error:", err);
            return {
                status: 500,
                message: "Internal server error",
            };
        }
    },
};