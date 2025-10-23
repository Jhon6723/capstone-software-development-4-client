<script>
  import { onMount } from 'svelte'
  import axios from 'axios'

  let healthData = null
  let loading = false
  let error = null

  async function checkHealth() {
    loading = true
    error = null
    try {
      const response = await axios.get('/api/health')
      healthData = response.data
    } catch (err) {
      error = err.message
      healthData = null
    } finally {
      loading = false
    }
  }

  onMount(() => {
    checkHealth()
  })
</script>

<div class="health-check">
  <h1>Prueba de conexion con el backend</h1>
  
  <button on:click={checkHealth} disabled={loading}>
    {loading ? 'Verificando...' : 'Verificar'}
  </button>

  {#if error}
    <div class="error">
      Error: {error}
    </div>
  {/if}

  {#if healthData}
    <div class="success">
      <h2>Backend responde correctamente:</h2>
      <pre>{JSON.stringify(healthData, null, 2)}</pre>
    </div>
  {/if}
</div>

<style>
  .health-check {
    padding: 2rem;
    font-family: Arial, sans-serif;
  }

  button {
    padding: 10px 20px;
    background: #007acc;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    margin-bottom: 1rem;
  }

  button:disabled {
    background: #ccc;
    cursor: not-allowed;
  }

  .error {
    color: red;
    background: #ffe6e6;
    padding: 1rem;
    border-radius: 4px;
    margin: 1rem 0;
  }

  .success {
    color: green;
    background: #e6ffe6;
    padding: 1rem;
    border-radius: 4px;
    margin: 1rem 0;
  }

  pre {
    background: white;
    padding: 1rem;
    border-radius: 4px;
    overflow-x: auto;
  }
</style>