goog.provide('app.features.therapist.shared');
app.features.therapist.shared.status__GT_badge_kw = new cljs.core.PersistentArrayMap(null, 7, ["published",new cljs.core.Keyword(null,"published","published",-514587618),"pending_moderation",new cljs.core.Keyword(null,"pending-moderation","pending-moderation",-187242234),"rejected",new cljs.core.Keyword(null,"rejected","rejected",231052999),"hidden",new cljs.core.Keyword(null,"hidden","hidden",-312506092),"draft",new cljs.core.Keyword(null,"draft","draft",1421831058),"deactivated",new cljs.core.Keyword(null,"deactivated","deactivated",1307356258),"deleted",new cljs.core.Keyword(null,"deleted","deleted",-510100639)], null);
app.features.therapist.shared.ad_status_badge_kw = (function app$features$therapist$shared$ad_status_badge_kw(status){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(app.features.therapist.shared.status__GT_badge_kw,status,new cljs.core.Keyword(null,"neutral","neutral",-1941956087));
});
app.features.therapist.shared.district_labels_ru = new cljs.core.PersistentArrayMap(null, 5, ["esil","\u0415\u0441\u0438\u043B\u044C","almaty","\u0410\u043B\u043C\u0430\u0442\u044B","saryarka","\u0421\u0430\u0440\u044B\u0430\u0440\u043A\u0430","baikonur","\u0411\u0430\u0439\u043A\u043E\u043D\u0443\u0440","nura","\u041D\u0443\u0440\u0430"], null);
app.features.therapist.shared.format_district = (function app$features$therapist$shared$format_district(city_slug,district_slug){
var city = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(city_slug,"astana"))?"\u0410\u0441\u0442\u0430\u043D\u0430":(function (){var or__5002__auto__ = city_slug;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "\u0413\u043E\u0440\u043E\u0434 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D";
}
})());
if(cljs.core.seq(district_slug)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(city),", ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$3(app.features.therapist.shared.district_labels_ru,district_slug,district_slug))].join('');
} else {
if(cljs.core.seq(city_slug)){
return city;
} else {
return "\u0413\u043E\u0440\u043E\u0434 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D";
}
}
});
app.features.therapist.shared.logout_BANG_ = (function app$features$therapist$shared$logout_BANG_(){
return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("auth","logout","auth/logout",1413182625),cljs.core.PersistentArrayMap.EMPTY).then((function (_){
app.state.clear_therapist_session_BANG_();

return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/login");
}));
});
app.features.therapist.shared.accept_pending_legal_docs_BANG_ = (function app$features$therapist$shared$accept_pending_legal_docs_BANG_(){
var temp__5823__auto__ = new cljs.core.Keyword(null,"account-id","account-id",-860833743).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session());
if(cljs.core.truth_(temp__5823__auto__)){
var account_id = temp__5823__auto__;
return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("auth","accept-legal-terms","auth/accept-legal-terms",277451230),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
return app.state.set_therapist_session_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(app.state.therapist_session(),new cljs.core.Keyword(null,"pending-legal-docs","pending-legal-docs",-1702136115),cljs.core.PersistentVector.EMPTY,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"suspension-reasons","suspension-reasons",656488691),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"legal-declined?","legal-declined?",388075979),false], 0)));
} else {
return null;
}
}));
} else {
return null;
}
});
app.features.therapist.shared.decline_pending_legal_docs_BANG_ = (function app$features$therapist$shared$decline_pending_legal_docs_BANG_(){
var temp__5823__auto__ = app.state.therapist_session();
if(cljs.core.truth_(temp__5823__auto__)){
var sess = temp__5823__auto__;
return app.state.set_therapist_session_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(sess,new cljs.core.Keyword(null,"legal-declined?","legal-declined?",388075979),true));
} else {
return null;
}
});
app.features.therapist.shared.reopen_legal_docs_modal_BANG_ = (function app$features$therapist$shared$reopen_legal_docs_modal_BANG_(){
var temp__5823__auto__ = app.state.therapist_session();
if(cljs.core.truth_(temp__5823__auto__)){
var sess = temp__5823__auto__;
return app.state.set_therapist_session_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(sess,new cljs.core.Keyword(null,"legal-declined?","legal-declined?",388075979),false));
} else {
return null;
}
});
app.features.therapist.shared.legal_pending_QMARK_ = (function app$features$therapist$shared$legal_pending_QMARK_(){
var sess = app.state.therapist_session();
return cljs.core.boolean$((function (){var or__5002__auto__ = cljs.core.seq(new cljs.core.Keyword(null,"pending-legal-docs","pending-legal-docs",-1702136115).cljs$core$IFn$_invoke$arity$1(sess));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return cljs.core.some(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["unaccepted_legal_doc",null], null), null),new cljs.core.Keyword(null,"suspension-reasons","suspension-reasons",656488691).cljs$core$IFn$_invoke$arity$1(sess));
}
})());
});
app.features.therapist.shared.legal_terms_modal = (function app$features$therapist$shared$legal_terms_modal(sess){
var pending = new cljs.core.Keyword(null,"pending-legal-docs","pending-legal-docs",-1702136115).cljs$core$IFn$_invoke$arity$1(sess);
var open_QMARK_ = ((cljs.core.seq(pending)) && (cljs.core.not(new cljs.core.Keyword(null,"legal-declined?","legal-declined?",388075979).cljs$core$IFn$_invoke$arity$1(sess))));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.modals.modal,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"open?","open?",1238443125),open_QMARK_,new cljs.core.Keyword(null,"title","title",636505583),"\u041D\u043E\u0432\u0430\u044F \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432",new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"md","md",707286655)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-3"], null),(function (){var iter__5480__auto__ = (function app$features$therapist$shared$legal_terms_modal_$_iter__20439(s__20440){
return (new cljs.core.LazySeq(null,(function (){
var s__20440__$1 = s__20440;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20440__$1);
if(temp__5823__auto__){
var s__20440__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20440__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20440__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20442 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20441 = (0);
while(true){
if((i__20441 < size__5479__auto__)){
var map__20448 = cljs.core._nth(c__5478__auto__,i__20441);
var map__20448__$1 = cljs.core.__destructure_map(map__20448);
var doc_type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20448__$1,new cljs.core.Keyword(null,"doc-type","doc-type",1137629668));
var effective_date = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20448__$1,new cljs.core.Keyword(null,"effective-date","effective-date",-351755467));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20448__$1,new cljs.core.Keyword(null,"title","title",636505583));
var changes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20448__$1,new cljs.core.Keyword(null,"changes","changes",1492088));
cljs.core.chunk_append(b__20442,cljs.core.with_meta(new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"rounded-lg border border-line-soft bg-surface-fill/60 p-3"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold text-ink"], null),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"ru","ru",-1755311210).cljs$core$IFn$_invoke$arity$1(title);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(doc_type,new cljs.core.Keyword(null,"offer","offer",-124575128))){
return "\u041F\u0443\u0431\u043B\u0438\u0447\u043D\u044B\u0439 \u0434\u043E\u0433\u043E\u0432\u043E\u0440 \u043E\u0444\u0435\u0440\u0442\u044B";
} else {
return "\u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0430 \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438";
}
}
})()], null),(cljs.core.truth_(effective_date)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted mt-0.5"], null),["\u0414\u0430\u0442\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u0432 \u0441\u0438\u043B\u0443: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(effective_date)].join('')], null):null),(function (){var temp__5823__auto____$1 = new cljs.core.Keyword(null,"ru","ru",-1755311210).cljs$core$IFn$_invoke$arity$1(changes);
if(cljs.core.truth_(temp__5823__auto____$1)){
var ch = temp__5823__auto____$1;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink mt-1.5"], null),ch], null);
} else {
return null;
}
})(),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"href","href",-793805698),app.router.href.cljs$core$IFn$_invoke$arity$1(["/ru/docs/",cljs.core.name(doc_type)].join('')),new cljs.core.Keyword(null,"class","class",-2030961996),"inline-block text-caption text-accent underline mt-1.5"], null),"\u041F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E"], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.name(doc_type)], null)));

