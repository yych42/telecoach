<script lang="ts">
    import { onMount } from 'svelte'
    import { pwaInfo } from 'virtual:pwa-info'
    import '../app.css'
    import Navbar from '$lib/components/Navbar.svelte'

    onMount(async () => {
        if (pwaInfo) {
            const { registerSW } = await import('virtual:pwa-register')
            registerSW({
                immediate: true,
                onRegistered(r) {
                    r && setInterval(() => {
                        console.log('Checking for sw update')
                        r.update()
                    }, 20000 /* 20s for testing purposes */)
                    console.log(`SW Registered: ${r}`)
                },
                onRegisterError(error) {
                    console.log('SW registration error', error)
                }
            })
        }
    })

    $: webManifestLink = pwaInfo ? pwaInfo.webManifest.linkTag : ''
</script>

<svelte:head>
    {@html webManifestLink}
</svelte:head>

<main class="mx-auto max-w-md pb-10">
    <Navbar />
    <slot />
</main>
