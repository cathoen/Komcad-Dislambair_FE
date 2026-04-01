<script lang="ts">
    import Navbar from "$lib/components/NavbarLogin.svelte";
    import dummyphoto from "$lib/assets/dummy-photo.png";
    import Icon from '@iconify/svelte';
    import user from "$lib/assets/user.png";

    const data = $props();

    let profileImage = data.data.profileImageUrl ?? user;

    let activeTab = $state("Dive Resort");

    function setTab(tabName) {
        activeTab = tabName;
    }

    let dataa = [
        {
            id: 1,
            title: "Bali Dive Resort",
            description: "Resor eksklusif dengan fasilitas penyelaman terbaik di Tulamben, Bali.",
            location: "Bali",
            country: "Indonesia",
            place: "Tulamben",
            price: "1500000",
            rating: "4.5",
            photo: dummyphoto,
            type: 0,
            kegiatan: "Menawarkan pengalaman menyelam dengan pemandangan terumbu karang yang menakjubkan.",
            bahasa: ["Inggris", "Indonesia"],
            jam_operasional: [
                { hari: "Senin", mulai: "08:00", selesai: "18:00" },
                { hari: "Minggu", mulai: "08:00", selesai: "18:00" }
            ],
            facebook: "https://www.facebook.com/balidiveresort",
            instagram: "https://www.instagram.com/balidiveresort",
            tiktok: "https://www.tiktok.com/@balidiveresort",
            email: "contact@balidiveresort.com",
            no_telp: "+62 8123456789",
            alamat: "Jl. Bypass Ngurah Rai No.17A, Sidakarya, Denpasar Selatan, Bali 80224",
        },

        {
            id: 2,
            title: "Blue Ocean Dive Center",
            description: "Pusat penyelaman profesional yang menawarkan kursus PADI dan penyelaman harian.",
            location: "Bali",
            country: "Indonesia",
            place: "Amed",
            price: "1000000",
            rating: "4.3",
            photo: dummyphoto,
            type: 1,
            kegiatan: "Menyediakan kursus penyelaman dari tingkat pemula hingga instruktur profesional.",
            bahasa: ["Inggris", "Indonesia", "Prancis"],
            jam_operasional: [
                { hari: "Senin", mulai: "07:30", selesai: "17:30" },
                { hari: "Minggu", mulai: "Tutup", selesai: "Tutup" }
            ],
            facebook: "https://www.facebook.com/blueoceandivecenter",
            instagram: "https://www.instagram.com/blueoceandivecenter",
            tiktok: "https://www.tiktok.com/@blueoceandive",
            email: "info@blueoceandive.com",
            no_telp: "+62 8567890123",
            alamat: "Jl. Raya Amed No.12, Karangasem, Bali 80852",
        },

        {
            id: 3,
            title: "Bali Dive Gear",
            description: "Toko penyelaman yang menyediakan peralatan diving berkualitas tinggi di Sanur.",
            location: "Bali",
            country: "Indonesia",
            place: "Sanur",
            price: "Bervariasi",
            rating: "PADI bintang 5",
            photo: dummyphoto,
            type: 2,
            kegiatan: "Menjual dan menyewakan peralatan menyelam dari berbagai merek ternama.",
            bahasa: ["Inggris", "Indonesia"],
            jam_operasional: [
                { hari: "Senin", mulai: "09:00", selesai: "19:00" },
                { hari: "Minggu", mulai: "Tutup", selesai: "Tutup" }
            ],
            facebook: "https://www.facebook.com/balidivegear",
            instagram: "https://www.instagram.com/balidivegear",
            tiktok: "https://www.tiktok.com/@balidivegear",
            email: "support@balidivegear.com",
            no_telp: "+62 8112233445",
            alamat: "Jl. Danau Tamblingan No.8, Sanur, Denpasar Selatan, Bali 80228",
        },

        {
            id: 4,
            title: "Lombok Dive Resort",
            description: "Resor mewah dengan akses langsung ke pantai dan spot penyelaman terbaik di Lombok.",
            location: "Lombok",
            country: "Indonesia",
            place: "Gili Trawangan",
            price: "2000000",
            rating: "4.7",
            photo: dummyphoto,
            type: 0,
            kegiatan: "Penyelaman dengan hiu, kura-kura, dan terumbu karang warna-warni.",
            bahasa: ["Inggris", "Indonesia", "Jerman"],
            jam_operasional: [
                { hari: "Senin", mulai: "07:00", selesai: "20:00" },
                { hari: "Minggu", mulai: "07:00", selesai: "20:00" }
            ],
            facebook: "https://www.facebook.com/lombokdiveresort",
            instagram: "https://www.instagram.com/lombokdiveresort",
            tiktok: "https://www.tiktok.com/@lombokdiveresort",
            email: "contact@lombokdiveresort.com",
            no_telp: "+62 81233445566",
            alamat: "Gili Trawangan, Lombok Utara, Nusa Tenggara Barat 83352",
        },

        {
            id: 5,
            title: "Nusa Penida Dive Center",
            description: "Pusat penyelaman dengan layanan profesional di Nusa Penida, terkenal dengan Manta Point.",
            location: "Bali",
            country: "Indonesia",
            place: "Nusa Penida",
            price: "1200000",
            rating: "4.6",
            photo: dummyphoto,
            type: 1,
            kegiatan: "Menyediakan kursus penyelaman dan ekspedisi diving ke Manta Point.",
            bahasa: ["Inggris", "Indonesia", "Spanyol"],
            jam_operasional: [
                { hari: "Senin", mulai: "08:00", selesai: "17:30" },
                { hari: "Minggu", mulai: "08:00", selesai: "17:30" }
            ],
            facebook: "https://www.facebook.com/nusapenidadivecenter",
            instagram: "https://www.instagram.com/nusapenidadivecenter",
            tiktok: "https://www.tiktok.com/@nusapenidadive",
            email: "info@nusapenidadive.com",
            no_telp: "+62 81399887766",
            alamat: "Jl. Raya Toyapakeh, Nusa Penida, Klungkung, Bali 80771",
        },

        {
            id: 6,
            title: "Surabaya Dive Gear",
            description: "Toko peralatan menyelam terbesar di Surabaya dengan koleksi lengkap dan harga terbaik.",
            location: "Surabaya",
            country: "Indonesia",
            place: "Surabaya Pusat",
            price: "Bervariasi",
            rating: "PADI bintang 5",
            photo: dummyphoto,
            type: 2,
            kegiatan: "Menjual berbagai peralatan menyelam dan snorkeling dengan kualitas terbaik.",
            bahasa: ["Inggris", "Indonesia"],
            jam_operasional: [
                { hari: "Senin", mulai: "10:00", selesai: "20:00" },
                { hari: "Minggu", mulai: "10:00", selesai: "18:00" }
            ],
            facebook: "https://www.facebook.com/surabayadivegear",
            instagram: "https://www.instagram.com/surabayadivegear",
            tiktok: "https://www.tiktok.com/@surabayadivegear",
            email: "sales@surabayadivegear.com",
            no_telp: "+62 82233445577",
            alamat: "Jl. Basuki Rahmat No.45, Surabaya, Jawa Timur 60271",
        }
    ];
