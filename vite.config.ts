import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import elmPlugin from 'vite-plugin-elm'

const fixElmEmptyHmrDependency = () => ({
  name: 'fix-elm-empty-hmr-dependency',
  apply: 'serve' as const,
  enforce: 'post' as const,
  transform(code: string, id: string) {
    if (!id.includes('.elm')) {
      return null
    }

    const brokenHmrAccept =
      /import\.meta\.hot\.accept\(\[\s*""\s*\], \(\) => \{ console\.log\("\[vite-plugin-elm\] Dependency is updated"\) \}\)\n?/m

    if (!brokenHmrAccept.test(code)) {
      return null
    }

    // `vite-plugin-elm` emits accept([""]) when Elm has no local dependencies.
    return code.replace(brokenHmrAccept, '')
  },
})

export default defineConfig({
  plugins: [tailwindcss(), elmPlugin(), fixElmEmptyHmrDependency()],
})
