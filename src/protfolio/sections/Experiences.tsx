import { professionalExperiences } from "../data/experiences";
import { Timeline } from "@/components/ui/timeline";
import { AnimatedHeader } from "../components";

const ExperiencesSection = () => {
	return (
		<section
			id='experience'
			className='pt-32 md:pt-40 pb-12 md:pb-16 w-full relative overflow-hidden bg-black/20'>
			<AnimatedHeader
				header='My Experience'
				subtext='A timeline of my professional experience and internships.'
				highlight='Experience'
			/>

			<Timeline data={professionalExperiences} />
		</section>
	);
};

export default ExperiencesSection;
