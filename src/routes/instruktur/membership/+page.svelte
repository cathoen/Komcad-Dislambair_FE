<script lang="ts">
    import Navbar from "$lib/components/NavbarInstruktur.svelte";
    import Sidebar from "$lib/components/SidebarInstruktur.svelte";
    import TabNav from "$lib/components/TabNavInstruktur.svelte";
    import user from "$lib/assets/useradmin.png";
    import Icon from "@iconify/svelte";
    import qris from "$lib/assets/qris.png";

    import dummyphoto from "$lib/assets/dummy-photo.png";

    const data = $props();
    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

    let activeTab = $state("Semua Transaksi");
    let selectedFile = null;


    function setTab(tabName) {
        activeTab = tabName;
    }

    function handleFileUpload(event, id) {
        const file = event.target.files[0];
        if (file) {
        selectedFile = file;
        toggleModalBuktiPembayaran(id);
        }
    }

    function triggerFileUpload() {
        document.getElementById("fileInput").click();
    }

    let showModalPreview: Record<number, boolean> = $state({});
    let showModalQRIS: Record<number, boolean> = $state({});
    let showModalBuktiPembayaran: Record<number, boolean> = $state({});

    function toggleModalPreview(id: number) {
        showModalPreview = { [id]: !showModalPreview[id] };
    }

    function toggleModalQRIS(id: number) {
        showModalQRIS = { [id]: !showModalQRIS[id] };
    }

    function toggleModalBuktiPembayaran(id: number) {
        showModalBuktiPembayaran = { [id]: !showModalBuktiPembayaran[id] };
    }

    let dataa = [
        { id: 1, title: "Kelas 1", date: "12/12/2025", nominal: 350000, diskon: 10000, status: 0, img: dummyphoto },
        { id: 2, title: "Kelas 2", date: "20/12/2025", nominal: 400000, diskon: 50000, status: 1, img: null },
        { id: 3, title: "Acara 3", date: "05/01/2026", nominal: 200000, diskon: 20000, status: 2, img: null },
        { id: 4, title: "Acara 4", date: "26/01/2026", nominal: 250000, diskon: 12500, status: 2, img: null },
        { id: 5, title: "Iuran Bulanan", date: "16/02/2026", nominal: 300000, diskon: 0, status: 1, img: null }
    ];

    let totalTunggakan = dataa
        .filter(item => item.status === 1)
        .reduce((sum, item) => sum + (item.nominal - item.diskon), 0);

    let menungguPembayaran = dataa.filter(item => item.status === 1).length;

    let sedangDiproses = dataa.filter(item => item.status === 2).length;
