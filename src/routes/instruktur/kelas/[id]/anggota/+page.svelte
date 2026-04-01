<script lang="ts">
    import Sidebar from "$lib/components/SidebarInstruktur.svelte";
    import Navbar from "$lib/components/NavbarInstruktur.svelte";
    import Icon from '@iconify/svelte';
    import user from "$lib/assets/useradmin.png";
    import userm from "$lib/assets/userhitam.png";
    import { writable } from "svelte/store";
	import { PUBLIC_IMAGE_URL } from "$env/static/public";

    const data = $props();
    
    const anggota = data.data.data;
    const kelas = data.data.kelasData;
    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;
    
    const presensiData = data.data.presensiData.data;
    $inspect(presensiData);

    function getStatus(id_member, pertemuan) {
        if (presensiData == null) {
            return 2;
        }
        let status = 2; // default: tidak hadir
        
        for (let i = 0; i < presensiData.length; i++) {
            if (presensiData[i].pertemuan === pertemuan) {
                const presensiList = presensiData[i].presensi;
                for (let j = 0; j < presensiList.length; j++) {
                    if (presensiList[j].id_member === id_member) {
                        status = presensiList[j].status;
                        break;
                    }
                }
                break;
            }
        }

        return status;
    }

    function getJumlahHadir(pertemuan) {
        if (presensiData == null) {
            return 0;
        }
        for (let i = 0; i < presensiData.length; i++) {
            if (presensiData[i].pertemuan === pertemuan) {
                let count = 0;
                const list = presensiData[i].presensi;
                for (let j = 0; j < list.length; j++) {
                    if (list[j].status === 1) {
                        count++;
                    }
                }
                return count;
            }
        }
        return 0;
    }
    
    let pertemuanList = $state([]);
    if(anggota != null){
        pertemuanList = Array.from({ length: kelas.jumlah_pertemuan }, (_, i) => ({
            id: i + 1,
            nama: `Pertemuan ${i + 1}`,
            tanggal_mulai: kelas.tanggal_mulai,
            tanggal_selesai: kelas.tanggal_selesai,
            anggota: anggota
        }));
    }

    let activeTab = $state("Anggota");
    let title = $state("Daftar Anggota Kelas");

    function setTab(tabName) {
        activeTab = tabName;
    }

    function setTitle(titleName) {
        title = titleName;
    }

    let openDetails = writable({});

    function toggleDetail(index) {
        openDetails.update((details) => {
        return { [index]: !details[index] };
        });
    }

    let showModalPenilaian = $state(writable<Record<number, boolean>>({}));
    let showModalAbsen = $state(writable<Record<number, boolean>>({}));
    let showModalSelesai = $state(false);

    function toggleModalSelesai() {
        if (showModalSelesai == false) {
            showModalSelesai = true;
        } else {
            showModalSelesai = false;
        }
    }

    function toggleModalPenilaian(id: number) {
        showModalPenilaian.update(state => ({
            ...state,
            [id]: !state[id]
        }));
    }

    function toggleModalAbsen(id: number) {
        showModalAbsen.update(state => ({
            ...state,
            [id]: !state[id]
        }));
    }

    let presensi = writable({});

    function togglePresensi(id, status) {
        presensi.update((p) => ({
            ...p,
            [id]: status
        }));
    }

    async function handleSubmit(event) {
        const form = event.target;
        const formData = new FormData(form);

        const presensiVal = ($presensi);

        formData.set('presensi', JSON.stringify(presensiVal));

        const res = await fetch('?/absen', {
            method: 'POST',
            body: formData
        });

        if (res.ok) {
            activeTab = "Absensi";
            location.reload();
        } else {
            alert('Gagal mengirim presensi');
        }
    }
