import type { Language } from "../types";

type T = Record<Language, string>;

export interface Work {
	id: "wie" | "ghaiari" | "ympactor" | "mangaread";
	name: string;
	/** Finishes the sentence that starts with the name. */
	does: T;
	summary: T;
	role: T;
	stack: string[];
	links: { url: string; label: T }[];
	/** Checkable proof only: every value must trace back to the repository or the live site. */
	facts: { value: T; label: T }[];
}

const same = (s: string): T => ({ en: s, fr: s });

export const works: Work[] = [
	{
		id: "wie",
		name: "WIE",
		does: { en: "runs Windows programs on a Mac", fr: "lance des programmes Windows sur un Mac" },
		summary: {
			en: "You open a Windows program on your Mac, and it runs in a normal Mac window, without installing Windows. WIE translates the program for the Mac as it runs and plays the part of Windows.",
			fr: "Vous ouvrez un programme Windows sur votre Mac, et il tourne dans une fenêtre Mac normale, sans installer Windows. WIE traduit le programme pour le Mac pendant qu'il tourne et joue le rôle de Windows.",
		},
		role: {
			en: "Main contributor with over 1,300 commits. Vladislav Kalinkin started the project.",
			fr: "Contributeur principal, plus de 1 300 commits. Projet lancé par Vladislav Kalinkin.",
		},
		stack: ["Rust", "Hypervisor.framework", "Metal"],
		links: [{ url: "https://github.com/wie-project/wie", label: same("GitHub") }],
		facts: [
			{ value: same("60 fps"), label: { en: "in DOOM Retro, a Windows game", fr: "dans DOOM Retro, un jeu Windows" } },
			{ value: { en: "25× faster", fr: "25× plus vite" }, label: { en: "at compressing files since we rebuilt the engine", fr: "pour compresser des fichiers depuis le nouveau moteur" } },
			{ value: same("Notepad"), label: { en: "opens, saves and prints like a Mac app", fr: "ouvre, enregistre et imprime comme une app Mac" } },
		],
	},
	{
		id: "ghaiari",
		name: "Ghaiari",
		does: { en: "sells car parts across Libya", fr: "vend des pièces auto en Libye" },
		summary: {
			en: "A marketplace with a mobile app for buyers and a web portal for sellers and admins. Buyers pick their car, check that a part fits it, pay from a wallet and follow the delivery.",
			fr: "Une marketplace avec une app mobile pour les acheteurs et un portail web pour les vendeurs et les admins. L'acheteur choisit sa voiture, vérifie que la pièce lui correspond, paie depuis un portefeuille et suit la livraison.",
		},
		role: { en: "Sole developer, from database to app.", fr: "Seul développeur, de la base de données à l'app." },
		stack: ["React Native", "TypeScript", "Astro", "Supabase", "PostgreSQL"],
		links: [{ url: "https://ghaiari.com/", label: same("ghaiari.com") }],
		facts: [
			{ value: { en: "All or nothing", fr: "Tout ou rien" }, label: { en: "stock, payment and order always match", fr: "stock, paiement et commande concordent toujours" } },
			{ value: { en: "3 languages", fr: "3 langues" }, label: { en: "Arabic right to left, French and English", fr: "arabe de droite à gauche, français et anglais" } },
			{ value: { en: "Two products", fr: "Deux produits" }, label: { en: "a mobile app to buy, a web portal to sell", fr: "une app mobile pour acheter, un portail web pour vendre" } },
		],
	},
	{
		id: "ympactor",
		name: "Ympactor",
		does: { en: "puts your own apps on an iPhone", fr: "installe vos propres apps sur un iPhone" },
		summary: {
			en: "Drop an app file on your computer, and it lands on your iPhone. Ympactor then keeps it working by renewing it before it expires. A free Apple ID is enough.",
			fr: "Déposez le fichier d'une app sur votre ordinateur, elle arrive sur votre iPhone. Ympactor la garde ensuite active en la renouvelant avant son expiration. Un identifiant Apple gratuit suffit.",
		},
		role: {
			en: "Maintainer of this fork of Impactor by claration, which was archived.",
			fr: "Mainteneur de ce fork d'Impactor, le projet archivé de claration.",
		},
		stack: ["Rust", "iced", "macOS", "Windows", "Linux"],
		links: [
			{ url: "https://github.com/DevYatsu/ympactor/releases", label: { en: "Download", fr: "Télécharger" } },
			{ url: "https://github.com/DevYatsu/ympactor", label: same("GitHub") },
		],
		facts: [
			{ value: { en: "Half the memory", fr: "Moitié moins de mémoire" }, label: { en: "needed to prepare an app", fr: "pour préparer une app" } },
			{ value: { en: "3 systems", fr: "3 systèmes" }, label: { en: "with installers for macOS, Windows and Linux", fr: "avec un installeur pour macOS, Windows et Linux" } },
			{ value: { en: "6 releases", fr: "6 versions" }, label: { en: "in the first week", fr: "publiées la première semaine" } },
		],
	},
	{
		id: "mangaread",
		name: "MangaReader",
		does: { en: "turns scattered chapters into one library", fr: "réunit des chapitres éparpillés en une bibliothèque" },
		summary: {
			en: "A manga site you host yourself. It follows several sources, merges the copies of a title into one series, and keeps everyone's reading progress in sync.",
			fr: "Un site de lecture de mangas à héberger soi-même. Il suit plusieurs sources, fusionne les copies d'un même titre en une série et synchronise la progression de chaque lecteur.",
		},
		role: { en: "Sole developer.", fr: "Seul développeur." },
		stack: ["Rust", "Axum", "SQLite", "Astro", "Docker"],
		links: [{ url: "https://github.com/DevYatsu/mangareader", label: same("GitHub") }],
		facts: [
			{ value: { en: "One file", fr: "Un fichier" }, label: { en: "holds the whole database", fr: "contient toute la base de données" } },
			{ value: { en: "15 languages", fr: "15 langues" }, label: { en: "in the interface", fr: "dans l'interface" } },
			{ value: same("Raspberry Pi 4"), label: { en: "is enough to run it", fr: "suffit pour le faire tourner" } },
		],
	},
];

