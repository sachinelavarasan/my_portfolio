import { SkillGrid } from "./elements";

import {
  Node,
  NodeBar,
  Section,
  SectionTitle,
  Trunk,
  TrunkColumn,
  TrunkItem,
} from "../../styles/GlobalComponents";
import { skillGroups } from "../../constants/constants";
import { SkillCard } from "./components/SkillCard";

export const TechStack = () => {
  return (
    <Section id="tech">
      <Node as="header" data-node data-port="0.5" $width="fit-content" $left="8%">
        <SectionTitle>Tech Stack</SectionTitle>
      </Node>

      <Trunk data-node data-port="0.5" $split={0.5}>
        {[0, 1].map((column) => (
          <TrunkColumn key={column}>
            {skillGroups.map((group, i) =>
              i % 2 === column ? (
                <TrunkItem key={group.category} $order={i} data-stop>
                  <Node>
                    <NodeBar as="h3">{group.category}</NodeBar>
                    <SkillGrid>
                      {group.skills.map((skill) => (
                        <SkillCard key={skill.name} name={skill.name} url={skill.image} tone={skill.tone} />
                      ))}
                    </SkillGrid>
                  </Node>
                </TrunkItem>
              ) : null
            )}
          </TrunkColumn>
        ))}
      </Trunk>
    </Section>
  );
};
