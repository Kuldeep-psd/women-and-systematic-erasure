<script>
	import { onMount } from "svelte";
	import { browser } from "$app/environment";
	import gsap from "gsap";
	import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

	let activeAnnotation = -1;

	const passages = [
		"<strong>Lise Meitner (1938)</strong>: Co-discovered nuclear fission with Otto Hahn, but Hahn received the 1944 Nobel Prize in Chemistry alone. Meitner was excluded despite her pivotal theoretical explanation.",
		"<strong>Rosalind Franklin (1953)</strong>: Produced critical X-ray diffraction images of DNA that enabled Watson and Crick's discovery. The 1962 Nobel Prize in Physiology or Medicine went to Watson, Crick, and Wilkins — Franklin had died in 1958 and was never honored.",
		"<strong>Chien-Shiung Wu (1956)</strong>: Conducted the key experiment disproving the conservation of parity in weak interactions, but the 1957 Nobel Prize in Physics went to her male collaborators Tsung-Dao Lee and Chen-Ning Yang.",
		"<strong>Jocelyn Bell Burnell (1967)</strong>: Discovered the first radio pulsars while a PhD student. The 1974 Nobel Prize in Physics went to her supervisor Antony Hewish and Martin Ryle, leaving Bell Burnell unrecognized.",
	];

	const annotations = [
		{
			text: "<strong>Lise Meitner</strong><br>(1938 / 1944)",
			top: "65%",
			left: "28%",
		},
		{
			text: "<strong>Rosalind Franklin</strong><br>(1953 / 1962)",
			top: "60%",
			left: "30%",
		},
		{
			text: "<strong>Chien-Shiung Wu</strong><br>(1956 / 1957)",
			top: "60%",
			left: "32%",
		},
		{
			text: "<strong>Jocelyn Bell Burnell</strong><br>(1967 / 1974)",
			top: "50%",
			left: "40%",
		},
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
		<div id="observablehq-c2-acec9ea6"></div>
		<link
			rel="stylesheet"
			href="https://cdn.jsdelivr.net/npm/@observablehq/inspector@5/dist/inspector.css"
		/>
		<script type="module">
			import {
				Runtime,
				Inspector,
			} from "https://cdn.jsdelivr.net/npm/@observablehq/runtime@5/dist/runtime.js";
			import define from "https://api.observablehq.com/d/db4326f9ccfbff31@173.js?v=4";
			new Runtime().module(define, (name) => {
				if (name === "c2")
					return new Inspector(
						document.querySelector("#observablehq-c2-acec9ea6"),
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
					{@html annotation.text}
				</div>
			{/each}
		</div>
	</div>

	<div class="text-pane">
		{#each passages as text, i}
			<div class="passage" data-index={i}>
				<p>{@html text}</p>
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
		margin: 0 auto;
		width: 100%;
	}

	.chart-pane {
		flex: 1;
		position: sticky;
		top: 20vh;
		width: 100%;
		border-radius: 20px;
		background-color: white;
	}

	.annotations-overlay {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		z-index: 10;
	}

	.annotation {
		position: absolute;
		background: rgba(255, 255, 255, 0.95);
		border: 1px solid #333;
		padding: 0.6rem 1rem;
		border-radius: 4px;
		box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
		font-size: 1rem;
		font-weight: bold;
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
		font-size: 1.6rem;
		line-height: 1.6;
		color: #444;
	}
	.passage strong {
		font-weight: bold;
		color: #000;
	}
</style>
