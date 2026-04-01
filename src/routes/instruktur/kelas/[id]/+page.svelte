<script lang="ts">
	import Sidebar from '$lib/components/SidebarInstruktur.svelte';
	import Navbar from '$lib/components/NavbarInstruktur.svelte';
	import Icon from '@iconify/svelte';
	import user from '$lib/assets/useradmin.png';
	import { PUBLIC_IMAGE_URL } from '$env/static/public';

	const data = $props();
	$inspect(data);
	const kelas = data.data.data;
	// const anggota = data.data.anggotaData;

	const profileImage = data.data.profileImageUrl ?? user;
	const profileName = data.data.profileName;

	let selectAll = $state(false);
	let selectedItems = $state([]);

	// $effect(() => {
	//     if (selectAll) {
	//         selectedItems = anggota.map(item => item.nama_member);
	//     } else {
	//         selectedItems = [];
	//     }
	// });

	let showModalBuktiPembayaran = $state(false);
	let selectedBuktiPembayaran: string | null = $state(null);

	function openModalBuktiPembayaran(anggota) {
		selectedBuktiPembayaran = anggota;
		showModalBuktiPembayaran = true;
	}

	let showModalPenilaian = $state(false);
	let selectedAnggota = $state(null);

	function openModalPenilaian(anggota) {
		selectedAnggota = anggota;
		showModalPenilaian = true;
	}

	let showModalBatal = $state(false);
	let selectedAnggotaBatal = $state(null);

	function openModalBatal(anggota) {
		selectedAnggotaBatal = anggota;
		showModalBatal = true;
	}

	let showModalBuktiPembatalan = $state(false);
	let fileInput: File | null = $state(null);

	function triggerFileUpload() {
		fileInput?.click();
	}

	function handleFileChange(event: Event) {
		const form = (event.target as HTMLInputElement)?.form;
		if (form) {
			form.requestSubmit();
		}
	}

	let showModalAdd = $state(false);
	let selectedAnggotaAdd = $state(null);

	function openModalAdd(anggota) {
		selectedAnggotaAdd = anggota;
		showModalAdd = true;
	}

	const formatTanggal = (dateString: string) => {
		const date = new Date(dateString);
		return date.toLocaleDateString('id-ID', {
			day: '2-digit',
			month: '2-digit',
			year: 'numeric'
		});
	};

	let today = new Date().toISOString().split('T')[0];
</script>

