goog.provide('app.ui.components.cards');
app.ui.components.cards.truncate_text = (function app$ui$components$cards$truncate_text(text,max_len){
if(cljs.core.truth_((function (){var and__5000__auto__ = text;
if(cljs.core.truth_(and__5000__auto__)){
var and__5000__auto____$1 = max_len;
if(cljs.core.truth_(and__5000__auto____$1)){
return (cljs.core.count(text) > max_len);
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
})())){
return [cljs.core.subs.cljs$core$IFn$_invoke$arity$3(text,(0),(function (){var x__5087__auto__ = (0);
var y__5088__auto__ = (max_len - (1));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})()),"\u2026"].join('');
} else {
var or__5002__auto__ = text;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
}
});
/**
 * Striped wireframe-style photo placeholder or actual image when :src is provided.
 */
app.ui.components.cards.photo_placeholder = (function app$ui$components$cards$photo_placeholder(p__20099){
var map__20100 = p__20099;
var map__20100__$1 = cljs.core.__destructure_map(map__20100);
var src = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20100__$1,new cljs.core.Keyword(null,"src","src",-1651076051));
var alt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20100__$1,new cljs.core.Keyword(null,"alt","alt",-3214426));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20100__$1,new cljs.core.Keyword(null,"label","label",1718410804),"\u0444\u043E\u0442\u043E");
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20100__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
if((!(clojure.string.blank_QMARK_(src)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"img","img",1442687358),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"src","src",-1651076051),src,new cljs.core.Keyword(null,"alt","alt",-3214426),(function (){var or__5002__auto__ = alt;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["object-cover border border-line rounded-md",class$], 0))], null)], null);
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["photo-placeholder border border-line rounded-md flex items-center justify-center text-[11px] text-ink-muted select-none",class$], 0))], null),label], null);
}
});
app.ui.components.cards.card_wrapper = (function app$ui$components$cards$card_wrapper(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20120 = arguments.length;
var i__5727__auto___20121 = (0);
while(true){
if((i__5727__auto___20121 < len__5726__auto___20120)){
args__5732__auto__.push((arguments[i__5727__auto___20121]));

var G__20122 = (i__5727__auto___20121 + (1));
i__5727__auto___20121 = G__20122;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return app.ui.components.cards.card_wrapper.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(app.ui.components.cards.card_wrapper.cljs$core$IFn$_invoke$arity$variadic = (function (p__20105,children){
var map__20106 = p__20105;
var map__20106__$1 = cljs.core.__destructure_map(map__20106);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20106__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var href = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20106__$1,new cljs.core.Keyword(null,"href","href",-793805698));
var on_click = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20106__$1,new cljs.core.Keyword(null,"on-click","on-click",1632826543));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20106__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var base_attrs = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"data-ad-id","data-ad-id",-152742486),id,new cljs.core.Keyword(null,"class","class",-2030961996),class$], null);
if(cljs.core.truth_(href)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"article","article",-21685045),base_attrs,cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),href,new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_click,new cljs.core.Keyword(null,"class","class",-2030961996),"block text-inherit no-underline focus:outline-none focus:ring-2 focus:ring-accent/40 rounded-lg"], null)], null),children)], null);
} else {
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"article","article",-21685045),(function (){var G__20107 = base_attrs;
if(cljs.core.truth_(on_click)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20107,new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_click);
} else {
return G__20107;
}
})()], null),children);
}
}));

(app.ui.components.cards.card_wrapper.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(app.ui.components.cards.card_wrapper.cljs$lang$applyTo = (function (seq20103){
var G__20104 = cljs.core.first(seq20103);
var seq20103__$1 = cljs.core.next(seq20103);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20104,seq20103__$1);
}));

/**
 * Pure advertisement card supporting :responsive (default), :mobile-tile, and :desktop-row variants.
 * Options:
 * - :id                     (int | string)
 * - :title                  (string)
 * - :description            (string)
 * - :top?                   (boolean)
 * - :photo-url              (string, optional)
 * - :photo-alt              (string, optional)
 * - :max-description-length (int, default 140)
 * - :variant                (:responsive | :mobile-tile | :desktop-row)
 * - :href                   (string, optional)
 * - :on-click               (fn [event], optional)
 * - :class                  (string)
 */
