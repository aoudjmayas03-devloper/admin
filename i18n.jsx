import { createContext, useCallback, useContext, useEffect, useState } from "react";

export const LANGS = ["ar", "fr", "en"];

const D = {
  ar: {
    title: "لوحة إدارة GreenLens DZ", login: "دخول", logout: "خروج", email: "البريد الإلكتروني", password: "كلمة المرور",
    twofa_code: "رمز التطبيق (6 أرقام)", twofa_recovery: "أو رمز استرداد", twofa_required: "التحقق بخطوتين إلزامي للإدارة. فعّله للمتابعة.",
    twofa_secret: "أضف هذا المفتاح إلى تطبيق المصادقة ثم أدخل الرمز:", twofa_start: "بدء التفعيل", twofa_enable: "تفعيل", twofa_recovery_codes: "احفظ رموز الاسترداد (تظهر مرة واحدة):", twofa_continue: "متابعة",
    no_access: "هذا الحساب لا يملك صلاحية الإدارة.",
    nav_dashboard: "الرئيسية", nav_plants: "النباتات", nav_sources: "المصادر", nav_reports: "البلاغات", nav_ai: "أداء AI", nav_users: "الحسابات", nav_audit: "سجل التدقيق",
    users_total: "المستخدمون", users_7d: "جدد (7 أيام)", ident_total: "عمليات التعرف", ident_24h: "عمليات التعرف (24 ساعة)", open_reports: "بلاغات مفتوحة", plants_by_status: "النباتات حسب الحالة",
    status_draft: "مسودة", status_in_review: "قيد المراجعة", status_published: "منشور", all: "الكل",
    new_plant: "نبات جديد", sci_name: "الاسم العلمي", family: "الفصيلة", habit: "الشكل", origin: "الأصل", habitat: "الموطن", flowering: "أشهر الإزهار", save: "حفظ", create: "إنشاء", add: "إضافة", delete: "حذف", search: "بحث",
    translations: "الأسماء والترجمات", lang: "اللغة", name: "الاسم", description: "الوصف", region: "المنطقة", primary: "اسم أساسي", source: "المصدر",
    sources: "المصادر", link_source: "ربط مصدر", info_type: "نوع المعلومة", unlink: "فك الربط", verified: "موثّق", unverified: "غير موثّق", verify: "توثيق",
    images: "الصور", url: "الرابط (https)", rights_holder: "صاحب الحقوق", license: "الترخيص", attribution: "الإسناد", approve: "اعتماد", pending: "قيد الاعتماد", approved: "معتمدة",
    distribution: "التوزيع الجغرافي", latitude: "خط العرض", longitude: "خط الطول", precision: "الدقة (م)", year: "السنة",
    workflow: "المراجعة والنشر", submit_review: "إرسال للمراجعة", publish: "نشر", unpublish: "إلغاء النشر", blockers: "ما يمنع النشر:", ready: "جاهز للنشر بعد المراجعة.",
    b_must_be_in_review: "يجب أن تكون الحالة قيد المراجعة", b_missing_family: "الفصيلة ناقصة", b_origin_status_unknown: "حالة الأصل غير محددة", b_missing_name_ar: "الاسم العربي ناقص",
    b_missing_name_fr: "الاسم الفرنسي ناقص", b_missing_name_en: "الاسم الإنجليزي ناقص", b_no_verified_source_with_license: "لا يوجد مصدر موثّق بترخيص",
    new_source: "مصدر جديد", publisher: "الناشر", notes: "ملاحظات", title_f: "العنوان",
    kind: "النوع", note: "ملاحظة", suggested: "الاسم المقترح", set_status: "تغيير الحالة", rs_open: "مفتوح", rs_accepted: "مقبول", rs_rejected: "مرفوض", rs_resolved: "معالج",
    ai_jobs: "العمليات حسب الحالة", ai_errors: "الأخطاء حسب الرمز", ai_avg: "متوسط زمن التحليل (مللي ثانية)", ai_low: "نتائج ضعيفة الثقة = الحالة «uncertain»",
    role: "الدور", status: "الحالة", suspend: "تعليق", activate: "تفعيل الحساب", two_factor: "2FA", created: "التاريخ",
    audit_who: "المسؤول", audit_action: "العملية", audit_item: "العنصر", audit_result: "النتيجة", more: "المزيد",
    origin_native: "أصلي", origin_endemic: "متوطّن", origin_introduced: "مُدخَل", origin_naturalized: "متأقلم", origin_cultivated: "مزروع", origin_unknown: "غير محدد",
    habit_tree: "شجرة", habit_shrub: "شجيرة", habit_herb: "عشبة", habit_grass: "نجيل", habit_climber: "متسلّق", habit_succulent: "عصاريّ", habit_aquatic: "مائي", habit_other: "آخر",
    saved: "تم الحفظ.", empty: "لا يوجد شيء بعد.",
    err_invalid_credentials: "البريد أو كلمة المرور غير صحيحة.", err_account_temporarily_locked: "الحساب مقيّد مؤقتًا بعد محاولات فاشلة.", err_rate_limited: "طلبات كثيرة. انتظر قليلًا.",
    err_invalid_code: "الرمز غير صحيح.", err_invalid_challenge: "انتهت خطوة التحقق. سجّل الدخول من جديد.", err_too_many_attempts: "استُنفدت المحاولات. سجّل الدخول من جديد.",
    err_forbidden: "لا تملك الصلاحية لهذه العملية.", err_mfa_required: "يلزم تفعيل التحقق بخطوتين.", err_publish_blocked: "لا يمكن النشر بعد: راجع قائمة الموانع.",
    err_plant_exists: "هذا الاسم العلمي موجود مسبقًا.", err_source_license_required: "لا يمكن توثيق مصدر دون ترخيص.", err_cannot_modify_self: "لا يمكنك تعديل حسابك.",
    err_not_found: "غير موجود.", err_network: "تعذّر الاتصال بالخادم.", err_invalid_input: "تحقق من المدخلات.", err_unauthorized: "سجّل الدخول أولًا.", err_generic: "حدث خطأ. حاول مجددًا.",
  },
  fr: {
    title: "Administration GreenLens DZ", login: "Connexion", logout: "Déconnexion", email: "E-mail", password: "Mot de passe",
    twofa_code: "Code de l'application (6 chiffres)", twofa_recovery: "ou code de récupération", twofa_required: "La double vérification est obligatoire pour l'administration. Activez-la pour continuer.",
    twofa_secret: "Ajoutez cette clé à votre application d'authentification puis saisissez le code :", twofa_start: "Commencer l'activation", twofa_enable: "Activer", twofa_recovery_codes: "Conservez ces codes de récupération (affichés une seule fois) :", twofa_continue: "Continuer",
    no_access: "Ce compte n'a pas accès à l'administration.",
    nav_dashboard: "Tableau de bord", nav_plants: "Plantes", nav_sources: "Sources", nav_reports: "Signalements", nav_ai: "Performance IA", nav_users: "Comptes", nav_audit: "Journal d'audit",
    users_total: "Utilisateurs", users_7d: "Nouveaux (7 jours)", ident_total: "Identifications", ident_24h: "Identifications (24 h)", open_reports: "Signalements ouverts", plants_by_status: "Plantes par statut",
    status_draft: "Brouillon", status_in_review: "En relecture", status_published: "Publiée", all: "Toutes",
    new_plant: "Nouvelle plante", sci_name: "Nom scientifique", family: "Famille", habit: "Port", origin: "Origine", habitat: "Habitat", flowering: "Mois de floraison", save: "Enregistrer", create: "Créer", add: "Ajouter", delete: "Supprimer", search: "Rechercher",
    translations: "Noms et traductions", lang: "Langue", name: "Nom", description: "Description", region: "Région", primary: "Nom principal", source: "Source",
    sources: "Sources", link_source: "Lier une source", info_type: "Type d'information", unlink: "Délier", verified: "Vérifiée", unverified: "Non vérifiée", verify: "Vérifier",
    images: "Images", url: "Lien (https)", rights_holder: "Titulaire des droits", license: "Licence", attribution: "Attribution", approve: "Approuver", pending: "En attente", approved: "Approuvée",
    distribution: "Répartition", latitude: "Latitude", longitude: "Longitude", precision: "Précision (m)", year: "Année",
    workflow: "Relecture et publication", submit_review: "Envoyer en relecture", publish: "Publier", unpublish: "Dépublier", blockers: "Ce qui bloque la publication :", ready: "Prête pour publication après relecture.",
    b_must_be_in_review: "Le statut doit être « en relecture »", b_missing_family: "Famille manquante", b_origin_status_unknown: "Statut d'origine non précisé", b_missing_name_ar: "Nom arabe manquant",
    b_missing_name_fr: "Nom français manquant", b_missing_name_en: "Nom anglais manquant", b_no_verified_source_with_license: "Aucune source vérifiée avec licence",
    new_source: "Nouvelle source", publisher: "Éditeur", notes: "Notes", title_f: "Titre",
    kind: "Type", note: "Remarque", suggested: "Nom proposé", set_status: "Changer le statut", rs_open: "Ouvert", rs_accepted: "Accepté", rs_rejected: "Rejeté", rs_resolved: "Traité",
    ai_jobs: "Opérations par statut", ai_errors: "Erreurs par code", ai_avg: "Durée moyenne d'analyse (ms)", ai_low: "Résultats à faible confiance = statut « uncertain »",
    role: "Rôle", status: "Statut", suspend: "Suspendre", activate: "Réactiver", two_factor: "2FA", created: "Date",
    audit_who: "Responsable", audit_action: "Opération", audit_item: "Élément", audit_result: "Résultat", more: "Plus",
    origin_native: "Indigène", origin_endemic: "Endémique", origin_introduced: "Introduite", origin_naturalized: "Naturalisée", origin_cultivated: "Cultivée", origin_unknown: "Non précisé",
    habit_tree: "Arbre", habit_shrub: "Arbuste", habit_herb: "Herbe", habit_grass: "Graminée", habit_climber: "Grimpante", habit_succulent: "Succulente", habit_aquatic: "Aquatique", habit_other: "Autre",
    saved: "Enregistré.", empty: "Rien pour l'instant.",
    err_invalid_credentials: "E-mail ou mot de passe incorrect.", err_account_temporarily_locked: "Compte temporairement restreint après des échecs.", err_rate_limited: "Trop de requêtes. Patientez.",
    err_invalid_code: "Code incorrect.", err_invalid_challenge: "Étape de vérification expirée. Reconnectez-vous.", err_too_many_attempts: "Tentatives épuisées. Reconnectez-vous.",
    err_forbidden: "Vous n'avez pas le droit d'effectuer cette opération.", err_mfa_required: "La double vérification doit être activée.", err_publish_blocked: "Publication impossible : voir la liste des blocages.",
    err_plant_exists: "Ce nom scientifique existe déjà.", err_source_license_required: "Impossible de vérifier une source sans licence.", err_cannot_modify_self: "Vous ne pouvez pas modifier votre propre compte.",
    err_not_found: "Introuvable.", err_network: "Impossible de joindre le serveur.", err_invalid_input: "Vérifiez les champs.", err_unauthorized: "Connectez-vous d'abord.", err_generic: "Une erreur est survenue. Réessayez.",
  },
  en: {
    title: "GreenLens DZ Admin", login: "Sign in", logout: "Sign out", email: "Email", password: "Password",
    twofa_code: "App code (6 digits)", twofa_recovery: "or recovery code", twofa_required: "Two-step verification is mandatory for administration. Turn it on to continue.",
    twofa_secret: "Add this key to your authenticator app, then enter the code:", twofa_start: "Start setup", twofa_enable: "Turn on", twofa_recovery_codes: "Save these recovery codes (shown once):", twofa_continue: "Continue",
    no_access: "This account has no administration access.",
    nav_dashboard: "Dashboard", nav_plants: "Plants", nav_sources: "Sources", nav_reports: "Reports", nav_ai: "AI performance", nav_users: "Accounts", nav_audit: "Audit log",
    users_total: "Users", users_7d: "New (7 days)", ident_total: "Identifications", ident_24h: "Identifications (24h)", open_reports: "Open reports", plants_by_status: "Plants by status",
    status_draft: "Draft", status_in_review: "In review", status_published: "Published", all: "All",
    new_plant: "New plant", sci_name: "Scientific name", family: "Family", habit: "Habit", origin: "Origin", habitat: "Habitat", flowering: "Flowering months", save: "Save", create: "Create", add: "Add", delete: "Delete", search: "Search",
    translations: "Names and translations", lang: "Language", name: "Name", description: "Description", region: "Region", primary: "Primary name", source: "Source",
    sources: "Sources", link_source: "Link a source", info_type: "Information type", unlink: "Unlink", verified: "Verified", unverified: "Unverified", verify: "Verify",
    images: "Images", url: "Link (https)", rights_holder: "Rights holder", license: "License", attribution: "Attribution", approve: "Approve", pending: "Pending", approved: "Approved",
    distribution: "Distribution", latitude: "Latitude", longitude: "Longitude", precision: "Precision (m)", year: "Year",
    workflow: "Review and publication", submit_review: "Submit for review", publish: "Publish", unpublish: "Unpublish", blockers: "What blocks publication:", ready: "Ready to publish after review.",
    b_must_be_in_review: "Status must be “in review”", b_missing_family: "Family missing", b_origin_status_unknown: "Origin status not specified", b_missing_name_ar: "Arabic name missing",
    b_missing_name_fr: "French name missing", b_missing_name_en: "English name missing", b_no_verified_source_with_license: "No verified source with a license",
    new_source: "New source", publisher: "Publisher", notes: "Notes", title_f: "Title",
    kind: "Type", note: "Note", suggested: "Suggested name", set_status: "Change status", rs_open: "Open", rs_accepted: "Accepted", rs_rejected: "Rejected", rs_resolved: "Resolved",
    ai_jobs: "Jobs by status", ai_errors: "Errors by code", ai_avg: "Average analysis time (ms)", ai_low: "Low-confidence results = “uncertain” status",
    role: "Role", status: "Status", suspend: "Suspend", activate: "Reactivate", two_factor: "2FA", created: "Date",
    audit_who: "Admin", audit_action: "Operation", audit_item: "Item", audit_result: "Result", more: "More",
    origin_native: "Native", origin_endemic: "Endemic", origin_introduced: "Introduced", origin_naturalized: "Naturalized", origin_cultivated: "Cultivated", origin_unknown: "Unspecified",
    habit_tree: "Tree", habit_shrub: "Shrub", habit_herb: "Herb", habit_grass: "Grass", habit_climber: "Climber", habit_succulent: "Succulent", habit_aquatic: "Aquatic", habit_other: "Other",
    saved: "Saved.", empty: "Nothing yet.",
    err_invalid_credentials: "Incorrect email or password.", err_account_temporarily_locked: "Account temporarily restricted after failed attempts.", err_rate_limited: "Too many requests. Wait a moment.",
    err_invalid_code: "Wrong code.", err_invalid_challenge: "Verification step expired. Sign in again.", err_too_many_attempts: "No attempts left. Sign in again.",
    err_forbidden: "You are not allowed to do this.", err_mfa_required: "Two-step verification must be turned on.", err_publish_blocked: "Cannot publish yet: see the blockers list.",
    err_plant_exists: "This scientific name already exists.", err_source_license_required: "A source without a license cannot be verified.", err_cannot_modify_self: "You cannot modify your own account.",
    err_not_found: "Not found.", err_network: "Cannot reach the server.", err_invalid_input: "Check the fields.", err_unauthorized: "Sign in first.", err_generic: "Something went wrong. Retry.",
  },
};

const Ctx = createContext(null);
export const useI18n = () => useContext(Ctx);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const s = localStorage.getItem("gl_admin_lang");
    return LANGS.includes(s) ? s : "ar";
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("gl_admin_lang", lang);
  }, [lang]);
  const t = useCallback((k) => D[lang][k] ?? D.en[k] ?? k, [lang]);
  const et = useCallback((e) => { const k = `err_${e?.code}`; return D[lang][k] || D.en[k] ? t(k) : t("err_generic"); }, [lang, t]);
  return <Ctx.Provider value={{ lang, setLang, t, et }}>{children}</Ctx.Provider>;
}
