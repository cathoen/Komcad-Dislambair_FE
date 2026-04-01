<script lang="ts">
    import Sidebar from "$lib/components/SidebarAdmin.svelte";
    import Navbar from "$lib/components/NavbarAdmin.svelte";
    import user from "$lib/assets/useradmin.png";

    const data = $props();

    const role = data.data.roleData.data.tipe_admin;
    const profileImage = data.data.profileImageUrl ?? user;
    const profileName = data.data.profileName;

    let jamOper = [
        { hari: "Senin", jam_buka: "", jam_tutup: "", libur: false },
        { hari: "Selasa", jam_buka: "", jam_tutup: "", libur: false },
        { hari: "Rabu", jam_buka: "", jam_tutup: "", libur: false },
        { hari: "Kamis", jam_buka: "", jam_tutup: "", libur: false },
        { hari: "Jumat", jam_buka: "", jam_tutup: "", libur: false },
        { hari: "Sabtu", jam_buka: "", jam_tutup: "", libur: false },
        { hari: "Minggu", jam_buka: "", jam_tutup: "", libur: false },
    ]
    let jam_operasional = $state([...jamOper]);
</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Manajemen Mitra" {role} />

    <Navbar profile={profileImage} nama={profileName} title="Mitra>Tambah Mitra" />

    <div class="ml-[340px] pt-32 px-8 pb-12 w-full">
        <div class="w-fit">
            <a href="/admin/mitra" class="font-poppins font-semibold text-sm lg:text-lg px-4 lg:px-12 py-1 rounded-md text-bright-white border-2 bg-[#FF3B30] flex items-center flex-shrink-0">
                Kembali
            </a>
        </div>

        <form action="?/tambah" method="post" enctype="multipart/form-data">
            <input type="hidden" name="jam_operasional" value={JSON.stringify(jam_operasional)}>
            <div class="border rounded-lg border-gray-300 p-6 w-full mt-8 grid grid-cols-12 gap-4">
                <div class="col-span-6 w-full">
                    <label for="nama" class="font-poppins font-medium text-sm">Nama Mitra</label>
                    <input type="text" name="nama" id="nama" placeholder="Nama Mitra" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-6">
                    <label for="jenis" class="font-poppins font-medium text-sm">Jenis Mitra</label>
                    <select name="jenis" id="jenis" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                        <option selected disabled>Pilih Jenis Mitra</option>
                        <option value="Dive Resort">Dive Resort</option>
                        <option value="Dive Center">Dive Center</option>
                        <option value="Dive Shop">Dive Shop</option>
                    </select>
                </div>
                <div class="col-span-6">
                    <label for="lokasi" class="font-poppins font-medium text-sm">Lokasi Mitra</label>
                    <input type="text" name="lokasi" id="lokasi" placeholder="Daerah, Kota, Negara" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-6">
                    <label for="alamat" class="font-poppins font-medium text-sm">Alamat Mitra</label>
                    <input type="text" name="alamat" id="alamat" placeholder="Alamat Lengkap Mitra" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-4 w-full">
                    <label for="email" class="font-poppins font-medium text-sm">Email Mitra</label>
                    <input type="email" name="email" id="email" placeholder="Email Mitra" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-4">
                    <label for="no_telp" class="font-poppins font-medium text-sm">Nomor Telepon</label>
                    <input type="text" name="no_telp" id="no_telp" placeholder="Nomor Telepon" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-4">
                    <label for="bahasa" class="font-poppins font-medium text-sm">Bahasa</label>
                    <input type="text" name="bahasa" id="bahasa" placeholder="Bahasa yang digunakan" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                </div>
                <div class="col-span-12">
                    <label for="deskripsi" class="font-poppins font-medium text-sm">Deskripsi Mitra</label>
                    <textarea name="deskripsi" id="deskripsi" rows="3" placeholder="Deskripsi Mitra" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border"></textarea>
                </div>
                <div class="col-span-12">
                    <label for="kegiatan" class="font-poppins font-medium text-sm">Kegiatan yang Bisa Dilakukan</label>
                    <textarea name="kegiatan" id="kegiatan" rows="3" placeholder="Kegiatan yang Bisa Dilakukan" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border"></textarea>
                </div>
                <div class="col-span-4">
					<label for="jam" class="font-poppins mb-2 block text-sm font-medium"
						>Jam Operasional</label
					>
					<div class="grid grid-cols-10 gap-2">
						<div
							class="font-poppins col-span-2 mt-7 flex flex-col gap-2 text-sm font-medium text-[#5B5B5B]"
						></div>
						<div class="col-span-3 flex flex-col gap-2 text-center">
							<p class="font-poppins text-sm font-medium text-[#5B5B5B]">Jam Buka</p>
						</div>
						<div class="col-span-3 flex flex-col gap-2 text-center">
							<p class="font-poppins text-sm font-medium text-[#5B5B5B]">Jam Tutup</p>
						</div>
					</div>
					<div class="grid grid-cols-10 gap-2">
						{#each jam_operasional as jam, i}
							<div
								class="font-poppins col-span-2 flex flex-col gap-2 text-sm font-medium text-[#5B5B5B]"
							>
								<span class="p-2">{jam.hari}</span>
							</div>

							<div class="col-span-3 flex flex-col gap-2 text-center">
								<input
									type="time"
									class="rounded-md border p-1"
									bind:value={jam_operasional[i].jam_buka}
									disabled={jam_operasional[i].libur}
								/>
							</div>

							<div class="col-span-3 flex flex-col gap-2 text-center">
								<input
									type="time"
									class="rounded-md border p-1"
									bind:value={jam_operasional[i].jam_tutup}
									disabled={jam_operasional[i].libur}
								/>
							</div>

							<div
								class="font-poppins col-span-2 flex flex-col gap-2 pl-1 text-sm font-medium text-[#5B5B5B]"
							>
								<label class="font-poppins col-span-1 flex items-center gap-2 p-2 text-sm">
									<input type="checkbox" 
                                    bind:checked={jam_operasional[i].libur}
                                    on:change={() => {
                                        if (jam_operasional[i].libur) {
                                        jam_operasional[i].jam_buka = '';
                                        jam_operasional[i].jam_tutup = '';
                                        }
                                    }}
                                     />
									Tutup
								</label>
							</div>
						{/each}
					</div>
				</div>
                <div class="col-span-8 grid grid-cols-12 gap-2 ml-2">
                    <div class="col-span-4">
                        <label for="instagram" class="font-poppins font-medium text-sm">Instagram</label>
                        <input type="text" name="instagram" id="instagram" placeholder="Link akun instagram" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-4">
                        <label for="facebook" class="font-poppins font-medium text-sm">Facebook</label>
                        <input type="text" name="facebook" id="facebook" placeholder="Link akun facebook" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-4">
                        <label for="tiktok" class="font-poppins font-medium text-sm">Tiktok</label>
                        <input type="text" name="tiktok" id="tiktok" placeholder="Link akun tiktok" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                    </div>
                    <div class="col-span-6">
                        <label for="foto1" class="font-poppins font-medium text-sm">Foto Mitra 1</label>
                        <input class="block w-full border font-inter rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto1" name="foto1" type="file" accept="image/*">
                    </div>
                    <div class="col-span-6">
                        <label for="foto2" class="font-poppins font-medium text-sm">Foto Mitra 2</label>
                        <input class="block w-full border font-inter rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto2" name="foto2" type="file" accept="image/*">
                    </div>
                    <div class="col-span-6">
                        <label for="foto3" class="font-poppins font-medium text-sm">Foto Mitra 3</label>
                        <input class="block w-full border font-inter rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto3" name="foto3" type="file" accept="image/*">
                    </div>
                    <div class="col-span-6">
                        <label for="foto4" class="font-poppins font-medium text-sm">Foto Mitra 4</label>
                        <input class="block w-full border font-inter rounded-md shadow-sm text-gray-600 cursor-pointer file:bg-gray-300 file:border-0 file:px-3 file:py-1 file:rounded-l-md file:cursor-pointer" id="foto4" name="foto4" type="file" accept="image/*">
                    </div>
                </div>
                
                <div class="col-span-12">
                    <button type="submit" class="bg-[#007AFF] text-bright-white font-poppins font-semibold text-base rounded-md px-12 py-2 hover:brightness-90">Simpan</button>
                </div>     
            </div>
        </form>
    </div>
</div>

