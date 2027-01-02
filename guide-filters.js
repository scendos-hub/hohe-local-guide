// Categories are independent of the marker icon. Keep the canonical places.json names here.
// Solo dining requires a single main without a minimum of two portions.
// Late service without published last orders is explicitly curated.
const guideFilterTags = {
  "kr": ["신솔돈","재벌국수","육전식당 신설동본점","비비밀","육전제면소","나정순할매쭈꾸미","동신곱창 신설동본점","미옥숯불구이","오팔식당 신설역점","용두동 쭈꾸미 본점","안목 성수","소문난성수감자탕","달맞이광장바베큐 본점","필동면옥","우래옥","마복림할머니집","명동교자 본점","원조순희네빈대떡","삼청동수제비","금돼지식당","오일제","능동미나리 신용산점","계월","안암","할매집","광화문국밥","큰손분식당","고른햇살","이공김밥 안암본점","원할머니보쌈족발 본점","옥천옥","유자유김치떡볶이 본점","나그네파전","어머니대성집","호반","서령 본점","무교동 북어국집","충무집","애성회관","꿉당 성수점","깡통만두","영춘옥","철철복집","진주회관","부촌육회","은주정","하동관 명동본점","양미옥 남대문점","옥동식 합정","청진옥","산촌 인사동","큰기와집","을지면옥","연해장","사랑방칼국수","묵정","발우공양","정면","우육미","만리지화 본점"],
  "groupMeal": ["신솔돈","육전식당 신설동본점","나정순할매쭈꾸미","동신곱창 신설동본점","미옥숯불구이","오팔식당 신설역점","용두동 쭈꾸미 본점","소문난성수감자탕","로코스비비큐 경리단길본점","달맞이광장바베큐 본점","마복림할머니집","바토스","금돼지식당","할매집","우육미","원할머니보쌈족발 본점","나그네파전","다로베 서울숲점","꿉당 성수점","홍연","은주정","우래옥","원조순희네빈대떡","능동미나리 신용산점","유자유김치떡볶이 본점","호반","세스크 멘슬","충무집","철철복집","부촌육회","비스트로고트 홍대점"],
  "drinks": ["신솔돈","육전식당 신설동본점","나정순할매쭈꾸미","동신곱창 신설동본점","미옥숯불구이","용두동 쭈꾸미 본점","루루피피글루글루","로코스비비큐 경리단길본점","바토스","원조순희네빈대떡","금돼지식당","할매집","원할머니보쌈족발 본점","나그네파전","호반","세스크 멘슬","충무집","꿉당 성수점","부촌육회","오팔식당 신설역점","소문난성수감자탕","달맞이광장바베큐 본점","우래옥","능동미나리 신용산점","우육미","유자유김치떡볶이 본점","어머니대성집","홍연","철철복집","회현식당","은주정","레에스티우","시칠리 한남","티엔미미 홍대점","비스트로고트 홍대점"],
  "light": ["재벌국수","오모 브런치 바","원조순희네빈대떡","큰손분식당","고른햇살","이공김밥 안암본점","킹수제만두","진작다이닝 성수점"],
  "world": ["바토스","맷돌","호라파","나마스테 동묘점","고사리 익스프레스 신당"],
  "west": ["오모 브런치 바","루루피피글루글루","뇨끼룸","로코스비비큐 경리단길본점","쌤쌤쌤 용산점","세스크 멘슬","다로베 서울숲점"],
  "cn": ["킹수제만두","홍연"],
  "jp": ["진작다이닝 성수점","오레노 라멘 본점","교다이야","회현식당","헤키"],
  "offal": ["동신곱창 신설동본점","호반","부촌육회","능동미나리 신용산점"],
  "pork": ["할매집","원할머니보쌈족발 본점"],
  "chicken": ["계월","달맞이광장바베큐 본점"],
  "rice": ["비비밀","진작다이닝 성수점","오일제","회현식당","부촌육회","능동미나리 신용산점","킹수제만두"],
  "stew": ["오팔식당 신설역점","은주정"],
  "soup": ["안목 성수","소문난성수감자탕","오일제","능동미나리 신용산점","계월","안암","할매집","광화문국밥","옥천옥","어머니대성집","무교동 북어국집","애성회관","영춘옥","철철복집"],
  "dessert": ["아후아","하우스오브 비닐","포어 플랜","더 스팟 패뷸러스","낙원역","힐즈앤유로파","결","피어커피 스타필드애비뉴 그랑서울점","태극당"],
  "tea": [],
  "cafeBar": ["갗bar","힐즈앤유로파"],
  "temple": [],
  "veg": ["고사리 익스프레스 신당","나마스테 동묘점"],
  "reserve": [],
  "course": ["맷돌","홍연"],
  "coffee": ["태극당","심세정 신당","갗bar","오모 브런치 바","SOJI BREAD&COFFEE","힐즈앤유로파"],
  // Branches explicitly offering specialty coffee, hand drip or filter coffee.
  "drip": ["피어커피 광희문","피어커피","프릳츠 장충점","프릳츠 원서점","로우키 헤이그라운드점","테라로사 청계광장점","피어커피 스타필드애비뉴 그랑서울점","하우스오브 비닐","결","엔드롱","헤베커피","로우키 성수점","폰트 용산점","언페이지"],
  "bbq": ["꿉당 성수점","은주정","신솔돈","육전식당 신설동본점","동신곱창 신설동본점","미옥숯불구이","오팔식당 신설역점","달맞이광장바베큐 본점","금돼지식당","우육미"],
  "noodles": ["서령 본점","깡통만두","오레노 라멘 본점","교다이야","진주회관","재벌국수","육전제면소","필동면옥","우래옥","명동교자 본점","삼청동수제비","고사리 익스프레스 신당","정면","큰손분식당"],
  "street": ["유자유김치떡볶이 본점","나그네파전","마복림할머니집","원조순희네빈대떡","큰손분식당","고른햇살","이공김밥 안암본점"],
  "seafood": ["무교동 북어국집","충무집","철철복집","회현식당","나정순할매쭈꾸미","용두동 쭈꾸미 본점","진작다이닝 성수점"],
  "classics": ["호반","서령 본점","무교동 북어국집","충무집","애성회관","꿉당 성수점","깡통만두","영춘옥","철철복집","진주회관","부촌육회","은주정","유자유김치떡볶이 본점","나그네파전","어머니대성집","신솔돈","육전식당 신설동본점","비비밀","나정순할매쭈꾸미","오팔식당 신설역점","용두동 쭈꾸미 본점","소문난성수감자탕","필동면옥","우래옥","마복림할머니집","명동교자 본점","원조순희네빈대떡","삼청동수제비","금돼지식당","할매집","광화문국밥","원할머니보쌈족발 본점","이공김밥 안암본점","옥천옥","재벌국수","육전제면소","동신곱창 신설동본점","능동미나리 신용산점","연해장","사랑방칼국수"],
  "solo": ["큰손분식당","서령 본점","무교동 북어국집","애성회관","영춘옥","오레노 라멘 본점","교다이야","진주회관","부촌육회","헤키","어머니대성집","킹수제만두","비비밀","재벌국수","육전제면소","안목 성수","소문난성수감자탕","필동면옥","명동교자 본점","고사리 익스프레스 신당","오일제","계월","정면","안암","광화문국밥","고른햇살","이공김밥 안암본점","나마스테 동묘점","옥천옥"],
  "late": ["꿉당 성수점","영춘옥","유자유김치떡볶이 본점","어머니대성집","미옥숯불구이","소문난성수감자탕","달맞이광장바베큐 본점","금돼지식당"]
};

