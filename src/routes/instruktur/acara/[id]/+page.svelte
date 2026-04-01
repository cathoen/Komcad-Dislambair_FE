<script lang="ts">
    import Sidebar from "$lib/components/SidebarInstruktur.svelte";
    import Navbar from "$lib/components/NavbarInstruktur.svelte";
    import Icon from '@iconify/svelte';
    import user from "$lib/assets/useradmin.png";
	import { PUBLIC_IMAGE_URL } from "$env/static/public";

    const data = $props();
    const acara = data.data.data;
    $inspect(data);

    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

    const formatTanggal = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        });
    };

    let today = new Date().toISOString().split("T")[0];
</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Acara" />

    <Navbar profile={profileImage} nama={profileName} title="Acara>Detail Acara" />

    <div class="ml-[300px] pt-32 px-8 pb-12 w-full">
        <div class="w-full flex justify-between">
            <a href="/instruktur/acara" class="font-poppins font-semibold text-sm lg:text-lg px-4 lg:px-12 py-1 rounded-md text-bright-white border-2 bg-[#FF3B30] flex items-center flex-shrink-0">
                Kembali
            </a>
            <a
				href="/instruktur/acara/{acara.id_acara}/anggota"
				class="font-poppins text-bright-white flex flex-shrink-0 items-center rounded-md border-2 bg-[#D2A106] px-4 py-1 text-sm font-semibold lg:px-12 lg:text-lg"
			>
				Anggota
			</a>
        </div>
        <p class="font-poppins text-lg font-medium my-4">{acara.nama_acara}</p>
        <div class="border border-gray-300 w-full p-8 rounded-lg">
            <div class="grid grid-cols-12">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Lokasi Acara</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.lokasi_acara}</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Tanggal Mulai</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {formatTanggal(acara.tanggal_mulai)}</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Tanggal Selesai</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {formatTanggal(acara.tanggal_selesai)}</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Jumlah Pertemuan</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.jumlah_pertemuan}x Pertemuan</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Deskripsi Acara</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.deskripsi_acara}</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Skill yang Diajarkan</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: 
                        {#if acara.skill === null}
                            -
                        {:else}
                            {acara.skill.map((skill) => skill.nama).join(", ")}
                        {/if}
                    </p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Instruktur</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.instruktur}</p>
                </div>
            </div>

            <p class="font-poppins text-sm text-[#5B5B5B] mt-4">Foto Acara</p>
            <div class="flex gap-x-4">
                <img src="{PUBLIC_IMAGE_URL}/{acara.foto1}" alt="{acara.nama_acara}" class="h-[150px] object-cover mt-4">
                <img src="{PUBLIC_IMAGE_URL}/{acara.foto2}" alt="{acara.nama_acara}" class="h-[150px] object-cover mt-4">
                <img src="{PUBLIC_IMAGE_URL}/{acara.foto3}" alt="{acara.nama_acara}" class="h-[150px] object-cover mt-4">
                <img src="{PUBLIC_IMAGE_URL}/{acara.foto4}" alt="{acara.nama_acara}" class="h-[150px] object-cover mt-4">
            </div>

            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Jam Keberangkatan</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.jam_keberangkatan}</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Titik Kumpul</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.titik_kumpul}</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Durasi</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.durasi}</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Jumlah Penyelaman</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.jumlah_penyelaman} Penyelaman</p>
                </div>
            </div>
            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Max Diver/Guide</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.max_diverguide}/Guide</p>
                </div>
            </div>

            <p class="font-poppins font-semibold text-2xl mt-4">Sorotan</p>

            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Deskripsi Sorotan</p>
                </div>
                <div class="col-span-10">
                    <p class="font-poppins text-sm font-medium">: {acara.deskripsi_sorotan}</p>
                </div>
            </div>

            <div class="grid grid-cols-12 mt-4">
                <div class="col-span-2">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Sorotan</p>
                </div>
                <div class="col-span-10">
                    <ul class="list-disc ml-4">
                        <li class="font-poppins text-sm font-medium ml-1">{acara.sorotan1}</li>
                        <li class="font-poppins text-sm font-medium ml-1">{acara.sorotan2}</li>
                        <li class="font-poppins text-sm font-medium ml-1">{acara.sorotan3}</li>
                        <li class="font-poppins text-sm font-medium ml-1">{acara.sorotan4}</li>
                        <li class="font-poppins text-sm font-medium ml-1">{acara.sorotan5}</li>
                    </ul>
                </div>
            </div>

            <p class="font-poppins font-semibold text-2xl mt-4">Informasi Lengkap</p>

            <div class="grid grid-cols-12 my-4">
                <div class="col-span-4">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Paket Termasuk</p>
                    <ul class="list-disc ml-6">
                        {#each acara.paket_include as paket}
                            <li class="font-poppins text-sm font-medium ml-1">{paket}</li>
                        {/each}

                    </ul>
                </div>
                <div class="col-span-4">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Paket Tidak Termasuk</p>
                    <ul class="list-disc ml-6">
                        {#each acara.paket_exclude as paket}
                            <li class="font-poppins text-sm font-medium ml-1">{paket}</li>
                        {/each}
                    </ul>
                </div>
                <div class="col-span-4">
                    <p class="font-poppins text-sm text-[#5B5B5B]">Syarat dan Ketentuan</p>
                    <ul class="list-disc ml-6">
                        {#each acara.sdank as sdank}
                            <li class="font-poppins text-sm font-medium ml-1">{sdank}</li>
                        {/each}
                    </ul>
                </div>
            </div>

            <!-- <div class="flex gap-x-4">
                <a href="/admin/acara/{acara.id_acara}/edit" class="border-[#D2A106] hover:bg-[#D2A106] hover:text-bright-white border-2 text-[#D2A106] font-poppins font-semibold text-lg px-16 py-1 rounded-md">Edit</a>
                {#if anggota == null || anggota.every(a => a.status === 4)}
                    <form method="post" action="?/hapus">
                        <button type="submit" class="border-[#F95D6A] hover:bg-[#F95D6A] hover:text-bright-white border-2 disabled:border-[#8080808C] disabled:text-[#8080808C] disabled:cursor-not-allowed disabled:hover:bg-[8080808C] text-[#F95D6A] font-poppins font-semibold text-lg px-12 py-1 rounded-md">Hapus</button>
                    </form>
                {:else}
                    <button disabled type="submit" class="border-[#F95D6A] hover:bg-[#8080808C] hover:text-bright-white border-2 disabled:border-[#8080808C] disabled:text-[#8080808C] disabled:cursor-not-allowed disabled:hover:bg-[8080808C] text-[#F95D6A] font-poppins font-semibold text-lg px-12 py-1 rounded-md">Hapus</button>
                {/if}
            </div> -->
        </div>
    </div>
</div>