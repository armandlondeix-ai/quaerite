"use client";

import { createContext, useContext, useEffect, useState } from "react";

export const languages = [
  ["fr", "Français"],
  ["en", "English"],
  ["es", "Español"],
  ["zh", "简体中文"],
  ["hi", "हिन्दी"],
  ["ar", "العربية"],
  ["pt", "Português"],
  ["ru", "Русский"],
  ["ja", "日本語"],
  ["de", "Deutsch"]
];

const translations = {
  fr: { account: "Compte", settings: "Réglages", back: "‹ Retour aux cartes", progress: (current, total) => `${current}/${total}`, continue: "Continuer ›", details: "Détails", done: "C'est fait pour aujourd'hui.", tomorrow: "5 nouvelles cartes t'attendent demain.", test: "Mode test — ces 5 cartes forment la session d'un jour.", connected: "Compte connecté", user: "Compte utilisateur", appearance: "Apparence", dark: "sombre", light: "clair", lightButton: "☀️ Clair", darkButton: "🌙 Sombre", logout: "Se déconnecter", login: "Se connecter", signup: "Créer un compte", email: "Email", password: "Mot de passe", name: "Nom", create: "S'inscrire", existing: "J'ai déjà un compte", noConfig: "Supabase n'est pas configuré.", loading: "Chargement…", checking: "Vérification de la session…", language: "Langue" },
  en: { account: "Account", settings: "Settings", back: "‹ Back to cards", progress: (current, total) => `${current}/${total}`, continue: "Continue ›", details: "Details", done: "You're done for today.", tomorrow: "5 new cards are waiting tomorrow.", test: "Test mode — these 5 cards make up one day's session.", connected: "Signed-in account", user: "User account", appearance: "Appearance", dark: "dark", light: "light", lightButton: "☀️ Light", darkButton: "🌙 Dark", logout: "Sign out", login: "Sign in", signup: "Create an account", email: "Email", password: "Password", name: "Name", create: "Sign up", existing: "I already have an account", noConfig: "Supabase is not configured.", loading: "Loading…", checking: "Checking session…", language: "Language" },
  es: { account: "Cuenta", settings: "Ajustes", back: "‹ Volver a las tarjetas", progress: (current, total) => `${current}/${total}`, continue: "Continuar ›", details: "Detalles", done: "Has terminado por hoy.", tomorrow: "Mañana te esperan 5 tarjetas nuevas.", test: "Modo de prueba — estas 5 tarjetas forman una sesión diaria.", connected: "Cuenta conectada", user: "Cuenta de usuario", appearance: "Apariencia", dark: "oscuro", light: "claro", lightButton: "☀️ Claro", darkButton: "🌙 Oscuro", logout: "Cerrar sesión", login: "Iniciar sesión", signup: "Crear una cuenta", email: "Email", password: "Contraseña", name: "Nombre", create: "Registrarse", existing: "Ya tengo una cuenta", noConfig: "Supabase no está configurado.", loading: "Cargando…", checking: "Verificando la sesión…", language: "Idioma" },
  zh: { account: "账户", settings: "设置", back: "‹ 返回卡片", progress: (current, total) => `${current}/${total}`, continue: "继续 ›", details: "详情", done: "今天完成了。", tomorrow: "明天有 5 张新卡片等着你。", test: "测试模式 — 这 5 张卡组成一天的学习。", connected: "已连接账户", user: "用户账户", appearance: "外观", dark: "深色", light: "浅色", lightButton: "☀️ 浅色", darkButton: "🌙 深色", logout: "退出登录", login: "登录", signup: "创建账户", email: "邮箱", password: "密码", name: "姓名", create: "注册", existing: "我已有账户", noConfig: "Supabase 尚未配置。", loading: "加载中…", checking: "正在检查会话…", language: "语言" },
  hi: { account: "खाता", settings: "सेटिंग्स", back: "‹ कार्ड पर वापस", progress: (current, total) => `${current}/${total}`, continue: "जारी रखें ›", details: "विवरण", done: "आज के लिए पूरा हुआ।", tomorrow: "कल 5 नए कार्ड आपका इंतज़ार कर रहे हैं।", test: "टेस्ट मोड — ये 5 कार्ड एक दिन का सत्र हैं।", connected: "कनेक्ट किया गया खाता", user: "उपयोगकर्ता खाता", appearance: "रूप", dark: "डार्क", light: "लाइट", lightButton: "☀️ लाइट", darkButton: "🌙 डार्क", logout: "लॉग आउट", login: "लॉग इन", signup: "खाता बनाएँ", email: "ईमेल", password: "पासवर्ड", name: "नाम", create: "साइन अप", existing: "मेरा खाता पहले से है", noConfig: "Supabase कॉन्फ़िगर नहीं है।", loading: "लोड हो रहा है…", checking: "सेशन की जाँच हो रही है…", language: "भाषा" },
  ar: { account: "الحساب", settings: "الإعدادات", back: "‹ العودة إلى البطاقات", progress: (current, total) => `${current}/${total}`, continue: "متابعة ›", details: "التفاصيل", done: "لقد انتهيت لليوم.", tomorrow: "تنتظرك 5 بطاقات جديدة غداً.", test: "وضع الاختبار — هذه البطاقات الخمس تشكل جلسة يوم واحد.", connected: "الحساب المتصل", user: "حساب المستخدم", appearance: "المظهر", dark: "داكن", light: "فاتح", lightButton: "☀️ فاتح", darkButton: "🌙 داكن", logout: "تسجيل الخروج", login: "تسجيل الدخول", signup: "إنشاء حساب", email: "البريد الإلكتروني", password: "كلمة المرور", name: "الاسم", create: "التسجيل", existing: "لدي حساب بالفعل", noConfig: "لم يتم إعداد Supabase.", loading: "جار التحميل…", checking: "جار التحقق من الجلسة…", language: "اللغة" },
  pt: { account: "Conta", settings: "Definições", back: "‹ Voltar às cartas", progress: (current, total) => `${current}/${total}`, continue: "Continuar ›", details: "Detalhes", done: "Terminaste por hoje.", tomorrow: "Amanhã esperam-te 5 cartas novas.", test: "Modo de teste — estas 5 cartas formam uma sessão diária.", connected: "Conta ligada", user: "Conta de utilizador", appearance: "Aparência", dark: "escuro", light: "claro", lightButton: "☀️ Claro", darkButton: "🌙 Escuro", logout: "Terminar sessão", login: "Iniciar sessão", signup: "Criar uma conta", email: "Email", password: "Palavra-passe", name: "Nome", create: "Registar", existing: "Já tenho uma conta", noConfig: "O Supabase não está configurado.", loading: "A carregar…", checking: "A verificar a sessão…", language: "Idioma" },
  ru: { account: "Аккаунт", settings: "Настройки", back: "‹ Назад к карточкам", progress: (current, total) => `${current}/${total}`, continue: "Продолжить ›", details: "Подробнее", done: "На сегодня всё.", tomorrow: "Завтра тебя ждут 5 новых карточек.", test: "Тестовый режим — эти 5 карточек составляют один день.", connected: "Подключённый аккаунт", user: "Аккаунт пользователя", appearance: "Внешний вид", dark: "тёмный", light: "светлый", lightButton: "☀️ Светлая", darkButton: "🌙 Тёмная", logout: "Выйти", login: "Войти", signup: "Создать аккаунт", email: "Эл. почта", password: "Пароль", name: "Имя", create: "Зарегистрироваться", existing: "У меня уже есть аккаунт", noConfig: "Supabase не настроен.", loading: "Загрузка…", checking: "Проверка сессии…", language: "Язык" },
  ja: { account: "アカウント", settings: "設定", back: "‹ カードに戻る", progress: (current, total) => `${current}/${total}`, continue: "続ける ›", details: "詳細", done: "今日は完了です。", tomorrow: "明日は5枚の新しいカードが待っています。", test: "テストモード — この5枚で1日分のセッションです。", connected: "接続中のアカウント", user: "ユーザーアカウント", appearance: "表示", dark: "ダーク", light: "ライト", lightButton: "☀️ ライト", darkButton: "🌙 ダーク", logout: "ログアウト", login: "ログイン", signup: "アカウントを作成", email: "メール", password: "パスワード", name: "名前", create: "登録", existing: "すでにアカウントを持っています", noConfig: "Supabaseが設定されていません。", loading: "読み込み中…", checking: "セッションを確認中…", language: "言語" },
  de: { account: "Konto", settings: "Einstellungen", back: "‹ Zurück zu den Karten", progress: (current, total) => `${current}/${total}`, continue: "Weiter ›", details: "Details", done: "Für heute geschafft.", tomorrow: "Morgen warten 5 neue Karten auf dich.", test: "Testmodus — diese 5 Karten bilden eine Tagessitzung.", connected: "Verbundenes Konto", user: "Benutzerkonto", appearance: "Darstellung", dark: "dunkel", light: "hell", lightButton: "☀️ Hell", darkButton: "🌙 Dunkel", logout: "Abmelden", login: "Anmelden", signup: "Konto erstellen", email: "E-Mail", password: "Passwort", name: "Name", create: "Registrieren", existing: "Ich habe bereits ein Konto", noConfig: "Supabase ist nicht eingerichtet.", loading: "Wird geladen…", checking: "Sitzung wird geprüft…", language: "Sprache" }
};

