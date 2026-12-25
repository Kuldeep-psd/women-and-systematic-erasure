<script>
  import { createEventDispatcher, onMount } from 'svelte';
  import PioneerDetails from './PioneerDetails.svelte';

  export let pioneer;
  const dispatch = createEventDispatcher();
  let dialog;
  let closeButton;
  let backdropPointerDown = false;

  function close() {
    dispatch('close');
  }

  function handleBackdropClick(event) {
    if (backdropPointerDown && event.target === dialog) close();
    backdropPointerDown = false;
  }

  onMount(() => {
    const modalDialog = dialog;
    const previouslyFocused = document.activeElement;
    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousBodyPadding = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    const hasStableScrollbarGutter = getComputedStyle(root).getPropertyValue('scrollbar-gutter').includes('stable');

    // Keep the document at its current scroll position while the dialog scrolls.
    if (scrollbarWidth > 0 && !hasStableScrollbarGutter) {
      body.style.paddingRight = `${parseFloat(getComputedStyle(body).paddingRight) + scrollbarWidth}px`;
    }
    root.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    modalDialog.showModal();
    closeButton.focus({ preventScroll: true });

    return () => {
      modalDialog.close();
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      body.style.paddingRight = previousBodyPadding;
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  });
</script>

<!-- The native dialog supplies focus containment and makes the page behind it inert. -->
<dialog
  bind:this={dialog}
  class="modal-backdrop"
  aria-labelledby="modal-title"
  on:cancel|preventDefault={close}
  on:pointerdown={(event) => backdropPointerDown = event.target === dialog}
  on:click={handleBackdropClick}
>
  <div class="modal-content">
    <div class="modal-toolbar">
      <button bind:this={closeButton} type="button" class="close-button" on:click={close} aria-label="Back to gallery">← <span>Back to gallery</span></button>
    </div>
    <PioneerDetails {pioneer} titleId="modal-title" />
  </div>
</dialog>

<style>
  .modal-backdrop {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    margin: 0;
    border: 0;
    padding: max(0.75rem, env(safe-area-inset-top)) max(0.75rem, env(safe-area-inset-right)) max(0.75rem, env(safe-area-inset-bottom)) max(0.75rem, env(safe-area-inset-left));
    background: transparent;
    color: var(--archive-ink);
    overflow: hidden;
    overscroll-behavior: contain;
  }
  .modal-backdrop[open] { display: flex; justify-content: center; align-items: center; }
  .modal-backdrop::backdrop { background: rgba(68, 44, 68, 0.2); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
  .modal-content {
    background: rgba(255, 255, 255, 0.7);
    border: 1px solid var(--archive-glass-border);
    border-radius: 24px;
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    box-shadow: 0 8px 32px rgba(91, 64, 115, 0.12);
    max-width: 600px;
    width: 100%;
    position: relative;
    max-height: 100%;
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-gutter: stable;
    text-align: left;
    overflow-wrap: anywhere;
  }
  .modal-toolbar { position: sticky; top: 0; z-index: 1; padding: 0.4rem 0.75rem; background: rgba(255, 255, 255, 0.7); border-bottom: 1px solid var(--archive-line); }
  .close-button { display: flex; align-items: center; gap: 0.6rem; padding: 0.4rem 0.6rem; min-height: 44px; background: transparent; border: none; border-radius: 8px; font-size: 1.3rem; cursor: pointer; color: var(--archive-accent); }
  .close-button span { font: 1.1rem 'lores-22-serif', Georgia, serif; }
  .close-button:hover { background: rgba(255, 183, 206, 0.35); }
  @media (max-width: 600px) {
    .modal-backdrop { padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); }
    .modal-content { height: 100%; border-radius: 0; border: 0; }
  }
</style>
