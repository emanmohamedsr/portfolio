import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionDividerProps {
	className?: string;
}

export const SectionDivider = ({ className }: SectionDividerProps) => {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			whileInView={{ opacity: 1 }}
			viewport={{ once: true, amount: 0.5 }}
			transition={{ duration: 0.6, ease: "easeOut" }}
			aria-hidden='true'
			className={cn(
				"w-full max-w-5xl mx-auto px-6 py-4 flex items-center justify-center",
				className,
			)}>
			<div className='relative w-full flex items-center justify-center'>
				<div className='h-px w-full bg-linear-to-r from-transparent via-cyan-400/30 to-transparent' />
				<div className='absolute h-2.5 w-2.5 rotate-45 rounded-[2px] border border-cyan-400/60 bg-cyan-400/80 shadow-[0_0_12px_rgba(34,211,238,0.6)]' />
			</div>
		</motion.div>
	);
};
