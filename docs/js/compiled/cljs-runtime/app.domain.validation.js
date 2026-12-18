goog.provide('app.domain.validation');
/**
 * Normalizes a Kazakhstan phone string to E.164 (+7XXXXXXXXXX) if possible.
 * Accepts formats like '+7 701 123-45-67', '87011234567', '77011234567'.
 */
app.domain.validation.normalize_phone = (function app$domain$validation$normalize_phone(raw){
var digits = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.re_seq(/\d/,cljs.core.str.cljs$core$IFn$_invoke$arity$1(raw)));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((11),cljs.core.count(digits))) && (((clojure.string.starts_with_QMARK_(digits,"7")) || (clojure.string.starts_with_QMARK_(digits,"8")))))){
return ["+7",cljs.core.subs.cljs$core$IFn$_invoke$arity$2(digits,(1))].join('');
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((10),cljs.core.count(digits))) && (clojure.string.starts_with_QMARK_(digits,"7")))){
return ["+7",cljs.core.str.cljs$core$IFn$_invoke$arity$1(digits)].join('');
} else {
return clojure.string.trim(cljs.core.str.cljs$core$IFn$_invoke$arity$1(raw));

}
}
});
app.domain.validation.valid_phone_QMARK_ = (function app$domain$validation$valid_phone_QMARK_(s){
return cljs.core.boolean$((function (){var and__5000__auto__ = typeof s === 'string';
if(and__5000__auto__){
return cljs.core.re_matches(/^\+7\d{10}$/,app.domain.validation.normalize_phone(s));
} else {
return and__5000__auto__;
}
})());
});
app.domain.validation.valid_email_QMARK_ = (function app$domain$validation$valid_email_QMARK_(s){
return cljs.core.boolean$((function (){var and__5000__auto__ = typeof s === 'string';
if(and__5000__auto__){
return cljs.core.re_matches(/^[^@\s]+@[^@\s]+\.[^@\s]+$/,clojure.string.trim(s));
} else {
return and__5000__auto__;
}
})());
});
/**
 * Password must be at least 8 characters and include both a letter and a digit.
 */
app.domain.validation.valid_password_QMARK_ = (function app$domain$validation$valid_password_QMARK_(s){
return cljs.core.boolean$((function (){var and__5000__auto__ = typeof s === 'string';
if(and__5000__auto__){
var and__5000__auto____$1 = (cljs.core.count(s) >= (8));
if(and__5000__auto____$1){
var and__5000__auto____$2 = cljs.core.re_find(/[A-Za-zА-Яа-яЁё]/,s);
if(cljs.core.truth_(and__5000__auto____$2)){
return cljs.core.re_find(/\d/,s);
} else {
return and__5000__auto____$2;
}
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
})());
});
/**
 * Masks a phone number like +7 ••• ••• 45 67.
 */
app.domain.validation.mask_phone = (function app$domain$validation$mask_phone(phone){
var norm = app.domain.validation.normalize_phone(phone);
if(cljs.core.truth_(cljs.core.re_matches(/^\+7\d{10}$/,norm))){
return ["+7 \u2022\u2022\u2022 \u2022\u2022\u2022 ",cljs.core.subs.cljs$core$IFn$_invoke$arity$3(norm,(8),(10))," ",cljs.core.subs.cljs$core$IFn$_invoke$arity$3(norm,(10),(12))].join('');
} else {
var or__5002__auto__ = phone;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
}
});
/**
 * Masks an e-mail like a•••@mail.kz.
 */
app.domain.validation.mask_email = (function app$domain$validation$mask_email(email){
var trimmed = clojure.string.trim((function (){var or__5002__auto__ = email;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var vec__20074 = clojure.string.split.cljs$core$IFn$_invoke$arity$3(trimmed,/@/,(2));
var local = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20074,(0),null);
var domain = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20074,(1),null);
if((((!(clojure.string.blank_QMARK_(local)))) && ((!(clojure.string.blank_QMARK_(domain)))))){
return [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(local,(0),(1)),"\u2022\u2022\u2022@",cljs.core.str.cljs$core$IFn$_invoke$arity$1(domain)].join('');
} else {
return trimmed;
}
});
app.domain.validation.active_photos = (function app$domain$validation$active_photos(ad){
return cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__20087_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("deleted",new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20087_SHARP_));
}),new cljs.core.Keyword(null,"photos","photos",11691538).cljs$core$IFn$_invoke$arity$1(ad)));
});
/**
 * Returns a vector of human-readable Russian missing/invalid requirements
 * needed before an ad can be sent to moderation.
 */
