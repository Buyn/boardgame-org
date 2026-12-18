goog.provide('app.features.guest.legal_doc');
app.features.guest.legal_doc.doc_i18n = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ru","ru",-1755311210),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"revision","revision",-1350113114),new cljs.core.Keyword(null,"prev-title","prev-title",-457198995),new cljs.core.Keyword(null,"back-to-active","back-to-active",-244938960),new cljs.core.Keyword(null,"loading","loading",-737050189),new cljs.core.Keyword(null,"effective-from","effective-from",-469067690),new cljs.core.Keyword(null,"scheduled-from","scheduled-from",389005369),new cljs.core.Keyword(null,"scheduled-prefix","scheduled-prefix",1934616185),new cljs.core.Keyword(null,"open-scheduled","open-scheduled",874939740),new cljs.core.Keyword(null,"no-prev","no-prev",-292137380)],["\u0420\u0435\u0434\u0430\u043A\u0446\u0438\u044F","\u041F\u0440\u0435\u0436\u043D\u0438\u0435 \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u0438","\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u0438","\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430\u2026","\u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0441","\u0432\u0441\u0442\u0443\u043F\u0430\u0435\u0442 \u0432 \u0441\u0438\u043B\u0443","\u0417\u0430\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0430 \u043D\u043E\u0432\u0430\u044F \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u044F","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442 \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u0438","\u041F\u0440\u0435\u0436\u043D\u0438\u0445 \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u0439 \u043D\u0435\u0442"]),new cljs.core.Keyword(null,"kk","kk",685757868),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"revision","revision",-1350113114),new cljs.core.Keyword(null,"prev-title","prev-title",-457198995),new cljs.core.Keyword(null,"back-to-active","back-to-active",-244938960),new cljs.core.Keyword(null,"loading","loading",-737050189),new cljs.core.Keyword(null,"effective-from","effective-from",-469067690),new cljs.core.Keyword(null,"scheduled-from","scheduled-from",389005369),new cljs.core.Keyword(null,"scheduled-prefix","scheduled-prefix",1934616185),new cljs.core.Keyword(null,"open-scheduled","open-scheduled",874939740),new cljs.core.Keyword(null,"no-prev","no-prev",-292137380)],["\u0420\u0435\u0434\u0430\u043A\u0446\u0438\u044F","\u0410\u043B\u0434\u044B\u04A3\u0493\u044B \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u044F\u043B\u0430\u0440","\u049A\u043E\u043B\u0434\u0430\u043D\u044B\u0441\u0442\u0430\u0493\u044B \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u044F\u0493\u0430 \u043E\u0440\u0430\u043B\u0443","\u049A\u04B1\u0436\u0430\u0442 \u0436\u04AF\u043A\u0442\u0435\u043B\u0443\u0434\u0435\u2026","\u049B\u043E\u043B\u0434\u0430\u043D\u044B\u043B\u0443 \u043C\u0435\u0440\u0437\u0456\u043C\u0456","\u043A\u04AF\u0448\u0456\u043D\u0435 \u0435\u043D\u0435\u0434\u0456","\u0416\u0430\u04A3\u0430 \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u044F \u0436\u043E\u0441\u043F\u0430\u0440\u043B\u0430\u043D\u0493\u0430\u043D","\u0416\u043E\u0431\u0430 \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u044F\u0441\u044B\u043D \u0430\u0448\u0443","\u0410\u043B\u0434\u044B\u04A3\u0493\u044B \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u044F\u043B\u0430\u0440 \u0436\u043E\u049B"])], null);
app.features.guest.legal_doc.ltr = (function app$features$guest$legal_doc$ltr(lang,k){
var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.features.guest.legal_doc.doc_i18n,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [lang,k], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.features.guest.legal_doc.doc_i18n,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ru","ru",-1755311210),k], null));
}
});
app.features.guest.legal_doc.load_legal_doc_BANG_ = (function app$features$guest$legal_doc$load_legal_doc_BANG_(doc_type){
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"legal-doc","legal-doc",-926765456),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"doc-type","doc-type",1137629668),doc_type,new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"viewing-scheduled?","viewing-scheduled?",-500759664),false], null));

return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("catalog","get-legal-doc","catalog/get-legal-doc",1643357132),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"doc-type","doc-type",1137629668),doc_type], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
var data_20444 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(resp);
app.state.set_cache_BANG_(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"legal-docs","legal-docs",-1782592303),doc_type], null),data_20444);

app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"legal-doc","legal-doc",-926765456),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"doc-type","doc-type",1137629668),doc_type,new cljs.core.Keyword(null,"data","data",-232669377),data_20444,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),null], null));
} else {
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"legal-doc","legal-doc",-926765456),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"doc-type","doc-type",1137629668),doc_type,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(resp)], null));
}

