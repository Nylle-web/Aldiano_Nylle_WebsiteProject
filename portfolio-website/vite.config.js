import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === 'true' && Boolean(repositoryName)
const isUserOrOrganizationSite = repositoryName?.endsWith('.github.io') ?? false

// https://vite.dev/config/
export default defineConfig({
  base: isGitHubPagesBuild && !isUserOrOrganizationSite ? `/${repositoryName}/` : '/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
})
