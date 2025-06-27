export type WindowButtonType =
  | "minimize"
  | "maximize"
  | "close"
  | "help"
  | "restore";

export type WindowButton = {
  type: WindowButtonType;
  disabled?: boolean;
  onClick?: () => void;
};

interface WindowButtonProps {
  button: WindowButton;
  index: number;
}

const getAriaLabel = (type: WindowButtonType): string => {
  switch (type) {
    case "minimize":
      return "Minimize";
    case "maximize":
      return "Maximize";
    case "close":
      return "Close";
    case "help":
      return "Help";
    case "restore":
      return "Restore";
    default:
      return "";
  }
};

export default function WindowButton({ button, index }: WindowButtonProps) {
  return (
    <button
      key={`${button.type}-${index}`}
      type="button"
      aria-label={getAriaLabel(button.type)}
      disabled={button.disabled}
      onClick={button.onClick}
    />
  );
}
