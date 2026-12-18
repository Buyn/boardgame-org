goog.provide('app.features.therapist.ads');
app.features.therapist.ads.load_my_ads_BANG_ = (function app$features$therapist$ads$load_my_ads_BANG_(){
var temp__5823__auto__ = new cljs.core.Keyword(null,"account-id","account-id",-860833743).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session());
if(cljs.core.truth_(temp__5823__auto__)){
var account_id = temp__5823__auto__;
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"therapist-ads","therapist-ads",-1056931498),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"error","error",-978969032),null], null));

return Promise.all([app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","list-my-ads","therapist/list-my-ads",-366733889),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id], null)),app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","list-notifications","therapist/list-notifications",-2079131032),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id], null))]).then((function (resps){
var ads_resp = (resps[(0)]);
var notif_resp = (resps[(1)]);
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(ads_resp))){
return app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"therapist-ads","therapist-ads",-1056931498),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"items","items",1031954938),new cljs.core.Keyword(null,"items","items",1031954938).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(ads_resp)),new cljs.core.Keyword(null,"placements-by-ad","placements-by-ad",2129087112),new cljs.core.Keyword(null,"placements-by-ad","placements-by-ad",2129087112).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(ads_resp)),new cljs.core.Keyword(null,"decisions-by-ad","decisions-by-ad",316612902),new cljs.core.Keyword(null,"decisions-by-ad","decisions-by-ad",316612902).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(ads_resp)),new cljs.core.Keyword(null,"unread-count","unread-count",1531862965),(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(notif_resp))?new cljs.core.Keyword(null,"unread-count","unread-count",1531862965).cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(notif_resp),(0)):(0))], null));
} else {
return app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"therapist-ads","therapist-ads",-1056931498),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),app.errors.user_message(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(ads_resp))], null));
}
}));
} else {
return null;
}
});
app.features.therapist.ads.load_my_ad_detail_BANG_ = (function app$features$therapist$ads$load_my_ad_detail_BANG_(ad_id){
var temp__5823__auto__ = new cljs.core.Keyword(null,"account-id","account-id",-860833743).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session());
if(cljs.core.truth_(temp__5823__auto__)){
var account_id = temp__5823__auto__;
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"therapist-ad-detail","therapist-ad-detail",-2064794713),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id], null));

return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","get-my-ad","therapist/get-my-ad",1754920466),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id,new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
return app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"therapist-ad-detail","therapist-ad-detail",-2064794713),cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(resp),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id], 0)));
} else {
return app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"therapist-ad-detail","therapist-ad-detail",-2064794713),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id,new cljs.core.Keyword(null,"error","error",-978969032),app.errors.user_message(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(resp))], null));
}
}));
} else {
return null;
}
});
app.features.therapist.ads.placement_summary_for_list = (function app$features$therapist$ads$placement_summary_for_list(ad,placement,now_ms){
var G__20136 = new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad);
switch (G__20136) {
case "rejected":
var rej_ms = (function (){var or__5002__auto__ = app.domain.ads.parse_iso_ms(new cljs.core.Keyword(null,"updated_at","updated_at",-460224592).cljs$core$IFn$_invoke$arity$1(ad));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return now_ms;
}
})();
var deadline_ms = app.domain.ads.compute_correction_deadline_ms.cljs$core$IFn$_invoke$arity$1(rej_ms);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-2 text-caption text-ink space-y-1"], null),(cljs.core.truth_(placement)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),"\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435, \u0441\u0440\u043E\u043A \u043D\u0430\u0447\u043D\u0451\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438."], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold text-status-bad"], null),["\u0418\u0441\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0434\u043E ",app.domain.ads.format_date_ru(deadline_ms),", \u0438\u043D\u0430\u0447\u0435 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u0443\u0434\u0430\u043B\u044F\u0442, \u0430 \u043E\u043F\u043B\u0430\u0442\u0430 \u0432\u0435\u0440\u043D\u0451\u0442\u0441\u044F \u043D\u0430 \u043A\u043E\u0448\u0435\u043B\u0451\u043A."].join('')], null)], null);

break;
case "hidden":
var rej_ms = (function (){var or__5002__auto__ = app.domain.ads.parse_iso_ms(new cljs.core.Keyword(null,"updated_at","updated_at",-460224592).cljs$core$IFn$_invoke$arity$1(ad));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return now_ms;
}
})();
var deadline_ms = app.domain.ads.compute_correction_deadline_ms.cljs$core$IFn$_invoke$arity$1(rej_ms);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-2 text-caption text-status-bad font-semibold"], null),["\u0421\u043A\u0440\u044B\u0442\u043E \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u043C. \u0418\u0441\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0434\u043E ",app.domain.ads.format_date_ru(deadline_ms),"."].join('')], null);

break;
case "published":
var exp_ms = app.domain.ads.parse_iso_ms(new cljs.core.Keyword(null,"ends_at","ends_at",-346372433).cljs$core$IFn$_invoke$arity$1(placement));
var rem_days = app.domain.ads.remaining_days(now_ms,exp_ms);
var soon_QMARK_ = app.domain.ads.expiring_soon_QMARK_(ad,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"expires_at","expires_at",-423028958),new cljs.core.Keyword(null,"ends_at","ends_at",-346372433).cljs$core$IFn$_invoke$arity$1(placement)], null),now_ms);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-2 text-caption text-ink-muted"], null),(cljs.core.truth_(exp_ms)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),["\u0434\u043E ",app.domain.ads.format_date_ru(exp_ms),", \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(rem_days)," \u0434\u043D. "].join('')], null):null),(cljs.core.truth_(soon_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold text-status-warn"], null),"\u0421\u0440\u043E\u043A \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438 \u0437\u0430\u043A\u0430\u043D\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F"], null):null)], null);

break;
case "pending_moderation":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-2 text-caption text-ink-muted"], null),"\u041D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435 \u0443 \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u0430. \u0421\u0440\u043E\u043A \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438 \u043D\u0430\u0447\u043D\u0451\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u044F."], null);

break;
case "deactivated":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-2 text-caption text-ink-muted"], null),"\u0421\u0440\u043E\u043A \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438 \u0438\u0441\u0442\u0451\u043A \u0438\u043B\u0438 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u043D\u044F\u0442\u043E. \u0414\u043B\u044F \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438 \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u0435 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435."], null);

break;
default:
return null;

}
});
app.features.therapist.ads.ad_list_card = (function app$features$therapist$ads$ad_list_card(ad,placement,verified_phones,legal_pending_QMARK_,now_ms){
var ad_id = new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad);
var status = new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad);
var section = new cljs.core.Keyword(null,"section","section",-300141526).cljs$core$IFn$_invoke$arity$1(ad);
var ready_QMARK_ = app.domain.validation.ad_ready_for_moderation_QMARK_(ad,verified_phones);
var soon_QMARK_ = app.domain.ads.expiring_soon_QMARK_(ad,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"expires_at","expires_at",-423028958),new cljs.core.Keyword(null,"ends_at","ends_at",-346372433).cljs$core$IFn$_invoke$arity$1(placement)], null),now_ms);
var box_tone = ((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["hidden",null,"rejected",null], null), null),status))?"border-status-bad-border bg-status-bad-soft/40":(cljs.core.truth_(soon_QMARK_)?"border-status-warn-border bg-status-warn-soft/40":"border-line bg-surface-paper"
));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"article","article",-21685045),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),["rounded-xl border p-3.5 shadow-sm ",box_tone].join('')], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-start gap-3"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.cards.photo_placeholder,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-14 h-14 shrink-0",new cljs.core.Keyword(null,"label","label",1718410804),"\u0444\u043E\u0442\u043E"], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"min-w-0 flex-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"href","href",-793805698),app.router.href.cljs$core$IFn$_invoke$arity$1(["/cabinet/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id)].join('')),new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold text-body text-ink hover:underline block truncate"], null),["\u2116",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id)," \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(((clojure.string.blank_QMARK_(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad)))?"\u0411\u0435\u0437 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0430":new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad)))].join('')], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted mt-0.5"], null),app.features.therapist.shared.format_district(new cljs.core.Keyword(null,"city_slug","city_slug",2085457380).cljs$core$IFn$_invoke$arity$1(ad),new cljs.core.Keyword(null,"district_slug","district_slug",-251241566).cljs$core$IFn$_invoke$arity$1(ad))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-1.5 flex flex-wrap gap-1.5"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.badges.status_badge,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),app.features.therapist.shared.ad_status_badge_kw(status)], null)], null),(cljs.core.truth_(section)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.badges.status_badge,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(section,"top"))?new cljs.core.Keyword(null,"top","top",-1856271961):new cljs.core.Keyword(null,"neutral","neutral",-1941956087)),new cljs.core.Keyword(null,"label","label",1718410804),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(section,"top"))?"\u0422\u043E\u043F":"\u041E\u0431\u044B\u0447\u043D\u044B\u0435")], null)], null):null)], null)], null)], null),app.features.therapist.ads.placement_summary_for_list(ad,placement,now_ms),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-3 flex flex-wrap gap-2"], null),(function (){var G__20154 = status;
switch (G__20154) {
case "rejected":
case "hidden":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/cabinet/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id),"/edit"].join(''));
})], null),"\u0418\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C"], null);

