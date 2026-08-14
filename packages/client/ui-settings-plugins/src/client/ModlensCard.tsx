/**
 * The modlens-funloveliness card: the vision bridge's default engine, its
 * endpoint and model, and the key — which is written through the credentials
 * domain, never into the settings section, so the literal never rides a
 * response.
 */

import type { InjectFace, PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import { SecretField, ValueField } from './fields.tsx'
import { PluginCard } from './PluginCard.tsx'
import type { ModlensCardFace } from './modlens-card-controller.ts'
import type {} from './slot-contract.ts'

/** Props the renderer binds for the modlens card. */
export type ModlensCardProps =
  PropsRuntime<'settings.plugin.item'>
  & PropsLocale<'settings.plugins'>
  & InjectFace<ModlensCardFace>

/**
 * Render the modlens card.
 * @param props - locale copy, the card snapshot, and its form actions.
 * @returns the card.
 */
export function ModlensCard(props: ModlensCardProps) {
  const { t } = props
  const state = props.useModlensCard(snapshot => snapshot)
  const disabled = !state.writable
  return (
    <PluginCard
      t={t}
      titleKey="modlensTitle"
      descriptionKey="modlensDescription"
      state={state}
      onSave={props.save}
      onDiscard={props.discard}
    >
      <SecretField
        id="plugin-config-modlens-key"
        label={t('modlensApiKey')}
        hint={t('modlensApiKeyHint')}
        disabled={!state.apiKeyWritable}
        text={state.apiKey.text}
        configured={state.apiKeyConfigured}
        stateLabel={state.apiKeyConfigured ? t('modlensApiKeySet') : t('modlensApiKeyUnset')}
        onEdit={(text) => { props.edit('apiKey', text) }}
      />
      <ValueField
        id="plugin-config-modlens-provider"
        label={t('modlensProvider')}
        hint={t('modlensProviderHint')}
        overriddenLabel={t('overridden')}
        resetLabel={t('reset')}
        invalidLabel={t('invalidNumber')}
        disabled={disabled}
        placeholder="openai"
        {...state.provider}
        onEdit={(text) => { props.edit('provider', text) }}
        onReset={() => { props.resetField('provider') }}
      />
      <ValueField
        id="plugin-config-modlens-endpoint"
        label={t('modlensBaseUrl')}
        hint={t('modlensBaseUrlHint')}
        overriddenLabel={t('overridden')}
        resetLabel={t('reset')}
        invalidLabel={t('invalidNumber')}
        disabled={disabled}
        {...state.baseUrl}
        onEdit={(text) => { props.edit('baseUrl', text) }}
        onReset={() => { props.resetField('baseUrl') }}
      />
      <ValueField
        id="plugin-config-modlens-model"
        label={t('modlensModel')}
        hint={t('modlensModelHint')}
        overriddenLabel={t('overridden')}
        resetLabel={t('reset')}
        invalidLabel={t('invalidNumber')}
        disabled={disabled}
        placeholder="qwen3-vl-flash"
        {...state.model}
        onEdit={(text) => { props.edit('model', text) }}
        onReset={() => { props.resetField('model') }}
      />
    </PluginCard>
  )
}
