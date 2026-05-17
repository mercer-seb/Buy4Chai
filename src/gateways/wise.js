/**
 * Wise Gateway Integration
 * Tier 1: Redirect
 *
 * Wise supports Quick Pay links using URL parameters.
 * Format: https://wise.com/pay/business/{business_id}?amount={amount}&currency={currency}&description=Buy4Chai&utm_source=quick_pay
 */

export const gatewayCapabilities = {
    supportsCustomAmount: true, // Wise links can take any amount via URL param
    requiresPresetLinks: false,
    verificationType: "none", // Wise redirect doesn't seem to have a standard success callback to a return URL we can verify without a backend
    tier: 1,
  };

  /**
   * Initiates Wise Payment via external redirect
   */
  export async function initPayment(amount, config) {
    // amount: Amount in smallest currency unit (paise for INR).
    // Wise expects whole units (e.g. 100 for 100 INR)
    const wholeAmount = amount / 100;

    const params = new URLSearchParams({
      amount: wholeAmount.toString(),
      currency: typeof config.currency === 'string' ? config.currency : config.currency?.code || 'INR',
      description: 'Buy4Chai',
      utm_source: 'quick_pay'
    });

    const checkoutUrl = `https://wise.com/pay/business/${config.gatewayKey}?${params.toString()}`;

    // External Navigation
    window.location.href = checkoutUrl;

    return new Promise(() => {});
  }

  /**
   * Wise doesn't seem to have a standard redirect back with status in the URL provided.
   * So we return null.
   */
  export function checkReturn() {
    return null;
  }
