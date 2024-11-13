<script lang="ts">
  import "../app.css";
  import Navbar from "$lib/components/Navbar.svelte";
  export let data;
</script>

<main
  class="mx-auto max-w-md pb-10"
  style="direction: {data?.locale === 'ar' ? 'rtl' : 'ltr'}"
>
  <Navbar />
  <slot />
</main>
