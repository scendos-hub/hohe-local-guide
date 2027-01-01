// Categories are independent of the marker icon. Keep the canonical places.json names here.
const guideFilterTags = {
  // Explicitly listed Korean dishes only. Do not infer a cuisine from missing tags.
  kr: ["신솔돈","재벌국수","육전식당 신설동본점","비비밀","육전제면소","나정순할매쭈꾸미","동신곱창 신설동본점","미옥숯불구이","오팔식당 신설역점","용두동 쭈꾸미 본점","안목 성수","소문난성수감자탕","달맞이광장바베큐 본점","필동면옥","우래옥","마복림할머니집","명동교자 본점","원조순희네빈대떡","삼청동수제비","금돼지식당","오일제","능동미나리 신용산점","계월","안암","할매집","광화문국밥","큰손분식당","고른햇살","이공김밥 안암본점","원할머니보쌈족발 본점","옥천옥","유자유김치떡볶이 본점","동우설렁탕 본점","비양지식당","삼성통닭 본점","나그네파전","어머니대성집","호반","서령 본점","무교동 북어국집","충무집","애성회관","꿉당 성수점","깡통만두","영춘옥","철철복집","진주회관","부촌육회","은주정","계림","하동관 명동본점","양미옥 남대문점","옥동식 합정","청진옥","산촌 인사동","큰기와집","을지면옥","연해장","사랑방칼국수","묵정","발우공양"],


  groupMeal: ["신솔돈","육전식당 신설동본점","나정순할매쭈꾸미","동신곱창 신설동본점","미옥숯불구이","오팔식당 신설역점","용두동 쭈꾸미 본점","소문난성수감자탕","로코스비비큐 경리단길본점","달맞이광장바베큐 본점","마복림할머니집","바토스","금돼지식당","할매집","우육미","원할머니보쌈족발 본점","삼성통닭 본점","나그네파전","다로베 서울숲점","꿉당 성수점","홍연","은주정","계림"],
  drinks: ["신솔돈","육전식당 신설동본점","나정순할매쭈꾸미","동신곱창 신설동본점","미옥숯불구이","용두동 쭈꾸미 본점","루루피피글루글루","로코스비비큐 경리단길본점","바토스","원조순희네빈대떡","금돼지식당","할매집","원할머니보쌈족발 본점","삼성통닭 본점","나그네파전","호반","세스크 멘슬","충무집","꿉당 성수점","부촌육회"],
  light: ["재벌국수","오모 브런치 바","원조순희네빈대떡","큰손분식당","고른햇살","이공김밥 안암본점","킹수제만두","트라타 고대본점","프로마치 안암점"],
  world: ["바토스","맷돌","호라파","나마스테 동묘점","트라타 고대본점"],
  west: ["오모 브런치 바","루루피피글루글루","뇨끼룸","로코스비비큐 경리단길본점","쌤쌤쌤 용산점","프로마치 안암점","세스크 멘슬","다로베 서울숲점"],
  cn: ["킹수제만두","홍연"],
  jp: ["진작다이닝 성수점","백소정 안암본점","오레노 라멘 본점","교다이야","회현식당","헤키"],
  offal: ["동신곱창 신설동본점","호반","부촌육회","능동미나리 신용산점"],
  pork: ["할매집","원할머니보쌈족발 본점"],
  chicken: ["계월","삼성통닭 본점","계림","달맞이광장바베큐 본점"],
  rice: ["비비밀","진작다이닝 성수점","오일제","회현식당","부촌육회","능동미나리 신용산점","킹수제만두"],
  stew: ["오팔식당 신설역점","비양지식당","은주정","계림"],
  soup: ["안목 성수","소문난성수감자탕","오일제","능동미나리 신용산점","계월","안암","할매집","광화문국밥","옥천옥","동우설렁탕 본점","어머니대성집","무교동 북어국집","애성회관","영춘옥","철철복집"],
  dessert: ["아후아","하우스오브 비닐","포어 플랜","더 스팟 패뷸러스","낙원역","힐즈앤유로파","결","피어커피 스타필드애비뉴 그랑서울점","태극당"],
  tea: [], cafeBar: ["갗bar","힐즈앤유로파"],
  temple: [], veg: ["고사리 익스프레스 신당","나마스테 동묘점"], reserve: [], course: ["맷돌"],
  coffee: ["태극당","심세정 신당","갗bar","오모 브런치 바","SOJI BREAD&COFFEE","힐즈앤유로파"],
  // Curated specialty brewing, not every cafe selling a filter coffee.
  drip: ["엔드롱","헤베커피","로우키 성수점","폰트 용산점","언페이지"],
  bbq: ["꿉당 성수점","은주정","신솔돈","육전식당 신설동본점","동신곱창 신설동본점","미옥숯불구이","오팔식당 신설역점","달맞이광장바베큐 본점","금돼지식당","우육미"],
  noodles: ["서령 본점","깡통만두","오레노 라멘 본점","교다이야","진주회관","재벌국수","육전제면소","필동면옥","우래옥","명동교자 본점","삼청동수제비","고사리 익스프레스 신당","정면","큰손분식당"],
  street: ["유자유김치떡볶이 본점","나그네파전","마복림할머니집","원조순희네빈대떡","큰손분식당","고른햇살","이공김밥 안암본점"],
  seafood: ["무교동 북어국집","충무집","철철복집","회현식당","나정순할매쭈꾸미","용두동 쭈꾸미 본점","진작다이닝 성수점"],
  classics: ["호반","서령 본점","무교동 북어국집","충무집","애성회관","꿉당 성수점","깡통만두","영춘옥","철철복집","진주회관","부촌육회","은주정","계림","유자유김치떡볶이 본점","동우설렁탕 본점","비양지식당","삼성통닭 본점","나그네파전","어머니대성집","신솔돈","육전식당 신설동본점","비비밀","나정순할매쭈꾸미","오팔식당 신설역점","용두동 쭈꾸미 본점","소문난성수감자탕","필동면옥","우래옥","마복림할머니집","명동교자 본점","원조순희네빈대떡","삼청동수제비","금돼지식당","할매집","광화문국밥","원할머니보쌈족발 본점","이공김밥 안암본점","옥천옥"],
  // Require a single main available to one diner, without a two-portion minimum.
  solo: ["큰손분식당","서령 본점","무교동 북어국집","애성회관","영춘옥","오레노 라멘 본점","교다이야","진주회관","부촌육회","헤키","동우설렁탕 본점","백소정 안암본점","트라타 고대본점","프로마치 안암점","어머니대성집","킹수제만두","비비밀","재벌국수","육전제면소","안목 성수","소문난성수감자탕","필동면옥","명동교자 본점","고사리 익스프레스 신당","오일제","계월","정면","안암","광화문국밥","고른햇살","이공김밥 안암본점","나마스테 동묘점","옥천옥"],
  // Regular service by 09:00 or food orders after 22:00. Not live availability.

  late: ["꿉당 성수점","영춘옥","유자유김치떡볶이 본점","삼성통닭 본점","어머니대성집","미옥숯불구이","소문난성수감자탕","달맞이광장바베큐 본점","금돼지식당"],

};

