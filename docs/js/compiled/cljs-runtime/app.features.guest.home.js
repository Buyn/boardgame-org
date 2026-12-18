goog.provide('app.features.guest.home');
app.features.guest.home.catalog_i18n = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ru","ru",-1755311210),new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"page-title","page-title",-915898735),"\u041C\u0430\u0441\u0441\u0430\u0436 \u0432 \u0410\u0441\u0442\u0430\u043D\u0435",new cljs.core.Keyword(null,"district-label","district-label",1617797226),"\u0420\u0430\u0439\u043E\u043D",new cljs.core.Keyword(null,"all-districts","all-districts",1507356105),"\u0420\u0430\u0439\u043E\u043D: \u0432\u0441\u0435 \u0440\u0430\u0439\u043E\u043D\u044B",new cljs.core.Keyword(null,"loading","loading",-737050189),"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439\u2026",new cljs.core.Keyword(null,"loading-more","loading-more",-1145525667),"\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0435\u0449\u0451 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F\u2026",new cljs.core.Keyword(null,"empty-title","empty-title",-495118694),"\u0412 \u044D\u0442\u043E\u043C \u0440\u0430\u0439\u043E\u043D\u0435 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442.",new cljs.core.Keyword(null,"show-all-districts","show-all-districts",382684420),"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0441\u0435 \u0440\u0430\u0439\u043E\u043D\u044B",new cljs.core.Keyword(null,"load-more","load-more",1492245467),"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0435\u0449\u0451"], null),new cljs.core.Keyword(null,"kk","kk",685757868),new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"page-title","page-title",-915898735),"\u0410\u0441\u0442\u0430\u043D\u0430\u0434\u0430\u0493\u044B \u043C\u0430\u0441\u0441\u0430\u0436",new cljs.core.Keyword(null,"district-label","district-label",1617797226),"\u0410\u0443\u0434\u0430\u043D",new cljs.core.Keyword(null,"all-districts","all-districts",1507356105),"\u0410\u0443\u0434\u0430\u043D: \u0431\u0430\u0440\u043B\u044B\u049B \u0430\u0443\u0434\u0430\u043D\u0434\u0430\u0440",new cljs.core.Keyword(null,"loading","loading",-737050189),"\u0425\u0430\u0431\u0430\u0440\u043B\u0430\u043D\u0434\u044B\u0440\u0443\u043B\u0430\u0440 \u0436\u04AF\u043A\u0442\u0435\u043B\u0443\u0434\u0435\u2026",new cljs.core.Keyword(null,"loading-more","loading-more",-1145525667),"\u0422\u0430\u0493\u044B \u0445\u0430\u0431\u0430\u0440\u043B\u0430\u043D\u0434\u044B\u0440\u0443\u043B\u0430\u0440 \u0436\u04AF\u043A\u0442\u0435\u043B\u0443\u0434\u0435\u2026",new cljs.core.Keyword(null,"empty-title","empty-title",-495118694),"\u0411\u04B1\u043B \u0430\u0443\u0434\u0430\u043D\u0434\u0430 \u04D9\u0437\u0456\u0440\u0433\u0435 \u0445\u0430\u0431\u0430\u0440\u043B\u0430\u043D\u0434\u044B\u0440\u0443 \u0436\u043E\u049B.",new cljs.core.Keyword(null,"show-all-districts","show-all-districts",382684420),"\u0411\u0430\u0440\u043B\u044B\u049B \u0430\u0443\u0434\u0430\u043D\u0434\u0430\u0440\u0434\u044B \u043A\u04E9\u0440\u0441\u0435\u0442\u0443",new cljs.core.Keyword(null,"load-more","load-more",1492245467),"\u0422\u0430\u0493\u044B \u043A\u04E9\u0440\u0441\u0435\u0442\u0443"], null)], null);
app.features.guest.home.ctr = (function app$features$guest$home$ctr(lang,k){
var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.features.guest.home.catalog_i18n,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [lang,k], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.features.guest.home.catalog_i18n,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ru","ru",-1755311210),k], null));
}
});
app.features.guest.home.truncate_description = (function app$features$guest$home$truncate_description(text,max_len){
return app.ui.components.cards.truncate_text(text,max_len);
});
app.features.guest.home.load_districts_BANG_ = (function app$features$guest$home$load_districts_BANG_(var_args){
var G__20411 = arguments.length;
switch (G__20411) {
case 0:
return app.features.guest.home.load_districts_BANG_.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return app.features.guest.home.load_districts_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.features.guest.home.load_districts_BANG_.cljs$core$IFn$_invoke$arity$0 = (function (){
return app.features.guest.home.load_districts_BANG_.cljs$core$IFn$_invoke$arity$1("astana");
}));

(app.features.guest.home.load_districts_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (city){
var temp__5821__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app.state.cache_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"districts","districts",-344357202),city], null));
if(cljs.core.truth_(temp__5821__auto__)){
var cached = temp__5821__auto__;
return Promise.resolve(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ok?","ok?",447310304),true,new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"districts","districts",-344357202),cached], null)], null));
} else {
return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("catalog","list-districts","catalog/list-districts",976630910),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"city","city",-393302614),city], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
app.state.set_cache_BANG_(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"districts","districts",-344357202),city], null),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(resp,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"districts","districts",-344357202)], null)));
} else {
}

