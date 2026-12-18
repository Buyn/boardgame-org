goog.provide('app.features.staff.moderation');
app.features.staff.moderation.load_moderation_queue_BANG_ = (function app$features$staff$moderation$load_moderation_queue_BANG_(){
var temp__5823__auto__ = new cljs.core.Keyword(null,"staff-id","staff-id",720613785).cljs$core$IFn$_invoke$arity$1(app.state.staff_session());
if(cljs.core.truth_(temp__5823__auto__)){
var staff_id = temp__5823__auto__;
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"staff-mod-queue","staff-mod-queue",1117795458),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"error","error",-978969032),null], null));

return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("staff","get-moderation-queue","staff/get-moderation-queue",-500254770),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"staff-id","staff-id",720613785),staff_id], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
return app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"staff-mod-queue","staff-mod-queue",1117795458),cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(resp),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null], 0)));
} else {
return app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"staff-mod-queue","staff-mod-queue",1117795458),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),app.errors.user_message(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(resp))], null));
}
}));
} else {
return null;
}
});
app.features.staff.moderation.load_moderation_ad_BANG_ = (function app$features$staff$moderation$load_moderation_ad_BANG_(ad_id){
var temp__5823__auto__ = new cljs.core.Keyword(null,"staff-id","staff-id",720613785).cljs$core$IFn$_invoke$arity$1(app.state.staff_session());
if(cljs.core.truth_(temp__5823__auto__)){
var staff_id = temp__5823__auto__;
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"staff-mod-ad","staff-mod-ad",2098146305),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id], null));

return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("staff","get-ad-for-moderation","staff/get-ad-for-moderation",249623025),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"staff-id","staff-id",720613785),staff_id,new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
return app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"staff-mod-ad","staff-mod-ad",2098146305),cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(resp),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id], 0)));
} else {
return app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"staff-mod-ad","staff-mod-ad",2098146305),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id,new cljs.core.Keyword(null,"error","error",-978969032),app.errors.user_message(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(resp))], null));
}
}));
} else {
return null;
}
});
app.features.staff.moderation.moderation_queue_page = (function app$features$staff$moderation$moderation_queue_page(){
var local = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"claiming?","claiming?",-2112544711),false,new cljs.core.Keyword(null,"claim-msg","claim-msg",835823567),null], null));
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_){
return app.features.staff.moderation.load_moderation_queue_BANG_();
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (){
var map__20133 = app.state.get_feature_slice(new cljs.core.Keyword(null,"staff-mod-queue","staff-mod-queue",1117795458));
var map__20133__$1 = cljs.core.__destructure_map(map__20133);
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20133__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20133__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20133__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var update_requests = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20133__$1,new cljs.core.Keyword(null,"update-requests","update-requests",1483759313));
var rules_version = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20133__$1,new cljs.core.Keyword(null,"rules-version","rules-version",-1673730087));
var map__20135 = cljs.core.deref(local);
var map__20135__$1 = cljs.core.__destructure_map(map__20135);
var claiming_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20135__$1,new cljs.core.Keyword(null,"claiming?","claiming?",-2112544711));
var claim_msg = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20135__$1,new cljs.core.Keyword(null,"claim-msg","claim-msg",835823567));
var staff_id = new cljs.core.Keyword(null,"staff-id","staff-id",720613785).cljs$core$IFn$_invoke$arity$1(app.state.staff_session());
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.staff.shared.staff_panel_shell,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"panel","panel",-558637456),new cljs.core.Keyword(null,"moderation","moderation",235258928),new cljs.core.Keyword(null,"active-nav","active-nav",-275650057),new cljs.core.Keyword(null,"mod-queue","mod-queue",-746340205),new cljs.core.Keyword(null,"meta-text","meta-text",-1707028486),(cljs.core.truth_(rules_version)?["\u041F\u0440\u0430\u0432\u0438\u043B\u0430: \u0432\u0435\u0440\u0441\u0438\u044F ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(rules_version)].join(''):null)], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-4"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center justify-between gap-3"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-page-title font-bold text-ink"], null),"\u041E\u0447\u0435\u0440\u0435\u0434\u044C \u043C\u043E\u0434\u0435\u0440\u0430\u0446\u0438\u0438"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"loading?","loading?",1905707049),claiming_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"claiming?","claiming?",-2112544711),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"claim-msg","claim-msg",835823567),null], 0));

