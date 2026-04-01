<script lang="ts">
	import Navbar from '$lib/components/NavbarLogin.svelte';
	import dummyphoto from '$lib/assets/dummy-photo.png';
	import dummyphoto2 from '$lib/assets/dummy-photo2.png';
	import dummyphoto3 from '$lib/assets/dummy-photo3.png';
	import dummyphoto4 from '$lib/assets/dummy-photo4.png';
	import Icon from '@iconify/svelte';

	import { page } from '$app/stores';
	import { derived } from 'svelte/store';
	import { writable } from 'svelte/store';

	let id = 1;

	const data = $props();

	let dataa = [
		{
			id: 1,
			title: 'Bali Dive Resort',
			description: 'Resor eksklusif dengan fasilitas penyelaman terbaik di Tulamben, Bali.',
			location: 'Bali',
			country: 'Indonesia',
			place: 'Tulamben',
			price: '1500000',
			rating: '4.5',
			photo: dummyphoto,
			type: 0,
			kegiatan:
				'Menawarkan pengalaman menyelam dengan pemandangan terumbu karang yang menakjubkan.',
			bahasa: ['Inggris', 'Indonesia'],
			jam_operasional: [
				{ hari: 'Senin', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Selasa', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Rabu', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Kamis', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Jumat', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Sabtu', mulai: '10:00', selesai: '17:00' },
				{ hari: 'Minggu', mulai: 'Tutup', selesai: 'Tutup' }
			],
			facebook: 'https://www.facebook.com/balidiveresort',
			instagram: 'https://www.instagram.com/balidiveresort',
			tiktok: 'https://www.tiktok.com/@balidiveresort',
			email: 'contact@balidiveresort.com',
			no_telp: '+62 8123456789',
			alamat: 'Jl. Bypass Ngurah Rai No.17A, Sidakarya, Denpasar Selatan, Bali 80224',
			facilities: [
				{
					id: 1,
					title: 'Explore Tulamben',
					photo: dummyphoto2,
					description:
						'Nikmati penyelaman di Tulamben—rumah bagi bangkai kapal USAT Liberty yang legendaris. Pasir vulkanik hitam kontras dengan karang berwarna-warni, schooling jack, dan garden eel di lereng yang landai. Cocok untuk semua level dengan visibilitas rata-rata 20 m dan arus ringan.',
					kelengkapan:
						'Perlengkapan selam lengkap (BCD, regulator, wetsuit 3 mm, masker, fin, booties), 2 tabung aluminium 12 L & pemberat, Pemandu selam bersertifikat PADI, Transport lokal Tulamben–dive site (jukung), Makan siang prasmanan & air mineral, Tiket retribusi kawasan, Handuk & ruang bilas',
					time: 3,
					diving: 3,
					gather: 'Resort Tulamben',
					people: 2,
					location: 'Tulamben, Bali',
					price: 3000000,
					sorotan: ['Bangkai kapal Liberty', 'Pasir vulkanik hitam', 'Arus tenang']
				},
				{
					id: 2,
					title: 'Explore Batu Bolong',
					photo: dummyphoto3,
					description:
						'Pinnacle ikonik di Taman Nasional Komodo dengan karang sehat dan dinding terjal yang dipenuhi anthias, napoleon wrasse, dan white-tip reef shark. Arus kuat namun jernih; hanya untuk penyelam berpengalaman.',
					kelengkapan:
						'Set scuba lengkap + komputer selam, 2 tabung 15 L nitrox opsional, Pemandu selam ratio 1:3, Perahu cepat Labuan Bajo–site, Snack, buah segar & air mineral di atas perahu, Tiket Taman Nasional Komodo, Handuk, sun-cream reef-safe',
					time: 3,
					diving: 3,
					gather: 'Marina Labuan Bajo',
					people: 2,
					location: 'Batu Bolong, Komodo',
					price: 3000000,
					sorotan: ['Karang super sehat', 'Napoleon wrasse', 'Arus menantang']
				},
				{
					id: 3,
					title: "Explore Melissa's Garden",
					photo: dummyphoto4,
					description:
						"Salah satu spot terbaik di Raja Ampat: teras karang keras dan lembut membentuk 'kebun' warna-warni. Dipenuhi schooling fusilier, wobbegong shark, dan kadang manta lewat di atas. Arus ringan-sedang, visibilitas 25 m.",
					kelengkapan:
						'Gear selam lengkap, 1 dive nitrox + 1 dive udara, Dive-guide lokal berpengalaman, Speedboat dari Piaynemo, Lunch box & minuman elektrolit, Kontribusi konservasi Raja Ampat, Kamera GoPro (shared) & rekaman gratis',
					time: 3,
					diving: 3,
					gather: 'Jetty Piaynemo',
					people: 2,
					location: 'Piaynemo, Raja Ampat',
					price: 1500000,
					sorotan: ['Kebun karang ikonik', 'Wobbegong shark', 'Visibilitas 25 m']
				}
			]
		},

		{
			id: 2,
			title: 'Blue Ocean Dive Center',
			description:
				'Pusat penyelaman profesional yang menawarkan kursus PADI dan penyelaman harian.',
			location: 'Bali',
			country: 'Indonesia',
			place: 'Amed',
			price: '1000000',
			rating: '4.3',
			photo: dummyphoto,
			type: 1,
			kegiatan: 'Menyediakan kursus penyelaman dari tingkat pemula hingga instruktur profesional.',
			bahasa: ['Inggris', 'Indonesia', 'Prancis'],
			jam_operasional: [
				{ hari: 'Senin', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Selasa', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Rabu', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Kamis', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Jumat', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Sabtu', mulai: '10:00', selesai: '17:00' },
				{ hari: 'Minggu', mulai: 'Tutup', selesai: 'Tutup' }
			],
			facebook: 'https://www.facebook.com/blueoceandivecenter',
			instagram: 'https://www.instagram.com/blueoceandivecenter',
			tiktok: 'https://www.tiktok.com/@blueoceandive',
			email: 'info@blueoceandive.com',
			no_telp: '+62 8567890123',
			alamat: 'Jl. Raya Amed No.12, Karangasem, Bali 80852'
		},

		{
			id: 3,
			title: 'Bali Dive Gear',
			description: 'Toko penyelaman yang menyediakan peralatan diving berkualitas tinggi di Sanur.',
			location: 'Bali',
			country: 'Indonesia',
			place: 'Sanur',
			price: 'Bervariasi',
			rating: 'PADI bintang 5',
			photo: dummyphoto,
			type: 2,
			kegiatan: 'Menjual dan menyewakan peralatan menyelam dari berbagai merek ternama.',
			bahasa: ['Inggris', 'Indonesia'],
			jam_operasional: [
				{ hari: 'Senin', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Selasa', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Rabu', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Kamis', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Jumat', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Sabtu', mulai: '10:00', selesai: '17:00' },
				{ hari: 'Minggu', mulai: 'Tutup', selesai: 'Tutup' }
			],
			facebook: 'https://www.facebook.com/balidivegear',
			instagram: 'https://www.instagram.com/balidivegear',
			tiktok: 'https://www.tiktok.com/@balidivegear',
			email: 'support@balidivegear.com',
			no_telp: '+62 8112233445',
			alamat: 'Jl. Danau Tamblingan No.8, Sanur, Denpasar Selatan, Bali 80228'
		},

		{
			id: 4,
			title: 'Lombok Dive Resort',
			description:
				'Resor mewah dengan akses langsung ke pantai dan spot penyelaman terbaik di Lombok.',
			location: 'Lombok',
			country: 'Indonesia',
			place: 'Gili Trawangan',
			price: '2000000',
			rating: '4.7',
			photo: dummyphoto,
			type: 0,
			kegiatan: 'Penyelaman dengan hiu, kura-kura, dan terumbu karang warna-warni.',
			bahasa: ['Inggris', 'Indonesia', 'Jerman'],
			jam_operasional: [
				{ hari: 'Senin', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Selasa', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Rabu', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Kamis', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Jumat', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Sabtu', mulai: '10:00', selesai: '17:00' },
				{ hari: 'Minggu', mulai: 'Tutup', selesai: 'Tutup' }
			],
			facebook: 'https://www.facebook.com/lombokdiveresort',
			instagram: 'https://www.instagram.com/lombokdiveresort',
			tiktok: 'https://www.tiktok.com/@lombokdiveresort',
			email: 'contact@lombokdiveresort.com',
			no_telp: '+62 81233445566',
			alamat: 'Gili Trawangan, Lombok Utara, Nusa Tenggara Barat 83352'
		},

		{
			id: 5,
			title: 'Nusa Penida Dive Center',
			description:
				'Pusat penyelaman dengan layanan profesional di Nusa Penida, terkenal dengan Manta Point.',
			location: 'Bali',
			country: 'Indonesia',
			place: 'Nusa Penida',
			price: '1200000',
			rating: '4.6',
			photo: dummyphoto,
			type: 1,
			kegiatan: 'Menyediakan kursus penyelaman dan ekspedisi diving ke Manta Point.',
			bahasa: ['Inggris', 'Indonesia', 'Spanyol'],
			jam_operasional: [
				{ hari: 'Senin', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Selasa', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Rabu', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Kamis', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Jumat', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Sabtu', mulai: '10:00', selesai: '17:00' },
				{ hari: 'Minggu', mulai: 'Tutup', selesai: 'Tutup' }
			],
			facebook: 'https://www.facebook.com/nusapenidadivecenter',
			instagram: 'https://www.instagram.com/nusapenidadivecenter',
			tiktok: 'https://www.tiktok.com/@nusapenidadive',
			email: 'info@nusapenidadive.com',
			no_telp: '+62 81399887766',
			alamat: 'Jl. Raya Toyapakeh, Nusa Penida, Klungkung, Bali 80771'
		},

		{
			id: 6,
			title: 'Surabaya Dive Gear',
			description:
				'Toko peralatan menyelam terbesar di Surabaya dengan koleksi lengkap dan harga terbaik.',
			location: 'Surabaya',
			country: 'Indonesia',
			place: 'Surabaya Pusat',
			price: 'Bervariasi',
			rating: 'PADI bintang 5',
			photo: dummyphoto,
			type: 2,
			kegiatan: 'Menjual berbagai peralatan menyelam dan snorkeling dengan kualitas terbaik.',
			bahasa: ['Inggris', 'Indonesia'],
			jam_operasional: [
				{ hari: 'Senin', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Selasa', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Rabu', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Kamis', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Jumat', mulai: '09:00', selesai: '19:00' },
				{ hari: 'Sabtu', mulai: '10:00', selesai: '17:00' },
				{ hari: 'Minggu', mulai: 'Tutup', selesai: 'Tutup' }
			],
			facebook: 'https://www.facebook.com/surabayadivegear',
			instagram: 'https://www.instagram.com/surabayadivegear',
			tiktok: 'https://www.tiktok.com/@surabayadivegear',
			email: 'sales@surabayadivegear.com',
			no_telp: '+62 82233445577',
			alamat: 'Jl. Basuki Rahmat No.45, Surabaya, Jawa Timur 60271'
		}
	];

	let kelas = [
		{
			id: 1,
			title: 'Open Water',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
			location: 'Bali',
			place: 'Nusa Beach',
			price: '500000',
			photo: dummyphoto
		},
		{
			id: 2,
			title: 'Advanced Open Water',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
			location: 'Bali',
			place: 'Nusa Beach',
			price: '500000',
			photo: dummyphoto
		},
		{
			id: 3,
			title: 'Master Buoyancy',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
			location: 'Bali',
			place: 'Nusa Beach',
			price: '500000',
			photo: dummyphoto
		}
	];

	let acara = [
		{
			id: 1,
			title: 'Bali Manta Trip',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
			information: 'Open Trip (Max 10 Orang)',
			location: 'Bali',
			place: 'Nusa Beach',
			country: 'Indonesia',
			date_start: '12/4/2025',
			date_end: '14/4/2025',
			price: '500000',
			photo: dummyphoto,
			features: ['3 hari 2 malam', '4 kali diving']
		},
		{
			id: 2,
			title: 'Gilli Trawangan Freedive Challenge',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
			information: 'Open Trip (Max 10 Orang)',
			location: 'Bali',
			place: 'Nusa Beach',
			country: 'Indonesia',
			date_start: '12/4/2025',
			date_end: '14/4/2025',
			price: '500000',
			photo: dummyphoto,
			features: ['workshop teknik freediving', 'hadiah menarik & sertifikasi AIDA']
		},
		{
			id: 3,
			title: 'Komodo Night Dive',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
			information: 'Open Trip (Max 10 Orang)',
			location: 'Bali',
			place: 'Nusa Beach',
			country: 'Indonesia',
			date_start: '12/4/2025',
			date_end: '14/4/2025',
			price: '500000',
			photo: dummyphoto,
			features: ['3 hari 2 malam', 'peralatan dan instruktur tersedia']
		}
	];

	let openDetails = writable({});

	function toggleDetail(index) {
		openDetails.update((details) => {
			return { ...details, [index]: !details[index] };
		});
	}

	const selectedClass = derived(page, ($page) => {
		return dataa.find((item) => item.id === Number($page.params.id));
	});

	let activeTab = $state(writable({}));

	function setTab(tabName, facilityId) {
		activeTab.update((tabs) => ({ ...tabs, [facilityId]: tabName }));
	}

	function getActiveTab(facilityId) {
		return $activeTab[facilityId] || 'Deskripsi';
	}
</script>

<div>
	<Navbar profile={dummyphoto} activeMenu="Mitra" />

	<div class="bg-bright-white grid min-h-screen grid-cols-12 flex-col pb-12 pt-28">
		<div class="col-span-1 flex items-start justify-end">
			<!-- Back Button -->
			<a href={`/member/mitra`} class="flex">
				<Icon
					icon="iconamoon:arrow-left-2"
					width="20"
					height="20"
					style="color: primary-blue"
					class="mt-1"
				/>
				<p class="font-poppins text-primary-blue text-xl font-semibold underline">Back</p>
			</a>
		</div>
		<div class="col-span-10 px-24">
			<h6 class="font-poppins text-primary-blue text-3xl font-semibold">{$selectedClass?.title}</h6>
			<p class="font-poppins text-sm font-light text-[#5B5B5B]">
				{$selectedClass?.place}, {$selectedClass?.location}, {$selectedClass?.country}
			</p>
			<div class="mb-6 mt-4 grid grid-cols-3 gap-4">
				<img src={dummyphoto} alt="" class="h-[504px] w-[450px] object-cover" />
				<div class="grid grid-rows-2 gap-4">
					<img src={dummyphoto2} alt="" class="h-[240px] w-[450px] object-cover" />
					<img src={dummyphoto3} alt="" class="h-[240px] w-[450px] object-cover" />
				</div>
				<img src={dummyphoto4} alt="" class="h-[504px] w-[450px] object-cover" />
			</div>
		</div>
		<div class="col-span-1"></div>
		<div class="col-span-1"></div>
		<div class="col-span-10">
			<div class="px-24">
				<h1 class="font-poppins text-primary-blue mb-2 text-2xl font-semibold">Mengenai Mitra</h1>
				<p class="font-poppins text-base font-medium text-[#5B5B5B]">
					{$selectedClass?.description}
				</p>

				<div class="mt-12 grid grid-cols-12 gap-6 rounded-lg border border-gray-300 p-6">
					<div class="col-span-6">
						<!-- Kegiatan -->
						<div class="grid grid-cols-12 items-center">
							<div class="col-span-1">
								<Icon
									icon="material-symbols:directions-run-rounded"
									width="36"
									height="36"
									style="color: #5B5B5BBF"
								/>
							</div>

							<div class=" col-span-11 ml-2">
								<p class="font-poppins text-primary-blue text-xl font-medium">
									Kegiatan yang Disediakan
								</p>
								<p class="font-poppins text-base text-[#5B5B5B]">{$selectedClass?.kegiatan}</p>
							</div>
						</div>
						<!-- Bahasa -->
						<div class="mt-6 grid grid-cols-12 items-center">
							<div class="col-span-1">
								<Icon
									icon="meteor-icons:language"
									width="30"
									height="30"
									style="color: #5B5B5BBF"
								/>
							</div>

							<div class=" col-span-11 ml-2">
								<p class="font-poppins text-primary-blue text-xl font-medium">Bahasa</p>
								<p class="font-poppins text-base text-[#5B5B5B]">{$selectedClass?.bahasa}</p>
							</div>
						</div>
						<!-- Jam Operasional -->
						<div class="mt-6 grid grid-cols-12 items-center">
							<div class="col-span-1">
								<Icon icon="mingcute:time-line" width="30" height="30" style="color: #5B5B5BBF" />
							</div>

							<div class=" col-span-11 ml-2">
								<p class="font-poppins text-primary-blue text-xl font-medium">Jam Operasional</p>
								<div class="grid grid-cols-6 gap-1">
									{#each $selectedClass?.jam_operasional as item}
										<div class="col-span-1">
											<p class="font-poppins text-base text-[#5B5B5B]">{item.hari}</p>
										</div>
										<div class="col-span-5">
											{#if item.mulai !== 'Tutup'}
												<p class="font-poppins text-base text-[#5B5B5B]">
													{item.mulai} - {item.selesai}
												</p>
											{:else}
												<p class="font-poppins text-base text-[#5B5B5B]">Tutup</p>
											{/if}
										</div>
									{/each}
								</div>
							</div>
						</div>
					</div>
					<div class="col-span-6">
						<!-- Media Sosial -->
						<div class="grid grid-cols-12 items-center">
							<div class="col-span-1">
								<Icon icon="formkit:people" width="30" height="30" style="color: #5B5B5BBF" />
							</div>

							<div class="col-span-11 ml-2">
								<p class="font-poppins text-primary-blue text-xl font-medium">Media Sosial</p>
								<p class="font-poppins text-base text-[#007AFF]">
									<a href={$selectedClass?.facebook}>Facebook</a>,
									<a href={$selectedClass?.instagram}>Instagram</a>,
									<a href={$selectedClass?.tiktok}>Tiktok</a>
								</p>
							</div>
						</div>
						<!-- Alamat Email -->
						<div class="mt-14 grid grid-cols-12 items-center">
							<div class="col-span-1">
								<Icon
									icon="material-symbols:mail-rounded"
									width="30"
									height="30"
									style="color: #5B5B5BBF"
								/>
							</div>

							<div class="col-span-11 ml-2">
								<p class="font-poppins text-primary-blue text-xl font-medium">Alamat Email</p>
								<p class="font-poppins text-base text-[#007AFF]">{$selectedClass?.email}</p>
							</div>
						</div>
						<!-- Nomor Telepon -->
						<div class="mt-14 grid grid-cols-12 items-center">
							<div class="col-span-1">
								<Icon icon="ic:baseline-phone" width="30" height="30" style="color: #5B5B5BBF" />
							</div>

							<div class="col-span-11 ml-2">
								<p class="font-poppins text-primary-blue text-xl font-medium">Nomor Telepon</p>
								<p class="font-poppins text-base text-[#007AFF]">{$selectedClass?.no_telp}</p>
							</div>
						</div>
						<!-- Alamat -->
						<div class="mt-14 grid grid-cols-12 items-center">
							<div class="col-span-1">
								<Icon icon="mdi:location" width="34" height="34" style="color: #5B5B5BBF" />
							</div>

							<div class="col-span-11 ml-2">
								<p class="font-poppins text-primary-blue text-xl font-medium">Alamat</p>
								<p class="font-poppins text-base text-[#007AFF]">{$selectedClass?.alamat}</p>
							</div>
						</div>
					</div>
				</div>
			</div>
			{#if $selectedClass?.type === 2}
				<!-- Kelas -->
				<div class="mt-6">
					<h6 class="font-poppins text-primary-blue mb-4 text-2xl font-semibold">
						Kelas yang Tersedia
					</h6>
					<div class="grid grid-cols-4 gap-4">
						{#each kelas as item (item.id)}
							<div
								class="card mb-4 flex w-full max-w-[372px] flex-col rounded-2xl bg-white shadow-lg"
							>
								<img
									src={item.photo}
									alt="Foto"
									class="h-[320px] w-full rounded-2xl object-cover"
								/>
								<div class="px-6 py-4">
									<h5 class="text-primary-blue subjudulformal">{item.title}</h5>
									<p class="font-poppins mb-4 text-[12px]">{item.location}, {item.place}</p>
								</div>
								<a
									href={`/member/kelas/${item.id}`}
									class="font-poppins text-accent-light-orange mt-auto p-4 text-center text-[18px] font-medium underline"
									>Pesan Sekarang</a
								>
							</div>
						{/each}
					</div>
				</div>
				<!-- Acara -->
				<div class="mt-6">
					<h6 class="font-poppins text-primary-blue mb-4 text-2xl font-semibold">
						Acara yang Diadakan
					</h6>
					<div class="mt-6 grid grid-cols-4 gap-4">
						{#each acara as item (item.id)}
							<div
								class="card mb-4 flex w-full max-w-[372px] flex-col rounded-2xl bg-white shadow-lg"
							>
								<img
									src={item.photo}
									alt="DummyPhoto1"
									class="h-[256px] w-full rounded-t-2xl object-cover"
								/>
								<div class="px-6 py-4">
									<h5 class="text-primary-blue font-poppins text-2xl font-semibold">
										{item.title}
									</h5>
									<div class="mt-1 flex">
										<Icon
											icon="tdesign:location"
											width="16"
											height="16"
											style="color: red"
											class="mr-1"
										/>
										<p class="font-poppins text-sm text-[#5B5B5B]">
											{item.place}, {item.location}, {item.country}
										</p>
									</div>
									<div class="mt-1 flex">
										<Icon
											icon="mdi:calendar-outline"
											width="16"
											height="16"
											style="color: #5B5B5B"
											class="mr-1"
										/>
										<p class="font-poppins text-sm text-[#5B5B5B]">
											{item.date_start} - {item.date_end}
										</p>
									</div>
									<div class="mt-1 flex">
										<Icon
											icon="ri:information-line"
											width="16"
											height="16"
											style="color: #5B5B5B"
											class="mr-1"
										/>
										<p class="font-poppins text-sm text-[#5B5B5B]">{item.information}</p>
									</div>
									<ul class="mt-2 space-y-1 text-sm text-gray-700">
										{#each item.features as feature}
											<li class="flex items-center">
												<Icon
													icon="material-symbols:check-rounded"
													width="16"
													height="16"
													class="mr-1 text-green-500"
												/>
												{feature}
											</li>
										{/each}
									</ul>
									<div class="flex items-center justify-center">
										<button
											class="font-poppins text-accent-light-orange border-accent-light-orange mt-4 rounded-xl border px-4 text-lg font-medium"
											><a href={`/member/mitra/${item.id}`}>Lihat Detail</a></button
										>
									</div>
								</div>
							</div>
						{/each}
					</div>
				</div>
			{:else}
				<!-- Dive Resort / Center -->
				{#each $selectedClass?.facilities as facility (facility.id)}
					<div class="m-16 rounded-lg border border-gray-300 px-4 py-6 shadow-md">
						<h6 class="font-poppins text-primary-blue text-3xl font-semibold">{facility.title}</h6>
						<div class="mt-2 grid grid-cols-12 gap-6">
							<div class="col-span-3">
								<img
									src={facility.photo}
									alt=""
									class="h-[220px] w-[368px] rounded-md object-cover"
								/>
							</div>
							<div class="col-span-5">
								<div class="grid grid-cols-3">
									<div class="col-span-2">
										<p class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">
											Informasi Paket
										</p>
										<div class="mt-2 grid grid-cols-12">
											<div class="col-span-1">
												<Icon icon="octicon:hourglass-24" width="24" height="24" />
											</div>
											<div class="col-span-11">
												<p class="font-poppins ml-2 text-base text-[#5B5B5B]">
													{facility?.time} Hari {facility?.time - 1} Malam
												</p>
											</div>
										</div>
										<div class="mt-2 grid grid-cols-12">
											<div class="col-span-1">
												<Icon icon="tabler:scuba-mask" width="24" height="24" />
											</div>
											<div class="col-span-11">
												<p class="font-poppins ml-2 text-base text-[#5B5B5B]">
													{facility?.diving} penyelaman
												</p>
											</div>
										</div>
										<div class="mt-2 grid grid-cols-12">
											<div class="col-span-1">
												<Icon icon="mynaui:location" width="24" height="24" />
											</div>
											<div class="col-span-11">
												<p class="font-poppins ml-2 text-base text-[#5B5B5B]">
													Berkumpul di {facility?.gather}
												</p>
											</div>
										</div>
										<div class="mt-2 grid grid-cols-12">
											<div class="col-span-1">
												<Icon icon="formkit:people" width="24" height="24" />
											</div>
											<div class="col-span-11">
												<p class="font-poppins ml-2 text-base text-[#5B5B5B]">
													Maksimal {facility?.people} orang/kamar
												</p>
											</div>
										</div>
										<div class="mt-2 grid grid-cols-12">
											<div class="col-span-1">
												<Icon icon="hugeicons:maps-location-02" width="24" height="24" />
											</div>
											<div class="col-span-11">
												<p class="font-poppins ml-2 text-base text-[#5B5B5B]">
													{facility.location}
												</p>
											</div>
										</div>
									</div>
									<div class="col-span-1">
										<p class="font-poppins mb-1 text-xl font-semibold text-[#5B5B5B]">
											Sorotan Paket
										</p>
										{#each facility.sorotan as sorotan}
											<div class="mt-2 grid grid-cols-12 items-center">
												<div class="col-span-1">
													<Icon icon="tabler:star" width="18" height="18" style="color: #5B5B5B" />
												</div>
												<div class="col-span-11">
													<p class="font-poppins ml-2 text-base text-[#5B5B5B]">{sorotan}</p>
												</div>
											</div>
										{/each}
									</div>
								</div>
							</div>
							<div class="col-span-4 mr-4 border border-gray-300 px-8 py-4 shadow-md">
								<h6 class="font-poppins text-primary-blue text-3xl font-semibold">
									{(facility.price / facility.people).toLocaleString('id-ID')},00 IDR
								</h6>
								<p class="font-poppins mb-4 mt-1 text-base text-[#5B5B5B]">
									Rata-rata per orang untuk {facility.time - 1} malam
								</p>
								<p class="font-poppins text-primary-blue mt-4 text-xl font-semibold">
									{facility.price.toLocaleString('id-ID')},00 IDR
								</p>
								<p class="font-poppins mb-4 mt-1 text-base text-[#5B5B5B]">
									Rata-rata untuk {facility.people} tamu, {facility.time - 1} malam, termasuk {facility.diving}
									penyelaman
								</p>
								<div class="flex justify-center">
									<button
										class="bg-accent-orange font-poppins hover:bg-accent-light-orange rounded-xl px-14 py-1 text-2xl text-white shadow-md"
										>Daftar</button
									>
								</div>
							</div>
						</div>
						<button
							class="mt-4 flex cursor-pointer items-center"
							on:click={() => toggleDetail(facility.id)}
						>
							{#if $openDetails[facility.id]}
								<Icon
									icon="material-symbols-light:expand-circle-up-outline-rounded"
									width="18"
									height="18"
									style="color: #5B5B5B"
								/>
							{:else}
								<Icon
									icon="material-symbols-light:expand-circle-down-outline-rounded"
									width="18"
									height="18"
									style="color: #5B5B5B"
								/>
							{/if}
							<p class="font-poppins ml-2 text-base text-[#5B5B5B] underline">
								{#if $openDetails[facility.id]}
									Tutup Detail
								{:else}
									Lihat Detail
								{/if}
							</p>
						</button>

						{#if $openDetails[facility.id]}
							<div class="mt-4 flex gap-2 border-y border-gray-300 p-2">
								<ul class="grid w-full grid-cols-2 text-center">
									<li
										class="font-poppins cursor-pointer border-b-2 p-4 text-xl text-[#5B5B5B]"
										class:border-b-4={getActiveTab(facility.id) === 'Deskripsi'}
										class:border-accent-light-orange={getActiveTab(facility.id) === 'Deskripsi'}
										on:click={() => setTab('Deskripsi', facility.id)}
									>
										Deskripsi
									</li>
									<li
										class="font-poppins cursor-pointer border-b-2 p-4 text-xl text-[#5B5B5B]"
										class:border-b-4={getActiveTab(facility.id) === 'Kelengkapan'}
										class:border-accent-light-orange={getActiveTab(facility.id) === 'Kelengkapan'}
										on:click={() => setTab('Kelengkapan', facility.id)}
									>
										Kelengkapan
									</li>
								</ul>
							</div>
							{#if getActiveTab(facility.id) === 'Deskripsi'}
								<div class="px-8 py-2">
									<p class="font-poppins mt-2 text-base text-[#5B5B5B]">{facility.description}</p>
								</div>
							{:else if getActiveTab(facility.id) === 'Kelengkapan'}
								<div class="px-8 py-2">
									<p class="font-poppins mt-2 text-base text-[#5B5B5B]">{facility.kelengkapan}</p>
								</div>
							{/if}
						{/if}
					</div>
				{/each}
			{/if}
		</div>
	</div>
</div>
