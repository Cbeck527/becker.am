// biome-ignore-all lint/a11y/noNoninteractiveElementToInteractiveRole: required by 98.css
// biome-ignore-all lint/a11y/useFocusableInteractive:  required by 98.css
// biome-ignore-all lint/a11y/useValidAnchor:  required by 98.css
import { useState } from "react";
import Image from "next/image";
import CBWA from "./cbwa.png";
import Window from "@/components/window";
import styles from "@/styles/styles.module.css";

export default function About() {
  const [activeTab, setActiveTab] = useState("Experience");

  const tabContent = {
    Experience: (
      <ul className="tree-view">
        <li>
          Ro
          <ul>
            <li>
              Infrastructure Engineer, Staff I
              <br />
              March 2023 - Present
            </li>
          </ul>
        </li>
        <li>
          Density
          <ul>
            <li>
              Staff Infrastructure Engineer
              <br />
              March 2021 - March 2023
            </li>
          </ul>
        </li>
        <li>
          Betterment
          <ul>
            <li>
              Team Lead, Site Reliability Engineering
              <br />
              April 2020 - March 2021
            </li>
            <li>
              Senior Site Reliability Engineer
              <br />
              January 2018 - April 2020
            </li>
          </ul>
        </li>
        <li>Warby Parker</li>
        <ul>
          <li>
            Infrastructure Engineer
            <br />
            July 2013 - January 2018
          </li>
        </ul>
      </ul>
    ),
    Skills: (
      <ul className="tree-view">
        <li>
          Platforms
          <ul>
            <li>AWS</li>
            <li>Kubernetes</li>
            <ul>
              <li>EKS</li>
            </ul>
            <li>Docker</li>
            <li>ECS</li>
            <li>
              Networking
              <ul>
                <li>Cilium</li>
                <li>Calico</li>
              </ul>
            </li>
            <li>Postgres</li>
          </ul>
        </li>
        <li>
          Linux
          <ul>
            <li>Ubuntu</li>
            <li>Amazon Linux (AL2023, AL2)</li>
            <li>CentOS</li>
            <li>Flatcar</li>
            <li>systemd</li>
            <li>Bash</li>
            <li>Make</li>
          </ul>
        </li>
        <li>
          DevOps
          <ul>
            <li>Git, Github Actions, CircleCI</li>
            <li>Terraform, Pulumi</li>
            <li>ChatOps/Slack APIs</li>
          </ul>
        </li>
        <li>
          Observability
          <ul>
            <li>Datadog</li>
            <li>Vector</li>
            <li>Grafana</li>
            <li>OpenTelemetry</li>
          </ul>
        </li>
        <li>
          Languages
          <ul>
            <li>Golang</li>
            <li>Python</li>
            <li>Rust</li>
            <li>Jenkinsfile (Groovy)</li>
            <li>Javascript/TypeScript</li>
          </ul>
        </li>
      </ul>
    ),
    Education: (
      <ul className="tree-view">
        <li>
          Syracuse University
          <ul>
            <li>
              B.S., Information Management & Technology
              <br />
              2009 - 2013
            </li>
          </ul>
        </li>
        <li>
          Additional Studies
          <ul>
            <li>
              Syracuse University Study Abroad
              <br />
              Fall Semester, 2011
            </li>
          </ul>
        </li>
      </ul>
    ),
    Certifications: (
      <ul className="tree-view">
        <li>
          Amazon Web Services
          <ul>
            <li>Solutions Architect— Associate</li>
            <li>SysOps Administrator— Associate</li>
          </ul>
        </li>
      </ul>
    ),
  };

  const handleTabClick = (tabName: string) => {
    setActiveTab(tabName);
  };
  return (
    <>
      <Window title="cv.exe" extraWindowClasses="md:min-w-150">
        <menu role="tablist">
          <li role="tab" aria-selected={activeTab === "Experience"}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleTabClick("Experience");
              }}
            >
              Experience
            </a>
          </li>
          <li role="tab" aria-selected={activeTab === "Skills"}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleTabClick("Skills");
              }}
            >
              Skills
            </a>
          </li>
          <li role="tab" aria-selected={activeTab === "Education"}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleTabClick("Education");
              }}
            >
              Education
            </a>
          </li>
          <li role="tab" aria-selected={activeTab === "Certifications"}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleTabClick("Certifications");
              }}
            >
              Certifications
            </a>
          </li>
        </menu>
        <div className="window" role="tabpanel">
          <div className="window-body">
            {tabContent[activeTab as keyof typeof tabContent]}
          </div>
        </div>
      </Window>
      <div className="grid grid-rows-auto content-start w-full gap-1 md:max-w-200 md:gap-6">
        <Window title="bio.exe">
          <div className={styles.notepad}>
            <p className="pb-2 text-sm/4">Hey There—</p>
            <p className="pb-2 text-sm/4">
              I&apos;m currently a Staff Infrastructure Engineer at{" "}
              <a href="https://ro.co">Ro</a>.
            </p>
            <p className="pb-2 text-sm/4">
              After finishing my undergraduate degree at Syracuse University in
              2013 I moved to New York City to start my career in technology.
            </p>
            <p className="pb-2 text-sm/4">
              Currently I&apos;m a member of a small team that manages the
              development infrastructure, cloud instances, and dev tooling at
              Ro.
            </p>
            <p className="text-sm/4">
              In my personal time, I like to take photos, build silly and
              profane apps, and give talks at local meetups. I enjoy working on
              passionate teams and breathing life into wacky ideas. I love to
              combine technical and creative minds to see what can be built.
            </p>
          </div>
        </Window>
        <Window
          title="chris_becker.gif"
          extraWindowClasses="hidden md:block md:max-w-100"
        >
          <Image src={CBWA} alt="1998-style word art that says Chris Becker" />
        </Window>
      </div>
    </>
  );
}
