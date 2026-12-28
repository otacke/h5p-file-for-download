/** Class for utility functions */
export default class Util {
  /**
   * Extend an array just like JQuery's extend.
   * @returns {object} Merged objects.
   */
  static extend() {
    for (let i = 1; i < arguments.length; i++) {
      for (let key in arguments[i]) {
        if (Object.prototype.hasOwnProperty.call(arguments[i], key)) {
          if (typeof arguments[0][key] === 'object' && typeof arguments[i][key] === 'object') {
            this.extend(arguments[0][key], arguments[i][key]);
          }
          else {
            arguments[0][key] = arguments[i][key];
          }
        }
      }
    }
    return arguments[0];
  }

  /**
   * Sanitize URL. Expects a plain string, i.e. HTML entities must be decoded already.
   * @param {string} input Input to sanitize.
   * @param {string[]} [allowedProtocols] Allowed protocols including the colon.
   * @returns {string|null} Normalized safe URL or null if invalid/not allowed.
   */
  static sanitizeURL(input, allowedProtocols = ['https:', 'http:']) {
    if (typeof input !== 'string' || input.trim() === '') {
      return null;
    }

    try {
      const url = new URL(input.trim(), document.baseURI);
      return allowedProtocols.includes(url.protocol) ? url.href : null;
    }
    catch {
      return null;
    }
  }
}
