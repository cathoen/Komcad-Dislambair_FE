<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import Icon from '@iconify/svelte';
    import user from "$lib/assets/useradmin.png";
	import { PUBLIC_BASE_URL, PUBLIC_IMAGE_URL } from "$env/static/public";
	import { onDestroy, onMount } from "svelte";
	import { browser } from "$app/environment";

    const data = $props();
    const token = data.data.token;
    const kelas = data.data.kelasData;
    const skills = data.data.skillData.data;
    const fasilitas = data.data.fasilitasData.data;

    const role = data.data.roleData.data.tipe_admin;

    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

    let fasilitasKelas = $state([]);
    if (kelas.fasilitas != null) {
        fasilitasKelas = [...kelas.fasilitas];
    }
    let selectedFasilitasId = $state(null);

    function tambahFasilitas() {
        if (!selectedFasilitasId) return;
        const fasilitasTerpilih = fasilitas.find(f => f.id == selectedFasilitasId);
        if (fasilitasTerpilih && !fasilitasKelas.some(f => f.id === fasilitasTerpilih.id)) {
        fasilitasKelas = [...fasilitasKelas, fasilitasTerpilih];
        selectedFasilitasId = null;
        }
    }

    function deleteFasilitas(index) {
        fasilitasKelas.splice(index, 1);
    }

    let selectedSkills = $state([]);
    if (kelas.skill != null) {
        selectedSkills = [...kelas.skill];
    }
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
    
    let ketentuans = [
        {
            name: "ketentuan_prasyarat",
            ketentuan: "Prasyarat",
            deskripsi: kelas.ketentuan_prasyarat
        },
        {
            name: "ketentuan_waktu",
            ketentuan: "Waktu",
            deskripsi: kelas.ketentuan_waktu
        },
        {
            name: "ketentuan_umur",
            ketentuan: "Umur",
            deskripsi: kelas.ketentuan_umur
        },
        {
            name: "ketentuan_kesehatan",
            ketentuan: "Kesehatan",
            deskripsi: kelas.ketentuan_kesehatan
        },
        {
            name: "ketentuan_kedalaman",
            ketentuan: "Kedalaman",
            deskripsi: kelas.ketentuan_kedalaman
        }
    ];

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
            id_instruktur: kelas.id_instruktur,
            nama_instruktur: kelas.instruktur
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
    <Sidebar activeMenu="Kelas" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Kelas>Edit Kelas" />

    <div class="ml-[340px] pt-32 px-8 pb-12 w-full">
        <div class="w-fit">
            <a href="/admin/kelas/{kelas.id_kelas}" class="font-poppins font-semibold text-sm lg:text-lg px-4 lg:px-12 py-1 rounded-md text-bright-white border-2 bg-[#FF3B30] flex items-center flex-shrink-0">
                Kembali
            </a>
        </div>

        <form action="?/edit" method="post" enctype="multipart/form-data">
            <input type="hidden" name="selectedSkills" value={JSON.stringify(selectedSkills)} />
            <input type="hidden" name="fasilitasKelas" value={JSON.stringify(fasilitasKelas)} />
            <div class="border rounded-lg border-gray-300 p-6 w-full mt-8 grid grid-cols-12 gap-4">
                <div class="col-span-4 w-full">
                    <label for="nama" class="font-poppins font-medium text-sm">Nama Kelas</label>
                    <input type="text" name="nama" id="nama" placeholder="Nama Kelas" value="{kelas.nama_kelas}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-4">
                    <label for="lokasi" class="font-poppins font-medium text-sm">Lokasi Kelas</label>
                    <input type="text" name="lokasi" id="lokasi" placeholder="Lokasi Kelas" value="{kelas.lokasi}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-4">
                    <label for="harga" class="font-poppins font-medium text-sm">Harga Kelas</label>
                    <input type="text" name="harga" id="harga" placeholder="Harga Kelas" value="{kelas.nominal_bayar}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-12">
                    <label for="deskripsi" class="font-poppins font-medium text-sm">Deskripsi Kelas</label>
                    <textarea name="deskripsi" id="deskripsi" rows="5" placeholder="Deskripsi Kelas" value="{kelas.deskripsi_kelas}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border"></textarea>
                </div>
                <div class="col-span-3">
                    <label for="tgl_mulai" class="font-poppins font-medium text-sm">Tanggal Mulai</label>
                    <input type="date" name="tgl_mulai" id="tgl_mulai" value="{kelas.tanggal_mulai.split('T')[0]}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-4">
                    <label for="foto_jadwal" class="font-poppins font-medium text-sm">Foto Jadwal</label>
                    <input class="block w-full border font-inter rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto_jadwal" name="foto_jadwal" type="file" accept="image/*">
                    <img src="{PUBLIC_IMAGE_URL}/{kelas.foto_jadwal}" alt="{kelas.nama_kelas}" class="mt-2 w-auto h-[200px]">
                </div>
                <div class="col-span-5">
                    <label for="foto_kelas" class="font-poppins font-medium text-sm">Foto Kelas</label>
                    <input class="block w-full border font-inter rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto_kelas" name="foto_kelas" type="file" accept="image/*">
                    <img src="{PUBLIC_IMAGE_URL}/{kelas.foto}" alt="{kelas.nama_kelas}" class="mt-2 w-auto h-[200px]">
                </div>
                <div class="col-span-3">
                    <label for="tgl_selesai" class="font-poppins font-medium text-sm">Tanggal Selesai</label>
                    <input type="date" name="tgl_selesai" id="tgl_selesai" value="{kelas.tanggal_selesai.split('T')[0]}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-3">
                    <label for="jmlh_pertemuan" class="font-poppins font-medium text-sm">Jumlah Pertemuan</label>
                    <input type="number" name="jmlh_pertemuan" id="jmlh_pertemuan" placeholder="Jumlah Pertemuan" value="{kelas.jumlah_pertemuan}" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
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
                                    <option selected={kelas.id_instruktur === instruktur.id_instruktur} value={instruktur.id_instruktur}>{instruktur.nama_instruktur}</option>
                                {/each}
                            </select>
                        </div>
                    </div>
                </div>
                <div class="col-span-4"></div>   
                <div class="col-span-12 border border-gray-300 rounded-lg p-4 w-full">
                    <p class="font-poppins font-semibold text-xl mb-2">Ketentuan Sertifikasi</p>
                    <table class="border w-full">
                        <thead class="bg-[#00ACEB] bg-opacity-25 text-left">
                            <tr class="font-poppins text-base text-black font-medium">
                                <th class="p-4 text-center">No</th>
                                <th class="p-4">Ketentuan</th>
                                <th class="p-4">Deskripsi Ketentuan</th>
                            </tr>
                        </thead>
                        <tbody>
                            {#each ketentuans as ketentuan, i}
                                <tr class="font-poppins text-base text-[#5B5B5B]">
                                    <td class="border-t border-gray-300 p-4 text-center">{i + 1}</td>
                                    <td class="border-t border-gray-300 p-4">{ketentuan.ketentuan}</td>
                                    <td class="border-t border-gray-300 p-4">
                                        <input type="text" name={ketentuan.name} bind:value={ketentuan.deskripsi} class="w-full p-1 border border-gray-300 rounded-md">
                                    </td>
                                </tr>
                            {/each}
                        </tbody>
                    </table>
                </div>  
                <div class="col-span-8 border border-gray-300 rounded-lg p-4 w-full">
                    <div class="flex justify-between">
                        <p class="font-poppins font-semibold text-xl mb-2">Fasillitas</p>
                        <div>
                            <select name="fasilitas" id="fasilitas" bind:value={selectedFasilitasId} class="text-base font-medium font-poppins text-[#5B5B5B] p-2 border border-[#5B5B5B] rounded-lg w-fit">
                                <option value="" disabled>Fasilitas yang tersedia</option>
                                {#each fasilitas as fasilitas}
                                    {#if !fasilitasKelas.some(f => f.id === fasilitas.id)}
                                        <option value={fasilitas.id}>{fasilitas.nama}</option>
                                    {/if}
                                {/each}
                            </select>
                            <button type="button" on:click={tambahFasilitas} class="bg-[#34C759] text-bright-white font-poppins font-semibold text-base rounded-md px-8 py-2 hover:brightness-90">+Tambah</button>
                        </div>
                    </div>
                    <table class="border w-full mt-4">
                        <thead class="bg-[#00ACEB] bg-opacity-25 text-left">
                            <tr class="font-poppins text-base text-black font-medium">
                                <th class="p-4 text-center">No</th>
                                <th class="p-4">Nama Fasilitas</th>
                                <th class="p-4 text-center">Gambar Ikon</th>
                                <th class="p-4 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {#each fasilitasKelas as fasilitas, i}
                                <tr class="font-poppins text-base text-[#5B5B5B]">
                                    <td class="border-t border-gray-300 p-4 text-center">{i + 1}</td>
                                    <td class="border-t border-gray-300 p-4">{fasilitas.nama}</td>
                                    <td class="border-t border-gray-300 p-4 place-items-center"><img src="{PUBLIC_IMAGE_URL}/{fasilitas.icon}" alt="{fasilitas.nama}" class="w-[26px] h-[26px] object-cover"></td>
                                    <td class="border-t p-4 justify-center items-center text-center flex gap-1">
                                        <button type="button" on:click={() => deleteFasilitas(i)}  class="bg-[#F95D6A] p-1 rounded-md hover:brightness-90"><Icon icon="tabler:trash" width="18" height="18"  style="color: #fff" /></button>
                                    </td>
                                </tr>
                            {/each}
                        </tbody>
                    </table>
                </div>
                <div class="col-span-4"></div>
                <div class="col-span-12">
                    <button type="submit" class="bg-[#007AFF] text-bright-white font-poppins font-semibold text-base rounded-md px-12 py-2 hover:brightness-90">Simpan</button>
                </div>     
            </div>
        </form>
    </div>
</div>

