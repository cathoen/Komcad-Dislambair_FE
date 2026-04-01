<script lang="ts">
	import Navbar from "$lib/components/NavbarLogin.svelte";
    import dummyphoto from "$lib/assets/dummy-photo.png";
    import dummyphoto2 from "$lib/assets/dummy-photo2.png";
    import dummyphoto3 from "$lib/assets/dummy-photo3.png";
    import dummyphoto4 from "$lib/assets/dummy-photo4.png";
    import qris from "$lib/assets/qris.png";

    import Icon from '@iconify/svelte';

    import { page } from '$app/stores';
    import { derived } from 'svelte/store';

    const data = $props();

    let id = 1;

    let dataa = [
        {
            id: 1,
            title: "Full Day Diving to Raja Ampat Island",
            description: "Lorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacus maecenas scelerisque nam ullamcorper lacus gravida. Sociosqu sed eget rutrum augue scelerisque natoque taciti. Sociosqu duis nec ridiculus eleifend quam urna. Proin imperdiet vestibulum mollis finibus nulla ac adipiscing nulla nunc. Pulvinar sed tempus mollis dis urna maecenas gravida. Ante ut nullam amet vulputate; enim erat gravida.. Lorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacus maecenas scelerisque nam ullamcorper lacus gravida. Sociosqu sed eget rutrum augue scelerisque natoque taciti. Sociosqu duis nec ridiculus eleifend quam urna. Proin imperdiet vestibulum mollis finibus nulla ac adipiscing nulla nunc. Pulvinar sed tempus mollis dis urna maecenas gravida. Ante ut nullam amet vulputate; enim erat gravida.",
            location: "Bali",
            date: "21 Februari 2025",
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
            date: "21 Februari 2025",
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
            date: "21 Februari 2025",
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
    <Navbar profile={dummyphoto} {id} />

    <div class="bg-primary-blue min-h-screen pt-28 pb-12 grid grid-cols-12 flex-col">
        <div class="col-span-1 flex items-start justify-end">
            <!-- Back Button -->
            <a href={`/${id}/acara`} class="flex">
                <Icon icon="iconamoon:arrow-left-2" width="20" height="20"  style="color: white" class="mt-1" />
                <p class="font-poppins font-semibold text-xl text-white underline">Back</p>
            </a>
        </div>
        <div class="col-span-10">
            <div class="grid grid-cols-3 mt-10 px-24 gap-4 mb-5">
                <img src="{dummyphoto}" alt="" class="h-[504px] w-[450px] object-cover">
                <div class="grid grid-rows-2 gap-4">
                    <img src="{dummyphoto2}" alt="" class="h-[240px] w-[450px] object-cover">
                    <img src="{dummyphoto3}" alt="" class="h-[240px] w-[450px] object-cover">
                </div>
                <img src="{dummyphoto4}" alt="" class="h-[504px] w-[450px] object-cover">
            </div>
        </div>
        <div class="col-span-1"></div>
        <div class="col-span-1"></div>
        <div class="col-span-10">
            <h1 class="font-montserrat text-6xl text-bright-white font-bold mt-8">{$selectedClass.title}</h1>
            <p class="font-poppins font-semibold text-base text-bright-white underline mb-4">{$selectedClass.date}</p>
            <p class="font-poppins text-sm text-white mt-2">{$selectedClass.description}</p>
            <div class="place-items-end mt-5">
                <p class="font-poppins font-semibold text-bright-white text-4xl mb-2">{$selectedClass.price.toLocaleString("id-ID")},00 IDR</p>
                <button class="text-center flex bg-orange-500 text-white font-poppins text-2xl px-14 py-1 rounded-md hover:bg-orange-600"
                on:click={() => showModalPreview = true}>
                    Daftar
                </button>
            </div>
        </div>
    </div>
    <div class="bg-neutral-baby-blue px-36 py-12">
        <div class="grid grid-cols-12">
            <div class="col-span-4 flex">
                <Icon icon="carbon:information" width="32" height="32" />
                <h4 class="font-poppins text-3xl text-black font-semibold ml-2">Informasi Penting</h4>
            </div>
            <div class="col-span-8">
                <div class="flex items-center mb-4">
                    <Icon icon="weui:time-outlined" width="24" height="24" /> 
                    <p class="font-poppins text-xl text-primary-blue ml-1">07.00 Berangkat</p>
                </div>
                <div class="flex items-center mb-4">
                    <Icon icon="octicon:hourglass-24" width="24" height="24" />
                    <p class="font-poppins text-xl text-primary-blue ml-1">1 Day</p>
                </div>
                <div class="flex items-center mb-4">
                    <Icon icon="tabler:scuba-mask" width="24" height="24" />
                    <p class="font-poppins text-xl text-primary-blue ml-1">8 penyelaman</p>
                </div>
                <div class="flex items-center mb-4">
                    <Icon icon="mynaui:location" width="24" height="24" />
                    <p class="font-poppins text-xl text-primary-blue ml-1">Berkumpul di Raja Ampat Resort</p>
                </div>
                <div class="flex items-center mb-4">
                    <Icon icon="formkit:people" width="24" height="24" />
                    <p class="font-poppins text-xl text-primary-blue ml-1">Max 3 divers/guide</p>
                </div>
                <div class="flex items-center mb-4">
                    <Icon icon="hugeicons:maps-location-02" width="24" height="24" />
                    <p class="font-poppins text-xl text-primary-blue ml-1">Pulau Raja Ampat</p>
                </div>
            </div>
        </div>
    </div>
    <div class="bg-bright-white px-36 pt-12">
        <div class="grid grid-cols-12">
            <div class="col-span-4 flex">
                <Icon icon="material-symbols-light:star-outline-rounded" width="32" height="32" />
                <h4 class="font-poppins text-3xl text-black font-semibold ml-2">Sorotan</h4>
            </div>
            <div class="col-span-8">
                <p class="font-poppins text-xl text-black font-medium">Raja Ampat adalah surga bagi para penyelam. Menawarkan keindahan terumbu karang terbaik dunia, dinding laut yang spektakuler, taman karang yang memukau, dan berbagai spesies laut yang eksotis. Dengan lokasi yang strategis, visibilitas di perairan Raja Ampat sangat baik, mencapai lebih dari 30 meter.</p>
                <ul class="font-poppins text-primary-blue mt-4 text-xl list-disc marker:text-accent-orange pl-8">
                    <li class="mb-6">Berenang bersama pari manta</li>
                    <li class="mb-6">Kunjungi pula-pulau ikonik</li>
                    <li class="mb-6">Fotografi bawah air</li>
                    <li class="mb-6">Menyaksikan keindahan budaya lokal</li>
                    <li class="mb-6">Nikmati pemandangan matahari terbit dan terbenam di atas perairan</li>
                </ul>
            </div>
        </div>
    </div>
    <div class="bg-bright-white px-36 py-12">
        <div class="grid grid-cols-12">
            <div class="col-span-4 flex">
                <Icon icon="fluent:book-information-20-regular" width="32" height="32" />
                <h4 class="font-poppins text-3xl text-black font-semibold ml-2">Informasi Lengkap</h4>
            </div>
            <div class="col-span-8">
                <!-- Paket Sudah Termasuk -->
                <p class="font-poppins text-2xl text-black mb-2">Paket sudah termasuk:</p>
                <ul class="mt-4 space-y-4 pl-4">
                    {#each ["Makan siang", "Makan siang", "Makan siang", "Makan siang"] as item}
                        <li class="flex items-center text-xl font-poppins text-black">
                            <Icon icon="healthicons:yes" width="20" height="20" style="color: #00AD00" class="mr-2" />
                            {item}
                        </li>
                    {/each}
                </ul>

                <!-- Paket Tidak Termasuk -->
                <p class="font-poppins text-2xl text-black mt-8 mb-2">Paket tidak termasuk:</p>
                <ul class="mt-4 space-y-4 pl-4">
                    {#each ["Biaya tiket masuk ke Taman Nasional", "Biaya tiket masuk ke Taman Nasional", "Biaya tiket masuk ke Taman Nasional", "Biaya tiket masuk ke Taman Nasional"] as item}
                        <li class="flex items-center text-xl font-poppins text-black">
                            <Icon icon="healthicons:no" width="20" height="20" style="color: #9F9F9F" class="mr-2" />
                            {item}
                        </li>
                    {/each}
                </ul>

                <!-- Syarat dan Ketentuan -->
                <p class="font-poppins text-2xl text-black mt-8 mb-2">Syarat dan ketentuan:</p>
                <ul class="mt-4 space-y-4 pl-4">
                    {#each ["Memiliki sertifikasi Open Water", "Memiliki sertifikasi Open Water", "Memiliki sertifikasi Open Water", "Memiliki sertifikasi Open Water"] as item}
                        <li class="flex items-center text-xl font-poppins text-black">
                            <Icon icon="material-symbols-light:circle-outline" width="20" height="20"  style="color: #000000" class="mr-2" />
                            {item}
                        </li>
                    {/each}
                </ul>
            </div>
        </div>
    </div>

    <!-- Modal -->
    {#if showModalPreview}
        <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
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
        <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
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
        <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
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