<script lang="ts">
	import Navbar from "$lib/components/Navbar.svelte";
    import dummyphoto from "$lib/assets/dummyphoto.png";

    import Icon from '@iconify/svelte';

    
    import { page } from '$app/stores';
    import { derived } from 'svelte/store';

    const data = $props();

    let dataa = [
        {
            id: "1",
            title: "Open Water",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
            location: "Bali",
            place: "Nusa Beach",
            price: "1.500.000",
            photo: dummyphoto
        },
        {
            id: "2",
            title: "Advanced Open Water",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
            location: "Bali",
            place: "Nusa Beach",
            price: "1.500.000",
            photo: dummyphoto
        },
        {
            id: "3",
            title: "Master Buoyancy",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
            location: "Bali",
            place: "Nusa Beach",
            price: "1.500.000",
            photo: dummyphoto
        }
    ];

    const selectedClass = derived(page, ($page) => {
        return dataa.find(item => item.id === $page.params.id);
    });
</script>

<div>
    <Navbar />

    <div class="bg-primary-blue min-h-screen pt-28 px-36 pb-12 flex flex-col items-center">
        {#if $selectedClass}
            <img src="{$selectedClass.photo}" alt="{$selectedClass.title}" class="h-[568px] w-[1296px] object-cover rounded-xl">
        
            <div class="grid grid-cols-12 mt-10 gap-4 mb-5 w-full px-12">
                <div class="col-span-9">
                    <h1 class="font-poppins text-2xl text-white font-semibold">{$selectedClass.title}</h1>
                    <p class="font-poppins font-normal text-sm text-white mt-2">{$selectedClass.description}</p>
                </div>
                <div class="col-span-3 place-items-end">
                    <p class="font-poppins font-semibold text-bright-white text-4xl">{$selectedClass.price},00 IDR</p>
                    <button class="text-center mt-2 flex bg-orange-500 text-white font-poppins text-2xl px-14 py-1 rounded-md hover:bg-orange-600">
                        Daftar
                    </button>
                </div>
            </div>
        {/if}
    </div>
    <div class="bg-bright-white px-36 py-12">
        <h1 class="text-2xl font-semibold text-primary-blue mb-10">Yang akan Kamu Dapatkan</h1>
        <div class="grid grid-cols-2">
            <div class="flex items-center mb-4">
                <Icon icon="ion:boat-outline" width="48" height="48" />
                <p class="font-museo text-lg text-black font-semibold ml-10">Peralatan Selam</p>
            </div>
            <div class="flex items-center mb-4">
                <Icon icon="ion:boat-outline" width="48" height="48" />
                <p class="font-museo text-lg text-black font-semibold ml-10">Peralatan Selam</p>
            </div>
            <div class="flex items-center mb-4">
                <Icon icon="ion:boat-outline" width="48" height="48" />
                <p class="font-museo text-lg text-black font-semibold ml-10">Peralatan Selam</p>
            </div>
            <div class="flex items-center mb-4">
                <Icon icon="ion:boat-outline" width="48" height="48" />
                <p class="font-museo text-lg text-black font-semibold ml-10">Peralatan Selam</p>
            </div>
            <div class="flex items-center mb-4">
                <Icon icon="ion:boat-outline" width="48" height="48" />
                <p class="font-museo text-lg text-black font-semibold ml-10">Peralatan Selam</p>
            </div>
        </div>
    </div>
    <div class="bg-primary-blue px-48 py-12">
        <h1 class="font-poppins font-semibold text-2xl text-neutral-baby-blue">Jadwal Kegiatan</h1>
        <div class="p-2">
            <h4 class="font-poppins text-2xl text-neutral-baby-blue">Sabtu</h4>
            <!-- Table -->
        </div>
    </div>
    <div class="bg-bright-white px-36 py-12">
        <h1 class="text-2xl font-semibold text-primary-blue mb-6">Ketentuan Sertifikasi</h1>
        <div class="grid grid-cols-3 gap-4">
            <div class="py-4">
                <div class="flex items-center mb-4">
                    <Icon icon="ion:boat-outline" width="48" height="48" />
                    <p class="font-poppins text-lg text-black font-semibold ml-4">Peralatan Selam</p>
                </div>
                <p class="font-poppins text-sm text-black">Telah lulus dan memiliki sertifikasi open water</p>
            </div>
            <div class="py-4">
                <div class="flex items-center mb-4">
                    <Icon icon="ion:boat-outline" width="48" height="48" />
                    <p class="font-poppins text-lg text-black font-semibold ml-4">Peralatan Selam</p>
                </div>
                <p class="font-poppins text-sm text-black">Telah lulus dan memiliki sertifikasi open water</p>
            </div>
            <div class="py-4">
                <div class="flex items-center mb-4">
                    <Icon icon="ion:boat-outline" width="48" height="48" />
                    <p class="font-poppins text-lg text-black font-semibold ml-4">Peralatan Selam</p>
                </div>
                <p class="font-poppins text-sm text-black">Telah lulus dan memiliki sertifikasi open water</p>
            </div>
            <div class="py-4">
                <div class="flex items-center mb-4">
                    <Icon icon="ion:boat-outline" width="48" height="48" />
                    <p class="font-poppins text-lg text-black font-semibold ml-4">Peralatan Selam</p>
                </div>
                <p class="font-poppins text-sm text-black">Telah lulus dan memiliki sertifikasi open water</p>
            </div>
            <div class="py-4">
                <div class="flex items-center mb-4">
                    <Icon icon="ion:boat-outline" width="48" height="48" />
                    <p class="font-poppins text-lg text-black font-semibold ml-4">Peralatan Selam</p>
                </div>
                <p class="font-poppins text-sm text-black">Telah lulus dan memiliki sertifikasi open water</p>
            </div>
        </div>
    </div>
    <div class="bg-primary-blue px-36 py-12">
        <h1 class="text-2xl font-semibold text-neutral-baby-blue mb-6">Kemampuan yang akan dipelajari</h1>
        <div class="grid grid-cols-3 gap-4">
            <div class="py-4">
                <div class="flex items-center mb-4">
                    <Icon icon="ei:check" width="48" height="48"  style="color: #fff" />
                    <p class="font-poppins text-lg text-white font-semibold ml-4">Navigasi Bawah Air</p>
                </div>
                <p class="font-poppins text-sm text-white">Menggunakan kompas bawah air dan navigasi dengan orientasi alam</p>
            </div>
            <div class="py-4">
                <div class="flex items-center mb-4">
                    <Icon icon="ei:check" width="48" height="48"  style="color: #fff" />
                    <p class="font-poppins text-lg text-white font-semibold ml-4">Navigasi Bawah Air</p>
                </div>
                <p class="font-poppins text-sm text-white">Menggunakan kompas bawah air dan navigasi dengan orientasi alam</p>
            </div>
            <div class="py-4">
                <div class="flex items-center mb-4">
                    <Icon icon="ei:check" width="48" height="48"  style="color: #fff" />
                    <p class="font-poppins text-lg text-white font-semibold ml-4">Navigasi Bawah Air</p>
                </div>
                <p class="font-poppins text-sm text-white">Menggunakan kompas bawah air dan navigasi dengan orientasi alam</p>
            </div>
            <div class="py-4">
                <div class="flex items-center mb-4">
                    <Icon icon="ei:check" width="48" height="48"  style="color: #fff" />
                    <p class="font-poppins text-lg text-white font-semibold ml-4">Navigasi Bawah Air</p>
                </div>
                <p class="font-poppins text-sm text-white">Menggunakan kompas bawah air dan navigasi dengan orientasi alam</p>
            </div>
            <div class="py-4">
                <div class="flex items-center mb-4">
                    <Icon icon="ei:check" width="48" height="48"  style="color: #fff" />
                    <p class="font-poppins text-lg text-white font-semibold ml-4">Navigasi Bawah Air</p>
                </div>
                <p class="font-poppins text-sm text-white">Menggunakan kompas bawah air dan navigasi dengan orientasi alam</p>
            </div>
            <div class="py-4">
                <div class="flex items-center mb-4">
                    <Icon icon="ei:check" width="48" height="48"  style="color: #fff" />
                    <p class="font-poppins text-lg text-white font-semibold ml-4">Navigasi Bawah Air</p>
                </div>
                <p class="font-poppins text-sm text-white">Menggunakan kompas bawah air dan navigasi dengan orientasi alam</p>
            </div>
        </div>
    </div>
</div>