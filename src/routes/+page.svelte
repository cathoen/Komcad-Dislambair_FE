<script lang="ts">
	import Navbar from "$lib/components/Navbar.svelte";
    import logo from "$lib/assets/logo-dislambair.png";
    import homephoto from "$lib/assets/foto-home.png";
    import homebg from "$lib/assets/bg1.png";

    // dummy data
    import dummyphoto from "$lib/assets/dummy-photo.png";
    import dummyicon from "$lib/assets/dummyicon.png";

    import Icon from '@iconify/svelte';

    const data = $props();
    let beranda = 
    {
        background: homebg,
        headline: "SURABAYA DIVING COMMUNITY",
        tagline: "Diving Experience You'll Never Forget"
    };

    let about = 
    {
        judul: "Mengenal Kami Lebih Dekat",
        deskripsi: "Komcad Dislambair (Komando Pengamanan Laut dan Wilayah Perairan) adalah bagian integral dari upaya negara untuk menjaga keamanan dan kedaulatan perairan Indonesia. Dengan keberadaan yang tersebar di berbagai wilayah pesisir, kami bekerja tanpa henti untuk memastikan keselamatan laut Indonesia, melindungi sumber daya alam, serta mendukung upaya pencegahan dan penanggulangan ancaman yang mungkin terjadi. Komcad Dislambair (Komando Pengamanan Laut dan Wilayah Perairan) adalah bagian integral dari upaya negara untuk menjaga keamanan dan kedaulatan perairan Indonesia. Dengan keberadaan yang tersebar di berbagai wilayah pesisir, kami bekerja tanpa henti untuk memastikan keselamatan laut Indonesia, melindungi sumber daya alam, serta mendukung upaya pencegahan dan penanggulangan ancaman yang mungkin terjadi.",
        logo: logo
    };


    let kelas = [
        { id: 1, title: "Kelas 1", photo: dummyphoto, tempat: "Pantai", location: "Jakarta"},
        { id: 2, title: "Kelas 2", photo: dummyphoto, tempat: "Pantai", location: "Bandung"},
        { id: 3, title: "Kelas 3", photo: dummyphoto, tempat: "Pantai", location: "Surabaya"},
        { id: 4, title: "Kelas 4", photo: dummyphoto, tempat: "Pantai", location: "Bali"},
    ];

    let acara = [
        { id: 1, title: "Acara 1", photo: dummyphoto, tempat: "Pantai", location: "Jakarta"},
        { id: 2, title: "Acara 2", photo: dummyphoto, tempat: "Pantai", location: "Bandung"},
        { id: 3, title: "Acara 3", photo: dummyphoto, tempat: "Pantai", location: "Surabaya"},
        { id: 4, title: "Acara 4", photo: dummyphoto, tempat: "Pantai", location: "Bali"},
    ];

    let fasilitas = [
        { id: 1, icon: dummyicon, title: "Instruktur Berpengalaman", deskripsi: "Lorem ipsum dolor sit amet, adipiscing elit, sed do eiusmod tempor incididunt." },
        { id: 2, icon: dummyicon, title: "Fasilitas Lengkap", deskripsi: "Lorem ipsum dolor sit amet, adipiscing elit, sed do eiusmod tempor incididunt." },
        { id: 3, icon: dummyicon, title: "Keamanan Terjamin", deskripsi: "Lorem ipsum dolor sit amet, adipiscing elit, sed do eiusmod tempor incididunt." },
        { id: 4, icon: dummyicon, title: "Dukungan 24/7", deskripsi: "Lorem ipsum dolor sit amet, adipiscing elit, sed do eiusmod tempor incididunt." },
    ];

    let galeri = {
        judul: "Temukan Keindahan di Bawah Permukaan",
        deskripsi: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        foto1 : homephoto,
        foto2 : homephoto,
        foto3 : homephoto, 
        foto4 : homephoto
    };

    let faqs = $state([
        {
            question: "Apakah saya perlu pengalaman sebelumnya untuk mencoba diving?",
            answer: "Tidak perlu! Kami menawarkan kursus diving untuk pemula dengan instruktur berpengalaman."
        },
        {
            question: "Apakah diving aman?",
            answer: "Ya! Kami menyediakan peralatan berkualitas tinggi dan instruktur bersertifikat untuk keamanan Anda."
        },
        {
            question: "Apa saja layanan yang ditawarkan?",
            answer: "Kami menawarkan kursus diving, perjalanan menyelam, penyewaan peralatan, dan layanan diving profesional lainnya."
        },
        {
            question: "Bagaimana cara bergabung dengan komunitas diving?",
            answer: "Ikuti langkah-langkah di bawah ini untuk bergabung dengan komunitas diving kami: Daftar, bergabung dengan grup, dan mulai berbagi pengalaman diving bersama teman-teman Anda!"
        }
    ]);

    function toggle(index) {
        faqs = faqs.map((faq, i) => ({
            ...faq,
            isOpen: i === index ? !faq.isOpen : faq.isOpen
        }));
    }

