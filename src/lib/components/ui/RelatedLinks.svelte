<script lang="ts">
	export type RelatedGroup = { title: string; links: { label: string; href: string }[] };
	let { groups }: { groups: RelatedGroup[] } = $props();
	const visible = $derived(groups.filter((g) => g.links.length > 0));
</script>

{#if visible.length > 0}
	<nav aria-label="Voir aussi" class="mt-16 border-t border-border pt-8">
		{#each visible as g (g.title)}
			<div class="mb-6">
				<h2 class="label-meta mb-2">{g.title}</h2>
				<ul class="flex flex-wrap gap-x-5 gap-y-1 font-body">
					{#each g.links as l (l.href)}
						<li>
							<a href={l.href} class="hover:text-accent hover:underline underline-offset-4"
								>{l.label}</a
							>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</nav>
{/if}
