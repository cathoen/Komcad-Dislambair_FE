<script lang="ts">
	import Icon from "@iconify/svelte";

    const data = $props();
    $inspect(data);
    let dataa = data.data.diveLogData.data;
    const profile = data.data.biodataData.data;

	let namaKegiatan = $state(dataa.nama);
	let tanggalMulai: string | null = $state(dataa.tanggal_mulai.split('T')[0]);
	let tanggalSelesai: string | null = $state(dataa.tanggal_selesai.split('T')[0]);
</script>

<div class="min-h-screen bg-bright-white flex flex-col items-center py-12 px-6">
	<!-- Progress Indicator -->
	<div class="items-center grid grid-cols-10 gap-4 mb-10 mt-4">
		<div class="flex flex-col items-center col-span-3">
			<div class="bg-background-blue text-white w-10 h-10 flex items-center justify-center rounded-full">
				<Icon icon="mynaui:pencil" width="24" height="24"  class="text-bright-white" />
			</div>
			<p class="text-sm font-poppins font-medium text-[#5B5B5B] mt-2">Informasi Kegiatan</p>
		</div>
		<div class="w-full h-0.5 bg-gray-300 mb-4 col-span-4"></div>
		<div class="flex flex-col items-center col-span-3">
			<div class="w-10 h-10 flex items-center place-items-center justify-center rounded-full bg-[#5B5B5B]">
				<div class="w-4 h-4 rounded-full bg-bright-white"></div>
			</div>
			<p class="text-sm font-poppins font-medium text-[#5B5B5B] mt-2">Tambah Dive</p>
		</div>
	</div>

	<!-- Form -->
	<div class="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 mt-4">
        <div class="w-full grid grid-cols-2 col-span-2 place-items-center mb-4">
            <div class="place-items-center gap-2 flex">
                <input type="radio" name="tipe" id="real_dive" value="Real Dive" class="w-5 h-5 mr-1 disabled:cursor-not-allowed" checked={dataa.type === "Real Dive"} disabled>
                <label for="real_dive" class="text-base font-poppins font-medium text-[#5B5B5B]">Real Dive</label>
            </div>
            <div class="place-items-center gap-2 flex">
                <input type="radio" name="tipe" id="refreshing" value="Refreshing" class="w-5 h-5 mr-1 disabled:cursor-not-allowed" checked={dataa.type === "Refreshing"} disabled>
                <label for="refreshing" class="text-base font-poppins font-medium text-[#5B5B5B]">Refreshing</label>
            </div>
        </div>
		<div class="bg-bright-white p-6 rounded-xl shadow-md">
			<h2 class="text-xl font-poppins font-semibold text-[#5B5B5B] mb-1">Nama Kegiatan</h2>
			<p class="font-poppins font-medium text-[#5B5B5B80] mb-3">Berikan nama untuk kegiatan anda</p>
			<input
				type="text"
                name="nama"
				bind:value={namaKegiatan}
                readonly
				placeholder="Nama kegiatan"
				class="w-full border font-poppins read-only:cursor-not-allowed border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
			/>
		</div>

		<div class="bg-bright-white p-6 rounded-xl shadow-md">
			<h2 class="text-xl font-poppins font-semibold text-[#5B5B5B] mb-1">Tanggal Kegiatan</h2>
			<p class="font-poppins font-medium text-[#5B5B5B80] mb-3">Masukan tanggal kegiatan</p>
			<div class="flex gap-2">
				<input
					type="date"
                    name="tanggal_mulai"
					bind:value={tanggalMulai}
                    readonly
					placeholder="tanggal mulai"
					class="w-1/2 border font-poppins read-only:cursor-not-allowed border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
				/>
				<input
					type="date"
                    name="tanggal_selesai"
					bind:value={tanggalSelesai}
                    readonly
					placeholder="tanggal selesai"
					class="w-1/2 border font-poppins read-only:cursor-not-allowed border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
				/>
			</div>
		</div>
	</div>

	<!-- Button Aksi -->
	<div class="flex gap-4">
		<a href="/admin/anggota/{profile.id_member}/dive-log" class="bg-[#3C3C43] bg-opacity-30 text-bright-white font-poppins hover:brightness-90 font-bold text-xl px-8 py-2 rounded-md">
			Kembali
        </a>
		<a href="/admin/anggota/{profile.id_member}/dive-log/{dataa.id}/detail" class="bg-[#007AFF] hover:brightness-90 text-bright-white font-poppins text-xl font-bold px-10 py-2 rounded-md">
			Lanjut
		</a>
	</div>
</div>
