import { useParams } from 'react-router-dom';
import { getProjectBySlug, getAdjacentProjects } from '../data/projects.js';
import ProjectDetailsLayout from '../components/projects/ProjectDetailsLayout.jsx';
import NotFound from './NotFound.jsx';

export default function ProjectDetailsPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <NotFound
        code="404"
        title="Project Not Found"
        description="The project you're looking for doesn't exist or may have moved."
      />
    );
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <ProjectDetailsLayout project={project} previous={previous} next={next} />
  );
}
