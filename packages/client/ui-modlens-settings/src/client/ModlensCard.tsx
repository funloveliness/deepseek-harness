/**
 * The modlens-funloveliness card: the vision bridge's default engine, its
 * endpoint and model, and the key — which is written through the credentials
 * domain, never into the settings section, so the literal never rides a
 * response. Self-contained: the card chrome and controls are local to this
 * package, since a client package cannot import another plugin's components.
 */

import type { InjectFace, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import type { ModlensCardFace } from './modlens-card-controller.ts'
import css from './modlens-card.module.css'

/** Props the renderer binds for the modlens card. */
export type ModlensCardProps =
  PropsRuntime<'settings.plugin.item'>
  & InjectFace<ModlensCardFace>

/** Card chrome copy. */
const COPY = {
  title: 'ModLens 视觉',
  description: '本地 modlens 视觉桥，为纯文本模型提供看图能力。',
  apiKeyLabel: 'API Key',
  apiKeyHint: '不写入设置文件。留空表示保持当前密钥。',
  apiKeySet: '已配置密钥。',
  apiKeyUnset: '未配置密钥；配置之前图片识别不可用。',
  providerLabel: '引擎',
  providerHint: '视觉引擎名称（openai、gemini-api、anthropic 等）。',
  baseUrlLabel: '接口地址',
  baseUrlHint: '留空则使用引擎默认地址。',
  modelLabel: '模型',
  modelHint: '该接口上的视觉模型 ID。',
  overridden: '已覆盖',
  reset: '恢复默认',
  readOnly: '本部署的设置为只读。',
  save: '保存',
  saving: '保存中…',
  discard: '放弃修改',
  unsaved: '未保存',
  saveFailed: '本部署没有接受这些值，已保留供你修改。',
}

/** One labelled text control. */
function Field(props: {
  id: string
  label: string
  hint: string
  text: string
  overridden: boolean
  disabled: boolean
  placeholder?: string
  onEdit: (text: string) => void
  onReset: () => void
}) {
  return (
    <div className={css.field}>
      <div className={css.head}>
        <label className={css.label} htmlFor={props.id}>{props.label}</label>
        {props.overridden
          ? (
            <span className={css.badges}>
              <span className={css.badge}>{COPY.overridden}</span>
              <button
                type="button"
                className={css.reset}
                disabled={props.disabled}
                onClick={props.onReset}
              >
                {COPY.reset}
              </button>
            </span>
          )
          : null}
      </div>
      <input
        id={props.id}
        className={css.input}
        type="text"
        value={props.text}
        placeholder={props.placeholder ?? ''}
        disabled={props.disabled}
        onChange={(event) => { props.onEdit(event.target.value) }}
      />
      <p className={css.hint}>{props.hint}</p>
    </div>
  )
}

/** The write-only key control: blank until typed, blank draft writes nothing. */
function KeyField(props: {
  id: string
  label: string
  hint: string
  text: string
  configured: boolean
  disabled: boolean
  onEdit: (text: string) => void
}) {
  return (
    <div className={css.field}>
      <div className={css.head}>
        <label className={css.label} htmlFor={props.id}>{props.label}</label>
        <span className={css.badges}>
          <span className={props.configured ? css.badge : css.badgeMuted}>
            {props.configured ? COPY.apiKeySet : COPY.apiKeyUnset}
          </span>
        </span>
      </div>
      <input
        id={props.id}
        className={css.input}
        type="password"
        autoComplete="off"
        value={props.text}
        disabled={props.disabled}
        onChange={(event) => { props.onEdit(event.target.value) }}
      />
      <p className={css.hint}>{props.hint}</p>
    </div>
  )
}

/**
 * Render the modlens card.
 * @param props - the card snapshot and its form actions.
 * @returns the card.
 */
export function ModlensCard(props: ModlensCardProps) {
  const state = props.useModlensCard(snapshot => snapshot)
  if (!state.available) return null
  const disabled = !state.writable
  return (
    <section className={css.card}>
      <div className={css.cardHead}>
        <div>
          <h3 className={css.title}>{COPY.title}</h3>
          <p className={css.description}>{COPY.description}</p>
        </div>
        {state.dirty
          ? (
            <span className={css.badges}>
              {state.failed ? <span className={css.badgeError}>{COPY.saveFailed}</span> : null}
              <span className={css.badge}>{COPY.unsaved}</span>
            </span>
          )
          : null}
      </div>
      <KeyField
        id="plugin-config-modlens-key"
        label={COPY.apiKeyLabel}
        hint={COPY.apiKeyHint}
        text={state.apiKey.text}
        configured={state.apiKeyConfigured}
        disabled={!state.apiKeyWritable}
        onEdit={(text) => { props.edit('apiKey', text) }}
      />
      <Field
        id="plugin-config-modlens-provider"
        label={COPY.providerLabel}
        hint={COPY.providerHint}
        text={state.provider.text}
        overridden={state.provider.overridden}
        disabled={disabled}
        placeholder="openai"
        onEdit={(text) => { props.edit('provider', text) }}
        onReset={() => { props.resetField('provider') }}
      />
      <Field
        id="plugin-config-modlens-endpoint"
        label={COPY.baseUrlLabel}
        hint={COPY.baseUrlHint}
        text={state.baseUrl.text}
        overridden={state.baseUrl.overridden}
        disabled={disabled}
        onEdit={(text) => { props.edit('baseUrl', text) }}
        onReset={() => { props.resetField('baseUrl') }}
      />
      <Field
        id="plugin-config-modlens-model"
        label={COPY.modelLabel}
        hint={COPY.modelHint}
        text={state.model.text}
        overridden={state.model.overridden}
        disabled={disabled}
        placeholder="qwen3-vl-flash"
        onEdit={(text) => { props.edit('model', text) }}
        onReset={() => { props.resetField('model') }}
      />
      <div className={css.actions}>
        {disabled ? <span className={css.readOnly}>{COPY.readOnly}</span> : null}
        <button
          type="button"
          className={css.discard}
          disabled={disabled || (!state.dirty && !state.failed)}
          onClick={props.discard}
        >
          {COPY.discard}
        </button>
        <button
          type="button"
          className={css.save}
          disabled={disabled || !state.dirty || state.saving}
          onClick={props.save}
        >
          {state.saving ? COPY.saving : COPY.save}
        </button>
      </div>
    </section>
  )
}