break;
case "published":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/ad/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id)].join(''));
})], null),"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043D\u0430 \u0441\u0430\u0439\u0442\u0435"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"variant","variant",-424354234),(cljs.core.truth_(soon_QMARK_)?new cljs.core.Keyword(null,"primary","primary",817773892):new cljs.core.Keyword(null,"secondary","secondary",-669381460)),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),legal_pending_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/cabinet/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id),"/pay?mode=extend"].join(''));
})], null),"\u041F\u0440\u043E\u0434\u043B\u0438\u0442\u044C"], null)], null);

break;
case "draft":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),(function (){var or__5002__auto__ = (!(ready_QMARK_));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return legal_pending_QMARK_;
}
})(),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/cabinet/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id),"/pay"].join(''));
})], null),"\u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u0430 \u043C\u043E\u0434\u0435\u0440\u0430\u0446\u0438\u044E"], null);

break;
case "deactivated":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),legal_pending_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/cabinet/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id),"/pay"].join(''));
})], null),"\u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u0438 \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u0442\u044C"], null);

break;
default:
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/cabinet/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id)].join(''));
})], null),"\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435"], null);

}
})()], null)], null);
});
app.features.therapist.ads.my_ads_page = (function app$features$therapist$ads$my_ads_page(){
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_){
return app.features.therapist.ads.load_my_ads_BANG_();
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (){
var map__20166 = app.state.get_feature_slice(new cljs.core.Keyword(null,"therapist-ads","therapist-ads",-1056931498));
var map__20166__$1 = cljs.core.__destructure_map(map__20166);
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20166__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20166__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20166__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var placements_by_ad = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20166__$1,new cljs.core.Keyword(null,"placements-by-ad","placements-by-ad",2129087112));
var unread_count = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20166__$1,new cljs.core.Keyword(null,"unread-count","unread-count",1531862965));
var sess = app.state.therapist_session();
var legal_pending_QMARK_ = app.features.therapist.shared.legal_pending_QMARK_();
var now_ms = Date.now();
var sorted_items = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (ad){
var p = cljs.core.get.cljs$core$IFn$_invoke$arity$2(placements_by_ad,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.domain.ads.attention_priority(ad,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"expires_at","expires_at",-423028958),new cljs.core.Keyword(null,"ends_at","ends_at",-346372433).cljs$core$IFn$_invoke$arity$1(p)], null),now_ms),(- new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad))], null);
}),(function (){var or__5002__auto__ = items;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})());
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.shared.therapist_cabinet_shell,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"\u041C\u043E\u0438 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F",new cljs.core.Keyword(null,"unread-count","unread-count",1531862965),(function (){var or__5002__auto__ = unread_count;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})()], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"block?","block?",1102479923),true,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/cabinet/ads/new");
})], null),"\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435"], null),(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"bad","bad",1127186645)], null),error], null):null),(cljs.core.truth_(loading_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink-muted py-6 text-center"], null),"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439..."], null):((cljs.core.empty_QMARK_(sorted_items))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"rounded-xl border border-line bg-surface-paper p-5 text-center space-y-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body font-medium text-ink"], null),"\u0423 \u0432\u0430\u0441 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),"\u0421\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u043F\u0435\u0440\u0432\u043E\u0435 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435, \u0447\u0442\u043E\u0431\u044B \u0440\u0430\u0437\u043C\u0435\u0441\u0442\u0438\u0442\u044C\u0441\u044F \u0432 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0435."], null)], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-3"], null),(function (){var iter__5480__auto__ = (function app$features$therapist$ads$my_ads_page_$_iter__20167(s__20168){
return (new cljs.core.LazySeq(null,(function (){
var s__20168__$1 = s__20168;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20168__$1);
if(temp__5823__auto__){
var s__20168__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20168__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20168__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20170 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20169 = (0);
while(true){
if((i__20169 < size__5479__auto__)){
var ad = cljs.core._nth(c__5478__auto__,i__20169);
cljs.core.chunk_append(b__20170,cljs.core.with_meta(new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.ads.ad_list_card,ad,cljs.core.get.cljs$core$IFn$_invoke$arity$2(placements_by_ad,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(sess)], null),legal_pending_QMARK_,now_ms], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad)], null)));

var G__20260 = (i__20169 + (1));
i__20169 = G__20260;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20170),app$features$therapist$ads$my_ads_page_$_iter__20167(cljs.core.chunk_rest(s__20168__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20170),null);
}
} else {
var ad = cljs.core.first(s__20168__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.ads.ad_list_card,ad,cljs.core.get.cljs$core$IFn$_invoke$arity$2(placements_by_ad,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(sess)], null),legal_pending_QMARK_,now_ms], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad)], null)),app$features$therapist$ads$my_ads_page_$_iter__20167(cljs.core.rest(s__20168__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(sorted_items);
})()], null)))], null);
})], null));
});
app.features.therapist.ads.ad_form_page = (function app$features$therapist$ads$ad_form_page(p__20200){
var map__20201 = p__20200;
var map__20201__$1 = cljs.core.__destructure_map(map__20201);
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20201__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var is_edit_QMARK_ = (!((ad_id == null)));
var local = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"phone","phone",-763596057),new cljs.core.Keyword(null,"loading?","loading?",1905707049),new cljs.core.Keyword(null,"district-slug","district-slug",56729737),new cljs.core.Keyword(null,"sms-code","sms-code",759750316),new cljs.core.Keyword(null,"therapist-name","therapist-name",-647058835),new cljs.core.Keyword(null,"verified-phones","verified-phones",1403763661),new cljs.core.Keyword(null,"districts","districts",-344357202),new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"saving?","saving?",1358427024),new cljs.core.Keyword(null,"sms-error","sms-error",-948947759),new cljs.core.Keyword(null,"photos","photos",11691538),new cljs.core.Keyword(null,"loaded-ad","loaded-ad",-497959309),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"saved-banner","saved-banner",268819994),new cljs.core.Keyword(null,"sms-flow-open?","sms-flow-open?",2141998365),new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189),new cljs.core.Keyword(null,"whatsapp-same?","whatsapp-same?",-1661996226)],["",(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session());
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "+7";
}
})(),is_edit_QMARK_,"","",(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session());
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),cljs.core.PersistentVector.EMPTY,cljs.core.PersistentVector.EMPTY,"",false,null,cljs.core.PersistentVector.EMPTY,null,null,null,false,"",true]));
var load_initial_BANG_ = (function app$features$therapist$ads$ad_form_page_$_load_initial_BANG_(){
var account_id = new cljs.core.Keyword(null,"account-id","account-id",-860833743).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session());
app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("catalog","list-districts","catalog/list-districts",976630910),cljs.core.PersistentArrayMap.EMPTY).then((function (d_resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(d_resp))){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"districts","districts",-344357202),new cljs.core.Keyword(null,"items","items",1031954938).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(d_resp)));
} else {
return null;
}
}));

