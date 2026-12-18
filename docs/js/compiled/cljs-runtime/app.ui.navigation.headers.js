goog.provide('app.ui.navigation.headers');
/**
 * Displays RU · KK language switcher. Interactive when :on-change is provided.
 */
app.ui.navigation.headers.language_switcher = (function app$ui$navigation$headers$language_switcher(p__20060){
var map__20061 = p__20060;
var map__20061__$1 = cljs.core.__destructure_map(map__20061);
var language = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20061__$1,new cljs.core.Keyword(null,"language","language",-1591107564),new cljs.core.Keyword(null,"ru","ru",-1755311210));
var on_change = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20061__$1,new cljs.core.Keyword(null,"on-change","on-change",-732046149));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20061__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
if(cljs.core.truth_(on_change)){
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["inline-flex items-center border border-line rounded text-caption text-ink-muted overflow-hidden",class$], 0)),new cljs.core.Keyword(null,"role","role",-736691072),"group",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C \u044F\u0437\u044B\u043A\u0430"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return (on_change.cljs$core$IFn$_invoke$arity$1 ? on_change.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"ru","ru",-1755311210)) : on_change.call(null,new cljs.core.Keyword(null,"ru","ru",-1755311210)));
}),new cljs.core.Keyword(null,"aria-pressed","aria-pressed",-1749058631),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(language,new cljs.core.Keyword(null,"ru","ru",-1755311210)),new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["px-2 py-0.5 transition-colors",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(language,new cljs.core.Keyword(null,"ru","ru",-1755311210)))?"bg-accent-soft text-accent font-semibold":null)], 0))], null),"RU"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-line",new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),"\u00B7"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return (on_change.cljs$core$IFn$_invoke$arity$1 ? on_change.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"kk","kk",685757868)) : on_change.call(null,new cljs.core.Keyword(null,"kk","kk",685757868)));
}),new cljs.core.Keyword(null,"aria-pressed","aria-pressed",-1749058631),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(language,new cljs.core.Keyword(null,"kk","kk",685757868)),new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["px-2 py-0.5 transition-colors",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(language,new cljs.core.Keyword(null,"kk","kk",685757868)))?"bg-accent-soft text-accent font-semibold":null)], 0))], null),"KK"], null)], null);
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["text-caption border border-line rounded px-2 py-0.5 text-ink-muted select-none",class$], 0)),new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C \u044F\u0437\u044B\u043A\u0430"], null),"RU \u00B7 KK"], null);
}
});
/**
 * Top navigation bar for public guest pages.
 * Options:
 * - :logo-label        (string, default "Логотип")
 * - :on-logo-click     (fn [], optional)
 * - :language          (:ru | :kk, default :ru)
 * - :on-language-change (fn [lang], optional)
 * - :show-post-ad?     (boolean, default true; shown on md+)
 * - :on-post-ad        (fn [], optional)
 * - :authenticated?    (boolean, default false)
 * - :auth-label        (string, default "Войти" or "Кабинет" when authenticated?)
 * - :on-auth-click     (fn [], optional)
 * - :back-label        (string, optional; replaces logo with back button on detail screens)
 * - :on-back           (fn [], optional)
 */
