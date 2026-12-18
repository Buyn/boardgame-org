goog.provide('app.ui.components.badges');
/**
 * Pure status badge component.
 * Accepts either a keyword status from `tokens/status-meta`
 * (e.g. :top, :published, :rejected, :draft, :deactivated, :pending-moderation, :hidden, :deleted, :new)
 * or custom :label and :tone (:ok | :warn | :bad | :info | :neutral).
 */
app.ui.components.badges.status_badge = (function app$ui$components$badges$status_badge(p__20090){
var map__20092 = p__20090;
var map__20092__$1 = cljs.core.__destructure_map(map__20092);
var status = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20092__$1,new cljs.core.Keyword(null,"status","status",-1997798413));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20092__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var tone = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20092__$1,new cljs.core.Keyword(null,"tone","tone",-1422788785));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20092__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var meta = cljs.core.get.cljs$core$IFn$_invoke$arity$2(app.ui.design_system.tokens.status_meta,status);
var resolved_label = (function (){var or__5002__auto__ = label;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var or__5002__auto____$1 = new cljs.core.Keyword(null,"label","label",1718410804).cljs$core$IFn$_invoke$arity$1(meta);
if(cljs.core.truth_(or__5002__auto____$1)){
return or__5002__auto____$1;
} else {
var or__5002__auto____$2 = (cljs.core.truth_(status)?cljs.core.name(status):null);
if(cljs.core.truth_(or__5002__auto____$2)){
return or__5002__auto____$2;
} else {
return "";
}
}
}
})();
var resolved_tone = (function (){var or__5002__auto__ = tone;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var or__5002__auto____$1 = new cljs.core.Keyword(null,"tone","tone",-1422788785).cljs$core$IFn$_invoke$arity$1(meta);
if(cljs.core.truth_(or__5002__auto____$1)){
return or__5002__auto____$1;
} else {
return new cljs.core.Keyword(null,"neutral","neutral",-1941956087);
}
}
})();
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-status","data-status",216057179),(cljs.core.truth_(status)?cljs.core.name(status):null),new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["inline-flex items-center text-[11px] font-medium leading-tight rounded-full px-2 py-0.5 border whitespace-nowrap",app.ui.design_system.tokens.status_tone_classes(resolved_tone),class$], 0))], null),resolved_label], null);
});

//# sourceMappingURL=app.ui.components.badges.js.map