if(is_edit_QMARK_){
return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","get-my-ad","therapist/get-my-ad",1754920466),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id,new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
var map__20219 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(resp);
var map__20219__$1 = cljs.core.__destructure_map(map__20219);
var ad = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20219__$1,new cljs.core.Keyword(null,"ad","ad",1644742331));
var verified_phones = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20219__$1,new cljs.core.Keyword(null,"verified-phones","verified-phones",1403763661));
var same_wa_QMARK_ = ((clojure.string.blank_QMARK_(new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189).cljs$core$IFn$_invoke$arity$1(ad))) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(app.domain.validation.normalize_phone(new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189).cljs$core$IFn$_invoke$arity$1(ad)),app.domain.validation.normalize_phone(new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(ad)))));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"loaded-ad","loaded-ad",-497959309),ad,new cljs.core.Keyword(null,"verified-phones","verified-phones",1403763661),verified_phones,new cljs.core.Keyword(null,"title","title",636505583),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"description","description",-1428560544),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(ad);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"therapist-name","therapist-name",-647058835),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"therapist_name","therapist_name",-540757208).cljs$core$IFn$_invoke$arity$1(ad);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"district-slug","district-slug",56729737),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"district_slug","district_slug",-251241566).cljs$core$IFn$_invoke$arity$1(ad);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"phone","phone",-763596057),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(ad);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "+7";
}
})(),new cljs.core.Keyword(null,"whatsapp-same?","whatsapp-same?",-1661996226),same_wa_QMARK_,new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189),((same_wa_QMARK_)?"":(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189).cljs$core$IFn$_invoke$arity$1(ad);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})()),new cljs.core.Keyword(null,"photos","photos",11691538),cljs.core.vec((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"photos","photos",11691538).cljs$core$IFn$_invoke$arity$1(ad);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})())], 0));
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),app.errors.user_message(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(resp))], 0));
}
}));
} else {
return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","get-account","therapist/get-account",984547227),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
var acc = new cljs.core.Keyword(null,"account","account",718006320).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(resp));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"verified-phones","verified-phones",1403763661),new cljs.core.Keyword(null,"verified_phones","verified_phones",-738447659).cljs$core$IFn$_invoke$arity$1(acc),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"therapist-name","therapist-name",-647058835),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(acc);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"phone","phone",-763596057),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(acc);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "+7";
}
})()], 0));
} else {
return null;
}
}));
}
});
var add_mock_photo_BANG_ = (function app$features$therapist$ads$ad_form_page_$_add_mock_photo_BANG_(){
var photos = new cljs.core.Keyword(null,"photos","photos",11691538).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(local));
var next_num = (cljs.core.count(photos) + (1));
var new_photo = new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),((9100) + cljs.core.rand_int((8000))),new cljs.core.Keyword(null,"order","order",-1254677256),next_num,new cljs.core.Keyword(null,"is_avatar","is_avatar",-1984079392),cljs.core.empty_QMARK_(photos),new cljs.core.Keyword(null,"pixel_hash","pixel_hash",563600931),["pxh-custom-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(Date.now()),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(next_num)].join(''),new cljs.core.Keyword(null,"status","status",-1997798413),"active"], null);
if((cljs.core.count(photos) < (5))){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.update,new cljs.core.Keyword(null,"photos","photos",11691538),cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new_photo], 0));
} else {
return null;
}
});
var set_avatar_BANG_ = (function app$features$therapist$ads$ad_form_page_$_set_avatar_BANG_(idx){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.update,new cljs.core.Keyword(null,"photos","photos",11691538),(function (ps){
return cljs.core.vec(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (i,p){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p,new cljs.core.Keyword(null,"is_avatar","is_avatar",-1984079392),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(i,idx));
}),ps));
}));
});
var remove_photo_BANG_ = (function app$features$therapist$ads$ad_form_page_$_remove_photo_BANG_(idx){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.update,new cljs.core.Keyword(null,"photos","photos",11691538),(function (ps){
var kept = cljs.core.vec(cljs.core.keep_indexed.cljs$core$IFn$_invoke$arity$2((function (i,p){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(i,idx)){
return p;
} else {
return null;
}
}),ps));
if(((cljs.core.seq(kept)) && (cljs.core.not_any_QMARK_(new cljs.core.Keyword(null,"is_avatar","is_avatar",-1984079392),kept)))){
return cljs.core.assoc_in(kept,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),new cljs.core.Keyword(null,"is_avatar","is_avatar",-1984079392)], null),true);
} else {
return kept;
}
}));
});
var save_ad_BANG_ = (function app$features$therapist$ads$ad_form_page_$_save_ad_BANG_(submit_for_moderation_QMARK_){
var map__20225 = cljs.core.deref(local);
var map__20225__$1 = cljs.core.__destructure_map(map__20225);
var whatsapp = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189));
var whatsapp_same_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"whatsapp-same?","whatsapp-same?",-1661996226));
var description = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"description","description",-1428560544));
var phone = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"phone","phone",-763596057));
var district_slug = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"district-slug","district-slug",56729737));
var therapist_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"therapist-name","therapist-name",-647058835));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"title","title",636505583));
var photos = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"photos","photos",11691538));
var loaded_ad = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"loaded-ad","loaded-ad",-497959309));
var account_id = new cljs.core.Keyword(null,"account-id","account-id",-860833743).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session());
var norm_phone = app.domain.validation.normalize_phone(phone);
var final_wa = (cljs.core.truth_(whatsapp_same_QMARK_)?norm_phone:app.domain.validation.normalize_phone(whatsapp));
var payload = new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"title","title",636505583),title,new cljs.core.Keyword(null,"description","description",-1428560544),description,new cljs.core.Keyword(null,"therapist-name","therapist-name",-647058835),therapist_name,new cljs.core.Keyword(null,"district-slug","district-slug",56729737),((clojure.string.blank_QMARK_(district_slug))?null:district_slug),new cljs.core.Keyword(null,"phone","phone",-763596057),norm_phone,new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189),final_wa,new cljs.core.Keyword(null,"photos","photos",11691538),photos], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"saving?","saving?",1358427024),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"saved-banner","saved-banner",268819994),null], 0));

if(is_edit_QMARK_){
return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","update-ad","therapist/update-ad",-834146971),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id,new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id,new cljs.core.Keyword(null,"version","version",425292698),new cljs.core.Keyword(null,"version","version",425292698).cljs$core$IFn$_invoke$arity$1(loaded_ad),new cljs.core.Keyword(null,"submit-for-moderation?","submit-for-moderation?",-1457472841),submit_for_moderation_QMARK_,new cljs.core.Keyword(null,"changes","changes",1492088),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"title","title",636505583),title,new cljs.core.Keyword(null,"description","description",-1428560544),description,new cljs.core.Keyword(null,"therapist_name","therapist_name",-540757208),therapist_name,new cljs.core.Keyword(null,"district_slug","district_slug",-251241566),((clojure.string.blank_QMARK_(district_slug))?null:district_slug),new cljs.core.Keyword(null,"phone","phone",-763596057),norm_phone,new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189),final_wa,new cljs.core.Keyword(null,"photos","photos",11691538),photos], null)], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
var updated = new cljs.core.Keyword(null,"ad","ad",1644742331).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(resp));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"saving?","saving?",1358427024),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"loaded-ad","loaded-ad",-497959309),updated,new cljs.core.Keyword(null,"saved-banner","saved-banner",268819994),(cljs.core.truth_(submit_for_moderation_QMARK_)?"\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u044B \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u0443.":"\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B.")], 0));
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"saving?","saving?",1358427024),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),app.errors.user_message(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(resp))], 0));
}
}));
} else {
return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","create-ad","therapist/create-ad",1462624215),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload,new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
var created = new cljs.core.Keyword(null,"ad","ad",1644742331).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(resp));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"saving?","saving?",1358427024),false);

