<!-- Modal.svelte -->
<script>
  import { createEventDispatcher, onMount, onDestroy } from 'svelte';

  export let pioneer;
  const dispatch = createEventDispatcher();

  function close() {
    dispatch('close');
  }

  function handleKeydown(event) {
    if (event.key === 'Escape') {
      close();
    }
  }

  onMount(() => {
    window.addEventListener('keydown', handleKeydown);
  });

  onDestroy(() => {
    window.removeEventListener('keydown', handleKeydown);
  });
</script>

<div class="modal-backdrop" on:click={close}>
  <div class="modal-content" on:click|stopPropagation role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <button class="close-button" on:click={close} aria-label="Close modal">&times;</button>
    <img src={pioneer.imageUrl} alt="Portrait of {pioneer.name}" on:error={(e) => e.target.src='https://placehold.co/400x400/CCCCCC/FFFFFF?text=Image+Not+Found'}/>
    <div class="text-content">
        <h2 id="modal-title">{pioneer.name}</h2>
        <h4>Field: {pioneer.field}</h4>
        <p><strong>Contribution:</strong> {pioneer.contribution}</p>
        <p><strong>What Happened:</strong> {pioneer.credit}</p>
    </div>
  </div>
</div>

<style>
  .modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 100;
  }
  .modal-content {
    background: white;
    padding: 2rem;
    border-radius: 10px;
    max-width: 600px;
    width: 90%;
    position: relative;
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    max-height: 90vh;
    overflow-y: auto;
    text-align: left;
  }
  .close-button {
    position: absolute;
    top: 10px;
    right: 15px;
    background: none;
    border: none;
    font-size: 2rem;
    cursor: pointer;
    color: #333;
    line-height: 1;
  }
  img {
      width: 100%;
      height: auto;
      max-height: 300px;
      object-fit: contain;
      border-radius: 8px;
      margin-bottom: 1rem;
  }
  h2 {
      margin-top: 0;
      font-size: 2rem;
  }
  h4 {
      font-size: 1.1rem;
      color: #555;
      margin-bottom: 1rem;
  }
  p {
      margin-bottom: 1rem;
      line-height: 1.6;
  }
</style>