app.ui.components.cards.ad_card = (function app$ui$components$cards$ad_card(p__20111){
var map__20112 = p__20111;
var map__20112__$1 = cljs.core.__destructure_map(map__20112);
var href = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20112__$1,new cljs.core.Keyword(null,"href","href",-793805698));
var description = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20112__$1,new cljs.core.Keyword(null,"description","description",-1428560544));
var photo_url = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20112__$1,new cljs.core.Keyword(null,"photo-url","photo-url",-1816449182));
var max_description_length = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20112__$1,new cljs.core.Keyword(null,"max-description-length","max-description-length",184274468),(140));
var photo_alt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20112__$1,new cljs.core.Keyword(null,"photo-alt","photo-alt",1982893892));
var variant = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20112__$1,new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"responsive","responsive",-1606632318));
var top_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20112__$1,new cljs.core.Keyword(null,"top?","top?",-1883283796),false);
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20112__$1,new cljs.core.Keyword(null,"title","title",636505583));
var on_click = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20112__$1,new cljs.core.Keyword(null,"on-click","on-click",1632826543));
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20112__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20112__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var preview = app.ui.components.cards.truncate_text(description,max_description_length);
var G__20115 = variant;
var G__20115__$1 = (((G__20115 instanceof cljs.core.Keyword))?G__20115.fqn:null);
switch (G__20115__$1) {
case "mobile-tile":
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.cards.card_wrapper,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),id,new cljs.core.Keyword(null,"href","href",-793805698),href,new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_click,new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["flex flex-col",class$], 0))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.cards.photo_placeholder,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"src","src",-1651076051),photo_url,new cljs.core.Keyword(null,"alt","alt",-3214426),(function (){var or__5002__auto__ = photo_alt;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return title;
}
})(),new cljs.core.Keyword(null,"class","class",-2030961996),"aspect-square w-full"], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-1.5"], null),(cljs.core.truth_(top_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mb-1"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.badges.status_badge,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"top","top",-1856271961)], null)], null)], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption font-semibold text-ink leading-snug"], null),title], null)], null)], null);

break;
case "desktop-row":
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.cards.card_wrapper,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),id,new cljs.core.Keyword(null,"href","href",-793805698),href,new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_click,new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["bg-surface-paper border border-line rounded-lg p-3.5",class$], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-center gap-2 mb-2"], null),(cljs.core.truth_(top_QMARK_)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.badges.status_badge,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"top","top",-1856271961)], null)], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-card-title font-semibold text-ink leading-snug"], null),title], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"grid grid-cols-[200px_1fr] gap-3.5"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.cards.photo_placeholder,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"src","src",-1651076051),photo_url,new cljs.core.Keyword(null,"alt","alt",-3214426),(function (){var or__5002__auto__ = photo_alt;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return title;
}
})(),new cljs.core.Keyword(null,"class","class",-2030961996),"h-[140px] w-[200px]"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink leading-relaxed"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),preview], null)], null)], null)], null);

break;
default:
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.cards.card_wrapper,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),id,new cljs.core.Keyword(null,"href","href",-793805698),href,new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_click,new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["flex flex-col md:bg-surface-paper md:border md:border-line md:rounded-lg md:p-3.5",class$], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"hidden md:flex md:items-center md:gap-2 md:mb-2"], null),(cljs.core.truth_(top_QMARK_)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.badges.status_badge,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"top","top",-1856271961)], null)], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-card-title font-semibold text-ink leading-snug"], null),title], null)], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col md:grid md:grid-cols-[200px_1fr] md:gap-3.5"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.cards.photo_placeholder,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"src","src",-1651076051),photo_url,new cljs.core.Keyword(null,"alt","alt",-3214426),(function (){var or__5002__auto__ = photo_alt;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return title;
}
})(),new cljs.core.Keyword(null,"class","class",-2030961996),"aspect-square w-full md:aspect-auto md:h-[140px]"], null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-1.5 md:hidden"], null),(cljs.core.truth_(top_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mb-1"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.badges.status_badge,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"top","top",-1856271961)], null)], null)], null):null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption font-semibold text-ink leading-snug"], null),title], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"hidden md:block text-body text-ink leading-relaxed"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),preview], null)], null)], null)], null);

}
});

//# sourceMappingURL=app.ui.components.cards.js.map
