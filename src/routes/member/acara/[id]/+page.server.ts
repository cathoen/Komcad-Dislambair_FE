import { env } from "$env/dynamic/private";
import { fail } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ fetch, cookies, params }) => {
    const token = cookies.get("token");
    const userID = cookies.get("userID");
    const acaraID = params.id;

    if (!token) {
        return {
            status: 401,
            body: {
                message: "Unauthorized: token missing",
            },
        };
    }

    try {
        const acaraRes = await fetch(`${env.BASE_URL}/member/acara/${acaraID}`, {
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
            data: acaraData,
            profileImageUrl,
        };
    } catch (error) {
        console.error("Error fetching acara:", error);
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
        const idAcara = formData.get("idAcara") as string;
        const fileInput = formData.get("fileInput") as File;

        console.log(idAcara);

        const uploadForm = new FormData();
        uploadForm.append("id_acara", idAcara);
        uploadForm.append("id_member", userID);
        if (fileInput && fileInput.size > 0) {
            uploadForm.append("bukti_pembayaran", fileInput);
        }

        try {
            const res = await fetch(`${env.BASE_URL}/member/acara/`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: uploadForm
            });

            const result = await res.json();
            console.log("POST result:", result);

            if (!res.ok) {
                return fail(500, { status: res.status, message: result.message || "Gagal daftar acara"});
            }

            return {
                success: true,
                message: "Acara berhasil didaftar!",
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