<script>
	import el from 'date-fns/locale/el';

	export let title = 'Title';
	export let description = '';
	export let audioSrc = '';
	// This will be marked as finished if the audio finishes playback for at least one time
	export let finished = false;

	let audio;
	let playing = false;

	function togglePlayback() {
		if (audio) {
			playing = !playing;
			if (playing) {
				audio.play();
			} else {
				audio.pause();
			}
		}
	}

	// To mark as finished when audio ends
	function handleAudioEnd() {
		finished = true;
		playing = false;
	}

	// To handle audio element creation
	function handleAudioElement(node) {
		audio = node;
		audio.addEventListener('ended', handleAudioEnd);

		// Cleanup event listener when component is destroyed
		return {
			destroy() {
				audio.removeEventListener('ended', handleAudioEnd);
			}
		};
	}
</script>

<div
	class="flex items-center rounded-2xl shadow-lg sm:p-6 p-4 border-t border-x last:border-b bg-slate-50"
>
	<audio bind:this={audio} src={audioSrc} />
	<div class="rounded-full mr-4">
		<button
			on:click={togglePlayback}
			type="button"
			class="rounded-full bg-indigo-600 p-4 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
			>{#if playing}
				<!-- Heroicon: play -->
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="currentColor"
					class="w-6 h-6"
				>
					<path
						fill-rule="evenodd"
						d="M6.75 5.25a.75.75 0 01.75-.75H9a.75.75 0 01.75.75v13.5a.75.75 0 01-.75.75H7.5a.75.75 0 01-.75-.75V5.25zm7.5 0A.75.75 0 0115 4.5h1.5a.75.75 0 01.75.75v13.5a.75.75 0 01-.75.75H15a.75.75 0 01-.75-.75V5.25z"
						clip-rule="evenodd"
					/>
				</svg>
			{:else}
				<!-- Heroicon: pause -->
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="currentColor"
					class="w-6 h-6"
				>
					<path
						fill-rule="evenodd"
						d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z"
						clip-rule="evenodd"
					/>
				</svg>
			{/if}
		</button>
	</div>
	<div class="flex flex-col justify-start">
		<p class="block text-gray-900 font-medium">{title}</p>
		<p class="block text-sm text-gray-900">{description}</p>
	</div>
</div>
