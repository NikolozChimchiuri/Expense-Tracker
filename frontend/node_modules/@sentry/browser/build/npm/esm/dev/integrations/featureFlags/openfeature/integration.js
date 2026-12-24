import { _INTERNAL_addFeatureFlagToActiveSpan, _INTERNAL_copyFlagsFromScopeToEvent, _INTERNAL_insertFlagToScope, defineIntegration } from "@sentry/core";
// src/integrations/featureFlags/openfeature/integration.ts
/**
* Captures feature flag evaluations from OpenFeature, so the flags evaluated before an error show up on the event.
*
* See the [feature flag documentation](https://develop.sentry.dev/sdk/expected-features/#feature-flags) for more information.
*
* @example
* ```
* import * as Sentry from "@sentry/browser";
* import { OpenFeature } from "@openfeature/web-sdk";
*
* Sentry.init(..., integrations: [Sentry.openFeatureIntegration()]);
* OpenFeature.setProvider(new MyProviderOfChoice());
* OpenFeature.addHooks(new Sentry.OpenFeatureIntegrationHook());
* ```
*/
const openFeatureIntegration = defineIntegration(() => {
	return {
		name: "OpenFeature",
		processEvent(event, _hint, _client) {
			return _INTERNAL_copyFlagsFromScopeToEvent(event);
		}
	};
});
/**
* OpenFeature Hook class implementation.
*/
var OpenFeatureIntegrationHook = class {
	/**
	* Successful evaluation result.
	*/
	after(_hookContext, evaluationDetails) {
		_INTERNAL_insertFlagToScope(evaluationDetails.flagKey, evaluationDetails.value);
		_INTERNAL_addFeatureFlagToActiveSpan(evaluationDetails.flagKey, evaluationDetails.value);
	}
	/**
	* On error evaluation result.
	*/
	error(hookContext, _error, _hookHints) {
		_INTERNAL_insertFlagToScope(hookContext.flagKey, hookContext.defaultValue);
		_INTERNAL_addFeatureFlagToActiveSpan(hookContext.flagKey, hookContext.defaultValue);
	}
};
export { OpenFeatureIntegrationHook, openFeatureIntegration };

//# sourceMappingURL=integration.js.map