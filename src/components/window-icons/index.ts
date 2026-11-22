import desktop from './desktop-4.png';
import displayProperties from './display_properties-1.png';
import executable from './executable-1.png';
import gif from './imaggif-0.png';
import jpeg from './imagjpeg-0.png';
import png from './imagpng-0.png';
import msDOS from './ms_dos-1.png';
import notepad from './notepad-3.png';
import pkg from './package-0.png';
import userCard from './user_card.png';
import wm from './wm-1.png';
import world from './world-1.png';

export const windowIcons = {
  desktop,
  displayProperties,
  executable,
  gif,
  jpeg,
  msDOS,
  notepad,
  package: pkg,
  png,
  userCard,
  wm,
  world,
} as const;

export type WindowIconName = keyof typeof windowIcons;