var G__20481 = (i__20441 + (1));
i__20441 = G__20481;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20442),app$features$therapist$shared$legal_terms_modal_$_iter__20439(cljs.core.chunk_rest(s__20440__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20442),null);
}
} else {
var map__20451 = cljs.core.first(s__20440__$2);
var map__20451__$1 = cljs.core.__destructure_map(map__20451);
var doc_type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20451__$1,new cljs.core.Keyword(null,"doc-type","doc-type",1137629668));
var effective_date = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20451__$1,new cljs.core.Keyword(null,"effective-date","effective-date",-351755467));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20451__$1,new cljs.core.Keyword(null,"title","title",636505583));
var changes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20451__$1,new cljs.core.Keyword(null,"changes","changes",1492088));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"rounded-lg border border-line-soft bg-surface-fill/60 p-3"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold text-ink"], null),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"ru","ru",-1755311210).cljs$core$IFn$_invoke$arity$1(title);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(doc_type,new cljs.core.Keyword(null,"offer","offer",-124575128))){
return "\u041F\u0443\u0431\u043B\u0438\u0447\u043D\u044B\u0439 \u0434\u043E\u0433\u043E\u0432\u043E\u0440 \u043E\u0444\u0435\u0440\u0442\u044B";
} else {
return "\u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0430 \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438";
}
}
})()], null),(cljs.core.truth_(effective_date)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted mt-0.5"], null),["\u0414\u0430\u0442\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u0432 \u0441\u0438\u043B\u0443: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(effective_date)].join('')], null):null),(function (){var temp__5823__auto____$1 = new cljs.core.Keyword(null,"ru","ru",-1755311210).cljs$core$IFn$_invoke$arity$1(changes);
if(cljs.core.truth_(temp__5823__auto____$1)){
var ch = temp__5823__auto____$1;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink mt-1.5"], null),ch], null);
} else {
return null;
}
})(),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"href","href",-793805698),app.router.href.cljs$core$IFn$_invoke$arity$1(["/ru/docs/",cljs.core.name(doc_type)].join('')),new cljs.core.Keyword(null,"class","class",-2030961996),"inline-block text-caption text-accent underline mt-1.5"], null),"\u041F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E"], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),cljs.core.name(doc_type)], null)),app$features$therapist$shared$legal_terms_modal_$_iter__20439(cljs.core.rest(s__20440__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(pending);
})(),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"warn","warn",-436710552)], null),"\u0415\u0441\u043B\u0438 \u043D\u0435 \u043F\u0440\u0438\u043D\u044F\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F, \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u044F \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439 \u043F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442\u0441\u044F, \u0430 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0439 \u0441\u0440\u043E\u043A \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0434\u043E \u043F\u0440\u0438\u043D\u044F\u0442\u0438\u044F."], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap gap-2 pt-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"on-click","on-click",1632826543),app.features.therapist.shared.accept_pending_legal_docs_BANG_], null),"\u0421\u043E\u0433\u043B\u0430\u0441\u0435\u043D"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"on-click","on-click",1632826543),app.features.therapist.shared.decline_pending_legal_docs_BANG_], null),"\u041D\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u0435\u043D"], null)], null)], null)], null);
});
/**
 * E5: Shown when therapist account is blocked after valid login.
 */
