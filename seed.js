export const cities = [
  {slug:'aktobe',name:'Актобе',intro:'Qatty Tatty в Актобе — место для неспешных встреч, десертов и любимых напитков.',branches:4},
  {slug:'almaty',name:'Алматы',intro:'Откройте для себя меню Qatty Tatty в Алматы.',branches:4},
  {slug:'astana',name:'Астана',intro:'Загляните за десертами и напитками Qatty Tatty в столице.',branches:1},
  {slug:'karaganda',name:'Караганда',intro:'Qatty Tatty в Караганде — кафе для сладких пауз.',branches:1},
  {slug:'taldykorgan',name:'Талдыкорган',intro:'Найдите ближайшую точку Qatty Tatty в Талдыкоргане.',branches:1}
]
export const branches = [
 {id:'a1',city:'aktobe',name:'Абилкайыр хана, 52в/1',address:'Проспект Абилкайыр хана, 52в/1, Актобе, Казахстан',hours:'Ежедневно, 10:00–00:00',format:'Двухэтажное кафе',capacity:'До 36 посадочных мест',phone:'+77066996667'},
 {id:'a2',city:'aktobe',name:'ТРЦ Aqtobe Mall',address:'Проспект Абилкайыр хана, 40А, Актобе, Казахстан',hours:'Ежедневно, 10:00–22:00',format:'Точка в торговом центре, преимущественно на вынос'},
 {id:'a3',city:'aktobe',name:'Санкибай батыра, 14/1',address:'Проспект Санкибай батыра, 14/1 (14Д), Актобе, Казахстан',hours:'Уточняйте у филиала',format:'Кафе-кондитерская'},
 {id:'a4',city:'aktobe',name:'Улица Каныша Сатпаева',address:'Улица Каныша Сатпаева, Актобе, Казахстан',hours:'Уточняйте у филиала',format:'Кондитерская'},
 {id:'al1',city:'almaty',name:'Проспект Абая, 109а',address:'Проспект Абая, 109а, Алматы, Казахстан',hours:'Ежедневно, 10:00–00:00',format:'Флагманское кафе',phone:'+77078384343'},
 {id:'al2',city:'almaty',name:'MOSKVA Metropolitan',address:'8-й микрорайон, 37/1, Алматы, Казахстан',hours:'Ежедневно, 09:00–23:00',format:'Точка в торговом центре'},
 {id:'al3',city:'almaty',name:'Mall Aport West',address:'Ташкентский тракт, 17к, Алматы, Казахстан',hours:'Ежедневно, 10:00–22:00',format:'Точка в торговом центре'},
 {id:'al4',city:'almaty',name:'Улица Ескараева, 30',address:'Улица Ескараева, 30, Алматы, Казахстан',hours:'Ежедневно, 10:00–00:00',format:'Кафе-кондитерская'},
 {id:'as1',city:'astana',name:'Проспект Республики, 3/2',address:'Проспект Республики, 3/2, Астана, Казахстан',hours:'Ежедневно, 11:00–00:00',format:'Кафе / доставка'},
 {id:'k1',city:'karaganda',name:'Улица Букетова, 3/2',address:'Улица Букетова, 3/2, ЖК «Атамура», Караганда, Казахстан',hours:'Ежедневно, 11:00–01:00',format:'Кафе',capacity:'До 50 посадочных мест'},
 {id:'t1',city:'taldykorgan',name:'Улица Ильяса Жансугурова, 218',address:'Улица Ильяса Жансугурова, 218, Талдыкорган, Казахстан',hours:'Согласно расписанию торгового центра или филиала',format:'Филиал Qatty Tatty'}
]
const base='/assets/brand-and-products/products/'
export const categories = ['Панкейки','Десерты','Bubble Tea','Ube','Кофе','Смузи','Йогурт-дринки','Чай','Коктейли']
export const products = [
 {id:'pancake-nutella',name:'Панкейк «Нутелла и банан»',category:'Панкейки',price:1590,image:base+'pancakes/WhatsApp Image 2026-11-30 at 00.32.44.jpeg',description:'Нежный японский панкейк с кремом и бананом.'},
 {id:'pancake-oreo',name:'Панкейк «Орео»',category:'Панкейки',price:1490,image:base+'pancakes/WhatsApp Image 2026-11-30 at 00.32.44.jpeg',description:'Воздушный панкейк с кремом и вкусом печенья Oreo.'},
 {id:'pancake-berry',name:'Панкейк «Ягодный»',category:'Панкейки',price:1490,image:base+'pancakes/WhatsApp Image 2026-11-30 at 00.32.44.jpeg',description:'Панкейк с ягодным акцентом.'},
 {id:'pancake-snickers',name:'Панкейк «Сникерс»',category:'Панкейки',price:1590,image:base+'pancakes/WhatsApp Image 2026-11-30 at 00.32.43 (5).jpeg',description:'Крем, арахис и карамельный вкус.'},
 {id:'pancake-bota',name:'Панкейк «Бота Миа»',category:'Панкейки',price:1490,image:base+'pancakes/WhatsApp Image 2026-11-30 at 00.32.43 (2).jpeg',description:'Японский панкейк с клубничным вкусом.'},
 {id:'pancake-zheka',name:'Панкейк «Жека»',category:'Панкейки',price:1590,image:base+'pancakes/WhatsApp Image 2026-11-30 at 00.32.42.jpeg',description:'Панкейк с нежным кремом.'},
 {id:'pancake-alish',name:'Панкейк «Алиш»',category:'Панкейки',price:1590,image:base+'pancakes/WhatsApp Image 2026-11-30 at 00.32.43 (1).jpeg',description:'Карамельный вкус с арахисовыми нотами.'},
 {id:'pancake-saya',name:'Панкейк «Сая»',category:'Панкейки',price:1490,image:base+'pancakes/WhatsApp Image 2026-11-30 at 00.32.43.jpeg',description:'Панкейк со вкусом Oreo.'},
 {id:'pancake-pistachio',name:'Пуперский панкейк',category:'Панкейки',price:1590,image:base+'pancakes/WhatsApp Image 2026-11-30 at 00.32.43 (4).jpeg',description:'Панкейк с фисташковым вкусом.' },
 {id:'pancake-raffaello',name:'Панкейк «Рафаэлло»',category:'Панкейки',price:1490,image:base+'pancakes/WhatsApp Image 2026-11-30 at 00.32.44 (1).jpeg',description:'Кокосовый крем и нежная текстура.'},
 {id:'dessert-mochi',name:'Моти',category:'Десерты',price:1290,image:base+'desserts/WhatsApp Image 2026-11-30 at 00.35.53.jpeg',description:'Нежный десерт в нескольких вкусах.'},
 {id:'dessert-panna',name:'Панна котик',category:'Десерты',price:1690,image:base+'desserts/panna kotik.jpeg',description:'Милый десерт с нежной текстурой.'},
 {id:'ube-strawberry',name:'Клубничный Ube',category:'Ube',price:1990,image:base+'ube menu/klubnika ube.jpeg',description:'Клубника и убе. Объём 500 мл.'},
 {id:'ube-mango',name:'Манго Ube',category:'Ube',price:1990,image:base+'ube menu/mango ube.jpeg',description:'Манго и убе. Объём 500 мл.'},
 {id:'ube-matcha',name:'Матча Манго Ube',category:'Ube',price:1990,image:base+'ube menu/ube matcha mango QT.jpeg',description:'Матча, манго и убе. Объём 500 мл.'},
 {id:'ube-latte',name:'Ube Latte',category:'Ube',price:1390,image:base+'ube menu/ube latte QT.jpeg',description:'Ванильный напиток с убе. Объём 350 мл.'},
 {id:'bubble-tea',name:'Bubble Tea',category:'Bubble Tea',price:null,image:base+'drinks/bubble tea/bubble tea qatty tatty.jpeg',description:'Линейка Bubble Tea с разными вкусами.'},
 {id:'bubble-tea-2',name:'Bubble Tea — микс вкусов',category:'Bubble Tea',price:null,image:base+'drinks/bubble tea/bubble tea qatty tatty 2.jpeg',description:'Разнообразие вкусов Bubble Tea.'},
 {id:'coffee-classic',name:'Кофе',category:'Кофе',price:890,image:base+'drinks/coffee/coffee qatty tatty.jpeg',description:'Классические кофейные напитки.' },
 {id:'ice-coffee',name:'Айс-кофе',category:'Кофе',price:1090,image:base+'drinks/coffee/ice coffee qatty tatty.jpeg',description:'Освежающий кофе со льдом.'},
 {id:'smoothie',name:'Смузи',category:'Смузи',price:1890,image:base+'drinks/smuzzi/smuzi qatty tatty.jpeg',description:'Фруктовые смузи объёмом 500 мл.'},
 {id:'yogurt-drink',name:'Yogurt Drinks',category:'Йогурт-дринки',price:1390,image:base+'drinks/yogurt drinks/yogurt drink qatty tatty.jpeg',description:'Йогуртовые напитки с разными вкусами.'},
 {id:'tea',name:'Чай',category:'Чай',price:null,image:base+'drinks/tea/qatty tatty tea.jpeg',description:'Чайная карта Qatty Tatty.'},
 {id:'cocktail',name:'Коктейли',category:'Коктейли',price:1390,image:base+'drinks/cocktail/cocktail qatty tatty.jpeg',description:'Коктейли и фраппучино.'}
]
export const deliveryLinks = {
 almaty:[{name:'Wolt',url:'https://wolt.com/ru/kaz/almaty/brand/qatty-tatty'}],
 astana:[{name:'Wolt',url:'https://wolt.com/ru/kaz/nur-sultan/district/central/brand/qatty-tatty'}],
 aktobe:[],karaganda:[],taldykorgan:[]
}
