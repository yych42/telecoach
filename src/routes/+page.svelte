<script>
	import Navbar from '$lib/components/Navbar.svelte';
	import ModuleCard from '$lib/components/ModuleCard.svelte';
</script>

<Navbar />

<div tabindex="0" class="collapse border border-base-300 bg-base-200">
	<div class="collapse-title text-xl font-medium">Focus me to see content</div>
	<div class="collapse-content">
		<p>tabindex="0" attribute is necessary to make the div focusable</p>
	</div>
</div>

<div class="flex flex-col gap-y-10 px-6 lg:px-0 pb-10">
	<ModuleCard title="Intake and Risky Use">
		<div class="bg-red-400 w-full p-14" slot="cover">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
				stroke-width="1.5"
				stroke="currentColor"
				class="w-16 h-16 stroke-red-700"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
				/>
			</svg>
		</div>
	</ModuleCard>
	<ModuleCard title="Say No to Alcohol">
		<div class="bg-yellow-400 w-full p-14" slot="cover">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
				stroke-width="1.5"
				stroke="currentColor"
				class="w-16 h-16 stroke-yellow-700"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					d="M10.05 4.575a1.575 1.575 0 10-3.15 0v3m3.15-3v-1.5a1.575 1.575 0 013.15 0v1.5m-3.15 0l.075 5.925m3.075.75V4.575m0 0a1.575 1.575 0 013.15 0V15M6.9 7.575a1.575 1.575 0 10-3.15 0v8.175a6.75 6.75 0 006.75 6.75h2.018a5.25 5.25 0 003.712-1.538l1.732-1.732a5.25 5.25 0 001.538-3.712l.003-2.024a.668.668 0 01.198-.471 1.575 1.575 0 10-2.228-2.228 3.818 3.818 0 00-1.12 2.687M6.9 7.575V12m6.27 4.318A4.49 4.49 0 0116.35 15m.002 0h-.002"
				/>
			</svg>
		</div>
	</ModuleCard>
	<ModuleCard title="Feel Better Without Alcohol">
		<div class="bg-lime-400 w-full p-14" slot="cover">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
				stroke-width="1.5"
				stroke="currentColor"
				class="w-16 h-16 stroke-lime-700"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z"
				/>
			</svg>
		</div>
	</ModuleCard>
</div>

<div class="pb-10">TeleCoach.</div>