app.features.therapist.shared.blocked_account_screen = (function app$features$therapist$shared$blocked_account_screen(sess){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.layout.shells.therapist_layout,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"header-props","header-props",742830512),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u043C\u0430\u0441\u0441\u0430\u0436\u0438\u0441\u0442\u0430",new cljs.core.Keyword(null,"on-title-click","on-title-click",-1700145163),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/cabinet");
}),new cljs.core.Keyword(null,"menu-open?","menu-open?",-1909849203),false], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"max-w-md mx-auto space-y-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"bad","bad",1127186645),new cljs.core.Keyword(null,"title","title",636505583),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D"], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D \u0437\u0430 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435 \u043F\u0440\u0430\u0432\u0438\u043B \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u044F."], null),(function (){var temp__5823__auto__ = (function (){var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(sess,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"block-info","block-info",-1675747528),new cljs.core.Keyword(null,"reason","reason",-2070751759)], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(sess,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"block-info","block-info",-1675747528),new cljs.core.Keyword(null,"comment","comment",532206069)], null));
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var reason = temp__5823__auto__;
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption"], null),["\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(reason)].join('')], null);
} else {
return null;
}
})(),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption"], null),"\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430: support@masofist.kz"], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"danger","danger",-624338030),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/cabinet/settings?tab=delete");
})], null),"\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"on-click","on-click",1632826543),app.features.therapist.shared.logout_BANG_], null),"\u0412\u044B\u0439\u0442\u0438"], null)], null)], null)], null);
});
/**
 * Standard shell for authenticated therapist cabinet screens.
 */
