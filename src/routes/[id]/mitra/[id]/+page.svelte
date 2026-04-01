<script lang="ts">
    import Navbar from "$lib/components/NavbarLogin.svelte";
    import dummyphoto from "$lib/assets/dummy-photo.png";
    import dummyphoto2 from "$lib/assets/dummy-photo2.png";
    import dummyphoto3 from "$lib/assets/dummy-photo3.png";
    import dummyphoto4 from "$lib/assets/dummy-photo4.png";
    import Icon from '@iconify/svelte';

    import { page } from '$app/stores';
    import { derived } from 'svelte/store';
    import { writable } from "svelte/store";

    let id = 1;

    const data = $props();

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
                { hari: "Senin", mulai: "09:00", selesai: "19:00" },
                { hari: "Selasa", mulai: "09:00", selesai: "19:00" },
                { hari: "Rabu", mulai: "09:00", selesai: "19:00" },
                { hari: "Kamis", mulai: "09:00", selesai: "19:00" },
                { hari: "Jumat", mulai: "09:00", selesai: "19:00" },
                { hari: "Sabtu", mulai: "10:00", selesai: "17:00" },
                { hari: "Minggu", mulai: "Tutup", selesai: "Tutup" }
            ],
            facebook: "https://www.facebook.com/balidiveresort",
            instagram: "https://www.instagram.com/balidiveresort",
            tiktok: "https://www.tiktok.com/@balidiveresort",
            email: "contact@balidiveresort.com",
            no_telp: "+62 8123456789",
            alamat: "Jl. Bypass Ngurah Rai No.17A, Sidakarya, Denpasar Selatan, Bali 80224",
            facilities: [
                {
                    id: 1,
                    title: "Explore Tulamben",
                    photo: dummyphoto2,
                    description: "Lorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacus maecenas scelerisque nam ullamcorper lacus gravida. Sociosqu sed eget rutrum augue scelerisque natoque taciti. Sociosqu duis nec ridiculus eleifend quam urna. Proin imperdiet vestibulum mollis finibus nulla ac adipiscing nulla nunc. Pulvinar sed tempus mollis dis urna maecenas gravida. Ante ut nullam amet vulputate; enim erat gravida.Lorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacus maecenas scelerisque nam ullamcorper lacus gravida. Sociosqu sed eget rutrum augue scelerisque natoque taciti. Sociosqu duis nec ridiculus eleifend quam urna. Proin imperdiet vestibulum mollis finibus nulla ac adipiscing nulla nunc. Pulvinar sed tempus mollis dis urna maecenas gravida. Ante ut nullam amet vulputate; enim erat gravida. Sociosqu sed eget rutrum augue scelerisque natoque taciti. Sociosqu duis nec ridiculus eleifend quam urna. Proin imperdiet vestibulum mollis finibus nulla ac adipiscing nulla nunc. Pulvinar sed tempus mollis dis urna maecenas gravida. Ante ut nullam amet vulputate; enim erat gravida.Sociosqu sed eget rutrum augue scelerisque natoque taciti. Sociosqu duis nec ridiculus eleifend quam urna. Proin imperdiet vestibulum mollis finibus nulla ac adipiscing nulla nunc. Pulvinar sed tempus mollis dis urna maecenas gravida. Ante ut nullam amet vulputate; enim erat gravida.",
                    kelengkapan: "Kelengkapan fasilitas :D",
                    time: 3,
                    diving: 3,
                    gather: "Resort Raja Ampat",
                    people: 2,
                    location: "Pulau Raja Ampat",
                    price: 3000000,
                    sorotan: ["Fasilitas 1", "Fasilitas 2", "Fasilitas 3"]
                },
                {
                    id: 2,
                    title: "Fasilitas 2",
                    photo: dummyphoto3,
                    description: "Deskripsi fasilitas 2",
                    kelengkapan: "Kelengkapan fasilitas :D",
                    time: 3,
                    diving: 3,
                    gather: "Resort Raja Ampat",
                    people: 2,
                    location: "Pulau Raja Ampat",
                    price: 3000000
                },
                {
                    id: 3,
                    title: "Fasilitas 3",
                    photo: dummyphoto4,
                    description: "Deskripsi fasilitas 3",
                    kelengkapan: "Kelengkapan fasilitas :D",
                    time: 3,
                    diving: 3,
                    gather: "Resort Raja Ampat",
                    people: 2,
                    location: "Pulau Raja Ampat",
                    price: 1500000
                },
            ]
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
                { hari: "Senin", mulai: "09:00", selesai: "19:00" },
                { hari: "Selasa", mulai: "09:00", selesai: "19:00" },
                { hari: "Rabu", mulai: "09:00", selesai: "19:00" },
                { hari: "Kamis", mulai: "09:00", selesai: "19:00" },
                { hari: "Jumat", mulai: "09:00", selesai: "19:00" },
                { hari: "Sabtu", mulai: "10:00", selesai: "17:00" },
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
                { hari: "Selasa", mulai: "09:00", selesai: "19:00" },
                { hari: "Rabu", mulai: "09:00", selesai: "19:00" },
                { hari: "Kamis", mulai: "09:00", selesai: "19:00" },
                { hari: "Jumat", mulai: "09:00", selesai: "19:00" },
                { hari: "Sabtu", mulai: "10:00", selesai: "17:00" },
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
                { hari: "Senin", mulai: "09:00", selesai: "19:00" },
                { hari: "Selasa", mulai: "09:00", selesai: "19:00" },
                { hari: "Rabu", mulai: "09:00", selesai: "19:00" },
                { hari: "Kamis", mulai: "09:00", selesai: "19:00" },
                { hari: "Jumat", mulai: "09:00", selesai: "19:00" },
                { hari: "Sabtu", mulai: "10:00", selesai: "17:00" },
                { hari: "Minggu", mulai: "Tutup", selesai: "Tutup" }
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
                { hari: "Senin", mulai: "09:00", selesai: "19:00" },
                { hari: "Selasa", mulai: "09:00", selesai: "19:00" },
                { hari: "Rabu", mulai: "09:00", selesai: "19:00" },
                { hari: "Kamis", mulai: "09:00", selesai: "19:00" },
                { hari: "Jumat", mulai: "09:00", selesai: "19:00" },
                { hari: "Sabtu", mulai: "10:00", selesai: "17:00" },
                { hari: "Minggu", mulai: "Tutup", selesai: "Tutup" }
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
                { hari: "Senin", mulai: "09:00", selesai: "19:00" },
                { hari: "Selasa", mulai: "09:00", selesai: "19:00" },
                { hari: "Rabu", mulai: "09:00", selesai: "19:00" },
                { hari: "Kamis", mulai: "09:00", selesai: "19:00" },
                { hari: "Jumat", mulai: "09:00", selesai: "19:00" },
                { hari: "Sabtu", mulai: "10:00", selesai: "17:00" },
                { hari: "Minggu", mulai: "Tutup", selesai: "Tutup" }
            ],
            facebook: "https://www.facebook.com/surabayadivegear",
            instagram: "https://www.instagram.com/surabayadivegear",
            tiktok: "https://www.tiktok.com/@surabayadivegear",
            email: "sales@surabayadivegear.com",
            no_telp: "+62 82233445577",
            alamat: "Jl. Basuki Rahmat No.45, Surabaya, Jawa Timur 60271",
        }
    ];

    let kelas = [
        {
            id: 1,
            title: "Open Water",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
            location: "Bali",
            place: "Nusa Beach",
            price: "500000",
            photo: dummyphoto
        },
        {
            id: 2,
            title: "Advanced Open Water",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
            location: "Bali",
            place: "Nusa Beach",
            price: "500000",
            photo: dummyphoto
        },
        {
            id: 3,
            title: "Master Buoyancy",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
            location: "Bali",
            place: "Nusa Beach",
            price: "500000",
            photo: dummyphoto
        }
    ];

    let acara = [
        {
            id: 1,
            title: "Bali Manta Trip",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
            information: "Open Trip (Max 10 Orang)",
            location: "Bali",
            place: "Nusa Beach",
            country: "Indonesia",
            date_start: "12/4/2025",
            date_end: "14/4/2025",
            price: "500000",
            photo: dummyphoto,
            features: ["3 hari 2 malam", "4 kali diving"]
        },
        {
            id: 2,
            title: "Gilli Trawangan Freedive Challenge",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
            information: "Open Trip (Max 10 Orang)",
            location: "Bali",
            place: "Nusa Beach",
            country: "Indonesia",
            date_start: "12/4/2025",
            date_end: "14/4/2025",
            price: "500000",
            photo: dummyphoto,
            features: ["workshop teknik freediving", "hadiah menarik & sertifikasi AIDA"]
        },
        {
            id: 3,
            title: "Komodo Night Dive",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
            information: "Open Trip (Max 10 Orang)",
            location: "Bali",
            place: "Nusa Beach",
            country: "Indonesia",
            date_start: "12/4/2025",
            date_end: "14/4/2025",
            price: "500000",
            photo: dummyphoto,
            features: ["3 hari 2 malam", "peralatan dan instruktur tersedia"]
        }
    ];

    let openDetails = writable({});

    function toggleDetail(index) {
        openDetails.update((details) => {
        return { ...details, [index]: !details[index] };
        });
    }

    const selectedClass = derived(page, ($page) => {
        return dataa.find(item => item.id === Number($page.params.id));
    });

    let activeTab = $state(writable({}));

    function setTab(tabName, facilityId) {
        activeTab.update(tabs => ({ ...tabs, [facilityId]: tabName }));
    }

    function getActiveTab(facilityId) {
        return $activeTab[facilityId] || "Deskripsi";
    }
