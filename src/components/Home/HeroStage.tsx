"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import Image from "next/image";

import { profile } from "../../constants/constants";
import { prefersReducedMotion } from "../../lib/motion";
import profilePhoto from "../../../public/profile-photo.png";
import { NodeBar } from "../../styles/GlobalComponents";
import {
  Frame,
  Headline,
  Hero,
  HeroNode,
  IntroBody,
  Side,
  SideNode,
  Stage,
  Surfaces,
} from "./elements";

const FIRST_CHANGE_MS = 2400;
const CHANGE_MS = 2400;

// Text in the strip along the top of the frame. The phone has none.
const STRIP: Record<string, ReactNode> = {
  API: <><b>GET</b> /photo <i>200 OK</i></>,
  Web: <><span className="dots" /><span className="address">elavarasandev.netlify.app</span></>,
  Desktop: <>Elavarasan <span className="controls"><u /><u /><u /></span></>,
};

// First screen: the headline and the frame around the photo show one kind of app at a time. It
// runs through all of them once and stops; picking one stops it too, and so does reduced motion.
export const HeroStage = ({ children, terminal }: { children: ReactNode; terminal: ReactNode }) => {
  const { builds, headline } = profile;
  const [current, setCurrent] = useState(0);
  const timer = useRef(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let step = 0;
    const next = () => {
      step++;
      setCurrent(step % builds.length);
      if (step < builds.length) timer.current = window.setTimeout(next, CHANGE_MS);
    };
    timer.current = window.setTimeout(next, FIRST_CHANGE_MS);
    return () => window.clearTimeout(timer.current);
  }, [builds.length]);

  const pick = (index: number) => {
    window.clearTimeout(timer.current);
    setCurrent(index);
  };

  const { label, headline: word } = builds[current];

  return (
    // the whole block is the node, so the wire leaves below the side tiles
    <Hero data-node data-port="0.19">
      <HeroNode data-stop>
        <NodeBar>{profile.name}</NodeBar>
        <IntroBody>
          <Surfaces role="group" aria-label="What I build">
            {builds.map((build, i) => (
              <button key={build.label} type="button" aria-pressed={i === current} onClick={() => pick(i)}>
                {build.label}
              </button>
            ))}
          </Surfaces>
          <Headline>
            <span><span>{headline.start} </span></span>
            <span className="word"><span key={word}>{word} </span></span>
            <span><span>{headline.end}</span></span>
          </Headline>
          {children}
        </IntroBody>
      </HeroNode>

      <Side>
        <SideNode data-stop>
          <Stage>
            <Frame data-surface={label}>
              <div className="strip" aria-hidden="true">{STRIP[label]}</div>
              <div className="photo">
                <Image
                  src={profilePhoto}
                  alt={`Photo of ${profile.name}`}
                  width={400}
                  height={400}
                  sizes="(max-width: 1024px) 70vw, 560px"
                  priority
                />
              </div>
            </Frame>
          </Stage>
        </SideNode>
        <SideNode data-stop>{terminal}</SideNode>
      </Side>
    </Hero>
  );
};
