goog.provide('app.features.guest.ad_detail');
app.features.guest.ad_detail.detail_i18n = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ru","ru",-1755311210),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"write-whatsapp","write-whatsapp",702893024),new cljs.core.Keyword(null,"report","report",1394055010),new cljs.core.Keyword(null,"prev-photo","prev-photo",-915640315),new cljs.core.Keyword(null,"next-photo","next-photo",1405424808),new cljs.core.Keyword(null,"captcha-title","captcha-title",-618146039),new cljs.core.Keyword(null,"photo-label","photo-label",817299179),new cljs.core.Keyword(null,"loading","loading",-737050189),new cljs.core.Keyword(null,"not-found-desc","not-found-desc",1896951411),new cljs.core.Keyword(null,"captcha-confirm","captcha-confirm",1635516052),new cljs.core.Keyword(null,"ad-number","ad-number",505810421),new cljs.core.Keyword(null,"all-ads","all-ads",-310000843),new cljs.core.Keyword(null,"not-found-title","not-found-title",1739541782),new cljs.core.Keyword(null,"captcha-desc","captcha-desc",-1823877736),new cljs.core.Keyword(null,"show-phone","show-phone",-1706187522)],["\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435","\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u0432 WhatsApp","\u041F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u043D\u0430 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435","\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0435 \u0444\u043E\u0442\u043E","\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0435 \u0444\u043E\u0442\u043E","\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435, \u0447\u0442\u043E \u0432\u044B \u043D\u0435 \u0440\u043E\u0431\u043E\u0442","\u0444\u043E\u0442\u043E","\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F\u2026","\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u043E\u043D\u043E \u0441\u043D\u044F\u0442\u043E \u0441 \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438.","\u042F \u043D\u0435 \u0440\u043E\u0431\u043E\u0442 \u2014 \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B","\u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u2116","\u0412\u0441\u0435 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u0410\u0441\u0442\u0430\u043D\u044B","\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E","\u041E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u043E \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u043E\u0432 \u043F\u043E\u0434\u0440\u044F\u0434.","\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0442\u0435\u043B\u0435\u0444\u043E\u043D"]),new cljs.core.Keyword(null,"kk","kk",685757868),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"write-whatsapp","write-whatsapp",702893024),new cljs.core.Keyword(null,"report","report",1394055010),new cljs.core.Keyword(null,"prev-photo","prev-photo",-915640315),new cljs.core.Keyword(null,"next-photo","next-photo",1405424808),new cljs.core.Keyword(null,"captcha-title","captcha-title",-618146039),new cljs.core.Keyword(null,"photo-label","photo-label",817299179),new cljs.core.Keyword(null,"loading","loading",-737050189),new cljs.core.Keyword(null,"not-found-desc","not-found-desc",1896951411),new cljs.core.Keyword(null,"captcha-confirm","captcha-confirm",1635516052),new cljs.core.Keyword(null,"ad-number","ad-number",505810421),new cljs.core.Keyword(null,"all-ads","all-ads",-310000843),new cljs.core.Keyword(null,"not-found-title","not-found-title",1739541782),new cljs.core.Keyword(null,"captcha-desc","captcha-desc",-1823877736),new cljs.core.Keyword(null,"show-phone","show-phone",-1706187522)],["\u0421\u0438\u043F\u0430\u0442\u0442\u0430\u043C\u0430","WhatsApp-\u049B\u0430 \u0436\u0430\u0437\u0443","\u0425\u0430\u0431\u0430\u0440\u043B\u0430\u043D\u0434\u044B\u0440\u0443\u0493\u0430 \u0448\u0430\u0493\u044B\u043C\u0434\u0430\u043D\u0443","\u0410\u043B\u0434\u044B\u04A3\u0493\u044B \u0444\u043E\u0442\u043E","\u041A\u0435\u043B\u0435\u0441\u0456 \u0444\u043E\u0442\u043E","\u0420\u043E\u0431\u043E\u0442 \u0435\u043C\u0435\u0441 \u0435\u043A\u0435\u043D\u0456\u04A3\u0456\u0437\u0434\u0456 \u0440\u0430\u0441\u0442\u0430\u04A3\u044B\u0437","\u0444\u043E\u0442\u043E","\u0425\u0430\u0431\u0430\u0440\u043B\u0430\u043D\u0434\u044B\u0440\u0443 \u0436\u04AF\u043A\u0442\u0435\u043B\u0443\u0434\u0435\u2026","\u041C\u04AF\u043C\u043A\u0456\u043D, \u043E\u043B \u0436\u0430\u0440\u0438\u044F\u043B\u0430\u043D\u044B\u043C\u043D\u0430\u043D \u0430\u043B\u044B\u043D\u0493\u0430\u043D \u0431\u043E\u043B\u0430\u0440.","\u041C\u0435\u043D \u0440\u043E\u0431\u043E\u0442 \u0435\u043C\u0435\u0441\u043F\u0456\u043D \u2014 \u0431\u0430\u0439\u043B\u0430\u043D\u044B\u0441\u0442\u044B \u043A\u04E9\u0440\u0441\u0435\u0442\u0443","\u0445\u0430\u0431\u0430\u0440\u043B\u0430\u043D\u0434\u044B\u0440\u0443 \u2116","\u0410\u0441\u0442\u0430\u043D\u0430\u043D\u044B\u04A3 \u0431\u0430\u0440\u043B\u044B\u049B \u0445\u0430\u0431\u0430\u0440\u043B\u0430\u043D\u0434\u044B\u0440\u0443\u043B\u0430\u0440\u044B","\u0425\u0430\u0431\u0430\u0440\u043B\u0430\u043D\u0434\u044B\u0440\u0443 \u049B\u043E\u043B\u0436\u0435\u0442\u0456\u043C\u0441\u0456\u0437","\u0411\u0430\u0439\u043B\u0430\u043D\u044B\u0441 \u0434\u0435\u0440\u0435\u043A\u0442\u0435\u0440\u0456\u043D\u0435 \u0442\u044B\u043C \u043A\u04E9\u043F \u0441\u04B1\u0440\u0430\u043D\u044B\u0441 \u0436\u0430\u0441\u0430\u043B\u0434\u044B.","\u0422\u0435\u043B\u0435\u0444\u043E\u043D\u0434\u044B \u043A\u04E9\u0440\u0441\u0435\u0442\u0443"])], null);
app.features.guest.ad_detail.dtr = (function app$features$guest$ad_detail$dtr(lang,k){
var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.features.guest.ad_detail.detail_i18n,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [lang,k], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.features.guest.ad_detail.detail_i18n,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ru","ru",-1755311210),k], null));
}
});
app.features.guest.ad_detail.load_ad_detail_BANG_ = (function app$features$guest$ad_detail$load_ad_detail_BANG_(ad_id){
app.features.guest.home.load_districts_BANG_.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"slug","slug",2029314850).cljs$core$IFn$_invoke$arity$1(app.config.default_city));