app.ui.navigation.headers.guest_header = (function app$ui$navigation$headers$guest_header(p__20086){
var map__20088 = p__20086;
var map__20088__$1 = cljs.core.__destructure_map(map__20088);
var on_auth_click = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20088__$1,new cljs.core.Keyword(null,"on-auth-click","on-auth-click",-1320622535));
var auth_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20088__$1,new cljs.core.Keyword(null,"auth-label","auth-label",-863698500));
var on_language_change = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20088__$1,new cljs.core.Keyword(null,"on-language-change","on-language-change",1022676604));
var post_ad_label = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20088__$1,new cljs.core.Keyword(null,"post-ad-label","post-ad-label",2007376064),"\u0420\u0430\u0437\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435");
var on_post_ad = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20088__$1,new cljs.core.Keyword(null,"on-post-ad","on-post-ad",2034851713));
var back_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20088__$1,new cljs.core.Keyword(null,"back-label","back-label",814976837));
var on_logo_click = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20088__$1,new cljs.core.Keyword(null,"on-logo-click","on-logo-click",574157478));
var show_post_ad_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20088__$1,new cljs.core.Keyword(null,"show-post-ad?","show-post-ad?",953849642),true);
var on_back = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20088__$1,new cljs.core.Keyword(null,"on-back","on-back",1678532171));
var logo_label = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20088__$1,new cljs.core.Keyword(null,"logo-label","logo-label",-474633810),"\u041B\u043E\u0433\u043E\u0442\u0438\u043F");
var language = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20088__$1,new cljs.core.Keyword(null,"language","language",-1591107564),new cljs.core.Keyword(null,"ru","ru",-1755311210));
var authenticated_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20088__$1,new cljs.core.Keyword(null,"authenticated?","authenticated?",-1988130123),false);
var resolved_auth_label = (function (){var or__5002__auto__ = auth_label;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core.truth_(authenticated_QMARK_)){
return "\u041A\u0430\u0431\u0438\u043D\u0435\u0442";
} else {
return "\u0412\u043E\u0439\u0442\u0438";
}
}
})();
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"header","header",119441134),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border-b border-line-soft"], null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"guest","guest",692663006).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.containers),new cljs.core.Keyword(null,"page-x","page-x",-1810692119).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.spacing),"py-2.5 flex items-center gap-2 md:gap-3"], 0))], null),(((!(clojure.string.blank_QMARK_(back_label))))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"ghost","ghost",-1531157576),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),(on_back == null),new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_back], null),back_label], null):(cljs.core.truth_(on_logo_click)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_logo_click,new cljs.core.Keyword(null,"class","class",-2030961996),"font-bold text-ink-muted border border-dashed border-line px-2 py-0.5 rounded hover:text-ink"], null),logo_label], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-bold text-ink-muted border border-dashed border-line px-2 py-0.5 rounded select-none"], null),logo_label], null))),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1"], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.navigation.headers.language_switcher,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"language","language",-1591107564),language,new cljs.core.Keyword(null,"on-change","on-change",-732046149),on_language_change], null)], null),(cljs.core.truth_(show_post_ad_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),(on_post_ad == null),new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_post_ad,new cljs.core.Keyword(null,"class","class",-2030961996),"hidden md:inline-flex"], null),post_ad_label], null):null),((clojure.string.blank_QMARK_(back_label))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),(on_auth_click == null),new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_auth_click], null),resolved_auth_label], null):null)], null)], null);
});
/**
 * Navigation header for the authenticated massage therapist cabinet.
 * Includes title (or back button), unread notification counter, and menu toggle.
 * Options:
 * - :title                 (string, default "Мои объявления")
 * - :back-label            (string, optional)
 * - :on-back               (fn [], optional)
 * - :unread-notifications  (int, default 0)
 * - :on-notifications      (fn [], optional)
 * - :menu-open?            (boolean, default false)
 * - :on-toggle-menu        (fn [], optional)
 * - :menu-items            (seq of {:id kw :label string :active? boolean :on-click fn})
 */
