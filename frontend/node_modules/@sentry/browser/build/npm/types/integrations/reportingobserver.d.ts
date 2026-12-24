type ReportTypes = 'crash' | 'deprecation' | 'intervention';
interface ReportingObserverOptions {
    types?: ReportTypes[];
}
/**
 * Captures reports from the browser's Reporting API, such as deprecation warnings, browser interventions and
 * crashes, as Sentry events.
 */
export declare const reportingObserverIntegration: (options?: ReportingObserverOptions | undefined) => import("@sentry/core").Integration & {
    name: "ReportingObserver";
};
export {};
//# sourceMappingURL=reportingobserver.d.ts.map