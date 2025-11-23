<script setup>
import Navbar from './components/Navbar.vue';
</script>

<template>
	<div id="app">
		<Navbar />
		<div class="content">
			<router-view />
		</div>
	</div>
</template>

<style>
* {
	margin: 0;
	padding: 0;
}

#app {
	font-family: Arial, sans-serif;
	color: #2c3e50;
	margin-top: 20px;
}

.content {
	padding: 20px;
	background-color: #f3f4f6;
	/* min-height: calc(100vh - 60px); */
	min-height: 85vh;
	box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
	border-radius: 8px;
	/* border: 1px solid; */
}
</style>