const localDishes = {
  sundaeSoup:["호반"],
  sundaePlate:["호반","재벌국수"],
  yukhoe:["부촌육회","능동미나리 신용산점"],
  gejang:["큰기와집"],
  gopchang:["동신곱창 신설동본점","연해장"],
  daechang:["양미옥 남대문점"],
  seonji:["어머니대성집","청진옥"],
  meongge:["충무집"],
  jjukkumi:["나정순할매쭈꾸미","용두동 쭈꾸미 본점"],
  bok:["철철복집"],
  bugeo:["무교동 북어국집"],
  oxtail:["영춘옥"]
};
const guideLabels = {
  localEats:["Local Delicacies","로컬 별미","ご当地グルメ","地道韩国味","道地韓國味","Spécialités locales","Especialidades locales","Lokale Spezialitäten","Kuliner khas lokal","Đặc sản địa phương","อาหารท้องถิ่น"],
  dishHint:["Choose one or more dishes","음식을 골라보세요 · 여러 개 선택 가능","料理を選択（複数可）","选择菜品（可多选）","選擇菜色（可複選）","Choisissez un ou plusieurs plats","Elija uno o más platos","Wählen Sie ein oder mehrere Gerichte.","Pilih satu atau lebih hidangan","Chọn một hoặc nhiều món ăn","เลือกอาหารอย่างน้อยหนึ่งอย่าง"],
  allLocal:["All dishes","별미 전체","すべての料理","全部菜品","全部菜色","Tous les plats","Todos los platos","Alle Gerichte","Semua hidangan","Tất cả các món ăn","อาหารทุกจาน"],
  sundaeSoup:["Blood sausage soup","순대국","スンデクッ","血肠汤饭","血腸湯飯","soupe de boudin noir","sopa de morcilla","Blutwurstsuppe","Sup sosis darah","súp xúc xích huyết","ซุปไส้กรอกเลือด"],
  sundaePlate:["Korean blood sausage","순대","スンデ","韩式血肠","韓式血腸","boudin coréen","Salchicha de sangre coreana","Koreanische Blutwurst","Sosis darah Korea","Xúc xích huyết Hàn Quốc","ไส้กรอกเลือดเกาหลี"],
  yukhoe:["Yukhoe (raw beef)","육회","ユッケ","生拌牛肉","生拌牛肉","Yukhoe (bœuf cru)","Yukhoe (ternera cruda)","Yukhoe (rohes Rindfleisch)","Yukhoe (daging sapi mentah)","Yukhoe (thịt bò sống)","ยุกฮเว (เนื้อวัวดิบ)"],
  gejang:["Soy-marinated crab","간장게장","カンジャンケジャン","酱油腌蟹","醬油醃蟹","Crabe cru mariné au soja","Cangrejo crudo en salsa de soja","Rohe Krabbe in Sojasauce","Kepiting mentah dalam kecap asin","Cua sống ngâm tương","ปูดองซีอิ๊ว"],
  gopchang:["Gopchang (intestines)","곱창","コプチャン","韩式肥肠","韓式肥腸","Gopchang (intestins)","Gopchang (intestinos)","Gopchang (Darm)","Gopchang (usus)","Gopchang (ruột)","กอปชาง (ลำไส้)"],
  daechang:["Grilled tripe & large intestine","특양·대창","ミノ・大腸焼き","烤牛肚和牛大肠","烤牛肚和牛大腸","Tripes et gros intestins grillés","Tripas y intestino grueso a la parrilla","Gegrillte Kutteln und Dickdarm","Babat dan usus besar panggang","Lòng bò và ruột già nướng","เครื่องในย่างและไส้ใหญ่"],
  seonji:["Ox blood soup","선지해장국","牛の血入りスープ","牛血醒酒汤","牛血醒酒湯","soupe au sang de bœuf","sopa de sangre de buey","Ochsenblutsuppe","Sup darah sapi","Súp tiết bò","ซุปเลือดวัว"],
  meongge:["Sea squirt rice","멍게밥","ホヤご飯","海鞘饭","海鞘飯","riz aux ascidies","Arroz con ascidias","Seescheidenreis","Nasi ascidian","Cơm hải sâm","ข้าวจากเพรียงทะเล"],
  jjukkumi:["Spicy webfoot octopus","주꾸미볶음","イイダコ炒め","辣炒小章鱼","辣炒小章魚","Petits poulpes épicés","Pulpitos picantes","Scharfer Baby-Oktopus","Gurita kecil pedas","Bạch tuộc nhỏ xào cay","ปลาหมึกสายผัดเผ็ด"],
  bok:["Pufferfish soup","복어탕","ふぐ鍋","河豚汤","河豚湯","soupe de poisson-globe","Sopa de pez globo","Kugelfischsuppe","Sup ikan buntal","Súp cá nóc","ซุปปลาปักเป้า"],
  bugeo:["Dried pollock soup","북어해장국","干しスケトウダラのスープ","干明太鱼汤","乾明太魚湯","soupe de lieu noir séché","Sopa de abadejo seco","Getrocknete Seelachssuppe","Sup ikan pollock kering","Súp cá minh thái khô","ซุปปลาพอลล็อคแห้ง"],
  oxtail:["Oxtail soup","꼬리곰탕","牛テールスープ","牛尾汤","牛尾湯","Potage à la queue de bœuf","sopa de rabo de buey","Ochsenschwanzsuppe","SOP buntut","Súp đuôi bò","ซุปหางวัว"],
  titleFood:["Restaurant filters","식당 필터","飲食店の絞り込み","餐厅筛选","餐廳篩選","Filtres des restaurants","Filtros de restaurantes","Restaurantfilter","Filter restoran","Lọc nhà hàng","ตัวกรองร้านอาหาร"],
  less:["Less","접기","閉じる","收起","收合","Moins","Menos","Weniger","Lebih sedikit","Ít hơn","น้อย"],
  expand:["More","더보기","もっと見る","更多","更多","Plus","Más","Mehr","Lagi","Hơn","มากกว่า"],
  taste:["Food preferences","음식 취향","味の好み","口味偏好","口味偏好","Préférences","Preferencias","Vorlieben","Preferensi makan","Sở thích ăn uống","ความชอบในการทาน"],
  features:["Highlights","식당 특징","お店の特徴","餐厅特色","餐廳特色","Points forts","Reflejos","Highlights","Highlight","Điểm nổi bật","จุดเด่น"],
  occasion:["What kind of meal?","어떤 식사를 원하세요?","どんな食事にしますか？","想怎么吃？","想怎麼吃？","Quel genre de repas ?","¿Qué tipo de comida?","Welche Art von Mahlzeit?","Makanan jenis apa?","Món ăn gì vậy?","อาหารประเภทไหน?"],
  hot:["Spicy options","매운 메뉴","辛い料理あり","有辣菜","有辣菜","Épicé","Picante","Scharf","Pedas","Cay","เผ็ด"],
  mild:["Mild options","맵지 않은 메뉴","辛くない料理あり","有不辣的菜","有不辣的菜","Peu épicé","Poco picante","Mild","Tidak terlalu pedas","Ít cay","เผ็ดน้อย"],
  groupMeal:["Group dining","여럿이 함께","グループで","多人聚餐","多人聚餐","Repas de groupe","Cenas en grupo","Essen in der Gruppe","Makan bersama kelompok","Ăn uống theo nhóm","การรับประทานอาหารร่วมกันเป็นกลุ่ม"],
  drinks:["With drinks","술과 함께","お酒と一緒に","小酌配餐","小酌配餐","Avec des boissons","Con bebidas","Mit Getränken","Dengan minuman","Kèm đồ uống","พร้อมเครื่องดื่ม"],
  light:["Light bite","가벼운 한 끼","軽めの食事","简餐","輕食","bouchée légère","Picadura ligera","Leichter Biss","Gigitan ringan","Đồ ăn nhẹ","ทานเบาๆ"],
  world:["Other cuisines","기타 세계음식","その他の各国料理","其他各国料理","其他各國料理","Autres cuisines","Otras cocinas","Andere Küchen","Masakan lainnya","Các nền ẩm thực khác","อาหารประเภทอื่นๆ"],
  west:["Western","양식","洋食","西餐","西餐","Occidental","Occidental","Western","Barat","Phương Tây","ทางทิศตะวันตก"],
  cn:["Chinese","중식","中華料理","中餐","中式","Chinois","Chino","chinesisch","Cina","Trung Quốc","ชาวจีน"],
  jp:["Japanese","일식","日本料理","日料","日式","japonais","japonés","japanisch","Jepang","Tiếng Nhật","ญี่ปุ่น"],
  offal:["Raw beef, sundae & offal","육회·순대·내장","ユッケ・スンデ・ホルモン","生拌牛肉、血肠和内脏","生拌牛肉、血腸和內臟","Bœuf cru, sundae et abats","Carne cruda, helado y vísceras","Rohes Rindfleisch, Eisbecher und Innereien","Daging sapi mentah, es krim sundae & jeroan","Thịt bò sống, kem sundae và nội tạng","เนื้อวัวดิบ ไอศกรีมซันเด และเครื่องใน"],
  pork:["Jokbal & bossam","족발·보쌈","豚足・ポッサム","猪蹄和包肉","豬腳和包肉","Jokbal & bossam","Jokbal & bossam","Jokbal & bossam","Jokbal & bossam","Jokbal & bossam","Jokbal & bossam"],
  chicken:["Chicken","치킨·닭요리","鶏料理","鸡肉料理","雞肉料理","Poulet","Pollo","Huhn","Ayam","Thịt gà","ไก่"],
  rice:["Rice & set meals","밥·정식","ご飯・定食","米饭和套餐","米飯和套餐","Riz et plats cuisinés","Arroz y menús del día","Reis und Menüs","Nasi & makanan set","Cơm và các suất ăn kèm","ข้าวและอาหารชุด"],
  stew:["Stews & hot pots","찌개·전골","チゲ・鍋","炖菜和火锅","燉菜和火鍋","Ragoûts et fondues","Guisos y ollas calientes","Eintöpfe & Feuertöpfe","Semur & hot pot","Món hầm và lẩu","สตูและหม้อไฟ"],
  soup:["Soups","국밥·탕","スープ・クッパ","汤饭","湯飯","Soupes","Sopas","Suppen","Sup","Súp","ซุป"],
  all:["All","전체","すべて","全部","全部","Tout","Todo","Alle","Semua","Tất cả","ทั้งหมด"],
  food:["Food","음식","グルメ","美食","美食","Restos","Comida","Essen","Kuliner","Quán ăn","ร้านอาหาร"],
  coffee:["Cafés","카페","カフェ","咖啡馆","咖啡館","Cafés","Cafés","Cafés","Kafe","Cà phê","คาเฟ่"],
  dessert:["Dessert","디저트","デザート","甜品","甜點","Dessert","Postre","Nachtisch","Hidangan penutup","Món tráng miệng","ขนม"],
  tea:["Tea houses","차 전문점","茶専門店","茶馆","茶館","salons de thé","Casas de té","Teehäuser","Rumah teh","Quán trà","ร้านน้ำชา"],
  cafeBar:["Café & bar","카페 & 바","カフェ＆バー","咖啡兼酒吧","咖啡兼酒吧","Café et bar","Cafetería y bar","Café & Bar","Kafe & bar","Quán cà phê & quầy bar","คาเฟ่และบาร์"],
  temple:["Temple food","사찰음식","精進料理","寺院料理","寺院料理","Nourriture du temple","Comida del templo","Tempelessen","Makanan kuil","Thức ăn trong đền","อาหารในวัด"],
  veg:["Vegetarian options","채식 메뉴","ベジタリアン対応メニュー","素食选项","素食選項","Options végétariennes","Opciones vegetarianas","Vegetarische Optionen","Pilihan vegetarian","Các lựa chọn ăn chay","ตัวเลือกสำหรับผู้ทานมังสวิรัติ"],
  visit:["Booking & orders","예약·주문 조건","予約・注文条件","预约与点单","預約與點餐","Réservations et commandes","Reservas y pedidos","Buchung & Bestellungen","Pemesanan & pesanan","Đặt chỗ & đặt hàng","การจองและการสั่งซื้อ"],
  advance:["Booking required","예약 필수","要予約","须预约","須預約","Réservation obligatoire","Reserva obligatoria","Reservierung erforderlich","Wajib reservasi","Cần đặt trước","ต้องจองล่วงหน้า"],
  conditional:["Some bookings required","일부 예약 필수","一部要予約","部分须预约","部分須預約","Réservation selon la formule","Algunas opciones requieren reserva","Teils reservierungspflichtig","Sebagian perlu reservasi","Một số lựa chọn cần đặt trước","บางรายการต้องจอง"],
  courseOnly:["Course only","코스 전용","コースのみ","仅套餐","僅套餐","Menu imposé uniquement","Solo menú cerrado","Nur festes Menü","Hanya menu paket","Chỉ phục vụ theo thực đơn cố định","เฉพาะอาหารแบบคอร์ส"],
  alcohol:["Alcohol conditions","주류 주문 조건","酒類の注文条件","酒类要求","酒類要求","Conditions pour l’alcool","Condiciones sobre alcohol","Alkoholregeln","Ketentuan alkohol","Quy định về đồ uống có cồn","เงื่อนไขเครื่องดื่มแอลกอฮอล์"],
  beverage:["Drink conditions","음료 주문 조건","ドリンク注文条件","饮品要求","飲品要求","Conditions sur les boissons","Condiciones de bebidas","Getränkeregeln","Ketentuan minuman","Quy định về đồ uống","เงื่อนไขเครื่องดื่ม"],
  reserve:["Booking advised","예약 권장","予約推奨","建议预约","建議預約","Réservation conseillée","Se recomienda reservar","Reservierung empfohlen","Disarankan reservasi","Nên đặt trước","แนะนำให้จอง"],
  course:["Set courses","코스 요리","コース料理","套餐料理","套餐料理","Menus fixes","Menús cerrados","Feste Menüs","Menu paket","Thực đơn theo suất","อาหารแบบคอร์ส"],
  picks:["Picks","엄선","厳選","精选","精選","Sélection","Selección","Tipps","Pilihan","Gợi ý","แนะนำ"],
  filter:["Filter","필터","絞り込み","筛选","篩選","Filtres","Filtros","Filter","Filter","Bộ lọc","ตัวกรอง"],
  category:["Category","카테고리","カテゴリー","类别","類別","Catégorie","Categoría","Kategorie","Kategori","Loại","หมวดหมู่"],
  bakery:["Bakery","빵집","ベーカリー","面包店","麵包店","Boulangerie","Panadería","Bäckerei","Toko roti","Tiệm bánh","เบเกอรี่"],
  bar:["Bar","바","バー","酒吧","酒吧","Bar","Bar","Bar","Batang","Thanh","บาร์"],
  shop:["Shopping","쇼핑","買い物","购物","購物","Achats","Compras","Einkaufen","Belanja","Mua sắm","ช้อปปิ้ง"],
  spot:["Explore","관광·산책","観光・散策","景点与散步","景點與散步","Explorer","Explorar","Erkunden","Mengeksplorasi","Khám phá","สำรวจ"],
  experience:["Experiences","체험","体験","体验","體驗","Expériences","Experiencias","Erfahrungen","Pengalaman","Trải nghiệm","ประสบการณ์"],
  transport:["Transport","교통","交通","交通","交通","Transport","Transporte","Transport","Mengangkut","Chuyên chở","ขนส่ง"],
  hotel:["Hotel","호텔","ホテル","酒店","飯店","Hôtel","Hotel","Hotel","Hotel","Khách sạn","โรงแรม"],
  cuisines:["Cuisine · Match any","음식 종류 · 하나라도 해당","料理の種類（いずれか）","菜系 · 符合任一项","菜系 · 符合任一項","Cuisine · Au moins un choix","Cocina · Cualquier opción","Küche · Mindestens eine","Masakan · Salah satu","Ẩm thực · Khớp ít nhất một","ประเภทอาหาร · ตรงอย่างน้อยหนึ่งข้อ"],
  kr:["Korean","한식","韓国料理","韩餐","韓式","coréen","coreano","Koreanisch","Korea","tiếng Hàn","เกาหลี"],
  menus:["Menu · Match any","메뉴 · 하나라도 해당","メニュー（いずれか）","菜品 · 符合任一项","餐點 · 符合任一項","Plats · Au moins un choix","Platos · Cualquier opción","Gerichte · Mindestens eines","Menu · Salah satu","Món ăn · Khớp ít nhất một","เมนู · ตรงอย่างน้อยหนึ่งข้อ"],
  bbq:["Korean BBQ","한국식 고기구이","韓国焼肉","韩式烤肉","韓式烤肉","Barbecue coréen","Barbacoa coreana","Koreanisches BBQ","Barbecue Korea","Thịt nướng Hàn Quốc","บาร์บีคิวเกาหลี"],
  noodles:["Noodles","면요리","麺料理","面食","麵食","Nouilles","Fideos","Nudeln","Mie","Mì","บะหมี่"],
  street:["Street Food","분식·길거리 음식","屋台グルメ・軽食","街头小吃","街頭小吃","Cuisine de rue","Comida callejera","Streetfood","Makanan Jalanan","Đồ ăn đường phố","อาหารริมทาง"],
  seafood:["Seafood","해산물","海鮮","海鲜","海鮮","Fruit de mer","Mariscos","Meeresfrüchte","Hidangan laut","Hải sản","อาหารทะเล"],
  needs:["Preferences · Match all","조건 · 모두 해당","条件（すべて満たす）","偏好 · 符合所有条件","偏好 · 符合所有條件","Préférences · Tous les critères","Preferencias · Todas las opciones","Vorlieben · Alle Kriterien","Preferensi · Semua kriteria","Sở thích · Khớp tất cả","ความชอบ · ตรงทุกข้อ"],
  classics:["Korean Must-Try","한국 대표 음식","韓国の定番","韩国必吃","韓國必吃","Les incontournables coréens","Platos coreanos que no te puedes perder","Koreanische Spezialitäten – unbedingt probieren","Makanan Korea yang Wajib Dicoba","Món Hàn Quốc nhất định phải thử","อาหารเกาหลีที่ต้องลอง"],
  solo:["Solo Dining","혼밥","ひとりごはん","一人食","一人用餐","En solo","Comer solo","Allein essen","Makan sendiri","Ăn một mình","ทานคนเดียว"],
  breakfast:["Breakfast","아침 식사","朝食","早餐","早餐","Petit-déjeuner","Desayuno","Frühstück","Sarapan","Ăn sáng","อาหารเช้า"],
  late:["Late Night","늦은 식사","夜食","夜宵","宵夜","Tard dans la nuit","Tarde en la noche","Spät in der Nacht","Larut Malam","Đêm muộn","ดึก"],
  awards:["Dining guides","미식 가이드","グルメガイド","美食指南","美食指南","Guides gastronomiques","Guías gastronómicas","Gastroführer","Panduan kuliner","Cẩm nang ẩm thực","คู่มือร้านอาหาร"],
  michelin:["MICHELIN · Bib Gourmand or Star history","미쉐린 빕 구르망·스타 선정 이력","ミシュラン ビブグルマン・星の獲得歴","米其林必比登或星级获选记录","米其林必比登或星級入選紀錄","MICHELIN · Bib Gourmand ou étoile, même par le passé","MICHELIN · Historial de Bib Gourmand o estrellas","MICHELIN · Bisherige Bib-Gourmand- oder Stern-Auszeichnung","MICHELIN · Pernah meraih Bib Gourmand atau Bintang","MICHELIN · Từng đạt Bib Gourmand hoặc sao","มิชลิน · เคยได้รับบิบ กูร์มองด์หรือดาว"],
  blueRibbon:["Blue Ribbon Survey","블루리본","ブルーリボンサーベイ","蓝丝带美食指南","藍絲帶美食指南","Blue Ribbon Survey","Blue Ribbon Survey","Blue Ribbon Survey","Blue Ribbon Survey","Blue Ribbon Survey","Blue Ribbon Survey"],
  drip:["Specialty & Pour Over","스페셜티·핸드드립","スペシャルティ・ハンドドリップ","精品手冲咖啡","精品手沖咖啡","Spécialités et café filtre","Especialidades y café de filtro","Spezialitätenkaffee & Filterkaffee","Spesial & Pour Over","Đặc sản & Pha nhỏ giọt","กาแฟชนิดพิเศษและกาแฟดริป"],
  note:["Breakfast by 9 AM · Late orders after 10 PM. Check the day’s hours and last orders.","아침은 오전 9시까지 식사 시작 가능, 늦은 식사는 밤 10시 이후 주문 가능 기준입니다. 방문일 영업시간과 마지막 주문을 확인해 주세요.","朝食は9時までに食事を始められる店、夜食は22時以降も注文できる店です。当日の営業時間とラストオーダーをご確認ください。","早餐可在上午9点前或9点开始用餐，夜宵可在晚上10点后点餐。请确认当天营业时间和最后点餐时间。","早餐可在上午9點前或9點開始用餐，宵夜可在晚上10點後點餐。請確認當天營業時間和最後點餐時間。","Petit-déjeuner dès 9 h ou avant · Commandes après 22 h. Vérifiez les horaires du jour.","Desayuno a las 9 o antes · Pedidos después de las 22. Comprueba el horario del día.","Frühstück ab spätestens 9 Uhr · Bestellungen nach 22 Uhr. Tageszeiten prüfen.","Sarapan mulai pukul 09.00 atau lebih awal · Pesanan setelah pukul 22.00. Cek jadwal hari ini.","Ăn sáng từ 9 giờ hoặc sớm hơn · Nhận món sau 22 giờ. Hãy kiểm tra giờ trong ngày.","มีอาหารเช้าตั้งแต่ 9 โมงหรือก่อนหน้านั้น · รับออเดอร์หลัง 22.00 น. โปรดตรวจสอบเวลาของแต่ละวัน"],
  reset:["Reset","초기화","リセット","重置","重設","Réinitialiser","Restablecer","Zurücksetzen","Atur ulang","Đặt lại","ล้างตัวกรอง"],
  show:["Show #","#곳 보기","#件を表示","查看 # 个地点","查看 # 個地點","Afficher (#)","Mostrar (#)","Anzeigen (#)","Lihat (#)","Xem (#)","แสดง # แห่ง"],
  none:["No matches · Try fewer filters","결과 없음 · 조건을 줄여 보세요","該当なし・条件を減らしてください","没有结果，请减少条件","沒有結果，請減少條件","Aucun résultat · Retirez un filtre","Sin resultados · Quita algún filtro","Keine Treffer · Weniger Filter wählen","Tidak ada hasil · Kurangi filter","Không có kết quả · Bớt bộ lọc","ไม่พบผลลัพธ์ ลองลดตัวกรอง"],
  close:["Close","닫기","閉じる","关闭","關閉","Fermer","Cerrar","Schließen","Tutup","Đóng","ปิด"]
};


