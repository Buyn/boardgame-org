goog.provide('app.features.therapist.notifications');
app.features.therapist.notifications.load_notifications_BANG_ = (function app$features$therapist$notifications$load_notifications_BANG_(){
var temp__5823__auto__ = new cljs.core.Keyword(null,"account-id","account-id",-860833743).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session());
if(cljs.core.truth_(temp__5823__auto__)){
var account_id = temp__5823__auto__;
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"therapist-notifications","therapist-notifications",1995856680),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"error","error",-978969032),null], null));

return Promise.all([app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","list-notifications","therapist/list-notifications",-2079131032),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id], null)),app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","get-account","therapist/get-account",984547227),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id], null))]).then((function (resps){
var n_resp = (resps[(0)]);
var a_resp = (resps[(1)]);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(n_resp))){
return app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"therapist-notifications","therapist-notifications",1995856680),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"items","items",1031954938),new cljs.core.Keyword(null,"items","items",1031954938).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(n_resp)),new cljs.core.Keyword(null,"unread-count","unread-count",1531862965),new cljs.core.Keyword(null,"unread-count","unread-count",1531862965).cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(n_resp),(0)),new cljs.core.Keyword(null,"email-consent?","email-consent?",-1342308276),cljs.core.boolean$(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(a_resp,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"account","account",718006320),new cljs.core.Keyword(null,"notification_email_consent","notification_email_consent",-403033852),new cljs.core.Keyword(null,"granted","granted",-1093389318)], null)))], null));
} else {
return app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"therapist-notifications","therapist-notifications",1995856680),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),app.errors.user_message(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(n_resp))], null));
}
}));
} else {
return null;
}
});
app.features.therapist.notifications.mark_all_read_BANG_ = (function app$features$therapist$notifications$mark_all_read_BANG_(){
var temp__5823__auto__ = new cljs.core.Keyword(null,"account-id","account-id",-860833743).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session());
if(cljs.core.truth_(temp__5823__auto__)){
var account_id = temp__5823__auto__;
return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","mark-all-notifications-read","therapist/mark-all-notifications-read",324702436),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
return app.features.therapist.notifications.load_notifications_BANG_();
} else {
return null;
}
}));
} else {
return null;
}
});
app.features.therapist.notifications.enable_email_notifications_BANG_ = (function app$features$therapist$notifications$enable_email_notifications_BANG_(){
var temp__5823__auto__ = new cljs.core.Keyword(null,"account-id","account-id",-860833743).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session());
if(cljs.core.truth_(temp__5823__auto__)){
var account_id = temp__5823__auto__;
return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","update-account","therapist/update-account",1194032446),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id,new cljs.core.Keyword(null,"notification-email-consent?","notification-email-consent?",806689621),true], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
return app.features.therapist.notifications.load_notifications_BANG_();
} else {
return null;
}
}));
} else {
return null;
}
});
app.features.therapist.notifications.notification_text = (function app$features$therapist$notifications$notification_text(n){
var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(n,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"message","message",-406056002),new cljs.core.Keyword(null,"ru","ru",-1755311210)], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var or__5002__auto____$1 = new cljs.core.Keyword(null,"body","body",-2049205669).cljs$core$IFn$_invoke$arity$1(n);
if(cljs.core.truth_(or__5002__auto____$1)){
return or__5002__auto____$1;
} else {
var or__5002__auto____$2 = new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(n);
if(cljs.core.truth_(or__5002__auto____$2)){
return or__5002__auto____$2;
} else {
return ["\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(n)),(function (){var temp__5823__auto__ = new cljs.core.Keyword(null,"ad_id","ad_id",-58610671).cljs$core$IFn$_invoke$arity$1(n);
if(cljs.core.truth_(temp__5823__auto__)){
var ad_id = temp__5823__auto__;
return [" \u043F\u043E \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044E \u2116",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id)].join('');
} else {
return null;
}
})()].join('');
}
}
}
});
app.features.therapist.notifications.notifications_page = (function app$features$therapist$notifications$notifications_page(){
var local = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"limit","limit",-1355822363),(20)], null));
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_){
return app.features.therapist.notifications.load_notifications_BANG_();
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (){
var map__20151 = app.state.get_feature_slice(new cljs.core.Keyword(null,"therapist-notifications","therapist-notifications",1995856680));
var map__20151__$1 = cljs.core.__destructure_map(map__20151);
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20151__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20151__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20151__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var unread_count = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20151__$1,new cljs.core.Keyword(null,"unread-count","unread-count",1531862965));
var email_consent_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20151__$1,new cljs.core.Keyword(null,"email-consent?","email-consent?",-1342308276));
var limit = new cljs.core.Keyword(null,"limit","limit",-1355822363).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(local));
var visible = cljs.core.take.cljs$core$IFn$_invoke$arity$2(limit,(function (){var or__5002__auto__ = items;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})());
var has_more_QMARK_ = (cljs.core.count((function (){var or__5002__auto__ = items;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})()) > limit);
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.shared.therapist_cabinet_shell,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F",new cljs.core.Keyword(null,"unread-count","unread-count",1531862965),(function (){var or__5002__auto__ = unread_count;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})()], null),(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"bad","bad",1127186645)], null),error], null):null),((((cljs.core.not(loading_QMARK_)) && (cljs.core.not(email_consent_QMARK_))))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"info","info",-317069002)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),"\u041F\u043E\u043B\u0443\u0447\u0430\u0439\u0442\u0435 \u0432\u0430\u0436\u043D\u044B\u0435 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u043D\u0430 e-mail, \u0447\u0442\u043E\u0431\u044B \u043D\u0435 \u043F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0441\u0440\u043E\u043A \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0438 \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u0435 \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438."], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),app.features.therapist.notifications.enable_email_notifications_BANG_], null),"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C"], null)], null)], null):null),((((function (){var or__5002__auto__ = unread_count;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() > (0)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex justify-end"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-accent underline",new cljs.core.Keyword(null,"on-click","on-click",1632826543),app.features.therapist.notifications.mark_all_read_BANG_], null),"\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u0432\u0441\u0435 \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043D\u044B\u043C\u0438"], null)], null):null),(cljs.core.truth_(loading_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink-muted py-6 text-center"], null),"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0439..."], null):((cljs.core.empty_QMARK_(visible))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-5 text-center text-body text-ink-muted"], null),"\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0439 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442."], null):new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-3"], null),(function (){var iter__5480__auto__ = (function app$features$therapist$notifications$notifications_page_$_iter__20155(s__20156){
return (new cljs.core.LazySeq(null,(function (){
var s__20156__$1 = s__20156;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20156__$1);
if(temp__5823__auto__){
var s__20156__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20156__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20156__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20158 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20157 = (0);
while(true){
if((i__20157 < size__5479__auto__)){
var n = cljs.core._nth(c__5478__auto__,i__20157);
cljs.core.chunk_append(b__20158,(function (){var unread_QMARK_ = (new cljs.core.Keyword(null,"read_at","read_at",-582414321).cljs$core$IFn$_invoke$arity$1(n) == null);
var ad_id = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"ad_id","ad_id",-58610671).cljs$core$IFn$_invoke$arity$1(n);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ref_type","ref_type",1577943626).cljs$core$IFn$_invoke$arity$1(n),"ad")){
return new cljs.core.Keyword(null,"ref_id","ref_id",-1701210249).cljs$core$IFn$_invoke$arity$1(n);
} else {
return null;
}
}
})();
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-3.5 space-y-2"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2 text-caption text-ink-muted"], null),((unread_QMARK_)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.badges.status_badge,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"new","new",-2085437848)], null)], null):null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),app.domain.ads.format_date_ru(new cljs.core.Keyword(null,"created_at","created_at",1484050750).cljs$core$IFn$_invoke$arity$1(n))], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink"], null),app.features.therapist.notifications.notification_text(n)], null),(cljs.core.truth_(ad_id)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__20157,unread_QMARK_,ad_id,n,c__5478__auto__,size__5479__auto__,b__20158,s__20156__$2,temp__5823__auto__,map__20151,map__20151__$1,loading_QMARK_,error,items,unread_count,email_consent_QMARK_,limit,visible,has_more_QMARK_,local){
return (function (){
if(unread_QMARK_){
app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","mark-notification-read","therapist/mark-notification-read",-1431174453),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),new cljs.core.Keyword(null,"account-id","account-id",-860833743).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session()),new cljs.core.Keyword(null,"notification-id","notification-id",17683359),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(n)], null));
} else {
}

return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/cabinet/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id)].join(''));
});})(i__20157,unread_QMARK_,ad_id,n,c__5478__auto__,size__5479__auto__,b__20158,s__20156__$2,temp__5823__auto__,map__20151,map__20151__$1,loading_QMARK_,error,items,unread_count,email_consent_QMARK_,limit,visible,has_more_QMARK_,local))
], null),"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435"], null)], null):null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(n)], null));
})());

