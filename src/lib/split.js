/**
 * Splits the text of an element into word spans, keeping existing markup
 * (line spans, emphasis) and <br> tags intact.
 * Safe to call again: it does nothing if the words are already there.
 */
export function splitWords(root) {
  if (!root) return
  if (root.querySelector('.word > .word-inner')) return
  wrap(root)
}

function wrap(el) {
  const nodes = Array.from(el.childNodes)
  nodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.textContent.split(/(\s+)/)
      const frag = document.createDocumentFragment()
      parts.forEach((part) => {
        if (!part) return
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(' '))
          return
        }
        const word = document.createElement('span')
        word.className = 'word'
        const inner = document.createElement('span')
        inner.className = 'word-inner'
        inner.textContent = part
        word.appendChild(inner)
        frag.appendChild(word)
      })
      node.replaceWith(frag)
    } else if (
      node.nodeType === Node.ELEMENT_NODE &&
      node.tagName !== 'BR' &&
      !node.classList.contains('word')
    ) {
      wrap(node)
    }
  })
}