Object.assign(guideLabels,{"occasion":["Dining plans","식사 상황","食事シーン","用餐场景","用餐情境","Type de repas","Momento del día","Mahlzeit","Waktu makan","Bữa ăn","มื้ออาหาร"],
  "breakfast":["Breakfast","아침 식사","朝食","早餐","早餐","Petit-déjeuner","Desayuno","Frühstück","Sarapan","Ăn sáng","อาหารเช้า"],
  "lunch":["Lunch","점심","昼食","午餐","午餐","Déjeuner","Almuerzo","Mittagessen","Makan siang","Ăn trưa","อาหารกลางวัน"],
  "dinner":["Dinner","저녁","夕食","晚餐","晚餐","Dîner","Cena","Abendessen","Makan malam","Ăn tối","อาหารเย็น"],
  "late":["Late dinner","늦은 저녁","遅めの夕食","夜宵","宵夜","Dîner tardif","Cena tardía","Spätes Abendessen","Makan larut malam","Ăn tối muộn","มื้อดึก"],
  "cuisines":["Cuisine","음식 종류","料理のジャンル","菜系","菜系","Type de cuisine","Tipo de cocina","Küche","Jenis masakan","Ẩm thực","ประเภทอาหาร"],
  "preferences":["Food preferences","취향과 식사 방식","好み・食事スタイル","口味与用餐方式","口味與用餐方式","Préférences","Preferencias","Vorlieben","Preferensi makan","Sở thích ăn uống","ความชอบในการทาน"],
  "byMenu":["Find by dish","메뉴로 찾기","料理名で探す","按菜品查找","依菜色尋找","Par plat","Buscar por plato","Nach Gericht","Cari hidangan","Tìm theo món","ค้นหาตามเมนู"],
  "showFood":["Show # restaurants","식당 #곳 보기","#件のお店を見る","查看 # 家餐厅","查看 # 間餐廳","Voir les résultats (#)","Ver resultados (#)","Treffer anzeigen (#)","Lihat restoran (#)","Xem nhà hàng (#)","ดูร้านอาหาร # แห่ง"],
  "found":["Restaurants · #","식당 #곳","飲食店 #件","餐厅 · #","餐廳 · #","Restaurants · #","Restaurantes · #","Restaurants · #","Restoran · #","Nhà hàng · #","ร้านอาหาร · #"],
  "edit":["Edit filters","필터 수정","条件変更","修改筛选","修改篩選","Modifier","Editar filtros","Filter ändern","Ubah filter","Sửa bộ lọc","แก้ไขตัวกรอง"],
  "mapView":["View map","지도 보기","地図を見る","查看地图","查看地圖","Carte","Ver mapa","Zur Karte","Lihat peta","Xem bản đồ","ดูแผนที่"],
  "listView":["View list","목록 보기","一覧を見る","查看列表","查看清單","Liste","Ver lista","Zur Liste","Lihat daftar","Xem danh sách","ดูรายการ"],
  "near":["Straight-line distance from hotel","호텔에서 가까운 순 · 직선거리","ホテルからの直線距離順","按距酒店直线距离排序","依距飯店直線距離排序","Distance à vol d'oiseau depuis l'hôtel","Distancia en línea recta desde el hotel","Luftlinie vom Hotel","Jarak garis lurus dari hotel","Khoảng cách đường thẳng từ khách sạn","ระยะทางเป็นเส้นตรงจากโรงแรม"],
  "regular":["Based on regular service. Check hours and last orders for your visit.","정규 영업일 기준입니다. 방문일의 영업시간과 마지막 주문을 확인하세요.","通常営業日が基準です。当日の営業時間とラストオーダーをご確認ください。","按常规营业日筛选，请确认当天营业时间和最后点餐时间。","依一般營業日篩選，請確認當天營業時間及最後點餐時間。","Service régulier. Consultez les horaires et les dernières commandes avant votre visite.","Basado en el servicio habitual. Consulta el horario y los últimos pedidos para tu visita.","Basierend auf dem regulären Service. Bitte prüfen Sie die Öffnungszeiten und die letzten Bestellungen für Ihren Besuch.","Berdasarkan layanan reguler. Periksa jam operasional dan pesanan terakhir untuk kunjungan Anda.","Dựa trên giờ phục vụ thông thường. Vui lòng kiểm tra giờ mở cửa và giờ nhận đơn đặt hàng cuối cùng trước khi đến.","อ้างอิงจากเวลาให้บริการปกติ โปรดตรวจสอบเวลาทำการและรับออเดอร์สุดท้ายก่อนเข้ารับบริการ"],
  "밥·한 상":["Rice & set meals","밥·한 상","ご飯・定食","米饭与套餐","飯類與套餐","Riz et plats cuisinés","Arroz y menús del día","Reis und Menüs","Nasi & makanan set","Cơm và các suất ăn kèm","ข้าวและอาหารชุด"],
  "국물·전골":["Soups & hot pots","국물·전골","スープ・鍋","汤与火锅","湯與鍋物","Soupes et ragoûts","Sopas y guisos","Suppen & Eintöpfe","Sup dan hidangan berkuah panas","Súp và lẩu","ซุปและหม้อไฟ"],
  "면·파스타":["Noodles & pasta","면·파스타","麺・パスタ","面食与意面","麵食與義大利麵","Nouilles et pâtes","Fideos y pasta","Nudeln und Pasta","Mie dan pasta","Mì và pasta","บะหมี่และพาสต้า"],
  "고기·해산물":["Meat & seafood","고기·해산물","肉・魚介","肉类与海鲜","肉類與海鮮","Viandes et fruits de mer","Carne y mariscos","Fleisch und Meeresfrüchte","Daging & makanan laut","Thịt và hải sản","เนื้อสัตว์และอาหารทะเล"],
  "분식·피자·타코":["Snacks, pizza & tacos","분식·피자·타코","軽食・ピザ・タコス","小吃、披萨与塔可","小吃、披薩與塔可","En-cas, pizzas et tacos","Aperitivos, pizza y tacos","Snacks, Pizza & Tacos","Makanan ringan, pizza & taco","Đồ ăn nhẹ, pizza và bánh taco","ของว่าง พิซซ่า และทาโก้"],
  "만두·중화요리":["Dumplings & Chinese dishes","만두·중화요리","餃子・中華料理","饺子与中餐","餃子與中餐","Raviolis et plats chinois","Empanadillas y platos chinos","Teigtaschen und chinesische Gerichte","Pangsit & masakan Cina","Bánh bao và các món ăn Trung Quốc","เกี๊ยวและอาหารจีน"],
  "비빔밥":["Bibimbap","비빔밥","ビビンバ","韩式拌饭","韓式拌飯","Bibimbap","Bibimbap","Bibimbap","Bibimbap","Bibimbap","Bibimbap"],
  "덮밥":["Rice bowls","덮밥","丼物","盖饭","蓋飯","bols de riz","cuencos de arroz","Reisschüsseln","Mangkuk nasi","Cơm tô","ชามข้าว"],
  "오므라이스":["Omurice","오므라이스","オムライス","蛋包饭","蛋包飯","Omurice","Omurice","Omurice","Omurice","Cơm trứng Omurice","ข้าวโอมูริซ"],
  "정식·반상":["Set meals","정식·반상","定食","定食","定食","Menus fixes","Menús del día","Menüs","Paket makanan","Bữa ăn trọn gói","ชุดอาหาร"],
  "브런치":["Brunch","브런치","ブランチ","早午餐","早午餐","Brunch","Desalmuerzo","Brunch","Sarapan siang","Bữa ăn sáng muộn","บรันช์"],
  "파에야":["Paella","파에야","パエリア","西班牙烩饭","西班牙燉飯","Paella","Paella","Paella","Paella","Paella","ปาเอลล่า"],
  "커리":["Curry","커리","カレー","咖喱","咖哩","Curry","Curry","Curry","Kari","Cà ri","แกง"],
  "국밥":["Gukbap","국밥","クッパ","汤饭","湯飯","Gukbap","Gukbap","Gukbap","Gukbap","Gukbap","Gukbap"],
  "곰탕·설렁탕":["Gomtang & seolleongtang","곰탕·설렁탕","コムタン・ソルロンタン","牛骨汤与雪浓汤","牛骨湯與雪濃湯","Gomtang & seolleongtang","Gomtang & seolleongtang","Gomtang & seolleongtang","Gomtang & seolleongtang","Gomtang & seolleongtang","Gomtang & seolleongtang"],
  "해장국":["Haejangguk","해장국","ヘジャンクク","醒酒汤","醒酒湯","Haejangguk","Haejangguk","Haejangguk","Haejangguk","Haejangguk","Haejangguk"],
  "감자탕":["Pork backbone stew","감자탕","カムジャタン","猪骨汤","豬骨湯","Ragoût de colonne vertébrale de porc","Estofado de espinazo de cerdo","Schweinerückeneintopf","Sup tulang punggung babi","món hầm xương sống lợn","สตูว์กระดูกสันหลังหมู"],
  "미역국":["Seaweed soup","미역국","わかめスープ","海带汤","海帶湯","soupe aux algues","sopa de algas","Seetangsuppe","Sup rumput laut","Súp rong biển","ซุปสาหร่าย"],
  "찌개·전골":["Stews & hot pots","찌개·전골","チゲ・鍋","炖汤与火锅","燉湯與鍋物","Ragoûts et fondues","Guisos y ollas calientes","Eintöpfe & Feuertöpfe","Semur & hot pot","Món hầm và lẩu","สตูและหม้อไฟ"],
  "복지리·복매운탕":["Pufferfish soup","복지리·복매운탕","フグ鍋","河豚汤","河豚湯","soupe de poisson-globe","Sopa de pez globo","Kugelfischsuppe","Sup ikan buntal","Súp cá nóc","ซุปปลาปักเป้า"],
  "파스타":["Pasta","파스타","パスタ","意面","義大利麵","Pâtes","Pastas","Pasta","Pasta","Mì Ý","พาสต้า"],
  "뇨끼":["Gnocchi","뇨끼","ニョッキ","意式土豆团子","義式麵疙瘩","Gnocchi","Gnocchi","Gnocchi","Gnocchi","Gnocchi","Gnocchi"],
  "라멘":["Ramen","라멘","ラーメン","日式拉面","日式拉麵","Ramen","Ramen","Ramen","Ramen","Ramen","Ramen"],
  "우동":["Udon","우동","うどん","乌冬面","烏龍麵","Udon","Udon","Udon","Udon","Udon","Udon"],
  "쌀국수":["Rice noodles","쌀국수","米麺","米粉","米粉","Nouilles de riz","Fideos de arroz","Reisnudeln","Mie beras","Mì gạo","เส้นหมี่"],
  "냉면":["Naengmyeon","냉면","冷麺","冷面","冷麵","Naengmyeon","Naengmyeon","Naengmyeon","Naengmyeon","Naengmyeon","Naengmyeon"],
  "막국수":["Makguksu","막국수","マッククス","荞麦拌面","蕎麥拌麵","Makguksu","Makguksu","Makguksu","Makguksu","Makguksu","Makguksu"],
  "콩국수":["Soy milk noodles","콩국수","豆乳麺","豆浆面","豆漿麵","Nouilles au lait de soja","Fideos de leche de soja","Sojamilchnudeln","Mie susu kedelai","Mì sữa đậu nành","บะหมี่นมถั่วเหลือง"],
  "고기국수":["Pork noodles","고기국수","豚肉ククス","猪肉面","豬肉麵","Nouilles au porc","Fideos de cerdo","Schweinenudeln","Mie babi","Mì thịt heo","บะหมี่หมู"],
  "칼국수·수제비":["Kalguksu & sujebi","칼국수·수제비","カルグクス・すいとん","刀切面与面片汤","刀切麵與麵片湯","Kalguksu & sujebi","Kalguksu & sujebi","Kalguksu & sujebi","Kalguksu & sujebi","Kalguksu & sujebi","Kalguksu & sujebi"],
  "비건 누들":["Vegan noodles","비건 누들","ヴィーガン麺","纯素面","純素麵","Nouilles végétaliennes","Fideos veganos","Vegane Nudeln","Mie vegan","Mì chay","บะหมี่มังสวิรัติ"],
  "고기구이":["Grilled meat","고기구이","焼肉","烤肉","烤肉","viande grillée","Carne a la parrilla","Gegrilltes Fleisch","Daging panggang","Thịt nướng","เนื้อย่าง"],
  "바비큐":["BBQ","바비큐","バーベキュー","烧烤","燒烤","barbecue","Barbacoa","BBQ","BBQ","BBQ","บาร์บีคิว"],
  "스테이크":["Steak","스테이크","ステーキ","牛排","牛排","Steak","Bife","Steak","Steak","Bít tết","สเต็ก"],
  "돈카츠":["Tonkatsu","돈카츠","とんかつ","炸猪排","炸豬排","Tonkatsu","Tonkatsu","Tonkatsu","Tonkatsu","Tonkatsu","Tonkatsu"],
  "닭요리·백숙":["Chicken & baeksuk","닭요리·백숙","鶏料理・ペクスク","鸡肉与白煮鸡","雞肉與白煮雞","Poulet et baeksuk","Pollo y baeksuk","Hühnchen & Baeksuk","Ayam & baeksuk","Gà và bánh mì Baeksuk","ไก่และแบ็กซุก"],
  "족발·보쌈":["Jokbal & bossam","족발·보쌈","豚足・ポッサム","猪蹄与包肉","豬腳與包肉","Jokbal & bossam","Jokbal & bossam","Jokbal & bossam","Jokbal & bossam","Jokbal & bossam","Jokbal & bossam"],
  "수육":["Boiled meat","수육","ゆで肉","白切肉","白切肉","viande bouillie","Carne hervida","Gekochtes Fleisch","Daging rebus","Thịt luộc","เนื้อต้ม"],
  "곱창·대창":["Grilled or stewed intestines","곱창·대창","コプチャン・テチャン","小肠与大肠","小腸與大腸","Intestins grillés ou mijotés","Intestinos a la parrilla o guisados","Gegrillte oder geschmorte Innereien","Usus panggang atau rebus","Lòng nướng hoặc lòng hầm","ไส้ย่างหรือไส้ตุ๋น"],
  "육회":["Yukhoe","육회","ユッケ","生拌牛肉","生拌牛肉","Yukhoe","Yukhoe","Yukhoe","Yukhoe","Yukhoe","Yukhoe"],
  "순대":["Blood sausage","순대","スンデ","米肠","米腸","boudin noir","Morcilla","Blutwurst","Sosis darah","xúc xích huyết","ไส้กรอกเลือด"],
  "생선 요리":["Fish dishes","생선 요리","魚料理","鱼类料理","魚類料理","Plats de poisson","Platos de pescado","Fischgerichte","Hidangan ikan","Các món cá","อาหารประเภทปลา"],
  "간장게장":["Soy-marinated crab","간장게장","カンジャンケジャン","酱油蟹","醬油蟹","Crabe cru mariné au soja","Cangrejo crudo en salsa de soja","Rohe Krabbe in Sojasauce","Kepiting mentah dalam kecap asin","Cua sống ngâm tương","ปูดองซีอิ๊ว"],
  "주꾸미볶음":["Spicy webfoot octopus","주꾸미볶음","イイダコ炒め","辣炒小章鱼","辣炒小章魚","Petits poulpes épicés","Pulpitos picantes","Scharfer Baby-Oktopus","Gurita kecil pedas","Bạch tuộc nhỏ xào cay","ปลาหมึกสายผัดเผ็ด"],
  "햄·샤퀴테리":["Ham & charcuterie","햄·샤퀴테리","ハム・シャルキュトリ","火腿与冷肉","火腿與冷肉","Jambon et charcuterie","Jamón y embutidos","Schinken und Wurstwaren","Ham & daging olahan","Thịt nguội và các loại thịt nguội khác","แฮมและผลิตภัณฑ์จากเนื้อสัตว์แปรรูป"],
  "김밥":["Gimbap","김밥","キンパ","紫菜包饭","紫菜包飯","Gimbap","Gimbap","Gimbap","Gimbap","Gimbap","Gimbap"],
  "떡볶이·라볶이":["Tteokbokki & rabokki","떡볶이·라볶이","トッポッキ・ラッポッキ","炒年糕与拉面年糕","炒年糕與拉麵年糕","Tteokbokki & rabokki","Tteokbokki & rabokki","Tteokbokki & rabokki","Tteokbokki & rabokki","Tteokbokki & rabokki","Tteokbokki & rabokki"],
  "전·빈대떡":["Korean pancakes","전·빈대떡","チヂミ","韩式煎饼","韓式煎餅","crêpes coréennes","panqueques coreanos","Koreanische Pfannkuchen","Pancake Korea","bánh kếp Hàn Quốc","แพนเค้กเกาหลี"],
  "피자":["Pizza","피자","ピザ","披萨","披薩","Pizza","Pizza","Pizza","Pizza","Pizza","พิซซ่า"],
  "타코·토르티야":["Tacos & tortillas","타코·토르티야","タコス・トルティーヤ","塔可与玉米饼","塔可與玉米餅","Tacos et tortillas","Tacos y tortillas","Tacos & Tortillas","Taco dan tortilla","Tacos & bánh tortillas","ทาโก้และตอร์ติญ่า"],
  "후토마키":["Futomaki","후토마키","太巻き","太卷寿司","太卷壽司","Futomaki","Futomaki","Futomaki","Futomaki","Futomaki","Futomaki"],
  "만두·딤섬":["Dumplings & dim sum","만두·딤섬","餃子・点心","饺子与点心","餃子與點心","Raviolis et dim sum","Dumplings y dim sum","Teigtaschen und Dim Sum","Pangsit & dim sum","Bánh bao và dim sum","เกี๊ยวและติ่มซำ"],
  "탕수육":["Sweet & sour meat","탕수육","肉の甘酢あん","糖醋肉","糖醋肉","viande aigre-douce","Carne agridulce","süß-saures Fleisch","Daging asam manis","Thịt chua ngọt","เนื้อเปรี้ยวหวาน"],
  "짬뽕":["Jjamppong","짬뽕","チャンポン","辣海鲜面","辣海鮮麵","Jjamppong","Jjamppong","Jjamppong","Jjamppong","Jjamppong","Jjamppong"],
  "멘보샤":["Shrimp toast","멘보샤","海老トースト","虾多士","蝦多士","Toast aux crevettes","Tostada de camarones","Garnelen-Toast","Roti panggang udang","Bánh mì tôm","ขนมปังหน้ากุ้ง"],
  "두반가지새우":["Eggplant & shrimp in chili bean sauce","두반가지새우","ナスと海老の豆板醤炒め","豆瓣茄子虾","豆瓣茄子蝦","Aubergines et crevettes à la sauce chili aux haricots","Berenjena y camarones en salsa de frijoles con chile","Auberginen und Garnelen in Chili-Bohnen-Sauce","Terong dan udang dalam saus kacang cabai","Cà tím và tôm sốt đậu tương ớt","มะเขือม่วงและกุ้งในซอสพริกถั่วเหลือง"]});