app.ui.navigation.headers.therapist_header = (function app$ui$navigation$headers$therapist_header(p__20137){
var map__20139 = p__20137;
var map__20139__$1 = cljs.core.__destructure_map(map__20139);
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20139__$1,new cljs.core.Keyword(null,"title","title",636505583),"\u041C\u043E\u0438 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F");
var back_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20139__$1,new cljs.core.Keyword(null,"back-label","back-label",814976837));
var on_back = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20139__$1,new cljs.core.Keyword(null,"on-back","on-back",1678532171));
var unread_notifications = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20139__$1,new cljs.core.Keyword(null,"unread-notifications","unread-notifications",560844173),(0));
var on_notifications = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20139__$1,new cljs.core.Keyword(null,"on-notifications","on-notifications",-473498659));
var menu_open_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20139__$1,new cljs.core.Keyword(null,"menu-open?","menu-open?",-1909849203),false);
var on_toggle_menu = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20139__$1,new cljs.core.Keyword(null,"on-toggle-menu","on-toggle-menu",1405194341));
var menu_items = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20139__$1,new cljs.core.Keyword(null,"menu-items","menu-items",-1870634357),cljs.core.PersistentVector.EMPTY);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"header","header",119441134),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border-b border-line-soft"], null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"cabinet","cabinet",245597793).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.containers),new cljs.core.Keyword(null,"page-x","page-x",-1810692119).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.spacing),"py-2.5 flex items-center gap-2 md:gap-3"], 0))], null),((clojure.string.blank_QMARK_(back_label))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"ghost","ghost",-1531157576),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),(on_back == null),new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_back], null),back_label], null)),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-bold text-body md:text-section-title text-ink truncate"], null),title], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1"], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),(((unread_notifications > (0)))?["\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F, \u043D\u0435\u043F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043D\u044B\u0445: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(unread_notifications)].join(''):"\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F"),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(on_notifications == null),new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_notifications,new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["inline-flex items-center gap-1 px-2 py-1 rounded-md text-body text-ink hover:bg-surface-fill",(((on_notifications == null))?"cursor-default":null)], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),"\uD83D\uDD14"], null),(((unread_notifications > (0)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-testid","data-testid",102116723),"notification-counter",new cljs.core.Keyword(null,"class","class",-2030961996),"inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1 rounded-full bg-accent text-white text-[11px] font-semibold"], null),unread_notifications], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"\u041C\u0435\u043D\u044E \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",new cljs.core.Keyword(null,"aria-expanded","aria-expanded",-1360942393),cljs.core.boolean$(menu_open_QMARK_),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),(on_toggle_menu == null),new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_toggle_menu,new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["inline-flex items-center justify-center px-2 py-1 rounded-md border border-line text-body text-ink hover:bg-surface-fill",(((on_toggle_menu == null))?"cursor-default":null)], 0))], null),"\u2630"], null)], null),(cljs.core.truth_((function (){var and__5000__auto__ = menu_open_QMARK_;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.seq(menu_items);
} else {
return and__5000__auto__;
}
})())?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"nav","nav",719540477),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"cabinet","cabinet",245597793).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.containers),new cljs.core.Keyword(null,"page-x","page-x",-1810692119).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.spacing),"pb-3 pt-1 border-t border-line-soft flex flex-wrap gap-2"], 0))], null),(function (){var iter__5480__auto__ = (function app$ui$navigation$headers$therapist_header_$_iter__20154(s__20155){
return (new cljs.core.LazySeq(null,(function (){
var s__20155__$1 = s__20155;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20155__$1);
if(temp__5823__auto__){
var s__20155__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20155__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20155__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20157 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20156 = (0);
while(true){
if((i__20156 < size__5479__auto__)){
var map__20161 = cljs.core._nth(c__5478__auto__,i__20156);
var map__20161__$1 = cljs.core.__destructure_map(map__20161);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20161__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20161__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var active_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20161__$1,new cljs.core.Keyword(null,"active?","active?",459499776));
var on_click = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20161__$1,new cljs.core.Keyword(null,"on-click","on-click",1632826543));
cljs.core.chunk_append(b__20157,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_click,new cljs.core.Keyword(null,"aria-current","aria-current",1889851611),(cljs.core.truth_(active_QMARK_)?"page":null),new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["px-2.5 py-1 rounded-md text-caption font-medium transition-colors",(cljs.core.truth_(active_QMARK_)?"bg-accent-soft text-accent":"text-ink hover:bg-surface-fill")], 0))], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)));

var G__20229 = (i__20156 + (1));
i__20156 = G__20229;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20157),app$ui$navigation$headers$therapist_header_$_iter__20154(cljs.core.chunk_rest(s__20155__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20157),null);
}
} else {
var map__20164 = cljs.core.first(s__20155__$2);
var map__20164__$1 = cljs.core.__destructure_map(map__20164);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20164__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20164__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var active_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20164__$1,new cljs.core.Keyword(null,"active?","active?",459499776));
var on_click = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20164__$1,new cljs.core.Keyword(null,"on-click","on-click",1632826543));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_click,new cljs.core.Keyword(null,"aria-current","aria-current",1889851611),(cljs.core.truth_(active_QMARK_)?"page":null),new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["px-2.5 py-1 rounded-md text-caption font-medium transition-colors",(cljs.core.truth_(active_QMARK_)?"bg-accent-soft text-accent":"text-ink hover:bg-surface-fill")], 0))], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)),app$ui$navigation$headers$therapist_header_$_iter__20154(cljs.core.rest(s__20155__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(menu_items);
})()], null):null)], null);
});
/**
 * Navigation header for the isolated /staff moderation and administration panels.
 * Options:
 * - :panel-title   (string, e.g. "Модерация" or "Администрирование")
 * - :nav-items     (seq of {:id kw :label string :active? boolean :on-click fn})
 * - :meta-text     (string, optional, e.g. "Правила: версия 1")
 * - :staff-name    (string, optional, e.g. "Модератор А.")
 * - :switch-label  (string, optional, e.g. "Администрирование" for dual-role staff)
 * - :on-switch     (fn [], optional)
 * - :on-logout     (fn [], optional)
 */
