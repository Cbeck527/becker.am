import { expect, test, type Locator, type Page } from '@playwright/test';

test('home nav and external links render safely', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'About Me' })).toHaveAttribute('href', '/about/');
  await expect(page.getByRole('button', { name: 'Blog' })).toBeDisabled();
  await expect(
    page.locator('.window-body').filter({ hasText: 'Microsoft(R) Windows 98' }),
  ).toHaveCSS('margin', '0px');

  const socials = [
    'https://bsky.app/profile/becker.am',
    'https://github.com/Cbeck527/',
    'https://www.linkedin.com/in/christophermbecker/',
    'https://social.lol/@chrisbecker',
  ];

  for (const href of socials) {
    await expect(page.locator(`a[href="${href}"]`)).toHaveAttribute('rel', 'noopener noreferrer');
  }
});

test('display.cpl switches themes and remembers the choice across pages', async ({ page }) => {
  await page.goto('/');

  const picker = page.getByLabel('Theme:');
  const homeButton = page.getByRole('link', { name: 'Home' });
  const resumeIcon = page.getByRole('link', { name: 'Resume.pdf' }).locator('img:visible');
  const enabledThemes = () =>
    page.evaluate(() =>
      [...document.querySelectorAll<HTMLLinkElement>('link[data-theme-stylesheet]')]
        .filter((link) => !link.disabled)
        .map((link) => link.dataset.themeStylesheet),
    );

  await expect(picker).toHaveValue('98');
  await expect(homeButton).toHaveCSS('border-radius', '0px');
  await expect(resumeIcon).toHaveAttribute('src', /pdf-98/);

  await picker.selectOption({ label: 'Windows XP' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'xp');
  expect(await enabledThemes()).toEqual(['xp']);
  await expect(homeButton).toHaveCSS('border-radius', '3px');
  expect((await box(page.locator('nav .title-bar'))).height).toBe(28);
  await expect(resumeIcon).toHaveAttribute('src', /pdf-xp/);
  await expect(page.getByRole('button', { name: 'Blog' })).not.toHaveCSS('font-family', /MSW98UI/);

  await page.goto('/about/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'xp');
  expect(await enabledThemes()).toEqual(['xp']);

  await page.goto('/');
  await expect(picker).toHaveValue('xp');

  await picker.selectOption({ label: 'Windows 7' });
  await expect(resumeIcon).toHaveAttribute('src', /pdf-7/);

  await picker.selectOption({ label: 'Windows 98' });
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', '98');
  expect(await enabledThemes()).toEqual(['98']);
  await expect(homeButton).toHaveCSS('border-radius', '0px');
});

test('windows move only by their title bars and remain in view', async ({ page }) => {
  await page.goto('/');

  const cmdWindow = page.locator('[data-draggable-window]').filter({
    has: page.locator('.title-bar-text', { hasText: /^MS-DOS Prompt$/ }),
  });
  const titleBar = cmdWindow.locator('[data-window-drag-handle]');
  const body = cmdWindow.locator('.window-body');

  await expect(titleBar.locator('.title-bar-text')).toHaveCSS('cursor', 'default');
  const start = await box(cmdWindow);
  const bodyBox = await box(body);

  await dragFrom(page, { x: bodyBox.x + 20, y: bodyBox.y + 20 }, { x: 80, y: 60 });

  const afterBodyDrag = await cmdWindow.boundingBox();
  expect(afterBodyDrag?.x).toBeCloseTo(start.x, 0);
  expect(afterBodyDrag?.y).toBeCloseTo(start.y, 0);

  const titleBox = await box(titleBar);

  await dragFrom(
    page,
    { x: titleBox.x + 40, y: titleBox.y + titleBox.height / 2 },
    { x: 80, y: 70 },
  );

  const afterTitleDrag = await cmdWindow.boundingBox();
  expect(afterTitleDrag?.x).toBeGreaterThan(start.x + 70);
  expect(afterTitleDrag?.y).toBeGreaterThan(start.y + 60);
  await expect(cmdWindow).toHaveClass(/window-front/);

  const movedTitleBox = await box(titleBar);
  await dragTo(
    page,
    { x: movedTitleBox.x + 40, y: movedTitleBox.y + movedTitleBox.height / 2 },
    { x: 0, y: 0 },
  );

  const topLeftTitleBox = await box(titleBar);
  expect(topLeftTitleBox.x).toBeGreaterThanOrEqual(0);
  expect(topLeftTitleBox.y).toBeGreaterThanOrEqual(0);

  const viewport = page.viewportSize()!;

  await dragTo(
    page,
    { x: topLeftTitleBox.x + 40, y: topLeftTitleBox.y + topLeftTitleBox.height / 2 },
    { x: viewport.width - 1, y: viewport.height - 1 },
  );

  const bottomRightTitleBox = await box(titleBar);
  expect(bottomRightTitleBox.x + bottomRightTitleBox.width).toBeLessThanOrEqual(viewport.width);
  expect(bottomRightTitleBox.y + bottomRightTitleBox.height).toBeLessThanOrEqual(viewport.height);

  await page.reload();
  const reset = await cmdWindow.boundingBox();
  expect(reset?.x).toBeCloseTo(start.x, 0);
  expect(reset?.y).toBeCloseTo(start.y, 0);
});

test('windows support touch-style pointer dragging', async ({ page }) => {
  await page.goto('/');

  const navWindow = page.locator('nav [data-draggable-window]');
  const titleBar = navWindow.locator('[data-window-drag-handle]');
  const start = await box(navWindow);
  const titleBox = await box(titleBar);

  await expect(titleBar).toHaveCSS('touch-action', 'none');

  const pointer = {
    pointerId: 7,
    pointerType: 'touch',
    isPrimary: true,
    button: 0,
  };
  const x = titleBox.x + 40;
  const y = titleBox.y + titleBox.height / 2;

  await titleBar.dispatchEvent('pointerdown', { ...pointer, clientX: x, clientY: y });
  await page.locator('body').dispatchEvent('pointermove', {
    ...pointer,
    clientX: x + 80,
    clientY: y + 60,
  });
  await page.locator('body').dispatchEvent('pointerup', {
    ...pointer,
    clientX: x + 80,
    clientY: y + 60,
  });

  const moved = await navWindow.boundingBox();
  expect(moved?.x).toBeGreaterThan(start.x + 70);
  expect(moved?.y).toBeGreaterThan(start.y + 50);
});

test('desktop icons drag without opening and still open on a click', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    document.addEventListener('click', (event) => {
      document.body.dataset.lastClickPrevented = String(event.defaultPrevented);
    });
  });

  const resumeIcon = page.getByRole('link', { name: 'Resume.pdf' });
  const resume = await page.request.get((await resumeIcon.getAttribute('href'))!);
  expect(resume.ok()).toBe(true);
  expect(resume.headers()['content-type']).toBe('application/pdf');
  const start = await box(resumeIcon);

  await dragFrom(page, { x: start.x + 20, y: start.y + 20 }, { x: -120, y: 40 });

  const moved = await box(resumeIcon);
  expect(moved.x).toBeLessThan(start.x - 110);
  expect(moved.y).toBeGreaterThan(start.y + 30);
  await expect(page.locator('body')).toHaveAttribute('data-last-click-prevented', 'true');

  await page.evaluate(() => {
    document.addEventListener('click', (event) => event.preventDefault(), { once: true });
  });
  await resumeIcon.click();
  await expect(page.locator('body')).toHaveAttribute('data-last-click-prevented', 'false');

  await page.goto('/about/');
  const gifWindow = page.locator('[data-draggable-window]').filter({
    has: page.locator('.title-bar-text', { hasText: /^chris_becker\.gif$/ }),
  });
  const gifBox = await box(gifWindow);
  const aboutIconBox = await box(resumeIcon);
  expect(aboutIconBox.x).toBeGreaterThan(gifBox.x + gifBox.width);
  expect(aboutIconBox.y).toBeCloseTo(gifBox.y, 0);
});

