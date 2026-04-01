<script lang="ts">
	import Navbar from "$lib/components/NavbarLogin.svelte";
    import user from "$lib/assets/user.png";
    import qris from "$lib/assets/qris.png";

    import Icon from '@iconify/svelte';
	import { env } from "$env/dynamic/public";
	import { applyAction, enhance } from "$app/forms";
	import { goto } from "$app/navigation";

    const data = $props();
    const detailAcara = data.data.data;

    const profileImage = data.data.profileImageUrl ?? user;

    $inspect(data);

    const formatTanggal = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        });
    };

    let showModalPreview = $state(false);
    let showModalQRIS = $state(false);
    let showModalBuktiPembayaran = $state(false);

    let fileInput: File | null = $state(null);

    function triggerFileUpload() {
        fileInput.click();
    }

    async function handleFileChange(event) {
        const form = event.target.form;
        if (form) {
        form.requestSubmit();
        }
    }

    let showModalSelesai = $state(false);
    let showModalError = $state(false);
    let errorMessage = $state('');

    function toggleModalSelesai() {
        showModalSelesai = !showModalSelesai;
    }
</script>

<div>
    <Navbar profile={profileImage} activeMenu="Acara" />

    <div class="bg-primary-blue min-h-screen pt-20 md:pt-24 lg:pt-28 pb-4 md:pb-8 lg:pb-12 grid grid-cols-12 flex-col gap-x-4 px-12">
        <div class="col-span-1 flex items-start justify-end">
            <!-- Back Button -->
            <a href={`/member/acara`} class="flex">
                <Icon icon="iconamoon:arrow-left-2" style="color: white" class="h-[12px] w-[12px] md:h-[18px] md:w-[18px] lg:h-[20px] lg:w-[20px] mt-1" />
                <p class="font-poppins font-semibold text-sm md:text-lg lg:text-xl text-white underline">Back</p>
            </a>
        </div>
        <div class="col-span-10">
            <div class="grid grid-cols-3 mt-10 px-0 md:px-8 lg:px-24 gap-2 md:gap-3 lg:gap-4 mb-0 lg:mb-5">
                <img src="{env.PUBLIC_IMAGE_URL}/{detailAcara.foto1}" alt="" class="h-[200px] md:h-[350px] lg:h-[504px] w-full object-cover">
                <div class="grid grid-rows-2 gap-2 md:gap-3 lg:gap-4">
                    <img src="{env.PUBLIC_IMAGE_URL}/{detailAcara.foto2}" alt="" class="h-[96px] md:h-[169px] lg:h-[240px] w-full object-cover">
                    <img src="{env.PUBLIC_IMAGE_URL}/{detailAcara.foto3}" alt="" class="h-[96px] md:h-[169px] lg:h-[240px] w-full object-cover">
                </div>
                <img src="{env.PUBLIC_IMAGE_URL}/{detailAcara.foto4}" alt="" class="h-[200px] md:h-[350px] lg:h-[504px] w-full object-cover">
            </div>
        </div>
        <div class="col-span-1"></div>
        <div class="col-span-1"></div>
        <div class="col-span-10">
            <h1 class="font-montserrat text-xl md:text-3xl lg:text-6xl text-bright-white font-bold mt-0 lg:mt-8">{detailAcara.nama_acara}</h1>
            <p class="font-poppins font-semibold text-xs md:text-sm lg:text-base text-bright-white underline lg:mt-1 mb-4">{formatTanggal(detailAcara.tanggal_mulai)} - {formatTanggal(detailAcara.tanggal_selesai)}</p>
            <p class="font-poppins text-[10px] md:text-xs lg:text-sm text-white mt-2">{detailAcara.deskripsi_acara}</p>
            <div class="place-items-end mt-5">
                <p class="font-poppins font-semibold text-bright-white text-xl md:text-3xl lg:text-4xl mb-2">{detailAcara.nominal_bayar.toLocaleString("id-ID")},00 IDR</p>
                <button class="text-center flex bg-orange-500 text-white font-poppins text-base md:text-xl lg:text-2xl px-6 md:px-10 lg:px-14 py-1 rounded-md hover:bg-orange-600"
                on:click={() => showModalPreview = true}>
                    Daftar
                </button>
            </div>
        </div>
    </div>
    <div class="bg-neutral-baby-blue px-8 md:px-24 lg:px-36 py-6 md:py-12">
        <div class="grid grid-cols-12">
            <div class="col-span-12 md:col-span-4">
                <div class="flex items-center">
                    <Icon icon="carbon:information" class="w-[24px] h-[24px] md:w-[28px] md:h-[28px] lg:w-[32px] lg:h-[32px]" />
                    <h4 class="font-poppins text-lg md:text-2xl lg:text-3xl text-black font-semibold ml-2">Informasi Penting</h4>
                </div>
            </div>
            <div class="col-span-12 md:col-span-8 mt-2 md:mt-0 px-2 md:px-0">
                <div class="flex items-center mb-1 md:mb-2 lg:mb-4">
                    <Icon icon="weui:time-outlined" class="lg:h-[24px] lg:w-[24px] md:h-[20px] md:w-[20px] h-[16px] w-[16px]" /> 
                    <p class="font-poppins text-sm md:text-lg lg:text-xl text-primary-blue ml-1">{detailAcara.jam_keberangkatan} Berangkat</p>
                </div>
                <div class="flex items-center mb-1 md:mb-2 lg:mb-4">
                    <Icon icon="octicon:hourglass-24" class="lg:h-[24px] lg:w-[24px] md:h-[20px] md:w-[20px] h-[16px] w-[16px]" />
                    <p class="font-poppins text-sm md:text-lg lg:text-xl text-primary-blue ml-1">{detailAcara.durasi}</p>
                </div>
                <div class="flex items-center mb-1 md:mb-2 lg:mb-4">
                    <Icon icon="tabler:scuba-mask" class="lg:h-[24px] lg:w-[24px] md:h-[20px] md:w-[20px] h-[16px] w-[16px]" />
                    <p class="font-poppins text-sm md:text-lg lg:text-xl text-primary-blue ml-1">{detailAcara.jumlah_penyelaman} penyelaman</p>
                </div>
                <div class="flex items-center mb-1 md:mb-2 lg:mb-4">
                    <Icon icon="mynaui:location" class="lg:h-[24px] lg:w-[24px] md:h-[20px] md:w-[20px] h-[16px] w-[16px]" />
                    <p class="font-poppins text-sm md:text-lg lg:text-xl text-primary-blue ml-1">Berkumpul di {detailAcara.titik_kumpul}</p>
                </div>
                <div class="flex items-center mb-1 md:mb-2 lg:mb-4">
                    <Icon icon="formkit:people" class="lg:h-[24px] lg:w-[24px] md:h-[20px] md:w-[20px] h-[16px] w-[16px]" />
                    <p class="font-poppins text-sm md:text-lg lg:text-xl text-primary-blue ml-1">Max {detailAcara.max_diverguide} divers/guide</p>
                </div>
                <div class="flex items-center mb-1 md:mb-2 lg:mb-4">
                    <Icon icon="hugeicons:maps-location-02" class="lg:h-[24px] lg:w-[24px] md:h-[20px] md:w-[20px] h-[16px] w-[16px]" />
                    <p class="font-poppins text-sm md:text-lg lg:text-xl text-primary-blue ml-1">{detailAcara.lokasi_acara}</p>
                </div>
            </div>
        </div>
    </div>
    <div class="bg-bright-white px-8 md:px-24 lg:px-36 py-6 md:pt-12 md:pb-4">
        <div class="grid grid-cols-12">
            <div class="col-span-12 md:col-span-4">
                <div class="flex items-center">
                    <Icon icon="material-symbols-light:star-outline-rounded" class="w-[28px] h-[28px] md:w-[32px] md:h-[32px] lg:w-[36px] lg:h-[36px]" />
                    <h4 class="font-poppins text-lg md:text-2xl lg:text-3xl text-black font-semibold ml-1">Sorotan</h4>
                </div>
            </div>
            <div class="col-span-12 md:col-span-8">
                <p class="font-poppins text-sm md:text-lg lg:text-xl text-black font-medium">{detailAcara.deskripsi_sorotan}</p>
                <ul class="font-poppins text-primary-blue mt-1 md:mt-2 lg:mt-4 text-sm md:text-lg lg:text-xl list-disc marker:text-accent-orange pl-8">
                    <li class="mb-1 md:mb-3 lg:mb-6">{detailAcara.sorotan1}</li>
                    <li class="mb-1 md:mb-3 lg:mb-6">{detailAcara.sorotan2}</li>
                    <li class="mb-1 md:mb-3 lg:mb-6">{detailAcara.sorotan3}</li>
                    <li class="mb-1 md:mb-3 lg:mb-6">{detailAcara.sorotan4}</li>
                    <li class="mb-1 md:mb-3 lg:mb-6">{detailAcara.sorotan5}</li>
                </ul>
            </div>
        </div>
    </div>
    <div class="bg-bright-white px-8 md:px-24 lg:px-36 py-6 md:pt-4 md:pb-12">
        <div class="grid grid-cols-12">
            <div class="col-span-12 md:col-span-4">
                <div class="flex items-center">
                    <Icon icon="fluent:book-information-20-regular" class="w-[24px] h-[24px] md:w-[28px] md:h-[28px] lg:w-[32px] lg:h-[32px]" />
                    <h4 class="font-poppins text-lg md:text-2xl lg:text-3xl text-black font-semibold ml-2">Informasi Lengkap</h4>
                </div>
            </div>
            <div class="col-span-12 md:col-span-8">
                <!-- Paket Sudah Termasuk -->
                <p class="font-poppins text-base md:text-xl lg:text-2xl text-black mb-2">Paket sudah termasuk:</p>
                <ul class="mt-1 md:mt-2 lg:mt-4 space-y-4 pl-4">
                    {#each detailAcara.paket_include as item}
                        <li class="flex items-center text-sm md:text-lg lg:text-xl font-poppins text-black">
                            <Icon icon="healthicons:yes" style="color: #00AD00" class="lg:w-[20px] lg:h-[20px] md:w-[18px] md:h-[18px] w-[16px] h-[16px] mr-1 md:mr-2" />
                            {item}
                        </li>
                    {/each}
                </ul>

                <!-- Paket Tidak Termasuk -->
                <p class="font-poppins text-base md:text-xl lg:text-2xl text-black mt-8 mb-2">Paket tidak termasuk:</p>
                <ul class="mt-4 space-y-4 pl-4">
                    {#each detailAcara.paket_exclude as item}
                        <li class="flex items-center text-sm md:text-lg lg:text-xl font-poppins text-black">
                            <Icon icon="healthicons:no" style="color: #9F9F9F" class="lg:w-[20px] lg:h-[20px] md:w-[18px] md:h-[18px] w-[16px] h-[16px] mr-1 md:mr-2" />
                            {item}
                        </li>
                    {/each}
                </ul>

                <!-- Syarat dan Ketentuan -->
                <p class="font-poppins text-base md:text-xl lg:text-2xl text-black mt-8 mb-2">Syarat dan ketentuan:</p>
                <ul class="mt-4 space-y-4 pl-4">
                    {#each detailAcara.sdank as item}
                        <li class="flex items-center text-sm md:text-lg lg:text-xl font-poppins text-black">
                            <Icon icon="material-symbols-light:circle-outline" style="color: #000000" class="lg:w-[20px] lg:h-[20px] md:w-[18px] md:h-[18px] w-[16px] h-[16px] mr-1 md:mr-2" />
                            {item}
                        </li>
                    {/each}
                </ul>
            </div>
        </div>
    </div>

    <!-- Modal -->
    {#if showModalPreview}
        <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60">
            <div class="bg-white rounded-2xl shadow-2xl w-[350px] md:w-[638px] lg:w-[800px] max-h-[690px]">
            
                <!-- Header Modal -->
                <div class="flex justify-between items-center bg-[#007AFF] rounded-t-2xl p-4 w-full">
                    <h2 class="font-poppins text-xl md:text-2xl lg:text-4xl font-bold text-white">Pembayaran Iuran</h2>
                    <button type="button" on:click={() => showModalPreview = false} class="text-white">
                        <Icon icon="iwwa:close" class="w-[18px] md:w-[24px] lg:w-[30px] h-[18px] md:h-[24px] lg:h-[30px]" style="color: white" />
                    </button>
                </div>
            
                <!-- Konten Modal -->
                <div class="py-2 md:py-4 px-6 md:px-8 lg:px-10">
                    <h3 class="font-poppins text-xl md:text-2xl lg:text-4xl text-black mb-2 py-1 md:py-3 lg:py-6">Order Summary</h3>
                    <div class="border-t border-gray-300 space-y-2">
                        <div class="border-b border-gray-300 py-1 md:py-2 lg:py-4 flex justify-between text-[#090909] font-poppins text-base md:text-lg lg:text-2xl">
                            <span class="font-light">Pesanan Anda</span>
                            <span class="font-medium">{detailAcara.nama_acara}</span>
                        </div>
                        <!-- <div class="flex justify-between text-[#090909] font-poppins text-base md:text-lg lg:text-2xl font-light pt-4">
                            <span>Subtotal</span>
                            <span>IDR {detailAcara.nominal_bayar.toLocaleString("id-ID")}</span>
                        </div>
                        <div class="flex justify-between text-[#090909] font-poppins text-base md:text-lg lg:text-2xl font-light pb-4 mb-4 border-b border-gray-300">
                            <span>Diskon</span>
                            <span>IDR {$selectedClass.diskon}</span>
                        </div> -->
                        <div class="flex justify-between bg-[#F4F4F4] text-black font-poppins py-2 px-4 rounded-lg font-medium text-base md:text-lg lg:text-2xl">
                            <span>Total Harga :</span>
                            <span>{(detailAcara.nominal_bayar).toLocaleString("id-ID")} IDR</span>
                        </div>
                    </div>
                </div>
            
                <!-- Footer Modal -->
                <div class="px-6 md:px-8 lg:px-10 pb-6 md:pb-8 pt-4 md:pt-8 lg:pt-16">
                    <button type="button" 
                    class="w-full bg-[#007AFF] text-[#FDF8F8] font-poppins font-semibold text-base md:text-xl lg:text-2xl py-2 rounded-md"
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
            <div class="bg-white rounded-2xl shadow-2xl w-[350px] md:w-[638px] lg:w-[800px] max-h-[690px]">
            
                <!-- Header Modal -->
                <div class="flex justify-between items-center bg-[#007AFF] rounded-t-xl p-4 w-full">
                    <h2 class="font-poppins text-xl md:text-2xl lg:text-3xl font-bold text-white">Pembayaran</h2>
                    <button type="button" on:click={() => showModalQRIS = false} class="text-white">
                        <Icon icon="iwwa:close" class="w-[18px] md:w-[24px] lg:w-[30px] h-[18px] md:h-[24px] lg:h-[30px]" style="color: white" />
                    </button>
                </div>
        
                <!-- Konten Modal -->
                <div class="py-4 place-items-center px-10">
                    <h3 class="font-poppins text-4xl font-semibold text-black py-2">Scan QR Code</h3>
                    <p class="font-kameron text-xl text-black">DisLamBair</p>
                    <img src="{qris}" alt="" class="w-[267px] h-[286px] py-4">
                    <p class="font-kameron text-lg text-black py-2">No Rekening BCA: 1234567987</p>
                    <p class="font-kameron text-lg text-black pb-2">Scan QRIS untuk melakukan pembayaran</p>
                    <div class="w-full flex justify-between bg-[#F4F4F4] text-black font-poppins py-2 px-4 rounded-lg font-medium text-base md:text-xl lg:text-2xl">
                        <span>Total Harga :</span>
                        <span>{(detailAcara.nominal_bayar).toLocaleString("id-ID")} IDR</span>
                    </div>
                </div>
        
                <!-- Footer Modal -->
                <div class="px-10 pb-8 flex justify-center gap-3 md:gap-6 lg:gap-8">
                    <button type="button" 
                    class="bg-[#007AFF] text-[#FDF8F8] font-poppins font-semibold text-base md:text-xl lg:text-2xl py-1 md:py-2 px-6 md:px-9 lg:px-12 rounded-md"
                    on:click={() => showModalQRIS = false}>
                    Selesai
                    </button>
                    <button type="button" 
                    class="bg-[#34C759] text-[#FDF8F8] font-poppins font-semibold text-base md:text-xl lg:text-2xl py-1 md:py-2 px-2 md:px-4 lg:px-6 rounded-md"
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
            <div class="bg-white rounded-2xl shadow-2xl w-[350px] md:w-[638px] lg:w-[800px] max-h-[690px]">
            
                <!-- Header Modal -->
                <div class="flex justify-between items-center bg-[#007AFF] rounded-t-2xl p-4 w-full">
                    <h2 class="font-poppins text-xl md:text-2xl lg:text-4xl font-bold text-white">Konfirmasi Pembayaran</h2>
                    <button type="button" on:click={() => showModalBuktiPembayaran = false} class="text-white">
                        <Icon icon="iwwa:close" class="w-[18px] md:w-[24px] lg:w-[30px] h-[18px] md:h-[24px] lg:h-[30px]" style="color: white" />
                    </button>
                </div>
            
                <!-- Konten Modal -->
                <div class="p-4 md:p-6 lg:p-10">
                    <h3 class="font-poppins text-base md:text-xl lg:text-2xl xl:text-start text-center font-semibold text-black pb-6">Unggah Bukti Pembayaran</h3>
                    <label for="fileInput" class="block bg-gray-100 w-[250px] md:w-[425px] lg:w-[500px] h-[190px] md:h-[280px] lg:h-[350px] mx-auto flex items-center justify-center rounded-lg cursor-pointer">
                        <Icon icon="mdi:image-outline" class="w-[60px] md:w-[95px] lg:w-[120px] h-[60px] md:h-[95px] lg:h-[120px] text-gray-500" />
                    </label>
                </div>
            
                <!-- Footer Modal -->
                <div class="px-10 pb-6 flex justify-center">
                    <form action="?/upload" method="post" enctype="multipart/form-data" use:enhance={()=>{
                        showModalBuktiPembayaran = false
                        return async ({ result }) => {
                            await applyAction(result)
                            if(result.type === 'success') {
                                toggleModalSelesai()
                                setTimeout(() => {
                                    goto("/member/event")
                                }, 2000);
                            } else {
                                showModalError = true;
                                errorMessage = result.data.message || 'Terjadi kesalahan saat mengunggah.';
                            }
                        }
                    }}>
                        <input type="text" name="idAcara" value={detailAcara.id_acara} hidden>
                        <input bind:this={fileInput} type="file" id="fileInput" name="fileInput" hidden accept="image/*" on:change={handleFileChange}>
                    </form>
                    <button
                        class="bg-[#34C759] text-white font-poppins font-semibold text-base lg:text-lg py-2 px-6 rounded-md"
                        on:click={triggerFileUpload}>
                        Unggah
                    </button>
                </div>
        
            </div>
        </div>
    {/if}

    {#if showModalSelesai} 
        <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60">
            <div class="bg-white rounded-2xl shadow-2xl w-[325px] sm:w-[380px] py-8 px-16 flex flex-col items-center">
                <!-- Ikon -->
                <Icon icon="healthicons:yes-outline" class="text-[#007AFF] w-[65px] md:w-[75px] h-[65px] md:h-[75px] mb-4" />
                
                <!-- Teks -->
                <h6 class="font-poppins font-semibold text-base md:text-lg text-[#007AFF] mb-2 border-b-2">Pendaftaran Berhasil</h6>
                <p class="font-poppins font-medium text-xs md:text-sm text-[#8080808C] text-center mb-6">
                    Anda berhasil mendaftarkan diri pada kegiatan ini
                </p>
            </div>
        </div>                        
    {/if}

    <!-- Modal Error -->
    {#if showModalError}
    <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60">
        <div class="bg-white rounded-2xl shadow-2xl w-[325px] sm:w-[380px] py-8 px-16 flex flex-col items-center">
            <Icon icon="healthicons:no-outline" class="text-[#E0211F] w-[65px] md:w-[75px] h-[65px] md:h-[75px] mb-4" />
            
            <h6 class="font-poppins font-semibold text-base md:text-lg text-[#E0211F] mb-2 pb-1 border-b-2">Pendaftaran Gagal</h6>

            <p class="font-poppins font-medium text-xs md:text-sm text-[#808080] text-center mb-4">
                {@html errorMessage}
            </p>

            <button type="button" 
                class="bg-[#E0211F] text-white font-poppins font-semibold text-xs md:text-sm px-8 py-2 rounded-md"
                on:click={() => showModalError = false}>
                OK
            </button>
        </div>
    </div>
    {/if}
</div>