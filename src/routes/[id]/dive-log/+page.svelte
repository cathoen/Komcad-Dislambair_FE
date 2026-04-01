<script lang="ts">
    import Navbar from "$lib/components/NavbarLogin.svelte";
    import TabNav from "$lib/components/TabNav.svelte";

    import dummyphoto from "$lib/assets/dummy-photo.png";

    import Icon from "@iconify/svelte";

    let data = $props();

    let tab = $state("Dive Log");
    let id = '1';

    let activeTab = $state("Semua Log");

    function setTab(tabName) {
        activeTab = tabName;
    }

    let dataa = [
        { id: 1, title: "Kelas 1", date: "12/12/2025 - 15/12/2025", type: "Kelas", location: "Jakarta"},
        { id: 2, title: "Kelas 2", date: "20/12/2025 - 22/12/2025", type: "Kelas", location: "Bandung"},
        { id: 3, title: "Acara 3", date: "05/01/2026 - 07/01/2026", type: "Acara", location: "Surabaya"},
        { id: 4, title: "Acara 4", date: "26/01/2026 - 27/01/2026", type: "Acara", location: "Bali"},
        { id: 5, title: "Kelas 5", date: "16/02/2026 - 20/02/2026", type: "Kelas", location: "Lombok"}
    ];
</script>