return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("staff","claim-next-moderation-item","staff/claim-next-moderation-item",-1602810512),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"staff-id","staff-id",720613785),staff_id], null)).then((function (resp){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"claiming?","claiming?",-2112544711),false);

var temp__5821__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(resp,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"item","item",249373802)], null));
if(cljs.core.truth_(temp__5821__auto__)){
var item = temp__5821__auto__;
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/staff/moderation/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(item))].join(''));
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"claim-msg","claim-msg",835823567),"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0445 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439 \u0432 \u043E\u0447\u0435\u0440\u0435\u0434\u0438 \u043D\u0435\u0442");
}
}));
})], null),"\u0412\u0437\u044F\u0442\u044C \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0435 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435"], null)], null),(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"bad","bad",1127186645)], null),error], null):null),(cljs.core.truth_(claim_msg)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"info","info",-317069002)], null),claim_msg], null):null),(cljs.core.truth_(loading_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink-muted py-6 text-center"], null),"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043E\u0447\u0435\u0440\u0435\u0434\u0438..."], null):new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-6"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-section-title font-bold text-ink"], null),["\u041D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435 (",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(items)),")"].join('')], null),((cljs.core.empty_QMARK_(items))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-4 text-body text-ink-muted"], null),"\u041E\u0447\u0435\u0440\u0435\u0434\u044C \u043D\u043E\u0432\u044B\u0445 \u0438 \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0445 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439 \u043F\u0443\u0441\u0442\u0430."], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2"], null),(function (){var iter__5480__auto__ = (function app$features$staff$moderation$moderation_queue_page_$_iter__20142(s__20143){
return (new cljs.core.LazySeq(null,(function (){
var s__20143__$1 = s__20143;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20143__$1);
if(temp__5823__auto__){
var s__20143__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20143__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20143__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20145 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20144 = (0);
while(true){
if((i__20144 < size__5479__auto__)){
var ad = cljs.core._nth(c__5478__auto__,i__20144);
cljs.core.chunk_append(b__20145,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold text-ink"], null),["\u2116",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad))," \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad))].join('')], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(app.features.therapist.shared.format_district(new cljs.core.Keyword(null,"city_slug","city_slug",2085457380).cljs$core$IFn$_invoke$arity$1(ad),new cljs.core.Keyword(null,"district_slug","district_slug",-251241566).cljs$core$IFn$_invoke$arity$1(ad)))," \u00B7 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E ",app.domain.ads.format_date_ru(new cljs.core.Keyword(null,"updated_at","updated_at",-460224592).cljs$core$IFn$_invoke$arity$1(ad))].join('')], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__20144,ad,c__5478__auto__,size__5479__auto__,b__20145,s__20143__$2,temp__5823__auto__,map__20133,map__20133__$1,loading_QMARK_,error,items,update_requests,rules_version,map__20135,map__20135__$1,claiming_QMARK_,claim_msg,staff_id,local){
return (function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/staff/moderation/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad))].join(''));
});})(i__20144,ad,c__5478__auto__,size__5479__auto__,b__20145,s__20143__$2,temp__5823__auto__,map__20133,map__20133__$1,loading_QMARK_,error,items,update_requests,rules_version,map__20135,map__20135__$1,claiming_QMARK_,claim_msg,staff_id,local))
], null),"\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C"], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad)], null)));

var G__20239 = (i__20144 + (1));
i__20144 = G__20239;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20145),app$features$staff$moderation$moderation_queue_page_$_iter__20142(cljs.core.chunk_rest(s__20143__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20145),null);
}
} else {
var ad = cljs.core.first(s__20143__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold text-ink"], null),["\u2116",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad))," \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad))].join('')], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(app.features.therapist.shared.format_district(new cljs.core.Keyword(null,"city_slug","city_slug",2085457380).cljs$core$IFn$_invoke$arity$1(ad),new cljs.core.Keyword(null,"district_slug","district_slug",-251241566).cljs$core$IFn$_invoke$arity$1(ad)))," \u00B7 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E ",app.domain.ads.format_date_ru(new cljs.core.Keyword(null,"updated_at","updated_at",-460224592).cljs$core$IFn$_invoke$arity$1(ad))].join('')], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (ad,s__20143__$2,temp__5823__auto__,map__20133,map__20133__$1,loading_QMARK_,error,items,update_requests,rules_version,map__20135,map__20135__$1,claiming_QMARK_,claim_msg,staff_id,local){
return (function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/staff/moderation/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad))].join(''));
});})(ad,s__20143__$2,temp__5823__auto__,map__20133,map__20133__$1,loading_QMARK_,error,items,update_requests,rules_version,map__20135,map__20135__$1,claiming_QMARK_,claim_msg,staff_id,local))
], null),"\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C"], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad)], null)),app$features$staff$moderation$moderation_queue_page_$_iter__20142(cljs.core.rest(s__20143__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(items);
})()], null))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-section-title font-bold text-ink"], null),["\u0417\u0430\u043F\u0440\u043E\u0441\u044B \u043D\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 (",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(update_requests)),")"].join('')], null),((cljs.core.empty_QMARK_(update_requests))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-4 text-body text-ink-muted"], null),"\u0417\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u043D\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435\u0442."], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2"], null),(function (){var iter__5480__auto__ = (function app$features$staff$moderation$moderation_queue_page_$_iter__20161(s__20162){
return (new cljs.core.LazySeq(null,(function (){
var s__20162__$1 = s__20162;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20162__$1);
if(temp__5823__auto__){
var s__20162__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20162__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20162__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20164 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20163 = (0);
while(true){
if((i__20163 < size__5479__auto__)){
var ad = cljs.core._nth(c__5478__auto__,i__20163);
cljs.core.chunk_append(b__20164,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold text-ink"], null),["\u2116",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad))," \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad))].join('')], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),["\u0417\u0430\u043F\u0440\u043E\u0441 \u043E\u0442 ",app.domain.ads.format_date_ru(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ad,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883),new cljs.core.Keyword(null,"submitted_at","submitted_at",465764339)], null)))].join('')], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__20163,ad,c__5478__auto__,size__5479__auto__,b__20164,s__20162__$2,temp__5823__auto__,map__20133,map__20133__$1,loading_QMARK_,error,items,update_requests,rules_version,map__20135,map__20135__$1,claiming_QMARK_,claim_msg,staff_id,local){
return (function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/staff/moderation/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad))].join(''));
});})(i__20163,ad,c__5478__auto__,size__5479__auto__,b__20164,s__20162__$2,temp__5823__auto__,map__20133,map__20133__$1,loading_QMARK_,error,items,update_requests,rules_version,map__20135,map__20135__$1,claiming_QMARK_,claim_msg,staff_id,local))
], null),"\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F"], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad)], null)));

