<script>
	import { onMount } from 'svelte';
	import { writable } from 'svelte/store';

	const tasks = writable([
		{
			id: '1',
			title: 'Initialize project structure',
			status: 'completed',
			agent: 'Planner',
			timestamp: '14:32:15',
			priority: 'high'
		},
		{
			id: '2',
			title: 'Research API documentation',
			status: 'in-progress',
			agent: 'Researcher',
			timestamp: '14:35:42',
			priority: 'medium'
		},
		{
			id: '3',
			title: 'Generate authentication module',
			status: 'in-progress',
			agent: 'Coder',
			timestamp: '14:38:20',
			priority: 'high'
		},
		{
			id: '4',
			title: 'Test browser automation',
			status: 'pending',
			agent: 'Browser',
			timestamp: '14:40:55',
			priority: 'low'
		},
		{
			id: '5',
			title: 'Format code documentation',
			status: 'pending',
			agent: 'Formatter',
			timestamp: '14:42:10',
			priority: 'medium'
		}
	]);

	const getStatusColor = (status) => {
		switch (status) {
			case 'completed': return 'text-green-400 bg-green-400/10';
			case 'in-progress': return 'text-yellow-400 bg-yellow-400/10';
			case 'pending': return 'text-gray-400 bg-gray-400/10';
			case 'failed': return 'text-red-400 bg-red-400/10';
			default: return 'text-gray-400 bg-gray-400/10';
		}
	};

	const getPriorityColor = (priority) => {
		switch (priority) {
			case 'high': return 'border-red-400';
			case 'medium': return 'border-yellow-400';
			case 'low': return 'border-green-400';
			default: return 'border-gray-400';
		}
	};

	const getStatusIcon = (status) => {
		switch (status) {
			case 'completed': return 'fas fa-check';
			case 'in-progress': return 'fas fa-spinner fa-spin';
			case 'pending': return 'fas fa-clock';
			case 'failed': return 'fas fa-times';
			default: return 'fas fa-circle';
		}
	};

	onMount(() => {
		// Simulate task updates
		const interval = setInterval(() => {
			tasks.update(taskList => {
				return taskList.map(task => {
					if (task.status === 'in-progress' && Math.random() < 0.3) {
						return { ...task, status: 'completed' };
					}
					if (task.status === 'pending' && Math.random() < 0.2) {
						return { ...task, status: 'in-progress' };
					}
					return task;
				});
			});
		}, 3000);

		return () => clearInterval(interval);
	});
</script>

<div class="h-full flex flex-col">
	<div class="flex items-center justify-between mb-4">
		<h3 class="text-lg font-semibold text-white">Task Management</h3>
		<button class="px-3 py-1 bg-muars-primary text-white rounded text-sm hover:bg-muars-secondary transition-colors">
			<i class="fas fa-plus mr-1"></i>
			New Task
		</button>
	</div>

	<!-- Task Stats -->
	<div class="grid grid-cols-4 gap-2 mb-4">
		<div class="muars-glass rounded-lg p-3 text-center">
			<div class="text-lg font-bold text-green-400">
				{$tasks.filter(t => t.status === 'completed').length}
			</div>
			<div class="text-xs text-muars-accent">Completed</div>
		</div>
		<div class="muars-glass rounded-lg p-3 text-center">
			<div class="text-lg font-bold text-yellow-400">
				{$tasks.filter(t => t.status === 'in-progress').length}
			</div>
			<div class="text-xs text-muars-accent">Active</div>
		</div>
		<div class="muars-glass rounded-lg p-3 text-center">
			<div class="text-lg font-bold text-gray-400">
				{$tasks.filter(t => t.status === 'pending').length}
			</div>
			<div class="text-xs text-muars-accent">Pending</div>
		</div>
		<div class="muars-glass rounded-lg p-3 text-center">
			<div class="text-lg font-bold text-white">
				{$tasks.length}
			</div>
			<div class="text-xs text-muars-accent">Total</div>
		</div>
	</div>

	<!-- Task List -->
	<div class="flex-1 overflow-y-auto muars-scrollbar space-y-3">
		{#each $tasks as task (task.id)}
			<div class="muars-glass rounded-lg p-4 border-l-2 {getPriorityColor(task.priority)} hover:bg-muars-primary/5 transition-all duration-200">
				<div class="flex items-start justify-between mb-2">
					<div class="flex items-center space-x-2">
						<i class="{getStatusIcon(task.status)} {getStatusColor(task.status)} text-sm"></i>
						<h4 class="font-medium text-white text-sm">{task.title}</h4>
					</div>
					<span class="text-xs {getStatusColor(task.status)} px-2 py-1 rounded-full font-medium">
						{task.status.replace('-', ' ')}
					</span>
				</div>
				
				<div class="flex items-center justify-between text-xs text-muars-accent">
					<div class="flex items-center space-x-3">
						<span><i class="fas fa-user-robot mr-1"></i>{task.agent}</span>
						<span><i class="fas fa-clock mr-1"></i>{task.timestamp}</span>
					</div>
					<span class="px-2 py-1 rounded text-xs font-medium {getPriorityColor(task.priority)} border">
						{task.priority}
					</span>
				</div>
			</div>
		{/each}
	</div>

	<!-- Task Actions -->
	<div class="mt-4 pt-4 border-t border-muars-accent/20 flex space-x-2">
		<button class="flex-1 px-3 py-2 bg-muars-primary/20 text-muars-accent rounded hover:bg-muars-primary/30 transition-colors text-sm">
			<i class="fas fa-eye mr-2"></i>View All
		</button>
		<button class="flex-1 px-3 py-2 bg-muars-primary/20 text-muars-accent rounded hover:bg-muars-primary/30 transition-colors text-sm">
			<i class="fas fa-filter mr-2"></i>Filter
		</button>
		<button class="flex-1 px-3 py-2 bg-muars-primary/20 text-muars-accent rounded hover:bg-muars-primary/30 transition-colors text-sm">
			<i class="fas fa-download mr-2"></i>Export
		</button>
	</div>
</div>