import { env } from "$env/dynamic/private";
import { fail, redirect } from "@sveltejs/kit";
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
    tambah: async ({ request, fetch, cookies }) => {
        const token = cookies.get("token");
        const id_admin = cookies.get("userID");

        if (!token) {
            return {
                status: 401,
                message: "Unauthorized: token missing",
            };
        }

        const formData = await request.formData();

        const nama_instruktur = formData.get("nama") as string;
        const noreg_instruktur = formData.get("noreg") as string;
        const tempat_lahir = formData.get("tempat_lahir") as string;
        const gender = formData.get("jenis_kelamin") as string;
        const tgl_lahir = formData.get("tgl_lahir") as string;
        const bln_lahir = formData.get("bln_lahir") as string;
        const thn_lahir = formData.get("thn_lahir") as string;
        const no_telp = formData.get("no_telp") as string;
        const email = formData.get("email") as string;
        const alamat = formData.get("alamat") as string;
        const asal = formData.get("kota") as string;
        const kode_pos = formData.get("kode_pos") as string;

        const bulanAngka = bln_lahir.toString().padStart(2, "0");
        const tanggalLahirFormatted = `${thn_lahir}-${bulanAngka}-${tgl_lahir.padStart(2, "0")}`;

        const body = {
            email,
            nama_instruktur,
            noreg_instruktur,
            no_telp,
            gender,
            asal,
            tempat_lahir,
            tanggal_lahir: tanggalLahirFormatted,
            alamat,
            kode_pos,
            id_admin: Number(id_admin),
        };

        const res = await fetch(`${env.BASE_URL}/admin/instruktur/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(body),
        });

        const result = await res.json();

        if (!res.ok) {
            return {
                status: res.status,
                message: result.message || "Gagal menambahkan instruktur",
            };
        }
        
        throw redirect(303, '/admin/instruktur');
    },
};