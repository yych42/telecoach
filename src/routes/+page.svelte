<script>
	import Navbar from '$lib/components/Navbar.svelte';
	import RiskyUseCard from '$lib/components/content/home/RiskyUseCard.svelte';
	import SayNoCard from '$lib/components/content/home/SayNoCard.svelte';
	import FeelBetterCard from '$lib/components/content/home/FeelBetterCard.svelte';
</script>

<Navbar />

<div class="flex flex-col sm:gap-y-10 gap-y-6 pb-10">
	<RiskyUseCard />
	<SayNoCard />
	<FeelBetterCard />
	<div class="pb-10">TeleCoach 2023</div>
</div>
