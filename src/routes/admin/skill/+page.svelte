<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import Icon from '@iconify/svelte';
    import user from "$lib/assets/useradmin.png";
	import { PUBLIC_IMAGE_URL } from "$env/static/public";

    const data = $props();
    let skill = data.data.skillData.data

    const role = data.data.roleData.data.tipe_admin;
    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;
</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Manajemen Data Skill" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Daftar Skill" />

    <div class="ml-[340px] pt-32 px-8 pb-12 w-full">
        <div class="w-fit">
            <a href="/admin/skill/tambah" class="font-poppins font-medium text-sm lg:text-xl px-3 lg:px-4 py-1 rounded-md text-background-blue hover:bg-background-blue hover:text-bright-white border-2 border-background-blue flex items-center flex-shrink-0">
                +Tambah
            </a>
        </div>

        <div class="border rounded-lg border-gray-300 p-6 w-full mt-8">
            <div class="overflow-auto">
                <table class="min-w-full text-sm text-left font-poppins">
                    <thead class="bg-neutral-baby-blue text-gray-700 font-poppins font-sm font-semibold">
                        <tr>
                        <th class="p-4 text-center">No</th>
                        <th class="p-4 text-left">Nama Skill</th>
                        <th class="p-4 text-center">Deskripsi Skill</th>
                        <th class="p-4 text-center">Tingkat Kesulitan</th>
                        <th class="p-4 text-center">Gambar Skill</th>
                        <th class="p-4 text-center">Aksi</th>
                        <th class="p-4 text-center">Detail</th>
                        </tr>
                    </thead>
                    <tbody class="font-poppins font-sm">
                        {#each skill as item, index}
                        <tr>
                            <td class="py-6 px-4 border-t text-center">{index + 1}</td>
                            <td class="py-6 px-4 border-t text-left">{item.nama}</td>
                            <td class="py-6 px-4 border-t text-center">{item.deskripsi}</td>
                            <td class="py-6 px-4 border-t text-center">{item.tingkat_kesulitan}</td>
                            <td class="py-6 px-4 border-t place-items-center"><img src="{PUBLIC_IMAGE_URL}/{item.gambar_skill}" alt="Gambar Skill" class="w-12 h-auto object-cover"></td>
                            <td class="py-6 px-4 border-t text-center">
                                <form method="post" action="?/hapus">
                                    <input type="hidden" name="id" id="id" value={item.id} />
                                    <button type="submit" class="bg-[#F95D6A] p-1 rounded-md hover:brightness-90"><Icon icon="tabler:trash" width="18" height="18"  style="color: #fff" /></button>
                                </form>
                            </td>
                            <td class="py-6 px-4 border-t text-center">
                                <div class="flex justify-center items-center">
                                    <a href="/admin/skill/{item.id}">
                                        <Icon icon="proicons:more" width="24" height="24" style="color: black" />
                                    </a>
                                </div>
                            </td>   
                        </tr>
                        {/each}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</div>

