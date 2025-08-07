<!-- PioneerCard.svelte -->
<script>
  import { createEventDispatcher } from 'svelte';

  export let pioneer;
  const dispatch = createEventDispatcher();

  function handleClick() {
    dispatch('cardClick', pioneer);
  }
</script>

<!-- The card is now just a container with a background image and an overlay -->
<div 
  class="card" 
  on:click={handleClick} 
  role="button" 
  tabindex="0" 
  on:keydown={(e) => e.key === 'Enter' && handleClick()}
>
  <img 
    class="card-image" 
    src={pioneer.imageUrl} 
    alt={pioneer.name} 
    on:error={(e) => e.target.src='https://placehold.co/400/CCCCCC/FFFFFF?text=Error'}
  />
  <!-- This overlay is hidden by default and appears on hover -->
  <div class="overlay">
    <div class="text-content">
      <h3>{pioneer.name}</h3>
      <p>{pioneer.field}</p>
    </div>
  </div>
</div>

<style>
  .card {
    position: relative; /* Crucial for positioning the overlay */
    cursor: pointer;
    overflow: hidden; /* Hides anything that goes outside the border-radius */
    aspect-ratio: 4 / 5; /* Makes the card a perfect square */
    transition: transform 0.3s ease;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  }

  .card:hover, .card:focus-within {
    transform: scale(1.05);
    box-shadow: 0 8px 16px rgba(0,0,0,0.2);
  }

  .card-image {
    width: 100%;
    height: 100%;
    object-fit: cover; /* Ensures the image covers the card area */
    transition: transform 0.3s ease;
  }

  .overlay {
    position: absolute;
    inset: 0; /* Same as top: 0; right: 0; bottom: 0; left: 0; */
    background: rgba(0, 0, 0, 0.6);
    color: white;
    
    /* Center the text content inside the overlay */
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 1rem;

    /* Hide by default, show on hover */
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .card:hover .overlay, .card:focus-within .overlay {
    opacity: 1; /* Make overlay visible */
  }

  /* Stop the image from zooming when the text overlay is hovered */
  .card:hover .card-image {
      transform: scale(1);
  }

  h3 {
    margin: 0 0 0.5rem 0;
    font-size: 1.25rem;
    font-weight: bold;
  }

  p {
    margin: 0;
    font-size: 1rem;
  }
</style>
