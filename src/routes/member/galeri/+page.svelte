<script lang="ts">
    import Navbar from "$lib/components/NavbarLogin.svelte";
    import user from "$lib/assets/user.png";
	import { PUBLIC_IMAGE_URL } from "$env/static/public";

    const data = $props();
    const dataa = data.data.data.data;

    const options = {
    day: "2-digit",
    month: "long",
    year: "numeric",
    };

    const profileImage = data.data.profileImageUrl ?? user;
</script>

<div>
    <Navbar profile={profileImage} activeMenu="Galeri" />

    <div class="bg-primary-blue pt-12 md:pt-24 lg:pt-36 px-8 md:px-20 lg:px-36 min-h-screen pb-16">
        <div class="lg:w-2/3 p-8 md:text-start lg:text-start text-center">
            <h1 class="text-2xl md:text-4xl lg:text-6xl break-normal leading-tight font-bold text-white font-montserrat mb-4">
                Embrace the Adventure Master the Skills
            </h1>
            <p class="font-poppins text-white text-xs md:text-sm lg:text-sm mt-2 md:mt-5 lg:mt-8">Inilah potret seru dari kegiatan-kegiatan kami selama ini. Yuk, lihat keseruan dan keindahan yang kami abadikan di setiap kesempatan!</p>
        </div>
    
        <div class="columns-4 gap-2 md:gap-4 lg:gap-6 md:px-7 lg:px-10 space-y-2 md:space-y-4 lg:space-y-6">
            {#each dataa as item}
                <div class="break-inside-avoid">
                    <img src="{PUBLIC_IMAGE_URL}/{item.foto}" alt="" class="w-[356px] h-auto rounded-md md:rounded-lg">
                    <div class="flex justify-between py-1 md:py-2 lg:py-4 items-center">
                        <h6 class="font-poppins font-semibold text-[10px] md:text-sm lg:text-base text-white">{item.nama}</h6>
                        <div class="text-end">
                            <p class="font-poppins text-[8px] md:text-[10px] lg:text-xs text-accent-aqua-blue">{item.lokasi}</p>
                            <p class="font-poppins text-[8px] md:text-[10px] lg:text-xs text-neutral-baby-blue">{new Date(item.tanggal).toLocaleDateString("id-ID", options)}</p>
                        </div>
                    </div>
                </div>
            {/each}

        </div>
    </div>
</div>