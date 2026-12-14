import { Layers, ShoppingBag, Code, Layout, Gamepad2 } from "lucide-react";
import { images } from "../assets";

export default [
	{
		title: "SprintifAI",
		subtitle: "AI-Powered Productivity Workspace",
		description:
			"A unified AI workspace integrating email, video conferencing, document search, and smart scheduling.",
		longDescription:
			"Collaborated in a cross-functional team to build a unified AI workspace integrating email, video conferencing, document search, and smart scheduling. Architected the Calendar module from scratch, implementing bidirectional Google Calendar sync, drag-and-drop scheduling, and full Arabic RTL support. Built complex event forms (React Hook Form, Zod) and managed real-time reminders and optimistic UI updates using Zustand and TanStack Query.",
		src: images.sprintifai,
		width: 1906,
		height: 939,
		icon: <Layout className='text-purple-400' size={24} />,
		repoUrl: "https://github.com/XCloud69",
		demoUrl: "https://x-cloud-frontend-2wj3.vercel.app/",
		stack: [
			"React 19",
			"TypeScript",
			"Zustand",
			"TanStack Query",
			"React Hook Form",
			"Zod",
		],
	},
	{
		title: "Axon",
		subtitle: "AI-Powered ERP Dashboard",
		description:
			"A scalable, modular ERP dashboard integrating AI decision-making.",
		longDescription:
			"Solo-architected and designed the entire ERP platform from scratch — including custom UI/UX, theming, and branding — utilizing a scalable feature-based structure with React and shadcn/ui. Integrated Google Gemini via Vercel AI SDK, implementing a custom backend pipeline to deliver 'EVE', a real-time streaming AI assistant. Engineered advanced data modules, including a fully interactive dnd-kit Kanban board and a Leaflet geospatial map, optimizing global state and caching with Zustand and TanStack Query. Kept the interface responsive and keyboard-accessible across desktop and mobile, using semantic HTML and ARIA roles for the drag-and-drop and streaming-chat interactions.",
		src: images.axon,
		width: 600,
		height: 449,
		icon: <Layers className='text-cyan-400' size={24} />,
		repoUrl: "https://github.com/emanmohamedsr/axon-dashboard",
		demoUrl: "https://axon-dashboard-wpvz.vercel.app/",
		stack: [
			"React",
			"TypeScript",
			"shadcn/ui",
			"Vercel AI SDK",
			"Zustand",
			"TanStack Query",
			"dnd-kit",
			"Leaflet",
		],
	},
	{
		title: "Game Hub",
		subtitle: "Video Game Discovery App",
		description:
			"A fast, responsive game discovery app with infinite scroll, URL-based filters and live search, built with Next.js.",
		longDescription:
			"A responsive game discovery app built with Next.js and TypeScript, powered by the RAWG API. The API key stays private: all requests go through Next.js route handlers that act as a thin proxy, whitelisting query params and filtering content, while the game details page is a Server Component with dynamic SEO metadata. Features include infinite scrolling, genre, platform and sort filters stored in the URL (shareable and back-button friendly), a debounced search dialog with live suggestions, a details page with trailer and screenshots, dark and light mode, and a responsive layout with a collapsible sidebar.",
		src: images.gamehub,
		width: 1892,
		height: 930,
		icon: <Gamepad2 className='text-yellow-400' size={24} />,
		repoUrl: "https://github.com/emanmohamedsr/gamehub",
		demoUrl: "https://gamehub-nextjs-v0.vercel.app",
		stack: [
			"Next.js (App Router)",
			"React 19",
			"TypeScript",
			"Tailwind CSS",
			"shadcn/ui",
			"TanStack Query",
		],
	},
	{
		title: "Ma7al",
		subtitle: "Full Stack E-commerce",
		description:
			"A robust platform featuring secure JWT & Google OAuth authentication.",
		longDescription:
			"Spearheaded the end-to-end development of a custom e-commerce solution, establishing the visual identity and seamlessly connecting a React/TypeScript interface with a Strapi backend. Engineered a comprehensive authentication flow (JWT, Email, Google OAuth) with strict client-side validation using React Hook Form and Yup. Managed complex global state and API caching using Redux Toolkit and RTK Query, ensuring seamless cart persistence, advanced filtering, and secure protected routes. Verified responsive layouts across mobile, tablet, and desktop viewports to ensure a seamless cross-device user experience.",
		src: images.ma7al,
		width: 600,
		height: 454,
		icon: <ShoppingBag className='text-purple-400' size={24} />,
		repoUrl: "https://github.com/emanmohamedsr/full-stack-ecommerce",
		demoUrl: "https://full-stack-ecommerce-neon.vercel.app/",
		stack: [
			"React",
			"TypeScript",
			"Redux Toolkit",
			"RTK Query",
			"Strapi",
			"Chakra UI",
			"React Hook Form",
			"JWT",
		],
	},
	{
		title: "VSCode Clone",
		subtitle: "High-Fidelity Web IDE",
		description:
			"Replicates core functionality including file exploration and syntax highlighting.",
		longDescription:
			"Built with React and Vite. Replicates core functionality including file exploration, syntax highlighting, and the command palette. Focuses on performance and complex UI component architecture.",
		src: images.vscode,
		width: 600,
		height: 445,
		icon: <Code className='text-blue-400' size={24} />,
		repoUrl: "https://github.com/emanmohamedsr/vscode",
		demoUrl: "https://vscode-ashen.vercel.app/",
		stack: [
			"React",
			"TypeScript",
			"Vite",
			"Tailwind CSS",
			"React Resize Panel",
			"React Syntax Highlighter",
		],
	},
	{
		title: "Productivity Dash",
		subtitle: "Personal Task Tracker",
		description:
			"A clean interface for tracking projects and team collaboration.",
		longDescription:
			"Features a responsive sidebar layout, progress bars, and reminders. Built with semantic HTML5 and modern CSS layouts, without external frameworks.",
		src: images.htmlDashboard,
		width: 600,
		height: 395,
		icon: <Layout className='text-green-400' size={24} />,
		repoUrl: "https://github.com/emanmohamedsr/Dashboard",
		demoUrl: "https://emanmohamedsr.github.io/Dashboard/",
		stack: ["HTML5", "CSS3", "Responsive Design", "Grid/Flexbox"],
	},
];
