<script lang="ts">
	import Sidebar from '$lib/components/SidebarAdmin.svelte';
	import Navbar from '$lib/components/NavbarAdmin.svelte';
	import TabNav from '$lib/components/TabNavInstrukturAdmin.svelte';
	import user from '$lib/assets/useradmin.png';
	import Icon from '@iconify/svelte';
	import { PUBLIC_IMAGE_URL } from '$env/static/public';

	const data = $props();
	$inspect(data);
	const dataa = data.data.data.data;
	const nama = data.data.nama.data;

	const role = data.data.roleData.data.tipe_admin;

	const skills = data.data.skillData.data;
	const organisasi = data.data.orgData.data;

	const profileImage = data.data.profileImageUrl ?? user;
	const profileName = data.data.profileName;

	let expandedItem = $state(null);

	let showModalAdd = $state(false);
    let showModalFoto: Record<number, boolean> = $state({});

	let selectedSkills = $state([]);

    let skillSelect;
    function addSkill() {
        const selectedId = parseInt(skillSelect.value);
        const selectedSkill = skills.find(s => s.id === selectedId);

        if (selectedSkill && !selectedSkills.some(skill => skill.id === selectedSkill.id)) {
            selectedSkills = [...selectedSkills, selectedSkill];
        }
    }

    function removeSkill(skillId) {
        selectedSkills = selectedSkills.filter(skill => skill.id !== skillId);
    }

</script>

