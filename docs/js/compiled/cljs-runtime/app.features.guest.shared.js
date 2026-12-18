goog.provide('app.features.guest.shared');
app.features.guest.shared.i18n = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ru","ru",-1755311210),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"cabinet","cabinet",245597793),new cljs.core.Keyword(null,"support-email","support-email",1631597956),new cljs.core.Keyword(null,"post-ad","post-ad",2039564164),new cljs.core.Keyword(null,"logo","logo",1237980263),new cljs.core.Keyword(null,"offer","offer",-124575128),new cljs.core.Keyword(null,"support","support",1392531368),new cljs.core.Keyword(null,"privacy","privacy",555299625),new cljs.core.Keyword(null,"support-body","support-body",-1249011251),new cljs.core.Keyword(null,"close","close",1835149582),new cljs.core.Keyword(null,"rules","rules",1198912366),new cljs.core.Keyword(null,"login","login",55217519),new cljs.core.Keyword(null,"owner-note","owner-note",-1481597520),new cljs.core.Keyword(null,"support-title","support-title",291211120),new cljs.core.Keyword(null,"back","back",-417520012),new cljs.core.Keyword(null,"faq","faq",650618613)],["\u041A\u0430\u0431\u0438\u043D\u0435\u0442","support@masofist.kz","\u0420\u0430\u0437\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435","\u041B\u043E\u0433\u043E\u0442\u0438\u043F","\u041E\u0444\u0435\u0440\u0442\u0430","\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430","\u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0430 \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438","\u0415\u0441\u043B\u0438 \u0443 \u0432\u0430\u0441 \u0432\u043E\u0437\u043D\u0438\u043A\u043B\u0438 \u0432\u043E\u043F\u0440\u043E\u0441\u044B \u043F\u043E \u0440\u0430\u0431\u043E\u0442\u0435 \u0441\u0435\u0440\u0432\u0438\u0441\u0430 \u0438\u043B\u0438 \u0432\u044B \u0445\u043E\u0442\u0438\u0442\u0435 \u0441\u043E\u043E\u0431\u0449\u0438\u0442\u044C \u043E \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0435, \u043D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u043D\u0430\u043C:","\u0417\u0430\u043A\u0440\u044B\u0442\u044C","\u041F\u0440\u0430\u0432\u0438\u043B\u0430 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u044F","\u0412\u043E\u0439\u0442\u0438","\u0421\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u043E \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0435 \u0441\u0430\u0439\u0442\u0430","\u0421\u043B\u0443\u0436\u0431\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438","\u2190 \u041D\u0430\u0437\u0430\u0434","\u0412\u043E\u043F\u0440\u043E\u0441\u044B \u0438 \u043E\u0442\u0432\u0435\u0442\u044B"]),new cljs.core.Keyword(null,"kk","kk",685757868),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"cabinet","cabinet",245597793),new cljs.core.Keyword(null,"support-email","support-email",1631597956),new cljs.core.Keyword(null,"post-ad","post-ad",2039564164),new cljs.core.Keyword(null,"logo","logo",1237980263),new cljs.core.Keyword(null,"offer","offer",-124575128),new cljs.core.Keyword(null,"support","support",1392531368),new cljs.core.Keyword(null,"privacy","privacy",555299625),new cljs.core.Keyword(null,"support-body","support-body",-1249011251),new cljs.core.Keyword(null,"close","close",1835149582),new cljs.core.Keyword(null,"rules","rules",1198912366),new cljs.core.Keyword(null,"login","login",55217519),new cljs.core.Keyword(null,"owner-note","owner-note",-1481597520),new cljs.core.Keyword(null,"support-title","support-title",291211120),new cljs.core.Keyword(null,"back","back",-417520012),new cljs.core.Keyword(null,"faq","faq",650618613)],["\u041A\u0430\u0431\u0438\u043D\u0435\u0442","support@masofist.kz","\u0425\u0430\u0431\u0430\u0440\u043B\u0430\u043D\u0434\u044B\u0440\u0443 \u0431\u0435\u0440\u0443","\u041B\u043E\u0433\u043E\u0442\u0438\u043F","\u041E\u0444\u0435\u0440\u0442\u0430","\u049A\u043E\u043B\u0434\u0430\u0443","\u049A\u04B1\u043F\u0438\u044F\u043B\u044B\u043B\u044B\u049B \u0441\u0430\u044F\u0441\u0430\u0442\u044B","\u0421\u0435\u0440\u0432\u0438\u0441 \u0436\u04B1\u043C\u044B\u0441\u044B \u0431\u043E\u0439\u044B\u043D\u0448\u0430 \u0441\u04B1\u0440\u0430\u049B\u0442\u0430\u0440\u044B\u04A3\u044B\u0437 \u0431\u043E\u043B\u0441\u0430 \u043D\u0435\u043C\u0435\u0441\u0435 \u043C\u04D9\u0441\u0435\u043B\u0435 \u0442\u0443\u0440\u0430\u043B\u044B \u0445\u0430\u0431\u0430\u0440\u043B\u0430\u0493\u044B\u04A3\u044B\u0437 \u043A\u0435\u043B\u0441\u0435, \u0431\u0456\u0437\u0433\u0435 \u0436\u0430\u0437\u044B\u04A3\u044B\u0437:","\u0416\u0430\u0431\u0443","\u041E\u0440\u043D\u0430\u043B\u0430\u0441\u0442\u044B\u0440\u0443 \u0435\u0440\u0435\u0436\u0435\u043B\u0435\u0440\u0456","\u041A\u0456\u0440\u0443","\u0421\u0430\u0439\u0442 \u0438\u0435\u0441\u0456 \u0442\u0443\u0440\u0430\u043B\u044B \u043C\u04D9\u043B\u0456\u043C\u0435\u0442","\u049A\u043E\u043B\u0434\u0430\u0443 \u049B\u044B\u0437\u043C\u0435\u0442\u0456","\u2190 \u0410\u0440\u0442\u049B\u0430","\u0421\u04B1\u0440\u0430\u049B\u0442\u0430\u0440 \u043C\u0435\u043D \u0436\u0430\u0443\u0430\u043F\u0442\u0430\u0440"])], null);
app.features.guest.shared.tr = (function app$features$guest$shared$tr(lang,k){
var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.features.guest.shared.i18n,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [lang,k], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var or__5002__auto____$1 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.features.guest.shared.i18n,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ru","ru",-1755311210),k], null));
if(cljs.core.truth_(or__5002__auto____$1)){
return or__5002__auto____$1;
} else {
return cljs.core.name(k);
}
}
});
app.features.guest.shared.switch_language_BANG_ = (function app$features$guest$shared$switch_language_BANG_(new_lang){
app.state.set_language_BANG_(new_lang);

var route = app.state.current_route();
var lang_str = cljs.core.name(new_lang);
var G__20276 = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(route);
var G__20276__$1 = (((G__20276 instanceof cljs.core.Keyword))?G__20276.fqn:null);
switch (G__20276__$1) {
case "guest/catalog":
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$2(["/",lang_str,"/astana"].join(''),new cljs.core.Keyword(null,"query","query",-1288509510).cljs$core$IFn$_invoke$arity$1(route));

break;
case "guest/faq":
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$3(["/",lang_str,"/faq"].join(''),null,new cljs.core.Keyword(null,"anchor","anchor",1549638489).cljs$core$IFn$_invoke$arity$1(route));

break;
case "guest/legal-doc":
var doc_type = cljs.core.name((function (){var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(route,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"doc-type","doc-type",1137629668)], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"rules","rules",1198912366);
}
})());
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/",lang_str,"/docs/",doc_type].join(''));