var G__20216 = (i__20157 + (1));
i__20157 = G__20216;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20158),app$features$therapist$notifications$notifications_page_$_iter__20155(cljs.core.chunk_rest(s__20156__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20158),null);
}
} else {
var n = cljs.core.first(s__20156__$2);
return cljs.core.cons((function (){var unread_QMARK_ = (new cljs.core.Keyword(null,"read_at","read_at",-582414321).cljs$core$IFn$_invoke$arity$1(n) == null);
var ad_id = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"ad_id","ad_id",-58610671).cljs$core$IFn$_invoke$arity$1(n);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ref_type","ref_type",1577943626).cljs$core$IFn$_invoke$arity$1(n),"ad")){
return new cljs.core.Keyword(null,"ref_id","ref_id",-1701210249).cljs$core$IFn$_invoke$arity$1(n);
} else {
return null;
}
}
})();
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-3.5 space-y-2"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2 text-caption text-ink-muted"], null),((unread_QMARK_)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.badges.status_badge,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"new","new",-2085437848)], null)], null):null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),app.domain.ads.format_date_ru(new cljs.core.Keyword(null,"created_at","created_at",1484050750).cljs$core$IFn$_invoke$arity$1(n))], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink"], null),app.features.therapist.notifications.notification_text(n)], null),(cljs.core.truth_(ad_id)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (unread_QMARK_,ad_id,n,s__20156__$2,temp__5823__auto__,map__20151,map__20151__$1,loading_QMARK_,error,items,unread_count,email_consent_QMARK_,limit,visible,has_more_QMARK_,local){
return (function (){
if(unread_QMARK_){
app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","mark-notification-read","therapist/mark-notification-read",-1431174453),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),new cljs.core.Keyword(null,"account-id","account-id",-860833743).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session()),new cljs.core.Keyword(null,"notification-id","notification-id",17683359),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(n)], null));
} else {
}

return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/cabinet/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id)].join(''));
});})(unread_QMARK_,ad_id,n,s__20156__$2,temp__5823__auto__,map__20151,map__20151__$1,loading_QMARK_,error,items,unread_count,email_consent_QMARK_,limit,visible,has_more_QMARK_,local))
], null),"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435"], null)], null):null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(n)], null));
})(),app$features$therapist$notifications$notifications_page_$_iter__20155(cljs.core.rest(s__20156__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(visible);
})(),((has_more_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"block?","block?",1102479923),true,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.update,new cljs.core.Keyword(null,"limit","limit",-1355822363),cljs.core._PLUS_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(20)], 0));
})], null),"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0435\u0449\u0451"], null):null)], null)
))], null);
})], null));
});

//# sourceMappingURL=app.features.therapist.notifications.js.map
