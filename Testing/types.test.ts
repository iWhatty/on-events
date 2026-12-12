import { on, off, On, type Stop, type OnChain } from '../src/on-events.js'

const button = document.createElement('button')
// A consumer's custom event must not make a fluent API look like a Promise.
declare global {
  interface WindowEventMap {
    then: CustomEvent<number>
  }
}
On.event('then')(window, (event) => { const value: number = event.detail })
const asyncGroup = async () => On.group()
asyncGroup().then(group => group.stop())
// @ts-expect-error The proxy reserves then for Promise resolution.
On.then(window, () => {})

const click: Stop = On.click(button, (event) => { const mouse: MouseEvent = event })
const chain: OnChain = On.capture.passive
chain.scroll(button, (event) => { const generic: Event = event })
On.group().capture.passive.delegate.click(document, 'button', function (event, matched) {
  const target: Element = this
  const match: Element = matched
  const mouse: MouseEvent = event
})
On.delegate.first.capture.passive.event('panel:open')(document, 'button', function (event, matched) {
  const target: Element = this
  const match: Element = matched
  const generic: Event = event
})
On.capture.event('capture')(button, () => {})
On.event<CustomEvent<{ id: number }>>('panel:open')(button, (event) => {
  const id: number = event.detail.id
})
On.delegate.event('click')(document, 'button', (event) => { const mouse: MouseEvent = event })
const ready: Stop = On.group().ready(() => {})
On.first.message(window, (event) => { const message: MessageEvent = event })
On.capture.pagehide(window, (event) => { const persisted: boolean = event.persisted })
On.event('message')(window, (event) => { const message: MessageEvent = event })
On.group().visibilitychange(document, (event) => { const generic: Event = event })
On.DOMContentLoaded(document, (event) => { const generic: Event = event })
const group = On.group()
const same: Stop = group.add(click)
const empty: null = group.add(null)
const cancellableClick: Stop = group.add(on(document, 'click', () => {}, { capture: true, passive: false }))
group.add(undefined)
group.add(false)
const finish: Stop = group.defer(() => {})
finish()
group.stop()
On.delegate.capture.batch(document, { click: () => {}, event: ['button', function (event, matched) {
  const target: Element = this
  const match: Element = matched
}] })
on(button, 'click', () => {}, true)
on<MouseEvent>(document, 'click', 'button', function (event, matched) {
  const target: Element = this
  const match: Element = matched
  const mouse: MouseEvent = event
}, { once: true })
off(button, 'click', () => {})

class Controller {
  matched: Element | undefined
  handle(event: MouseEvent, matched: Element) { this.matched = matched }
}
const controller = new Controller()
On.delegate.click(document, 'button', controller.handle.bind(controller))
On.capture.passive.delegate.click(document, 'button', (event, matched) => {
  const mouse: MouseEvent = event
  const match: Element = matched
})

// @ts-expect-error The fluent surface is not callable.
On(button, () => {})
// @ts-expect-error Modifiers follow the same object-only shape.
On.capture(button, () => {})
// @ts-expect-error Event binders do not expose fluent modifiers.
On.click.capture.click(button, () => {})
// @ts-expect-error Direct binders do not accept a delegated signature.
On.click(document, 'button', () => {})
// @ts-expect-error Delegated binders require a selector.
On.delegate.click(button, () => {})
// @ts-expect-error The group factory exists only on On itself.
On.capture.group()
// @ts-expect-error Groups do not expose a nested group factory.
On.group().group()
// @ts-expect-error Group controls exist only on the group root.
On.group().capture.stop()
// @ts-expect-error A click event is not a keyboard event.
On.capture.click(button, (event: KeyboardEvent) => {})
// @ts-expect-error A message event is not a keyboard event.
On.first.message(window, (event: KeyboardEvent) => {})
// @ts-expect-error Custom event binders are leaf functions.
On.event('panel:open').passive
// @ts-expect-error Only group roots expose deferred cleanup.
On.group().capture.defer(() => {})
// @ts-expect-error Deferred cleanup requires a function.
group.defer(null)
// @ts-expect-error A matched element is not an event.
On.delegate.click(document, 'button', (event, matched: Event) => {})