<div class="bg-bright-white flex">
	<Sidebar activeMenu="Kelas" role="Admin" />

	<Navbar profile={profileImage} nama={profileName} title="Kelas>Detail Kelas" />

	<div class="ml-[300px] w-full px-8 pb-12 pt-32">
		<div class="w-full flex justify-between">
            <a
                href="/instruktur/kelas"
                class="font-poppins text-bright-white flex flex-shrink-0 items-center rounded-md border-2 bg-[#FF3B30] px-4 py-1 text-sm font-semibold lg:px-12 lg:text-lg"
            >
                Kembali
            </a>
            <a
				href="/instruktur/kelas/{kelas.id_kelas}/anggota"
				class="font-poppins text-bright-white flex flex-shrink-0 items-center rounded-md border-2 bg-[#D2A106] px-4 py-1 text-sm font-semibold lg:px-12 lg:text-lg"
			>
				Anggota
			</a>
		</div>
		<p class="font-poppins my-4 text-lg font-medium">{kelas.nama_kelas}</p>
		<div class="w-full rounded-lg border border-gray-300 p-8">
			<div class="grid grid-cols-12">
				<div class="col-span-2">
					<p class="font-poppins text-sm text-[#5B5B5B]">Lokasi Kelas</p>
				</div>
				<div class="col-span-10">
					<p class="font-poppins text-sm font-medium">: {kelas.lokasi}</p>
				</div>
			</div>
			<div class="mt-4 grid grid-cols-12">
				<div class="col-span-2">
					<p class="font-poppins text-sm text-[#5B5B5B]">Tanggal Mulai</p>
				</div>
				<div class="col-span-10">
					<p class="font-poppins text-sm font-medium">: {formatTanggal(kelas.tanggal_mulai)}</p>
				</div>
			</div>
			<div class="mt-4 grid grid-cols-12">
				<div class="col-span-2">
					<p class="font-poppins text-sm text-[#5B5B5B]">Tanggal Selesai</p>
				</div>
				<div class="col-span-10">
					<p class="font-poppins text-sm font-medium">: {formatTanggal(kelas.tanggal_selesai)}</p>
				</div>
			</div>
			<div class="mt-4 grid grid-cols-12">
				<div class="col-span-2">
					<p class="font-poppins text-sm text-[#5B5B5B]">Jumlah Pertemuan</p>
				</div>
				<div class="col-span-10">
					<p class="font-poppins text-sm font-medium">: {kelas.jumlah_pertemuan}x Pertemuan</p>
				</div>
			</div>
			<div class="mt-4 grid grid-cols-12">
				<div class="col-span-2">
					<p class="font-poppins text-sm text-[#5B5B5B]">Deskripsi Kelas</p>
				</div>
				<div class="col-span-10">
					<p class="font-poppins text-sm font-medium">: {kelas.deskripsi_kelas}</p>
				</div>
			</div>
			<div class="mt-4 grid grid-cols-12">
				<div class="col-span-2">
					<p class="font-poppins text-sm text-[#5B5B5B]">Skill yang Diajarkan</p>
				</div>
				<div class="col-span-10">
					<p class="font-poppins text-sm font-medium">
						:
						{#if kelas.skill === null}
							-
						{:else}
							{kelas.skill.map((skill) => skill.nama).join(', ')}
						{/if}
					</p>
				</div>
			</div>
			<div class="mt-4 grid grid-cols-12">
				<div class="col-span-2">
					<p class="font-poppins text-sm text-[#5B5B5B]">Instruktur</p>
				</div>
				<div class="col-span-10">
					<p class="font-poppins text-sm font-medium">: {kelas.instruktur}</p>
				</div>
			</div>

			<div class="col-span-12 flex gap-x-6">
				<div>
					<p class="font-poppins mt-4 text-sm text-[#575454]">Foto Kelas</p>
					<img
						src="{PUBLIC_IMAGE_URL}/{kelas.foto}"
						alt={kelas.nama_kelas}
						class="w-max-full mt-4 h-[150px] w-auto object-cover"
					/>
				</div>
			</div>
			<div>
				<p class="font-poppins mt-4 text-sm text-[#575454]">Foto Jadwal</p>
				<img
					src="{PUBLIC_IMAGE_URL}/{kelas.foto_jadwal}"
					alt={kelas.nama_kelas}
					class="w-max-full mt-4 h-[150px] w-auto object-cover"
				/>
			</div>

			<div class="mb-2 mt-4 grid grid-cols-12">
				<div class="col-span-6">
					<p class="font-poppins text-sm text-[#5B5B5B]">Fasilitas</p>
					<ul class="ml-6 list-disc">
						{#each kelas.fasilitas as fasilitas}
							<li class="font-poppins ml-1 text-sm font-medium">{fasilitas.nama}</li>
						{/each}
					</ul>
				</div>
				<div class="col-span-6">
					<p class="font-poppins text-sm text-[#5B5B5B]">Ketentuan Sertifikasi</p>
					<ul class="ml-6 list-disc">
						<li class="font-poppins ml-1 text-sm font-medium">
							Prasyarat : {kelas.ketentuan_prasyarat}
						</li>
						<li class="font-poppins ml-1 text-sm font-medium">Waktu : {kelas.ketentuan_waktu}</li>
						<li class="font-poppins ml-1 text-sm font-medium">Umur : {kelas.ketentuan_umur}</li>
						<li class="font-poppins ml-1 text-sm font-medium">
							Kesehatan : {kelas.ketentuan_kesehatan}
						</li>
						<li class="font-poppins ml-1 text-sm font-medium">
							Kedalaman : {kelas.ketentuan_kedalaman}
						</li>
					</ul>
				</div>
			</div>
		</div>
	</div>
</div>
