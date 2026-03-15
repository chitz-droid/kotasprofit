// App DOM Logic
document.addEventListener('DOMContentLoaded', () => {
    // 1. Elements
    const buyPriceInput = document.getElementById('buyPrice');
    const quantityInput = document.getElementById('quantity');
    const sellPriceInput = document.getElementById('sellPrice');

    const costOfPurchaseEl = document.getElementById('costOfPurchase');
    const salesProceedsEl = document.getElementById('salesProceeds');
    const netProfitEl = document.getElementById('netProfit');
    const profitPercentEl = document.getElementById('profitPercent');
    const breakEvenEl = document.getElementById('breakEven');

    const resetBtn = document.getElementById('resetBtn');
    const detailsBtn = document.getElementById('detailsBtn');
    const clearBtns = document.querySelectorAll('.clear-input-btn');

    // Modals
    const detailsModal = document.getElementById('detailsModal');
    const closeDetailsModal = document.getElementById('closeDetailsModal');

    // 2. Events
    [buyPriceInput, quantityInput, sellPriceInput].forEach(input => {
        input.addEventListener('input', runCalculations);
    });

    resetBtn.addEventListener('click', () => {
        buyPriceInput.value = '';
        quantityInput.value = '';
        sellPriceInput.value = '';
        runCalculations();
    });

    clearBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).value = '';
            runCalculations();
        });
    });

    // Details logic
    detailsBtn.addEventListener('click', () => {
        detailsModal.classList.add('active');
        populateDetails();
    });

    closeDetailsModal.addEventListener('click', () => {
        detailsModal.classList.remove('active');
    });

    detailsModal.addEventListener('click', (e) => {
        if (e.target === detailsModal) detailsModal.classList.remove('active');
    });

    // How to Use Toggle Logic
    const howToUseToggle = document.getElementById('howToUseToggle');
    const howToUseContent = document.getElementById('howToUseContent');

    howToUseToggle.addEventListener('click', () => {
        const isExpanded = howToUseToggle.getAttribute('aria-expanded') === 'true';
        howToUseToggle.setAttribute('aria-expanded', !isExpanded);

        if (!isExpanded) {
            howToUseContent.classList.add('expanded');
        } else {
            howToUseContent.classList.remove('expanded');
        }
    });

    // 3. Logic Execution
    function runCalculations() {
        const result = calculateProfitLoss(buyPriceInput.value, quantityInput.value, sellPriceInput.value);

        // Update Main Table
        costOfPurchaseEl.innerText = formatValue(result.costOfPurchase);
        salesProceedsEl.innerText = formatValue(result.salesProceeds);
        netProfitEl.innerText = formatValue(result.netProfit);
        profitPercentEl.innerText = `${formatValue(result.profitPercent)}%`;
        breakEvenEl.innerText = formatValue(result.breakEvenSell);

        // Styling for Net Profit based on value
        if (result.netProfit >= 0) {
            netProfitEl.className = 'value-cell text-green profit-loss-outline-green';
            profitPercentEl.className = 'value-cell text-green';
        } else {
            netProfitEl.className = 'value-cell text-red profit-loss-outline-red';
            profitPercentEl.className = 'value-cell text-red';
        }

        // Update Target Table
        document.getElementById('targetSell_BE').innerText = formatValue(result.breakEvenSell);

        // Render target values
        result.targets.forEach(t => {
            const sellEl = document.getElementById(`targetSell_${(t.type === 'loss' ? '-' : '')}${t.percent}`);
            const profitEl = document.getElementById(`targetProfit_${(t.type === 'loss' ? '-' : '')}${t.percent}`);

            if (sellEl && profitEl) {
                sellEl.innerText = formatValue(t.sellPrice);
                profitEl.innerText = formatValue(t.amount);
            }
        });
    }

    // Initialize with placeholders
    runCalculations();

    // Population of Details Modal
    function populateDetails() {
        const result = calculateProfitLoss(buyPriceInput.value, quantityInput.value, sellPriceInput.value);
        document.getElementById('modalPurchaseCost').innerText = `Rs. ${formatValue(result.purchaseValue)}`;
        document.getElementById('modalCommissionBuy').innerText = `Rs. ${formatValue(result.commissionBuy)}`;
        document.getElementById('modalCostOfPurchase').innerText = `Rs. ${formatValue(result.costOfPurchase)}`;
        document.getElementById('modalSalesValue').innerText = `Rs. ${formatValue(result.salesValue)}`;
        document.getElementById('modalCommissionSell').innerText = `Rs. ${formatValue(result.commissionSell)}`;
        document.getElementById('modalSalesProceeds').innerText = `Rs. ${formatValue(result.salesProceeds)}`;

        const mNetProfit = document.getElementById('modalNetProfit');
        mNetProfit.innerText = `Rs. ${formatValue(result.netProfit)}`;
        mNetProfit.className = `result-value ${result.netProfit >= 0 ? 'text-green' : 'text-red'}`;

        const mPercent = document.getElementById('modalProfitPercent');
        mPercent.innerText = `${formatValue(result.profitPercent)}%`;
        mPercent.className = `result-value ${result.netProfit >= 0 ? 'text-green' : 'text-red'}`;

        document.getElementById('modalBreakEven').innerText = `Rs. ${formatValue(result.breakEvenSell)}`;
    }
});
