<script lang="ts">
    import Navbar from "$lib/components/NavbarLogin.svelte";
    import TabNav from "$lib/components/TabNav.svelte";
    import dummyphoto from "$lib/assets/dummy-photo.png";

    const data = $props();
    let bulan = data.data.bulan;
    let tanggal = data.data.tanggal;
    let gender = ["Laki-laki", "Perempuan"]

    let tab = $state("Biodata");
    let id = '1';

    let isChanged = $state(false);

    function handleChange() {
        isChanged = true;
    }

    function triggerChangeProfile() {
        
    }

    function triggerDeleteProfile() {
        
    }


    $inspect(data.data);
</script>

<div>
    <Navbar profile={dummyphoto} {id} />

    <div class="bg-neutral-baby-blue min-h-screen pt-28 pb-16">
        <div class="container mx-auto px-24 flex flex-col items-start">
            <TabNav bind:tab {id} />

            <!-- Foto Profil -->
            <div class="mt-10 px-6">
                <h3 class="font-poppins font-semibold text-2xl text-black">Foto Profil</h3>
                <div class="flex gap-2 items-center mt-4">
                    <img src="{dummyphoto}" alt="" class="w-[120px] h-[120px] rounded-full mr-8">
                    <button on:click={triggerChangeProfile} type="button" class="bg-[#007AFF] hover:brightness-75 text-bright-white py-1 px-2 rounded-lg w-[125px] h-[38px] font-poppins font-semibold text-base">Ubah Foto</button>
                    <button on:click={triggerDeleteProfile} type="button" class="bg-transparent hover:brightness-75 text-[#FF3B30] py-1 px-2 rounded-lg w-[125px] h-[38px] font-poppins font-semibold text-base">Hapus Foto</button>
                </div>
            </div>

            <!-- Profil -->
            <div class="mt-4 bg-bright-white rounded-lg px-8 py-10 w-full">
                <form action="" method="post">
                    <div class="flex gap-8">
                        <!-- Biodata -->
                        <div class="w-full">
                            <h4 class="text-black font-poppins font-semibold text-2xl mb-2">Biodata</h4>
                            <div class="grid gap-2 mb-2 grid-cols-6">
                                <div class="col-span-6">
                                    <label for="nama" class="font-poppins font-medium text-lg text-[#5B5B5B]">Nama Lengkap</label>
                                    <input type="text" name="nama" id="nama" on:input={handleChange} value="{data.data.nama}" placeholder="Nama Lengkap" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>
                            
                                <div class="col-span-3">
                                    <label for="tempat_lahir" class="font-poppins font-medium text-lg text-[#5B5B5B]">Tempat Lahir</label>
                                    <input type="text" name="tempat_lahir" id="tempat_lahir" on:input={handleChange} value="{data.data.tempat_lahir}" placeholder="Tempat Lahir" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>
                                <div class="col-span-3">
                                    <label for="jenis_kelamin" class="font-poppins font-medium text-lg text-[#5B5B5B]">Jenis Kelamin</label>
                                    <select name="jenis_kelamin" id="jenis_kelamin" on:input={handleChange} class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                        {#each gender as g}
                                            {#if g == data.data.jenis_kelamin} <option selected value={data.data.jenis_kelamin}>{g}</option>
                                            {:else} <option value={g}>{g}</option>
                                            {/if}
                                        {/each}
                                </div>

                                <div class="col-span-2">
                                    <label for="tgl_lahir" class="font-poppins font-medium text-lg text-[#5B5B5B]">Tanggal Lahir</label>
                                    <select name="tgl_lahir" id="tgl_lahir" on:input={handleChange} class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                        {#each tanggal as t, i}
                                            {#if t == data.data.tgl_lahir} <option selected value={data.data.tgl_lahir}>{t}</option>
                                            {:else} <option value={i + 1}>{t}</option>
                                            {/if}
                                        {/each}
                                    </select>  
                                </div>
                                <div class="col-span-2">
                                    <label for="bln_lahir" class="font-poppins font-medium text-lg text-[#5B5B5B]">Bulan Lahir</label>
                                    <select name="bln_lahir" id="bln_lahir" on:input={handleChange} class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                        {#each bulan as b, i}
                                            {#if b == data.data.bln_lahir} <option selected value={data.data.bln_lahir}>{b}</option>
                                            {:else} <option value={i + 1}>{b}</option>
                                            {/if}
                                        {/each}
                                    </select>                                    
                                </div>
                                <div class="col-span-2">
                                    <label for="thn_lahir" class="font-poppins font-medium text-lg text-[#5B5B5B]">Tahun Lahir</label>
                                    <input type="number" name="thn_lahir" id="thn_lahir" on:input={handleChange} min="1900" value="{data.data.thn_lahir}" placeholder="Tahun Lahir" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>
                                <div class="col-span-3">
                                    <label for="no_telp" class="font-poppins font-medium text-lg text-[#5B5B5B]">Nomor Telepon</label>
                                    <input type="number" name="no_telp" id="no_telp" on:input={handleChange} maxlength="13" value="{data.data.no_telp}" placeholder="Nomor Telepon" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>
                                <div class="col-span-3">
                                    <label for="email" class="font-poppins font-medium text-lg text-[#5B5B5B]">Alamat Email</label>
                                    <input type="email" name="email" id="email" on:input={handleChange} value="{data.data.email}" placeholder="Alamat Email" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full">
                                </div>
                            </div>
                        </div>

                        <!-- Alamat -->
                        <div class="w-full">
                            <h4 class="text-black font-poppins font-semibold text-2xl mb-2">Alamat Anda</h4>
                            <label for="kota" class="font-poppins font-medium text-lg text-[#5B5B5B]">Kota</label>
                            <input type="text" name="kota" id="kota" on:input={handleChange} value="{data.data.kota}" placeholder="Kota" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full mb-2">
                            <label for="alamat" class="font-poppins font-medium text-lg text-[#5B5B5B]">Alamat</label>
                            <input type="text" name="alamat" id="alamat" on:input={handleChange} value="{data.data.alamat}" placeholder="Alamat" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full mb-2">
                            <label for="kode_pos" class="font-poppins font-medium text-lg text-[#5B5B5B]">Kode Pos</label>
                            <input type="number" name="kode_pos" id="kode_pos" on:input={handleChange} minlength="5" maxlength="5" value="{data.data.kode_pos}" placeholder="Kode Pos" class="text-lg font-poppins text-[#5B5B5B] p-2 mt-2 border rounded-lg w-full mb-2">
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
                <div class="flex mt-4 gap-1">
                    <div class="bg-transparent text-secondary-blue border-2 rounded-2xl border-secondary-blue text-sm font-semibold font-poppins px-4 py-2">Mask Clearing</div>
                    <div class="bg-transparent text-secondary-blue border-2 rounded-2xl border-secondary-blue text-sm font-semibold font-poppins px-4 py-2">Perfect Buoyancy</div>
                </div>
                
            </div>
        </div>
    </div>
</div>