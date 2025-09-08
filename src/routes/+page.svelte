<script>
	import { onMount } from 'svelte';
	import { writable } from 'svelte/store';
	import { browser } from '$app/environment';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import MessageContainer from '$lib/components/MessageContainer.svelte';
	import MessageInput from '$lib/components/MessageInput.svelte';
	import ControlPanel from '$lib/components/ControlPanel.svelte';
	import { ResizablePaneGroup, ResizablePane, ResizableHandle } from '$lib/components/ui/resizable';
	import { Tabs, TabsContent, TabsList, TabsTrigger } from '$lib/components/ui/tabs';
	
	// Enhanced components from MUARS
	import AgentStatus from '$lib/components/AgentStatus.svelte';
	import TaskLog from '$lib/components/TaskLog.svelte';
	import AIAssistant from '$lib/components/AIAssistant.svelte';
	
	// Browser-only components (loaded dynamically)
	let BrowserWidget, EditorWidget, TerminalWidget;

	let selectedProject = writable(null);
	let agentState = writable('idle');
	let connectionStatus = writable('disconnected');

	onMount(async () => {
		// Initialize MUARS-enhanced Devika system
		console.log('MUARS AI - Initializing Multi-Agent System...');
		
		// Load browser-only components
		if (browser) {
			try {
				const browserModule = await import('$lib/components/BrowserWidget.svelte');
				BrowserWidget = browserModule.default;
				
				const editorModule = await import('$lib/components/EditorWidget.svelte');
				EditorWidget = editorModule.default;
				
				const terminalModule = await import('$lib/components/TerminalWidget.svelte');
				TerminalWidget = terminalModule.default;
			} catch (error) {
				console.warn('Failed to load some components:', error);
			}
		}
		
		// Connection status simulation
		setTimeout(() => {
			connectionStatus.set('connected');
		}, 1000);
	});
</script>