break;
default:
return null;

}
});
app.features.guest.shared.nav_link_handler = (function app$features$guest$shared$nav_link_handler(path){
return (function (e){
if(cljs.core.truth_(e)){
e.preventDefault();
} else {
}

return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(path);
});
});
app.features.guest.shared.support_modal = (function app$features$guest$shared$support_modal(lang){
var map__20281 = app.state.modal_state(new cljs.core.Keyword(null,"guest-support","guest-support",1001807239));
var map__20281__$1 = cljs.core.__destructure_map(map__20281);
var open_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20281__$1,new cljs.core.Keyword(null,"open?","open?",1238443125));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.modals.modal,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"open?","open?",1238443125),open_QMARK_,new cljs.core.Keyword(null,"title","title",636505583),app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"support-title","support-title",291211120)),new cljs.core.Keyword(null,"on-close","on-close",-761178394),(function (){
return app.state.close_modal_BANG_(new cljs.core.Keyword(null,"guest-support","guest-support",1001807239));
}),new cljs.core.Keyword(null,"footer","footer",1606445390),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.state.close_modal_BANG_(new cljs.core.Keyword(null,"guest-support","guest-support",1001807239));
})], null),app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"close","close",1835149582))], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-3 text-body text-ink"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"support-body","support-body",-1249011251))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"href","href",-793805698),["mailto:",cljs.core.str.cljs$core$IFn$_invoke$arity$1(app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"support-email","support-email",1631597956)))].join(''),new cljs.core.Keyword(null,"class","class",-2030961996),"text-accent font-medium underline underline-offset-2"], null),app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"support-email","support-email",1631597956))], null)], null)], null)], null);
});
/**
 * Wraps a guest screen in guest-layout with live navigation, language switcher, and support modal.
 */