test('cv tabs support keyboard navigation', async ({ page }) => {
  await page.goto('/about/');

  await page.waitForFunction(
    () => !document.querySelector('astro-island[component-url*="cv.tsx"]')?.hasAttribute('ssr'),
  );

  const experienceTab = page.getByRole('tab', { name: 'Experience' });
  const skillsTab = page.getByRole('tab', { name: 'Skills' });
  const educationTab = page.getByRole('tab', { name: 'Education' });
  const certificationsTab = page.getByRole('tab', { name: 'Certifications' });
  const cvWindow = page.locator('.window').filter({
    has: page.locator('.title-bar-text', { hasText: /^cv\.exe$/ }),
  });

  const [windowBottom, panelBottom] = await Promise.all([
    cvWindow.evaluate((element) => element.getBoundingClientRect().bottom),
    page.getByRole('tabpanel').evaluate((element) => element.getBoundingClientRect().bottom),
  ]);

  expect(windowBottom - panelBottom).toBeLessThanOrEqual(12);

  await expect(experienceTab).toHaveAttribute('aria-selected', 'true');
  await experienceTab.focus();
  await page.keyboard.press('ArrowRight');
  await expect(skillsTab).toBeFocused();
  await expect(skillsTab).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('End');
  await expect(certificationsTab).toBeFocused();
  await expect(certificationsTab).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('Home');
  await expect(experienceTab).toBeFocused();
  await expect(experienceTab).toHaveAttribute('aria-selected', 'true');

  await educationTab.click();
  await expect(page.getByRole('tabpanel')).toContainText('Syracuse University');
});