<div class="flex h-screen bg-muars-dark text-white">
	<!-- Enhanced Sidebar with MUARS Branding -->
	<div class="w-80 border-r border-muars-accent/20 bg-muars-dark">
		<div class="p-6 border-b border-muars-accent/20">
			<div class="flex items-center space-x-3">
				<div class="w-10 h-10 rounded-lg muars-gradient flex items-center justify-center">
					<i class="fas fa-brain text-white text-lg"></i>
				</div>
				<div>
					<h1 class="text-xl font-bold text-white">MUARS AI</h1>
					<p class="text-sm text-muars-accent">Multi-Agent System</p>
				</div>
			</div>
		</div>
		
		<Sidebar />
		
		<!-- Agent Status Panel -->
		<div class="p-4 border-t border-muars-accent/20">
			<AgentStatus />
		</div>
	</div>

	<!-- Main Content Area -->
	<div class="flex-1 flex flex-col">
		<!-- Header Bar -->
		<div class="h-16 border-b border-muars-accent/20 bg-muars-dark flex items-center justify-between px-6">
			<div class="flex items-center space-x-4">
				<h2 class="text-lg font-semibold text-white">AI Development Environment</h2>
				<div class="flex items-center space-x-2">
					<div class="w-2 h-2 rounded-full bg-green-400"></div>
					<span class="text-sm text-muars-accent">System Online</span>
				</div>
			</div>
			
			<div class="flex items-center space-x-4">
				<ControlPanel />
			</div>
		</div>

		<!-- Main Workspace -->
		<div class="flex-1">
			<ResizablePaneGroup direction="horizontal" class="h-full">
				<!-- Chat & Communication Panel -->
				<ResizablePane defaultSize={40} minSize={25}>
					<div class="h-full flex flex-col bg-slate-900/50">
						<Tabs defaultValue="chat" class="h-full flex flex-col">
							<TabsList class="grid w-full grid-cols-3 bg-muars-dark border-b border-muars-accent/20">
								<TabsTrigger value="chat" class="text-muars-accent data-[state=active]:bg-muars-primary">
									<i class="fas fa-comments mr-2"></i>Chat
								</TabsTrigger>
								<TabsTrigger value="tasks" class="text-muars-accent data-[state=active]:bg-muars-primary">
									<i class="fas fa-tasks mr-2"></i>Tasks
								</TabsTrigger>
								<TabsTrigger value="assistant" class="text-muars-accent data-[state=active]:bg-muars-primary">
									<i class="fas fa-robot mr-2"></i>Assistant
								</TabsTrigger>
							</TabsList>
							
							<TabsContent value="chat" class="flex-1 flex flex-col">
								<div class="flex-1 overflow-hidden">
									<MessageContainer />
								</div>
								<div class="p-4 border-t border-muars-accent/20">
									<MessageInput />
								</div>
							</TabsContent>
							
							<TabsContent value="tasks" class="flex-1 p-4">
								<TaskLog />
							</TabsContent>
							
							<TabsContent value="assistant" class="flex-1 p-4">
								<AIAssistant />
							</TabsContent>
						</Tabs>
					</div>
				</ResizablePane>

				<ResizableHandle withHandle class="border-muars-accent/20" />

				<!-- Development Environment -->
				<ResizablePane defaultSize={60} minSize={35}>
					<ResizablePaneGroup direction="vertical" class="h-full">
						<!-- Code & Browser Area -->
						<ResizablePane defaultSize={60} minSize={30}>
							<Tabs defaultValue="browser" class="h-full flex flex-col">
								<TabsList class="grid w-full grid-cols-3 bg-muars-dark border-b border-muars-accent/20">
									<TabsTrigger value="browser" class="text-muars-accent data-[state=active]:bg-muars-primary">
										<i class="fas fa-globe mr-2"></i>Browser
									</TabsTrigger>
									<TabsTrigger value="editor" class="text-muars-accent data-[state=active]:bg-muars-primary">
										<i class="fas fa-code mr-2"></i>Editor
									</TabsTrigger>
									<TabsTrigger value="files" class="text-muars-accent data-[state=active]:bg-muars-primary">
										<i class="fas fa-folder mr-2"></i>Files
									</TabsTrigger>
								</TabsList>
								
								<TabsContent value="browser" class="flex-1">
									{#if BrowserWidget}
										<svelte:component this={BrowserWidget} />
									{:else}
										<div class="muars-glass rounded-lg p-6 h-full flex items-center justify-center">
											<div class="text-center">
												<i class="fas fa-globe text-muars-accent text-4xl mb-4"></i>
												<p class="text-muars-accent">Loading Browser Agent...</p>
											</div>
										</div>
									{/if}
								</TabsContent>
								
								<TabsContent value="editor" class="flex-1">
									{#if EditorWidget}
										<svelte:component this={EditorWidget} />
									{:else}
										<div class="muars-glass rounded-lg p-6 h-full flex items-center justify-center">
											<div class="text-center">
												<i class="fas fa-code text-muars-accent text-4xl mb-4"></i>
												<p class="text-muars-accent">Loading Code Editor...</p>
											</div>
										</div>
									{/if}
								</TabsContent>
								
								<TabsContent value="files" class="flex-1 p-4">
									<div class="muars-glass rounded-lg p-6 h-full">
										<h3 class="text-lg font-semibold text-white mb-4">Project Files</h3>
										<div class="text-muars-accent">
											<p>File explorer will be displayed here...</p>
										</div>
									</div>
								</TabsContent>
							</Tabs>
						</ResizablePane>

						<ResizableHandle withHandle class="border-muars-accent/20" />

						<!-- Terminal Area -->
						<ResizablePane defaultSize={40} minSize={20}>
							<div class="h-full border-t border-muars-accent/20">
								<div class="h-10 bg-muars-dark border-b border-muars-accent/20 flex items-center px-4">
									<i class="fas fa-terminal text-muars-accent mr-2"></i>
									<span class="text-sm font-medium text-muars-accent">Terminal</span>
								</div>
								{#if TerminalWidget}
									<svelte:component this={TerminalWidget} />
								{:else}
									<div class="muars-glass p-6 h-full flex items-center justify-center">
										<div class="text-center">
											<i class="fas fa-terminal text-muars-accent text-4xl mb-4"></i>
											<p class="text-muars-accent">Loading Terminal...</p>
										</div>
									</div>
								{/if}
							</div>
						</ResizablePane>
					</ResizablePaneGroup>
				</ResizablePane>
			</ResizablePaneGroup>
		</div>
	</div>
</div>

<style>
	:global(.muars-scrollbar) {
		scrollbar-width: thin;
		scrollbar-color: #3b82f6 #1e293b;
	}
	
	:global(.muars-scrollbar::-webkit-scrollbar) {
		width: 6px;
	}
	
	:global(.muars-scrollbar::-webkit-scrollbar-track) {
		background: #1e293b;
	}
	
	:global(.muars-scrollbar::-webkit-scrollbar-thumb) {
		background: #3b82f6;
		border-radius: 3px;
	}
	
	:global(.muars-scrollbar::-webkit-scrollbar-thumb:hover) {
		background: #60a5fa;
	}
</style>