window.FirmwareLab = {
  brands: {
    Samsung: ['Galaxy A14','Galaxy A13','Galaxy A15','Galaxy S21','Galaxy S22'],
    Xiaomi: ['Redmi Note 12','Redmi Note 13','Poco X5','Redmi 13'],
    Huawei: ['P30','P40','Nova 9','Y9'],
    Oppo: ['A16','A17','A57','Reno 8'],
    Vivo: ['Y21','Y22','Y35','V23'],
    Tecno: ['Spark 10','Spark 20','Camon 20','Pova 5'],
    Infinix: ['Hot 30','Hot 40','Note 30','Zero 30'],
    Realme: ['C55','C53','11 Pro','Narzo 60']
  },

  search() {
    const brand = document.getElementById('fwBrand').value;
    const model = document.getElementById('fwModel').value.trim();
    const out = document.getElementById('fwResult');

    if (!model) {
      out.textContent = 'أدخل موديل الهاتف أولاً.';
      return;
    }

    const device = window.DeviceDatabase?.find(brand, model);
    const codes = device?.codes?.length ? device.codes.join(', ') : 'غير متوفر حالياً';

    out.textContent =
      'FIRMWARE SEARCH REPORT\n' +
      'Model codes: ' + codes + '\n' +
      'Brand: ' + brand + '\n' +
      'Model: ' + model + '\n\n' +
      'يجب التأكد من رقم الموديل الكامل والمنطقة وإصدار Bootloader قبل اختيار النظام.\n\n' +
      'Samsung: https://www.samsung.com/support/\n' +
      'Xiaomi: https://new.c.mi.com/global/\n' +
      'Huawei: https://consumer.huawei.com/support/\n' +
      'Oppo: https://support.oppo.com/\n' +
      'Vivo: https://www.vivo.com/en/support\n' +
      'Tecno: https://www.tecno-mobile.com/support/\n' +
      'Infinix: https://www.infinixmobility.com/\n' +
      'Realme: https://www.realme.com/support\n\n' +
      'لم يتم تنزيل أو تفليش أي ملف.';
  },

  loadModels() {
    const brand = document.getElementById('fwBrand').value;
    const select = document.getElementById('fwModel');
    select.innerHTML = '<option value="">اختر الموديل</option>';
    (window.DeviceDatabase ? window.DeviceDatabase.getModels(brand).map(d => d.model) : (this.brands[brand] || [])).forEach(model => {
      const option = document.createElement('option');
      option.value = model;
      option.textContent = model;
      select.appendChild(option);
    });
  }
};