app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"ad-detail","ad-detail",-983687809),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"loaded-ad-id","loaded-ad-id",1768098464),new cljs.core.Keyword(null,"loading?","loading?",1905707049),new cljs.core.Keyword(null,"photo-index","photo-index",-926292685),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"captcha-required?","captcha-required?",-1597276007),new cljs.core.Keyword(null,"ad","ad",1644742331),new cljs.core.Keyword(null,"contact-loading?","contact-loading?",572671644),new cljs.core.Keyword(null,"contact","contact",609093372),new cljs.core.Keyword(null,"contact-error","contact-error",1345613181)],[ad_id,true,(0),null,false,null,false,null,null]));

return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("catalog","get-ad","catalog/get-ad",-836595242),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"ad-detail","ad-detail",-983687809),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"ad","ad",1644742331),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(resp,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"ad","ad",1644742331)], null)),new cljs.core.Keyword(null,"loaded-ad-id","loaded-ad-id",1768098464),ad_id,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),null], null));
} else {
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"ad-detail","ad-detail",-983687809),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"ad","ad",1644742331),null,new cljs.core.Keyword(null,"loaded-ad-id","loaded-ad-id",1768098464),ad_id,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(resp)], null));
}

return resp;
}));
});
app.features.guest.ad_detail.reveal_contact_BANG_ = (function app$features$guest$ad_detail$reveal_contact_BANG_(var_args){
var G__20133 = arguments.length;
switch (G__20133) {
case 1:
return app.features.guest.ad_detail.reveal_contact_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.features.guest.ad_detail.reveal_contact_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.features.guest.ad_detail.reveal_contact_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (ad_id){
return app.features.guest.ad_detail.reveal_contact_BANG_.cljs$core$IFn$_invoke$arity$2(ad_id,null);
}));

(app.features.guest.ad_detail.reveal_contact_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ad_id,captcha_token){
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"ad-detail","ad-detail",-983687809),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"contact-loading?","contact-loading?",572671644),true,new cljs.core.Keyword(null,"contact-error","contact-error",1345613181),null], null));