return resp;
}));
}
}));

(app.features.guest.home.load_districts_BANG_.cljs$lang$maxFixedArity = 1);

app.features.guest.home.load_catalog_BANG_ = (function app$features$guest$home$load_catalog_BANG_(p__20424){
var map__20425 = p__20424;
var map__20425__$1 = cljs.core.__destructure_map(map__20425);
var district = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20425__$1,new cljs.core.Keyword(null,"district","district",-151530433));
var page = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20425__$1,new cljs.core.Keyword(null,"page","page",849072397),(1));
var append_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20425__$1,new cljs.core.Keyword(null,"append?","append?",123923917),false);
var city = new cljs.core.Keyword(null,"slug","slug",2029314850).cljs$core$IFn$_invoke$arity$1(app.config.default_city);
var norm_district = ((clojure.string.blank_QMARK_(district))?null:district);
var page_size = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(app.state.feature_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"catalog","catalog",-439057154),new cljs.core.Keyword(null,"page-size","page-size",223836073)], null),(15));
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"catalog","catalog",-439057154),(function (){var G__20427 = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"error","error",-978969032),null,new cljs.core.Keyword(null,"district","district",-151530433),norm_district], null);
if(cljs.core.not(append_QMARK_)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20427,new cljs.core.Keyword(null,"loaded-district","loaded-district",1273045287),norm_district);
} else {
return G__20427;
}
})());

return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("catalog","list-ads","catalog/list-ads",1191054001),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"city","city",-393302614),city,new cljs.core.Keyword(null,"district","district",-151530433),norm_district,new cljs.core.Keyword(null,"page","page",849072397),page,new cljs.core.Keyword(null,"page-size","page-size",223836073),page_size], null)).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
var map__20429_20487 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(resp);
var map__20429_20488__$1 = cljs.core.__destructure_map(map__20429_20487);
var items_20489 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20429_20488__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var total_20490 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20429_20488__$1,new cljs.core.Keyword(null,"total","total",1916810418));
var has_more_QMARK__20491 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20429_20488__$1,new cljs.core.Keyword(null,"has-more?","has-more?",-1528440566));
var prev_items_20492 = (cljs.core.truth_(append_QMARK_)?cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app.state.feature_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"catalog","catalog",-439057154),new cljs.core.Keyword(null,"items","items",1031954938)], null)):cljs.core.PersistentVector.EMPTY);
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"catalog","catalog",-439057154),new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"items","items",1031954938),cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(prev_items_20492,items_20489)),new cljs.core.Keyword(null,"total","total",1916810418),total_20490,new cljs.core.Keyword(null,"page","page",849072397),page,new cljs.core.Keyword(null,"has-more?","has-more?",-1528440566),cljs.core.boolean$(has_more_QMARK__20491),new cljs.core.Keyword(null,"district","district",-151530433),norm_district,new cljs.core.Keyword(null,"loaded-district","loaded-district",1273045287),norm_district,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),null], null));
} else {
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"catalog","catalog",-439057154),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(resp)], null));
}