</script>

<div>
    <Navbar profile={profileImage} activeMenu="Mitra" />

    <div class="bg-primary-blue pt-36 px-36 pb-12">
        <div class="w-2/3 p-8">
            <h1 class="text-6xl leading-tight font-bold text-white font-montserrat mb-4">
                Trusted Partners, <br> Exceptional Experiences
            </h1>
            <p class="font-poppins text-white text-sm mt-8">Kami percaya bahwa kolaborasi yang kuat melahirkan hasil luar biasa. Bersama mitra terpercaya, kami menghadirkan pengalaman terbaik melalui kerja sama yang saling menguntungkan, inovatif, dan berkelanjutan.</p>
        </div>
        
        <div class="place-items-center justify-center flex space-x-24 mt-6">
            <!-- Dive Resort -->
            <div class="place-items-center">
                <div class="bg-opacity-65 rounded-full w-[100px] h-[100px] flex justify-center cursor-pointer items-center"
                class:bg-background-blue={activeTab === "Dive Resort"}
                class:bg-white={activeTab !== "Dive Resort"}
                on:click={() => setTab("Dive Resort")}>
                    <button 
                    class="flex flex-col items-center justify-center w-[75px] h-[75px] bg-white rounded-full transition-all duration-300"
                    class:bg-background-blue={activeTab === "Dive Resort"}
                    class:bg-white={activeTab !== "Dive Resort"}>
                        {#if activeTab === "Dive Resort"}
                            <Icon icon="maki:beach" width="36" height="36" class="text-white" />
                        {:else}
                            <Icon icon="maki:beach" width="36" height="36" class="text-background-blue" />
                        {/if}
                    </button>
                </div>
                <span class="font-poppins font-semibold mt-1 text-sm text-white">Dive Resort</span>    
            </div>
        
            <!-- Dive Center -->
            <div class="place-items-center">
                <div class="bg-opacity-65 rounded-full w-[100px] h-[100px] flex justify-center cursor-pointer items-center"
                class:bg-background-blue={activeTab === "Dive Center"}
                class:bg-white={activeTab !== "Dive Center"}
                on:click={() => setTab("Dive Center")}>
                    <button 
                    class="flex flex-col items-center justify-center w-[75px] h-[75px] bg-white rounded-full transition-all duration-300"
                    class:bg-background-blue={activeTab === "Dive Center"}
                    class:bg-white={activeTab !== "Dive Center"}>
                        {#if activeTab === "Dive Center"}
                            <Icon icon="hugeicons:store-location-02" width="36" height="36" class="text-white" />
                        {:else}
                            <Icon icon="hugeicons:store-location-02" width="36" height="36" class="text-background-blue" />
                        {/if}
                    </button>
                </div>
                <span class="font-poppins font-semibold mt-1 text-sm text-white">Dive Center</span>
            </div>
        
            <!-- Dive Shop -->
            <div class="place-items-center">
                <div class="bg-opacity-65 rounded-full w-[100px] h-[100px] flex justify-center cursor-pointer items-center"
                class:bg-background-blue={activeTab === "Dive Shop"}
                class:bg-white={activeTab !== "Dive Shop"}
                on:click={() => setTab("Dive Shop")}>
                    <button 
                    class="flex flex-col items-center justify-center w-[75px] h-[75px] bg-white rounded-full transition-all duration-300"
                    class:bg-background-blue={activeTab === "Dive Shop"}
                    class:bg-white={activeTab !== "Dive Shop"}>
                        {#if activeTab === "Dive Shop"}
                            <Icon icon="mdi:storefront" width="36" height="36" class="text-white" />
                        {:else}
                            <Icon icon="mdi:storefront" width="36" height="36" class="text-background-blue" />
                        {/if}
                    </button>
                </div>
                
                <span class="font-poppins font-semibold mt-1 text-sm text-white">Dive Shop</span>
            </div>
        </div>
    </div>
    <div class="bg-bright-white px-36 py-6">
        <!-- Search, Filter -->
        <!-- <div class="flex gap-4">
            <input type="text" placeholder="Cari" 
                class="py-2 px-4 border border-[#017CA3] rounded-md text-16px text-[#017CA3] placeholder-opacity-50 w-full">
            <button class="py-2 px-4 border border-[#017CA3] rounded-md text-16px text-[#017CA3] flex items-center">
                <Icon icon="famicons:filter" width="18" height="18" class="mr-2" /> Filter
            </button>
        </div> -->

        <!-- Konten Tab -->
        {#if activeTab === "Dive Resort"}
            <div class="grid grid-cols-4 gap-4 mt-6">
                {#each dataa as item (item.id)}
                    {#if item.type === 0}
                        <div class="flex flex-col card rounded-2xl shadow-lg bg-white w-full max-w-[372px] mb-4">
                            <img src="{item.photo}" alt="DummyPhoto1" class="w-full h-[256px] object-cover rounded-t-2xl">
                            <div class="py-4 px-6">
                                <h5 class="text-primary-blue font-poppins text-2xl font-semibold">{item.title}</h5>
                                <div class="flex mt-1">
                                    <Icon icon="tdesign:location" width="16" height="16" style="color: red" class="mr-1" />
                                    <p class="font-poppins text-sm text-[#5B5B5B]">{item.location}, {item.country}</p>
                                </div>
                                <div class="flex mt-1">
                                    <Icon icon="tabler:star" width="16" height="16"  style="color: #5B5B5B" class="mr-1" />
                                    <p class="font-poppins text-sm text-[#5B5B5B]">Hotel bintang {item.rating}</p>
                                </div>
                                <ul class="text-sm text-gray-700 space-y-1 mt-2">
                                    {#each item.features as feature}
                                        <li class="flex items-center font-poppins text-sm text-[#5B5B5B]">
                                            <Icon icon="material-symbols:check-rounded" width="16" height="16" class="text-green-500 mr-1" />
                                            {feature}
                                        </li>
                                    {/each}
                                </ul>
                                <div class="flex items-center justify-center">
                                    <button class="mt-4 px-4 font-poppins font-medium text-lg text-accent-light-orange rounded-xl border-accent-light-orange border"><a href={`/member/mitra/${item.id}`}>Lihat Detail</a></button>
                                </div>
                            </div>
                        </div>
                    {/if}
                {/each}
            </div>
        {:else if activeTab === "Dive Center"}
            <div class="grid grid-cols-4 gap-4 mt-6">
                {#each dataa as item (item.id)}
                    {#if item.type === 1}
                        <div class="flex flex-col card rounded-2xl shadow-lg bg-white w-full max-w-[372px] mb-4">
                            <img src="{item.photo}" alt="DummyPhoto1" class="w-full h-[256px] object-cover rounded-t-2xl">
                            <div class="py-4 px-6">
                                <h5 class="text-primary-blue font-poppins text-2xl font-semibold">{item.title}</h5>
                                <div class="flex mt-1">
                                    <Icon icon="tdesign:location" width="16" height="16" style="color: red" class="mr-1" />
                                    <p class="font-poppins text-sm text-[#5B5B5B]">{item.location}, {item.country}</p>
                                </div>
                                <div class="flex mt-1">
                                    <Icon icon="tabler:star" width="16" height="16"  style="color: #5B5B5B" class="mr-1" />
                                    <p class="font-poppins text-sm text-[#5B5B5B]">Dive Center bintang {item.rating}</p>
                                </div>
                                <ul class="text-sm text-gray-700 space-y-1 mt-2">
                                    {#each item.features as feature}
                                        <li class="flex items-center font-poppins text-sm text-[#5B5B5B]">
                                            <Icon icon="material-symbols:check-rounded" width="16" height="16" class="text-green-500 mr-1" />
                                            {feature}
                                        </li>
                                    {/each}
                                </ul>
                                <div class="flex items-center justify-center">
                                    <button class="mt-4 px-4 font-poppins font-medium text-lg text-accent-light-orange rounded-xl border-accent-light-orange border"><a href={`/member/mitra/${item.id}`}>Lihat Detail</a></button>
                                </div>
                            </div>
                        </div>
                    {/if}
                {/each}
            </div>
        {:else if activeTab === "Dive Shop"}
            <div class="grid grid-cols-4 gap-4 mt-6">
                {#each dataa as item (item.id)}
                    {#if item.type === 2}
                        <div class="flex flex-col card rounded-2xl shadow-lg bg-white w-full max-w-[372px] mb-4">
                            <img src="{item.photo}" alt="DummyPhoto1" class="w-full h-[256px] object-cover rounded-t-2xl">
                            <div class="py-4 px-6">
                                <h5 class="text-primary-blue font-poppins text-2xl font-semibold">{item.title}</h5>
                                <div class="flex mt-1">
                                    <Icon icon="tdesign:location" width="16" height="16" style="color: red" class="mr-1" />
                                    <p class="font-poppins text-sm text-[#5B5B5B]">{item.location}, {item.country}</p>
                                </div>
                                <div class="flex mt-1">
                                    <Icon icon="tabler:star" width="16" height="16"  style="color: #5B5B5B" class="mr-1" />
                                    <p class="font-poppins text-sm text-[#5B5B5B]">Dive Shop {item.rating}</p>
                                </div>
                                <ul class="text-sm text-gray-700 space-y-1 mt-2">
                                    {#each item.features as feature}
                                        <li class="flex items-center font-poppins text-sm text-[#5B5B5B]">
                                            <Icon icon="material-symbols:check-rounded" width="16" height="16" class="text-green-500 mr-1" />
                                            {feature}
                                        </li>
                                    {/each}
                                </ul>
                                <div class="flex items-center justify-center">
                                    <button class="mt-4 px-4 font-poppins font-medium text-lg text-accent-light-orange rounded-xl border-accent-light-orange border"><a href={`/member/mitra/${item.id}`}>Lihat Detail</a></button>
                                </div>
                            </div>
                        </div>
                    {/if}
                {/each}
            </div>
        {/if}
    </div>
</div>