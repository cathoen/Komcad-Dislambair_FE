<script lang="ts">
    import Navbar from "$lib/components/NavbarInstruktur.svelte";
    import Sidebar from "$lib/components/SidebarInstruktur.svelte";
    import TabNav from "$lib/components/TabNavInstruktur.svelte";
    import user from "$lib/assets/useradmin.png";
    import dummyphoto from "$lib/assets/dummy-photo.png";
    import Icon from "@iconify/svelte";
	import { PUBLIC_IMAGE_URL } from "$env/static/public";

    const data = $props();
    $inspect(data);
    const dataa = data.data.data.data;
    
    const skills = data.data.skillData.data;
    const organisasi = data.data.orgData.data;

    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

    let expandedItem = $state(null);

    let showModalAdd = $state(false);
    let showModalFoto: Record<number, boolean> = $state({});

    let selectedSkills = $state([]);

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

</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Profile" />

    <Navbar profile={profileImage} nama={profileName} title="Profil Instruktur" />

    <div class="bg-neutral-baby-blue min-h-screen ml-[300px] w-full pt-36 pb-12">
        <div class="container mx-auto px-8 flex flex-col items-start">
            <TabNav activeTab="Lisensi & Sertifikat" />
        
            <div class="flex items-center justify-between w-full">
                <h3 class="font-poppins font-semibold text-3xl text-black mt-12 mb-6">Lisensi & Sertifikat</h3>

                <!-- Search, Filter, Add -->
                <div class="flex gap-4">
                    <!-- <input type="text" name="search" id="search" placeholder="Cari Lisensi, Sertifikat" class="py-2 pl-4 pr-16 bg-transparent border-[#017CA3] border rounded-md text-roboto text-16px text-[#017CA3] placeholder:text-roboto placeholder:text-16px placeholder:text-[#017CA3] placeholder:opacity-50">
                    <button type="button" name="filter" id="filter" class="py-2 pl-4 pr-16 bg-transparent border-[#017CA3] border rounded-md text-roboto text-16px text-[#017CA3] text-opacity-50 flex items-center"><Icon icon="famicons:filter" width="18" height="18"  style="color: #017CA3" class="mr-2" />Filter</button> -->
                    <button type="button" class="bg-[#34C759] text-bright-white font-poppins font-semibold text-base rounded-md px-6 py-2 hover:bg-bright-white hover:text-[#34C759]" on:click={() => showModalAdd = true}>+Tambah</button>
                </div>
            </div>
            
            {#each dataa as item (item.id)}
                <div class="bg-bright-white pl-8 pr-12 py-4 rounded-lg w-full grid grid-cols-12 gap-4 mb-4 items-center">
                    <div class="col-span-1 flex justify-center">
                        <div class="w-[72px] h-[72px] rounded-full bg-[#118DB0] flex items-center justify-center">
                            {#if (item.type) === 0}
                              <Icon icon="teenyicons:id-outline" class="text-white w-9 h-9" />
                            {:else if (item.type) === 1}
                              <Icon icon="ph:certificate" class="text-white w-10 h-10" />
                            {/if}
                          </div>        
                    </div>

                    <div class="col-span-4">
                        <div class="grid grid-cols-5 items-center">
                            <div class="col-span-3">
                                <h6 class="font-poppins text-2xl text-black mr-4">{item.nama_ls}</h6>
                            </div>
                            <div class="mt-1 font-poppins font-medium w-fit text-sm col-span-2 rounded-xl bg-opacity-20 px-4 py-1 h-[28px] inline-block {item.status == 1 ? 'text-[#007AFF] bg-[#007AFF]' : 'text-[#FF3B30] bg-[#FF3B30]'}">
                                {item.status == 1 ? 'Terverifikasi' : 'Belum Verifikasi'}
                            </div>
                        </div>
                        <p class="font-poppins text-base text-[#5B5B5B] mt-1">{item.no_ls}</p>
                    </div>

                    <div class="col-span-4">
                        <h6 class="font-poppins text-2xl text-black">{item.organisasi.nama_organisasi}</h6>
                        <div class="flex items-center mt-1">
                            <Icon icon="mdi:calendar-outline" width="19" height="19" style="color: #5B5B5B" />
                            <p class="font-poppins text-base text-[#5B5B5B] ml-1">{item.tanggal ? new Date(item.tanggal).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '-'}</p>
                        </div>
                    </div>
            
                    <div class="col-span-2 flex justify-center items-center">
                        <button on:click={() => showModalFoto[item.id] = true} type="button" class="font-poppins text-base text-[#5B5B5B]">Lihat Gambar</button>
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
                            <h6 class="font-poppins text-2xl text-black">Skill yang Dipelajari :</h6>
                            <ul class="list-disc marker:text-background-blue ml-6">
                                {#each item.id_skill as skill}
                                    <li class="font-poppins text-base text-black">{skill.nama}</li>
                                {/each}
                            </ul>
                        </div>
                        <div class="col-span-8 flex-col">
                            <p class="font-poppins text-xl text-black">Nama Instruktur : {item.nama_instruktur}</p>
                            <p class="font-poppins text-xl text-black mt-1 ">Nomor Registrasi Instruktur : {item.noreg_instruktur}</p>
                        </div>
                    {/if}
                </div>

                <!-- Modal Gambar -->
                {#if showModalFoto[item.id]}
                <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60">
                    <div class="bg-white rounded-2xl shadow-2xl h-[325px] sm:h-[380px] py-8 px-16 flex flex-col items-center">
                        <img src="{PUBLIC_IMAGE_URL}/{item.file_sertif}" alt="{item.nama_ls}" class="w-full h-[240px] object-cover">

                        <button type="button" 
                            class="bg-[#007AFF] mt-6 text-[#FDF8F8] font-poppins font-semibold text-base md:text-xl lg:text-2xl py-1 md:py-2 px-6 md:px-9 lg:px-12 rounded-md"
                            on:click={() => showModalFoto[item.id] = false}>
                            Tutup
                        </button>
                    </div>
                </div>
                {/if}

                <!-- Modal Add -->
                {#if showModalAdd}
                <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
                    <form method="post" action="?/upload" enctype="multipart/form-data">
                        <div class="bg-white rounded-xl shadow-2xl w-[750px] max-h-[630px] overflow-y-scroll">
                        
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
                                    <div class="col-span-4">
                                        <input type="radio" name="type" value="0" id="lisensi" checked>
                                        <label for="lisensi" class="font-poppins font-semibold text-base text-[#1E1E1E] ml-2">Lisensi</label>
                                    </div>
                                    <div class="col-span-4">
                                        <input type="radio" name="type" value="1" id="sertifikat">
                                        <label for="sertifikat" class="font-poppins font-semibold text-base text-[#1E1E1E] ml-2">Sertifikat</label>
                                    </div>                            
                                    <div class="col-span-8">
                                        <label for="nama_ls" class="font-poppins font-semibold text-base text-[#1E1E1E]">Nama Lisensi/Sertifikat</label>
                                        <input type="text" name="nama_ls" id="nama_ls" placeholder="Nama Lisensi/Sertifikat" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-lg w-full">
                                    </div>
                                    <div class="col-span-8">
                                        <label for="id_ls" class="font-poppins font-semibold text-base text-[#1E1E1E]">Nomor Registrasi Peserta</label>
                                        <input type="text" name="id_ls" id="id_ls" placeholder="Nomor Registrasi Peserta" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-lg w-full">
                                    </div>
                                    <div class="col-span-4">
                                        <label for="tgl" class="font-poppins font-semibold text-base text-[#1E1E1E]">Tanggal Sertifikat/Lisensi</label>
                                        <input type="date" name="tgl" id="tgl" placeholder="Tanggal Sertifikat/Lisensi" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-lg w-full">
                                    </div>
                                    <div class="col-span-4">
                                        <label for="instansi" class="font-poppins font-semibold text-base text-[#1E1E1E]">Instansi Yang Mengeluarkan</label>
                                        <select name="instansi" id="instansi" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-lg w-full">
                                            <option selected>Pilih Instansi</option>
                                            {#each organisasi as organisasi}
                                                <option value={organisasi.id_organisasi}>{organisasi.nama_organisasi}</option>
                                            {/each}
                                        </select>
                                    </div>
                                    <div class="col-span-4">
                                        <label for="nama_instruktur" class="font-poppins font-semibold text-base text-[#1E1E1E]">Nama Instruktur</label>
                                        <input type="text" name="nama_instruktur" id="nama_instruktur" placeholder="Nama Instruktur" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-lg w-full">
                                    </div>
                                    <div class="col-span-4">
                                        <label for="noreg_instruktur" class="font-poppins font-semibold text-base text-[#1E1E1E]">Nomor Registrasi Instruktur</label>
                                        <input type="text" name="noreg_instruktur" id="noreg_instruktur" placeholder="Nomor Registrasi Instruktur" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-lg w-full">
                                    </div>
                                    <div class="col-span-8">
                                        <label for="foto_ls" class="font-poppins font-semibold text-base text-[#1E1E1E]">Unggah Foto</label>
                                        <input type="file" name="foto_ls" id="foto_ls" class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-lg w-full">
                                    </div>
                                    <div class="col-span-8 flex place-items-center gap-2">
                                        <label for="skill" class="font-poppins font-semibold text-base text-[#1E1E1E]">Tambah Skill</label>
                                        <select bind:this={skillSelect} class="text-base font-medium font-poppins text-[#5B5B5B] p-2 mt-2 border border-[#5B5B5B] rounded-md w-full">
                                            <option selected disabled>Input skill</option>
                                            {#each skills as skill}
                                                {#if !selectedSkills.some(s => s.id === skill.id)}  
                                                    <option value={skill.id}>{skill.nama}</option>
                                                {/if}
                                            {/each}
                                        </select>
                                        <button type="button" class="bg-[#34C759] text-bright-white font-poppins font-semibold text-base rounded-md px-4 py-2 hover:brightness-90" on:click={addSkill}>+Tambah</button>
                                    </div>
                                    <div class="col-span-8">
                                        <div class="flex flex-wrap gap-2 my-2">
                                            {#each selectedSkills as skill}
                                                <input type="hidden" name="selectedSkills" value={skill.id} />
                                                <div class="flex items-center bg-transparent border border-[#5B5B5B] px-3 py-1 rounded-lg">
                                                    <span class="font-poppins text-[#5B5B5B] text-sm whitespace-nowrap">{skill.nama}</span>
                                                    <button type="button" on:click={() => removeSkill(skill.id)} class="ml-2 text-[#5B5B5B]">✕</button>
                                                </div>
                                            {/each}
                                        </div>   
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
            {/each}                  
        </div>

        
    </div>
</div>