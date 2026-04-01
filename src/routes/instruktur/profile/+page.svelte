<script lang="ts">
    import Navbar from "$lib/components/NavbarInstruktur.svelte";
    import Sidebar from "$lib/components/SidebarInstruktur.svelte";
    import TabNav from "$lib/components/TabNavInstruktur.svelte";
    import user from "$lib/assets/useradmin.png";
	import Icon from "@iconify/svelte";

    const { data } = $props();
    $inspect(data);
    const profile = data.data.data;

    const formatTanggal = (dateString: string) => {
        const date = new Date(dateString);
        return {
            day: date.getDate(),
            month: date.getMonth() + 1,
            year: date.getFullYear()
        };
    }

    const tglLahir = formatTanggal(profile.tanggal_lahir);

    let profileName = $state(data.profileName);
    let profileImage = $state(data.profileImageUrl ?? user);

    let bulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    let tanggal = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31];
    let gender = ["Laki-laki", "Perempuan"];

    let isChanged = $state(false);
    let modalError = $state(false);
    let modalSuccess = $state(false);
    let modalMessage = $state("");

    function handleChange() {
        isChanged = true;
    }

    function showErrorModal(message: string) {
        modalMessage = message;
        modalError = true;
    }

    function showSuccessModal() {
        modalSuccess = true;
        setTimeout(() => window.location.reload(), 1000);
    }

    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();
        const form = event.target as HTMLFormElement;

        const oldPassword = (form.password_lama as HTMLInputElement).value;
        const newPassword = (form.password_baru as HTMLInputElement).value;

        if ((oldPassword && !newPassword) || (!oldPassword && newPassword)) {
            showErrorModal("Jika ingin mengganti password, <strong>Password Lama</strong> dan <strong>Password Baru</strong> harus diisi.");
            return;
        }

        const formData = new FormData(form);

        try {
            const response = await fetch("?/update", {
                method: "POST",
                body: formData
            });

            const results = await response.json();
            const result = JSON.parse(results.data);

            if (result[1] === true) {
                showSuccessModal();
            } else {
                showErrorModal(result[2] || "Terjadi kesalahan saat memperbarui data.");
            }
        } catch (error) {
            showErrorModal("Gagal terhubung ke server. Silakan coba lagi nanti.");
        }
    }

    async function handleProfileUpload(event: Event) {
        const input = event.target as HTMLInputElement;
        if (!input.files || input.files.length === 0) return;

        const formData = new FormData();
        formData.append("profil", input.files[0]);

        try {
            const res = await fetch("?/change", {
                method: "POST",
                body: formData,
            });

            const results = await res.json();
            const result = JSON.parse(results.data);

            console.log(result)
            if (result[1] === true) {
                showSuccessModal();
            } else {
                showErrorModal(result[2] || "Gagal mengunggah foto profil.");
            }
        } catch (error) {
            showErrorModal("Gagal mengunggah foto profil.");
        }
    }
</script>

