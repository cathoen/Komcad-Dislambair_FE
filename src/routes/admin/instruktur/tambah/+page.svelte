<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import user from "$lib/assets/useradmin.png";
	import Icon from "@iconify/svelte";

    const data = $props();

    const role = data.data.roleData.data.tipe_admin;
    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

    let bulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    let tanggal = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31];
    let gender = ["Laki-laki", "Perempuan"];

</script>


<div class="flex bg-neutral-baby-blue min-h-screen">
    <Sidebar activeMenu="Manajemen Instruktur" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Instruktur>Tambah Instruktur" />

    <div class="ml-[340px] pt-32 px-8 pb-12 w-full">
        <div class="w-fit">
            <a href="/admin/instruktur" class="font-poppins font-semibold text-sm lg:text-lg px-4 lg:px-12 py-1 rounded-md text-bright-white border-2 bg-[#FF3B30] flex items-center flex-shrink-0">
                Kembali
            </a>
        </div>

            <!-- Foto Profil -->
            <!-- <div class="mt-4">
                <h3 class="font-poppins font-semibold text-2xl text-black">Foto Profil</h3>
                <div class="flex gap-2 items-center mt-2 bg-bright-white rounded-lg px-4 py-3">
                    <input class="block w-full border font-inter rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="profil" name="profil" type="file" accept="image/*">
                </div>
            </div> -->

            <!-- Profil -->
            <div class="mt-4 bg-bright-white rounded-lg px-8 py-10 w-full">
                <form action="?/tambah" method="post">
                    <div class="flex gap-8">
                        <!-- Biodata -->
                        <div class="w-full">
                            <h4 class="text-black font-poppins font-semibold text-2xl mb-2">Biodata</h4>
                            <div class="grid gap-2 mb-2 grid-cols-6">
                                <div class="col-span-6">
                                    <label for="nama" class="font-poppins font-medium text-lg text-[#5B5B5B]">Nama Lengkap</label>
                                    <input type="text" name="nama" id="nama" placeholder="Nama Lengkap" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>
                                <div class="col-span-6">
                                    <label for="noreg" class="font-poppins font-medium text-lg text-[#5B5B5B]">No Registrasi</label>
                                    <input type="text" name="noreg" id="noreg" placeholder="No Registrasi" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>
                            
                                <div class="col-span-3">
                                    <label for="tempat_lahir" class="font-poppins font-medium text-lg text-[#5B5B5B]">Tempat Lahir</label>
                                    <input type="text" name="tempat_lahir" id="tempat_lahir" placeholder="Tempat Lahir" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>

                                <div class="col-span-3">
                                    <label for="jenis_kelamin" class="font-poppins font-medium text-lg text-[#5B5B5B]">Jenis Kelamin</label>
                                    <select name="jenis_kelamin" id="jenis_kelamin" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                        {#each gender as g}
                                            <option value={g}>{g}</option>
                                        {/each}
                                </div>

                                <div class="col-span-2">
                                    <label for="tgl_lahir" class="font-poppins font-medium text-lg text-[#5B5B5B]">Tanggal Lahir</label>
                                    <select name="tgl_lahir" id="tgl_lahir" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                        {#each tanggal as t}
                                            <option value={t}>{t}</option>
                                        {/each}
                                    </select>  
                                </div>

                                <div class="col-span-2">
                                    <label for="bln_lahir" class="font-poppins font-medium text-lg text-[#5B5B5B]">Bulan Lahir</label>
                                    <select name="bln_lahir" id="bln_lahir" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                        {#each bulan as b, i}
                                            <option value={i + 1}>{b}</option>
                                        {/each}
                                    </select>                                    
                                </div>

                                <div class="col-span-2">
                                    <label for="thn_lahir" class="font-poppins font-medium text-lg text-[#5B5B5B]">Tahun Lahir</label>
                                    <input type="number" name="thn_lahir" id="thn_lahir" min="1900" placeholder="Tahun Lahir" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>

                                <div class="col-span-3">
                                    <label for="no_telp" class="font-poppins font-medium text-lg text-[#5B5B5B]">Nomor Telepon</label>
                                    <input type="text" name="no_telp" id="no_telp" maxlength="13" placeholder="Nomor Telepon" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>

                                <div class="col-span-3">
                                    <label for="email" class="font-poppins font-medium text-lg text-[#5B5B5B]">Alamat Email</label>
                                    <input type="email" name="email" id="email" placeholder="Alamat Email" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>

                            </div>
                        </div>

                        <!-- Alamat -->
                        <div class="w-full">
                            <h4 class="text-black font-poppins font-semibold text-2xl mb-2">Alamat Anda</h4>
                            <label for="kota" class="font-poppins font-medium text-lg text-[#5B5B5B]">Kota</label>
                            <input type="text" name="kota" id="kota" placeholder="Kota" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full mb-2">
                            <label for="alamat" class="font-poppins font-medium text-lg text-[#5B5B5B]">Alamat</label>
                            <input type="text" name="alamat" id="alamat" placeholder="Alamat" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full mb-2">
                            <label for="kode_pos" class="font-poppins font-medium text-lg text-[#5B5B5B]">Kode Pos</label>
                            <input type="text" name="kode_pos" id="kode_pos" minlength="5" maxlength="5"placeholder="Kode Pos" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full mb-2">
                        </div>
                    </div>
                    <button type="submit" class="bg-[#007AFF] text-bright-white py-2 px-8 rounded-lg font-poppins font-bold text-xl mt-4">
                    Simpan</button>
                </form>
            </div>
    </div>
</div>