app.ui.navigation.headers.staff_header = (function app$ui$navigation$headers$staff_header(p__20171){
var map__20172 = p__20171;
var map__20172__$1 = cljs.core.__destructure_map(map__20172);
var panel_title = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20172__$1,new cljs.core.Keyword(null,"panel-title","panel-title",-936837195),"\u041C\u043E\u0434\u0435\u0440\u0430\u0446\u0438\u044F");
var nav_items = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20172__$1,new cljs.core.Keyword(null,"nav-items","nav-items",1888876708),cljs.core.PersistentVector.EMPTY);
var meta_text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20172__$1,new cljs.core.Keyword(null,"meta-text","meta-text",-1707028486));
var staff_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20172__$1,new cljs.core.Keyword(null,"staff-name","staff-name",770857900));
var switch_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20172__$1,new cljs.core.Keyword(null,"switch-label","switch-label",-1176201281));
var on_switch = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20172__$1,new cljs.core.Keyword(null,"on-switch","on-switch",-2005657066));
var on_logout = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20172__$1,new cljs.core.Keyword(null,"on-logout","on-logout",814324930));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"header","header",119441134),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border-b border-line-soft"], null),new cljs.core.PersistentVector(null, 9, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"staff","staff",-921597568).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.containers),new cljs.core.Keyword(null,"page-x","page-x",-1810692119).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.spacing),"py-2.5 flex flex-wrap items-center gap-x-4 gap-y-2"], 0))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-bold text-body text-ink"], null),panel_title], null),((cljs.core.seq(nav_items))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"nav","nav",719540477),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"\u0420\u0430\u0437\u0434\u0435\u043B\u044B \u043F\u0430\u043D\u0435\u043B\u0438 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u043E\u0432",new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-3"], null),(function (){var iter__5480__auto__ = (function app$ui$navigation$headers$staff_header_$_iter__20177(s__20178){
return (new cljs.core.LazySeq(null,(function (){
var s__20178__$1 = s__20178;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20178__$1);
if(temp__5823__auto__){
var s__20178__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20178__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20178__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20180 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20179 = (0);
while(true){
if((i__20179 < size__5479__auto__)){
var map__20183 = cljs.core._nth(c__5478__auto__,i__20179);
var map__20183__$1 = cljs.core.__destructure_map(map__20183);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20183__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20183__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var active_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20183__$1,new cljs.core.Keyword(null,"active?","active?",459499776));
var on_click = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20183__$1,new cljs.core.Keyword(null,"on-click","on-click",1632826543));
cljs.core.chunk_append(b__20180,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_click,new cljs.core.Keyword(null,"aria-current","aria-current",1889851611),(cljs.core.truth_(active_QMARK_)?"page":null),new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["text-body transition-colors",(cljs.core.truth_(active_QMARK_)?"text-ink font-semibold":"text-ink-muted hover:text-ink")], 0))], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)));

var G__20237 = (i__20179 + (1));
i__20179 = G__20237;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20180),app$ui$navigation$headers$staff_header_$_iter__20177(cljs.core.chunk_rest(s__20178__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20180),null);
}
} else {
var map__20188 = cljs.core.first(s__20178__$2);
var map__20188__$1 = cljs.core.__destructure_map(map__20188);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20188__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20188__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var active_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20188__$1,new cljs.core.Keyword(null,"active?","active?",459499776));
var on_click = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20188__$1,new cljs.core.Keyword(null,"on-click","on-click",1632826543));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_click,new cljs.core.Keyword(null,"aria-current","aria-current",1889851611),(cljs.core.truth_(active_QMARK_)?"page":null),new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["text-body transition-colors",(cljs.core.truth_(active_QMARK_)?"text-ink font-semibold":"text-ink-muted hover:text-ink")], 0))], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)),app$ui$navigation$headers$staff_header_$_iter__20177(cljs.core.rest(s__20178__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(nav_items);
})()], null):null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1"], null)], null),((clojure.string.blank_QMARK_(meta_text))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),meta_text], null)),((clojure.string.blank_QMARK_(switch_label))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"ghost","ghost",-1531157576),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),(on_switch == null),new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_switch], null),switch_label], null)),((clojure.string.blank_QMARK_(staff_name))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink font-medium"], null),staff_name], null)),(cljs.core.truth_(on_logout)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_logout], null),"\u0412\u044B\u0439\u0442\u0438"], null):null)], null)], null);
});

//# sourceMappingURL=app.ui.navigation.headers.js.map
