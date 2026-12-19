import { CometCard } from "@/components/ui/comet-card";
import { motion } from "framer-motion";
import { images } from "../assets";

const staggerContainer = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.2,
		},
	},
};

const AboutSection = () => {
	return (
		<section id='about' className='relative py-20 md:py-32 overflow-hidden'>
			<div className='container mx-auto px-6'>
				<motion.div
					variants={staggerContainer}
					initial='hidden'
					whileInView='visible'
					viewport={{ once: true, amount: 0.3 }}
					className='flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-20'>
					{/* --- 1. Text Section --- */}
					<motion.div
						variants={{
							hidden: { opacity: 0 },
							visible: {
								opacity: 1,
								transition: {
									staggerChildren: 0.2,
								},
							},
						}}
						className='flex-1 text-center md:text-left space-y-6'>
						<h2 className='text-3xl md:text-5xl font-bold text-white'>
							Behind the <span className='text-cyan-400'>Code</span>
						</h2>

						<p className='text-slate-300 text-lg leading-relaxed'>
							I'm <span className='text-white font-medium'>Eman Soliman</span>,
							a Full-Stack Developer and Computer Science graduate. I build web
							applications end to end:{" "}
							<span className='text-cyan-400'>React</span>,{" "}
							<span className='text-cyan-400'>Next.js</span>, and{" "}
							<span className='text-cyan-400'>TypeScript</span> on the front end
							and <span className='text-cyan-400'>NestJS</span> REST APIs on the
							back end, with complex client-side state, data fetching, and
							AI-powered features.
						</p>

						<p className='text-slate-400 text-base leading-relaxed'>
							I also care about UI/UX design, from custom theming and branding
							with <span className='text-cyan-400'>Figma</span> and code to
							accessible, polished interfaces, and I work with Generative AI
							workflows using the{" "}
							<span className='text-cyan-400'>Vercel AI SDK</span> and{" "}
							<span className='text-cyan-400'>Google Gemini</span>. I'm now
							expanding into mobile development with React Native.
						</p>

						<div className='flex justify-center md:justify-start gap-8 pt-4'>
							<div>
								<p className='text-2xl font-bold text-white'>150+</p>
								<p className='text-sm text-slate-500'>Training Hours</p>
							</div>
							<div>
								<h4 className='text-2xl font-bold text-white'>20+</h4>
								<p className='text-sm text-slate-500'>Students Mentored</p>
							</div>
						</div>
					</motion.div>

					{/* --- 2. Card Section --- */}
					<motion.div
						variants={{
							hidden: { opacity: 0 },
							visible: {
								opacity: 1,
								transition: {
									staggerChildren: 0.2,
								},
							},
						}}
						className='flex-1 flex justify-center md:justify-end w-full'>
						<CometCard>
							<button
								type='button'
								className='w-72 md:w-80 flex cursor-pointer flex-col items-stretch rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-md p-4 shadow-2xl transition-transform duration-300 hover:scale-[1.02]'
								aria-label='View About'
								style={{
									transformStyle: "preserve-3d",
									transform: "none",
									opacity: 1,
								}}>
								<div className='flex-1 overflow-hidden rounded-2xl'>
									<div className='relative aspect-3/4 w-full bg-linear-to-br from-slate-800 to-black'>
										<img
											loading='lazy'
											decoding='async'
											width='451'
											height='397'
											className='absolute inset-0 h-full w-full object-contain'
											alt='Eman Soliman profile picture'
											// src={images.logocard}
											src={images.me}
											style={{
												filter:
													"drop-shadow(0px 0px 10px rgba(34, 211, 238, 0.3))",
											}}
										/>
									</div>
								</div>

								<div className='mt-4 flex shrink-0 items-center justify-between font-mono text-white'>
									<div className='flex flex-col items-start'>
										<span className='text-sm font-bold tracking-wide'>
											Eman Soliman
										</span>
										<span className='text-[10px] text-cyan-400 uppercase tracking-widest'>
											Full-Stack Dev
										</span>
									</div>
									<div className='h-8 w-8 rounded-full bg-cyan-500/10 flex items-center justify-center border border-cyan-500/30'>
										<span className='text-xs text-cyan-400'>ES</span>
									</div>
								</div>
							</button>
						</CometCard>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
};

export default AboutSection;
