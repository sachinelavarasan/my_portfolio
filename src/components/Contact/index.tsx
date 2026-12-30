import { AiFillGithub, AiFillLinkedin, AiOutlineMail } from "react-icons/ai";
import {
  NodeBar,
  OutlineButton,
  PrimaryButton,
  Section,
  SectionTitle,
} from "../../styles/GlobalComponents";
import {
  ContactButtons,
  ContactNode,
  ContactTagline,
  ContactWrapper,
} from "./elements";
import { profile } from "../../constants/constants";

export const Contact = () => {
  return (
    <Section id="contact">
      <ContactNode data-node data-port="0.5" $width="80%" $left="10%">
      <NodeBar>200 OK</NodeBar>
      <SectionTitle>Let&apos;s work together</SectionTitle>

      <ContactWrapper>
        <ContactTagline>
          Happy to connect with fellow developers and talk about backend
          architecture, NestJS, and building SaaS products. Feel free to reach
          out through any of the platforms below.
        </ContactTagline>

        <ContactButtons>

          <PrimaryButton
            id="contact-email"
            href={`mailto:${profile.email}`}
          >
            <AiOutlineMail size="1.25rem" aria-hidden="true" />
            Email me
          </PrimaryButton>

          <OutlineButton
            id="contact-linkedin"
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <AiFillLinkedin size="1.25rem" aria-hidden="true" />
            LinkedIn
          </OutlineButton>

          <OutlineButton
            id="contact-github"
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <AiFillGithub size="1.25rem" aria-hidden="true" />
            GitHub
          </OutlineButton>
        </ContactButtons>
      </ContactWrapper>
      </ContactNode>
    </Section>
  );
};
