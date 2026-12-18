goog.provide('app.ui.layout.shells');
app.ui.layout.shells.default_footer_links = new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"support","support",1392531368),new cljs.core.Keyword(null,"label","label",1718410804),"\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"faq","faq",650618613),new cljs.core.Keyword(null,"label","label",1718410804),"\u0412\u043E\u043F\u0440\u043E\u0441\u044B \u0438 \u043E\u0442\u0432\u0435\u0442\u044B"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"rules","rules",1198912366),new cljs.core.Keyword(null,"label","label",1718410804),"\u041F\u0440\u0430\u0432\u0438\u043B\u0430 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u044F"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"offer","offer",-124575128),new cljs.core.Keyword(null,"label","label",1718410804),"\u041E\u0444\u0435\u0440\u0442\u0430"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"privacy","privacy",555299625),new cljs.core.Keyword(null,"label","label",1718410804),"\u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0430 \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438"], null)], null);
/**
 * Standard footer for public guest pages.
 */
app.ui.layout.shells.guest_footer = (function app$ui$layout$shells$guest_footer(p__20203){
var map__20204 = p__20203;
var map__20204__$1 = cljs.core.__destructure_map(map__20204);
var links = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20204__$1,new cljs.core.Keyword(null,"links","links",-654507394),app.ui.layout.shells.default_footer_links);
var owner_note = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20204__$1,new cljs.core.Keyword(null,"owner-note","owner-note",-1481597520),"\u0421\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u043E \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0435 \u0441\u0430\u0439\u0442\u0430");
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"footer","footer",1606445390),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border-t border-line-soft mt-auto"], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"guest","guest",692663006).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.containers),new cljs.core.Keyword(null,"page-x","page-x",-1810692119).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.spacing),"py-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-caption text-ink-muted"], 0))], null),(function (){var iter__5480__auto__ = (function app$ui$layout$shells$guest_footer_$_iter__20206(s__20207){
return (new cljs.core.LazySeq(null,(function (){
var s__20207__$1 = s__20207;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20207__$1);
if(temp__5823__auto__){
var s__20207__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20207__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20207__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20209 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20208 = (0);
while(true){
if((i__20208 < size__5479__auto__)){
var map__20213 = cljs.core._nth(c__5478__auto__,i__20208);
var map__20213__$1 = cljs.core.__destructure_map(map__20213);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20213__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20213__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var href = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20213__$1,new cljs.core.Keyword(null,"href","href",-793805698));
var on_click = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20213__$1,new cljs.core.Keyword(null,"on-click","on-click",1632826543));
cljs.core.chunk_append(b__20209,(function (){var k = (function (){var or__5002__auto__ = id;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return label;
}
})();
if(cljs.core.truth_((function (){var or__5002__auto__ = href;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return on_click;
}
})())){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),(function (){var or__5002__auto__ = href;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "#";
}
})(),new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_click,new cljs.core.Keyword(null,"class","class",-2030961996),"underline decoration-line underline-offset-2 hover:text-ink"], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null));
} else {
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"underline decoration-line underline-offset-2"], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null));
}
})());

var G__20256 = (i__20208 + (1));
i__20208 = G__20256;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20209),app$ui$layout$shells$guest_footer_$_iter__20206(cljs.core.chunk_rest(s__20207__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20209),null);
}
} else {
var map__20219 = cljs.core.first(s__20207__$2);
var map__20219__$1 = cljs.core.__destructure_map(map__20219);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20219__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20219__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var href = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20219__$1,new cljs.core.Keyword(null,"href","href",-793805698));
var on_click = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20219__$1,new cljs.core.Keyword(null,"on-click","on-click",1632826543));
return cljs.core.cons((function (){var k = (function (){var or__5002__auto__ = id;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return label;
}
})();
if(cljs.core.truth_((function (){var or__5002__auto__ = href;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return on_click;
}
})())){
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"href","href",-793805698),(function (){var or__5002__auto__ = href;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "#";
}
})(),new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_click,new cljs.core.Keyword(null,"class","class",-2030961996),"underline decoration-line underline-offset-2 hover:text-ink"], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null));
} else {
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"underline decoration-line underline-offset-2"], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),k], null));
}
})(),app$ui$layout$shells$guest_footer_$_iter__20206(cljs.core.rest(s__20207__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(links);
})(),(cljs.core.truth_(owner_note)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"hidden md:inline md:ml-auto no-underline text-ink-muted"], null),owner_note], null):null)], null)], null);
});
/**
 * Consistent page shell for public guest screens.
 */
