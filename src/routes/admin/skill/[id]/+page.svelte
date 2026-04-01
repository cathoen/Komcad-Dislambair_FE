<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import user from "$lib/assets/useradmin.png";

    const data = $props();
    const skill = data.data.skillData.data;

    const role = data.data.roleData.data.tipe_admin;
    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Manajemen Data Skill" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Skill>Edit Skill" />

    <div class="ml-[340px] pt-32 px-8 pb-12 w-full">
        <div class="w-fit">
            <a href="/admin/skill" class="font-poppins font-semibold text-sm lg:text-lg px-4 lg:px-12 py-1 rounded-md text-bright-white border-2 bg-[#FF3B30] flex items-center flex-shrink-0">
                Kembali
            </a>
        </div>

        <form action="?/ubah" method="post" enctype="multipart/form-data">
            <div class="border rounded-lg border-gray-300 p-6 w-full mt-8 grid grid-cols-12 gap-4">
                <div class="col-span-4 w-full">
                    <label for="nama" class="font-poppins font-medium text-sm">Nama Skill</label>
                    <input type="text" name="nama" id="nama" placeholder="Nama Skill" value="{skill.nama}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-4">
                    <label for="tingkat_kesulitan" class="font-poppins font-medium text-sm">Tingkat Kesulitan</label>
                    <input type="text" name="tingkat_kesulitan" id="tingkat_kesulitan" value="{skill.tingkat_kesulitan}" placeholder="Tingkat Kesulitan" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-4">
                    <label for="foto" class="font-poppins font-medium text-sm">Foto Skill</label>
                    <input class="block w-full border font-inter rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto" name="foto" type="file" accept="image/*">
                </div>
                <div class="col-span-12">
                    <label for="deskripsi" class="font-poppins font-medium text-sm">Deskripsi Skill</label>
                    <textarea name="deskripsi" id="deskripsi" rows="3" placeholder="Deskripsi Skill" value="{skill.deskripsi}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border"></textarea>
                </div>
                <div class="col-span-12">
                    <button type="submit" class="bg-[#007AFF] mt-2 text-bright-white font-poppins font-semibold text-base rounded-md px-12 py-2 hover:brightness-90">Simpan</button>
                </div>     
            </div>
        </form>
    </div>
</div>

