<script>
	import { onMount } from 'svelte';
	import { writable } from 'svelte/store';

	const assistantState = writable('idle');
	const suggestions = writable([
		{ id: 1, text: 'Create a new React component', category: 'development', icon: 'fas fa-code' },
		{ id: 2, text: 'Research competitors analysis', category: 'research', icon: 'fas fa-search' },
		{ id: 3, text: 'Test browser automation', category: 'testing', icon: 'fas fa-globe' },
		{ id: 4, text: 'Generate API documentation', category: 'documentation', icon: 'fas fa-book' },
		{ id: 5, text: 'Optimize database queries', category: 'optimization', icon: 'fas fa-database' },
		{ id: 6, text: 'Deploy to production', category: 'deployment', icon: 'fas fa-rocket' }
	]);

	const recentActions = writable([
		{ action: 'Generated authentication middleware', timestamp: '2 min ago', agent: 'Coder' },
		{ action: 'Researched OAuth 2.0 specifications', timestamp: '5 min ago', agent: 'Researcher' },
		{ action: 'Created project structure', timestamp: '8 min ago', agent: 'Planner' },
		{ action: 'Tested user registration flow', timestamp: '12 min ago', agent: 'Browser' }
	]);

	const capabilities = [
		{ name: 'Code Generation', status: 'active', confidence: 95 },
		{ name: 'Web Research', status: 'active', confidence: 89 },
		{ name: 'Browser Automation', status: 'active', confidence: 92 },
		{ name: 'Documentation', status: 'active', confidence: 87 },
		{ name: 'Testing', status: 'ready', confidence: 84 },
		{ name: 'Deployment', status: 'ready', confidence: 78 }
	];

	const getCategoryColor = (category) => {
		const colors = {
			development: 'text-blue-400 bg-blue-400/10',
			research: 'text-green-400 bg-green-400/10',
			testing: 'text-yellow-400 bg-yellow-400/10',
			documentation: 'text-purple-400 bg-purple-400/10',
			optimization: 'text-orange-400 bg-orange-400/10',
			deployment: 'text-red-400 bg-red-400/10'
		};
		return colors[category] || 'text-gray-400 bg-gray-400/10';
	};

	onMount(() => {
		assistantState.set('ready');
	});
</script>

<div class="h-full flex flex-col">
	<!-- Assistant Header -->
	<div class="mb-6">
		<div class="flex items-center space-x-3 mb-3">
			<div class="w-12 h-12 rounded-full muars-gradient flex items-center justify-center">
				<i class="fas fa-robot text-white text-lg"></i>
			</div>
			<div>
				<h3 class="text-lg font-semibold text-white">MUARS Assistant</h3>
				<p class="text-sm text-muars-accent">AI-Powered Development Companion</p>
			</div>
		</div>
		
		<div class="flex items-center space-x-2">
			<div class="w-2 h-2 rounded-full bg-green-400"></div>
			<span class="text-sm text-green-400 font-medium">Ready to assist</span>
		</div>
	</div>

	<!-- Quick Actions -->
	<div class="mb-6">
		<h4 class="text-sm font-semibold text-white mb-3">Quick Actions</h4>
		<div class="grid grid-cols-2 gap-2">
			{#each $suggestions as suggestion (suggestion.id)}
				<button class="muars-glass rounded-lg p-3 text-left hover:bg-muars-primary/10 transition-all duration-200 group">
					<div class="flex items-center space-x-2 mb-2">
						<i class="{suggestion.icon} text-muars-accent text-sm"></i>
						<span class="text-xs {getCategoryColor(suggestion.category)} px-2 py-0.5 rounded-full font-medium">
							{suggestion.category}
						</span>
					</div>
					<p class="text-sm text-white group-hover:text-muars-accent transition-colors">
						{suggestion.text}
					</p>
				</button>
			{/each}
		</div>
	</div>

	<!-- Capabilities Overview -->
	<div class="mb-6">
		<h4 class="text-sm font-semibold text-white mb-3">System Capabilities</h4>
		<div class="space-y-2">
			{#each capabilities as capability}
				<div class="muars-glass rounded-lg p-3">
					<div class="flex items-center justify-between mb-2">
						<span class="text-sm font-medium text-white">{capability.name}</span>
						<span class="text-xs text-muars-accent">{capability.confidence}%</span>
					</div>
					<div class="w-full bg-slate-700 rounded-full h-1.5">
						<div 
							class="bg-muars-primary h-1.5 rounded-full transition-all duration-500"
							style="width: {capability.confidence}%"
						></div>
					</div>
				</div>
			{/each}
		</div>
	</div>

	<!-- Recent Activity -->
	<div class="flex-1">
		<h4 class="text-sm font-semibold text-white mb-3">Recent Activity</h4>
		<div class="space-y-2 max-h-48 overflow-y-auto muars-scrollbar">
			{#each $recentActions as action}
				<div class="muars-glass rounded-lg p-3">
					<p class="text-sm text-white mb-1">{action.action}</p>
					<div class="flex items-center justify-between text-xs text-muars-accent">
						<span><i class="fas fa-user-robot mr-1"></i>{action.agent}</span>
						<span><i class="fas fa-clock mr-1"></i>{action.timestamp}</span>
					</div>
				</div>
			{/each}
		</div>
	</div>

	<!-- Assistant Controls -->
	<div class="mt-4 pt-4 border-t border-muars-accent/20">
		<div class="grid grid-cols-2 gap-2">
			<button class="px-3 py-2 bg-muars-primary text-white rounded hover:bg-muars-secondary transition-colors text-sm">
				<i class="fas fa-plus mr-2"></i>New Task
			</button>
			<button class="px-3 py-2 bg-muars-primary/20 text-muars-accent rounded hover:bg-muars-primary/30 transition-colors text-sm">
				<i class="fas fa-cog mr-2"></i>Settings
			</button>
		</div>
	</div>
</div>