// Database schema types (removed drizzle imports for mobile)

// TypeScript interfaces for mobile app
export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  avatar?: string;
  bio?: string;
  role: string;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  city: string;
  imageUrl?: string;
  images?: string[];
  location?: string;
  views: number;
  likes: number;
  sold: boolean;
  userId: string;
  approved: boolean;
  createdAt: string | Date;
}


export const categories = [
  { id: "vehicles", nameFA: "وسایط نقلیه", namePS: "موټرونه", nameEN: "Vehicles", icon: "🚗", subcategories: [
    { id: "cars", nameFA: "خودرو", nameEN: "Cars" },
    { id: "motorcycles", nameFA: "موتورسیکلت", nameEN: "Motorcycles" }
  ] },
  { id: "realestate", nameFA: "املاک", namePS: "ملکیت", nameEN: "Real Estate", icon: "🏠", subcategories: [
    { id: "houses", nameFA: "خانه", nameEN: "Houses" },
    { id: "apartments", nameFA: "آپارتمان", nameEN: "Apartments" },
    { id: "land", nameFA: "زمین", nameEN: "Land" },
    { id: "commercial", nameFA: "تجاری", nameEN: "Commercial" }
  ] },
  { id: "electronics", nameFA: "الکترونیکی", namePS: "بریښنایی", nameEN: "Electronics", icon: "📱", subcategories: [
    { id: "phones", nameFA: "تلفن همراه", nameEN: "Mobile Phones" },
    { id: "laptops", nameFA: "لپ تاپ", nameEN: "Laptops" }
  ] },
  { id: "jewelry", nameFA: "جواهرات", namePS: "ګاڼې", nameEN: "Jewelry", icon: "💎", subcategories: [
    { id: "rings", nameFA: "انگشتر", nameEN: "Rings" },
    { id: "necklaces", nameFA: "گردنبند", nameEN: "Necklaces" }
  ] },
  { 
    id: "mens-clothes", 
    nameFA: "لباس مردانه", 
    namePS: "نارینه جامې", 
    nameEN: "Men's Clothes", 
    icon: "👔",
    subcategories: [
      { id: "shirts", nameFA: "پیراهن", nameEN: "Shirts" },
      { id: "pants", nameFA: "شلوار", nameEN: "Pants" },
      { id: "suits", nameFA: "کت و شلوار", nameEN: "Suits" },
      { id: "shoes", nameFA: "کفش", nameEN: "Shoes" }
    ]
  },
  { 
    id: "womens-clothes", 
    nameFA: "لباس زنانه", 
    namePS: "ښځینه جامې", 
    nameEN: "Women's Clothes", 
    icon: "👗",
    subcategories: [
      { id: "dresses", nameFA: "لباس", nameEN: "Dresses" },
      { id: "hijab", nameFA: "حجاب", nameEN: "Hijab" },
      { id: "shoes-women", nameFA: "کفش زنانه", nameEN: "Women's Shoes" },
      { id: "accessories", nameFA: "لوازم جانبی", nameEN: "Accessories" }
    ]
  },
  { id: "cosmetics", nameFA: "لوازم آرایشی زنانه", namePS: "د ښځو زینت سامان", nameEN: "Women's Cosmetics", icon: "💄", subcategories: [
    { id: "makeup", nameFA: "آرایش", nameEN: "Makeup" },
    { id: "skincare", nameFA: "مراقبت پوست", nameEN: "Skincare" },
    { id: "perfume", nameFA: "عطر", nameEN: "Perfume" },
    { id: "hair-care", nameFA: "مراقبت مو", nameEN: "Hair Care" }
  ] },
  { id: "kids-clothes", nameFA: "لباس اطفال", namePS: "ماشومانو جامې", nameEN: "Kids' Clothes", icon: "👶", subcategories: [
    { id: "baby-clothes", nameFA: "لباس نوزاد", nameEN: "Baby Clothes" },
    { id: "boys-clothes", nameFA: "لباس پسرانه", nameEN: "Boys Clothes" },
    { id: "girls-clothes", nameFA: "لباس دخترانه", nameEN: "Girls Clothes" },
    { id: "kids-shoes", nameFA: "کفش بچه گانه", nameEN: "Kids Shoes" }
  ] },
  { id: "books", nameFA: "آموزش", namePS: "زده کړه", nameEN: "Education", icon: "📚", subcategories: [
    { id: "textbooks", nameFA: "کتاب درسی", nameEN: "Textbooks" },
    { id: "novels", nameFA: "رمان", nameEN: "Novels" },
    { id: "religious", nameFA: "کتاب مذهبی", nameEN: "Religious Books" },
    { id: "children-books", nameFA: "کتاب کودکان", nameEN: "Children Books" }
  ] },
  { id: "kids", nameFA: "لوازم کودک", namePS: "د ماشوم سامان", nameEN: "Kids' Items", icon: "🧸", subcategories: [
    { id: "toys", nameFA: "اسباب بازی", nameEN: "Toys" },
    { id: "baby-care", nameFA: "مراقبت نوزاد", nameEN: "Baby Care" },
    { id: "strollers", nameFA: "کالسکه", nameEN: "Strollers" },
    { id: "car-seats", nameFA: "صندلی ماشین", nameEN: "Car Seats" }
  ] },
  { 
    id: "home", 
    nameFA: "لوازم خانگی", 
    namePS: "د کور سامان", 
    nameEN: "Home Items", 
    icon: "🛋️",
    subcategories: [
      { id: "furniture", nameFA: "مبلمان", nameEN: "Furniture" },
      { id: "kitchen", nameFA: "آشپزخانه", nameEN: "Kitchen" },
      { id: "decoration", nameFA: "دکوراسیون", nameEN: "Decoration" },
      { id: "appliances", nameFA: "لوازم برقی", nameEN: "Appliances" }
    ]
  },
  { id: "jobs", nameFA: "استخدام", namePS: "دنده", nameEN: "Jobs", icon: "💼" },
  { id: "services", nameFA: "خدمات", namePS: "خدمات", nameEN: "Services", icon: "🛠️" },
  { id: "games", nameFA: "سرگرمی", namePS: "تفریح", nameEN: "Entertainment", icon: "🎮" },
  { id: "sports", nameFA: "ورزشی", namePS: "ورزش", nameEN: "Sports", icon: "⚽" },
  { id: "food", nameFA: "مواد خوراکی", namePS: "خوراکي توکي", nameEN: "Food", icon: "🍎" },
  { id: "dried-fruits", nameFA: "میوه خشک", namePS: "وچ میوه", nameEN: "Dried Fruits", icon: "🥜" },
] as const;

