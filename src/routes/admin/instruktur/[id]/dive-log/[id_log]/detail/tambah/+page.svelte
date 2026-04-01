<script lang="ts">
	import Icon from '@iconify/svelte';

	const data = $props();
	const params = data.data.id;
    const id_member = data.data.id_member;

	// Informasi Dasar
	let nama = $state('');
	let tanggal: string | null = $state(null);
	let lokasi = $state('');

	// Informasi Teknis
	let jenis = $state('');
	let kedalaman_max = $state(null);
	let durasi = $state(null);
	let suhu_udara = $state(null);
	let suhu_permukaan = $state(null);
	let suhu_dasar = $state(null);

	// Peralatan
	let pakaian = $state('');
	let berat = $state(null);
	let status_berat = $state('');
	let peralatan_tambahan = $state('');
	let jenis_tangki = $state('');
	let ukuran_tangki = $state(null);
	let oksigen = $state(null);
	let nitrogen = $state(null);
	let helium = $state(null);
	let tekanan_awal = $state(null);
	let tekanan_akhir = $state(null);
	let volume_digunakan = $state(null);

	// Kondisi Selam
	let jenis_air = $state('');
	let jenis_perairan = $state('');
	let jarak_pandang = $state('');
	let visibilitas = $state(null);
	let gelombang_air = $state('');
	let arus_air = $state('');
	let hentakan_air = $state('');

	// Informasi Tambahan
	let nama_buddy = $state('');
	let nama_divemaster = $state('');
	let catatan = $state('');

	let error = $state('');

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
						bind:value={nama}
						placeholder="Nama penyelaman"
						class="font-poppins w-full rounded-md border border-gray-300 p-3 focus:outline-none "
					/>
				</div>
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Tanggal Penyelaman</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Masukan tanggal penyelaman</p>
					<input
						type="date"
						name="tanggal"
						bind:value={tanggal}
						placeholder="tanggal"
						class="font-poppins w-full rounded-md border border-gray-300 p-3 focus:outline-none "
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
						bind:value={lokasi}
						placeholder="Lokasi menyelam"
						class="font-poppins w-full rounded-md border border-gray-300 p-3 focus:outline-none "
					/>
				</div>
			</div>

			{#if error}
				<p class="text-red-500 font-medium mb-4">{error}</p>
			{/if}

			<!-- Button Aksi -->
			<div class="flex gap-4">
				<a href="/admin/instruktur/{id_member}/dive-log/{params}/detail"
					class="text-bright-white font-poppins rounded-md bg-[#3C3C43] bg-opacity-30 px-8 py-2 text-xl font-bold hover:brightness-90"
				>
					Kembali
				</a>
				<button
					on:click={() => {
						if (!nama || !tanggal || !lokasi) {
							error = 'Harap lengkapi semua kolom: Nama, Tanggal, dan Lokasi.';
						} else {
							error = '';
							informasiTeknis = true;
							informasiDasar = false;
						}
					}}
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
						bind:value={jenis}
						placeholder="Jenis penyelaman"
						class="font-poppins w-full rounded-md border border-gray-300 p-3 focus:outline-none "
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
							bind:value={kedalaman_max}
							placeholder="Kedalaman maksimum"
							class="font-poppins w-full p-3 focus:outline-none "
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
							bind:value={durasi}
							placeholder="Durasi penyelaman"
							class="font-poppins w-full p-3 focus:outline-none "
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
							name="suhu_udara"
							bind:value={suhu_udara}
							placeholder="Suhu udara"
							class="font-poppins w-full p-3 focus:outline-none "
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
							bind:value={suhu_permukaan}
							placeholder="Suhu permukaan"
							class="font-poppins w-full p-3 focus:outline-none "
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
							bind:value={suhu_dasar}
							placeholder="Suhu dasar"
							class="font-poppins w-full p-3 focus:outline-none "
						/>
						<span class="font-poppins px-4 font-medium text-[#5B5B5B]">°C</span>
					</div>
				</div>
			</div>

			{#if error}
				<p class="text-red-500 font-medium mb-4">{error}</p>
			{/if}

			<!-- Button Aksi -->
			<div class="flex gap-4">
				<button
					on:click={() => error = '' && (informasiDasar = true) && (informasiTeknis = false)}
					class="text-bright-white font-poppins rounded-md bg-[#3C3C43] bg-opacity-30 px-8 py-2 text-xl font-bold hover:brightness-90"
				>
					Kembali
				</button>
				<button
					on:click={() => {
						if (!jenis || !kedalaman_max || !durasi || !suhu_udara || !suhu_permukaan || !suhu_dasar) {
							error = 'Harap lengkapi semua kolom: Jenis Penyelaman, Kedalaman Maksimum, Durasi Penyelaman, Suhu Udara, Suhu Permukaan, dan Suhu Dasar.';
						} else {
							error = '';
							informasiTeknis = false;
							peralatan = true;
						}
					}}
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
						bind:value={pakaian}
						placeholder="Pakaian selam"
						class="font-poppins w-full rounded-md border border-gray-300 p-3 focus:outline-none "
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
								bind:value={berat}
								placeholder="Berat"
								class="font-poppins w-full p-3 focus:outline-none "
							/>
							<span class="font-poppins px-4 font-medium text-[#5B5B5B]">kg</span>
						</div>
						<select
							name="pemberat_status" bind:value={status_berat}
							class="font-poppins w-full rounded-md border border-gray-300 p-3"
						>
							<option selected disabled value="">Pilih status</option>
							<option value="Ringan">Ringan</option>
							<option value="Cukup">Cukup</option>
							<option value="Berat">Berat</option>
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
						name="peralatan_tambahan"
						bind:value={peralatan_tambahan}
						placeholder="Peralatan tambahan"
						class="font-poppins w-full rounded-md border border-gray-300 p-3 focus:outline-none "
					/>
				</div>
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Jenis Tangki</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Masukkan jenis tangki yang digunakan
					</p>
					<input
						type="text"
						name="jenis_tangki"
						bind:value={jenis_tangki}
						placeholder="Jenis tangki"
						class="font-poppins w-full rounded-md border border-gray-300 p-3 focus:outline-none "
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
							name="ukuran_tangki"
							bind:value={ukuran_tangki}
							placeholder="Ukuran tangki"
							class="font-poppins w-full p-3 focus:outline-none "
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
								bind:value={oksigen}
								placeholder="Oksigen"
								class="font-poppins w-full p-3 focus:outline-none "
							/>
							<span class="font-poppins px-4 font-medium text-[#5B5B5B]">%</span>
						</div>
						<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
							<input
								type="number"
								name="nitrogen"
								bind:value={nitrogen}
								placeholder="Nitrogen"
								class="font-poppins w-full p-3 focus:outline-none "
							/>
							<span class="font-poppins px-4 font-medium text-[#5B5B5B]">%</span>
						</div>
						<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
							<input
								type="number"
								name="helium"
								bind:value={helium}
								placeholder="Helium"
								class="font-poppins w-full p-3 focus:outline-none "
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
							bind:value={tekanan_awal}
							placeholder="Tekanan awal"
							class="font-poppins w-full p-3 focus:outline-none "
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
							bind:value={tekanan_akhir}
							placeholder="Tekanan akhir"
							class="font-poppins w-full p-3 focus:outline-none "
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
							bind:value={volume_digunakan}
							placeholder="Volume"
							class="font-poppins w-full p-3 focus:outline-none "
						/>
						<span class="font-poppins px-4 font-medium text-[#5B5B5B]">bar</span>
					</div>
				</div>
			</div>

			{#if error}
				<p class="text-red-500 font-medium mb-4">{error}</p>
			{/if}

			<!-- Button Aksi -->
			<div class="flex gap-4">
				<button
					on:click={() => error = '' && (informasiTeknis = true) && (peralatan = false)}
					class="text-bright-white font-poppins rounded-md bg-[#3C3C43] bg-opacity-30 px-8 py-2 text-xl font-bold hover:brightness-90"
				>
					Kembali
				</button>
				<button
					on:click={() => {
						if (!pakaian || !berat || !status_berat || !peralatan_tambahan || !jenis_tangki || !ukuran_tangki || !oksigen || !nitrogen || !helium || !tekanan_awal || !tekanan_akhir || !volume_digunakan) {
							error = 'Harap lengkapi semua kolom: Pakaian Selam, Pemberat, Peralatan Tambahan, Jenis Tangki, Ukuran Tangki, Campuran Gas (Oksigen, Nitrogen, Helium), Tekanan Awal, Tekanan Akhir, dan Volume yang digunakan.';
						} else {
							error = '';
							peralatan = false;
							kondisiSelam = true;
						}
					}}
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
						bind:value={jenis_air}
						placeholder="Jenis air"
						class="font-poppins w-full rounded-md border border-gray-300 p-3 focus:outline-none "
					/>
				</div>
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Jenis Perairan</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Masukkan jenis perairan</p>
					<input
						type="text"
						name="jenis_perairan"
						bind:value={jenis_perairan}
						placeholder="Jenis perairan"
						class="font-poppins w-full rounded-md border border-gray-300 p-3 focus:outline-none "
					/>
				</div>
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Jarak Pandang</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Masukkan jarak pandang</p>
					<input
						type="text"
						name="jarak_pandang"
						bind:value={jarak_pandang}
						placeholder="Jarak pandang"
						class="font-poppins w-full rounded-md border border-gray-300 p-3 focus:outline-none "
					/>
				</div>
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Visibilitas</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Jarak pandang mata</p>
					<div class="flex items-center overflow-hidden rounded-md border border-gray-300">
						<input
							type="number"
							name="jarak_pandang"
							bind:value={visibilitas}
							placeholder="Jarak pandang"
							class="font-poppins w-full p-3 focus:outline-none "
						/>
						<span class="font-poppins px-4 font-medium text-[#5B5B5B]">m</span>
					</div>
				</div>
				<div class="bg-bright-white col-span-2 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Gelombang Air</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Bagaimana gelombang airnya?</p>
					<select
						name="gelombang_air" bind:value={gelombang_air}
						class="font-poppins w-full rounded-md border border-gray-300 p-3"
					>
						<option value="" selected disabled>Pilih gelombang air</option>
						<option value="Rendah">Rendah</option>
						<option value="Sedang">Sedang</option>
						<option value="Tinggi">Tinggi</option>
					</select>
				</div>
				<div class="bg-bright-white col-span-2 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Arus Air</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Bagaimana arus airnya?</p>
					<select name="arus_air" bind:value={arus_air} class="font-poppins w-full rounded-md border border-gray-300 p-3">
						<option value="" selected disabled>Pilih arus air</option>
						<option value="Ringan">Ringan</option>
						<option value="Sedang">Sedang</option>
						<option value="Kuat">Kuat</option>
					</select>
				</div>
				<div class="bg-bright-white col-span-2 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Hentakan Air</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Bagaimana hentakan airnya?</p>
					<select
						name="hentakan_air" bind:value={hentakan_air}
						class="font-poppins w-full rounded-md border border-gray-300 p-3"
					>
						<option value="" selected disabled>Pilih hentakan air</option>
						<option value="Ringan">Ringan</option>
						<option value="Sedang">Sedang</option>
						<option value="Kuat">Kuat</option>
					</select>
				</div>
			</div>

			{#if error}
				<p class="text-red-500 font-medium mb-4">{error}</p>
			{/if}

			<!-- Button Aksi -->
			<div class="flex gap-4">
				<button
					on:click={() => error = '' && (peralatan = true) && (kondisiSelam = false)}
					class="text-bright-white font-poppins rounded-md bg-[#3C3C43] bg-opacity-30 px-8 py-2 text-xl font-bold hover:brightness-90"
				>
					Kembali
				</button>
				<button
					on:click={() => {
						if (!jenis_air || !jenis_perairan || !jarak_pandang || !visibilitas || !gelombang_air || !arus_air || !hentakan_air) {
							error = 'Harap lengkapi semua kolom: Jenis Air, Jenis Perairan, Jarak Pandang, Visibilitas, Gelombang Air, Arus Air, dan Hentakan Air.';
						} else {
							error = '';
							kondisiSelam = false;
							informasiTambahan = true;
						}
					}}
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
				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Nama Buddy</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Siapa nama buddy anda?</p>
					<input
						type="text"
						name="nama_buddy"
						bind:value={nama_buddy}
						placeholder="Nama buddy"
						class="font-poppins w-full rounded-md border border-gray-300 p-3 focus:outline-none "
					/>
				</div>

				<div class="bg-bright-white col-span-3 row-span-2 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Catatan</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">
						Apakah ada hal menarik saat anda menyelam?
					</p>
					<textarea
						name="catatan"
						rows="8"
						bind:value={catatan}
						placeholder="Catatan tambahan"
						class="font-poppins w-full resize-none rounded-md border border-gray-300 p-3 focus:outline-none "
					></textarea>
				</div>

				<div class="bg-bright-white col-span-3 rounded-xl p-6 shadow-md">
					<h2 class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">Nama Dive Master</h2>
					<p class="font-poppins mb-3 font-medium text-[#5B5B5B80]">Siapa nama dive master anda?</p>
					<input
						type="text"
						name="nama_divemaster"
						bind:value={nama_divemaster}
						placeholder="Nama dive master"
						class="font-poppins w-full rounded-md border border-gray-300 p-3 focus:outline-none "
					/>
				</div>
			</div>

			{#if error}
				<p class="text-red-500 font-medium mb-4">{error}</p>
			{/if}

			<!-- Button Aksi -->
			<div class="flex gap-4">
				<button
					on:click={() => error = '' && (kondisiSelam = true) && (informasiTambahan = false)}
					class="text-bright-white font-poppins rounded-md bg-[#3C3C43] bg-opacity-30 px-8 py-2 text-xl font-bold hover:brightness-90"
				>
					Kembali
				</button>
				<form action="?/tambah" method="post">
					<!-- Informasi Dasar -->
					<input type="hidden" name="nama" value={nama} />
					<input type="hidden" name="tanggal" value={tanggal} />
					<input type="hidden" name="lokasi" value={lokasi} />

					<!-- Informasi Teknis -->
					<input type="hidden" name="jenis" value={jenis} />
					<input type="hidden" name="kedalaman_max" value={kedalaman_max} />
					<input type="hidden" name="durasi" value={durasi} />
					<input type="hidden" name="suhu_udara" value={suhu_udara} />
					<input type="hidden" name="suhu_permukaan" value={suhu_permukaan} />
					<input type="hidden" name="suhu_dasar" value={suhu_dasar} />

					<!-- Peralatan -->
					<input type="hidden" name="pakaian" value={pakaian} />
					<input type="hidden" name="berat" value={berat} />
					<input type="hidden" name="status_berat" value={status_berat} />
					<input type="hidden" name="peralatan_tambahan" value={peralatan_tambahan} />
					<input type="hidden" name="jenis_tangki" value={jenis_tangki} />
					<input type="hidden" name="ukuran_tangki" value={ukuran_tangki} />
					<input type="hidden" name="oksigen" value={oksigen} />
					<input type="hidden" name="nitrogen" value={nitrogen} />
					<input type="hidden" name="helium" value={helium} />
					<input type="hidden" name="tekanan_awal" value={tekanan_awal} />
					<input type="hidden" name="tekanan_akhir" value={tekanan_akhir} />
					<input type="hidden" name="volume_digunakan" value={volume_digunakan} />

					<!-- Kondisi Selam -->
					<input type="hidden" name="jenis_air" value={jenis_air} />
					<input type="hidden" name="jenis_perairan" value={jenis_perairan} />
					<input type="hidden" name="jarak_pandang" value={jarak_pandang} />
					<input type="hidden" name="visibilitas" value={visibilitas} />
					<input type="hidden" name="gelombang_air" value={gelombang_air} />
					<input type="hidden" name="arus_air" value={arus_air} />
					<input type="hidden" name="hentakan_air" value={hentakan_air} />

					<!-- Informasi Tambahan -->
					<input type="hidden" name="nama_buddy" value={nama_buddy} />
					<input type="hidden" name="nama_divemaster" value={nama_divemaster} />
					<input type="hidden" name="catatan" value={catatan} />

					<button
						type="submit"
						class="text-bright-white font-poppins rounded-md bg-[#007AFF] px-10 py-2 text-xl font-bold hover:brightness-90"
						>
						Simpan
					</button>
				</form>
			</div>
		</div>
	{/if}
</div>