const localDishes = {
  "sundaeSoup": ["호반"],
  "sundaePlate": ["호반","재벌국수"],
  "yukhoe": ["부촌육회","능동미나리 신용산점"],
  "gejang": ["큰기와집"],
  "gopchang": ["동신곱창 신설동본점","연해장"],
  "daechang": ["양미옥 남대문점"],
  "seonji": ["어머니대성집","청진옥"],
  "meongge": ["충무집"],
  "jjukkumi": ["나정순할매쭈꾸미","용두동 쭈꾸미 본점","삼청동수제비"],
  "bok": ["철철복집"],
  "bugeo": ["무교동 북어국집"],
  "oxtail": ["영춘옥"]
};
const localMenus = {
  "sundaeSoup": ["국밥"],
  "sundaePlate": ["순대"],
  "yukhoe": ["육회","비빔밥"],
  "gejang": ["간장게장"],
  "gopchang": ["곱창·대창","찌개·전골"],
  "daechang": ["곱창·대창","고기구이"],
  "seonji": ["해장국"],
  "meongge": ["멍게밥"],
  "jjukkumi": ["주꾸미볶음"],
  "bok": ["복지리·복매운탕"],
  "bugeo": ["해장국"],
  "oxtail": ["곰탕·설렁탕"]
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
  meongge:["Sea squirt rice","멍게밥","ホヤご飯","海鞘饭","海鞘飯","Riz aux ascidies","Arroz con ascidias","Seescheidenreis","Nasi askidia (멍게밥)","Cơm hải tiêu (멍게밥)","ข้าวเพรียงหัวหอม (멍게밥)"],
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
  mild:["Non-spicy options","맵지 않은 메뉴","辛くない料理あり","有不辣的菜","有不辣的菜","Plats non épicés","Sin picante","Nicht scharf","Tidak pedas","Không cay","ไม่เผ็ด"],
  groupMeal:["Group dining","여럿이 함께","グループで","多人聚餐","多人聚餐","Repas de groupe","Comidas en grupo","Essen in der Gruppe","Makan bersama kelompok","Ăn uống theo nhóm","การรับประทานอาหารร่วมกันเป็นกลุ่ม"],
  drinks:["With alcohol","술과 함께","お酒と一緒に","小酌配餐","小酌配餐","Avec alcool","Con alcohol","Mit Alkohol","Dengan alkohol","Dùng kèm rượu bia","ทานคู่กับเครื่องดื่มแอลกอฮอล์"],
  light:["Light bite","가벼운 한 끼","軽めの食事","简餐","輕食","Repas léger","Comida ligera","Leichte Mahlzeit","Makanan ringan","Bữa nhẹ","ทานเบาๆ"],
  world:["Other cuisines","기타 세계음식","その他の各国料理","其他各国料理","其他各國料理","Autres cuisines","Otras cocinas","Andere Küchen","Masakan lainnya","Các nền ẩm thực khác","อาหารประเภทอื่นๆ"],
  west:["Western","양식","洋食","西餐","西餐","Occidental","Occidental","Western","Barat","Phương Tây","ทางทิศตะวันตก"],
  cn:["Chinese","중식","中華料理","中餐","中式","Chinois","Chino","chinesisch","Cina","Trung Quốc","ชาวจีน"],
  jp:["Japanese","일식","日本料理","日料","日式","japonais","japonés","japanisch","Jepang","Tiếng Nhật","ญี่ปุ่น"],
  offal:["Raw beef, blood sausage & offal","육회·순대·내장","ユッケ・スンデ・ホルモン","生拌牛肉、血肠和内脏","生拌牛肉、血腸和內臟","Bœuf cru, boudin coréen et abats","Ternera cruda, morcilla y vísceras","Rohes Rindfleisch, Blutwurst und Innereien","Daging sapi mentah, sosis darah & jeroan","Thịt bò sống, dồi và nội tạng","เนื้อวัวดิบ ไส้กรอกเลือด และเครื่องใน"],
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
  course:["Set courses","코스 요리","コース料理","套餐料理","套餐料理","Menus dégustation","Menús cerrados","Feste Menüs","Menu paket","Thực đơn theo suất","อาหารแบบคอร์ส"],
  picks:["Picks","엄선","厳選","精选","精選","Sélection","Selección","Tipps","Pilihan","Gợi ý","แนะนำ"],
  filter:["Filter","필터","絞り込み","筛选","篩選","Filtres","Filtros","Filter","Filter","Bộ lọc","ตัวกรอง"],
  category:["Category","카테고리","カテゴリー","类别","類別","Catégorie","Categoría","Kategorie","Kategori","Loại","หมวดหมู่"],
  bakery:["Bakery","빵집","ベーカリー","面包店","麵包店","Boulangerie","Panadería","Bäckerei","Toko roti","Tiệm bánh","เบเกอรี่"],
  bar:["Bar","바","バー","酒吧","酒吧","Bar","Bar","Bar","Bar","Quán bar","บาร์"],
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
  "정식·반상":["Set meals","정식·반상","定食","定食","定食","Repas avec accompagnements","Menús del día","Menüs","Paket makanan","Bữa ăn trọn gói","ชุดอาหาร"],
  "브런치":["Brunch","브런치","ブランチ","早午餐","早午餐","Brunch","Brunch","Brunch","Sarapan siang","Bữa ăn sáng muộn","บรันช์"],
  "파에야":["Paella","파에야","パエリア","西班牙烩饭","西班牙燉飯","Paella","Paella","Paella","Paella","Paella","ปาเอลล่า"],
  "커리":["Curry","커리","カレー","咖喱","咖哩","Curry","Curry","Curry","Kari","Cà ri","แกง"],
  "국밥":["Gukbap","국밥","クッパ","汤饭","湯飯","Gukbap","Gukbap","Gukbap","Gukbap","Gukbap","Gukbap"],
  "곰탕·설렁탕":["Gomtang & seolleongtang","곰탕·설렁탕","コムタン・ソルロンタン","牛骨汤与雪浓汤","牛骨湯與雪濃湯","Gomtang & seolleongtang","Gomtang & seolleongtang","Gomtang & seolleongtang","Gomtang & seolleongtang","Gomtang & seolleongtang","Gomtang & seolleongtang"],
  "해장국":["Haejangguk","해장국","ヘジャンクク","醒酒汤","醒酒湯","Haejangguk","Haejangguk","Haejangguk","Haejangguk","Haejangguk","Haejangguk"],
  "감자국":["Pork bone soup for one (감자국)","감자국 (1인용)","一人前の豚骨スープ（감자국）","单人猪骨汤（감자국）","單人豬骨湯（감자국）","Soupe de porc individuelle (감자국)","Sopa de huesos de cerdo individual (감자국)","Schweineknochensuppe für eine Person (감자국)","Sup tulang babi satu porsi (감자국)","Canh xương heo một người (감자국)","ซุปกระดูกหมูสำหรับหนึ่งคน (감자국)"],
  "감자탕":["Gamjatang · pork backbone stew","감자탕","カムジャタン","猪骨汤","豬骨湯","Gamjatang · ragoût de porc","Gamjatang · guiso de espinazo de cerdo","Gamjatang · Schweineknocheneintopf","Gamjatang · sup tulang babi","Gamjatang · canh xương heo","คัมจาทัง · ซุปกระดูกหมู"],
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
  "닭요리·백숙":["Chicken & baeksuk","닭요리·백숙","鶏料理・ペクスク","鸡肉与白煮鸡","雞肉與白煮雞","Poulet et baeksuk","Pollo y baeksuk","Hühnchen & Baeksuk","Ayam & baeksuk","Món gà và gà luộc kiểu Hàn (baeksuk)","ไก่และแบ็กซุก"],
  "족발·보쌈":["Jokbal & bossam","족발·보쌈","豚足・ポッサム","猪蹄与包肉","豬腳與包肉","Jokbal & bossam","Jokbal & bossam","Jokbal & bossam","Jokbal & bossam","Jokbal & bossam","Jokbal & bossam"],
  "수육":["Boiled meat","수육","ゆで肉","白切肉","白切肉","viande bouillie","Carne hervida","Gekochtes Fleisch","Daging rebus","Thịt luộc","เนื้อต้ม"],
  "곱창·대창":["Grilled or stewed intestines","곱창·대창","コプチャン・テチャン","小肠与大肠","小腸與大腸","Intestins grillés ou mijotés","Intestinos a la parrilla o guisados","Gegrillte oder geschmorte Innereien","Usus panggang atau rebus","Lòng nướng hoặc lòng hầm","ไส้ย่างหรือไส้ตุ๋น"],
  "육회":["Yukhoe platter","육회 단품","ユッケ単品","单点生拌牛肉","單點生拌牛肉","Tartare de bœuf à la carte","Ternera cruda a la carta","Rindertatar à la carte","Yukhoe à la carte","Bò sống trộn gọi riêng","ยุกฮเวแบบจานเดี่ยว"],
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
guideLabels["멍게밥"]=guideLabels.meongge;
const foodGroups=[
  ["밥·한 상",["비빔밥","덮밥","멍게밥","오므라이스","정식·반상","브런치","파에야","커리"]],
  ["국물·전골",["국밥","곰탕·설렁탕","해장국","감자국","감자탕","미역국","찌개·전골","복지리·복매운탕"]],
  ["면·파스타",["파스타","뇨끼","라멘","우동","쌀국수","냉면","막국수","콩국수","고기국수","칼국수·수제비","비건 누들"]],
  ["고기·해산물",["고기구이","바비큐","스테이크","돈카츠","닭요리·백숙","족발·보쌈","수육","곱창·대창","육회","순대","생선 요리","간장게장","주꾸미볶음","햄·샤퀴테리"]],
  ["분식·피자·타코",["김밥","떡볶이·라볶이","전·빈대떡","피자","타코·토르티야","후토마키"]],
  ["만두·중화요리",["만두·딤섬","탕수육","짬뽕","멘보샤","두반가지새우"]]
];
const mainMenus={
  "비빔밥": ["비비밀","능동미나리 신용산점","부촌육회"],
  "덮밥": ["진작다이닝 성수점","킹수제만두","만리지화 본점"],
  "오므라이스": ["을지다락"],
  "정식·반상": ["오일제","회현식당","산촌 인사동","발우공양","만리지화 본점","헤키"],
  "브런치": ["오모 브런치 바"],
  "파에야": ["레에스티우"],
  "커리": ["호라파","나마스테 동묘점","카레시 합정본점"],
  "국밥": ["안목 성수","안암","광화문국밥","호반"],
  "곰탕·설렁탕": ["능동미나리 신용산점","계월","옥천옥","애성회관","영춘옥","하동관 명동본점","옥동식 합정"],
  "해장국": ["어머니대성집","무교동 북어국집","청진옥"],
  "감자국": ["소문난성수감자탕"],
  "감자탕": ["소문난성수감자탕","할매집"],
  "미역국": ["오일제"],
  "찌개·전골": ["오팔식당 신설역점","은주정","연해장","동신곱창 신설동본점","진주회관"],
  "복지리·복매운탕": ["철철복집"],
  "파스타": ["오모 브런치 바","루루피피글루글루","뇨끼룸","진작다이닝 성수점","쌤쌤쌤 용산점","다로베 서울숲점","바위 파스타바 본점","바위파스타바 하우스 오브 신세계 강남점","아트와떵","이태리재","낭가","을지다락","시칠리 한남","비스트로고트 홍대점","대장장이 화덕피자집"],
  "뇨끼": ["뇨끼룸","비스트로고트 홍대점"],
  "라멘": ["오레노 라멘 본점","사루카메"],
  "우동": ["교다이야","우동 카덴 합정"],
  "쌀국수": ["정면","큰손분식당"],
  "냉면": ["필동면옥","우래옥","서령 본점","을지면옥"],
  "막국수": ["육전제면소"],
  "콩국수": ["진주회관"],
  "고기국수": ["재벌국수"],
  "칼국수·수제비": ["명동교자 본점","삼청동수제비","깡통만두","사랑방칼국수"],
  "비건 누들": ["고사리 익스프레스 신당"],
  "고기구이": ["신솔돈","육전식당 신설동본점","미옥숯불구이","우래옥","금돼지식당","꿉당 성수점","은주정","양미옥 남대문점","오팔식당 신설역점"],
  "바비큐": ["로코스비비큐 경리단길본점","달맞이광장바베큐 본점"],
  "스테이크": ["우육미","두가헌 레스토랑","오모 브런치 바","쌤쌤쌤 용산점"],
  "돈카츠": ["헤키","이츠야","진작다이닝 성수점"],
  "닭요리·백숙": ["달맞이광장바베큐 본점","계월","사랑방칼국수","묵정"],
  "족발·보쌈": ["할매집","원할머니보쌈족발 본점"],
  "수육": ["안목 성수","옥천옥","어머니대성집","재벌국수","필동면옥","을지면옥"],
  "곱창·대창": ["동신곱창 신설동본점","양미옥 남대문점","연해장"],
  "육회": ["능동미나리 신용산점","부촌육회"],
  "순대": ["재벌국수","호반"],
  "생선 요리": ["충무집","회현식당","만리지화 본점","사피드서울"],
  "간장게장": ["큰기와집"],
  "주꾸미볶음": ["나정순할매쭈꾸미","용두동 쭈꾸미 본점","삼청동수제비"],
  "햄·샤퀴테리": ["세스크 멘슬","랑빠스81"],
  "김밥": ["큰손분식당","고른햇살","이공김밥 안암본점"],
  "떡볶이·라볶이": ["마복림할머니집","고른햇살","유자유김치떡볶이 본점"],
  "전·빈대떡": ["육전제면소","원조순희네빈대떡","삼청동수제비","나그네파전","묵정"],
  "피자": ["다로베 서울숲점","대장장이 화덕피자집"],
  "타코·토르티야": ["바토스","맷돌","살사리까"],
  "후토마키": ["진작다이닝 성수점"],
  "만두·딤섬": ["필동면옥","명동교자 본점","킹수제만두","깡통만두","홍연","티엔미미 홍대점"],
  "탕수육": ["진가 연남","홍연"],
  "짬뽕": ["우육미","홍연"],
  "멘보샤": ["진진"],
  "두반가지새우": ["진가 연남"],
  "멍게밥": ["충무집"]
};
const soloOnly={
  "소문난성수감자탕": ["감자국"],
  "재벌국수": ["고기국수"],
  "육전제면소": ["막국수"],
  "안목 성수": ["국밥"],
  "필동면옥": ["냉면"],
  "명동교자 본점": ["칼국수·수제비"],
  "옥천옥": ["곰탕·설렁탕"],
  "어머니대성집": ["해장국"],
  "부촌육회": ["비빔밥"],
  "사랑방칼국수": ["칼국수·수제비"],
  "을지면옥": ["냉면"],
  "진주회관": ["콩국수"]
};
const lightOnly={
  "재벌국수": ["고기국수"],
  "킹수제만두": ["만두·딤섬"],
  "오모 브런치 바": ["브런치"],
  "진작다이닝 성수점": ["후토마키"]
};
const menuService={
  "회현식당":{"정식·반상":["lunch"]},
  "은주정":{"고기구이":["dinner"]},
  "홍연":{"만두·딤섬":["lunch"]}
};
// Store examples by restaurant and menu so list hints cannot suggest
// another dish. Omit unknown spice levels and rotating courses.
const mildMenus={
  "신솔돈": {"고기구이":"뼈삼겹살"},
  "육전식당 신설동본점": {"고기구이":"통목살"},
  "육전제면소": {"막국수":"들기름막국수","전·빈대떡":"육전"},
  "미옥숯불구이": {"고기구이":"숙성 옥목살"},
  "안목 성수": {"국밥":"기본 돼지국밥","수육":"수육"},
  "뇨끼룸": {"뇨끼":"트러플 크림 뇨끼"},
  "달맞이광장바베큐 본점": {"닭요리·백숙":"소금 바베큐","바비큐":"소금 바베큐"},
  "우래옥": {"냉면":"평양냉면","고기구이":"불고기"},
  "명동교자 본점": {"칼국수·수제비":"칼국수 · 마늘김치는 매워요","만두·딤섬":"만두"},
  "금돼지식당": {"고기구이":"본삼겹"},
  "오일제": {"미역국":"들깨 미역국","정식·반상":"들깨 미역국"},
  "능동미나리 신용산점": {"곰탕·설렁탕":"미나리 곰탕","육회":"미나리 육회","비빔밥":"미나리 육회비빔밥"},
  "계월": {"곰탕·설렁탕":"백곰탕","닭요리·백숙":"백곰탕"},
  "광화문국밥": {"국밥":"돼지국밥"},
  "우육미": {"스테이크":"티본스테이크"},
  "큰손분식당": {"김밥":"통계란 김밥"},
  "고른햇살": {"김밥":"참치김밥"},
  "이공김밥 안암본점": {"김밥":"참치폭탄김밥"},
  "원할머니보쌈족발 본점": {"족발·보쌈":"보쌈 · 매운 무김치는 따로"},
  "옥천옥": {"곰탕·설렁탕":"설렁탕","수육":"수육"},
  "다로베 서울숲점": {"파스타":"포르치니 파스타","피자":"마르게리타 피자"},
  "서령 본점": {"냉면":"순면"},
  "무교동 북어국집": {"해장국":"북어해장국"},
  "애성회관": {"곰탕·설렁탕":"한우곰탕"},
  "꿉당 성수점": {"고기구이":"코쿠미 목살"},
  "영춘옥": {"곰탕·설렁탕":"꼬리곰탕"},
  "철철복집": {"복지리·복매운탕":"복지리"},
  "오레노 라멘 본점": {"라멘":"토리빠이탄"},
  "교다이야": {"우동":"가케우동"},
  "헤키": {"돈카츠":"히레카츠정식","정식·반상":"히레카츠정식"},
  "사루카메": {"라멘":"바지락 라멘"},
  "이츠야": {"돈카츠":"안심 돈카츠"},
  "우동 카덴 합정": {"우동":"자루우동"},
  "하동관 명동본점": {"곰탕·설렁탕":"곰탕"},
  "옥동식 합정": {"곰탕·설렁탕":"돼지곰탕"},
  "만리지화 본점": {"덮밥":"장어덮밥","생선 요리":"장어덮밥","정식·반상":"장어덮밥"},
  "대장장이 화덕피자집": {"피자":"마르게리타 엑스트라 피자","파스타":"크림 파스타"},
  "사랑방칼국수": {"닭요리·백숙":"백숙백반 · 주문 인원 확인"},
  "재벌국수": {"고기국수":"고기국수","수육":"돔베고기","순대":"막창순대"},
  "오모 브런치 바": {"브런치":"프렌치 토스트"},
  "비비밀": {"비빔밥":"나물비빔밥 · 고추장은 따로 요청하세요"},
  "오팔식당 신설역점": {"고기구이":"삼겹살"},
  "진작다이닝 성수점": {"후토마키":"후토마키 · 와사비는 따로 요청하세요","덮밥":"연어덮밥","돈카츠":"돈카츠","파스타":"관자 버터 파스타"},
  "로코스비비큐 경리단길본점": {"바비큐":"훈연 바비큐 · 소스는 따로 요청하세요"},
  "필동면옥": {"냉면":"평양냉면 · 고춧가루는 빼 달라고 하세요","수육":"제육","만두·딤섬":"평양식 만두"},
  "원조순희네빈대떡": {"전·빈대떡":"녹두빈대떡"},
  "삼청동수제비": {"칼국수·수제비":"수제비","전·빈대떡":"감자전"},
  "쌤쌤쌤 용산점": {"파스타":"잠봉뵈르 파스타"},
  "정면": {"쌀국수":"백면"},
  "킹수제만두": {"만두·딤섬":"군만두"},
  "나그네파전": {"전·빈대떡":"해물파전"},
  "어머니대성집": {"해장국":"선지해장국","수육":"수육"},
  "호반": {"순대":"모둠순대","국밥":"순대국"},
  "세스크 멘슬": {"햄·샤퀴테리":"수제 햄"},
  "깡통만두": {"칼국수·수제비":"사골칼국수"},
  "홍연": {"탕수육":"탕수육","만두·딤섬":"새우 딤섬"},
  "회현식당": {"정식·반상":"점심 생선정식","생선 요리":"제철 생선 · 와사비는 따로 요청하세요"},
  "진주회관": {"콩국수":"콩국수"},
  "부촌육회": {"육회":"참기름 육회","비빔밥":"육회비빔밥 · 고추장은 따로 요청하세요"},
  "청진옥": {"해장국":"선지해장국"},
  "큰기와집": {"간장게장":"간장게장"},
  "을지면옥": {"냉면":"평양냉면 · 고춧가루는 빼 달라고 하세요","수육":"수육"},
  "두가헌 레스토랑": {"스테이크":"안심 스테이크"},
  "을지다락": {"오므라이스":"다락 오므라이스"},
  "카레시 합정본점": {"커리":"수프카레 · 가장 순한 단계로 주문하세요"},
  "진진": {"멘보샤":"멘보샤"},
  "티엔미미 홍대점": {"만두·딤섬":"새우 딤섬"},
  "비스트로고트 홍대점": {"뇨끼":"수제 트러플 뇨끼"},
  "랑빠스81": {"햄·샤퀴테리":"샤퀴테리"},
  "진가 연남": {"탕수육":"유자탕수육"},
  "은주정": {"고기구이":"저녁 삼겹살 · 매운 김치찌개가 함께 나와요"}
};
const spicyMenus={
  "우육미": {"짬뽕":"짬뽕"},
  "나정순할매쭈꾸미": {"주꾸미볶음":"주꾸미볶음"},
  "오팔식당 신설역점": {"찌개·전골":"부대찌개"},
  "용두동 쭈꾸미 본점": {"주꾸미볶음":"주꾸미볶음"},
  "마복림할머니집": {"떡볶이·라볶이":"떡볶이·라볶이"},
  "고사리 익스프레스 신당": {"비건 누들":"라유 비빔면"},
  "계월": {"곰탕·설렁탕":"홍곰탕","닭요리·백숙":"홍곰탕"},
  "정면": {"쌀국수":"홍면"},
  "고른햇살": {"떡볶이·라볶이":"치즈라볶이"},
  "킹수제만두": {"덮밥":"마파두부덮밥"},
  "유자유김치떡볶이 본점": {"떡볶이·라볶이":"김치떡볶이"},
  "철철복집": {"복지리·복매운탕":"복매운탕"},
  "오레노 라멘 본점": {"라멘":"카라빠이탄"},
  "은주정": {"찌개·전골":"김치찌개"},
  "을지다락": {"파스타":"매콤 크림 파스타"},
  "카레시 합정본점": {"커리":"수프카레 · 매운 단계로 주문하세요"},
  "진가 연남": {"두반가지새우":"두반가지새우"},
  "동신곱창 신설동본점": {"찌개·전골":"곱창전골","곱창·대창":"야채곱창"},
  "진작다이닝 성수점": {"덮밥":"대창덮밥"},
  "소문난성수감자탕": {"감자탕":"감자탕"},
  "삼청동수제비": {"주꾸미볶음":"주꾸미볶음"},
  "할매집": {"감자탕":"감자탕"},
  "이공김밥 안암본점": {"김밥":"제육김밥"},
  "홍연": {"짬뽕":"짬뽕"},
  "진주회관": {"찌개·전골":"김치찌개"},
  "티엔미미 홍대점": {"만두·딤섬":"마라딤섬"}
};
// Keep vegetarian suggestions tied to orders, even at mixed-menu restaurants.
const vegetarianMenus={
  "나마스테 동묘점":{"커리":"팔락파니르 · 시금치와 치즈가 들어간 커리"},
  "고사리 익스프레스 신당":{"비건 누들":"고사리 클래식 온면"},
  "산촌 인사동":{"정식·반상":"사찰음식 정식"},
  "발우공양":{"정식·반상":"사찰음식 코스"}
};
const dishHints={
  "팔락파니르 · 시금치와 치즈가 들어간 커리": ["Palak paneer · Spinach and cheese curry","팔락파니르 · 시금치와 치즈가 들어간 커리","パラクパニール（ほうれん草とチーズのカレー）","菠菜奶酪咖喱（含乳制品）","菠菜起司咖哩（含乳製品）","Palak paneer · Curry aux épinards et au fromage","Palak paneer · Curry de espinacas y queso","Palak Paneer · Curry mit Spinat und Käse","Palak paneer · Kari bayam dan keju","Palak paneer · Cà ri rau bina và phô mai","ปาลักปานีร์ · แกงผักโขมใส่ชีส"],
  "육회비빔밥": ["Raw beef bibimbap","육회비빔밥","ユッケビビンバ","生牛肉拌饭","生牛肉拌飯","Bibimbap au bœuf cru","Bibimbap de ternera cruda","Bibimbap mit rohem Rindfleisch","Bibimbap dengan daging sapi mentah","Cơm trộn thịt bò sống","ข้าวยำเนื้อดิบ"],
  "히레카츠정식": ["Pork tenderloin cutlet set","히레카츠정식","ヒレカツ定食","炸猪里脊定食","炸豬菲力定食","Menu de filet de porc pané","Menú de solomillo de cerdo empanado","Paniertes Schweinefilet mit Beilagen","Paket katsu has dalam babi","Suất thăn heo chiên xù","ชุดทงคัตสึสันในหมู"],
  "사찰음식 정식": ["Temple cuisine set meal","사찰음식 정식","精進料理の定食","寺院素食套餐","寺院素食套餐","Menu de cuisine des temples","Menú de cocina de templo","Buddhistisches Tempelmenü","Paket masakan kuil Buddha","Suất cơm chay nhà chùa","ชุดอาหารวัดพุทธ"],
  "사찰음식 코스": ["Temple cuisine tasting menu","사찰음식 코스","精進料理のコース","寺院素食料理套餐","寺院素食料理套餐","Menu dégustation de cuisine des temples","Menú degustación de cocina de templo","Mehrgängiges Tempelmenü","Menu degustasi masakan kuil Buddha","Thực đơn nhiều món chay nhà chùa","คอร์สอาหารวัดพุทธ"],
  "고사리 클래식 온면": ["Gosari Classic hot noodles","고사리 클래식 온면","コサリ・クラシック温麺","经典蕨菜热汤面","經典蕨菜熱湯麵","Nouilles chaudes Gosari Classic","Fideos calientes Gosari Classic","Warme Gosari-Classic-Nudeln","Mi kuah hangat Gosari Classic","Mì nóng Gosari Classic","บะหมี่ร้อนโกซารีคลาสสิก"],
  "뼈삼겹살": ["Bone-in pork belly","뼈삼겹살","骨付きサムギョプサル","带骨五花肉","帶骨五花肉","Poitrine de porc avec os","Panceta con hueso","Schweinebauch mit Knochen","Samcan babi bertulang","Ba chỉ heo có xương","หมูสามชั้นติดกระดูก"],
  "통목살": ["Thick-cut pork collar","통목살","厚切り豚肩ロース","厚切猪颈肉","厚切豬梅花肉","Échine de porc épaisse","Cuello de cerdo de corte grueso","Dick geschnittener Schweinenacken","Daging leher babi potong tebal","Nạc vai heo cắt dày","สันคอหมูหั่นหนา"],
  "숙성 옥목살": ["Aged pork collar (Ok Moksal)","숙성 옥목살","熟成豚肩ロース","熟成猪颈肉","熟成豬梅花肉","Échine de porc maturée","Cuello de cerdo madurado","Gereifter Schweinenacken","Daging leher babi yang dilayukan","Nạc vai heo ủ chín","สันคอหมูบ่ม"],
  "트러플 크림 뇨끼": ["Truffle cream gnocchi","트러플 크림 뇨끼","トリュフクリームニョッキ","松露奶油意式团子","松露奶油義式麵疙瘩","Gnocchis à la crème de truffe","Ñoquis con crema de trufa","Gnocchi in Trüffelrahm","Gnocchi krim truffle","Gnocchi sốt kem nấm truffle","ญ็อกกีครีมทรัฟเฟิล"],
  "불고기": ["Bulgogi","불고기","プルコギ","韩式烤牛肉","韓式烤牛肉","Bulgogi de bœuf","Bulgogi de ternera","Rindfleisch-Bulgogi","Bulgogi sapi","Bulgogi bò","พุลโกกิเนื้อ"],
  "만두": ["Mandu dumplings","만두","マンドゥ","韩式饺子","韓式餃子","Raviolis coréens","Empanadillas coreanas","Koreanische Teigtaschen","Pangsit Korea","Bánh xếp Hàn Quốc","เกี๊ยวเกาหลี"],
  "본삼겹": ["Bone-in pork belly (Bon Samgyeop)","본삼겹","骨付きサムギョプサル","带骨五花肉","帶骨五花肉","Poitrine de porc avec os","Panceta con hueso","Schweinebauch mit Knochen","Samcan babi bertulang","Ba chỉ heo có xương","หมูสามชั้นติดกระดูก"],
  "들깨 미역국": ["Seaweed soup with perilla seeds","들깨 미역국","エゴマ入りわかめスープ","紫苏籽海带汤","紫蘇籽海帶湯","Soupe d’algues aux graines de périlla","Sopa de algas con semillas de perilla","Algensuppe mit Perillasamen","Sup rumput laut dengan biji perila","Canh rong biển hạt tía tô","ซุปสาหร่ายใส่เมล็ดงาขี้ม้อน"],
  "미나리 곰탕": ["Beef soup with water dropwort","미나리 곰탕","セリ入り牛肉スープ","水芹牛肉汤","水芹牛肉湯","Soupe de bœuf au minari","Sopa de ternera con minari","Rindfleischsuppe mit Minari","Sup sapi dengan minari","Canh bò rau cần","ซุปเนื้อใส่ผักมินาริ"],
  "미나리 육회": ["Raw beef with water dropwort","미나리 육회","セリのユッケ","水芹拌生牛肉","水芹拌生牛肉","Tartare de bœuf au minari","Ternera cruda con minari","Rindertatar mit Minari","Daging sapi mentah dengan minari","Thịt bò sống trộn rau cần","เนื้อดิบคลุกผักมินาริ"],
  "돼지국밥": ["Pork soup with rice","돼지국밥","豚肉クッパ","猪肉汤饭","豬肉湯飯","Soupe de porc au riz","Sopa de cerdo con arroz","Schweinefleischsuppe mit Reis","Sup babi dengan nasi","Canh thịt heo ăn với cơm","ซุปหมูกับข้าว"],
  "티본스테이크": ["T-bone steak","티본스테이크","Tボーンステーキ","丁骨牛排","丁骨牛排","Steak T-bone","Chuletón T-bone","T-Bone-Steak","Steik T-bone","Bít tết chữ T","สเต๊กทีโบน"],
  "설렁탕": ["Seolleongtang · Beef bone soup","설렁탕","ソルロンタン","雪浓汤","雪濃湯","Seolleongtang · Bouillon d’os de bœuf","Seolleongtang · Sopa de huesos de res","Seolleongtang · Rinderknochenbrühe","Seolleongtang · Sup tulang sapi","Seolleongtang · Canh xương bò","ซอลลองทัง · ซุปกระดูกวัว"],
  "순면": ["Buckwheat noodles (Sunmyeon)","순면","純そば冷麺","纯荞麦冷面","純蕎麥冷麵","Nouilles froides de sarrasin","Fideos fríos de trigo sarraceno","Kalte Buchweizennudeln","Mi soba dingin","Mì kiều mạch lạnh","บะหมี่บักวีตเย็น"],
  "한우곰탕": ["Hanwoo beef soup","한우곰탕","韓牛コムタン","韩牛牛肉汤","韓牛牛肉湯","Soupe de bœuf Hanwoo","Sopa de ternera Hanwoo","Hanwoo-Rindfleischsuppe","Sup sapi Hanwoo","Canh bò Hanwoo","ซุปเนื้อฮันอู"],
  "코쿠미 목살": ["Kokumi pork collar","코쿠미 목살","コクミ豚肩ロース","Kokumi 猪颈肉","Kokumi 豬梅花肉","Échine de porc Kokumi","Cuello de cerdo Kokumi","Kokumi-Schweinenacken","Daging leher babi Kokumi","Nạc vai heo Kokumi","สันคอหมูโคคูมิ"],
  "자루우동": ["Cold udon with dipping sauce","자루우동","ざるうどん","冷乌冬蘸面","冷烏龍沾麵","Udon froids avec sauce à part","Udon frío con salsa aparte","Kalte Udon mit Dip","Udon dingin dengan saus celup","Udon lạnh chấm sốt","อุด้งเย็นจิ้มซอส"],
  "곰탕": ["Beef gomtang","곰탕","牛肉コムタン","牛肉汤","牛肉湯","Soupe de bœuf","Sopa de ternera","Rindfleischsuppe","Sup sapi","Canh bò","ซุปเนื้อวัว"],
  "돼지곰탕": ["Pork gomtang","돼지곰탕","豚肉コムタン","猪肉清汤","豬肉清湯","Bouillon de porc","Caldo de cerdo","Schweinefleischbrühe","Sup bening babi","Canh thịt heo","ซุปหมูน้ำใส"],
  "크림 파스타": ["Cream pasta","크림 파스타","クリームパスタ","奶油意面","奶油義大利麵","Pâtes à la crème","Pasta con crema","Pasta mit Sahnesauce","Pasta krim","Mì Ý sốt kem","พาสต้าครีม"],
  "돔베고기": ["Jeju-style boiled pork","돔베고기","済州式ゆで豚","济州白切猪肉","濟州白切豬肉","Porc bouilli façon Jeju","Cerdo cocido al estilo de Jeju","Gekochtes Schweinefleisch nach Jeju-Art","Babi rebus khas Jeju","Thịt heo luộc kiểu Jeju","หมูต้มแบบเชจู"],
  "막창순대": ["Makchang sundae · Stuffed pork intestine","막창순대","マクチャンスンデ（豚の腸詰め）","韩式猪肠血肠","韓式豬腸血腸","Boudin coréen de porc","Morcilla coreana de cerdo","Koreanische Blutwurst im Schweinedarm","Sundae usus babi","Dồi heo kiểu Hàn","ไส้กรอกเลือดหมูเกาหลี"],
  "삼겹살": ["Pork belly","삼겹살","サムギョプサル","五花肉","五花肉","Poitrine de porc","Panceta de cerdo","Schweinebauch","Samcan babi","Ba chỉ heo","หมูสามชั้น"],
  "관자 버터 파스타": ["Scallop and butter pasta","관자 버터 파스타","ホタテのバターパスタ","黄油扇贝意面","奶油干貝義大利麵","Pâtes aux noix de Saint-Jacques et au beurre","Pasta con vieiras y mantequilla","Pasta mit Jakobsmuscheln und Butter","Pasta mentega dengan kerang simping","Mì Ý sò điệp sốt bơ","พาสต้าหอยเชลล์ผัดเนย"],
  "제육": ["Sliced boiled pork","제육","ゆで豚の薄切り","白切猪肉","白切豬肉","Tranches de porc bouilli","Cerdo cocido en lonchas","Gekochtes Schweinefleisch in Scheiben","Irisan babi rebus","Thịt heo luộc thái lát","หมูต้มหั่นชิ้น"],
  "평양식 만두": ["Pyongyang-style dumplings","평양식 만두","平壌式マンドゥ","平壤式饺子","平壤式餃子","Raviolis de Pyongyang","Empanadillas de Pionyang","Teigtaschen nach Pjöngjanger Art","Pangsit khas Pyongyang","Bánh xếp kiểu Bình Nhưỡng","เกี๊ยวแบบเปียงยาง"],
  "녹두빈대떡": ["Mung bean pancake","녹두빈대떡","緑豆チヂミ","绿豆煎饼","綠豆煎餅","Galette de haricot mungo","Tortita de judía mungo","Mungbohnenpfannkuchen","Panekuk kacang hijau","Bánh đậu xanh áp chảo","แพนเค้กถั่วเขียว"],
  "잠봉뵈르 파스타": ["Ham and butter pasta","잠봉뵈르 파스타","ハムとバターのパスタ","黄油火腿意面","奶油火腿義大利麵","Pâtes jambon-beurre","Pasta con jamón y mantequilla","Pasta mit Schinken und Butter","Pasta ham dan mentega","Mì Ý giăm bông và bơ","พาสต้าแฮมเนย"],
  "모둠순대": ["Assorted Korean blood sausage","모둠순대","スンデ盛り合わせ","韩式血肠拼盘","韓式血腸拼盤","Assortiment de boudins coréens","Surtido de morcillas coreanas","Koreanische Blutwurstplatte","Aneka sosis darah Korea","Dồi Hàn Quốc thập cẩm","ไส้กรอกเลือดเกาหลีรวม"],
  "수제 햄": ["House-made ham","수제 햄","自家製ハム","自制火腿","自製火腿","Jambon maison","Jamón casero","Hausgemachter Schinken","Ham buatan sendiri","Giăm bông nhà làm","แฮมทำเอง"],
  "점심 생선정식": ["Lunch fish set","점심 생선정식","ランチの魚定食","午餐鱼定食","午餐魚定食","Menu de poisson du midi","Menú de pescado de mediodía","Fisch-Mittagsmenü","Paket makan siang ikan","Suất cá buổi trưa","ชุดปลามื้อกลางวัน"],
  "참기름 육회": ["Raw beef with sesame oil","참기름 육회","ごま油のユッケ","香油拌生牛肉","麻油拌生牛肉","Tartare de bœuf à l’huile de sésame","Ternera cruda con aceite de sésamo","Rindertatar mit Sesamöl","Daging sapi mentah dengan minyak wijen","Thịt bò sống trộn dầu mè","เนื้อวัวดิบคลุกน้ำมันงา"],
  "안심 스테이크": ["Tenderloin steak","안심 스테이크","ヒレステーキ","菲力牛排","菲力牛排","Filet de bœuf","Solomillo de ternera","Filetsteak","Steik tenderloin","Bít tết thăn nội","สเต๊กเนื้อสันใน"],
  "다락 오므라이스": ["Darak omelet rice","다락 오므라이스","タラクオムライス","Darak 蛋包饭","Darak 蛋包飯","Riz à l’omelette Darak","Arroz con tortilla Darak","Darak-Omelettreis","Nasi omelet Darak","Cơm trứng cuộn Darak","ข้าวห่อไข่ดารัก"],
  "수제 트러플 뇨끼": ["House-made truffle gnocchi","수제 트러플 뇨끼","自家製トリュフニョッキ","手工松露意式团子","手工松露義式麵疙瘩","Gnocchis maison à la truffe","Ñoquis caseros con trufa","Hausgemachte Trüffelgnocchi","Gnocchi truffle buatan sendiri","Gnocchi nấm truffle nhà làm","ญ็อกกีทรัฟเฟิลทำเอง"],
  "샤퀴테리": ["Charcuterie","샤퀴테리","シャルキュトリー","法式熟肉拼盘","法式冷肉盤","Charcuterie","Charcutería","Charcuterie","Aneka daging olahan","Thịt nguội kiểu Pháp","โคลด์คัต"],
  "치즈라볶이": ["Spicy rice cakes with ramen and cheese","치즈라볶이","チーズラポッキ","芝士辣炒年糕拉面","起司辣炒年糕拉麵","Rappokki au fromage","Rapokki con queso","Rabokki mit Käse","Rabokki keju","Bánh gạo cay với mì và phô mai","ราบกกีชีส"],
  "김치떡볶이": ["Kimchi tteokbokki","김치떡볶이","キムチトッポッキ","泡菜炒年糕","泡菜炒年糕","Tteokbokki au kimchi","Tteokbokki con kimchi","Tteokbokki mit Kimchi","Tteokbokki kimchi","Bánh gạo xào kim chi","ต๊อกบกกีกิมจิ"],
  "곱창전골": ["Intestine hot pot","곱창전골","ホルモン鍋","肥肠火锅","肥腸鍋","Potée aux intestins","Cazuela de intestinos","Darm-Eintopf","Sup usus dalam panci panas","Lẩu lòng","หม้อไฟไส้"],
  "야채곱창": ["Stir-fried pork intestines and vegetables","야채곱창","豚ホルモンと野菜の炒め物","蔬菜炒猪肠","蔬菜炒豬腸","Intestins de porc sautés aux légumes","Intestinos de cerdo con verduras salteadas","Gebratener Schweinedarm mit Gemüse","Tumis usus babi dan sayuran","Lòng heo xào rau","ไส้หมูผัดผัก"],
  "안심 돈카츠": ["Pork tenderloin cutlet","안심 돈카츠","ヒレカツ","炸猪里脊","炸豬菲力","Filet de porc pané","Solomillo de cerdo empanado","Paniertes Schweinefilet","Katsu has dalam babi","Thăn heo chiên xù","ทงคัตสึสันในหมู"],
  "복지리": ["Clear pufferfish soup","복지리","フグの澄ましスープ","清汤河豚","清湯河豚","Soupe claire de poisson-globe","sopa clara de pez globo","Klare Kugelfischsuppe","Sup ikan buntal bening","Súp cá nóc trong veo","ซุปปลาปักเป้าใส"],
  "토리빠이탄": ["Tori paitan","토리빠이탄","鶏白湯","鸡白汤拉面","雞白湯拉麵","Tori paitan","Tori paitan","Tori paitan","Tori paitan","Tori paitan","Tori paitan"],
  "백곰탕": ["White chicken soup","백곰탕","白い鶏コムタン","清汤鸡肉汤饭","清湯雞肉湯飯","Soupe blanche au poulet","Sopa blanca de pollo","Weiße Hühnersuppe","Sup ayam putih","Súp gà trắng","ซุปไก่ขาว"],
  "기본 돼지국밥": ["Plain pork soup with rice","기본 돼지국밥","基本のテジクッパ","原味猪肉汤饭","原味豬肉湯飯","Soupe de porc nature avec du riz","Sopa de cerdo simple con arroz","Einfache Schweinefleischsuppe mit Reis","Sup babi polos dengan nasi","Canh thịt lợn đơn giản với cơm","ซุปหมูธรรมดาทานกับข้าว"],
  "칼국수 · 마늘김치는 매워요": ["Kalguksu · The garlic kimchi is spicy","칼국수 · 마늘김치는 매워요","カルグクス（にんにくキムチは辛め）","刀切面，蒜味泡菜较辣","刀切麵，蒜味泡菜較辣","Kalguksu · Le kimchi à l'ail est épicé","Kalguksu · El kimchi de ajo es picante","Kalguksu · Das Knoblauch-Kimchi ist scharf","Kalguksu · Kimchi bawang putihnya pedas","Kalguksu · Kimchi tỏi có vị cay","Kalguksu · กิมจิกระเทียมมีรสเผ็ด"],
  "참치김밥": ["Tuna gimbap","참치김밥","ツナキンパ","金枪鱼紫菜包饭","鮪魚紫菜包飯","Gimbap au thon","gimbap de atún","Thunfisch-Gimbap","Tuna gimbap","gimbap cá ngừ","กิมบับปลาทูน่า"],
  "통계란 김밥": ["Egg gimbap","통계란 김밥","卵キンパ","鸡蛋紫菜包饭","雞蛋紫菜包飯","Gimbap aux œufs","Gimbap de huevo","Eier-Gimbap","Gimbap telur","Gimbap trứng","ไข่กิมบับ"],
  "가케우동": ["Kake udon","가케우동","かけうどん","清汤乌冬面","清湯烏龍麵","Kake udon","Kake udon","Kake Udon","Kake udon","Kake udon","คาเคะอุด้ง"],
  "바지락 라멘": ["Clam ramen","바지락 라멘","あさりラーメン","蛤蜊拉面","蛤蜊拉麵","ramen aux palourdes","ramen de almejas","Muschel-Ramen","Ramen kerang","Mì ramen nghêu","ราเมนหอยลาย"],
  "소금 바베큐": ["Salt-grilled chicken","소금 바베큐","鶏の塩焼き","盐烤鸡肉","鹽烤雞肉","Poulet grillé au sel","Pollo a la parrilla con sal","Salzgegrilltes Hähnchen","Ayam panggang garam","Gà nướng muối","ไก่ย่างเกลือ"],
  "백숙백반 · 주문 인원 확인": ["Baeksuk · Ask about minimum portions","백숙백반 · 주문 인원 확인","鶏の水炊き定食（注文人数を確認）","白煮鸡套餐，请确认起订人数","白煮雞套餐，請確認起訂人數","Baeksuk · Renseignez-vous sur les portions minimales","Baeksuk · Preguntar sobre las porciones mínimas","Baeksuk · Fragen Sie nach Mindestportionen","Baeksuk · Tanyakan tentang porsi minimum","Baeksuk · Hỏi về khẩu phần tối thiểu","แบคซุก · สอบถามเกี่ยวกับปริมาณขั้นต่ำ"],
  "나물비빔밥 · 고추장은 따로 요청하세요": ["Vegetable bibimbap · Ask for chili paste on the side","나물비빔밥 · 고추장은 따로 요청하세요","ナムルビビンバ（コチュジャンは別添えで）","蔬菜拌饭，请将辣酱另放","蔬菜拌飯，請將辣醬另放","Bibimbap aux légumes · Demandez le gochujang à part","Bibimbap de verduras · Pide el gochujang aparte","Gemüse-Bibimbap · Gochujang separat bestellen","Bibimbap sayur · Minta gochujang terpisah","Cơm trộn rau · Xin để riêng tương ớt","ข้าวยำผัก · ขอโคชูจังแยก"],
  "육회비빔밥 · 고추장은 따로 요청하세요": ["Raw beef bibimbap · Ask for chili paste on the side","육회비빔밥 · 고추장은 따로 요청하세요","ユッケビビンバ（コチュジャンは別添えで）","生牛肉拌饭，请将辣酱另放","生牛肉拌飯，請將辣醬另放","Bibimbap au bœuf cru · Demandez le gochujang à part","Bibimbap de ternera cruda · Pide el gochujang aparte","Bibimbap mit rohem Rindfleisch · Gochujang separat bestellen","Bibimbap daging sapi mentah · Minta gochujang terpisah","Cơm trộn thịt bò sống · Xin để riêng tương ớt","ข้าวยำเนื้อดิบ · ขอโคชูจังแยก"],
  "후토마키 · 와사비는 따로 요청하세요": ["Futomaki · Ask for wasabi on the side","후토마키 · 와사비는 따로 요청하세요","太巻き（わさびは別添えで）","粗卷寿司，请将芥末另放","粗卷壽司，請將山葵另放","Futomaki · Demandez le wasabi à part","Futomaki · Pide el wasabi aparte","Futomaki · Wasabi separat bestellen","Futomaki · Minta wasabi terpisah","Futomaki · Xin để riêng wasabi","Futomaki · ขอวาซาบิแยก"],
  "제철 생선 · 와사비는 따로 요청하세요": ["Seasonal fish · Ask for wasabi on the side","제철 생선 · 와사비는 따로 요청하세요","旬の魚（わさびは別添えで）","时令鱼，请将芥末另放","時令魚，請將山葵另放","Plats de poisson · Demandez le wasabi à part","Platos de pescado · Pide el wasabi aparte","Fischgerichte · Wasabi separat bestellen","Hidangan ikan · Minta wasabi terpisah","Các món cá · Xin để riêng wasabi","อาหารประเภทปลา · ขอวาซาบิแยก"],
  "훈연 바비큐 · 소스는 따로 요청하세요": ["Smoked BBQ · Ask for sauce on the side","훈연 바비큐 · 소스는 따로 요청하세요","燻製バーベキュー（ソースは別添えで）","烟熏烤肉，请将酱汁另放","煙燻烤肉，請將醬汁另放","Barbecue fumé · Sauce à part","Barbacoa ahumada · Salsa aparte","Geräuchertes BBQ · Sauce separat","BBQ asap · Minta saus terpisah","Thịt nướng hun khói · Xin để riêng sốt","บาร์บีคิวรมควัน · ขอแยกซอส"],
  "평양냉면 · 고춧가루는 빼 달라고 하세요": ["Pyongyang cold noodles · Ask for no chili flakes","평양냉면 · 고춧가루는 빼 달라고 하세요","平壌冷麺（粉唐辛子抜きで）","平壤冷面，请不要加辣椒粉","平壤冷麵，請不要加辣椒粉","Naengmyeon · Demandez sans piment","Naengmyeon · Pide sin chile","Naengmyeon · Ohne Chiliflocken bestellen","Naengmyeon · Minta tanpa bubuk cabai","Mì lạnh · Xin không rắc ớt bột","บะหมี่เย็น · ขอไม่ใส่พริกป่น"],
  "보쌈 · 매운 무김치는 따로": ["Bossam · Skip the spicy radish kimchi","보쌈 · 매운 무김치는 따로","ポッサム（辛い大根キムチは別に）","包肉，辣萝卜泡菜另放","包肉，辣蘿蔔泡菜另放","Bossam · Évitez le kimchi de radis piquant","Bossam · Evita el kimchi de rábano picante","Bossam · Scharfes Rettich-Kimchi weglassen","Bossam · Hindari kimchi lobak pedas","Bossam · Bỏ phần kim chi củ cải cay","โพซัม · เลี่ยงกิมจิหัวไชเท้ารสเผ็ด"],
  "수프카레 · 가장 순한 단계로 주문하세요": ["Soup curry · Choose the mildest level","수프카레 · 가장 순한 단계로 주문하세요","スープカレー（一番辛くないものを選択）","汤咖喱，选最低辣度","湯咖哩，選最低辣度","Soupe au curry · Demandez la version la plus douce","Sopa de curry · Elige el nivel más suave","Currysuppe · Mildeste Stufe wählen","Sup kari · Pilih level paling ringan","Súp cà ri · Chọn mức ít cay nhất","ซุปแกงกะหรี่ · เลือกเผ็ดน้อยที่สุด"],
  "수프카레 · 매운 단계로 주문하세요": ["Soup curry · Choose a hot level","수프카레 · 매운 단계로 주문하세요","スープカレー（辛口を選択）","汤咖喱，选高辣度","湯咖哩，選高辣度","Soupe au curry · Version épicée","Sopa de curry picante","Currysuppe · Scharf bestellen","Sup kari · Pilih level pedas","Súp cà ri · Chọn mức cay","ซุปแกงกะหรี่ · เลือกระดับเผ็ด"],
  "복매운탕": ["Spicy pufferfish stew","복매운탕","フグの辛い鍋","辣河豚汤","辣河豚湯","Soupe épicée de poisson-globe","Sopa picante de pez globo","Scharfe Kugelfischsuppe","Sup ikan buntal pedas","Canh cá nóc cay","ซุปปลาปักเป้ารสเผ็ด"],
  "백면": ["Baengmyeon · White broth","백면","白麺（白いスープ）","白面（白汤）","白麵（白湯）","Baengmyeon · Bouillon blanc","Baengmyeon · Caldo blanco","Baengmyeon · Helle Brühe","Baengmyeon · Kuah putih","Baengmyeon · Nước dùng trắng","แพงมยอน · น้ำซุปขาว"],
  "홍면": ["Hongmyeon · Spicy red broth","홍면","紅麺（辛口）","红面（辣汤）","紅麵（辣湯）","Hongmyeon · Bouillon épicé","Hongmyeon · Caldo picante","Hongmyeon · Scharfe Brühe","Hongmyeon · Kuah pedas","Hongmyeon · Nước dùng cay","ฮงมยอน · น้ำซุปเผ็ด"],
  "홍곰탕": ["Spicy chicken gomtang","홍곰탕","辛口鶏コムタン","辣鸡汤饭","辣雞湯飯","Gomtang de poulet épicé","Gomtang de pollo picante","Scharfes Hühner-Gomtang","Gomtang ayam pedas","Canh gà cay","ซุปไก่รสเผ็ด"],
  "카라빠이탄": ["Spicy chicken paitan","카라빠이탄","辛い鶏白湯ラーメン","辣鸡白汤拉面","辣雞白湯拉麵","Paitan épicé au poulet","Paitan de pollo picante","Scharfes Hähnchen-Paitan","Paitan ayam pedas","Ramen gà cay","ราเมนน้ำซุปไก่รสเผ็ด"],
  "매콤 크림 파스타": ["Spicy cream pasta","매콤 크림 파스타","辛いクリームパスタ","辣奶油意面","辣奶油義大利麵","Pâtes à la crème épicée","Pasta con crema picante","Pasta mit scharfer Sahnesauce","Pasta krim pedas","Mì Ý sốt kem cay","พาสต้าครีมเผ็ด"],
  "마라딤섬": ["Mala dim sum","마라딤섬","麻辣点心","麻辣点心","麻辣點心","Dim sum mala","Dim sum mala","Mala-Dim-Sum","Dimsum mala","Dim sum mala","ติ่มซำหม่าล่า"],
  "새우 딤섬": ["Shrimp dim sum","새우 딤섬","エビ点心","鲜虾点心","鮮蝦點心","Dim sum aux crevettes","Dim sum de gambas","Garnelen-Dim-Sum","Dimsum udang","Dim sum tôm","ติ่มซำกุ้ง"],
  "마파두부덮밥": ["Mapo tofu rice bowl","마파두부덮밥","麻婆豆腐丼","麻婆豆腐盖饭","麻婆豆腐蓋飯","Riz au tofu mapo","Arroz con tofu mapo","Mapo-Tofu mit Reis","Nasi tahu mapo","Cơm đậu phụ Ma Bà","ข้าวหน้าเต้าหู้มาโป"],
  "군만두": ["Pan-fried dumplings","군만두","焼き餃子","煎饺","煎餃","Raviolis grillés","Empanadillas a la plancha","Gebratene Teigtaschen","Pangsit goreng","Há cảo áp chảo","เกี๊ยวทอด"],
  "김치찌개": ["Kimchi stew","김치찌개","キムチチゲ","泡菜锅","泡菜鍋","Ragoût de kimchi","Guiso de kimchi","Kimchi-Eintopf","Sup kimchi","Canh kim chi","แกงกิมจิ"],
  "부대찌개": ["Budae jjigae","부대찌개","プデチゲ","部队锅","部隊鍋","Budae jjigae","Budae jjigae","Budae Jjigae","Budae jjigae","Lẩu quân đội","บูแดจีแก"],
  "선지해장국": ["Ox blood soup","선지해장국","牛の血入りスープ","牛血醒酒汤","牛血醒酒湯","soupe au sang de bœuf","sopa de sangre de buey","Ochsenblutsuppe","Sup darah sapi","Súp tiết bò","ซุปเลือดวัว"],
  "순대국": ["Blood sausage soup","순대국","スンデクッ","血肠汤","血腸湯","soupe de boudin noir","sopa de morcilla","Blutwurstsuppe","Sup sosis darah","súp xúc xích huyết","ซุปไส้กรอกเลือด"],
  "꼬리곰탕": ["Oxtail soup","꼬리곰탕","牛テールスープ","牛尾汤","牛尾湯","Potage à la queue de bœuf","sopa de rabo de buey","Ochsenschwanzsuppe","SOP buntut","Súp đuôi bò","ซุปหางวัว"],
  "북어해장국": ["Dried pollock soup","북어해장국","干しスケトウダラのスープ","干明太鱼汤","乾明太魚湯","soupe de lieu noir séché","Sopa de abadejo seco","Getrocknete Seelachssuppe","Sup ikan pollock kering","Súp cá minh thái khô","ซุปปลาพอลล็อคแห้ง"],
  "라유 비빔면": ["Mixed noodles with chili oil","라유 비빔면","ラー油入り混ぜ麺","辣油拌面","辣油拌麵","Nouilles à l’huile pimentée","Fideos con aceite de chile","Nudeln mit Chiliöl","Mi minyak cabai","Mì trộn dầu ớt","บะหมี่คลุกน้ำมันพริก"],
  "참치폭탄김밥": ["Extra tuna gimbap","참치폭탄김밥","ツナたっぷりキンパ","加量金枪鱼紫菜包饭","加量鮪魚紫菜包飯","Gimbap au thon","gimbap de atún","Thunfisch-Gimbap","Tuna gimbap","gimbap cá ngừ","กิมบับปลาทูน่า"],
  "제육김밥": ["Spicy pork gimbap","제육김밥","豚肉のピリ辛キンパ","辣猪肉紫菜包饭","辣豬肉紫菜包飯","Gimbap au porc épicé","Gimbap de cerdo picante","Gimbap mit scharfem Schweinefleisch","Gimbap babi pedas","Gimbap thịt heo cay","คิมบับหมูเผ็ด"],
  "연어덮밥": ["Salmon rice bowl","연어덮밥","サーモン丼","三文鱼盖饭","鮭魚丼","Riz au saumon","Arroz con salmón","Reis mit Lachs","Nasi salmon","Cơm cá hồi","ข้าวหน้าแซลมอน"],
  "장어덮밥": ["Grilled eel rice bowl","장어덮밥","うな丼","鳗鱼饭","鰻魚飯","Riz à l’anguille","Arroz con anguila","Reis mit Aal","Nasi belut","Cơm lươn","ข้าวหน้าปลาไหล"],
  "대창덮밥": ["Beef intestine rice bowl","대창덮밥","牛ホルモン丼","牛大肠盖饭","牛大腸蓋飯","Riz aux intestins de bœuf","Arroz con intestino de res","Reis mit Rinderdarm","Nasi usus sapi","Cơm lòng bò","ข้าวหน้าไส้วัว"],
  "평양냉면": ["Pyongyang cold noodles","평양냉면","平壌冷麺","平壤冷面","平壤冷麵","Nouilles froides de Pyongyang","Fideos fríos de Pionyang","Kalte Nudeln nach Pjöngjanger Art","Mi dingin Pyongyang","Mì lạnh Bình Nhưỡng","บะหมี่เย็นเปียงยาง"],
  "들기름막국수": ["Buckwheat noodles with perilla oil","들기름막국수","えごま油のマッククス","紫苏油荞麦面","紫蘇油蕎麥麵","Nouilles à l’huile de périlla","Fideos con aceite de perilla","Nudeln mit Perillaöl","Mi minyak perila","Mì dầu tía tô","บะหมี่น้ำมันงาขี้ม้อน"],
  "사골칼국수": ["Hand-cut noodles in bone broth","사골칼국수","牛骨カルグクス","牛骨汤刀切面","牛骨湯刀切麵","Kalguksu au bouillon d’os","Kalguksu en caldo de huesos","Kalguksu in Knochenbrühe","Kalguksu kuah tulang","Mì nước hầm xương","คัลกุกซูน้ำซุปกระดูก"],
  "미나리 육회비빔밥": ["Water dropwort & raw beef bibimbap","미나리 육회비빔밥","セリとユッケのビビンバ","水芹生牛肉拌饭","水芹生牛肉拌飯","Bibimbap au bœuf cru et minari","Bibimbap de ternera cruda y minari","Bibimbap mit rohem Rindfleisch und Minari","Bibimbap sapi mentah dan minari","Cơm trộn bò sống và rau cần","ข้าวยำเนื้อดิบและผักมินาริ"],
  "프렌치 토스트": ["French toast","프렌치 토스트","フレンチトースト","法式吐司","法式吐司","Pain perdu","Tostada francesa","French Toast","Roti panggang Prancis","Bánh mì nướng kiểu Pháp","เฟรนช์โทสต์"],
  "포르치니 파스타": ["Porcini pasta","포르치니 파스타","ポルチーニパスタ","牛肝菌意面","牛肝菌義大利麵","Pâtes aux cèpes","Pasta con boletus","Steinpilzpasta","Pasta porcini","Mì Ý nấm porcini","พาสต้าเห็ดพอร์ชินี"],
  "마르게리타 피자": ["Margherita pizza","마르게리타 피자","マルゲリータ","玛格丽特披萨","瑪格麗特披薩","Pizza Margherita","Pizza margarita","Pizza Margherita","Pizza margherita","Pizza Margherita","พิซซ่ามาร์เกริตา"],
  "마르게리타 엑스트라 피자": ["Margherita Extra","마르게리타 엑스트라 피자","マルゲリータ・エクストラ","特制玛格丽特披萨","特製瑪格麗特披薩","Pizza Margherita Extra","Pizza margarita extra","Pizza Margherita Extra","Pizza margherita ekstra","Pizza Margherita Extra","พิซซ่ามาร์เกริตาเอ็กซ์ตรา"],
  "수제비": ["Hand-torn noodle soup","수제비","すいとん","面片汤","麵片湯","Soupe de pâtes déchirées à la main","Sopa de masa cortada a mano","Suppe mit gezupftem Teig","Sup adonan sobek","Canh bột mì xé tay","ซุปแป้งฉีก"],
  "감자전": ["Potato pancake","감자전","じゃがいもチヂミ","土豆饼","馬鈴薯煎餅","Galette de pommes de terre","Tortita de patata","Kartoffelpuffer","Panekuk kentang","Bánh khoai tây","แพนเค้กมันฝรั่ง"],
  "해물파전": ["Seafood scallion pancake","해물파전","海鮮ネギチヂミ","海鲜葱饼","海鮮蔥餅","Galette aux fruits de mer","Tortita de mariscos","Meeresfrüchte-Pfannkuchen","Panekuk boga bahari","Bánh hành hải sản","แพนเค้กต้นหอมทะเล"],
  "육전": ["Pan-fried beef in egg batter","육전","牛肉のチヂミ","煎牛肉片","煎牛肉片","Bœuf poêlé à l’œuf","Ternera rebozada en huevo","Rindfleisch im Eimantel","Daging sapi berbalut telur","Thịt bò tẩm trứng áp chảo","เนื้อวัวชุบไข่ทอด"],
  "유자탕수육": ["Yuzu sweet and sour pork","유자탕수육","ゆず酢豚","柚子糖醋肉","柚子糖醋肉","Porc aigre-doux au yuzu","Cerdo agridulce con yuzu","Süßsaures Schweinefleisch mit Yuzu","Babi asam manis yuzu","Thịt heo chua ngọt vị yuzu","หมูเปรี้ยวหวานยูซุ"],
  "저녁 삼겹살 · 매운 김치찌개가 함께 나와요": ["Dinner pork belly · Comes with spicy kimchi stew","저녁 삼겹살 · 매운 김치찌개가 함께 나와요","夕食のサムギョプサル（辛いキムチチゲ付き）","晚餐烤五花肉，配辣泡菜锅","晚餐烤五花肉，附辣泡菜鍋","Soir · Poitrine de porc avec ragoût de kimchi épicé","Cena · Panceta con guiso picante de kimchi","Abends · Schweinebauch mit scharfem Kimchi-Eintopf","Malam · Samgyeopsal dengan sup kimchi pedas","Bữa tối · Ba chỉ kèm canh kim chi cay","มื้อเย็น · หมูสามชั้นเสิร์ฟพร้อมแกงกิมจิเผ็ด"]
};
const mealKeys=["breakfast","lunch","dinner","late"];
function mealAvailable(p,key,date=seoulDay()){
  const h=p.hours;
  const at=[540,720,1080,1320][mealKeys.indexOf(key)];
  const minutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3,5));
  // Explicit holiday service takes precedence over a normal week.
  // A last-order-only observation must not overwrite the regular schedule.
  const override=h?.dateOverrides?.[date];
  const dated=Array.isArray(override?.slots)&&override.verifiedField!=="lastOrder";
  const orderOnly=override?.verifiedField==="lastOrder"&&override.lastOrder;
  if(!dated&&!h?.weekly)return guideFilterTags[key]?.includes(p.name);
  const periods=dated?[[date,override.slots]]:Object.entries(h.weekly);
  return periods.some(([day,slots])=>{
    if(!Array.isArray(slots))return false;
    const spans=slots.flatMap(v=>v.split(/\s*\/\s*/));
    const order=dated?override.lastOrder:orderOnly||(h.lastOrderByDay?.[day]??h.lastOrder);
    const orders=(order||"").split(/\s*\/\s*/).filter(Boolean);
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

  const tagged=(p,key,day)=>{
    if(mealKeys.includes(key))return mealAvailable(p,key,day);
    if(key==="veg")return !!vegetarianMenus[p.name];
    if(key==="mild")return !!mildMenus[p.name];
    if(key==="hot")return !!spicyMenus[p.name];
    if(key==="course"&&p.guideTags?.includes("courseOnly"))return true;
    return p.guideTags?.includes(key)||guideFilterTags[key]?.includes(p.name);
  };
  const back=document.createElement("button");
  back.id="foodBack";back.hidden=true;
  nav.before(back);
  let listing=false,filterY=0,listY=0;
  let active = fresh(), draft;
  // All dish-level conditions must be true of one order. A mild side
  // can't qualify a spicy main, or a platter qualify a solo diner.
  const menusByPlace=new Map();
  for(const [menu,names] of Object.entries(mainMenus)){
    for(const name of names){
      if(!menusByPlace.has(name))menusByPlace.set(name,[]);
      menusByPlace.get(name).push(menu);
    }
  }
  function dishQuery(tags,day){
    const local=tags.filter(k=>dishKeys.includes(k));
    const month=Number(day.slice(5,7));
    return {
      local:local.length?local:tags.includes("allLocal")?dishKeys:[],
      choices:tags.filter(k=>menus.includes(k)),
      meal:tags.find(k=>mealKeys.includes(k)),
      veg:tags.includes("veg"), solo:tags.includes("solo"), group:tags.includes("groupMeal"), light:tags.includes("light"),
      flavor:tags.includes("mild")?mildMenus:tags.includes("hot")?spicyMenus:null,
      winter:month<3||month>11
    };
  }
  function matchingMenus({name},q){
    const allowed=(table,k)=>!table[name]||table[name].includes(k);
    return (menusByPlace.get(name)||[]).filter(k=>{
      if(q.choices.length&&!q.choices.includes(k))return false;
      if(q.local.length&&!q.local.some(d=>localDishes[d].includes(name)&&localMenus[d].includes(k)))return false;
      if(q.flavor&&!q.flavor[name]?.[k])return false;
      if(q.veg&&!vegetarianMenus[name]?.[k])return false;
      if(q.group&&k==="감자국")return false;
      if(q.solo&&!allowed(soloOnly,k))return false;
      if(q.light&&!allowed(lightOnly,k))return false;
      if(name==="진주회관"&&k==="콩국수"&&q.winter)return false;
      const meals=menuService[name]?.[k];
      return !q.meal||!meals||meals.includes(q.meal);
    });
  }
  function dishDescription(p,q){
    const picked=matchingMenus(p,q);
    if(q.flavor||q.veg){
      const dishes=picked.map(k=>{
        const dish=(q.flavor||vegetarianMenus)[p.name][k];
        return lang===1?dish:dishHints[dish]?.[lang]||label(k);
      });
      return [...new Set(dishes)].join(" · ");
    }
    if(p.name==="부촌육회"&&(q.solo||picked.length===1&&picked[0]==="비빔밥"))return dishHints["육회비빔밥"][lang];
    if(p.name==="헤키"&&(q.solo||q.choices.length))return dishHints["히레카츠정식"][lang];
    if(q.choices.length||q.local.length||q.solo||q.light||menuService[p.name]&&q.meal||p.name==="진주회관"&&q.winter){
      return picked.map(label).join(" · ");
    }
    return localizedDesc(p);
  }
  function results({mode,tags}){
    const awards=tags.filter(k=>awardKeys.includes(k));
    tags=tags.filter(k=>!awardKeys.includes(k));
    const styles=tags.filter(k=>cuisines.includes(k));
    const required=tags.filter(k=>needs.includes(k));
    const day=seoulDay();
    const q=dishQuery(tags,day);
    return places.filter(p=>{
      if(awards.length && !awards.some(k=>k==="manager"?hasHotelPick(p):(k==="michelin"?bibNames:ribbonPlaces).has(p.name))) return false;
      if(mode==="all"&&!q.local.length)return true;
      if(mode==="picks")return hasHotelPick(p)||bibNames.has(p.name)||ribbonPlaces.has(p.name);
      if(mode==="manager")return hasHotelPick(p);
      if(specialService(p,day)?.active)return false;
      if(mode==="coffee")return (p.category==="cafe"||tagged(p,"coffee"))&&tags.every(key=>tagged(p,key));
      if(mode!=="food"&&mode!=="all")return p.category===mode;
      if(p.category!=="food")return false;
      if(styles.length&&!styles.some(k=>tagged(p,k)))return false;
      if(!required.every(k=>tagged(p,k,day)))return false;
      if(!q.local.length&&!q.choices.length&&!q.flavor&&!q.solo&&!q.light&&!q.meal&&!q.group&&!q.veg)return true;
      // Uncatalogued restaurants remain discoverable by opening hours.
      if(!menusByPlace.has(p.name))return !q.local.length&&!q.choices.length&&!q.flavor&&!q.solo&&!q.light&&!q.veg;
      return matchingMenus(p,q).length>0;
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
    const query=dishQuery(draft.tags,seoulDay());
    rows.forEach((p,i)=>{
      const b=document.createElement("button"),n=document.createElement("b"),title=document.createElement("span"),desc=document.createElement("small"),dist=document.createElement("small");
      b.className="result-place";b.type="button";n.textContent=i+1;title.textContent=primaryName(p);
      desc.textContent=dishDescription(p,query);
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
    if(!dialog.open)return;
    if(listing){
      listY=body.scrollTop;
      showList(true);
    }else if(draft.mode==="coffee"){
      const scroll=body.scrollTop, key=document.activeElement?.dataset.key;
      renderOptions();
      if(key)body.querySelector('[data-key="'+key+'"]')?.focus({preventScroll:true});
      body.scrollTop=scroll;
    }else updateDraft();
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
