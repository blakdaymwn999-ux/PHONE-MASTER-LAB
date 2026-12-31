window.USBScanner = {
  async scan() {
    const result = document.getElementById('result');

    if (!navigator.usb) {
      result.textContent =
        'متصفح USB غير متاح. سنحتاج إلى إضافة دعم USB أصلي عبر Capacitor.';
      return;
    }

    try {
      const devices = await navigator.usb.getDevices();

      if (!devices.length) {
        result.textContent =
          'لم يتم العثور على أجهزة USB ممنوحة الإذن. وصّل الهاتف عبر OTG ثم أعد الفحص.';
        return;
      }

      result.textContent = devices.map((d, i) =>
        `الجهاز ${i + 1}\nVendor ID: ${d.vendorId}\nProduct ID: ${d.productId}`
      ).join('\n\n');
    } catch (e) {
      result.textContent = 'تعذر فحص USB: ' + e.message;
    }
  }
};
