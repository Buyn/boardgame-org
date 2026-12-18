goog.provide('app.ui.components.buttons');
app.ui.components.buttons.variant_classes = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"default","default",-1987822328),"bg-surface-paper border-line-strong text-ink hover:bg-surface-fill",new cljs.core.Keyword(null,"primary","primary",817773892),"bg-accent border-accent text-white hover:bg-accent-hover",new cljs.core.Keyword(null,"danger","danger",-624338030),"bg-surface-paper border-status-bad text-status-bad hover:bg-status-bad-soft",new cljs.core.Keyword(null,"ghost","ghost",-1531157576),"bg-transparent border-transparent text-accent hover:bg-accent-soft"], null);
app.ui.components.buttons.size_classes = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"sm","sm",-1402575065),"px-2.5 py-1 text-caption",new cljs.core.Keyword(null,"md","md",707286655),"px-3 py-1.5 text-[13px]"], null);
/**
 * Pure Reagent button primitive.
 * Options:
 * - :variant     (:default | :primary | :danger | :ghost)
 * - :size        (:sm | :md)
 * - :type        ("button" | "submit" | "reset")
 * - :full-width? (boolean)
 * - :disabled?   (boolean)
 * - :loading?    (boolean)
 * - :on-click    (fn [event])
 * - :aria-label  (string)
 * - :class       (string)
 */
app.ui.components.buttons.button = (function app$ui$components$buttons$button(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20108 = arguments.length;
var i__5727__auto___20109 = (0);
while(true){
if((i__5727__auto___20109 < len__5726__auto___20108)){
args__5732__auto__.push((arguments[i__5727__auto___20109]));

var G__20110 = (i__5727__auto___20109 + (1));
i__5727__auto___20109 = G__20110;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return app.ui.components.buttons.button.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(app.ui.components.buttons.button.cljs$core$IFn$_invoke$arity$variadic = (function (p__20101,children){
var map__20102 = p__20101;
var map__20102__$1 = cljs.core.__destructure_map(map__20102);
var aria_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20102__$1,new cljs.core.Keyword(null,"aria-label","aria-label",455891514));
var disabled_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20102__$1,new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),false);
var full_width_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20102__$1,new cljs.core.Keyword(null,"full-width?","full-width?",1477288349),false);
var variant = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20102__$1,new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"default","default",-1987822328));
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20102__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20102__$1,new cljs.core.Keyword(null,"type","type",1174270348),"button");
var on_click = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20102__$1,new cljs.core.Keyword(null,"on-click","on-click",1632826543));
var size = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20102__$1,new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"md","md",707286655));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20102__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var inactive_QMARK_ = (function (){var or__5002__auto__ = disabled_QMARK_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return loading_QMARK_;
}
})();
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),type,new cljs.core.Keyword(null,"disabled","disabled",-1529784218),inactive_QMARK_,new cljs.core.Keyword(null,"aria-busy","aria-busy",793864247),(cljs.core.truth_(loading_QMARK_)?"true":null),new cljs.core.Keyword(null,"aria-label","aria-label",455891514),aria_label,new cljs.core.Keyword(null,"on-click","on-click",1632826543),(cljs.core.truth_((function (){var and__5000__auto__ = on_click;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(inactive_QMARK_);
} else {
return and__5000__auto__;
}
})())?on_click:null),new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["inline-flex items-center justify-center gap-1.5 border rounded-md font-medium whitespace-nowrap transition-colors focus:outline-none focus:ring-2 focus:ring-accent/40",cljs.core.get.cljs$core$IFn$_invoke$arity$3(app.ui.components.buttons.variant_classes,variant,new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(app.ui.components.buttons.variant_classes)),cljs.core.get.cljs$core$IFn$_invoke$arity$3(app.ui.components.buttons.size_classes,size,new cljs.core.Keyword(null,"md","md",707286655).cljs$core$IFn$_invoke$arity$1(app.ui.components.buttons.size_classes)),(cljs.core.truth_(full_width_QMARK_)?"w-full":null),(cljs.core.truth_(inactive_QMARK_)?"opacity-45 cursor-not-allowed pointer-events-none":null),class$], 0))], null)], null),(cljs.core.truth_(loading_QMARK_)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.feedback.loading_indicator,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"inline?","inline?",-1674483791),true,new cljs.core.Keyword(null,"label","label",1718410804),null,new cljs.core.Keyword(null,"class","class",-2030961996),"py-0"], null)], null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991)], null),children)], null):children));
}));

(app.ui.components.buttons.button.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(app.ui.components.buttons.button.cljs$lang$applyTo = (function (seq20094){
var G__20095 = cljs.core.first(seq20094);
var seq20094__$1 = cljs.core.next(seq20094);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20095,seq20094__$1);
}));


//# sourceMappingURL=app.ui.components.buttons.js.map
