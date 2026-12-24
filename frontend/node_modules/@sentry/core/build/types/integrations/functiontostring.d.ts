/**
 * Makes `toString()` of functions wrapped by Sentry return the source of the original function, so code that
 * inspects functions keeps working.
 *
 * ```js
 * Sentry.init({
 *   integrations: [
 *     functionToStringIntegration(),
 *   ],
 * });
 * ```
 */
export declare const functionToStringIntegration: () => import("..").Integration & {
    name: "FunctionToString";
};
//# sourceMappingURL=functiontostring.d.ts.map