import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "founders-ai",
    kind: "product",
    featured: false,
    period: { start: "2026-09" },
    externalUrl: "https://foundersai.dmitriicherviakov.com",
    tech: ["Swift", "SwiftUI", "macOS", "iOS", "App Store Connect API", "Swift Charts", "Python", "Claude API"],
    icon: "/media/founders-ai/icon.webp",
    links: [],
    media: [],
    i18n: {
      en: {
        title: "Founders AI",
        role: "Solo developer",
        tagline: "An app for iOS app founders, built from my own experience of shipping my apps. Every morning it turns your App Store Connect numbers into a short brief: what changed, the likely cause and what to do next. Private beta, invite-only.",
        description: [
          "Founders AI is an app for founders of iOS apps. I ship my own apps and built it for myself first: it pulls their real data — downloads, revenue, funnels, reviews — and turns it into a short brief: what changed, the likely cause, and what to do next. Now I'm opening a private beta.",
          "Invitations go out in small batches through the waitlist on the landing page.",
        ],
        highlights: [
          "A Mac app with an iPhone companion: the Mac does the work, the iPhone shows your numbers",
          "Claude by Anthropic or a local model through LM Studio, chosen per app, with a daily spending cap",
        ],
      },
      ru: {
        title: "Founders AI",
        role: "Соло-разработчик",
        tagline: "Приложение для фаундеров iOS-приложений, сделанное на основе моего собственного опыта выпуска своих приложений. Каждое утро превращает цифры App Store Connect в короткую сводку: что изменилось, вероятная причина и что делать дальше. Закрытая бета, по приглашениям.",
        description: [
          "Founders AI — приложение для фаундеров iOS-приложений. Я сам выпускаю свои приложения и сначала сделал его для себя: оно собирает их реальные данные — загрузки, выручку, воронки, отзывы — и превращает в короткую сводку: что изменилось, вероятная причина и что делать дальше. Теперь открываю закрытую бету.",
          "Приглашения рассылаются небольшими партиями через список ожидания на лендинге.",
        ],
        highlights: [
          "Приложение для Mac с компаньоном на iPhone: работает Мак, iPhone показывает ваши цифры",
          "Claude от Anthropic или локальная модель через LM Studio — выбор для каждого приложения, с дневным лимитом расходов",
        ],
      },
      es: {
        title: "Founders AI",
        role: "Desarrollador en solitario",
        tagline: "Una app para fundadores de apps de iOS, creada a partir de mi propia experiencia publicando mis apps. Cada mañana convierte tus números de App Store Connect en un resumen breve: qué cambió, la causa probable y qué hacer después. Beta privada, solo por invitación.",
        description: [
          "Founders AI es una app para fundadores de apps de iOS. Publico mis propias apps y primero lo hice para mí: reúne sus datos reales — descargas, ingresos, embudos, reseñas — y los convierte en un resumen breve: qué cambió, la causa probable y qué hacer después. Ahora abro una beta privada.",
          "Las invitaciones se envían en pequeños grupos a través de la lista de espera de la página del producto.",
        ],
        highlights: [
          "Una app para Mac con compañera en iPhone: el Mac hace el trabajo, el iPhone muestra tus números",
          "Claude de Anthropic o un modelo local mediante LM Studio, a elegir por app, con un límite de gasto diario",
        ],
      },
    },
  },
  {
    slug: "nuclear-wars",
    kind: "product",
    featured: true,
    period: { start: "2026-06" },
    released: "2026-09-08",
    updated: "2026-12-07",
    platform: "visionOS, iOS, iPadOS",
    applicationCategory: "GameApplication",
    tech: ["Swift", "SwiftUI", "RealityKit", "visionOS", "iOS", "iPadOS", "ARKit", "GameKit", "Swift Concurrency", "Claude Code"],
    icon: "/media/nuclear-wars/icon.webp",
    links: [
      { kind: "appstore", url: "https://apps.apple.com/us/app/nuclear-wars/id6787667058?platform=vision", label: { en: "App Store · Apple Vision Pro", ru: "App Store · Apple Vision Pro", es: "App Store · Apple Vision Pro" } },
      { kind: "appstore", url: "https://apps.apple.com/us/app/nuclear-wars/id6787667058?platform=iphone", label: { en: "App Store · iPhone & iPad", ru: "App Store · iPhone и iPad", es: "App Store · iPhone y iPad" } },
      { kind: "web", url: "https://www.youtube.com/watch?v=I-g6ItBY7aM", label: { en: "Watch the trailer", ru: "Смотреть трейлер", es: "Ver el tráiler" } },
    ],
    media: [
      { type: "clip", src: "/media/nuclear-wars/clip-targets.mp4", poster: "/media/nuclear-wars/clip-targets.webp", width: 1920, height: 1080, alt: { en: "Picking targets: target lines run from your launchers toward enemy sectors one by one, and a selected silo shows its card — ICBM or air defense, retarget, clear", ru: "Выбор целей: от ваших пусковых юнитов одна за другой уходят линии к вражеским секторам, у выбранной шахты открывается карточка — МБР или ПВО, перенацелить, сбросить", es: "Eligiendo objetivos: desde tus lanzadores salen una a una líneas hacia sectores enemigos, y el silo seleccionado muestra su tarjeta: ICBM o defensa aérea, reasignar, borrar" } },
      { type: "youtube", id: "I-g6ItBY7aM", uploadDate: "2026-09-16", language: "en", alt: { en: "Nuclear Wars trailer", ru: "Трейлер Nuclear Wars", es: "Tráiler de Nuclear Wars" } },
      { type: "youtube", id: "4kFnCiSfsNg", uploadDate: "2026-09-23", language: "en", alt: { en: "How to play Nuclear Wars on Apple Vision Pro — full gameplay guide", ru: "Как играть в Nuclear Wars на Apple Vision Pro — полный разбор геймплея", es: "Cómo jugar a Nuclear Wars en Apple Vision Pro: guía completa del juego" } },
      { type: "image", src: "/media/nuclear-wars/impact.webp", width: 1600, height: 900, alt: { en: "3D mushroom clouds rising over enemy cities on the globe, with damage numbers and incoming missiles", ru: "Трёхмерные ядерные грибы над городами противника на глобусе, цифры потерь и летящие ракеты", es: "Hongos nucleares en 3D sobre ciudades enemigas del globo, con cifras de daños y misiles entrantes" } },
      { type: "image", src: "/media/nuclear-wars/strikes.webp", width: 1600, height: 900, alt: { en: "Phase 3, full exchange: explosions over your own territory on the globe floating in a living room, with the command HUD above it", ru: "Фаза 3, обмен ударами: взрывы над вашей территорией на глобусе, парящем в гостиной, над ним командный HUD", es: "Fase 3, intercambio total: explosiones sobre tu propio territorio en el globo que flota en un salón, con el HUD de mando encima" } },
      { type: "image", src: "/media/nuclear-wars/placement.webp", width: 1600, height: 900, alt: { en: "Phase 1, preparation: your units and radar coverage across your sector on the globe in a living room, with the phase HUD above it", ru: "Фаза 1, подготовка: ваши юниты и зоны покрытия радаров по вашему сектору на глобусе в гостиной, сверху HUD фазы", es: "Fase 1, preparación: tus unidades y la cobertura de radar en tu sector del globo en un salón, con el HUD de la fase encima" } },
      { type: "image", src: "/media/nuclear-wars/debrief.webp", width: 1600, height: 900, alt: { en: "Match debrief over the globe: surviving population per side decides who lost less", ru: "Разбор матча поверх глобуса: выжившее население каждой стороны решает, кто проиграл меньше", es: "Informe final sobre el globo: la población superviviente de cada bando decide quién perdió menos" } },
      { type: "image", src: "/media/nuclear-wars/lobby.webp", width: 1600, height: 900, alt: { en: "Lobby window floating in a living room: choose a sector, AI opponents and start a match", ru: "Окно лобби в гостиной: выбор сектора, ИИ-соперников и старт матча", es: "Ventana del lobby flotando en un salón: elige sector, rivales IA y empieza la partida" } },
    ],
    inline: [
      { afterParagraph: 0, clip: { type: "clip", src: "/media/nuclear-wars/clip-explosions.mp4", poster: "/media/nuclear-wars/clip-explosions.webp", width: 1920, height: 1080, alt: { en: "Strike after strike on an enemy city: 3D mushroom clouds rise with the losses counted above them", ru: "Удар за ударом по городу противника: встают 3D-грибы, над ними — счётчики потерь", es: "Golpe tras golpe sobre una ciudad enemiga: se alzan hongos nucleares en 3D con las pérdidas contadas encima" } } },
      { afterParagraph: 1, clip: { type: "clip", src: "/media/nuclear-wars/clip-deploy.mp4", poster: "/media/nuclear-wars/clip-deploy.webp", width: 1920, height: 1080, seamFade: 0.3, alt: { en: "Preparation in the Apple Vision Pro version: units appear across your sector and radar coverage lights up on the globe", ru: "Подготовка в версии для Apple Vision Pro: юниты встают по вашему сектору, на глобусе загорается зона покрытия радара", es: "Preparación en la versión para Apple Vision Pro: las unidades aparecen en tu sector y la cobertura del radar se ilumina en el globo" } } },
      { afterParagraph: 2, clip: { type: "clip", src: "/media/nuclear-wars/clip-air-defence.mp4", poster: "/media/nuclear-wars/clip-air-defence.webp", width: 1920, height: 1080, alt: { en: "Air defense over your territory: enemy missiles cross your ABM coverage as your batteries and silos launch interceptors — and one warhead still hits a city", ru: "ПВО над вашей территорией: ракеты противника идут через зоны ПРО, ваши батареи и шахты пускают перехватчики — но одна боеголовка всё же падает на город", es: "Defensa aérea sobre tu territorio: los misiles enemigos cruzan tu cobertura ABM mientras tus baterías y silos lanzan interceptores, y aun así una ojiva impacta en una ciudad" } } },
    ],
    badges: [
      { href: "https://vision.directory/apps/nuclear-wars", src: "/media/nuclear-wars/vision-directory-badge.svg", alt: "Featured on Vision Directory", width: 153, height: 41 },
      { href: "https://appsforapplevision.com/apps-directory/nuclear-wars", src: "/media/nuclear-wars/a4avp-featured-badge.webp", alt: "Featured on Apps For Apple Vision", width: 437, height: 102 },
    ],
    awards: ["Featured on Vision Directory", "Featured on Apps For Apple Vision"],
    theme: "nuclear-wars",
    // Generated by scripts/og-nuclear-wars.tsx.
    ogImage: { en: "/og/nuclear-wars-en.png", ru: "/og/nuclear-wars-ru.png", es: "/og/nuclear-wars-es.png" },
    metrics: [
      { value: "3", label: { en: "months solo, from idea to App Store", ru: "месяца соло от идеи до App Store", es: "meses en solitario, de la idea a la App Store" } },
      { value: "6", label: { en: "players per match via Game Center", ru: "игроков в матче через Game Center", es: "jugadores por partida vía Game Center" } },
      { value: "10", label: { en: "App Store languages", ru: "языков в App Store", es: "idiomas en la App Store" } },
      { value: "0", label: { en: "game engines — native RealityKit", ru: "игровых движков — нативный RealityKit", es: "motores de juego: RealityKit nativo" } },
    ],
    i18n: {
      en: {
        title: "Nuclear Wars",
        role: "Solo developer",
        tagline: "A Cold War strategy game for Apple Vision Pro, iPhone and iPad: the whole planet in your room or in your hand. Built solo in Swift, SwiftUI and RealityKit, no game engine.",
        description: [
          "On Apple Vision Pro, Nuclear Wars turns a room into a Cold War command center. A living 3D globe floats in front of the player: drag to rotate, pinch to zoom, walk around it. Every match escalates through three phases — preparation, cold war, full exchange — and there is no winner: when the clock runs out, whoever keeps more of their population alive loses less. Firing reveals a unit's position permanently, and you only see what your radars see, so every launch is a trade-off between striking power and staying hidden.",
          "Under the hood it is Swift, SwiftUI and RealityKit with no game engine. The simulation lives in a pure Swift package with fixed ticks; the render layer only interpolates what it is told. Multiplayer is deterministic lockstep over Game Center: the host is authoritative, clients step only on received tick frames.",
          "Released on the App Store on September 8, 2026 after about three months of solo work and four rounds of App Review: solo play against 1–5 AI commanders, party codes and automatch for up to 6 players with AI filling empty seats, ten store languages, no ads and no accounts. It is my second visionOS project, and the hard-won knowledge from both — RealityKit quirks, spatial UI patterns, what App Review asks a game to change and why — became a reusable skill for building visionOS apps with AI agents.",
          "On November 11, 2026 the game came to iPhone and iPad in the same App Store listing, built from the same codebase: the same simulation package and the same RealityKit globe. On a touch screen the war plays out on the 3D globe or on a seamless 2D world map, one tap apart, and AR puts the globe on a real table. Players on iPhone, iPad and Apple Vision Pro meet in the same Game Center matches.",
          "Version 1.7 (late November 2026) rebuilt the intercepts and the sound: an interceptor now chases a missile down and destroys it in mid-air, matches got a techno soundtrack, and phase changes are voiced in 10 languages. Version 1.9, out in December 2026, is the biggest visual update so far: a sharper, more detailed planet, every unit rebuilt as a 3D model — the silo opens its hatch and the missile rises out of it — clearer player borders, a rotating radar scanner and higher, smoother missile arcs. Solo matches can be paused, and the training can be skipped.",
        ],
        highlights: [
          "Spatial 3D globe in RealityKit: territory, fog of war and radar coverage are equirectangular textures on thin concentric spheres instead of overlapping meshes",
          "Deterministic cross-platform lockstep multiplayer over Game Center (GKMatch): authoritative host, tick frames",
          "iPhone and iPad version: the same RealityKit globe (the default view), a seamless 2D world map, or the globe on a real table in AR (ARKit); cross-play with Apple Vision Pro",
          "Five unit types with real trade-offs — silos (strike or air-defense mode), radars, ABM batteries, submarines, airbases — and a permanent reveal on every launch",
          "Unit models are generated by headless Blender scripts: under 2,000 triangles per unit, the player color swapped in at load time",
          "Solo against 1–5 AI commanders, Game Center party codes and automatch for up to 6 players, AI fills empty seats",
        ],
      },
      ru: {
        title: "Nuclear Wars",
        role: "Соло-разработчик",
        tagline: "Стратегия про холодную войну для Apple Vision Pro, iPhone и iPad: целая планета у вас в комнате или в руке. Сделана в одиночку на Swift, SwiftUI и RealityKit, без игрового движка.",
        description: [
          "На Apple Vision Pro Nuclear Wars превращает комнату в командный центр холодной войны. Живой трёхмерный глобус парит перед игроком: вращайте его перетаскиванием, приближайте щипком, обходите вокруг. Каждый матч проходит три фазы эскалации — подготовка, холодная война, обмен ударами — и победителя нет: когда таймер истекает, кто сохранил больше населения, тот проиграл меньше. Стрельба навсегда раскрывает позицию юнита, а видите вы только то, что видят ваши радары, поэтому каждый пуск — размен между силой удара и скрытностью.",
          "Внутри — Swift, SwiftUI и RealityKit, без игрового движка. Симуляция живёт в отдельном Swift-пакете с фиксированным тиком; рендер только интерполирует то, что ему отдали. Мультиплеер — детерминированный lockstep поверх Game Center: хост авторитетен, клиенты шагают только по полученным тик-кадрам.",
          "Вышла в App Store 8 сентября 2026 года после примерно трёх месяцев соло-работы и четырёх раундов App Review: соло против 1–5 ИИ-командующих, коды группы и автоподбор до 6 игроков, свободные места добирает ИИ, десять языков в сторе, без рекламы и аккаунтов. Это мой второй проект под visionOS, и набитые на двух проектах шишки — особенности RealityKit, паттерны пространственного UI, что и почему просит поменять App Review — стали переиспользуемым скиллом для разработки visionOS-приложений с AI-агентами.",
          "11 ноября 2026 года игра вышла на iPhone и iPad — в той же записи App Store и из той же кодовой базы: тот же пакет симуляции и тот же глобус на RealityKit. На тач-экране война идёт на 3D-глобусе или на бесшовной 2D-карте мира — между ними одно касание, а в AR глобус встаёт на реальный стол. Игроки на iPhone, iPad и Apple Vision Pro встречаются в одних матчах Game Center.",
          "Версия 1.7 (конец ноября 2026 года) переделала перехваты и звук: перехватчик теперь догоняет ракету и уничтожает её в воздухе, у матчей появился техно-саундтрек, а смена фаз озвучена на 10 языках. Версия 1.9 вышла в декабре 2026 года — это самое большое визуальное обновление: планета стала чётче и детальнее, все юниты заново сделаны как 3D-модели — у шахты открывается люк и из него поднимается ракета, — границы игроков заметнее, у радаров появился вращающийся луч сканера, а дуги ракет стали выше и плавнее. Одиночный матч можно поставить на паузу, а обучение — пропустить.",
        ],
        highlights: [
          "Пространственный 3D-глобус в RealityKit: территории, туман войны и покрытие радаров — эквиректангулярные текстуры на тонких концентрических сферах вместо пересекающихся мешей",
          "Детерминированный кроссплатформенный lockstep-мультиплеер поверх Game Center (GKMatch): авторитетный хост, тик-кадры",
          "Версия для iPhone и iPad: тот же RealityKit-глобус (вид по умолчанию), бесшовная 2D-карта мира или глобус на реальном столе в AR (ARKit); кросс-плей с Apple Vision Pro",
          "Пять типов юнитов с реальными компромиссами — шахты (удар или режим ПВО), радары, батареи ПРО, подлодки, авиабазы — и необратимое раскрытие при каждом пуске",
          "Модели юнитов генерируют скрипты Blender без интерфейса: меньше 2 000 треугольников на юнит, цвет игрока подставляется при загрузке",
          "Соло против 1–5 ИИ-командующих, коды группы и автоподбор Game Center до 6 игроков, пустые места занимает ИИ",
        ],
      },
      es: {
        title: "Nuclear Wars",
        role: "Desarrollador en solitario",
        tagline: "Un juego de estrategia de la Guerra Fría para Apple Vision Pro, iPhone y iPad: el planeta entero en tu habitación o en tu mano. Construido en solitario con Swift, SwiftUI y RealityKit, sin motor de juego.",
        description: [
          "En Apple Vision Pro, Nuclear Wars convierte una habitación en un centro de mando de la Guerra Fría. Un globo 3D vivo flota delante del jugador: arrástralo para girarlo, pellizca para acercarlo, camina a su alrededor. Cada partida escala en tres fases — preparación, guerra fría, intercambio total — y no hay ganador: cuando se agota el reloj, quien conserva más población pierde menos. Disparar revela la posición de una unidad para siempre, y solo ves lo que ven tus radares, así que cada lanzamiento es un intercambio entre potencia de ataque y sigilo.",
          "Por dentro es Swift, SwiftUI y RealityKit, sin motor de juego. La simulación vive en un paquete Swift puro con ticks fijos; la capa de render solo interpola lo que recibe. El multijugador es lockstep determinista sobre Game Center: el anfitrión es autoritativo, los clientes solo avanzan con los tick frames recibidos.",
          "Publicado en la App Store el 8 de septiembre de 2026 tras unos tres meses de trabajo en solitario y cuatro rondas de App Review: modo solo contra 1–5 comandantes IA, códigos de grupo y emparejamiento automático para hasta 6 jugadores con IA ocupando los asientos libres, diez idiomas en la tienda, sin anuncios y sin cuentas. Es mi segundo proyecto para visionOS, y lo aprendido a golpes en ambos — peculiaridades de RealityKit, patrones de UI espacial, qué pide cambiar App Review a un juego y por qué — se convirtió en una skill reutilizable para construir apps de visionOS con agentes de IA.",
          "El 11 de noviembre de 2026 el juego llegó a iPhone y iPad, en la misma ficha de la App Store y desde el mismo código: el mismo paquete de simulación y el mismo globo de RealityKit. En una pantalla táctil la guerra se juega en el globo 3D o en un mapa del mundo 2D continuo, a un toque de distancia, y la realidad aumentada coloca el globo sobre una mesa real. Los jugadores de iPhone, iPad y Apple Vision Pro se enfrentan en las mismas partidas de Game Center.",
          "La versión 1.7 (finales de noviembre de 2026) rehízo las intercepciones y el sonido: ahora un interceptor persigue al misil y lo destruye en el aire, las partidas tienen banda sonora techno y los cambios de fase tienen voz en 10 idiomas. La versión 1.9, publicada en diciembre de 2026, es la mayor actualización visual hasta ahora: un planeta más nítido y detallado, todas las unidades rehechas como modelos 3D —el silo abre su escotilla y el misil sale de él—, fronteras entre jugadores más claras, un escáner de radar giratorio y arcos de misiles más altos y fluidos. Las partidas en solitario se pueden pausar y el entrenamiento se puede saltar.",
        ],
        highlights: [
          "Globo 3D espacial en RealityKit: territorio, niebla de guerra y cobertura de radar son texturas equirectangulares sobre finas esferas concéntricas en lugar de mallas superpuestas",
          "Multijugador lockstep determinista y multiplataforma sobre Game Center (GKMatch): anfitrión autoritativo, tick frames",
          "Versión para iPhone y iPad: el mismo globo de RealityKit (la vista por defecto), un mapa del mundo 2D continuo o el globo sobre una mesa real en RA (ARKit); juego cruzado con Apple Vision Pro",
          "Cinco tipos de unidad con compromisos reales — silos (ataque o modo antiaéreo), radares, baterías ABM, submarinos, bases aéreas — y revelado permanente en cada lanzamiento",
          "Los modelos de las unidades se generan con scripts de Blender sin interfaz: menos de 2.000 triángulos por unidad, con el color del jugador aplicado al cargar",
          "Solo contra 1–5 comandantes IA, códigos de grupo y emparejamiento automático de Game Center para hasta 6 jugadores, la IA ocupa los asientos libres",
        ],
      },
    },
  },
  {
    slug: "growdiaries",
    kind: "product",
    featured: true,
    // Ended in 2026 (month not given; only the years are shown).
    period: { start: "2025-05", end: "2026-01" },
    tech: ["Swift", "SwiftUI", "TCA", "Swift Concurrency", "Xcode Cloud", "Firebase", "Claude Code"],
    links: [
      { kind: "appstore", url: "https://apps.apple.com/app/growdiary/id6739211123" },
      { kind: "stats", url: "/stats" },
    ],
    media: [],
    metrics: [
      { value: "86K", label: { en: "lines of Swift", ru: "строк Swift", es: "líneas de Swift" } },
      { value: "90", label: { en: "features shipped", ru: "выпущенных фич", es: "funcionalidades publicadas" } },
      { value: "321", label: { en: "shippable builds", ru: "shippable builds", es: "builds entregables" } },
      { value: "15", label: { en: "months to App Store", ru: "месяцев до App Store", es: "meses hasta la App Store" } },
    ],
    i18n: {
      en: {
        title: "GrowDiaries",
        role: "Senior iOS Developer",
        tagline: "A social network for growers, built from scratch in pure SwiftUI + TCA.",
        description: [
          "GrowDiaries is a community where growers keep diaries of their plants week by week, share photos and videos, follow each other, ask questions, chat and join contests. The iOS app went from the first screen to the App Store in roughly 15 months.",
          "The codebase is pure SwiftUI on top of The Composable Architecture: 90 features, from the diary editor and media manager to chat, notifications, deep links, dark mode, ads, brand pages and in-app content translation.",
          "Halfway through the project I rebuilt my workflow around AI agents: agentic coding pipelines with automated verification loops and testing guardrails. Comparing two identical six-month windows, code output grew by 81%, delivery cadence by 48% and feature throughput by 38%.",
        ],
        highlights: [
          "Diary flow: germination, vegetation, flowering and harvest weeks with per-week validation, unit presets and nutrient tracking",
          "Media pipeline: camera capture, background uploads with progress, fullscreen viewer with pinch-zoom and landscape",
          "Chat: real-time messaging with delivery status, message notifications and a guest prompt for signed-out users",
          "Social layer: feed, following, comments with media, questions with tags, push notifications via a Notification Service Extension",
          "Growth features: contests, brand pages, ads, deep links, social sign-in, GDPR flows, content translation",
          "Quality: Xcode Cloud CI with BrowserStack autotests on every build, unit tests, trunk-based development",
        ],
      },
      ru: {
        title: "GrowDiaries",
        role: "Senior iOS Developer",
        tagline: "Социальная сеть для гроверов, написанная с нуля на pure SwiftUI + TCA.",
        description: [
          "GrowDiaries — сообщество, где гроверы ведут дневники растений неделя за неделей, делятся фото и видео, подписываются друг на друга, задают вопросы, общаются в чате и участвуют в конкурсах. iOS-приложение прошло путь от первого экрана до App Store примерно за 15 месяцев.",
          "Кодовая база — pure SwiftUI поверх The Composable Architecture: 90 фич, от редактора дневника и медиа-менеджера до чата, уведомлений, диплинков, тёмной темы, рекламы, страниц брендов и перевода контента.",
          "В середине проекта я перестроил рабочий процесс вокруг AI-агентов: agentic coding pipelines с автоматическими циклами верификации и тестовыми guardrails. При сравнении двух одинаковых шестимесячных окон code output вырос на 81%, delivery cadence — на 48%, feature throughput — на 38%.",
        ],
        highlights: [
          "Дневник: недели проращивания, вегетации, цветения и урожая с валидацией по неделям, пресетами единиц и учётом удобрений",
          "Медиа: съёмка с камеры, фоновые загрузки с прогрессом, полноэкранный просмотр с pinch-zoom и ландшафтом",
          "Чат: сообщения в реальном времени со статусами доставки, уведомления о сообщениях и приглашение войти для гостей",
          "Социальный слой: лента, подписки, комментарии с медиа, вопросы с тегами, пуши через Notification Service Extension",
          "Рост: конкурсы, страницы брендов, реклама, диплинки, социальный вход, GDPR-сценарии, перевод контента",
          "Качество: Xcode Cloud CI с автотестами BrowserStack на каждой сборке, unit-тесты, trunk-based development",
        ],
      },
      es: {
        title: "GrowDiaries",
        role: "Senior iOS Developer",
        tagline: "Una red social para cultivadores, construida desde cero en SwiftUI puro + TCA.",
        description: [
          "GrowDiaries es una comunidad donde los cultivadores llevan diarios de sus plantas semana a semana, comparten fotos y vídeos, se siguen entre sí, hacen preguntas, chatean y participan en concursos. La app iOS pasó de la primera pantalla a la App Store en unos 15 meses.",
          "La base de código es SwiftUI puro sobre The Composable Architecture: 90 funcionalidades, desde el editor de diarios y el gestor multimedia hasta chat, notificaciones, deep links, modo oscuro, anuncios, páginas de marcas y traducción de contenido dentro de la app.",
          "A mitad del proyecto reconstruí mi flujo de trabajo en torno a agentes de IA: pipelines de codificación agéntica con ciclos de verificación automática y guardarraíles de testing. Comparando dos ventanas idénticas de seis meses, el code output creció un 81 %, la delivery cadence un 48 % y el feature throughput un 38 %.",
        ],
        highlights: [
          "Flujo del diario: semanas de germinación, vegetación, floración y cosecha con validación por semana, presets de unidades y seguimiento de nutrientes",
          "Pipeline multimedia: captura con cámara, subidas en segundo plano con progreso, visor a pantalla completa con pinch-zoom y modo horizontal",
          "Chat: mensajería en tiempo real con estado de entrega, notificaciones de mensajes y aviso de registro para invitados",
          "Capa social: feed, seguidores, comentarios con multimedia, preguntas con etiquetas, notificaciones push mediante una Notification Service Extension",
          "Crecimiento: concursos, páginas de marcas, anuncios, deep links, inicio de sesión social, flujos GDPR, traducción de contenido",
          "Calidad: CI en Xcode Cloud con autotests de BrowserStack en cada build, tests unitarios, trunk-based development",
        ],
      },
    },
  },
  {
    slug: "oopsify",
    kind: "product",
    featured: false,
    // Started in 2024 (month not given; only the year is shown), on the App Store since January 21, 2025.
    period: { start: "2024-01" },
    released: "2025-01-21",
    applicationCategory: "MultimediaApplication",
    tech: ["SwiftUI", "TCA", "Python", "iOS", "Agent loop"],
    icon: "/media/oopsify/icon.webp",
    links: [
      { kind: "appstore", url: "https://apps.apple.com/app/oopsify-ai-video-generator/id6738607311" },
      { kind: "web", url: "https://oopsify.org", label: { en: "oopsify.org", ru: "oopsify.org", es: "oopsify.org" } },
    ],
    media: [],
    i18n: {
      en: {
        title: "Oopsify",
        role: "Solo developer",
        tagline: "An iPhone app with AI video and photo effects. My first full-fledged product, and the project where I keep trying out new approaches.",
        description: [
          "Oopsify turns photos into videos with AI: it brings pictures to life, adds emotions to faces and makes clips from a text description.",
          "I started it in 2024. The iOS app is written in SwiftUI and TCA, the backend in Python.",
          "It is my first full-fledged product and the first app that gave me a steady income, and it is still profitable. I develop it as a solo developer and do the marketing myself.",
          "Oopsify is the project where I test new approaches for myself again and again. In 2025 it became the first app where I applied an agentic approach to development: with an agent loop I rewrote it completely on a new architecture. It is also my first project where I wrote not only the iOS app but the backend too.",
        ],
        highlights: [
          "My first full-fledged product and my first app with a steady income, still profitable",
          "My first project built with an agentic approach (2025): fully rewritten on a new architecture with an agent loop",
          "Both the iOS app (SwiftUI + TCA) and the backend (Python) are written by me",
          "Marketing and growth, solo",
        ],
      },
      ru: {
        title: "Oopsify",
        role: "Соло-разработчик",
        tagline: "Приложение для iPhone с AI-видео и фото-эффектами. Мой первый полноценный продукт и проект, в котором я снова и снова пробую новые подходы.",
        description: [
          "Oopsify превращает фото в видео с помощью AI: оживляет снимки, добавляет лицам эмоции и делает ролики по текстовому описанию.",
          "Я начал его в 2024 году. iOS-приложение написано на SwiftUI и TCA, бэкенд — на Python.",
          "Это мой первый полноценный продукт и первое приложение, с которого я стал получать стабильный доход, и оно прибыльно до сих пор. Развиваю его как соло-разработчик и сам занимаюсь маркетингом.",
          "Oopsify — проект, в котором я снова и снова тестирую для себя новые подходы. В 2025 году это стало первое приложение, где я применил агентский подход к разработке: с помощью agent loop я полностью переписал его на новую архитектуру. И это мой первый проект, где я написал не только iOS-приложение, но и бэкенд.",
        ],
        highlights: [
          "Первый полноценный продукт и первое приложение со стабильным доходом, прибыльно до сих пор",
          "Первый проект на агентском подходе к разработке (2025): полностью переписан на новую архитектуру с помощью agent loop",
          "iOS-приложение (SwiftUI + TCA) и бэкенд (Python) написаны мной",
          "Маркетинг и развитие — сам, соло",
        ],
      },
      es: {
        title: "Oopsify",
        role: "Desarrollador en solitario",
        tagline: "Una app para iPhone con efectos de vídeo y foto con IA. Mi primer producto completo y el proyecto en el que pruebo una y otra vez nuevos enfoques.",
        description: [
          "Oopsify convierte fotos en vídeos con IA: da vida a las imágenes, añade emociones a las caras y crea clips a partir de una descripción de texto.",
          "Lo empecé en 2024. La app de iOS está escrita en SwiftUI y TCA, y el backend en Python.",
          "Es mi primer producto completo y la primera app que me dio ingresos estables, y sigue siendo rentable. La desarrollo en solitario y me encargo yo mismo del marketing.",
          "Oopsify es el proyecto en el que pruebo para mí nuevos enfoques una y otra vez. En 2025 fue la primera app en la que apliqué un enfoque agéntico al desarrollo: con un agent loop la reescribí por completo sobre una nueva arquitectura. También es mi primer proyecto en el que escribí no solo la app de iOS, sino también el backend.",
        ],
        highlights: [
          "Mi primer producto completo y mi primera app con ingresos estables, todavía rentable",
          "Mi primer proyecto con un enfoque agéntico (2025): reescrito por completo sobre una nueva arquitectura con un agent loop",
          "La app de iOS (SwiftUI + TCA) y el backend (Python) los he escrito yo",
          "Marketing y crecimiento, en solitario",
        ],
      },
    },
  },
  {
    slug: "alfa-bank",
    kind: "product",
    featured: true,
    period: { start: "2021-10", end: "2025-05" },
    tech: ["Swift", "SwiftUI", "UIKit", "MVVM", "SnapKit", "Design system", "DDD"],
    links: [],
    media: [],
    ownership: "contributor",
    awards: ["#1 investment app — Digital Investment Rank 2024 by Markswebb"],
    metrics: [
      { value: "400K", label: { en: "monthly active users", ru: "активных пользователей в месяц", es: "usuarios activos mensuales" } },
      { value: "99%", label: { en: "crash-free sessions", ru: "crash-free сессий", es: "sesiones sin crashes" } },
      { value: "10 / 35", label: { en: "sub-team / iOS org", ru: "под-команда / iOS-орг.", es: "subequipo / org. iOS" } },
      { value: "#1", label: { en: "investment app, Markswebb 2024", ru: "инвест-приложение, Markswebb 2024", es: "app de inversión, Markswebb 2024" } },
    ],
    i18n: {
      en: {
        title: "Alfa-Bank trading & investing",
        role: "Senior → Lead iOS Developer",
        tagline: "Stability, navigation and a sub-team of 10 in a 35-engineer iOS organization behind the best investment app of 2024.",
        description: [
          "Alfa-Bank is one of the largest private banks in Russia. Its trading & investing app was rated the best on the market by Digital Investment Rank 2024 (Markswebb) and serves hundreds of thousands of people every month. I joined as a Senior iOS Developer in 2021 in the feature team responsible for IPOs, SPOs and other offerings, and led a sub-team of 10 engineers from mid-2024.",
          "My technical area was in-app navigation and deep links: I refactored all navigation in the app, fixed a long tail of deep-linking issues, and wrote the documentation and presentations that got the approach adopted across teams. As a lead I owned stability, performance and project health — we kept 99% crash-free sessions at 400K MAU while dozens of teams shipped into the same app.",
        ],
        highlights: [
          "Led a sub-team of 10 developers inside a 35-engineer iOS organization: planning, mentorship, code review, hiring",
          "Owned stability and performance — 99% crash-free sessions at 400K MAU",
          "Refactored all in-app navigation and deep links; wrote the docs and presented the approach to the team",
          "Led the rapid rollout of trading in new currencies — significant additional income during high market volatility",
          "Introduced SwiftUI to the project with an MVP app for employees built within a week",
        ],
      },
      ru: {
        title: "Альфа-Банк: трейдинг и инвестиции",
        role: "Senior → Lead iOS Developer",
        tagline: "Стабильность, навигация и под-команда из 10 человек в iOS-организации из 35 инженеров за лучшим инвест-приложением 2024 года.",
        description: [
          "Альфа-Банк — один из крупнейших частных банков России. Его приложение для трейдинга и инвестиций признано лучшим на рынке по Digital Investment Rank 2024 (Markswebb), им ежемесячно пользуются сотни тысяч человек. Я пришёл Senior iOS-разработчиком в 2021 году в фича-команду, отвечающую за IPO, SPO и другие размещения, а с середины 2024-го руководил под-командой из 10 инженеров.",
          "Моя техническая зона — навигация и диплинки: я переработал всю навигацию приложения, закрыл длинный хвост проблем с диплинками, написал документацию и провёл презентации, благодаря которым подход приняли все команды. Как лид отвечал за стабильность, производительность и здоровье проекта: мы удерживали 99% crash-free сессий при 400K MAU, пока десятки команд выпускали фичи в одно и то же приложение.",
        ],
        highlights: [
          "Руководил под-командой из 10 разработчиков в iOS-организации из 35 инженеров: планирование, менторство, код-ревью, найм",
          "Отвечал за стабильность и производительность — 99% crash-free сессий при 400K MAU",
          "Переработал всю навигацию и диплинки приложения; написал документацию и представил подход команде",
          "Возглавил быстрый запуск торговли в новых валютах — значительный дополнительный доход в период высокой волатильности",
          "Внедрил SwiftUI в проект через MVP-приложение для сотрудников, собранное за неделю",
        ],
      },
      es: {
        title: "Alfa-Bank: trading e inversión",
        role: "Senior → Lead iOS Developer",
        tagline: "Estabilidad, navegación y un subequipo de 10 personas en una organización iOS de 35 ingenieros detrás de la mejor app de inversión de 2024.",
        description: [
          "Alfa-Bank es uno de los mayores bancos privados de Rusia. Su app de trading e inversión fue valorada como la mejor del mercado por Digital Investment Rank 2024 (Markswebb) y la usan cientos de miles de personas cada mes. Me incorporé como Senior iOS Developer en 2021 al equipo responsable de IPO, SPO y otras colocaciones, y desde mediados de 2024 lideré un subequipo de 10 ingenieros.",
          "Mi área técnica era la navegación y los deep links: refactoricé toda la navegación de la app, resolví una larga lista de problemas de deep linking y escribí la documentación y las presentaciones con las que el enfoque se adoptó en todos los equipos. Como líder fui responsable de la estabilidad, el rendimiento y la salud del proyecto: mantuvimos un 99 % de sesiones sin crashes con 400K MAU mientras decenas de equipos publicaban en la misma app.",
        ],
        highlights: [
          "Lideré un subequipo de 10 desarrolladores dentro de una organización iOS de 35 ingenieros: planificación, mentoría, code review, contratación",
          "Responsable de la estabilidad y el rendimiento: 99 % de sesiones sin crashes con 400K MAU",
          "Refactoricé toda la navegación y los deep links de la app; escribí la documentación y presenté el enfoque al equipo",
          "Lideré el lanzamiento acelerado del trading en nuevas divisas: ingresos adicionales significativos en un periodo de alta volatilidad",
          "Introduje SwiftUI en el proyecto con una app MVP para empleados construida en una semana",
        ],
      },
    },
  },
  {
    slug: "tca-starter",
    kind: "opensource",
    featured: false,
    period: { start: "2025-10" },
    tech: ["Swift", "SwiftUI", "TCA"],
    links: [{ kind: "github", url: "https://github.com/dimkoy/TCAStarter" }],
    media: [],
    i18n: {
      en: {
        title: "TCAStarter",
        role: "Author",
        tagline: "A starter template for iOS apps on The Composable Architecture: tabs, deep links, networking and tests, iOS 18+.",
        description: [
          "An open-source foundation for a new TCA app. It collects solutions worked out on a large production app: tab navigation, delegates, toasts, networking, deep links, tests and toolchain pitfalls. It targets iOS 18+ on TCA 1.26.2 with the ComposableArchitecture2Deprecations trait on. The demo content (a paginated feed, search, settings) is meant to be replaced with your own features while the infrastructure stays.",
        ],
        highlights: ["A separate navigation stack per tab, including a search tab", "Deep links and app-wide toasts through delegates", "50+ tests with Swift Testing and TestStore"],
      },
      ru: {
        title: "TCAStarter",
        role: "Автор",
        tagline: "Стартовый шаблон iOS-приложения на The Composable Architecture: табы, диплинки, сеть и тесты, iOS 18+.",
        description: [
          "Open-source основа для нового приложения на TCA. В ней собраны решения, до которых дошли на большом боевом проекте: навигация по табам, делегаты, тосты, сеть, диплинки, тесты и грабли тулчейна. Минимальная iOS 18, TCA 1.26.2 с включённым трейтом ComposableArchitecture2Deprecations. Демо-контент (лента с пагинацией, поиск, настройки) нужно заменить своими фичами, а инфраструктуру оставить.",
        ],
        highlights: ["Отдельный стек навигации у каждого таба, включая таб поиска", "Диплинки и тосты на всё приложение через делегаты", "50+ тестов на Swift Testing и TestStore"],
      },
      es: {
        title: "TCAStarter",
        role: "Autor",
        tagline: "Una plantilla para empezar apps iOS con The Composable Architecture: pestañas, deep links, red y tests, iOS 18+.",
        description: [
          "Una base open source para una nueva app con TCA. Reúne soluciones surgidas en una app grande en producción: navegación por pestañas, delegados, toasts, red, deep links, tests y trampas del toolchain. Requiere iOS 18 o superior y usa TCA 1.26.2 con el trait ComposableArchitecture2Deprecations activado. El contenido de demostración (un feed paginado, búsqueda, ajustes) está pensado para sustituirlo por tus propias funcionalidades y conservar la infraestructura.",
        ],
        highlights: ["Una pila de navegación propia en cada pestaña, incluida la de búsqueda", "Deep links y toasts para toda la app mediante delegados", "Más de 50 tests con Swift Testing y TestStore"],
      },
    },
  },
  {
    slug: "stablediff",
    kind: "opensource",
    featured: false,
    period: { start: "2023-01", end: "2023-05" },
    tech: ["Swift", "CoreML", "Stable Diffusion", "Apple Silicon"],
    links: [{ kind: "github", url: "https://github.com/dimkoy/stableDiff" }],
    media: [],
    i18n: {
      en: {
        title: "stableDiff",
        role: "Author",
        tagline: "On-device image generation with Stable Diffusion and CoreML on Apple Silicon.",
        description: [
          "A pet project from early 2023: running Stable Diffusion locally through Apple's CoreML pipeline, wrapped in a native Swift app. It was my first hands-on work with generative models on Apple hardware — long before AI agents became part of my daily workflow.",
        ],
        highlights: ["Native Swift UI around the CoreML Stable Diffusion pipeline", "Runs fully on-device on Apple Silicon"],
      },
      ru: {
        title: "stableDiff",
        role: "Автор",
        tagline: "Генерация изображений на устройстве: Stable Diffusion и CoreML на Apple Silicon.",
        description: [
          "Пет-проект начала 2023 года: запуск Stable Diffusion локально через CoreML-пайплайн Apple в нативном Swift-приложении. Это была моя первая практическая работа с генеративными моделями на железе Apple — задолго до того, как AI-агенты стали частью ежедневного процесса.",
        ],
        highlights: ["Нативный Swift-интерфейс поверх CoreML-пайплайна Stable Diffusion", "Работает полностью на устройстве на Apple Silicon"],
      },
      es: {
        title: "stableDiff",
        role: "Autor",
        tagline: "Generación de imágenes en el dispositivo con Stable Diffusion y CoreML en Apple Silicon.",
        description: [
          "Un proyecto personal de principios de 2023: ejecutar Stable Diffusion en local a través del pipeline CoreML de Apple, envuelto en una app nativa en Swift. Fue mi primer trabajo práctico con modelos generativos en hardware de Apple, mucho antes de que los agentes de IA formaran parte de mi flujo diario.",
        ],
        highlights: ["Interfaz nativa en Swift sobre el pipeline CoreML de Stable Diffusion", "Se ejecuta por completo en el dispositivo en Apple Silicon"],
      },
    },
  },
  {
    slug: "grindconf-2019",
    kind: "talk",
    featured: false,
    period: { start: "2019-02", end: "2019-02" },
    tech: ["iOS architecture", "MVC", "MVVM", "VIPER"],
    links: [
      { kind: "web", url: "https://www.youtube.com/watch?v=ZTHEfcFS0LY", label: { en: "Watch on YouTube", ru: "Смотреть на YouTube", es: "Ver en YouTube" } },
      { kind: "talk", url: "https://samara-it-community.timepad.ru/event/884210/" },
    ],
    media: [{ type: "youtube", id: "ZTHEfcFS0LY", uploadDate: "2019-02-03", alt: { en: "Talk recording", ru: "Запись доклада", es: "Grabación de la charla" } }],
    i18n: {
      en: {
        title: "iOS Application Architectures — GrindConf 2019",
        role: "Speaker",
        tagline: "A conference talk on choosing an architecture for an iOS app: MVC, MVVM and VIPER.",
        description: [
          "At GrindConf (Samara, February 2019) I gave a talk comparing iOS application architectures — what each one costs, what it buys you, and how to pick one for a real team and a real deadline.",
        ],
        highlights: ["Trade-offs of MVC, MVVM and VIPER", "Practical selection criteria for teams"],
      },
      ru: {
        title: "Архитектуры iOS-приложений — GrindConf 2019",
        role: "Спикер",
        tagline: "Доклад о выборе архитектуры для iOS-приложения: MVC, MVVM и VIPER.",
        description: [
          "На GrindConf (Самара, февраль 2019) я выступил с докладом, сравнивающим архитектуры iOS-приложений: что каждая стоит, что даёт и как выбирать под реальную команду и реальный дедлайн.",
        ],
        highlights: ["Компромиссы MVC, MVVM и VIPER", "Практические критерии выбора для команд"],
      },
      es: {
        title: "Arquitecturas de aplicaciones iOS — GrindConf 2019",
        role: "Ponente",
        tagline: "Una charla sobre cómo elegir la arquitectura de una app iOS: MVC, MVVM y VIPER.",
        description: [
          "En GrindConf (Samara, febrero de 2019) di una charla comparando arquitecturas de aplicaciones iOS: qué cuesta cada una, qué aporta y cómo elegir para un equipo real con una fecha límite real.",
        ],
        highlights: ["Compromisos de MVC, MVVM y VIPER", "Criterios prácticos de selección para equipos"],
      },
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);

/** Projects with a page on this site (the rest link out to their own sites). */
export const projectsWithPages = projects.filter((p) => !p.externalUrl);

/** Where a project links to: its own site, or its page here turned into a URL by `onSite`. */
export const projectUrl = (p: Project, onSite: (path: string) => string) => p.externalUrl ?? onSite(`/projects/${p.slug}`);
