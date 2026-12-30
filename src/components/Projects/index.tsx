import { projects } from "../../constants/constants";
import { ProjectCard } from "./components/ProjectCard";
import {
  Node,
  Section,
  SectionTitle,
  Trunk,
  TrunkColumn,
  TrunkItem,
} from "../../styles/GlobalComponents";

const SPLIT = 0.54;

// Even projects go in the left column, odd ones in the right, with the wire between them.
export const Projects = () => {
  return (
    <Section id="projects">
      <Node as="header" data-node data-port="0.5" $width="fit-content" $left="38%">
        <SectionTitle>Projects</SectionTitle>
      </Node>

      <Trunk data-node data-port={SPLIT} $split={SPLIT}>
        {[0, 1].map((column) => (
          <TrunkColumn key={column}>
            {projects.map((project, i) =>
              i % 2 === column ? (
                <TrunkItem key={project.id} $order={i} data-stop>
                  <ProjectCard project={project} />
                </TrunkItem>
              ) : null
            )}
          </TrunkColumn>
        ))}
      </Trunk>
    </Section>
  );
};
