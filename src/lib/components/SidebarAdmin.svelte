<script>
    import { onMount, onDestroy } from "svelte";
    import { browser } from "$app/environment";
    import logo from "$lib/assets/logo-sidebar.png";
    import Icon from "@iconify/svelte";

    export let activeMenu;
    export let role;

    let isOpen = false;
    let isMobile = false;

    function checkScreenSize() {
        if (browser) {
            isMobile = window.innerWidth < 1024;
        }
    }

    onMount(() => {
        if (browser) {
            checkScreenSize();
            window.addEventListener("resize", checkScreenSize);
        }
    });

    onDestroy(() => {
        if (browser) {
            window.removeEventListener("resize", checkScreenSize);
        }
    });
</script>

<div class="fixed top-0 left-0 h-screen w-[340px] bg-primary-blue flex flex-col items-center py-10 px-6 z-50
            transition-transform duration-300 lg:translate-x-0"
     class:hidden={!isOpen && isMobile}>

    <div class="mb-6 rounded-full bg-bright-white flex justify-center h-[110px] w-[110px]">
        <img src={logo} alt="Logo" class="w-auto h-auto">
    </div>

    <h6 class="font-poppins font-semibold text-2xl text-accent-light-orange mb-4">Menu Admin</h6>
    <nav class="w-full space-y-2 overflow-auto">
        <a href="/admin/beranda" 
            class="flex items-center px-6 py-3 text-white text-lg font-poppins font-semibold rounded-lg transition duration-300 bg-opacity-25 hover:bg-opacity-25 hover:bg-sidebar"
            class:bg-sidebar={activeMenu === "Beranda"}>
            <Icon icon="ph:house" width="24" height="24" class="mr-3 text-white"/>
            <span>Beranda</span>
        </a>
        <a href="/admin/kelas" 
            class="flex items-center px-6 py-3 text-white text-lg font-poppins font-semibold rounded-lg transition duration-300 bg-opacity-25 hover:bg-opacity-25 hover:bg-sidebar"
            class:bg-sidebar={activeMenu === "Kelas"}>
            <Icon icon="iconoir:graduation-cap" width="24" height="24" class="mr-3 text-white"/>
            <span>Kelas</span>
        </a>
        <a href="/admin/acara" 
            class="flex items-center px-6 py-3 text-white text-lg font-poppins font-semibold rounded-lg transition duration-300 bg-opacity-25 hover:bg-opacity-25 hover:bg-sidebar"
            class:bg-sidebar={activeMenu === "Acara"}>
            <Icon icon="mdi:calendar-outline" width="24" height="24" class="mr-3 text-white"/>
            <span>Acara</span>
        </a>
        <a href="/admin/anggota" 
            class="flex items-center px-6 py-3 text-white text-lg font-poppins font-semibold rounded-lg transition duration-300 bg-opacity-25 hover:bg-opacity-25 hover:bg-sidebar"
            class:bg-sidebar={activeMenu === "Manajemen Anggota"}>
            <Icon icon="fluent:people-team-20-regular"width="24" height="24" class="mr-3 text-white" />
            <span>Manajemen Anggota</span>
        </a>
        <a href="/admin/instruktur" 
            class="flex items-center px-6 py-3 text-white text-lg font-poppins font-semibold rounded-lg transition duration-300 bg-opacity-25 hover:bg-opacity-25 hover:bg-sidebar"
            class:bg-sidebar={activeMenu === "Manajemen Instruktur"}>
            <Icon icon="icon-park-outline:diving-suit" width="24" height="24" class="mr-3 text-white" />
            <span>Manajemen Instruktur</span>
        </a>
        <a href="/admin/mitra" 
            class="flex items-center px-6 py-3 text-white text-lg font-poppins font-semibold rounded-lg transition duration-300 bg-opacity-25 hover:bg-opacity-25 hover:bg-sidebar"
            class:bg-sidebar={activeMenu === "Manajemen Mitra"}>
            <Icon icon="ph:handshake" width="24" height="24" class="mr-3 text-white" />
            <span>Manajemen Mitra</span>
        </a>
        <a href="/admin/dive-spot" 
            class="flex items-center px-6 py-3 text-white text-lg font-poppins font-semibold rounded-lg transition duration-300 bg-opacity-25 hover:bg-opacity-25 hover:bg-sidebar"
            class:bg-sidebar={activeMenu === "Manajemen Dive Spot"}>
            <Icon icon="streamline:beach" width="24" height="24" class="mr-3 text-white" />
            <span>Manajemen Dive Spot</span>
        </a>
        <a href="/admin/skill" 
            class="flex items-center px-6 py-3 text-white text-lg font-poppins font-semibold rounded-lg transition duration-300 bg-opacity-25 hover:bg-opacity-25 hover:bg-sidebar"
            class:bg-sidebar={activeMenu === "Manajemen Data Skill"}>
            <Icon icon="hugeicons:idea-01" width="24" height="24" class="mr-3 text-white" />
            <span>Manajemen Data Skill</span>
        </a>
        <a href="/admin/gallery" 
            class="flex items-center px-6 py-3 text-white text-lg font-poppins font-semibold rounded-lg transition duration-300 bg-opacity-25 hover:bg-opacity-25 hover:bg-sidebar"
            class:bg-sidebar={activeMenu === "Gallery"}>
            <Icon icon="solar:gallery-linear"  width="24" height="24" class="mr-3 text-white" />
            <span>Gallery</span>
        </a>
        {#if role === 'Super Admin'}
            <a href="/admin/admin" 
                class="flex items-center px-6 py-3 text-white text-lg font-poppins font-semibold rounded-lg transition duration-300 bg-opacity-25 hover:bg-opacity-25 hover:bg-sidebar"
                class:bg-sidebar={activeMenu === "Manajemen Admin"}>
                <Icon icon="mdi:account-cog-outline" width="24" height="24" class="mr-3 text-white" />
                <span>Manajemen Admin</span>
            </a>
        {/if}
        <a href="/logout" rel="external"
            class="flex items-center px-6 py-3 text-white text-xl font-poppins font-semibold rounded-lg transition duration-300 bg-opacity-25 hover:bg-opacity-25 hover:bg-sidebar"
            class:bg-sidebar={activeMenu === "Logout"}>
            <Icon icon="material-symbols:logout-rounded" width="24" height="24" class="mr-3 text-white" />
            <span>Logout</span>
        </a>
    </nav>
</div>

<button class="lg:hidden fixed top-4 left-4 p-2 rounded-md z-50 md:mt-0 mt-1"
        class:bg-primary-blue={isOpen}
        class:text-bright-white={isOpen}
        class:bg-bright-white={!isOpen}
        class:text-primary-blue={!isOpen}
        on:click={() => isOpen = !isOpen}>
    <Icon icon="mdi:menu" class="md:w-[32px] md:h-[32px] h-[20px] w-[20px]" />
</button>
