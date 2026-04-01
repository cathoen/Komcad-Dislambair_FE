<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import Icon from '@iconify/svelte';
    import user from "$lib/assets/useradmin.png";
	import { PUBLIC_IMAGE_URL } from "$env/static/public";
	import { onDestroy, onMount } from "svelte";
	import { browser } from "$app/environment";

    const data = $props();
    const acara = data.data.acaraData;
    const skills = data.data.skillData.data;

    const role = data.data.roleData.data.tipe_admin;
    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

    let selectedSkills = $state([...acara.skill]);

    let skillSelect;
    function addSkill() {
        const selectedId = parseInt(skillSelect.value);
        const selectedSkill = skills.find(s => s.id === selectedId);

        if (selectedSkill && !selectedSkills.some(skill => skill.id === selectedSkill.id)) {
            selectedSkills = [...selectedSkills, selectedSkill];
        }
    }

    function removeSkill(skillId) {
        selectedSkills = selectedSkills.filter(skill => skill.id !== skillId);
    }

    //paket include
    let paketInput = $state('');
    let paketTermasuk: string[] = $state([...acara.paket_include]);

    function tambahPaket() {
        const trimmed = paketInput.trim();
        if (trimmed && !paketTermasuk.includes(trimmed)) {
        paketTermasuk = [...paketTermasuk, trimmed];
        paketInput = '';
        }
    }

    function hapusPaket(index: number) {
        paketTermasuk = paketTermasuk.filter((_, i) => i !== index);
    }

    //paket exclude
    let paketInput1 = $state('');
    let paketTermasuk1: string[] = $state([...acara.paket_exclude]);

    function tambahPaket1() {
        const trimmed = paketInput1.trim();
        if (trimmed && !paketTermasuk1.includes(trimmed)) {
        paketTermasuk1 = [...paketTermasuk1, trimmed];
        paketInput1 = '';
        }
    }

    function hapusPaket1(index: number) {
        paketTermasuk1 = paketTermasuk1.filter((_, i) => i !== index);
    }

    // syara dan ketentuan
    let syaratInput = $state('');
    let syaratTermasuk: string[] = $state([...acara.sdank]);

    function tambahSyarat() {
        const trimmed = syaratInput.trim();
        if (trimmed && !syaratTermasuk.includes(trimmed)) {
        syaratTermasuk = [...syaratTermasuk, trimmed];
        syaratInput = '';
        }
    }

    function hapusSyarat(index: number) {
        syaratTermasuk = syaratTermasuk.filter((_, i) => i !== index);
    }

    let selectedSkills2 = $state([]);
    let dropdownOpen = $state(false);

    function toggleSkill(id) {
		if (selectedSkills2.includes(id)) {
			selectedSkills2 = selectedSkills2.filter(s => s !== id);
		} else {
			selectedSkills2 = [...selectedSkills2, id];
		}
	}

    function handleClickOutside(event) {
		if (!event.target.closest('.dropdown-container')) {
			dropdownOpen = false;
		}
	}

    if(browser) {
        onMount(() => window.addEventListener('click', handleClickOutside));
        onDestroy(() => window.removeEventListener('click', handleClickOutside));
    }

    const instruktur = [
        {
            id_instruktur: acara.id_instruktur,
            nama_instruktur: acara.instruktur
        }
    ]
    let selectedLocation = $state('');
    let sortedInstrukturs = $state([...instruktur]);

    async function sortirInstruktur() {
        try {
            const params = new URLSearchParams();
            params.append('lokasi', selectedLocation);
            selectedSkills2.forEach(skill => params.append('skill', skill));

            const res = await fetch(`${PUBLIC_BASE_URL}/admin/instruktur?${params.toString()}`, {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            });
            const data = await res.json();

            if (res.ok) {
                sortedInstrukturs = data.data;
            } else {
                console.error('Gagal fetch:', data.message);
            }
        } catch (err) {
            console.error('Fetch error:', err);
        }
    }
