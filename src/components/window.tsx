const defaultUppercase = false;

interface Props {
  title: string;
  children: React.ReactNode;

  extraWindowClasses?: string;
  extraWindowBodyClasses?: string;
  uppercase?: boolean;
}

export default function Window({
  title,
  uppercase = defaultUppercase,
  extraWindowClasses,
  extraWindowBodyClasses,
  children,
}: Props) {
  if (uppercase) {
    title = title.toUpperCase();
  }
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
        <div className="title-bar-text">{title}</div>
        <div className="title-bar-controls">
          <button type="button" aria-label="Minimize"></button>
          <button type="button" aria-label="Maximize"></button>
          <button type="button" aria-label="Close"></button>
        </div>
      </div>
      <div className={windowBodyClasses}>{children}</div>
    </div>
  );
}