app.domain.validation.validate_ad_for_moderation = (function app$domain$validation$validate_ad_for_moderation(ad,verified_phones){
var title = clojure.string.trim((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var desc = clojure.string.trim((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"description","description",-1428560544).cljs$core$IFn$_invoke$arity$1(ad);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var therapist_name = clojure.string.trim((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"therapist_name","therapist_name",-540757208).cljs$core$IFn$_invoke$arity$1(ad);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var city = clojure.string.trim((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"city_slug","city_slug",2085457380).cljs$core$IFn$_invoke$arity$1(ad);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var district = clojure.string.trim((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"district_slug","district_slug",-251241566).cljs$core$IFn$_invoke$arity$1(ad);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var phone = app.domain.validation.normalize_phone(new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(ad));
var whatsapp = clojure.string.trim((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189).cljs$core$IFn$_invoke$arity$1(ad);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var photos = app.domain.validation.active_photos(ad);
var verified_set = cljs.core.set(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__20101_SHARP_){
return app.domain.validation.normalize_phone(((cljs.core.map_QMARK_(p1__20101_SHARP_))?new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(p1__20101_SHARP_):p1__20101_SHARP_));
}),verified_phones));
var G__20123 = cljs.core.PersistentVector.EMPTY;
var G__20123__$1 = (((((title).length) < (10)))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20123,"\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A: \u043E\u0442 10 \u0434\u043E 70 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432"):G__20123);
var G__20123__$2 = (((((title).length) > (70)))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20123__$1,"\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A: \u043D\u0435 \u0434\u043B\u0438\u043D\u043D\u0435\u0435 70 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432"):G__20123__$1);
var G__20123__$3 = (((((desc).length) < (50)))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20123__$2,"\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435: \u043D\u0435 \u043C\u0435\u043D\u044C\u0448\u0435 50 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432"):G__20123__$2);
var G__20123__$4 = (((((desc).length) > (3000)))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20123__$3,"\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435: \u043D\u0435 \u0434\u043B\u0438\u043D\u043D\u0435\u0435 3000 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432"):G__20123__$3);
var G__20123__$5 = ((clojure.string.blank_QMARK_(therapist_name))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20123__$4,"\u0418\u043C\u044F"):G__20123__$4);
var G__20123__$6 = ((clojure.string.blank_QMARK_(city))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20123__$5,"\u0413\u043E\u0440\u043E\u0434"):G__20123__$5);
var G__20123__$7 = ((clojure.string.blank_QMARK_(district))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20123__$6,"\u0420\u0430\u0439\u043E\u043D"):G__20123__$6);
var G__20123__$8 = (((!(app.domain.validation.valid_phone_QMARK_(phone))))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20123__$7,"\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u043D\u044B\u0439 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 +7XXXXXXXXXX"):G__20123__$7);
var G__20123__$9 = ((((app.domain.validation.valid_phone_QMARK_(phone)) && (((cljs.core.seq(verified_set)) && ((!(cljs.core.contains_QMARK_(verified_set,phone))))))))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20123__$8,"\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u043D\u044B\u0439 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u043F\u043E SMS"):G__20123__$8);
var G__20123__$10 = (((((!(clojure.string.blank_QMARK_(whatsapp)))) && ((!(app.domain.validation.valid_phone_QMARK_(whatsapp))))))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20123__$9,"WhatsApp \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 +7XXXXXXXXXX"):G__20123__$9);
var G__20123__$11 = ((cljs.core.empty_QMARK_(photos))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20123__$10,"\u0425\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0430 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044F"):G__20123__$10);
if((cljs.core.count(photos) > (5))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20123__$11,"\u041D\u0435 \u0431\u043E\u043B\u0435\u0435 5 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0439");
} else {
return G__20123__$11;
}
});
app.domain.validation.ad_ready_for_moderation_QMARK_ = (function app$domain$validation$ad_ready_for_moderation_QMARK_(ad,verified_phones){
return cljs.core.empty_QMARK_(app.domain.validation.validate_ad_for_moderation(ad,verified_phones));
});

//# sourceMappingURL=app.domain.validation.js.map