const foodGroups=[["밥·한 상",["비빔밥","덮밥","오므라이스","정식·반상","브런치","파에야","커리"]],["국물·전골",["국밥","곰탕·설렁탕","해장국","감자탕","미역국","찌개·전골","복지리·복매운탕"]],["면·파스타",["파스타","뇨끼","라멘","우동","쌀국수","냉면","막국수","콩국수","고기국수","칼국수·수제비","비건 누들"]],["고기·해산물",["고기구이","바비큐","스테이크","돈카츠","닭요리·백숙","족발·보쌈","수육","곱창·대창","육회","순대","생선 요리","간장게장","주꾸미볶음","햄·샤퀴테리"]],["분식·피자·타코",["김밥","떡볶이·라볶이","전·빈대떡","피자","타코·토르티야","후토마키"]],["만두·중화요리",["만두·딤섬","탕수육","짬뽕","멘보샤","두반가지새우"]]];
const mainMenus={"비빔밥":["비비밀","능동미나리 신용산점","부촌육회"],
  "덮밥":["진작다이닝 성수점","킹수제만두","만리지화 본점"],
  "오므라이스":["을지다락"],
  "정식·반상":["오일제","회현식당","산촌 인사동","발우공양"],
  "브런치":["오모 브런치 바"],
  "파에야":["레에스티우"],
  "커리":["호라파","나마스테 동묘점","카레시 합정본점"],
  "국밥":["안목 성수","안암","광화문국밥","호반"],
  "곰탕·설렁탕":["능동미나리 신용산점","계월","옥천옥","애성회관","영춘옥","하동관 명동본점","옥동식 합정"],
  "해장국":["어머니대성집","무교동 북어국집","청진옥"],
  "감자탕":["소문난성수감자탕","할매집"],
  "미역국":["오일제"],
  "찌개·전골":["오팔식당 신설역점","은주정","연해장"],
  "복지리·복매운탕":["철철복집"],
  "파스타":["오모 브런치 바","루루피피글루글루","뇨끼룸","진작다이닝 성수점","쌤쌤쌤 용산점","다로베 서울숲점","바위 파스타바 본점","바위파스타바 하우스 오브 신세계 강남점","아트와떵","이태리재","낭가","을지다락","시칠리 한남","비스트로고트 홍대점"],
  "뇨끼":["뇨끼룸","비스트로고트 홍대점"],
  "라멘":["오레노 라멘 본점","사루카메"],
  "우동":["교다이야","우동 카덴 합정"],
  "쌀국수":["정면","큰손분식당"],
  "냉면":["필동면옥","우래옥","서령 본점","을지면옥"],
  "막국수":["육전제면소"],
  "콩국수":["진주회관"],
  "고기국수":["재벌국수"],
  "칼국수·수제비":["명동교자 본점","삼청동수제비","깡통만두","사랑방칼국수"],
  "비건 누들":["고사리 익스프레스 신당"],
  "고기구이":["신솔돈","육전식당 신설동본점","미옥숯불구이","우래옥","금돼지식당","꿉당 성수점","은주정","양미옥 남대문점"],
  "바비큐":["로코스비비큐 경리단길본점","달맞이광장바베큐 본점"],
  "스테이크":["우육미","두가헌 레스토랑"],
  "돈카츠":["헤키","이츠야"],
  "닭요리·백숙":["달맞이광장바베큐 본점","계월","사랑방칼국수","묵정"],
  "족발·보쌈":["할매집","원할머니보쌈족발 본점"],
  "수육":["안목 성수","옥천옥","어머니대성집"],
  "곱창·대창":["동신곱창 신설동본점","양미옥 남대문점","연해장"],
  "육회":["능동미나리 신용산점","부촌육회"],
  "순대":["재벌국수","호반"],
  "생선 요리":["충무집","회현식당","만리지화 본점","사피드서울"],
  "간장게장":["큰기와집"],
  "주꾸미볶음":["나정순할매쭈꾸미","용두동 쭈꾸미 본점"],
  "햄·샤퀴테리":["세스크 멘슬","랑빠스81"],
  "김밥":["큰손분식당","고른햇살","이공김밥 안암본점"],
  "떡볶이·라볶이":["마복림할머니집","고른햇살","유자유김치떡볶이 본점"],
  "전·빈대떡":["육전제면소","원조순희네빈대떡","삼청동수제비","나그네파전","묵정"],
  "피자":["다로베 서울숲점","대장장이 화덕피자집"],
  "타코·토르티야":["바토스","맷돌","살사리까"],
  "후토마키":["진작다이닝 성수점"],
  "만두·딤섬":["필동면옥","명동교자 본점","킹수제만두","깡통만두","홍연","티엔미미 홍대점"],
  "탕수육":["진가 연남","홍연"],
  "짬뽕":["우육미","홍연"],
  "멘보샤":["진진"],
  "두반가지새우":["진가 연남"]};
