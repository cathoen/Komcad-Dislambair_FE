<script lang="ts">
    import Navbar from "$lib/components/NavbarLogin.svelte";
    import TabNav from "$lib/components/TabNav.svelte";

    import dummyphoto from "$lib/assets/dummy-photo.png";
    import Icon from "@iconify/svelte";

    const data = $props();

    let tab = $state("Lisensi & Sertifikat");
    let id = '1';

    let expandedItem = $state(null);

    let skills = data.data.skills;

    let dataa = [
        { 
            id: 1, code: "A12345678", title_l: "Lisensi 1", title_k: "Kelas 1",  date: "12/12/2025 - 15/12/2025", status: 0, instruktur: "Rivanco Setiawan",
            skills: [
                { id: 1, nama: "Equalizing" },
                { id: 2, nama: "Perfect Buoyancy" },
                { id: 3, nama: "Underwater Photography" },
                { id: 4, nama: "Night Diving" }
            ]
        },
        { id: 2, code: "B12345678", title_l: "Lisensi 2", title_k: "Kelas 2", date: "20/12/2025 - 22/12/2025", status: 0, skills: [] },
        { id: 3, code: "C12345678", title_l: "Lisensi 3", title_k: "Kelas 3", date: "05/01/2026 - 07/01/2026", status: 0, skills: [] },
        { id: 4, code: "D12345678", title_l: "Lisensi 4", title_k: "Kelas 4", date: "26/01/2026 - 27/01/2026", status: 1, skills: [] },
        { id: 5, code: "E12345678", title_l: "Lisensi 5", title_k: "Kelas 5", date: "16/02/2026 - 20/02/2026", status: 1, skills: [] }
    ];

    let showModalAdd = $state(false);

    let selectedSkills = $state([]);

    function addSkill() {
        let skillSelect = document.getElementById("skill");
        let skillText = skillSelect.options[skillSelect.selectedIndex].text;
        let skillValue = skillSelect.value;

        if (!selectedSkills.some(skill => skill.value === skillValue) && skillValue !== "Input skill") {
            selectedSkills = [...selectedSkills, { text: skillText, value: skillValue }];
        }
    }

    function removeSkill(skillValue) {
        selectedSkills = selectedSkills.filter(skill => skill.value !== skillValue);
    }

    async function submitForm(event: Event) {
        event.preventDefault(); // Mencegah halaman reload

        // Ambil form
        const form = event.target as HTMLFormElement;
        const formData = new FormData(form);

        // Tambahkan selectedSkills ke formData sebagai JSON string
        formData.append("selectedSkills", JSON.stringify(selectedSkills));

        try {
            const response = await fetch("/api/tambah-lisensi", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                throw new Error("Gagal mengirim data");
            }

            const result = await response.json();
            console.log("Sukses:", result);

            showModalAdd = false;
        } catch (error) {
            console.error("Error:", error);
        }
    }

</script>

