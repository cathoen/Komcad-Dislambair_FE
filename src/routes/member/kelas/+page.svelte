<script lang="ts">
    import Navbar from "$lib/components/NavbarLogin.svelte";
    import user from "$lib/assets/user.png";
    import Icon from '@iconify/svelte';
	import { env } from '$env/dynamic/public';

    const data = $props();
    const kelasList = data.data.data;

    const profileImage = data.data.profileImageUrl ?? user;
</script>

<div>
    <Navbar profile={profileImage} activeMenu="Kelas" />

    <div class="bg-primary-blue pt-12 md:pt-24 lg:pt-36 px-8 md:px-20 lg:px-36 pb-4">
        <div class="lg:w-2/3 p-8 md:text-start lg:text-start text-center">
            <h1 class="text-2xl md:text-4xl lg:text-6xl break-normal leading-tight font-bold text-white font-montserrat mb-4">
                Embrace the Adventure Master the Skills
            </h1>
            <p class="font-poppins text-white text-xs md:text-sm lg:text-sm mt-2">Mau belajar diving dari nol atau tingkatkan skill yang sudah ada? Temukan kelas yang cocok buat kamu, seru, aman, dan pastinya bikin nagih!</p>
        </div>
    </div>
    <div class="bg-bright-white mt-8 px-8 md:px-20 lg:px-36 pb-4 lg:pb-10 pt-2">
        <!-- Search, Filter -->
        <!-- <div class="flex flex-col md:flex-row gap-4 my-6 lg:place-items-start place-items-center">
            <input type="text" name="search" id="search" placeholder="Cari kelas" class="py-2 px-4 bg-transparent border-[#017CA3] border rounded-md text-roboto text-sm md:text-base text-[#017CA3] placeholder:text-roboto placeholder:text-sm md:placeholder:text-base placeholder:text-[#017CA3] placeholder:opacity-50">
            <button type="button" name="filter" id="filter" class="py-2 pl-4 pr-16 bg-transparent border-[#017CA3] border rounded-md text-roboto text-sm md:text-base text-[#017CA3] text-opacity-50 flex items-center"><Icon icon="famicons:filter" width="18" height="18"  style="color: #017CA3" class="mr-2" />Filter</button>
        </div> -->

        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 place-items-center pb-6">
            {#each kelasList as kls (kls.id_kelas)}
                <!-- Card -->
                <div class="flex flex-col card rounded-2xl shadow-lg bg-white w-full max-w-[372px]">
                    <img src={`${env.PUBLIC_IMAGE_URL}/${kls.foto}`} alt="{kls.nama_kelas}" class="w-auto h-[200px] md:h-[250px] xl:h-[320px] object-cover rounded-t-2xl">
                    <div class="py-4 px-6">
                        <h5 class="text-primary-blue font-poppins text-lg md:text-xl lg:text-2xl font-semibold">{kls.nama_kelas}</h5>
                        <p class="font-poppins text-[10px] lg:text-xs mb-4">{kls.lokasi}</p>
                    </div>
                    <a href={`/member/kelas/${kls.id_kelas}`} class="p-4 font-poppins font-medium text-sm md:text-base lg:text-lg text-center text-accent-light-orange underline mt-auto">Pesan Sekarang</a>
                </div>
            {/each}
        </div>
    </div>
</div>