const navigationTranslations = {
  fr: { home: "Accueil", lesson: "Leçon", calendar: "Calendrier", resources: "Ressources", resourcesDescription: "Documents utiles pour approfondir tes révisions.", readCatechism: "📖 Lire le Catéchisme", signupConfirmation: "Compte créé.", todayLesson: "Leçon du jour", startLesson: "Commencer la leçon", completed: "Terminée", upcoming: "À venir", lessonCards: "cartes prévues" },
  en: { home: "Home", lesson: "Lesson", calendar: "Calendar", resources: "Resources", resourcesDescription: "Useful documents to deepen your studies.", readCatechism: "📖 Read the Catechism", signupConfirmation: "Account created.", todayLesson: "Today's lesson", startLesson: "Start lesson", completed: "Completed", upcoming: "Upcoming", lessonCards: "planned cards" },
  es: { home: "Inicio", lesson: "Lección", calendar: "Calendario", resources: "Recursos", resourcesDescription: "Documentos útiles para profundizar tus revisiones.", readCatechism: "📖 Leer el Catecismo", signupConfirmation: "Cuenta creada.", todayLesson: "Lección de hoy", startLesson: "Comenzar la lección", completed: "Completada", upcoming: "Próxima", lessonCards: "tarjetas previstas" },
  zh: { home: "首页", lesson: "课程", calendar: "日历", resources: "资源", resourcesDescription: "帮助你深入学习的实用资料。", readCatechism: "📖 阅读教理书", signupConfirmation: "账户已创建。", todayLesson: "今日课程", startLesson: "开始课程", completed: "已完成", upcoming: "即将开始", lessonCards: "张计划卡片" },
  hi: { home: "होम", lesson: "पाठ", calendar: "कैलेंडर", resources: "संसाधन", resourcesDescription: "अध्ययन को गहरा करने के लिए उपयोगी दस्तावेज़।", readCatechism: "📖 कैटेकिज़्म पढ़ें", signupConfirmation: "खाता बनाया गया।", todayLesson: "आज का पाठ", startLesson: "पाठ शुरू करें", completed: "पूरा", upcoming: "आने वाला", lessonCards: "नियोजित कार्ड" },
  ar: { home: "الرئيسية", lesson: "الدرس", calendar: "التقويم", resources: "المصادر", resourcesDescription: "وثائق مفيدة لتعميق دراستك.", readCatechism: "📖 قراءة التعليم المسيحي", signupConfirmation: "تم إنشاء الحساب.", todayLesson: "درس اليوم", startLesson: "بدء الدرس", completed: "مكتمل", upcoming: "قادم", lessonCards: "بطاقات مخططة" },
  pt: { home: "Início", lesson: "Lição", calendar: "Calendário", resources: "Recursos", resourcesDescription: "Documentos úteis para aprofundar os teus estudos.", readCatechism: "📖 Ler o Catecismo", signupConfirmation: "Conta criada.", todayLesson: "Lição de hoje", startLesson: "Começar a lição", completed: "Concluída", upcoming: "A próxima", lessonCards: "cartas previstas" },
  ru: { home: "Главная", lesson: "Урок", calendar: "Календарь", resources: "Ресурсы", resourcesDescription: "Полезные документы для углубления знаний.", readCatechism: "📖 Читать Катехизис", signupConfirmation: "Аккаунт создан.", todayLesson: "Урок на сегодня", startLesson: "Начать урок", completed: "Завершено", upcoming: "Предстоящий", lessonCards: "запланированных карточек" },
  ja: { home: "ホーム", lesson: "レッスン", calendar: "カレンダー", resources: "リソース", resourcesDescription: "学習を深めるための資料です。", readCatechism: "📖 カテキズムを読む", signupConfirmation: "アカウントを作成しました。", todayLesson: "今日のレッスン", startLesson: "レッスンを始める", completed: "完了", upcoming: "今後", lessonCards: "予定カード" },
  de: { home: "Startseite", lesson: "Lektion", calendar: "Kalender", resources: "Ressourcen", resourcesDescription: "Nützliche Dokumente zur Vertiefung deines Lernens.", readCatechism: "📖 Katechismus lesen", signupConfirmation: "Konto erstellt.", todayLesson: "Heutige Lektion", startLesson: "Lektion beginnen", completed: "Abgeschlossen", upcoming: "Bevorstehend", lessonCards: "geplante Karten" }
};

Object.entries(navigationTranslations).forEach(([language, labels]) => Object.assign(translations[language], labels));

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [language, setLanguage] = useState("fr");

  useEffect(() => {
    const saved = window.localStorage.getItem("quaerite-language") || "fr";
    const nextLanguage = translations[saved] ? saved : "fr";
    setLanguage(nextLanguage);
    document.documentElement.lang = nextLanguage;
    document.documentElement.dir = nextLanguage === "ar" ? "rtl" : "ltr";
  }, []);

  function changeLanguage(nextLanguage) {
    if (!translations[nextLanguage]) return;
    setLanguage(nextLanguage);
    window.localStorage.setItem("quaerite-language", nextLanguage);
    document.documentElement.lang = nextLanguage;
    document.documentElement.dir = nextLanguage === "ar" ? "rtl" : "ltr";
  }

  const value = { language, languages, setLanguage: changeLanguage, t: translations[language] };
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n doit être utilisé dans I18nProvider");
  return context;
}