const soloOnly={"재벌국수":["고기국수"],
  "육전제면소":["막국수"],
  "안목 성수":["국밥"],
  "필동면옥":["냉면"],
  "명동교자 본점":["칼국수·수제비"],
  "옥천옥":["곰탕·설렁탕"],
  "어머니대성집":["해장국"],
  "부촌육회":["비빔밥","육회"],
  "사랑방칼국수":["칼국수·수제비"]};
const mildMenus={"신솔돈":["고기구이"],
  "육전식당 신설동본점":["고기구이"],
  "육전제면소":["막국수","전·빈대떡"],
  "미옥숯불구이":["고기구이"],
  "안목 성수":["국밥"],
  "뇨끼룸":["뇨끼"],
  "달맞이광장바베큐 본점":["고기구이","닭요리·백숙","바비큐"],
  "우래옥":["냉면"],
  "명동교자 본점":["칼국수·수제비"],
  "금돼지식당":["고기구이"],
  "오일제":["미역국","정식·반상"],
  "능동미나리 신용산점":["곰탕·설렁탕"],
  "계월":["곰탕·설렁탕","닭요리·백숙"],
  "광화문국밥":["국밥"],
  "우육미":["스테이크"],
  "큰손분식당":["김밥"],
  "고른햇살":["김밥"],
  "이공김밥 안암본점":["김밥"],
  "원할머니보쌈족발 본점":["족발·보쌈"],
  "옥천옥":["곰탕·설렁탕"],
  "다로베 서울숲점":["파스타","피자"],
  "서령 본점":["냉면"],
  "무교동 북어국집":["해장국"],
  "애성회관":["곰탕·설렁탕"],
  "꿉당 성수점":["고기구이"],
  "영춘옥":["곰탕·설렁탕"],
  "철철복집":["복지리·복매운탕"],
  "오레노 라멘 본점":["라멘"],
  "교다이야":["우동"],
  "헤키":["돈카츠"],
  "사루카메":["라멘"],
  "이츠야":["돈카츠"],
  "우동 카덴 합정":["우동"],
  "하동관 명동본점":["곰탕·설렁탕"],
  "옥동식 합정":["곰탕·설렁탕"],
  "만리지화 본점":["덮밥","생선 요리"],
  "대장장이 화덕피자집":["피자"],
  "사랑방칼국수":["닭요리·백숙"]};