<div class="bg-neutral-baby-blue flex min-h-screen">
	<Sidebar activeMenu="Manajemen Instruktur" {role} />

	<Navbar
		profile={profileImage}
		nama={profileName}
		title="Instruktur>Detail Instruktur>Lisensi & Sertifikat"
	/>

	<div class="ml-[340px] w-full px-8 pb-12 pt-32">
		<div class="mb-4 w-fit">
			<a
				href="/admin/instruktur"
				class="font-poppins text-bright-white flex flex-shrink-0 items-center rounded-md border-2 bg-[#FF3B30] px-4 py-1 text-sm font-semibold lg:px-12 lg:text-lg"
			>
				Kembali
			</a>
		</div>

		<TabNav activeTab="Lisensi & Sertifikat" id={nama.id_instruktur} />

		<div
			class="border-background-blue text-background-blue mt-4 flex w-fit items-center overflow-hidden rounded-lg border-2 bg-[#E8F5FB]"
		>
			<div
				class="bg-background-blue flex flex-col items-center justify-center px-1 py-2 text-white"
			>
				<Icon icon="game-icons:scuba-mask" width="30" height="30" style="color: #fff" />
				<p class="text-xs">Instruktur</p>
			</div>
			<div class="font-poppins p-2 text-2xl font-semibold">
				{nama.nama_instruktur}
			</div>
		</div>

		<div class="flex w-full items-center justify-between">
			<h3 class="font-poppins mb-6 mt-8 text-3xl font-semibold text-black">Lisensi & Sertifikat</h3>

			<!-- Search, Filter, Add -->
			<div class="flex gap-4">
				<!-- <input type="text" name="search" id="search" placeholder="Cari Lisensi, Sertifikat" class="py-2 pl-4 pr-16 bg-transparent border-[#017CA3] border rounded-md text-roboto text-16px text-[#017CA3] placeholder:text-roboto placeholder:text-16px placeholder:text-[#017CA3] placeholder:opacity-50">
                <button type="button" name="filter" id="filter" class="py-2 pl-4 pr-16 bg-transparent border-[#017CA3] border rounded-md text-roboto text-16px text-[#017CA3] text-opacity-50 flex items-center"><Icon icon="famicons:filter" width="18" height="18"  style="color: #017CA3" class="mr-2" />Filter</button> -->
				<button
					type="button"
					class="text-bright-white font-poppins hover:bg-bright-white rounded-md bg-[#34C759] px-6 py-2 text-base font-semibold hover:text-[#34C759]"
					on:click={() => (showModalAdd = true)}>+Tambah
				</button>
			</div>
		</div>

		{#each dataa as item (item.id)}
			<div
				class="bg-bright-white mb-4 grid w-full grid-cols-12 items-center gap-4 rounded-lg py-4 pl-8 pr-12"
			>
				<div class="col-span-1 flex justify-center">
					<div class="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#118DB0]">
						{#if item.type === 0}
							<Icon icon="teenyicons:id-outline" class="h-9 w-9 text-white" />
						{:else if item.type === 1}
							<Icon icon="ph:certificate" class="h-10 w-10 text-white" />
						{/if}
					</div>
				</div>

				<div class="col-span-4">
					<div class="flex flex-wrap">
						<h6 class="font-poppins mr-4 text-2xl text-black">{item.nama_ls}</h6>
						<div
							class="font-poppins mt-1 inline-block h-[28px] rounded-xl bg-opacity-20 px-4 py-1 text-sm font-medium {item.status ==
							1
								? 'bg-[#007AFF] text-[#007AFF]'
								: 'bg-[#FF3B30] text-[#FF3B30]'}"
						>
							{item.status == 1 ? 'Terverifikasi' : 'Belum Verifikasi'}
						</div>
					</div>
					<p class="font-poppins mt-1 text-base text-[#5B5B5B]">{item.no_ls}</p>
				</div>

				<div class="col-span-4">
					<h6 class="font-poppins text-2xl text-black">{item.organisasi.nama_organisasi}</h6>
					<div class="mt-1 flex items-center">
						<Icon icon="mdi:calendar-outline" width="19" height="19" style="color: #5B5B5B" />
						<p class="font-poppins ml-1 text-base text-[#5B5B5B]">
							{item.tanggal
								? new Date(item.tanggal).toLocaleDateString('id-ID', {
										day: '2-digit',
										month: '2-digit',
										year: 'numeric'
									})
								: '-'}
						</p>
					</div>
				</div>

				<div class="col-span-2 flex items-center justify-center gap-x-2">
                    <form method="post" action="?/hapus">
                        <input type="hidden" name="id" id="id" value={item.id} />
                        <button type="submit" class="font-poppins text-base text-[#F95D6A]">Hapus</button>
                    </form>
					<button
						on:click={() => (showModalFoto[item.id] = true)}
						type="button"
						class="font-poppins text-base text-[#5B5B5B]">Lihat Gambar</button
					>
				</div>

				<div class="col-span-1 flex items-center justify-center">
					<button
						type="button"
						class="flex items-center"
						on:click={() => (expandedItem = expandedItem === item.id ? null : item.id)}
					>
						<h6 class="font-poppins text-base text-[#007AFF]">
							{expandedItem === item.id ? '' : 'Selengkapnya'}
						</h6>
						{#if expandedItem === item.id}
							<Icon icon="iwwa:close" width="24" height="24" style="color: black" />
						{:else}
							<Icon icon="formkit:arrowright" width="16" height="16" style="color: #007AFF" />
						{/if}
					</button>
				</div>

				{#if expandedItem === item.id}
					<div class="col-span-4">
						<h6 class="font-poppins text-2xl text-black">Skill yang Dipelajari :</h6>
						<ul class="marker:text-background-blue ml-6 list-disc">
							{#each item.id_skill as skill}
								<li class="font-poppins text-base text-black">{skill.nama}</li>
							{/each}
						</ul>
					</div>
					<div class="col-span-6 flex-col">
						<p class="font-poppins text-xl text-black">Nama Instruktur : {item.nama_instruktur}</p>
						<p class="font-poppins mt-1 text-xl text-black">
							Nomor Registrasi Instruktur : {item.noreg_instruktur}
						</p>
					</div>
                    <div class="col-span-2">
                        <form method="post" action="?/verif">
                            <input type="hidden" name="id" id="id" value={item.id} />
                            <button type="submit" class="font-poppins font-semibold text-base bg-[#007AFF] text-bright-white py-2 px-8 rounded-lg disabled:bg-[#8080808C] disabled:cursor-not-allowed" disabled={item.status == 1}>Verifikasi</button>
                        </form>
                    </div>
				{/if}
			</div>

			<!-- Modal Gambar -->
			{#if showModalFoto[item.id]}
				<div class="z-60 fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
					<div
						class="flex h-[325px] flex-col items-center rounded-2xl bg-white px-16 py-8 shadow-2xl sm:h-[380px]"
					>
						<img
							src="{PUBLIC_IMAGE_URL}/{item.file_sertif}"
							alt={item.nama_ls}
							class="h-[240px] w-full object-cover"
						/>

						<button
							type="button"
							class="font-poppins mt-6 rounded-md bg-[#007AFF] px-6 py-1 text-base font-semibold text-[#FDF8F8] md:px-9 md:py-2 md:text-xl lg:px-12 lg:text-2xl"
							on:click={() => (showModalFoto[item.id] = false)}
						>
							Tutup
						</button>
					</div>
				</div>
			{/if}

			{/each}
		</div>
	</div>
	<!-- Modal Add -->
	{#if showModalAdd}
		<div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
			<form method="post" action="?/upload" enctype="multipart/form-data">
				<input type="hidden" name="id_instruktur" value={nama.id_instruktur}>
				<div class="max-h-[630px] w-[750px] overflow-y-scroll rounded-xl bg-white shadow-2xl">
					<!-- Header Modal -->
					<div
						class="flex w-full items-center justify-between rounded-t-xl border-b border-gray-700 p-6"
					>
						<h2 class="font-poppins text-2xl font-semibold text-[#1E1E1E]">
							Tambah Lisensi/Sertifikat
						</h2>
						<button type="button" on:click={() => (showModalAdd = false)} class="text-white">
							<Icon icon="iwwa:close" width="30" height="30" style="color: black" />
						</button>
					</div>

					<!-- Konten Modal -->
					<div class="px-8 pt-4">
						<div class="mb-2 grid grid-cols-8 gap-4">
							<div class="col-span-4">
								<input type="radio" name="type" value="0" id="lisensi" checked />
								<label
									for="lisensi"
									class="font-poppins ml-2 text-base font-semibold text-[#1E1E1E]"
									>Lisensi</label
								>
							</div>
							<div class="col-span-4">
								<input type="radio" name="type" value="1" id="sertifikat" />
								<label
									for="sertifikat"
									class="font-poppins ml-2 text-base font-semibold text-[#1E1E1E]"
									>Sertifikat</label
								>
							</div>
							<div class="col-span-8">
								<label for="nama_ls" class="font-poppins text-base font-semibold text-[#1E1E1E]"
									>Nama Lisensi/Sertifikat</label
								>
								<input
									type="text"
									name="nama_ls"
									id="nama_ls"
									placeholder="Nama Lisensi/Sertifikat"
									class="font-poppins mt-2 w-full rounded-lg border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
								/>
							</div>
							<div class="col-span-8">
								<label for="id_ls" class="font-poppins text-base font-semibold text-[#1E1E1E]"
									>Nomor Registrasi Peserta</label
								>
								<input
									type="text"
									name="id_ls"
									id="id_ls"
									placeholder="Nomor Registrasi Peserta"
									class="font-poppins mt-2 w-full rounded-lg border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
								/>
							</div>
							<div class="col-span-4">
								<label for="tgl" class="font-poppins text-base font-semibold text-[#1E1E1E]"
									>Tanggal Sertifikat/Lisensi</label
								>
								<input
									type="date"
									name="tgl"
									id="tgl"
									placeholder="Tanggal Sertifikat/Lisensi"
									class="font-poppins mt-2 w-full rounded-lg border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
								/>
							</div>
							<div class="col-span-4">
								<label
									for="instansi"
									class="font-poppins text-base font-semibold text-[#1E1E1E]"
									>Instansi Yang Mengeluarkan</label
								>
								<select
									name="instansi"
									id="instansi"
									class="font-poppins mt-2 w-full rounded-lg border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
								>
									<option selected>Pilih Instansi</option>
									{#each organisasi as organisasi}
										<option value={organisasi.id_organisasi}
											>{organisasi.nama_organisasi}</option
										>
									{/each}
								</select>
							</div>
							<div class="col-span-4">
								<label
									for="nama_instruktur"
									class="font-poppins text-base font-semibold text-[#1E1E1E]"
									>Nama Instruktur</label
								>
								<input
									type="text"
									name="nama_instruktur"
									id="nama_instruktur"
									placeholder="Nama Instruktur"
									class="font-poppins mt-2 w-full rounded-lg border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
								/>
							</div>
							<div class="col-span-4">
								<label
									for="noreg_instruktur"
									class="font-poppins text-base font-semibold text-[#1E1E1E]"
									>Nomor Registrasi Instruktur</label
								>
								<input
									type="text"
									name="noreg_instruktur"
									id="noreg_instruktur"
									placeholder="Nomor Registrasi Instruktur"
									class="font-poppins mt-2 w-full rounded-lg border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
								/>
							</div>
							<div class="col-span-8">
								<label for="foto_ls" class="font-poppins text-base font-semibold text-[#1E1E1E]"
									>Unggah Foto</label
								>
								<input
									type="file"
									name="foto_ls"
									id="foto_ls"
									class="font-poppins mt-2 w-full rounded-lg border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
								/>
							</div>
							<div class="col-span-8 flex place-items-center gap-2">
								<label for="skill" class="font-poppins text-base font-semibold text-[#1E1E1E]"
									>Tambah Skill</label
								>
								<select
									bind:this={skillSelect}
									class="font-poppins mt-2 w-full rounded-md border border-[#5B5B5B] p-2 text-base font-medium text-[#5B5B5B]"
								>
									<option selected disabled>Input skill</option>
									{#each skills as skill}
										{#if !selectedSkills.some((s) => s.id === skill.id)}
											<option value={skill.id}>{skill.nama}</option>
										{/if}
									{/each}
								</select>
								<button
									type="button"
									class="text-bright-white font-poppins rounded-md bg-[#34C759] px-4 py-2 text-base font-semibold hover:brightness-90"
									on:click={addSkill}>+Tambah</button
								>
							</div>
							<div class="col-span-8">
								<div class="my-2 flex flex-wrap gap-2">
									{#each selectedSkills as skill}
										<input type="hidden" name="selectedSkills" value={skill.id} />
										<div
											class="flex items-center rounded-lg border border-[#5B5B5B] bg-transparent px-3 py-1"
										>
											<span class="font-poppins whitespace-nowrap text-sm text-[#5B5B5B]"
												>{skill.nama}</span
											>
											<button
												type="button"
												on:click={() => removeSkill(skill.id)}
												class="ml-2 text-[#5B5B5B]">✕</button
											>
										</div>
									{/each}
								</div>
							</div>
						</div>
					</div>

					<!-- Footer Modal -->
					<div class="px-8 pb-4">
						<button
							type="submit"
							class="text-bright-white font-poppins w-full rounded-md bg-[#007AFF] py-2 text-base font-semibold hover:brightness-90"
						>
							Tambahkan
						</button>
					</div>
				</div>
			</form>
		</div>
	{/if}