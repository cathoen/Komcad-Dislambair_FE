<script lang="ts">
    import Sidebar from "$lib/components/SidebarInstruktur.svelte";
    import Navbar from "$lib/components/NavbarInstruktur.svelte";

    import dummyphoto from "$lib/assets/dummy-photo.png";
    import dummyphotokelas from "$lib/assets/dummyphoto-kelas.png";
    import { writable } from "svelte/store";
    import { page } from "$app/stores";
    import { derived } from "svelte/store";

    const data = $props();

    import Icon from '@iconify/svelte';

    let nama = "Budi";

    let anggota = [
        {
            id: 1,
            name: "Rivanco Setiawan",
            photo: dummyphotokelas,
            code: "123456",
            status: 0,
            no_telp: "08123456789",
            gender: 0,
            tgl_lahir: "01 Januari 2002",
            email: "rivanco@gmail.com",
        },
        {
            id: 2,
            name: "Nicholas Kenneth Prasetya Nicholas",
            photo: dummyphotokelas,
            code: "123456",
            status: 1,
            no_telp: "08123456789",
            gender: 0,
            tgl_lahir: "26 Maret 2004",
            email: "nicholas@gmail.com",
        },
        {
            id: 3,
            name: "Budi UwU",
            photo: dummyphotokelas,
            code: "123456",
            status: 2,
            no_telp: "08123456789",
            gender: 0,
            tgl_lahir: "27 Februari 2003",
            email: "budi@gmail.com",
        },
        {
            id: 4,
            name: "Lalala Bababa",
            photo: dummyphotokelas,
            code: "123456",
            status: 2,
            no_telp: "08123456789",
            gender: 0,
            tgl_lahir: "01 Desember 2005",
            email: "lalala@gmail.com",
        }
    ];

    let kelas = [
        {
            id: 1,
            judul: "Kelas 1",
            lokasi: "Jakarta",
            tempat: "Gedung A",
            tglMulai: "12/12/2025",
            tglSelesai: "14/12/2025",
            anggota: 4
        },
        {
            id: 2,
            judul: "Kelas 2",
            lokasi: "Jakarta",
            tempat: "Gedung B",
            tglMulai: "12/12/2025",
            tglSelesai: "14/12/2025",
            anggota: 4
        },
        {
            id: 3,
            judul: "Kelas 3",
            lokasi: "Jakarta",
            tempat: "Gedung C",
            tglMulai: "12/12/2025",
            tglSelesai: "14/12/2025",
            anggota: 4
        },
        {
            id: 4,
            judul: "Kelas 4",
            lokasi: "Jakarta",
            tempat: "Gedung D",
            tglMulai: "12/12/2025",
            tglSelesai: "14/12/2025",
            anggota: 4
        },
        {
            id: 5,
            judul: "Kelas 5",
            lokasi: "Jakarta",
            tempat: "Gedung E",
            tglMulai: "12/12/2025",
            tglSelesai: "14/12/2025",
            anggota: 4
        }
    ];

    let pertemuan = [
        {
            id: 1,
            judul: "Pertemuan 1",
            hari: "Senin",
            tanggal: "12/12/2025",
            anggota: [
                {
                    id: 1,
                    name: "Rivanco Setiawan",
                    code: "123456",
                    status: 0,
                },
                {
                    id: 2,
                    name: "Nicholas Kenneth Prasetya Nicholas",
                    code: "123456",
                    status: 1,
                },
                {
                    id: 3,
                    name: "Budi UwU",
                    code: "123456",
                    status: 2,
                }
            ]
        },
        {
            id: 2,
            judul: "Pertemuan 2",
            hari: "Selasa",
            tanggal: "13/12/2025",
            anggota: [
                {
                    id: 1,
                    name: "Rivanco Setiawan",
                    code: "123456",
                    status: 0,
                },
                {
                    id: 2,
                    name: "Nicholas Kenneth Prasetya Nicholas",
                    code: "123456",
                    status: 1,
                },
                {
                    id: 3,
                    name: "Budi UwU",
                    code: "123456",
                    status: 2,
                }
            ]
        },
        {
            id: 3,
            judul: "Pertemuan 3",
            hari: "Rabu",
            tanggal: "14/12/2025",
            anggota: [
                {
                    id: 1,
                    name: "Rivanco Setiawan",
                    code: "123456",
                    status: 0,
                },
                {
                    id: 2,
                    name: "Nicholas Kenneth Prasetya Nicholas",
                    code: "123456",
                    status: 1,
                },
                {
                    id: 3,
                    name: "Budi UwU",
                    code: "123456",
                    status: 2,
                }
            ]
        }
    ];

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
        return { ...details, [index]: !details[index] };
        });
    }

    const selectedClass = derived(page, ($page) => {
        return kelas.find(item => item.id === Number($page.params.id));
    });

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

    function simpanPresensi() {
        console.log("Presensi disimpan:", $presensi);
    }
