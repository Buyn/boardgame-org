goog.provide('app.domain.ads');
/**
 * Astana timezone offset (UTC+5) in milliseconds.
 */
app.domain.ads.astana_offset_ms = ((((5) * (60)) * (60)) * (1000));
app.domain.ads.hour_ms = (((60) * (60)) * (1000));
app.domain.ads.day_ms = ((24) * app.domain.ads.hour_ms);
app.domain.ads.parse_iso_ms = (function app$domain$ads$parse_iso_ms(iso){
if(typeof iso === 'string'){
var ms = (new Date(iso)).getTime();
if(cljs.core.truth_(isNaN(ms))){
return null;
} else {
return ms;
}
} else {
return null;
}
});
/**
 * Formats an ISO timestamp or epoch ms in Astana time as DD.MM.YYYY HH:MM.
 */
app.domain.ads.format_date_ru = (function app$domain$ads$format_date_ru(iso_or_ms){
var ms = ((typeof iso_or_ms === 'number')?iso_or_ms:app.domain.ads.parse_iso_ms(iso_or_ms));
if(cljs.core.not(ms)){
return "\u2014";
} else {
var d = (new Date((ms + app.domain.ads.astana_offset_ms)));
var pad = (function (n){
if((n < (10))){
return ["0",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join('');
} else {
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(n);
}
});
return [pad(d.getUTCDate()),".",pad((d.getUTCMonth() + (1))),".",cljs.core.str.cljs$core$IFn$_invoke$arity$1(d.getUTCFullYear())," ",pad(d.getUTCHours()),":",pad(d.getUTCMinutes())].join('');
}
});
app.domain.ads.format_short_date_ru = (function app$domain$ads$format_short_date_ru(iso_or_ms){
var ms = ((typeof iso_or_ms === 'number')?iso_or_ms:app.domain.ads.parse_iso_ms(iso_or_ms));
if(cljs.core.not(ms)){
return "\u2014";
} else {
var d = (new Date((ms + app.domain.ads.astana_offset_ms)));
var pad = (function (n){
if((n < (10))){
return ["0",cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)].join('');
} else {
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(n);
}
});
return [pad(d.getUTCDate()),".",pad((d.getUTCMonth() + (1))),".",cljs.core.str.cljs$core$IFn$_invoke$arity$1(d.getUTCFullYear())].join('');
}
});
/**
 * Returns {:hour 0..23 :minute 0..59} in Astana (UTC+5) for a UTC epoch ms.
 */
app.domain.ads.astana_hour_minute = (function app$domain$ads$astana_hour_minute(utc_ms){
var d = (new Date((utc_ms + app.domain.ads.astana_offset_ms)));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"hour","hour",-555989214),d.getUTCHours(),new cljs.core.Keyword(null,"minute","minute",-642875969),d.getUTCMinutes()], null);
});
/**
 * Night hours in Astana are [22:00, 08:00), during which the 24h correction clock pauses.
 */
app.domain.ads.night_hour_astana_QMARK_ = (function app$domain$ads$night_hour_astana_QMARK_(utc_ms){
var map__20050 = app.domain.ads.astana_hour_minute(utc_ms);
var map__20050__$1 = cljs.core.__destructure_map(map__20050);
var hour = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20050__$1,new cljs.core.Keyword(null,"hour","hour",-555989214));
return (((hour >= (22))) || ((hour < (8))));
});
/**
 * Computes the deadline timestamp (UTC ms) adding 24 active hours starting from
 * `rejected-at-ms`, skipping Astana night hours [22:00, 08:00).
 * Steps in 1-minute increments for exact boundary handling.
 */