return resp;
}));
});
app.features.guest.home.select_district_BANG_ = (function app$features$guest$home$select_district_BANG_(district_slug){
var lang_str = cljs.core.name(app.state.current_language());
var query = ((clojure.string.blank_QMARK_(district_slug))?null:new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"district","district",-151530433),district_slug], null));
app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$2(["/",lang_str,"/astana"].join(''),query);

return app.features.guest.home.load_catalog_BANG_(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"district","district",-151530433),district_slug,new cljs.core.Keyword(null,"page","page",849072397),(1),new cljs.core.Keyword(null,"append?","append?",123923917),false], null));
});
app.features.guest.home.load_next_page_BANG_ = (function app$features$guest$home$load_next_page_BANG_(){
var map__20432 = new cljs.core.Keyword(null,"catalog","catalog",-439057154).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.state.feature_state));
var map__20432__$1 = cljs.core.__destructure_map(map__20432);
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20432__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var has_more_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20432__$1,new cljs.core.Keyword(null,"has-more?","has-more?",-1528440566));
var page = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20432__$1,new cljs.core.Keyword(null,"page","page",849072397));
var district = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20432__$1,new cljs.core.Keyword(null,"district","district",-151530433));
if(cljs.core.truth_((function (){var and__5000__auto__ = has_more_QMARK_;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(loading_QMARK_);
} else {
return and__5000__auto__;
}
})())){
return app.features.guest.home.load_catalog_BANG_(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"district","district",-151530433),district,new cljs.core.Keyword(null,"page","page",849072397),((function (){var or__5002__auto__ = page;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (1);
}
})() + (1)),new cljs.core.Keyword(null,"append?","append?",123923917),true], null));
} else {
return null;
}
});
app.features.guest.home.handle_scroll_BANG_ = (function app$features$guest$home$handle_scroll_BANG_(){
if((((typeof window !== 'undefined')) && ((typeof document !== 'undefined')))){
var scroll_y = (function (){var or__5002__auto__ = window.scrollY;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var or__5002__auto____$1 = window.pageYOffset;
if(cljs.core.truth_(or__5002__auto____$1)){
return or__5002__auto____$1;
} else {
return (0);
}
}
})();
var inner_h = (function (){var or__5002__auto__ = window.innerHeight;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})();
var doc_h = (function (){var or__5002__auto__ = (function (){var G__20450 = document;
var G__20450__$1 = (((G__20450 == null))?null:G__20450.documentElement);
if((G__20450__$1 == null)){
return null;
} else {
return G__20450__$1.scrollHeight;
}
})();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
})();
if((((doc_h > (0))) && (((scroll_y + inner_h) >= (doc_h - (240)))))){
return app.features.guest.home.load_next_page_BANG_();
} else {
return null;
}
} else {
return null;
}
});
app.features.guest.home.district_options = (function app$features$guest$home$district_options(districts,lang){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"value","value",305978217),"",new cljs.core.Keyword(null,"label","label",1718410804),app.features.guest.home.ctr(lang,new cljs.core.Keyword(null,"all-districts","all-districts",1507356105))], null)], null),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__20452){
var map__20453 = p__20452;
var map__20453__$1 = cljs.core.__destructure_map(map__20453);
var slug = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20453__$1,new cljs.core.Keyword(null,"slug","slug",2029314850));
var names = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20453__$1,new cljs.core.Keyword(null,"names","names",-1943074658));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"value","value",305978217),slug,new cljs.core.Keyword(null,"label","label",1718410804),(function (){var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(names,lang);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var or__5002__auto____$1 = new cljs.core.Keyword(null,"ru","ru",-1755311210).cljs$core$IFn$_invoke$arity$1(names);
if(cljs.core.truth_(or__5002__auto____$1)){
return or__5002__auto____$1;
} else {
return slug;
}
}
})()], null);
}),districts));
});
app.features.guest.home.catalog_view = (function app$features$guest$home$catalog_view(){
var lang = app.state.current_language();
var route = app.state.current_route();
var route_district = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(route,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"query","query",-1288509510),new cljs.core.Keyword(null,"district","district",-151530433)], null));
var map__20456 = new cljs.core.Keyword(null,"catalog","catalog",-439057154).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.state.feature_state));
var map__20456__$1 = cljs.core.__destructure_map(map__20456);
var items = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20456__$1,new cljs.core.Keyword(null,"items","items",1031954938));
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20456__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20456__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var has_more_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20456__$1,new cljs.core.Keyword(null,"has-more?","has-more?",-1528440566));
var districts = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(app.state.cache_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"districts","districts",-344357202),new cljs.core.Keyword(null,"slug","slug",2029314850).cljs$core$IFn$_invoke$arity$1(app.config.default_city)], null),cljs.core.PersistentVector.EMPTY);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.guest.shared.guest_page_shell,cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between mb-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"page-title","page-title",-915898735).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.typography)], null),app.features.guest.home.ctr(lang,new cljs.core.Keyword(null,"page-title","page-title",-915898735))], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-full md:w-64"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.forms.select_input,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"id","id",-1388402092),"district-filter",new cljs.core.Keyword(null,"aria-label","aria-label",455891514),app.features.guest.home.ctr(lang,new cljs.core.Keyword(null,"district-label","district-label",1617797226)),new cljs.core.Keyword(null,"value","value",305978217),(function (){var or__5002__auto__ = route_district;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),new cljs.core.Keyword(null,"options","options",99638489),app.features.guest.home.district_options(districts,lang),new cljs.core.Keyword(null,"on-change","on-change",-732046149),app.features.guest.home.select_district_BANG_], null)], null)], null)], null),(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mb-4"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.error_banner,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"message","message",-406056002),app.errors.user_message(error),new cljs.core.Keyword(null,"on-retry","on-retry",-610804293),(function (){
return app.features.guest.home.load_catalog_BANG_(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"district","district",-151530433),route_district,new cljs.core.Keyword(null,"page","page",849072397),(1),new cljs.core.Keyword(null,"append?","append?",123923917),false], null));
})], null)], null)], null):null),(cljs.core.truth_((function (){var and__5000__auto__ = loading_QMARK_;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.empty_QMARK_(items);
} else {
return and__5000__auto__;
}
})())?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.feedback.loading_indicator,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"label","label",1718410804),app.features.guest.home.ctr(lang,new cljs.core.Keyword(null,"loading","loading",-737050189))], null)], null):((((cljs.core.not(loading_QMARK_)) && (((cljs.core.empty_QMARK_(items)) && ((error == null))))))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-lg p-6 text-center space-y-3 my-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink-muted"], null),app.features.guest.home.ctr(lang,new cljs.core.Keyword(null,"empty-title","empty-title",-495118694))], null),((clojure.string.blank_QMARK_(route_district))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.features.guest.home.select_district_BANG_(null);
})], null),app.features.guest.home.ctr(lang,new cljs.core.Keyword(null,"show-all-districts","show-all-districts",382684420))], null))], null):new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-label","aria-label",455891514),"\u0421\u043F\u0438\u0441\u043E\u043A \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439",new cljs.core.Keyword(null,"class","class",-2030961996),"grid grid-cols-2 gap-3 md:grid-cols-1 md:gap-3"], null),(function (){var iter__5480__auto__ = (function app$features$guest$home$catalog_view_$_iter__20467(s__20468){
return (new cljs.core.LazySeq(null,(function (){
var s__20468__$1 = s__20468;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20468__$1);
if(temp__5823__auto__){
var s__20468__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20468__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20468__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20470 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20469 = (0);
while(true){
if((i__20469 < size__5479__auto__)){
var map__20471 = cljs.core._nth(c__5478__auto__,i__20469);
var map__20471__$1 = cljs.core.__destructure_map(map__20471);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20471__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var section = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20471__$1,new cljs.core.Keyword(null,"section","section",-300141526));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20471__$1,new cljs.core.Keyword(null,"title","title",636505583));
var description = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20471__$1,new cljs.core.Keyword(null,"description","description",-1428560544));
cljs.core.chunk_append(b__20470,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.cards.ad_card,new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),id,new cljs.core.Keyword(null,"title","title",636505583),title,new cljs.core.Keyword(null,"description","description",-1428560544),description,new cljs.core.Keyword(null,"top?","top?",-1883283796),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(section,"top"),new cljs.core.Keyword(null,"max-description-length","max-description-length",184274468),app.config.description_preview_max_length,new cljs.core.Keyword(null,"href","href",-793805698),app.router.href.cljs$core$IFn$_invoke$arity$1(["/ad/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)].join('')),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__20469,map__20471,map__20471__$1,id,section,title,description,c__5478__auto__,size__5479__auto__,b__20470,s__20468__$2,temp__5823__auto__,lang,route,route_district,map__20456,map__20456__$1,items,loading_QMARK_,error,has_more_QMARK_,districts){
return (function (e){
if(cljs.core.truth_(e)){
e.preventDefault();
} else {
}

return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/ad/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)].join(''));
});})(i__20469,map__20471,map__20471__$1,id,section,title,description,c__5478__auto__,size__5479__auto__,b__20470,s__20468__$2,temp__5823__auto__,lang,route,route_district,map__20456,map__20456__$1,items,loading_QMARK_,error,has_more_QMARK_,districts))
,new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"responsive","responsive",-1606632318)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)));

