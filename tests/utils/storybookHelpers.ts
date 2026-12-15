import * as React from 'react'
/**
 * @storybook/react provides the composeStories utility that helps convert CSF stories from a test file
 * into renderable elements that can be reused in your Node tests with JSDOM.
 *
 * Due to Storybook 10 change to ESM only and CommonJS support drop breaking changes,
 * something on composeStories is broken related to this and when running the a11y tests, a modules error
 * is thrown.
 *
 * The following helper is a working workaround to the original composeStories, making the a11y tests work again.
 * Once Storybook provides a fix for this, we can drop this helper and use the original composeStories from
 * @storybook/react.
 */

type StoryArgs = Record<string, unknown>
type StoryExport = {
  args?: StoryArgs
  render?: (args: StoryArgs) => React.ReactNode
}
type StoryProps = { args?: StoryArgs }

export function composeStories(csfModule: object) {
  const csf = csfModule as Record<string, StoryExport> & {
    default?: StoryExport & { component?: React.ElementType }
  }
  const result: Record<string, (props?: StoryProps) => React.ReactNode> = {}
  const meta: StoryExport = csf.default || {}
  const metaComponent = csf.default?.component
  const metaArgs = meta.args || {}

  Object.keys(csf).forEach((key) => {
    if (key === 'default') return
    const exported = csf[key]

    // Story object with a `render` function (CSF v3 render)
    const render = exported?.render
    if (typeof render === 'function') {
      result[key] = (props: StoryProps = {}) =>
        render({ ...(exported.args || {}), ...(props.args || {}) })
      return
    }

    // CSF named export objects that rely on `default.component`
    if (metaComponent && exported && typeof exported === 'object') {
      result[key] = (props: StoryProps = {}) =>
        React.createElement(metaComponent, {
          ...metaArgs,
          ...(exported.args || {}),
          ...(props.args || {}),
        })
    }
  })

  return result
}