app.features.therapist.shared.therapist_cabinet_shell = (function app$features$therapist$shared$therapist_cabinet_shell(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20482 = arguments.length;
var i__5727__auto___20483 = (0);
while(true){
if((i__5727__auto___20483 < len__5726__auto___20482)){
args__5732__auto__.push((arguments[i__5727__auto___20483]));

var G__20485 = (i__5727__auto___20483 + (1));
i__5727__auto___20483 = G__20485;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return app.features.therapist.shared.therapist_cabinet_shell.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(app.features.therapist.shared.therapist_cabinet_shell.cljs$core$IFn$_invoke$arity$variadic = (function (p__20460,children){
var map__20461 = p__20460;
var map__20461__$1 = cljs.core.__destructure_map(map__20461);
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20461__$1,new cljs.core.Keyword(null,"title","title",636505583));
var back_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20461__$1,new cljs.core.Keyword(null,"back-label","back-label",814976837));
var on_back = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20461__$1,new cljs.core.Keyword(null,"on-back","on-back",1678532171));
var unread_count = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20461__$1,new cljs.core.Keyword(null,"unread-count","unread-count",1531862965),(0));
var allow_when_blocked_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20461__$1,new cljs.core.Keyword(null,"allow-when-blocked?","allow-when-blocked?",-1168638094),false);
var sess = app.state.therapist_session();
var menu_open_QMARK_ = cljs.core.boolean$(new cljs.core.Keyword(null,"open?","open?",1238443125).cljs$core$IFn$_invoke$arity$1(app.state.get_feature_slice(new cljs.core.Keyword(null,"therapist-menu","therapist-menu",-461422450))));
if(((app.state.therapist_blocked_QMARK_()) && (cljs.core.not(allow_when_blocked_QMARK_)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.shared.blocked_account_screen,sess], null);
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.layout.shells.therapist_layout,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"header-props","header-props",742830512),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"on-toggle-menu","on-toggle-menu",1405194341),new cljs.core.Keyword(null,"back-label","back-label",814976837),new cljs.core.Keyword(null,"on-back","on-back",1678532171),new cljs.core.Keyword(null,"menu-items","menu-items",-1870634357),new cljs.core.Keyword(null,"unread-notifications","unread-notifications",560844173),new cljs.core.Keyword(null,"menu-open?","menu-open?",-1909849203),new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"on-title-click","on-title-click",-1700145163),new cljs.core.Keyword(null,"on-notifications-click","on-notifications-click",-1226931046)],[(function (){
return app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"therapist-menu","therapist-menu",-461422450),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"open?","open?",1238443125),(!(menu_open_QMARK_))], null));
}),back_label,on_back,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"\u041C\u043E\u0438 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"therapist-menu","therapist-menu",-461422450),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"open?","open?",1238443125),false], null));

return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/cabinet");
})], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"\u041A\u043E\u0448\u0435\u043B\u0451\u043A",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"therapist-menu","therapist-menu",-461422450),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"open?","open?",1238443125),false], null));

return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/cabinet/wallet");
})], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"therapist-menu","therapist-menu",-461422450),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"open?","open?",1238443125),false], null));

return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/cabinet/notifications");
})], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"therapist-menu","therapist-menu",-461422450),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"open?","open?",1238443125),false], null));

return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/cabinet/settings");
})], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"label","label",1718410804),"\u0412\u044B\u0439\u0442\u0438",new cljs.core.Keyword(null,"danger?","danger?",181682216),true,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"therapist-menu","therapist-menu",-461422450),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"open?","open?",1238443125),false], null));

return app.features.therapist.shared.logout_BANG_();
})], null)], null),unread_count,menu_open_QMARK_,title,(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/cabinet");
}),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/cabinet/notifications");
})])], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-4"], null),(cljs.core.truth_((function (){var and__5000__auto__ = app.features.therapist.shared.legal_pending_QMARK_();
if(and__5000__auto__){
return new cljs.core.Keyword(null,"legal-declined?","legal-declined?",388075979).cljs$core$IFn$_invoke$arity$1(sess);
} else {
return and__5000__auto__;
}
})())?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"bad","bad",1127186645)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1.5"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),"\u0412\u044B \u043D\u0435 \u043F\u0440\u0438\u043D\u044F\u043B\u0438 \u043D\u043E\u0432\u0443\u044E \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u044E \u043E\u0444\u0435\u0440\u0442\u044B. \u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u0441\u043D\u044F\u0442\u044B \u0441 \u0441\u0430\u0439\u0442\u0430, \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0439 \u0441\u0440\u043E\u043A \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D."], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap gap-3 text-caption"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),"text-accent underline font-medium",new cljs.core.Keyword(null,"on-click","on-click",1632826543),app.features.therapist.shared.reopen_legal_docs_modal_BANG_], null),"\u041F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0438 \u043F\u0440\u0438\u043D\u044F\u0442\u044C"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"href","href",-793805698),app.router.href.cljs$core$IFn$_invoke$arity$1("/cabinet/settings?tab=delete"),new cljs.core.Keyword(null,"class","class",-2030961996),"text-status-bad underline font-medium"], null),"\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442"], null)], null)], null)], null):null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-4"], null)], null),children),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.shared.legal_terms_modal,sess], null)], null)], null);
}
}));

(app.features.therapist.shared.therapist_cabinet_shell.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(app.features.therapist.shared.therapist_cabinet_shell.cljs$lang$applyTo = (function (seq20454){
var G__20455 = cljs.core.first(seq20454);
var seq20454__$1 = cljs.core.next(seq20454);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20455,seq20454__$1);
}));


//# sourceMappingURL=app.features.therapist.shared.js.map