var G__20493 = (i__20469 + (1));
i__20469 = G__20493;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20470),app$features$guest$home$catalog_view_$_iter__20467(cljs.core.chunk_rest(s__20468__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20470),null);
}
} else {
var map__20473 = cljs.core.first(s__20468__$2);
var map__20473__$1 = cljs.core.__destructure_map(map__20473);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20473__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var section = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20473__$1,new cljs.core.Keyword(null,"section","section",-300141526));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20473__$1,new cljs.core.Keyword(null,"title","title",636505583));
var description = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20473__$1,new cljs.core.Keyword(null,"description","description",-1428560544));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.cards.ad_card,new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),id,new cljs.core.Keyword(null,"title","title",636505583),title,new cljs.core.Keyword(null,"description","description",-1428560544),description,new cljs.core.Keyword(null,"top?","top?",-1883283796),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(section,"top"),new cljs.core.Keyword(null,"max-description-length","max-description-length",184274468),app.config.description_preview_max_length,new cljs.core.Keyword(null,"href","href",-793805698),app.router.href.cljs$core$IFn$_invoke$arity$1(["/ad/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)].join('')),new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (map__20473,map__20473__$1,id,section,title,description,s__20468__$2,temp__5823__auto__,lang,route,route_district,map__20456,map__20456__$1,items,loading_QMARK_,error,has_more_QMARK_,districts){
return (function (e){
if(cljs.core.truth_(e)){
e.preventDefault();
} else {
}

return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(["/ad/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)].join(''));
});})(map__20473,map__20473__$1,id,section,title,description,s__20468__$2,temp__5823__auto__,lang,route,route_district,map__20456,map__20456__$1,items,loading_QMARK_,error,has_more_QMARK_,districts))
,new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"responsive","responsive",-1606632318)], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),id], null)),app$features$guest$home$catalog_view_$_iter__20467(cljs.core.rest(s__20468__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(items);
})()], null),(cljs.core.truth_(loading_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-4"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.feedback.loading_indicator,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),app.features.guest.home.ctr(lang,new cljs.core.Keyword(null,"loading-more","loading-more",-1145525667)),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"sm","sm",-1402575065)], null)], null)], null):null),(cljs.core.truth_((function (){var and__5000__auto__ = has_more_QMARK_;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(loading_QMARK_);
} else {
return and__5000__auto__;
}
})())?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"mt-5 flex justify-center"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"on-click","on-click",1632826543),app.features.guest.home.load_next_page_BANG_], null),app.features.guest.home.ctr(lang,new cljs.core.Keyword(null,"load-more","load-more",1492245467))], null)], null):null)], null)
))], null);
});
app.features.guest.home.home_page = (function app$features$guest$home$home_page(){
var scroll_listener = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var sync_route_data_BANG_ = (function (){
var route_district = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.state.current_route(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"query","query",-1288509510),new cljs.core.Keyword(null,"district","district",-151530433)], null));
var loaded_district = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app.state.feature_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"catalog","catalog",-439057154),new cljs.core.Keyword(null,"loaded-district","loaded-district",1273045287)], null));
app.features.guest.home.load_districts_BANG_.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"slug","slug",2029314850).cljs$core$IFn$_invoke$arity$1(app.config.default_city));

