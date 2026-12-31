window.DeviceDatabase = {
  brands: {
    Samsung: [
      {model:"Galaxy A14", codes:["SM-A145","SM-A146"], chipset:"Exynos 850 أو MediaTek Helio G80 حسب النسخة", android:"Android 13 عند الإطلاق"},
      {model:"Galaxy A13", codes:["SM-A135","SM-A137"], chipset:"Exynos 850 أو MediaTek Helio G80 حسب النسخة", android:"Android 12 عند الإطلاق"},
      {model:"Galaxy A15", codes:["SM-A155","SM-A156"], chipset:"MediaTek Helio G99 أو Dimensity 6100+ حسب النسخة", android:"Android 14 عند الإطلاق"},
      {model:"Galaxy S21", codes:["SM-G991"], chipset:"Exynos 2100 أو Snapdragon 888 حسب المنطقة", android:"Android 11 عند الإطلاق"},
      {model:"Galaxy S22", codes:["SM-S901"], chipset:"Exynos 2200 أو Snapdragon 8 Gen 1 حسب المنطقة", android:"Android 12 عند الإطلاق"}
    ],
    Xiaomi: [
      {model:"Redmi Note 12", codes:[], chipset:"Snapdragon 685 أو Helio G88 حسب النسخة", android:"Android 13 عند الإطلاق"},
      {model:"Redmi Note 13", codes:[], chipset:"Snapdragon 685 أو Helio G99 حسب النسخة", android:"Android 13 عند الإطلاق"},
      {model:"Poco X5", codes:[], chipset:"Snapdragon 695", android:"Android 12 عند الإطلاق"}
    ],
    Huawei: [
      {model:"P30", codes:[], chipset:"Kirin 980", android:"Android 9 عند الإطلاق"},
      {model:"P40", codes:[], chipset:"Kirin 990 5G", android:"Android 10 عند الإطلاق"},
      {model:"Nova 9", codes:[], chipset:"Snapdragon 778G 4G", android:"Android 11 عند الإطلاق"}
    ],
    Oppo: [
      {model:"A16", codes:[], chipset:"MediaTek Helio G35 أو G80 حسب النسخة", android:"Android 11 عند الإطلاق"},
      {model:"A17", codes:[], chipset:"MediaTek Helio G35", android:"Android 12 عند الإطلاق"},
      {model:"A57", codes:[], chipset:"MediaTek Helio G35 أو Snapdragon 435 حسب النسخة", android:"Android 12 عند الإطلاق"}
    ],
    Vivo: [
      {model:"Y21", codes:[], chipset:"Helio P35 أو Snapdragon 680 حسب النسخة", android:"Android 11 عند الإطلاق"},
      {model:"Y22", codes:[], chipset:"MediaTek Helio G85", android:"Android 12 عند الإطلاق"},
      {model:"Y35", codes:[], chipset:"Snapdragon 680", android:"Android 11 عند الإطلاق"}
    ],
    Tecno: [
      {model:"Spark 10", codes:[], chipset:"MediaTek Helio G37 أو G88 حسب النسخة", android:"Android 13 عند الإطلاق"},
      {model:"Spark 20", codes:[], chipset:"MediaTek Helio G85", android:"Android 13 عند الإطلاق"},
      {model:"Camon 20", codes:[], chipset:"MediaTek Helio G85", android:"Android 13 عند الإطلاق"}
    ],
    Infinix: [
      {model:"Hot 30", codes:[], chipset:"Helio G88 أو Helio G99 حسب النسخة", android:"Android 13 عند الإطلاق"},
      {model:"Hot 40", codes:[], chipset:"MediaTek Helio G88", android:"Android 13 عند الإطلاق"},
      {model:"Note 30", codes:[], chipset:"MediaTek Helio G99", android:"Android 13 عند الإطلاق"}
    ],
    Realme: [
      {model:"C55", codes:[], chipset:"MediaTek Helio G88", android:"Android 13 عند الإطلاق"},
      {model:"C53", codes:[], chipset:"Unisoc Tiger T612", android:"Android 13 عند الإطلاق"},
      {model:"11 Pro", codes:[], chipset:"MediaTek Dimensity 7050", android:"Android 13 عند الإطلاق"}
    ]
  },

  getDeviceInfo(brand, model) {
    const device = this.find(brand, model);
    if (!device) return null;
    return {
      brand,
      model: device.model,
      codes: device.codes,
      chipset: device.chipset || 'غير موثق',
      android: device.android || 'غير موثق'
    };
  },

  getModels(brand) {
    return this.brands[brand] || [];
  },

  find(brand, model) {
    const value = model.trim().toLowerCase();
    return this.getModels(brand).find(device =>
      device.model.toLowerCase() === value ||
      device.codes.some(code => code.toLowerCase() === value)
    ) || null;
  },

  searchCode(code) {
    const value = code.trim().toLowerCase();
    for (const [brand, devices] of Object.entries(this.brands)) {
      const device = devices.find(item =>
        item.codes.some(itemCode =>
          itemCode.toLowerCase() === value
        )
      );
      if (device) return {brand, ...device};
    }
    return null;
  }
};
