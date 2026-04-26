export const coreFeature = {
  key: 'text-generator',
  name: 'AI Text Generator',
  route: '/text-generator',
  shortDescription:
    'Example core feature module. Swap this area for your product-specific workflow.',
  emptyStateTitle: 'Start with a prompt',
  emptyStateDescription:
    'Use this sample module as the contract for your next product. Keep the platform fixed and replace only the feature logic.',
  successEvent: 'core_feature_generation_completed',
  submitEvent: 'core_feature_generation_started',
} as const;
