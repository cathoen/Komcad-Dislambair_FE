<script lang="ts">
    import Sidebar from "$lib/components/SidebarInstruktur.svelte";
    import Navbar from "$lib/components/NavbarInstruktur.svelte";
    import Icon from '@iconify/svelte';
    import userm from "$lib/assets/userhitam.png";
    import user from "$lib/assets/useradmin.png";
    import { writable } from "svelte/store";
	import { PUBLIC_IMAGE_URL } from "$env/static/public";

    const data = $props();

    const anggota = data.data.data;
    const acara = data.data.acaraData;
    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;
    
    const presensiData = data.data.presensiData.data;
    $inspect(data);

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
        pertemuanList = Array.from({ length: acara.jumlah_pertemuan }, (_, i) => ({
            id: i + 1,
            nama: `Pertemuan ${i + 1}`,
            tanggal_mulai: acara.tanggal_mulai,
            tanggal_selesai: acara.tanggal_selesai,
            anggota: anggota
        }));
    }

    let activeTab = $state("Peserta");
    let title = $state("Daftar Partisipan Acara");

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

    let showModalAbsen = $state(writable<Record<number, boolean>>({}));
    let showModalSelesai = $state(false);

    function toggleModalSelesai() {
        if (showModalSelesai == false) {
            showModalSelesai = true;
        } else {
            showModalSelesai = false;
        }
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
            location.reload();
        } else {
            alert('Gagal mengirim presensi');
        }
    }
</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Acara" />

    <Navbar profile={profileImage} nama={profileName} {title} />

    <div class="ml-[300px] pt-32 px-4 pb-12 w-full">
        <div class="w-fit">
            <a href="/instruktur/acara/{acara.id_acara}" class="font-poppins font-semibold text-sm lg:text-lg px-4 lg:px-12 py-1 rounded-md text-bright-white border-2 bg-[#FF3B30] flex items-center flex-shrink-0">
                Kembali
            </a>
        </div>
        <div class="flex px-2 mt-5">
            <button class="font-poppins font-medium text-xl px-4 py-2"
                class:bg-bluee={activeTab === "Peserta"}
                class:text-bright-white={activeTab === "Peserta"}
                class:text-bluee={activeTab !== "Peserta"}
                class:bg-bright-white={activeTab !== "Peserta"}
                on:click={() => setTab("Peserta")}
                on:click={() => setTitle("Daftar Partisipan Acara")}>
                Peserta
            </button>
            <button class="font-poppins font-medium text-xl px-4 py-2"
                class:bg-bluee={activeTab === "Absensi"}
                class:text-bright-white={activeTab === "Absensi"}
                class:text-bluee={activeTab !== "Absensi"}
                class:bg-bright-white={activeTab !== "Absensi"}
                on:click={() => setTab("Absensi")}
                on:click={() => setTitle("Absensi Peserta Acara")}>
                Absensi
            </button>
        </div>
        <div class="border border-gray-300 rounded-lg w-full">
            {#if activeTab === "Peserta"}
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
                                <div class="col-span-8 items-center flex">
                                    <p class="font-poppins text-lg text-black">{anggota.nama_member}</p>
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
                                    </div>
                                {/if}
                            </div>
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
                                    <p class="font-poppins text-lg text-tab-nav">{prt.tanggal_mulai ? new Date(acara.tanggal_mulai).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '-'} - {prt.tanggal_selesai ? new Date(acara.tanggal_selesai).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '-'}</p>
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

