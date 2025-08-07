
<script>
    import PioneerCard from "./PioneerCard.svelte";
    import Modal from "./Modal.svelte";

    const pioneers = [
        {
            id: "lalitha",
            name: "A. Lalitha",
            field: "Electrical Engineering",
            contribution:
                "India's first female engineer, she was a pioneer in a male-dominated field. She worked on projects for the Bhakra Nangal dam and designed transmission lines.",
            credit: "While a celebrated figure within engineering circles, her story is not widely known to the general public, and her pioneering role in India's industrial development is often overlooked in favor of her male counterparts.",
            imageUrl:
                "https://placehold.co/300x300/EAEAEA/333333?text=A.+Lalitha",
        },
        {
            id: "lovelace",
            name: "Ada Lovelace",
            field: "Mathematics & Computing",
            contribution:
                "A brilliant mathematician who is considered the first computer programmer for her work on Charles Babbage's Analytical Engine.",
            credit: "Her work was largely forgotten for a century, and Babbage was often credited as the sole genius behind the concepts. It wasn't until the mid-20th century that her contributions were rediscovered and celebrated.",
            imageUrl:
                "/assets/ada_lovelace.png",
        },
        {
            id: "curie",
            name: "Marie Curie",
            field: "Physics & Chemistry",
            contribution:
                "Conducted pioneering research on radioactivity. She was the first woman to win a Nobel Prize, the only person to win the Nobel Prize in two different scientific fields.",
            credit: "Despite her groundbreaking work, she faced significant opposition from the male-dominated scientific community in France and was never granted membership in the French Academy of Sciences.",
            imageUrl:
                "https://placehold.co/300x300/EAEAEA/333333?text=Marie+Curie",
        },
        {
            id: "franklin",
            name: "Rosalind Franklin",
            field: "Chemistry & X-ray Crystallography",
            contribution:
                'Made critical contributions to the understanding of the molecular structures of DNA, RNA, viruses, coal, and graphite. Her "Photo 51" was crucial to understanding the DNA double helix.',
            credit: "Her data was used by Watson and Crick to formulate their famous 1953 model of DNA, for which they won the Nobel Prize. Franklin's contribution was not fully acknowledged until after her death.",
            imageUrl:
                "https://placehold.co/300x300/EAEAEA/333333?text=Rosalind+Franklin",
        },
        {
            id: "lamarr",
            name: "Hedy Lamarr",
            field: "Acting & Invention",
            contribution:
                'Co-invented a "Secret Communication System" during WWII to combat Nazis. This frequency-hopping technology was a precursor to modern Wi-Fi, GPS, and Bluetooth.',
            credit: "Better known for her film career, her invention was ignored by the U.S. Navy at the time. The principles of her work were not widely used until decades later, and she received little recognition for it during her lifetime.",
            imageUrl:
                "https://placehold.co/300x300/EAEAEA/333333?text=Hedy+Lamarr",
        },
        
    ];

    let selectedPioneer = null;

    function showDetails(event) {
        selectedPioneer = event.detail;
    }

    function closeModal() {
        selectedPioneer = null;
    }
</script>

<main>
    <div class="gallery">
        {#each pioneers as pioneer (pioneer.id)}
            <PioneerCard {pioneer} on:cardClick={showDetails} />
        {/each}
    </div>
    {#if selectedPioneer}
        <Modal pioneer={selectedPioneer} on:close={closeModal} />
    {/if}
</main>

<style>
    :global(body) {
        background-color: #fdfdfd;
        color: #333;
        margin: 0;
        padding: 0;
    }
    main {
        width: 100%;
        margin: 2rem auto;
        padding: 0 2rem;
        text-align: center;
    }
    .title {
        font-size: 3rem;
        font-weight: 500;
        margin-bottom: 2rem;
        font-family: "Cormorant Garamond", serif;
    }
    .gallery {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 2rem;
        justify-content: center;
        text-align: center;
    }
</style>
