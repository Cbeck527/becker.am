import { type WindowIconName, windowIcons } from '@/components/window-icons';

type ControlType = 'minimize' | 'maximize' | 'close' | 'restore';

export type WindowControl = {
  type: ControlType;
  disabled?: boolean;
  onClick?: () => void;
};

interface Props {
  title: string;
  children: React.ReactNode;
  buttons?: WindowControl[];
  icon?: WindowIconName;
  className?: string;
  bodyClassName?: string;
}

export default function Window({
  title,
  buttons = defaultControls,
  icon = 'executable',
  className,
  bodyClassName,
  children,
}: Props) {
  const windowClassName = `window w-full md:w-fit h-fit${className ? ` ${className}` : ''}`;
  const windowBodyClassName = `window-body${bodyClassName ? ` ${bodyClassName}` : ''}`;

  return (
    <div className={windowClassName} data-draggable-window>
      <div className="title-bar" data-window-drag-handle>
        <div className="title-bar-text">
          <img
            src={windowIcons[icon].src}
            alt=""
            aria-hidden="true"
            className="inline-block w-4 h-4 mr-1"
          />
          {title}
        </div>
        <div className="title-bar-controls">
          {buttons.map((control) => (
            <WindowButton key={control.type} control={control} />
          ))}
        </div>
      </div>
      <div className={windowBodyClassName}>{children}</div>
    </div>
  );
}

const defaultControls: WindowControl[] = [
  { type: 'minimize', disabled: true },
  { type: 'close', disabled: true },
];

const labels: Record<ControlType, string> = {
  minimize: 'Minimize',
  maximize: 'Maximize',
  close: 'Close',
  restore: 'Restore',
};

function WindowButton({ control }: { control: WindowControl }) {
  return (
    <button
      type="button"
      aria-label={labels[control.type]}
      disabled={control.disabled}
      onClick={control.onClick}
    />
  );
}
