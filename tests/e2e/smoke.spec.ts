import { expect, test } from '@playwright/test';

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
  await expect(page.getByRole('dialog', { name: '31710024.jpg' })).toBeVisible();

  await page.getByRole('button', { name: 'Restore' }).click();
  await expect(page.getByRole('dialog', { name: '31710024.jpg' })).toBeHidden();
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
