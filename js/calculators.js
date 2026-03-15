// Exported pure financial mathematics matching the reference app

const COMMISSION_RATE = 0.0112; // 1.12%

// Formatting utility matching the exact app formatting (commas, 1 decimal place)
function formatValue(value) {
    const roundedValue = Math.round(value * 10) / 10;
    return roundedValue.toFixed(1).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function roundToOne(value) {
    return Math.round(value * 10) / 10;
}

function calculateProfitLoss(buyParam, qtyParam, sellParam) {
    const buy = parseFloat(buyParam) || 0;
    const qty = parseInt(qtyParam) || 0;
    const sell = parseFloat(sellParam) || 0;

    // Purchase calculations
    const purchaseValue = roundToOne(buy * qty);
    const commissionBuy = roundToOne(purchaseValue * COMMISSION_RATE);
    const costOfPurchase = roundToOne(purchaseValue + commissionBuy);

    // Sales calculations
    const salesValue = roundToOne(sell * qty);
    const commissionSell = roundToOne(salesValue * COMMISSION_RATE);
    const salesProceeds = roundToOne(salesValue - commissionSell);

    // Break Even Calculation
    const breakEvenSell = (costOfPurchase > 0 && qty > 0) ?
        roundToOne(costOfPurchase / (qty * (1 - COMMISSION_RATE))) : 0;

    let netProfit = roundToOne(salesProceeds - costOfPurchase);
    let profitPercent = 0;

    // Dynamic handling of break-even exact match
    if (breakEvenSell > 0 && Math.abs(sell - breakEvenSell) < 0.05) {
        netProfit = 0;
        profitPercent = 0;
    } else {
        if (costOfPurchase > 0) {
            profitPercent = (netProfit / costOfPurchase) * 100;
        }
    }

    // Prepare target calculations (-25% to +25%)
    const targets = [];
    const percentages = [5, 10, 15, 20, 25];

    // Profit Targets
    percentages.forEach(p => {
        const profitMultiplier = 1 + (p / 100);
        const profitSellPrice = roundToOne(breakEvenSell * profitMultiplier);

        const pv = roundToOne(profitSellPrice * qty);
        const cs = roundToOne(pv * COMMISSION_RATE);
        const sp = roundToOne(pv - cs);

        let pAmount = roundToOne(sp - costOfPurchase);
        if (Math.abs(pAmount) < 0.05) pAmount = 0;

        targets.push({ type: 'profit', percent: p, sellPrice: profitSellPrice, amount: pAmount });
    });

    // Loss Targets
    percentages.forEach(p => {
        const lossMultiplier = 1 - (p / 100);
        const lossSellPrice = roundToOne(breakEvenSell * lossMultiplier);

        const lv = roundToOne(lossSellPrice * qty);
        const cs = roundToOne(lv * COMMISSION_RATE);
        const sp = roundToOne(lv - cs);

        let lAmount = roundToOne(sp - costOfPurchase);
        if (Math.abs(lAmount) < 0.05) lAmount = 0;

        targets.push({ type: 'loss', percent: p, sellPrice: lossSellPrice, amount: lAmount });
    });

    return {
        inputs: { buy, qty, sell },
        breakEvenSell,
        costOfPurchase,
        salesProceeds,
        netProfit,
        profitPercent,
        commissionBuy,
        commissionSell,
        purchaseValue,
        salesValue,
        targets
    };
}
