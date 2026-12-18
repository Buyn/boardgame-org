goog.provide('app.ui.components.alerts');
app.ui.components.alerts.alert_tone_map = new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"info","info",-317069002),new cljs.core.Keyword(null,"info","info",-317069002),new cljs.core.Keyword(null,"warn","warn",-436710552),new cljs.core.Keyword(null,"warn","warn",-436710552),new cljs.core.Keyword(null,"warning","warning",-1685650671),new cljs.core.Keyword(null,"warn","warn",-436710552),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"bad","bad",1127186645),new cljs.core.Keyword(null,"bad","bad",1127186645),new cljs.core.Keyword(null,"bad","bad",1127186645),new cljs.core.Keyword(null,"success","success",1890645906),new cljs.core.Keyword(null,"ok","ok",967785236),new cljs.core.Keyword(null,"ok","ok",967785236),new cljs.core.Keyword(null,"ok","ok",967785236),new cljs.core.Keyword(null,"neutral","neutral",-1941956087),new cljs.core.Keyword(null,"neutral","neutral",-1941956087)], null);
/**
 * Pure alert box component.
 * Options:
 * - :tone    (:info | :warn | :error | :success | :neutral)
 * - :title   (string)
 * - :actions (Hiccup)
 * - :class   (string)
 */
app.ui.components.alerts.alert = (function app$ui$components$alerts$alert(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20111 = arguments.length;
var i__5727__auto___20112 = (0);
while(true){
if((i__5727__auto___20112 < len__5726__auto___20111)){
args__5732__auto__.push((arguments[i__5727__auto___20112]));

var G__20113 = (i__5727__auto___20112 + (1));
i__5727__auto___20112 = G__20113;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return app.ui.components.alerts.alert.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(app.ui.components.alerts.alert.cljs$core$IFn$_invoke$arity$variadic = (function (p__20067,children){
var map__20068 = p__20067;
var map__20068__$1 = cljs.core.__destructure_map(map__20068);
var tone = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20068__$1,new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"info","info",-317069002));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20068__$1,new cljs.core.Keyword(null,"title","title",636505583));
var actions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20068__$1,new cljs.core.Keyword(null,"actions","actions",-812656882));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20068__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var resolved_tone = cljs.core.get.cljs$core$IFn$_invoke$arity$3(app.ui.components.alerts.alert_tone_map,tone,new cljs.core.Keyword(null,"neutral","neutral",-1941956087));
var role = (cljs.core.truth_((function (){var fexpr__20080 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"warn","warn",-436710552),null,new cljs.core.Keyword(null,"bad","bad",1127186645),null], null), null);
return (fexpr__20080.cljs$core$IFn$_invoke$arity$1 ? fexpr__20080.cljs$core$IFn$_invoke$arity$1(resolved_tone) : fexpr__20080.call(null,resolved_tone));
})())?"alert":"status");
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"role","role",-736691072),role,new cljs.core.Keyword(null,"data-tone","data-tone",421573797),cljs.core.name(resolved_tone),new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["border rounded-lg p-3 text-body",app.ui.design_system.tokens.status_tone_classes(resolved_tone),class$], 0))], null),((clojure.string.blank_QMARK_(title))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"font-semibold mb-1"], null),title], null)),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1"], null)], null),children),(cljs.core.truth_(actions)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-2 flex flex-wrap items-center gap-2"], null),actions], null):null)], null);
}));

(app.ui.components.alerts.alert.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(app.ui.components.alerts.alert.cljs$lang$applyTo = (function (seq20042){
var G__20045 = cljs.core.first(seq20042);
var seq20042__$1 = cljs.core.next(seq20042);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20045,seq20042__$1);
}));

/**
 * Reusable error-message banner. Returns nil when :message is blank/nil.
 * Options:
 * - :message     (string)
 * - :title       (string, optional)
 * - :details     (string, optional)
 * - :retry-label (string, default "Повторить")
 * - :on-retry    (fn [event], optional)
 * - :class       (string)
 */
app.ui.components.alerts.error_banner = (function app$ui$components$alerts$error_banner(p__20101){
var map__20102 = p__20101;
var map__20102__$1 = cljs.core.__destructure_map(map__20102);
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20102__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20102__$1,new cljs.core.Keyword(null,"title","title",636505583));
var details = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20102__$1,new cljs.core.Keyword(null,"details","details",1956795411));
var retry_label = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20102__$1,new cljs.core.Keyword(null,"retry-label","retry-label",132211452),"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C");
var on_retry = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20102__$1,new cljs.core.Keyword(null,"on-retry","on-retry",-610804293));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20102__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
if(clojure.string.blank_QMARK_(message)){
return null;
} else {
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.alert,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"tone","tone",-1422788785),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"title","title",636505583),title,new cljs.core.Keyword(null,"class","class",-2030961996),class$,new cljs.core.Keyword(null,"actions","actions",-812656882),(cljs.core.truth_(on_retry)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065),new cljs.core.Keyword(null,"on-click","on-click",1632826543),on_retry], null),retry_label], null):null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),message], null),((clojure.string.blank_QMARK_(details))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption opacity-85"], null),details], null))], null);
}
});

//# sourceMappingURL=app.ui.components.alerts.js.map
