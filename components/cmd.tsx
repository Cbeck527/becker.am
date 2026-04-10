import Window from '@/components/window';
import styles from './styles.module.css';

const defaultTitle = 'MS-DOS Prompt';

interface Props {
  title?: string;
  children: React.ReactNode;

  extraWindowClasses?: string;
}

export default function Cmd({ title = defaultTitle, children, extraWindowClasses }: Props) {
  const extraWindowBodyClasses = [styles.cmd, 'bg-black', 'text-stone-300', 'md:min-w-175'].join(
    ' ',
  );

  return (
    <Window
      title={title}
      icon="msDOS"
      extraWindowClasses={extraWindowClasses}
      extraWindowBodyClasses={extraWindowBodyClasses}>
      {children}
    </Window>
  );
}