</script>

<div>
    <Navbar activeMenu="Beranda" />

    <!-- <div class="relative h-screen flex items-center justify-center overflow-hidden bg-cover bg-center bg-[url('/path-to-image.jpg')]"> -->
    <div class="relative h-screen flex items-center justify-center overflow-hidden bg-cover bg-center" style="background-image: url({beranda.background});">
        <div class="absolute inset-0 bg-black opacity-40"></div>
    
        <div class="relative items-center justify-center px-4 max-w-[80%] sm:max-w-[60%] md:max-w-[50%]">
            <h1 class="text-6xl sm:text-8xl md:text-[112px] leading-tight text-white font-museo mb-4 break-words text-left">
                {beranda.headline}
            </h1>
            <h3 class="py-4 font-murecho text-white text-xl sm:text-2xl md:text-[36px] font-medium">
                {beranda.tagline}
            </h3>
        </div>
    </div>    

    <!-- About -->
    <div class="grid bg-neutral-baby-blue px-6 md:px-16 py-12">
        <div class="flex flex-col md:flex-row items-center gap-6">
            <div class="text-center md:text-left">
                <h1 class="font-montserrat text-[40px] md:text-[60px] font-bold text-center">{about.judul}</h1>
                <p class="font-poppins font-medium mt-4 md:px-16 text-sm md:text-base text-center">
                    {about.deskripsi}
                </p>
            </div>
            <img src="{about.logo}" alt="Logo" class="w-[300px] md:w-[460px] h-auto">
        </div>
    </div>

    <!-- Visi & Misi -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 bg-home-bg-2 py-12 px-6 md:px-32 text-white">
        <div class="text-center px-8">
            <h5 class="p-2 subjudulformal">Visi</h5>
            <p class="text-sm md:text-lg font-poppins font-medium">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        </div>
        <div class="text-center px-8">
            <h5 class="p-2 subjudulformal">Misi</h5>
            <p class="text-sm md:text-lg font-poppins font-medium">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        </div>
    </div>

    <div class="bg-neutral-baby-blue px-6 md:px-16 lg:px-40">

        <!-- Kelas -->
        <div class="pb-12">
            <h2 class="font-montserrat text-primary-blue text-3xl sm:text-4xl md:text-[60px] font-bold py-6 sm:py-12 sm:text-start text-center">Kelas yang Populer</h2>
            <div class="place-items-center">
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 place-items-center pb-6">
                    {#each kelas as kls}
                        <!-- Card -->
                        <div class="flex flex-col card rounded-2xl shadow-lg bg-white w-full max-w-[372px]">
                            <img src="{kls.photo}" alt="DummyPhoto1" class="w-full h-[320px] object-cover rounded-2xl">
                            <div class="py-4 px-6">
                                <h5 class="text-primary-blue subjudulformal">{kls.title}</h5>
                                <p class="font-poppins text-[12px] mb-4">{kls.location}, {kls.tempat}</p>
                            </div>
                            <a href="/login" class="p-4 font-poppins font-medium text-[18px] text-center text-accent-light-orange underline mt-auto">Pesan Sekarang</a>
                        </div>
                    {/each}
                </div>
                <a href="/kelas">
                    <button class="flex items-center text-bright-white bg-primary-blue mx-auto mt-4 rounded-3xl px-6 py-2 font-medium font-poppins hover:bg-opacity-80 transition-all duration-300">
                        Lihat Selengkapnya
                        <Icon icon="formkit:arrowright" width="30" height="14" />
                    </button>
                </a>
            </div>
        </div>

        <!-- Acara -->
        <div class="pb-12">
            <h2 class="font-montserrat text-primary-blue text-3xl sm:text-4xl md:text-[60px] font-bold py-6 sm:py-12 sm:text-start text-center">Acara</h2>
            <div class="place-items-center">
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 place-items-center pb-6">
                    {#each acara as acr}
                        <!-- Card -->
                        <div class="flex flex-col card rounded-2xl shadow-lg bg-white w-full max-w-[372px]">
                            <img src="{acr.photo}" alt="DummyPhoto1" class="w-full h-[320px] object-cover rounded-2xl">
                            <div class="py-4 px-6">
                                <h5 class="text-primary-blue subjudulformal">{acr.title}</h5>
                                <p class="font-poppins text-[12px] mb-4">{acr.location}, {acr.tempat}</p>
                            </div>
                            <a href="/login" class="p-4 font-poppins font-medium text-[18px] text-center text-accent-light-orange underline mt-auto">Pesan Sekarang</a>
                        </div>
                    {/each}
                </div>
                <a href="/acara">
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
        <img src="{homephoto}" alt="Home" class="w-full sm:w-full md:w-3/4 sm:items-center lg:items-center lg:w-[600px] h-auto rounded-xl md:px-0 lg:px-16 mx-auto md:mx-0">
    
        <!-- Konten -->
        <div class="text-center md:text-center lg:text-left w-full mt-6 md:mt-8 lg:mt-0">
            <h1 class="font-montserrat text-bright-white text-2xl sm:text-3xl md:text-4xl font-bold px-4 lg:pl-14 border-b-2 border-b-white pb-6">
                Fasilitas Terbaik, Petualangan Maksimal!
            </h1>

            <div class="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 px-4 md:px-8 lg:px-10 mt-8">
                {#each fasilitas as fas}
                    <!-- Fasilitas -->
                    <div class="card bg-white rounded-2xl shadow-lg p-4 sm:p-5 md:p-6 text-end flex flex-col flex-1">
                        <div class="mb-2 w-14 h-14 md:w-16 md:h-16 border-2 border-primary-blue rounded-full flex items-center justify-center border-opacity-25 ml-auto">
                            <img src={fas.icon} alt={fas.title} class="w-6 md:w-8 h-6 md:h-8">
                        </div>
                        <h4 class="text-primary-blue text-md sm:text-lg md:text-xl font-semibold">{fas.title}</h4>
                        <h6 class="font-poppins text-sm sm:text-base md:text-lg font-medium flex-grow">
                            {fas.deskripsi}
                        </h6>
                    </div>
                {/each}
            </div>            
        </div>
    </div>    
    <div class="bg-neutral-baby-blue flex flex-col md:flex-row items-center px-6 md:px-16 lg:px-20 py-8">
        <!-- Bagian Teks -->
        <div class="py-10 md:py-20 max-w-full md:max-w-[50%] text-center md:text-left px-2">
            <h1 class="font-montserrat text-primary-blue font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl py-3">
                {galeri.judul}
            </h1>
            <p class="font-poppins text-base sm:text-lg md:text-[18px] font-medium text-primary-blue my-4">
                {galeri.deskripsi}
            </p>
            <button class="flex items-center justify-center gap-2 text-bright-white bg-primary-blue mt-6 rounded-3xl px-6 py-2 font-medium font-poppins hover:bg-opacity-80">
                <a href="/galeri">Lihat Selengkapnya</a>
                <Icon icon="formkit:arrowright" width="20" height="14" />
            </button>
        </div>
    
        <!-- Bagian Gambar -->
        <div class="grid grid-cols-2 gap-4 md:gap-6 py-4">
            <div class="flex flex-col gap-4 md:gap-6">
                <img src="{galeri.foto1}" alt="Home" class="w-full md:w-[400px] h-auto md:h-[344px] rounded-xl object-cover">
                <img src="{galeri.foto2}" alt="Home" class="w-full md:w-[400px] h-auto md:h-[224px] rounded-xl object-cover">
            </div>
            <div class="flex flex-col gap-4 md:gap-6">
                <img src="{galeri.foto3}" alt="Home" class="w-full md:w-[292px] h-auto md:h-[280px] rounded-xl object-cover">
                <img src="{galeri.foto4}" alt="Home" class="w-full md:w-[292px] h-auto md:h-[288px] rounded-xl object-cover self-start">
            </div>
        </div>
    </div>    
    <div class="bg-neutral-baby-blue pb-20 px-6">
        <h1 class="font-montserrat text-primary-blue text-[48px] font-bold text-center mb-8">
            Informasi Seputar Layanan
        </h1>
    
        <div id="accordion-flush" class="max-w-[60%] mx-auto">
            {#each faqs as faq, index}
                <h2 id={"accordion-flush-heading-" + index}>
                    <button type="button" class="flex items-center justify-between w-full py-6 font-medium text-gray-900 gap-3"
                        on:click={() => toggle(index)}>
                        <span class="font-poppins font-medium text-[20px] text-primary-blue">
                            {faq.question}
                        </span>
                        <Icon icon={faq.isOpen ? "zondicons:minus-outline" : "zondicons:add-outline"} width="32" height="32" class="text-black transition-transform duration-300" />
                    </button>
                </h2>
                <div id={"accordion-flush-body-" + index} class={faq.isOpen ? "block" : "hidden"} aria-labelledby={"accordion-flush-heading-" + index}>
                    <div class="font-poppins text-[16px] text-primary-blue">
                        {faq.answer}
                    </div>
                </div>
            {/each}
        </div>
    </div>
</div>