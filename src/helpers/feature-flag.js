import * as featureFlags from '@/feature-flag-settings.json';

const hasFeature = (key) => featureFlags[key];

export {
    hasFeature
}