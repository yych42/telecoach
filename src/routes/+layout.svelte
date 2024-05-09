<script lang="ts">
    import '../app.css'
    import Navbar from '$lib/components/Navbar.svelte'
</script>

<div class="mx-auto max-w-md pb-10">
    <Navbar />
    <slot />
</div>