const mildHints={"복지리":["Clear pufferfish soup","복지리","フグの澄ましスープ","清汤河豚","清湯河豚","Soupe claire de poisson-globe","sopa clara de pez globo","Klare Kugelfischsuppe","Sup ikan buntal bening","Súp cá nóc trong veo","ซุปปลาปักเป้าใส"],"토리빠이탄":["Tori paitan","토리빠이탄","鶏白湯","鸡白汤拉面","雞白湯拉麵","Tori paitan","Tori paitan","Tori paitan","Tori paitan","Tori paitan","Tori paitan"],"백곰탕":["White chicken soup","백곰탕","白い鶏コムタン","清汤鸡肉汤饭","清湯雞肉湯飯","Soupe blanche au poulet","Sopa blanca de pollo","Weiße Hühnersuppe","Sup ayam putih","Súp gà trắng","ซุปไก่ขาว"],"기본 돼지국밥":["Plain pork soup with rice","기본 돼지국밥","基本のテジクッパ","原味猪肉汤饭","原味豬肉湯飯","Soupe de porc nature avec du riz","Sopa de cerdo simple con arroz","Einfache Schweinefleischsuppe mit Reis","Sup babi polos dengan nasi","Canh thịt lợn đơn giản với cơm","ซุปหมูธรรมดาทานกับข้าว"],"칼국수 · 마늘김치는 매워요":["Kalguksu · The garlic kimchi is spicy","칼국수 · 마늘김치는 매워요","カルグクス（にんにくキムチは辛め）","刀切面，蒜味泡菜较辣","刀切麵，蒜味泡菜較辣","Kalguksu · Le kimchi à l'ail est épicé","Kalguksu · El kimchi de ajo es picante","Kalguksu · Das Knoblauch-Kimchi ist scharf","Kalguksu · Kimchi bawang putihnya pedas","Kalguksu · Kimchi tỏi có vị cay","Kalguksu · กิมจิกระเทียมมีรสเผ็ด"],"참치김밥":["Tuna gimbap","참치김밥","ツナキンパ","金枪鱼紫菜包饭","鮪魚紫菜包飯","Gimbap au thon","gimbap de atún","Thunfisch-Gimbap","Tuna gimbap","gimbap cá ngừ","กิมบับปลาทูน่า"],"통계란 김밥":["Egg gimbap","통계란 김밥","卵キンパ","鸡蛋紫菜包饭","雞蛋紫菜包飯","Gimbap aux œufs","Gimbap de huevo","Eier-Gimbap","Gimbap telur","Gimbap trứng","ไข่กิมบับ"],"가케우동":["Kake udon","가케우동","かけうどん","清汤乌冬面","清湯烏龍麵","Kake udon","Kake udon","Kake Udon","Kake udon","Kake udon","คาเคะอุด้ง"],"바지락 라멘":["Clam ramen","바지락 라멘","あさりラーメン","蛤蜊拉面","蛤蜊拉麵","ramen aux palourdes","ramen de almejas","Muschel-Ramen","Ramen kerang","Mì ramen nghêu","ราเมนหอยลาย"],"소금 바베큐":["Salt-grilled chicken","소금 바베큐","鶏の塩焼き","盐烤鸡肉","鹽烤雞肉","Poulet grillé au sel","Pollo a la parrilla con sal","Salzgegrilltes Hähnchen","Ayam panggang garam","Gà nướng muối","ไก่ย่างเกลือ"],"백숙백반 · 주문 인원 확인":["Baeksuk · Ask about minimum portions","백숙백반 · 주문 인원 확인","鶏の水炊き定食（注文人数を確認）","白煮鸡套餐，请确认起订人数","白煮雞套餐，請確認起訂人數","Baeksuk · Renseignez-vous sur les portions minimales","Baeksuk · Preguntar sobre las porciones mínimas","Baeksuk · Fragen Sie nach Mindestportionen","Baeksuk · Tanyakan tentang porsi minimum","Baeksuk · Hỏi về khẩu phần tối thiểu","แบคซุก · สอบถามเกี่ยวกับปริมาณขั้นต่ำ"]};
const mildExamples={"신솔돈":"뼈삼겹살","육전식당 신설동본점":"통목살","육전제면소":"들기름막국수","미옥숯불구이":"숙성 옥목살","안목 성수":"기본 돼지국밥","뇨끼룸":"트러플 크림 뇨끼","달맞이광장바베큐 본점":"소금 바베큐","우래옥":"평양냉면","명동교자 본점":"칼국수 · 마늘김치는 매워요","금돼지식당":"본삼겹","오일제":"들깨 미역국","능동미나리 신용산점":"미나리 곰탕","계월":"백곰탕","광화문국밥":"돼지국밥","우육미":"티본스테이크","큰손분식당":"통계란 김밥","고른햇살":"참치김밥","이공김밥 안암본점":"참치폭탄김밥","원할머니보쌈족발 본점":"보쌈 · 매운 무김치는 따로","옥천옥":"설렁탕","다로베 서울숲점":"마르게리타 피자","서령 본점":"순면","무교동 북어국집":"북어해장국","애성회관":"한우곰탕","꿉당 성수점":"코쿠미 목살","영춘옥":"꼬리곰탕","철철복집":"복지리","오레노 라멘 본점":"토리빠이탄","교다이야":"가케우동","헤키":"히레카츠","사루카메":"바지락 라멘","이츠야":"안심 돈카츠","우동 카덴 합정":"자루우동","하동관 명동본점":"곰탕","옥동식 합정":"돼지곰탕","만리지화 본점":"장어덮밥","대장장이 화덕피자집":"마르게리타 엑스트라 피자","사랑방칼국수":"백숙백반 · 주문 인원 확인"};
const spicyMenus={"우육미":["짬뽕"],"나정순할매쭈꾸미":["주꾸미볶음"],
  "오팔식당 신설역점":["찌개·전골"],
  "용두동 쭈꾸미 본점":["주꾸미볶음"],
  "마복림할머니집":["떡볶이·라볶이"],
  "고사리 익스프레스 신당":["비건","누들"],
  "계월":["닭요리·백숙","곰탕·설렁탕"],
  "정면":["쌀국수"],
  "고른햇살":["떡볶이·라볶이"],
  "킹수제만두":["덮밥"],
  "유자유김치떡볶이 본점":["떡볶이·라볶이"],
  "철철복집":["복지리·복매운탕"],
  "오레노 라멘 본점":["라멘"],
  "은주정":["찌개·전골"],
  "을지다락":["파스타"],
  "카레시 합정본점":["커리"],
  "진가 연남":["두반가지새우"]};
