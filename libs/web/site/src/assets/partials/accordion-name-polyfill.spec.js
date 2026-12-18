/* global vi */

// eslint-disable-next-line import/no-unresolved
import snippets from './snippets.js?raw'

describe('Accordion name polyfill', () => {
  let fixture
  let observer

  beforeEach(() => {
    fixture = document.createElement('div')
    document.body.append(fixture)

    // Keep names out of the native grouping algorithm while testing the fallback.
    const { getAttribute } = Element.prototype
    vi.spyOn(Element.prototype, 'getAttribute').mockImplementation(function (name) {
      return getAttribute.call(this, this instanceof HTMLDetailsElement && name === 'name' ? 'data-name' : name)
    })
    const querySelectorAll = document.querySelectorAll.bind(document)
    vi.spyOn(document, 'querySelectorAll').mockImplementation(selector => querySelectorAll(selector.replace('details[name=', 'details[data-name=')))

    const UnsupportedDetailsElement = {
      prototype: {},
      [Symbol.hasInstance](element) {
        return element instanceof HTMLDetailsElement
      }
    }

    function TestMutationObserver(callback) {
      observer = new MutationObserver(callback)
      return observer
    }

    const source = snippets.split('// js-docs-start accordion-name-polyfill')[1].split('// js-docs-end accordion-name-polyfill')[0]
    // eslint-disable-next-line no-new-func
    new Function('HTMLDetailsElement', 'document', 'MutationObserver', 'CSS', source)(
      UnsupportedDetailsElement, document, TestMutationObserver, CSS
    )
  })

  afterEach(() => {
    observer.disconnect()
    fixture.remove()
  })

  it('keeps the most recently opened item in each group', async () => {
    fixture.innerHTML = '<details data-name="a"></details><details data-name="a"></details><details data-name="b"></details><details></details>'
    const [first, second, otherGroup, unnamed] = fixture.querySelectorAll('details')

    first.open = true
    second.open = true
    otherGroup.open = true
    unnamed.open = true
    await Promise.resolve()

    expect(first.open).toBe(false)
    expect(second.open).toBe(true)
    expect(otherGroup.open).toBe(true)
    expect(unnamed.open).toBe(true)
  })

  it('uses the last actual opening, not an earlier opening or a redundant attribute change', async () => {
    fixture.innerHTML = '<details data-name="a"></details><details data-name="a"></details>'
    const [first, second] = fixture.querySelectorAll('details')

    first.open = true
    second.open = true
    first.open = false
    first.open = true
    second.setAttribute('open', '')
    await Promise.resolve()

    expect(first.open).toBe(true)
    expect(second.open).toBe(false)
  })

  it('closes earlier items even if the last opened item is subsequently closed', async () => {
    fixture.innerHTML = '<details data-name="a"></details><details data-name="a"></details>'
    const [first, second] = fixture.querySelectorAll('details')

    first.open = true
    second.open = true
    second.open = false
    await Promise.resolve()

    expect(first.open).toBe(false)
    expect(second.open).toBe(false)
  })

  it('does not let a removed item close an item still in the document', async () => {
    fixture.innerHTML = '<details data-name="a"></details><details data-name="a"></details>'
    const [first, second] = fixture.querySelectorAll('details')

    first.open = true
    await Promise.resolve()
    second.open = true
    second.remove()
    await Promise.resolve()

    expect(first.open).toBe(true)
  })
})