app.ui.layout.shells.guest_layout = (function app$ui$layout$shells$guest_layout(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20272 = arguments.length;
var i__5727__auto___20273 = (0);
while(true){
if((i__5727__auto___20273 < len__5726__auto___20272)){
args__5732__auto__.push((arguments[i__5727__auto___20273]));

var G__20274 = (i__5727__auto___20273 + (1));
i__5727__auto___20273 = G__20274;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return app.ui.layout.shells.guest_layout.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(app.ui.layout.shells.guest_layout.cljs$core$IFn$_invoke$arity$variadic = (function (p__20225,children){
var map__20226 = p__20225;
var map__20226__$1 = cljs.core.__destructure_map(map__20226);
var header_props = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"header-props","header-props",742830512));
var footer_props = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"footer-props","footer-props",-1293232085));
var main_class = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20226__$1,new cljs.core.Keyword(null,"main-class","main-class",-1411699786));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"min-h-screen flex flex-col bg-surface-bg text-ink",new cljs.core.Keyword(null,"data-layout","data-layout",1836041755),"guest"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.navigation.headers.guest_header,(function (){var or__5002__auto__ = header_props;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"main","main",-2117802661),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["flex-1",new cljs.core.Keyword(null,"guest","guest",692663006).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.containers),new cljs.core.Keyword(null,"page-x","page-x",-1810692119).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.spacing),new cljs.core.Keyword(null,"page-y","page-y",609181360).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.spacing),main_class], 0))], null)], null),children),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.layout.shells.guest_footer,(function (){var or__5002__auto__ = footer_props;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], null)], null);
}));

(app.ui.layout.shells.guest_layout.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(app.ui.layout.shells.guest_layout.cljs$lang$applyTo = (function (seq20223){
var G__20224 = cljs.core.first(seq20223);
var seq20223__$1 = cljs.core.next(seq20223);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20224,seq20223__$1);
}));

/**
 * Consistent page shell for authenticated massage therapist cabinet screens.
 */
app.ui.layout.shells.therapist_layout = (function app$ui$layout$shells$therapist_layout(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20282 = arguments.length;
var i__5727__auto___20283 = (0);
while(true){
if((i__5727__auto___20283 < len__5726__auto___20282)){
args__5732__auto__.push((arguments[i__5727__auto___20283]));

var G__20284 = (i__5727__auto___20283 + (1));
i__5727__auto___20283 = G__20284;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return app.ui.layout.shells.therapist_layout.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(app.ui.layout.shells.therapist_layout.cljs$core$IFn$_invoke$arity$variadic = (function (p__20234,children){
var map__20235 = p__20234;
var map__20235__$1 = cljs.core.__destructure_map(map__20235);
var header_props = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20235__$1,new cljs.core.Keyword(null,"header-props","header-props",742830512));
var main_class = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20235__$1,new cljs.core.Keyword(null,"main-class","main-class",-1411699786));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"min-h-screen flex flex-col bg-surface-bg text-ink",new cljs.core.Keyword(null,"data-layout","data-layout",1836041755),"therapist"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.navigation.headers.therapist_header,(function (){var or__5002__auto__ = header_props;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"main","main",-2117802661),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["flex-1",new cljs.core.Keyword(null,"cabinet","cabinet",245597793).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.containers),new cljs.core.Keyword(null,"page-x","page-x",-1810692119).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.spacing),new cljs.core.Keyword(null,"page-y","page-y",609181360).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.spacing),main_class], 0))], null)], null),children)], null);
}));

(app.ui.layout.shells.therapist_layout.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(app.ui.layout.shells.therapist_layout.cljs$lang$applyTo = (function (seq20230){
var G__20231 = cljs.core.first(seq20230);
var seq20230__$1 = cljs.core.next(seq20230);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20231,seq20230__$1);
}));

/**
 * Consistent page shell for /staff moderation and administration panels.
 */
app.ui.layout.shells.staff_layout = (function app$ui$layout$shells$staff_layout(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20295 = arguments.length;
var i__5727__auto___20296 = (0);
while(true){
if((i__5727__auto___20296 < len__5726__auto___20295)){
args__5732__auto__.push((arguments[i__5727__auto___20296]));

var G__20298 = (i__5727__auto___20296 + (1));
i__5727__auto___20296 = G__20298;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return app.ui.layout.shells.staff_layout.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(app.ui.layout.shells.staff_layout.cljs$core$IFn$_invoke$arity$variadic = (function (p__20244,children){
var map__20245 = p__20244;
var map__20245__$1 = cljs.core.__destructure_map(map__20245);
var header_props = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20245__$1,new cljs.core.Keyword(null,"header-props","header-props",742830512));
var main_class = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20245__$1,new cljs.core.Keyword(null,"main-class","main-class",-1411699786));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"min-h-screen flex flex-col bg-surface-bg text-ink",new cljs.core.Keyword(null,"data-layout","data-layout",1836041755),"staff"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.navigation.headers.staff_header,(function (){var or__5002__auto__ = header_props;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"main","main",-2117802661),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["flex-1",new cljs.core.Keyword(null,"staff","staff",-921597568).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.containers),new cljs.core.Keyword(null,"page-x","page-x",-1810692119).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.spacing),new cljs.core.Keyword(null,"page-y","page-y",609181360).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.spacing),main_class], 0))], null)], null),children)], null);
}));

(app.ui.layout.shells.staff_layout.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(app.ui.layout.shells.staff_layout.cljs$lang$applyTo = (function (seq20242){
var G__20243 = cljs.core.first(seq20242);
var seq20242__$1 = cljs.core.next(seq20242);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20243,seq20242__$1);
}));


//# sourceMappingURL=app.ui.layout.shells.js.map
