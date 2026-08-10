<script lang="ts">
  let { header, body } = $props();
</script>

<li class="belief">
  <h3>{header}</h3>
  <p>{body}</p>
</li>

<style>
  .belief {
    margin-bottom: 1rem;
  }

  .belief h3 {
    margin: 0;
    font-size: 1rem;
  }

  .belief p {
    margin: 0.3rem 0 0;
    line-height: 1.5;
  }
</style>
