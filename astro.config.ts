import { defineConfig } from 'astro/config';

const owner = 'seadragonstar';

// GitHub Actions では GITHUB_REPOSITORY に "owner/repo" が入る。
// "<owner>.github.io" という名前のリポジトリはルートで、それ以外は "/<repo>" で公開される。
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isRootSite = !repo || repo.toLowerCase() === `${owner}.github.io`;

export default defineConfig({
  site: `https://${owner}.github.io`,
  base: isRootSite ? '/' : `/${repo}`,
});
