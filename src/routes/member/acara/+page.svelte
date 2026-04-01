<script>
	import Navbar from '$lib/components/NavbarLogin.svelte';
	import user from '$lib/assets/user.png';
	import bg from '$lib/assets/bg-acara.png';
	import Icon from '@iconify/svelte';
	import { PUBLIC_IMAGE_URL } from '$env/static/public';

	const data = $props();
	const profileImage = data.data.profileImageUrl ?? user;
	const acara = data.data.data;

    $inspect(acara);
	
	const trips = [
		{
			title: 'Bali Manta Trip',
			location: 'Nusa Penida, Bali, Indonesia',
			date: '12/4/2025 - 14/4/2025',
			image: '/assets/f0.jpg',
			info: ['Open Trip (Max 10 orang)', '3 hari 2 malam', '4 kali diving']
		},
		{
			title: 'Gili Trawangan Freedive Challenge',
			location: 'Gili Trawangan, Lombok, Indonesia',
			date: '5/9/2025 - 7/9/2025',
			image: '/assets/freedive.jpg',
			info: ['Kompetisi freediving', 'workshop teknik freediving', 'hadiah menarik & sertifikasi AIDA']
		},
		{
			title: 'Komodo Night Dive',
			location: 'Labuan Bajo, NTT, Indonesia',
			date: '15/9/2025 - 17/9/2025',
			image: '/assets/nightdive.jpg',
			info: ['Open Trip Night Diving', '3 hari 2 malam', 'peralatan dan instruktur tersedia']
		},
		{
			title: 'Raja Ampat One-Day Dive',
			location: 'Raja Ampat, Papua Barat, Indonesia',
			date: '12/12/2025',
			image: '/assets/rajaampat.jpg',
			info: ['Full day diving adventure', '3 kali diving', 'Speedboat private/sharing']
		}
	];
</script>

<div class="bg-primary-blue w-full pb-8">
	<Navbar profile={profileImage} activeMenu="Acara" />
	<div class="bg-primary-blue h-[72px]"></div>

	<!-- Hero section -->
	<div
		class="relative flex min-h-[500px] w-full items-center justify-center bg-cover bg-center text-center"
		style="background-image: url({bg});"
	>
		<div class="absolute inset-0 z-10 bg-black/30"></div>
		<div class="relative z-20 text-white">
			<h1 class="mb-4 text-5xl font-bold font-montserrat leading-snug">
				Join Us Beneath the Waves<br />for Thrills and Wonder!
			</h1>
			<p class="text-sm font-poppins mt-4 max-w-lg mx-auto">
				Temukan keindahan laut, jelajahi lokasi menyelam terbaik, dan ciptakan pengalaman tak terlupakan bersama komunitas pecinta laut!
			</p>
		</div>
	</div>

    <!-- Acara -->
    <div class="absolute left-1/2 w-1/2 z-30 -translate-x-1/2 -translate-y-1/2">
        <div class="bg-white rounded-lg px-6 py-3 shadow-lg">
            <p class="font-poppins text-xl font-semibold text-primary-blue text-center tracking-widest">A C A R A</p>
        </div>
    </div>

    <!-- List Acara -->
    <div class="grid grid-cols-4 gap-4 mt-16 px-8 md:px-20 lg:px-36">
        {#each acara as item}
            <div class="flex flex-col card rounded-2xl shadow-lg bg-white w-full max-w-[372px] mb-4">
                <img src="{PUBLIC_IMAGE_URL}/{item.foto1}" alt="Acara" class="w-full h-[256px] object-cover rounded-t-2xl">
                <div class="py-4 px-6">
                    <h5 class="text-primary-blue font-poppins text-2xl font-semibold">{item.nama_acara}</h5>
                    <div class="flex mt-1">
                        <Icon icon="tdesign:location" width="16" height="16" style="color: red" class="mr-1" />
                        <p class="font-poppins text-sm text-[#5B5B5B]">{item.lokasi_acara}</p>
                    </div>
                    <div class="flex mt-1">
                        <Icon icon="mdi:calendar-outline" width="16" height="16" style="color: #5B5B5B" class="mr-1" />
                        <p class="font-poppins text-sm text-[#5B5B5B]">{item.tanggal_mulai ? new Date(item.tanggal_mulai).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '-'} - {item.tanggal_selesai ? new Date(item.tanggal_selesai).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '-'}</p>
                    </div>
                    <div class="flex mt-1">
                        <Icon icon="tabler:scuba-mask" width="16" height="16" style="color: #5B5B5B" class="mr-1" />
                        <p class="font-poppins text-sm text-[#5B5B5B]">{item.jumlah_penyelaman}x penyelaman</p>
                    </div>
                    <ul class="text-sm text-gray-700 space-y-1 mt-2">
                        {#each item.paket_include as feature}
                            <li class="flex items-center font-poppins text-sm text-[#5B5B5B]">
                                <Icon icon="material-symbols:check-rounded" width="16" height="16" class="text-green-500 mr-1" />
                                {feature}
                            </li>
                        {/each}
                    </ul>
                    <div class="flex items-center justify-center">
                        <button class="mt-4 px-4 font-poppins font-medium text-lg text-accent-light-orange rounded-xl border-accent-light-orange border"><a href={`/member/acara/${item.id_acara}`}>Lihat Detail</a></button>
                    </div>
                </div>
            </div>
        {/each}
    </div>
</div>
