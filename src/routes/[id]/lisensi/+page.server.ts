import type { PageServerLoad } from "./$types";
import type { Actions } from "./$types";
import { json } from "@sveltejs/kit";

export const load: PageServerLoad = async () => {
    const skills = [
        { text: "Mask Clearing", value: "mc" },
        { text: "Equalizing", value: "eq" },
        { text: "Scuba Diving", value: "sd" },
        { text: "Scuba Safety", value: "ss" },
        { text: "Perfect Buoyancy", value: "pb" },
        { text: "Dive Planning", value: "dp" }
    ];

    return { skills };
};

export const actions: Actions = {
    default: async ({ request }) => {
        try {
            // Ambil form data dari request
            const formData = await request.formData();

            // Ambil data satu per satu
            const nama = formData.get("nama");
            const lokasi = formData.get("lokasi");
            const tgl_mulai = formData.get("tgl_mulai");
            const tgl_selesai = formData.get("tgl_selesai");
            const instansi = formData.get("instansi");
            const nama_ls = formData.get("nama_ls");
            const id_ls = formData.get("id_ls");
            const foto_ls = formData.get("foto_ls");

            // Ambil dan parsing selectedSkills
            const selectedSkillsString = formData.get("selectedSkills");
            const selectedSkills = selectedSkillsString ? JSON.parse(selectedSkillsString as string) : [];

            // Simpan atau proses data (misal: insert ke database)
            console.log("Nama Kegiatan:", nama);
            console.log("Lokasi:", lokasi);
            console.log("Tanggal Mulai:", tgl_mulai);
            console.log("Tanggal Selesai:", tgl_selesai);
            console.log("Instansi:", instansi);
            console.log("Nama Lisensi:", nama_ls);
            console.log("ID Lisensi:", id_ls);
            console.log("Foto:", foto_ls);
            console.log("Selected Skills:", selectedSkills);

            // Kirim respons sukses
            return json({ success: true, message: "Data berhasil disimpan!" });
        } catch (error) {
            console.error("Error handling form submission:", error);
            return json({ success: false, message: "Gagal menyimpan data!" }, { status: 500 });
        }
    }
};
