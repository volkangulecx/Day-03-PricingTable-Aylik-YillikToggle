const billing = document.getElementById('billing');
const lblMonthly = document.getElementById('lblMonthly');
const lblYearly = document.getElementById('lblYearly');


function applyBillingMode(yearly) {
    const prices = document.querySelectorAll('.price');
    prices.forEach(p => {
        const m = p.dataset.monthly;
        const y = p.dataset.yearly;
        const amount = p.querySelector('.amount');
        const period = p.querySelector('.period');
        if (yearly) {
            amount.textContent = y;
            period.textContent = '/yıl';
        } else {
            amount.textContent = m;
            period.textContent = '/ay';
        }
    });
    lblMonthly.classList.toggle('active', !yearly);
    lblYearly.classList.toggle('active', yearly);
    localStorage.setItem('billing', yearly ? 'yearly' : 'monthly');
}


// Başlangıç modu (persisted)
const saved = localStorage.getItem('billing');
const startYearly = saved === 'yearly';
billing.checked = startYearly;
applyBillingMode(startYearly);


billing.addEventListener('change', (e) => {
    applyBillingMode(e.target.checked);
});