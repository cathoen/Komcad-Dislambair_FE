<script>
    import { onMount, onDestroy } from "svelte";
    import { browser } from "$app/environment";
    import logo from "$lib/assets/logo-sidebar.png";
    import Icon from "@iconify/svelte";

    export let activeMenu;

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

<div class="fixed top-0 left-0 h-screen w-[300px] bg-primary-blue flex flex-col items-center py-10 px-6 z-50
            transition-transform duration-300 lg:translate-x-0"
     class:hidden={!isOpen && isMobile}>

    <div class="mb-6 rounded-full bg-bright-white flex justify-center h-[110px] w-[110px]">
        <img src={logo} alt="Logo" class="w-auto h-auto">
    </div>

    <h6 class="font-poppins font-semibold text-2xl text-accent-light-orange mb-4">Menu Instruktur</h6>
    <nav class="w-full space-y-2">
        <a href="/instruktur/kelas" 
            class="flex items-center px-6 py-3 text-white text-xl font-poppins font-semibold rounded-lg transition duration-300 bg-opacity-25 hover:bg-opacity-25 hover:bg-sidebar"
            class:bg-sidebar={activeMenu === "Kelas"}>
            <Icon icon="iconoir:graduation-cap" width="24" height="24" class="mr-3 text-white"/>
            <span>Kelas</span>
        </a>
        <a href="/instruktur/acara" 
            class="flex items-center px-6 py-3 text-white text-xl font-poppins font-semibold rounded-lg transition duration-300 bg-opacity-25 hover:bg-opacity-25 hover:bg-sidebar"
            class:bg-sidebar={activeMenu === "Acara"}>
            <Icon icon="mdi:calendar-outline" width="24" height="24" class="mr-3 text-white"/>
            <span>Acara</span>
        </a>
        <a href="/instruktur/profile" 
            class="flex items-center px-6 py-3 text-white text-xl font-poppins font-semibold rounded-lg transition duration-300 bg-opacity-25 hover:bg-opacity-25 hover:bg-sidebar"
            class:bg-sidebar={activeMenu === "Profile"}>
            <Icon icon="iconamoon:profile-light" width="24" height="24" class="mr-3 text-white"/>
            <span>Profile</span>
        </a>
        <a href="/logout" rel="external"
            class="flex items-center px-6 py-3 text-white text-xl font-poppins font-semibold rounded-lg transition duration-300 bg-opacity-25 hover:bg-opacity-25 hover:bg-sidebar"
            class:bg-sidebar={activeMenu === "Logout"}>
            <Icon icon="material-symbols:logout-rounded" width="24" height="24" class="mr-3 text-white" />
            <span>Logout</span>
        </a>
    </nav>
</div>

<button class="lg:hidden fixed top-4 left-4 p-2 rounded-md z-50 pr-4"
        class:bg-primary-blue={isOpen}
        class:text-bright-white={isOpen}
        class:bg-bright-white={!isOpen}
        class:text-primary-blue={!isOpen}
        on:click={() => isOpen = !isOpen}>
    <Icon icon="mdi:menu" width="32" height="32" />
</button>