var G__20242 = (i__20163 + (1));
i__20163 = G__20242;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20164),app$features$staff$moderation$moderation_queue_page_$_iter__20161(cljs.core.chunk_rest(s__20162__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20164),null);
}
} else {
var ad = cljs.core.first(s__20162__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold text-ink"], null),["\u2116",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad))," \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad))].join('')], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),["\u0417\u0430\u043F\u0440\u043E\u0441 \u043E\u0442 ",app.domain.ads.format_date_ru(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ad,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883),new cljs.core.Keyword(null,"submitted_at","submitted_at",465764339)], null)))].join('')], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (ad,s__20162__$2,temp__5823__auto__,map__20133,map__20133__$1,loading_QMARK_,error,items,update_requests,rules_version,map__20135,map__20135__$1,claiming_QMARK_,claim_msg,staff_id,local){
return (function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/staff/moderation/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad))].join(''));
});})(ad,s__20162__$2,temp__5823__auto__,map__20133,map__20133__$1,loading_QMARK_,error,items,update_requests,rules_version,map__20135,map__20135__$1,claiming_QMARK_,claim_msg,staff_id,local))
], null),"\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F"], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad)], null)),app$features$staff$moderation$moderation_queue_page_$_iter__20161(cljs.core.rest(s__20162__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(update_requests);
})()], null))], null)], null))], null)], null);
})], null));
});
app.features.staff.moderation.moderation_ad_page = (function app$features$staff$moderation$moderation_ad_page(p__20186){
var map__20187 = p__20186;
var map__20187__$1 = cljs.core.__destructure_map(map__20187);
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20187__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var local = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"selected-reasons","selected-reasons",1839993814),cljs.core.PersistentHashSet.EMPTY,new cljs.core.Keyword(null,"comment","comment",532206069),"",new cljs.core.Keyword(null,"submitting?","submitting?",1281507942),false,new cljs.core.Keyword(null,"done-msg","done-msg",1970838361),null,new cljs.core.Keyword(null,"action-error","action-error",-216176891),null], null));
var toggle_reason_BANG_ = (function app$features$staff$moderation$moderation_ad_page_$_toggle_reason_BANG_(rid,checked_QMARK_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.update,new cljs.core.Keyword(null,"selected-reasons","selected-reasons",1839993814),(cljs.core.truth_(checked_QMARK_)?cljs.core.conj:cljs.core.disj),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([rid], 0));
});
var submit_decision_BANG_ = (function app$features$staff$moderation$moderation_ad_page_$_submit_decision_BANG_(decision,pending_update_QMARK_){
var staff_id = new cljs.core.Keyword(null,"staff-id","staff-id",720613785).cljs$core$IFn$_invoke$arity$1(app.state.staff_session());
var map__20200 = cljs.core.deref(local);
var map__20200__$1 = cljs.core.__destructure_map(map__20200);
var selected_reasons = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20200__$1,new cljs.core.Keyword(null,"selected-reasons","selected-reasons",1839993814));
var comment = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20200__$1,new cljs.core.Keyword(null,"comment","comment",532206069));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"submitting?","submitting?",1281507942),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"action-error","action-error",-216176891),null,new cljs.core.Keyword(null,"done-msg","done-msg",1970838361),null], 0));

var op = (cljs.core.truth_(pending_update_QMARK_)?new cljs.core.Keyword("staff","decide-update-request","staff/decide-update-request",-1268784353):new cljs.core.Keyword("staff","decide-moderation","staff/decide-moderation",333774269));
return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(op,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"staff-id","staff-id",720613785),staff_id,new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id,new cljs.core.Keyword(null,"decision","decision",820953053),decision,new cljs.core.Keyword(null,"reason-ids","reason-ids",-1646610827),cljs.core.vec(selected_reasons),new cljs.core.Keyword(null,"comment","comment",532206069),comment], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"submitting?","submitting?",1281507942),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"selected-reasons","selected-reasons",1839993814),cljs.core.PersistentHashSet.EMPTY,new cljs.core.Keyword(null,"comment","comment",532206069),"",new cljs.core.Keyword(null,"done-msg","done-msg",1970838361),(function (){var G__20201 = decision;
var G__20201__$1 = (((G__20201 instanceof cljs.core.Keyword))?G__20201.fqn:null);
switch (G__20201__$1) {
case "approve":
return "\u0420\u0435\u0448\u0435\u043D\u0438\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E: \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u043E.";

break;
case "reject":
return "\u0420\u0435\u0448\u0435\u043D\u0438\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E: \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u043E.";

break;
default:
return "\u0420\u0435\u0448\u0435\u043D\u0438\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E: \u0441\u043A\u0440\u044B\u0442\u043E.";

}
})()], 0));