<div class="flex bg-bright-white">
    <Sidebar activeMenu="Profile" />

    <Navbar profile={profileImage} nama={profileName} title="Profil Instruktur" />

    <div class="bg-neutral-baby-blue min-h-screen lg:ml-[300px] pt-36 pb-12">
        <div class="container mx-auto px-8 flex flex-col items-start">
            <TabNav activeTab="Biodata" />

            <!-- Foto Profil -->
            <div class="mt-10 px-6">
                <h3 class="font-poppins font-semibold text-2xl text-black">Foto Profil</h3>
                <div class="flex gap-2 items-center mt-4">
                    <img src="{profileImage}" alt="" class="w-[120px] h-[120px] rounded-full mr-8">
                    <input type="file" id="uploadFoto" accept="image/*" class="hidden" on:change={handleProfileUpload} />
                    <button on:click={() => document.getElementById('uploadFoto')?.click()} class="bg-[#007AFF] hover:brightness-75 text-bright-white py-1 px-2 rounded-lg w-[125px] h-[38px] font-poppins font-semibold text-base">Ubah Foto</button>
                    <form action="?/delete" method="post">
                        <button type="submit" class="bg-transparent hover:brightness-75 text-[#FF3B30] py-1 px-2 rounded-lg w-[125px] h-[38px] font-poppins font-semibold text-base">Hapus Foto</button>
                    </form>
                </div>
            </div>

            <!-- Profil -->
            <div class="mt-4 bg-bright-white rounded-lg px-8 py-10 w-full">
                <form action="?/update" method="post" on:submit|preventDefault={e => { handleSubmit(e);}}>
                    <div class="flex gap-8">
                        <!-- Biodata -->
                        <div class="w-full">
                            <h4 class="text-black font-poppins font-semibold text-2xl mb-2">Biodata</h4>
                            <div class="grid gap-2 mb-2 grid-cols-6">
                                <div class="col-span-6">
                                    <label for="nama" class="font-poppins font-medium text-lg text-[#5B5B5B]">Nama Lengkap</label>
                                    <input type="text" name="nama" id="nama" on:input={handleChange} value={profile.nama_instruktur} placeholder="Nama Lengkap" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>

                                <div class="col-span-6">
                                    <label for="noreg" class="font-poppins font-medium text-lg text-[#5B5B5B]">Nomor Registrasi</label>
                                    <input type="text" name="noreg" id="noreg" on:input={handleChange} value={profile.noreg_instruktur} placeholder="Nomor Registrasi" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>
                            
                                <div class="col-span-3">
                                    <label for="tempat_lahir" class="font-poppins font-medium text-lg text-[#5B5B5B]">Tempat Lahir</label>
                                    <input type="text" name="tempat_lahir" id="tempat_lahir" on:input={handleChange} value={profile.tempat_lahir} placeholder="Tempat Lahir" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>

                                <div class="col-span-3">
                                    <label for="jenis_kelamin" class="font-poppins font-medium text-lg text-[#5B5B5B]">Jenis Kelamin</label>
                                    <select name="jenis_kelamin" id="jenis_kelamin" on:input={handleChange} class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                        {#each gender as g}
                                            {#if g == profile.gender} <option selected value={profile.gender}>{g}</option>
                                            {:else} <option value={g}>{g}</option>
                                            {/if}
                                        {/each}
                                </div>

                                <div class="col-span-2">
                                    <label for="tgl_lahir" class="font-poppins font-medium text-lg text-[#5B5B5B]">Tanggal Lahir</label>
                                    <select name="tgl_lahir" id="tgl_lahir" on:input={handleChange} class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                        {#each tanggal as t}
                                            <option value={t} selected={t === tglLahir.day}>{t}</option>
                                        {/each}
                                    </select>  
                                </div>

                                <div class="col-span-2">
                                    <label for="bln_lahir" class="font-poppins font-medium text-lg text-[#5B5B5B]">Bulan Lahir</label>
                                    <select name="bln_lahir" id="bln_lahir" on:input={handleChange} class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                        {#each bulan as b, i}
                                            <option value={i + 1} selected={i + 1 === tglLahir.month}>{b}</option>
                                        {/each}
                                    </select>                                    
                                </div>

                                <div class="col-span-2">
                                    <label for="thn_lahir" class="font-poppins font-medium text-lg text-[#5B5B5B]">Tahun Lahir</label>
                                    <input type="number" name="thn_lahir" id="thn_lahir" on:input={handleChange} min="1900" value={tglLahir.year} placeholder="Tahun Lahir" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>

                                <div class="col-span-3">
                                    <label for="no_telp" class="font-poppins font-medium text-lg text-[#5B5B5B]">Nomor Telepon</label>
                                    <input type="text" name="no_telp" id="no_telp" on:input={handleChange} maxlength="13" value={profile.no_telp} placeholder="Nomor Telepon" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>

                                <div class="col-span-3">
                                    <label for="email" class="font-poppins font-medium text-lg text-[#5B5B5B]">Alamat Email</label>
                                    <input type="email" name="email" id="email" on:input={handleChange} value={profile.email} placeholder="Alamat Email" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>

                                <div class="col-span-3">
                                    <label for="password_lama" class="font-poppins font-medium text-lg text-[#5B5B5B]">Password Lama</label>
                                    <input type="password" name="password_lama" id="password_lama" on:input={handleChange} placeholder="Password Lama" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>

                                <div class="col-span-3">
                                    <label for="password_baru" class="font-poppins font-medium text-lg text-[#5B5B5B]">Password Baru</label>
                                    <input type="password" name="password_baru" id="password_baru" on:input={handleChange} placeholder="Password Baru" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>
                            </div>
                        </div>

                        <!-- Alamat -->
                        <div class="w-full">
                            <h4 class="text-black font-poppins font-semibold text-2xl mb-2">Alamat Anda</h4>
                            <label for="kota" class="font-poppins font-medium text-lg text-[#5B5B5B]">Kota</label>
                            <input type="text" name="kota" id="kota" on:input={handleChange} value={profile.asal} placeholder="Kota" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full mb-2">
                            <label for="alamat" class="font-poppins font-medium text-lg text-[#5B5B5B]">Alamat</label>
                            <input type="text" name="alamat" id="alamat" on:input={handleChange} value={profile.alamat} placeholder="Alamat" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full mb-2">
                            <label for="kode_pos" class="font-poppins font-medium text-lg text-[#5B5B5B]">Kode Pos</label>
                            <input type="text" name="kode_pos" id="kode_pos" on:input={handleChange} minlength="5" maxlength="5" value={profile.kode_pos} placeholder="Kode Pos" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full mb-2">
                        </div>
                    </div>
                    <button type="submit" class="bg-[#007AFF] text-bright-white py-2 px-8 rounded-lg font-poppins font-bold text-xl mt-4 disabled:bg-[#8080808C] disabled:cursor-not-allowed"
                    disabled={!isChanged}>
                    Simpan</button>
                </form>
            </div>

            <!-- Skill -->
            <div class="mt-4 bg-bright-white rounded-lg px-8 py-10 w-full">
                <h4 class="text-black font-poppins font-semibold text-2xl mb-2">Skill yang Dikuasai</h4>
                <div class="flex mt-4 gap-x-1 flex-wrap gap-y-2">
                    {#each profile.skill as skill}
                        <div class="bg-transparent text-secondary-blue border-2 rounded-2xl border-secondary-blue text-sm font-semibold font-poppins px-4 py-2">{skill.nama}</div>
                    {/each}
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Modal Error -->
{#if modalError}
    <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60">
        <div class="bg-white rounded-2xl shadow-2xl w-[325px] sm:w-[380px] py-8 px-16 flex flex-col items-center">
            <Icon icon="healthicons:no-outline" class="text-[#E0211F] w-[65px] md:w-[75px] h-[65px] md:h-[75px] mb-4" />
            
            <h6 class="font-poppins font-semibold text-base md:text-lg text-[#E0211F] mb-2 pb-1 border-b-2">Perubahan Gagal</h6>

            <p class="font-poppins font-medium text-xs md:text-sm text-[#808080] text-center mb-4">
                {@html modalMessage}
            </p>

            <button type="button" 
                class="bg-[#E0211F] text-white font-poppins font-semibold text-xs md:text-sm px-8 py-2 rounded-md"
                on:click={() => modalError = false}>
                OK
            </button>
        </div>
    </div>
{/if}

<!-- Modal Sukses -->
{#if modalSuccess}
    <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60">
        <div class="bg-white rounded-2xl shadow-2xl w-[325px] sm:w-[380px] py-8 px-16 flex flex-col items-center">
            <Icon icon="healthicons:yes-outline" class="text-green-500 w-[65px] md:w-[75px] h-[65px] md:h-[75px] mb-4" />
            <h6 class="font-poppins font-semibold text-lg md:text-xl text-green-500 mb-2">Perubahan Berhasil</h6>
        </div>
    </div>
{/if}