app.domain.ads.compute_correction_deadline_ms = (function app$domain$ads$compute_correction_deadline_ms(var_args){
var G__20052 = arguments.length;
switch (G__20052) {
case 1:
return app.domain.ads.compute_correction_deadline_ms.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.domain.ads.compute_correction_deadline_ms.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.domain.ads.compute_correction_deadline_ms.cljs$core$IFn$_invoke$arity$1 = (function (rejected_at_ms){
return app.domain.ads.compute_correction_deadline_ms.cljs$core$IFn$_invoke$arity$2(rejected_at_ms,((24) * (60)));
}));

(app.domain.ads.compute_correction_deadline_ms.cljs$core$IFn$_invoke$arity$2 = (function (rejected_at_ms,active_minutes){
var cursor = rejected_at_ms;
var remaining = active_minutes;
while(true){
if((remaining <= (0))){
return cursor;
} else {
var next_cursor = (cursor + (60000));
if(app.domain.ads.night_hour_astana_QMARK_(cursor)){
var G__20144 = next_cursor;
var G__20145 = remaining;
cursor = G__20144;
remaining = G__20145;
continue;
} else {
var G__20148 = next_cursor;
var G__20149 = (remaining - (1));
cursor = G__20148;
remaining = G__20149;
continue;
}
}
break;
}
}));

(app.domain.ads.compute_correction_deadline_ms.cljs$lang$maxFixedArity = 2);

/**
 * Whole or ceiling remaining days from `now-ms` until `expires-at-ms`.
 */
app.domain.ads.remaining_days = (function app$domain$ads$remaining_days(now_ms,expires_at_ms){
if(cljs.core.truth_((function (){var and__5000__auto__ = now_ms;
if(cljs.core.truth_(and__5000__auto__)){
var and__5000__auto____$1 = expires_at_ms;
if(cljs.core.truth_(and__5000__auto____$1)){
return (expires_at_ms > now_ms);
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
})())){
return (Math.ceil(((expires_at_ms - now_ms) / app.domain.ads.day_ms)) | (0));
} else {
return (0);
}
});
app.domain.ads.expiring_soon_QMARK_ = (function app$domain$ads$expiring_soon_QMARK_(ad,placement,now_ms){
var and__5000__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("published",new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad));
if(and__5000__auto__){
var and__5000__auto____$1 = placement;
if(cljs.core.truth_(and__5000__auto____$1)){
var exp_ms = app.domain.ads.parse_iso_ms(new cljs.core.Keyword(null,"expires_at","expires_at",-423028958).cljs$core$IFn$_invoke$arity$1(placement));
var and__5000__auto____$2 = exp_ms;
if(cljs.core.truth_(and__5000__auto____$2)){
return (((exp_ms > now_ms)) && (((exp_ms - now_ms) <= ((3) * app.domain.ads.day_ms))));
} else {
return and__5000__auto____$2;
}
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
});
app.domain.ads.allowed_transitions = new cljs.core.PersistentArrayMap(null, 7, ["draft",new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["pending_moderation",null,"deleted",null], null), null),"pending_moderation",new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, ["published",null,"deleted",null,"rejected",null], null), null),"published",new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, ["deactivated",null,"deleted",null,"hidden",null], null), null),"rejected",new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["pending_moderation",null,"deleted",null], null), null),"hidden",new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["pending_moderation",null,"deleted",null], null), null),"deactivated",new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["pending_moderation",null,"deleted",null], null), null),"deleted",cljs.core.PersistentHashSet.EMPTY], null);
app.domain.ads.allowed_transition_QMARK_ = (function app$domain$ads$allowed_transition_QMARK_(from_status,to_status){
return cljs.core.contains_QMARK_(cljs.core.get.cljs$core$IFn$_invoke$arity$3(app.domain.ads.allowed_transitions,from_status,cljs.core.PersistentHashSet.EMPTY),to_status);
});
/**
 * Returns a set of allowed therapist actions for an ad given its status, section,
 * and whether legal terms are pending or an admin review lock is active.
 */
app.domain.ads.available_actions = (function app$domain$ads$available_actions(ad,p__20121){
var map__20122 = p__20121;
var map__20122__$1 = cljs.core.__destructure_map(map__20122);
var legal_pending_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20122__$1,new cljs.core.Keyword(null,"legal-pending?","legal-pending?",-661458988));
var status = new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad);
var section = new cljs.core.Keyword(null,"section","section",-300141526).cljs$core$IFn$_invoke$arity$1(ad);
var locked_QMARK_ = (!((new cljs.core.Keyword(null,"admin_review_lock","admin_review_lock",1396443827).cljs$core$IFn$_invoke$arity$1(ad) == null)));
var can_spend_QMARK_ = cljs.core.not(legal_pending_QMARK_);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(status,"deleted")){
return cljs.core.PersistentHashSet.EMPTY;
} else {
if(locked_QMARK_){
return new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"view","view",1247994814),null], null), null);
} else {
var G__20127 = status;
switch (G__20127) {
case "draft":
var G__20128 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"edit","edit",-1641834166),null,new cljs.core.Keyword(null,"delete","delete",-1768633620),null], null), null);
if(can_spend_QMARK_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20128,new cljs.core.Keyword(null,"pay-and-publish","pay-and-publish",-2031663372));
} else {
return G__20128;
}

break;
case "pending_moderation":
return new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"delete","delete",-1768633620),null,new cljs.core.Keyword(null,"view","view",1247994814),null], null), null);

break;
case "published":
var G__20131 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"view-public","view-public",-1226292608),null,new cljs.core.Keyword(null,"edit","edit",-1641834166),null,new cljs.core.Keyword(null,"delete","delete",-1768633620),null,new cljs.core.Keyword(null,"deactivate","deactivate",-1313810707),null], null), null);
var G__20131__$1 = ((can_spend_QMARK_)?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20131,new cljs.core.Keyword(null,"extend","extend",1836484006)):G__20131);
var G__20131__$2 = ((((can_spend_QMARK_) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(section,"regular"))))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20131__$1,new cljs.core.Keyword(null,"boost","boost",-673419773)):G__20131__$1);
if((!((new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883).cljs$core$IFn$_invoke$arity$1(ad) == null)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20131__$2,new cljs.core.Keyword(null,"withdraw-update","withdraw-update",1340697657));
} else {
return G__20131__$2;
}

