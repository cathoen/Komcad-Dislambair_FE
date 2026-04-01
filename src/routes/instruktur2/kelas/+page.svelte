<script lang="ts">
    import Sidebar from "$lib/components/SidebarInstruktur.svelte";
    import Navbar from "$lib/components/NavbarInstruktur.svelte";
    import user from "$lib/assets/useradmin.png";
    import Icon from '@iconify/svelte';
	import { writable } from "svelte/store";
	import { PUBLIC_IMAGE_URL } from "$env/static/public";

    const { data } = $props();
    const kelas = data.data;

    $inspect(data);

    const profileImage = data.profileImageUrl ?? user;
    const profileName = data.profileName;

    let activeTab = writable("Berlangsung");

    function setTab(tabName) {
        activeTab.set(tabName);
    }
</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Kelas" />

    <Navbar profile={profileImage} nama={profileName} title="Daftar Kelas" />

    <div class="ml-[300px] pt-28 px-32 pb-12 w-full">
        <div class="p-2 flex gap-2 w-full mb-4">
            <ul class="grid grid-cols-2 text-center w-full">
                <li
                    class="cursor-pointer p-4 border-b-2 text-xl font-poppins text-[#5B5B5B]"
                    class:border-b-4={$activeTab === "Berlangsung"}
                    class:border-accent-light-orange={$activeTab === "Berlangsung"}
                    on:click={() => setTab("Berlangsung")}
                >
                    Berlangsung
                </li>
                <li
                    class="cursor-pointer p-4 border-b-2 text-xl font-poppins text-[#5B5B5B]"
                    class:border-b-4={$activeTab === "Selesai"}
                    class:border-accent-light-orange={$activeTab === "Selesai"}
                    on:click={() => setTab("Selesai")}
                >
                    Selesai
                </li>
            </ul>
        </div>

        {#if $activeTab === "Berlangsung"}
            <div class="grid grid-cols-4 gap-4 w-full">
                {#each kelas as item (item.id_kelas)}
                    {#if item.status === 0}
                        <div class="flex flex-col card rounded-2xl shadow-lg bg-white w-full max-w-[298px] mb-4">
                            <img src="{PUBLIC_IMAGE_URL}/{item.foto}" alt="{item.nama_kelas}" class="w-full h-[240px] object-cover rounded-t-2xl">
                            <div class="py-2 px-4">
                                <h5 class="text-primary-blue font-poppins font-semibold text-2xl">{item.nama_kelas}</h5>
                                <div class="flex mt-1 items-center">
                                    <Icon icon="tdesign:location" width="16" height="16" style="color: red" class="mr-1" />
                                    <p class="font-poppins text-xs text-[#5B5B5B]">{item.lokasi}</p>
                                </div>
                                <div class="flex mt-1 items-center">
                                    <Icon icon="mdi:calendar-outline" width="16" height="16" style="color: #5B5B5B" class="mr-1" />
                                    <p class="font-poppins text-xs text-[#5B5B5B]">{item.tanggal_mulai ? new Date(item.tanggal_mulai).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '-'} - {item.tanggal_selesai ? new Date(item.tanggal_selesai).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '-'}</p>
                                </div>
                                <div class="flex mt-1 items-center">
                                    <Icon icon="formkit:people" width="16" height="16"  style="color: #5B5B5B" class="mr-1" />
                                    <p class="font-poppins text-xs text-[#5B5B5B]">{item.jumlah_anggota} Anggota</p>
                                </div>
                                <div class="flex justify-end">
                                    <a href="/instruktur/kelas/{item.id_kelas}" class="px-2 mt-1 font-poppins font-medium text-lg text-center rounded-lg text-accent-light-orange border-accent-light-orange border">Kelola</a>
                                </div>
                            </div> 
                        </div>
                    {/if}
                {/each}
            </div>
        {:else if $activeTab === "Selesai"}
            <div class="grid grid-cols-4 gap-4 w-full">
                {#each kelas as item (item.id_kelas)}
                    {#if item.status === 1}
                        <div class="flex flex-col card rounded-2xl shadow-lg bg-white w-full max-w-[298px] mb-4">
                            <img src="{PUBLIC_IMAGE_URL}/{item.foto}" alt="{item.nama_kelas}" class="w-full h-[240px] object-cover rounded-t-2xl">
                            <div class="py-2 px-4">
                                <h5 class="text-primary-blue font-poppins font-semibold text-2xl">{item.nama_kelas}</h5>
                                <div class="flex mt-1 items-center">
                                    <Icon icon="tdesign:location" width="16" height="16" style="color: red" class="mr-1" />
                                    <p class="font-poppins text-xs text-[#5B5B5B]">{item.lokasi}</p>
                                </div>
                                <div class="flex mt-1 items-center">
                                    <Icon icon="mdi:calendar-outline" width="16" height="16" style="color: #5B5B5B" class="mr-1" />
                                    <p class="font-poppins text-xs text-[#5B5B5B]">{item.tanggal_mulai ? new Date(item.tanggal_mulai).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '-'} - {item.tanggal_selesai ? new Date(item.tanggal_selesai).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '-'}</p>
                                </div>
                                <div class="flex mt-1 items-center">
                                    <Icon icon="formkit:people" width="16" height="16"  style="color: #5B5B5B" class="mr-1" />
                                    <p class="font-poppins text-xs text-[#5B5B5B]">{item.jumlah_anggota} Anggota</p>
                                </div>
                                <div class="flex justify-end">
                                    <a href="/instruktur/kelas/{item.id_kelas}" class="px-2 mt-1 font-poppins font-medium text-lg text-center rounded-lg text-accent-light-orange border-accent-light-orange border">Kelola</a>
                                </div>
                            </div> 
                        </div>
                    {/if}
                {/each}
            </div>
        {/if}
    </div>
</div>