return app.features.staff.moderation.load_moderation_ad_BANG_(ad_id);
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"submitting?","submitting?",1281507942),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"action-error","action-error",-216176891),app.errors.user_message(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(resp))], 0));
}
}));
});
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_){
return app.features.staff.moderation.load_moderation_ad_BANG_(ad_id);
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (){
var map__20203 = app.state.get_feature_slice(new cljs.core.Keyword(null,"staff-mod-ad","staff-mod-ad",2098146305));
var map__20203__$1 = cljs.core.__destructure_map(map__20203);
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20203__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20203__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var ad = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20203__$1,new cljs.core.Keyword(null,"ad","ad",1644742331));
var history__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20203__$1,new cljs.core.Keyword(null,"history","history",-247395220));
var reports = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20203__$1,new cljs.core.Keyword(null,"reports","reports",1629311767));
var rejection_reasons = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20203__$1,new cljs.core.Keyword(null,"rejection-reasons","rejection-reasons",-533198879));
var rules_version = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20203__$1,new cljs.core.Keyword(null,"rules-version","rules-version",-1673730087));
var map__20204 = cljs.core.deref(local);
var map__20204__$1 = cljs.core.__destructure_map(map__20204);
var selected_reasons = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20204__$1,new cljs.core.Keyword(null,"selected-reasons","selected-reasons",1839993814));
var comment = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20204__$1,new cljs.core.Keyword(null,"comment","comment",532206069));
var submitting_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20204__$1,new cljs.core.Keyword(null,"submitting?","submitting?",1281507942));
var done_msg = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20204__$1,new cljs.core.Keyword(null,"done-msg","done-msg",1970838361));
var action_error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20204__$1,new cljs.core.Keyword(null,"action-error","action-error",-216176891));
var pending_update = new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883).cljs$core$IFn$_invoke$arity$1(ad);
var changes = new cljs.core.Keyword(null,"changes","changes",1492088).cljs$core$IFn$_invoke$arity$1(pending_update);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.staff.shared.staff_panel_shell,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"panel","panel",-558637456),new cljs.core.Keyword(null,"moderation","moderation",235258928),new cljs.core.Keyword(null,"active-nav","active-nav",-275650057),new cljs.core.Keyword(null,"mod-queue","mod-queue",-746340205),new cljs.core.Keyword(null,"meta-text","meta-text",-1707028486),(cljs.core.truth_(rules_version)?["\u041F\u0440\u0430\u0432\u0438\u043B\u0430: \u0432\u0435\u0440\u0441\u0438\u044F ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(rules_version)].join(''):null)], null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-4"], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-3"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/staff/moderation/queue");
})], null),"\u2190 \u041E\u0447\u0435\u0440\u0435\u0434\u044C"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-page-title font-bold text-ink"], null),["\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u2116",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id)].join('')], null),(cljs.core.truth_(ad)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.badges.status_badge,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),app.features.therapist.shared.ad_status_badge_kw(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad))], null)], null):null)], null),(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"bad","bad",1127186645)], null),error], null):null),(cljs.core.truth_(action_error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"bad","bad",1127186645)], null),action_error], null):null),(cljs.core.truth_(done_msg)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"ok","ok",967785236)], null),done_msg], null):null),(cljs.core.truth_(loading_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink-muted py-6 text-center"], null),"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438..."], null):(cljs.core.truth_(ad)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"grid grid-cols-1 lg:grid-cols-3 gap-4"], null),new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"lg:col-span-2 space-y-4"], null),(cljs.core.truth_(pending_update)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border-2 border-accent rounded-xl p-4 space-y-3"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-bold text-ink"], null),"\u0417\u0430\u043F\u0440\u043E\u0441 \u043D\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043D\u043E\u0433\u043E \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F (MD-04)"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"grid grid-cols-1 sm:grid-cols-2 gap-3 text-caption"], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold text-ink-muted"], null),"\u0411\u044B\u043B\u043E (\u043D\u0430 \u0441\u0430\u0439\u0442\u0435)"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold"], null),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"whitespace-pre-line text-ink-muted"], null),new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(ad)], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1 bg-status-warn-soft/50 p-2 rounded-lg"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold text-ink"], null),"\u0421\u0442\u0430\u043D\u0435\u0442 (\u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u043E)"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold"], null),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(changes);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad);
}
})()], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"whitespace-pre-line"], null),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(changes);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(ad);
}
})()], null)], null)], null)], null):null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-4 space-y-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-section-title font-bold text-ink"], null),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink whitespace-pre-line"], null),new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(ad)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted pt-2"], null),["\u0418\u043C\u044F: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"therapist_name","therapist_name",-540757208).cljs$core$IFn$_invoke$arity$1(ad))," \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(app.features.therapist.shared.format_district(new cljs.core.Keyword(null,"city_slug","city_slug",2085457380).cljs$core$IFn$_invoke$arity$1(ad),new cljs.core.Keyword(null,"district_slug","district_slug",-251241566).cljs$core$IFn$_invoke$arity$1(ad)))," \u00B7 \u0422\u0435\u043B: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(ad))].join('')], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-4 space-y-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption font-semibold text-ink-muted"], null),["\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438 (",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"photos","photos",11691538).cljs$core$IFn$_invoke$arity$1(ad))),")"].join('')], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"grid grid-cols-4 gap-2"], null),(function (){var iter__5480__auto__ = (function app$features$staff$moderation$moderation_ad_page_$_iter__20207(s__20208){
return (new cljs.core.LazySeq(null,(function (){
var s__20208__$1 = s__20208;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20208__$1);
if(temp__5823__auto__){
var s__20208__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20208__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20208__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20210 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20209 = (0);
while(true){
if((i__20209 < size__5479__auto__)){
var p = cljs.core._nth(c__5478__auto__,i__20209);
cljs.core.chunk_append(b__20210,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.cards.photo_placeholder,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"aspect-square",new cljs.core.Keyword(null,"label","label",1718410804),(cljs.core.truth_(new cljs.core.Keyword(null,"is_avatar","is_avatar",-1984079392).cljs$core$IFn$_invoke$arity$1(p))?"\u0430\u0432\u0430\u0442\u0430\u0440":"\u0444\u043E\u0442\u043E")], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(p)], null)));

var G__20248 = (i__20209 + (1));
i__20209 = G__20248;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20210),app$features$staff$moderation$moderation_ad_page_$_iter__20207(cljs.core.chunk_rest(s__20208__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20210),null);
}
} else {
var p = cljs.core.first(s__20208__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.cards.photo_placeholder,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"aspect-square",new cljs.core.Keyword(null,"label","label",1718410804),(cljs.core.truth_(new cljs.core.Keyword(null,"is_avatar","is_avatar",-1984079392).cljs$core$IFn$_invoke$arity$1(p))?"\u0430\u0432\u0430\u0442\u0430\u0440":"\u0444\u043E\u0442\u043E")], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(p)], null)),app$features$staff$moderation$moderation_ad_page_$_iter__20207(cljs.core.rest(s__20208__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"photos","photos",11691538).cljs$core$IFn$_invoke$arity$1(ad));
})()], null)], null),((cljs.core.seq(reports))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-status-warn-border rounded-xl p-4 space-y-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold text-ink"], null),["\u0416\u0430\u043B\u043E\u0431\u044B (",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(reports)),")"].join('')], null),(function (){var iter__5480__auto__ = (function app$features$staff$moderation$moderation_ad_page_$_iter__20214(s__20215){
return (new cljs.core.LazySeq(null,(function (){
var s__20215__$1 = s__20215;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20215__$1);
if(temp__5823__auto__){
var s__20215__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20215__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20215__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20217 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20216 = (0);
while(true){
if((i__20216 < size__5479__auto__)){
var rep = cljs.core._nth(c__5478__auto__,i__20216);
cljs.core.chunk_append(b__20217,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),[app.domain.ads.format_date_ru(new cljs.core.Keyword(null,"created_at","created_at",1484050750).cljs$core$IFn$_invoke$arity$1(rep))," \u2014 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"reason","reason",-2070751759).cljs$core$IFn$_invoke$arity$1(rep)),((cljs.core.seq(new cljs.core.Keyword(null,"comment","comment",532206069).cljs$core$IFn$_invoke$arity$1(rep)))?[": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"comment","comment",532206069).cljs$core$IFn$_invoke$arity$1(rep))].join(''):null)].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(rep)], null)));

