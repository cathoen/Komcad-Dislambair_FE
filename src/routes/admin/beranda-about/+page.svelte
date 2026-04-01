<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import TabNav from "$lib/components/TabNavAdminBeranda.svelte";
    import user from "$lib/assets/useradmin.png";
	import { env } from "$env/dynamic/public";

    const data = $props();
    const about = data.data.beranda.data;

    const role = data.data.roleData.data.tipe_admin;

    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

</script>

<div class="flex bg-bright-white w-full">
    <Sidebar activeMenu="Beranda" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Beranda>Tentang Kami" />

    <div class="lg:pl-[376px] pt-28 lg:pt-32 px-4 lg:pr-9 pb-8">
        
        <TabNav activeTab="Tentang Kami" />

        <div class="mt-8 border border-gray-300 shadow-md rounded-lg px-12 py-8 w-4/5">
            <form method="post" enctype="multipart/form-data">
                <div class="grid grid-cols-3 gap-2">
                    <div class="col-span-1">
                        <label for="judul" class="font-poppins font-semibold text-xl text-black">Judul</label>
                    </div>
                    <div class="col-span-2">
                        <input type="text" name="judul" id="judul" value={about.judul} class="block w-full font-inter text-lg text-black shadow-md rounded-lg px-4 py-1 border">
                    </div>
                    <div class="col-span-1 mt-2">
                        <label for="logo" class="font-poppins font-semibold text-xl text-black">Logo</label>
                    </div>
                    <div class="col-span-2 mt-2">
                        <input class="block w-full border font-inter rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="logo" name="logo" type="file" accept="image/*">
                    </div>
                    <div class="col-span-1 mt-2">
                        <label for="deskripsi" class="font-poppins font-semibold text-xl text-black">Text</label>
                    </div>
                    <div class="col-span-2 mt-2">
                        <textarea name="deskripsi" id="deskripsi" rows="10" class="block w-full font-inter text-lg text-black shadow-md rounded-lg px-4 py-1 border resize-none">{about.deskripsi}</textarea>
                    </div>
                    <div class="col-span-3 mt-4 flex justify-end">
                        <button type="submit" class="bg-bluee text-bright-white py-2 px-12 rounded-md font-poppins font-semibold text-lg">Simpan</button>
                    </div>
                </div>
            </form>
        </div>

        <div class="w-full my-8">
            <h6 class="font-poppins font-semibold text-2xl text-black mb-8">Preview</h6>
            <div class="grid border shadow-md px-6 md:px-16 py-12">
                <div class="flex flex-col md:flex-row items-center gap-6">
                    <div class="text-center md:text-left">
                        <h1 class="font-montserrat text-3xl md:text-5xl font-bold text-center">{about.judul}</h1>
                        <p class="font-poppins font-medium mt-4 md:px-16 text-xs text-center">
                            {about.deskripsi}
                        </p>
                    </div>
                    <img src="{env.PUBLIC_IMAGE_URL}/{about.logo}" alt="Logo" class="w-[200px] md:w-[360px] h-auto">
                </div>
            </div>
        </div>
    </div>
</div>

