<script lang="ts">
    import Navbar from "$lib/components/NavbarInstruktur.svelte";
    import TabNav from "$lib/components/TabNavInstruktur.svelte";
    import Sidebar from "$lib/components/SidebarInstruktur.svelte";
    import dummyphoto from "$lib/assets/dummy-photo.png";

    import Icon from '@iconify/svelte';
	import { browser } from "$app/environment";

    const datas = $props();

    let id = '1';

    let nama = "Budi";

    let data = [
        { id: 1, title: "Acara 1", date: "12/12/2025 - 15/12/2025", location: "Jakarta", event_id: 1, status: 0 },
        { id: 2, title: "Acara 2", date: "20/12/2025 - 22/12/2025", location: "Bandung", event_id: 2, status: 1 },
        { id: 3, title: "Acara 3", date: "05/01/2026 - 07/01/2026", location: "Surabaya", event_id: 3, status: 2 },
        { id: 4, title: "Acara 4", date: "26/01/2026 - 27/01/2026", location: "Bali", event_id: 4, status: 3 },
        { id: 5, title: "Acara 5", date: "16/02/2026 - 20/02/2026", location: "Lombok", event_id: 5, status: 4 }
    ];

    let selectedFile = null;

    let showModal: Record<number, boolean> = $state({});
    let showModalPembatalan: Record<number, boolean> = $state({});
    let showModalFoto: Record<number, boolean> = $state({});

    function toggleModal(id: number) {
        showModal = { [id]: !showModal[id] };
    }

    function toggleModalPembatalan(id: number) {
        showModalPembatalan = { [id]: !showModalPembatalan[id] };
    }

    function toggleModalFoto(id: number) {
        showModalFoto = { [id]: !showModalFoto[id] };
    }

    function handleFileUpload(event, id) {
        const file = event.target.files[0];
        if (file) {
        selectedFile = file;
        toggleModalFoto(id);
        }
    }

    function triggerFileUpload() {
        if (browser){

            const fileInput = document.getElementById("fileInput");
            if (fileInput) fileInput.click();
        }
    }
</script>


