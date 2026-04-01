<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import Icon from '@iconify/svelte';
    import user from "$lib/assets/useradmin.png";
	import { PUBLIC_IMAGE_URL } from "$env/static/public";

    const data = $props();
    const acara = data.data.acaraData;

    const anggota = data.data.anggotaData;

    const role = data.data.roleData.data.tipe_admin;
    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

    let selectAll = $state(false);
    let selectedItems = $state([]);

    $effect(() => {
        if (selectAll) {
            selectedItems = anggota.map(item => item.name);
        } else {
            selectedItems = [];
        }
    });

    let showModalBuktiPembayaran = $state(false);
    let selectedBuktiPembayaran: string | null = $state(null);

    function openModalBuktiPembayaran(anggota) {
        selectedBuktiPembayaran = anggota;
        showModalBuktiPembayaran = true;
    }

    let showModalBatal = $state(false);
    let selectedAnggotaBatal = $state(null);

    function openModalBatal(anggota) {
        selectedAnggotaBatal = anggota;
        showModalBatal = true;
    }

    let showModalBuktiPembatalan = $state(false);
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

    let showModalAdd = $state(false);
    let selectedAnggotaAdd = $state(null);

    function openModalAdd(anggota) {
        selectedAnggotaAdd = anggota;
        showModalAdd = true;
    }

    const formatTanggal = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        });
    };

    let today = new Date().toISOString().split("T")[0];
