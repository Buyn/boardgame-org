goog.provide('app.services.mock.db');
if((typeof app !== 'undefined') && (typeof app.services !== 'undefined') && (typeof app.services.mock !== 'undefined') && (typeof app.services.mock.db !== 'undefined') && (typeof app.services.mock.db.db !== 'undefined')){
} else {
app.services.mock.db.db = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(app.services.mock.fixtures.load_initial_db());
}
if((typeof app !== 'undefined') && (typeof app.services !== 'undefined') && (typeof app.services.mock !== 'undefined') && (typeof app.services.mock.db !== 'undefined') && (typeof app.services.mock.db.mock_config !== 'undefined')){
} else {
app.services.mock.db.mock_config = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"delay-ms","delay-ms",-59253516),new cljs.core.Keyword(null,"delay-ms","delay-ms",-59253516).cljs$core$IFn$_invoke$arity$1(app.config.mock_defaults),new cljs.core.Keyword(null,"forced-error","forced-error",-469662789),null,new cljs.core.Keyword(null,"forced-errors-by-op","forced-errors-by-op",1557877872),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"now-iso","now-iso",74414857),null], null));
}
app.services.mock.db.now_iso = (function app$services$mock$db$now_iso(){
var or__5002__auto__ = new cljs.core.Keyword(null,"now-iso","now-iso",74414857).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.services.mock.db.mock_config));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (new Date()).toISOString();
}
});
app.services.mock.db.now_ms = (function app$services$mock$db$now_ms(){
var temp__5821__auto__ = new cljs.core.Keyword(null,"now-iso","now-iso",74414857).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.services.mock.db.mock_config));
if(cljs.core.truth_(temp__5821__auto__)){
var iso = temp__5821__auto__;
return (new Date(iso)).getTime();
} else {
return Date.now();
}
});
/**
 * Resets the in-memory mock database and simulation config back to clean JSON fixtures.
 */
app.services.mock.db.reset_db_BANG_ = (function app$services$mock$db$reset_db_BANG_(){
cljs.core.reset_BANG_(app.services.mock.db.db,app.services.mock.fixtures.load_initial_db());

cljs.core.reset_BANG_(app.services.mock.db.mock_config,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"delay-ms","delay-ms",-59253516),new cljs.core.Keyword(null,"delay-ms","delay-ms",-59253516).cljs$core$IFn$_invoke$arity$1(app.config.mock_defaults),new cljs.core.Keyword(null,"forced-error","forced-error",-469662789),null,new cljs.core.Keyword(null,"forced-errors-by-op","forced-errors-by-op",1557877872),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"now-iso","now-iso",74414857),null], null));

return cljs.core.deref(app.services.mock.db.db);
});
/**
 * Configures mock simulation parameters: :delay-ms, :forced-error, :forced-errors-by-op, :now-iso.
 */
app.services.mock.db.configure_mock_BANG_ = (function app$services$mock$db$configure_mock_BANG_(opts){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(app.services.mock.db.mock_config,cljs.core.merge,opts);
});
app.services.mock.db.get_db = (function app$services$mock$db$get_db(){
return cljs.core.deref(app.services.mock.db.db);
});
app.services.mock.db.next_id_BANG_ = (function app$services$mock$db$next_id_BANG_(){
var next_val = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(app.services.mock.db.db),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.Keyword(null,"next-id","next-id",-224240762)], null),(10000));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.services.mock.db.db,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.Keyword(null,"next-id","next-id",-224240762)], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.inc,(10000)));

return next_val;
});
app.services.mock.db.check_forced_error = (function app$services$mock$db$check_forced_error(op_name){
var map__20069 = cljs.core.deref(app.services.mock.db.mock_config);
var map__20069__$1 = cljs.core.__destructure_map(map__20069);
var forced_error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20069__$1,new cljs.core.Keyword(null,"forced-error","forced-error",-469662789));
var forced_errors_by_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20069__$1,new cljs.core.Keyword(null,"forced-errors-by-op","forced-errors-by-op",1557877872));
var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(forced_errors_by_op,op_name);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return forced_error;
}
});
/**
 * Wraps a thunk returning {:ok? ...} in a Promise with optional simulated delay.
 */
