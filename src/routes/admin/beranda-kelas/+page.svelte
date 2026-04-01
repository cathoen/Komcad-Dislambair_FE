<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import TabNav from "$lib/components/TabNavAdminBeranda.svelte";
    import Icon from '@iconify/svelte';
    import user from "$lib/assets/useradmin.png";
	import { applyAction, enhance } from "$app/forms";
	import { env } from "$env/dynamic/public";

    const data = $props();
    const kelas = data.data.beranda;

    const role = data.data.roleData.data.tipe_admin;

    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

</script>

<div class="flex bg-bright-white w-full">
    <Sidebar activeMenu="Beranda" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Beranda>Kelas" />

    <div class="lg:pl-[376px] pt-28 lg:pt-32 px-4 lg:pr-9 pb-8">
        
        <TabNav activeTab="Kelas" />

        <div class="mt-8 border border-gray-300 shadow-md rounded-lg px-12 py-8 w-2/3">
            <form method="post" use:enhance={()=>{
                return async ({ result }) => {
                    console.log("result", result);
                    await applyAction(result)
                    if(result.type === 'success') {
                        window.location.reload()
                    }
                }
            }}>
                <div class="grid grid-cols-3 gap-2">
                    <div class="col-span-1">
                        <label for="kls1" class="font-poppins font-semibold text-xl text-black">Kelas 1</label>
                    </div>
                    <div class="col-span-2">
                        <div class="relative w-full">
                            <select name="kls1" id="kls1"
                                class="block w-full font-inter text-lg text-black shadow-md rounded-lg px-4 py-1 border appearance-none pr-10">
                                <option value="0" disabled selected>Pilih kelas 1</option>
                                {#each kelas as k}
                                    {#if k.pilih == 1}
                                        <option value={k.id_kelas} selected>{k.nama_kelas}</option>
                                    {:else}
                                        <option value={k.id_kelas}>{k.nama_kelas}</option>
                                    {/if}
                                {/each}
                            </select>
                            <div class="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                                <Icon icon="mingcute:search-line" width="18" height="18"  style="color: #5B5B5B" />
                            </div>
                        </div>                    
                    </div>
                    <div class="col-span-1 mt-2">
                        <label for="kls2" class="font-poppins font-semibold text-xl text-black">Kelas 2</label>
                    </div>
                    <div class="col-span-2 mt-2">
                        <div class="relative w-full">
                            <select name="kls2" id="kls2"
                                class="block w-full font-inter text-lg text-black shadow-md rounded-lg px-4 py-1 border appearance-none pr-10">
                                <option value="0" disabled selected>Pilih kelas 2</option>
                                {#each kelas as k}
                                    {#if k.pilih == 2}
                                        <option value={k.id_kelas} selected>{k.nama_kelas}</option>
                                    {:else}
                                        <option value={k.id_kelas}>{k.nama_kelas}</option>
                                    {/if}
                                {/each}
                            </select>
                            <div class="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                                <Icon icon="mingcute:search-line" width="18" height="18"  style="color: #5B5B5B" />
                            </div>
                        </div>   
                    </div>
                    <div class="col-span-1 mt-2">
                        <label for="kls3" class="font-poppins font-semibold text-xl text-black">Kelas 3</label>
                    </div>
                    <div class="col-span-2 mt-2">
                        <div class="relative w-full">
                            <select name="kls3" id="kls3"
                                class="block w-full font-inter text-lg text-black shadow-md rounded-lg px-4 py-1 border appearance-none pr-10">
                                <option value="0" disabled selected>Pilih kelas 3</option>
                                {#each kelas as k}
                                    {#if k.pilih == 3}
                                        <option value={k.id_kelas} selected>{k.nama_kelas}</option>
                                    {:else}
                                        <option value={k.id_kelas}>{k.nama_kelas}</option>
                                    {/if}
                                {/each}
                            </select>
                            <div class="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                                <Icon icon="mingcute:search-line" width="18" height="18"  style="color: #5B5B5B" />
                            </div>
                        </div>   
                    </div>
                    <div class="col-span-1 mt-2">
                        <label for="kls4" class="font-poppins font-semibold text-xl text-black">Kelas 4</label>
                    </div>
                    <div class="col-span-2 mt-2">
                        <div class="relative w-full">
                            <select name="kls4" id="kls4"
                                class="block w-full font-inter text-lg text-black shadow-md rounded-lg px-4 py-1 border appearance-none pr-10">
                                <option value="0" disabled selected>Pilih kelas 4</option>
                                {#each kelas as k}
                                    {#if k.pilih == 4}
                                        <option value={k.id_kelas} selected>{k.nama_kelas}</option>
                                    {:else}
                                        <option value={k.id_kelas}>{k.nama_kelas}</option>
                                    {/if}
                                {/each}
                            </select>
                            <div class="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                                <Icon icon="mingcute:search-line" width="18" height="18"  style="color: #5B5B5B" />
                            </div>
                        </div>   
                    </div>
                    <div class="col-span-3 mt-4 flex justify-end">
                        <button type="submit" class="bg-bluee text-bright-white py-2 px-12 rounded-md font-poppins font-semibold text-lg">Simpan</button>
                    </div>
                </div>
            </form>
        </div>

        <div class="w-full my-8">
            <h6 class="font-poppins font-semibold text-2xl text-black mb-8">Preview</h6>

            <!-- Kelas -->
            <div class="place-items-center">
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 place-items-center pb-6">
                    {#each kelas as kls}
                        {#if kls.pilih != 0 && kls.pilih < 5}
                            <!-- Card -->
                            <div class="flex flex-col card rounded-2xl shadow-lg bg-white w-full max-w-[372px]">
                                <img src="{env.PUBLIC_IMAGE_URL}/{kls.foto}" alt="{kls.nama_kelas}" class="w-full h-[270px] object-cover rounded-t-2xl">
                                <div class="py-4 px-6">
                                    <h5 class="text-primary-blue subjudulformal">{kls.nama_kelas}</h5>
                                    <p class="font-poppins text-[12px] mb-4">{kls.lokasi}</p>
                                </div>
                                <a href={`/admin/beranda-kelas/`} class="p-4 font-poppins font-medium text-[18px] text-center text-accent-light-orange underline mt-auto">Pesan Sekarang</a>
                            </div>
                        {/if}
                    {/each}
                </div>
            </div>
        </div>
    </div>
</div>

