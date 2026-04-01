<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import TabNav from "$lib/components/TabNavAdminBeranda.svelte";
    import user from "$lib/assets/useradmin.png";
	import { env } from "$env/dynamic/public";

    const data = $props();
    const beranda = data.data.beranda.data;

    const role = data.data.roleData.data.tipe_admin;
    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;
</script>

<div class="flex bg-bright-white w-full">
    <Sidebar activeMenu="Beranda" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Beranda>Beranda" />
        
    <div class="lg:pl-[376px] pt-28 lg:pt-32 px-4 lg:pr-9 pb-8">
        
        <TabNav activeTab="Beranda" />
        
        <div class="mt-8 border border-gray-300 shadow-md rounded-lg px-4 lg:px-12 py-2 lg:py-8 w-full lg:w-4/5">
            <form method="post" enctype="multipart/form-data">
                <div class="grid grid-cols-3 gap-2">
                    <div class="col-span-3 lg:col-span-1">
                        <label for="background" class="font-poppins font-semibold text-sm md:text-lg lg:text-xl text-black">Background</label>
                    </div>
                    <div class="col-span-3 lg:col-span-2">
                        <input class="block w-full border text-sm md:text-base lg:text-lg font-inter rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="background" name="background" type="file" accept="image/*">
                    </div>
                    <div class="col-span-3 lg:col-span-1 mt-2">
                        <label for="headline" class="font-poppins font-semibold text-sm md:text-lg lg:text-xl text-black">Headline</label>
                    </div>
                    <div class="col-span-3 lg:col-span-2 mt-2">
                        <input type="text" name="headline" id="headline" value={beranda.headline} class="block w-full font-inter text-sm md:text-base lg:text-lg text-black shadow-md rounded-lg px-4 py-1 border">
                    </div>
                    <div class="col-span-3 lg:col-span-1 mt-2">
                        <label for="tagline" class="font-poppins font-semibold text-sm md:text-lg lg:text-xl text-black">Tagline</label>
                    </div>
                    <div class="col-span-3 lg:col-span-2 mt-2">
                        <input type="text" name="tagline" id="tagline" value={beranda.tagline} class="block w-full font-inter text-sm md:text-base lg:text-lg text-black shadow-md rounded-lg px-4 py-1 border">
                    </div>
                    <div class="col-span-3 mt-4 flex justify-end">
                        <button type="submit" class="bg-bluee text-bright-white py-2 px-6 lg:px-12 rounded-md font-poppins font-semibold text-sm md:text-base lg:text-lg">Simpan</button>
                    </div>
                </div>
            </form>
        </div>

        <div class="w-full my-8">
            <h6 class="font-poppins font-semibold text-2xl text-black mb-8">Preview</h6>
            <div class="relative h-[80vh] object-cover flex items-center justify-center overflow-hidden bg-cover bg-center" style="background-image: url({env.PUBLIC_IMAGE_URL}/{beranda.background});">
                <div class="absolute inset-0 bg-black opacity-40"></div>

                <div class="relative items-center justify-center px-4 max-w-[80%] sm:max-w-[60%] md:max-w-[55%] text-center lg:text-left">
                    <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-[85px] leading-tight text-white font-museo mb-4 break-normal">
                        {beranda.headline}
                    </h1>
                    <h3 class="py-4 font-murecho text-white text-base sm:text-xl md:text-3xl font-medium">
                        {beranda.tagline}
                    </h3>
                </div>
            </div>    
        </div>
    </div>
</div>

