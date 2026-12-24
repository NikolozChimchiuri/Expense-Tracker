/**
 * Adds the user's locale, timezone and calendar to events.
 *
 * @example
 * ```js
 * import * as Sentry from '@sentry/browser';
 *
 * Sentry.init({
 *   integrations: [Sentry.cultureContextIntegration()],
 * });
 * ```
 */
export declare const cultureContextIntegration: () => import("@sentry/core").Integration & {
    name: "CultureContext";
};
//# sourceMappingURL=culturecontext.d.ts.map