<script lang="ts">
    import Navbar from "$lib/components/NavbarLogin.svelte";
    import TabNav from "$lib/components/TabNav.svelte";
    import user from "$lib/assets/user.png";
    import Icon from '@iconify/svelte';

    const data = $props();
    const event = data.data.event.data;

    const profileImage = data.data.profileImageUrl ?? user;

    $inspect(data);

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
        const fileInput = document.getElementById("fileInput");
        if (fileInput) fileInput.click();
    }
</script>

<div>
    <Navbar profile={profileImage} activeMenu="Profile" />

    <div class="bg-neutral-baby-blue min-h-screen pt-28 pb-16 w-full">
        <div class="container mx-auto px-24 flex flex-col items-start">
            <TabNav activeTab="Kelas & Acara" />
        
            <h2 class="font-poppins font-semibold text-black text-3xl mt-12 mb-6">Kelas & Acara</h2>
        
            {#each event as item (item.type + '-' + item.id_event)}
                <div class="w-full rounded-lg bg-bright-white p-6 mb-4">
                    <div class="grid grid-cols-10 items-center gap-4">
                        <!-- Gambar -->
                        <div class="col-span-1 flex justify-center">
                            <div class="w-[72px] h-[72px] rounded-full bg-[#118DB0] flex items-center justify-center">
                                {#if (item.type).toLowerCase() === 'kelas'}
                                  <Icon icon="mdi:school-outline" class="text-white w-10 h-10" />
                                {:else if (item.type).toLowerCase() === 'acara'}
                                  <Icon icon="mdi:calendar-star-outline" class="text-white w-10 h-10" />
                                {/if}
                              </div>                              
                        </div>
            
                        <!-- Judul, Tanggal, Tipe -->
                        <div class="col-span-3">
                            <div class="flex items-center mb-1">
                                <h6 class="font-poppins text-black text-xl mr-3">{item.nama_event}</h6>
                                <div class="ml-3 font-poppins font-medium text-sm rounded-lg bg-opacity-20 px-8 py-1
                                {item.type === 'Kelas' ? 'bg-[#017CA333] text-background-blue' :
                                'bg-[#34C75933] text-[#34C759]'}">
                                    {item.type}
                                </div>
                            </div>
                            
                            <div class="flex items-center">
                                <Icon icon="mdi:calendar-outline" width="19" height="19" style="color: #5B5B5B" />
                                <p class="font-poppins text-[#5B5B5B] text-base ml-1">{item.tanggal_mulai ? new Date(item.tanggal_mulai).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '-'} - {item.tanggal_selesai ? new Date(item.tanggal_selesai).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '-'}</p>
                            </div>   
                        </div>
            
                        <!-- Lokasi -->
                        <div class="col-span-3 flex items-center">
                            <Icon icon="tdesign:location" width="20" height="20" style="color: red" class="mr-1" />
                            <h6 class="font-poppins text-black text-xl">{item.lokasi}</h6>
                        </div>
            
                        <!-- Status -->
                        <div class="col-span-2 text-center">
                            <h6 class="font-poppins text-[#5B5B5B] text-base">Status</h6>
                            <div class="px-6 font-poppins font-medium text-base rounded-lg border inline-block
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
                        </div>
            
                        <!-- Menu Kebab -->
                        <div class="col-span-1 flex justify-center relative">
                            <button type="button" on:click={() => toggleModal(item.id_event)}>
                                <Icon icon="charm:menu-kebab" width="36" height="36" style="color: black" />
                            </button>
                            {#if showModal[item.id_event]}
                                <div class="absolute top-0 left-full ml-1 bg-white shadow-lg rounded-md w-[177px] h-auto border border-gray-300">
                                    <a href={`/member/${item.type.toLowerCase()}/${item.id_event}`}
                                    class="w-full font-poppins text-sm text-black py-2 px-3 hover:bg-gray-100 cursor-pointer block text-center">Detail Kegiatan</a>
                                    <button type="button" on:click={() => toggleModalPembatalan(item.id_event)} on:click={() => toggleModal(item.id_event)} class="w-full font-poppins text-sm text-black py-2 px-3 hover:bg-gray-100 cursor-pointer border-t border-b border-gray-300 disabled:cursor-not-allowed" disabled={!(item.status === 0 || item.status === 2)}>Ajukan Pembatalan</button>
                                    <button type="button" on:click={() => toggleModalFoto(item.id_event)} on:click={() => toggleModal(item.id_event)} class="w-full font-poppins text-sm text-black py-2 px-3 hover:bg-gray-100 cursor-pointer disabled:cursor-not-allowed" disabled={!(item.status === 6 || item.status === 7)}>Unggah Foto</button>
                                </div>
                            {/if}
                        </div>
                    </div>
                </div>

                <!-- Modal -->
                {#if showModalPembatalan[item.id_event]}
                    <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                        <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[690px]">
                            <form action="?/batal" enctype="multipart/form-data" method="post">
                        
                                <!-- Header Modal -->
                                <div class="flex justify-between items-center bg-[#FF3B30] rounded-t-2xl px-4 py-6 w-full">
                                    <h2 class="font-poppins text-4xl font-bold text-white">Pengajuan Pembatalan</h2>
                                    <button type="button" on:click={() => toggleModalPembatalan(item.id_event)} class="text-white">
                                        <Icon icon="iwwa:close" width="30" height="30"  style="color: white" />
                                    </button>
                                </div>
                            
                                <!-- Konten Modal -->
                                <div class="py-4 px-10">
                                    <h3 class="font-poppins text-4xl text-black mb-2 pt-6 pb-4 border-b border-gray-300">Mohon mengisi form untuk pengajuan pembatalan</h3>
                                    <label for="alasan" class="font-poppins font-medium text-xl text-[#090909] flex mt-6">Alasan Pembatalan</label>
                                    <input type="number" name="id" id="id" hidden value={item.id_km_am}>
                                    <input type="text" name="type" id="type" hidden value={(item.type).toLowerCase()}>
                                    <textarea 
                                        name="alasan" 
                                        id="alasan" 
                                        placeholder="Tuliskan alasan mengajukan pembatalan kegiatan" 
                                        class="w-full h-[250px] mt-1 border border-gray-300 p-4 rounded-md font-poppins text-black placeholder:font-poppins placeholder:text-[#999999] resize-none text-start align-top"
                                    ></textarea>
                                </div>
                            
                                <!-- Footer Modal -->
                                <div class="px-10 pb-16 pt-6 flex items-center justify-center">
                                    <button type="submit"
                                    class="bg-[#FF3B30] text-[#FDF8F8] font-poppins font-semibold text-xl px-12 py-2 rounded-md">
                                    Ajukan
                                    </button>
                                </div>
                            </form>
                        
                        </div>
                    </div>
                {/if}

                {#if showModalFoto[item.id_event]}
                    <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                        <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[690px]">
                        
                            <!-- Header Modal -->
                            <div class="flex justify-between items-center bg-[#007AFF] rounded-t-2xl py-4 px-6 w-full">
                                <h2 class="font-poppins text-4xl font-bold text-white">Foto Dokumentasi Kegiatan</h2>
                                <button type="button" on:click={() => toggleModalFoto(item.id_event)} class="text-white">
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