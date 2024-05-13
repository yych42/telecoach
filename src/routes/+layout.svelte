<script lang="ts">
    import { pwaInfo } from 'virtual:pwa-info'
    import '../app.css'
    import Navbar from '$lib/components/Navbar.svelte'

    $: webManifest = pwaInfo ? pwaInfo.webManifest.linkTag : ''
</script>

<svelte:head>
    {@html webManifest}
</svelte:head>

<main class="mx-auto max-w-md pb-10">
    <Navbar />
    <slot />
</main>
