import ProjectHero from './ProjectHero.jsx';
import ProjectOverview from './ProjectOverview.jsx';
import ProjectFeatures from './ProjectFeatures.jsx';
import TechStack from './TechStack.jsx';
import ProjectTechnicalImplementation from './ProjectTechnicalImplementation.jsx';
import ProjectChallenges from './ProjectChallenges.jsx';
import ProjectGallery from './ProjectGallery.jsx';
import ProjectNavigation from './ProjectNavigation.jsx';

export default function ProjectDetailsLayout({ project, previous, next }) {
  return (
    <>
      <ProjectHero project={project} />
      <ProjectOverview overview={project.overview} />
      <ProjectFeatures features={project.features} />
      <TechStack groups={project.techStack} />
      <ProjectTechnicalImplementation implementation={project.implementation} />
      <ProjectChallenges challenges={project.challenges} />
      <ProjectGallery project={project} screenshots={project.gallery} />
      <ProjectNavigation project={project} previous={previous} next={next} />
    </>
  );
}