var G__20249 = (i__20216 + (1));
i__20216 = G__20249;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20217),app$features$staff$moderation$moderation_ad_page_$_iter__20214(cljs.core.chunk_rest(s__20215__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20217),null);
}
} else {
var rep = cljs.core.first(s__20215__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),[app.domain.ads.format_date_ru(new cljs.core.Keyword(null,"created_at","created_at",1484050750).cljs$core$IFn$_invoke$arity$1(rep))," \u2014 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"reason","reason",-2070751759).cljs$core$IFn$_invoke$arity$1(rep)),((cljs.core.seq(new cljs.core.Keyword(null,"comment","comment",532206069).cljs$core$IFn$_invoke$arity$1(rep)))?[": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"comment","comment",532206069).cljs$core$IFn$_invoke$arity$1(rep))].join(''):null)].join('')], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(rep)], null)),app$features$staff$moderation$moderation_ad_page_$_iter__20214(cljs.core.rest(s__20215__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(reports);
})()], null):null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-4 space-y-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold text-ink"], null),"\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043C\u043E\u0434\u0435\u0440\u0430\u0446\u0438\u0438"], null),((cljs.core.empty_QMARK_(history__$1))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),"\u0420\u0435\u0448\u0435\u043D\u0438\u0439 \u0435\u0449\u0451 \u043D\u0435 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u043B\u043E\u0441\u044C."], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2"], null),(function (){var iter__5480__auto__ = (function app$features$staff$moderation$moderation_ad_page_$_iter__20220(s__20221){
return (new cljs.core.LazySeq(null,(function (){
var s__20221__$1 = s__20221;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20221__$1);
if(temp__5823__auto__){
var s__20221__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20221__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20221__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20223 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20222 = (0);
while(true){
if((i__20222 < size__5479__auto__)){
var h = cljs.core._nth(c__5478__auto__,i__20222);
cljs.core.chunk_append(b__20223,cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption border-b border-line-soft pb-2 last:border-b-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold"], null),new cljs.core.Keyword(null,"decision","decision",820953053).cljs$core$IFn$_invoke$arity$1(h)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-ink-muted"], null),[" \u00B7 ",app.domain.ads.format_date_ru(new cljs.core.Keyword(null,"created_at","created_at",1484050750).cljs$core$IFn$_invoke$arity$1(h))].join('')], null),((cljs.core.seq(new cljs.core.Keyword(null,"comment_for_therapist","comment_for_therapist",-496336867).cljs$core$IFn$_invoke$arity$1(h)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-ink-muted mt-0.5"], null),new cljs.core.Keyword(null,"comment_for_therapist","comment_for_therapist",-496336867).cljs$core$IFn$_invoke$arity$1(h)], null):null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(h)], null)));

var G__20250 = (i__20222 + (1));
i__20222 = G__20250;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20223),app$features$staff$moderation$moderation_ad_page_$_iter__20220(cljs.core.chunk_rest(s__20221__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20223),null);
}
} else {
var h = cljs.core.first(s__20221__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption border-b border-line-soft pb-2 last:border-b-0"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold"], null),new cljs.core.Keyword(null,"decision","decision",820953053).cljs$core$IFn$_invoke$arity$1(h)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-ink-muted"], null),[" \u00B7 ",app.domain.ads.format_date_ru(new cljs.core.Keyword(null,"created_at","created_at",1484050750).cljs$core$IFn$_invoke$arity$1(h))].join('')], null),((cljs.core.seq(new cljs.core.Keyword(null,"comment_for_therapist","comment_for_therapist",-496336867).cljs$core$IFn$_invoke$arity$1(h)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-ink-muted mt-0.5"], null),new cljs.core.Keyword(null,"comment_for_therapist","comment_for_therapist",-496336867).cljs$core$IFn$_invoke$arity$1(h)], null):null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(h)], null)),app$features$staff$moderation$moderation_ad_page_$_iter__20220(cljs.core.rest(s__20221__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(history__$1);
})()], null))], null)], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-4 space-y-3 h-fit"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-section-title font-bold text-ink"], null),(cljs.core.truth_(pending_update)?"\u0420\u0435\u0448\u0435\u043D\u0438\u0435 \u043F\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044E":"\u0420\u0435\u0448\u0435\u043D\u0438\u0435 \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u0430")], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption font-semibold text-ink-muted"], null),"\u041F\u0440\u0438\u0447\u0438\u043D\u044B (\u0434\u043B\u044F \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u044F / \u0441\u043A\u0440\u044B\u0442\u0438\u044F)"], null),(function (){var iter__5480__auto__ = (function app$features$staff$moderation$moderation_ad_page_$_iter__20226(s__20227){
return (new cljs.core.LazySeq(null,(function (){
var s__20227__$1 = s__20227;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20227__$1);
if(temp__5823__auto__){
var s__20227__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20227__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20227__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20229 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20228 = (0);
while(true){
if((i__20228 < size__5479__auto__)){
var reason = cljs.core._nth(c__5478__auto__,i__20228);
cljs.core.chunk_append(b__20229,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.checkbox,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),["reason-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(reason))].join(''),new cljs.core.Keyword(null,"checked?","checked?",2024809091),cljs.core.contains_QMARK_(selected_reasons,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(reason)),new cljs.core.Keyword(null,"label","label",1718410804),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(reason,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"labels","labels",-626734591),new cljs.core.Keyword(null,"ru","ru",-1755311210)], null),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(reason)),new cljs.core.Keyword(null,"on-change","on-change",-732046149),((function (i__20228,reason,c__5478__auto__,size__5479__auto__,b__20229,s__20227__$2,temp__5823__auto__,map__20203,map__20203__$1,loading_QMARK_,error,ad,history__$1,reports,rejection_reasons,rules_version,map__20204,map__20204__$1,selected_reasons,comment,submitting_QMARK_,done_msg,action_error,pending_update,changes,local,map__20187,map__20187__$1,ad_id){
return (function (p1__20184_SHARP_){
return toggle_reason_BANG_(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(reason),p1__20184_SHARP_);
});})(i__20228,reason,c__5478__auto__,size__5479__auto__,b__20229,s__20227__$2,temp__5823__auto__,map__20203,map__20203__$1,loading_QMARK_,error,ad,history__$1,reports,rejection_reasons,rules_version,map__20204,map__20204__$1,selected_reasons,comment,submitting_QMARK_,done_msg,action_error,pending_update,changes,local,map__20187,map__20187__$1,ad_id))
], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(reason)], null)));