return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("catalog","reveal-contact","catalog/reveal-contact",863004133),(function (){var G__20139 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id], null);
if(cljs.core.truth_(captcha_token)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20139,new cljs.core.Keyword(null,"captcha-token","captcha-token",679101003),captcha_token);
} else {
return G__20139;
}
})()).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"ad-detail","ad-detail",-983687809),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"contact","contact",609093372),new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(resp),new cljs.core.Keyword(null,"contact-loading?","contact-loading?",572671644),false,new cljs.core.Keyword(null,"contact-error","contact-error",1345613181),null,new cljs.core.Keyword(null,"captcha-required?","captcha-required?",-1597276007),false], null));
} else {
var err_20217 = new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(resp);
var captcha_QMARK__20218 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"captcha-required","captcha-required",-1148456385),new cljs.core.Keyword(null,"code","code",1586293142).cljs$core$IFn$_invoke$arity$1(err_20217));
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"ad-detail","ad-detail",-983687809),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"contact-loading?","contact-loading?",572671644),false,new cljs.core.Keyword(null,"captcha-required?","captcha-required?",-1597276007),captcha_QMARK__20218,new cljs.core.Keyword(null,"contact-error","contact-error",1345613181),((captcha_QMARK__20218)?null:err_20217)], null));
}

return resp;
}));
}));

(app.features.guest.ad_detail.reveal_contact_BANG_.cljs$lang$maxFixedArity = 2);

