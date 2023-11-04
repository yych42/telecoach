<script lang="ts">
	import { t } from '$lib/i18n/translations';
	import { writable, derived } from 'svelte/store';
	import { consumptionStore } from '$lib/store';
	import { format, parseISO } from 'date-fns';

	// A writable store to track the current day index (starting from yesterday as 0)
	const currentDayIndex = writable(0);

	// Function to increment the day index
	function nextDay() {
		currentDayIndex.update((n) => (n < 6 ? n + 1 : n));
	}

	// Function to decrement the day index
	function previousDay() {
		currentDayIndex.update((n) => (n > 0 ? n - 1 : n));
	}

	const progressText = derived(currentDayIndex, ($currentDayIndex) => `${$currentDayIndex + 1}/7`);

	// A derived store to get the current day's key
	const currentDayKey = derived(
		[currentDayIndex, consumptionStore],
		([$currentDayIndex, $consumptionStore]) => {
			const keys = Object.keys($consumptionStore.beverages);
			return keys[$currentDayIndex];
		}
	);

	const formattedCurrentDayKey = derived(currentDayKey, ($currentDayKey) => {
		// If your $currentDayKey is in ISO format 'YYYY-MM-DD'
		return format(parseISO($currentDayKey), 'EEEE, MMMM d');
	});

	// A derived store to get the current day's consumption data
	const currentDayConsumption = derived(
		[currentDayKey, consumptionStore],
		([$currentDayKey, $consumptionStore]) => $consumptionStore.beverages[$currentDayKey]
	);

	// Function to update the consumption data in the store
	function modifyConsumption(beverage: string, change: number) {
		currentDayKey.subscribe((day) => {
			const currentAmount = $consumptionStore.beverages[day][beverage] || 0;
			const newValue = Math.max(currentAmount + change, 0); // Prevent negative values
			consumptionStore.update((data) => {
				if (!data.beverages[day]) {
					data.beverages[day] = {};
				}
				data.beverages[day][beverage] = newValue;
				return data;
			});
		})();
	}
</script>

<div class="card w-full bg-slate-50 sm:shadow-lg sm:rounded-2xl rounded-t-2xl rounded-b-none">
	<div class="card-body">
		<h2 class="card-title justify-between">
			{$formattedCurrentDayKey}
			<span class="self-center diagonal-fractions pr-1">{$progressText}</span>
		</h2>
		<div class="overflow-x-auto">
			<table class="table">
				<tbody>
					<!-- row 1 -->
					<tr>
						<td class="pl-0 font-semibold">{$t('register_intake.tlfb.beverages.wine')}</td>
						<td class="font-mono">{$currentDayConsumption.wine}</td>
						<td class="pr-0 flex justify-end space-x-3">
							<button class="btn btn-circle btn-sm" on:click={() => modifyConsumption('wine', 1)}>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 24 24"
									stroke-width="1.5"
									stroke="currentColor"
									class="w-6 h-6"
								>
									<path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m6-6H6" />
								</svg>
							</button>
							<button class="btn btn-circle btn-sm" on:click={() => modifyConsumption('wine', -1)}>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 24 24"
									stroke-width="1.5"
									stroke="currentColor"
									class="w-6 h-6"
								>
									<path stroke-linecap="round" stroke-linejoin="round" d="M18 12H6" />
								</svg>
							</button>
						</td>
					</tr>
					<!-- row 2 -->
					<tr>
						<td class="pl-0 font-semibold">{$t('register_intake.tlfb.beverages.strong_beer')}</td>
						<td class="font-mono">{$currentDayConsumption.strong_beer}</td>
						<td class="pr-0 flex justify-end space-x-3">
							<button
								class="btn btn-circle btn-sm"
								on:click={() => modifyConsumption('strong_beer', 1)}
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 24 24"
									stroke-width="1.5"
									stroke="currentColor"
									class="w-6 h-6"
								>
									<path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m6-6H6" />
								</svg>
							</button>
							<button
								class="btn btn-circle btn-sm"
								on:click={() => modifyConsumption('strong_beer', -1)}
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 24 24"
									stroke-width="1.5"
									stroke="currentColor"
									class="w-6 h-6"
								>
									<path stroke-linecap="round" stroke-linejoin="round" d="M18 12H6" />
								</svg>
							</button>
						</td>
					</tr>
					<!-- row 3 -->
					<tr>
						<td class="pl-0 font-semibold">{$t('register_intake.tlfb.beverages.weak_beer')}</td>
						<td class="font-mono">{$currentDayConsumption.weak_beer}</td>
						<td class="pr-0 flex justify-end space-x-3">
							<button
								class="btn btn-circle btn-sm"
								on:click={() => modifyConsumption('weak_beer', 1)}
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 24 24"
									stroke-width="1.5"
									stroke="currentColor"
									class="w-6 h-6"
								>
									<path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m6-6H6" />
								</svg>
							</button>
							<button
								class="btn btn-circle btn-sm"
								on:click={() => modifyConsumption('weak_beer', -1)}
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 24 24"
									stroke-width="1.5"
									stroke="currentColor"
									class="w-6 h-6"
								>
									<path stroke-linecap="round" stroke-linejoin="round" d="M18 12H6" />
								</svg>
							</button>
						</td>
					</tr>
					<!-- row 4 -->
					<tr>
						<td class="pl-0 font-semibold">{$t('register_intake.tlfb.beverages.spirit')}</td>
						<td class="font-mono">{$currentDayConsumption.spirit}</td>
						<td class="pr-0 flex justify-end space-x-3">
							<button class="btn btn-circle btn-sm" on:click={() => modifyConsumption('spirit', 1)}>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 24 24"
									stroke-width="1.5"
									stroke="currentColor"
									class="w-6 h-6"
								>
									<path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m6-6H6" />
								</svg>
							</button>
							<button
								class="btn btn-circle btn-sm"
								on:click={() => modifyConsumption('spirit', -1)}
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 24 24"
									stroke-width="1.5"
									stroke="currentColor"
									class="w-6 h-6"
								>
									<path stroke-linecap="round" stroke-linejoin="round" d="M18 12H6" />
								</svg>
							</button>
						</td>
					</tr>
				</tbody>
			</table>
			<p class="pt-2">{$t('register_intake.tlfb.instruction')}</p>
		</div>

		<div class="flex justify-between mt-4">
			<div class="card-actions justify-end">
				<button class="btn" on:click={() => previousDay()}>Back</button>
			</div>
			<div class="card-actions justify-end">
				<button class="btn btn-primary" on:click={() => nextDay()}>Next</button>
			</div>
		</div>
	</div>
</div>
