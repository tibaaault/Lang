// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

/** Un téléphone qui n'a que les voix données, comme un iPhone sans lao. */
async function phoneWith(langs: string[]) {
  const spoken: { text: string; lang: string; voice?: { lang: string } }[] = []
  vi.stubGlobal('speechSynthesis', {
    speak: (u: { text: string; lang: string; voice?: { lang: string } }) => spoken.push(u),
    cancel: vi.fn(),
    getVoices: () => langs.map((lang) => ({ lang, name: lang })),
    addEventListener: vi.fn(),
  })
  vi.stubGlobal(
    'SpeechSynthesisUtterance',
    class {
      lang = ''
      rate = 1
      voice?: { lang: string }
      text: string
      constructor(text: string) {
        this.text = text
      }
    },
  )
  vi.resetModules()
  const audio = await import('../audio')
  return { ...audio, spoken }
}

afterEach(() => vi.unstubAllGlobals())

describe('lecture du lao', () => {
  it('emprunte la voix thaïe quand le téléphone n’a pas de voix lao', async () => {
    const { speak, canSpeak, spoken } = await phoneWith(['fr-FR', 'th-TH'])
    expect(canSpeak('lo-LA')).toBe(true)
    speak('ເກັບເງິນ ແດ່', 'lo-LA')
    expect(spoken[0].text).toBe('เก็บเงินแด่')
    expect(spoken[0].lang).toBe('th-TH')
    expect(spoken[0].voice?.lang).toBe('th-TH')
  })

  it('garde la vraie voix lao quand elle existe', async () => {
    const { speak, spoken } = await phoneWith(['th-TH', 'lo-LA'])
    speak('ສະບາຍດີ', 'lo-LA')
    expect(spoken[0].text).toBe('ສະບາຍດີ')
    expect(spoken[0].lang).toBe('lo-LA')
  })

  it("renonce sans voix lao ni thaïe", async () => {
    const { canSpeak, mayListen } = await phoneWith(['fr-FR', 'en-GB'])
    expect(canSpeak('lo-LA')).toBe(false)
    expect(mayListen('lo-LA')).toBe(false)
  })
})
