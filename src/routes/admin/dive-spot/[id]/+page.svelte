<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import user from "$lib/assets/useradmin.png";

    const data = $props();
    const dive_spot = data.data.diveSpotData.data;

    const role = data.data.roleData.data.tipe_admin;
    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Manajemen Dive Spot" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Dive Spot>Edit Dive Spot" />

    <div class="ml-[340px] pt-32 px-8 pb-12 w-full">
        <div class="w-fit">
            <a href="/admin/dive-spot" class="font-poppins font-semibold text-sm lg:text-lg px-4 lg:px-12 py-1 rounded-md text-bright-white border-2 bg-[#FF3B30] flex items-center flex-shrink-0">
                Kembali
            </a>
        </div>

        <form action="?/ubah" method="post">
            <div class="border rounded-lg border-gray-300 p-6 w-full mt-8 grid grid-cols-12 gap-4">
                <div class="col-span-4 w-full">
                    <label for="nama" class="font-poppins font-medium text-sm">Nama Dive Spot</label>
                    <input type="text" name="nama" id="nama" placeholder="Nama Dive Spot" value={dive_spot.nama} class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-4">
                    <label for="lokasi" class="font-poppins font-medium text-sm">Lokasi Dive Spot</label>
                    <input type="text" name="lokasi" id="lokasi" placeholder="Lokasi Dive Spot" value={dive_spot.lokasi} class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-4">
                    <label for="tingkat_kesulitan" class="font-poppins font-medium text-sm">Tingkat Kesulitan</label>
                    <input type="text" name="tingkat_kesulitan" id="tingkat_kesulitan" placeholder="Tingkat Kesulitan" value={dive_spot.tingkat_kesulitan} class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-12">
                    <label for="deskripsi" class="font-poppins font-medium text-sm">Deskripsi Dive Spot</label>
                    <textarea name="deskripsi" id="deskripsi" rows="3" placeholder="Deskripsi Dive Spot" value={dive_spot.deskripsi} class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border"></textarea>
                </div>
                <div class="col-span-12 grid grid-cols-10 gap-x-4">
                    <div class="col-span-2">
                        <label for="jenis_air" class="font-poppins font-medium text-sm">Jenis Air</label>
                        <input type="text" name="jenis_air" id="jenis_air" placeholder="Jenis Air" value={dive_spot.jenis_air} class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-2">
                        <label for="jenis_perairan" class="font-poppins font-medium text-sm">Jenis Perairan</label>
                        <input type="text" name="jenis_perairan" id="jenis_perairan" placeholder="Jenis Perairan" value={dive_spot.jenis_perairan} class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-2">
                        <label for="akses" class="font-poppins font-medium text-sm">Akses</label>
                        <input type="text" name="akses" id="akses" placeholder="Akses" value={dive_spot.akses} class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-2">
                        <label for="kedalaman_min" class="font-poppins font-medium text-sm">Kedalaman Minimal</label>
                        <div class="relative">
                            <input type="text" name="kedalaman_min" id="kedalaman_min" placeholder="Kedalaman Minimal" value={dive_spot.kedalaman_min} class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 pr-8 border" />
                            <span class="absolute inset-y-0 right-2 flex items-center text-sm text-gray-500 font-medium">m</span>
                        </div>
                    </div>
                    <div class="col-span-2">
                        <label for="kedalaman_max" class="font-poppins font-medium text-sm">Kedalaman Maximal</label>
                        <div class="relative">
                            <input type="text" name="kedalaman_max" id="kedalaman_max" placeholder="Kedalaman Maximal" value={dive_spot.kedalaman_max} class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 pr-8 border" />
                            <span class="absolute inset-y-0 right-2 flex items-center text-sm text-gray-500 font-medium">m</span>
                        </div>
                    </div>
                </div>
                
                <div class="col-span-12 mt-4">
                    <button type="submit" class="bg-[#007AFF] text-bright-white font-poppins font-semibold text-base rounded-md px-12 py-2 hover:brightness-90">Simpan</button>
                </div>     
            </div>
        </form>
    </div>
</div>

