<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import user from "$lib/assets/useradmin.png";

    const data = $props();
    const admin = data.data.adminData.data;

    const role = data.data.roleData.data.tipe_admin;
    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;
</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Manajemen Admin" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Admin>Tambah Admin" />

    <div class="ml-[340px] pt-32 px-8 pb-12 w-full">
        <div class="w-fit">
            <a href="/admin/admin" class="font-poppins font-semibold text-sm lg:text-lg px-4 lg:px-12 py-1 rounded-md text-bright-white border-2 bg-[#FF3B30] flex items-center flex-shrink-0">
                Kembali
            </a>
        </div>

        <form action="?/ubah" method="post">
            <div class="border rounded-lg border-gray-300 p-6 w-full mt-8 grid grid-cols-12 gap-4">
                <div class="col-span-4 w-full">
                    <label for="nama" class="font-poppins font-medium text-sm">Nama Admin</label>
                    <input type="text" name="nama" id="nama" value={admin.nama} placeholder="Nama Admin" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-4">
                    <label for="username" class="font-poppins font-medium text-sm">Email</label>
                    <input type="text" name="username" id="username" value={admin.username} placeholder="Email" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-4">
                    <label for="no_telp" class="font-poppins font-medium text-sm">Nomor Telepon</label>
                    <input type="text" name="no_telp" id="no_telp" value={admin.no_telp} placeholder="Nomor Telepon" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-4">
                    <label for="gender" class="font-poppins font-medium text-sm">Gender</label>
                    <select name="gender" id="gender" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                        <option selected={admin.gender === 'Laki-laki'} value="Laki-laki">Laki-laki</option>
                        <option selected={admin.gender === 'Perempuan'} value="Perempuan">Perempuan</option>
                    </select>
                </div>
                <div class="col-span-4">
                    <label for="asal" class="font-poppins font-medium text-sm">Asal Kota</label>
                    <input type="text" name="asal" id="asal" value={admin.asal} placeholder="Asal Kota" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-4">
                    <label for="tipe_admin" class="font-poppins font-medium text-sm">Tipe Admin</label>
                    <select name="tipe_admin" id="tipe_admin" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                        <option selected={admin.tipe_admin === 'Admin'} value="Admin">Admin</option>
                        <option selected={admin.tipe_admin === 'Super Admin'} value="Super Admin">Super Admin</option>
                    </select>
                </div>
                <div class="col-span-12">
                    <button type="submit" class="bg-[#007AFF] mt-2 text-bright-white font-poppins font-semibold text-base rounded-md px-12 py-2 hover:brightness-90">Simpan</button>
                </div>     
            </div>
        </form>
    </div>
</div>

