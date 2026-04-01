<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import TabNav from "$lib/components/TabNavAdminBeranda.svelte";
    import user from "$lib/assets/useradmin.png";
    import Icon from '@iconify/svelte';
	import { applyAction, enhance } from "$app/forms";
	import { invalidateAll } from "$app/navigation";

    const data = $props();
    const faqs = data.data.beranda.data;

    const role = data.data.roleData.data.tipe_admin;

    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;


    let showModalAdd = $state(false);
    let showModalEdit = $state(false);
	let editingId = $state<number | null>(null);

	let question = $state("");
	let answer = $state("");

    function openAddModal() {
		showModalAdd = true;
		editingId = null;
		question = "";
		answer = "";
	}

	function openEditModal(faq) {
		showModalEdit = true;
		editingId = faq.id_faq;
		question = faq.question;
		answer = faq.answer;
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

    <Navbar profile={profileImage} nama={profileName} title="Beranda>FAQ" />

    <div class="lg:pl-[376px] pt-28 lg:pt-32 px-4 lg:pr-9 pb-8">
        
        <TabNav activeTab="FAQ" />

        <div class="w-full my-8">
            <div class="p-6 overflow-y-auto border border-gray-300 shadow-md rounded-lg">
                <div class="flex justify-between items-center mb-6">
                    <h6 class="font-poppins font-semibold text-2xl text-black">FAQ</h6>
                    <button on:click={openAddModal} class="font-poppins font-semibold text-lg text-white bg-greenn rounded-md px-6 py-2 h-fit hover:brightness-90">+Tambah</button>
                </div>
                
                <table class="w-full border overflow-auto">
                    <colgroup>
                        <col class="w-[5%]" /> 
                        <col class="w-[43.5%]" />
                        <col class="w-[43.5%]" />
                        <col class="w-[8%]" /> 
                    </colgroup>
                    <thead class="bg-[#017CA340] bg-opacity-25 text-left">
                        <tr class="font-poppins text-base text-black">
                            <th class="p-2 text-center">No</th>
                            <th class="p-2">Pertanyaan</th>
                            <th class="p-2">Jawaban</th>
                            <th class="p-2 text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {#each faqs as faq, index}
                            <tr class="border-b font-poppins text-base text-[#5B5B5B]">
                                <td class="p-2 text-center">{index + 1}.</td>
                                <td class="p-2">{faq.question}</td>
                                <td class="p-2">{faq.answer}</td>
                                <td class="p-2 justify-center items-center text-center flex gap-1">
                                    <button on:click={() => openEditModal(faq)} class="bg-[#00A8A8] p-1 rounded-md hover:brightness-90"><Icon icon="clarity:pencil-line" width="18" height="18"  style="color: #fff" /></button>
                                    <form method="post" action="?/hapus">
                                        <input type="hidden" name="id" id="id" value={faq.id_faq} />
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
                        <h2 class="font-poppins text-xl font-bold mb-4">Tambah FAQ</h2>
                        <form method="post" action="?/tambah" use:enhance={()=>{
                            closeModalAdd()
                            return async ({ result }) => {
                                await applyAction(result)
                                if(result.type === 'success') {
                                    window.location.reload()
                                }
                            }
                        }}>
                            <div class="mb-4">
                                <label for="question" class="block font-poppins font-medium">Pertanyaan</label>
                                <textarea name="question" bind:value={question} class="w-full font-poppins border px-3 py-2 rounded-md mt-1"></textarea>
                            </div>

                            <div class="mb-4">
                                <label for="answer" class="block font-poppins font-medium">Jawaban</label>
                                <textarea name="answer" bind:value={answer} class="w-full font-poppins border px-3 py-2 rounded-md mt-1"></textarea>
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
                        <h2 class="font-poppins text-xl font-bold mb-4">Edit FAQ</h2>
                        <form method="post" action="?/edit" use:enhance={()=>{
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
                                <label for="question" class="block font-poppins font-medium">Pertanyaan</label>
                                <textarea name="question" bind:value={question} class="w-full font-poppins border px-3 py-2 rounded-md mt-1"></textarea>
                            </div>

                            <div class="mb-4">
                                <label for="answer" class="block font-poppins font-medium">Jawaban</label>
                                <textarea name="answer" bind:value={answer} class="w-full font-poppins border px-3 py-2 rounded-md mt-1"></textarea>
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

