<script lang="ts">
	import Icon from "@iconify/svelte";

    const data = $props();
    let log = data.data.diveLogData.data;
    let params = data.data.id;
    let id_member = data.data.id_member;
    $inspect(data);

    const formatTanggal = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        });
    };

</script>

<div class="min-h-screen bg-bright-white flex flex-col items-center py-12 px-6">
	<!-- Progress Indicator -->
	<div class="items-center grid grid-cols-10 gap-4 mb-10 mt-4">
		<div class="flex flex-col items-center col-span-3">
        <div class="w-10 h-10 flex items-center place-items-center justify-center rounded-full bg-[#5B5B5B]">
            <Icon icon="ic:round-check" width="24" height="24"  class="text-bright-white" />
        </div>
        <p class="text-sm font-poppins font-medium text-[#5B5B5B] mt-2">Informasi Kegiatan</p>
    </div>
    <div class="w-full h-0.5 bg-gray-300 mb-4 col-span-4"></div>
    <div class="flex flex-col items-center col-span-3">
            <div class="bg-background-blue text-white w-10 h-10 flex items-center justify-center rounded-full">
                <Icon icon="mynaui:pencil" width="24" height="24"  class="text-bright-white" />
			</div>
			<p class="text-sm font-poppins font-medium text-[#5B5B5B] mt-2">Tambah Dive</p>
		</div>
	</div>

	<!-- Form -->
	<div class="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 mt-4">
        {#each log as log}
        <a href="/admin/instruktur/{id_member}/dive-log/{params}/detail/{log.id_log}">
            <div class="bg-bright-white p-6 rounded-xl shadow-md w-full place-items-center py-12">
                <h3 class="font-poppins font-semibold text-xl text-[#5B5B5B] mb-2">{log.nama}</h3>
                <p class="font-poppins font-medium text-[#5B5B5B80]">{formatTanggal(log.tanggal)}</p>
                <p class="font-poppins font-medium text-[#5B5B5B]">{log.lokasi}</p>
            </div>
        </a>
        {/each}
        <a href="/admin/instruktur/{id_member}/dive-log/{params}/detail/tambah">
            <div class="bg-bright-white p-6 rounded-xl shadow-md w-full place-items-center py-12">
                <Icon icon="mingcute:add-fill" width="40" height="40"  class="text-[#5B5B5B80]" />
                <p class="font-poppins font-medium text-sm mt-1 text-[#5B5B5B80] text-center">Tambah <br> Penyelaman</p>
            </div>
        </a>
	</div>

	<!-- Button Aksi -->
	<div class="flex gap-4">
		<a href="/admin/instruktur/{id_member}/dive-log/{params}" class="bg-[#3C3C43] bg-opacity-30 text-bright-white font-poppins hover:brightness-90 font-bold text-xl px-8 py-2 rounded-md">
			Kembali
        </a>
		<a href="/admin/instruktur/{id_member}/dive-log" class="bg-greenn hover:brightness-90 text-bright-white font-poppins text-xl font-bold px-10 py-2 rounded-md">
			Simpan
        </a>
	</div>
</div>
