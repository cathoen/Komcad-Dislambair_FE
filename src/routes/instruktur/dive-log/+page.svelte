<script lang="ts">
    import Navbar from "$lib/components/NavbarInstruktur.svelte";
    import Sidebar from "$lib/components/SidebarInstruktur.svelte";
    import TabNav from "$lib/components/TabNavInstruktur.svelte";
    import user from "$lib/assets/useradmin.png";
    import Icon from "@iconify/svelte";
    import dummyphoto from "$lib/assets/dummy-photo.png";

    let data = $props();
    const dataaa = data.data.divesLogData.data;
    const divelog = data.data.diveLogData.data;
    const kedalaman_max = dataaa.max_kedalaman ?? 0;
    const total_durasi = dataaa.total_durasi ?? 0;
    let jmlh_penyelaman = $state(0);
    if(divelog != null) {
        jmlh_penyelaman = divelog.length;
    }

    $inspect(data);

    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

    let activeTab = $state("Semua Log");

    function setTab(tabName) {
        activeTab = tabName;
    }

    // let dataa = [
    //     { id: 1, title: "Kelas 1", date: "12/12/2025 - 15/12/2025", type: "Kelas", location: "Jakarta"},
    //     { id: 2, title: "Kelas 2", date: "20/12/2025 - 22/12/2025", type: "Kelas", location: "Bandung"},
    //     { id: 3, title: "Acara 3", date: "05/01/2026 - 07/01/2026", type: "Acara", location: "Surabaya"},
    //     { id: 4, title: "Acara 4", date: "26/01/2026 - 27/01/2026", type: "Acara", location: "Bali"},
    //     { id: 5, title: "Kelas 5", date: "16/02/2026 - 20/02/2026", type: "Kelas", location: "Lombok"}
    // ];
