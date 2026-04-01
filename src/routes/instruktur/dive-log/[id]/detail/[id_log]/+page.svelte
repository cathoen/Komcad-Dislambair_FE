<script lang="ts">
	import Icon from '@iconify/svelte';

	const data = $props();

	let log = data.data.diveLogData.data;
	$inspect(data);

	let nama = $state('');
	let tanggal: string | null = $state(null);

	function handleLanjut() {
		// Lakukan validasi atau navigasi
		console.log({ nama, tanggal });
	}

	let informasiDasar = $state(true);
	let informasiTeknis = $state(false);
	let peralatan = $state(false);
	let kondisiSelam = $state(false);
	let informasiTambahan = $state(false);
</script>

<div class="bg-bright-white flex min-h-screen flex-col py-12">
	<!-- Informasi Dasar -->
	{#if informasiDasar}
		<div class="mx-auto w-full max-w-6xl px-6">
			<!-- Progress Indicator -->
			<div class="mb-10 mt-4 flex place-items-center gap-8">
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="bg-background-blue flex h-10 w-10 items-center justify-center rounded-full text-white"
					>
						<Icon icon="mynaui:pencil" width="24" height="24" class="text-bright-white" />
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Informasi Dasar
					</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<div class="bg-bright-white h-4 w-4 rounded-full"></div>
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Informasi Teknis
					</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 mb-6 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<div class="bg-bright-white h-4 w-4 rounded-full"></div>
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">Peralatan</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<div class="bg-bright-white h-4 w-4 rounded-full"></div>
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Kondisi Selam
					</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<div class="bg-bright-white h-4 w-4 rounded-full"></div>
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Informasi Tambahan
					</p>
				</div>
			</div>

			<!-- Form -->
			<div class="mb-16 mt-4 grid w-full grid-cols-1 gap-6 md:grid-cols-6">
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Nama Penyelaman</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Berikan nama untuk penyelaman anda
					</p>
					<input
						type="text"
						name="nama"
						value="{log.nama}"
						placeholder="Nama penyelaman"
						readonly
						class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Tanggal Penyelaman</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Masukan tanggal penyelaman</p>
					<input
						type="date"
						name="tanggal"
						value="{log.tanggal.split('T')[0]}"
						placeholder="tanggal"
						readonly
						class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>
				<div class="bg-bright-white col-span-2 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Lokasi Menyelam</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Masukkan lokasi anda menyelam
					</p>
					<input
						type="text"
						name="lokasi"
						value="{log.lokasi}"
						placeholder="Lokasi menyelam"
						readonly
						class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>
			</div>

			<!-- Button Aksi -->
			<div class="flex gap-4">
				<a href="/instruktur/dive-log/{log.id_dive_log}/detail"
					class="text-bright-white font-poppins rounded-md bg-[#3C3C43] bg-opacity-30 px-8 py-2 text-xl font-bold hover:brightness-90"
				>
					Kembali
				</a>
				<button
					on:click={(informasiTeknis = true) && (informasiDasar = false)}
					class="text-bright-white font-poppins rounded-md bg-[#007AFF] px-10 py-2 text-xl font-bold hover:brightness-90"
				>
					Lanjut
				</button>
			</div>
		</div>
	{/if}

	<!-- Informasi Teknis -->
	{#if informasiTeknis}
		<div class="mx-auto w-full max-w-6xl px-6">
			<!-- Progress Indicator -->
			<div class="mx-auto mb-10 mt-4 flex w-full max-w-6xl place-items-center gap-8 px-6">
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<Icon icon="ic:round-check" width="24" height="24" class="text-bright-white" />
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Informasi Dasar
					</p>
				</div>
				<div class="col-span-4 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-3 flex flex-col items-center">
					<div
						class="bg-background-blue flex h-10 w-10 items-center justify-center rounded-full text-white"
					>
						<Icon icon="mynaui:pencil" width="24" height="24" class="text-bright-white" />
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Informasi Teknis
					</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 mb-6 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<div class="bg-bright-white h-4 w-4 rounded-full"></div>
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">Peralatan</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<div class="bg-bright-white h-4 w-4 rounded-full"></div>
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Kondisi Selam
					</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<div class="bg-bright-white h-4 w-4 rounded-full"></div>
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Informasi Tambahan
					</p>
				</div>
			</div>

			<!-- Form -->
			<div class="mb-16 mt-4 grid w-full grid-cols-1 gap-6 md:grid-cols-3">
				<div class="bg-bright-white rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Jenis Penyelaman</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Masukkan jenis penyelaman anda
					</p>
					<input
						type="text"
						name="jenis"
						value="{log.jenis}"
						readonly
						placeholder="Jenis penyelaman"
						class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>
				<div class="bg-bright-white rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Kedalaman Maksimum</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Kedalaman maksimum penyelaman
					</p>
					<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
						<input
							type="number"
							name="kedalaman_max"
							readonly
							value="{log.kedalaman_max}"
							placeholder="Kedalaman maksimum"
							class="font-poppins w-full p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
						<span class="font-poppins px-4 font-medium text-[#5B5B5B]">m</span>
					</div>
				</div>
				<div class="bg-bright-white rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Durasi Penyelaman</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Total durasi penyelaman</p>
					<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
						<input
							type="number"
							name="durasi"
							value="{log.durasi}"
							readonly
							placeholder="Durasi penyelaman"
							class="font-poppins w-full p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
						<span class="font-poppins px-4 font-medium text-[#5B5B5B]">min</span>
					</div>
				</div>
				<div class="bg-bright-white rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Suhu Udara</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Masukkan suhu udara</p>
					<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
						<input
							type="number"
							readonly
							name="suhu_udara"
							value="{log.suhu_udara}"
							placeholder="Suhu udara"
							class="font-poppins w-full p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
						<span class="font-poppins px-4 font-medium text-[#5B5B5B]">°C</span>
					</div>
				</div>
				<div class="bg-bright-white rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Suhu Permukaan</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Masukkan suhu permukaan</p>
					<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
						<input
							type="number"
							name="suhu_permukaan"
							readonly
							value="{log.suhu_permukaan}"
							placeholder="Suhu permukaan"
							class="font-poppins w-full p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
						<span class="font-poppins px-4 font-medium text-[#5B5B5B]">°C</span>
					</div>
				</div>
				<div class="bg-bright-white rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Suhu Dasar</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Masukkan suhu dasar</p>
					<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
						<input
							type="number"
							name="suhu_dasar"
							value="{log.suhu_dasar}"
							readonly
							placeholder="Suhu dasar"
							class="font-poppins w-full p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
						<span class="font-poppins px-4 font-medium text-[#5B5B5B]">°C</span>
					</div>
				</div>
			</div>

			<!-- Button Aksi -->
			<div class="flex gap-4">
				<button
					on:click={(informasiDasar = true) && (informasiTeknis = false)}
					class="text-bright-white font-poppins rounded-md bg-[#3C3C43] bg-opacity-30 px-8 py-2 text-xl font-bold hover:brightness-90"
				>
					Kembali
				</button>
				<button
					on:click={(peralatan = true) && (informasiTeknis = false)}
					class="text-bright-white font-poppins rounded-md bg-[#007AFF] px-10 py-2 text-xl font-bold hover:brightness-90"
				>
					Lanjut
				</button>
			</div>
		</div>
	{/if}

	<!-- Peralatan -->
	{#if peralatan}
		<div class="mx-auto w-full max-w-6xl px-6">
			<!-- Progress Indicator -->
			<div class="mx-auto mb-10 mt-4 flex w-full max-w-6xl place-items-center gap-8 px-6">
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<Icon icon="ic:round-check" width="24" height="24" class="text-bright-white" />
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Informasi Dasar
					</p>
				</div>
				<div class="col-span-4 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-3 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<Icon icon="ic:round-check" width="24" height="24" class="text-bright-white" />
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Informasi Teknis
					</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 mb-6 flex flex-col items-center">
					<div
						class="bg-background-blue flex h-10 w-10 items-center justify-center rounded-full text-white"
					>
						<Icon icon="mynaui:pencil" width="24" height="24" class="text-bright-white" />
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">Peralatan</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<div class="bg-bright-white h-4 w-4 rounded-full"></div>
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Kondisi Selam
					</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<div class="bg-bright-white h-4 w-4 rounded-full"></div>
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Informasi Tambahan
					</p>
				</div>
			</div>

			<!-- Form -->
			<div class="mb-16 mt-4 grid w-full grid-cols-1 gap-6 md:grid-cols-6">
				<div class="bg-bright-white col-span-2 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Pakaian Selam</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Masukkan jenis pakaian selam yang digunakan
					</p>
					<input
						type="text"
						name="pakaian"
						value="{log.pakaian}"
						readonly
						placeholder="Pakaian selam"
						class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>
				<div class="bg-bright-white col-span-2 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Pemberat</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Bagaimana pemberat saat menyelam
					</p>
					<div class="grid grid-cols-2 gap-2">
						<div class="flex w-full items-center overflow-hidden rounded-md border border-gray-300">
							<input
								type="number"
								name="pemberat"
								readonly
								value="{log.berat}"
								placeholder="Berat"
								class="font-poppins w-full p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
							/>
							<span class="font-poppins px-4 font-medium text-[#5B5B5B]">kg</span>
						</div>
						<select disabled
							name="pemberat_status"
							class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3"
						>
							<option selected={log.status_berat === 'Ringan'} value="Ringan">Ringan</option>
							<option selected={log.status_berat === 'Cukup'} value="Cukup">Cukup</option>
							<option selected={log.status_berat === 'Berat'} value="Berat">Berat</option>
						</select>
					</div>
				</div>
				<div class="bg-bright-white col-span-2 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Peralatan Tambahan</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Masukkan peralatan tambahan yang digunakan
					</p>
					<input
						type="text"
						readonly
						name="peralatan_tambahan"
						value="{log.peralatan_tambahan}"
						placeholder="Peralatan tambahan"
						class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Jenis Tangki</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Masukkan jenis tangki yang digunakan
					</p>
					<input
						type="text"
						readonly
						name="jenis_tangki"
						value="{log.jenis_tangki}"
						placeholder="Jenis tangki"
						class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Ukuran Tangki</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Masukkan ukuran tangki yang digunakan
					</p>
					<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
						<input
							type="number"
							readonly
							name="ukuran_tangki"
							value="{log.ukuran_tangki}"
							placeholder="Ukuran tangki"
							class="font-poppins w-full p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
						<span class="font-poppins px-4 font-medium text-[#5B5B5B]">liter</span>
					</div>
				</div>
				<div class="bg-bright-white col-span-6 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Campuran Gas</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Masukkan komposisi gas yang digunakan
					</p>
					<div class="grid grid-cols-3 gap-2">
						<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
							<input
								type="number"
								name="oksigen"
								readonly
								value="{log.oksigen}"
								placeholder="Oksigen"
								class="font-poppins w-full p-3 read-only:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500"
							/>
							<span class="font-poppins px-4 font-medium text-[#5B5B5B]">%</span>
						</div>
						<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
							<input
								type="number"
								name="nitrogen"
								value="{log.nitrogen}"
								placeholder="Nitrogen"
								readonly
								class="font-poppins w-full p-3 read-only:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500"
							/>
							<span class="font-poppins px-4 font-medium text-[#5B5B5B]">%</span>
						</div>
						<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
							<input
								type="number"
								name="helium"
								readonly
								value="{log.helium}"
								placeholder="Helium"
								class="font-poppins w-full p-3 read-only:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500"
							/>
							<span class="font-poppins px-4 font-medium text-[#5B5B5B]">%</span>
						</div>
					</div>
				</div>
				<div class="bg-bright-white col-span-2 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Tekanan Awal</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Volume awal sebelum melakukan penyelaman
					</p>
					<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
						<input
							type="number"
							name="tekanan_awal"
							readonly
							value="{log.tekanan_awal}"
							placeholder="Tekanan awal"
							class="font-poppins w-full p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
						<span class="font-poppins px-4 font-medium text-[#5B5B5B]">bar</span>
					</div>
				</div>
				<div class="bg-bright-white col-span-2 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Tekanan Akhir</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Sisa volume setelah melakukan penyelaman
					</p>
					<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
						<input
							type="number"
							name="tekanan_akhir"
							readonly
							value="{log.tekanan_akhir}"
							placeholder="Tekanan akhir"
							class="font-poppins w-full p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
						<span class="font-poppins px-4 font-medium text-[#5B5B5B]">bar</span>
					</div>
				</div>
				<div class="bg-bright-white col-span-2 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">
						Volume yang digunakan
					</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Volume yang digunakan selama menyelam
					</p>
					<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
						<input
							type="number"
							name="volume"
							readonly
							value="{log.volume_digunakan}"
							placeholder="Volume"
							class="font-poppins w-full p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
						<span class="font-poppins px-4 font-medium text-[#5B5B5B]">bar</span>
					</div>
				</div>
			</div>

			<!-- Button Aksi -->
			<div class="flex gap-4">
				<button
					on:click={(informasiTeknis = true) && (peralatan = false)}
					class="text-bright-white font-poppins rounded-md bg-[#3C3C43] bg-opacity-30 px-8 py-2 text-xl font-bold hover:brightness-90"
				>
					Kembali
				</button>
				<button
					on:click={(kondisiSelam = true) && (peralatan = false)}
					class="text-bright-white font-poppins rounded-md bg-[#007AFF] px-10 py-2 text-xl font-bold hover:brightness-90"
				>
					Lanjut
				</button>
			</div>
		</div>
	{/if}

	<!-- Kondisi Selam -->
	{#if kondisiSelam}
		<div class="mx-auto w-full max-w-6xl px-6">
			<!-- Progress Indicator -->
			<div class="mx-auto mb-10 mt-4 flex w-full max-w-6xl place-items-center gap-8 px-6">
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<Icon icon="ic:round-check" width="24" height="24" class="text-bright-white" />
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Informasi Dasar
					</p>
				</div>
				<div class="col-span-4 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-3 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<Icon icon="ic:round-check" width="24" height="24" class="text-bright-white" />
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Informasi Teknis
					</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 mb-6 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<Icon icon="ic:round-check" width="24" height="24" class="text-bright-white" />
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">Peralatan</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="bg-background-blue flex h-10 w-10 items-center justify-center rounded-full text-white"
					>
						<Icon icon="mynaui:pencil" width="24" height="24" class="text-bright-white" />
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Kondisi Selam
					</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<div class="bg-bright-white h-4 w-4 rounded-full"></div>
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Informasi Tambahan
					</p>
				</div>
			</div>

			<!-- Form -->
			<div class="mb-16 mt-4 grid w-full grid-cols-1 gap-6 md:grid-cols-6">
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Jenis Air</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Masukkan jenis air</p>
					<input
						type="text"
						name="jenis_air"
						value="{log.jenis_air}"
						placeholder="Jenis air"
						class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Jenis Perairan</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Masukkan jenis perairan</p>
					<input
						type="text"
						name="jenis_perairan"
						value="{log.jenis_perairan}"
						placeholder="Jenis perairan"
						class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Jarak Pandang</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Masukkan jarak pandang</p>
					<input
						type="text"
						name="jarak_pandang"
						value="{log.jarak_pandang}"
						placeholder="Jarak pandang"
						class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Visibilitas</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Jarak pandang mata</p>
					<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
						<input
							type="number"
							name="visibilitas"
							value="{log.visibilitas}"
							placeholder="Visibilitas"
							class="font-poppins w-full p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
						<span class="font-poppins px-4 font-medium text-[#5B5B5B]">m</span>
					</div>
				</div>
				<div class="bg-bright-white col-span-2 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Gelombang Air</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Bagaimana gelombang airnya?</p>
					<select
						name="gelombang_air"
						class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3"
					>
						<option selected={log.gelombang_air === 'Rendah'} value="Rendah">Rendah</option>
						<option selected={log.gelombang_air === 'Sedang'} value="Sedang">Sedang</option>
						<option selected={log.gelombang_air === 'Tinggi'} value="Tinggi">Tinggi</option>
					</select>
				</div>
				<div class="bg-bright-white col-span-2 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Arus Air</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Bagaimana arus airnya?</p>
					<select name="arus_air" class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3">
						<option selected={log.arus_air === 'Ringan'} value="Ringan">Ringan</option>
						<option selected={log.arus_air === 'Sedang'} value="Sedang">Sedang</option>
						<option selected={log.arus_air === 'Kuat'} value="Kuat">Kuat</option>
					</select>
				</div>
				<div class="bg-bright-white col-span-2 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Hentakan Air</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Bagaimana hentakan airnya?</p>
					<select
						name="hentakan_air"
						class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3"
					>
						<option selected={log.hentakan_air === 'Ringan'} value="Ringan">Ringan</option>
						<option selected={log.hentakan_air === 'Sedang'} value="Sedang">Sedang</option>
						<option selected={log.hentakan_air === 'Kuat'} value="Kuat">Kuat</option>
					</select>
				</div>
			</div>

			<!-- Button Aksi -->
			<div class="flex gap-4">
				<button
					on:click={(peralatan = true) && (kondisiSelam = false)}
					class="text-bright-white font-poppins rounded-md bg-[#3C3C43] bg-opacity-30 px-8 py-2 text-xl font-bold hover:brightness-90"
				>
					Kembali
				</button>
				<button
					on:click={(informasiTambahan = true) && (kondisiSelam = false)}
					class="text-bright-white font-poppins rounded-md bg-[#007AFF] px-10 py-2 text-xl font-bold hover:brightness-90"
				>
					Lanjut
				</button>
			</div>
		</div>
	{/if}

	<!-- Informasi Tambahan -->
	{#if informasiTambahan}
		<div class="mx-auto w-full max-w-6xl px-6">
			<!-- Progress Indicator -->
			<div class="mx-auto mb-10 mt-4 flex w-full max-w-6xl place-items-center gap-8 px-6">
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<Icon icon="ic:round-check" width="24" height="24" class="text-bright-white" />
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Informasi Dasar
					</p>
				</div>
				<div class="col-span-4 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-3 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<Icon icon="ic:round-check" width="24" height="24" class="text-bright-white" />
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Informasi Teknis
					</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 mb-6 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<Icon icon="ic:round-check" width="24" height="24" class="text-bright-white" />
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">Peralatan</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="flex h-10 w-10 place-items-center items-center justify-center rounded-full bg-[#5B5B5B]"
					>
						<Icon icon="ic:round-check" width="24" height="24" class="text-bright-white" />
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Kondisi Selam
					</p>
				</div>
				<div class="col-span-3 mb-10 h-0.5 w-full bg-gray-300"></div>
				<div class="col-span-2 flex flex-col items-center">
					<div
						class="bg-background-blue flex h-10 w-10 items-center justify-center rounded-full text-white"
					>
						<Icon icon="mynaui:pencil" width="24" height="24" class="text-bright-white" />
					</div>
					<p class="font-poppins mt-2 text-center text-sm font-medium text-[#5B5B5B]">
						Informasi Tambahan
					</p>
				</div>
			</div>

			<!-- Form -->
			<div class="mb-16 mt-4 grid w-full grid-cols-1 gap-6 md:grid-cols-6">
				<!-- Kiri atas: Nama Buddy -->
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Nama Buddy</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Siapa nama buddy anda?</p>
					<input
						type="text"
						name="nama_buddy"
						value="{log.nama_buddy}"
						placeholder="Nama buddy"
						class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>

				<!-- Kanan: Catatan -->
				<div class="bg-bright-white col-span-3 row-span-2 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Catatan</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Apakah ada hal menarik saat anda menyelam?
					</p>
					<textarea
						name="catatan"
						rows="8"
						value="{log.catatan}"
						placeholder="Catatan tambahan"
						class="font-poppins w-full resize-none rounded-md border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
					></textarea>
				</div>

				<!-- Kiri bawah: Nama Dive Master -->
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Nama Dive Master</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Siapa nama dive master anda?</p>
					<input
						type="text"
						name="nama_divemaster"
						value="{log.nama_divemaster}"
						placeholder="Nama dive master"
						class="font-poppins w-full rounded-md border read-only:cursor-not-allowed border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>
			</div>

			<!-- Button Aksi -->
			<div class="flex gap-4">
				<button
					on:click={(kondisiSelam = true) && (informasiTambahan = false)}
					class="text-bright-white font-poppins rounded-md bg-[#3C3C43] bg-opacity-30 px-8 py-2 text-xl font-bold hover:brightness-90"
				>
					Kembali
				</button>
				<a href="/instruktur/dive-log/{log.id_dive_log}/detail"
					on:click={handleLanjut}
					class="text-bright-white font-poppins rounded-md bg-[#007AFF] px-10 py-2 text-xl font-bold hover:brightness-90"
				>
					Selesai
				</a>
			</div>
		</div>
	{/if}
</div>
