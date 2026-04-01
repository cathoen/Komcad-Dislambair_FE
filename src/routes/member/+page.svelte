<script lang="ts">
	import Navbar from "$lib/components/NavbarLogin.svelte";
    import user from "$lib/assets/user.png";
    import Icon from '@iconify/svelte';
	import { env } from "$env/dynamic/public";

    const data = $props();
    const beranda = data.data.beranda.data;
    $inspect(data);

    const profileImage = data.data.profileImageUrl ?? user;

    let faqs = $state(beranda.faq.map(faq => ({ ...faq, isOpen: false })));

    function toggleFAQ(index: number) {
        faqs = faqs.map((faq, i) => {
            if (i === index) {
                return { ...faq, isOpen: !faq.isOpen };
            }
            return faq;
        });
    }
</script>

<div>
    <Navbar profile={profileImage} activeMenu="Beranda" />

    <div class="relative h-screen flex items-center justify-center overflow-hidden bg-cover bg-center" style="background-image: url({env.PUBLIC_IMAGE_URL}/{beranda.beranda_background});">
        <div class="absolute inset-0 bg-black opacity-40"></div>
    
        <div class="relative items-center justify-center px-4 max-w-[80%] sm:max-w-[60%] md:max-w-[55%] text-center lg:text-left">
            <h1 class="text-5xl sm:text-6xl md:text-7xl lg:text-[112px] leading-tight text-white font-museo mb-4 break-normal">
                {beranda.beranda_headline}
            </h1>
            <h3 class="py-4 font-murecho text-white text-lg sm:text-2xl md:text-3xl lg:text-4xl font-medium">
                {beranda.beranda_tagline}
            </h3>
        </div>
    </div>    

    <!-- About -->
    <div class="grid bg-neutral-baby-blue px-6 lg:px-16 py-12">
        <div class="flex flex-col lg:flex-row items-center gap-6">
            <div class="text-center md:text-left">
                <h1 class="font-montserrat text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-center">{beranda.about_judul}</h1>
                <p class="font-poppins font-medium mt-4 md:px-16 text-xs sm:text-sm md:text-sm lg:text-base text-center">
                    {beranda.about_deskripsi}
                </p>
            </div>
            <img src="{env.PUBLIC_IMAGE_URL}/{beranda.about_logo}" alt="Logo" class="w-[200px] md:w-[300px] lg:w-[460px] h-auto">
        </div>
    </div>

    <!-- Visi & Misi -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-home-bg-2 py-12 px-6 lg:px-32 text-white">
        <div class="text-center px-8">
            <h5 class="p-2 font-poppins text-xl sm:text-2xl font-semibold">Visi</h5>
            <p class="text-xs sm:text-sm md:text-lg font-poppins font-medium">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        </div>
        <div class="text-center px-8">
            <h5 class="p-2 font-poppins text-xl sm:text-2xl font-semibold">Misi</h5>
            <p class="text-xs sm:text-sm md:text-lg font-poppins font-medium">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        </div>
    </div>

    <div class="bg-neutral-baby-blue px-6 md:px-16 lg:px-40">

        <!-- Kelas -->
        <div class="pb-12">
            <h2 class="font-montserrat text-primary-blue text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold py-6 sm:py-12 xl:text-start text-center">Kelas yang Populer</h2>
            <div class="place-items-center">
                <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 place-items-center pb-6">
                    {#each beranda.kelas_pilih as kls (kls.id_pilih)}
                        <!-- Card -->
                        <div class="flex flex-col card rounded-2xl shadow-lg bg-white w-full max-w-[372px]">
                            <img src="{env.PUBLIC_IMAGE_URL}/{kls.gambar}" alt="Kelas" class="w-auto h-[200px] md:h-[250px] xl:h-[320px] object-cover rounded-t-2xl">
                            <div class="py-4 px-6">
                                <h5 class="text-primary-blue font-poppins text-lg md:text-xl lg:text-2xl font-semibold">{kls.nama}</h5>
                                <p class="font-poppins text-[10px] lg:text-xs mb-4">{kls.lokasi}</p>
                            </div>
                            <a href={`/member/kelas/${kls.id_pilih}`} class="p-4 font-poppins font-medium text-sm md:text-base lg:text-lg text-center text-accent-light-orange underline mt-auto">Pesan Sekarang</a>
                        </div>
                    {/each}
                </div>
                <a href={`/member/kelas`}>
                    <button class="flex items-center text-bright-white bg-primary-blue mx-auto mt-4 rounded-3xl px-6 py-2 font-medium font-poppins hover:bg-opacity-80 transition-all duration-300">
                        Lihat Selengkapnya
                        <Icon icon="formkit:arrowright" width="30" height="14" />
                    </button>
                </a>
            </div>
        </div>

        <!-- Acara -->
        <div class="pb-12">
            <h2 class="font-montserrat text-primary-blue text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold py-6 sm:py-12 xl:text-start text-center">Acara</h2>
            <div class="place-items-center">
                <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 place-items-center pb-6">
                    {#each beranda.acara_pilih as acr (acr.id_pilih)}
                        <!-- Card -->
                        <div class="flex flex-col card rounded-2xl shadow-lg bg-white w-full max-w-[372px]">
                            <img src="{env.PUBLIC_IMAGE_URL}/{acr.gambar}" alt="Acara" class="w-auto h-[200px] md:h-[250px] xl:h-[320px] object-cover rounded-t-2xl">
                            <div class="py-4 px-6">
                                <h5 class="text-primary-blue font-poppins text-lg md:text-xl lg:text-2xl font-semibold">{acr.nama}</h5>
                                <p class="font-poppins text-[10px] lg:text-xs mb-4">{acr.lokasi}</p>
                            </div>
                            <a href={`/member/acara/${acr.id_pilih}`} class="p-4 font-poppins font-medium text-sm md:text-base lg:text-lg text-center text-accent-light-orange underline mt-auto">Pesan Sekarang</a>
                        </div>
                    {/each}
                </div>
                <a href={`/member/acara`}>
                    <button class="flex items-center text-bright-white bg-primary-blue mx-auto mt-2 rounded-3xl px-6 py-2 font-medium font-poppins hover:bg-opacity-80 transition-all duration-300">
                        Lihat Selengkapnya
                        <Icon icon="formkit:arrowright" width="30" height="14" />
                    </button>
                </a>
            </div>
        </div>
    </div>
    <div class="bg-primary-blue flex flex-col sm:flex-col md:grid md:grid-cols-1 lg:flex lg:flex-row items-center lg:items-start overflow-hidden py-10 md:py-12 lg:py-14 px-6 md:px-16 lg:px-24">
        <!-- Gambar -->
        <img src="{env.PUBLIC_IMAGE_URL}/{beranda.fasilitas_gambar}" alt="Home" class="w-3/4 md:w-3/4 sm:items-center lg:items-center lg:w-[600px] h-auto rounded-xl md:px-0 lg:px-16 mx-auto md:mx-0">
    
        <!-- Konten -->
        <div class="text-center md:text-center lg:text-left w-full mt-6 md:mt-8 lg:mt-0">
            <h1 class="font-montserrat text-bright-white text-center text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold px-4 border-b md:border-b-2 border-b-white pb-2 md:pb-6">
                {beranda.fasilitas_judul}
            </h1>

            <div class="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 px-4 md:px-8 lg:px-10 mt-8">
                {#each beranda.fasilitas as fas}
                    <!-- Fasilitas -->
                    <div class="card bg-white rounded-2xl shadow-lg p-4 sm:p-5 md:p-6 text-end flex flex-col flex-1">
                        <div class="mb-2 w-14 h-14 md:w-16 md:h-16 border-2 border-primary-blue rounded-full flex items-center justify-center border-opacity-25 ml-auto">
                            <img src="{env.PUBLIC_IMAGE_URL}/{fas.gambar}" alt={fas.nama} class="w-6 md:w-8 h-6 md:h-8">
                        </div>
                        <h4 class="text-primary-blue text-md sm:text-lg md:text-xl font-semibold">{fas.nama}</h4>
                        <h6 class="font-poppins text-sm sm:text-base md:text-lg font-medium flex-grow">
                            {fas.deskripsi}
                        </h6>
                    </div>
                {/each}
            </div>            
        </div>
    </div>    
    <div class="bg-neutral-baby-blue flex flex-col md:flex-row items-center px-6 md:px-16 lg:px-20 py-12">
        <!-- Bagian Teks -->
        <div class="py-4 md:py-20 max-w-full md:max-w-[50%] text-center md:text-left px-2 pb-8 md:pb-0">
            <h1 class="font-montserrat text-primary-blue font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl py-3">
                {beranda.galeri_judul}
            </h1>
            <p class="font-poppins text-sm sm:text-base md:text-lg lg:text-lg font-medium text-primary-blue my-4">
                {beranda.galeri_text}
            </p>
            <button class="flex items-center justify-center gap-2 text-bright-white bg-primary-blue mt-6 rounded-3xl px-6 py-2 font-medium font-poppins hover:bg-opacity-80">
                <a href="/member/galeri">Lihat Selengkapnya</a>
                <Icon icon="formkit:arrowright" width="20" height="14" />
            </button>
        </div>
    
        <!-- Bagian Gambar -->
        <div class="flex gap-4 md:gap-6">
            <div class="flex flex-col gap-4 md:gap-6">
                <img src="{env.PUBLIC_IMAGE_URL}/{beranda.galeri_foto1}" alt="Gallery" class="w-full md:w-[400px] h-auto md:h-[344px] rounded-xl object-cover">
                <img src="{env.PUBLIC_IMAGE_URL}/{beranda.galeri_foto2}" alt="Gallery" class="w-full md:w-[400px] h-auto md:h-[224px] rounded-xl object-cover">
            </div>
            <div class="flex flex-col gap-4 md:gap-6">
                <img src="{env.PUBLIC_IMAGE_URL}/{beranda.galeri_foto3}" alt="Gallery" class="w-full md:w-[292px] h-auto md:h-[280px] rounded-xl object-cover">
                <img src="{env.PUBLIC_IMAGE_URL}/{beranda.galeri_foto4}" alt="Gallery" class="w-full md:w-[292px] h-auto md:h-[288px] rounded-xl object-cover self-start">
            </div>
        </div>
    </div>    
    <div class="bg-neutral-baby-blue pb-20 px-6 md:pt-0 pt-4">
        <h1 class="font-montserrat text-primary-blue text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8">
            Informasi Seputar Layanan
        </h1>
    
        <div id="accordion-flush" class="max-w-[60%] mx-auto">
            {#each faqs as faq, index}
                <h2 id={"accordion-flush-heading-" + index}>
                    <button type="button" class="grid grid-cols-9 gap-4 items-center text-left w-full py-6 font-medium text-gray-900"
                        on:click={() => toggleFAQ(index)}>
                        <div class="col-span-8">
                            <span class="font-poppins font-medium text-left text-sm sm:text-base md:text-lg lg:text-xl text-primary-blue">
                                {faq.question}
                            </span>
                        </div>
                        <div class="col-span-1">
                            <Icon icon={faq.isOpen ? "zondicons:minus-outline" : "zondicons:add-outline"} class="text-black transition-transform duration-300 w-[16px] h-[16px] sm:w-[20px] sm:h-[20px] md:w-[26px] md:h-[26px] lg:w-[32px] lg:h-[32px] text-right" />
                        </div>
                    </button>
                </h2>
                <div id={"accordion-flush-body-" + index} class={faq.isOpen ? "block" : "hidden"} aria-labelledby={"accordion-flush-heading-" + index}>
                    <div class="font-poppins text-xs md:text-base text-primary-blue">
                        {faq.answer}
                    </div>
                </div>
            {/each}
        </div>
    </div>
</div>