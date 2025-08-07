<script>
	import { onMount } from "svelte";
	import { browser } from "$app/environment"; // Import SvelteKit's browser check
	import gsap from "gsap";
	import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

	let activeAnnotation = -1;

	const passages = [
		"The first Nobel Prizes were awarded in 1901. In the early decades, very few women were recognized. Marie Curie was a notable exception, winning her first prize in Physics in 1903 and another in Chemistry in 1911.",
		"Throughout the mid-20th century, the number of female laureates remained low but saw a gradual increase. This period saw Gerty Cori become the first woman to win the Nobel Prize in Physiology or Medicine in 1947.",
		"The late 20th and early 21st centuries marked a significant acceleration. More women were recognized across all fields, reflecting changing societal roles and increased female participation in high-level academia and research.",
		"Despite recent progress, a considerable gender gap persists. Analyzing the distribution and frequency of awards to women highlights ongoing challenges and the importance of continuing to promote equality in the sciences and humanities.",
	];

	const annotations = [
		{ text: "Marie Curie, 1903 & 1911", top: "25%", left: "15%" },
		{ text: "Gerty Cori, 1947", top: "45%", left: "35%" },
		{ text: "Post-1980 Acceleration", top: "60%", left: "65%" },
		{ text: "The Gender Gap Today", top: "75%", left: "80%" },
	];

	let container;

	onMount(() => {
		if (browser) {
			gsap.registerPlugin(ScrollTrigger);

			let ctx = gsap.context(() => {
				const passageElements = gsap.utils.toArray(".passage");

				passageElements.forEach((passage, index) => {
					ScrollTrigger.create({
						trigger: passage,
						start: "top center",
						end: "bottom center",
						onToggle: (self) => {
							if (self.isActive) {
								activeAnnotation = index;
							}
						},
						onLeaveBack: () => {
							if (activeAnnotation === index) {
								activeAnnotation = index - 1;
							}
						},
					});
				});
			}, container);

			return () => ctx.revert();
		}
	});
</script>

<div class="scrolly-container" bind:this={container}>
	<div class="chart-pane">
		<div class="chart-placeholder">
			<div id="observablehq-c2-cdd63748"></div>

			<link
				rel="stylesheet"
				href="https://cdn.jsdelivr.net/npm/@observablehq/inspector@5/dist/inspector.css"
			/>
			<script type="module">
				import {
					Runtime,
					Inspector,
				} from "https://cdn.jsdelivr.net/npm/@observablehq/runtime@5/dist/runtime.js";
				import define from "https://api.observablehq.com/d/db4326f9ccfbff31.js?v=4";
				new Runtime().module(define, (name) => {
					if (name === "c2")
						return new Inspector(
							document.querySelector("#observablehq-c2-cdd63748"),
						);
				});
			</script>
			<div class="annotations-overlay">
				{#each annotations as annotation, i}
					<div
						class="annotation"
						class:visible={activeAnnotation === i}
						style="top: {annotation.top}; left: {annotation.left};"
					>
						{annotation.text}
					</div>
				{/each}
			</div>
		</div>
	</div>

	<div class="text-pane">
		{#each passages as text, i}
			<div class="passage" data-index={i}>
				<p>{text}</p>
			</div>
		{/each}
	</div>
</div>

<style>
	.scrolly-container {
		display: flex;
		align-items: flex-start;
		gap: 3rem;
		padding: 5rem 2rem;
		max-width: 1200px;
		margin: 0 auto;
	}

	.chart-pane {
		flex: 1;
		position: sticky;
		top: 20vh;
		height: 60vh;
	}

	.chart-placeholder {
		background-color: #e9e9e9;
		border-radius: 8px;
		position: relative;
	}

	.annotations-overlay {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}

	.annotation {
		position: absolute;
		background: rgba(255, 255, 255, 0.95);
		border: 1px solid #333;
		padding: 0.5rem 1rem;
		border-radius: 4px;
		box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
		font-size: 0.9rem;
		text-align: center;
		transition:
			opacity 0.4s ease-in-out,
			transform 0.4s ease-in-out;
		opacity: 0;
		transform: translate(-50%, -40%);
	}

	.annotation.visible {
		opacity: 1;
		transform: translate(-50%, -50%);
	}

	.text-pane {
		flex: 1;
		padding-top: 10vh;
		padding-bottom: 10vh;
	}

	.passage {
		min-height: 80vh;
		display: flex;
		align-items: center;
	}
	.passage p {
		font-family: "bookmania", serif;
		font-size: 1.2rem;
		line-height: 1.8;
		color: #444;
	}
</style>
