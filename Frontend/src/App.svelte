<script>
  import Footer from './components/Footer.svelte'
</script>

<div class="app-container">
  <!-- Footer -->
  <Footer />
</div>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    font-family: Arial, sans-serif;
  }
  .app-container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
</style>