</script>

<div>
    <Navbar profile={dummyphoto} {id} />

    <div class="bg-bright-white min-h-screen pt-28 pb-12 grid grid-cols-12 flex-col">
        <div class="col-span-1 flex items-start justify-end">
            <!-- Back Button -->
            <a href={`/${id}/mitra`} class="flex">
                <Icon icon="iconamoon:arrow-left-2" width="20" height="20"  style="color: primary-blue" class="mt-1" />
                <p class="font-poppins font-semibold text-xl text-primary-blue underline">Back</p>
            </a>
        </div>
        <div class="col-span-10 px-24">
            <h6 class="font-poppins font-semibold text-3xl text-primary-blue">{$selectedClass?.title}</h6>
            <p class="text-[#5B5B5B] font-poppins font-light text-sm">{$selectedClass?.place}, {$selectedClass?.location}, {$selectedClass?.country}</p>
            <div class="grid grid-cols-3 mt-4 gap-4 mb-6">
                <img src="{dummyphoto}" alt="" class="h-[504px] w-[450px] object-cover">
                <div class="grid grid-rows-2 gap-4">
                    <img src="{dummyphoto2}" alt="" class="h-[240px] w-[450px] object-cover">
                    <img src="{dummyphoto3}" alt="" class="h-[240px] w-[450px] object-cover">
                </div>
                <img src="{dummyphoto4}" alt="" class="h-[504px] w-[450px] object-cover">
            </div>
        </div>
        <div class="col-span-1"></div>
        <div class="col-span-1"></div>
        <div class="col-span-10">
            <div class="px-24">
                <h1 class="font-poppins text-2xl text-primary-blue font-semibold mb-2">Mengenai Mitra</h1>
                <p class="font-poppins font-medium text-base text-[#5B5B5B]">{$selectedClass?.description}</p>

                <div class="border grid grid-cols-12 rounded-lg border-gray-300 p-6 mt-12 gap-6">
                    <div class="col-span-6">
                        <!-- Kegiatan -->
                        <div class="grid grid-cols-12 items-center">
                            <div class="col-span-1">
                                <Icon icon="material-symbols:directions-run-rounded" width="36" height="36" style="color: #5B5B5BBF" />
                            </div>
                            
                            <div class=" col-span-11 ml-2">
                                <p class="font-poppins font-medium text-primary-blue text-xl">Kegiatan yang Disediakan</p>
                                <p class="font-poppins text-[#5B5B5B] text-base">{$selectedClass?.kegiatan}</p>
                            </div>
                        </div>
                        <!-- Bahasa -->
                        <div class="grid grid-cols-12 items-center mt-6">
                            <div class="col-span-1">
                                <Icon icon="meteor-icons:language" width="30" height="30"  style="color: #5B5B5BBF" />
                            </div>
                                
                            <div class=" col-span-11 ml-2">
                                <p class="font-poppins font-medium text-primary-blue text-xl">Bahasa</p>
                                <p class="font-poppins text-[#5B5B5B] text-base">{$selectedClass?.bahasa}</p>
                            </div>
                        </div>
                        <!-- Jam Operasional -->
                        <div class="grid grid-cols-12 items-center mt-6">
                            <div class="col-span-1">
                                <Icon icon="mingcute:time-line" width="30" height="30"  style="color: #5B5B5BBF" />
                            </div>
                                
                            <div class=" col-span-11 ml-2">
                                <p class="font-poppins font-medium text-primary-blue text-xl">Jam Operasional</p>
                                <div class="grid grid-cols-6 gap-1">
                                    {#each $selectedClass?.jam_operasional as item}
                                        <div class="col-span-1">
                                            <p class="font-poppins text-[#5B5B5B] text-base">{item.hari}</p>
                                        </div>
                                        <div class="col-span-5">
                                            {#if item.mulai !== "Tutup"}
                                                <p class="font-poppins text-[#5B5B5B] text-base">{item.mulai} - {item.selesai}</p>
                                            {:else}
                                                <p class="font-poppins text-[#5B5B5B] text-base">Tutup</p>
                                            {/if}
                                        </div>
                                    {/each}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-span-6">
                        <!-- Media Sosial -->
                        <div class="grid grid-cols-12 items-center">
                            <div class="col-span-1">
                                <Icon icon="formkit:people" width="30" height="30"  style="color: #5B5B5BBF" />
                            </div>

                            <div class="col-span-11 ml-2">
                                <p class="font-poppins font-medium text-primary-blue text-xl">Media Sosial</p>
                                <p class="font-poppins text-[#007AFF] text-base"><a href="{$selectedClass?.facebook}">Facebook</a>, <a href="{$selectedClass?.instagram}">Instagram</a>, <a href="{$selectedClass?.tiktok}">Tiktok</a></p>
                            </div>
                        </div>
                        <!-- Alamat Email -->
                        <div class="grid grid-cols-12 items-center mt-14">
                            <div class="col-span-1">
                                <Icon icon="material-symbols:mail-rounded" width="30" height="30"  style="color: #5B5B5BBF" />
                            </div>

                            <div class="col-span-11 ml-2">
                                <p class="font-poppins font-medium text-primary-blue text-xl">Alamat Email</p>
                                <p class="font-poppins text-[#007AFF] text-base">{$selectedClass?.email}</p>
                            </div>
                        </div>
                        <!-- Nomor Telepon -->
                        <div class="grid grid-cols-12 items-center mt-14">
                            <div class="col-span-1">
                                <Icon icon="ic:baseline-phone" width="30" height="30"  style="color: #5B5B5BBF" />
                            </div>

                            <div class="col-span-11 ml-2">
                                <p class="font-poppins font-medium text-primary-blue text-xl">Nomor Telepon</p>
                                <p class="font-poppins text-[#007AFF] text-base">{$selectedClass?.no_telp}</p>
                            </div>
                        </div>
                        <!-- Alamat -->
                        <div class="grid grid-cols-12 items-center mt-14">
                            <div class="col-span-1">
                                <Icon icon="mdi:location" width="34" height="34"  style="color: #5B5B5BBF" />
                            </div>

                            <div class="col-span-11 ml-2">
                                <p class="font-poppins font-medium text-primary-blue text-xl">Alamat</p>
                                <p class="font-poppins text-[#007AFF] text-base">{$selectedClass?.alamat}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {#if $selectedClass?.type === 2}
                <!-- Kelas -->
                <div class="mt-6">
                    <h6 class="font-poppins font-semibold text-2xl text-primary-blue mb-4">Kelas yang Tersedia</h6>
                    <div class="grid grid-cols-4 gap-4">
                        {#each kelas as item (item.id)}
                            <div class="flex flex-col card rounded-2xl shadow-lg bg-white w-full max-w-[372px] mb-4">
                                <img src="{item.photo}" alt="Foto" class="w-full h-[320px] object-cover rounded-2xl">
                                <div class="py-4 px-6">
                                    <h5 class="text-primary-blue subjudulformal">{item.title}</h5>
                                    <p class="font-poppins text-[12px] mb-4">{item.location}, {item.place}</p>
                                </div>
                                <a href={`/${id}/kelas/${item.id}`} class="p-4 font-poppins font-medium text-[18px] text-center text-accent-light-orange underline mt-auto">Pesan Sekarang</a>
                            </div>
                        {/each}
                    </div>
                </div>
                <!-- Acara -->
                <div class="mt-6">
                    <h6 class="font-poppins font-semibold text-2xl text-primary-blue mb-4">Acara yang Diadakan</h6>
                    <div class="grid grid-cols-4 gap-4 mt-6">
                        {#each acara as item (item.id)}
                            <div class="flex flex-col card rounded-2xl shadow-lg bg-white w-full max-w-[372px] mb-4">
                                <img src="{item.photo}" alt="DummyPhoto1" class="w-full h-[256px] object-cover rounded-t-2xl">
                                <div class="py-4 px-6">
                                    <h5 class="text-primary-blue font-poppins text-2xl font-semibold">{item.title}</h5>
                                    <div class="flex mt-1">
                                        <Icon icon="tdesign:location" width="16" height="16" style="color: red" class="mr-1" />
                                        <p class="font-poppins text-sm text-[#5B5B5B]">{item.place}, {item.location}, {item.country}</p>
                                    </div>
                                    <div class="flex mt-1">
                                        <Icon icon="mdi:calendar-outline" width="16" height="16" style="color: #5B5B5B" class="mr-1" />
                                        <p class="font-poppins text-sm text-[#5B5B5B]">{item.date_start} - {item.date_end}</p>
                                    </div>
                                    <div class="flex mt-1">
                                        <Icon icon="ri:information-line" width="16" height="16"  style="color: #5B5B5B" class="mr-1" />
                                        <p class="font-poppins text-sm text-[#5B5B5B]">{item.information}</p>
                                    </div>
                                    <ul class="text-sm text-gray-700 space-y-1 mt-2">
                                        {#each item.features as feature}
                                            <li class="flex items-center">
                                                <Icon icon="material-symbols:check-rounded" width="16" height="16" class="text-green-500 mr-1" />
                                                {feature}
                                            </li>
                                        {/each}
                                    </ul>
                                    <div class="flex items-center justify-center">
                                        <button class="mt-4 px-4 font-poppins font-medium text-lg text-accent-light-orange rounded-xl border-accent-light-orange border"><a href={`/${id}/mitra/${item.id}`}>Lihat Detail</a></button>
                                    </div>
                                </div>
                            </div>
                        {/each}
                    </div>
                </div>
            {:else}
                <!-- Dive Resort / Center -->
                {#each $selectedClass?.facilities as facility (facility.id)}
                    <div class="m-16 border border-gray-300 rounded-lg shadow-md px-4 py-6">
                        <h6 class="font-poppins font-semibold text-3xl text-primary-blue">{facility.title}</h6>
                        <div class="grid grid-cols-12 gap-6 mt-2">
                            <div class="col-span-3">
                                <img src="{facility.photo}" alt="" class="h-[220px] w-[368px] rounded-md object-cover">
                            </div>
                            <div class="col-span-5">
                                <div class="grid grid-cols-3">
                                    <div class="col-span-2">
                                        <p class="font-poppins font-semibold text-xl text-[#5B5B5B] mb-1">Informasi Paket</p>
                                        <div class="grid grid-cols-12 mt-2">
                                            <div class="col-span-1">
                                                <Icon icon="octicon:hourglass-24" width="24" height="24" />
                                            </div>
                                            <div class="col-span-11">
                                                <p class="font-poppins text-base text-[#5B5B5B] ml-2">{facility?.time} Hari {facility?.time - 1} Malam</p>
                                            </div>
                                        </div>
                                        <div class="grid grid-cols-12 mt-2">
                                            <div class="col-span-1">
                                                <Icon icon="tabler:scuba-mask" width="24" height="24" />
                                            </div>
                                            <div class="col-span-11">
                                                <p class="font-poppins text-base text-[#5B5B5B] ml-2">{facility?.diving} penyelaman</p>
                                            </div>
                                        </div>
                                        <div class="grid grid-cols-12 mt-2">
                                            <div class="col-span-1">
                                                <Icon icon="mynaui:location" width="24" height="24" />
                                            </div>
                                            <div class="col-span-11">
                                                <p class="font-poppins text-base text-[#5B5B5B] ml-2">Berkumpul di {facility?.gather}</p>
                                            </div>
                                        </div>
                                        <div class="grid grid-cols-12 mt-2">
                                            <div class="col-span-1">
                                                <Icon icon="formkit:people" width="24" height="24" />
                                            </div>
                                            <div class="col-span-11">
                                                <p class="font-poppins text-base text-[#5B5B5B] ml-2">Maksimal {facility?.people} orang/kamar</p>
                                            </div>
                                        </div>
                                        <div class="grid grid-cols-12 mt-2">
                                            <div class="col-span-1">
                                                <Icon icon="hugeicons:maps-location-02" width="24" height="24" />
                                            </div>
                                            <div class="col-span-11">
                                                <p class="font-poppins text-base text-[#5B5B5B] ml-2">{facility.location}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-span-1">
                                        <p class="font-poppins font-semibold text-xl text-[#5B5B5B] mb-1">Sorotan Paket</p>
                                        {#each facility.sorotan as sorotan}
                                            <div class="grid grid-cols-12 items-center mt-2">
                                                <div class="col-span-1">
                                                    <Icon icon="tabler:star" width="18" height="18"  style="color: #5B5B5B" />
                                                </div>
                                                <div class="col-span-11">
                                                    <p class="font-poppins text-base text-[#5B5B5B] ml-2">{sorotan}</p>
                                                </div>
                                            </div>
                                        {/each}
                                    </div>
                                </div>
                            </div>
                            <div class="col-span-4 border border-gray-300 mr-4 shadow-md py-4 px-8">
                                <h6 class="font-poppins font-semibold text-primary-blue text-3xl">{(facility.price / facility.people).toLocaleString("id-ID")},00 IDR</h6>
                                <p class="font-poppins text-base text-[#5B5B5B] mt-1 mb-4">Rata-rata per orang untuk {facility.time - 1} malam</p>
                                <p class="font-poppins text-xl text-primary-blue font-semibold mt-4">{facility.price.toLocaleString("id-ID")},00 IDR</p>
                                <p class="font-poppins text-base text-[#5B5B5B] mt-1 mb-4">Rata-rata untuk {facility.people} tamu, {facility.time - 1} malam, termasuk {facility.diving} penyelaman</p>
                                <div class="justify-center flex">
                                    <button class="bg-accent-orange text-white font-poppins text-2xl px-14 py-1 rounded-xl shadow-md hover:bg-accent-light-orange">Daftar</button>
                                </div>
                            </div>
                        </div>
                        <button class="flex items-center mt-4 cursor-pointer" on:click={() => toggleDetail(facility.id)}>
                            {#if $openDetails[facility.id]}
                                <Icon icon="material-symbols-light:expand-circle-up-outline-rounded" width="18" height="18"  style="color: #5B5B5B" />
                            {:else}
                                <Icon icon="material-symbols-light:expand-circle-down-outline-rounded" width="18" height="18"  style="color: #5B5B5B" />
                            {/if}
                            <p class="underline font-poppins text-base text-[#5B5B5B] ml-2">
                                {#if $openDetails[facility.id]} Tutup Detail {:else} Lihat Detail {/if}
                            </p>
                        </button>

                        {#if $openDetails[facility.id]}
                            <div class="mt-4 p-2 border-y border-gray-300 flex gap-2">
                                <ul class="grid grid-cols-2 text-center w-full">
                                    <li class="cursor-pointer p-4 border-b-2 text-xl font-poppins text-[#5B5B5B]" 
                                        class:border-b-4={getActiveTab(facility.id) === "Deskripsi"}
                                        class:border-accent-light-orange={getActiveTab(facility.id) === "Deskripsi"}
                                        on:click={() => setTab("Deskripsi", facility.id)}>
                                        Deskripsi
                                    </li>
                                    <li class="cursor-pointer p-4 border-b-2 text-xl font-poppins text-[#5B5B5B]"
                                        class:border-b-4={getActiveTab(facility.id) === "Kelengkapan"}
                                        class:border-accent-light-orange={getActiveTab(facility.id) === "Kelengkapan"}
                                        on:click={() => setTab("Kelengkapan", facility.id)}>
                                        Kelengkapan
                                    </li>
                                </ul>
                            </div>
                            {#if getActiveTab(facility.id) === "Deskripsi"}
                                <div class="py-2 px-8">
                                    <p class="font-poppins text-base text-[#5B5B5B] mt-2">{facility.description}</p>
                                </div>
                            {:else if getActiveTab(facility.id) === "Kelengkapan"}
                                <div class="py-2 px-8">
                                    <p class="font-poppins text-base text-[#5B5B5B] mt-2">{facility.kelengkapan}</p>
                                </div>
                            {/if}
                        {/if}
                    </div>
                {/each}
            {/if}
        </div>
    </div>
</div>