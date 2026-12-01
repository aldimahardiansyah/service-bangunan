/**
 * Artikel yang relevan untuk tiap layanan, dipetakan dengan slug.
 *
 * Halaman /layanan adalah halaman dengan tautan internal terbanyak di situs
 * ini, jadi menautkan artikel dari sini memberi mereka dukungan yang tidak
 * didapat dari daftar artikel saja. Judulnya tidak ditulis di sini supaya
 * tidak basi; judul diambil dari Sanity saat halaman dirender.
 */
export const artikelLayanan: Record<string, string[]> = {
	'mep-electrical': [
		'jasa-maintenance-elektrikal-gedung-panel-genset-and-trafo',
		'jasa-maintenance-panel-listrik-and-genset-gedung-perkantoran-or',
		'jasa-service-panel-listrik-gedung-and-preventive-maintenance',
		'diesel-maintenance-panduan-kupas-tuntas-perawatan-genset-gedung-untuk',
		'kapan-terakhir-kali-audit-panel-listrik-gedung-anda-dilakukan',
		'jasa-mep-bangunan-and-pemeliharaan-gedung-or-kontraktor-mep'
	],
	'maintenance-trafo': ['maintenance-and-service-trafo-listrik-or-jasa-pemeliharaan'],
	hvac: [
		'jasa-maintenance-hvac',
		'standar-frekuensi-and-biaya-perawatan-chiller-ahu-gedung-or-service'
	],
	'penangkal-petir': ['jasa-pemasangan-penangkal-petir-gedung-and-bangunan-or-service'],
	'fire-protection': [
		'pentingnya-instalasi-hydrant-gedung-perkantoran',
		'kapan-waktu-tepat-melakukan-audit-sistem-proteksi-kebakaran-gedung'
	],
	'ipal-stp': ['cara-kerja-sistem-ipal-stp-gedung-and-panduan-baku-mutu-limbah'],
	plumbing: ['pipa-ppr-gedung', 'mesin-air-bersih-prv'],
	'building-maintenance': [
		'jasa-maintenance-gedung',
		'biaya-maintenance-gedung',
		'jasa-engineering-gedung',
		'jasa-perawatan-mep-gedung-bertingkat-and-perkantoran-professional',
		'mep-dan-konstruksi-gedung-panduan-lengkap-keamanan-dan-efisiensi'
	],
	'cleaning-gedung': [
		'jasa-pembersihan-kaca-fasad-gedung-bertingkat-or-service-bangunan-id',
		'jasa-cleaning-service-gedung'
	],
	finishing: [
		'jasa-pengecatan-gedung-eksterior-panduan-perlindungan-fasad-pemilihan',
		'jasa-pengecatan-gedung-interior-panduan-kupas-tuntas-estetika',
		'jasa-waterproofing-gedung',
		'jasa-injeksi-beton-and-waterproofing-atap-gedung',
		'jasa-epoxy-flooring'
	]
};

/**
 * Artikel bertema facility management secara umum. Tidak terikat satu layanan,
 * jadi ditampilkan sebagai satu blok di bawah daftar layanan agar tetap
 * mendapat tautan dari halaman ini.
 */
export const artikelUmum: string[] = [
	'jasa-facility-management',
	'integrated-facility-management-solusi-pengelolaan-gedung-terintegrasi',
	'layanan-facility-management-perkantoran-and-faktor-biayanya',
	'facility-management-kawasan-industri',
	'jasa-kelola-gedung-and-facility-management-or-property-jakarta',
	'vendor-facility-management-indonesia-panduan-layanan-biaya-dan',
	'bagaimana-menemukan-vendor-facility-management-terdekat-dan-terpercaya'
];
