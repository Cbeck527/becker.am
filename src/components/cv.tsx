import { useRef, useState } from 'react';
import Window from '@/components/window';
import { sections } from './cvSections';
import styles from './cv.module.css';

export default function CV() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = sections[activeIndex];
  const activeId = active.name.toLowerCase();

  const select = (index: number) => {
    setActiveIndex(index);
    tabRefs.current[index]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        select((index - 1 + sections.length) % sections.length);
        return;
      case 'ArrowRight':
        event.preventDefault();
        select((index + 1) % sections.length);
        return;
      case 'Home':
        event.preventDefault();
        select(0);
        return;
      case 'End':
        event.preventDefault();
        select(sections.length - 1);
        return;
      default:
        return;
    }
  };

  return (
    <Window
      icon="userCard"
      title="cv.exe"
      className="w-full flex flex-col"
      bodyClassName={`${styles.body} sm:min-w-100`}>
      <menu className={styles.tabList} role="tablist" aria-label="Curriculum vitae sections">
        {sections.map((section, index) => {
          const id = section.name.toLowerCase();
          const isActive = index === activeIndex;

          return (
            <li
              key={section.name}
              role="presentation"
              className={`${styles.tabItem} ${isActive ? styles.tabItemSelected : ''}`}>
              <button
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={`${id}-tab`}
                type="button"
                role="tab"
                className={`${styles.tabButton} ${isActive ? styles.tabButtonActive : ''}`}
                aria-controls={`${id}-panel`}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => onKeyDown(event, index)}>
                {section.name}
              </button>
            </li>
          );
        })}
      </menu>
      <div
        id={`${activeId}-panel`}
        className={styles.tabPanel}
        role="tabpanel"
        aria-labelledby={`${activeId}-tab`}>
        <div className={styles.tabBody}>{active.content}</div>
      </div>
    </Window>
  );
}
