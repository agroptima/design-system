const RULE_ID = 'icons/require-viewbox'
const ROOT_SVG_TAG = /<svg\b[^>]*>/
const VIEW_BOX = /\sviewBox="[^"]+"/

const iconsWithoutViewBox = new Set()

function hasViewBox(svg) {
  const rootSvgTag = svg.match(ROOT_SVG_TAG)?.[0] ?? ''
  return VIEW_BOX.test(rootSvgTag)
}

const missingViewBoxMessage = {
  ruleId: RULE_ID,
  severity: 2,
  message:
    'Icons need a viewBox so they scale to their container instead of being clipped.',
  line: 1,
  column: 1,
}

const svgProcessor = {
  meta: { name: 'icons/svg' },
  preprocess(text, filename) {
    if (!hasViewBox(text)) iconsWithoutViewBox.add(filename)
    return []
  },
  postprocess(_messages, filename) {
    return iconsWithoutViewBox.has(filename) ? [missingViewBoxMessage] : []
  },
}

const iconsPlugin = {
  meta: { name: 'icons' },
  processors: { svg: svgProcessor },
}

export default iconsPlugin
