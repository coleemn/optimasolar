document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const isOpen = navMenu.classList.contains('open');

            // Toggle Icon
            mobileToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });
    }

    // Header Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 10px rgba(0,0,0,0.15)';
        } else {
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        }
    });

    // Re-initialize icons (if adding dynamic content)
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    // Solar Calculator Logic
    const monthlyBillInput = document.getElementById('monthly-bill');
    const packageSelect = document.getElementById('package-select');
    const estPaymentDisplay = document.getElementById('est-payment');
    const estSavingsDisplay = document.getElementById('est-savings');
    const paybackPeriodDisplay = document.getElementById('payback-period');

    if (monthlyBillInput && packageSelect) {
        function updateCalculator() {
            const bill = parseFloat(monthlyBillInput.value) || 0;
            const selectedOption = packageSelect.options[packageSelect.selectedIndex];
            const packagePayment = parseFloat(selectedOption.getAttribute('data-price')) || 0;

            // Estimated Savings (Simple logic: Bill * 0.9 as potential savings for higher tiers)
            // Adjust savings based on package capacity vs bill
            // 3kW covers ~3-5k bill, 5kW covers ~5-10k bill, etc.

            // Simplified logic for demo:
            // Estimated New Bill = Bill - (Package Capacity Factor * Bill)
            // Let's just assume 90% savings if package matches bill needs perfectly.

            const savings = Math.max(0, bill * 0.90);
            const netCost = packagePayment; // Monthly financing cost

            // Payback Period (System Cost / Annual Savings)
            // Assuming System Cost is roughly 60x the monthly payment (5 year term approx for simple math demo)
            const systemCost = packagePayment * 48; // Approx 4 years term equivalent total
            const annualSavings = savings * 12;
            const paybackYears = systemCost / annualSavings;

            // Update UI
            estPaymentDisplay.innerHTML = `~KSh ${packagePayment.toLocaleString()}<small>/mo</small>`;
            estSavingsDisplay.innerHTML = `~KSh ${Math.round(savings).toLocaleString()}<small>/mo</small>`;

            let paybackText = paybackYears < 1 ? "< 1 Year" : `~${paybackYears.toFixed(1)} Years`;
            if (!isFinite(paybackYears) || paybackYears > 20) paybackText = "See Consultation";

            paybackPeriodDisplay.textContent = paybackText;
        }

        monthlyBillInput.addEventListener('input', updateCalculator);
        packageSelect.addEventListener('change', updateCalculator);

        // Initialize
        updateCalculator();
    }
});