if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(route_district,loaded_district)) || (((cljs.core.empty_QMARK_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app.state.feature_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"catalog","catalog",-439057154),new cljs.core.Keyword(null,"items","items",1031954938)], null)))) && (((cljs.core.not(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app.state.feature_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"catalog","catalog",-439057154),new cljs.core.Keyword(null,"loading?","loading?",1905707049)], null)))) && ((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app.state.feature_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"catalog","catalog",-439057154),new cljs.core.Keyword(null,"error","error",-978969032)], null)) == null)))))))){
return app.features.guest.home.load_catalog_BANG_(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"district","district",-151530433),route_district,new cljs.core.Keyword(null,"page","page",849072397),(1),new cljs.core.Keyword(null,"append?","append?",123923917),false], null));
} else {
return null;
}
});
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"guest-home-page",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_){
sync_route_data_BANG_();

if((typeof window !== 'undefined')){
var handler = (function (___$1){
return app.features.guest.home.handle_scroll_BANG_();
});
cljs.core.reset_BANG_(scroll_listener,handler);

return window.addEventListener("scroll",handler);
} else {
return null;
}
}),new cljs.core.Keyword(null,"component-did-update","component-did-update",-1468549173),(function (_,___$1){
var route_district = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.state.current_route(),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"query","query",-1288509510),new cljs.core.Keyword(null,"district","district",-151530433)], null));
var loaded_district = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app.state.feature_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"catalog","catalog",-439057154),new cljs.core.Keyword(null,"loaded-district","loaded-district",1273045287)], null));
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(route_district,loaded_district)){
return app.features.guest.home.load_catalog_BANG_(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"district","district",-151530433),route_district,new cljs.core.Keyword(null,"page","page",849072397),(1),new cljs.core.Keyword(null,"append?","append?",123923917),false], null));
} else {
return null;
}
}),new cljs.core.Keyword(null,"component-will-unmount","component-will-unmount",-2058314698),(function (_){
if(cljs.core.truth_((function (){var and__5000__auto__ = (typeof window !== 'undefined');
if(and__5000__auto__){
return cljs.core.deref(scroll_listener);
} else {
return and__5000__auto__;
}
})())){
window.removeEventListener("scroll",cljs.core.deref(scroll_listener));

return cljs.core.reset_BANG_(scroll_listener,null);
} else {
return null;
}
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),app.features.guest.home.catalog_view], null));
});

//# sourceMappingURL=app.features.guest.home.js.map