return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/cabinet/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(created))].join(''));
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"saving?","saving?",1358427024),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),app.errors.user_message(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(resp))], 0));
}
}));
}
});
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_){
return load_initial_BANG_();
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (){
var map__20226 = cljs.core.deref(local);
var map__20226__$1 = cljs.core.__destructure_map(map__20226);
var saved_banner = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"saved-banner","saved-banner",268819994));
var whatsapp = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189));
var sms_flow_open_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"sms-flow-open?","sms-flow-open?",2141998365));
var whatsapp_same_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"whatsapp-same?","whatsapp-same?",-1661996226));
var description = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"description","description",-1428560544));
var phone = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"phone","phone",-763596057));
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var district_slug = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"district-slug","district-slug",56729737));
var sms_code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"sms-code","sms-code",759750316));
var therapist_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"therapist-name","therapist-name",-647058835));
var verified_phones = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"verified-phones","verified-phones",1403763661));
var districts = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"districts","districts",-344357202));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"title","title",636505583));
var saving_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"saving?","saving?",1358427024));
var sms_error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"sms-error","sms-error",-948947759));
var photos = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"photos","photos",11691538));
var loaded_ad = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"loaded-ad","loaded-ad",-497959309));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var norm_phone = app.domain.validation.normalize_phone(phone);
var phone_verified_QMARK_ = cljs.core.some((function (p1__20186_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(app.domain.validation.normalize_phone(new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(p1__20186_SHARP_)),norm_phone);
}),verified_phones);
var draft_snapshot = new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"title","title",636505583),title,new cljs.core.Keyword(null,"description","description",-1428560544),description,new cljs.core.Keyword(null,"therapist_name","therapist_name",-540757208),therapist_name,new cljs.core.Keyword(null,"city_slug","city_slug",2085457380),"astana",new cljs.core.Keyword(null,"district_slug","district_slug",-251241566),district_slug,new cljs.core.Keyword(null,"phone","phone",-763596057),norm_phone,new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189),(cljs.core.truth_(whatsapp_same_QMARK_)?norm_phone:whatsapp),new cljs.core.Keyword(null,"photos","photos",11691538),photos], null);
var missing = app.domain.validation.validate_ad_for_moderation(draft_snapshot,verified_phones);
var published_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(loaded_ad),"published");
var needs_recheck_QMARK_ = cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["hidden",null,"rejected",null], null), null),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(loaded_ad));
return new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.shared.therapist_cabinet_shell,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),((is_edit_QMARK_)?["\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u2116",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id)].join(''):"\u041D\u043E\u0432\u043E\u0435 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435"),new cljs.core.Keyword(null,"back-label","back-label",814976837),"\u041D\u0430\u0437\u0430\u0434",new cljs.core.Keyword(null,"on-back","on-back",1678532171),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(((is_edit_QMARK_)?["/cabinet/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id)].join(''):"/cabinet"));
})], null),(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"bad","bad",1127186645)], null),error], null):null),(cljs.core.truth_(saved_banner)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"ok","ok",967785236)], null),saved_banner], null):null),((published_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"info","info",-317069002)], null),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043E. \u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043D\u0430 \u0441\u0430\u0439\u0442\u0435 \u043F\u043E\u0441\u043B\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u043C, \u0434\u043E \u044D\u0442\u043E\u0433\u043E \u0433\u043E\u0441\u0442\u0438 \u0432\u0438\u0434\u044F\u0442 \u043F\u0440\u0435\u0436\u043D\u044E\u044E \u0432\u0435\u0440\u0441\u0438\u044E. \u0421\u0440\u043E\u043A \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438 \u0438\u0434\u0451\u0442."], null):null),((((is_edit_QMARK_) && (cljs.core.seq(missing))))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"warn","warn",-436710552),new cljs.core.Keyword(null,"title","title",636505583),"\u0427\u0442\u043E\u0431\u044B \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u0430 \u043C\u043E\u0434\u0435\u0440\u0430\u0446\u0438\u044E, \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435:"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ul","ul",-1349521403),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"list-disc pl-5 text-caption space-y-0.5"], null),(function (){var iter__5480__auto__ = (function app$features$therapist$ads$ad_form_page_$_iter__20227(s__20228){
return (new cljs.core.LazySeq(null,(function (){
var s__20228__$1 = s__20228;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20228__$1);
if(temp__5823__auto__){
var s__20228__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20228__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20228__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20230 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20229 = (0);
while(true){
if((i__20229 < size__5479__auto__)){
var m = cljs.core._nth(c__5478__auto__,i__20229);
cljs.core.chunk_append(b__20230,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),m], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),m], null)));

var G__20261 = (i__20229 + (1));
i__20229 = G__20261;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20230),app$features$therapist$ads$ad_form_page_$_iter__20227(cljs.core.chunk_rest(s__20228__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20230),null);
}
} else {
var m = cljs.core.first(s__20228__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),m], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),m], null)),app$features$therapist$ads$ad_form_page_$_iter__20227(cljs.core.rest(s__20228__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(missing);
})()], null)], null):null),(cljs.core.truth_(loading_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink-muted py-6 text-center"], null),"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0444\u043E\u0440\u043C\u044B..."], null):new cljs.core.PersistentVector(null, 12, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-4 space-y-3"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.text_input,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),"ad-title",new cljs.core.Keyword(null,"label","label",1718410804),"\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u00B7 10\u201370 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432",new cljs.core.Keyword(null,"value","value",305978217),title,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__20190_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"title","title",636505583),p1__20190_SHARP_);
})], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.text_input,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),"ad-desc",new cljs.core.Keyword(null,"label","label",1718410804),"\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u00B7 50\u20133000 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432 (\u0443\u0441\u043B\u0443\u0433\u0438, \u0432\u0438\u0434\u044B \u043C\u0430\u0441\u0441\u0430\u0436\u0430, \u0444\u043E\u0440\u043C\u0430\u0442 \u0438 \u0446\u0435\u043D\u044B)",new cljs.core.Keyword(null,"multiline?","multiline?",405422918),true,new cljs.core.Keyword(null,"rows","rows",850049680),(5),new cljs.core.Keyword(null,"value","value",305978217),description,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__20191_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"description","description",-1428560544),p1__20191_SHARP_);
})], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.text_input,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),"ad-name",new cljs.core.Keyword(null,"label","label",1718410804),"\u0418\u043C\u044F",new cljs.core.Keyword(null,"value","value",305978217),therapist_name,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__20192_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"therapist-name","therapist-name",-647058835),p1__20192_SHARP_);
})], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.text_input,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),"ad-city",new cljs.core.Keyword(null,"label","label",1718410804),"\u0413\u043E\u0440\u043E\u0434",new cljs.core.Keyword(null,"value","value",305978217),"\u0410\u0441\u0442\u0430\u043D\u0430",new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),true], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.select_input,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),"ad-district",new cljs.core.Keyword(null,"label","label",1718410804),"\u0420\u0430\u0439\u043E\u043D",new cljs.core.Keyword(null,"value","value",305978217),district_slug,new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0440\u0430\u0439\u043E\u043D",new cljs.core.Keyword(null,"options","options",99638489),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (d){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"slug","slug",2029314850).cljs$core$IFn$_invoke$arity$1(d),new cljs.core.Keyword(null,"label","label",1718410804),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(d,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"ru","ru",-1755311210)], null),new cljs.core.Keyword(null,"slug","slug",2029314850).cljs$core$IFn$_invoke$arity$1(d))], null);
}),districts),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__20193_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"district-slug","district-slug",56729737),p1__20193_SHARP_);
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.text_input,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),"ad-phone",new cljs.core.Keyword(null,"label","label",1718410804),"\u0422\u0435\u043B\u0435\u0444\u043E\u043D",new cljs.core.Keyword(null,"type","type",1174270348),"tel",new cljs.core.Keyword(null,"value","value",305978217),phone,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__20194_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"phone","phone",-763596057),p1__20194_SHARP_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"sms-flow-open?","sms-flow-open?",2141998365),false], 0));
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center gap-2 -mt-1 mb-2"], null),(cljs.core.truth_(phone_verified_QMARK_)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.badges.status_badge,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"ok","ok",967785236),new cljs.core.Keyword(null,"label","label",1718410804),"\u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D"], null)], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.badges.status_badge,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"warn","warn",-436710552),new cljs.core.Keyword(null,"label","label",1718410804),"\u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"sms-flow-open?","sms-flow-open?",2141998365),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"sms-error","sms-error",-948947759),null], 0));
})], null),"\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u043F\u043E SMS"], null)], null))], null)], null),(cljs.core.truth_(sms_flow_open_QMARK_)?new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"rounded-lg border border-line bg-surface-fill p-3 space-y-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),"\u0414\u0435\u043C\u043E-\u043A\u043E\u0434 \u0438\u0437 SMS: 123456"], null),(cljs.core.truth_(sms_error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"bad","bad",1127186645)], null),sms_error], null):null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.text_input,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),"ad-phone-sms-code",new cljs.core.Keyword(null,"label","label",1718410804),"\u041A\u043E\u0434 \u0438\u0437 SMS (6 \u0446\u0438\u0444\u0440)",new cljs.core.Keyword(null,"value","value",305978217),sms_code,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__20195_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"sms-code","sms-code",759750316),p1__20195_SHARP_);
})], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(sms_code),"123456")){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(local,(function (p1__20196_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.update.cljs$core$IFn$_invoke$arity$4(p1__20196_SHARP_,new cljs.core.Keyword(null,"verified-phones","verified-phones",1403763661),cljs.core.conj,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"phone","phone",-763596057),norm_phone], null)),new cljs.core.Keyword(null,"sms-flow-open?","sms-flow-open?",2141998365),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"sms-code","sms-code",759750316),"",new cljs.core.Keyword(null,"sms-error","sms-error",-948947759),null], 0));
}));
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"sms-error","sms-error",-948947759),"\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043A\u043E\u0434 (\u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 123456)");
}
})], null),"\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u043D\u043E\u043C\u0435\u0440"], null)], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.checkbox,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),"ad-wa-same",new cljs.core.Keyword(null,"label","label",1718410804),"WhatsApp: \u044D\u0442\u043E\u0442 \u0436\u0435 \u043D\u043E\u043C\u0435\u0440",new cljs.core.Keyword(null,"checked?","checked?",2024809091),whatsapp_same_QMARK_,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__20197_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"whatsapp-same?","whatsapp-same?",-1661996226),p1__20197_SHARP_);
})], null)], null),(cljs.core.truth_(whatsapp_same_QMARK_)?null:new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.text_input,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),"ad-wa",new cljs.core.Keyword(null,"label","label",1718410804),"\u041D\u043E\u043C\u0435\u0440 WhatsApp",new cljs.core.Keyword(null,"type","type",1174270348),"tel",new cljs.core.Keyword(null,"value","value",305978217),whatsapp,new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),"+7 701 123 45 67",new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__20198_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189),p1__20198_SHARP_);
})], null)], null))], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2 pt-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption font-medium text-ink-muted"], null),["\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438 \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(photos))," \u0438\u0437 5"].join('')], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"grid grid-cols-3 gap-2"], null),(function (){var iter__5480__auto__ = (function app$features$therapist$ads$ad_form_page_$_iter__20231(s__20232){
return (new cljs.core.LazySeq(null,(function (){
var s__20232__$1 = s__20232;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20232__$1);
if(temp__5823__auto__){
var s__20232__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20232__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20232__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20234 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20233 = (0);
while(true){
if((i__20233 < size__5479__auto__)){
var vec__20236 = cljs.core._nth(c__5478__auto__,i__20233);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20236,(0),null);
var photo = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20236,(1),null);
cljs.core.chunk_append(b__20234,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"relative rounded-lg border border-line bg-surface-fill p-2 text-center space-y-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption font-semibold text-ink"], null),(cljs.core.truth_(new cljs.core.Keyword(null,"is_avatar","is_avatar",-1984079392).cljs$core$IFn$_invoke$arity$1(photo))?"\u0410\u0432\u0430\u0442\u0430\u0440":["\u0424\u043E\u0442\u043E ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((idx + (1)))].join(''))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col gap-1"], null),(cljs.core.truth_(new cljs.core.Keyword(null,"is_avatar","is_avatar",-1984079392).cljs$core$IFn$_invoke$arity$1(photo))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),"text-[11px] text-accent underline",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__20233,vec__20236,idx,photo,c__5478__auto__,size__5479__auto__,b__20234,s__20232__$2,temp__5823__auto__,map__20226,map__20226__$1,saved_banner,whatsapp,sms_flow_open_QMARK_,whatsapp_same_QMARK_,description,phone,loading_QMARK_,district_slug,sms_code,therapist_name,verified_phones,districts,title,saving_QMARK_,sms_error,photos,loaded_ad,error,norm_phone,phone_verified_QMARK_,draft_snapshot,missing,published_QMARK_,needs_recheck_QMARK_,is_edit_QMARK_,local,map__20201,map__20201__$1,ad_id){
return (function (){
return set_avatar_BANG_(idx);
});})(i__20233,vec__20236,idx,photo,c__5478__auto__,size__5479__auto__,b__20234,s__20232__$2,temp__5823__auto__,map__20226,map__20226__$1,saved_banner,whatsapp,sms_flow_open_QMARK_,whatsapp_same_QMARK_,description,phone,loading_QMARK_,district_slug,sms_code,therapist_name,verified_phones,districts,title,saving_QMARK_,sms_error,photos,loaded_ad,error,norm_phone,phone_verified_QMARK_,draft_snapshot,missing,published_QMARK_,needs_recheck_QMARK_,is_edit_QMARK_,local,map__20201,map__20201__$1,ad_id))
], null),"\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u0433\u043B\u0430\u0432\u043D\u044B\u043C"], null)),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),"text-[11px] text-status-bad underline",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__20233,vec__20236,idx,photo,c__5478__auto__,size__5479__auto__,b__20234,s__20232__$2,temp__5823__auto__,map__20226,map__20226__$1,saved_banner,whatsapp,sms_flow_open_QMARK_,whatsapp_same_QMARK_,description,phone,loading_QMARK_,district_slug,sms_code,therapist_name,verified_phones,districts,title,saving_QMARK_,sms_error,photos,loaded_ad,error,norm_phone,phone_verified_QMARK_,draft_snapshot,missing,published_QMARK_,needs_recheck_QMARK_,is_edit_QMARK_,local,map__20201,map__20201__$1,ad_id){
return (function (){
return remove_photo_BANG_(idx);
});})(i__20233,vec__20236,idx,photo,c__5478__auto__,size__5479__auto__,b__20234,s__20232__$2,temp__5823__auto__,map__20226,map__20226__$1,saved_banner,whatsapp,sms_flow_open_QMARK_,whatsapp_same_QMARK_,description,phone,loading_QMARK_,district_slug,sms_code,therapist_name,verified_phones,districts,title,saving_QMARK_,sms_error,photos,loaded_ad,error,norm_phone,phone_verified_QMARK_,draft_snapshot,missing,published_QMARK_,needs_recheck_QMARK_,is_edit_QMARK_,local,map__20201,map__20201__$1,ad_id))
], null),"\u0423\u0434\u0430\u043B\u0438\u0442\u044C"], null)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(photo);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return idx;
}
})()], null)));

