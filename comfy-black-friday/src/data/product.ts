export type Product = {
  id: number;
  title: string;
  code: string;
  price: number;
  oldPrice?: number;
  bonus?: number;
  rating: number;
  reviews: number;
  image: string;
  imageHover?: string;
  imageBest?: string;
  availabilityLabel?: string;
  category: string;
  creditPerMonth?: number;
  specs?: string[];
};

export const products: Product[] = [
  {
    id: 1,
    title: "Смартфон Apple iPhone 14 128Gb Midnight",
    code: "2149337",
    price: 24999,
    oldPrice: 26999,
    bonus: 2000,
    rating: 4.9,
    reviews: 437,
    image:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/cache/5/small_image/270x265/62defc7f46f3fbfc8afcd112227d1181/u/a/uaua_iphone14_midnight_pdp_image_position-1a_2.jpg/w_320",
    imageHover:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/u/a/uaua_iphone14_midnight_pdp_image_position-1b_2.jpg/w_600",
    imageBest: "https://cdn.comfy.ua/media/label/krash_5.svg",
    availabilityLabel: "Товару ще багато",
    category: "Смартфони та телефони",
    creditPerMonth: 1667,
    specs: [
      'Діагональ дисплея: 6,1"',
      "Тип екрану: Super Retina XDR",
      "Модель процесора: Apple A15 Bionic",
      "Основна камера: 12+12 Мп",
    ],
  },
  {
    id: 2,
    title: "Телевізор Samsung QE55Q8FAAUXUA",
    code: "2149000",
    price: 26999,
    oldPrice: 35999,
    bonus: 9000,
    rating: 5.0,
    reviews: 15,
    image:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/cache/5/small_image/270x265/62defc7f46f3fbfc8afcd112227d1181/q/e/qe85q8faauxua_4.jpg/w_320",
    imageHover:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/g/q/gq75q8faauxzg_002_r_perspective1_titan_gray.jpg/w_600",
    imageBest: "https://cdn.comfy.ua/media/label/krash_5.svg",
    availabilityLabel: "Товару ще багато",
    category: "Телевізори та мультимедіа",
    creditPerMonth: 1799,
    specs: [
      'Діагональ: 55"',
      "Тип екрану: QLED",
      "Роздільна здатність: 4K UHD",
      "Smart TV: Tizen",
    ],
  },
  {
    id: 3,
    title: "Пральна машина Daewoo WMS712T3WB44UA",
    code: "2148111",
    price: 12222,
    oldPrice: 18999,
    bonus: 6777,
    rating: 4.2,
    reviews: 36,
    image:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/cache/5/small_image/270x265/62defc7f46f3fbfc8afcd112227d1181/7/1/712_3.jpg/w_320",
    imageHover:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/i/m/img_2598_copy.jpg/w_600",
    imageBest: "https://cdn.comfy.ua/media/label/krash_5.svg",
    availabilityLabel: "Товару лишилось мало",
    category: "Техніка для дому",
    creditPerMonth: 815,
    specs: [
      "Завантаження: 7 кг",
      "Швидкість віджиму: 1200 об/хв",
      "Клас енергоспоживання: А",
      "Тип двигуна: інверторний",
    ],
  },

  {
    id: 4,
    title: "Сковорода універсальна Tefal C3940432 Resist",
    code: "2148222",
    price: 599,
    oldPrice: 999,
    bonus: 400,
    rating: 4.8,
    reviews: 318,
    image:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/_/t/_tefal_c3940432_resist_essential_24_1.jpg/w_600",
    imageHover:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/_/t/_tefal_c3940432_resist_essential_24_3.jpg/w_600",
    imageBest: "https://cdn.comfy.ua/media/label/krash_5.svg",
    availabilityLabel: "Товару ще багато",
    category: "Посуд",
    creditPerMonth: 60,
    specs: [
      "Діаметр: 24 см",
      "Покриття: антипригарне",
      "Сумісна з індукцією",
    ],
  },

  {
    id: 5,
    title: "Пилосос ручний для дому Rowenta RH9AD1WO",
    code: "3008920",
    price: 15999,
    oldPrice: 29999,
    bonus: 14000,
    rating: 4.7,
    reviews: 215,
    image:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/m/e/medium-rwt_rh9ad1wo_neo_h1.jpg/w_600",
    imageHover:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/r/h/rh9lc1wo_1.jpg/w_600",
    imageBest: 
      "https://cdn.comfy.ua/media/label/krash_5.svg",
    availabilityLabel: "Товару ще багато",
    category: "Пилосос",
    creditPerMonth: 60,
    specs: [
      "Діаметр: 24 см",
      "Покриття: антипригарне",
      "Сумісна з індукцією",
    ],
  },
  {
    id: 6,
    title: "Холодильник Samsung RB38C676ES9/UA",
    code: "3045829",
    price: 28499,
    oldPrice: 32899,
    bonus: 4400,
    rating: 4.7,
    reviews: 215,
    image:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/r/b/rb38c675cs9-ef_001_front_silver.jpg/w_1440",
    imageHover:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/r/b/rb38t676cs9-ef_006_front-open-with-food_silver.jpg/w_600",
    imageBest: 
      "https://cdn.comfy.ua/media/label/krash_5.svg",
    availabilityLabel: "Товару ще багато",
    category: "Техніка для дому",
    creditPerMonth: 60,
    specs: [
      "Система охолодження: No Frost",
      "Тип компресора: Інверторний",
      "Габарити (ВхШхГ): 203 х 59,5 х 65,8 см",
      "Клас енергоспоживання: A+",
      "Загальний корисний об'єм холодильника: 385 л"
    ],
  },

  {
    id: 7,
    title: "Набір посуду зі знімною ручкою Tefal L897SA74 Ingenio Emotion 10 пр",
    code: "3008920",
    price: 4599,
    oldPrice: 12199,
    bonus: 7600,
    rating: 4.7,
    reviews: 215,
    image:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/_/t/_tefal_l897sa74_ingenio_emotion_10_-23.jpg/w_600",
    imageHover:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/_/t/_tefal_l897sa74_ingenio_emotion_10__22.png/w_600",
    imageBest: 
      "https://cdn.comfy.ua/media/label/krash_5.svg",
    availabilityLabel: "Товару ще багато",
    category: "Посуд",
    creditPerMonth: 60,
    specs: [
      "Кількість предметів: 10",
      "Матеріал корпусу посуду: Нержавіюча сталь",
      "Комплектація: Ківш – 16 см/1,7 л, Ківш - 20 см/2,7 л, Кришка пластикова – 16 см, Кришка пластикова – 20 см, Кришка скляна - 24 см, Сковорода – 22 см, Сковорода – 26 см, Сотейник - 24 см/3,3 л, Знімна ручка – 2 шт.",
      "Сумісність з побутовою технікою: З газовими плитами, З індукційними плитами, З електричними плитами",
    ],
  },

  {
    id: 8,
    title: "Набір склянок з подвійними стінками Ardesto 350 мл 2 шт (AR2635CP)",
    code: "2133617",
    price: 333,
    oldPrice: 659,
    bonus: 326,
    rating: 4.7,
    reviews: 215,
    image:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/_/a/_ar2635cp_2_.jpg/w_600",
    imageHover:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/i/m/img_2470_12.jpg/w_600",
    imageBest: 
      "https://cdn.comfy.ua/media/label/krash_5.svg",
    availabilityLabel: "Товару ще багато",
    category: "Посуд",
    creditPerMonth: 60,
    specs: [
      "Матеріал посуду: Скло",
      "Об'єм, мл: 350 мл",
      "Кількість предметів, шт: 2",
      "Застосування: Для холодних напоїв, Для чаю, Для гарячих напоїв, Для кави",
    ],
  },

  {
    id: 9,
    title: "Кавомашина Philips EP5547/90",
    code: "2926416",
    price: 31999,
    oldPrice: 49999,
    bonus: 18000,
    rating: 4.7,
    reviews: 215,
    image:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/e/c/ecam220.21.b_front_1_.jpg/w_600",
    imageHover:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/4/_/4_power_image_ecam220.21.b.jpg/w_600",
    imageBest: 
      "https://cdn.comfy.ua/media/label/krash_5.svg",
    availabilityLabel: "Товару ще багато",
    category: "Техніка для кухні",
    creditPerMonth: 60,
    specs: [
      "Тип керування: Сенсорне",
      "Дисплей: Так",
      "Приготування капучіно: Панарело",
      "Запрограмованих напоїв: 5",
      "Одночасне приготування 2-х чашок: Так",
    ],
  },

  {
    id: 10,
    title: "Пилосос ручний для дому Bosch BCS71HYG2",
    code: "3024642",
    price: 17999,
    oldPrice: 26999,
    bonus: 9000,
    rating: 4.7,
    reviews: 215,
    image:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/2/0/20498407_bcs71hyg2_stp_def.jpg/w_600",
    imageHover:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/b/s/bsh-en-bo_hc_t17_bcs712hyg5_bcs71hyg2_general_secimg-01_text_2000x2000ua.jpg/w_600",
    imageBest: 
      "https://cdn.comfy.ua/media/label/krash_5.svg",
    availabilityLabel: "Товару ще багато",
    category: "Техніка для дому",
    creditPerMonth: 60,
    specs: [
      "Вид прибирання: Вологе, Сухе",
      "Час роботи від акумулятора: До 40 хв",
      "Основна насадка:Турбощітка",
      "Додаткові насадки: Насадка 2-в-1 (насадка для меблів та для оббивки), Насадка для вологого прибирання, Насадка для матраца, Насадка з мікрофібри, Щілинна насадка",
      "Об'єм пилозбірника: 0,3 л",
    ],
  },

  {
    id: 11,
    title: "Смартфон Xiaomi Redmi Note 14 6/128 Midnight Black",
    code: "3343974",
    price: 6999,
    oldPrice: 7999,
    bonus: 1000,
    rating: 4.7,
    reviews: 215,
    image:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/o/7/o7-black-front-r1-wallpaper.jpg/w_600",
    imageHover:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/o/7/o7-black-1front-r1-wallpaper.jpg/w_600",
    imageBest: 
      "https://cdn.comfy.ua/media/label/krash_5.svg",
    availabilityLabel: "Товару ще багато",
    category: "Смартфони та телефони",
    creditPerMonth: 60,
    specs: [
      "Діагональ дисплея: 6,67",
      "Тип екрану: Amoled",
      "Модель процесора: MediaTek Helio G99-Ultra",
      "Основна камера: 108+2+2 Мп",
      "Ємність акумулятора: 5500 мАг",
    ],
  },

    {
    id: 12,
    title: "Мультипіч Philips HD9285/90",
    code: "3363796",
    price: 6999,
    oldPrice: 13999,
    bonus: 7000,
    rating: 4.7,
    reviews: 215,
    image:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/_/p/_philips_hd928590.jpg/w_600",
    imageHover:
      "https://scdn.comfy.ua/89fc351a-22e7-41ee-8321-f8a9356ca351/https://cdn.comfy.ua/media/catalog/product/h/d/hd9285_1_2.jpg/w_600",
    imageBest: 
      "https://cdn.comfy.ua/media/label/krash_5.svg",
    availabilityLabel: "Товару ще багато",
    category: "Смартфони та телефони",
    creditPerMonth: 60,
    specs: [
      "Тип керування: Сенсорне",
      "Кількість програм: 8",
      "Споживана потужність, Вт:2000 Вт",
    ],
  },
];

