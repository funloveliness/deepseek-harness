/**
 * ModLens vision settings card, node half. The empty apply exists so the
 * plugin appears in the host cordis.yml / Loader; the browser half owns the
 * card registration through exports["./client"], discovered from the
 * package.json dsh.client declaration. The settings namespace and the
 * credentials reference are owned by the modlens Host plugin.
 */

/** Host plugin body — no host-side behavior for this surface plugin. */
export function apply(): void {}