const extraTags={kr:["우육미","만리지화 본점","정면"],world:["고사리 익스프레스 신당"],course:["홍연"]};
const mealKeys=["breakfast","lunch","dinner","late"];
function mealAvailable(p,key){
  const h=p.hours;
  const at=[540,720,1080,1320][mealKeys.indexOf(key)];
  const minutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3,5));
  if(!h?.weekly)return guideFilterTags[key]?.includes(p.name);
  return Object.entries(h.weekly).some(([day,slots])=>{
    const spans=slots.flatMap(v=>v.split(/\s*\/\s*/));
    const orders=(h.lastOrderByDay?.[day]||h.lastOrder||"").split(/\s*\/\s*/).filter(Boolean);
    return spans.some((span,j)=>{
      const [start,stop]=span.split(/[–-]/).map(minutes);
      const end=stop<start?stop+1440:stop;
      if(!(start<=at && at<end))return false;
      const last=orders[j+orders.length-spans.length];
      if(!last)return key!=="late" || guideFilterTags.late.includes(p.name);
      let limit=minutes(last);
      if(limit<start)limit+=1440;
      return key==="late"?limit>at:limit>=at;
    });
  });
}
function initGuideFilters({map, places, markers, locale, hasHotelPick, hotelPickLabel, closeSheet, categoryIcon, openPlace, primaryName, localizedDesc}){
  const style=document.createElement("style");
  style.textContent=`
#filterBody .guide-awards>div{gap:10px}
#filterBody .guide-awards button{display:grid;place-items:center;position:relative;width:76px;height:48px;padding:0;border-radius:16px;background:#fff;color:var(--ink);--accent:#1656a3;--tint:#edf5ff}
#filterBody .guide-awards button[data-key="manager"]{--accent:#ac6a00;--tint:#fff7df}
#filterBody .guide-awards button[data-key="michelin"]{color:#c90000;--accent:#bc1414;--tint:#fff2ef}
#filterBody .guide-awards button[aria-pressed=true]{background:var(--tint);border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
#filterBody .guide-awards button[aria-pressed=true]:after{content:"";position:absolute;right:8px;top:7px;width:4px;height:8px;border:solid var(--accent);border-width:0 2px 2px 0;transform:rotate(45deg)}
#filterBody .guide-awards button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}

#filterDialog.food{background:#fff;color:#20221f}
#filterDialog.food #filterBody section>div{display:flex;flex-wrap:wrap;gap:7px}
#filterDialog.food #filterBody section:not(.guide-awards) button{
  flex:0 0 auto;max-width:100%;width:auto;padding:8px 11px;min-height:40px;border-radius:12px;
  font-size:13px;line-height:1.4;border:1px solid #dedfdc;overflow-wrap:anywhere}
#filterDialog.food #filterBody section:not(.guide-awards) button:disabled{opacity:.45;cursor:default}
#filterDialog.food #filterBody section:not(.guide-awards) button[aria-pressed=true]{background:#20221f;border-color:#20221f;color:white}
#filterDialog.food #filterBody section:not(.guide-awards) button[aria-pressed=true]::before{content:"✓ ";color:#ffda42}
#filterDialog.food #filterApply:not(:disabled){color:#20221f;background:#ffda42;border:none}
#filterDialog.food #filterBody h3{font-size:15px;margin:18px 0 10px}
#filterDialog.food #filterBody .menu-set h3{font-size:13px;color:#716f69;margin:14px 0 8px}
#filterDialog.food #filterBody .menu-title{border-top:1px solid #eee;padding-top:17px}
#filterDialog.food #filterReset{border-radius:13px;background:#f4f4f1;text-decoration:none;padding:0 14px;min-height:48px}
#filterDialog.food #filterBody .result-place{display:flex;align-items:center;text-align:left;gap:11px;width:100%;border:0;border-bottom:1px solid #eee;border-radius:0;padding:14px 0}
#filterBody .result-place:after{content:"›";font-size:18px;margin-left:auto}
#filterBody .result-place small{display:block;color:#696861;font-weight:400;line-height:1.5;margin-top:3px;overflow-wrap:anywhere}
#filterBody .result-place b{display:grid;place-items:center;background:#20221f;color:white;border-radius:50%;width:29px;height:29px;flex:none;font-size:12px}
#filterBody .result-place:hover{background:#fff9de}
#foodBack{position:absolute;z-index:8;bottom:calc(var(--bottom-nav) + 14px);left:50%;transform:translateX(-50%);background:#20221f;color:white;padding:11px 18px;border-radius:22px;border:0;white-space:nowrap;cursor:pointer;font:inherit;font-weight:600;font-size:13px}
`;
  document.head.append(style);
  const lang = ["en","ko","ja","zhHans","zhHant","fr","es","de","id","vi","th"].indexOf(locale);
  const label = key => key==="manager"?hotelPickLabel:guideLabels[key][lang] || guideLabels[key][0];
  const byId = id => document.getElementById(id);
  const nav = byId("quickFilters"), summary = byId("filterSummary");
  const dialog = byId("filterDialog"), body = byId("filterBody");
  const more = byId("filterBtn"), apply = byId("filterApply");
  const categories = ["all","food","coffee","picks","bakery","bar","shop","spot","experience","transport","hotel"];

  const menus=Object.keys(mainMenus);
  const cuisines=["kr","jp","cn","west","world"];
  const needs=["classics","solo",...mealKeys,"light","drinks","groupMeal","hot","mild","temple","veg","course"];
  const dishKeys=Object.keys(localDishes);
  const awardKeys=["michelin","blueRibbon","manager"];
  const supportsAwards=mode=>["all","food","coffee","bakery","bar","picks","manager"].includes(mode);
  const fresh = (mode="all") => ({mode, tags:[]});

  const tagged=(p,key)=>{
    if(mealKeys.includes(key))return mealAvailable(p,key);
    if(key==="mild")return !!mildMenus[p.name];
    if(key==="hot")return !!spicyMenus[p.name];
    if(key==="course"&&p.guideTags?.includes("courseOnly"))return true;
    return extraTags[key]?.includes(p.name)||p.guideTags?.includes(key)||guideFilterTags[key]?.includes(p.name);
  };
  const back=document.createElement("button");
  back.id="foodBack";back.hidden=true;
  nav.before(back);
  let listing=false,filterY=0,listY=0;
  let active = fresh(), draft;
  function results({mode,tags}){
    // Jinju Hoegwan's kongguksu is seasonal. Keep the restaurant in general results.
    const awards=tags.filter(k=>awardKeys.includes(k));
    tags=tags.filter(k=>!awardKeys.includes(k));
    const selectedDishes=tags.filter(k=>dishKeys.includes(k));
    const localNames=(tags.includes("allLocal")||selectedDishes.length)?new Set((selectedDishes.length?selectedDishes:dishKeys).flatMap(k=>localDishes[k])):null;
    const seasonal = mode==="food";
    const month = seasonal ? (new Date(Date.now()+9*3600000).getUTCMonth()+1) : 0;
    const styles = tags.filter(key=>cuisines.includes(key));
    const choices = tags.filter(key=>menus.includes(key));
    const required = tags.filter(key=>needs.includes(key));
    const day=seoulDay();
    return places.filter(p=>{
      if(localNames && !localNames.has(p.name)) return false;
      if(awards.length && !awards.some(k=>k==="manager"?hasHotelPick(p):(k==="michelin"?bibNames:ribbonPlaces).has(p.name))) return false;
      if(mode==="all") return true;
      if(mode==="picks") return hasHotelPick(p) || bibNames.has(p.name) || ribbonPlaces.has(p.name);
      if(mode==="manager") return hasHotelPick(p);
      if(specialService(p,day)?.active) return false;
      if(mode==="coffee") return (p.category==="cafe" || tagged(p,"coffee")) &&
        tags.every(key=>tagged(p,key));
      if(p.category!==mode) return false;
      if(mode!=="food") return true;
      const winter = seasonal && p.name==="진주회관" && (month<3 || month>11);
      const matches = key=>tagged(p,key) && !(winter && ["solo","mild"].includes(key));
      if(styles.length && !styles.some(matches)) return false;
      

      if(!required.every(matches))return false;
      if((selectedDishes.length||tags.includes("allLocal")) && tags.includes("solo") && !(selectedDishes.length?selectedDishes:dishKeys).some(k=>localDishes[k].includes(p.name)&&k!=="sundaePlate"))return false;
      if(localNames && tags.includes("mild") && !(selectedDishes.length?selectedDishes:dishKeys).some(k=>["bok","bugeo","oxtail"].includes(k)&&localDishes[k].includes(p.name)))return false;
      if(localNames && tags.includes("hot") && !(selectedDishes.length?selectedDishes:dishKeys).some(k=>["bok","jjukkumi"].includes(k)&&localDishes[k].includes(p.name)))return false;
      if(!choices.length)return true;
      return choices.some(k=>mainMenus[k].includes(p.name)
        && !(winter && k==="콩국수")
        && (!tags.includes("solo")||!soloOnly[p.name]||soloOnly[p.name].includes(k))
        && (!tags.includes("mild")||mildMenus[p.name]?.includes(k))
        && (!tags.includes("hot")||spicyMenus[p.name]?.includes(k))
        && (!tags.includes("light")||k!=="덮밥"));
    });
  }
  // Only zoom out when all matches lie outside the usable map area.
  function revealNearest(matches){
    const rect=map.getContainer().getBoundingClientRect();
    const w=rect.width, h=rect.height;
    const top=22;
    const bottom=h-50, left=24, right=w-24;
    const controls=byId("aboutBtn").getBoundingClientRect();
    const center=map.getCenter();
    let nearest, shortest=Infinity;
    for(const p of matches){
      const point=[p.lng,p.lat];
      const {x,y}=map.project(point);
      const covered=x>controls.left-rect.left-20 && y>controls.top-rect.top-20;
      if(x>=left && x<=right && y>=top && y<=bottom && !covered) return;
      // Web Mercator screen distances approximate ground distances at city scale.
      const d=Math.hypot(x-w/2,y-h/2);
      if(d<shortest){shortest=d;nearest=point}
    }
    if(!nearest) return;
    const {x,y}=map.project(nearest);
    const scale=Math.max(1.1,Math.abs(x-w/2)/Math.max(1,w/2-44),
      Math.abs(y-h/2)/Math.max(1,h/2-Math.max(top+4,h-(controls.top-rect.top)+24)));
    const zoom=map.getZoom()-Math.log2(scale);
    const duration=matchMedia("(prefers-reduced-motion: reduce)").matches?0:420;
    if(zoom<map.getMinZoom() || h<260 || scale>32){
      map.easeTo({center:nearest,zoom:Math.min(map.getZoom(),14),duration});
    }else{
      map.easeTo({center,zoom,duration});
    }
  }
  function commit(next,refresh=false){
    if(!refresh) closeSheet();
    active=next;
    const matches=results(active), shown=new Set(matches);
    for(const [p,el] of markers) el.classList.toggle("filtered-out",!shown.has(p));
    const {mode,tags}=active;
    for(const button of nav.querySelectorAll("[data-mode]")){
      button.setAttribute("aria-pressed",String(button.dataset.mode===mode && (mode!=="all" || !tags.length)));
    }
    more.classList.toggle("is-filtered",!!tags.length || !nav.querySelector('[data-mode="'+mode+'"]'));
    summary.hidden=mode==="all" && !tags.length;
    const title=mode==="manager"?hotelPickLabel:label(mode);
    const details=tags.map(label);
    summary.textContent=[title,...details,matches.length].join(" · ");
    summary.title=summary.textContent;

    back.hidden=mode!=="food"||!matches.length;
    back.textContent=label("listView")+" · "+matches.length;
    if(!refresh && mode==="food")fitFood(matches);
    else if(!refresh && (mode!=="all" || tags.length))revealNearest(matches);
  }

  function fitFood(rows){
    if(!rows.length)return;
    const box=map.getContainer().getBoundingClientRect();
    const xs=rows.map(p=>p.lng),ys=rows.map(p=>p.lat);
    const bounds=[[Math.min(...xs),Math.min(...ys)],[Math.max(...xs),Math.max(...ys)]];
    map.fitBounds(bounds,{padding:{top:Math.min(52,box.height*.18),bottom:Math.min(168,box.height*.31),left:Math.min(46,box.width*.15),right:Math.min(55,box.width*.16)},maxZoom:16.6,duration:0});
  }
  const reset=byId("filterReset");
  const distance=p=>Math.hypot((p.lat-37.575921604413)*111.2,(p.lng-127.02593960419)*88.1);
  function showList(restore=false){
    if(!listing&&!restore)filterY=body.scrollTop;
    listing=true;
    const rows=results(draft).sort((a,b)=>distance(a)-distance(b));
    body.replaceChildren();
    dialog.classList.add("food");
    byId("filterTitle").textContent=label("found").replace("#",rows.length);
    const info=document.createElement("p");
    info.textContent=[draft.tags.map(label).join(" · "),label("near"),draft.tags.some(k=>mealKeys.includes(k))?label("regular"):""].filter(Boolean).join(" — ");
    body.append(info);
    rows.forEach((p,i)=>{
      const b=document.createElement("button"),n=document.createElement("b"),title=document.createElement("span"),desc=document.createElement("small"),dist=document.createElement("small");
      b.className="result-place";b.type="button";n.textContent=i+1;title.textContent=primaryName(p);
      const picked=menus.filter(k=>draft.tags.includes(k)&&mainMenus[k].includes(p.name)&&(!draft.tags.includes("solo")||!soloOnly[p.name]||soloOnly[p.name].includes(k))&&(!draft.tags.includes("hot")||spicyMenus[p.name]?.includes(k))&&(!draft.tags.includes("mild")||mildMenus[p.name]?.includes(k)));
      if(draft.tags.includes("mild")){
        const hint=lang===1?(p.name==="다로베 서울숲점"&&picked.includes("파스타")?"포르치니 파스타":p.name==="육전제면소"&&picked.includes("전·빈대떡")?"육전":mildExamples[p.name]):mildHints[mildExamples[p.name]]?.[lang];
        desc.textContent=hint||(picked.length?picked:mildMenus[p.name]).map(label).join(" · ");
      }else desc.textContent=picked.length?picked.map(label).join(" · "):localizedDesc(p);
      const km=distance(p);
      dist.textContent=[km<1?Math.round(km*1000)+" m":km.toFixed(1)+" km",lang!==1?p.name:""].filter(Boolean).join(" · ");
      title.append(desc,dist);b.append(n,title);
      b.onclick=()=>{
        listY=body.scrollTop;dialog.close();commit(draft,true);
        map.jumpTo({center:[p.lng,p.lat],zoom:16.8});
        openPlace(p);
        const sheet=byId("sheet"),height=map.getContainer().clientHeight;
        const offset=Math.min(height*.38,sheet.offsetHeight/2);
        map.easeTo({center:[p.lng,p.lat],offset:[0,-offset],duration:0});
      };
      body.append(b);
    });
    reset.textContent=label("edit");
    apply.textContent=label("mapView");apply.disabled=!rows.length;
    body.scrollTop=restore?listY:0;
  }
  function updateDraft(){
    for(const btn of body.querySelectorAll("button[data-key]")){
      const key=btn.dataset.key;
      if(key==="콩국수")btn.disabled=!draft.tags.includes(key)&&!results({mode:"food",tags:[key]}).length;
      btn.setAttribute("aria-pressed",String(key===draft.mode||draft.tags.includes(key)));
    }
    const count=results(draft).length;
    apply.textContent=count?label(draft.mode==="food"?"showFood":"show").replace("#",count):label("none");
    apply.disabled=!count;
  }
  function group(title,keys,category=false){
    const section=document.createElement("section");
    const heading=document.createElement("h3");
    heading.textContent=label(title);
    const row=document.createElement("div");
    for(const key of keys){
      const btn=document.createElement("button");
      btn.type="button";
      btn.dataset.key=key;
      
      btn.textContent=key==="manager"?hotelPickLabel:label(key);
      btn.onclick=()=>{
        if(category){
          if(draft.mode===key && (key!=="picks" || !draft.tags.length)) return;
          const keepLocal=["all","food"].includes(key);
          draft={mode:key,tags:key!=="picks" && supportsAwards(key)?draft.tags.filter(k=>awardKeys.includes(k) || (keepLocal && (k==="allLocal" || dishKeys.includes(k)))):[]};body.scrollTop=0;
          renderOptions();
          body.querySelector('[data-key="'+key+'"]')?.focus({preventScroll:true});
        }else{
          if(key==="allLocal")draft.tags=draft.tags.filter(k=>!dishKeys.includes(k));
          if(dishKeys.includes(key))draft.tags=draft.tags.filter(k=>k!=="allLocal");
          const sets=[mealKeys,["solo","groupMeal"],["hot","mild"]];
          for(const set of sets)if(set.includes(key))draft.tags=draft.tags.filter(k=>k===key||!set.includes(k));
          draft.tags=draft.tags.includes(key)?draft.tags.filter(k=>k!==key):[...draft.tags,key];
          updateDraft();
        }
      };
      row.append(btn);
    }
    section.append(heading,row);
    body.append(section);
    return section;
  }

  function renderOptions(){
    listing=false;
    reset.textContent=label("reset");
    const food=draft.mode==="food";
    dialog.classList.toggle("food",food);
    body.replaceChildren();
    byId("filterTitle").textContent=label(food?"titleFood":"filter");
    if(food){
      group("occasion",[...mealKeys,"solo","groupMeal","light","drinks"]);
      group("cuisines",cuisines);
      group("preferences",["mild","hot","veg","temple","course","classics"]);
    }
    if(supportsAwards(draft.mode)){
      const section=group("awards",awardKeys);
      section.className="guide-awards";
      section.querySelectorAll("button").forEach((btn,i)=>{
        btn.title=label(btn.dataset.key);
        btn.setAttribute("aria-label",btn.title);
        if(btn.dataset.key==="manager"){btn.textContent="";return;}
        const svg=byId(i?"ribbonButton":"bibButton").querySelector("svg").outerHTML;
        btn.innerHTML=svg.replaceAll("blue-","filter-blue-");
      });
    }

    if(food||draft.mode==="all")group("localEats",["allLocal",...dishKeys]);
    if(food){
      const heading=document.createElement("h3");
      heading.className="menu-title";heading.textContent=label("byMenu");body.append(heading);
      for(const [title,keys] of foodGroups)group(title,keys).className="menu-set";
    }else group("category",categories,true);
    if(draft.mode==="coffee")group("coffee",["drip","dessert","tea","cafeBar","conditional","beverage","course"].filter(k=>places.some(p=>tagged(p,k))));
    updateDraft();
  }
  nav.setAttribute("aria-label",label("filter"));
  const icons=['<svg viewBox="0 0 24 24"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zm6-3v15m6-12v15"/></svg>',categoryIcon("food"),categoryIcon("cafe"),'<svg viewBox="0 0 24 24"><path d="M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z"/></svg>'];
  nav.querySelectorAll("[data-mode]").forEach((button,i)=>{
    const mode=button.dataset.mode;
    button.textContent=label(mode);
    button.insertAdjacentHTML("afterbegin",icons[i]);
    button.firstElementChild.setAttribute("aria-hidden","true");
    button.setAttribute("aria-pressed",String(mode==="all"));
    if(mode==="picks"){
      button.title=[hotelPickLabel,label("michelin"),label("blueRibbon")].join(" · ");
      button.setAttribute("aria-label",label(mode)+" · "+button.title);
    }
    button.onclick=()=>mode==="food"?openFilters(active.mode==="food"?active:fresh("food")):commit(fresh(mode));
  });
  function refreshResults(){
    commit(active,true);
    if(dialog.open)listing?showList(true):updateDraft();
  }
  onSeoulDayChange(refreshResults);
  nav.hidden=false;
  more.querySelector("span").textContent=label("filter");
  byId("filterTitle").textContent=label("filter");
  byId("filterClose").setAttribute("aria-label",label("close"));
  byId("filterClose").onclick=()=>dialog.close();

  reset.onclick=()=>{
    if(listing){renderOptions();body.scrollTop=filterY;return}
    draft=fresh(draft.mode==="food"?"food":"all");renderOptions();body.scrollTop=0;
  };
  function openFilters(state,list=false){
    closeSheet();
    draft={mode:state.mode,tags:[...state.tags]};
    renderOptions();
    dialog.showModal();
    body.scrollTop=0;
    if(list)showList(true);
  }
  back.onclick=()=>openFilters(active,true);
  more.onclick=()=>openFilters(active);
  apply.onclick=()=>{
    if(draft.mode==="food"&&!listing){listY=0;showList();return}
    if(listing)listY=body.scrollTop;
    dialog.close();commit(draft);
  };
  dialog.onclick=event=>{
    if(event.target!==dialog) return;
    const box=dialog.getBoundingClientRect();
    if(event.clientY<box.top || event.clientY>box.bottom || event.clientX<box.left || event.clientX>box.right) dialog.close();
  };
  return refreshResults;
}
