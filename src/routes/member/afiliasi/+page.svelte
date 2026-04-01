<script lang="ts">
    import Navbar from "$lib/components/NavbarLogin.svelte";
    import dummyphoto from "$lib/assets/dummy-photo.png";
    import afiliasi from "$lib/assets/afiliasi.png";
    import afiliasi2 from "$lib/assets/afiliasi2.png";
    import afiliasi3 from "$lib/assets/afiliasi3.png";
    import Icon from '@iconify/svelte';
    import user from "$lib/assets/user.png";

    const data = $props();

    let profileImage = data.data.profileImageUrl ?? user;

    let activeTab = $state("Semua");

    function setTab(tabName) {
        activeTab = tabName;
    }

    let dataa = [
        {
            id: 1,
            title: "Project Aware",
            description: "”Project AWARE adalah organisasi global yang berfokus pada perlindungan laut melalui edukasi dan aksi nyata penyelam.”",
            operational: "International",
            photo: afiliasi,
            type: 0,
            features: ["Konversi Laut", "Pemantauan Terumbu Karang", "Pembersihan Jaring Hantu"]
        },
        {
            id: 2,
            title: "Reef Check",
            description: "“Reef Check adalah organisasi global yang menggerakkan penyelam dan sukarelawan untuk memantau kesehatan terumbu karang serta mendukung konservasi laut berbasis data ilmiah.”",
            operational: "Global",
            photo: afiliasi2,
            type: 0,
            features: ["Survei kesehatan terumbu karang", "Pelatihan penyelam & sukarelawan", "Konservasi berbasis data"]
        },
        {
            id: 3,
            title: "Ghost Diving",
            description: "“Ghost Diving adalah tim penyelam sukarela yang berdedikasi untuk membersihkan jaring hantu dan sampah dari lautan, membantu melindungi kehidupan laut dan ekosistemnya.”",
            operational: "International",
            photo: afiliasi3,
            type: 1,
            features: ["Ekspedisi pembersihan jaring hantu", "Konservasi ekosistem laut", "Kolaborasi dengan penyelam teknis"]
        }
    ]
</script>

