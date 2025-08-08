<script>
    import PioneerCard from "./PioneerCard.svelte";
    import Modal from "./Modal.svelte";

const pioneers = [
    {
        id: "a.",
        name: "A. Lalitha",
        year: "1919",
        field: "Electrical Engineering",
        contribution: "India's first female engineer, she was a pioneer in a male-dominated field. She worked on projects for the Bhakra Nangal dam and designed transmission lines.",
        credit: "While a celebrated figure within engineering circles, her story is not widely known to the general public, and her pioneering role in India's industrial development is often overlooked in favor of her male counterparts.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=A.+Lalitha"
    },
    {
        id: "ada",
        name: "Ada Lovelace",
        year: "1815",
        field: "Computer Science",
        contribution: "A brilliant mathematician who is considered the first computer programmer for her work on Charles Babbage's Analytical Engine.",
        credit: "Her work was largely forgotten for a century, and Babbage was often credited as the sole genius behind the concepts. It wasn't until the mid-20th century that her contributions were rediscovered and celebrated.",
        imageUrl: "/assets/ada_lovelace.png"
    },
    {
        id: "alice",
        name: "Alice Ball",
        year: "1892",
        field: "Chemistry, Medicine",
        contribution: "She was a chemist who developed the \"Ball Method,\" an injectable treatment for leprosy derived from chaulmoogra oil, which was the most effective treatment for the disease for decades.",
        credit: "She died at the age of 24 before her research could be published. Her university president, Arthur Dean, took over her work, published it as his own, and renamed the method \"the Dean Method.\"",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Alice+Ball"
    },
    {
        id: "alice1",
        name: "Alice Guy-Blaché",
        year: "1873",
        field: "Film Directing, Production",
        contribution: "The world's first female film director, she directed over 1,000 films and was a pioneer of narrative filmmaking, special effects, and synchronized sound.",
        credit: "Her legacy was largely erased as men took over the lucrative film industry. Many of her films were credited to male directors, and she died in obscurity.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Alice+Guy-Blaché"
    },
    {
        id: "amrita",
        name: "Amrita Sher-Gil",
        year: "1913",
        field: "Painting",
        contribution: "A pioneering Indian artist of the 20th century, she is often called \"one of the greatest avant-garde women artists of the early 20th century.\" Her work blended European and Indian artistic traditions.",
        credit: "While celebrated in India, she has not achieved the same global recognition as her male European contemporaries, and her legacy as a foundational figure in modern Indian art is still gaining international traction.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Amrita+Sher-Gil"
    },
    {
        id: "anna",
        name: "Anna Atkins",
        year: "1799",
        field: "Botany, Photography",
        contribution: "A botanist and photographer, she created the first book illustrated with photographic images, a series of cyanotype prints of algae, predating William Henry Fox Talbot's \"The Pencil of Nature.\"",
        credit: "As a woman, her work was not widely recognized by the scientific community during her lifetime. She is now considered one of the pioneers of photography.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Anna+Atkins"
    },
    {
        id: "artemisia",
        name: "Artemisia Gentileschi",
        year: "1593",
        field: "Painting",
        contribution: "One of the most important painters of the Italian Baroque period, she was celebrated for her powerful depictions of women from mythology and the Bible.",
        credit: "Her fame was overshadowed for centuries by her male contemporaries. Her career was also defined by a horrific sexual assault, and her art was often interpreted solely through that lens, rather than for its technical brilliance.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Artemisia+Gentileschi"
    },
    {
        id: "b.",
        name: "B. Prabha",
        year: "1933",
        field: "Painting",
        contribution: "A prolific Indian artist, she was known for her graceful, elongated figures of pensive rural women. Her work spotlighted their lives and struggles, a conscious and rebellious act in its time.",
        credit: "Similar to Amrita Sher-Gil, her work, though now in major collections in India, has been overshadowed by male artists of the era and is not widely known outside of her home country.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=B.+Prabha"
    },
    {
        id: "barbara",
        name: "Barbara McClintock",
        year: "1902",
        field: "Cytogenetics",
        contribution: "She discovered transposition, or \"jumping genes,\" a concept that explains how genes can change their position on a chromosome.",
        credit: "Her work was initially dismissed by the male-dominated scientific community as unscientific and strange. It wasn't until decades later, in 1983, that she was awarded the Nobel Prize, long after her discoveries had been verified.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Barbara+McClintock"
    },
    {
        id: "berthe",
        name: "Berthe Morisot",
        year: "1841",
        field: "Painting",
        contribution: "A pioneering French painter and a central figure in the Impressionist movement. She was unique in her focus on domestic themes and the lives of women and children, offering a distinct perspective.",
        credit: "While her talent was recognized by her contemporaries like Manet and Degas, she was often seen as a lesser figure or a follower of her male peers. Art history, for a long time, placed her in a secondary position.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Berthe+Morisot"
    },
    {
        id: "bibha",
        name: "Bibha Chowdhuri",
        year: "1913",
        field: "Physics",
        contribution: "An Indian particle physicist known for her investigations into cosmic rays. She was one of the first to detect and identify mesons using nuclear emulsion.",
        credit: "While she made significant contributions, the work was often credited to her male mentors and colleagues. The star HD 86081 was named \"Bibha\" in her honor, but her name remains largely unknown to the general public.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Bibha+Chowdhuri"
    },
    {
        id: "camille",
        name: "Camille Claudel",
        year: "1864",
        field: "Sculpture",
        contribution: "A brilliant French sculptor of the late 19th and early 20th centuries. Her work showcased her ability to capture emotion and movement in clay and bronze.",
        credit: "She was largely known during her lifetime as the muse and assistant of the sculptor Auguste Rodin. Her own artistic genius was not fully recognized until decades after her death, with many of her works having been previously attributed to Rodin.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Camille+Claudel"
    },
    {
        id: "candace",
        name: "Candace Pert",
        year: "1946",
        field: "Neuroscience",
        contribution: "As a graduate student, she discovered the opiate receptor in the human brain, a key breakthrough in understanding how drugs and hormones affect the body.",
        credit: "Her supervisor, Solomon Snyder, and a male colleague received the Lasker Award for the discovery, while Pert was not included.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Candace+Pert"
    },
    {
        id: "cecilia",
        name: "Cecilia Payne-Gaposchkin",
        year: "1900",
        field: "Astronomy",
        contribution: "Her doctoral thesis established that stars are primarily made of hydrogen and helium, a radical departure from the prevailing theory at the time.",
        credit: "Her findings were initially dismissed by male astronomers, most notably Henry Norris Russell, who later published his own paper reaching the same conclusion, which became the accepted view.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Cecilia+Payne-Gaposchkin"
    },
    {
        id: "chien-shiung",
        name: "Chien-Shiung Wu",
        year: "1912",
        field: "Particle Physics",
        contribution: "Her \"Wu experiment\" provided the proof that conservation of parity was violated in weak interactions, a monumental discovery that reshaped the field of physics.",
        credit: "Her male colleagues, Tsung-Dao Lee and Chen-Ning Yang, received the Nobel Prize in Physics for the theory based on her work. Wu was excluded from the award.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Chien-Shiung+Wu"
    },
    {
        id: "clara",
        name: "Clara Schumann",
        year: "1819",
        field: "Classical Music",
        contribution: "One of the most esteemed pianists and composers of her time. She made fundamental changes to the piano recital and championed the work of her husband, Robert Schumann, and friend Johannes Brahms.",
        credit: "Her own compositions were often overshadowed by her husband's fame and were largely ignored until the late 20th century, when a renewed interest in female composers brought her work back into the public eye.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Clara+Schumann"
    },
    {
        id: "denise",
        name: "Denise Scott Brown",
        year: "1931",
        field: "Architecture",
        contribution: "A renowned architect and urban planner, she was a key partner and collaborator with her husband, Robert Venturi.",
        credit: "She was excluded from receiving the Pritzker Architecture Prize in 1991, which was awarded solely to her husband for work they had done together. A petition in 2013 to retroactively include her was rejected by the committee.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Denise+Scott+Brown"
    },
    {
        id: "dorothy",
        name: "Dorothy Hodgkin",
        year: "1910",
        field: "Chemistry",
        contribution: "A pioneering crystallographer who used X-ray crystallography to determine the molecular structures of penicillin, insulin, and Vitamin B12. She received the Nobel Prize in Chemistry in 1964.",
        credit: "While she received the Nobel Prize, her work's immense significance is not widely known outside of scientific circles. She often faced sexism in her career, having to work from poorly equipped labs and fighting for proper recognition.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Dorothy+Hodgkin"
    },
    {
        id: "dr.1",
        name: "Dr. Esther Lederberg",
        year: "1922",
        field: "Microbiology",
        contribution: "She made significant discoveries in bacterial genetics, including the Lamba phage, a cornerstone of molecular biology. She also developed the replica plating technique, which is fundamental to microbiology.",
        credit: "While her husband, Joshua Lederberg, received the Nobel Prize for related work, she was notably omitted despite her critical contributions.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Dr.+Esther+Lederberg"
    },
    {
        id: "dr.",
        name: "Dr. Gerty Cori",
        year: "1896",
        field: "Biochemistry",
        contribution: "She made groundbreaking discoveries in carbohydrate metabolism, earning her the Nobel Prize in Physiology or Medicine in 1947.",
        credit: "Despite being equally qualified, she was consistently given junior positions with lower pay than her husband, Carl Cori, and faced immense institutional sexism throughout her career.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Dr.+Gerty+Cori"
    },
    {
        id: "dr.2",
        name: "Dr. Gladys West",
        year: "1930",
        field: "Mathematics, Computer Science",
        contribution: "A mathematician whose work on satellite geodesy was instrumental in the development of the Global Positioning System (GPS).",
        credit: "Her contributions were largely unknown to the public and even within the wider scientific community. Her story was only brought to light decades later when a member of her sorority wrote a short biography of her.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Dr.+Gladys+West"
    },
    {
        id: "dr.3",
        name: "Dr. Helen Taussig",
        year: "1898",
        field: "Cardiology",
        contribution: "A pediatric cardiologist who founded the field of pediatric cardiology. She developed the Blalock-Taussig shunt, a surgical procedure that saved thousands of \"blue babies\" with congenital heart disease.",
        credit: "While she did receive recognition later in life, her crucial role in the surgical team was often overshadowed by her male surgical partner, Alfred Blalock.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Dr.+Helen+Taussig"
    },
    {
        id: "dr.4",
        name: "Dr. Maria Sibylla Merian",
        year: "1647",
        field: "Entomology, Art",
        contribution: "A 17th-century naturalist and scientific illustrator who was one of the first to observe and document the metamorphosis of butterflies.",
        credit: "Her work was groundbreaking, but because she was a woman working outside of a university, she was largely ignored by the male-dominated scientific community. Her contributions were not fully appreciated until centuries later.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Dr.+Maria+Sibylla+Merian"
    },
    {
        id: "elizabeth",
        name: "Elizabeth Blackburn",
        year: "1948",
        field: "Molecular Biology",
        contribution: "An Australian-American molecular biologist who, along with Carol Greider, discovered telomerase, an enzyme that protects chromosomes. They won the Nobel Prize in 2009.",
        credit: "Despite her monumental discovery, she, like many female scientists, had to contend with the \"pipeline problem,\" a persistent challenge for women advancing to leadership roles in STEM.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Elizabeth+Blackburn"
    },
    {
        id: "elizabeth2",
        name: "Elizabeth Blackwell",
        year: "1821",
        field: "Medicine",
        contribution: "The first woman to earn a medical degree in the United States. She was a tireless advocate for women in medicine and established her own medical school and a hospital for women.",
        credit: "She faced immense prejudice and was denied access to most medical schools and hospitals. Her fight to be accepted into the medical profession was a solitary and difficult one, and her name is not as widely known as other medical pioneers.",
        imageUrl: "https://placehold.co/300x300/EAEAEA/333333?text=Elizabeth+Lalitha"
    }
];

    const categories = ["all", ...new Set(pioneers.map(p => p.field))];
    let selectedCategory = "all";
    let selectedYear = 1960;

    $: filteredPioneers = pioneers.filter(pioneer => {
        const categoryMatch = selectedCategory === 'all' || pioneer.field === selectedCategory;
        const yearMatch = pioneer.year <= selectedYear;
        return categoryMatch && yearMatch;
    });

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
 border-radius: 8px;
 position: sticky;
 top: 0;
 z-index: 10; /* Fallback translucent background */
 backdrop-filter: blur(10px); /* Apply the blur effect */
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