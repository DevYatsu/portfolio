export type Language = "en" | "fr";

type T = { en: string; fr: string };

export interface Work {
	id: string;
	name: string;
	kind: T;
	/** Credited role when the project isn't solo work. */
	role?: T;
	/** What this work makes talk to what: the thread through all three. */
	bridge: { from: T; to: T };
	description: T;
	stack: string[];
	link: { url: string; label: string };
	/** Checkable proof only: every value must trace back to the repository or the live site. */
	facts: { value: string; label: T }[];
	cover?: { src: string; alt: T; phone?: boolean };
}

export const works: Work[] = [
	{
		id: "wie",
		name: "WIE",
		kind: { en: "Emulator", fr: "Émulateur" },
		role: { en: "Co-developer, WIE Project", fr: "Co-développeur, WIE Project" },
		bridge: {
			from: { en: "Windows programs", fr: "Des programmes Windows" },
			to: { en: "an Apple Silicon Mac", fr: "un Mac Apple Silicon" },
		},
		description: {
			en: "A user-mode x86-64 emulator. A Cranelift block JIT rewrites the code as ARM64 while it runs, Rust handlers answer the Win32 API, and GUI apps open real Cocoa windows. Includes a Direct3D 9 software renderer.",
			fr: "Un émulateur x86-64 en mode utilisateur. Un JIT Cranelift par blocs réécrit le code en ARM64 pendant qu'il tourne, des handlers Rust répondent à l'API Win32, et les applications graphiques ouvrent de vraies fenêtres Cocoa. Avec un moteur de rendu logiciel Direct3D 9.",
		},
		stack: ["Rust", "Cranelift", "x86-64 / PE64", "Win32", "Metal / wgpu"],
		link: { url: "https://github.com/wie-project/wie", label: "GitHub" },
		facts: [
			{ value: "Notepad", label: { en: "real Windows binary, with menus and printing", fr: "vrai binaire Windows, avec menus et impression" } },
			{ value: "7-Zip", label: { en: "creates and extracts real .7z archives", fr: "crée et extrait de vraies archives .7z" } },
			{ value: "0", label: { en: "Wine, virtual machines or Windows installs", fr: "Wine, machine virtuelle ou Windows" } },
		],
	},
	{
		id: "mangaread",
		name: "MangaReader",
		kind: { en: "Self-hosted web app", fr: "Application web auto-hébergée" },
		bridge: {
			from: { en: "Scattered sources", fr: "Des sources éparses" },
			to: { en: "one shelf", fr: "une seule étagère" },
		},
		description: {
			en: "A manga library in Rust. It syncs chapters from several sources, merges them into one series, and serves a fast reader with accounts and synced progress. Runs on a Raspberry Pi 4.",
			fr: "Une bibliothèque de manga en Rust. Elle synchronise les chapitres de plusieurs sources, les fusionne en une série, et sert un lecteur rapide avec comptes et progression synchronisée. Tourne sur un Raspberry Pi 4.",
		},
		stack: ["Rust", "Axum", "SQLite", "Docker"],
		link: { url: "https://github.com/DevYatsu/mangareader", label: "GitHub" },
		facts: [
			{ value: "1 + 1", label: { en: "one Docker container, one SQLite file", fr: "un conteneur Docker, un fichier SQLite" } },
			{ value: "Pi 4", label: { en: "the whole library runs on a Raspberry Pi", fr: "toute la bibliothèque tourne sur un Raspberry Pi" } },
		],
		cover: {
			src: "/mangareader-images/home.jpg",
			alt: { en: "MangaReader library home page", fr: "Page d'accueil de la bibliothèque MangaReader" },
		},
	},
	{
		id: "ghaiari",
		name: "Ghaiari",
		kind: { en: "Marketplace, live", fr: "Marketplace, en ligne" },
		bridge: {
			from: { en: "Car parts", fr: "Des pièces auto" },
			to: { en: "their buyers in Libya", fr: "leurs acheteurs en Libye" },
		},
		description: {
			en: "A car-parts marketplace live at ghaiari.com. React Native app for buyers, Astro dashboard for sellers and admins, Supabase backend with vehicle compatibility, wallet payments, orders and push notifications.",
			fr: "Une marketplace de pièces auto en ligne sur ghaiari.com. App React Native pour les acheteurs, portail Astro pour les vendeurs et administrateurs, backend Supabase avec compatibilité véhicule, paiement par portefeuille, commandes et notifications push.",
		},
		stack: ["React Native", "Astro", "Supabase", "Postgres"],
		link: { url: "https://ghaiari.com/", label: "ghaiari.com" },
		facts: [
			{ value: "2 + 1", label: { en: "two frontends, one backend", fr: "deux interfaces, un backend" } },
		],
		cover: {
			src: "/ghaiari-images/home.png",
			alt: { en: "Ghaiari buyer app home screen (earlier build, then named Axto)", fr: "Écran d'accueil de l'app acheteurs Ghaiari (version antérieure, alors nommée Axto)" },
			phone: true,
		},
	},
];

/** Case-study eyebrow: project category in the active locale. */
export const workKind = (id: string, lang: Language) => {
	const work = works.find((w) => w.id === id)!;
	return work.kind[lang];
};

/** Previous/next case study, wrapping around the three works. */
export const workNeighbours = (id: string) => {
	const i = works.findIndex((w) => w.id === id);
	const n = works.length;
	return { prev: works[(i - 1 + n) % n], next: works[(i + 1) % n] };
};

// Every name here appears in one of the three works' stacks.
export const marquee = ["TypeScript", "React Native", "Astro", "Supabase", "Postgres", "Python", "Rust", "Axum", "SQLite", "Docker", "APIs", "Cranelift"];