</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Acara" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Acara>Edit Acara" />

    <div class="ml-[340px] pt-32 px-8 pb-12 w-full">
        <div class="w-fit">
            <a href="/admin/acara" class="font-poppins font-semibold text-sm lg:text-lg px-4 lg:px-12 py-1 rounded-md text-bright-white border-2 bg-[#FF3B30] flex items-center flex-shrink-0">
                Kembali
            </a>
        </div>

        <form action="?/edit" method="post" enctype="multipart/form-data">
            <input type="hidden" name="selectedSkills" value={JSON.stringify(selectedSkills.map(s => s.id))} />
            <input type="hidden" name="paketTermasuk" value={JSON.stringify(paketTermasuk)} />
            <input type="hidden" name="paketTermasuk1" value={JSON.stringify(paketTermasuk1)} />
            <input type="hidden" name="syaratTermasuk" value={JSON.stringify(syaratTermasuk)} />
            <div class="border rounded-lg border-gray-300 p-6 w-full mt-8">
                <p class="font-poppins font-semibold text-2xl mb-2">Informasi Dasar</p>
                <div class="grid grid-cols-12 gap-4">
                    <div class="col-span-6 w-full">
                        <label for="nama" class="font-poppins font-medium text-sm">Nama Acara</label>
                        <input type="text" name="nama" id="nama" placeholder="Nama Acara" value="{acara.nama_acara}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-6">
                        <label for="harga" class="font-poppins font-medium text-sm">Harga Acara</label>
                        <input type="text" name="harga" id="harga" placeholder="Harga Acara" value="{acara.nominal_bayar}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-12">
                        <label for="deskripsi" class="font-poppins font-medium text-sm">Deskripsi Acara</label>
                        <textarea name="deskripsi" id="deskripsi" rows="5" placeholder="Deskripsi Acara" value="{acara.deskripsi_acara}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border"></textarea>
                    </div>
                    <div class="col-span-3">
                        <label for="tgl_mulai" class="font-poppins font-medium text-sm">Tanggal Mulai</label>
                        <input type="date" name="tgl_mulai" id="tgl_mulai" value="{acara.tanggal_mulai.split('T')[0]}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-3">
                        <label for="foto1" class="font-poppins font-medium text-sm">Foto Acara 1</label>
                        <input class="block w-full border font-inter rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto1" name="foto1" type="file" accept="image/*">
                        <img src="{PUBLIC_IMAGE_URL}/{acara.foto1}" alt="{acara.nama_acara}" class="mt-2 w-auto h-[200px]">
                    </div>
                    <div class="col-span-3">
                        <label for="foto2" class="font-poppins font-medium text-sm">Foto Acara 2</label>
                        <input class="block w-full border font-inter rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto2" name="foto2" type="file" accept="image/*">
                        <img src="{PUBLIC_IMAGE_URL}/{acara.foto2}" alt="{acara.nama_acara}" class="mt-2 w-auto h-[200px]">
                    </div>
                    <div class="col-span-3">
                        <label for="jmlh_pertemuan" class="font-poppins font-medium text-sm">Jumlah Pertemuan</label>
                        <input type="number" name="jmlh_pertemuan" id="jmlh_pertemuan" placeholder="Jumlah Pertemuan" value="{acara.jumlah_pertemuan}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-3">
                        <label for="tgl_selesai" class="font-poppins font-medium text-sm">Tanggal Selesai</label>
                        <input type="date" name="tgl_selesai" id="tgl_selesai" value="{acara.tanggal_selesai.split('T')[0]}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-3">
                        <label for="foto3" class="font-poppins font-medium text-sm">Foto Acara 3</label>
                        <input class="block w-full border font-inter rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto3" name="foto3" type="file" accept="image/*">
                        <img src="{PUBLIC_IMAGE_URL}/{acara.foto3}" alt="{acara.nama_acara}" class="mt-2 w-auto h-[200px]">
                    </div>
                    <div class="col-span-3">
                        <label for="foto4" class="font-poppins font-medium text-sm">Foto Acara 4</label>
                        <input class="block w-full border font-inter rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto4" name="foto4" type="file" accept="image/*">
                        <img src="{PUBLIC_IMAGE_URL}/{acara.foto4}" alt="{acara.nama_acara}" class="mt-2 w-auto h-[200px]">
                    </div>
                    <div class="col-span-9"></div>
                    <div class="col-span-12">
                        <label for="skill" class="font-poppins font-medium text-sm">Skill yang akan Dipelajari/Diajarkan</label>
                        <div class="border rounded-lg border-gray-300 py-2 px-4 w-fit">
                            <div class="flex items-center gap-4 mt-2">
                                <select bind:this={skillSelect} class="text-base font-medium font-poppins text-[#5B5B5B] p-2 border border-[#5B5B5B] rounded-md w-fit">
                                    <option selected disabled>Pilih skill</option>
                                    {#each skills as skill}
                                        {#if !selectedSkills.some(s => s.id === skill.id)}  
                                            <option value={skill.id}>{skill.nama}</option>
                                        {/if}
                                    {/each}
                                </select>
                                <button type="button" class="bg-[#34C759] text-bright-white font-poppins font-semibold text-base rounded-md px-16 py-2 hover:brightness-90" on:click={addSkill}>+Tambah</button>
                            </div>

                            <div class="flex flex-wrap gap-2 mt-4">
                                {#each selectedSkills as skill}
                                    <div class="flex items-center bg-transparent border border-[#5B5B5B] px-3 py-1 rounded-lg">
                                        <span class="font-poppins text-[#5B5B5B] text-sm whitespace-nowrap">{skill.nama}</span>
                                        <button type="button" on:click={() => removeSkill(skill.id)} class="ml-2 text-[#5B5B5B]">✕</button>
                                    </div>
                                {/each}
                            </div>
                        </div>
                    </div>
                </div>
                <p class="font-poppins font-semibold text-2xl mt-4 mb-2">Informasi Penting</p>
                <div class="grid grid-cols-12 gap-4">
                    <div class="col-span-4 w-full">
                        <label for="jam" class="font-poppins font-medium text-sm">Jam Keberangkatan</label>
                        <input type="text" name="jam" id="jam" placeholder="Jam Keberangkatan" value="{acara.jam_keberangkatan}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-4 w-full">
                        <label for="durasi" class="font-poppins font-medium text-sm">Durasi Acara</label>
                        <input type="text" name="durasi" id="durasi" placeholder="Durasi Acara" value="{acara.durasi}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-4 w-full">
                        <label for="jmlh_penyelaman" class="font-poppins font-medium text-sm">Jumlah Penyelaman</label>
                        <input type="number" name="jmlh_penyelaman" id="jmlh_penyelaman" placeholder="Jumlah Penyelaman" value="{acara.jumlah_penyelaman}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-4 w-full">
                        <label for="titik_kumpul" class="font-poppins font-medium text-sm">Titik Kumpul</label>
                        <input type="text" name="titik_kumpul" id="titik_kumpul" placeholder="Titik Kumpul" value="{acara.titik_kumpul}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-4 w-full">
                        <label for="maxdiver_guide" class="font-poppins font-medium text-sm">Max Diver/Guide</label>
                        <input type="number" name="maxdiver_guide" id="maxdiver_guide" placeholder="Max Diver/Guide" value="{acara.max_diverguide}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-4 w-full">
                        <label for="lokasi" class="font-poppins font-medium text-sm">Lokasi Acara</label>
                        <input type="text" name="lokasi" id="lokasi" placeholder="Lokasi Acara" value="{acara.lokasi_acara}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-8">
                    <label for="instruktur" class="font-poppins font-medium text-sm">Instruktur</label>
                    <div class="border rounded-lg w-full border-gray-300 p-4 space-y-4">

                        <div class="grid grid-cols-2 gap-x-4 items-center">
                            <!-- Lokasi -->
                            <div>
                                <label for="lokasi" class="font-poppins font-medium text-sm mb-1 block">Lokasi Instruktur</label>
                                <select name="lokasi" id="lokasi" bind:value={selectedLocation} class="text-base font-medium font-poppins text-[#5B5B5B] p-2 border border-[#5B5B5B] rounded-lg w-full max-w-xs">
                                    <option selected disabled>Lokasi Instruktur</option>
                                    <option value="Surabaya">Surabaya</option>
                                    <option value="Bali">Bali</option>
                                    <option value="Jakarta">Jakarta</option>
                                    <option value="Bandung">Bandung</option>
                                    <option value="Semarang">Semarang</option>
                                    <option value="Mojokerto">Mojokerto</option>
                                    <option value="Malang">Malang</option>
                                    <option value="Gresik">Gresik</option>
                                    <option value="Banten">Banten</option>
                                    <option value="Bogor">Bogor</option>
                                </select>

                                <!-- Skill -->
                                <div class="dropdown-container relative max-w-xs mt-4">
                                    <label class="font-poppins font-medium text-sm mb-1 block">Skill yang dimiliki:</label>
                                    <div class="border border-[#5B5B5B] rounded-lg p-2 w-full cursor-pointer flex justify-between items-center"
                                        on:click={() => (dropdownOpen = !dropdownOpen)}>
                                        <span class="truncate font-medium font-poppins text-[#5B5B5B]">
                                            {#if selectedSkills2.length > 0}
                                                {selectedSkills2.length} skill dipilih
                                            {:else}
                                                Pilih skill...
                                            {/if}
                                        </span>
                                        <Icon icon="iconamoon:arrow-down-2" class="h-4 w-4"  />
                                    </div>
        
                                    {#if dropdownOpen}
                                        <div class="absolute z-10 mt-1 w-full max-h-40 overflow-y-auto bg-white border border-[#5B5B5B] rounded-lg shadow-lg p-2">
                                            {#each skills as skill}
                                                <label class="flex items-center gap-2 mb-1 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        value={skill.id}
                                                        checked={selectedSkills2.includes(skill.id)}
                                                        on:change={() => toggleSkill(skill.id)}
                                                    />
                                                    <span class="text-sm">{skill.nama}</span>
                                                </label>
                                            {/each}
                                        </div>
                                    {/if}
                                </div>
                            </div>
                            <div>
                                <button on:click={sortirInstruktur} type="button" class="bg-black text-white font-poppins font-semibold text-base rounded-md px-8 py-2 hover:brightness-90 w-fit">Sortir</button>
                            </div>
                        </div>


                        <!-- Instruktur -->
                        <div class="w-full border-t-2 pt-4">
                            <label for="instruktur" class="font-poppins font-medium text-sm mb-1 block">Pilih Instruktur</label>
                            <select name="instruktur" id="instruktur" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 border border-[#5B5B5B] rounded-lg w-full max-w-xs">
                                <option disabled>Instruktur yang bisa dipilih</option>
                                {#each sortedInstrukturs as instruktur}
                                    <option selected="{acara.id_instruktur === instruktur.id_instruktur}" value={instruktur.id_instruktur}>{instruktur.nama_instruktur}</option>
                                {/each}
                            </select>
                        </div>
                    </div>
                </div>    
                </div>
                <p class="font-poppins font-semibold text-2xl mt-4 mb-2">Sorotan</p>
                <div class="grid grid-cols-12 gap-4">
                    <div class="col-span-12">
                        <label for="deskripsi_sorotan" class="font-poppins font-medium text-sm">Deskripsi Sorotan</label>
                        <textarea name="deskripsi_sorotan" id="deskripsi_sorotan" rows="5" placeholder="Deskripsi Sorotan" value="{acara.deskripsi_sorotan}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border"></textarea>
                    </div>
                    <div class="col-span-4 w-full">
                        <label for="sorotan1" class="font-poppins font-medium text-sm">Sorotan 1</label>
                        <input type="text" name="sorotan1" id="sorotan1" placeholder="Sorotan 1" value="{acara.sorotan1}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-4 w-full">
                        <label for="sorotan2" class="font-poppins font-medium text-sm">Sorotan 2</label>
                        <input type="text" name="sorotan2" id="sorotan2" placeholder="Sorotan 2" value="{acara.sorotan2}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-4 w-full">
                        <label for="sorotan3" class="font-poppins font-medium text-sm">Sorotan 3</label>
                        <input type="text" name="sorotan3" id="sorotan3" placeholder="Sorotan 3" value="{acara.sorotan3}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-4 w-full">
                        <label for="sorotan4" class="font-poppins font-medium text-sm">Sorotan 4</label>
                        <input type="text" name="sorotan4" id="sorotan4" placeholder="Sorotan 4" value="{acara.sorotan4}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-4 w-full">
                        <label for="sorotan5" class="font-poppins font-medium text-sm">Sorotan 5</label>
                        <input type="text" name="sorotan5" id="sorotan5" placeholder="Sorotan 5" value="{acara.sorotan5}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                </div>
                <p class="font-poppins font-semibold text-2xl mt-4 mb-2">Informasi Lengkap</p>
                <div class="grid grid-cols-12 gap-4 mt-4">
                    <div class="col-span-4 w-full">
                        <label for="paket_include" class="font-poppins font-medium text-sm">Paket Termasuk</label>
                        <div class="flex">
                            <input type="text" bind:value={paketInput} name="paket_include" id="paket_include" placeholder="Paket Termasuk" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                            <button on:click={tambahPaket} type="button" class="bg-[#34C759] text-bright-white font-poppins font-semibold text-2xl rounded-md py-1 px-3 hover:brightness-90 ml-2">+</button>
                        </div>
                        <ul class="mt-2 space-y-1">
                            {#each paketTermasuk as paket, index}
                            <li class="flex items-center justify-between bg-gray-100 px-3 py-2 rounded-md shadow-sm">
                                <span class="text-sm font-poppins">{paket}</span>
                                <button
                                type="button"
                                class="text-red-500 text-lg font-bold ml-2"
                                on:click={() => hapusPaket(index)}
                                >
                                ×
                                </button>
                            </li>
                            {/each}
                        </ul>
                    </div>
                    <div class="col-span-4 w-full">
                        <label for="paket_exclude" class="font-poppins font-medium text-sm">Paket Tidak Termasuk</label>
                        <div class="flex">
                            <input type="text" bind:value={paketInput1} name="paket_exclude" id="paket_exclude" placeholder="Paket Tidak Termasuk" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                            <button type="button" on:click={tambahPaket1} class="bg-[#34C759] text-bright-white font-poppins font-semibold text-2xl rounded-md py-1 px-3 hover:brightness-90 ml-2">+</button>
                        </div>
                        <ul class="mt-2 space-y-1">
                            {#each paketTermasuk1 as paket, index}
                            <li class="flex items-center justify-between bg-gray-100 px-3 py-2 rounded-md shadow-sm">
                                <span class="text-sm font-poppins">{paket}</span>
                                <button
                                type="button"
                                class="text-red-500 text-lg font-bold ml-2"
                                on:click={() => hapusPaket1(index)}
                                >
                                ×
                                </button>
                            </li>
                            {/each}
                        </ul>
                    </div>
                    <div class="col-span-4 w-full">
                        <label for="sdank" class="font-poppins font-medium text-sm">Syarat dan Ketentuan</label>
                        <div class="flex">
                            <input type="text" bind:value={syaratInput} name="sdank" id="sdank" placeholder="Syarat dan Ketentuan" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                            <button type="button" on:click={tambahSyarat} class="bg-[#34C759] text-bright-white font-poppins font-semibold text-2xl rounded-md py-1 px-3 hover:brightness-90 ml-2">+</button>
                        </div>
                        <ul class="mt-2 space-y-1">
                            {#each syaratTermasuk as syarat, index}
                            <li class="flex items-center justify-between bg-gray-100 px-3 py-2 rounded-md shadow-sm">
                                <span class="text-sm font-poppins">{syarat}</span>
                                <button
                                type="button"
                                class="text-red-500 text-lg font-bold ml-2"
                                on:click={() => hapusSyarat(index)}
                                >
                                ×
                                </button>
                            </li>
                            {/each}
                        </ul>
                    </div>
                    <div class="col-span-12">
                        <button type="submit" class="bg-[#007AFF] mt-2 text-bright-white font-poppins font-semibold text-base rounded-md px-12 py-2 hover:brightness-90">Simpan</button>
                    </div>     
                </div>
            </div>
        </form>
    </div>
</div>