app.services.mock.db.simulate_async = (function app$services$mock$db$simulate_async(op_name,thunk){
var delay_ms = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"delay-ms","delay-ms",-59253516).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.services.mock.db.mock_config));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})();
var run = (function (resolve){
try{var temp__5821__auto__ = app.services.mock.db.check_forced_error(op_name);
if(cljs.core.truth_(temp__5821__auto__)){
var forced = temp__5821__auto__;
var err = ((app.errors.error_QMARK_(forced))?forced:app.errors.mock_adapter_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"simulated-error","simulated-error",2023752000),"\u0421\u0438\u043C\u0443\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u043E\u0448\u0438\u0431\u043A\u0430 mock-\u0441\u0435\u0440\u0432\u0435\u0440\u0430",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"operation","operation",-1267664310),op_name,new cljs.core.Keyword(null,"spec","spec",347520401),forced], null)));
var G__20115 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"error","error",-978969032),err], null);
return (resolve.cljs$core$IFn$_invoke$arity$1 ? resolve.cljs$core$IFn$_invoke$arity$1(G__20115) : resolve.call(null,G__20115));
} else {
var G__20116 = (thunk.cljs$core$IFn$_invoke$arity$0 ? thunk.cljs$core$IFn$_invoke$arity$0() : thunk.call(null));
return (resolve.cljs$core$IFn$_invoke$arity$1 ? resolve.cljs$core$IFn$_invoke$arity$1(G__20116) : resolve.call(null,G__20116));
}
}catch (e20102){var e = e20102;
var G__20104 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok?","ok?",447310304),false,new cljs.core.Keyword(null,"error","error",-978969032),app.errors.mock_adapter_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"mock-exception","mock-exception",1025660420),(function (){var or__5002__auto__ = e.message;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "\u041E\u0448\u0438\u0431\u043A\u0430 mock-\u0430\u0434\u0430\u043F\u0442\u0435\u0440\u0430";
}
})(),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"operation","operation",-1267664310),op_name], null))], null);
return (resolve.cljs$core$IFn$_invoke$arity$1 ? resolve.cljs$core$IFn$_invoke$arity$1(G__20104) : resolve.call(null,G__20104));
}});
return (new Promise((function (resolve,_reject){
if((delay_ms > (0))){
return setTimeout((function (){
return run(resolve);
}),delay_ms);
} else {
return run(resolve);
}
})));
});
app.services.mock.db.paginate = (function app$services$mock$db$paginate(items,p__20131){
var map__20132 = p__20131;
var map__20132__$1 = cljs.core.__destructure_map(map__20132);
var page = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20132__$1,new cljs.core.Keyword(null,"page","page",849072397),(1));
var page_size = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20132__$1,new cljs.core.Keyword(null,"page-size","page-size",223836073),(15));
var p = (function (){var x__5087__auto__ = (1);
var y__5088__auto__ = (function (){var or__5002__auto__ = page;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (1);
}
})();
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var ps = (function (){var x__5087__auto__ = (1);
var y__5088__auto__ = (function (){var or__5002__auto__ = page_size;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (15);
}
})();
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var total = cljs.core.count(items);
var start = ((p - (1)) * ps);
var slice = (((start < total))?cljs.core.vec(cljs.core.take.cljs$core$IFn$_invoke$arity$2(ps,cljs.core.drop.cljs$core$IFn$_invoke$arity$2(start,items))):cljs.core.PersistentVector.EMPTY);
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"items","items",1031954938),slice,new cljs.core.Keyword(null,"total","total",1916810418),total,new cljs.core.Keyword(null,"page","page",849072397),p,new cljs.core.Keyword(null,"page-size","page-size",223836073),ps,new cljs.core.Keyword(null,"has-more?","has-more?",-1528440566),((start + cljs.core.count(slice)) < total)], null);
});
app.services.mock.db.find_by_id = (function app$services$mock$db$find_by_id(coll,id){
return cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20145_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(p1__20145_SHARP_),id);
}),coll));
});
app.services.mock.db.active_placement_for_ad = (function app$services$mock$db$active_placement_for_ad(state,ad_id){
return cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20147_SHARP_){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad_id","ad_id",-58610671).cljs$core$IFn$_invoke$arity$1(p1__20147_SHARP_),ad_id)) && (cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, ["paused",null,"paid_waiting",null,"active",null], null), null),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20147_SHARP_))));
}),new cljs.core.Keyword(null,"placements","placements",1757455947).cljs$core$IFn$_invoke$arity$1(state)));
});
/**
 * Checks if any non-deleted ad already uses the given pixel_hash.
 */
app.services.mock.db.duplicate_photo_pixel_hash_QMARK_ = (function app$services$mock$db$duplicate_photo_pixel_hash_QMARK_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20210 = arguments.length;
var i__5727__auto___20211 = (0);
while(true){
if((i__5727__auto___20211 < len__5726__auto___20210)){
args__5732__auto__.push((arguments[i__5727__auto___20211]));

var G__20212 = (i__5727__auto___20211 + (1));
i__5727__auto___20211 = G__20212;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((2) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((2)),(0),null)):null);
return app.services.mock.db.duplicate_photo_pixel_hash_QMARK_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5733__auto__);
});

