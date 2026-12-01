import { ambilRingkas } from '$lib/server/sanity';

export async function load() {
	const daftar = await ambilRingkas();
	// Hanya slug dan judul yang dipakai untuk tautan artikel terkait.
	return { artikel: daftar.map((a) => ({ slug: a.slug, title: a.title })) };
}
