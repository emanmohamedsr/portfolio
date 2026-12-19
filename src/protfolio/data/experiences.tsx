import { images } from "../assets";
import ExperienceCard from "../components/ExperienceCard";

export const professionalExperiences = [
	// 1. ElWarsha Experience
	{
		title: "Oct 2026 - Present",
		content: (
			<ExperienceCard
				role='Engineering Trainee, Full-Stack Program'
				company='ElWarsha, Cohort 01'
				companyUrl='https://www.linkedin.com/company/elwarsha-workshop'
				date='Oct 2026 - Present · 3 mos'
				location='Netherlands (Remote)'
				type='Training Program'
				logo={images.elwarsha}
				description={[
					"Contributed as a full-stack engineer to real products through weekly end-to-end tasks, submitted as pull requests and reviewed by senior engineers; now working in teams on new projects.",
					"Built a GitHub pull request tracking service in NestJS that reconciles student submissions with PRs through the GitHub API, using regex title matching and syncing states (draft, in_review, merged).",
					"Designed REST endpoints with NestJS DTOs and ValidationPipe, with structured error handling for invalid input.",
					"Developed React/TypeScript UI features (multi-step application form, task filtering, label picker) and wrote Vitest unit tests that mock HTTP calls by stubbing fetch.",
					"Took part in weekly progress check-ins and mock technical interviews covering JavaScript, React, NestJS, and Git.",
				]}
				skills={[
					"NestJS",
					"React",
					"TypeScript",
					"REST APIs",
					"GitHub API",
					"Vitest",
				]}
			/>
		),
	},
	// 2. ITI Experience
	{
		title: "Jul 2024 - Sep 2024",
		content: (
			<ExperienceCard
				role='Front-End Developer Intern'
				company='Information Technology Institute (ITI)'
				date='Jul 2024 - Sep 2024 · 3 mos'
				location='El Mansoura, Egypt'
				type='Internship'
				logo={images.iti}
				description={[
					"Completed 150 hours of hands-on frontend training in React hooks, component lifecycles, and API integration.",
					"Delivered 10+ practical tasks and a full-stack graduation project meeting strict industry-standard UI/UX requirements and deadlines.",
				]}
				skills={["React", "Hooks", "API Integration", "UI/UX"]}
				certificateUrl='https://drive.google.com/file/d/1OPQnPg7RaLkpcu6m_YTQguo3RAncQT8s/view'
			/>
		),
	},
];

export const communityExperiences = [
	// 1. GDG Experience
	{
		title: "Dec 2024 - Sep 2025",
		content: (
			<ExperienceCard
				role='Front-End Developer, Core Team Member'
				company='GDG On-Campus Zagazig'
				date='Dec 2024 - Sep 2025. 10 mos'
				location='Zagazig, Egypt'
				type='Volunteering (Hybrid)'
				logo={images.gdg}
				description={[
					"Mentored 20+ students on modern web development practices, focusing on frontend fundamentals, resulting in an accelerated learning curve and the successful deployment of multiple student projects.",
					"Organized and led 5+ technical workshops and events to strengthen the local developer community's frontend engineering skills.",
					"Shipped community web solutions with the core team, working through weekly code reviews and pair-programming sessions to keep quality consistent across tasks.",
				]}
				skills={["Mentoring", "Cross-functional Collaboration", "Event Planning"]}
				certificateUrl='https://drive.google.com/file/d/12YFLNJdjH5WxXFLVSMjXINaiQGSHDdaL/view'
			/>
		),
	},
	// 2. ICPC Experience
	{
		title: "Feb 2025 - Apr 2025",
		content: (
			<ExperienceCard
				role='Competitive Programming Trainee'
				company='ICPC'
				date='Feb 2025 - Apr 2025. 3 mos'
				location='Zagazig, Egypt'
				type='Training'
				logo={images.icpc}
				description={[
					"Ranked Top 10 trainee (2,321 points) by solving 139 algorithmic challenges in C++, applying advanced Data Structures and Algorithms to optimize time and space complexity.",
				]}
				skills={["C++", "Algorithms", "Data Structures", "Problem Solving"]}
				certificateUrl='https://icpczagazig.org/certificate/67f0ab5418de8fbbff95f070'
			/>
		),
	},
];

export default professionalExperiences;
