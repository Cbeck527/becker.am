export function fileStem(title: string) {
  return title.replaceAll(' ', '_').toLowerCase();
}