return resp;
}));
});
app.features.guest.legal_doc.legal_doc_view = (function app$features$guest$legal_doc$legal_doc_view(){
var lang = app.state.current_language();
var route = app.state.current_route();
var doc_type = (function (){var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(route,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"doc-type","doc-type",1137629668)], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"rules","rules",1198912366);
}
})();
var map__20412 = new cljs.core.Keyword(null,"legal-doc","legal-doc",-926765456).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.state.feature_state));
var map__20412__$1 = cljs.core.__destructure_map(map__20412);
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20412__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20412__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20412__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var viewing_scheduled_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20412__$1,new cljs.core.Keyword(null,"viewing-scheduled?","viewing-scheduled?",-500759664));
var doc_data = (function (){var or__5002__auto__ = data;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app.state.cache_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"legal-docs","legal-docs",-1782592303),doc_type], null));
}
})();
var active = new cljs.core.Keyword(null,"active","active",1895962068).cljs$core$IFn$_invoke$arity$1(doc_data);
var scheduled = new cljs.core.Keyword(null,"scheduled","scheduled",553898551).cljs$core$IFn$_invoke$arity$1(doc_data);
var displayed = (cljs.core.truth_((function (){var and__5000__auto__ = viewing_scheduled_QMARK_;
if(cljs.core.truth_(and__5000__auto__)){
return scheduled;
} else {
return and__5000__auto__;
}
})())?scheduled:active);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.guest.shared.guest_page_shell,cljs.core.PersistentArrayMap.EMPTY,(cljs.core.truth_((function (){var and__5000__auto__ = loading_QMARK_;
if(cljs.core.truth_(and__5000__auto__)){
return (displayed == null);
} else {
return and__5000__auto__;
}
})())?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.feedback.loading_indicator,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"label","label",1718410804),app.features.guest.legal_doc.ltr(lang,new cljs.core.Keyword(null,"loading","loading",-737050189))], null)], null):(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.error_banner,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"message","message",-406056002),app.errors.user_message(error),new cljs.core.Keyword(null,"on-retry","on-retry",-610804293),(function (){
return app.features.guest.legal_doc.load_legal_doc_BANG_(doc_type);
})], null)], null):(cljs.core.truth_(displayed)?new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"article","article",-21685045),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-lg p-5 space-y-4"], null),(cljs.core.truth_(scheduled)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"info","info",-317069002),new cljs.core.Keyword(null,"title","title",636505583),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(app.features.guest.legal_doc.ltr(lang,new cljs.core.Keyword(null,"scheduled-prefix","scheduled-prefix",1934616185)))," \u2116",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"revision","revision",-1350113114).cljs$core$IFn$_invoke$arity$1(scheduled))," (",cljs.core.str.cljs$core$IFn$_invoke$arity$1(app.features.guest.legal_doc.ltr(lang,new cljs.core.Keyword(null,"scheduled-from","scheduled-from",389005369)))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"effective_date","effective_date",-1487038928).cljs$core$IFn$_invoke$arity$1(scheduled)),")"].join(''),new cljs.core.Keyword(null,"actions","actions",-812656882),(cljs.core.truth_(viewing_scheduled_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"legal-doc","legal-doc",-926765456),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"viewing-scheduled?","viewing-scheduled?",-500759664),false], null));
})], null),app.features.guest.legal_doc.ltr(lang,new cljs.core.Keyword(null,"back-to-active","back-to-active",-244938960))], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"legal-doc","legal-doc",-926765456),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"viewing-scheduled?","viewing-scheduled?",-500759664),true], null));
})], null),app.features.guest.legal_doc.ltr(lang,new cljs.core.Keyword(null,"open-scheduled","open-scheduled",874939740))], null))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),(function (){var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(scheduled,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"changes","changes",1492088),lang], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(scheduled,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"changes","changes",1492088),new cljs.core.Keyword(null,"ru","ru",-1755311210)], null));
}
})()], null)], null):null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"page-title","page-title",-915898735).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.typography)], null),(function (){var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(displayed,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"title","title",636505583),lang], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(displayed,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"ru","ru",-1755311210)], null));
}
})()], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(app.features.guest.legal_doc.ltr(lang,new cljs.core.Keyword(null,"revision","revision",-1350113114)))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"revision","revision",-1350113114).cljs$core$IFn$_invoke$arity$1(displayed))," \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(app.features.guest.legal_doc.ltr(lang,new cljs.core.Keyword(null,"effective-from","effective-from",-469067690)))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"effective_date","effective_date",-1487038928).cljs$core$IFn$_invoke$arity$1(displayed))].join('')], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink leading-relaxed whitespace-pre-line pt-2 border-t border-line-soft"], null),(function (){var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(displayed,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"body","body",-2049205669),lang], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(displayed,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.Keyword(null,"ru","ru",-1755311210)], null));
}
})()], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"pt-4 border-t border-line-soft space-y-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"section-title","section-title",1261938902).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.typography)], null),app.features.guest.legal_doc.ltr(lang,new cljs.core.Keyword(null,"prev-title","prev-title",-457198995))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),app.features.guest.legal_doc.ltr(lang,new cljs.core.Keyword(null,"no-prev","no-prev",-292137380))], null)], null)], null):null
)))], null);
});
app.features.guest.legal_doc.legal_doc_page = (function app$features$guest$legal_doc$legal_doc_page(){
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"guest-legal-doc-page",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_){
var doc_type = (function (){var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.state.current_route(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"doc-type","doc-type",1137629668)], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"rules","rules",1198912366);
}
})();
return app.features.guest.legal_doc.load_legal_doc_BANG_(doc_type);
}),new cljs.core.Keyword(null,"component-did-update","component-did-update",-1468549173),(function (_,___$1){
var doc_type = (function (){var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.state.current_route(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"doc-type","doc-type",1137629668)], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"rules","rules",1198912366);
}
})();
var loaded_type = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app.state.feature_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"legal-doc","legal-doc",-926765456),new cljs.core.Keyword(null,"doc-type","doc-type",1137629668)], null));
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(doc_type,loaded_type)){
return app.features.guest.legal_doc.load_legal_doc_BANG_(doc_type);
} else {
return null;
}
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),app.features.guest.legal_doc.legal_doc_view], null));
});

//# sourceMappingURL=app.features.guest.legal_doc.js.map
