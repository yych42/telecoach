<script lang='ts'>
  import '../app.postcss'
  import Navbar from '$lib/components/Navbar.svelte'
</script>

<div class='max-w-md mx-auto'>
  <Navbar />
  <slot />
</div>