<div>
    <Navbar profile={dummyphoto} {id} />

    <div class="bg-neutral-baby-blue place-items-center min-h-screen pt-28 pb-16">
        <div class="container mx-auto px-24 flex flex-col items-start">
            <TabNav bind:tab {id}/>

            <h3 class="font-poppins font-semibold text-3xl text-black mt-12 mb-6">Dive Log</h3>
        
            <div class="flex gap-8 mb-10">
                <!-- Jumlah Penyelaman -->
                <div class="bg-bright-white rounded-lg px-20 py-6 place-items-center">
                    <Icon icon="ci:note-edit" width="56" height="56"  style="color: #5B5B5B" />
                    <p class="font-poppins font-semibold text-base text-[#5B5B5B] my-2">Jumlah Penyelaman</p>
                    <p class="font-poppins font-semibold text-black text-4xl">5</p>
                </div>
                <!-- Waktu Penyelaman -->
                <div class="bg-bright-white rounded-lg px-20 py-6 place-items-center">
                    <Icon icon="mingcute:time-line" width="56" height="56"  style="color: #5B5B5B" />
                    <p class="font-poppins font-semibold text-base text-[#5B5B5B] my-2">Waktu Penyelaman</p>
                    <p class="font-poppins font-semibold text-black text-4xl">20</p>
                </div>
                <!-- Kedalaman Maksimal -->
                <div class="bg-bright-white rounded-lg px-20 py-6 place-items-center">
                    <Icon icon="map:scuba-diving" width="56" height="56"  style="color: #5B5B5B" />
                    <p class="font-poppins font-semibold text-base text-[#5B5B5B] my-2">Kedalaman Maksimal</p>
                    <div class="flex items-end">
                        <p class="font-poppins font-semibold text-black text-4xl">20</p>
                        <span class="font-poppins text-xl text-black">m</span>
                    </div>
                </div>
            </div>

            <!-- Search, Filter, Add -->
            <div class="flex gap-4 mt-6">
                <input type="text" name="search" id="search" placeholder="Cari dive log" class="py-2 px-4 bg-transparent border-[#017CA3] border rounded-md text-roboto text-16px text-[#017CA3] placeholder:text-roboto placeholder:text-16px placeholder:text-[#017CA3] placeholder:opacity-50">
                <button type="button" name="filter" id="filter" class="py-2 pl-4 pr-16 bg-transparent border-[#017CA3] border rounded-md text-roboto text-16px text-[#017CA3] text-opacity-50 flex items-center"><Icon icon="famicons:filter" width="18" height="18"  style="color: #017CA3" class="mr-2" />Filter</button>
                <button type="button" class="bg-transparent border-2 border-background-blue text-background-blue font-poppins font-medium text-xl rounded-md px-6 py-1 hover:bg-background-blue hover:text-neutral-baby-blue">+Tambah</button>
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
                        class:border-background-blue={activeTab === "Acara/Trip"}
                        class:text-background-blue={activeTab === "Acara/Trip"}
                        on:click={() => setTab("Acara/Trip")}>
                        Acara/Trip
                    </li>
                    <li class="cursor-pointer p-4 border-b-2 font-poppins font-bold text-lg text-[#5B5B5B]"
                        class:border-background-blue={activeTab === "Kelas"}
                        class:text-background-blue={activeTab === "Kelas"}
                        on:click={() => setTab("Kelas")}>
                        Kelas
                    </li>
                </ul>
            </div>
            
            <!-- Konten Tab -->
            {#if activeTab === "Semua Log"}
                {#each dataa as item (item.id)}
                    <!-- Data -->
                    <div class="bg-bright-white w-full py-4 px-6 rounded-xl flex mt-4 items-center gap-8">
                        <div class="grid grid-cols-12 items-center gap-4">
                            <!-- Gambar -->
                            <div class="col-span-1 flex justify-center items-center">
                                <img src="{dummyphoto}" class="w-[48px] h-[48px] rounded-full" alt="">
                            </div>

                            <div class="col-span-1 flex justify-center items-center">
                                <div class="font-poppins font-medium text-sm rounded-lg bg-opacity-20 px-8 py-1
                                {item.type === 'Kelas' ? 'bg-[#017CA333] text-background-blue' :
                                'bg-[#34C75933] text-[#34C759]'}">
                                    {item.type}
                                </div>
                            </div>
                            
                            <div class="col-span-3 flex justify-start items-center">
                                <h6 class="font-poppins font-semibold text-xl text-black pl-4 pr-8">{item.title}</h6>
                            </div>
                            
                            <div class="col-span-3 flex items-center justify-start">
                                <Icon icon="mdi:calendar-outline" width="19" height="19"  style="color: #5B5B5B" />
                                <p class="font-poppins text-[#5B5B5B] text-lg ml-1">{item.date}</p>
                            </div>
                            <div class="col-span-2 flex items-center">
                                <Icon icon="tdesign:location" width="20" height="20"  style="color: #5B5B5B" />
                                <h6 class="ml-1 font-poppins font-medium text-[#5B5B5B] text-lg">{item.location}</h6>
                            </div>
                            <div class="col-span-2 flex justify-end items-center">
                                <h6 class="font-poppins text-[#007AFF] text-base flex">Selengkapnya</h6>
                                <Icon icon="formkit:arrowright" width="16" height="16"  style="color: #007AFF" />
                            </div>
                        </div>
                    </div>
                {/each}
            {:else if activeTab === "Acara/Trip"}
                {#each dataa as item (item.id)}
                    {#if item.type === "Acara" || item.type === "Trip"}
                        <!-- Data -->
                        <div class="bg-bright-white w-full py-4 px-6 rounded-xl flex mt-4 items-center gap-8">
                            <div class="grid grid-cols-12 items-center gap-4">
                                <!-- Gambar -->
                                <div class="col-span-1 flex justify-center items-center">
                                    <img src="{dummyphoto}" class="w-[48px] h-[48px] rounded-full" alt="">
                                </div>

                                <div class="col-span-1 flex justify-center items-center">
                                    <div class="font-poppins font-medium text-sm rounded-lg bg-opacity-20 px-8 py-1
                                    {item.type === 'Kelas' ? 'bg-[#017CA333] text-background-blue' :
                                    'bg-[#34C75933] text-[#34C759]'}">
                                        {item.type}
                                    </div>
                                </div>
                                
                                <div class="col-span-3 flex justify-start items-center">
                                    <h6 class="font-poppins font-semibold text-xl text-black pl-4 pr-8">{item.title}</h6>
                                </div>
                                
                                <div class="col-span-3 flex items-center justify-start">
                                    <Icon icon="mdi:calendar-outline" width="19" height="19"  style="color: #5B5B5B" />
                                    <p class="font-poppins text-[#5B5B5B] text-lg ml-1">{item.date}</p>
                                </div>
                                <div class="col-span-2 flex items-center">
                                    <Icon icon="tdesign:location" width="20" height="20"  style="color: #5B5B5B" />
                                    <h6 class="ml-1 font-poppins font-medium text-[#5B5B5B] text-lg">{item.location}</h6>
                                </div>
                                <div class="col-span-2 flex justify-end items-center">
                                    <h6 class="font-poppins text-[#007AFF] text-base flex">Selengkapnya</h6>
                                    <Icon icon="formkit:arrowright" width="16" height="16"  style="color: #007AFF" />
                                </div>
                            </div>
                        </div>
                    {/if}
                {/each}
            {:else if activeTab === "Kelas"}
                {#each dataa as item (item.id)}
                    {#if item.type === "Kelas"}
                        <!-- Data -->
                        <div class="bg-bright-white w-full py-4 px-6 rounded-xl flex mt-4 items-center gap-8">
                            <div class="grid grid-cols-12 items-center gap-4">
                                <!-- Gambar -->
                                <div class="col-span-1 flex justify-center items-center">
                                    <img src="{dummyphoto}" class="w-[48px] h-[48px] rounded-full" alt="">
                                </div>

                                <div class="col-span-1 flex justify-center items-center">
                                    <div class="font-poppins font-medium text-sm rounded-lg bg-opacity-20 px-8 py-1
                                    {item.type === 'Kelas' ? 'bg-[#017CA333] text-background-blue' :
                                    'bg-[#34C75933] text-[#34C759]'}">
                                        {item.type}
                                    </div>
                                </div>
                                
                                <div class="col-span-3 flex justify-start items-center">
                                    <h6 class="font-poppins font-semibold text-xl text-black pl-4 pr-8">{item.title}</h6>
                                </div>
                                
                                <div class="col-span-3 flex items-center justify-start">
                                    <Icon icon="mdi:calendar-outline" width="19" height="19"  style="color: #5B5B5B" />
                                    <p class="font-poppins text-[#5B5B5B] text-lg ml-1">{item.date}</p>
                                </div>
                                <div class="col-span-2 flex items-center">
                                    <Icon icon="tdesign:location" width="20" height="20"  style="color: #5B5B5B" />
                                    <h6 class="ml-1 font-poppins font-medium text-[#5B5B5B] text-lg">{item.location}</h6>
                                </div>
                                <div class="col-span-2 flex justify-end items-center">
                                    <h6 class="font-poppins text-[#007AFF] text-base flex">Selengkapnya</h6>
                                    <Icon icon="formkit:arrowright" width="16" height="16"  style="color: #007AFF" />
                                </div>
                            </div>
                        </div>
                    {/if}
                {/each}
            {/if}

            
        </div>
    </div>
</div>