var G__20262 = (i__20233 + (1));
i__20233 = G__20262;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20234),app$features$therapist$ads$ad_form_page_$_iter__20231(cljs.core.chunk_rest(s__20232__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20234),null);
}
} else {
var vec__20239 = cljs.core.first(s__20232__$2);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20239,(0),null);
var photo = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20239,(1),null);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"relative rounded-lg border border-line bg-surface-fill p-2 text-center space-y-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption font-semibold text-ink"], null),(cljs.core.truth_(new cljs.core.Keyword(null,"is_avatar","is_avatar",-1984079392).cljs$core$IFn$_invoke$arity$1(photo))?"\u0410\u0432\u0430\u0442\u0430\u0440":["\u0424\u043E\u0442\u043E ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((idx + (1)))].join(''))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col gap-1"], null),(cljs.core.truth_(new cljs.core.Keyword(null,"is_avatar","is_avatar",-1984079392).cljs$core$IFn$_invoke$arity$1(photo))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),"text-[11px] text-accent underline",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (vec__20239,idx,photo,s__20232__$2,temp__5823__auto__,map__20226,map__20226__$1,saved_banner,whatsapp,sms_flow_open_QMARK_,whatsapp_same_QMARK_,description,phone,loading_QMARK_,district_slug,sms_code,therapist_name,verified_phones,districts,title,saving_QMARK_,sms_error,photos,loaded_ad,error,norm_phone,phone_verified_QMARK_,draft_snapshot,missing,published_QMARK_,needs_recheck_QMARK_,is_edit_QMARK_,local,map__20201,map__20201__$1,ad_id){
return (function (){
return set_avatar_BANG_(idx);
});})(vec__20239,idx,photo,s__20232__$2,temp__5823__auto__,map__20226,map__20226__$1,saved_banner,whatsapp,sms_flow_open_QMARK_,whatsapp_same_QMARK_,description,phone,loading_QMARK_,district_slug,sms_code,therapist_name,verified_phones,districts,title,saving_QMARK_,sms_error,photos,loaded_ad,error,norm_phone,phone_verified_QMARK_,draft_snapshot,missing,published_QMARK_,needs_recheck_QMARK_,is_edit_QMARK_,local,map__20201,map__20201__$1,ad_id))
], null),"\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u0433\u043B\u0430\u0432\u043D\u044B\u043C"], null)),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),"text-[11px] text-status-bad underline",new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (vec__20239,idx,photo,s__20232__$2,temp__5823__auto__,map__20226,map__20226__$1,saved_banner,whatsapp,sms_flow_open_QMARK_,whatsapp_same_QMARK_,description,phone,loading_QMARK_,district_slug,sms_code,therapist_name,verified_phones,districts,title,saving_QMARK_,sms_error,photos,loaded_ad,error,norm_phone,phone_verified_QMARK_,draft_snapshot,missing,published_QMARK_,needs_recheck_QMARK_,is_edit_QMARK_,local,map__20201,map__20201__$1,ad_id){
return (function (){
return remove_photo_BANG_(idx);
});})(vec__20239,idx,photo,s__20232__$2,temp__5823__auto__,map__20226,map__20226__$1,saved_banner,whatsapp,sms_flow_open_QMARK_,whatsapp_same_QMARK_,description,phone,loading_QMARK_,district_slug,sms_code,therapist_name,verified_phones,districts,title,saving_QMARK_,sms_error,photos,loaded_ad,error,norm_phone,phone_verified_QMARK_,draft_snapshot,missing,published_QMARK_,needs_recheck_QMARK_,is_edit_QMARK_,local,map__20201,map__20201__$1,ad_id))
], null),"\u0423\u0434\u0430\u043B\u0438\u0442\u044C"], null)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(photo);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return idx;
}
})()], null)),app$features$therapist$ads$ad_form_page_$_iter__20231(cljs.core.rest(s__20232__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,photos));
})(),(((cljs.core.count(photos) < (5)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),add_mock_photo_BANG_,new cljs.core.Keyword(null,"class","class",-2030961996),"aspect-square rounded-lg border-2 border-dashed border-line-strong text-caption text-ink-muted hover:text-ink hover:border-accent flex items-center justify-center p-2"], null),"+ \u0434\u043E\u0431\u0430\u0432\u0438\u0442\u044C"], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),"JPEG, PNG \u0438\u043B\u0438 WebP, \u0434\u043E 5 \u041C\u0411. \u041F\u0435\u0440\u0432\u0430\u044F \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044F \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u0430\u0432\u0430\u0442\u0430\u0440\u043E\u043C."], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"pt-2 flex flex-wrap gap-2"], null),((published_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"block?","block?",1102479923),true,new cljs.core.Keyword(null,"loading?","loading?",1905707049),saving_QMARK_,new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),cljs.core.boolean$(cljs.core.seq(missing)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return save_ad_BANG_(true);
})], null),"\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"block?","block?",1102479923),true,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/cabinet/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id)].join(''));
})], null),"\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F"], null)], null):((needs_recheck_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"block?","block?",1102479923),true,new cljs.core.Keyword(null,"loading?","loading?",1905707049),saving_QMARK_,new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),cljs.core.boolean$(cljs.core.seq(missing)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return save_ad_BANG_(true);
})], null),"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"block?","block?",1102479923),true,new cljs.core.Keyword(null,"loading?","loading?",1905707049),saving_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return save_ad_BANG_(false);
})], null),"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0431\u0435\u0437 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438"], null)], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"block?","block?",1102479923),true,new cljs.core.Keyword(null,"loading?","loading?",1905707049),saving_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return save_ad_BANG_(false);
})], null),((is_edit_QMARK_)?"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A":"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C")], null)
))], null)], null))], null);
})], null));
});
app.features.therapist.ads.ad_detail_page = (function app$features$therapist$ads$ad_detail_page(p__20246){
var map__20247 = p__20246;
var map__20247__$1 = cljs.core.__destructure_map(map__20247);
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20247__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var local = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"modal","modal",-1031880850),null,new cljs.core.Keyword(null,"confirm-checked?","confirm-checked?",-337402431),false,new cljs.core.Keyword(null,"submitting?","submitting?",1281507942),false,new cljs.core.Keyword(null,"action-error","action-error",-216176891),null], null));
var open_modal_BANG_ = (function app$features$therapist$ads$ad_detail_page_$_open_modal_BANG_(kind){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"modal","modal",-1031880850),kind,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"confirm-checked?","confirm-checked?",-337402431),false,new cljs.core.Keyword(null,"action-error","action-error",-216176891),null], 0));
});
var close_modal_BANG_ = (function app$features$therapist$ads$ad_detail_page_$_close_modal_BANG_(){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"modal","modal",-1031880850),null,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"confirm-checked?","confirm-checked?",-337402431),false,new cljs.core.Keyword(null,"action-error","action-error",-216176891),null], 0));
});
var confirm_deactivate_BANG_ = (function app$features$therapist$ads$ad_detail_page_$_confirm_deactivate_BANG_(){
var account_id = new cljs.core.Keyword(null,"account-id","account-id",-860833743).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session());
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"submitting?","submitting?",1281507942),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"action-error","action-error",-216176891),null], 0));

