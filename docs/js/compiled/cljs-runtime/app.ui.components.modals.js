goog.provide('app.ui.components.modals');
app.ui.components.modals.size_classes = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"sm","sm",-1402575065),"max-w-sm",new cljs.core.Keyword(null,"md","md",707286655),"max-w-md",new cljs.core.Keyword(null,"lg","lg",-80787836),"max-w-lg"], null);
/**
 * Pure modal dialog primitive. Renders nil when :open? is falsy.
 * Options:
 * - :open?       (boolean)
 * - :title       (string)
 * - :on-close    (fn [], optional)
 * - :close-label (string, default "Закрыть")
 * - :footer      (Hiccup, optional)
 * - :size        (:sm | :md | :lg, default :md)
 * - :class       (string)
 */
app.ui.components.modals.modal = (function app$ui$components$modals$modal(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20089 = arguments.length;
var i__5727__auto___20090 = (0);
while(true){
if((i__5727__auto___20090 < len__5726__auto___20089)){
args__5732__auto__.push((arguments[i__5727__auto___20090]));

var G__20092 = (i__5727__auto___20090 + (1));
i__5727__auto___20090 = G__20092;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return app.ui.components.modals.modal.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(app.ui.components.modals.modal.cljs$core$IFn$_invoke$arity$variadic = (function (p__20057,children){
var map__20058 = p__20057;
var map__20058__$1 = cljs.core.__destructure_map(map__20058);
var open_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20058__$1,new cljs.core.Keyword(null,"open?","open?",1238443125),false);
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20058__$1,new cljs.core.Keyword(null,"title","title",636505583));
var on_close = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20058__$1,new cljs.core.Keyword(null,"on-close","on-close",-761178394));
var close_label = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20058__$1,new cljs.core.Keyword(null,"close-label","close-label",-1088385889),"\u0417\u0430\u043A\u0440\u044B\u0442\u044C");
var footer = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20058__$1,new cljs.core.Keyword(null,"footer","footer",1606445390));
var size = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20058__$1,new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"md","md",707286655));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20058__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
if(cljs.core.truth_(open_QMARK_)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"class","class",-2030961996),"fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4",new cljs.core.Keyword(null,"role","role",-736691072),"dialog",new cljs.core.Keyword(null,"aria-modal","aria-modal",553474260),"true",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),title], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["w-full bg-surface-paper border-2 border-ink-muted rounded-xl shadow-lg p-4",cljs.core.get.cljs$core$IFn$_invoke$arity$3(app.ui.components.modals.size_classes,size,new cljs.core.Keyword(null,"md","md",707286655).cljs$core$IFn$_invoke$arity$1(app.ui.components.modals.size_classes)),class$], 0))], null),(cljs.core.truth_((function (){var or__5002__auto__ = (!(clojure.string.blank_QMARK_(title)));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return on_close;
}
})())?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex items-start justify-between gap-3 mb-3"], null),((clojure.string.blank_QMARK_(title))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-section-title font-bold text-ink"], null),title], null)),(cljs.core.truth_(on_close)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),close_label,new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_close,new cljs.core.Keyword(null,"class","class",-2030961996),"text-ink-muted hover:text-ink text-sm leading-none px-1.5 py-1 rounded focus:outline-none focus:ring-2 focus:ring-accent/40"], null),"\u2715"], null):null)], null):null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink space-y-2"], null)], null),children),(cljs.core.truth_(footer)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-4 pt-3 border-t border-line-soft flex flex-wrap items-center justify-end gap-2"], null),footer], null):null)], null)], null);
} else {
return null;
}
}));

(app.ui.components.modals.modal.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(app.ui.components.modals.modal.cljs$lang$applyTo = (function (seq20049){
var G__20050 = cljs.core.first(seq20049);
var seq20049__$1 = cljs.core.next(seq20049);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20050,seq20049__$1);
}));


//# sourceMappingURL=app.ui.components.modals.js.map
