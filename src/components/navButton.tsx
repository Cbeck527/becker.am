interface Props {
  text: string;
  link?: string;
  disabled?: boolean;
}
export default function NavButton({
  text,
  link = "",
  disabled = false,
}: Props) {
  const button = (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        window.location.href = link;
      }}
    >
      <div className="p-2 md:p-1">{text}</div>
    </button>
  );
  return button;
}
