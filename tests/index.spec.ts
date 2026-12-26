import { expect, test, type Page } from '@playwright/test';
import places from '../data.json' with { type: 'json' };
import messages from '../localization.json' with { type: 'json' };

const { ja, en } = messages;

const visibleCards = (page: Page) => page.locator('[data-search]:visible');

test.beforeEach(async ({ page }) => {
  await page.goto('./');
});

test('初期表示は日本語・ライトモードで、すべてのスポットが並ぶ', async ({ page }) => {
  await expect(page).toHaveTitle(ja.ui.siteTitle);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
  await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'light');
  await expect(visibleCards(page)).toHaveCount(places.length);
});

test('検索ですべての単語に一致するカードだけに絞り込める', async ({ page }) => {
  const search = page.getByRole('searchbox');

  await search.fill('浅草 豆柴');
  await expect(visibleCards(page)).toHaveCount(1);
  await expect(visibleCards(page)).toContainText(ja.title['shiba-cafe']);

  await search.clear();
  await expect(visibleCards(page)).toHaveCount(places.length);
});

test('表示中の言語や全角・半角に関係なく検索できる', async ({ page }) => {
  await page.getByRole('searchbox').fill('ＴＯＫＹＯ　ＴＯＷＥＲ');

  await expect(visibleCards(page)).toHaveCount(1);
  await expect(visibleCards(page)).toContainText(ja.title['tokyo-tower']);
});

test('該当するスポットがない場合はメッセージを表示する', async ({ page }) => {
  const search = page.getByRole('searchbox');
  const noResults = page.getByText(ja.ui.noResults);
  await expect(noResults).toBeHidden();

  await search.fill('存在しないスポット');
  await expect(noResults).toBeVisible();
  await expect(visibleCards(page)).toHaveCount(0);

  await search.clear();
  await expect(noResults).toBeHidden();
});

test('英語に切り替えると、再読み込み後も英語のまま表示される', async ({ page }) => {
  const expectEnglish = async () => {
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(en.ui.siteTitle);
    await expect(page.getByRole('searchbox')).toHaveAttribute('placeholder', en.ui.search);
    await expect(page.getByLabel(en.ui.language)).toHaveValue('en');
  };

  await page.getByLabel(ja.ui.language).selectOption('en');
  await expectEnglish();

  await page.reload();
  await expectEnglish();
});

test('ダークモードに切り替えると、再読み込み後もダークモードのまま表示される', async ({ page }) => {
  const mode = page.getByLabel(ja.ui.mode);
  const expectDark = async () => {
    await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark');
    await expect(mode).toHaveValue('dark');
  };

  await mode.selectOption('dark');
  await expectDark();

  await page.reload();
  await expectDark();
});
