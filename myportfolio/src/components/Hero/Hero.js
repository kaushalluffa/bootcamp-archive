import React from "react";

import {
  Section,
  SectionText,
  SectionTitle,
} from "../../styles/GlobalComponents";
import Button from "../../styles/GlobalComponents/Button";
import { LeftSection } from "./HeroStyles";

const Hero = (props) => (
  <Section row nopadding>
    <LeftSection>
      <SectionTitle main center>
        Welcome To <br />
        My Personal Portfolio
      </SectionTitle>
      <SectionText>
        Motivated web developer looking for a role as web
        developer. Passionate about building first-class web
        applications. Developed multiple projects with web technologies. Relevant skills include SCSS,
        Tailwind CSS, JavaScript, Debugging, DRY Code.
      </SectionText>
      <Button
        onClick={() => (window.location = "https://github.com/kaushalluffa")}
      >
        Learn More
      </Button>
    </LeftSection>
  </Section>
);

export default Hero;
