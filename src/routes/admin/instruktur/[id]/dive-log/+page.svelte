<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import TabNav from "$lib/components/TabNavInstrukturAdmin.svelte";
    import user from "$lib/assets/useradmin.png";
	import Icon from "@iconify/svelte";

    const data = $props();

    const role = data.data.roleData.data.tipe_admin;
    const profile = data.data.data.data;
    const dataaa = data.data.divesLogData.data;
    const divelog = data.data.diveLogData.data;
    const kedalaman_max = dataaa.max_kedalaman ?? 0;
    const total_durasi = dataaa.total_durasi ?? 0;
    let jmlh_penyelaman = $state(0);
    if(divelog != null) {
        jmlh_penyelaman = divelog.length;
    }

    let activeTab = $state("Semua Log");

    function setTab(tabName) {
        activeTab = tabName;
    }

    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

</script>


<div class="flex bg-neutral-baby-blue">
    <Sidebar activeMenu="Manajemen Instruktur" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Instruktur>Detail Instruktur>Dive Log" />

    <div class="ml-[340px] pt-32 px-8 pb-12 w-full">
        <div class="w-fit mb-4">
            <a href="/admin/instruktur" class="font-poppins font-semibold text-sm lg:text-lg px-4 lg:px-12 py-1 rounded-md text-bright-white border-2 bg-[#FF3B30] flex items-center flex-shrink-0">
                Kembali
            </a>
        </div>

        <TabNav activeTab="Dive Log" id={profile.id_instruktur} />

        <div class="w-fit mt-4 flex items-center bg-[#E8F5FB] border-2 border-background-blue text-background-blue rounded-lg overflow-hidden">
            <div class="bg-background-blue text-white flex flex-col items-center justify-center px-1 py-2">
                <Icon icon="game-icons:scuba-mask" width="30" height="30"  style="color: #fff" />
                <p class="text-xs">Instruktur</p>
            </div>
            <div class="p-2 text-2xl font-semibold font-poppins">
                {profile.nama_instruktur}
            </div>
        </div>
        
        <h3 class="font-poppins font-semibold text-3xl text-black mt-8 mb-6">Dive Log</h3>
        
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
                    <span class="font-poppins text-xl text-black">m</span>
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
            <a href="/admin/instruktur/{profile.id_instruktur}/dive-log/tambah" type="button" class="bg-transparent border-2 border-background-blue text-background-blue font-poppins font-medium text-xl rounded-md px-6 py-1 hover:bg-background-blue hover:text-neutral-baby-blue">+Tambah</a>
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
                        <div class="grid grid-cols-11 items-center gap-4">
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
                            <div class="col-span-1 flex justify-end">
                                <form method="post" action="?/hapus">
                                    <input type="hidden" name="id" id="id" value={item.id} />
                                    <button type="submit" class="font-poppins text-base text-[#F95D6A]">Hapus</button>
                                </form>
                            </div>
                            <div class="col-span-2">
                                <a href="/admin/instruktur/{profile.id_instruktur}/dive-log/{item.id}" class="flex justify-end items-center">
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
                        <div class="grid grid-cols-11 items-center gap-4">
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
                            <div class="col-span-1 flex justify-end">
                                <form method="post" action="?/hapus">
                                    <input type="hidden" name="id" id="id" value={item.id} />
                                    <button type="submit" class="font-poppins text-base text-[#F95D6A]">Hapus</button>
                                </form>
                            </div>
                            <div class="col-span-2">
                                <a href="/admin/instruktur/{profile.id_instruktur}/dive-log/{item.id}" class="flex justify-end items-center">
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
                        <div class="grid grid-cols-11 items-center gap-4">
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
                            <div class="col-span-1 flex justify-end">
                                <form method="post" action="?/hapus">
                                    <input type="hidden" name="id" id="id" value={item.id} />
                                    <button type="submit" class="font-poppins text-base text-[#F95D6A]">Hapus</button>
                                </form>
                            </div>
                            <div class="col-span-2">
                                <a href="/admin/instruktur/{profile.id_instruktur}/dive-log/{item.id}" class="flex justify-end items-center">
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