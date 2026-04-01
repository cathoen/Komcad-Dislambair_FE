<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import user from "$lib/assets/useradmin.png";

    const data = $props();

    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

    const role = data.data.roleData.data.tipe_admin;
    let event = data.data.eventData.data;

    const formatTanggal = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        });
    };
</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Gallery" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Gallery>Tambah Gallery" />

    <div class="ml-[340px] pt-32 px-8 pb-12 w-full">
        <div class="w-fit">
            <a href="/admin/gallery" class="font-poppins font-semibold text-sm lg:text-lg px-4 lg:px-12 py-1 rounded-md text-bright-white border-2 bg-[#FF3B30] flex items-center flex-shrink-0">
                Kembali
            </a>
        </div>
        <div class="mt-8 border border-gray-300 shadow-md rounded-lg px-12 py-8 w-full">
            <form method="post" enctype="multipart/form-data" action="?/tambah">
                <div class="grid grid-cols-6 gap-4 pb-8">
                    <div class="col-span-3 flex flex-col w-full">
                        <label for="kegiatan" class="font-poppins font-semibold text-xl text-black">Kegiatan</label>
                        <select name="kegiatan" id="kegiatan"
                            class="mb-4 mt-2 block w-full font-inter text-lg text-black shadow-md rounded-lg px-4 py-1 border">
                            <option disabled selected>Pilih kegiatan</option>
                            {#each event as item}
                                <option value={`${item.id}|${item.type}`}>
                                    {item.nama} - {item.lokasi} ({formatTanggal(item.tanggal)})
                                </option>
                                {/each}
                            </select>
                    </div>
                    <div class="col-span-3">
                        <label for="gambar" class="font-poppins font-semibold text-xl text-black">Gambar</label>
                        <input class="mb-4 mt-2 block w-full border font-inter rounded-md shadow-md text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto" name="foto" type="file">
                    </div>
                    <button class="bg-bluee text-bright-white py-2 px-12 rounded-md font-poppins font-semibold text-lg self-start">Simpan</button>
                </div>
            </form>
        </div>
    </div>
</div>