</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Kelas" />

    <Navbar profile={profileImage} nama={profileName} {title} />

    <div class="ml-[300px] pt-32 px-4 pb-12 w-full">
        <div class="w-fit">
			<a
				href="/instruktur/kelas/{kelas.id_kelas}"
				class="font-poppins text-bright-white flex flex-shrink-0 items-center rounded-md border-2 bg-[#FF3B30] px-4 py-1 text-sm font-semibold lg:px-12 lg:text-lg"
			>
				Kembali
			</a>
		</div>
        <div class="flex px-2 mt-5">
            <button class="font-poppins font-medium text-xl px-4 py-2"
                class:bg-bluee={activeTab === "Anggota"}
                class:text-bright-white={activeTab === "Anggota"}
                class:text-bluee={activeTab !== "Anggota"}
                class:bg-bright-white={activeTab !== "Anggota"}
                on:click={() => setTab("Anggota")}
                on:click={() => setTitle("Daftar Anggota Kelas")}>
                Anggota
            </button>
            <button class="font-poppins font-medium text-xl px-4 py-2"
                class:bg-bluee={activeTab === "Absensi"}
                class:text-bright-white={activeTab === "Absensi"}
                class:text-bluee={activeTab !== "Absensi"}
                class:bg-bright-white={activeTab !== "Absensi"}
                on:click={() => setTab("Absensi")}
                on:click={() => setTitle("Absensi Anggota Kelas")}>
                Absensi
            </button>
        </div>
        <div class="border border-gray-300 rounded-lg w-full">
            {#if activeTab === "Anggota"}
                <div class="px-4 py-8">
                    <!-- Search, Filter -->
                    <!-- <div class="flex justify-between gap-4">
                        <input type="text" placeholder="Cari" 
                            class="py-2 px-4 border border-[#017CA3] rounded-md text-16px text-[#017CA3] placeholder-opacity-50">
                        <button class="py-2 px-6 justify-start border border-[#017CA3] rounded-md text-16px text-[#017CA3] flex items-center">
                            <Icon icon="famicons:filter" width="18" height="18" class="mr-2" /> Filter
                        </button>
                    </div> -->

                    <!-- Anggota -->
                    <div class="grid grid-cols-3 gap-4">
                        {#each anggota as anggota (anggota.id)}
                            <div class="border border-gray-300 rounded-lg shadow-md grid grid-cols-12 items-center gap-4 px-6 py-4">
                                <div class="col-span-3">
                                    {#if anggota.profil != ""}
                                        <img src="{PUBLIC_IMAGE_URL}/{anggota.profil}" alt="" class="w-[80px] h-[80px] object-cover rounded-full">
                                    {:else}
                                        <img src="{userm}" alt="" class="w-[80px] h-[80px] object-cover rounded-full">
                                    {/if}
                                </div>
                                <div class="grid grid-rows-3 col-span-8">
                                    <div class="row-span-2 items-center flex">
                                        <p class="font-poppins text-lg text-black">{anggota.nama_member}</p>
                                    </div>
                                    <div class="row-span-1 items-center flex justify-between">
                                        <!-- <p class="font-poppins text-base text-[#5B5B5B]">{anggota.code}</p> -->
                                        <p class="font-poppins text-base font-medium bg-opacity-20 rounded-md py-1"
                                        class:bg-greenn={anggota.penilaian == 1}
                                        class:text-greenn={anggota.penilaian == 1}
                                        class:px-8={anggota.penilaian == 1}
                                        class:bg-tab-nav={anggota.penilaian == 0}
                                        class:text-tab-nav={anggota.penilaian == 0}
                                        class:px-2={anggota.penilaian == 0 || anggota.penilaian == 2}
                                        class:bg-redd={anggota.penilaian == 2}
                                        class:text-redd={anggota.penilaian == 2}>
                                        {#if anggota.penilaian == 1} Lulus {:else if anggota.penilaian == 0} Belum Nilai {:else} Tidak Lulus {/if}</p>
                                    </div>
                                </div>
                                <div class="col-span-1">
                                    <button class="flex items-center mt-4 cursor-pointer" on:click={() => toggleDetail(anggota.id)}>
                                        {#if $openDetails[anggota.id]}
                                            <Icon icon="ep:arrow-up" width="24" height="24"  style="color: black" />
                                        {:else}
                                            <Icon icon="ep:arrow-down" width="24" height="24"  style="color: black" />
                                        {/if}
                                    </button>
                                </div>
                                {#if $openDetails[anggota.id]}
                                    <div class="col-span-12 grid grid-cols-5 gap-2 border-t border-gray-300">
                                        <div class="col-span-2">
                                            <p class="font-medium font-poppins text-md text-black mt-2">No Telpon</p>
                                            <p class="font-medium font-poppins text-md text-black mt-2">Jenis Kelamin</p>
                                            <p class="font-medium font-poppins text-md text-black mt-2">Tanggal Lahir</p>
                                        </div>
                                        <div class="col-span-3">
                                            <p class="font-poppins text-md text-tab-nav mt-2">{anggota.no_telp}</p>
                                            <p class="font-poppins text-md text-tab-nav mt-2">{anggota.gender}</p>
                                            <p class="font-poppins text-md text-tab-nav mt-2">{new Date(anggota.tanggal_lahir).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
                                        </div>
                                        <div class="col-span-3"></div>
                                        <div class="col-span-2 flex justify-end">
                                            {#if anggota.penilaian == 0}
                                                <button class="font-poppins rounded-md text-bright-white bg-bluee text-lg font-medium p-2" on:click={() => toggleModalPenilaian(anggota.id)}>Beri Penilaian</button>
                                            {:else}
                                                <button class="font-poppins rounded-md text-bright-white bg-bluee text-lg font-medium p-2" on:click={() => toggleModalPenilaian(anggota.id)}>Lihat Penilaian</button>
                                            {/if}
                                        </div>
                                    </div>
                                {/if}
                            </div>

                            <!-- Modal -->
                            {#if $showModalPenilaian[anggota.id]}
                                <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                                    <div class="bg-white rounded-2xl shadow-2xl w-[650px] max-h-[690px]">
                                        <form action="?/penilaian" method="post">
                                            <input type="hidden" name="id" value="{anggota.id}">
                                            <!-- Header Modal -->
                                            <div class="flex justify-between items-center bg-[#007AFF] rounded-t-2xl p-4 w-full">
                                                <h2 class="font-poppins text-2xl font-bold text-white">Penilaian</h2>
                                                <button type="button" on:click={() => toggleModalPenilaian(anggota.id)} class="text-white">
                                                    <Icon icon="iwwa:close" width="30" height="30"  style="color: white" />
                                                </button>
                                            </div>
                                        
                                            <!-- Konten Modal -->
                                            <div class="p-8">
                                                <h3 class="font-poppins font-medium text-lg text-black">Kelas</h3>
                                                <p class="font-poppins font-medium text-lg text-[#5B5B5B]">{kelas.nama_kelas}</p>
                                                <h3 class="font-poppins font-medium text-lg text-black mt-2">Nama Anggota</h3>
                                                <p class="font-poppins font-medium text-lg text-[#5B5B5B]">{anggota.nama_member}</p>
                                                <h3 class="font-poppins font-medium text-lg text-black mt-2">Penilaian</h3>
                                                {#if anggota.penilaian == 0}
                                                <select name="penilaian" id="penilaian" class="font-poppins text-tab-nav text-base border border-gray-300 rounded-md py-2">
                                                    <option selected disabled>Belum Nilai</option>
                                                    <option value=1>Lulus</option>
                                                    <option value=2>Tidak Lulus</option>
                                                </select>
                                                {:else}
                                                <p class="font-poppins font-medium text-lg text-[#5B5B5B]">{anggota.penilaian == 1 ? 'Lulus' : 'Tidak Lulus'}</p>
                                                {/if}
                                                <h3 class="font-poppins font-medium text-lg text-black mt-2">Alasan/Komentar</h3>
                                                {#if anggota.penilaian == 0}
                                                <textarea 
                                                    name="alasan" 
                                                    id="alasan" 
                                                    placeholder="Masukan alasan penilaian atau komentar untuk anggota" 
                                                    class="w-full h-[120px] mt-1 border border-gray-300 p-4 rounded-md font-poppins text-black placeholder:font-poppins placeholder:text-[#5B5B5BD1] placeholder:text-lg text-lg resize-none text-start align-top"
                                                ></textarea>
                                                {:else}
                                                <p class="font-poppins font-medium text-lg text-[#5B5B5B]">{anggota.alasan_penilaian}</p>
                                                {/if}
                                            </div>
                                            
                                            <!-- Footer Modal -->
                                            <div class="px-10 pb-8 flex justify-end">
                                                {#if anggota.penilaian == 0}
                                                <button type="submit" 
                                                class="bg-[#007AFF] text-[#FDF8F8] font-poppins font-semibold text-lg px-8 py-2 rounded-md">
                                                Kirim
                                                </button>
                                                {:else}
                                                <button type="button" 
                                                class="bg-[#007AFF] text-[#FDF8F8] font-poppins font-semibold text-lg px-8 py-2 rounded-md"
                                                on:click={() => toggleModalPenilaian(anggota.id)}>
                                                Tutup
                                                </button>
                                                {/if}
                                            </div>
                                        </form>
                                    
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
                                
                                        <!-- Tombol -->
                                        <button type="button" 
                                            class="bg-[#007AFF] text-white font-poppins font-semibold text-xs md:text-sm px-8 py-2 rounded-md"
                                            on:click={toggleModalSelesai}>
                                            Selesai
                                        </button>
                                    </div>
                                </div>                        
                            {/if}
                    {/each}
                </div>
            </div>
                

            {:else if activeTab === "Absensi"}
                <div class="grid grid-cols-3 gap-4 p-4 w-full">
                    {#each pertemuanList as prt}
                        <div class="w-full border border-gray-300 rounded-lg shadow-md grid grid-rows-2 items-center gap-4 px-6 py-4">
                            <div class="flex justify-between border-b-2 items-center">
                                <div>
                                    <p class="font-poppins font-semibold text-2xl text-black">Pertemuan {prt.id}</p>
                                    <p class="font-poppins text-lg text-tab-nav">{prt.tanggal_mulai ? new Date(kelas.tanggal_mulai).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '-'} - {prt.tanggal_selesai ? new Date(kelas.tanggal_selesai).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '-'}</p>
                                </div>
                                <button class="text-bright-white font-poppins text-base font-semibold bg-bluee py-2 px-6 rounded-lg" on:click={() => toggleModalAbsen(prt.id)}>Presensi</button>
                            </div>
                            <div class="flex justify-between">
                                <div>
                                    <p class="font-poppins text-xl text-tab-nav font-medium">Instruktur:</p>
                                    <p class="font-poppins text-lg text-tab-nav">{profileName}</p>
                                </div>
                                <div class="text-right">
                                    <p class="font-poppins text-xl text-tab-nav font-medium">Kehadiran</p>
                                    <p class="font-poppins text-lg text-tab-nav">{getJumlahHadir(prt.id)}/{anggota.length}</p>
                                </div>
                            </div>
                        </div>

                        <!-- Modal -->
                        {#if $showModalAbsen[prt.id]}
                            <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                                <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[690px]">
                                    <form action="?/absen" method="post" on:submit|preventDefault={handleSubmit}>
                                    <input type="hidden" name="id_pertemuan" value={prt.id}>
                                    <input type="hidden" name="presensi" value={JSON.stringify(presensi)}>
                                    <!-- Header Modal -->
                                    <div class="p-6 border-b flex justify-between items-center">
                                        <h3 class="font-poppins font-semibold text-2xl text-black">Presensi Pertemuan {prt.id}</h3>
                                        <button type="button" on:click={() => toggleModalAbsen(prt.id)} class="text-white">
                                            <Icon icon="iwwa:close" width="26" height="26"  style="color: black" />
                                        </button>
                                    </div>

                                    <!-- Tabel Presensi -->
                                    <div class="p-6 overflow-y-auto max-h-[500px]">
                                        <table class="w-full border-collapse">
                                            <thead class="bg-neutral-baby-blue text-left">
                                                <tr class="font-poppins font-semibold text-md text-[#101018]">
                                                    <th class="px-4 py-2 text-center">No</th>
                                                    <th class="px-4 py-2">Nama Anggota</th>
                                                    <th class="px-4 py-2 text-center">Hadir</th>
                                                    <th class="px-4 py-2 text-center">Tidak Hadir</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {#each prt.anggota as anggota, index}
                                                    <tr class="border-b font-poppins text-md text-[#35353A]">
                                                        <td class="px-4 py-2 text-center">{index + 1}</td>
                                                        <td class="px-4 py-2">{anggota.nama_member}</td>
                                                        <td class="px-4 py-2 text-center">
                                                            <input 
                                                                type="radio" 
                                                                name="{anggota.id_member}"
                                                                checked={getStatus(anggota.id_member, prt.id) === 1}
                                                                on:change={() => togglePresensi(anggota.id_member, 1)}
                                                            />
                                                        </td>
                                                        <td class="px-4 py-2 text-center">
                                                            <input 
                                                                type="radio" 
                                                                name="{anggota.id_member}"
                                                                checked={getStatus(anggota.id_member, prt.id) === 2}
                                                                on:change={() => togglePresensi(anggota.id_member, 2)}
                                                            />
                                                        </td>
                                                    </tr>
                                                {/each}
                                            </tbody>
                                        </table>
                                    </div>
                            
                                    <!-- Footer Modal -->
                                    <div class="px-10 pb-6 flex justify-end">
                                        <button 
                                            type="submit" 
                                            class="bg-[#007AFF] text-white font-poppins font-semibold text-lg px-12 py-2 rounded-md"
                                            >
                                            Simpan
                                        </button>
                                    </div>
                                </div>
                            </div>
                        {/if}

                    {/each}
                </div>
            {/if}
        </div>

    </div>
</div>