export const cities = [
   {
     id: "1",
     nameFA: "بدخشان",
     namePS: "بدخشان",
     nameEN: "badakhshan",
     icon: "🏛️",
     image: "http://31.97.73.248:8443/png/badakshan.png",
    districts: [
    { id: "101", nameFA: "ارغنج‌خواه", nameEN: "arghanj_khwa" },
    { id: "102", nameFA: "ارگو", nameEN: "argo" },
    { id: "103", nameFA: "بهارک", nameEN: "baharak" },
    { id: "104", nameFA: "درایم", nameEN: "darayim" },
    { id: "105", nameFA: "فیض آباد", nameEN: "fayzabad" },
    { id: "106", nameFA: "اشکاشم", nameEN: "ishkashim" },
    { id: "107", nameFA: "جرم", nameEN: "jurm" },
    { id: "108", nameFA: "خاش", nameEN: "khash" },
    { id: "109", nameFA: "خواهان", nameEN: "khwahan" },
    { id: "111", nameFA: "کشم", nameEN: "kishim" },
    { id: "112", nameFA: "کوهستان", nameEN: "kohistan" },
    { id: "113", nameFA: "کوف‌آب", nameEN: "kuf_ab" },
    { id: "114", nameFA: "کران و منجان", nameEN: "kuran_wa_munjan" },
    { id: "117", nameFA: "راغستان", nameEN: "ragh" },
    { id: "118", nameFA: "شهر بزرگ", nameEN: "shahri_buzurg" },
    { id: "119", nameFA: "شکی", nameEN: "shekay" },
    { id: "121", nameFA: "شغنان", nameEN: "shighnan" },
    { id: "122", nameFA: "شهدا", nameEN: "shuhada" },
    { id: "123", nameFA: "تگاب", nameEN: "tagab" },
    { id: "124", nameFA: "تیشکان", nameEN: "tishkan" },
    { id: "125", nameFA: "واخان", nameEN: "wakhan" },
    { id: "126", nameFA: "وردوج", nameEN: "wurduj" },
    { id: "127", nameFA: "یفتل پایین", nameEN: "yaftali_sufla" },
    { id: "128", nameFA: "یمگان", nameEN: "yamgan" },
    { id: "129", nameFA: "یاوان", nameEN: "yawan" },
    { id: "130", nameFA: "زیباک", nameEN: "zebak" },
    { id: "131", nameFA: "درواز", nameEN: "darwaz" },
    { id: "132", nameFA: "دروازه بالا", nameEN: "darwaz_e_bala" }
    ]
  },
  {
    id: "2",
    nameFA: "بغلان",
    namePS: "بغلان",
    nameEN: "baghlan",
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/baghlan.png",
    districts: [
    { id: "201", nameFA: "اندراب", nameEN: "andarab" },
    { id: "203", nameFA: "بغلان جدید", nameEN: "baghlani_jadid" },
    { id: "204", nameFA: "برکه", nameEN: "burka" },
    { id: "205", nameFA: "دهانه غوری", nameEN: "dahana_i_ghuri" },
    { id: "206", nameFA: "ده صلاح", nameEN: "dih_salah" },
    { id: "207", nameFA: "دوشی", nameEN: "dushi" },
    { id: "208", nameFA: "فرنگ و غارو", nameEN: "farang_wa_gharu" },
    { id: "209", nameFA: "گذرگاه نور", nameEN: "guzargahi_nur" },
    { id: "211", nameFA: "خنجان", nameEN: "khinjan" },
    { id: "212", nameFA: "خوست و فرنگ", nameEN: "khost_wa_fereng" },
    { id: "213", nameFA: "جلگه", nameEN: "khwaja_hijran" },
    { id: "214", nameFA: "نهرین", nameEN: "nahrin" },
    { id: "215", nameFA: "پل حصار", nameEN: "puli_hisar" },
    { id: "216", nameFA: "پل خمری", nameEN: "puli_khumri" },
    { id: "217", nameFA: "تاله و برفک", nameEN: "tala_wa_barfak" }
    ]
  },
  {
    id: "3",
    nameFA: "کندز",
    namePS: "کندز",
    nameEN: "kunduz",
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/kunduz.png",
    districts: [
    { id: "301", nameFA: "علی آباد", nameEN: "ali_abad" },
    { id: "303", nameFA: "چهار دره", nameEN: "chahar_dara" },
    { id: "304", nameFA: "امام صاحب", nameEN: "imam_sahib" },
    { id: "305", nameFA: "خان آباد", nameEN: "khan_abad" },
    { id: "306", nameFA: "کندوز", nameEN: "ku_kunduz" },
    { id: "307", nameFA: "قلعه زال", nameEN: "qalay_i_zal" },
    { id: "308", nameFA: "دشت ارچی", nameEN: "dasht_e_archi" }
    ]
  },
  { 
    id: "4", 
    nameFA: "تخار", 
    namePS: "تخار", 
    nameEN: "takhar", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/takhar.png",
    districts: [
    { id: "401", nameFA: "بهارک", nameEN: "tk_baharak" },
    { id: "402", nameFA: "بنگی", nameEN: "bangi" },
    { id: "403", nameFA: "چاه آب", nameEN: "chah_ab" },
    { id: "404", nameFA: "چال", nameEN: "chal" },
    { id: "405", nameFA: "درقد", nameEN: "darqad" },
    { id: "406", nameFA: "دشت قلعه", nameEN: "dashti_qala" },
    { id: "407", nameFA: "فرخار", nameEN: "farkhar" },
    { id: "408", nameFA: "هزار سموچ", nameEN: "hazar_sumuch" },
    { id: "409", nameFA: "اشکمش", nameEN: "ishkamish" },
    { id: "411", nameFA: "کل افغان", nameEN: "kalafgan" },
    { id: "412", nameFA: "خواجه بهاءالدین", nameEN: "khwaja_baha_wuddin" },
    { id: "413", nameFA: "خواجه غار", nameEN: "khwaja_ghar" },
    { id: "414", nameFA: "نمک آب", nameEN: "namak_ab" },
    { id: "415", nameFA: "روستاق", nameEN: "rustaq" },
    { id: "416", nameFA: "تالقان", nameEN: "taluqan" },
    { id: "417", nameFA: "ورسج", nameEN: "warsaj" },
    { id: "418", nameFA: "ینگی قلعه", nameEN: "yangi_qala" }
    ]
  },
  { 
    id: "5", 
    nameFA: "بلخ", 
    namePS: "بلخ", 
    nameEN: "balkh", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/balkh.png",
    districts: [
    { id: "501", nameFA: "بلخ", nameEN: "bk_balkh" },
    { id: "503", nameFA: "چهار کنت", nameEN: "chahar_kint" },
    { id: "504", nameFA: "چمتال", nameEN: "chimtal" },
    { id: "505", nameFA: "دولت آباد", nameEN: "dawlatabad" },
    { id: "506", nameFA: "دهدادای", nameEN: "dihdadi" },
    { id: "507", nameFA: "کلدار", nameEN: "kaldar" },
    { id: "508", nameFA: "خلم", nameEN: "khulmi" },
    { id: "509", nameFA: "کشنده", nameEN: "kishindih" },
    { id: "511", nameFA: "مارمل", nameEN: "marmul" },
    { id: "512", nameFA: "مزار شریف", nameEN: "mazar_e_sharif" },
    { id: "513", nameFA: "نهر شاهی", nameEN: "nahri_shahi" },
    { id: "514", nameFA: "شولگره", nameEN: "sholgara" },
    { id: "515", nameFA: "شور تپه", nameEN: "shortepa" },
    { id: "516", nameFA: "زاری", nameEN: "zari" },
    { id: "517", nameFA: "شهرک حیرتان", nameEN: "shahrak_e_hayratan" },
    { id: "518", nameFA: "چهار بولک", nameEN: "chahar_bolak" }
    ]
  },
  { 
    id: "6", 
    nameFA: "فاریاب", 
    namePS: "فاریاب", 
    nameEN: "faryab", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/faryab.png",
    districts: [
    { id: "601", nameFA: "المار", nameEN: "almar" },
    { id: "602", nameFA: "اندخوی", nameEN: "andkhoy" },
    { id: "603", nameFA: "بلچراغ", nameEN: "bilchiragh" },
    { id: "604", nameFA: "دولت آباد", nameEN: "dawlat_abad" },
    { id: "605", nameFA: "گزیوان", nameEN: "gurziwan" },
    { id: "606", nameFA: "خان چارباغ", nameEN: "khani_chahar_bagh" },
    { id: "607", nameFA: "خواجه سبز پوش ولی", nameEN: "khwaja_sabz_posh" },
    { id: "608", nameFA: "کوهستان", nameEN: "fr_kohistan" },
    { id: "609", nameFA: "میمنه", nameEN: "maymana" },
    { id: "611", nameFA: "پشتون کوت", nameEN: "pashtun_kot" },
    { id: "612", nameFA: "قرم قل", nameEN: "qaramqol" },
    { id: "613", nameFA: "قیصار", nameEN: "qaysar" },
    { id: "614", nameFA: "قرغان", nameEN: "qurghan" },
    { id: "615", nameFA: "شیرین تگاب", nameEN: "shirin_tagab" }
    ]
  },
  { 
    id: "7", 
    nameFA: "جوزجان", 
    namePS: "جوزجان", 
    nameEN: "jawzjan", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/jawzjan.png",
    districts: [
    { id: "701", nameFA: "آقچه", nameEN: "aqcha" },
    { id: "702", nameFA: "درزاب", nameEN: "darzab" },
    { id: "703", nameFA: "فیض آباد", nameEN: "jw_fayzabad" },
    { id: "704", nameFA: "خم آب", nameEN: "khamyab" },
    { id: "705", nameFA: "خانقاه", nameEN: "khaniqa" },
    { id: "706", nameFA: "خواچه دوکوه", nameEN: "khwaja_du_koh" },
    { id: "707", nameFA: "مردیان", nameEN: "mardyan" },
    { id: "708", nameFA: "منگجک", nameEN: "mingajik" },
    { id: "709", nameFA: "قرقین", nameEN: "qarqin" },
    { id: "710", nameFA: "قوش تپه", nameEN: "qush_tepa" },
    { id: "711", nameFA: "شبرغان", nameEN: "shibirghan" }
    ]
  },
  { 
    id: "8", 
    nameFA: "سمنگان", 
    namePS: "سمنگان", 
    nameEN: "samangan", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/samangan.png",
    districts: [
    { id: "801", nameFA: "ایبک", nameEN: "aybak" },
    { id: "802", nameFA: "دره صوف بالا", nameEN: "dara_i_sufi_balla" },
    { id: "803", nameFA: "دره صوف پایین", nameEN: "dara_i_sufi_payan" },
    { id: "804", nameFA: "فیروز نخچیر", nameEN: "feroz_nakhchir" },
    { id: "805", nameFA: "حضرت سلطان", nameEN: "hazrati_sultan" },
    { id: "806", nameFA: "خرم و سرباغ", nameEN: "khuram_wa_sarbagh" },
    { id: "807", nameFA: "روی دوآب", nameEN: "ruyi_du_ab" }
    ]
  },
  { 
    id: "9", 
    nameFA: "سرپل", 
    namePS: "سرپل", 
    nameEN: "sar_e_pol", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/sari-pul.png",
    districts: [
    { id: "901", nameFA: "بلخاب", nameEN: "balkhab" },
    { id: "902", nameFA: "گوسفندی", nameEN: "gosfandi" },
    { id: "903", nameFA: "کوهستانات", nameEN: "kohistanat" },
    { id: "904", nameFA: "سنچارک", nameEN: "sangcharak" },
    { id: "905", nameFA: "سرپل", nameEN: "sar_e_pul" },
    { id: "906", nameFA: "صیاد", nameEN: "sayyad" },
    { id: "907", nameFA: "سوزمه قلعه", nameEN: "sozma_qala" }
    ]
  },
  {
    id: "10",
    nameFA: "کابل",
    namePS: "کابل",
    nameEN: "kabul",
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/kabul.png",
    districts: [
    { id: "1001", nameFA: "بگرامی", nameEN: "bagrami" },
    { id: "1002", nameFA: "چهار آسیاب", nameEN: "chahar_asyab" },
    { id: "1003", nameFA: "ده سبز", nameEN: "deh_sabz" },
    { id: "1004", nameFA: "فرزه", nameEN: "farza" },
    { id: "1005", nameFA: "گل دره", nameEN: "guldara" },
    { id: "1006", nameFA: "استالف", nameEN: "istalif" },
    { id: "1007", nameFA: "کابل", nameEN: "kb_kabul" },
    { id: "1008", nameFA: "کلکان", nameEN: "kalakan" },
    { id: "1009", nameFA: "خاک جبار", nameEN: "khaki_jabbar" },
    { id: "1011", nameFA: "میر بچه کوت", nameEN: "mir_bacha_kot" },
    { id: "1012", nameFA: "موسهی", nameEN: "mussahi" },
    { id: "1013", nameFA: "پغمان", nameEN: "paghman" },
    { id: "1014", nameFA: "قره‌باغ", nameEN: "qarabagh" },
    { id: "1015", nameFA: "شکر دره", nameEN: "shakardara" },
    { id: "1016", nameFA: "سروبی", nameEN: "surobi" }
    ]
  },
  { 
    id: "11", 
    nameFA: "کاپیسا", 
    namePS: "کاپیسا", 
    nameEN: "kapisa", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/kapisa.png",
    districts: [
    { id: "1101", nameFA: "اله سائی", nameEN: "alasay" },
    { id: "1102", nameFA: "حصه اول کوهستان", nameEN: "hesa_awal_kohistan" },
    { id: "1103", nameFA: "حصه دوم کوهستان", nameEN: "hesa_duwum_kohistan" },
    { id: "1104", nameFA: "کوه بند", nameEN: "koh_band" },
    { id: "1105", nameFA: "محمود راقی", nameEN: "mahmud_raqi" },
    { id: "1106", nameFA: "نجراب", nameEN: "nijrab" },
    { id: "1107", nameFA: "تگاب", nameEN: "kp_tagab" }
    ]
  },
  { 
    id: "12", 
    nameFA: "لوگر", 
    namePS: "لوگر", 
    nameEN: "logar", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/logar.png",
    districts: [
    { id: "1201", nameFA: "ازره", nameEN: "azra" },
    { id: "1202", nameFA: "برکی برک", nameEN: "baraki_barak" },
    { id: "1203", nameFA: "چرغ", nameEN: "charkh" },
    { id: "1204", nameFA: "خروار", nameEN: "kharwar" },
    { id: "1205", nameFA: "خوشی", nameEN: "khoshi" },
    { id: "1206", nameFA: "محمد آغه", nameEN: "mohammad_agha" },
    { id: "1207", nameFA: "پل علم", nameEN: "pul_i_alam" }
    ]
  },
  { 
    id: "13", 
    nameFA: "پنجشیر", 
    namePS: "پنجشیر", 
    nameEN: "panjshir", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/panjsher.png",
    districts: [
    { id: "1301", nameFA: "انابه", nameEN: "anaba" },
    { id: "1302", nameFA: "بازارک", nameEN: "bazarak" },
    { id: "1303", nameFA: "دره", nameEN: "darah" },
    { id: "1305", nameFA: "پریان", nameEN: "paryan" },
    { id: "1306", nameFA: "روخه", nameEN: "rokha" },
    { id: "1307", nameFA: "شتل", nameEN: "shotul" },
    { id: "1308", nameFA: "حصه اول", nameEN: "hisa_i_awal" }
    ]
  },
  { 
    id: "14", 
    nameFA: "پروان", 
    namePS: "پروان", 
    nameEN: "parwan", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/parwan.png",
    districts: [
    { id: "1401", nameFA: "بگرام", nameEN: "bagram" },
    { id: "1402", nameFA: "چاریکار", nameEN: "chaharikar" },
    { id: "1404", nameFA: "جبل السراج", nameEN: "jabal_saraj" },
    { id: "1405", nameFA: "کوه صافی", nameEN: "kohi_safi" },
    { id: "1406", nameFA: "سالنگ", nameEN: "salang" },
    { id: "1407", nameFA: "سید خیل", nameEN: "sayed_khel" },
    { id: "1408", nameFA: "شیخ علی", nameEN: "shekh_ali" },
    { id: "1410", nameFA: "سرخ پارسا", nameEN: "surkhi_parsa" },
    { id: "1411", nameFA: "حصه اول کوهستانات", nameEN: "hisa_e_awale_kohistanat" },
    { id: "1412", nameFA: "سیاه گرد", nameEN: "syah_gerd" }
    ]
  },
  { 
    id: "15", 
    nameFA: "میدان وردک", 
    namePS: "میدان وردک", 
    nameEN: "wardak", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/wardak.png",
    districts: [
    { id: "1501", nameFA: "چک وردک", nameEN: "chaki_wardak" },
    { id: "1502", nameFA: "دایمیرداد", nameEN: "day_mirdad" },
    { id: "1503", nameFA: "حصه اول بهسود", nameEN: "hisa_i_awali_bihsud" },
    { id: "1504", nameFA: "جغتو", nameEN: "jaghatu" },
    { id: "1505", nameFA: "جلریز", nameEN: "jalrez" },
    { id: "1506", nameFA: "مرکز بهسود", nameEN: "markazi_bihsud" },
    { id: "1507", nameFA: "میدان شهر", nameEN: "maydan_shahr" },
    { id: "1508", nameFA: "نرخ", nameEN: "nirkh" },
    { id: "1509", nameFA: "سید آباد", nameEN: "saydabad" }
    ]
  },
  { 
    id: "16", 
    nameFA: "کنر", 
    namePS: "کنر", 
    nameEN: "kunar", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/kunar.png",
    districts: [
    { id: "1601", nameFA: "اسد آباد", nameEN: "asadabad" },
    { id: "1602", nameFA: "برکنر", nameEN: "bar_kunar" },
    { id: "1603", nameFA: "چپه دره", nameEN: "chapa_dara" },
    { id: "1604", nameFA: "چوکی", nameEN: "chawkay" },
    { id: "1605", nameFA: "دانگام", nameEN: "dangam" },
    { id: "1606", nameFA: "دره پیچ", nameEN: "dara_i_pech" },
    { id: "1607", nameFA: "غازی آباد", nameEN: "ghaziabad" },
    { id: "1608", nameFA: "خاص کنر", nameEN: "khas_kunar" },
    { id: "1609", nameFA: "مروره", nameEN: "marawara" },
    { id: "1610", nameFA: "نرنگ", nameEN: "narang_wa_badil" },
    { id: "1611", nameFA: "ناری", nameEN: "nari" },
    { id: "1612", nameFA: "نارگل", nameEN: "nurgal" },
    { id: "1613", nameFA: "شیگل و شیلتن", nameEN: "shaygal_wa_shiltan" },
    { id: "1614", nameFA: "سرکانی", nameEN: "sirkanay" },
    { id: "1615", nameFA: "وته پور", nameEN: "wata_pur" }
    ]
  },
  { 
    id: "17", 
    nameFA: "لغمان", 
    namePS: "لغمان", 
    nameEN: "laghman", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/laghman.png",
    districts: [
    { id: "1701", nameFA: "علینگار", nameEN: "alingar" },
    { id: "1702", nameFA: "علیشنگ", nameEN: "alishing" },
    { id: "1704", nameFA: "دولت شاه", nameEN: "dawlat_shah" },
    { id: "1705", nameFA: "مهترلام", nameEN: "mihtarlam" },
    { id: "1706", nameFA: "قرغه‌ئی", nameEN: "qarghayi" }
    ]
  },
  { 
    id: "18", 
    nameFA: "ننگرهار", 
    namePS: "ننگرهار", 
    nameEN: "nangarhar", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/nangarhar.png",
    districts: [
    { id: "1801", nameFA: "اچین", nameEN: "achin" },
    { id: "1802", nameFA: "بتی کوت", nameEN: "bati_kot" },
    { id: "1803", nameFA: "بهسود", nameEN: "behsud" },
    { id: "1804", nameFA: "چپرهار", nameEN: "chaparhar" },
    { id: "1805", nameFA: "دره نور", nameEN: "dara_i_nur" },
    { id: "1806", nameFA: "ده بالا", nameEN: "dih_bala" },
    { id: "1807", nameFA: "در بابا", nameEN: "dur_baba" },
    { id: "1808", nameFA: "گوشته", nameEN: "goshta" },
    { id: "1809", nameFA: "حصارک", nameEN: "hisarak" },
    { id: "1810", nameFA: "جلال آباد", nameEN: "jalalabad" },
    { id: "1811", nameFA: "کامه", nameEN: "kama" },
    { id: "1812", nameFA: "خوگیانی", nameEN: "khogyani" },
    { id: "1813", nameFA: "کوت", nameEN: "kot" },
    { id: "1814", nameFA: "کوز کنر", nameEN: "kuz_kunar" },
    { id: "1815", nameFA: "لعل پور", nameEN: "lal_pur" },
    { id: "1816", nameFA: "مهمند دره", nameEN: "muhmand_dara" },
    { id: "1817", nameFA: "نازیان", nameEN: "nazyan" },
    { id: "1818", nameFA: "پچیرواگام", nameEN: "pachir_wa_agam" },
    { id: "1819", nameFA: "رودات", nameEN: "rodat" },
    { id: "1820", nameFA: "شیرزاد", nameEN: "sherzad" },
    { id: "1821", nameFA: "شینوار", nameEN: "shinwar" },
    { id: "1822", nameFA: "سرخ رود", nameEN: "surkh_rod" }
    ]
  },
  { 
    id: "19", 
    nameFA: "نورستان", 
    namePS: "نورستان", 
    nameEN: "nuristan", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/nuristan.png",
    districts: [
    { id: "1901", nameFA: "برگ متال", nameEN: "bargi_matal" },
    { id: "1902", nameFA: "دو آب", nameEN: "du_ab" },
    { id: "1903", nameFA: "کامدیش", nameEN: "kamdesh" },
    { id: "1904", nameFA: "مندول", nameEN: "mandol" },
    { id: "1905", nameFA: "نورگرام", nameEN: "nurgaram" },
    { id: "1906", nameFA: "پارون", nameEN: "parun" },
    { id: "1907", nameFA: "وامه", nameEN: "wama" },
    { id: "1908", nameFA: "وایگل", nameEN: "waygal" }
    ]
  },
  { 
    id: "20", 
    nameFA: "بادغیس", 
    namePS: "بادغیس", 
    nameEN: "badghis", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/badghis.png",
    districts: [
    { id: "2001", nameFA: "آب کمری", nameEN: "ab_kamari" },
    { id: "2002", nameFA: "غورماچ", nameEN: "ghormach" },
    { id: "2003", nameFA: "جوند", nameEN: "jawand" },
    { id: "2004", nameFA: "مقر", nameEN: "muqur" },
    { id: "2005", nameFA: "بالا مرغاب", nameEN: "murghab" },
    { id: "2006", nameFA: "قادس", nameEN: "qadis" },
    { id: "2007", nameFA: "قلعه نو", nameEN: "qala_i_naw" }
    ]
  },
  { 
    id: "21", 
    nameFA: "بامیان", 
    namePS: "بامیان", 
    nameEN: "bamyan", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/bamyan.png",
    districts: [
    { id: "2101", nameFA: "بامیان", nameEN: "bm_bamyan" },
    { id: "2102", nameFA: "کهمرد", nameEN: "kahmard" },
    { id: "2103", nameFA: "پنجاب", nameEN: "panjab" },
    { id: "2104", nameFA: "سیغان", nameEN: "sayghan" },
    { id: "2105", nameFA: "شیبر", nameEN: "shibar" },
    { id: "2106", nameFA: "ورس", nameEN: "waras" },
    { id: "2107", nameFA: "یکاولنگ", nameEN: "yakawlang" }
    ]
  },
  { 
    id: "22", 
    nameFA: "فراه", 
    namePS: "فراه", 
    nameEN: "farah", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/farah.png",
    districts: [
    { id: "2201", nameFA: "انار دره", nameEN: "anar_dara" },
    { id: "2202", nameFA: "بکوا", nameEN: "bakwa" },
    { id: "2203", nameFA: "بالا بلوک", nameEN: "bala_buluk" },
    { id: "2204", nameFA: "فراه", nameEN: "fr_farah" },
    { id: "2205", nameFA: "گلستان", nameEN: "gulistan" },
    { id: "2206", nameFA: "خاک سفید", nameEN: "khaki_safed" },
    { id: "2207", nameFA: "لاش و جوین", nameEN: "lash_wa_juwayn" },
    { id: "2208", nameFA: "پر چمن", nameEN: "pur_chaman" },
    { id: "2209", nameFA: "پشت رود", nameEN: "pusht_rod" },
    { id: "2211", nameFA: "قلعه کاه", nameEN: "qala_i_kah" },
    { id: "2212", nameFA: "شیب کوه", nameEN: "shib_koh" }
    ]
  },
  { 
    id: "23", 
    nameFA: "غور", 
    namePS: "غور", 
    nameEN: "ghor", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/ghor.png",
    districts: [
    { id: "2301", nameFA: "چغچران", nameEN: "chaghcharan" },
    { id: "2302", nameFA: "چارسده", nameEN: "charsada" },
    { id: "2303", nameFA: "دولت یار", nameEN: "dawlat_yar" },
    { id: "2304", nameFA: "دو لینه", nameEN: "du_layna" },
    { id: "2305", nameFA: "لعل و سرجنگل", nameEN: "lal_wa_sarjangal" },
    { id: "2306", nameFA: "پسابند", nameEN: "pasaband" },
    { id: "2307", nameFA: "ساغر", nameEN: "saghar" },
    { id: "2308", nameFA: "شهرک", nameEN: "shahrak" },
    { id: "2309", nameFA: "تیوره", nameEN: "taywara" },
    { id: "2310", nameFA: "تولک", nameEN: "tulak" }
    ]
  },
  {
    id: "24",
    nameFA: "هرات",
    namePS: "هرات",
    nameEN: "herat",
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/herat.png",
    districts: [
    { id: "2401", nameFA: "ادرسکن", nameEN: "adraskan" },
    { id: "2402", nameFA: "چشت شریف", nameEN: "chishti_sharif" },
    { id: "2403", nameFA: "فارسی", nameEN: "farsi" },
    { id: "2404", nameFA: "غوریان", nameEN: "ghoryan" },
    { id: "2405", nameFA: "گلران", nameEN: "gulran" },
    { id: "2406", nameFA: "گذره", nameEN: "guzara" },
    { id: "2407", nameFA: "هرات", nameEN: "hr_herat" },
    { id: "2408", nameFA: "انجیل", nameEN: "injil" },
    { id: "2409", nameFA: "کرخ", nameEN: "karukh" },
    { id: "2410", nameFA: "کهسان", nameEN: "kohsan" },
    { id: "2411", nameFA: "کشک", nameEN: "kushk" },
    { id: "2412", nameFA: "کشک کهنه", nameEN: "kushki_kuhna" },
    { id: "2413", nameFA: "اوبه", nameEN: "obe" },
    { id: "2414", nameFA: "پشتون زرغون", nameEN: "pashtun_zarghun" },
    { id: "2415", nameFA: "شیندند", nameEN: "shindand" },
    { id: "2416", nameFA: "زنده جان", nameEN: "zinda_jan" }
    ]
  },
  { 
    id: "25", 
    nameFA: "غزنی", 
    namePS: "غزنی", 
    nameEN: "ghazni", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/ghazni.png",
    districts: [
    { id: "2501", nameFA: "آب بند", nameEN: "ab_band" },
    { id: "2502", nameFA: "اجرستان", nameEN: "ajristan" },
    { id: "2503", nameFA: "اندر", nameEN: "andar" },
    { id: "2504", nameFA: "ده‌یک", nameEN: "dih_yak" },
    { id: "2505", nameFA: "گیلان", nameEN: "gelan" },
    { id: "2507", nameFA: "گیرو", nameEN: "giro" },
    { id: "2509", nameFA: "جاغوری", nameEN: "jaghuri" },
    { id: "2511", nameFA: "خواجه عمری", nameEN: "khwaja_umari" },
    { id: "2512", nameFA: "مالستان", nameEN: "malistan" },
    { id: "2513", nameFA: "مقر", nameEN: "gz_muqur" },
    { id: "2514", nameFA: "ناوه", nameEN: "nawa" },
    { id: "2515", nameFA: "ناور", nameEN: "nawur" },
    { id: "2516", nameFA: "قره باغ", nameEN: "gz_qarabagh" },
    { id: "2517", nameFA: "رشیدان", nameEN: "rashidan" },
    { id: "2518", nameFA: "واغز", nameEN: "waghaz" },
    { id: "2519", nameFA: "زنه خان", nameEN: "zana_khan" },
    { id: "2520", nameFA: "شهید ولی محمدی", nameEN: "wali_muhammadi_shahid" }
    ]
  },
  { 
    id: "26", 
    nameFA: "خوست", 
    namePS: "خوست", 
    nameEN: "khost", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/khost.png",
    districts: [
    { id: "2601", nameFA: "باک", nameEN: "bak" },
    { id: "2602", nameFA: "گربز", nameEN: "gurbuz" },
    { id: "2603", nameFA: "جاجی میدان", nameEN: "jaji_maydan" },
    { id: "2605", nameFA: "مندوزی", nameEN: "mandozai" },
    { id: "2606", nameFA: "موسی خیل", nameEN: "musa_khel" },
    { id: "2607", nameFA: "نادر شاه کوت", nameEN: "nadir_shah_kot" },
    { id: "2608", nameFA: "قلندر", nameEN: "qalandar" },
    { id: "2609", nameFA: "صبری", nameEN: "sabari" },
    { id: "2610", nameFA: "شمل", nameEN: "shamal" },
    { id: "2611", nameFA: "سپیره", nameEN: "spera" },
    { id: "2612", nameFA: "تنی", nameEN: "tani" },
    { id: "2613", nameFA: "تیریزائی", nameEN: "tere_zayi" },
    { id: "2614", nameFA: "خوست", nameEN: "matun_shar" }
    ]
  },
  { 
    id: "27", 
    nameFA: "پکتیا", 
    namePS: "پکتیا", 
    nameEN: "paktya", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/paktia.png",
    districts: [
    { id: "2701", nameFA: "احمد آباد", nameEN: "ahmadabad" },
    { id: "2702", nameFA: "چمکنی", nameEN: "chamkani" },
    { id: "2703", nameFA: "دندپتان", nameEN: "dand_wa_patan" },
    { id: "2704", nameFA: "گردیز", nameEN: "gardez" },
    { id: "2707", nameFA: "لجه احمد خیل", nameEN: "lazha_ahmad_khel" },
    { id: "2708", nameFA: "سید کرم", nameEN: "sayed_karam" },
    { id: "2709", nameFA: "شواک", nameEN: "shwak" },
    { id: "2711", nameFA: "زرمت", nameEN: "zurmat" },
    { id: "2712", nameFA: "علی خیل", nameEN: "ali_khel" },
    { id: "2713", nameFA: "زدران", nameEN: "zadran" }
    ]
  },
  { 
    id: "28", 
    nameFA: "پکتیکا", 
    namePS: "پکتیکا", 
    nameEN: "paktika", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/paktika.png",
    districts: [
    { id: "2801", nameFA: "برمل", nameEN: "barmal" },
    { id: "2802", nameFA: "دیله", nameEN: "dila" },
    { id: "2803", nameFA: "گیان", nameEN: "gayan" },
    { id: "2804", nameFA: "گومل", nameEN: "gomal" },
    { id: "2805", nameFA: "جانی خیل", nameEN: "jani_khel" },
    { id: "2807", nameFA: "نکه", nameEN: "nika" },
    { id: "2808", nameFA: "اومنه", nameEN: "omna" },
    { id: "2809", nameFA: "سر روضه", nameEN: "sar_hawza" },
    { id: "2810", nameFA: "سروبی", nameEN: "sarobi" },
    { id: "2811", nameFA: "شرنه", nameEN: "sharan" },
    { id: "2812", nameFA: "تروو", nameEN: "terwa" },
    { id: "2813", nameFA: "ارگون", nameEN: "urgun" },
    { id: "2814", nameFA: "وازه‌خواه", nameEN: "waza_khwa" },
    { id: "2815", nameFA: "ورممی", nameEN: "wor_mamay" },
    { id: "2816", nameFA: "یحیی خیل", nameEN: "yahya_khel" },
    { id: "2817", nameFA: "یوسف خیل", nameEN: "yosuf_khel" },
    { id: "2818", nameFA: "زرغون شهر", nameEN: "zarghun_shahr" },
    { id: "2819", nameFA: "زیروک", nameEN: "ziruk" },
    { id: "2820", nameFA: "زلمات", nameEN: "zulmat" }
    ]
  },
  { 
    id: "29", 
    nameFA: "دایکندی", 
    namePS: "دایکندی", 
    nameEN: "daykundi", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/daykundi.png",
    districts: [
    { id: "2901", nameFA: "گیزاب", nameEN: "gizab" },
    { id: "2902", nameFA: "اشترلی", nameEN: "ishtarlay" },
    { id: "2903", nameFA: "کجران", nameEN: "kajran" },
    { id: "2904", nameFA: "خدیر", nameEN: "khadir" },
    { id: "2905", nameFA: "گیتی", nameEN: "kiti" },
    { id: "2906", nameFA: "میرامور", nameEN: "miramor" },
    { id: "2907", nameFA: "نیلی", nameEN: "nili" },
    { id: "2908", nameFA: "سنگ تخت", nameEN: "sangtakht" },
    { id: "2909", nameFA: "شهرستان", nameEN: "shahristan" }
    ]
  },
  { 
    id: "30", 
    nameFA: "هلمند", 
    namePS: "هلمند", 
    nameEN: "helmand", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/helmand.png",
    districts: [
    { id: "3001", nameFA: "بغران", nameEN: "baghran" },
    { id: "3002", nameFA: "دیشو", nameEN: "dishu" },
    { id: "3003", nameFA: "گرمسیر", nameEN: "garmsir" },
    { id: "3005", nameFA: "کجکی", nameEN: "kajaki" },
    { id: "3007", nameFA: "لشکرگاه", nameEN: "lashkargah" },
    { id: "3009", nameFA: "موسی قلعه", nameEN: "musa_qala" },
    { id: "3010", nameFA: "ناد علی", nameEN: "nad_ali" },
    { id: "3011", nameFA: "ناوه بارکزائی", nameEN: "nawa_i_barakzayi" },
    { id: "3012", nameFA: "نوزاد", nameEN: "nawzad" },
    { id: "3013", nameFA: "سنگین", nameEN: "sangin" },
    { id: "3014", nameFA: "واشیر", nameEN: "washir" },
    { id: "3015", nameFA: "نهرالسراج", nameEN: "nahr_e_saraj" }
    ]
  },
  {
    id: "31",
    nameFA: "کندهار",
    namePS: "کندهار",
    nameEN: "kandahar",
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/kandhar.png",
    districts: [
    { id: "3101", nameFA: "ارغنداب", nameEN: "arghandab" },
    { id: "3102", nameFA: "ارغستان", nameEN: "arghistan" },
    { id: "3103", nameFA: "دامان", nameEN: "daman" },
    { id: "3104", nameFA: "غورک", nameEN: "ghorak" },
    { id: "3105", nameFA: "کندهار", nameEN: "kn_kandahar" },
    { id: "3106", nameFA: "خاکریز", nameEN: "khakrez" },
    { id: "3107", nameFA: "معروف", nameEN: "maruf" },
    { id: "3108", nameFA: "میوند", nameEN: "maywand" },
    { id: "3109", nameFA: "میانشین", nameEN: "miyan_nasheen" },
    { id: "3110", nameFA: "نیش", nameEN: "naish" },
    { id: "3111", nameFA: "پنجوائی", nameEN: "panjwaye" },
    { id: "3112", nameFA: "ریگستان", nameEN: "reg" },
    { id: "3113", nameFA: "شاه‌ولی کوت", nameEN: "shah_wali_kot" },
    { id: "3114", nameFA: "شورابک", nameEN: "shorabak" },
    { id: "3115", nameFA: "سپین بولدک", nameEN: "spin_boldak" },
    { id: "3116", nameFA: "ژری", nameEN: "zhari" }
    ]
  },
  { 
    id: "32", 
    nameFA: "نیمروز", 
    namePS: "نیمروز", 
    nameEN: "nimroz", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/nimroz.png",
    districts: [
    { id: "3201", nameFA: "چهار برجک", nameEN: "chahar_burjak" },
    { id: "3202", nameFA: "چخانسور", nameEN: "chakhansur" },
    { id: "3203", nameFA: "کنگ", nameEN: "kang" },
    { id: "3204", nameFA: "خاش رود", nameEN: "khash_rod" },
    { id: "3205", nameFA: "زرنج", nameEN: "zaranj" }
    ]
  },
  { 
    id: "33", 
    nameFA: "ارزگان", 
    namePS: "ارزگان", 
    nameEN: "uruzgan", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/uruzgan.png",
    districts: [
    { id: "3301", nameFA: "چوره", nameEN: "chora" },
    { id: "3302", nameFA: "دهراوود", nameEN: "deh_rahwod" },
    { id: "3303", nameFA: "خاص ارزگان", nameEN: "khas_uruzgan" },
    { id: "3304", nameFA: "شهید حساس", nameEN: "shahidi_hassas" },
    { id: "3305", nameFA: "ترینکوت", nameEN: "tarin_kowt" }
    ]
  },
  { 
    id: "34", 
    nameFA: "زابل", 
    namePS: "زابل", 
    nameEN: "zabul", 
    icon: "🏛️",
    image: "http://31.97.73.248:8443/images/provinces/zabul.png",
    districts: [
    { id: "3402", nameFA: "اتغر", nameEN: "atghar" },
    { id: "3403", nameFA: "دایچوپان", nameEN: "daychopan" },
    { id: "3404", nameFA: "کاکر", nameEN: "kakar" },
    { id: "3405", nameFA: "میزان", nameEN: "mizan" },
    { id: "3406", nameFA: "نوبهار", nameEN: "naw_bahar" },
    { id: "3407", nameFA: "قلات", nameEN: "qalat" },
    { id: "3408", nameFA: "شاه جوی", nameEN: "shah_joy" },
    { id: "3409", nameFA: "شملزائی", nameEN: "shamulzayi" },
    { id: "3410", nameFA: "شینکی", nameEN: "shinkay" },
    { id: "3411", nameFA: "ترنگ و جلدک", nameEN: "tarnak_wa_jaldak" }
    ]
  }
] as const;
