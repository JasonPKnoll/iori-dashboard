<script lang="ts">
	import { apps } from '$lib/apps.config';

	const sortedApps = [...apps].sort((a, b) => {
		if (a.status !== b.status) return a.status === 'active' ? -1 : 1;
		return a.name.localeCompare(b.name);
	});
</script>

<svelte:head>
	<title>Iori · 庵</title>
</svelte:head>

<div class="min-h-screen bg-iori-bg flex flex-col items-center px-6 py-16">
	<header class="flex flex-col items-center text-center mb-12">
		<div class="flex items-center gap-4">
			<span class="text-6xl text-iori-accent leading-none">庵</span>
			<h1 class="text-6xl font-bold uppercase leading-none text-iori-accent">Iori</h1>
		</div>
		<p class="mt-2 text-iori-muted">個人ダッシュボード</p>
	</header>

	<main class="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-4">
		{#each sortedApps as app (app.id)}
			{#if app.status === 'active'}
				<a
					href={app.path}
					class="group block rounded-2xl border border-iori-border bg-iori-surface p-6 transition-colors hover:border-iori-accent"
				>
					<div class="text-4xl mb-3">{app.icon}</div>
					<div class="font-bold text-iori-text">{app.name}</div>
					<p class="mt-1 text-sm text-iori-muted">{app.description}</p>
				</a>
			{:else}
				<div class="relative block rounded-2xl border border-iori-border bg-iori-surface p-6 opacity-40">
					<span
						class="absolute top-4 right-4 rounded-full bg-iori-dim px-2 py-0.5 text-xs text-iori-muted"
					>
						coming soon
					</span>
					<div class="text-4xl mb-3">{app.icon}</div>
					<div class="font-bold text-iori-text">{app.name}</div>
					<p class="mt-1 text-sm text-iori-muted">{app.description}</p>
				</div>
			{/if}
		{/each}
	</main>

	<footer class="mt-16 text-center text-sm text-iori-muted">Iori · 庵</footer>
</div>