<div>
    <Navbar profile={dummyphoto} {id} />

    <div class="bg-neutral-baby-blue min-h-screen pt-28 pb-16">
        <div class="container mx-auto px-24 flex flex-col items-start">
            <TabNav bind:tab {id} />
        
            <div class="flex items-center justify-between w-full">
                <h3 class="font-poppins font-semibold text-3xl text-black mt-12 mb-6">Lisensi & Sertifikat</h3>

                <!-- Search, Filter, Add -->
                <div class="flex gap-4">
                    <input type="text" name="search" id="search" placeholder="Cari Lisensi, Sertifikat" class="py-2 pl-4 pr-16 bg-transparent border-[#017CA3] border rounded-md text-roboto text-16px text-[#017CA3] placeholder:text-roboto placeholder:text-16px placeholder:text-[#017CA3] placeholder:opacity-50">
                    <button type="button" name="filter" id="filter" class="py-2 pl-4 pr-16 bg-transparent border-[#017CA3] border rounded-md text-roboto text-16px text-[#017CA3] text-opacity-50 flex items-center"><Icon icon="famicons:filter" width="18" height="18"  style="color: #017CA3" class="mr-2" />Filter</button>
                    <button type="button" class="bg-[#34C759] text-bright-white font-poppins font-semibold text-base rounded-md px-6 py-1 hover:bg-bright-white hover:text-[#34C759]" on:click={() => showModalAdd = true}>+Tambah</button>
                </div>
            </div>
            
            {#each dataa as item (item.id)}
                <div class="bg-bright-white pl-8 pr-12 py-4 rounded-lg w-full grid grid-cols-12 gap-4 mb-4 items-center">
                    <div class="col-span-1 flex justify-center">
                        <img src="{dummyphoto}" alt="" class="w-[72px] h-[72px] rounded-full">
                    </div>

                    <div class="col-span-4">
                        <div class="flex">
                            <h6 class="font-poppins text-2xl text-black mr-4">{item.title_l}</h6>
                            <div class="mt-1 font-poppins font-medium text-sm rounded-xl bg-opacity-20 px-4 py-1 h-[28px] inline-block {item.status == 0 ? 'text-[#007AFF] bg-[#007AFF]' : 'text-[#FF3B30] bg-[#FF3B30]'}">
                                {item.status == 0 ? 'Terverifikasi' : 'Belum Verifikasi'}
                            </div>
                        </div>
                        <p class="font-poppins text-base text-[#5B5B5B] mt-1">{item.code}</p>
                    </div>

                    <div class="col-span-4">
                        <h6 class="font-poppins text-2xl text-black">{item.title_k}</h6>
                        <p class="font-poppins text-base text-[#5B5B5B] mt-1">{item.date}</p>
                    </div>
            
                    <div class="col-span-2 flex justify-center items-center">
                        <p class="font-poppins text-base text-[#5B5B5B]">Lihat Gambar</p>
                    </div>

                    <div class="col-span-1 flex justify-center items-center">
                        <button type="button" class="flex items-center" on:click={() => expandedItem = expandedItem === item.id ? null : item.id}>
                            <h6 class="font-poppins text-[#007AFF] text-base">{expandedItem === item.id ? "" : "Selengkapnya"}</h6>
                            {#if expandedItem === item.id} 
                                <Icon icon="iwwa:close" width="24" height="24" style="color: black" />
                            {:else}
                                <Icon icon="formkit:arrowright" width="16" height="16" style="color: #007AFF" />
                            {/if}
                        </button>
                    </div>

                    {#if expandedItem === item.id}
                        <div class="col-span-4">
                            <h6 class="font-poppins text-2xl text-black">Skill yang Dipelajari</h6>
                            <ul class="list-disc marker:text-background-blue ml-6">
                                {#each item.skills as skill}
                                    <li class="font-poppins text-base text-black">{skill.nama}</li>
                                {/each}
                            </ul>
                        </div>
                        <div class="col-span-4 flex">
                            <p class="font-poppins text-xl text-black mt-4">Instruktur: {item.instruktur}</p>
                        </div>
                    {/if}
                </div>
            {/each}                  
        </div>

        <!-- Modal -->
        {#if showModalAdd}
        <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <form on:submit={submitForm} method="post">
                <div class="bg-white rounded-xl shadow-2xl w-[650px] max-h-[690px] overflow-y-scroll">
                
                    <!-- Header Modal -->
                    <div class="flex justify-between items-center rounded-t-xl p-6 w-full border-b border-gray-700">
                        <h2 class="font-poppins text-2xl font-semibold text-[#1E1E1E]">Tambah Lisensi/Sertifikat</h2>
                        <button type="button" on:click={() => showModalAdd = false} class="text-white">
                            <Icon icon="iwwa:close" width="30" height="30"  style="color: black" />
                        </button>
                    </div>
                
                    <!-- Konten Modal -->
                    <div class="pt-4 px-8">
                        <div class="grid gap-4 mb-2 grid-cols-8">
                            <div class="col-span-8">
                                <label for="nama" class="font-poppins font-semibold text-base text-[#1E1E1E]">Nama Kegiatan</label>
                                <input type="text" name="nama" id="nama" placeholder="Nama Kegiatan" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-lg w-full">
                            </div>
                            <div class="col-span-8">
                                <label for="lokasi" class="font-poppins font-semibold text-base text-[#1E1E1E]">Lokasi Kegiatan/Dive Spot</label>
                                <input type="text" name="lokasi" id="lokasi" placeholder="Lokasi Kegiatan/Dive Spot" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-lg w-full">
                            </div>
                            <div class="col-span-4">
                                <label for="tgl_mulai" class="font-poppins font-semibold text-base text-[#1E1E1E]">Tanggal Mulai</label>
                                <input type="date" name="tgl_mulai" id="tgl_mulai" placeholder="Tanggal Mulai" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-lg w-full">
                            </div>
                            <div class="col-span-4">
                                <label for="tgl_selesai" class="font-poppins font-semibold text-base text-[#1E1E1E]">Tanggal Selesai</label>
                                <input type="date" name="tgl_selesai" id="tgl_selesai" placeholder="Tanggal Selesai" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-lg w-full">
                            </div>
                            <div class="col-span-8">
                                <label for="instansi" class="font-poppins font-semibold text-base text-[#1E1E1E]">Instansi Yang Mengeluarkan</label>
                                <select name="instansi" id="instansi" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-lg w-full">
                                    <option selected>Pilih instansi</option>
                                    <option value="">SSI</option>
                                </select>
                            </div>
                            <div class="col-span-8">
                                <label for="nama_ls" class="font-poppins font-semibold text-base text-[#1E1E1E]">Nama Lisensi/Sertifikat</label>
                                <select name="nama_ls" id="nama_ls" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-lg w-full">
                                    <option selected>Pilih lisensi/sertifikat</option>
                                    <option value="">Perfect Buoyancy</option>
                                </select>
                            </div>
                            <div class="col-span-8">
                                <label for="id_ls" class="font-poppins font-semibold text-base text-[#1E1E1E]">ID Lisensi/Sertifikat</label>
                                <input type="text" name="id_ls" id="id_ls" placeholder="ID Lisensi/Sertifikat" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-lg w-full">
                            </div>
                            <div class="col-span-8">
                                <label for="foto_ls" class="font-poppins font-semibold text-base text-[#1E1E1E]">Unggah Foto</label>
                                <input type="file" name="foto_ls" id="foto_ls" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-lg w-full">
                            </div>
                            <div class="col-span-8 flex place-items-center gap-2">
                                <label for="skill" class="font-poppins font-semibold text-base text-[#1E1E1E]">Tambah Skill</label>
                                <select name="skill" id="skill"  class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-md w-full">
                                    <option selected disabled>Input skill</option>
                                    {#each skills as skill}
                                        {#if !selectedSkills.some(s => s.value === skill.value)}  
                                            <option value={skill.value}>{skill.text}</option>
                                        {/if}
                                    {/each}
                                </select>
                                <button type="button" class="bg-[#34C759] text-bright-white font-poppins font-semibold text-base rounded-md px-4 py-2 hover:brightness-90" on:click={() => addSkill()}>+Tambah</button>
                            </div>
                            <div class="flex gap-2 mb-2">
                                {#each selectedSkills as skill}
                                    <div class="flex items-center bg-transparent border border-[#5B5B5B] px-3 py-1 rounded-lg">
                                        <span class="font-poppins text-[#5B5B5B] text-sm">{skill.text}</span>
                                        <button type="button" on:click={() => removeSkill(skill.value)} class="ml-2 text-[#5B5B5B]">✕</button>
                                    </div>
                                {/each}
                            </div>                            

                        </div>
                    </div>
                
                    <!-- Footer Modal -->
                    <div class="px-8 pb-4">
                        <button type="submit"
                        class="w-full bg-[#007AFF] text-bright-white font-poppins font-semibold text-base py-2 rounded-md hover:brightness-90">
                        Tambahkan
                        </button>
                    </div>

                </div>
            </form>
        </div>
        {/if}
    </div>
</div>