import { Github, ExternalLink } from "lucide-react";
import ProjectImage from "../Work/ProjectImage"
import Content from "../Work/Content"
export default function FeaturedProjects({ project, reverse = false }) {
  return (
<div className="relative grid md:grid-cols-12 gap-4 items-center">
  
  {reverse ? (
    <>
    
      <Content project={project} reverse={reverse} />
      <ProjectImage project={project} reverse={reverse} />
    </>
  ) : (
    <>
      <ProjectImage project={project} reverse={reverse} />
      <Content project={project} reverse={reverse} />
    </>
  )}

</div>

  );
}