</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Profile" />

    <Navbar profile={profileImage} nama={profileName} title="Profil Instruktur" />

    <div class="bg-neutral-baby-blue min-h-screen w-full ml-[300px] pt-36 pb-12">
        <div class="container mx-auto px-8 flex flex-col items-start">
            <TabNav activeTab="Membership" />

            <h3 class="font-poppins font-semibold text-3xl text-black mt-12 mb-6">Membership</h3>

            <div class="flex gap-8 mb-10">
                <!-- Total Tunggakan -->
                <div class="bg-bright-white rounded-lg px-16 py-6 place-items-center">
                    <Icon icon="hugeicons:money-bag-02" width="56" height="56"  style="color: #5B5B5B" />
                    <p class="font-poppins font-semibold text-base text-[#5B5B5B] my-2">Total Tunggakan</p>
                    <div class="flex gap-4 items-center">
                        <p class="font-poppins font-semibold text-black text-4xl">{totalTunggakan}</p>
                        <p class="font-poppins font-semibold text-2xl text-[#5B5B5B]">IDR</p>
                    </div>
                </div>
                <!-- Menunggu Pembayaran -->
                <div class="bg-bright-white rounded-lg px-16 py-6 place-items-center">
                    <Icon icon="material-symbols:hourglass-outline-rounded" width="56" height="56"  style="color: #5B5B5B" />
                    <p class="font-poppins font-semibold text-base text-[#5B5B5B] my-2">Menunggu Pembayaran</p>
                    <p class="font-poppins font-semibold text-black text-4xl">{menungguPembayaran}</p>
                </div>
                <!-- Sedang Diproses -->
                <div class="bg-bright-white rounded-lg px-20 py-6 place-items-center">
                    <Icon icon="uiw:loading" width="56" height="56"  style="color: #5B5B5B" />
                    <p class="font-poppins font-semibold text-base text-[#5B5B5B] my-2">Sedang Diproses</p>
                    <p class="font-poppins font-semibold text-black text-4xl">{sedangDiproses}</p>
                </div>
            </div>

            <!-- Search, Filter -->
            <!-- <div class="flex gap-4 mt-6">
                <input type="text" name="search" id="search" placeholder="Cari transaksi" class="py-2 px-4 bg-transparent border-[#017CA3] border rounded-md text-roboto text-16px text-[#017CA3] placeholder:text-roboto placeholder:text-16px placeholder:text-[#017CA3] placeholder:opacity-50">
                <button type="button" name="filter" id="filter" class="py-2 pl-4 pr-16 bg-transparent border-[#017CA3] border rounded-md text-roboto text-16px text-[#017CA3] text-opacity-50 flex items-center"><Icon icon="famicons:filter" width="18" height="18"  style="color: #017CA3" class="mr-2" />Filter</button>
            </div> -->

            <!-- TabNav ke2 -->
            <div class="mb-4 border-b border-gray-700 w-full">
                <ul class="grid grid-cols-3 flex-wrap -mb-px text-sm font-medium text-center">
                    <li class="cursor-pointer p-4 border-b-2 font-poppins font-bold text-lg text-[#5B5B5B]" 
                        class:border-background-blue={activeTab === "Semua Transaksi"}
                        class:text-background-blue={activeTab === "Semua Transaksi"}
                        on:click={() => setTab("Semua Transaksi")}>
                        Semua Transaksi
                    </li>
                    <li class="cursor-pointer p-4 border-b-2 font-poppins font-bold text-lg text-[#5B5B5B]"
                        class:border-background-blue={activeTab === "Menunggu Pembayaran"}
                        class:text-background-blue={activeTab === "Menunggu Pembayaran"}
                        on:click={() => setTab("Menunggu Pembayaran")}>
                        Menunggu Pembayaran
                    </li>
                    <li class="cursor-pointer p-4 border-b-2 font-poppins font-bold text-lg text-[#5B5B5B]"
                        class:border-background-blue={activeTab === "Sedang Diproses"}
                        class:text-background-blue={activeTab === "Sedang Diproses"}
                        on:click={() => setTab("Sedang Diproses")}>
                        Sedang Diproses
                    </li>
                </ul>
            </div>
            
            <!-- Konten Tab -->
            {#if activeTab === "Semua Transaksi"}
                {#each dataa as item (item.id)}
                    <!-- Data -->
                    <div class="bg-bright-white w-full py-4 px-6 rounded-xl mt-4 items-center grid grid-cols-12 gap-2">
                        <div class="col-span-2 flex items-center">
                            <h6 class="font-poppins font-semibold text-xl text-black">{item.title}</h6>
                        </div>
                        <div class="col-span-2 flex items-center">
                            <div class="font-poppins text-sm rounded-xl bg-opacity-20 px-4 py-1 h-[28px]
                            {item.status == 0 ? 'text-background-blue bg-background-blue' : 
                            item.status == 1 ? 'text-[#FF3B30] bg-[#FF3B30]' :
                            'text-[#D2A106] bg-[#D2A106]'}">
                                {item.status == 0 ? 'Lunas' : 
                                item.status == 1 ? 'Belum Lunas' : 
                                'Diproses'}
                            </div>
                        </div>
                        <div class="col-span-3 text-start flex justify-center items-center">
                            <div>
                                <p class="text-[#5B5B5B] font-poppins text-sm mb-2">Batas Pelunasan</p>
                                <div class="flex items-center">
                                    <Icon icon="ep:warning" width="24" height="24"  style="color: #5B5B5B" />
                                    <p class="font-poppins text-[#5B5B5B] text-lg ml-1">{item.date}</p>
                                </div>
                            </div>
                        </div>

                        <div class="col-span-3 text-start flex justify-center items-center">
                            <div>
                                <p class="text-[#5B5B5B] font-poppins text-sm mb-2">Nominal</p>
                                <div class="flex items-center">
                                    <p class="font-poppins font-medium text-lg text-[#5B5B5B] pr-4">IDR</p>
                                    <p class="font-poppins text-[#5B5B5B] text-lg">{item.nominal - item.diskon}</p>
                                </div>
                            </div>
                        </div>

                        <div class="col-span-2 flex text-start justify-center items-center">
                            {#if item.status == 0}
                                <img src="{item.img}" alt="" class="w-[40px] h-[60px]">
                            {:else if item.status == 1}
                                <button type="button" class="text-[#007AFF] text-base font-poppins" on:click={() => toggleModalPreview(item.id)}>Bayar Sekarang</button>
                            {:else}
                                <p class="text-[#D2A106] text-base font-poppins">Menunggu Verifikasi</p>
                            {/if}
                        </div>
                    </div>

                    <!-- Modal -->
                    {#if showModalPreview[item.id]}
                        <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                            <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[690px]">
                            
                                <!-- Header Modal -->
                                <div class="flex justify-between items-center bg-[#007AFF] rounded-t-2xl p-4 w-full">
                                    <h2 class="font-poppins text-4xl font-bold text-white">Pembayaran Iuran</h2>
                                    <button type="button" on:click={() => toggleModalPreview(item.id)} class="text-white">
                                        <Icon icon="iwwa:close" width="30" height="30"  style="color: white" />
                                    </button>
                                </div>
                            
                                <!-- Konten Modal -->
                                <div class="py-4 px-10">
                                    <h3 class="font-poppins text-4xl text-black mb-2 py-6">Keterangan</h3>
                                    <div class="border-t border-gray-300 space-y-2">
                                        <div class="border-b border-gray-300 py-4 flex justify-between text-[#090909] font-poppins text-2xl">
                                            <span class="font-light">Pesanan Anda</span>
                                            <span class="font-medium">{item.title}</span>
                                        </div>
                                        <div class="flex justify-between text-[#090909] font-poppins text-2xl font-light pt-4">
                                            <span>Subtotal</span>
                                            <span>IDR {item.nominal}</span>
                                        </div>
                                        <div class="flex justify-between text-[#090909] font-poppins text-2xl font-light pb-4 mb-4 border-b border-gray-300">
                                            <span>Diskon</span>
                                            <span>IDR {item.diskon}</span>
                                        </div>
                                        <div class="flex justify-between bg-[#F4F4F4] text-black font-poppins py-2 px-4 rounded-lg font-medium text-[26px]">
                                            <span>Total Harga :</span>
                                            <span>{item.nominal - item.diskon} IDR</span>
                                        </div>
                                    </div>
                                </div>
                            
                                <!-- Footer Modal -->
                                <div class="px-10 pb-8 pt-16">
                                    <button type="button" 
                                    class="w-full bg-[#007AFF] text-[#FDF8F8] font-poppins font-semibold text-2xl py-2 rounded-md"
                                    on:click={() => toggleModalPreview(item.id)}
                                    on:click={() => toggleModalQRIS(item.id)}>
                                    Lanjut ke pembayaran
                                    </button>
                                </div>
                            
                            </div>
                        </div>
                    {/if}

                    {#if showModalQRIS[item.id]}
                        <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                            <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[690px] overflow-y-scroll">
                            
                                <!-- Header Modal -->
                                <div class="flex justify-between items-center bg-[#007AFF] rounded-t-2xl p-4 w-full">
                                    <h2 class="font-poppins text-4xl font-bold text-white">Pembayaran</h2>
                                    <button type="button" on:click={() => toggleModalQRIS(item.id)} class="text-white">
                                        <Icon icon="iwwa:close" width="30" height="30"  style="color: white" />
                                    </button>
                                </div>
                        
                                <!-- Konten Modal -->
                                <div class="py-4 place-items-center px-10">
                                    <h3 class="font-poppins text-5xl font-semibold text-black py-2">Scan QR Code</h3>
                                    <p class="font-kameron text-xl text-black">DisLamBair</p>
                                    <img src="{qris}" alt="" class="w-[364px] h-[381px] py-4">
                                    <p class="font-kameron text-xl text-black py-2">No Rekening BCA: 1234567987</p>
                                    <p class="font-kameron text-xl text-black pb-2">Scan QRIS untuk melakukan pembayaran</p>
                                    <div class="w-full flex justify-between bg-[#F4F4F4] text-black font-poppins py-2 px-4 rounded-lg font-medium text-[26px]">
                                        <span>Total Harga :</span>
                                        <span>{item.nominal - item.diskon} IDR</span>
                                    </div>
                                </div>
                        
                                <!-- Footer Modal -->
                                <div class="px-10 pb-8 flex justify-center gap-8">
                                    <button type="button" 
                                    class="bg-[#007AFF] text-[#FDF8F8] font-poppins font-semibold text-2xl py-2 px-12 rounded-md"
                                    on:click={() => toggleModalQRIS(item.id)}>
                                    Selesai
                                    </button>
                                    <button type="button" 
                                    class="bg-[#34C759] text-[#FDF8F8] font-poppins font-semibold text-2xl py-2 px-6 rounded-md"
                                    on:click={() => toggleModalQRIS(item.id)}
                                    on:click={() => toggleModalBuktiPembayaran(item.id)}>
                                    Unggah Bukti
                                    </button>
                                </div>
                            
                            </div>
                        </div>
                    {/if}

                    {#if showModalBuktiPembayaran[item.id]}
                        <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                            <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[690px]">
                            
                            <!-- Header Modal -->
                            <div class="flex justify-between items-center bg-[#007AFF] rounded-t-2xl p-4 w-full">
                                <h2 class="font-poppins text-2xl font-bold text-white">Konfirmasi Pembayaran</h2>
                                <button type="button" on:click={() => toggleModalBuktiPembayaran(item.id)} class="text-white">
                                <Icon icon="iwwa:close" width="24" height="24" style="color: white" />
                                </button>
                            </div>
                        
                            <!-- Konten Modal -->
                            <div class="p-10">
                                <h3 class="font-poppins text-2xl font-semibold text-black pb-6">Unggah Bukti Pembayaran</h3>
                                <label for="fileInput" class="block bg-gray-100 w-[500px] h-[350px] mx-auto flex items-center justify-center rounded-lg cursor-pointer">
                                <Icon icon="mdi:image-outline" class="w-[120px] h-[120px] text-gray-500" />
                                </label>
                                <input id="fileInput" type="file" class="hidden" on:change={handleFileUpload} accept="image/*">
                            </div>
                        
                            <!-- Footer Modal -->
                            <div class="px-10 pb-6 flex justify-center">
                                <button 
                                class="bg-[#34C759] text-white font-poppins font-semibold text-lg py-2 px-6 rounded-md"
                                on:click={triggerFileUpload}>
                                Unggah
                                </button>
                            </div>
                        
                            </div>
                        </div>
                    {/if}
                {/each}
            {:else if activeTab === "Menunggu Pembayaran"}
                {#each dataa as item (item.id)}
                    {#if item.status === 1}
                        <!-- Data -->
                        <div class="bg-bright-white w-full py-4 px-6 rounded-xl mt-4 items-center grid grid-cols-12 gap-2">
                            <div class="col-span-2 flex items-center">
                                <h6 class="font-poppins font-semibold text-xl text-black">{item.title}</h6>
                            </div>
                            <div class="col-span-2 flex items-center">
                                <div class="font-poppins text-sm rounded-xl bg-opacity-20 px-4 py-1 h-[28px]
                                {item.status == 0 ? 'text-background-blue bg-background-blue' : 
                                item.status == 1 ? 'text-[#FF3B30] bg-[#FF3B30]' :
                                'text-[#D2A106] bg-[#D2A106]'}">
                                    {item.status == 0 ? 'Lunas' : 
                                    item.status == 1 ? 'Belum Lunas' : 
                                    'Diproses'}
                                </div>
                            </div>
                            <div class="col-span-3 text-start flex justify-center items-center">
                                <div>
                                    <p class="text-[#5B5B5B] font-poppins text-sm mb-2">Batas Pelunasan</p>
                                    <div class="flex items-center">
                                        <Icon icon="ep:warning" width="24" height="24"  style="color: #5B5B5B" />
                                        <p class="font-poppins text-[#5B5B5B] text-lg ml-1">{item.date}</p>
                                    </div>
                                </div>
                            </div>

                            <div class="col-span-3 text-start flex justify-center items-center">
                                <div>
                                    <p class="text-[#5B5B5B] font-poppins text-sm mb-2">Nominal</p>
                                    <div class="flex items-center">
                                        <p class="font-poppins font-medium text-lg text-[#5B5B5B] pr-4">IDR</p>
                                        <p class="font-poppins text-[#5B5B5B] text-lg">{item.nominal - item.diskon}</p>
                                    </div>
                                </div>
                            </div>

                            <div class="col-span-2 flex text-start justify-center items-center">
                                <button type="button" class="text-[#007AFF] text-base font-poppins" on:click={() => toggleModalPreview(item.id)}>Bayar Sekarang</button>
                            </div>
                        </div>

                        <!-- Modal -->
                        {#if showModalPreview[item.id]}
                            <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                                <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[690px]">
                                
                                    <!-- Header Modal -->
                                    <div class="flex justify-between items-center bg-[#007AFF] rounded-t-2xl p-4 w-full">
                                        <h2 class="font-poppins text-4xl font-bold text-white">Pembayaran Iuran</h2>
                                        <button type="button" on:click={() => toggleModalPreview(item.id)} class="text-white">
                                            <Icon icon="iwwa:close" width="30" height="30"  style="color: white" />
                                        </button>
                                    </div>
                                
                                    <!-- Konten Modal -->
                                    <div class="py-4 px-10">
                                        <h3 class="font-poppins text-4xl text-black mb-2 py-6">Keterangan</h3>
                                        <div class="border-t border-gray-300 space-y-2">
                                            <div class="border-b border-gray-300 py-4 flex justify-between text-[#090909] font-poppins text-2xl">
                                                <span class="font-light">Pesanan Anda</span>
                                                <span class="font-medium">{item.title}</span>
                                            </div>
                                            <div class="flex justify-between text-[#090909] font-poppins text-2xl font-light pt-4">
                                                <span>Subtotal</span>
                                                <span>IDR {item.nominal}</span>
                                            </div>
                                            <div class="flex justify-between text-[#090909] font-poppins text-2xl font-light pb-4 mb-4 border-b border-gray-300">
                                                <span>Diskon</span>
                                                <span>IDR {item.diskon}</span>
                                            </div>
                                            <div class="flex justify-between bg-[#F4F4F4] text-black font-poppins py-2 px-4 rounded-lg font-medium text-[26px]">
                                                <span>Total Harga :</span>
                                                <span>{item.nominal - item.diskon} IDR</span>
                                            </div>
                                        </div>
                                    </div>
                                
                                    <!-- Footer Modal -->
                                    <div class="px-10 pb-8 pt-16">
                                        <button  type="button"
                                        class="w-full bg-[#007AFF] text-[#FDF8F8] font-poppins font-semibold text-2xl py-2 rounded-md"
                                        on:click={() => toggleModalPreview(item.id)}
                                        on:click={() => toggleModalQRIS(item.id)}>
                                        Lanjut ke pembayaran
                                        </button>
                                    </div>
                                
                                </div>
                            </div>
                        {/if}

                        {#if showModalQRIS[item.id]}
                            <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                                <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[690px] overflow-y-scroll">
                                
                                    <!-- Header Modal -->
                                    <div class="flex justify-between items-center bg-[#007AFF] rounded-t-2xl p-4 w-full">
                                        <h2 class="font-poppins text-4xl font-bold text-white">Pembayaran</h2>
                                        <button type="button" on:click={() => toggleModalQRIS(item.id)} class="text-white">
                                            <Icon icon="iwwa:close" width="30" height="30"  style="color: white" />
                                        </button>
                                    </div>
                            
                                    <!-- Konten Modal -->
                                    <div class="py-4 place-items-center px-10">
                                        <h3 class="font-poppins text-5xl font-semibold text-black py-2">Scan QR Code</h3>
                                        <p class="font-kameron text-xl text-black">DisLamBair</p>
                                        <img src="{qris}" alt="" class="w-[364px] h-[381px] py-4">
                                        <p class="font-kameron text-xl text-black py-2">No Rekening BCA: 1234567987</p>
                                        <p class="font-kameron text-xl text-black pb-2">Scan QRIS untuk melakukan pembayaran</p>
                                        <div class="w-full flex justify-between bg-[#F4F4F4] text-black font-poppins py-2 px-4 rounded-lg font-medium text-[26px]">
                                            <span>Total Harga :</span>
                                            <span>{item.nominal - item.diskon} IDR</span>
                                        </div>
                                    </div>
                            
                                    <!-- Footer Modal -->
                                    <div class="px-10 pb-8 flex justify-center gap-8">
                                        <button type="button"
                                        class="bg-[#007AFF] text-[#FDF8F8] font-poppins font-semibold text-2xl py-2 px-12 rounded-md"
                                        on:click={() => toggleModalQRIS(item.id)}>
                                        Selesai
                                        </button>
                                        <button type="button"
                                        class="bg-[#34C759] text-[#FDF8F8] font-poppins font-semibold text-2xl py-2 px-6 rounded-md"
                                        on:click={() => toggleModalQRIS(item.id)}
                                        on:click={() => toggleModalBuktiPembayaran(item.id)}>
                                        Unggah Bukti
                                        </button>
                                    </div>
                                
                                </div>
                            </div>
                        {/if}

                        {#if showModalBuktiPembayaran[item.id]}
                            <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                                <div class="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[690px]">
                                
                                <!-- Header Modal -->
                                <div class="flex justify-between items-center bg-[#007AFF] rounded-t-2xl p-4 w-full">
                                    <h2 class="font-poppins text-2xl font-bold text-white">Konfirmasi Pembayaran</h2>
                                    <button type="button" on:click={() => toggleModalBuktiPembayaran(item.id)} class="text-white">
                                    <Icon icon="iwwa:close" width="24" height="24" style="color: white" />
                                    </button>
                                </div>
                            
                                <!-- Konten Modal -->
                                <div class="p-10">
                                    <h3 class="font-poppins text-2xl font-semibold text-black pb-6">Unggah Bukti Pembayaran</h3>
                                    <label for="fileInput" class="block bg-gray-100 w-[500px] h-[350px] mx-auto flex items-center justify-center rounded-lg cursor-pointer">
                                    <Icon icon="mdi:image-outline" class="w-[120px] h-[120px] text-gray-500" />
                                    </label>
                                    <input id="fileInput" type="file" class="hidden" on:change={handleFileUpload} accept="image/*">
                                </div>
                            
                                <!-- Footer Modal -->
                                <div class="px-10 pb-6 flex justify-center">
                                    <button 
                                    class="bg-[#34C759] text-white font-poppins font-semibold text-lg py-2 px-6 rounded-md"
                                    on:click={triggerFileUpload}>
                                    Unggah
                                    </button>
                                </div>
                            
                                </div>
                            </div>
                        {/if}
                    {/if}
                {/each}
            {:else if activeTab === "Sedang Diproses"}
                {#each dataa as item (item.id)}
                    {#if item.status === 2}
                        <!-- Data -->
                        <div class="bg-bright-white w-full py-4 px-6 rounded-xl mt-4 items-center grid grid-cols-12 gap-2">
                            <div class="col-span-2 flex items-center">
                                <h6 class="font-poppins font-semibold text-xl text-black">{item.title}</h6>
                            </div>
                            <div class="col-span-2 flex items-center">
                                <div class="font-poppins text-sm rounded-xl bg-opacity-20 px-4 py-1 h-[28px]
                                {item.status == 0 ? 'text-background-blue bg-background-blue' : 
                                item.status == 1 ? 'text-[#FF3B30] bg-[#FF3B30]' :
                                'text-[#D2A106] bg-[#D2A106]'}">
                                    {item.status == 0 ? 'Lunas' : 
                                    item.status == 1 ? 'Belum Lunas' : 
                                    'Diproses'}
                                </div>
                            </div>
                            <div class="col-span-3 text-start flex justify-center items-center">
                                <div>
                                    <p class="text-[#5B5B5B] font-poppins text-sm mb-2">Batas Pelunasan</p>
                                    <div class="flex items-center">
                                        <Icon icon="ep:warning" width="24" height="24"  style="color: #5B5B5B" />
                                        <p class="font-poppins text-[#5B5B5B] text-lg ml-1">{item.date}</p>
                                    </div>
                                </div>
                            </div>

                            <div class="col-span-3 text-start flex justify-center items-center">
                                <div>
                                    <p class="text-[#5B5B5B] font-poppins text-sm mb-2">Nominal</p>
                                    <div class="flex items-center">
                                        <p class="font-poppins font-medium text-lg text-[#5B5B5B] pr-4">IDR</p>
                                        <p class="font-poppins text-[#5B5B5B] text-lg">{item.nominal - item.diskon}</p>
                                    </div>
                                </div>
                            </div>

                            <div class="col-span-2 flex text-start justify-center items-center">
                                <p class="text-[#D2A106] text-base font-poppins">Menunggu Verifikasi</p>
                            </div>
                        </div>
                    {/if}
                {/each}
            {/if}

        </div>

    </div>
</div>