</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Acara" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Acara>Detail Acara" />

    <div class="ml-[340px] pt-32 px-8 pb-12 w-full">
        <div class="w-fit">
            <a href="/admin/acara" class="font-poppins font-semibold text-sm lg:text-lg px-4 lg:px-12 py-1 rounded-md text-bright-white border-2 bg-[#FF3B30] flex items-center flex-shrink-0">
                Kembali
            </a>
        </div>
        <p class="font-poppins text-lg font-medium my-4">{acara.nama_acara}</p>
        <div class="border border-gray-300 w-full p-8 rounded-lg">
            <div class="grid grid-cols-12">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Lokasi Acara</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.lokasi_acara}</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Harga Acara</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.nominal_bayar.toLocaleString("id-ID")} IDR</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Tanggal Mulai</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {formatTanggal(acara.tanggal_mulai)}</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Tanggal Selesai</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {formatTanggal(acara.tanggal_selesai)}</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Jumlah Pertemuan</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.jumlah_pertemuan}x Pertemuan</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Deskripsi Acara</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.deskripsi_acara}</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Skill yang Diajarkan</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: 
                        {#if acara.skill === null}
                            -
                        {:else}
                            {acara.skill.map((skill) => skill.nama).join(", ")}
                        {/if}
                    </p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Instruktur</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.instruktur}</p>
                </div>
            </div>

            <p class="font-poppins text-sm text-[#5B5B5B] mt-4">Foto Acara</p>
            <div class="flex gap-x-4">
                <img src="{PUBLIC_IMAGE_URL}/{acara.foto1}" alt="{acara.nama_acara}" class="h-[150px] object-cover mt-4">
                <img src="{PUBLIC_IMAGE_URL}/{acara.foto2}" alt="{acara.nama_acara}" class="h-[150px] object-cover mt-4">
                <img src="{PUBLIC_IMAGE_URL}/{acara.foto3}" alt="{acara.nama_acara}" class="h-[150px] object-cover mt-4">
                <img src="{PUBLIC_IMAGE_URL}/{acara.foto4}" alt="{acara.nama_acara}" class="h-[150px] object-cover mt-4">
            </div>

            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Jam Keberangkatan</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.jam_keberangkatan}</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Titik Kumpul</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.titik_kumpul}</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Durasi</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.durasi}</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Jumlah Penyelaman</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.jumlah_penyelaman} Penyelaman</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Max Diver/Guide</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.max_diverguide}/Guide</p>
                </div>
            </div>

            <p class="font-poppins font-semibold text-2xl mt-4">Sorotan</p>

            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Deskripsi Sorotan</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.deskripsi_sorotan}</p>
                </div>
            </div>

            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Sorotan</p>
                </div>
                <div class="col-span-10">
                    <ul class="list-disc ml-4">
                        <li class="font-poppins text-sm font-medium ml-1">{acara.sorotan1}</li>
                        <li class="font-poppins text-sm font-medium ml-1">{acara.sorotan2}</li>
                        <li class="font-poppins text-sm font-medium ml-1">{acara.sorotan3}</li>
                        <li class="font-poppins text-sm font-medium ml-1">{acara.sorotan4}</li>
                        <li class="font-poppins text-sm font-medium ml-1">{acara.sorotan5}</li>
                    </ul>
                </div>
            </div>

            <p class="font-poppins font-semibold text-2xl mt-4">Informasi Lengkap</p>

            <div class="grid grid-cols-12 my-4">
                <div class="col-span-4">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Paket Termasuk</p>
                    <ul class="list-disc ml-6">
                        {#each acara.paket_include as paket}
                            <li class="font-poppins text-sm font-medium ml-1">{paket}</li>
                        {/each}

                    </ul>
                </div>
                <div class="col-span-4">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Paket Tidak Termasuk</p>
                    <ul class="list-disc ml-6">
                        {#each acara.paket_exclude as paket}
                            <li class="font-poppins text-sm font-medium ml-1">{paket}</li>
                        {/each}
                    </ul>
                </div>
                <div class="col-span-4">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Syarat dan Ketentuan</p>
                    <ul class="list-disc ml-6">
                        {#each acara.sdank as sdank}
                            <li class="font-poppins text-sm font-medium ml-1">{sdank}</li>
                        {/each}
                    </ul>
                </div>
            </div>

            <div class="flex gap-x-4">
                <a href="/admin/acara/{acara.id_acara}/edit" class="border-[#D2A106] hover:bg-[#D2A106] hover:text-bright-white border-2 text-[#D2A106] font-poppins font-semibold text-lg px-16 py-1 rounded-md">Edit</a>
                {#if anggota == null || anggota.every(a => a.status === 4)}
                    <form method="post" action="?/hapus">
                        <button type="submit" class="border-[#F95D6A] hover:bg-[#F95D6A] hover:text-bright-white border-2 disabled:border-[#8080808C] disabled:text-[#8080808C] disabled:cursor-not-allowed disabled:hover:bg-[8080808C] text-[#F95D6A] font-poppins font-semibold text-lg px-12 py-1 rounded-md">Hapus</button>
                    </form>
                {:else}
                    <button disabled type="submit" class="border-[#F95D6A] hover:bg-[#8080808C] hover:text-bright-white border-2 disabled:border-[#8080808C] disabled:text-[#8080808C] disabled:cursor-not-allowed disabled:hover:bg-[8080808C] text-[#F95D6A] font-poppins font-semibold text-lg px-12 py-1 rounded-md">Hapus</button>
                {/if}
            </div>
        </div>
        <div class="border border-gray-300 w-full mt-4 p-4 rounded-lg">
            <div class="bg-neutral-baby-blue p-4 w-full flex justify-between place-items-center mb-2">
                <p class="font-poppins font-medium text-lg">Peserta Acara</p>
                <!-- <button class="border-[#34C759] border-2 hover:bg-[#34C759] hover:text-bright-white text-[#34C759] font-poppins font-semibold text-base rounded-md px-6 py-1">Beri Sertifikat</button> -->
            </div>
            <div class="overflow-auto">
                <table class="min-w-full text-sm text-left font-poppins">
                    <thead class="bg-neutral-baby-blue font-poppins text-sm font-semibold">
                        <tr>
                        <th class="p-4 text-left">No</th>
                        <th class="p-4 text-left">Nama Anggota</th>
                        <th class="p-4 text-center">Nomor Telepon</th>
                        <th class="p-4 text-center">Bukti Pembayaran</th>
                        <th class="p-4 text-center">Pembatalan</th>
                        <th class="p-4 text-center">Status</th>
                        <th class="p-4 text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="font-poppins font-sm">
                        {#each anggota as item, index}
                            <tr>
                                <td class="py-6 px-4 border-t font-bold text-left">{index + 1}</td>
                                <td class="py-6 px-4 border-t text-left">{item.nama_member}</td>
                                <td class="py-6 px-4 border-t text-center">{item.no_telp}</td>
                                <td class="py-6 px-4 border-t text-center">
                                    {#if item.bukti_pembayaran != ''}
                                        <button on:click={() => openModalBuktiPembayaran(item)} class="underline text-[#007AFF] font-poppins text-sm font-medium">Gambar</button>
                                    {:else}
                                        <p class="cursor-default underline text-[#FF3B30] font-poppins text-sm font-medium">Belum Bayar</p>
                                    {/if}
                                </td>
                                <td class="py-6 px-4 border-t text-center">
                                    {#if item.status == 3 || item.status == 4}
                                        <button on:click={() => openModalBatal(item)} class="bg-[#D9D9D9] text-[#35353A] font-poppins text-sm rounded-2xl px-4 py-1">Lihat</button>
                                    {:else}
                                        <p class="cursor-default font-poppins text-sm font-medium">-</p>
                                    {/if}
                                </td>
                                <td class="py-6 px-4 border-t text-center">
                                    <div class="flex cursor-default justify-center items-center border rounded-xl px-1 font-poppins font-sm font-medium
                                    {item.status === 2 ? 'text-[#007AFF] border-[#007AFF]' : 
                                item.status === 1 ? 'text-[#FF3B30] border-[#FF3B30]' :
                                item.status === 0 ? 'text-[#D2A106] border-[#D2A106]' : 
                                item.status === 4 ? 'text-[#090909] border-[#090909]' :
                                item.status === 3 ? 'text-[#D2A106] border-[#D2A106]' :
                                'text-[#3C3C4380] border-[#3C3C4380]'}">
                                {item.status === 2 ? 'Terdaftar' : 
                                item.status === 1 ? 'Tertolak' : 
                                item.status === 0 ? 'Mendaftar' :
                                item.status === 3 ? 'Membatalkan' :
                                item.status === 4 ? 'Batal' :
                                'Selesai'}
                                    </div>
                                </td>
                                <td class="py-6 px-4 border-t">
                                    <div class="flex justify-center items-center h-full">
                                        {#if item.status == 6}
                                            <button on:click={() => openModalAdd(item)} class="border-[#34C759] border hover:bg-[#34C759] hover:text-bright-white text-[#34C759] font-poppins font-medium text-sm rounded-md px-4 py-1">Beri Sertifikat</button>
                                        {:else if item.status == 7}
                                            <p class="cursor-default font-poppins text-sm font-medium">Sudah Diberi Sertifikat</p>
                                        {:else}
                                            <p class="cursor-default font-poppins text-sm font-medium">-</p>
                                        {/if}
                                    </div>
                                </td>  
                            </tr>
                        {/each}
                    </tbody>
                </table>

                {#if showModalBatal && selectedAnggotaBatal}
                    <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60">
                        <div class="bg-white rounded-2xl shadow-2xl w-[500px]">
                        
                            <!-- Header Modal -->
                            <div class="flex justify-between items-center bg-[#FF3B30] rounded-t-xl p-4 w-full">
                                <h2 class="font-poppins text-2xl font-bold text-white">Pengajuan Pembatalan</h2>
                                <button type="button" on:click={() => showModalBatal = false} class="text-white">
                                    <Icon icon="iwwa:close" class="w-[18px] md:w-[24px] lg:w-[30px] h-[18px] md:h-[24px] lg:h-[30px]" style="color: white" />
                                </button>
                            </div>
                    
                            <!-- Konten Modal -->
                            <div class="py-4 px-6">
                                <p class="font-poppins text-2xl text-black border-b border-gray-300 pb-4 pt-1">Harap periksa dan validasi permohonan pembatalan ini</p>
                                <p class="font-poppins text-xl font-medium text-black pt-4">Alasan Pembatalan</p>
                                <p class="font-poppins text-lg text-[#5B5B5B] lg:py-1">{selectedAnggotaBatal.alasan_pembatalan}</p>
                            </div>
                    
                            <!-- Footer Modal -->
                            <div class="px-10 pb-8 flex justify-center gap-3 md:gap-6 lg:gap-8 mt-4">
                                {#if selectedAnggotaBatal.status == 3}
                                    <form action="?/tolak" method="post">
                                        <input type="number" name="id" value={selectedAnggotaBatal.id} hidden>
                                        <button type="submit" 
                                        class="bg-[#FF3B30] text-[#FDF8F8] font-poppins font-semibold text-base md:text-xl lg:text-xl py-1 md:py-2 px-6 md:px-9 lg:px-12 rounded-md"
                                        >
                                        Tolak
                                        </button>
                                    </form>
                                    <button type="button" 
                                    class="bg-[#34C759] text-[#FDF8F8] font-poppins font-semibold text-base md:text-xl lg:text-xl py-1 md:py-2 px-6 md:px-9 lg:px-12 rounded-md"
                                    on:click={() => {showModalBatal = false; showModalBuktiPembatalan = true;}}>
                                    Setujui
                                    </button>
                                {:else}
                                    <button type="button" 
                                    class="bg-[#FF3B30] text-[#FDF8F8] font-poppins font-semibold text-base md:text-xl lg:text-xl py-1 md:py-2 px-6 md:px-9 lg:px-12 rounded-md"
                                    on:click={() => showModalBatal = false}>
                                    Tutup
                                    </button>
                                {/if}
                            </div>
                        </div>
                    </div>
                {/if}

                {#if showModalBuktiPembatalan && selectedAnggotaBatal}
                    <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60">
                        <div class="bg-white rounded-2xl shadow-2xl w-[500px]">
                            <form action="?/batal" method="post" enctype="multipart/form-data">
                                <input type="number" name="id" value={selectedAnggotaBatal.id} hidden>

                                <div class="flex justify-between items-center bg-[#FF3B30] rounded-t-2xl p-4 w-full">
                                    <h2 class="font-poppins text-xl md:text-2xl lg:text-4xl font-bold text-white">Pengembalian</h2>
                                    <button type="button" on:click={() => showModalBuktiPembatalan = false} class="text-white">
                                        <Icon icon="iwwa:close" class="w-[18px] md:w-[24px] lg:w-[30px] h-[18px] md:h-[24px] lg:h-[30px]" style="color: white" />
                                    </button>
                                </div>
                            
                                <div class="p-4 md:p-6 lg:p-10">
                                    <h3 class="font-poppins text-base md:text-xl lg:text-2xl xl:text-start text-center text-black pb-6">Mohon mengunggah bukti foto pengembalian uang</h3>
                                    <label for="fileInput" class="block bg-gray-100 w-[380px] h-[200px] mx-auto flex items-center justify-center rounded-lg cursor-pointer">
                                        <Icon icon="mdi:image-outline" class="w-[70px] h-[80px] text-gray-500" />
                                    </label>
                                </div>
                            
                                <div class="px-10 pb-6 flex justify-center">
                                    <input bind:this={fileInput} type="file" id="fileInput" name="fileInput" hidden accept="image/*" on:change={handleFileChange}>
                                    <button type="button"
                                        class="bg-[#007AFF] text-white font-poppins font-semibold text-base lg:text-lg py-2 px-6 rounded-md"
                                        on:click={triggerFileUpload}>
                                        Unggah
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                {/if}
            </div>
        </div>
    </div>
</div>

{#if showModalBuktiPembayaran}
    <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60">
        <div class="bg-white rounded-2xl shadow-2xl w-[500px]">
        
            <!-- Header Modal -->
            <div class="flex justify-between items-center bg-[#007AFF] rounded-t-xl p-4 w-full">
                <h2 class="font-poppins text-xl md:text-2xl lg:text-3xl font-bold text-white">Bukti Pembayaran</h2>
                <button type="button" on:click={() => showModalBuktiPembayaran = false} class="text-white">
                    <Icon icon="iwwa:close" class="w-[18px] md:w-[24px] lg:w-[30px] h-[18px] md:h-[24px] lg:h-[30px]" style="color: white" />
                </button>
            </div>
    
            <!-- Konten Modal -->
            <div class="py-4 place-items-center px-4 md:px-10 text-center">
                {#if selectedBuktiPembayaran}
                    <img src="{PUBLIC_IMAGE_URL}/{selectedBuktiPembayaran.bukti_pembayaran}" alt="Bukti Bayar" class="w-[200px] max-h-[500px] h-auto py-4 mx-auto">
                {/if}
            </div>
    
            <!-- Footer Modal -->
            <div class="px-10 pb-8 flex justify-center">
                {#if selectedBuktiPembayaran.status == 0}
                <form action="?/konfirmasi" method="post">
                    <input type="number" name="id" value={selectedBuktiPembayaran.id} hidden>
                    <button type="submit" id="konfirmasi" name="konfirmasi" value=1
                        class="bg-[#FF3B30] mr-2 text-[#FDF8F8] font-poppins font-semibold text-base md:text-xl lg:text-xl py-1 md:py-2 px-6 md:px-9 lg:px-12 rounded-md"
                        >
                        Tolak
                    </button>
                    <button type="submit" id="konfirmasi" name="konfirmasi" value=2
                        class="bg-[#007AFF] text-[#FDF8F8] font-poppins font-semibold text-base md:text-xl lg:text-xl py-1 md:py-2 px-2 md:px-4 lg:px-6 rounded-md"
                        >
                        Konfirmasi
                    </button>
                </form>
                {:else}
                <button type="button" 
                    class="bg-[#007AFF] text-[#FDF8F8] font-poppins font-semibold text-base md:text-xl lg:text-xl py-1 md:py-2 px-6 md:px-9 lg:px-12 rounded-md"
                    on:click={() => showModalBuktiPembayaran = false}>
                    Tutup
                </button>
                {/if}
            </div>
        </div>
    </div>
{/if}

<!-- Modal Add -->
{#if showModalAdd}
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <form method="post" action="?/upload" enctype="multipart/form-data">
            <input type="hidden" name="type" value=0>
            <input type="hidden" name="id_member" value={selectedAnggotaAdd.id_member}>
            <input type="hidden" name="id_anggota" value={selectedAnggotaAdd.id}>
            <div class="max-h-[630px] w-[750px] overflow-y-scroll rounded-xl bg-white shadow-2xl">
                <!-- Header Modal -->
                <div
                    class="flex w-full items-center justify-between rounded-t-xl border-b border-gray-700 p-6"
                >
                    <h2 class="font-poppins text-2xl font-semibold text-[#1E1E1E]">
                        Beri Sertifikat
                    </h2>
                    <button type="button" on:click={() => (showModalAdd = false)} class="text-white">
                        <Icon icon="iwwa:close" width="30" height="30" style="color: black" />
                    </button>
                </div>

                <!-- Konten Modal -->
                <div class="px-8 pt-4">
                    <div class="mb-2 grid grid-cols-8 gap-4">
                        <div class="col-span-8">
                            <label for="nama_ls" class="font-poppins text-base font-semibold text-[#1E1E1E]"
                                >Nama Sertifikat</label
                            >
                            <input
                                type="text"
                                name="nama_ls"
                                id="nama_ls"
                                readonly
                                value="{acara.nama_acara}"
                                class="font-poppins readonly:cursor-not-allowed mt-2 w-full rounded-lg border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
                            />
                        </div>
                        <div class="col-span-8">
                            <label for="id_ls" class="font-poppins text-base font-semibold text-[#1E1E1E]"
                                >Nomor Registrasi Peserta</label
                            >
                            <input
                                type="text"
                                name="id_ls"
                                id="id_ls"
                                placeholder="Nomor Registrasi Peserta"
                                class="font-poppins mt-2 w-full rounded-lg border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
                            />
                        </div>
                        <div class="col-span-4">
                            <label for="lokasi" class="font-poppins text-base font-semibold text-[#1E1E1E]"
                                >Lokasi Kegiatan</label
                            >
                            <input
                                type="text"
                                name="lokasi"
                                id="lokasi"
                                value="{acara.lokasi_acara}"
                                disabled
                                class="font-poppins disabled:cursor-not-allowed mt-2 w-full rounded-lg border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
                            />
                        </div>
                        <div class="col-span-4">
                            <label for="tgl" class="font-poppins text-base font-semibold text-[#1E1E1E]"
                                >Tanggal Lisensi</label
                            >
                            <input
                                type="date"
                                name="tgl"
                                id="tgl"
                                value={today}
                                class="font-poppins mt-2 w-full rounded-lg border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
                            />
                        </div>
                        <div class="col-span-8">
                            <label
                                for="instansi"
                                class="font-poppins text-base font-semibold text-[#1E1E1E]"
                                >Instansi Yang Mengeluarkan</label
                            >
                            <input
                                type="text"
                                value="Surabaya Diving Community"
                                disabled
                                class="font-poppins disabled:cursor-not-allowed mt-2 w-full rounded-lg border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
                            />

                            <input type="hidden" id="instansi" name="instansi" value=3 />
                        </div>
                        <div class="col-span-4">
                            <label
                                for="nama_instruktur"
                                class="font-poppins text-base font-semibold text-[#1E1E1E]"
                                >Nama Instruktur</label
                            >
                            <input
                                type="text"
                                name="nama_instruktur"
                                id="nama_instruktur"
                                value="{acara.instruktur}"
                                readonly
                                class="font-poppins readonly:cursor-not-allowed mt-2 w-full rounded-lg border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
                            />
                        </div>
                        <div class="col-span-4">
                            <label
                                for="noreg_instruktur"
                                class="font-poppins text-base font-semibold text-[#1E1E1E]"
                                >Nomor Registrasi Instruktur</label
                            >
                            <input
                                type="text"
                                name="noreg_instruktur"
                                id="noreg_instruktur"
                                value="{acara.noreg_instruktur}"
                                readonly
                                class="font-poppins readonly:cursor-not-allowed mt-2 w-full rounded-lg border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
                            />
                        </div>
                        <div class="col-span-8">
                            <label for="foto_ls" class="font-poppins text-base font-semibold text-[#1E1E1E]"
                                >Unggah Foto</label
                            >
                            <input
                                type="file"
                                name="foto_ls"
                                id="foto_ls"
                                class="font-poppins mt-2 w-full rounded-lg border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
                            />
                        </div>
                        <div class="col-span-8">
                            <label for="skill" class="font-poppins text-base font-semibold text-[#1E1E1E]"
                                >Skill</label
                            >
                            <div class="my-2 flex flex-wrap gap-2">
                                {#each acara.skill as skill}
                                    <input type="hidden" name="selectedSkills" value={skill.id} />
                                    <div
                                        class="flex flex-wrap items-center rounded-lg border border-[#5B5B5B] bg-transparent px-3 py-1"
                                    >
                                        <span class="font-poppins whitespace-nowrap text-sm text-[#5B5B5B]"
                                            >{skill.nama}</span
                                        >
                                    </div>
                                {/each}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Footer Modal -->
                <div class="px-8 pb-4">
                    <button
                        type="submit"
                        class="text-bright-white font-poppins w-full rounded-md bg-[#007AFF] py-2 text-base font-semibold hover:brightness-90"
                    >
                        Tambahkan
                    </button>
                </div>
            </div>
        </form>
    </div>
{/if}
