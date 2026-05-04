// ============================================================
// FUKKAD — Shipping Providers Configuration
// Plug in or out shipping carriers by editing this file
// ============================================================

export interface ShippingProviderConfig {
  code: string;
  name: string;
  displayName: string;
  enabled: boolean;
  trackingUrlTemplate: string; // {tracking_id} will be replaced
  description: string;
  estimatedDays: {
    min: number;
    max: number;
  };
}

export const shippingProviders: ShippingProviderConfig[] = [
  {
    code: "delhivery",
    name: "Delhivery",
    displayName: "Delhivery Express",
    enabled: true,
    trackingUrlTemplate:
      "https://www.delhivery.com/track/package/{tracking_id}",
    description: "Fast delivery across India with real-time tracking",
    estimatedDays: { min: 3, max: 7 },
  },
  {
    code: "bluedart",
    name: "BlueDart",
    displayName: "BlueDart Surface",
    enabled: true,
    trackingUrlTemplate:
      "https://www.bluedart.com/tracking?id={tracking_id}",
    description: "Reliable surface shipping with wide pin-code coverage",
    estimatedDays: { min: 5, max: 10 },
  },
];

// Helper: Get only enabled providers
export const getEnabledProviders = () =>
  shippingProviders.filter((p) => p.enabled);

// Helper: Get provider by code
export const getProviderByCode = (code: string) =>
  shippingProviders.find((p) => p.code === code);

// Helper: Build tracking URL
export const buildTrackingUrl = (providerCode: string, trackingId: string) => {
  const provider = getProviderByCode(providerCode);
  if (!provider) return null;
  return provider.trackingUrlTemplate.replace("{tracking_id}", trackingId);
};
