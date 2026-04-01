<script lang="ts">
    import logo from "$lib/assets/logonav.png";
    import Icon from "@iconify/svelte";

    export let profile;
    export let activeMenu;
    let isOpen = false;
</script>

<nav class="fixed top-0 left-0 w-full flex justify-between items-center py-4 px-8 bg-[#151D31] bg-opacity-20 text-white z-50">
    <img src="{logo}" alt="Logo" class="h-8 md:h-10"> 

    <button class="block lg:hidden" on:click={() => isOpen = !isOpen}>
        <Icon icon="ci:hamburger-lg" class="md:w-[40px] md:h-[40px] h-[24px] w-[24px]"  style="color: #fff" />
    </button>

    <ul class="hidden lg:flex space-x-8 text-lg pr-28 items-center">
        <li><a href="/member" class="hover:underline font-semibold font-inter"
            class:underline={activeMenu === "Beranda"}>Beranda</a></li>
        <li><a href="/member/kelas" class="hover:underline font-semibold font-inter"
            class:underline={activeMenu === "Kelas"}>Kelas</a></li>
        <li><a href="/member/acara" class="hover:underline font-semibold font-inter"
            class:underline={activeMenu === "Acara"}>Acara</a></li>
        <li><a href="/member/galeri" class="hover:underline font-semibold font-inter"
            class:underline={activeMenu === "Galeri"}>Galeri</a></li>
        <li><a href="/member/mitra" class="hover:underline font-semibold font-inter"
            class:underline={activeMenu === "Mitra"}>Mitra</a></li>
        <li><a href="/member/afiliasi" class="hover:underline font-semibold font-inter"
            class:underline={activeMenu === "Afiliasi"}>Afiliasi</a></li>
        <li><a href="/member/profile"><img src="{profile}" alt="Profile" class="w-[40px] h-[40px] rounded-full"></a></li>
    </ul>

    {#if isOpen}
    <ul class="absolute top-16 left-0 w-full bg-[#151D31] bg-opacity-90 text-center py-4 flex flex-col space-y-4 lg:hidden transition-all duration-300">
        <li><a href="/member" class="hover:underline font-semibold font-inter" class:underline={activeMenu === "Beranda"}>Beranda</a></li>
        <li><a href="/member/kelas" class="hover:underline font-semibold font-inter" class:underline={activeMenu === "Kelas"}>Kelas</a></li>
        <li><a href="/member/acara" class="hover:underline font-semibold font-inter" class:underline={activeMenu === "Acara"}>Acara</a></li>
        <li><a href="/member/galeri" class="hover:underline font-semibold font-inter" class:underline={activeMenu === "Galeri"}>Galeri</a></li>
        <li><a href="/member/mitra" class="hover:underline font-semibold font-inter" class:underline={activeMenu === "Mitra"}>Mitra</a></li>
        <li><a href="/member/afiliasi" class="hover:underline font-semibold font-inter" class:underline={activeMenu === "Afiliasi"}>Afiliasi</a></li>
        <li><a href="/member/profile" class="hover:underline font-semibold font-inter" class:underline={activeMenu === "Profile"}>Profile</a></li>
    </ul>
    {/if}
</nav>
