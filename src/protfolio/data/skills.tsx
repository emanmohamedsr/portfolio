import {
	BookOpen,
	Code2,
	Layers,
	Layout,
	Server,
	Sparkles,
	Wrench,
} from "lucide-react";

export default [
	{
		category: "Languages",
		icon: <Code2 className='w-6 h-6 text-rose-400' />,
		skills: ["TypeScript", "JavaScript (ES6+)", "C++", "HTML5", "CSS3"],
	},
	{
		category: "Frontend",
		icon: <Layout className='w-6 h-6 text-cyan-400' />,
		skills: [
			"React",
			"Next.js",
			"Tailwind CSS",
			"shadcn/ui",
			"Chakra UI",
			"Framer Motion",
			"React Router DOM",
			"Leaflet",
		],
	},
	{
		category: "State & Forms",
		icon: <Layers className='w-6 h-6 text-yellow-400' />,
		skills: [
			"Zustand",
			"TanStack Query",
			"Redux Toolkit",
			"React Hook Form",
			"dnd-kit",
			"Context API",
		],
	},
	{
		category: "Backend",
		icon: <Server className='w-6 h-6 text-emerald-400' />,
		skills: [
			"Node.js",
			"NestJS",
			"RESTful APIs",
			"Prisma",
			"JWT",
			"OAuth",
			"GitHub API",
		],
	},
	{
		category: "UI/UX & AI",
		icon: <Sparkles className='w-6 h-6 text-purple-400' />,
		skills: ["Figma", "Vercel AI SDK", "Google Gemini"],
	},
	{
		category: "Tools & Testing",
		icon: <Wrench className='w-6 h-6 text-yellow-400' />,
		skills: [
			"Git",
			"GitHub",
			"Postman",
			"Vite",
			"Vitest",
			"Claude Code",
			"GitHub Copilot",
			"Antigravity",
			"Strapi CMS",
			"ESLint",
			"pnpm",
		],
	},
	{
		category: "Fundamentals",
		icon: <BookOpen className='w-6 h-6 text-blue-400' />,
		skills: ["OOP", "Data Structures", "Algorithms"],
	},
];