<div class="flex bg-bright-white">
    <Sidebar activeMenu="Profile" />

    <Navbar profile={dummyphoto} {nama} title="Profil Instruktur" />

    <div class="bg-neutral-baby-blue min-h-screen w-full ml-[300px] pt-36 pb-12">
        <div class="container mx-auto px-8 flex flex-col items-start">
            <TabNav activeTab="Kelas & Acara" />
        
            <h2 class="font-poppins font-semibold text-black text-3xl mt-12 mb-6">Acara</h2>
        
            {#each data as item (item.id)}
                <div class="w-full rounded-lg bg-bright-white p-6 mb-4">
                    <div class="grid grid-cols-10 items-center gap-4">
                        <!-- Gambar -->
                        <div class="col-span-1 flex justify-center">
                            <img src="{dummyphoto}" class="w-[72px] h-[72px] rounded-full" alt="">
                        </div>
            
                        <!-- Judul, Tanggal, Tipe -->
                        <div class="col-span-3">
                            <div class="flex items-center mb-1">
                                <h6 class="font-poppins text-black text-xl mr-3">{item.title}</h6>
                                <div class="ml-3 font-poppins font-medium text-sm rounded-lg bg-opacity-20 px-8 py-1 bg-[#34C75933] text-[#34C759]">
                                    Acara
                                </div>
                            </div>
                            
                            <div class="flex items-center">
                                <Icon icon="mdi:calendar-outline" width="19" height="19" style="color: #5B5B5B" />
                                <p class="font-poppins text-[#5B5B5B] text-base ml-1">{item.date}</p>
                            </div>   
                        </div>
            
                        <!-- Lokasi -->
                        <div class="col-span-3 flex items-center">
                            <Icon icon="tdesign:location" width="20" height="20" style="color: red" class="mr-1" />
                            <h6 class="font-poppins text-black text-xl">{item.location}</h6>
                        </div>
            
                        <!-- Status -->
                        <div class="col-span-2 text-center">
                            <h6 class="font-poppins text-[#5B5B5B] text-base">Status</h6>
                            <div class="px-6 font-poppins font-medium text-base rounded-lg border inline-block
                                {item.status === 0 ? 'text-[#007AFF] border-[#007AFF]' : 
                                item.status === 1 ? 'text-[#FF3B30] border-[#FF3B30]' :
                                item.status === 2 ? 'text-[#D2A106] border-[#D2A106]' : 
                                item.status === 3 ? 'text-[#3C3C4380] border-[#3C3C4380]' :
                                'text-[#090909] border-[#090909]'}">
                                {item.status === 0 ? 'Terdaftar' : 
                                item.status === 1 ? 'Tertolak' : 
                                item.status === 2 ? 'Pending' :
                                item.status === 3 ? 'Selesai' :
                                'Batal'}
                            </div>
                        </div>
            
                        <!-- Menu Kebab -->
                        <div class="col-span-1 flex justify-center relative">
                            <button type="button" on:click={() => toggleModal(item.id)}>
                                <Icon icon="charm:menu-kebab" width="36" height="36" style="color: black" />
                            </button>
                            {#if showModal[item.id]}
                                <div class="absolute bottom-2 right-1 ml-1 bg-white shadow-lg rounded-md w-[177px] h-auto border border-gray-300">
                                    <button type="button" on:click={() => toggleModal(item.id)} class="w-full font-poppins text-sm text-black py-2 px-3 hover:bg-gray-100 cursor-pointer"><a href="/member/kelas/{item.event_id}">Detail Kegiatan</a></button>
                                    <button type="button" on:click={() => toggleModalPembatalan(item.id)} on:click={() => toggleModal(item.id)} class="w-full font-poppins text-sm text-black py-2 px-3 hover:bg-gray-100 cursor-pointer border-t border-b border-gray-300">Ajukan Pembatalan</button>
                                    <button type="button" on:click={() => toggleModalFoto(item.id)} on:click={() => toggleModal(item.id)} class="w-full font-poppins text-sm text-black py-2 px-3 hover:bg-gray-100 cursor-pointer">Unggah Foto</button>
                                </div>
                            {/if}
                        </div>
                    </div>
                </div>

                <!-- Modal -->
                {#if showModalPembatalan[item.id]}
                    <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                        <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[690px]">
                        
                            <!-- Header Modal -->
                            <div class="flex justify-between items-center bg-[#FF3B30] rounded-t-2xl px-4 py-6 w-full">
                                <h2 class="font-poppins text-4xl font-bold text-white">Pengajuan Pembatalan</h2>
                                <button type="button" on:click={() => toggleModalPembatalan(item.id)} class="text-white">
                                    <Icon icon="iwwa:close" width="30" height="30"  style="color: white" />
                                </button>
                            </div>
                        
                            <!-- Konten Modal -->
                            <div class="py-4 px-10">
                                <h3 class="font-poppins text-4xl text-black mb-2 pt-6 pb-4 border-b border-gray-300">Mohon mengisi form untuk pengajuan pembatalan</h3>
                                <label for="alasan" class="font-poppins font-medium text-xl text-[#090909] flex mt-6">Alasan Pembatalan</label>
                                <textarea 
                                    name="alasan" 
                                    id="alasan" 
                                    placeholder="Tuliskan alasan mengajukan pembatalan kegiatan" 
                                    class="w-full h-[250px] mt-1 border border-gray-300 p-4 rounded-md font-poppins text-black placeholder:font-poppins placeholder:text-[#999999] resize-none text-start align-top"
                                ></textarea>
                            </div>
                        
                            <!-- Footer Modal -->
                            <div class="px-10 pb-16 pt-6 flex items-center justify-center">
                                <button  type="button"
                                class="bg-[#FF3B30] text-[#FDF8F8] font-poppins font-semibold text-xl px-12 py-2 rounded-md"
                                on:click={() => toggleModalPembatalan(item.id)}>
                                Ajukan
                                </button>
                            </div>
                        
                        </div>
                    </div>
                {/if}

                {#if showModalFoto[item.id]}
                    <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                        <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[690px]">
                        
                            <!-- Header Modal -->
                            <div class="flex justify-between items-center bg-[#007AFF] rounded-t-2xl py-4 px-6 w-full">
                                <h2 class="font-poppins text-4xl font-bold text-white">Foto Dokumentasi Kegiatan</h2>
                                <button type="button" on:click={() => toggleModalFoto(item.id)} class="text-white">
                                <Icon icon="iwwa:close" width="24" height="24" style="color: white" />
                                </button>
                            </div>
                        
                            <!-- Konten Modal -->
                            <div class="p-10">
                                <h3 class="font-poppins text-2xl font-semibold text-black pb-6 flex justify-center">Unggah Foto Kegiatan</h3>
                                <label for="fileInput" class="block bg-gray-100 w-[500px] h-[350px] mx-auto flex items-center justify-center rounded-lg cursor-pointer">
                                <Icon icon="mdi:image-outline" class="w-[120px] h-[120px] text-gray-500" />
                                </label>
                                <input id="fileInput" type="file" class="hidden" on:change={handleFileUpload} accept="image/*">
                            </div>
                        
                            <!-- Footer Modal -->
                            <div class="px-10 pb-10 flex justify-center">
                                <button type="button"
                                class="bg-[#34C759] text-white font-poppins font-semibold text-lg py-2 px-6 rounded-md"
                                on:click={triggerFileUpload}>
                                Unggah
                                </button>
                            </div>
                    
                        </div>
                    </div>
                {/if}
            {/each}
        </div>        
        
    </div>
</div>