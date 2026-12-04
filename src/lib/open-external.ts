/**
 * Opens an external URL in a new tab. Falls back to same-tab navigation when
 * the browser blocks the popup (e.g. the user activation already expired).
 *
 * `noopener` is not passed as a feature because it makes `window.open` return
 * null, which would be indistinguishable from a blocked popup.
 */
export const openExternal = (url: string) => {
  const win = window.open(url, '_blank')
  if (!win) {
    window.location.href = url
    return
  }
  win.opener = null
}
