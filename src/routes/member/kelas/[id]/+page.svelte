<script lang="ts">
	import Navbar from "$lib/components/NavbarLogin.svelte";
    import user from "$lib/assets/user.png";
    import prasyarat from "$lib/assets/prasyarat.png";
    import waktu from "$lib/assets/waktu.png";
    import umur from "$lib/assets/umur.png";
    import kesehatan from "$lib/assets/kesehatan.png";
    import kedalaman from "$lib/assets/kedalaman.png";
    import qris from "$lib/assets/qris.png";
    import Icon from '@iconify/svelte';
	import { applyAction, enhance } from "$app/forms";
	import { env } from "$env/dynamic/public";
	import { goto } from "$app/navigation";

    const data = $props();
    const detailKelas = data.data.data;

    const profileImage = data.data.profileImageUrl ?? user;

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
    <Navbar profile={profileImage} activeMenu="Kelas" />

    <div class="bg-primary-blue pt-20 md:pt-24 lg:pt-28 pb-4 md:pb-8 lg:pb-12 grid grid-cols-12 flex-col gap-4 px-12">

            <div class="col-span-1 flex items-start justify-end">
                <!-- Back Button -->
                <a href={`/member/kelas`} class="flex">
                    <Icon icon="iconamoon:arrow-left-2" style="color: white" class="h-[12px] w-[12px] md:h-[18px] md:w-[18px] lg:h-[20px] lg:w-[20px] mt-1" />
                    <p class="font-poppins font-semibold text-sm md:text-lg lg:text-xl text-white underline">Back</p>
                </a>
            </div>
            <div class="col-span-10 place-items-center">
                <img src="{env.PUBLIC_IMAGE_URL}/{detailKelas.foto}" alt="{detailKelas.nama_kelas}" class="max-h-[568px] w-full lg:w-[1296px] object-cover rounded-xl">
            
                <div class="grid grid-cols-12 mt-2 md:mt-6 lg:mt-10 gap-4 mb-5 lg:px-8 w-full">
                    <div class="col-span-12 lg:col-span-8">
                        <h1 class="font-poppins text-lg md:text-2xl lg:text-3xl text-white font-semibold">{detailKelas.nama_kelas}</h1>
                        <p class="font-poppins font-normal text-xs lg:text-sm text-white mt-2">{detailKelas.deskripsi_kelas}</p>
                    </div>
                    <div class="col-span-12 lg:col-span-4 place-items-end">
                        <p class="font-poppins font-semibold text-bright-white text-xl md:text-3xl lg:text-4xl">{detailKelas.nominal_bayar.toLocaleString("id-ID")},00 IDR</p>
                        <button class="text-center mt-2 flex bg-orange-500 text-white font-poppins text-base md:text-xl lg:text-2xl px-6 md:px-10 lg:px-14 py-1 rounded-md hover:bg-orange-600"
                        on:click={() => showModalPreview = true}>
                            Daftar
                        </button>
                    </div>
                </div>
            </div>
            <div class="col-span-1"></div>
    </div>
    <div class="bg-bright-white px-8 md:px-24 lg:px-36 py-6 md:py-12">
        <h1 class="text-base md:text-xl lg:text-2xl text-center md:text-start font-semibold font-poppins text-primary-blue mb-4 md:mb-8 lg:mb-12">Yang akan Kamu Dapatkan</h1>
        <div class="grid grid-cols-2">
            {#each detailKelas.fasilitas as fasilitas}
                <div class="col-span-2 md:col-span-1 flex items-center mb-4 md:mb-6 lg:mb-8">
                    <img src="{env.PUBLIC_IMAGE_URL}/{fasilitas.icon}" alt="{fasilitas.nama}" class="w-[26px] md:w-[40px] lg:w-[48px] h-[26px] md:h-[40px] lg:h-[48px]">
                    <p class="font-museo text-sm md:text-base lg:text-lg text-black font-semibold ml-2 md:ml-6 lg:ml-10 text-start">{fasilitas.nama}</p>
                </div>
            {/each}
        </div>
    </div>
    <div class="bg-primary-blue px-12 md:px-36 lg:px-48 py-6 md:py-12">
        <h1 class="font-poppins font-semibold text-base md:text-xl lg:text-2xl text-center md:text-start text-neutral-baby-blue">Jadwal Kegiatan</h1>
        <div class="p-2">
            <img src="{env.PUBLIC_IMAGE_URL}/{detailKelas.foto_jadwal}" alt="Jadwal Kelas" class="max-h-[568px] w-full lg:w-[1296px] object-cover">
            <!-- <h4 class="font-poppins text-base md:text-xl lg:text-2xl text-neutral-baby-blue mb-6">{jadwal.day}</h4> -->
            <!-- Table -->
            <!-- <div class="overflow-x-auto mb-2">
                <table class="w-full border border-black">
                <thead class="bg-[#D9D7D7] font-inter font-semibold text-base md:text-xl lg:text-2xl rounded-lg">
                    <tr>
                        <th class="py-2 px-4 border border-black text-center md:text-start">Sesi</th>
                        <th class="py-2 px-4 border border-black text-center">Jam Mulai</th>
                        <th class="py-2 px-4 border border-black text-center">Jam Selesai</th>
                        <th class="py-2 px-4 border border-black text-center">Durasi</th>
                    </tr>
                </thead>
                <tbody class="bg-bright-white font-inter text-sm md:text-lg lg:text-xl text-[#100000]">
                    {#each jadwal.sesi as jdwl, index}
                    <tr>
                        <td class="py-2 px-4 border border-black text-center md:text-start">Sesi {index + 1}</td>
                        <td class="py-2 px-4 border border-black text-center">{jdwl.start}</td>
                        <td class="py-2 px-4 border border-black text-center">{jdwl.end}</td>
                        <td class="py-2 px-4 border border-black text-center">{getDurationInMinutes(jdwl.start, jdwl.end)} menit</td>
                    </tr>
                    {/each}
                </tbody>
                </table>
            </div> -->
        </div>
    </div>
    <div class="bg-bright-white px-8 md:px-24 lg:px-36 py-6 md:py-12">
        <h1 class="text-base md:text-xl lg:text-2xl text-center md:text-start font-semibold text-primary-blue mb-3 md:mb-6">Ketentuan Sertifikasi</h1>
        <div class="grid grid-cols-6 gap-4">
            <!-- Ketentuan Prasyarat -->
            <div class="col-span-6 md:col-span-3 lg:col-span-2 py-1 md:py-2 lg:py-4">
                <div class="flex items-center mb-4">
                    <img src="{prasyarat}" alt="Ketentuan" class="w-[18px] md:w-[20px] lg:w-[24px] h-[18px] md:h-[20px] lg:h-[24px]">
                    <p class="font-poppins text-sm md:text-base lg:text-lg text-black font-semibold ml-4">Prasyarat</p>
                </div>
                <p class="font-poppins text-xs lg:text-sm text-black">{detailKelas.ketentuan_prasyarat}</p>
            </div>

            <!-- Ketentuan Waktu -->
            <div class="col-span-6 md:col-span-3 lg:col-span-2 py-1 md:py-2 lg:py-4">
                <div class="flex items-center mb-4">
                    <img src="{waktu}" alt="Ketentuan" class="w-[18px] md:w-[20px] lg:w-[24px] h-[18px] md:h-[20px] lg:h-[24px]">
                    <p class="font-poppins text-sm md:text-base lg:text-lg text-black font-semibold ml-4">Waktu</p>
                </div>
                <p class="font-poppins text-xs lg:text-sm text-black">{detailKelas.ketentuan_waktu}</p>
            </div>

            <!-- Ketentuan Umur -->
            <div class="col-span-6 md:col-span-3 lg:col-span-2 py-1 md:py-2 lg:py-4">
                <div class="flex items-center mb-4">
                    <img src="{umur}" alt="Ketentuan" class="w-[18px] md:w-[20px] lg:w-[24px] h-[18px] md:h-[20px] lg:h-[24px]">
                    <p class="font-poppins text-sm md:text-base lg:text-lg text-black font-semibold ml-4">Umur</p>
                </div>
                <p class="font-poppins text-xs lg:text-sm text-black">{detailKelas.ketentuan_umur}</p>
            </div>

            <!-- Ketentuan Kesehatan -->
            <div class="col-span-6 md:col-span-3 lg:col-span-2 py-1 md:py-2 lg:py-4">
                <div class="flex items-center mb-4">
                    <img src="{kesehatan}" alt="Ketentuan" class="w-[18px] md:w-[20px] lg:w-[24px] h-[18px] md:h-[20px] lg:h-[24px]">
                    <p class="font-poppins text-sm md:text-base lg:text-lg text-black font-semibold ml-4">Kesehatan</p>
                </div>
                <p class="font-poppins text-xs lg:text-sm text-black">{detailKelas.ketentuan_kesehatan}</p>
            </div>

            <!-- Ketentuan Kedalaman -->
            <div class="col-span-6 md:col-span-3 lg:col-span-2 py-1 md:py-2 lg:py-4">
                <div class="flex items-center mb-4">
                    <img src="{kedalaman}" alt="Ketentuan" class="w-[18px] md:w-[20px] lg:w-[24px] h-[18px] md:h-[20px] lg:h-[24px]">
                    <p class="font-poppins text-sm md:text-base lg:text-lg text-black font-semibold ml-4">Kedalaman</p>
                </div>
                <p class="font-poppins text-xs lg:text-sm text-black">{detailKelas.ketentuan_kedalaman}</p>
            </div>
        </div>
    </div>
    <div class="bg-primary-blue px-8 md:px-24 lg:px-36 py-6 md:py-12">
        <h1 class="text-base md:text-xl lg:text-2xl text-center md:text-start font-semibold text-neutral-baby-blue  mb-3 md:mb-6">Kemampuan yang akan dipelajari</h1>
        <div class="grid grid-cols-6 gap-4">
            {#each detailKelas.skill as kemampuan}
                <div class="col-span-6 md:col-span-3 lg:col-span-2 py-1 md:py-2 lg:py-4">
                    <div class="flex items-center mb-4">
                        <Icon icon="ei:check" class="w-[20px] md:w-[24px] lg:w-[32px] h-[20px] md:h-[24px] lg:h-[32px]" style="color: #fff" />
                        <p class="font-poppins text-sm md:text-base lg:text-lg text-white font-semibold ml-4">{kemampuan.nama}</p>
                    </div>
                    <p class="font-poppins text-xs lg:text-sm text-white">{kemampuan.deskripsi}</p>
                </div>
            {/each}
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
                                <span class="font-medium text-end">{detailKelas.nama_kelas}</span>
                            </div>
                            <!-- <div class="flex justify-between text-[#090909] font-poppins text-base md:text-lg lg:text-2xl font-light pt-4">
                                <span>Subtotal</span>
                                <span>IDR {detailKelas.nominal_bayar.toLocaleString("id-ID")}</span>
                            </div> -->
                            <!-- <div class="flex justify-between text-[#090909] font-poppins text-base md:text-lg lg:text-2xl font-light pb-4 mb-4 border-b border-gray-300">
                                <span>Diskon</span>
                                <span>IDR {detailKelas.diskon}</span>
                            </div> -->
                            <div class="flex justify-between bg-[#F4F4F4] text-black font-poppins py-2 px-4 rounded-lg font-medium text-base md:text-lg lg:text-2xl">
                                <span>Total Harga :</span>
                                <span>{(detailKelas.nominal_bayar).toLocaleString("id-ID")} IDR</span>
                            </div>
                        </div>
                    </div>
                
                    <!-- Footer Modal -->
                    <div class="px-6 md:px-8 lg:px-10 pb-6 md:pb-8 pt-4 md:pt-8 lg:pt-16">
                        <button type="button" 
                        class="w-full bg-[#007AFF] text-[#FDF8F8] font-poppins font-semibold text-base md:text-xl lg:text-2xl py-2 rounded-md"
                        on:click={() => {
                            showModalPreview = false;
                            showModalQRIS = true;
                          }}
                        >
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
                            <span>{(detailKelas.nominal_bayar).toLocaleString("id-ID")} IDR</span>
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
                            <input type="text" name="idKelas" value={detailKelas.id_kelas} hidden>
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
</div>