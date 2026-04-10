import { type WindowIconName, windowIcons } from '@/components/window-icons';
import WindowButtonComponent, { type WindowButton } from '@/components/windowButton';

interface Props {
  title: string;
  children: React.ReactNode;
  buttons?: WindowButton[];
  icon?: WindowIconName;

  extraWindowClasses?: string;
  extraWindowBodyClasses?: string;
  uppercase?: boolean;
}

export default function Window({
  title,
  uppercase = false,
  buttons,
  icon,
  extraWindowClasses,
  extraWindowBodyClasses,
  children,
}: Props) {
  const windowTitle = uppercase ? title.toUpperCase() : title;
  const defaultButtons: WindowButton[] = [
    { type: 'minimize', disabled: true },
    { type: 'close', disabled: true },
  ];
  const windowButtons = buttons || defaultButtons;
  const windowIcon = icon || 'executable';

  let windowClasses = 'window w-full md:w-fit h-fit';
  if (extraWindowClasses) {
    windowClasses += ` ${extraWindowClasses}`;
  }
  let windowBodyClasses = 'window-body';
  if (extraWindowBodyClasses) {
    windowBodyClasses += ` ${extraWindowBodyClasses}`;
  }
  return (
    <div className={windowClasses}>
      <div className="title-bar">
        <div className="title-bar-text">
          <img
            src={windowIcons[windowIcon].src}
            alt=""
            aria-hidden="true"
            className="inline-block w-4 h-4 mr-1"
          />
          {windowTitle}
        </div>
        <div className="title-bar-controls">
          {windowButtons.map((button) => (
            <WindowButtonComponent key={button.type} button={button} />
          ))}
        </div>
      </div>
      <div className={windowBodyClasses}>{children}</div>
    </div>
  );
}
