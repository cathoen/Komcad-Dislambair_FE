<script lang="ts">
    import { onMount, onDestroy } from "svelte";
    import Icon from "@iconify/svelte";
	import { browser } from "$app/environment";
    export let profile;
    export let nama;
    export let title;

    let isMobile = false;
    let isOpen = false;

    function checkScreenSize() {
        if(browser) isMobile = window.innerWidth < 1024;
    }

    onMount(() => {
        if(browser) {
            checkScreenSize();
            window.addEventListener("resize", checkScreenSize);
        }
    });

    onDestroy(() => {
        if(browser) {
            window.removeEventListener("resize", checkScreenSize);
        }
    });

    function toggleSidebar() {
        isOpen = !isOpen;
    }
</script>

<nav class="fixed top-0 left-0 w-full flex justify-between items-center py-4 px-6 md:px-8 bg-[#FEFEFE] shadow-md z-40 flex-wrap 
            lg:pl-[332px]">
    
    <button class="lg:hidden p-2 rounded-md pr-4"
        class:bg-primary-blue={isOpen}
        class:text-bright-white={isOpen}
        class:bg-bright-white={!isOpen}
        class:text-primary-blue={!isOpen}
        on:click={toggleSidebar}>
        <Icon icon="mdi:menu" width="32" height="32" />
    </button>

    <h6 class="font-poppins font-semibold text-xl md:text-3xl text-[#212529]">{title}</h6>

    <div class="flex items-center gap-4 md:gap-8 border border-background-blue rounded-md p-2">
        <p class="font-poppins font-medium text-lg md:text-3xl text-background-blue">{nama}</p>
        <img src="{profile}" alt="Profile" class="w-[30px] h-[30px] md:w-[36px] md:h-[36px] rounded-full">
    </div>
</nav>
