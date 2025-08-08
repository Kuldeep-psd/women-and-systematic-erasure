<script>
    import PioneerCard from "./PioneerCard.svelte";
    import Modal from "./Modal.svelte";

    const pioneers = [
        {
            id: "lalitha",
            name: "A. Lalitha",
            year: 1943,
            field: "Electrical Engineering",
            contribution: "India's first female engineer, she was a pioneer in a male-dominated field. She worked on projects for the Bhakra Nangal dam and designed transmission lines.",
            credit: "While a celebrated figure within engineering circles, her story is not widely known to the general public, and her pioneering role in India's industrial development is often overlooked in favor of her male counterparts.",
            imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=A.+Lalitha",
        },
        {
            id: "lovelace",
            name: "Ada Lovelace",
            year: 1843,
            field: "Mathematics & Computing",
            contribution: "A brilliant mathematician who is considered the first computer programmer for her work on Charles Babbage's Analytical Engine.",
            credit: "Her work was largely forgotten for a century, and Babbage was often credited as the sole genius behind the concepts. It wasn't until the mid-20th century that her contributions were rediscovered and celebrated.",
            imageUrl: "/assets/ada_lovelace.png",
        },
        {
            id: "curie",
            name: "Marie Curie",
            year: 1903,
            field: "Physics & Chemistry",
            contribution: "Conducted pioneering research on radioactivity. She was the first woman to win a Nobel Prize, the only person to win the Nobel Prize in two different scientific fields.",
            credit: "Despite her groundbreaking work, she faced significant opposition from the male-dominated scientific community in France and was never granted membership in the French Academy of Sciences.",
            imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Marie+Curie",
        },
        {
            id: "franklin",
            name: "Rosalind Franklin",
            year: 1952,
            field: "Chemistry & X-ray Crystallography",
            contribution: 'Made critical contributions to the understanding of the molecular structures of DNA, RNA, viruses, coal, and graphite. Her "Photo 51" was crucial to understanding the DNA double helix.',
            credit: "Her data was used by Watson and Crick to formulate their famous 1953 model of DNA, for which they won the Nobel Prize. Franklin's contribution was not fully acknowledged until after her death.",
            imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Rosalind+Franklin",
        },
        {
            id: "lamarr",
            name: "Hedy Lamarr",
            year: 1942,
            field: "Acting & Invention",
            contribution: 'Co-invented a "Secret Communication System" during WWII to combat Nazis. This frequency-hopping technology was a precursor to modern Wi-Fi, GPS, and Bluetooth.',
            credit: "Better known for her film career, her invention was ignored by the U.S. Navy at the time. The principles of her work were not widely used until decades later, and she received little recognition for it during her lifetime.",
            imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Hedy+Lamarr",
        },
    ];

    // --- NEW FILTER LOGIC ---
    const categories = ["all", ...new Set(pioneers.map(p => p.field))];
    let selectedCategory = "all";
    let selectedYear = 1960;

    $: filteredPioneers = pioneers.filter(pioneer => {
        const categoryMatch = selectedCategory === 'all' || pioneer.field === selectedCategory;
        const yearMatch = pioneer.year <= selectedYear;
        return categoryMatch && yearMatch;
    });

    // --- MODAL LOGIC (Unchanged) ---
    let selectedPioneer = null;

    function showDetails(event) {
        selectedPioneer = event.detail;
    }

    function closeModal() {
        selectedPioneer = null;
    }
</script>

<main>
    <div class="filters">
        <div class="filter-control">
            <label for="category-filter">Category:</label>
            <select id="category-filter" bind:value={selectedCategory}>
                {#each categories as category}
                    <option value={category}>{category}</option>
                {/each}
            </select>
        </div>
        <div class="filter-control">
            <label for="year-filter">Pioneering work up to year: <strong>{selectedYear}</strong></label>
            <input 
                id="year-filter" 
                type="range" 
                min="1840" 
                max="1960" 
                bind:value={selectedYear} 
            />
        </div>
    </div>
    
    <div class="gallery">
        {#each filteredPioneers as pioneer (pioneer.id)}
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
        font-family: sans-serif;
    }
    main {
        width: 100%;
        max-width: 1200px;
        margin: 2rem auto;
        padding: 0 2rem;
        text-align: center;
    }
    .filters {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 2rem;
        margin-bottom: 3rem;
        padding: 1.5rem;
        background-color: #f4f4f4;
        border-radius: 8px;
    }
    .filter-control {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
    }
    label {
        font-weight: bold;
        font-size: 0.9rem;
    }
    select, input[type="range"] {
        min-width: 200px;
    }
    select {
        padding: 0.5rem;
        border-radius: 4px;
        border: 1px solid #ccc;
    }
    .gallery {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 2rem;
        justify-content: center;
        text-align: center;
    }
</style>