var G__20251 = (i__20228 + (1));
i__20228 = G__20251;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20229),app$features$staff$moderation$moderation_ad_page_$_iter__20226(cljs.core.chunk_rest(s__20227__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20229),null);
}
} else {
var reason = cljs.core.first(s__20227__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.checkbox,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),["reason-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(reason))].join(''),new cljs.core.Keyword(null,"checked?","checked?",2024809091),cljs.core.contains_QMARK_(selected_reasons,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(reason)),new cljs.core.Keyword(null,"label","label",1718410804),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(reason,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"labels","labels",-626734591),new cljs.core.Keyword(null,"ru","ru",-1755311210)], null),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(reason)),new cljs.core.Keyword(null,"on-change","on-change",-732046149),((function (reason,s__20227__$2,temp__5823__auto__,map__20203,map__20203__$1,loading_QMARK_,error,ad,history__$1,reports,rejection_reasons,rules_version,map__20204,map__20204__$1,selected_reasons,comment,submitting_QMARK_,done_msg,action_error,pending_update,changes,local,map__20187,map__20187__$1,ad_id){
return (function (p1__20184_SHARP_){
return toggle_reason_BANG_(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(reason),p1__20184_SHARP_);
});})(reason,s__20227__$2,temp__5823__auto__,map__20203,map__20203__$1,loading_QMARK_,error,ad,history__$1,reports,rejection_reasons,rules_version,map__20204,map__20204__$1,selected_reasons,comment,submitting_QMARK_,done_msg,action_error,pending_update,changes,local,map__20187,map__20187__$1,ad_id))
], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(reason)], null)),app$features$staff$moderation$moderation_ad_page_$_iter__20226(cljs.core.rest(s__20227__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(rejection_reasons);
})()], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.text_input,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),"mod-comment",new cljs.core.Keyword(null,"label","label",1718410804),"\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439 \u0434\u043B\u044F \u043C\u0430\u0441\u0441\u0430\u0436\u0438\u0441\u0442\u0430",new cljs.core.Keyword(null,"multiline?","multiline?",405422918),true,new cljs.core.Keyword(null,"rows","rows",850049680),(3),new cljs.core.Keyword(null,"value","value",305978217),comment,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__20185_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"comment","comment",532206069),p1__20185_SHARP_);
})], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"block?","block?",1102479923),true,new cljs.core.Keyword(null,"loading?","loading?",1905707049),submitting_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return submit_decision_BANG_(new cljs.core.Keyword(null,"approve","approve",784812935),(!((pending_update == null))));
})], null),"\u041E\u0434\u043E\u0431\u0440\u0438\u0442\u044C"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"danger","danger",-624338030),new cljs.core.Keyword(null,"block?","block?",1102479923),true,new cljs.core.Keyword(null,"loading?","loading?",1905707049),submitting_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return submit_decision_BANG_(new cljs.core.Keyword(null,"reject","reject",1415953113),(!((pending_update == null))));
})], null),"\u041E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C"], null),((((cljs.core.not(pending_update)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"published"))))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"block?","block?",1102479923),true,new cljs.core.Keyword(null,"loading?","loading?",1905707049),submitting_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return submit_decision_BANG_(new cljs.core.Keyword(null,"hide","hide",-596913169),false);
})], null),"\u0421\u043A\u0440\u044B\u0442\u044C \u0441 \u0441\u0430\u0439\u0442\u0430"], null):null)], null)], null)], null):null))], null)], null);
})], null));
});
app.features.staff.moderation.moderation_search_page = (function app$features$staff$moderation$moderation_search_page(){
var local = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"query","query",-1288509510),"",new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"items","items",1031954938),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"searched?","searched?",-255915400),false,new cljs.core.Keyword(null,"error","error",-978969032),null], null));
var run_search_BANG_ = (function app$features$staff$moderation$moderation_search_page_$_run_search_BANG_(e){
if(cljs.core.truth_(e)){
e.preventDefault();
} else {
}

var staff_id = new cljs.core.Keyword(null,"staff-id","staff-id",720613785).cljs$core$IFn$_invoke$arity$1(app.state.staff_session());
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null], 0));