export const workById = (id: Work["id"]) => works.find((w) => w.id === id)!;

export const nextWork = (id: Work["id"]) => works[(works.findIndex((w) => w.id === id) + 1) % works.length];

/** Smaller public repositories, linked from the homepage without a case study. */
export const alsoBuilt: { name: string; url: string; text: T }[] = [
	{
		name: "v12",
		url: "https://github.com/DevYatsu/v12",
		text: {
			en: "A JavaScript engine for Rust apps: the kind of software that runs the code of web pages in a browser.",
			fr: "Un moteur JavaScript pour des apps Rust : le type de logiciel qui exécute le code des pages web dans un navigateur.",
		},
	},
	{
		name: "Winny",
		url: "https://github.com/DevYatsu/winny",
		text: {
			en: "A voice assistant for macOS. It transcribes on the device, then answers, controls the Mac or builds a small app on request.",
			fr: "Un assistant vocal pour macOS. Il transcrit sur l'appareil, puis répond, contrôle le Mac ou crée une petite app à la demande.",
		},
	},
];

/** From the CV. */
export const record: { when: T; what: T; where: T }[] = [
	{
		when: { en: "Since September 2026", fr: "Depuis septembre 2026" },
		what: { en: "Junior software engineer, Jeune Consulting", fr: "Ingénieur en informatique junior, Jeune Consulting" },
		where: {
			en: "A student-run consultancy in Neuchâtel. Web apps, websites and cloud services for small companies",
			fr: "Junior-Entreprise à Neuchâtel. Apps web, sites et services cloud pour des PME",
		},
	},
	{
		when: { en: "2024 to now", fr: "Depuis 2024" },
		what: { en: "Freelance software engineer", fr: "Développeur freelance" },
		where: {
			en: "Over 10 websites and web apps, and a mobile app for iPhone and Android",
			fr: "Plus de 10 sites et apps web, et une app mobile pour iPhone et Android",
		},
	},
	{
		when: { en: "2025 to 2027", fr: "2025 à 2027" },
		what: { en: "BSc in Software Engineering", fr: "Bachelor en ingénierie logicielle" },
		where: { en: "HE-Arc (HES-SO), Neuchâtel", fr: "HE-Arc (HES-SO), Neuchâtel" },
	},
	{
		when: { en: "August 2026", fr: "Août 2026" },
		what: { en: "IT support assistant", fr: "Assistant support informatique" },
		where: {
			en: "CPNE, Neuchâtel. Got over 100 students' laptops running for the new school year",
			fr: "CPNE, Neuchâtel. Plus de 100 élèves équipés pour la rentrée",
		},
	},
	{
		when: { en: "2024 to 2025", fr: "2024 à 2025" },
		what: { en: "Project supervisor", fr: "Superviseur de projets" },
		where: {
			en: "Junior Enterprise in Belfort, alongside the preparatory cycle at UTBM",
			fr: "Junior-Entreprise à Belfort, pendant le cycle préparatoire à l'UTBM",
		},
	},
];