app.features.guest.ad_detail.format_whatsapp_url = (function app$features$guest$ad_detail$format_whatsapp_url(phone){
var digits = clojure.string.replace((function (){var or__5002__auto__ = phone;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),/[^\d]/,"");
return ["https://wa.me/",digits].join('');
});
app.features.guest.ad_detail.district_name = (function app$features$guest$ad_detail$district_name(district_slug,lang){
var districts = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(app.state.cache_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"districts","districts",-344357202),new cljs.core.Keyword(null,"slug","slug",2029314850).cljs$core$IFn$_invoke$arity$1(app.config.default_city)], null),cljs.core.PersistentVector.EMPTY);
var found = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20144_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"slug","slug",2029314850).cljs$core$IFn$_invoke$arity$1(p1__20144_SHARP_),district_slug);
}),districts));
var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(found,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"names","names",-1943074658),lang], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var or__5002__auto____$1 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(found,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"names","names",-1943074658),new cljs.core.Keyword(null,"ru","ru",-1755311210)], null));
if(cljs.core.truth_(or__5002__auto____$1)){
return or__5002__auto____$1;
} else {
return district_slug;
}
}
});
app.features.guest.ad_detail.photo_gallery = (function app$features$guest$ad_detail$photo_gallery(photos,title,lang){
var touch_start_x = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var total = cljs.core.count(photos);
var current_idx = (function (){var x__5090__auto__ = (function (){var x__5087__auto__ = (0);
var y__5088__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(app.state.feature_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ad-detail","ad-detail",-983687809),new cljs.core.Keyword(null,"photo-index","photo-index",-926292685)], null),(0));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var y__5091__auto__ = (function (){var x__5087__auto__ = (0);
var y__5088__auto__ = (total - (1));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
var set_idx_BANG_ = (function (idx){
if((total > (0))){
return app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"ad-detail","ad-detail",-983687809),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"photo-index","photo-index",-926292685),cljs.core.mod(idx,total)], null));
} else {
return null;
}
});
if((total === (0))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.cards.photo_placeholder,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"photo-label","photo-label",817299179)),new cljs.core.Keyword(null,"class","class",-2030961996),"w-full h-60 md:h-80"], null)], null);
} else {
var photo = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(photos,current_idx);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"relative select-none",new cljs.core.Keyword(null,"on-touch-start","on-touch-start",447239419),(function (e){
var temp__5823__auto__ = (e.touches[(0)]);
if(cljs.core.truth_(temp__5823__auto__)){
var t = temp__5823__auto__;
return cljs.core.reset_BANG_(touch_start_x,t.clientX);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-touch-end","on-touch-end",1515667389),(function (e){
var temp__5823__auto__ = cljs.core.deref(touch_start_x);
if(cljs.core.truth_(temp__5823__auto__)){
var start_x = temp__5823__auto__;
var temp__5823__auto___20220__$1 = (e.changedTouches[(0)]);
if(cljs.core.truth_(temp__5823__auto___20220__$1)){
var t_20221 = temp__5823__auto___20220__$1;
var dx_20222 = (t_20221.clientX - start_x);
if((Math.abs(dx_20222) > (40))){
set_idx_BANG_((((dx_20222 < (0)))?(current_idx + (1)):(current_idx - (1))));
} else {
}
} else {
}

return cljs.core.reset_BANG_(touch_start_x,null);
} else {
return null;
}
})], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.cards.photo_placeholder,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"src","src",-1651076051),new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(photo),new cljs.core.Keyword(null,"alt","alt",-3214426),title,new cljs.core.Keyword(null,"label","label",1718410804),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"photo-label","photo-label",817299179)))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((current_idx + (1)))," \u0438\u0437 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(total)].join(''),new cljs.core.Keyword(null,"class","class",-2030961996),"w-full h-60 md:h-80"], null)], null),(((total > (1)))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"prev-photo","prev-photo",-915640315)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return set_idx_BANG_((current_idx - (1)));
}),new cljs.core.Keyword(null,"class","class",-2030961996),"absolute left-2 top-1/2 -translate-y-1/2 bg-surface-paper/90 border border-line rounded-full w-8 h-8 flex items-center justify-center text-ink hover:bg-surface-fill"], null),"\u2039"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"next-photo","next-photo",1405424808)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return set_idx_BANG_((current_idx + (1)));
}),new cljs.core.Keyword(null,"class","class",-2030961996),"absolute right-2 top-1/2 -translate-y-1/2 bg-surface-paper/90 border border-line rounded-full w-8 h-8 flex items-center justify-center text-ink hover:bg-surface-fill"], null),"\u203A"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"absolute bottom-2 right-2 bg-ink/75 text-white text-caption px-2 py-0.5 rounded"], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1((current_idx + (1)))," / ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(total)].join('')], null)], null):null)], null);
}
});
app.features.guest.ad_detail.ad_detail_view = (function app$features$guest$ad_detail$ad_detail_view(){
var lang = app.state.current_language();
var lang_prefix = ["/",cljs.core.name(lang)].join('');
var route = app.state.current_route();
var ad_id = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(route,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"ad-id","ad-id",751704740)], null));
var map__20177 = new cljs.core.Keyword(null,"ad-detail","ad-detail",-983687809).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.state.feature_state));
var map__20177__$1 = cljs.core.__destructure_map(map__20177);
var ad = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20177__$1,new cljs.core.Keyword(null,"ad","ad",1644742331));
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20177__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20177__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var contact = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20177__$1,new cljs.core.Keyword(null,"contact","contact",609093372));
var contact_loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20177__$1,new cljs.core.Keyword(null,"contact-loading?","contact-loading?",572671644));
var contact_error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20177__$1,new cljs.core.Keyword(null,"contact-error","contact-error",1345613181));
var captcha_required_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20177__$1,new cljs.core.Keyword(null,"captcha-required?","captcha-required?",-1597276007));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.guest.shared.guest_page_shell,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"back-label","back-label",814976837),app.features.guest.shared.tr(lang,new cljs.core.Keyword(null,"back","back",-417520012)),new cljs.core.Keyword(null,"on-back","on-back",1678532171),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1([lang_prefix,"/astana"].join(''));
})], null),(cljs.core.truth_(loading_QMARK_)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.feedback.loading_indicator,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"label","label",1718410804),app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"loading","loading",-737050189))], null)], null):(cljs.core.truth_((function (){var and__5000__auto__ = error;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad-not-found","ad-not-found",-1704153383),new cljs.core.Keyword(null,"code","code",1586293142).cljs$core$IFn$_invoke$arity$1(error));
} else {
return and__5000__auto__;
}
})())?new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-lg p-6 text-center space-y-3 my-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"section-title","section-title",1261938902).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.typography)], null),app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"not-found-title","not-found-title",1739541782))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink-muted"], null),app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"not-found-desc","not-found-desc",1896951411))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1([lang_prefix,"/astana"].join(''));
})], null),app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"all-ads","all-ads",-310000843))], null)], null)], null):(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.error_banner,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"message","message",-406056002),app.errors.user_message(error),new cljs.core.Keyword(null,"on-retry","on-retry",-610804293),(function (){
return app.features.guest.ad_detail.load_ad_detail_BANG_(ad_id);
})], null)], null):(cljs.core.truth_(ad)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"article","article",-21685045),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-4",new cljs.core.Keyword(null,"data-ad-id","data-ad-id",-152742486),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.guest.ad_detail.photo_gallery,new cljs.core.Keyword(null,"photos","photos",11691538).cljs$core$IFn$_invoke$arity$1(ad),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad),lang], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-lg p-4 md:p-5 space-y-4"], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1.5"], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"section","section",-300141526).cljs$core$IFn$_invoke$arity$1(ad),"top"))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.badges.status_badge,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"top","top",-1856271961)], null)], null)], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"page-title","page-title",-915898735).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.typography)], null),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"therapist_name","therapist_name",-540757208).cljs$core$IFn$_invoke$arity$1(ad))," \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.config.default_city,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"name-ru","name-ru",-1809469037)], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "\u0410\u0441\u0442\u0430\u043D\u0430";
}
})()),", ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(app.features.guest.ad_detail.district_name(new cljs.core.Keyword(null,"district_slug","district_slug",-251241566).cljs$core$IFn$_invoke$arity$1(ad),lang))," \u00B7 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"ad-number","ad-number",505810421))),cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad))].join('')], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2.5"], null),(cljs.core.truth_(contact)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap gap-2.5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"href","href",-793805698),["tel:",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(contact))].join(''),new cljs.core.Keyword(null,"class","class",-2030961996),"inline-flex items-center justify-center rounded-md border border-accent bg-accent text-white font-medium text-body px-4 py-2 hover:opacity-95"], null),new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(contact)], null),((clojure.string.blank_QMARK_(new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189).cljs$core$IFn$_invoke$arity$1(contact)))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"href","href",-793805698),app.features.guest.ad_detail.format_whatsapp_url(new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189).cljs$core$IFn$_invoke$arity$1(contact)),new cljs.core.Keyword(null,"target","target",253001721),"_blank",new cljs.core.Keyword(null,"rel","rel",1378823488),"noopener noreferrer",new cljs.core.Keyword(null,"class","class",-2030961996),"inline-flex items-center justify-center rounded-md border border-line bg-surface-paper text-ink font-medium text-body px-4 py-2 hover:bg-surface-fill"], null),app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"write-whatsapp","write-whatsapp",702893024))], null))], null):new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap gap-2.5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"loading?","loading?",1905707049),contact_loading_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.features.guest.ad_detail.reveal_contact_BANG_.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad));
})], null),app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"show-phone","show-phone",-1706187522))], null),(cljs.core.truth_(new cljs.core.Keyword(null,"has_whatsapp","has_whatsapp",1684155980).cljs$core$IFn$_invoke$arity$1(ad))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),contact_loading_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.features.guest.ad_detail.reveal_contact_BANG_.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad));
})], null),app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"write-whatsapp","write-whatsapp",702893024))], null):null)], null)),(cljs.core.truth_(captcha_required_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data-testid","data-testid",102116723),"contact-captcha"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"warn","warn",-436710552),new cljs.core.Keyword(null,"title","title",636505583),app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"captcha-title","captcha-title",-618146039)),new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"loading?","loading?",1905707049),contact_loading_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.features.guest.ad_detail.reveal_contact_BANG_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad),"mock-human-verified");
})], null),app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"captcha-confirm","captcha-confirm",1635516052))], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"captcha-desc","captcha-desc",-1823877736))], null)], null)], null):null),(cljs.core.truth_(contact_error)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.error_banner,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"message","message",-406056002),app.errors.user_message(contact_error)], null)], null):null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"pt-2 border-t border-line-soft space-y-1.5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"section-title","section-title",1261938902).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.typography)], null),app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"description","description",-1428560544))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink leading-relaxed whitespace-pre-line"], null),new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(ad)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"pt-2 border-t border-line-soft"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),app.router.href.cljs$core$IFn$_invoke$arity$1(["/ad/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad)),"/report"].join('')),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (e){
if(cljs.core.truth_(e)){
e.preventDefault();
} else {
}

return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/ad/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad)),"/report"].join(''));
}),new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted underline underline-offset-2 hover:text-ink"], null),app.features.guest.ad_detail.dtr(lang,new cljs.core.Keyword(null,"report","report",1394055010))], null)], null)], null)], null):null))))], null);
});
app.features.guest.ad_detail.ad_detail_page = (function app$features$guest$ad_detail$ad_detail_page(){
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"guest-ad-detail-page",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_){
var ad_id = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.state.current_route(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"ad-id","ad-id",751704740)], null));
if(cljs.core.truth_(ad_id)){
return app.features.guest.ad_detail.load_ad_detail_BANG_(ad_id);
} else {
return null;
}
}),new cljs.core.Keyword(null,"component-did-update","component-did-update",-1468549173),(function (_,___$1){
var ad_id = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.state.current_route(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"ad-id","ad-id",751704740)], null));
var loaded_id = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app.state.feature_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ad-detail","ad-detail",-983687809),new cljs.core.Keyword(null,"loaded-ad-id","loaded-ad-id",1768098464)], null));
if(cljs.core.truth_((function (){var and__5000__auto__ = ad_id;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(ad_id,loaded_id);
} else {
return and__5000__auto__;
}
})())){
return app.features.guest.ad_detail.load_ad_detail_BANG_(ad_id);
} else {
return null;
}
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),app.features.guest.ad_detail.ad_detail_view], null));
});

//# sourceMappingURL=app.features.guest.ad_detail.js.map
