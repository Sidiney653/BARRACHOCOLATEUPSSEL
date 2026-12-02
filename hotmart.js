(() => {
  const mountPoint = document.getElementById('hotmart-sales-funnel');
  const status = document.getElementById('hotmart-status');
  if (!mountPoint || !status) return;

  const trackingParams = /^(?:utm_.+|fbclid|gclid|dclid|gbraid|wbraid|msclkid|ttclid|sck|src|ref)$/i;
  const params = new URLSearchParams(window.location.search);
  const hasCheckoutContext = [...params].some(([name, value]) =>
    !trackingParams.test(name) && Boolean(value.trim())
  );

  if (!hasCheckoutContext) return;

  const unavailable = 'Si los botones no aparecen, vuelve al enlace original de Hotmart o consulta tus compras.';
  const vendor = document.createElement('script');
  vendor.src = 'https://checkout.hotmart.com/lib/hotmart-checkout-elements.js';
  vendor.async = true;
  status.textContent = 'Conectando con Hotmart…';

  const showHelp = () => {
    status.textContent = unavailable;
  };

  window.setTimeout(showHelp, 10000);
  vendor.addEventListener('error', showHelp, { once: true });
  vendor.addEventListener('load', () => {
    try {
      window.checkoutElements.init('salesFunnel').mount('#hotmart-sales-funnel');
    } catch {
      showHelp();
      return;
    }
    showHelp();
  }, { once: true });
  document.head.appendChild(vendor);
})();
