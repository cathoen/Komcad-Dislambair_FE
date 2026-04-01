<script lang="ts">
    import Navbar from "$lib/components/NavbarLogin.svelte";
    import dummyphoto from "$lib/assets/dummy-photo.png";
    import Icon from '@iconify/svelte';

    let id = 1;

    const data = $props();

    let dataa = [
        {
            id: 1,
            title: "Open Water",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
            location: "Bali",
            place: "Nusa Beach",
            price: "500000",
            photo: dummyphoto
        },
        {
            id: 2,
            title: "Advanced Open Water",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
            location: "Bali",
            place: "Nusa Beach",
            price: "500000",
            photo: dummyphoto
        },
        {
            id: 3,
            title: "Master Buoyancy",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
            location: "Bali",
            place: "Nusa Beach",
            price: "500000",
            photo: dummyphoto
        }
    ]
</script>

<div>
    <Navbar profile={dummyphoto} {id} />

    <div class="bg-primary-blue pt-36 px-36 pb-4">
        <div class="w-2/3 p-8">
            <h1 class="text-6xl leading-tight font-bold text-white font-montserrat mb-4">
                Embrace the Adventure <br> Master the Skills
            </h1>
            <p class="font-poppins text-white text-sm mt-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque optio tempora beatae temporibus laborum ad illum. Porro doloremque sequi iure quia aperiam velit autem modi, voluptatem pariatur accusamus veniam id!</p>
        </div>
    </div>
    <div class="bg-bright-white px-36 pb-10 pt-2">
        <!-- Search, Filter -->
        <div class="flex gap-4 my-6">
            <input type="text" name="search" id="search" placeholder="Cari transaksi" class="py-2 px-4 bg-transparent border-[#017CA3] border rounded-md text-roboto text-16px text-[#017CA3] placeholder:text-roboto placeholder:text-16px placeholder:text-[#017CA3] placeholder:opacity-50">
            <button type="button" name="filter" id="filter" class="py-2 pl-4 pr-16 bg-transparent border-[#017CA3] border rounded-md text-roboto text-16px text-[#017CA3] text-opacity-50 flex items-center"><Icon icon="famicons:filter" width="18" height="18"  style="color: #017CA3" class="mr-2" />Filter</button>
        </div>

        <div class="grid grid-cols-4 gap-4">
            {#each dataa as item (item.id)}
                <div class="flex flex-col card rounded-2xl shadow-lg bg-white w-full max-w-[372px] mb-4">
                    <img src="{item.photo}" alt="Foto" class="w-full h-[320px] object-cover rounded-2xl">
                    <div class="py-4 px-6">
                        <h5 class="text-primary-blue subjudulformal">{item.title}</h5>
                        <p class="font-poppins text-[12px] mb-4">{item.location}, {item.place}</p>
                    </div>
                    <a href={`/${id}/kelas/${item.id}`} class="p-4 font-poppins font-medium text-[18px] text-center text-accent-light-orange underline mt-auto">Pesan Sekarang</a>
                </div>
            {/each}
        </div>
    </div>
</div>