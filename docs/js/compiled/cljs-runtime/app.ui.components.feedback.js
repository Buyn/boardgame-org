goog.provide('app.ui.components.feedback');
/**
 * Pure loading indicator component.
 * Options:
 * - :label   (string, default "Загрузка…")
 * - :size    (:sm | :md, default :md)
 * - :inline? (boolean, default false)
 * - :class   (string)
 */
app.ui.components.feedback.loading_indicator = (function app$ui$components$feedback$loading_indicator(p__20091){
var map__20093 = p__20091;
var map__20093__$1 = cljs.core.__destructure_map(map__20093);
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20093__$1,new cljs.core.Keyword(null,"label","label",1718410804),"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026");
var size = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20093__$1,new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"md","md",707286655));
var inline_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20093__$1,new cljs.core.Keyword(null,"inline?","inline?",-1674483791),false);
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20093__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var spinner_size = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(size,new cljs.core.Keyword(null,"sm","sm",-1402575065)))?"h-3.5 w-3.5 border-2":"h-4 w-4 border-2");
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"role","role",-736691072),"status",new cljs.core.Keyword(null,"aria-live","aria-live",-467182502),"polite",new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(cljs.core.truth_(inline_QMARK_)?"inline-flex items-center gap-2":"flex items-center justify-center gap-2 py-4"),"text-caption text-ink-muted",class$], 0))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["inline-block rounded-full border-line border-t-accent animate-spin",spinner_size], 0))], null)], null),(cljs.core.truth_(label)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),label], null):null)], null);
});

//# sourceMappingURL=app.ui.components.feedback.js.map
