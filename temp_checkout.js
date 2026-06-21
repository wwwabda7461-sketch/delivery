let pendingOrderText = '';
let pendingOrderTotal = 0;
let selectedRating = 5;

// Handle rating stars click
document.addEventListener('click', (e) => {
    if (e.target.closest('#ratingStars i')) {
        const star = e.target.closest('#ratingStars i');
        const val = parseInt(star.getAttribute('data-val'));
        selectedRating = val;
        document.querySelectorAll('#ratingStars i').forEach(s => {
            if (parseInt(s.getAttribute('data-val')) <= val) {
                s.classList.remove('fa-regular');
                s.classList.add('fa-solid');
                s.style.color = '#ffd700';
            } else {
                s.classList.remove('fa-solid');
                s.classList.add('fa-regular');
                s.style.color = 'var(--text-muted)';
            }
        });
    }
});

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) { alert('السلة فارغة! يرجى إضافة وجبات.'); return; }
    
    const name = customerNameInput.value.trim();
    const phone = customerPhoneInput.value.trim();
    const address = customerAddressInput.value.trim();
    const paymentMethod = paymentMethodSelect.value;
    const notesInput = document.getElementById('customerNotes');
    const notes = notesInput ? notesInput.value.trim() : '';

    if (!name || !phone || !address || !paymentMethod || !userLocationLink) {
        return; // HTML5 validation will handle this
    }

    const restaurantName = cart[0].resName;
    
    // Generate Invoice HTML
    let invoiceHtml = `
        <div style="border-bottom:1px dashed var(--border-color); padding-bottom:10px; margin-bottom:10px;">
            <p style="margin-bottom:5px;"><strong>المطعم:</strong> ${restaurantName}</p>
            <p style="margin-bottom:5px;"><strong>الاسم:</strong> ${name}</p>
            <p style="margin-bottom:5px;"><strong>رقم الهاتف:</strong> ${phone}</p>
            <p style="margin-bottom:5px;"><strong>العنوان:</strong> ${address}</p>
        </div>
        <table style="width:100%; border-collapse:collapse; margin-bottom:10px;">
    `;

    let orderText = `*طلب جديد من تطبيق الدرجاج نت* 🍔\n`;
    orderText += `*المطعم:* ${restaurantName}\n`;
    orderText += `-------------------\n`;

    let total = 0;
    cart.forEach(item => {
        orderText += `🔹 ${item.name} × ${item.qty} = ${(item.price * item.qty).toLocaleString()} ريال\n`;
        total += item.price * item.qty;
        invoiceHtml += `<tr><td style="padding:5px 0;">${item.name} <span style="color:var(--text-muted); font-size:0.9rem;">(×${item.qty})</span></td><td style="text-align:left; padding:5px 0; font-weight:bold;">${(item.price * item.qty).toLocaleString()} ريال</td></tr>`;
    });
    
    invoiceHtml += `</table>`;
    invoiceHtml += `<div style="border-top:1px dashed var(--border-color); padding-top:10px; font-weight:bold; font-size:1.2rem; display:flex; justify-content:space-between; color:var(--primary);"><span>الإجمالي:</span> <span>${total.toLocaleString()} ريال</span></div>`;

    orderText += `-------------------\n`;
    orderText += `💰 *الإجمالي:* ${total.toLocaleString()} ريال\n`;
    orderText += `💳 *طريقة الدفع:* ${paymentMethod}\n\n`;
    orderText += `👤 *الزبون:* ${name}\n`;
    orderText += `📞 *رقم التواصل:* ${phone}\n`;
    orderText += `📍 *العنوان:* ${address}\n`;
    if (notes) {
        orderText += `📝 *ملاحظات:* ${notes}\n`;
    }
    orderText += `\n🔗 *رابط الموقع الجغرافي:*\n${userLocationLink}\n`;

    pendingOrderText = orderText;
    pendingOrderTotal = total;

    // Show invoice modal
    document.getElementById('invoiceContent').innerHTML = invoiceHtml;
    // Reset stars
    selectedRating = 0;
    document.querySelectorAll('#ratingStars i').forEach(s => {
        s.classList.remove('fa-solid');
        s.classList.add('fa-regular');
        s.style.color = 'var(--text-muted)';
    });

    document.getElementById('invoiceModal').style.display = 'flex';
});

if(document.getElementById('confirmInvoiceBtn')) {
    document.getElementById('confirmInvoiceBtn').addEventListener('click', () => {
        const name = customerNameInput.value.trim();
        const restaurantName = cart[0].resName;

        let adminData = JSON.parse(localStorage.getItem('adeneats_admin')) || {
            dailyOrders: 0, dailyIncome: 0, monthlyOrders: 0, monthlyIncome: 0, ordersHistory: []
        };
        adminData.dailyOrders++;
        adminData.dailyIncome += pendingOrderTotal;
        adminData.monthlyOrders++;
        adminData.monthlyIncome += pendingOrderTotal;
        adminData.ordersHistory.push({
            id: Date.now(), date: new Date().toLocaleString('ar-EG'),
            restaurant: restaurantName, customerName: name, total: pendingOrderTotal, status: 'مكتمل', items: cart
        });
        localStorage.setItem('adeneats_admin', JSON.stringify(adminData));

        if (selectedRating > 0) {
            pendingOrderText += `\n⭐ *تقييم الزبون للخدمة:* ${selectedRating} نجوم\n`;
        }

        const encodedText = encodeURIComponent(pendingOrderText);
        const whatsappNumber = "967778933892";
        
        document.getElementById('invoiceModal').style.display = 'none';

        if (userDevicePreference === 'mobile') {
            window.location.href = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedText}`;
        } else {
            window.open(`https://web.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedText}`, '_blank');
        }
    });
}
