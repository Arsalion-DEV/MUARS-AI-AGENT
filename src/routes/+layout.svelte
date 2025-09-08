<script>
	import '../app.pcss';
	import { onMount } from 'svelte';
	import { mode, setMode } from 'mode-watcher';
	import { Toaster } from '$lib/components/ui/sonner';

	// Force dark mode for MUARS professional theme
	onMount(() => {
		setMode('dark');
	});
</script>

<svelte:head>
	<title>MUARS AI - Multi-Agent Unified Reasoning System</title>
	<meta name="description" content="Professional AI-powered multi-agent system for enterprise task automation and intelligent reasoning." />
	<meta name="keywords" content="AI, Multi-Agent, MUARS, Enterprise, Automation, Reasoning" />
</svelte:head>

<main class="h-screen bg-muars-dark text-white">
	<slot />
</main>

<Toaster 
	position="top-right" 
	theme="dark"
	class="bg-muars-dark border-muars-accent"
/>

<style>
	:global(body) {
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
		background-color: #0f172a;
		color: #ffffff;
	}
	
	:global(.muars-gradient) {
		background: linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #60a5fa 100%);
	}
	
	:global(.muars-border) {
		border-color: #3b82f6;
	}
	
	:global(.muars-glass) {
		background: rgba(30, 64, 175, 0.1);
		backdrop-filter: blur(10px);
		border: 1px solid rgba(59, 130, 246, 0.2);
	}
</style>