</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Kelas" />

    <Navbar profile={dummyphoto} {nama} {title} />

    <div class="ml-[300px] pt-32 px-4 pb-12 w-full">
        <div class="flex px-2">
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
                    <div class="flex justify-between gap-4">
                        <input type="text" placeholder="Cari" 
                            class="py-2 px-4 border border-[#017CA3] rounded-md text-16px text-[#017CA3] placeholder-opacity-50">
                        <button class="py-2 px-6 justify-start border border-[#017CA3] rounded-md text-16px text-[#017CA3] flex items-center">
                            <Icon icon="famicons:filter" width="18" height="18" class="mr-2" /> Filter
                        </button>
                    </div>

                    <!-- Anggota -->
                    <div class="grid grid-cols-3 gap-4 mt-4">
                        {#each anggota as anggota (anggota.id)}
                            <div class="border border-gray-300 rounded-lg shadow-md grid grid-cols-12 items-center gap-4 px-6 py-4">
                                <div class="col-span-3">
                                    <img src="{anggota.photo}" alt="" class="w-[80px] h-[80px] object-cover rounded-full">
                                </div>
                                <div class="grid grid-rows-3 col-span-8">
                                    <div class="row-span-2 items-center flex">
                                        <p class="font-poppins text-lg text-black">{anggota.name}</p>
                                    </div>
                                    <div class="row-span-1 items-center flex justify-between">
                                        <p class="font-poppins text-base text-[#5B5B5B]">{anggota.code}</p>
                                        <p class="font-poppins text-base font-medium bg-opacity-20 rounded-md py-1"
                                        class:bg-greenn={anggota.status == 1}
                                        class:text-greenn={anggota.status == 1}
                                        class:px-8={anggota.status == 1}
                                        class:bg-tab-nav={anggota.status == 0}
                                        class:text-tab-nav={anggota.status == 0}
                                        class:px-2={anggota.status == 0 || anggota.status == 2}
                                        class:bg-redd={anggota.status == 2}
                                        class:text-redd={anggota.status == 2}>
                                        {#if anggota.status == 1} Lulus {:else if anggota.status == 0} Belum Nilai {:else} Tidak Lulus {/if}</p>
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
                                            <p class="font-medium font-poppins text-md text-black mt-2">Email</p>
                                        </div>
                                        <div class="col-span-3">
                                            <p class="font-poppins text-md text-tab-nav mt-2">{anggota.no_telp}</p>
                                            <p class="font-poppins text-md text-tab-nav mt-2">{#if anggota.gender == 0} Laki-laki {:else} Perempuan {/if}</p>
                                            <p class="font-poppins text-md text-tab-nav mt-2">{anggota.tgl_lahir}</p>
                                            <p class="font-poppins text-md text-tab-nav mt-2">{anggota.email}</p>
                                        </div>
                                        <div class="col-span-3"></div>
                                        <div class="col-span-2 flex justify-end">
                                            {#if anggota.status == 0}
                                                <button class="font-poppins rounded-md text-bright-white bg-bluee text-lg font-medium p-2" on:click={() => toggleModalPenilaian(anggota.id)}>Beri Penilaian</button>
                                            {/if}
                                        </div>
                                    </div>
                                {/if}
                            </div>

                            <!-- Modal -->
                            {#if $showModalPenilaian[anggota.id]}
                                <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                                    <div class="bg-white rounded-2xl shadow-2xl w-[650px] max-h-[690px]">
                                    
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
                                            <p class="font-poppins font-medium text-lg text-[#5B5B5B]">{$selectedClass?.judul}</p>
                                            <h3 class="font-poppins font-medium text-lg text-black mt-2">Nama Anggota</h3>
                                            <p class="font-poppins font-medium text-lg text-[#5B5B5B]">{anggota.name}</p>
                                            <h3 class="font-poppins font-medium text-lg text-black mt-2">Penilaian</h3>
                                            <select name="penilaian" id="penilaian" class="font-poppins text-tab-nav text-base border border-gray-300 rounded-md py-2">
                                                <option selected disabled value="1">Belum Nilai</option>
                                                <option value="0">Lulus</option>
                                                <option value="2">Tidak Lulus</option>
                                            </select>
                                            <h3 class="font-poppins font-medium text-lg text-black mt-2">Alasan/Komentar</h3>
                                            <textarea 
                                                name="alasan" 
                                                id="alasan" 
                                                placeholder="Masukan alasan penilaian atau komentar untuk anggota" 
                                                class="w-full h-[120px] mt-1 border border-gray-300 p-4 rounded-md font-poppins text-black placeholder:font-poppins placeholder:text-[#5B5B5BD1] placeholder:text-lg text-lg resize-none text-start align-top"
                                            ></textarea>
                                        </div>
                                    
                                        <!-- Footer Modal -->
                                        <div class="px-10 pb-8 flex justify-end">
                                            <button type="button" 
                                            class="bg-[#007AFF] text-[#FDF8F8] font-poppins font-semibold text-lg px-8 py-2 rounded-md"
                                            on:click={() => toggleModalPenilaian(anggota.id)}
                                            on:click={toggleModalSelesai}>
                                            Kirim
                                            </button>
                                        </div>
                                    
                                    </div>
                                </div>

                                <!-- <div class="fixed inset-0 flex items-center justify-center z-50">
                                    <div class="fixed inset-0 bg-gray-500 opacity-50"></div>
                                    <div class="bg-white p-4 rounded-lg shadow-lg z-50">
                                        <div class="flex justify-between items-center">
                                            <h2 class="text-lg font-semibold">Beri Penilaian</h2>
                                            <button type="button" on:click={() => toggleModalPenilaian(anggota.id)}>
                                                <Icon icon="ep:close-bold" width="24" height="24" style="color: black" />
                                            </button>
                                        </div>
                                        <div class="mt-4">  
                                            <form on:submit|preventDefault={handlePenilaian}>
                                                <div class="mb-4">
                                                    <label for="nilai" class="block text-gray-700 font-medium mb-2">Nilai</label>
                                                    <input type="number" id="nilai" bind:value={anggota.status} class="w-full p-2 border border-gray-300 rounded-md" required>
                                                </div>
                                                <div class="mb-4">
                                                    <label for="keterangan" class="block text-gray-700 font-medium mb-2">Keterangan</label>
                                                    <input type="text" id="keterangan" class="w-full p-2 border border-gray-300 rounded-md" required>
                                                </div>
                                                <div class="flex justify-end">
                                                    <button type="submit" class="bg-bluee text-bright-white py-2 px-4 rounded-md">Simpan</button>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div> -->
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
                    {#each pertemuan as prt}
                        <div class="w-full border border-gray-300 rounded-lg shadow-md grid grid-rows-2 items-center gap-4 px-6 py-4">
                            <div class="flex justify-between border-b-2 items-center">
                                <div>
                                    <p class="font-poppins font-semibold text-2xl text-black">{prt.judul}</p>
                                    <p class="font-poppins text-lg text-tab-nav">{prt.hari}, {prt.tanggal}</p>
                                </div>
                                <button class="text-bright-white font-poppins text-base font-semibold bg-bluee py-2 px-6 rounded-lg" on:click={() => toggleModalAbsen(prt.id)}>Presensi</button>
                            </div>
                            <div class="flex justify-between">
                                <div>
                                    <p class="font-poppins text-xl text-tab-nav font-medium">Instruktur:</p>
                                    <p class="font-poppins text-lg text-tab-nav">{nama}</p>
                                </div>
                                <div class="text-right">
                                    <p class="font-poppins text-xl text-tab-nav font-medium">Kehadiran</p>
                                    <p class="font-poppins text-lg text-tab-nav">{prt.anggota.filter(a => a.status === 1).length}/{prt.anggota.length}</p>
                                </div>
                            </div>
                        </div>

                        <!-- Modal -->
                        {#if $showModalAbsen[prt.id]}
                            <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                                <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[690px]">
                                    <!-- Header Modal -->
                                    <div class="p-6 border-b">
                                        <h3 class="font-poppins font-semibold text-2xl text-black">Presensi Pertemuan 1</h3>
                                    </div>
                            
                                    <!-- Tabel Presensi -->
                                    <div class="p-6 overflow-y-auto max-h-[500px]">
                                        <table class="w-full border-collapse">
                                            <thead class="bg-neutral-baby-blue text-left">
                                                <tr class="font-poppins font-semibold text-md text-[#101018]">
                                                    <th class="px-4 py-2">No</th>
                                                    <th class="px-4 py-2">ID Anggota</th>
                                                    <th class="px-4 py-2">Nama Anggota</th>
                                                    <th class="px-4 py-2">Hadir</th>
                                                    <th class="px-4 py-2">Tidak Hadir</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {#each prt.anggota as anggota, index}
                                                    <tr class="border-b font-poppins text-md text-[#35353A]">
                                                        <td class="px-4 py-2">{index + 1}</td>
                                                        <td class="px-4 py-2 font-bold">{anggota.code}</td>
                                                        <td class="px-4 py-2">{anggota.name}</td>
                                                        <td class="px-4 py-2 text-center">
                                                            <input 
                                                                type="checkbox" 
                                                                checked={anggota.status === 1} 
                                                                on:change={() => togglePresensi(anggota.id, "Hadir")}
                                                            />
                                                        </td>
                                                        <td class="px-4 py-2 text-center">
                                                            <input 
                                                                type="checkbox" 
                                                                checked={anggota.status === 2} 
                                                                on:change={() => togglePresensi(anggota.id, "Tidak Hadir")}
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
                                            type="button" 
                                            class="bg-[#007AFF] text-white font-poppins font-semibold text-lg px-12 py-2 rounded-md"
                                            on:click={simpanPresensi}
                                            on:click={() => toggleModalAbsen(prt.id)}>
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

