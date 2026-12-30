import { FiArrowUpRight, FiDownload } from "react-icons/fi";

import {
  AboutText,
  Facts,
  HeroButtons,
  StatCell,
  Stats,
  Tagline,
  Visitor,
} from "./elements";
import { HeroStage } from "./HeroStage";
import { TerminalTile } from "./TerminalTile";
import { heroHighlights, profile } from "../../constants/constants";
import {
  Node,
  NodeBar,
  OutlineButton,
  PrimaryButton,
  Section,
  SectionTitle,
} from "../../styles/GlobalComponents";

export const Home = () => {
  return (
    <>
      <Visitor data-node data-port="0.5">
        You <span>GET /</span>
      </Visitor>

      <HeroStage terminal={<TerminalTile />}>
        <Tagline>{profile.tagline}</Tagline>

        <HeroButtons>
          <PrimaryButton href="#projects">View projects</PrimaryButton>
          <OutlineButton href={profile.resume} download target="_blank" rel="noopener noreferrer">
            <FiDownload aria-hidden="true" />
            Resume
          </OutlineButton>
          <OutlineButton href="#contact">Contact</OutlineButton>
        </HeroButtons>
      </HeroStage>

      <Stats data-node data-port="0.5">
        {heroHighlights.map(({ value, label, href }) => (
          <StatCell
            key={label}
            data-stop
            {...(href && { as: "a", href, target: "_blank", rel: "noopener noreferrer" })}
          >
            <strong>
              {value}
              {href && <FiArrowUpRight aria-hidden="true" />}
            </strong>
            <span>{label}</span>
          </StatCell>
        ))}
      </Stats>

      <Section id="about">
        <Node data-node data-port="0.6" $width="74%" $left="26%">
          <NodeBar>GET /profile</NodeBar>
          <SectionTitle>About</SectionTitle>
          <AboutText>{profile.about}</AboutText>
          <Facts $columns={4}>
            {profile.builds.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </Facts>
          <Facts $columns={3}>
            {profile.facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </Facts>
        </Node>
      </Section>
    </>
  );
};
