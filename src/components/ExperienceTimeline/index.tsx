import { Body, Company, List, Role } from "./elements";
import { experiences } from "../../constants/constants";
import { Node, NodeBar, Section, SectionTitle } from "../../styles/GlobalComponents";

// Each job starts further right, so the wire steps down through them.
const STEP = 15;

export const Experience = () => {
  return (
    <Section id="experience">
      <Node as="header" data-node data-port="0.3" $width="fit-content">
        <SectionTitle>Experience</SectionTitle>
      </Node>

      {experiences.map((exp, i) => (
        <Node
          as="article"
          key={`${exp.company}-${exp.period}`}
          data-node
          data-port={i % 2 ? "0.75" : "0.25"}
          $width="70%"
          $left={`${i * STEP}%`}
          style={{ marginTop: "calc(var(--wire-gap) * 0.6)" }}
        >
          <NodeBar>{exp.period}</NodeBar>
          <Body>
            <div>
              <Role>{exp.title}</Role>
              <Company>
                {exp.company}
                <br />
                {exp.location}
              </Company>
            </div>
            <List>
              {exp.description.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </List>
          </Body>
        </Node>
      ))}
    </Section>
  );
};

export default Experience;