return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("staff","search-ads-moderator","staff/search-ads-moderator",-155974770),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"staff-id","staff-id",720613785),staff_id,new cljs.core.Keyword(null,"query","query",-1288509510),new cljs.core.Keyword(null,"query","query",-1288509510).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(local))], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"searched?","searched?",-255915400),true,new cljs.core.Keyword(null,"items","items",1031954938),new cljs.core.Keyword(null,"items","items",1031954938).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(resp))], 0));
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),app.errors.user_message(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(resp))], 0));
}
}));
});
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_){
return run_search_BANG_(null);
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (){
var map__20233 = cljs.core.deref(local);
var map__20233__$1 = cljs.core.__destructure_map(map__20233);
var query = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20233__$1,new cljs.core.Keyword(null,"query","query",-1288509510));
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20233__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20233__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var searched_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20233__$1,new cljs.core.Keyword(null,"searched?","searched?",-255915400));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20233__$1,new cljs.core.Keyword(null,"error","error",-978969032));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.staff.shared.staff_panel_shell,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"panel","panel",-558637456),new cljs.core.Keyword(null,"moderation","moderation",235258928),new cljs.core.Keyword(null,"active-nav","active-nav",-275650057),new cljs.core.Keyword(null,"mod-search","mod-search",541312637)], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-page-title font-bold text-ink"], null),"\u041F\u043E\u0438\u0441\u043A \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"on-submit","on-submit",1227871159),run_search_BANG_,new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap gap-2 items-end"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex-1 min-w-[220px]"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.text_input,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),"mod-search-q",new cljs.core.Keyword(null,"label","label",1718410804),"ID \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u0438\u043B\u0438 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A",new cljs.core.Keyword(null,"value","value",305978217),query,new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, 1287 \u0438\u043B\u0438 \u043C\u0430\u0441\u0441\u0430\u0436",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__20230_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"query","query",-1288509510),p1__20230_SHARP_);
})], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mb-3"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"submit",new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"loading?","loading?",1905707049),loading_QMARK_], null),"\u041D\u0430\u0439\u0442\u0438"], null)], null)], null),(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"bad","bad",1127186645)], null),error], null):null),(cljs.core.truth_(searched_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2"], null),((cljs.core.empty_QMARK_(items))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink-muted"], null),"\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E."], null):(function (){var iter__5480__auto__ = (function app$features$staff$moderation$moderation_search_page_$_iter__20234(s__20235){
return (new cljs.core.LazySeq(null,(function (){
var s__20235__$1 = s__20235;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20235__$1);
if(temp__5823__auto__){
var s__20235__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20235__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20235__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20237 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20236 = (0);
while(true){
if((i__20236 < size__5479__auto__)){
var ad = cljs.core._nth(c__5478__auto__,i__20236);
cljs.core.chunk_append(b__20237,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold text-ink"], null),["\u2116",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad))," \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad))].join('')], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.badges.status_badge,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),app.features.therapist.shared.ad_status_badge_kw(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad))], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),app.features.therapist.shared.format_district(new cljs.core.Keyword(null,"city_slug","city_slug",2085457380).cljs$core$IFn$_invoke$arity$1(ad),new cljs.core.Keyword(null,"district_slug","district_slug",-251241566).cljs$core$IFn$_invoke$arity$1(ad))], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__20236,ad,c__5478__auto__,size__5479__auto__,b__20237,s__20235__$2,temp__5823__auto__,map__20233,map__20233__$1,query,loading_QMARK_,items,searched_QMARK_,error,local){
return (function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/staff/moderation/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad))].join(''));
});})(i__20236,ad,c__5478__auto__,size__5479__auto__,b__20237,s__20235__$2,temp__5823__auto__,map__20233,map__20233__$1,query,loading_QMARK_,items,searched_QMARK_,error,local))
], null),"\u041E\u0442\u043A\u0440\u044B\u0442\u044C"], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad)], null)));

