<script lang="ts">
	import Sidebar from '$lib/components/SidebarAdmin.svelte';
	import Navbar from '$lib/components/NavbarAdmin.svelte';
	import Icon from '@iconify/svelte';
	import user from '$lib/assets/useradmin.png';
	import { PUBLIC_IMAGE_URL } from '$env/static/public';

	const data = $props();

	let mitra = data.data.mitraData.data;

	const role = data.data.roleData.data.tipe_admin;
	const profileImage = data.data.profileImageUrl ?? user;
	const profileName = data.data.profileName;

	let jam_operasional = $state([...mitra.jam_operasional]);
</script>

<div class="bg-bright-white flex">
	<Sidebar activeMenu="Manajemen Mitra" {role} />

	<Navbar profile={profileImage} nama={profileName} title="Mitra>Edit Mitra" />

	<div class="ml-[340px] w-full px-8 pb-12 pt-32">
		<div class="w-fit">
			<a
				href="/admin/mitra"
				class="font-poppins text-bright-white flex flex-shrink-0 items-center rounded-md border-2 bg-[#FF3B30] px-4 py-1 text-sm font-semibold lg:px-12 lg:text-lg"
			>
				Kembali
			</a>
		</div>

		<form action="?/edit" method="post" enctype="multipart/form-data">
			<input type="hidden" name="jam_operasional" value={JSON.stringify(jam_operasional)} />
			<div class="mt-8 grid w-full grid-cols-12 gap-4 rounded-lg border border-gray-300 p-6">
				<div class="col-span-6 w-full">
					<label for="nama" class="font-poppins text-sm font-medium">Nama Mitra</label>
					<input
						type="text"
						name="nama"
						id="nama"
						placeholder="Nama Mitra"
						value={mitra.nama_mitra}
						class="font-poppins w-full rounded-md border p-2 text-sm text-black shadow-md placeholder:text-[#5B5B5B]"
					/>
				</div>
				<div class="col-span-6">
					<label for="jenis" class="font-poppins text-sm font-medium">Jenis Mitra</label>
					<select name="jenis" id="jenis" class="w-full font-poppins text-sm placeholder:text-[#5B5B5B] text-black shadow-md rounded-md p-2 border">
                        <option disabled>Pilih Jenis Mitra</option>
                        <option selected={mitra.jenis === 'Dive Resort'} value="Dive Resort">Dive Resort</option>
                        <option selected={mitra.jenis === 'Dive Center'} value="Dive Center">Dive Center</option>
                        <option selected={mitra.jenis === 'Dive Shop'} value="Dive Shop">Dive Shop</option>
                    </select>
				</div>
				<div class="col-span-6">
					<label for="lokasi" class="font-poppins text-sm font-medium">Lokasi Mitra</label>
					<input
						type="text"
						name="lokasi"
						id="lokasi"
						placeholder="Daerah, Kota, Negara"
						value={mitra.lokasi}
						class="font-poppins w-full rounded-md border p-2 text-sm text-black shadow-md placeholder:text-[#5B5B5B]"
					/>
				</div>
				<div class="col-span-6">
					<label for="alamat" class="font-poppins text-sm font-medium">Alamat Mitra</label>
					<input
						type="text"
						name="alamat"
						id="alamat"
						placeholder="Alamat Lengkap Mitra"
						value={mitra.alamat}
						class="font-poppins w-full rounded-md border p-2 text-sm text-black shadow-md placeholder:text-[#5B5B5B]"
					/>
				</div>
				<div class="col-span-4 w-full">
					<label for="email" class="font-poppins text-sm font-medium">Email Mitra</label>
					<input
						type="email"
						name="email"
						id="email"
						placeholder="Email Mitra"
						value={mitra.username}
						class="font-poppins w-full rounded-md border p-2 text-sm text-black shadow-md placeholder:text-[#5B5B5B]"
					/>
				</div>
				<div class="col-span-4">
					<label for="no_telp" class="font-poppins text-sm font-medium">Nomor Telepon</label>
					<input
						type="text"
						name="no_telp"
						id="no_telp"
						placeholder="Nomor Telepon"
						value={mitra.no_telp}
						class="font-poppins w-full rounded-md border p-2 text-sm text-black shadow-md placeholder:text-[#5B5B5B]"
					/>
				</div>
				<div class="col-span-4">
					<label for="bahasa" class="font-poppins text-sm font-medium">Bahasa</label>
					<input
						type="text"
						name="bahasa"
						id="bahasa"
						placeholder="Bahasa yang digunakan"
						value={mitra.bahasa}
						class="font-poppins w-full rounded-md border p-2 text-sm text-black shadow-md placeholder:text-[#5B5B5B]"
					/>
				</div>
				<div class="col-span-12">
					<label for="deskripsi" class="font-poppins text-sm font-medium">Deskripsi Mitra</label>
					<textarea
						name="deskripsi"
						id="deskripsi"
						rows="3"
						placeholder="Deskripsi Mitra"
						value={mitra.deskripsi}
						class="font-poppins w-full rounded-md border p-2 text-sm text-black shadow-md placeholder:text-[#5B5B5B]"
					></textarea>
				</div>
				<div class="col-span-12">
					<label for="kegiatan" class="font-poppins text-sm font-medium"
						>Kegiatan yang Bisa Dilakukan</label
					>
					<textarea
						name="kegiatan"
						id="kegiatan"
						rows="3"
						placeholder="Kegiatan yang Bisa Dilakukan"
						value={mitra.kegiatan}
						class="font-poppins w-full rounded-md border p-2 text-sm text-black shadow-md placeholder:text-[#5B5B5B]"
					></textarea>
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
				<div class="col-span-8 ml-2 grid grid-cols-12 gap-2">
					<div class="col-span-4">
						<label for="instagram" class="font-poppins text-sm font-medium">Instagram</label>
						<input
							type="text"
							name="instagram"
							id="instagram"
							placeholder="Link akun instagram"
							value={mitra.instagram}
							class="font-poppins w-full rounded-md border p-2 text-sm text-black shadow-md placeholder:text-[#5B5B5B]"
						/>
					</div>
					<div class="col-span-4">
						<label for="facebook" class="font-poppins text-sm font-medium">Facebook</label>
						<input
							type="text"
							name="facebook"
							id="facebook"
							placeholder="Link akun facebook"
							value={mitra.facebook}
							class="font-poppins w-full rounded-md border p-2 text-sm text-black shadow-md placeholder:text-[#5B5B5B]"
						/>
					</div>
					<div class="col-span-4">
						<label for="tiktok" class="font-poppins text-sm font-medium">Tiktok</label>
						<input
							type="text"
							name="tiktok"
							id="tiktok"
							placeholder="Link akun tiktok"
							value={mitra.tiktok}
							class="font-poppins w-full rounded-md border p-2 text-sm text-black shadow-md placeholder:text-[#5B5B5B]"
						/>
					</div>
					<div class="col-span-6">
						<label for="foto1" class="font-poppins text-sm font-medium">Foto Acara 1</label>
						<input
							class="font-inter block w-full cursor-pointer rounded-md border text-gray-600 shadow-sm file:cursor-pointer file:rounded-l-md file:border-0 file:bg-gray-300 file:px-3 file:py-1"
							id="foto1"
							name="foto1"
							type="file"
							accept="image/*"
						/>
						<img src="{PUBLIC_IMAGE_URL}/{mitra.foto1}" alt={mitra.nama_mitra} class="mt-2 w-24" />
					</div>
					<div class="col-span-6">
						<label for="foto2" class="font-poppins text-sm font-medium">Foto Acara 2</label>
						<input
							class="font-inter block w-full cursor-pointer rounded-md border text-gray-600 shadow-sm file:cursor-pointer file:rounded-l-md file:border-0 file:bg-gray-300 file:px-3 file:py-1"
							id="foto2"
							name="foto2"
							type="file"
							accept="image/*"
						/>
						<img src="{PUBLIC_IMAGE_URL}/{mitra.foto2}" alt={mitra.nama_mitra} class="mt-2 w-24" />
					</div>
					<div class="col-span-6">
						<label for="foto3" class="font-poppins text-sm font-medium">Foto Acara 3</label>
						<input
							class="font-inter block w-full cursor-pointer rounded-md border text-gray-600 shadow-sm file:cursor-pointer file:rounded-l-md file:border-0 file:bg-gray-300 file:px-3 file:py-1"
							id="foto3"
							name="foto3"
							type="file"
							accept="image/*"
						/>
						<img src="{PUBLIC_IMAGE_URL}/{mitra.foto3}" alt={mitra.nama_mitra} class="mt-2 w-24" />
					</div>
					<div class="col-span-6">
						<label for="foto4" class="font-poppins text-sm font-medium">Foto Acara 4</label>
						<input
							class="font-inter block w-full cursor-pointer rounded-md border text-gray-600 shadow-sm file:cursor-pointer file:rounded-l-md file:border-0 file:bg-gray-300 file:px-3 file:py-1"
							id="foto4"
							name="foto4"
							type="file"
							accept="image/*"
						/>
						<img src="{PUBLIC_IMAGE_URL}/{mitra.foto4}" alt={mitra.nama_mitra} class="mt-2 w-24" />
					</div>
				</div>

				<div class="col-span-12">
					<button
						type="submit"
						class="text-bright-white font-poppins rounded-md bg-[#007AFF] px-12 py-2 text-base font-semibold hover:brightness-90"
						>Simpan</button
					>
				</div>
			</div>
		</form>
	</div>
</div>
