<script lang='ts'>
  import '../app.css'
  import Navbar from '$lib/components/Navbar.svelte'
</script>

<div class='max-w-md mx-auto pb-10'>
  <Navbar />
  <slot />
</div>
