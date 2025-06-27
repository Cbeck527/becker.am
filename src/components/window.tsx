import WindowButtonComponent, {
  type WindowButton,
} from "@/components/windowButton";

interface Props {
  title: string;
  children: React.ReactNode;
  buttons?: WindowButton[];

  extraWindowClasses?: string;
  extraWindowBodyClasses?: string;
  uppercase?: boolean;
}

export default function Window({
  title,
  uppercase = false,
  buttons,
  extraWindowClasses,
  extraWindowBodyClasses,
  children,
}: Props) {
  const windowTitle = uppercase ? title.toUpperCase() : title;
  const defaultButtons: WindowButton[] = [
    { type: "minimize" },
    { type: "maximize", disabled: true },
    { type: "close", disabled: true },
  ];
  const windowButtons = buttons || defaultButtons;

  let windowClasses = "window w-full md:w-fit h-fit";
  if (extraWindowClasses) {
    windowClasses += ` ${extraWindowClasses}`;
  }
  let windowBodyClasses = "window-body";
  if (extraWindowBodyClasses) {
    windowBodyClasses += ` ${extraWindowBodyClasses}`;
  }
  return (
    <div className={windowClasses}>
      <div className="title-bar">
        <div className="title-bar-text">{windowTitle}</div>
        <div className="title-bar-controls">
          {windowButtons.map((button, index) => (
            <WindowButtonComponent
              key={`${button.type}-${index}`}
              button={button}
              index={index}
            />
          ))}
        </div>
      </div>
      <div className={windowBodyClasses}>{children}</div>
    </div>
  );
}
