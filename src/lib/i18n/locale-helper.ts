/**
 * Sets the language code in the cookie.
 * @param languageCode The language code to be set.
 */
export function setLanguageCode(languageCode: string) {
  document.cookie = `lang=${languageCode}; path=/`;
  location.reload();
}
