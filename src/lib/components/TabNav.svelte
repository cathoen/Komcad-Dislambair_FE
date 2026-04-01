<script>
    export let activeTab;
</script>

<div class="w-full bg-bright-white rounded-lg flex px-4 md:px-10 py-2 gap-2 md:gap-4 
            overflow-x-auto whitespace-nowrap">
    <a href="/member/profile" class="font-poppins font-medium text-sm md:text-xl px-3 md:px-4 py-2 rounded-lg flex-shrink-0"
        class:bg-primary-blue={activeTab === "Biodata"} 
        class:text-bright-white={activeTab === "Biodata"}
        class:bg-bright-white={activeTab !== "Biodata"}
        class:text-tab-nav={activeTab !== "Biodata"}>
        Biodata
    </a>
    <a href="/member/lisensi" class="font-poppins font-medium text-sm md:text-xl px-3 md:px-4 py-2 rounded-lg flex-shrink-0"
        class:bg-primary-blue={activeTab === "Lisensi & Sertifikat"} 
        class:text-bright-white={activeTab === "Lisensi & Sertifikat"}
        class:bg-bright-white={activeTab !== "Lisensi & Sertifikat"}
        class:text-tab-nav={activeTab !== "Lisensi & Sertifikat"}>
        Lisensi & Sertifikat
    </a>
    <a href="/member/event" class="font-poppins font-medium text-sm md:text-xl px-3 md:px-4 py-2 rounded-lg flex-shrink-0"
        class:bg-primary-blue={activeTab === "Kelas & Acara"} 
        class:text-bright-white={activeTab === "Kelas & Acara"}
        class:bg-bright-white={activeTab !== "Kelas & Acara"}
        class:text-tab-nav={activeTab !== "Kelas & Acara"}>
        Kelas & Acara
    </a>
    <a href="/member/dive-log" class="font-poppins font-medium text-sm md:text-xl px-3 md:px-4 py-2 rounded-lg flex-shrink-0"
        class:bg-primary-blue={activeTab === "Dive Log"} 
        class:text-bright-white={activeTab === "Dive Log"}
        class:bg-bright-white={activeTab !== "Dive Log"}
        class:text-tab-nav={activeTab !== "Dive Log"}>
        Dive Log
    </a>
    <a href="/member/membership" class="font-poppins font-medium text-sm md:text-xl px-3 md:px-4 py-2 rounded-lg flex-shrink-0"
        class:bg-primary-blue={activeTab === "Membership"} 
        class:text-bright-white={activeTab === "Membership"}
        class:bg-bright-white={activeTab !== "Membership"}
        class:text-tab-nav={activeTab !== "Membership"}>
        Membership
    </a>
    <a href="/logout" rel="external" class="font-poppins font-medium text-sm md:text-xl px-3 md:px-4 py-2 rounded-lg flex-shrink-0"
        class:bg-primary-blue={activeTab === "Logout"} 
        class:text-bright-white={activeTab === "Logout"}
        class:bg-bright-white={activeTab !== "Logout"}
        class:text-tab-nav={activeTab !== "Logout"}>
        Logout
    </a>
</div>
