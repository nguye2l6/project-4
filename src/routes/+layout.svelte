<script>
  // Simple global layout for QuietSpace / You're Not Alone
</script>

<div class="app">
  <header>
    <h1>You’re Not Alone</h1>
    <p class="subtitle">A small space to share how you feel and see that others feel it too.</p>
  </header>

  <main>
    <slot />
  </main>
</div>

<style>
  :global(body) {
    margin: 0;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    background: #f3f6fb;
    color: #1f2933;
  }

  .app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1.5rem;
  }

  header {
    text-align: center;
    margin-bottom: 2rem;
  }

  h1 {
    margin: 0;
    font-size: 1.8rem;
  }

  .subtitle {
    margin-top: 0.5rem;
    font-size: 0.95rem;
    color: #6b7280;
    max-width: 480px;
  }

  main {
    width: 100%;
    max-width: 640px;
  }
</style>
