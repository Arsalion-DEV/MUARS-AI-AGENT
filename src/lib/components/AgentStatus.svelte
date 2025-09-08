<script>
	import { onMount } from 'svelte';
	import { writable } from 'svelte/store';

	const agents = writable([
		{ id: 'planner', name: 'Planner', status: 'active', progress: 85 },
		{ id: 'coder', name: 'Coder', status: 'idle', progress: 0 },
		{ id: 'researcher', name: 'Researcher', status: 'working', progress: 42 },
		{ id: 'browser', name: 'Browser', status: 'active', progress: 67 },
		{ id: 'runner', name: 'Runner', status: 'idle', progress: 0 },
		{ id: 'reporter', name: 'Reporter', status: 'working', progress: 23 },
		{ id: 'decision', name: 'Decision', status: 'active', progress: 91 },
		{ id: 'formatter', name: 'Formatter', status: 'idle', progress: 0 },
		{ id: 'feature', name: 'Feature', status: 'working', progress: 58 },
		{ id: 'patcher', name: 'Patcher', status: 'idle', progress: 0 },
		{ id: 'action', name: 'Action', status: 'active', progress: 73 },
		{ id: 'answer', name: 'Answer', status: 'working', progress: 36 }
	]);

	const getStatusColor = (status) => {
		switch (status) {
			case 'active': return 'text-green-400';
			case 'working': return 'text-yellow-400';
			case 'error': return 'text-red-400';
			default: return 'text-gray-400';
		}
	};

	const getStatusIcon = (status) => {
		switch (status) {
			case 'active': return 'fas fa-check-circle';
			case 'working': return 'fas fa-spinner fa-spin';
			case 'error': return 'fas fa-exclamation-circle';
			default: return 'fas fa-circle';
		}
	};

	onMount(() => {
		// Simulate agent status updates
		const interval = setInterval(() => {
			agents.update(agentList => {
				return agentList.map(agent => {
					if (agent.status === 'working') {
						const newProgress = Math.min(100, agent.progress + Math.random() * 10);
						return {
							...agent,
							progress: newProgress,
							status: newProgress >= 100 ? 'active' : 'working'
						};
					}
					return agent;
				});
			});
		}, 2000);

		return () => clearInterval(interval);
	});
</script>

<div class="space-y-3">
	<div class="flex items-center justify-between">
		<h3 class="text-sm font-semibold text-white">Agent Status</h3>
		<div class="text-xs text-muars-accent">12 Agents</div>
	</div>

	<div class="space-y-2 max-h-96 overflow-y-auto muars-scrollbar">
		{#each $agents as agent (agent.id)}
			<div class="muars-glass rounded-lg p-3 transition-all duration-200 hover:bg-muars-primary/10">
				<div class="flex items-center justify-between mb-2">
					<div class="flex items-center space-x-2">
						<i class="{getStatusIcon(agent.status)} {getStatusColor(agent.status)} text-xs"></i>
						<span class="text-sm font-medium text-white">{agent.name}</span>
					</div>
					<span class="text-xs text-muars-accent capitalize">{agent.status}</span>
				</div>
				
				{#if agent.status === 'working' || agent.status === 'active'}
					<div class="w-full bg-slate-700 rounded-full h-1.5">
						<div 
							class="bg-muars-primary h-1.5 rounded-full transition-all duration-500"
							style="width: {agent.progress}%"
						></div>
					</div>
					<div class="text-xs text-muars-accent mt-1 text-right">{agent.progress}%</div>
				{/if}
			</div>
		{/each}
	</div>

	<!-- System Stats -->
	<div class="border-t border-muars-accent/20 pt-3 mt-3">
		<div class="grid grid-cols-2 gap-2 text-xs">
			<div class="muars-glass rounded p-2 text-center">
				<div class="text-green-400 font-semibold">5</div>
				<div class="text-muars-accent">Active</div>
			</div>
			<div class="muars-glass rounded p-2 text-center">
				<div class="text-yellow-400 font-semibold">4</div>
				<div class="text-muars-accent">Working</div>
			</div>
		</div>
	</div>
</div>