return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","deactivate-ad","therapist/deactivate-ad",808212676),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id,new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"submitting?","submitting?",1281507942),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"modal","modal",-1031880850),null], 0));

return app.features.therapist.ads.load_my_ad_detail_BANG_(ad_id);
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"submitting?","submitting?",1281507942),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"action-error","action-error",-216176891),app.errors.user_message(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(resp))], 0));
}
}));
});
var confirm_delete_BANG_ = (function app$features$therapist$ads$ad_detail_page_$_confirm_delete_BANG_(){
var account_id = new cljs.core.Keyword(null,"account-id","account-id",-860833743).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session());
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"submitting?","submitting?",1281507942),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"action-error","action-error",-216176891),null], 0));

return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","delete-ad","therapist/delete-ad",2076987316),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id,new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"submitting?","submitting?",1281507942),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"modal","modal",-1031880850),null], 0));

return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/cabinet");
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(local,cljs.core.assoc,new cljs.core.Keyword(null,"submitting?","submitting?",1281507942),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"action-error","action-error",-216176891),app.errors.user_message(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(resp))], 0));
}
}));
});
var withdraw_update_BANG_ = (function app$features$therapist$ads$ad_detail_page_$_withdraw_update_BANG_(){
var account_id = new cljs.core.Keyword(null,"account-id","account-id",-860833743).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session());
return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("therapist","withdraw-update","therapist/withdraw-update",1498129603),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id,new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
return app.features.therapist.ads.load_my_ad_detail_BANG_(ad_id);
} else {
return null;
}
}));
});
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_){
return app.features.therapist.ads.load_my_ad_detail_BANG_(ad_id);
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),(function (){
var detail = app.state.get_feature_slice(new cljs.core.Keyword(null,"therapist-ad-detail","therapist-ad-detail",-2064794713));
var map__20248 = detail;
var map__20248__$1 = cljs.core.__destructure_map(map__20248);
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20248__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20248__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var ad = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20248__$1,new cljs.core.Keyword(null,"ad","ad",1644742331));
var placement = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20248__$1,new cljs.core.Keyword(null,"placement","placement",768366651));
var latest_decision = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20248__$1,new cljs.core.Keyword(null,"latest-decision","latest-decision",-110767984));
var rejection_reasons = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20248__$1,new cljs.core.Keyword(null,"rejection-reasons","rejection-reasons",-533198879));
var map__20249 = cljs.core.deref(local);
var map__20249__$1 = cljs.core.__destructure_map(map__20249);
var modal = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20249__$1,new cljs.core.Keyword(null,"modal","modal",-1031880850));
var confirm_checked_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20249__$1,new cljs.core.Keyword(null,"confirm-checked?","confirm-checked?",-337402431));
var submitting_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20249__$1,new cljs.core.Keyword(null,"submitting?","submitting?",1281507942));
var action_error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20249__$1,new cljs.core.Keyword(null,"action-error","action-error",-216176891));
var legal_pending_QMARK_ = app.features.therapist.shared.legal_pending_QMARK_();
var now_ms = Date.now();
var status = new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad);
var actions = (cljs.core.truth_(ad)?app.domain.ads.available_actions(ad,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"legal-pending?","legal-pending?",-661458988),legal_pending_QMARK_], null)):null);
var reason_labels = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.juxt.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092),(function (p1__20243_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(p1__20243_SHARP_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"labels","labels",-626734591),new cljs.core.Keyword(null,"ru","ru",-1755311210)], null),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(p1__20243_SHARP_));
})),rejection_reasons));
var exp_ms = app.domain.ads.parse_iso_ms(new cljs.core.Keyword(null,"ends_at","ends_at",-346372433).cljs$core$IFn$_invoke$arity$1(placement));
var rem_days = app.domain.ads.remaining_days(now_ms,exp_ms);
var total_paid = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627),new cljs.core.Keyword(null,"parts","parts",849007691).cljs$core$IFn$_invoke$arity$1(placement)));
var total_days = (function (){var x__5087__auto__ = (1);
var y__5088__auto__ = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"duration_days","duration_days",-933956682),new cljs.core.Keyword(null,"parts","parts",849007691).cljs$core$IFn$_invoke$arity$1(placement)));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var norm_placement = (cljs.core.truth_(placement)?new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"total_paid_kzt","total_paid_kzt",208407877),total_paid,new cljs.core.Keyword(null,"total_days","total_days",-659562506),total_days,new cljs.core.Keyword(null,"published_at","published_at",317200560),new cljs.core.Keyword(null,"started_at","started_at",856896776).cljs$core$IFn$_invoke$arity$1(placement),new cljs.core.Keyword(null,"expires_at","expires_at",-423028958),new cljs.core.Keyword(null,"ends_at","ends_at",-346372433).cljs$core$IFn$_invoke$arity$1(placement)], null):null);
var forfeited_kzt = app.domain.ads.compute_forfeited_kzt(norm_placement,now_ms);
var refund_kzt = app.domain.ads.compute_refund_kzt(ad,norm_placement,now_ms);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.shared.therapist_cabinet_shell,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"title","title",636505583),["\u2116",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id)].join(''),new cljs.core.Keyword(null,"back-label","back-label",814976837),"\u041D\u0430\u0437\u0430\u0434",new cljs.core.Keyword(null,"on-back","on-back",1678532171),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/cabinet");
})], null),(cljs.core.truth_(loading_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink-muted py-6 text-center"], null),"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F..."], null):(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"bad","bad",1127186645)], null),error], null):(cljs.core.truth_(ad)?new cljs.core.PersistentVector(null, 11, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-4"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center justify-between gap-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-page-title font-bold text-ink"], null),((clojure.string.blank_QMARK_(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad)))?"\u0411\u0435\u0437 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0430":new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.badges.status_badge,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),app.features.therapist.shared.ad_status_badge_kw(status)], null)], null)], null),((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["hidden",null,"rejected",null], null), null),status))?(function (){var rej_ms = (function (){var or__5002__auto__ = app.domain.ads.parse_iso_ms(new cljs.core.Keyword(null,"created_at","created_at",1484050750).cljs$core$IFn$_invoke$arity$1(latest_decision));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var or__5002__auto____$1 = app.domain.ads.parse_iso_ms(new cljs.core.Keyword(null,"updated_at","updated_at",-460224592).cljs$core$IFn$_invoke$arity$1(ad));
if(cljs.core.truth_(or__5002__auto____$1)){
return or__5002__auto____$1;
} else {
return now_ms;
}
}
})();
var deadline_ms = app.domain.ads.compute_correction_deadline_ms.cljs$core$IFn$_invoke$arity$1(rej_ms);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"bad","bad",1127186645),new cljs.core.Keyword(null,"title","title",636505583),"\u0417\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u044F \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u0430"], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2"], null),((cljs.core.seq(new cljs.core.Keyword(null,"reasons","reasons",572104841).cljs$core$IFn$_invoke$arity$1(latest_decision)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ul","ul",-1349521403),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"list-disc pl-5 text-caption"], null),(function (){var iter__5480__auto__ = (function app$features$therapist$ads$ad_detail_page_$_iter__20250(s__20251){
return (new cljs.core.LazySeq(null,(function (){
var s__20251__$1 = s__20251;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20251__$1);
if(temp__5823__auto__){
var s__20251__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20251__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20251__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20253 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20252 = (0);
while(true){
if((i__20252 < size__5479__auto__)){
var r = cljs.core._nth(c__5478__auto__,i__20252);
cljs.core.chunk_append(b__20253,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),cljs.core.get.cljs$core$IFn$_invoke$arity$3(reason_labels,r,r)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),r], null)));

var G__20263 = (i__20252 + (1));
i__20252 = G__20263;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20253),app$features$therapist$ads$ad_detail_page_$_iter__20250(cljs.core.chunk_rest(s__20251__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20253),null);
}
} else {
var r = cljs.core.first(s__20251__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),cljs.core.get.cljs$core$IFn$_invoke$arity$3(reason_labels,r,r)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),r], null)),app$features$therapist$ads$ad_detail_page_$_iter__20250(cljs.core.rest(s__20251__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"reasons","reasons",572104841).cljs$core$IFn$_invoke$arity$1(latest_decision));
})()], null):null),((clojure.string.blank_QMARK_(new cljs.core.Keyword(null,"comment","comment",532206069).cljs$core$IFn$_invoke$arity$1(latest_decision)))?null:new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"em","em",707813035),"\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439: "], null),new cljs.core.Keyword(null,"comment","comment",532206069).cljs$core$IFn$_invoke$arity$1(latest_decision)], null)),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption font-semibold"], null),["\u0418\u0441\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0434\u043E ",app.domain.ads.format_date_ru(deadline_ms),". \u0418\u043D\u0430\u0447\u0435 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u0443\u0434\u0430\u043B\u044F\u0442, \u0430 \u043D\u0430 \u043A\u043E\u0448\u0435\u043B\u0451\u043A \u0432\u0435\u0440\u043D\u0451\u0442\u0441\u044F ",(((refund_kzt > (0)))?app.domain.money.format_kzt(refund_kzt):"\u0432\u0441\u044F \u043E\u043F\u043B\u0430\u0442\u0430 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u044F"),"."].join('')], null)], null)], null);
})():null),(cljs.core.truth_(new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883).cljs$core$IFn$_invoke$arity$1(ad))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"info","info",-317069002)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap items-center justify-between gap-2"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),"\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435. \u0414\u043E \u0440\u0435\u0448\u0435\u043D\u0438\u044F \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u0430 \u043D\u0430 \u0441\u0430\u0439\u0442\u0435 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0442\u0435\u043A\u0443\u0449\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F."], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-accent underline font-medium",new cljs.core.Keyword(null,"on-click","on-click",1632826543),withdraw_update_BANG_], null),"\u041E\u0442\u043E\u0437\u0432\u0430\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F"], null)], null)], null):null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-4 space-y-1"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption font-semibold text-ink-muted"], null),"\u0420\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u0438 \u0441\u0440\u043E\u043A"], null),(cljs.core.truth_(placement)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink"], null),[((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"section","section",-300141526).cljs$core$IFn$_invoke$arity$1(placement),"top"))?"\u0422\u043E\u043F":"\u041E\u0431\u044B\u0447\u043D\u044B\u0435")," \u00B7 ",(cljs.core.truth_(exp_ms)?["\u0434\u043E ",app.domain.ads.format_date_ru(exp_ms),", \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(rem_days)," \u0434\u043D."].join(''):["\u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(total_days)," \u0434\u043D., \u0441\u0440\u043E\u043A \u043D\u0430\u0447\u043D\u0451\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438"].join(''))].join('')], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink-muted"], null),"\u0420\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043D\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043E"], null))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-4 space-y-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption font-semibold text-ink-muted"], null),"\u0414\u0430\u043D\u043D\u044B\u0435 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dl","dl",-2140151713),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-body"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dt","dt",-368444759),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),"\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dd","dd",-1340437629),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-ink whitespace-pre-line"], null),new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(ad)], null)], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dt","dt",-368444759),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),"\u0418\u043C\u044F"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dd","dd",-1340437629),new cljs.core.Keyword(null,"therapist_name","therapist_name",-540757208).cljs$core$IFn$_invoke$arity$1(ad)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dt","dt",-368444759),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),"\u0413\u043E\u0440\u043E\u0434, \u0440\u0430\u0439\u043E\u043D"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dd","dd",-1340437629),app.features.therapist.shared.format_district(new cljs.core.Keyword(null,"city_slug","city_slug",2085457380).cljs$core$IFn$_invoke$arity$1(ad),new cljs.core.Keyword(null,"district_slug","district_slug",-251241566).cljs$core$IFn$_invoke$arity$1(ad))], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dt","dt",-368444759),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),"\u0422\u0435\u043B\u0435\u0444\u043E\u043D"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dd","dd",-1340437629),new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(ad)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dt","dt",-368444759),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),"WhatsApp"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dd","dd",-1340437629),((clojure.string.blank_QMARK_(new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189).cljs$core$IFn$_invoke$arity$1(ad)))?"\u041D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u043E":new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189).cljs$core$IFn$_invoke$arity$1(ad))], null)], null)], null)], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-4 space-y-2"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption font-semibold text-ink-muted"], null),["\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438 (",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(new cljs.core.Keyword(null,"photos","photos",11691538).cljs$core$IFn$_invoke$arity$1(ad))),")"].join('')], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"grid grid-cols-4 gap-2"], null),(function (){var iter__5480__auto__ = (function app$features$therapist$ads$ad_detail_page_$_iter__20254(s__20255){
return (new cljs.core.LazySeq(null,(function (){
var s__20255__$1 = s__20255;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20255__$1);
if(temp__5823__auto__){
var s__20255__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20255__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20255__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20257 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20256 = (0);
while(true){
if((i__20256 < size__5479__auto__)){
var p = cljs.core._nth(c__5478__auto__,i__20256);
cljs.core.chunk_append(b__20257,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.cards.photo_placeholder,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"aspect-square",new cljs.core.Keyword(null,"label","label",1718410804),(cljs.core.truth_(new cljs.core.Keyword(null,"is_avatar","is_avatar",-1984079392).cljs$core$IFn$_invoke$arity$1(p))?"\u0430\u0432\u0430\u0442\u0430\u0440":"\u0444\u043E\u0442\u043E")], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(p)], null)));

var G__20264 = (i__20256 + (1));
i__20256 = G__20264;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20257),app$features$therapist$ads$ad_detail_page_$_iter__20254(cljs.core.chunk_rest(s__20255__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20257),null);
}
} else {
var p = cljs.core.first(s__20255__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.cards.photo_placeholder,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"aspect-square",new cljs.core.Keyword(null,"label","label",1718410804),(cljs.core.truth_(new cljs.core.Keyword(null,"is_avatar","is_avatar",-1984079392).cljs$core$IFn$_invoke$arity$1(p))?"\u0430\u0432\u0430\u0442\u0430\u0440":"\u0444\u043E\u0442\u043E")], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(p)], null)),app$features$therapist$ads$ad_detail_page_$_iter__20254(cljs.core.rest(s__20255__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"photos","photos",11691538).cljs$core$IFn$_invoke$arity$1(ad));
})()], null)], null),new cljs.core.PersistentVector(null, 9, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap gap-2"], null),((cljs.core.contains_QMARK_(actions,new cljs.core.Keyword(null,"view-public","view-public",-1226292608)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/ad/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id)].join(''));
})], null),"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043D\u0430 \u0441\u0430\u0439\u0442\u0435"], null):null),((cljs.core.contains_QMARK_(actions,new cljs.core.Keyword(null,"extend","extend",1836484006)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/cabinet/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id),"/pay?mode=extend"].join(''));
})], null),"\u041F\u0440\u043E\u0434\u043B\u0438\u0442\u044C"], null):null),((cljs.core.contains_QMARK_(actions,new cljs.core.Keyword(null,"boost","boost",-673419773)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/cabinet/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id),"/pay?mode=boost"].join(''));
})], null),"\u041F\u043E\u0434\u043D\u044F\u0442\u044C"], null):null),((cljs.core.contains_QMARK_(actions,new cljs.core.Keyword(null,"pay-and-publish","pay-and-publish",-2031663372)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/cabinet/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id),"/pay"].join(''));
})], null),"\u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u0438 \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u0442\u044C"], null):null),((cljs.core.contains_QMARK_(actions,new cljs.core.Keyword(null,"edit","edit",-1641834166)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["hidden",null,"rejected",null], null), null),status))?new cljs.core.Keyword(null,"primary","primary",817773892):new cljs.core.Keyword(null,"secondary","secondary",-669381460)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/cabinet/ads/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id),"/edit"].join(''));
})], null),((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["hidden",null,"rejected",null], null), null),status))?"\u0418\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C":"\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C")], null):null),((cljs.core.contains_QMARK_(actions,new cljs.core.Keyword(null,"deactivate","deactivate",-1313810707)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return open_modal_BANG_(new cljs.core.Keyword(null,"deactivate","deactivate",-1313810707));
})], null),"\u0414\u0435\u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u0442\u044C"], null):null),((cljs.core.contains_QMARK_(actions,new cljs.core.Keyword(null,"delete","delete",-1768633620)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"danger","danger",-624338030),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return open_modal_BANG_(new cljs.core.Keyword(null,"delete","delete",-1768633620));
})], null),"\u0423\u0434\u0430\u043B\u0438\u0442\u044C"], null):null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.modals.modal,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"open?","open?",1238443125),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(modal,new cljs.core.Keyword(null,"deactivate","deactivate",-1313810707)),new cljs.core.Keyword(null,"title","title",636505583),"\u0414\u0435\u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435?",new cljs.core.Keyword(null,"on-close","on-close",-761178394),close_modal_BANG_], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-3"], null),(cljs.core.truth_(action_error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"bad","bad",1127186645)], null),action_error], null):null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ul","ul",-1349521403),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"list-disc pl-5 text-caption space-y-1"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),["\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u2116",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id)," \u0431\u0443\u0434\u0435\u0442 \u0441\u043D\u044F\u0442\u043E \u0441 \u0441\u0430\u0439\u0442\u0430."].join('')], null),(((rem_days > (0)))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),["\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E \u0435\u0449\u0451 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(rem_days)," \u0434\u043D. \u041E\u043D\u0438 \u0441\u0433\u043E\u0440\u044F\u0442 \u0431\u0435\u0437 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430 (\u2248 ",app.domain.money.format_kzt(forfeited_kzt),")."].join('')], null):null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),"\u0427\u0442\u043E\u0431\u044B \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u0442\u044C \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u043D\u043E\u0432\u0430, \u043D\u0443\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u043E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u0437\u0430\u043D\u043E\u0432\u043E."], null),(cljs.core.truth_(new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883).cljs$core$IFn$_invoke$arity$1(ad))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),"\u041D\u0435\u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435 \u0431\u0443\u0434\u0443\u0442 \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u044B."], null):null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.checkbox,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),"deact-confirm",new cljs.core.Keyword(null,"checked?","checked?",2024809091),confirm_checked_QMARK_,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__20244_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"confirm-checked?","confirm-checked?",-337402431),p1__20244_SHARP_);
}),new cljs.core.Keyword(null,"label","label",1718410804),"\u041F\u043E\u043D\u0438\u043C\u0430\u044E, \u0447\u0442\u043E \u043E\u0441\u0442\u0430\u0432\u0448\u0438\u0439\u0441\u044F \u0441\u0440\u043E\u043A \u0441\u0433\u043E\u0440\u0438\u0442 \u0431\u0435\u0437 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430"], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex gap-2 justify-end"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"on-click","on-click",1632826543),close_modal_BANG_], null),"\u041E\u0442\u043C\u0435\u043D\u0430"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"danger","danger",-624338030),new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),cljs.core.not(confirm_checked_QMARK_),new cljs.core.Keyword(null,"loading?","loading?",1905707049),submitting_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),confirm_deactivate_BANG_], null),"\u0414\u0435\u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u0442\u044C"], null)], null)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.modals.modal,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"open?","open?",1238443125),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(modal,new cljs.core.Keyword(null,"delete","delete",-1768633620)),new cljs.core.Keyword(null,"title","title",636505583),"\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435?",new cljs.core.Keyword(null,"on-close","on-close",-761178394),close_modal_BANG_], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-3"], null),(cljs.core.truth_(action_error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"bad","bad",1127186645)], null),action_error], null):null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ul","ul",-1349521403),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"list-disc pl-5 text-caption space-y-1"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),["\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u2116",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ad_id)," \u0431\u0443\u0434\u0435\u0442 \u0443\u0434\u0430\u043B\u0435\u043D\u043E. \u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0435\u0433\u043E \u0431\u0443\u0434\u0435\u0442 \u043D\u0435\u043B\u044C\u0437\u044F."].join('')], null),(((refund_kzt > (0)))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),["\u041D\u0430 \u043A\u043E\u0448\u0435\u043B\u0451\u043A \u0432\u0435\u0440\u043D\u0451\u0442\u0441\u044F ",app.domain.money.format_kzt(refund_kzt),"."].join('')], null):((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(status,"published"))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),"\u041E\u0441\u0442\u0430\u0432\u0448\u0438\u0439\u0441\u044F \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0439 \u0441\u0440\u043E\u043A \u0441\u0433\u043E\u0440\u0438\u0442 \u0431\u0435\u0437 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430."], null):null)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),"\u041D\u043E\u043C\u0435\u0440 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0431\u0443\u0434\u0435\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C\u0441\u044F. \u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438 \u043C\u043E\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0432 \u043D\u043E\u0432\u043E\u0435 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435."], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.checkbox,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),"del-confirm",new cljs.core.Keyword(null,"checked?","checked?",2024809091),confirm_checked_QMARK_,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__20245_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(local,cljs.core.assoc,new cljs.core.Keyword(null,"confirm-checked?","confirm-checked?",-337402431),p1__20245_SHARP_);
}),new cljs.core.Keyword(null,"label","label",1718410804),"\u041F\u043E\u043D\u0438\u043C\u0430\u044E, \u0447\u0442\u043E \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435\u043B\u044C\u0437\u044F \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C"], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex gap-2 justify-end"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"on-click","on-click",1632826543),close_modal_BANG_], null),"\u041E\u0442\u043C\u0435\u043D\u0430"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"danger","danger",-624338030),new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),cljs.core.not(confirm_checked_QMARK_),new cljs.core.Keyword(null,"loading?","loading?",1905707049),submitting_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),confirm_delete_BANG_], null),"\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435"], null)], null)], null)], null)], null):null)))], null);
})], null));
});

//# sourceMappingURL=app.features.therapist.ads.js.map
