'use client';

import { useRef, useState } from 'react';
import Window from '@/components/window';
import styles from '../styles.module.css';

type TabName = 'Experience' | 'Skills' | 'Education' | 'Certifications';

const tabs: TabName[] = ['Experience', 'Skills', 'Education', 'Certifications'];

const getTabId = (tabName: TabName) => `${tabName.toLowerCase()}-tab`;

const getPanelId = (tabName: TabName) => `${tabName.toLowerCase()}-panel`;

export default function CV() {
  const [activeTab, setActiveTab] = useState<TabName>('Experience');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const tabContent: Record<TabName, React.ReactNode> = {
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
        <li>
          Warby Parker
          <ul>
            <li>
              Infrastructure Engineer
              <br />
              July 2013 - January 2018
            </li>
          </ul>
        </li>
      </ul>
    ),
    Skills: (
      <ul className="tree-view">
        <li>
          Platforms
          <ul>
            <li>AWS</li>
            <li>
              Kubernetes
              <ul>
                <li>EKS</li>
              </ul>
            </li>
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

  const focusTab = (index: number) => {
    const nextTab = tabs[index];
    setActiveTab(nextTab);
    tabRefs.current[index]?.focus();
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, tabIndex: number) => {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        focusTab((tabIndex - 1 + tabs.length) % tabs.length);
        break;
      case 'ArrowRight':
        event.preventDefault();
        focusTab((tabIndex + 1) % tabs.length);
        break;
      case 'Home':
        event.preventDefault();
        focusTab(0);
        break;
      case 'End':
        event.preventDefault();
        focusTab(tabs.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <Window
      icon="userCard"
      title="cv.exe"
      extraWindowClasses="w-full"
      extraWindowBodyClasses="sm:min-w-100">
      <div className={styles.tabList} role="tablist" aria-label="Curriculum vitae sections">
        {tabs.map((tabName, index) => (
          <div
            key={tabName}
            className={`${styles.tabItem} ${activeTab === tabName ? styles.tabItemSelected : ''}`}>
            <button
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={getTabId(tabName)}
              type="button"
              role="tab"
              className={`${styles.tabButton} ${activeTab === tabName ? styles.tabButtonActive : ''}`}
              aria-controls={getPanelId(tabName)}
              aria-selected={activeTab === tabName}
              tabIndex={activeTab === tabName ? 0 : -1}
              onClick={() => setActiveTab(tabName)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}>
              {tabName}
            </button>
          </div>
        ))}
      </div>
      <div
        id={getPanelId(activeTab)}
        className={`window ${styles.tabPanel}`}
        role="tabpanel"
        aria-labelledby={getTabId(activeTab)}>
        <div className="window-body">{tabContent[activeTab]}</div>
      </div>
    </Window>
  );
}
