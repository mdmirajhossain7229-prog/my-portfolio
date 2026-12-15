import { lazy, Suspense } from "react";

import Hero from "../components/front-end/Hero";

const About = lazy(() => import("../components/front-end/About"));
const Contact = lazy(() => import("../components/front-end/Contact"));
const Education = lazy(() => import("../components/front-end/Education"));
const Experience = lazy(() => import("../components/front-end/Experience"));
const Projects = lazy(() => import("../components/front-end/Projects"));
const Skills = lazy(() => import("../components/front-end/Skills"));

export default function Home() {
  return (
    <main>
      <Hero />

      <Suspense fallback={null}>
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Contact />
      </Suspense>
    </main>
  );
}