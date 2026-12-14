import { RELEASE_VERSION } from "@/app/lib/site";

export type LocalePage = {
  slug: string;
  htmlLang: string;
  dir?: "rtl";
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  lead: string;
  download: string;
  trust: string[];
  features: Array<{ title: string; body: string }>;
  versionUpdate: { label: string; title: string; body: string; screenshotCaption: string };
  closing: string;
};

const releaseVersion = RELEASE_VERSION;

const localePageTemplates: Array<Omit<LocalePage, "description" | "versionUpdate"> & { releaseLabel: string }> = [
  {
    slug: "zh-hant", htmlLang: "zh-Hant", title: "GuitarTool｜調音器、節拍器與和弦庫", eyebrow: "專注練習所需的一切", headline: "核心調音、跟拍與和弦工具，離線也能使用。", lead: "GuitarTool 把即時調音器、彈性節拍器與吉他／烏克麗麗和弦庫放在同一個安靜、清楚的練習流程中。", download: "在 App Store 免費下載", trust: ["核心工具離線", "無廣告", "無需帳戶"], releaseLabel: "1.1.0 版本更新", closing: "拿起樂器就能開始，不讓工具打斷練習。",
    features: [{ title: "即時調音器", body: "支援多種吉他調弦、High-G／Low-G GCEA 與半音階模式，顯示音分、頻率、輸入強度及穩定度。" }, { title: "彈性節拍器", body: "20–500 BPM、1–12 拍、TAP 測速、細分、Swing、計時器及漸進加速，並支援後置閃光燈節拍（全部主拍／僅重音、三檔強度）。" }, { title: "雙樂器和弦庫", body: "吉他與烏克麗麗各有 855 個名稱，共 19,244 個指法；可切換、編輯、辨識及試聽，並把目前指法卡片儲存或分享。" }],
  },
  {
    slug: "es", htmlLang: "es", title: "GuitarTool | Afinador, metrónomo y acordes", eyebrow: "TODO PARA UNA PRÁCTICA CONCENTRADA", headline: "Afina, marca el pulso y encuentra acordes sin conexión.", lead: "GuitarTool reúne un afinador en tiempo real, un metrónomo flexible y bibliotecas profundas de acordes de guitarra y ukelele en una sola aplicación tranquila y clara.", download: "Descargar gratis en App Store", trust: ["Funciones esenciales sin conexión", "Sin anuncios", "Sin cuenta"], releaseLabel: "NOVEDADES DE LA VERSIÓN 1.1.0", closing: "Abre la aplicación, toma el instrumento y empieza a practicar.",
    features: [{ title: "Afinador en tiempo real", body: "Afinaciones estándar, Drop D, DADGAD, abiertas, GCEA y modo cromático, con cents, frecuencia, intensidad y estabilidad." }, { title: "Metrónomo flexible", body: "20–500 BPM, de 1 a 12 pulsos, Tap Tempo, subdivisiones, swing, temporizadores y aumento progresivo del tempo. El flash trasero puede marcar todos los pulsos principales o solo los acentos con tres intensidades." }, { title: "Acordes interactivos", body: "855 nombres para cada instrumento y 19.244 digitaciones en total; cambia, edita, identifica y escucha posiciones, y guarda o comparte la tarjeta actual." }],
  },
  {
    slug: "pt-br", htmlLang: "pt-BR", title: "GuitarTool | Afinador, metrônomo e acordes", eyebrow: "TUDO PARA UMA PRÁTICA FOCADA", headline: "Afine, mantenha o tempo e encontre acordes offline.", lead: "O GuitarTool reúne afinador em tempo real, metrônomo flexível e bibliotecas completas de acordes de guitarra e ukulele em um fluxo simples e tranquilo.", download: "Baixar grátis na App Store", trust: ["Recursos essenciais offline", "Sem anúncios", "Sem conta"], releaseLabel: "NOVIDADES DA VERSÃO 1.1.0", closing: "Pegue o instrumento e comece: a ferramenta fica em segundo plano.",
    features: [{ title: "Afinador em tempo real", body: "Afinações padrão, Drop D, DADGAD, abertas, GCEA e modo cromático, com cents, frequência, intensidade e estabilidade." }, { title: "Metrônomo flexível", body: "20–500 BPM, 1–12 tempos, Tap Tempo, subdivisões, swing, temporizadores e aumento progressivo de andamento. O flash traseiro pode marcar todos os tempos principais ou apenas os acentos, com três intensidades." }, { title: "Acordes interativos", body: "855 nomes por instrumento e 19.244 digitações no total; alterne, edite, identifique e ouça posições, e salve ou compartilhe o cartão atual." }],
  },
  {
    slug: "fr", htmlLang: "fr", title: "GuitarTool | Accordeur, métronome et accords", eyebrow: "TOUT POUR UNE PRATIQUE CONCENTRÉE", headline: "Accordez, gardez le tempo et trouvez vos accords hors ligne.", lead: "GuitarTool réunit un accordeur en temps réel, un métronome flexible et de riches bibliothèques d’accords de guitare et d’ukulélé dans une seule application claire.", download: "Télécharger gratuitement", trust: ["Outils essentiels hors ligne", "Sans publicité", "Sans compte"], releaseLabel: "NOUVEAUTÉS DE LA VERSION 1.1.0", closing: "Prenez l’instrument et commencez : l’outil sait rester discret.",
    features: [{ title: "Accordeur en temps réel", body: "Accordages standard, Drop D, DADGAD, ouverts, GCEA et mode chromatique, avec cents, fréquence, niveau et stabilité." }, { title: "Métronome flexible", body: "20–500 BPM, 1 à 12 temps, Tap Tempo, subdivisions, swing, minuteries et accélération progressive. Le flash arrière peut marquer tous les temps principaux ou seulement les accents, avec trois intensités." }, { title: "Accords interactifs", body: "855 noms par instrument et 19 244 doigtés au total ; changez, modifiez, identifiez et écoutez les positions, puis enregistrez ou partagez la fiche actuelle." }],
  },
  {
    slug: "de", htmlLang: "de", title: "GuitarTool | Stimmgerät, Metronom & Akkorde", eyebrow: "ALLES FÜR KONZENTRIERTES ÜBEN", headline: "Stimmen, Tempo halten und Akkorde offline finden.", lead: "GuitarTool verbindet Echtzeit-Stimmgerät, flexibles Metronom und umfangreiche Akkordbibliotheken für Gitarre und Ukulele in einer ruhigen, klaren App.", download: "Kostenlos im App Store laden", trust: ["Kernwerkzeuge offline", "Keine Werbung", "Kein Konto"], releaseLabel: "NEU IN VERSION 1.1.0", closing: "Instrument nehmen und anfangen – das Werkzeug bleibt im Hintergrund.",
    features: [{ title: "Echtzeit-Stimmgerät", body: "Standard-, Drop-D-, DADGAD-, offene und GCEA-Stimmungen sowie chromatischer Modus mit Cent-, Frequenz- und Stabilitätsanzeige." }, { title: "Flexibles Metronom", body: "20–500 BPM, 1–12 Schläge, Tap Tempo, Unterteilungen, Swing, Timer und schrittweise Tempoerhöhung. Der rückseitige Blitz kann alle Hauptschläge oder nur Akzente in drei Intensitäten markieren." }, { title: "Interaktive Akkorde", body: "Je 855 Akkordnamen und insgesamt 19.244 Griffe; Lagen wechseln, bearbeiten, erkennen und anhören sowie die aktuelle Griffkarte speichern oder teilen." }],
  },
  {
    slug: "it", htmlLang: "it", title: "GuitarTool | Accordatore, metronomo e accordi", eyebrow: "TUTTO PER UNA PRATICA CONCENTRATA", headline: "Accorda, tieni il tempo e trova gli accordi offline.", lead: "GuitarTool unisce accordatore in tempo reale, metronomo flessibile e ampie librerie di accordi per chitarra e ukulele in un’unica app chiara e tranquilla.", download: "Scarica gratis su App Store", trust: ["Strumenti essenziali offline", "Senza pubblicità", "Senza account"], releaseLabel: "NOVITÀ DELLA VERSIONE 1.1.0", closing: "Prendi lo strumento e inizia: l’app lascia spazio alla musica.",
    features: [{ title: "Accordatore in tempo reale", body: "Accordature standard, Drop D, DADGAD, aperte, GCEA e modalità cromatica, con cents, frequenza, intensità e stabilità." }, { title: "Metronomo flessibile", body: "20–500 BPM, 1–12 movimenti, Tap Tempo, suddivisioni, swing, timer e aumento progressivo del tempo. Il flash posteriore può segnare tutti i battiti principali o solo gli accenti con tre intensità." }, { title: "Accordi interattivi", body: "855 nomi per strumento e 19.244 diteggiature totali; cambia, modifica, riconosci e ascolta le posizioni, poi salva o condividi la scheda attuale." }],
  },
  {
    slug: "ja", htmlLang: "ja", title: "GuitarTool｜チューナー・メトロノーム・コード", eyebrow: "集中した練習に必要なすべて", headline: "チューニング、テンポ、コード確認をオフラインで。", lead: "GuitarToolはリアルタイムチューナー、柔軟なメトロノーム、ギターとウクレレの豊富なコードライブラリを、落ち着いた一つの流れにまとめます。", download: "App Storeで無料ダウンロード", trust: ["主要ツールはオフライン", "広告なし", "アカウント不要"], releaseLabel: "バージョン1.1.0の新機能", closing: "楽器を手に取ったら、すぐに練習を始められます。",
    features: [{ title: "リアルタイムチューナー", body: "標準、Drop D、DADGAD、オープン、GCEA、クロマチックに対応。セント、周波数、入力強度、安定度を表示します。" }, { title: "柔軟なメトロノーム", body: "20–500 BPM、1–12拍、タップテンポ、細分化、スウィング、タイマー、段階的テンポアップに対応。背面フラッシュはすべての主拍またはアクセントだけを3段階の強さで表示できます。" }, { title: "インタラクティブなコード", body: "各楽器855コード名、合計19,244種類の押さえ方。切替、編集、判定、試聴に加え、現在のコードカードを写真に保存・共有できます。" }],
  },
  {
    slug: "ko", htmlLang: "ko", title: "GuitarTool | 튜너, 메트로놈, 코드", eyebrow: "집중 연습에 필요한 모든 것", headline: "튜닝, 박자, 코드 찾기를 오프라인으로.", lead: "GuitarTool은 실시간 튜너, 유연한 메트로놈, 기타와 우쿨렐레 코드 라이브러리를 차분하고 명확한 하나의 흐름으로 연결합니다.", download: "App Store에서 무료 다운로드", trust: ["핵심 도구 오프라인", "광고 없음", "계정 불필요"], releaseLabel: "버전 1.1.0의 새로운 기능", closing: "악기를 들고 바로 시작하세요. 도구는 연습을 방해하지 않습니다.",
    features: [{ title: "실시간 튜너", body: "표준, Drop D, DADGAD, 오픈, GCEA 및 크로매틱 모드와 센트, 주파수, 입력 강도, 안정도 표시를 지원합니다." }, { title: "유연한 메트로놈", body: "20–500 BPM, 1–12박, 탭 템포, 세분음, 스윙, 타이머, 점진적 템포 증가를 제공합니다. 후면 플래시는 모든 주요 박자 또는 악센트만 세 단계 밝기로 표시할 수 있습니다." }, { title: "인터랙티브 코드", body: "악기별 855개 코드 이름과 총 19,244개 운지. 포지션을 바꾸고 편집·인식·재생한 뒤 현재 코드 카드를 사진에 저장하거나 공유할 수 있습니다." }],
  },
  {
    slug: "ru", htmlLang: "ru", title: "GuitarTool | Тюнер, метроном и аккорды", eyebrow: "ВСЁ ДЛЯ СОСРЕДОТОЧЕННОЙ ПРАКТИКИ", headline: "Настройка, ритм и аккорды доступны офлайн.", lead: "GuitarTool объединяет тюнер реального времени, гибкий метроном и большие библиотеки аккордов для гитары и укулеле в одном спокойном приложении.", download: "Скачать бесплатно в App Store", trust: ["Основные инструменты офлайн", "Без рекламы", "Без аккаунта"], releaseLabel: "НОВОЕ В ВЕРСИИ 1.1.0", closing: "Берите инструмент и начинайте — приложение не отвлекает от музыки.",
    features: [{ title: "Тюнер реального времени", body: "Стандартный строй, Drop D, DADGAD, открытые строи, GCEA и хроматический режим с центами, частотой и стабильностью." }, { title: "Гибкий метроном", body: "20–500 BPM, 1–12 долей, Tap Tempo, подразделения, свинг, таймеры и постепенное ускорение. Задняя вспышка может отмечать все основные доли или только акценты с тремя уровнями яркости." }, { title: "Интерактивные аккорды", body: "По 855 названий для каждого инструмента и 19 244 аппликатуры: меняйте, редактируйте, распознавайте и слушайте позиции, сохраняйте или отправляйте текущую карточку." }],
  },
  {
    slug: "tr", htmlLang: "tr", title: "GuitarTool | Akort, metronom ve akorlar", eyebrow: "ODAKLI ÇALIŞMA İÇİN HER ŞEY", headline: "Akort et, tempoyu koru ve akorları çevrimdışı bul.", lead: "GuitarTool gerçek zamanlı akort cihazını, esnek metronomu ve kapsamlı gitar ile ukulele akor kitaplıklarını sakin ve net bir uygulamada birleştirir.", download: "App Store’dan ücretsiz indir", trust: ["Temel araçlar çevrimdışı", "Reklamsız", "Hesap gerektirmez"], releaseLabel: "SÜRÜM 1.1.0 YENİLİKLERİ", closing: "Enstrümanı elinize alın ve başlayın; araç müziğin önüne geçmez.",
    features: [{ title: "Gerçek zamanlı akort", body: "Standart, Drop D, DADGAD, açık, GCEA ve kromatik mod; cent, frekans, giriş gücü ve kararlılık göstergeleri." }, { title: "Esnek metronom", body: "20–500 BPM, 1–12 vuruş, Tap Tempo, alt bölümler, swing, zamanlayıcı ve kademeli tempo artışı. Arka flaş tüm ana vuruşları veya yalnızca aksanları üç yoğunlukta gösterebilir." }, { title: "Etkileşimli akorlar", body: "Her enstrüman için 855 ad ve toplam 19.244 pozisyon; değiştirin, düzenleyin, tanıyın ve dinleyin, ardından geçerli akor kartını kaydedin veya paylaşın." }],
  },
  {
    slug: "ar", htmlLang: "ar", dir: "rtl", title: "GuitarTool | موالف وميترونوم ومكتبة أوتار", eyebrow: "كل ما تحتاجه لتمرين مركّز", headline: "اضبط الآلة، حافظ على الإيقاع وابحث عن الأوتار دون اتصال.", lead: "يجمع GuitarTool موالفاً فورياً وميترونوماً مرناً ومكتبتين غنيتين لأوتار الغيتار واليوكليلي في تطبيق واحد واضح وهادئ.", download: "تنزيل مجاني من App Store", trust: ["الأدوات الأساسية بلا اتصال", "بلا إعلانات", "لا يحتاج إلى حساب"], releaseLabel: "الجديد في الإصدار 1.1.0", closing: "احمل آلتك وابدأ مباشرة؛ الأداة تترك المساحة للموسيقى.",
    features: [{ title: "موالف فوري", body: "يدعم الضبط القياسي وDrop D وDADGAD والضبط المفتوح وGCEA والوضع الكروماتي مع عرض السنت والتردد والثبات." }, { title: "ميترونوم مرن", body: "من 20 إلى 500 BPM، ومن 1 إلى 12 نبضة، وTap Tempo، وتقسيمات، وSwing، ومؤقتات وزيادة تدريجية للسرعة. ويمكن للفلاش الخلفي إظهار جميع النبضات الرئيسية أو النبرات فقط بثلاث درجات." }, { title: "أوتار تفاعلية", body: "855 اسماً لكل آلة و19,244 وضعية إجمالاً؛ بدّل وحرّر وتعرّف واستمع، ثم احفظ بطاقة الوضعية الحالية أو شاركها." }],
  },
];

