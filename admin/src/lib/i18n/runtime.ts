import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'
import { messages } from './messages'
import { languageOptions } from './options'
export const i18n = i18next.createInstance()
void i18n
    .use(initReactI18next)
    .init({
        ...languageOptions,
        interpolation: { escapeValue: false },
        resources: Object.fromEntries(
            Object.entries(messages).map(([locale, translation]) => [
                locale,
                { translation },
            ]),
        ),
    })