var G__20252 = (i__20236 + (1));
i__20236 = G__20252;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20237),app$features$staff$moderation$moderation_search_page_$_iter__20234(cljs.core.chunk_rest(s__20235__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20237),null);
}
} else {
var ad = cljs.core.first(s__20235__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold text-ink"], null),["\u2116",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad))," \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad))].join('')], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.badges.status_badge,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),app.features.therapist.shared.ad_status_badge_kw(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad))], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),app.features.therapist.shared.format_district(new cljs.core.Keyword(null,"city_slug","city_slug",2085457380).cljs$core$IFn$_invoke$arity$1(ad),new cljs.core.Keyword(null,"district_slug","district_slug",-251241566).cljs$core$IFn$_invoke$arity$1(ad))], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (ad,s__20235__$2,temp__5823__auto__,map__20233,map__20233__$1,query,loading_QMARK_,items,searched_QMARK_,error,local){
return (function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/staff/moderation/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad))].join(''));
});})(ad,s__20235__$2,temp__5823__auto__,map__20233,map__20233__$1,query,loading_QMARK_,items,searched_QMARK_,error,local))
], null),"\u041E\u0442\u043A\u0440\u044B\u0442\u044C"], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad)], null)),app$features$staff$moderation$moderation_search_page_$_iter__20234(cljs.core.rest(s__20235__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(items);
})())], null):null)], null)], null);
})], null));
});

//# sourceMappingURL=app.features.staff.moderation.js.map
