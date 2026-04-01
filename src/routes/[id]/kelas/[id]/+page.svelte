<script lang="ts">
	import Navbar from "$lib/components/NavbarLogin.svelte";
    import dummyphoto from "$lib/assets/dummyphoto.png";
    import dummyphoto2 from "$lib/assets/dummy-photo.png";
    import qris from "$lib/assets/qris.png";

    import Icon from '@iconify/svelte';

    import { page } from '$app/stores';
    import { derived } from 'svelte/store';

    const data = $props();

    let id = 1;

    let dataa = [
        {
            id: 1,
            title: "Open Water",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
            location: "Bali",
            place: "Nusa Beach",
            price: 1500000,
            diskon: 0,
            photo: dummyphoto
        },
        {
            id: 2,
            title: "Advanced Open Water",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
            location: "Bali",
            place: "Nusa Beach",
            price: 1500000,
            diskon: 0,
            photo: dummyphoto
        },
        {
            id: 3,
            title: "Master Buoyancy",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
            location: "Bali",
            place: "Nusa Beach",
            price: 1500000,
            diskon: 0,
            photo: dummyphoto
        }
    ];

    const selectedClass = derived(page, ($page) => {
        return dataa.find(item => item.id === Number($page.params.id));
    });

    let showModalPreview = $state(false);
    let showModalQRIS = $state(false);
    let showModalBuktiPembayaran = $state(false);

    function handleFileUpload(event) {
        const file = event.target.files[0];
        if (file) {
        selectedFile = file;
        showModalBuktiPembayaran = false;
        }
    }

    function triggerFileUpload() {
        document.getElementById("fileInput").click();
    }
</script>