test('photo viewer opens and closes through image, backdrop, restore, and escape', async ({
  page,
}) => {
  await page.goto('/photos/');

  await page.waitForFunction(
    () => !document.querySelector('astro-island[component-url*="photos.tsx"]')?.hasAttribute('ssr'),
  );

  const firstThumbnail = page.getByRole('button', { name: 'Open 31710024.jpg' });
  await firstThumbnail.click();
  const dialog = page.getByRole('dialog', { name: '31710024.jpg' });
  const viewer = dialog.locator('[data-draggable-window]');
  const viewerTitleBar = viewer.locator('[data-window-drag-handle]');

  await expect(dialog).toBeVisible();

  const viewerStart = await box(viewer);
  const viewerTitleBox = await box(viewerTitleBar);

  await dragFrom(
    page,
    { x: viewerTitleBox.x + 40, y: viewerTitleBox.y + viewerTitleBox.height / 2 },
    { x: 60, y: 50 },
  );

  const movedViewer = await viewer.boundingBox();
  expect(movedViewer?.x).toBeGreaterThan(viewerStart.x + 50);
  expect(movedViewer?.y).toBeGreaterThan(viewerStart.y + 40);

  await page.getByRole('button', { name: 'Restore' }).click();
  await expect(dialog).toBeHidden();
  await expect(firstThumbnail).toBeFocused();

  await firstThumbnail.click();
  await page
    .getByRole('button', { name: 'Close photo viewer' })
    .click({ position: { x: 10, y: 10 } });
  await expect(page.getByRole('dialog', { name: '31710024.jpg' })).toBeHidden();

  await firstThumbnail.click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: '31710024.jpg' })).toBeHidden();
});

test('project and talk detail pages render outbound links safely', async ({ page }) => {
  await page.goto('/stuff/rabbitsay/');
  await expect(page.getByRole('link', { name: 'rabbitsay.wtf' })).toHaveAttribute(
    'rel',
    'noopener noreferrer',
  );

  await page.goto('/blabbing/history-of-the-internet/');
  await expect(page.getByRole('link', { name: 'Youtube' })).toHaveAttribute(
    'rel',
    'noopener noreferrer',
  );
});

test('desktop layouts stagger windows and collapse cleanly on mobile', async ({ page }) => {
  await page.goto('/stuff/rabbitsay/');

  const projectImage = page.locator('[data-draggable-window]').filter({
    has: page.locator('.title-bar-text', { hasText: /^rabbitsay\.jpeg$/ }),
  });
  const projectNotes = page.locator('[data-draggable-window]').filter({
    has: page.locator('.title-bar-text', { hasText: /^rabbitsay\.txt - Notepad$/ }),
  });
  const desktopImageBox = await box(projectImage);
  const desktopNotesBox = await box(projectNotes);

  expect(desktopNotesBox.x).toBeGreaterThan(desktopImageBox.x + desktopImageBox.width);
  expect(desktopNotesBox.y).toBeGreaterThan(desktopImageBox.y + 40);
  expect(desktopNotesBox.height).toBeLessThan(desktopImageBox.height);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();

  const mobileImageBox = await box(projectImage);
  const mobileNotesBox = await box(projectNotes);
  expect(mobileNotesBox.x).toBeCloseTo(mobileImageBox.x, 0);
  expect(mobileNotesBox.y).toBeGreaterThanOrEqual(mobileImageBox.y + mobileImageBox.height + 8);
});

async function box(locator: Locator) {
  const bounds = await locator.boundingBox();
  expect(bounds).not.toBeNull();
  return bounds!;
}

async function dragFrom(page: Page, start: Point, offset: Point) {
  await dragTo(page, start, { x: start.x + offset.x, y: start.y + offset.y });
}

async function dragTo(page: Page, start: Point, end: Point) {
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(end.x, end.y);
  await page.mouse.up();
}

type Point = {
  x: number;
  y: number;
};