const latestUpdate: Record<string, { title: string; body: string; description: string; screenshotCaption: string }> = {
  "zh-hant": {
    "title": "鎖定畫面節拍器與手錶複雜功能",
    "body": "App Store 公開版本是 1.1.6，2026 年 12 月 14 日 00:56（中國時間）起可下載。鎖定畫面可加入圓形、矩形或單行節拍器，顯示目前速度，點按後打開節拍器。Apple Watch 錶面可加入複雜功能，顯示速度和拍號。這些顯示使用裝置上已有的節拍設定，不上傳音訊，也不啟用使用分析。十二套一次性主題與 1.1.5 相同，沒有訂閱。Google Play 公開版本仍是 Android／Wear OS 1.1.5。旁邊的圖仍是 1.1.5 的商店主題圖，1.1.6 沒有更換預覽圖。直式超大主畫面小工具仍需 iOS 27+。",
    "description": "GuitarTool：App Store 1.1.6 已可下載，含鎖定畫面節拍器與 Apple Watch 錶面複雜功能。免費離線調音、節拍與和弦。Google Play 公開版仍是 Android／Wear OS 1.1.5。無廣告、無使用分析。",
    "screenshotCaption": "商店預覽仍使用 1.1.5 主題圖，包含機械花園與口袋爵士劇場。1.1.6 沒有更換這張圖。"
  },
  "es": {
    "title": "Metrónomo en la pantalla de bloqueo y complicaciones del reloj",
    "body": "La versión pública de App Store es la 1.1.6, disponible desde el 14 de diciembre de 2026 a las 00:56, hora de China. La pantalla de bloqueo puede mostrar un metrónomo circular, rectangular o en línea con el tempo actual; al tocarlo se abre el metrónomo. La esfera del Apple Watch puede añadir complicaciones con el tempo y el compás. Esos datos ya están en el dispositivo: no se sube audio ni se activa la analítica. Siguen las doce compras únicas de la 1.1.5, sin suscripción. Google Play sigue ofreciendo Android y Wear OS 1.1.5. La imagen sigue siendo la del listado 1.1.5; la 1.1.6 no la sustituyó. El widget vertical extragrande sigue necesitando iOS 27+.",
    "description": "GuitarTool: App Store 1.1.6, con metrónomo en la pantalla de bloqueo y complicaciones del Apple Watch. Afinador, metrónomo y acordes gratis sin conexión. Google Play sigue en Android y Wear OS 1.1.5. Sin anuncios ni analítica.",
    "screenshotCaption": "La vista previa de la tienda sigue usando la imagen de temas de la 1.1.5, con Jardín mecánico y Teatro de jazz de bolsillo."
  },
  "pt-br": {
    "title": "Metrônomo na Tela Bloqueada e complicações do relógio",
    "body": "A versão pública da App Store é a 1.1.6, disponível desde 14 de dezembro de 2026 às 00:56 no horário da China. A Tela Bloqueada pode mostrar um metrônomo circular, retangular ou em linha com o andamento atual; um toque abre o metrônomo. O mostrador do Apple Watch pode receber complicações com andamento e fórmula de compasso. Esses dados ficam no aparelho: não há envio de áudio nem análise de uso. As doze compras únicas da 1.1.5 continuam, sem assinatura. O Google Play segue em Android e Wear OS 1.1.5. A imagem ainda é a da ficha 1.1.5; a 1.1.6 não a trocou. O widget vertical extragrande ainda exige iOS 27+.",
    "description": "GuitarTool: App Store 1.1.6, com metrônomo na Tela Bloqueada e complicações do Apple Watch. Afinador, metrônomo e acordes grátis offline. O Google Play segue em Android e Wear OS 1.1.5. Sem anúncios nem análise.",
    "screenshotCaption": "A prévia da loja ainda usa a imagem de temas da 1.1.5, com Jardim mecânico e Teatro de jazz de bolso."
  },
  "fr": {
    "title": "Métronome sur l’écran verrouillé et complications de la montre",
    "body": "La version publique de l’App Store est la 1.1.6, disponible depuis le 14 décembre 2026 à 00:56, heure de Chine. L’écran verrouillé peut afficher un métronome circulaire, rectangulaire ou sur une ligne, avec le tempo actuel ; un toucher ouvre le métronome. Le cadran de l’Apple Watch peut ajouter des complications qui montrent le tempo et la mesure. Ces affichages lisent des réglages déjà sur l’appareil : aucun envoi audio, aucune analyse d’utilisation. Les douze achats uniques de la 1.1.5 restent, sans abonnement. Google Play propose toujours Android et Wear OS 1.1.5. L’image reste celle de la fiche 1.1.5 ; la 1.1.6 ne l’a pas remplacée. Le widget portrait extra-large demande toujours iOS 27+.",
    "description": "GuitarTool : App Store 1.1.6, métronome sur l’écran verrouillé et complications Apple Watch. Accordeur, métronome et accords gratuits hors ligne. Google Play reste sur Android et Wear OS 1.1.5. Sans publicité ni analyse.",
    "screenshotCaption": "L’aperçu de la boutique utilise encore l’image des thèmes 1.1.5, avec Jardin mécanique et Théâtre de jazz de poche."
  },
  "de": {
    "title": "Metronom auf dem Sperrbildschirm und Watch-Komplikationen",
    "body": "Die öffentliche App-Store-Version ist 1.1.6, verfügbar seit dem 14. Dezember 2026 um 00:56 chinesischer Zeit. Der Sperrbildschirm kann ein rundes, rechteckiges oder einzeiliges Metronom mit dem aktuellen Tempo zeigen; ein Tippen öffnet das Metronom. Auf dem Apple-Watch-Zifferblatt gibt es Komplikationen für Tempo und Taktart. Angezeigt werden Einstellungen, die schon auf dem Gerät liegen: kein Audio-Upload, keine Nutzungsanalyse. Die zwölf Einmalkäufe aus 1.1.5 bleiben, ohne Abo. Google Play zeigt weiterhin Android und Wear OS 1.1.5. Das Bild ist weiterhin das Store-Motiv von 1.1.5; 1.1.6 hat es nicht ersetzt. Das extragroße Hochformat-Widget braucht weiterhin iOS 27+.",
    "description": "GuitarTool: App Store 1.1.6 mit Sperrbildschirm-Metronom und Apple-Watch-Komplikationen. Kostenloses Offline-Stimmgerät, Metronom und Akkorde. Google Play bleibt bei Android und Wear OS 1.1.5. Keine Werbung oder Nutzungsanalyse.",
    "screenshotCaption": "Die Store-Vorschau nutzt weiter das Theme-Bild von 1.1.5 mit Mechanischer Garten und Jazztheater im Taschenformat."
  },
  "it": {
    "title": "Metronomo sulla schermata di blocco e complicazioni dell’orologio",
    "body": "La versione pubblica dell’App Store è la 1.1.6, disponibile dal 14 dicembre 2026 alle 00:56 ora della Cina. La schermata di blocco può mostrare un metronomo circolare, rettangolare o su una riga con il tempo attuale; un tocco apre il metronomo. Il quadrante di Apple Watch può aggiungere complicazioni con tempo e indicazione di misura. Quei dati restano sul dispositivo: niente invio audio, niente analisi d’uso. Restano i dodici acquisti una tantum della 1.1.5, senza abbonamento. Google Play offre ancora Android e Wear OS 1.1.5. L’immagine è ancora quella della scheda 1.1.5; la 1.1.6 non l’ha sostituita. Il widget verticale extra-large richiede ancora iOS 27+.",
    "description": "GuitarTool: App Store 1.1.6, metronomo sulla schermata di blocco e complicazioni Apple Watch. Accordatore, metronomo e accordi gratis offline. Google Play resta su Android e Wear OS 1.1.5. Senza pubblicità né analisi.",
    "screenshotCaption": "L’anteprima dello store usa ancora l’immagine dei temi 1.1.5, con Giardino meccanico e Teatro jazz tascabile."
  },
  "ja": {
    "title": "ロック画面のメトロノームと時計のコンプリケーション",
    "body": "App Storeの公開バージョンは1.1.6です。2026年12月14日0:56（中国時間）からダウンロードできます。ロック画面に円形、矩形、1行のメトロノームを置けます。現在のテンポを表示し、タップするとメトロノームが開きます。Apple Watchの文字盤には、テンポと拍子を示すコンプリケーションを追加できます。表示するのは端末上の既存の設定で、音声はアップロードせず、利用状況の分析も行いません。1.1.5と同じ12種類の買い切りテーマのままで、サブスクリプションはありません。Google Playの公開版は引き続きAndroid／Wear OS 1.1.5です。横の画像は1.1.5のストア用テーマ画像のままで、1.1.6では差し替えていません。特大縦型ウィジェットは引き続き iOS 27 以降でシステムが提供する場合に使えます。",
    "description": "GuitarTool：App Store 1.1.6。ロック画面のメトロノームとApple Watchのコンプリケーション。無料のオフラインチューナー、メトロノーム、コード。Google Playの公開版は引き続きAndroid／Wear OS 1.1.5。広告と利用状況分析はありません。",
    "screenshotCaption": "ストアのプレビューは1.1.5のテーマ画像のままです。からくりの庭とポケットジャズ劇場が含まれます。"
  },
  "ko": {
    "title": "잠금 화면 메트로놈과 시계 컴플리케이션",
    "body": "App Store 공개 버전은 1.1.6이며, 2026년 12월 14일 00:56(중국 시간)부터 받을 수 있습니다. 잠금 화면에 원형, 직사각형 또는 한 줄 메트로놈을 둘 수 있고, 현재 템포를 보여 주며 누르면 메트로놈이 열립니다. Apple Watch 워치 페이스에는 템포와 박자를 보여주는 컴플리케이션을 추가할 수 있습니다. 표시 값은 기기에 이미 있는 설정이며, 오디오를 올리지 않고 사용 분석도 하지 않습니다. 1.1.5와 같은 일회 구매 테마 12종이 유지되고 구독은 없습니다. Google Play 공개 버전은 계속 Android와 Wear OS 1.1.5입니다. 옆 그림은 1.1.5 스토어 테마 이미지이며 1.1.6에서 바꾸지 않았습니다. 초대형 세로 위젯은 계속 iOS 27 이상에서 시스템이 제공할 때 사용할 수 있습니다.",
    "description": "GuitarTool: App Store 1.1.6. 잠금 화면 메트로놈과 Apple Watch 컴플리케이션. 무료 오프라인 튜너, 메트로놈, 코드. Google Play 공개 버전은 계속 Android와 Wear OS 1.1.5입니다. 광고와 사용 분석은 없습니다.",
    "screenshotCaption": "스토어 미리보기는 1.1.5 테마 이미지입니다. 기계 정원과 포켓 재즈 극장이 들어 있습니다."
  },
  "ru": {
    "title": "Метроном на экране блокировки и усложнения часов",
    "body": "Публичная версия в App Store — 1.1.6, доступна с 14 декабря 2026 года, 00:56 по китайскому времени. На экран блокировки можно добавить круглый, прямоугольный или строчный метроном: он показывает текущий темп, а нажатие открывает метроном. На циферблат Apple Watch можно добавить усложнения с темпом и размером. Это уже сохранённые на устройстве настройки: звук не отправляется, аналитика выключена. Двенадцать разовых тем из 1.1.5 остаются, подписки нет. В Google Play по-прежнему Android и Wear OS 1.1.5. Рядом по-прежнему изображение тем из карточки 1.1.5; версия 1.1.6 его не заменяла. Большой вертикальный виджет по-прежнему доступен на iOS 27+, если его предлагает система.",
    "description": "GuitarTool: App Store 1.1.6, метроном на экране блокировки и усложнения Apple Watch. Бесплатные офлайн-тюнер, метроном и аккорды. В Google Play по-прежнему Android и Wear OS 1.1.5. Без рекламы и аналитики.",
    "screenshotCaption": "Превью магазина по-прежнему использует изображение тем 1.1.5. На нём есть Механический сад и Карманный джазовый театр."
  },
  "tr": {
    "title": "Kilit Ekranı metronomu ve saat komplikasyonları",
    "body": "App Store’daki herkese açık sürüm 1.1.6’dır ve 14 Aralık 2026 saat 00:56 Çin saati itibarıyla indirilebilir. Kilit Ekranı yuvarlak, dikdörtgen veya tek satırlık bir metronom gösterebilir; geçerli tempoyu yazar, dokununca metronomu açar. Apple Watch kadranına tempo ve ölçü gösteren komplikasyonlar eklenebilir. Bunlar aygıtta duran ayarlardır: ses yüklenmez, kullanım analizi kapalıdır. 1.1.5’teki on iki tek seferlik tema aynıdır, abonelik yoktur. Google Play hâlâ Android ve Wear OS 1.1.5’i sunar. Yandaki görsel hâlâ 1.1.5 mağaza temasıdır; 1.1.6 bunu değiştirmedi. Çok büyük dikey widget hâlâ sistem sunduğunda iOS 27+ gerektirir.",
    "description": "GuitarTool: App Store 1.1.6, Kilit Ekranı metronomu ve Apple Watch komplikasyonları. Ücretsiz çevrimdışı akort, metronom ve akorlar. Google Play’de hâlâ Android ve Wear OS 1.1.5 vardır. Reklam ve kullanım analizi yok.",
    "screenshotCaption": "Mağaza önizlemesi hâlâ 1.1.5 tema görselidir. Mekanik Bahçe ve Cep Caz Tiyatrosu bu görselde yer alır."
  },
  "ar": {
    "title": "ميترونوم على شاشة القفل وتعقيدات الساعة",
    "body": "الإصدار العام على App Store هو 1.1.6، ومتاح منذ 14 ديسمبر 2026 الساعة 00:56 بتوقيت الصين. يمكن لشاشة القفل عرض ميترونوم دائري أو مستطيل أو في سطر واحد يُظهر السرعة الحالية، والضغط عليه يفتح الميترونوم. يمكن لواجهة Apple Watch إضافة تعقيدات تعرض السرعة والميزان. هذه القيم محفوظة على الجهاز: لا يُرفع الصوت ولا تُفعَّل تحليلات الاستخدام. تبقى مظاهر الشراء لمرة واحدة الاثنا عشر من 1.1.5، دون اشتراك. ما زال Google Play يعرض Android وWear OS 1.1.5. الصورة المجاورة ما زالت صورة مظاهر متجر 1.1.5، ولم تستبدلها 1.1.6. الأداة الرأسية الكبيرة ما زالت تتطلب iOS 27+ عندما يتيحها النظام.",
    "description": "GuitarTool: الإصدار 1.1.6 على App Store، مع ميترونوم شاشة القفل وتعقيدات Apple Watch. موالف وميترونوم وأوتار مجانية دون اتصال. ما زال Google Play يعرض Android وWear OS 1.1.5. بلا إعلانات أو تحليلات.",
    "screenshotCaption": "معاينة المتجر ما زالت تستخدم صورة مظاهر 1.1.5. تظهر فيها الحديقة الميكانيكية ومسرح الجاز الصغير."
  }
};

export const localePages: LocalePage[] = localePageTemplates.map((page) => ({
  ...page,
  description: latestUpdate[page.slug].description,
  versionUpdate: {
    label: page.releaseLabel.replace(/\d+\.\d+\.\d+/, releaseVersion),
    ...latestUpdate[page.slug],
  },
}));

export function getLocalePage(slug: string) { return localePages.find((page) => page.slug === slug); }