break;
case "rejected":
return new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"edit","edit",-1641834166),null,new cljs.core.Keyword(null,"delete","delete",-1768633620),null], null), null);

break;
case "hidden":
return new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"edit","edit",-1641834166),null,new cljs.core.Keyword(null,"delete","delete",-1768633620),null], null), null);

break;
case "deactivated":
var G__20134 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"edit","edit",-1641834166),null,new cljs.core.Keyword(null,"delete","delete",-1768633620),null], null), null);
if(can_spend_QMARK_){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__20134,new cljs.core.Keyword(null,"pay-and-publish","pay-and-publish",-2031663372));
} else {
return G__20134;
}

break;
default:
return cljs.core.PersistentHashSet.EMPTY;

}

}
}
});
/**
 * Lower number = higher priority in MS-04 list (needs attention first).
 */
app.domain.ads.attention_priority = (function app$domain$ads$attention_priority(ad,placement,now_ms){
var G__20135 = new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad);
switch (G__20135) {
case "rejected":
return (0);

break;
case "hidden":
return (1);

break;
case "published":
if(cljs.core.truth_(app.domain.ads.expiring_soon_QMARK_(ad,placement,now_ms))){
return (2);
} else {
return (4);
}

break;
case "pending_moderation":
return (3);

break;
case "draft":
return (5);

break;
case "deactivated":
return (6);

break;
default:
return (7);

}
});
/**
 * Computes refund in KZT when an ad is deleted/expires after rejection/hiding:
 * - Never published (`rejected` before first publish): 100% of total paid placement.
 * - Previously published (`hidden` or `rejected` on update): 30% of remaining days value.
 * - Published/deactivated/draft: 0 KZT.
 */
app.domain.ads.compute_refund_kzt = (function app$domain$ads$compute_refund_kzt(ad,placement,now_ms){
if(cljs.core.not(placement)){
return (0);
} else {
var total_paid = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"total_paid_kzt","total_paid_kzt",208407877).cljs$core$IFn$_invoke$arity$1(placement);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})();
var ever_published_QMARK_ = (!((new cljs.core.Keyword(null,"published_at","published_at",317200560).cljs$core$IFn$_invoke$arity$1(placement) == null)));
var status = new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad);
if(((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["hidden",null,"rejected",null], null), null),status)) && ((!(ever_published_QMARK_))))){
return total_paid;
} else {
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["hidden",null,"rejected",null], null), null),status)){
var total_days = (function (){var x__5087__auto__ = (1);
var y__5088__auto__ = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"total_days","total_days",-659562506).cljs$core$IFn$_invoke$arity$1(placement);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (30);
}
})();
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var exp_ms = app.domain.ads.parse_iso_ms(new cljs.core.Keyword(null,"expires_at","expires_at",-423028958).cljs$core$IFn$_invoke$arity$1(placement));
var rem_days = (cljs.core.truth_(exp_ms)?app.domain.ads.remaining_days(now_ms,exp_ms):total_days);
var rem_value = (total_paid * ((function (){var x__5090__auto__ = total_days;
var y__5091__auto__ = rem_days;
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})() / total_days));
return (Math.round((0.3 * rem_value)) | (0));
} else {
return (0);

}
}
}
});
/**
 * Approximate remaining value in KZT lost when self-deactivating or deleting a published ad.
 */
app.domain.ads.compute_forfeited_kzt = (function app$domain$ads$compute_forfeited_kzt(placement,now_ms){
if(cljs.core.not(placement)){
return (0);
} else {
var total_paid = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"total_paid_kzt","total_paid_kzt",208407877).cljs$core$IFn$_invoke$arity$1(placement);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})();
var total_days = (function (){var x__5087__auto__ = (1);
var y__5088__auto__ = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"total_days","total_days",-659562506).cljs$core$IFn$_invoke$arity$1(placement);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (30);
}
})();
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var exp_ms = app.domain.ads.parse_iso_ms(new cljs.core.Keyword(null,"expires_at","expires_at",-423028958).cljs$core$IFn$_invoke$arity$1(placement));
var rem_days = (cljs.core.truth_(exp_ms)?app.domain.ads.remaining_days(now_ms,exp_ms):(0));
return (Math.round((total_paid * ((function (){var x__5090__auto__ = total_days;
var y__5091__auto__ = rem_days;
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})() / total_days))) | (0));
}
});

//# sourceMappingURL=app.domain.ads.js.map
