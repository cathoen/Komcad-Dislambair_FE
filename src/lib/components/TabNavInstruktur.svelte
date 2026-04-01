<script>
    export let activeTab;
</script>

<div class="w-full bg-bright-white rounded-lg flex px-4 md:px-10 py-2 gap-2 md:gap-4 
            overflow-x-auto whitespace-nowrap">
    <a href="/instruktur/profile" class="font-poppins font-medium text-sm md:text-xl px-3 md:px-4 py-2 rounded-lg flex-shrink-0"
        class:bg-primary-blue={activeTab === "Biodata"} 
        class:text-bright-white={activeTab === "Biodata"}
        class:bg-bright-white={activeTab !== "Biodata"}
        class:text-tab-nav={activeTab !== "Biodata"}>
        Biodata
    </a>
    <a href="/instruktur/lisensi" class="font-poppins font-medium text-sm md:text-xl px-3 md:px-4 py-2 rounded-lg flex-shrink-0"
        class:bg-primary-blue={activeTab === "Lisensi & Sertifikat"} 
        class:text-bright-white={activeTab === "Lisensi & Sertifikat"}
        class:bg-bright-white={activeTab !== "Lisensi & Sertifikat"}
        class:text-tab-nav={activeTab !== "Lisensi & Sertifikat"}>
        Lisensi & Sertifikat
    </a>
    <!-- <a href="/instruktur/event" class="font-poppins font-medium text-sm md:text-xl px-3 md:px-4 py-2 rounded-lg flex-shrink-0"
        class:bg-primary-blue={activeTab === "Kelas & Acara"} 
        class:text-bright-white={activeTab === "Kelas & Acara"}
        class:bg-bright-white={activeTab !== "Kelas & Acara"}
        class:text-tab-nav={activeTab !== "Kelas & Acara"}>
        Acara
    </a> -->
    <a href="/instruktur/dive-log" class="font-poppins font-medium text-sm md:text-xl px-3 md:px-4 py-2 rounded-lg flex-shrink-0"
        class:bg-primary-blue={activeTab === "Dive Log"} 
        class:text-bright-white={activeTab === "Dive Log"}
        class:bg-bright-white={activeTab !== "Dive Log"}
        class:text-tab-nav={activeTab !== "Dive Log"}>
        Dive Log
    </a>
    <!-- <a href="/instruktur/membership" class="font-poppins font-medium text-sm md:text-xl px-3 md:px-4 py-2 rounded-lg flex-shrink-0"
        class:bg-primary-blue={activeTab === "Membership"} 
        class:text-bright-white={activeTab === "Membership"}
        class:bg-bright-white={activeTab !== "Membership"}
        class:text-tab-nav={activeTab !== "Membership"}>
        Membership
    </a> -->
</div>