app.features.guest.shared.guest_page_shell = (function app$features$guest$shared$guest_page_shell(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20313 = arguments.length;
var i__5727__auto___20314 = (0);
while(true){
if((i__5727__auto___20314 < len__5726__auto___20313)){
args__5732__auto__.push((arguments[i__5727__auto___20314]));

var G__20316 = (i__5727__auto___20314 + (1));
i__5727__auto___20314 = G__20316;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return app.features.guest.shared.guest_page_shell.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(app.features.guest.shared.guest_page_shell.cljs$core$IFn$_invoke$arity$variadic = (function (p__20293,children){
var map__20295 = p__20293;
var map__20295__$1 = cljs.core.__destructure_map(map__20295);
var back_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20295__$1,new cljs.core.Keyword(null,"back-label","back-label",814976837));
var on_back = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20295__$1,new cljs.core.Keyword(null,"on-back","on-back",1678532171));
var main_class = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20295__$1,new cljs.core.Keyword(null,"main-class","main-class",-1411699786));
var lang = app.state.current_language();
var lang_prefix = ["/",cljs.core.name(lang)].join('');
var auth_QMARK_ = app.state.therapist_authenticated_QMARK_();
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.layout.shells.guest_layout,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"main-class","main-class",-1411699786),main_class,new cljs.core.Keyword(null,"header-props","header-props",742830512),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"post-ad-label","post-ad-label",2007376064),new cljs.core.Keyword(null,"on-post-ad","on-post-ad",2034851713),new cljs.core.Keyword(null,"back-label","back-label",814976837),new cljs.core.Keyword(null,"on-logo-click","on-logo-click",574157478),new cljs.core.Keyword(null,"on-back","on-back",1678532171),new cljs.core.Keyword(null,"logo-label","logo-label",-474633810),new cljs.core.Keyword(null,"language","language",-1591107564),new cljs.core.Keyword(null,"authenticated?","authenticated?",-1988130123),new cljs.core.Keyword(null,"on-auth-click","on-auth-click",-1320622535),new cljs.core.Keyword(null,"auth-label","auth-label",-863698500),new cljs.core.Keyword(null,"on-language-change","on-language-change",1022676604)],[app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"post-ad","post-ad",2039564164)),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(((auth_QMARK_)?"/cabinet/ads/new":"/login"));
}),back_label,(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1([lang_prefix,"/astana"].join(''));
}),on_back,app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"logo","logo",1237980263)),lang,auth_QMARK_,(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(((auth_QMARK_)?"/cabinet/ads":"/login"));
}),((auth_QMARK_)?app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"cabinet","cabinet",245597793)):app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"login","login",55217519))),app.features.guest.shared.switch_language_BANG_]),new cljs.core.Keyword(null,"footer-props","footer-props",-1293232085),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"owner-note","owner-note",-1481597520),app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"owner-note","owner-note",-1481597520)),new cljs.core.Keyword(null,"links","links",-654507394),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"support","support",1392531368),new cljs.core.Keyword(null,"label","label",1718410804),app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"support","support",1392531368)),new cljs.core.Keyword(null,"href","href",-793805698),"#",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (e){
if(cljs.core.truth_(e)){
e.preventDefault();
} else {
}

return app.state.open_modal_BANG_.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"guest-support","guest-support",1001807239));
})], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"faq","faq",650618613),new cljs.core.Keyword(null,"label","label",1718410804),app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"faq","faq",650618613)),new cljs.core.Keyword(null,"href","href",-793805698),app.router.href.cljs$core$IFn$_invoke$arity$1([lang_prefix,"/faq"].join('')),new cljs.core.Keyword(null,"on-click","on-click",1632826543),app.features.guest.shared.nav_link_handler([lang_prefix,"/faq"].join(''))], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"rules","rules",1198912366),new cljs.core.Keyword(null,"label","label",1718410804),app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"rules","rules",1198912366)),new cljs.core.Keyword(null,"href","href",-793805698),app.router.href.cljs$core$IFn$_invoke$arity$1([lang_prefix,"/docs/rules"].join('')),new cljs.core.Keyword(null,"on-click","on-click",1632826543),app.features.guest.shared.nav_link_handler([lang_prefix,"/docs/rules"].join(''))], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"offer","offer",-124575128),new cljs.core.Keyword(null,"label","label",1718410804),app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"offer","offer",-124575128)),new cljs.core.Keyword(null,"href","href",-793805698),app.router.href.cljs$core$IFn$_invoke$arity$1([lang_prefix,"/docs/offer"].join('')),new cljs.core.Keyword(null,"on-click","on-click",1632826543),app.features.guest.shared.nav_link_handler([lang_prefix,"/docs/offer"].join(''))], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"privacy","privacy",555299625),new cljs.core.Keyword(null,"label","label",1718410804),app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"privacy","privacy",555299625)),new cljs.core.Keyword(null,"href","href",-793805698),app.router.href.cljs$core$IFn$_invoke$arity$1([lang_prefix,"/docs/privacy"].join('')),new cljs.core.Keyword(null,"on-click","on-click",1632826543),app.features.guest.shared.nav_link_handler([lang_prefix,"/docs/privacy"].join(''))], null)], null)], null)], null)], null),children),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.guest.shared.support_modal,lang], null)], null);
}));

(app.features.guest.shared.guest_page_shell.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(app.features.guest.shared.guest_page_shell.cljs$lang$applyTo = (function (seq20288){
var G__20289 = cljs.core.first(seq20288);
var seq20288__$1 = cljs.core.next(seq20288);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20289,seq20288__$1);
}));


//# sourceMappingURL=app.features.guest.shared.js.map
