<script lang="ts">
    import Navbar from "$lib/components/NavbarLogin.svelte";
    import Card from "$lib/components/Card.svelte";
    import dummyphoto from "$lib/assets/dummy-photo.png";

    let id = 1;
</script>

<div>
    <Navbar profile={dummyphoto} {id} />

    <div class="bg-primary-blue pt-36 px-36 pb-4">
        <div class="w-2/3 p-8">
            <h1 class="text-6xl leading-2 font-bold text-white font-montserrat mb-2">Embrace the Adventure</h1>
            <h1 class="text-6xl leading-2 font-bold text-white font-montserrat mt-2">Master the Skills</h1>
            <p class="font-poppins text-white text-sm mt-8">Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque optio tempora beatae temporibus laborum ad illum. Porro doloremque sequi iure quia aperiam velit autem modi, voluptatem pariatur accusamus veniam id!</p>
        </div>
    </div>
    <div class="bg-bright-white px-36 py-8">
        <div class="grid grid-cols-4 gap-4">
            <Card />
            <Card />
            <Card />
            <Card />
        </div>
    </div>
</div>