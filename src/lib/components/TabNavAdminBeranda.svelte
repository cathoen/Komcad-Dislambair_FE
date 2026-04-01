<script>
    export let activeTab; 
    import Icon from "@iconify/svelte";
</script>

<div class="w-full max-w-screen bg-bright-white rounded-md flex flex-wrap lg:flex-nowrap justify-center py-1 gap-2 
            overflow-x-auto whitespace-nowrap px-2 lg:px-0">
    <a href="/admin/beranda" class="font-poppins font-bold text-sm lg:text-xl px-4 lg:px-6 py-2 rounded-md hover:bg-background-blue hover:text-bright-white border-2 border-background-blue flex items-center flex-shrink-0"
        class:bg-background-blue={activeTab === "Beranda"} 
        class:text-bright-white={activeTab === "Beranda"}
        class:bg-bright-white={activeTab !== "Beranda"}
        class:text-background-blue={activeTab !== "Beranda"}>
        <Icon icon="ph:house" width="18" height="18" class="mr-1"/>Beranda
    </a>
    <a href="/admin/beranda-about" class="font-poppins font-bold text-sm lg:text-xl px-4 lg:px-6 py-2 rounded-md hover:bg-background-blue hover:text-bright-white border-2 border-background-blue flex items-center flex-shrink-0"
        class:bg-background-blue={activeTab === "Tentang Kami"} 
        class:text-bright-white={activeTab === "Tentang Kami"}
        class:bg-bright-white={activeTab !== "Tentang Kami"}
        class:text-background-blue={activeTab !== "Tentang Kami"}>
        <Icon icon="mingcute:information-line" width="20" height="20" class="mr-1" />Tentang Kami
    </a>
    <a href="/admin/beranda-kelas" class="font-poppins font-bold text-sm lg:text-xl px-4 lg:px-10 py-2 rounded-md hover:bg-background-blue hover:text-bright-white border-2 border-background-blue flex items-center flex-shrink-0"
        class:bg-background-blue={activeTab === "Kelas"} 
        class:text-bright-white={activeTab === "Kelas"}
        class:bg-bright-white={activeTab !== "Kelas"}
        class:text-background-blue={activeTab !== "Kelas"}>
        <Icon icon="iconoir:graduation-cap" width="20" height="20" class="mr-1"/>Kelas
    </a>
    <a href="/admin/beranda-acara" class="font-poppins font-bold text-sm lg:text-xl px-4 lg:px-10 py-2 rounded-md hover:bg-background-blue hover:text-bright-white border-2 border-background-blue flex items-center flex-shrink-0"
        class:bg-background-blue={activeTab === "Acara"} 
        class:text-bright-white={activeTab === "Acara"}
        class:bg-bright-white={activeTab !== "Acara"}
        class:text-background-blue={activeTab !== "Acara"}>
        <Icon icon="mdi:calendar-outline" width="20" height="20" class="mr-1"/>Acara
    </a>
    <a href="/admin/beranda-fasilitas" class="font-poppins font-bold text-sm lg:text-xl px-4 lg:px-10 py-2 rounded-md hover:bg-background-blue hover:text-bright-white border-2 border-background-blue flex items-center flex-shrink-0"
        class:bg-background-blue={activeTab === "Fasilitas"} 
        class:text-bright-white={activeTab === "Fasilitas"}
        class:bg-bright-white={activeTab !== "Fasilitas"}
        class:text-background-blue={activeTab !== "Fasilitas"}>
        <Icon icon="tabler:scuba-mask" width="18" height="18" class="mr-1" />Fasilitas
    </a>
    <a href="/admin/beranda-galeri" class="font-poppins font-bold text-sm lg:text-xl px-4 lg:px-8 py-2 rounded-md hover:bg-background-blue hover:text-bright-white border-2 border-background-blue flex items-center flex-shrink-0"
        class:bg-background-blue={activeTab === "Galeri"} 
        class:text-bright-white={activeTab === "Galeri"}
        class:bg-bright-white={activeTab !== "Galeri"}
        class:text-background-blue={activeTab !== "Galeri"}>
        <Icon icon="fa6-solid:image" width="18" height="18" class="mr-1" />Galeri
    </a>
    <a href="/admin/beranda-faq" class="font-poppins font-bold text-sm lg:text-xl px-4 md:px-10 py-2 rounded-md hover:bg-background-blue hover:text-bright-white border-2 border-background-blue flex items-center flex-shrink-0"
        class:bg-background-blue={activeTab === "FAQ"} 
        class:text-bright-white={activeTab === "FAQ"}
        class:bg-bright-white={activeTab !== "FAQ"}
        class:text-background-blue={activeTab !== "FAQ"}>
        <Icon icon="wpf:faq" width="20" height="20" class="mr-1" />FAQ
    </a>
</div>
