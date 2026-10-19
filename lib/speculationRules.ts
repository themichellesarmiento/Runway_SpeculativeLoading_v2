/*https://dev.to/shidhincr/speculation-rules-api-a-new-era-of-faster-web-browsing-5hhk */

// the checkout page is already loaded once the cart is not empty
const buildSpeculationRules = (urls: string[]) => {
  return JSON.stringify({
    prerender: [
      {
        source: "list",
        urls,
        eagerness: "immediate",
      },
    ],
  });
}
export default buildSpeculationRules;