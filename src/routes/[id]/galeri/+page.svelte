<script lang="ts">
    import Navbar from "$lib/components/NavbarLogin.svelte";

    import dummyphoto from "$lib/assets/dummy-photo.png";
    import dummyphoto2 from "$lib/assets/dummy-photo2.png";
    import dummyphoto3 from "$lib/assets/dummy-photo3.png";
    import dummyphoto4 from "$lib/assets/dummy-photo4.png";
    import dummyphoto5 from "$lib/assets/dummy-photo5.png";
    import dummyphoto6 from "$lib/assets/dummy-photo6.png";
    import dummyphoto7 from "$lib/assets/dummy-photo7.png";
    import dummyphoto8 from "$lib/assets/dummy-photo8.png";
    import dummyphoto9 from "$lib/assets/dummy-photo9.png";
    import dummyphoto10 from "$lib/assets/dummy-photo10.png";
    import dummyphoto11 from "$lib/assets/dummy-photo11.png";
    import dummyphoto12 from "$lib/assets/dummy-photo12.png";

    let dataa = [
        {id: 1, photo: dummyphoto, title: "Fun Diving", location: "Labuan Bajo", date: "12 Januari 2023"},
        {id: 2, photo: dummyphoto2, title: "Fun Diving", location: "Labuan Bajo", date: "12 Januari 2023"},
        {id: 3, photo: dummyphoto3, title: "Fun Diving", location: "Labuan Bajo", date: "12 Januari 2023"},
        {id: 4, photo: dummyphoto4, title: "Fun Diving", location: "Labuan Bajo", date: "12 Januari 2023"},
        {id: 5, photo: dummyphoto5, title: "Fun Diving", location: "Labuan Bajo", date: "12 Januari 2023"},
        {id: 6, photo: dummyphoto6, title: "Fun Diving", location: "Labuan Bajo", date: "12 Januari 2023"},
        {id: 7, photo: dummyphoto7, title: "Fun Diving", location: "Labuan Bajo", date: "12 Januari 2023"},
        {id: 8, photo: dummyphoto8, title: "Fun Diving", location: "Labuan Bajo", date: "12 Januari 2023"},
        {id: 9, photo: dummyphoto9, title: "Fun Diving", location: "Labuan Bajo", date: "12 Januari 2023"},
        {id: 10, photo: dummyphoto10, title: "Fun Diving", location: "Labuan Bajo", date: "12 Januari 2023"},
        {id: 11, photo: dummyphoto11, title: "Fun Diving", location: "Labuan Bajo", date: "12 Januari 2023"},
        {id: 12, photo: dummyphoto12, title: "Fun Diving", location: "Labuan Bajo", date: "12 Januari 2023"},
    ]

    let id = 1;
</script>

<div>
    <Navbar profile={dummyphoto} {id} />

    <div class="bg-primary-blue pt-36 px-36 min-h-screen pb-16">
        <div class="w-2/3 p-8">
            <h1 class="text-6xl leading-tight font-bold text-white font-montserrat mb-4">
                Embrace the Adventure <br> Master the Skills
            </h1>
            <p class="font-poppins text-white text-sm mt-8">Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque optio tempora beatae temporibus laborum ad illum. Porro doloremque sequi iure quia aperiam velit autem modi, voluptatem pariatur accusamus veniam id!</p>
        </div>
    
        <div class="columns-4 gap-6 px-10 space-y-6">
            {#each dataa as item}
                <div class="break-inside-avoid">
                    <img src="{item.photo}" alt="" class="w-[356px] h-auto rounded-lg">
                    <div class="flex justify-between py-4 items-center">
                        <h6 class="font-poppins font-semibold text-base text-white">{item.title}</h6>
                        <div class="text-center">
                            <p class="font-poppins text-xs text-accent-aqua-blue">{item.location}</p>
                            <p class="font-poppins text-xs text-neutral-baby-blue">{item.date}</p>
                        </div>
                    </div>
                </div>
            {/each}

        </div>
    </div>
</div>