goog.provide('app.domain.money');
app.domain.money.format_int_spaced = (function app$domain$money$format_int_spaced(n){
var abs_n = Math.abs(((function (){var or__5002__auto__ = n;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() | (0)));
var s = cljs.core.str.cljs$core$IFn$_invoke$arity$1(abs_n);
var rev = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.reverse(s));
var grouped = clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__20049_SHARP_){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,p1__20049_SHARP_);
}),cljs.core.partition_all.cljs$core$IFn$_invoke$arity$2((3),rev)));
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.reverse(grouped));
});
/**
 * Formats an integer tenge amount, e.g. 12500 -> '12 500 ₸'.
 */
app.domain.money.format_kzt = (function app$domain$money$format_kzt(amount_kzt){
var n = ((function (){var or__5002__auto__ = amount_kzt;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() | (0));
return [(((n < (0)))?"\u2212":null),cljs.core.str.cljs$core$IFn$_invoke$arity$1(app.domain.money.format_int_spaced(n))," \u20B8"].join('');
});
/**
 * Formats a signed wallet operation amount, e.g. +5 000 ₸ or −900 ₸.
 */
app.domain.money.format_signed_kzt = (function app$domain$money$format_signed_kzt(amount_kzt){
var n = ((function (){var or__5002__auto__ = amount_kzt;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() | (0));
return [(((n > (0)))?"+":(((n < (0)))?"\u2212":""
)),cljs.core.str.cljs$core$IFn$_invoke$arity$1(app.domain.money.format_int_spaced(n))," \u20B8"].join('');
});
app.domain.money.wallet_debt_QMARK_ = (function app$domain$money$wallet_debt_QMARK_(balance_kzt){
return (((function (){var or__5002__auto__ = balance_kzt;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() | (0)) < (0));
});
app.domain.money.debt_amount_kzt = (function app$domain$money$debt_amount_kzt(balance_kzt){
var b = ((function (){var or__5002__auto__ = balance_kzt;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() | (0));
if((b < (0))){
return (- b);
} else {
return (0);
}
});
/**
 * Amount needed to top up so wallet can cover `price-kzt` (including clearing any debt).
 */
app.domain.money.shortfall_kzt = (function app$domain$money$shortfall_kzt(balance_kzt,price_kzt){
var b = ((function (){var or__5002__auto__ = balance_kzt;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() | (0));
var p = (function (){var x__5087__auto__ = (0);
var y__5088__auto__ = ((function (){var or__5002__auto__ = price_kzt;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() | (0));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var x__5087__auto__ = (0);
var y__5088__auto__ = (p - b);
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
});
app.domain.money.price_per_day_kzt = (function app$domain$money$price_per_day_kzt(price_kzt,duration_days){
if(((((function (){var or__5002__auto__ = price_kzt;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() > (0))) && (((function (){var or__5002__auto__ = duration_days;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() > (0))))){
return (Math.round((price_kzt / duration_days)) | (0));
} else {
return (0);
}
});
app.domain.money.can_purchase_QMARK_ = (function app$domain$money$can_purchase_QMARK_(p__20091){
var map__20094 = p__20091;
var map__20094__$1 = cljs.core.__destructure_map(map__20094);
var balance_kzt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20094__$1,new cljs.core.Keyword(null,"balance-kzt","balance-kzt",-148500689));
var price_kzt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20094__$1,new cljs.core.Keyword(null,"price-kzt","price-kzt",-1638641522));
var pending_topup_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20094__$1,new cljs.core.Keyword(null,"pending-topup?","pending-topup?",-2124909319));
var blocked_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20094__$1,new cljs.core.Keyword(null,"blocked?","blocked?",-125638203));
var legal_pending_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20094__$1,new cljs.core.Keyword(null,"legal-pending?","legal-pending?",-661458988));
return ((cljs.core.not(blocked_QMARK_)) && (((cljs.core.not(legal_pending_QMARK_)) && (((cljs.core.not(pending_topup_QMARK_)) && ((((!(app.domain.money.wallet_debt_QMARK_(balance_kzt)))) && ((((function (){var or__5002__auto__ = balance_kzt;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() | (0)) >= ((function (){var or__5002__auto__ = price_kzt;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})() | (0)))))))))));
});

//# sourceMappingURL=app.domain.money.js.map
