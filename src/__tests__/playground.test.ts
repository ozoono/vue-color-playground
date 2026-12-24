import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import App from '../App.vue'
import { useColorStore } from '../store'

function mountPlayground() {
  const pinia = createPinia()
  const wrapper = mount(App, { global: { plugins: [pinia] } })
  return { wrapper, store: useColorStore(pinia) }
}

describe('Vue 3 and Pinia integration', () => {
  afterEach(() => vi.restoreAllMocks())

  it('updates RGB, hexadecimal and preview from all three sliders', async () => {
    const { wrapper, store } = mountPlayground()
    expect(wrapper.find('.channel-heading').text().replace(/\s+/g, ' ')).toBe('(R)ed: 0')
    expect(wrapper.text()).toContain('(0.00% 0.0000 none)')
    expect(wrapper.text()).toContain("You still don't have any favourite color...")
    const sliders = wrapper.findAll<HTMLInputElement>('input[type="range"]')
    for (const [index, value] of ['255', '16', '1'].entries()) {
      await sliders[index]!.setValue(value)
    }
    expect(store.currentColor).toEqual({ red: 255, green: 16, blue: 1 })
    expect(wrapper.text()).toContain('(255, 16, 1)')
    expect(wrapper.text()).toContain('#ff1001')
    expect(wrapper.text()).toContain(store.colorOKLCH.replace(/^oklch/, ''))
    expect(store.colorOKLCH).not.toBe('oklch(0.00% 0.0000 none)')
    expect(wrapper.find<HTMLElement>('.colorSample').element.style.backgroundColor.replace(/\s/g, '')).toBe('rgb(255,16,1)')
    wrapper.unmount()
  })

  it('saves snapshots, prevents duplicates, restores, deletes and clears favorites', async () => {
    const { wrapper } = mountPlayground()
    const red = wrapper.find<HTMLInputElement>('input.red')
    const save = wrapper.find('.colorSample button')
    await red.setValue('120')
    await save.trigger('click')
    await save.trigger('click')
    expect(wrapper.findAll('.favourite-grid > .favourite-item')).toHaveLength(1)
    await red.setValue('255')
    await save.trigger('click')
    const first = wrapper.find<HTMLElement>('.favourite-grid > .favourite-item')
    await first.findAll('button')[0]!.trigger('click')
    expect(red.element.value).toBe('120')
    await red.setValue('80')
    await first.findAll('button')[0]!.trigger('click')
    expect(red.element.value).toBe('120')
    await first.findAll('button')[1]!.trigger('click')
    expect(wrapper.findAll('.favourite-grid > .favourite-item')).toHaveLength(1)
    expect(wrapper.find<HTMLElement>('.favourite-grid > .favourite-item').element.style.backgroundColor.replace(/\s/g, '')).toBe('rgb(255,0,0)')
    await wrapper.findAll('button').find(button => button.text().includes('Clear all'))!.trigger('click')
    expect(wrapper.findAll('.favourite-grid > .favourite-item')).toHaveLength(0)
    expect(wrapper.text()).toContain("You still don't have any favourite color...")
    wrapper.unmount()
  })

  it('copies the current value of each color format and confirms success', async () => {
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    const { wrapper, store } = mountPlayground()
    await wrapper.find<HTMLInputElement>('input.red').setValue('255')
    const formats = [
      ['RGB', 'rgb(255, 0, 0)'],
      ['Hex', '#ff0000'],
      ['HSL', 'hsl(0 100% 50%)'],
      ['OKLCH', store.colorOKLCH]
    ] as const
    for (const [label, expected] of formats) {
      const button = wrapper.find(`button[aria-label="Copy ${label}"]`)
      await button.trigger('click')
      await flushPromises()
      expect(writeText).toHaveBeenLastCalledWith(expected)
      expect(button.attributes('title')).toBe('Copied!')
    }
    await wrapper.find<HTMLInputElement>('input.red').setValue('0')
    expect(wrapper.find('button[aria-label="Copy RGB"]').attributes('title')).toBe('Copy RGB')
    wrapper.unmount()
  })

  it('reports a clipboard failure and allows retrying', async () => {
    const writeText = vi.spyOn(navigator.clipboard, 'writeText')
      .mockRejectedValueOnce(new Error('Permission denied'))
      .mockResolvedValueOnce()
    const { wrapper } = mountPlayground()
    const button = wrapper.find('button[aria-label="Copy Hex"]')
    await button.trigger('click')
    await flushPromises()
    expect(wrapper.text()).toContain('Could not copy.')
    expect(button.attributes('title')).toBe('Copy Hex')
    await button.trigger('click')
    await flushPromises()
    expect(writeText).toHaveBeenCalledTimes(2)
    expect(button.attributes('title')).toBe('Copied!')
    expect(wrapper.text()).not.toContain('Could not copy.')
    wrapper.unmount()
  })

})
