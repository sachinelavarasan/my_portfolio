import { FiArrowUpRight } from "react-icons/fi";

import { certifications } from "../../constants/constants";
import { Node, NodeBar } from "../../styles/GlobalComponents";
import { CertificationsList, CertificationRow, Issuer, Title } from "./elements";

// Rendered at the end of the Achievements section as a compact list.
export const Certifications = () => {
  return (
    <Node
      as="section"
      id="certifications"
      aria-labelledby="certifications-heading"
      data-node
      data-port="0.4"
      $width="66%"
      style={{ marginTop: "calc(var(--wire-gap) * 0.6)" }}
    >
      <NodeBar as="h3" id="certifications-heading">Certifications</NodeBar>

      <CertificationsList>
        {certifications.map((cert) => (
          <CertificationRow
            key={cert.id}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            title={cert.description}
          >
            <Title>{cert.title}</Title>
            <Issuer>
              {cert.issuer}
              {cert.date && `, ${cert.date}`}
            </Issuer>
            <FiArrowUpRight aria-hidden="true" />
          </CertificationRow>
        ))}
      </CertificationsList>
    </Node>
  );
};
