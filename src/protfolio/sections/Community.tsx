import { communityExperiences } from "../data/experiences";
import { Timeline } from "@/components/ui/timeline";
import { AnimatedHeader } from "../components";

const CommunitySection = () => {
	return (
		<section
			id='community'
			className='pt-24 md:pt-32 pb-16 md:pb-24 w-full relative overflow-hidden bg-white/[0.02]'>
			<AnimatedHeader
				header='Community & Leadership'
				subtext='Volunteering, mentoring, and community activities beyond work.'
				highlight='Leadership'
			/>

			<Timeline data={communityExperiences} />
		</section>
	);
};

export default CommunitySection;
