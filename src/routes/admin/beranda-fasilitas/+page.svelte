<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import TabNav from "$lib/components/TabNavAdminBeranda.svelte";
    import user from "$lib/assets/useradmin.png";
    import Icon from '@iconify/svelte';
	import { applyAction, enhance } from "$app/forms";
	import { env } from "$env/dynamic/public";

    const data = $props();
    const fasilitas = data.data.beranda.data;
    // const fas = data.data.fasilitas.data;

    const role = data.data.roleData.data.tipe_admin;

    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

    let showModalAdd = $state(false);
    let showModalEdit = $state(false);
	let editingId = $state<number | null>(null);

	let nama = $state("");
	let deskripsi = $state("");
    let gambar = $state<File | null>(null);

    function openAddModal() {
		showModalAdd = true;
		editingId = null;
		nama = "";
		deskripsi = "";
        gambar = null;
	}

	function openEditModal(fas) {
		showModalEdit = true;
		editingId = fas.id;
		nama = fas.nama;
		deskripsi = fas.deskripsi;
        gambar = null;
	}

	function closeModalAdd() {
		showModalAdd = false;
    }

    function closeModalEdit() {
        showModalEdit = false;
    }
</script>

<div class="flex bg-bright-white w-full">
    <Sidebar activeMenu="Beranda" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Beranda>Fasilitas" />

    <div class="lg:pl-[376px] pt-28 lg:pt-32 px-4 lg:pr-9 pb-8">
        
        <TabNav activeTab="Fasilitas" />

        <div class="mt-8 border border-gray-300 shadow-md rounded-lg px-12 py-8 w-2/3">
            <form method="post" enctype="multipart/form-data" action="?/ubah">
                <div class="grid grid-cols-3 gap-4 pb-8">
                    <div class="col-span-2 flex flex-col">
                        <label for="judul" class="font-poppins font-semibold text-xl text-black">Judul</label>
                        <input type="text" name="judul" id="judul" value={fasilitas.judul} class="mb-4 mt-2 block w-full font-inter text-lg text-black shadow-md rounded-lg px-4 py-1 border">
                        <label for="gambar" class="font-poppins font-semibold text-xl text-black">Gambar</label>
                        <input class="mb-4 mt-2 block w-full border font-inter rounded-md shadow-md text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="logo" type="file">
                        <div class="flex-grow"></div>
                        <button class="bg-bluee text-bright-white py-2 px-12 rounded-md font-poppins font-semibold text-lg self-start">Simpan</button>
                    </div>
                    <div class="col-span-1">
                        <label for="preview" class="font-poppins font-semibold text-xl text-black">Preview Gambar</label>
                        <img src="{env.PUBLIC_IMAGE_URL}/{fasilitas.gambar}" alt="Preview Gambar" class="mt-2 w-full h-full object-cover rounded-lg">
                    </div>
                </div>
            </form>
        </div>

        <div class="w-full my-8">
            <div class="p-6 overflow-y-auto border border-gray-300 shadow-md rounded-lg">
                <div class="flex justify-between items-center mb-6">
                    <h6 class="font-poppins font-semibold text-2xl text-black">Fasilitas</h6>
                    <div>
                        <button on:click={openAddModal} class="font-poppins font-semibold text-lg text-white bg-greenn rounded-md px-6 py-2 h-fit hover:brightness-90">+Tambah</button>
                    </div>
                </div>
                <table class="w-full border">
                    <colgroup>
                        <col class="w-[5%]" /> 
                        <col class="w-[25%]" />
                        <col class="w-[45%]" />
                        <col class="w-[15%]" />
                        <col class="w-[10%]" /> 
                    </colgroup>
                    <thead class="bg-[#017CA340] bg-opacity-25 text-left">
                        <tr class="font-poppins text-base text-black">
                            <th class="p-2 text-center">No</th>
                            <th class="p-2">Nama Fasilitas</th>
                            <th class="p-2">Deskripsi Fasilitas</th>
                            <th class="p-2 text-center">Gambar Fasilitas</th>
                            <th class="p-2 text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {#each fasilitas.fasilitas as fas, index}
                            <tr class="border-b font-poppins text-base text-[#5B5B5B]">
                                <td class="p-2 text-center">{index + 1}.</td>
                                <td class="p-2">{fas.nama}</td>
                                <td class="p-2">{fas.deskripsi}</td>
                                <td class="p-2 place-items-center">
                                    <img src="{env.PUBLIC_IMAGE_URL}/{fas.gambar}" alt="Gambar Fasilitas" class="w-[26px] h-[26px] object-cover">
                                </td>
                                <td class="p-2 justify-center items-center text-center flex gap-1">
                                    <button on:click={() => openEditModal(fas)} class="bg-[#00A8A8] p-1 rounded-md hover:brightness-90"><Icon icon="clarity:pencil-line" width="18" height="18"  style="color: #fff" /></button>
                                    <form method="post" action="?/hapus">
                                        <input type="hidden" name="id" id="id" value={fas.id} />
                                        <button type="submit" class="bg-[#F95D6A] p-1 rounded-md hover:brightness-90"><Icon icon="tabler:trash" width="18" height="18"  style="color: #fff" /></button>
                                    </form>
                                </td>
                            </tr>
                        {/each}
                    </tbody>
                </table>
            </div>
            {#if showModalAdd}
                <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div class="bg-white p-6 rounded-lg shadow-md w-[90%] max-w-lg">
                        <h2 class="font-poppins text-xl font-bold mb-4">Tambah Fasilitas</h2>
                        <form method="post" enctype="multipart/form-data" action="?/tambah" use:enhance={()=>{
                            closeModalAdd()
                            return async ({ result }) => {
                                await applyAction(result)
                                if(result.type === 'success') {
                                    window.location.reload()
                                }
                            }
                        }}>
                            <div class="mb-4">
                                <label for="nama" class="block font-poppins font-medium">Nama Fasilitas</label>
                                <input type="text" name="nama" bind:value={nama} class="w-full font-poppins border px-3 py-2 rounded-md mt-1">
                            </div>

                            <div class="mb-4">
                                <label for="deskripsi" class="block font-poppins font-medium">Deskripsi Fasilitas</label>
                                <textarea name="deskripsi" bind:value={deskripsi} class="w-full font-poppins border px-3 py-2 rounded-md mt-1"></textarea>
                            </div>

                            <div class="mb-4">
                                <label for="gambar" class="block font-poppins font-medium">Gambar Fasilitas</label>
                                <input type="file" name="gambar" bind:value={gambar} class="w-full font-poppins border px-3 py-2 rounded-md mt-1">
                            </div>

                            <div class="flex justify-end gap-2">
                                <button type="button" on:click={closeModalAdd} class="px-4 py-2 font-poppins border rounded-md bg-[#1B1F26B8] text-bright-white hover:brightness-90">Batal</button>
                                <button type="submit" class="px-4 py-2 bg-bluee font-poppins text-white rounded-md hover:brightness-90">
                                    Tambah
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            {/if}

            {#if showModalEdit}
                <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div class="bg-white p-6 rounded-lg shadow-md w-[90%] max-w-lg">
                        <h2 class="font-poppins text-xl font-bold mb-4">Edit Fasilitas</h2>
                        <form method="post" enctype="multipart/form-data" action="?/edit" use:enhance={()=>{
                            closeModalEdit()
                            return async ({ result }) => {
                                await applyAction(result)
                                if(result.type === 'success') {
                                    window.location.reload()
                                }
                            }
                        }}>
                            <input type="hidden" name="id" value={editingId} />
                            <div class="mb-4">
                                <label for="nama" class="block font-poppins font-medium">Nama Fasilitas</label>
                                <input type="text" name="nama" bind:value={nama} class="w-full font-poppins border px-3 py-2 rounded-md mt-1">
                            </div>

                            <div class="mb-4">
                                <label for="deskripsi" class="block font-poppins font-medium">Deskripsi Fasilitas</label>
                                <textarea name="deskripsi" bind:value={deskripsi} class="w-full font-poppins border px-3 py-2 rounded-md mt-1"></textarea>
                            </div>

                            <div class="mb-4">
                                <label for="gambar" class="block font-poppins font-medium">Gambar Fasilitas</label>
                                <input type="file" name="gambar" bind:value={gambar} class="w-full font-poppins border px-3 py-2 rounded-md mt-1">
                            </div>

                            <div class="flex justify-end gap-2">
                                <button type="button" on:click={closeModalEdit} class="px-4 py-2 font-poppins border rounded-md bg-[#1B1F26B8] text-bright-white hover:brightness-90">Batal</button>
                                <button type="submit" class="px-4 py-2 bg-bluee font-poppins text-white rounded-md hover:brightness-90">
                                    Simpan Perubahan
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            {/if}
        </div>
    </div>
</div>

