<script lang="ts">
    import Navbar from "$lib/components/NavbarLogin.svelte";
    import dummyphoto from "$lib/assets/dummy-photo.png";
    import dummyphoto2 from "$lib/assets/dummy-photo2.png";
    import dummyphoto3 from "$lib/assets/dummy-photo3.png";
    import dummyphoto4 from "$lib/assets/dummy-photo4.png";
    import Icon from '@iconify/svelte';

    import { page } from '$app/stores';
    import { derived } from 'svelte/store';

    let id = 1;

    const data = $props();

    let dataa = [
        {
            id: 1,
            title: "Project Aware",
            description: "Lorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacus maecenas scelerisque nam ullamcorper lacus gravida. Sociosqu sed eget rutrum augue scelerisque natoque taciti. Sociosqu duis nec ridiculus eleifend quam urna. Proin imperdiet vestibulum mollis finibus nulla ac adipiscing nulla nunc. Pulvinar sed tempus mollis dis urna maecenas gravida. Ante ut nullam amet vulputate; enim erat gravida.Lorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacus maecenas scelerisque nam ullamcorper lacus gravida. Sociosqu sed eget rutrum augue scelerisque natoque taciti. Sociosqu duis nec ridiculus eleifend quam urna. Proin imperdiet vestibulum mollis finibus nulla ac adipiscing nulla nunc. Pulvinar sed tempus mollis dis urna maecenas gravida. Ante ut nullam amet vulputate; enim erat gravida.",
            location: "Bali",
            country: "Indonesia",
            operational: "Global",
            place: "Tulamben",
            price: "500000",
            photo: dummyphoto,
            type: 0,
            kegiatan: "Lorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacusaecenas scelerisque nam ullamcorperLorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacus maecenas",
            bahasa: ["Inggris", "Indonesia"],
            jam_operasional: [{
                hari: "Senin",
                mulai: "08:00",
                selesai: "17:00"
            }, {
                hari: "Selasa",
                mulai: "08:00",
                selesai: "17:00"
            }, {
                hari: "Rabu",
                mulai: "08:00",
                selesai: "17:00"
            }, {
                hari: "Kamis",
                mulai: "08:00",
                selesai: "17:00"
            }, {
                hari: "Jumat",
                mulai: "08:00",
                selesai: "17:00"
            }, {
                hari: "Sabtu",
                mulai: "08:00",
                selesai: "17:00"
            }, {
                hari: "Minggu",
                mulai: "08:00",
                selesai: "17:00"
            }],
            facebook: "https://www.facebook.com",
            instagram: "https://www.instagram.com",
            tiktok: "https://www.tiktok.com",
            email: "balidiveresort@.com",
            no_telp: "08123456789",
            alamat: "Jl. Bypass Ngurah Rai No.17A, Sidakarya, Denpasar Selatan, Kota Denpasar, Bali 80224",
        },
        {
            id: 2,
            title: "Reef Check",
            description: "Lorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacus maecenas scelerisque nam ullamcorper lacus gravida. Sociosqu sed eget rutrum augue scelerisque natoque taciti. Sociosqu duis nec ridiculus eleifend quam urna. Proin imperdiet vestibulum mollis finibus nulla ac adipiscing nulla nunc. Pulvinar sed tempus mollis dis urna maecenas gravida. Ante ut nullam amet vulputate; enim erat gravida.Lorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacus maecenas scelerisque nam ullamcorper lacus gravida. Sociosqu sed eget rutrum augue scelerisque natoque taciti. Sociosqu duis nec ridiculus eleifend quam urna. Proin imperdiet vestibulum mollis finibus nulla ac adipiscing nulla nunc. Pulvinar sed tempus mollis dis urna maecenas gravida. Ante ut nullam amet vulputate; enim erat gravida.",
            location: "Bali",
            country: "Indonesia",
            operational: "Global",
            place: "Amed",
            price: "500000",
            photo: dummyphoto,
            type: 1,
            kegiatan: "Lorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacusaecenas scelerisque nam ullamcorperLorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacus maecenas",
        },
        {
            id: 3,
            title: "Ghost Diving",
            description: "Lorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacus maecenas scelerisque nam ullamcorper lacus gravida. Sociosqu sed eget rutrum augue scelerisque natoque taciti. Sociosqu duis nec ridiculus eleifend quam urna. Proin imperdiet vestibulum mollis finibus nulla ac adipiscing nulla nunc. Pulvinar sed tempus mollis dis urna maecenas gravida. Ante ut nullam amet vulputate; enim erat gravida.Lorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacus maecenas scelerisque nam ullamcorper lacus gravida. Sociosqu sed eget rutrum augue scelerisque natoque taciti. Sociosqu duis nec ridiculus eleifend quam urna. Proin imperdiet vestibulum mollis finibus nulla ac adipiscing nulla nunc. Pulvinar sed tempus mollis dis urna maecenas gravida. Ante ut nullam amet vulputate; enim erat gravida.",
            location: "Bali",
            country: "Indonesia",
            operational: "Global",
            place: "Sanur",
            price: "500000",
            photo: dummyphoto,
            type: 2,
            kegiatan: "Lorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacusaecenas scelerisque nam ullamcorperLorem ipsum odor amet, consectetuer adipiscing elit. Fusce lacus maecenas",
        }
    ];

    let kegiatan = [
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
    ]

    const selectedClass = derived(page, ($page) => {
        return dataa.find(item => item.id === Number($page.params.id));
    });
