<script>
    let count = 0;

    function decrement() {
        count--;
    }
    
    function increment() {
        count++;
    }
</script>

<section>
    <button on:click={decrement}>- Decrement</button>
    <h1>{count}</h1>
    <button on:click={increment}>+ Increment</button>
</section>

<style></style>