import { test } from 'node:test'
import assert from 'node:assert/strict'
import i18next from 'i18next'
import uz from '../src/lib/i18n/locales/uz-latn.json' with { type: 'json' }
import { languageOptions } from '../src/lib/i18n/options.ts'

test('Uzbek script locale resolves actual login and business field labels', async () => {
    const i18n = i18next.createInstance()
    await i18n.init({ ...languageOptions, resources: { 'uz-latn': { translation: uz } } })
    assert.equal(i18n.t('field:branch_id'), 'Filial')
    assert.equal(i18n.t('field:cash_net_today'), uz['field:cash_net_today'])
    assert.equal(i18n.t('login.title'), uz['login.title'])
})