</script>

<div>
    <Navbar profile={dummyphoto} activeMenu="Afiliasi" />

    <div class="bg-bright-white min-h-screen pt-28 pb-12 grid grid-cols-12 flex-col">
        <div class="col-span-1 flex items-start justify-end">
            <!-- Back Button -->
            <a href={`/member/afiliasi`} class="flex">
                <Icon icon="iconamoon:arrow-left-2" width="20" height="20"  style="color: primary-blue" class="mt-1" />
                <p class="font-poppins font-semibold text-xl text-primary-blue underline">Back</p>
            </a>
        </div>
        <div class="col-span-10 px-24">
            <h6 class="font-poppins font-semibold text-3xl text-primary-blue">{$selectedClass?.title}</h6>
            <p class="text-[#5B5B5B] font-poppins font-light text-sm">{$selectedClass?.operational}</p>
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
        <div class="col-span-10 px-24">
                <h1 class="font-poppins text-2xl text-primary-blue font-semibold mb-2">Mengenai Afiliasi</h1>
                <p class="font-poppins font-medium text-base text-[#5B5B5B]">{$selectedClass?.description}</p>
        </div>
    </div>

    <div class="bg-neutral-baby-blue px-36 py-12">
        <div class="grid grid-cols-12">
            <div class="col-span-1"></div>
            <div class="col-span-4 flex">
                <Icon icon="carbon:information" width="40" height="40" />
                <h4 class="font-poppins text-3xl text-black font-semibold ml-2 mt-1">Informasi Afiliasi</h4>
            </div>
            <div class="col-span-6">
                <div class="flex items-center mb-4">
                    <Icon icon="weui:time-outlined" width="24" height="24" /> 
                    <p class="font-poppins text-xl text-primary-blue ml-1">07.00 Berangkat</p>
                </div>
                <div class="flex items-center mb-4">
                    <Icon icon="octicon:hourglass-24" width="24" height="24" />
                    <p class="font-poppins text-xl text-primary-blue ml-1">1 Day</p>
                </div>
                <div class="flex items-center mb-4">
                    <Icon icon="mynaui:location" width="24" height="24" />
                    <p class="font-poppins text-xl text-primary-blue ml-1">Berkumpul di Raja Ampat Resort</p>
                </div>
                <div class="flex items-center mb-4">
                    <Icon icon="formkit:people" width="24" height="24" />
                    <p class="font-poppins text-xl text-primary-blue ml-1">Max 3 divers/guide</p>
                </div>
                <div class="flex items-center mb-4">
                    <Icon icon="hugeicons:maps-location-02" width="24" height="24" />
                    <p class="font-poppins text-xl text-primary-blue ml-1">Pulau Raja Ampat</p>
                </div>
            </div>
        </div>
    </div>

    <div class="bg-bright-white grid grid-cols-12 pb-12">
        <div class="col-span-1"></div>
        <div class="col-span-10">
            <!-- Acara -->
            <div class="mt-6">
                <h6 class="font-poppins font-semibold text-2xl text-primary-blue mb-4">Kegiatan yang Dilakukan</h6>
                <div class="grid grid-cols-4 gap-4 mt-6">
                    {#each kegiatan as item (item.id)}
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
                    {/each}
                </div>
            </div>
        </div>      
    </div>
</div>