(app.services.mock.db.duplicate_photo_pixel_hash_QMARK_.cljs$core$IFn$_invoke$arity$variadic = (function (state,pixel_hash,p__20158){
var map__20159 = p__20158;
var map__20159__$1 = cljs.core.__destructure_map(map__20159);
var exclude_ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20159__$1,new cljs.core.Keyword(null,"exclude-ad-id","exclude-ad-id",1323884617));
return cljs.core.boolean$(cljs.core.some((function (ad){
var and__5000__auto__ = cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"deleted");
if(and__5000__auto__){
var and__5000__auto____$1 = cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad),exclude_ad_id);
if(and__5000__auto____$1){
return cljs.core.some((function (photo){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(photo),"active")) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"pixel_hash","pixel_hash",563600931).cljs$core$IFn$_invoke$arity$1(photo),pixel_hash)));
}),new cljs.core.Keyword(null,"photos","photos",11691538).cljs$core$IFn$_invoke$arity$1(ad));
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
}),new cljs.core.Keyword(null,"ads","ads",-2079525204).cljs$core$IFn$_invoke$arity$1(state)));
}));

(app.services.mock.db.duplicate_photo_pixel_hash_QMARK_.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(app.services.mock.db.duplicate_photo_pixel_hash_QMARK_.cljs$lang$applyTo = (function (seq20149){
var G__20150 = cljs.core.first(seq20149);
var seq20149__$1 = cljs.core.next(seq20149);
var G__20151 = cljs.core.first(seq20149__$1);
var seq20149__$2 = cljs.core.next(seq20149__$1);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20150,G__20151,seq20149__$2);
}));

/**
 * Interleaves Top and Regular ads according to catalog-interleave config (5 Top : 10 Regular).
 */
app.services.mock.db.interleave_catalog_ads = (function app$services$mock$db$interleave_catalog_ads(top_ads,regular_ads){
var map__20169 = app.config.catalog_interleave;
var map__20169__$1 = cljs.core.__destructure_map(map__20169);
var top_count = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20169__$1,new cljs.core.Keyword(null,"top-count","top-count",527109834));
var regular_count = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20169__$1,new cljs.core.Keyword(null,"regular-count","regular-count",-112912156));
var tops = top_ads;
var regs = regular_ads;
var acc = cljs.core.PersistentVector.EMPTY;
while(true){
if(((cljs.core.empty_QMARK_(tops)) && (cljs.core.empty_QMARK_(regs)))){
return acc;
} else {
var take_top = cljs.core.take.cljs$core$IFn$_invoke$arity$2(top_count,tops);
var take_reg = cljs.core.take.cljs$core$IFn$_invoke$arity$2(regular_count,regs);
var G__20220 = cljs.core.drop.cljs$core$IFn$_invoke$arity$2(top_count,tops);
var G__20221 = cljs.core.drop.cljs$core$IFn$_invoke$arity$2(regular_count,regs);
var G__20222 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.into.cljs$core$IFn$_invoke$arity$2(acc,take_top),take_reg);
tops = G__20220;
regs = G__20221;
acc = G__20222;
continue;
}
break;
}
});
app.services.mock.db.append_audit_log_BANG_ = (function app$services$mock$db$append_audit_log_BANG_(p__20175){
var map__20176 = p__20175;
var map__20176__$1 = cljs.core.__destructure_map(map__20176);
var before = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20176__$1,new cljs.core.Keyword(null,"before","before",-1633692388));
var group = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20176__$1,new cljs.core.Keyword(null,"group","group",582596132));
var actor_type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20176__$1,new cljs.core.Keyword(null,"actor-type","actor-type",817372804));
var object_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20176__$1,new cljs.core.Keyword(null,"object-id","object-id",-754527291));
var internal_reason = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20176__$1,new cljs.core.Keyword(null,"internal-reason","internal-reason",-107355673));
var object_type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20176__$1,new cljs.core.Keyword(null,"object-type","object-type",-1889869015));
var actor_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20176__$1,new cljs.core.Keyword(null,"actor-id","actor-id",897721067));
var after = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20176__$1,new cljs.core.Keyword(null,"after","after",594996914));
var action = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20176__$1,new cljs.core.Keyword(null,"action","action",-811238024));
var entry = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"object_id","object_id",-1093482653),new cljs.core.Keyword(null,"group","group",582596132),new cljs.core.Keyword(null,"object_type","object_type",-313998201),new cljs.core.Keyword(null,"actor_id","actor_id",2086217260),new cljs.core.Keyword(null,"internal_reason","internal_reason",200488141),new cljs.core.Keyword(null,"after","after",594996914),new cljs.core.Keyword(null,"actor_type","actor_type",-230728941),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"action","action",-811238024),new cljs.core.Keyword(null,"before","before",-1633692388),new cljs.core.Keyword(null,"created_at","created_at",1484050750)],[object_id,group,object_type,actor_id,internal_reason,after,actor_type,app.services.mock.db.next_id_BANG_(),action,before,app.services.mock.db.now_iso()]);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"audit-log","audit-log",1352683940),cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([entry], 0));

return entry;
});

//# sourceMappingURL=app.services.mock.db.js.map