<div>
    <Navbar profile={profileImage} activeMenu="Afiliasi" />

    <div class="bg-primary-blue pt-36 px-36">
        <div class="w-2/3 p-8">
            <h1 class="text-6xl leading-tight font-bold text-white font-montserrat mb-4">
                Trusted Partners, <br> Exceptional Experiences
            </h1>
            <p class="font-poppins text-white text-sm mt-8">Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque optio tempora beatae temporibus laborum ad illum. Porro doloremque sequi iure quia aperiam velit autem modi, voluptatem pariatur accusamus veniam id!</p>
        </div>

        <div class="mt-4 w-full">
            <ul class="grid grid-cols-12 flex-wrap text-sm font-extrabold text-center">
                <li class="col-span-1"></li>
                <li class="col-span-2 cursor-pointer p-4 font-poppins font-extrabold text-2xl rounded-t-lg" 
                class:bg-white={activeTab === "Semua"}
                class:text-primary-blue={activeTab === "Semua"}
                class:text-accent-light-orange={activeTab !== "Semua"}
                class:bg-primary-blue={activeTab !== "Semua"}
                on:click={() => setTab("Semua")}>
                    Semua
                </li>
                <li class="col-span-2"></li>
                <li class="col-span-2 cursor-pointer p-4 font-poppins font-extrabold text-2xl rounded-t-lg"
                class:bg-white={activeTab === "Organisasi"}
                class:text-primary-blue={activeTab === "Organisasi"}
                class:text-accent-light-orange={activeTab !== "Organisasi"}
                class:bg-primary-blue={activeTab !== "Organisasi"}
                on:click={() => setTab("Organisasi")}>
                    Organisasi
                </li>
                <li class="col-span-2"></li>
                <li class="col-span-2 cursor-pointer p-4 font-poppins font-extrabold text-2xl rounded-t-lg"
                class:bg-white={activeTab === "Komunitas"}
                class:text-primary-blue={activeTab === "Komunitas"}
                class:text-accent-light-orange={activeTab !== "Komunitas"}
                class:bg-primary-blue={activeTab !== "Komunitas"}
                on:click={() => setTab("Komunitas")}>
                    Komunitas
                </li>
                <li class="col-span-1"></li>
            </ul>
        </div>
    </div>
    <div class="bg-bright-white px-36 py-6">
        <!-- Search, Filter -->
        <!-- <div class="flex justify-between gap-4 px-32">
            <input type="text" placeholder="Cari" 
                class="py-2 px-4 border border-[#017CA3] rounded-md text-16px text-[#017CA3] placeholder-opacity-50">
            <button class="py-2 px-6 justify-start border border-[#017CA3] rounded-md text-16px text-[#017CA3] flex items-center">
                <Icon icon="famicons:filter" width="18" height="18" class="mr-2" /> Filter
            </button>
        </div> -->

        <!-- Konten Tab -->
        {#if activeTab === "Semua"}
            <div class="grid grid-cols-12 space-y-4 mt-6">
                {#each dataa as item (item.id)}
                    <div class="col-span-1"></div>
                    <div class="col-span-10 card shadow-lg bg-white w-full flex p-4">
                        <img src="{item.photo}" alt="DummyPhoto1" class="w-[527px] h-auto object-cover">
                        <div class="px-4">
                            <h5 class="text-primary-blue font-poppins text-3xl font-semibold">{item.title}</h5>
                            <div class="flex">
                                <Icon icon="mdi:location" width="22" height="22" style="color: red" class="mr-1" />
                                <p class="font-poppins font-light text-base text-[#5B5B5B]">{item.operational}</p>
                            </div>
                            <p class="mt-4 font-poppins text-lg text-[#5B5B5B] font-medium">{item.description}</p>
                            <ul class="space-y-2 list-disc marker:text-accent-orange pl-8 mt-4 mb-2">
                                {#each item.features as feature}
                                    <li class="items-center font-poppins text-lg text-[#5B5B5B]">
                                        {feature}
                                    </li>
                                {/each}
                            </ul>
                            <div class="flex items-center justify-end">
                                <button class="mt-4 px-4 font-poppins font-medium text-lg text-accent-light-orange rounded-xl border-accent-light-orange border"><a href={`/member/afiliasi/${item.id}`}>Lihat Detail</a></button>
                            </div>
                        </div>
                    </div>
                    <div class="col-span-1"></div>
                {/each}
            </div>
        {:else if activeTab === "Organisasi"}
            <div class="grid grid-cols-12 space-y-4 mt-6">
                {#each dataa as item (item.id)}
                    {#if item.type === 0}
                        <div class="col-span-1"></div>
                        <div class="col-span-10 card shadow-lg bg-white w-full flex p-4">
                            <img src="{item.photo}" alt="DummyPhoto1" class="w-[527px] h-[320px] object-cover">
                            <div class="px-4">
                                <h5 class="text-primary-blue font-poppins text-3xl font-semibold">{item.title}</h5>
                                <div class="flex">
                                    <Icon icon="mdi:location" width="22" height="22" style="color: red" class="mr-1" />
                                    <p class="font-poppins font-light text-base text-[#5B5B5B]">{item.operational}</p>
                                </div>
                                <p class="mt-4 font-poppins text-lg text-[#5B5B5B] font-medium">{item.description}</p>
                                <ul class="space-y-2 list-disc marker:text-accent-orange pl-8 mt-4 mb-2">
                                    {#each item.features as feature}
                                        <li class="items-center font-poppins text-lg text-[#5B5B5B]">
                                            {feature}
                                        </li>
                                    {/each}
                                </ul>
                                <div class="flex items-center justify-end">
                                    <button class="mt-4 px-4 font-poppins font-medium text-lg text-accent-light-orange rounded-xl border-accent-light-orange border"><a href={`/member/afiliasi/${item.id}`}>Lihat Detail</a></button>
                                </div>
                            </div>
                        </div>
                        <div class="col-span-1"></div>
                    {/if}
                {/each}
            </div>
        {:else if activeTab === "Komunitas"}
            <div class="grid grid-cols-12 space-y-4 mt-6">
                {#each dataa as item (item.id)}
                    {#if item.type === 1}
                        <div class="col-span-1"></div>
                        <div class="col-span-10 card shadow-lg bg-white w-full flex p-4">
                            <img src="{item.photo}" alt="DummyPhoto1" class="w-[527px] h-[320px] object-cover">
                            <div class="px-4">
                                <h5 class="text-primary-blue font-poppins text-3xl font-semibold">{item.title}</h5>
                                <div class="flex">
                                    <Icon icon="mdi:location" width="22" height="22" style="color: red" class="mr-1" />
                                    <p class="font-poppins font-light text-base text-[#5B5B5B]">{item.operational}</p>
                                </div>
                                <p class="mt-4 font-poppins text-lg text-[#5B5B5B] font-medium">{item.description}</p>
                                <ul class="space-y-2 list-disc marker:text-accent-orange pl-8 mt-4 mb-2">
                                    {#each item.features as feature}
                                        <li class="items-center font-poppins text-lg text-[#5B5B5B]">
                                            {feature}
                                        </li>
                                    {/each}
                                </ul>
                                <div class="flex items-center justify-end">
                                    <button class="mt-4 px-4 font-poppins font-medium text-lg text-accent-light-orange rounded-xl border-accent-light-orange border"><a href={`/member/afiliasi/${item.id}`}>Lihat Detail</a></button>
                                </div>
                            </div>
                        </div>
                        <div class="col-span-1"></div>
                    {/if}
                {/each}
            </div>
        {/if}
    </div>
</div>