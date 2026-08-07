import Window from '@/components/window';
import styles from './cmd.module.css';

const bodyClassName = [styles.cmd, 'bg-black', 'text-stone-300', 'md:min-w-175'].join(' ');

interface Props {
  children: React.ReactNode;
}

export default function Cmd({ children }: Props) {
  return (
    <Window title="MS-DOS Prompt" icon="msDOS" bodyClassName={bodyClassName}>
      {children}
    </Window>
  );
}
