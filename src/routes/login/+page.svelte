<script lang="ts">
	import { enhance } from "$app/forms";
	import { goto } from "$app/navigation";
	import { page } from "$app/state";

    import Icon from "@iconify/svelte";

	let loading = false;
	let showModal = false;
	let modalMessage = "";

    let showSuccessModal = false;

	function showError(message) {
		modalMessage = message;
		showModal = true;
        showSuccessModal = false;
	}

    function showSuccess() {
        showSuccessModal = true;
        showModal = false;
    }

	function closeModal() {
		showModal = false;
		modalMessage = "";
	}

    function closeSuccessModal() {
		showSuccessModal = false;
	}
</script>

<div class="relative grid h-screen place-items-center bg-cover bg-center bg-no-repeat bg-login-bg">
    <div class="absolute inset-0 bg-black opacity-50"></div>

    <div class="relative mx-auto w-[325px] md:w-[500px] h-[380px] md:h-[419px] p-14 shadow rounded-2xl bg-white bg-opacity-50">
        <h1 class="text-2xl md:text-4xl lg:text-4xl font-bold mb-2 font-museo">Login</h1>
        <h2 class="text-xs md:text-base lg:text-base font-medium text-[#142F52] font-murecho">Diving Experience You'll Never Forget</h2>

        <form 
            action="?/login" 
            method="post" 
            use:enhance={({formData, cancel}) => {
                loading = true;

                return async ({ result }) => {
                    if (result.type === "success") {
                        if (!result.data) {
                            showError("Terjadi kesalahan, coba lagi.");
                            loading = false;
                            return;
                        }

                        const data = result.data as { userRole?: string };

                        if (!data.userRole) {
                            showError("User role tidak ditemukan.");
                            loading = false;
                            return;
                        }
                        
                        showSuccess();

                        setTimeout(() => {
                            if (data.userRole === "member") {
                                goto("/member");
                            } else if (data.userRole === "instruktur") {
                                goto("/instruktur2/kelas");
                            } else if (data.userRole === "admin") {
                                goto("/admin/beranda");
                            } else if (data.userRole === "mitra") {
                                goto("/mitra");
                            } else {
                                goto("/");
                            }
                        }, 1500); // Redirect setelah 1.5 detik
                    } else if (result.type === 'failure') {
                        showError(result.data?.message || "Gagal, salah email atau password");
                    }

                    loading = false;
                };
            }}
        >
            <span class="font-bold text-xs md:text-sm pl-2 font-murecho">Email</span>
            <input type="text" name="email" id="email" placeholder="Email" class="w-full rounded-md border border-gray-300 p-2 text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 mb-2 font-murecho text-xs md:text-sm font-bold placeholder:text-xs md:placeholder:text-sm placeholder:font-bold placeholder:font-murecho">

            <span class="font-bold text-xs md:text-sm pl-2 font-murecho">Password</span>
            <input type="password" name="password" id="password" placeholder="Password" class="w-full rounded-md border border-gray-300 p-2 text-gray-700 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 mb-2 font-murecho text-xs md:text-sm font-bold placeholder:text-xs md:placeholder:text-sm placeholder:font-bold placeholder:font-murecho">
        
            <button type="submit" class="block w-1/2 text-white bg-[#093B70] text-sm md:text-base mx-auto mt-2 rounded-md p-2 font-medium font-murecho">
                {#if loading}
                    Loading...
                {:else}
                    Login
                {/if}
            </button>
        </form>
    </div>
</div>

<!-- Modal login error -->
{#if showModal}
    <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60">
        <div class="bg-white rounded-2xl shadow-2xl w-[325px] sm:w-[380px] py-8 px-16 flex flex-col items-center">
            <Icon icon="healthicons:no-outline" class="text-[#E0211F] w-[65px] md:w-[75px] h-[65px] md:h-[75px] mb-4" />
            
            <h6 class="font-poppins font-semibold text-base md:text-lg text-[#E0211F] mb-2 pb-1 border-b-2">Login gagal</h6>

            <p class="font-poppins font-medium text-xs md:text-sm text-[#808080] text-center mb-4">
                {modalMessage}
            </p>

            <button type="button" 
                class="bg-[#E0211F] text-white font-poppins font-semibold text-xs md:text-sm px-8 py-2 rounded-md"
                on:click={closeModal}>
                OK
            </button>
        </div>
    </div>               
{/if}

<!-- Modal login success -->
{#if showSuccessModal}
    <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60">
        <div class="bg-white rounded-2xl shadow-2xl w-[325px] sm:w-[380px] py-8 px-16 flex flex-col items-center">
            <Icon icon="healthicons:yes-outline" class="text-green-500 w-[65px] md:w-[75px] h-[65px] md:h-[75px] mb-4" />
            
            <h6 class="font-poppins font-semibold text-lg md:text-xl text-green-500 mb-2">Login Berhasil</h6>
        </div>
    </div>               
{/if}