<div>
    <Navbar profile={dummyphoto2} {id} />

    <div class="bg-primary-blue min-h-screen pt-28 pb-12 grid grid-cols-12 flex-col">
        {#if $selectedClass}
            <div class="col-span-1 flex items-start justify-end">
                <!-- Back Button -->
                <a href={`/${id}/kelas`} class="flex">
                    <Icon icon="iconamoon:arrow-left-2" width="20" height="20"  style="color: white" class="mt-1" />
                    <p class="font-poppins font-semibold text-xl text-white underline">Back</p>
                </a>
            </div>
            <div class="col-span-10 place-items-center">
                <img src="{$selectedClass.photo}" alt="{$selectedClass.title}" class="h-[568px] w-[1296px] object-cover rounded-xl">
            
                <div class="grid grid-cols-12 mt-10 gap-4 mb-5 w-full px-12">
                    <div class="col-span-8">
                        <h1 class="font-poppins text-2xl text-white font-semibold">{$selectedClass.title}</h1>
                        <p class="font-poppins font-normal text-sm text-white mt-2">{$selectedClass.description}</p>
                    </div>
                    <div class="col-span-4 place-items-end">
                        <p class="font-poppins font-semibold text-bright-white text-4xl">{$selectedClass.price.toLocaleString("id-ID")},00 IDR</p>
                        <button class="text-center mt-2 flex bg-orange-500 text-white font-poppins text-2xl px-14 py-1 rounded-md hover:bg-orange-600"
                        on:click={() => showModalPreview = true}>
                            Daftar
                        </button>
                    </div>
                </div>
            </div>
            <div class="col-span-1"></div>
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

        <!-- Modal -->
        {#if showModalPreview}
            <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60">
                <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[690px]">
                
                    <!-- Header Modal -->
                    <div class="flex justify-between items-center bg-[#007AFF] rounded-t-2xl p-4 w-full">
                        <h2 class="font-poppins text-4xl font-bold text-white">Pembayaran Iuran</h2>
                        <button type="button" on:click={() => showModalPreview = false} class="text-white">
                            <Icon icon="iwwa:close" width="30" height="30"  style="color: white" />
                        </button>
                    </div>
                
                    <!-- Konten Modal -->
                    <div class="py-4 px-10">
                        <h3 class="font-poppins text-4xl text-black mb-2 py-6">Keterangan</h3>
                        <div class="border-t border-gray-300 space-y-2">
                            <div class="border-b border-gray-300 py-4 flex justify-between text-[#090909] font-poppins text-2xl">
                                <span class="font-light">Pesanan Anda</span>
                                <span class="font-medium">{$selectedClass.title}</span>
                            </div>
                            <div class="flex justify-between text-[#090909] font-poppins text-2xl font-light pt-4">
                                <span>Subtotal</span>
                                <span>IDR {$selectedClass.price}</span>
                            </div>
                            <div class="flex justify-between text-[#090909] font-poppins text-2xl font-light pb-4 mb-4 border-b border-gray-300">
                                <span>Diskon</span>
                                <span>IDR {$selectedClass.diskon}</span>
                            </div>
                            <div class="flex justify-between bg-[#F4F4F4] text-black font-poppins py-2 px-4 rounded-lg font-medium text-[26px]">
                                <span>Total Harga :</span>
                                <span>{$selectedClass.price - $selectedClass.diskon} IDR</span>
                            </div>
                        </div>
                    </div>
                
                    <!-- Footer Modal -->
                    <div class="px-10 pb-8 pt-16">
                        <button type="button" 
                        class="w-full bg-[#007AFF] text-[#FDF8F8] font-poppins font-semibold text-2xl py-2 rounded-md"
                        on:click={() => showModalPreview = false}
                        on:click={() => showModalQRIS = true}>
                        Lanjut ke pembayaran
                        </button>
                    </div>
                
                </div>
            </div>
        {/if}

        {#if showModalQRIS}
            <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60">
                <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[690px] overflow-y-scroll">
                
                    <!-- Header Modal -->
                    <div class="flex justify-between items-center bg-[#007AFF] rounded-t-2xl p-4 w-full">
                        <h2 class="font-poppins text-4xl font-bold text-white">Pembayaran</h2>
                        <button type="button" on:click={() => showModalQRIS = false} class="text-white">
                            <Icon icon="iwwa:close" width="30" height="30"  style="color: white" />
                        </button>
                    </div>
            
                    <!-- Konten Modal -->
                    <div class="py-4 place-items-center px-10">
                        <h3 class="font-poppins text-5xl font-semibold text-black py-2">Scan QR Code</h3>
                        <p class="font-kameron text-xl text-black">DisLamBair</p>
                        <img src="{qris}" alt="" class="w-[364px] h-[381px] py-4">
                        <p class="font-kameron text-xl text-black py-2">No Rekening BCA: 1234567987</p>
                        <p class="font-kameron text-xl text-black pb-2">Scan QRIS untuk melakukan pembayaran</p>
                        <div class="w-full flex justify-between bg-[#F4F4F4] text-black font-poppins py-2 px-4 rounded-lg font-medium text-[26px]">
                            <span>Total Harga :</span>
                            <span>{$selectedClass.price - $selectedClass.diskon} IDR</span>
                        </div>
                    </div>
            
                    <!-- Footer Modal -->
                    <div class="px-10 pb-8 flex justify-center gap-8">
                        <button type="button" 
                        class="bg-[#007AFF] text-[#FDF8F8] font-poppins font-semibold text-2xl py-2 px-12 rounded-md"
                        on:click={() => showModalQRIS = false}>
                        Selesai
                        </button>
                        <button type="button" 
                        class="bg-[#34C759] text-[#FDF8F8] font-poppins font-semibold text-2xl py-2 px-6 rounded-md"
                        on:click={() => showModalQRIS = false}
                        on:click={() => showModalBuktiPembayaran = true}>
                        Unggah Bukti
                        </button>
                    </div>
                
                </div>
            </div>
        {/if}

        {#if showModalBuktiPembayaran}
            <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60">
                <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[690px]">
                
                <!-- Header Modal -->
                <div class="flex justify-between items-center bg-[#007AFF] rounded-t-2xl p-4 w-full">
                    <h2 class="font-poppins text-2xl font-bold text-white">Konfirmasi Pembayaran</h2>
                    <button type="button" on:click={() => showModalBuktiPembayaran = false} class="text-white">
                    <Icon icon="iwwa:close" width="24" height="24" style="color: white" />
                    </button>
                </div>
            
                <!-- Konten Modal -->
                <div class="p-10">
                    <h3 class="font-poppins text-2xl font-semibold text-black pb-6">Unggah Bukti Pembayaran</h3>
                    <label for="fileInput" class="block bg-gray-100 w-[500px] h-[350px] mx-auto flex items-center justify-center rounded-lg cursor-pointer">
                    <Icon icon="mdi:image-outline" class="w-[120px] h-[120px] text-gray-500" />
                    </label>
                    <input id="fileInput" type="file" class="hidden" on:change={handleFileUpload} accept="image/*">
                </div>
            
                <!-- Footer Modal -->
                <div class="px-10 pb-6 flex justify-center">
                    <button 
                    class="bg-[#34C759] text-white font-poppins font-semibold text-lg py-2 px-6 rounded-md"
                    on:click={triggerFileUpload}>
                    Unggah
                    </button>
                </div>
            
                </div>
            </div>
        {/if}
    </div>
</div>