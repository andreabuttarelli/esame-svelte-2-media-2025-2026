<script>
	export let count = 0;

	function increment() {
		count += 1;
	}

	function decrement() {
		count -= 1;
	}
</script>

<section>
	<button on:click={decrement}>Decrement</button>
	<h2>{count}</h2>
	<button on:click={increment}>Increment</button>
</section>

<style>
	section {
		display: flex;
		gap: 16px;
	}
</style>