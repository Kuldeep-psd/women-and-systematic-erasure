<!-- PioneerCard.svelte -->
<script>
  import { createEventDispatcher } from 'svelte';

  export let pioneer;
  const dispatch = createEventDispatcher();

  function handleClick() {
    dispatch('cardClick', pioneer);
  }
</script>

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
  <div class="overlay">
    <div class="text-content">
      <h3>{pioneer.name}</h3>
      <p>{pioneer.field}</p>
    </div>
  </div>
</div>

<style>
  .card {
    position: relative;
    cursor: pointer;
    overflow: hidden;
    aspect-ratio: 4 / 5; 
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
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  .overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.6);
    color: white;
    
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 1rem;

    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .card:hover .overlay, .card:focus-within .overlay {
    opacity: 1;
  }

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
