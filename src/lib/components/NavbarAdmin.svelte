<script lang="ts">
    export let profile;
    export let nama;
    export let title;
</script>

<nav class="fixed top-0 left-0 w-full flex justify-between items-center py-4 px-6 lg:pl-[372px] bg-[#FEFEFE] shadow-md z-40 transition-all duration-300 
            pl-[72px]">

    <h6 class="font-poppins font-semibold text-sm md:text-xl lg:text-3xl text-[#212529]">{title}</h6>

    <div class="flex items-center gap-1 md:gap-2 lg:gap-4 border-background-blue border rounded-md p-1 md:p-2 lg:p-2">
        <p class="font-poppins font-medium text-sm md:text-xl lg:text-2xl text-background-blue">Admin {nama}</p>
        <img src="{profile}" alt="Profile" class="w-[36px] h-[36px] rounded-full">
    </div>
</nav>
