<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import TabNav from "$lib/components/TabNavAdminBeranda.svelte";
    import user from "$lib/assets/useradmin.png";
	import { env } from "$env/dynamic/public";

    const data = $props();
    const galeri = data.data.beranda.data;

    const role = data.data.roleData.data.tipe_admin;

    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

</script>

<div class="flex bg-bright-white w-full">
    <Sidebar activeMenu="Beranda" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Beranda>Galeri" />

    <div class="lg:pl-[376px] pt-28 lg:pt-32 px-4 lg:pr-9 pb-8">
        
        <TabNav activeTab="Galeri" />

        <div class="mt-8 border border-gray-300 shadow-md rounded-lg px-4 lg:px-12 py-2 lg:py-8 w-full lg:w-4/5">
            <form method="post" enctype="multipart/form-data">
                <div class="grid grid-cols-3 gap-2">
                    <div class="col-span-3 lg:col-span-1">
                        <label for="judul" class="font-poppins font-semibold text-sm md:text-lg lg:text-xl text-black">Judul</label>
                    </div>
                    <div class="col-span-3 lg:col-span-2">
                        <input type="text" name="judul" id="judul" value={galeri.judul} class="block w-full font-inter text-sm md:text-base lg:text-lg text-black shadow-md rounded-lg px-4 py-1 border">
                    </div>
                    <div class="col-span-3 lg:col-span-1 mt-2">
                        <label for="deskripsi" class="font-poppins font-semibold text-sm md:text-lg lg:text-xl text-black">Text</label>
                    </div>
                    <div class="col-span-3 lg:col-span-2 mt-2">
                        <textarea name="deskripsi" id="deskripsi" rows="8" class="block w-full font-inter text-sm md:text-base lg:text-lg text-black shadow-md rounded-lg px-4 py-1 border resize-none">{galeri.deskripsi}</textarea>
                    </div>
                    <div class="col-span-3 lg:col-span-1 mt-2">
                        <label for="foto1" class="font-poppins font-semibold text-sm md:text-lg lg:text-xl text-black">Foto 1</label>
                    </div>
                    <div class="col-span-3 lg:col-span-2 mt-2">
                        <input class="block w-full border font-inter text-sm md:text-base lg:text-lg rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto1" name="foto1" type="file" accept="image/*">
                    </div>
                    <div class="col-span-3 lg:col-span-1 mt-2">
                        <label for="foto2" class="font-poppins font-semibold text-sm md:text-lg lg:text-xl text-black">Foto 2</label>
                    </div>
                    <div class="col-span-3 lg:col-span-2 mt-2">
                        <input class="block w-full border font-inter text-sm md:text-base lg:text-lg rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto2" name="foto2" type="file" accept="image/*">
                    </div>
                    <div class="col-span-3 lg:col-span-1 mt-2">
                        <label for="foto3" class="font-poppins font-semibold text-sm md:text-lg lg:text-xl text-black">Foto 3</label>
                    </div>
                    <div class="col-span-3 lg:col-span-2 mt-2">
                        <input class="block w-full border font-inter text-sm md:text-base lg:text-lg rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto3" name="foto3" type="file" accept="image/*">
                    </div>
                    <div class="col-span-3 lg:col-span-1 mt-2">
                        <label for="foto4" class="font-poppins font-semibold text-sm md:text-lg lg:text-xl text-black">Foto 4</label>
                    </div>
                    <div class="col-span-3 lg:col-span-2 mt-2">
                        <input class="block w-full border font-inter text-sm md:text-base lg:text-lg rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto4" name="foto4" type="file" accept="image/*">
                    </div>
                    <div class="col-span-3 mt-4 flex justify-end">
                        <button type="submit" class="bg-bluee text-bright-white py-2 px-6 lg:px-12 rounded-md font-poppins font-semibold text-sm md:text-base lg:text-lg">Simpan</button>
                    </div>
                </div>
            </form>
        </div>

        <div class="w-full my-4 md:my-6 lg:my-8">
            <h6 class="font-poppins font-semibold text-md md:text-xl lg:text-2xl text-black mb-4 md:mb-6 lg:mb-8">Preview</h6>
            <div class="flex gap-4 md:gap-6">
                <div class="flex flex-col gap-4 md:gap-6">
                    <img src="{env.PUBLIC_IMAGE_URL}/{galeri.foto1}" alt="Home" class="w-full md:w-[400px] h-auto md:h-[344px] rounded-xl object-cover">
                    <img src="{env.PUBLIC_IMAGE_URL}/{galeri.foto2}" alt="Home" class="w-full md:w-[400px] h-auto md:h-[224px] rounded-xl object-cover">
                </div>
                <div class="flex flex-col gap-4 md:gap-6">
                    <img src="{env.PUBLIC_IMAGE_URL}/{galeri.foto3}" alt="Home" class="w-full md:w-[292px] h-auto md:h-[280px] rounded-xl object-cover">
                    <img src="{env.PUBLIC_IMAGE_URL}/{galeri.foto4}" alt="Home" class="w-full md:w-[292px] h-auto md:h-[288px] rounded-xl object-cover self-start">
                </div>
            </div>
        </div>
    </div>
</div>