</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Profile" />

    <Navbar profile={profileImage} nama={profileName} title="Profil Instruktur" />

    <div class="bg-neutral-baby-blue min-h-screen w-full ml-[300px] pt-36 pb-12">
        <div class="container mx-auto px-8 flex flex-col items-start">
            <TabNav activeTab="Dive Log" />

            <h3 class="font-poppins font-semibold text-3xl text-black mt-12 mb-6">Dive Log</h3>
        
            <div class="flex gap-8 mb-10">
                <!-- Jumlah Penyelaman -->
                <div class="bg-bright-white rounded-lg px-20 py-6 place-items-center">
                    <Icon icon="ci:note-edit" width="56" height="56"  style="color: #5B5B5B" />
                    <p class="font-poppins font-semibold text-base text-[#5B5B5B] my-2">Jumlah Penyelaman</p>
                    <p class="font-poppins font-semibold text-black text-4xl">{jmlh_penyelaman}</p>
                </div>
                <!-- Waktu Penyelaman -->
                <div class="bg-bright-white rounded-lg px-20 py-6 place-items-center">
                    <Icon icon="mingcute:time-line" width="56" height="56"  style="color: #5B5B5B" />
                    <p class="font-poppins font-semibold text-base text-[#5B5B5B] my-2">Waktu Penyelaman</p>
                    <div class="flex items-end">
                        <p class="font-poppins font-semibold text-black text-4xl">{total_durasi}</p>
                        <span class="font-poppins text-xl text-black">min</span>
                    </div>
                </div>
                <!-- Kedalaman Maksimal -->
                <div class="bg-bright-white rounded-lg px-20 py-6 place-items-center">
                    <Icon icon="map:scuba-diving" width="56" height="56"  style="color: #5B5B5B" />
                    <p class="font-poppins font-semibold text-base text-[#5B5B5B] my-2">Kedalaman Maksimal</p>
                    <div class="flex items-end">
                        <p class="font-poppins font-semibold text-black text-4xl">{kedalaman_max}</p>
                        <span class="font-poppins text-xl text-black">m</span>
                    </div>
                </div>
            </div>

            <!-- Search, Filter, Add -->
            <div class="flex gap-4 mt-6">
                <!-- <input type="text" name="search" id="search" placeholder="Cari dive log" class="py-2 px-4 bg-transparent border-[#017CA3] border rounded-md text-roboto text-16px text-[#017CA3] placeholder:text-roboto placeholder:text-16px placeholder:text-[#017CA3] placeholder:opacity-50">
                <button type="button" name="filter" id="filter" class="py-2 pl-4 pr-16 bg-transparent border-[#017CA3] border rounded-md text-roboto text-16px text-[#017CA3] text-opacity-50 flex items-center"><Icon icon="famicons:filter" width="18" height="18"  style="color: #017CA3" class="mr-2" />Filter</button> -->
                <a href="/instruktur/dive-log/tambah" type="button" class="bg-transparent border-2 border-background-blue text-background-blue font-poppins font-medium text-xl rounded-md px-6 py-1 hover:bg-background-blue hover:text-neutral-baby-blue">+Tambah</a>
            </div>

            <!-- TabNav ke2 -->
            <div class="mb-4 border-b border-gray-700 w-full">
                <ul class="grid grid-cols-3 flex-wrap -mb-px text-sm font-medium text-center">
                    <li class="cursor-pointer p-4 border-b-2 font-poppins font-bold text-lg text-[#5B5B5B]" 
                        class:border-background-blue={activeTab === "Semua Log"}
                        class:text-background-blue={activeTab === "Semua Log"}
                        on:click={() => setTab("Semua Log")}>
                        Semua Log
                    </li>
                    <li class="cursor-pointer p-4 border-b-2 font-poppins font-bold text-lg text-[#5B5B5B]"
                        class:border-background-blue={activeTab === "Real Dive"}
                        class:text-background-blue={activeTab === "Real Dive"}
                        on:click={() => setTab("Real Dive")}>
                        Real Dive
                    </li>
                    <li class="cursor-pointer p-4 border-b-2 font-poppins font-bold text-lg text-[#5B5B5B]"
                        class:border-background-blue={activeTab === "Refreshing"}
                        class:text-background-blue={activeTab === "Refreshing"}
                        on:click={() => setTab("Refreshing")}>
                        Refreshing
                    </li>
                </ul>
            </div>
            
            <!-- Konten Tab -->
            {#if activeTab === "Semua Log"}
                {#each divelog as item (item.id)}
                    <!-- Data -->
                    <div class="bg-bright-white w-full py-4 px-6 rounded-xl flex mt-4 items-center gap-8">
                        <div class="grid grid-cols-10 items-center gap-4">
                            <!-- Gambar -->
                            <div class="col-span-1 flex justify-center">
                                <div class="w-[64px] h-[64px] rounded-full bg-[#118DB0] flex items-center justify-center">
                                    {#if item.type === 'Refreshing'}
                                        <Icon icon="mynaui:refresh" class="text-white w-8 h-8" />
                                    {:else}
                                        <Icon icon="icon-park-outline:log" class="text-white w-8 h-8" />
                                    {/if}
                                </div>
                            </div>

                            <div class="col-span-1 flex w-[115px] text-center justify-center items-center">
                                <div class="font-poppins font-medium text-sm rounded-lg bg-opacity-20 px-4 py-1
                                {item.type === 'Real Dive' ? 'bg-[#017CA333] text-background-blue' :
                                'bg-[#34C75933] text-[#34C759]'}">
                                    {item.type}
                                </div>
                            </div>
                            
                            <div class="col-span-3 flex justify-start items-center">
                                <h6 class="font-poppins font-semibold text-xl text-black pl-4 pr-8">{item.nama}</h6>
                            </div>
                            
                            <div class="col-span-3 flex items-center justify-start">
                                <Icon icon="mdi:calendar-outline" width="19" height="19"  style="color: #5B5B5B" />
                                <p class="font-poppins text-[#5B5B5B] text-lg ml-1">
                                    {#if item.tanggal_mulai == item.tanggal_selesai} 
                                        {new Date(item.tanggal_mulai).toLocaleDateString('id-ID')}
                                    {:else}
                                        {new Date(item.tanggal_mulai).toLocaleDateString('id-ID')} - {new Date(item.tanggal_selesai).toLocaleDateString('id-ID')}
                                    {/if}
                                </p>
                            </div>
                            <div class="col-span-2">
                                <a href="/instruktur/dive-log/{item.id}" class="flex justify-end items-center">
                                    <h6 class="font-poppins text-[#007AFF] text-base flex">Selengkapnya</h6>
                                    <Icon icon="formkit:arrowright" width="16" height="16"  style="color: #007AFF" />
                                </a>
                            </div>
                        </div>
                    </div>
                {/each}
            {:else if activeTab === "Real Dive"}
                {#each divelog as item (item.id)}
                    {#if item.type === "Real Dive"}
                        <!-- Data -->
                    <div class="bg-bright-white w-full py-4 px-6 rounded-xl flex mt-4 items-center gap-8">
                        <div class="grid grid-cols-10 items-center gap-4">
                            <!-- Gambar -->
                            <div class="col-span-1 flex justify-center">
                                <div class="w-[64px] h-[64px] rounded-full bg-[#118DB0] flex items-center justify-center">
                                    {#if item.type === 'Refreshing'}
                                        <Icon icon="mynaui:refresh" class="text-white w-8 h-8" />
                                    {:else}
                                        <Icon icon="icon-park-outline:log" class="text-white w-8 h-8" />
                                    {/if}
                                </div>
                            </div>

                            <div class="col-span-1 flex w-[115px] text-center justify-center items-center">
                                <div class="font-poppins font-medium text-sm rounded-lg bg-opacity-20 px-4 py-1
                                {item.type === 'Real Dive' ? 'bg-[#017CA333] text-background-blue' :
                                'bg-[#34C75933] text-[#34C759]'}">
                                    {item.type}
                                </div>
                            </div>
                            
                            <div class="col-span-3 flex justify-start items-center">
                                <h6 class="font-poppins font-semibold text-xl text-black pl-4 pr-8">{item.nama}</h6>
                            </div>
                            
                            <div class="col-span-3 flex items-center justify-start">
                                <Icon icon="mdi:calendar-outline" width="19" height="19"  style="color: #5B5B5B" />
                                <p class="font-poppins text-[#5B5B5B] text-lg ml-1">
                                    {#if item.tanggal_mulai == item.tanggal_selesai} 
                                        {new Date(item.tanggal_mulai).toLocaleDateString('id-ID')}
                                    {:else}
                                        {new Date(item.tanggal_mulai).toLocaleDateString('id-ID')} - {new Date(item.tanggal_selesai).toLocaleDateString('id-ID')}
                                    {/if}
                                </p>
                            </div>
                            <div class="col-span-2">
                                <a href="/instruktur/dive-log/{item.id}" class="flex justify-end items-center">
                                    <h6 class="font-poppins text-[#007AFF] text-base flex">Selengkapnya</h6>
                                    <Icon icon="formkit:arrowright" width="16" height="16"  style="color: #007AFF" />
                                </a>
                            </div>
                        </div>
                    </div>
                    {/if}
                {/each}
            {:else if activeTab === "Refreshing"}
                {#each divelog as item (item.id)}
                    {#if item.type === "Refreshing"}
                        <!-- Data -->
                    <div class="bg-bright-white w-full py-4 px-6 rounded-xl flex mt-4 items-center gap-8">
                        <div class="grid grid-cols-10 items-center gap-4">
                            <!-- Gambar -->
                            <div class="col-span-1 flex justify-center">
                                <div class="w-[64px] h-[64px] rounded-full bg-[#118DB0] flex items-center justify-center">
                                    {#if item.type === 'Refreshing'}
                                        <Icon icon="mynaui:refresh" class="text-white w-8 h-8" />
                                    {:else}
                                        <Icon icon="icon-park-outline:log" class="text-white w-8 h-8" />
                                    {/if}
                                </div>
                            </div>

                            <div class="col-span-1 flex w-[115px] text-center justify-center items-center">
                                <div class="font-poppins font-medium text-sm rounded-lg bg-opacity-20 px-4 py-1
                                {item.type === 'Real Dive' ? 'bg-[#017CA333] text-background-blue' :
                                'bg-[#34C75933] text-[#34C759]'}">
                                    {item.type}
                                </div>
                            </div>
                            
                            <div class="col-span-3 flex justify-start items-center">
                                <h6 class="font-poppins font-semibold text-xl text-black pl-4 pr-8">{item.nama}</h6>
                            </div>
                            
                            <div class="col-span-3 flex items-center justify-start">
                                <Icon icon="mdi:calendar-outline" width="19" height="19"  style="color: #5B5B5B" />
                                <p class="font-poppins text-[#5B5B5B] text-lg ml-1">
                                    {#if item.tanggal_mulai == item.tanggal_selesai} 
                                        {new Date(item.tanggal_mulai).toLocaleDateString('id-ID')}
                                    {:else}
                                        {new Date(item.tanggal_mulai).toLocaleDateString('id-ID')} - {new Date(item.tanggal_selesai).toLocaleDateString('id-ID')}
                                    {/if}
                                </p>
                            </div>
                            <div class="col-span-2">
                                <a href="/instruktur/dive-log/{item.id}" class="flex justify-end items-center">
                                    <h6 class="font-poppins text-[#007AFF] text-base flex">Selengkapnya</h6>
                                    <Icon icon="formkit:arrowright" width="16" height="16"  style="color: #007AFF" />
                                </a>
                            </div>
                        </div>
                    </div>
                    {/if}
                {/each}
            {/if}

            
        </div>
    </div>
</div>