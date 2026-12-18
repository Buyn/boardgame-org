goog.provide('app.services.mock.adapter');
app.services.mock.adapter.account_by_id = (function app$services$mock$adapter$account_by_id(state,id){
return app.services.mock.db.find_by_id(new cljs.core.Keyword(null,"accounts","accounts",-935308676).cljs$core$IFn$_invoke$arity$1(state),id);
});
app.services.mock.adapter.staff_by_id = (function app$services$mock$adapter$staff_by_id(state,id){
return app.services.mock.db.find_by_id(new cljs.core.Keyword(null,"staff","staff",-921597568).cljs$core$IFn$_invoke$arity$1(state),id);
});
app.services.mock.adapter.ad_by_id = (function app$services$mock$adapter$ad_by_id(state,id){
return app.services.mock.db.find_by_id(new cljs.core.Keyword(null,"ads","ads",-2079525204).cljs$core$IFn$_invoke$arity$1(state),id);
});
app.services.mock.adapter.active_boost_price = (function app$services$mock$adapter$active_boost_price(state){
var or__5002__auto__ = new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627).cljs$core$IFn$_invoke$arity$1(cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"active","active",1895962068),new cljs.core.Keyword(null,"boost-prices","boost-prices",-994969387).cljs$core$IFn$_invoke$arity$1(state))));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (900);
}
});
app.services.mock.adapter.active_legal_revision = (function app$services$mock$adapter$active_legal_revision(state,doc_key){
return cljs.core.last(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"revision","revision",-1350113114),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20184_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20184_SHARP_),"active");
}),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"legal-docs","legal-docs",-1782592303),doc_key], null)))));
});
app.services.mock.adapter.pending_legal_docs_for_account = (function app$services$mock$adapter$pending_legal_docs_for_account(state,account){
var accepted = new cljs.core.Keyword(null,"accepted_docs","accepted_docs",791981758).cljs$core$IFn$_invoke$arity$1(account);
return cljs.core.vec((function (){var iter__5480__auto__ = (function app$services$mock$adapter$pending_legal_docs_for_account_$_iter__20185(s__20186){
return (new cljs.core.LazySeq(null,(function (){
var s__20186__$1 = s__20186;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20186__$1);
if(temp__5823__auto__){
var s__20186__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20186__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20186__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20188 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20187 = (0);
while(true){
if((i__20187 < size__5479__auto__)){
var doc_key = cljs.core._nth(c__5478__auto__,i__20187);
var latest = app.services.mock.adapter.active_legal_revision(state,doc_key);
var accepted_rev = cljs.core.get.cljs$core$IFn$_invoke$arity$3(accepted,doc_key,(0));
if(cljs.core.truth_((function (){var and__5000__auto__ = latest;
if(cljs.core.truth_(and__5000__auto__)){
return (accepted_rev < new cljs.core.Keyword(null,"revision","revision",-1350113114).cljs$core$IFn$_invoke$arity$1(latest));
} else {
return and__5000__auto__;
}
})())){
cljs.core.chunk_append(b__20188,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"doc-type","doc-type",1137629668),doc_key,new cljs.core.Keyword(null,"revision","revision",-1350113114),new cljs.core.Keyword(null,"revision","revision",-1350113114).cljs$core$IFn$_invoke$arity$1(latest),new cljs.core.Keyword(null,"effective-date","effective-date",-351755467),new cljs.core.Keyword(null,"effective_date","effective_date",-1487038928).cljs$core$IFn$_invoke$arity$1(latest),new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(latest),new cljs.core.Keyword(null,"changes","changes",1492088),new cljs.core.Keyword(null,"changes","changes",1492088).cljs$core$IFn$_invoke$arity$1(latest)], null));

var G__20387 = (i__20187 + (1));
i__20187 = G__20387;
continue;
} else {
var G__20388 = (i__20187 + (1));
i__20187 = G__20388;
continue;
}
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20188),app$services$mock$adapter$pending_legal_docs_for_account_$_iter__20185(cljs.core.chunk_rest(s__20186__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20188),null);
}
} else {
var doc_key = cljs.core.first(s__20186__$2);
var latest = app.services.mock.adapter.active_legal_revision(state,doc_key);
var accepted_rev = cljs.core.get.cljs$core$IFn$_invoke$arity$3(accepted,doc_key,(0));
if(cljs.core.truth_((function (){var and__5000__auto__ = latest;
if(cljs.core.truth_(and__5000__auto__)){
return (accepted_rev < new cljs.core.Keyword(null,"revision","revision",-1350113114).cljs$core$IFn$_invoke$arity$1(latest));
} else {
return and__5000__auto__;
}
})())){
return cljs.core.cons(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"doc-type","doc-type",1137629668),doc_key,new cljs.core.Keyword(null,"revision","revision",-1350113114),new cljs.core.Keyword(null,"revision","revision",-1350113114).cljs$core$IFn$_invoke$arity$1(latest),new cljs.core.Keyword(null,"effective-date","effective-date",-351755467),new cljs.core.Keyword(null,"effective_date","effective_date",-1487038928).cljs$core$IFn$_invoke$arity$1(latest),new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(latest),new cljs.core.Keyword(null,"changes","changes",1492088),new cljs.core.Keyword(null,"changes","changes",1492088).cljs$core$IFn$_invoke$arity$1(latest)], null),app$services$mock$adapter$pending_legal_docs_for_account_$_iter__20185(cljs.core.rest(s__20186__$2)));
} else {
var G__20389 = cljs.core.rest(s__20186__$2);
s__20186__$1 = G__20389;
continue;
}
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"offer","offer",-124575128),new cljs.core.Keyword(null,"privacy","privacy",555299625)], null));
})());
});
app.services.mock.adapter.account_visible_to_guests_QMARK_ = (function app$services$mock$adapter$account_visible_to_guests_QMARK_(state,account_id){
var acc = app.services.mock.adapter.account_by_id(state,account_id);
var and__5000__auto__ = acc;
if(cljs.core.truth_(and__5000__auto__)){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(acc),"active")) && (cljs.core.empty_QMARK_(new cljs.core.Keyword(null,"suspension_reasons","suspension_reasons",-1153143393).cljs$core$IFn$_invoke$arity$1(acc))));
} else {
return and__5000__auto__;
}
});
app.services.mock.adapter.sanitize_account = (function app$services$mock$adapter$sanitize_account(acc){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(acc,new cljs.core.Keyword(null,"password","password",417022471));
});
app.services.mock.adapter.sanitize_staff = (function app$services$mock$adapter$sanitize_staff(s){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(s,new cljs.core.Keyword(null,"password","password",417022471),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"totp_code","totp_code",-1510374358),new cljs.core.Keyword(null,"recovery_codes","recovery_codes",1384050100)], 0));
});
app.services.mock.adapter.replace_by_id = (function app$services$mock$adapter$replace_by_id(coll,id,f){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (item){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(item),id)){
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(item) : f.call(null,item));
} else {
return item;
}
}),coll);
});
app.services.mock.adapter.require_staff_role = (function app$services$mock$adapter$require_staff_role(state,staff_id,role){
var member = app.services.mock.adapter.staff_by_id(state,staff_id);
if((member == null)){
return app.errors.auth_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"staff-not-found","staff-not-found",1102313528),"\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(member),"active")){
return app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"staff-disabled","staff-disabled",-1761176514),"\u0423\u0447\u0451\u0442\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430 \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u0430");
} else {
if(cljs.core.truth_((function (){var and__5000__auto__ = role;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([cljs.core.name(role)]),new cljs.core.Keyword(null,"roles","roles",143379530).cljs$core$IFn$_invoke$arity$1(member)));
} else {
return and__5000__auto__;
}
})())){
return app.errors.authz_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"missing-role","missing-role",79141729),"\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u043F\u0440\u0430\u0432 \u0434\u043B\u044F \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"required-role","required-role",2094754254),role,new cljs.core.Keyword(null,"roles","roles",143379530),new cljs.core.Keyword(null,"roles","roles",143379530).cljs$core$IFn$_invoke$arity$1(member)], null));
} else {
return member;

}
}
}
});
app.services.mock.adapter.rotate_top_ads_if_needed_BANG_ = (function app$services$mock$adapter$rotate_top_ads_if_needed_BANG_(){
var step = (function (){var x__5087__auto__ = (1);
var y__5088__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(app.services.mock.db.db),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"settings","settings",1556144875),new cljs.core.Keyword(null,"top_rotation_step","top_rotation_step",1311866821)], null),(5));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var req_count = (cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(app.services.mock.db.db),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.Keyword(null,"catalog-request-count","catalog-request-count",-428004080)], null),(0)) + (1));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.services.mock.db.db,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.Keyword(null,"catalog-request-count","catalog-request-count",-428004080)], null),req_count);

if((cljs.core.mod(req_count,step) === (0))){
var top_ads = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"top_order_key","top_order_key",1205091529),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20190_SHARP_){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20190_SHARP_),"published")) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"section","section",-300141526).cljs$core$IFn$_invoke$arity$1(p1__20190_SHARP_),"top")));
}),new cljs.core.Keyword(null,"ads","ads",-2079525204).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.services.mock.db.db))));
if((cljs.core.count(top_ads) > (1))){
var first_ad = cljs.core.first(top_ads);
var max_key = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.max,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"top_order_key","top_order_key",1205091529),top_ads));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"ads","ads",-2079525204),app.services.mock.adapter.replace_by_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(first_ad),(function (p1__20191_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__20191_SHARP_,new cljs.core.Keyword(null,"top_order_key","top_order_key",1205091529),(max_key + (10)));
})], 0));
} else {
return null;
}
} else {
return null;
}
});
app.services.mock.adapter.op_catalog_list_ads = (function app$services$mock$adapter$op_catalog_list_ads(p__20194){
var map__20195 = p__20194;
var map__20195__$1 = cljs.core.__destructure_map(map__20195);
var city = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20195__$1,new cljs.core.Keyword(null,"city","city",-393302614),"astana");
var district = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20195__$1,new cljs.core.Keyword(null,"district","district",-151530433));
var page = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20195__$1,new cljs.core.Keyword(null,"page","page",849072397),(1));
var page_size = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20195__$1,new cljs.core.Keyword(null,"page-size","page-size",223836073),(15));
app.services.mock.adapter.rotate_top_ads_if_needed_BANG_();

var state = cljs.core.deref(app.services.mock.db.db);
var visible_ads = cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (ad){
var and__5000__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"published");
if(and__5000__auto__){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"city_slug","city_slug",2085457380).cljs$core$IFn$_invoke$arity$1(ad),city);
if(and__5000__auto____$1){
var and__5000__auto____$2 = ((clojure.string.blank_QMARK_(district)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"district_slug","district_slug",-251241566).cljs$core$IFn$_invoke$arity$1(ad),district)));
if(and__5000__auto____$2){
return app.services.mock.adapter.account_visible_to_guests_QMARK_(state,new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(ad));
} else {
return and__5000__auto____$2;
}
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
}),new cljs.core.Keyword(null,"ads","ads",-2079525204).cljs$core$IFn$_invoke$arity$1(state));
var top_ads = cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.juxt.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"top_order_key","top_order_key",1205091529),new cljs.core.Keyword(null,"id","id",-1388402092)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20192_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"section","section",-300141526).cljs$core$IFn$_invoke$arity$1(p1__20192_SHARP_),"top");
}),visible_ads));
var regular_ads = cljs.core.reverse(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.juxt.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"boosted_at","boosted_at",904150545),new cljs.core.Keyword(null,"id","id",-1388402092)),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20193_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"section","section",-300141526).cljs$core$IFn$_invoke$arity$1(p1__20193_SHARP_),"regular");
}),visible_ads)));
var interleaved = app.services.mock.db.interleave_catalog_ads(top_ads,regular_ads);
var paged = app.services.mock.db.paginate(interleaved,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"page","page",849072397),page,new cljs.core.Keyword(null,"page-size","page-size",223836073),page_size], null));
return app.services.contracts.ok_response(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(paged,new cljs.core.Keyword(null,"city","city",-393302614),city,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"district","district",-151530433),((clojure.string.blank_QMARK_(district))?null:district),new cljs.core.Keyword(null,"request-count","request-count",426155899),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.Keyword(null,"catalog-request-count","catalog-request-count",-428004080)], null))], 0)));
});
app.services.mock.adapter.op_catalog_get_ad = (function app$services$mock$adapter$op_catalog_get_ad(p__20196){
var map__20197 = p__20196;
var map__20197__$1 = cljs.core.__destructure_map(map__20197);
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20197__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var state = cljs.core.deref(app.services.mock.db.db);
var ad = app.services.mock.adapter.ad_by_id(state,ad_id);
if(cljs.core.truth_((function (){var and__5000__auto__ = ad;
if(cljs.core.truth_(and__5000__auto__)){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"published");
if(and__5000__auto____$1){
return app.services.mock.adapter.account_visible_to_guests_QMARK_(state,new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(ad));
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
})())){
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad","ad",1644742331),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(ad,new cljs.core.Keyword(null,"phone","phone",-763596057),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189),new cljs.core.Keyword(null,"moderator_lock","moderator_lock",-1578838381)], 0)),new cljs.core.Keyword(null,"has_whatsapp","has_whatsapp",1684155980),cljs.core.boolean$(new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189).cljs$core$IFn$_invoke$arity$1(ad)))], null));
} else {
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"ad-not-found","ad-not-found",-1704153383),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0438\u043B\u0438 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id], null)));
}
});
app.services.mock.adapter.op_catalog_reveal_contact = (function app$services$mock$adapter$op_catalog_reveal_contact(p__20198){
var map__20199 = p__20198;
var map__20199__$1 = cljs.core.__destructure_map(map__20199);
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20199__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var captcha_token = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20199__$1,new cljs.core.Keyword(null,"captcha-token","captcha-token",679101003));
var state = cljs.core.deref(app.services.mock.db.db);
var ad = app.services.mock.adapter.ad_by_id(state,ad_id);
var reveal_count = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.Keyword(null,"contact-reveal-counts","contact-reveal-counts",1879829080),ad_id], null),(0));
if((((ad == null)) || (((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"published")) || (cljs.core.not(app.services.mock.adapter.account_visible_to_guests_QMARK_(state,new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(ad)))))))){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"ad-not-found","ad-not-found",-1704153383),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id], null)));
} else {
if((((reveal_count >= (3))) && (clojure.string.blank_QMARK_(captcha_token)))){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"captcha-required","captcha-required",-1148456385),"\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435, \u0447\u0442\u043E \u0432\u044B \u043D\u0435 \u0440\u043E\u0431\u043E\u0442, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id,new cljs.core.Keyword(null,"reveal-count","reveal-count",1013659155),reveal_count], null)));
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.services.mock.db.db,cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),new cljs.core.Keyword(null,"contact-reveal-counts","contact-reveal-counts",1879829080),ad_id], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.inc,(0)));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id,new cljs.core.Keyword(null,"phone","phone",-763596057),new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(ad),new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189),new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189).cljs$core$IFn$_invoke$arity$1(ad)], null));

}
}
});
app.services.mock.adapter.op_catalog_submit_report = (function app$services$mock$adapter$op_catalog_submit_report(p__20200){
var map__20201 = p__20200;
var map__20201__$1 = cljs.core.__destructure_map(map__20201);
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20201__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var reason = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20201__$1,new cljs.core.Keyword(null,"reason","reason",-2070751759));
var details = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20201__$1,new cljs.core.Keyword(null,"details","details",1956795411));
var email = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20201__$1,new cljs.core.Keyword(null,"email","email",1415816706));
var state = cljs.core.deref(app.services.mock.db.db);
var ad = app.services.mock.adapter.ad_by_id(state,ad_id);
if((((ad == null)) || (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"published")))){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"ad-not-found","ad-not-found",-1704153383),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id], null)));
} else {
var report = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),app.services.mock.db.next_id_BANG_(),new cljs.core.Keyword(null,"ad_id","ad_id",-58610671),ad_id,new cljs.core.Keyword(null,"reason","reason",-2070751759),reason,new cljs.core.Keyword(null,"details","details",1956795411),details,new cljs.core.Keyword(null,"email","email",1415816706),((clojure.string.blank_QMARK_(email))?null:clojure.string.lower_case(email)),new cljs.core.Keyword(null,"created_at","created_at",1484050750),app.services.mock.db.now_iso()], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"reports","reports",1629311767),cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([report], 0));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"report","report",1394055010),report], null));
}
});
app.services.mock.adapter.op_catalog_list_districts = (function app$services$mock$adapter$op_catalog_list_districts(p__20203){
var map__20204 = p__20203;
var map__20204__$1 = cljs.core.__destructure_map(map__20204);
var city = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20204__$1,new cljs.core.Keyword(null,"city","city",-393302614),"astana");
var state = cljs.core.deref(app.services.mock.db.db);
var districts = cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20202_SHARP_){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"city_slug","city_slug",2085457380).cljs$core$IFn$_invoke$arity$1(p1__20202_SHARP_),city)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20202_SHARP_),"active")));
}),new cljs.core.Keyword(null,"districts","districts",-344357202).cljs$core$IFn$_invoke$arity$1(state)));
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"city","city",-393302614),city,new cljs.core.Keyword(null,"districts","districts",-344357202),districts], null));
});
app.services.mock.adapter.op_catalog_get_legal_doc = (function app$services$mock$adapter$op_catalog_get_legal_doc(p__20207){
var map__20208 = p__20207;
var map__20208__$1 = cljs.core.__destructure_map(map__20208);
var doc_type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20208__$1,new cljs.core.Keyword(null,"doc-type","doc-type",1137629668));
var revisions = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app.services.mock.db.db),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"legal-docs","legal-docs",-1782592303),doc_type], null));
var active = cljs.core.last(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"revision","revision",-1350113114),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20205_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20205_SHARP_),"active");
}),revisions)));
var scheduled = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20206_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20206_SHARP_),"scheduled");
}),revisions));
if(cljs.core.truth_(active)){
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"doc-type","doc-type",1137629668),doc_type,new cljs.core.Keyword(null,"active","active",1895962068),active,new cljs.core.Keyword(null,"scheduled","scheduled",553898551),scheduled], null));
} else {
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"doc-not-found","doc-not-found",327631627),"\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"doc-type","doc-type",1137629668),doc_type], null)));
}
});
app.services.mock.adapter.op_catalog_get_faq = (function app$services$mock$adapter$op_catalog_get_faq(_){
var state = cljs.core.deref(app.services.mock.db.db);
var tariffs = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"active","active",1895962068),new cljs.core.Keyword(null,"tariffs","tariffs",1208197205).cljs$core$IFn$_invoke$arity$1(state));
var find_price = (function (sec,days){
var or__5002__auto__ = new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627).cljs$core$IFn$_invoke$arity$1(cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20209_SHARP_){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"section","section",-300141526).cljs$core$IFn$_invoke$arity$1(p1__20209_SHARP_),sec)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"duration_days","duration_days",-933956682).cljs$core$IFn$_invoke$arity$1(p1__20209_SHARP_),days)));
}),tariffs)));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (0);
}
});
var subs_map = new cljs.core.PersistentArrayMap(null, 5, ["{{regular_30_price}}",cljs.core.str.cljs$core$IFn$_invoke$arity$1(find_price("regular",(30))),"{{top_3_price}}",cljs.core.str.cljs$core$IFn$_invoke$arity$1(find_price("top",(3))),"{{top_7_price}}",cljs.core.str.cljs$core$IFn$_invoke$arity$1(find_price("top",(7))),"{{top_30_price}}",cljs.core.str.cljs$core$IFn$_invoke$arity$1(find_price("top",(30))),"{{boost_price}}",cljs.core.str.cljs$core$IFn$_invoke$arity$1(app.services.mock.adapter.active_boost_price(state))], null);
var interpolate = (function (text){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s,p__20210){
var vec__20211 = p__20210;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20211,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20211,(1),null);
return clojure.string.replace(s,k,v);
}),text,subs_map);
});
var render_section = (function (items){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (item){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(item,new cljs.core.Keyword(null,"answer","answer",-742633163),(function (ans){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__20214){
var vec__20215 = p__20214;
var lang = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20215,(0),null);
var txt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20215,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [lang,interpolate(txt)], null);
}),ans));
}));
}),items);
});
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"guest","guest",692663006),render_section(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"faq","faq",650618613),new cljs.core.Keyword(null,"guest","guest",692663006)], null))),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),render_section(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"faq","faq",650618613),new cljs.core.Keyword(null,"therapist","therapist",-1726100744)], null)))], null));
});
app.services.mock.adapter.op_auth_login = (function app$services$mock$adapter$op_auth_login(p__20219){
var map__20220 = p__20219;
var map__20220__$1 = cljs.core.__destructure_map(map__20220);
var phone = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20220__$1,new cljs.core.Keyword(null,"phone","phone",-763596057));
var password = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20220__$1,new cljs.core.Keyword(null,"password","password",417022471));
var state = cljs.core.deref(app.services.mock.db.db);
var acc = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20218_SHARP_){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(p1__20218_SHARP_),phone)) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20218_SHARP_),"deleted")));
}),new cljs.core.Keyword(null,"accounts","accounts",-935308676).cljs$core$IFn$_invoke$arity$1(state)));
if((((acc == null)) || (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"password","password",417022471).cljs$core$IFn$_invoke$arity$1(acc),password)))){
return app.services.contracts.error_response(app.errors.auth_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"invalid-credentials","invalid-credentials",1781585397),"\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430 \u0438\u043B\u0438 \u043F\u0430\u0440\u043E\u043B\u044C"));
} else {
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"session","session",1008279103),new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(acc),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(acc),new cljs.core.Keyword(null,"phone","phone",-763596057),new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(acc),new cljs.core.Keyword(null,"email","email",1415816706),new cljs.core.Keyword(null,"email","email",1415816706).cljs$core$IFn$_invoke$arity$1(acc),new cljs.core.Keyword(null,"status","status",-1997798413),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(acc)),new cljs.core.Keyword(null,"block-info","block-info",-1675747528),new cljs.core.Keyword(null,"block_info","block_info",108507064).cljs$core$IFn$_invoke$arity$1(acc),new cljs.core.Keyword(null,"suspension-reasons","suspension-reasons",656488691),new cljs.core.Keyword(null,"suspension_reasons","suspension_reasons",-1153143393).cljs$core$IFn$_invoke$arity$1(acc),new cljs.core.Keyword(null,"pending-legal-docs","pending-legal-docs",-1702136115),app.services.mock.adapter.pending_legal_docs_for_account(state,acc)], null)], null));

}
});
app.services.mock.adapter.op_auth_register = (function app$services$mock$adapter$op_auth_register(p__20224){
var map__20225 = p__20224;
var map__20225__$1 = cljs.core.__destructure_map(map__20225);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var phone = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"phone","phone",-763596057));
var email = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"email","email",1415816706));
var password = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"password","password",417022471));
var notification_email_consent_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20225__$1,new cljs.core.Keyword(null,"notification-email-consent?","notification-email-consent?",806689621));
var state = cljs.core.deref(app.services.mock.db.db);
var norm_email = clojure.string.lower_case(clojure.string.trim(email));
var blocked_QMARK_ = cljs.core.some((function (p1__20221_SHARP_){
var and__5000__auto__ = new cljs.core.Keyword(null,"active","active",1895962068).cljs$core$IFn$_invoke$arity$1(p1__20221_SHARP_);
if(cljs.core.truth_(and__5000__auto__)){
return ((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"contact_type","contact_type",999021852).cljs$core$IFn$_invoke$arity$1(p1__20221_SHARP_),"phone")) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"value","value",305978217).cljs$core$IFn$_invoke$arity$1(p1__20221_SHARP_),phone)))) || (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"contact_type","contact_type",999021852).cljs$core$IFn$_invoke$arity$1(p1__20221_SHARP_),"email")) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"value","value",305978217).cljs$core$IFn$_invoke$arity$1(p1__20221_SHARP_),norm_email)))));
} else {
return and__5000__auto__;
}
}),new cljs.core.Keyword(null,"blocked-contacts","blocked-contacts",966643478).cljs$core$IFn$_invoke$arity$1(state));
var duplicate_phone_QMARK_ = cljs.core.some((function (p1__20222_SHARP_){
return ((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20222_SHARP_),"deleted")) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(p1__20222_SHARP_),phone)));
}),new cljs.core.Keyword(null,"accounts","accounts",-935308676).cljs$core$IFn$_invoke$arity$1(state));
var duplicate_email_QMARK_ = cljs.core.some((function (p1__20223_SHARP_){
return ((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20223_SHARP_),"deleted")) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"email","email",1415816706).cljs$core$IFn$_invoke$arity$1(p1__20223_SHARP_),norm_email)));
}),new cljs.core.Keyword(null,"accounts","accounts",-935308676).cljs$core$IFn$_invoke$arity$1(state));
if(cljs.core.truth_(blocked_QMARK_)){
return app.services.contracts.error_response(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"contact-blocked","contact-blocked",-408601714),"\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u0441 \u044D\u0442\u0438\u043C \u043D\u043E\u043C\u0435\u0440\u043E\u043C \u0438\u043B\u0438 e-mail \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430"));
} else {
if(cljs.core.truth_(duplicate_phone_QMARK_)){
return app.services.contracts.error_response(app.errors.conflict_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"phone-already-registered","phone-already-registered",-1097316448),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0441 \u044D\u0442\u0438\u043C \u043D\u043E\u043C\u0435\u0440\u043E\u043C \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430 \u0443\u0436\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442"));
} else {
if(cljs.core.truth_(duplicate_email_QMARK_)){
return app.services.contracts.error_response(app.errors.conflict_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"email-already-registered","email-already-registered",-1205643095),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0441 \u044D\u0442\u0438\u043C e-mail \u0443\u0436\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442"));
} else {
var now = app.services.mock.db.now_iso();
var offer_rev = new cljs.core.Keyword(null,"revision","revision",-1350113114).cljs$core$IFn$_invoke$arity$2(app.services.mock.adapter.active_legal_revision(state,new cljs.core.Keyword(null,"offer","offer",-124575128)),(1));
var privacy_rev = new cljs.core.Keyword(null,"revision","revision",-1350113114).cljs$core$IFn$_invoke$arity$2(app.services.mock.adapter.active_legal_revision(state,new cljs.core.Keyword(null,"privacy","privacy",555299625)),(1));
var new_acc = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"last_password_change_at","last_password_change_at",-246586592),new cljs.core.Keyword(null,"email","email",1415816706),new cljs.core.Keyword(null,"notification_email_consent","notification_email_consent",-403033852),new cljs.core.Keyword(null,"email_undeliverable","email_undeliverable",1381306693),new cljs.core.Keyword(null,"password","password",417022471),new cljs.core.Keyword(null,"phone","phone",-763596057),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"pending_email","pending_email",435585548),new cljs.core.Keyword(null,"email_verified","email_verified",238951503),new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"verified_phones","verified_phones",-738447659),new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630),new cljs.core.Keyword(null,"email_language","email_language",1740127739),new cljs.core.Keyword(null,"created_at","created_at",1484050750),new cljs.core.Keyword(null,"accepted_docs","accepted_docs",791981758),new cljs.core.Keyword(null,"suspension_reasons","suspension_reasons",-1153143393)],[now,norm_email,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"granted","granted",-1093389318),cljs.core.boolean$(notification_email_consent_QMARK_),new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),now,new cljs.core.Keyword(null,"source","source",-433931539),"MS-01",new cljs.core.Keyword(null,"version","version",425292698),(1)], null),false,password,phone,(function (){var n = clojure.string.trim((function (){var or__5002__auto__ = name;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
if(clojure.string.blank_QMARK_(n)){
return "\u041C\u0430\u0441\u0441\u0430\u0436\u0438\u0441\u0442";
} else {
return n;
}
})(),null,true,"active",app.services.mock.db.next_id_BANG_(),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"phone","phone",-763596057),phone,new cljs.core.Keyword(null,"verified_at","verified_at",-1769968637),now], null)], null),(0),"ru",now,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"offer","offer",-124575128),offer_rev,new cljs.core.Keyword(null,"privacy","privacy",555299625),privacy_rev], null),cljs.core.PersistentVector.EMPTY]);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"accounts","accounts",-935308676),cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new_acc], 0));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"account","account",718006320),app.services.mock.adapter.sanitize_account(new_acc),new cljs.core.Keyword(null,"session","session",1008279103),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(new_acc),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(new_acc),new cljs.core.Keyword(null,"phone","phone",-763596057),new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(new_acc),new cljs.core.Keyword(null,"email","email",1415816706),new cljs.core.Keyword(null,"email","email",1415816706).cljs$core$IFn$_invoke$arity$1(new_acc),new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"active","active",1895962068),new cljs.core.Keyword(null,"pending-legal-docs","pending-legal-docs",-1702136115),cljs.core.PersistentVector.EMPTY], null)], null));

}
}
}
});
app.services.mock.adapter.op_auth_accept_legal_terms = (function app$services$mock$adapter$op_auth_accept_legal_terms(p__20227){
var map__20228 = p__20227;
var map__20228__$1 = cljs.core.__destructure_map(map__20228);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20228__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var state = cljs.core.deref(app.services.mock.db.db);
var acc = app.services.mock.adapter.account_by_id(state,account_id);
if(cljs.core.not(acc)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
var offer_rev = new cljs.core.Keyword(null,"revision","revision",-1350113114).cljs$core$IFn$_invoke$arity$2(app.services.mock.adapter.active_legal_revision(state,new cljs.core.Keyword(null,"offer","offer",-124575128)),(1));
var privacy_rev = new cljs.core.Keyword(null,"revision","revision",-1350113114).cljs$core$IFn$_invoke$arity$2(app.services.mock.adapter.active_legal_revision(state,new cljs.core.Keyword(null,"privacy","privacy",555299625)),(1));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"accounts","accounts",-935308676),app.services.mock.adapter.replace_by_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([account_id,(function (p1__20226_SHARP_){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__20226_SHARP_,new cljs.core.Keyword(null,"accepted_docs","accepted_docs",791981758),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"offer","offer",-124575128),offer_rev,new cljs.core.Keyword(null,"privacy","privacy",555299625),privacy_rev], null)),new cljs.core.Keyword(null,"suspension_reasons","suspension_reasons",-1153143393),(function (rs){
return cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["unaccepted_legal_doc",null], null), null),rs));
}));
})], 0));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),account_id,new cljs.core.Keyword(null,"accepted-docs","accepted-docs",1912257818),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"offer","offer",-124575128),offer_rev,new cljs.core.Keyword(null,"privacy","privacy",555299625),privacy_rev], null)], null));
}
});
app.services.mock.adapter.op_auth_logout = (function app$services$mock$adapter$op_auth_logout(_){
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"logged-out?","logged-out?",-1112579492),true], null));
});
app.services.mock.adapter.op_auth_send_verification_code = (function app$services$mock$adapter$op_auth_send_verification_code(p__20229){
var map__20230 = p__20229;
var map__20230__$1 = cljs.core.__destructure_map(map__20230);
var channel = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20230__$1,new cljs.core.Keyword(null,"channel","channel",734187692));
var target = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20230__$1,new cljs.core.Keyword(null,"target","target",253001721));
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"channel","channel",734187692),channel,new cljs.core.Keyword(null,"target","target",253001721),target,new cljs.core.Keyword(null,"masked-target","masked-target",-249748119),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(channel,new cljs.core.Keyword(null,"sms","sms",1841511414)))?app.domain.validation.mask_phone(target):app.domain.validation.mask_email(target)),new cljs.core.Keyword(null,"mock-code","mock-code",1377574465),"123456",new cljs.core.Keyword(null,"cooldown-seconds","cooldown-seconds",117223674),(60)], null));
});
app.services.mock.adapter.op_auth_request_password_recovery = (function app$services$mock$adapter$op_auth_request_password_recovery(p__20232){
var map__20233 = p__20232;
var map__20233__$1 = cljs.core.__destructure_map(map__20233);
var identifier = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20233__$1,new cljs.core.Keyword(null,"identifier","identifier",-805503498));
var trimmed = clojure.string.trim((function (){var or__5002__auto__ = identifier;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var norm_phone = app.domain.validation.normalize_phone(trimmed);
var norm_email = clojure.string.lower_case(trimmed);
var acc = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20231_SHARP_){
return ((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20231_SHARP_),"deleted")) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(p1__20231_SHARP_),norm_phone)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(clojure.string.lower_case((function (){var or__5002__auto____$1 = new cljs.core.Keyword(null,"email","email",1415816706).cljs$core$IFn$_invoke$arity$1(p1__20231_SHARP_);
if(cljs.core.truth_(or__5002__auto____$1)){
return or__5002__auto____$1;
} else {
return "";
}
})()),norm_email)))));
}),new cljs.core.Keyword(null,"accounts","accounts",-935308676).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.services.mock.db.db))));
if(cljs.core.not(acc)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0441 \u0442\u0430\u043A\u0438\u043C\u0438 \u0434\u0430\u043D\u043D\u044B\u043C\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(acc),new cljs.core.Keyword(null,"masked-phone","masked-phone",554991058),app.domain.validation.mask_phone(new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(acc)),new cljs.core.Keyword(null,"masked-email","masked-email",2119870835),app.domain.validation.mask_email(new cljs.core.Keyword(null,"email","email",1415816706).cljs$core$IFn$_invoke$arity$1(acc)),new cljs.core.Keyword(null,"mock-code","mock-code",1377574465),"123456"], null));
}
});
app.services.mock.adapter.op_auth_confirm_password_recovery = (function app$services$mock$adapter$op_auth_confirm_password_recovery(p__20235){
var map__20236 = p__20235;
var map__20236__$1 = cljs.core.__destructure_map(map__20236);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20236__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20236__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var new_password = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20236__$1,new cljs.core.Keyword(null,"new-password","new-password",-1530942754));
var acc = app.services.mock.adapter.account_by_id(cljs.core.deref(app.services.mock.db.db),account_id);
if((((acc == null)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(acc),"deleted")))){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(cljs.core.str.cljs$core$IFn$_invoke$arity$1(code)),"123456")){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"invalid-code","invalid-code",472998642),"\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043A\u043E\u0434 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F (\u0434\u043B\u044F \u0442\u0435\u0441\u0442\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 123456)"));
} else {
if((!(app.domain.validation.valid_password_QMARK_(new_password)))){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"weak-password","weak-password",890245550),"\u041F\u0430\u0440\u043E\u043B\u044C \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043E\u0442 8 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432 \u0438 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u0431\u0443\u043A\u0432\u0443 \u0438 \u0446\u0438\u0444\u0440\u0443"));
} else {
var now = app.services.mock.db.now_iso();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"accounts","accounts",-935308676),app.services.mock.adapter.replace_by_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([account_id,(function (p1__20234_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__20234_SHARP_,new cljs.core.Keyword(null,"password","password",417022471),new_password,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"last_password_change_at","last_password_change_at",-246586592),now], 0));
})], 0));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"password-updated?","password-updated?",891415734),true], null));

}
}
}
});
app.services.mock.adapter.validate_photos_for_ad = (function app$services$mock$adapter$validate_photos_for_ad(state,photos,exclude_ad_id){
var max_photos = new cljs.core.Keyword(null,"max-photos-per-ad","max-photos-per-ad",2098686560).cljs$core$IFn$_invoke$arity$1(app.config.mock_defaults);
if((cljs.core.count(photos) > max_photos)){
return app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"too-many-photos","too-many-photos",-1935890018),["\u041C\u043E\u0436\u043D\u043E \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043D\u0435 \u0431\u043E\u043B\u0435\u0435 ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(max_photos)," \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0439"].join(''));
} else {
if(cljs.core.truth_(cljs.core.some((function (p1__20237_SHARP_){
return app.services.mock.db.duplicate_photo_pixel_hash_QMARK_.cljs$core$IFn$_invoke$arity$variadic(state,new cljs.core.Keyword(null,"pixel_hash","pixel_hash",563600931).cljs$core$IFn$_invoke$arity$1(p1__20237_SHARP_),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"exclude-ad-id","exclude-ad-id",1323884617),exclude_ad_id], 0));
}),photos))){
return app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"duplicate-photo","duplicate-photo",1105070022),"\u041E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D \u0434\u0443\u0431\u043B\u0438\u043A\u0430\u0442 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438, \u0443\u0436\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u043C\u043E\u0439 \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0438");
} else {
return null;

}
}
});
app.services.mock.adapter.latest_decision_for_ad = (function app$services$mock$adapter$latest_decision_for_ad(state,ad_id){
return cljs.core.last(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"created_at","created_at",1484050750),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20238_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad_id","ad_id",-58610671).cljs$core$IFn$_invoke$arity$1(p1__20238_SHARP_),ad_id);
}),new cljs.core.Keyword(null,"moderation-decisions","moderation-decisions",-621836786).cljs$core$IFn$_invoke$arity$1(state))));
});
app.services.mock.adapter.op_therapist_list_tariffs = (function app$services$mock$adapter$op_therapist_list_tariffs(_){
var state = cljs.core.deref(app.services.mock.db.db);
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"tariffs","tariffs",1208197205),cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"active","active",1895962068),new cljs.core.Keyword(null,"tariffs","tariffs",1208197205).cljs$core$IFn$_invoke$arity$1(state))),new cljs.core.Keyword(null,"boost-price-kzt","boost-price-kzt",-761747526),app.services.mock.adapter.active_boost_price(state)], null));
});
app.services.mock.adapter.op_therapist_list_my_ads = (function app$services$mock$adapter$op_therapist_list_my_ads(p__20240){
var map__20241 = p__20240;
var map__20241__$1 = cljs.core.__destructure_map(map__20241);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20241__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var state = cljs.core.deref(app.services.mock.db.db);
var ads = cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20239_SHARP_){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(p1__20239_SHARP_),account_id)) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20239_SHARP_),"deleted")));
}),new cljs.core.Keyword(null,"ads","ads",-2079525204).cljs$core$IFn$_invoke$arity$1(state)));
var placements_by_ad = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = (function app$services$mock$adapter$op_therapist_list_my_ads_$_iter__20242(s__20243){
return (new cljs.core.LazySeq(null,(function (){
var s__20243__$1 = s__20243;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20243__$1);
if(temp__5823__auto__){
var s__20243__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20243__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20243__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20245 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20244 = (0);
while(true){
if((i__20244 < size__5479__auto__)){
var ad = cljs.core._nth(c__5478__auto__,i__20244);
var p = app.services.mock.db.active_placement_for_ad(state,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad));
if(cljs.core.truth_(p)){
cljs.core.chunk_append(b__20245,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad),p], null));

var G__20458 = (i__20244 + (1));
i__20244 = G__20458;
continue;
} else {
var G__20459 = (i__20244 + (1));
i__20244 = G__20459;
continue;
}
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20245),app$services$mock$adapter$op_therapist_list_my_ads_$_iter__20242(cljs.core.chunk_rest(s__20243__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20245),null);
}
} else {
var ad = cljs.core.first(s__20243__$2);
var p = app.services.mock.db.active_placement_for_ad(state,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad));
if(cljs.core.truth_(p)){
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad),p], null),app$services$mock$adapter$op_therapist_list_my_ads_$_iter__20242(cljs.core.rest(s__20243__$2)));
} else {
var G__20462 = cljs.core.rest(s__20243__$2);
s__20243__$1 = G__20462;
continue;
}
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(ads);
})());
var decisions_by_ad = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = (function app$services$mock$adapter$op_therapist_list_my_ads_$_iter__20246(s__20247){
return (new cljs.core.LazySeq(null,(function (){
var s__20247__$1 = s__20247;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20247__$1);
if(temp__5823__auto__){
var s__20247__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20247__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20247__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20249 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20248 = (0);
while(true){
if((i__20248 < size__5479__auto__)){
var ad = cljs.core._nth(c__5478__auto__,i__20248);
var d = app.services.mock.adapter.latest_decision_for_ad(state,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad));
if(cljs.core.truth_(d)){
cljs.core.chunk_append(b__20249,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad),d], null));

var G__20463 = (i__20248 + (1));
i__20248 = G__20463;
continue;
} else {
var G__20464 = (i__20248 + (1));
i__20248 = G__20464;
continue;
}
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20249),app$services$mock$adapter$op_therapist_list_my_ads_$_iter__20246(cljs.core.chunk_rest(s__20247__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20249),null);
}
} else {
var ad = cljs.core.first(s__20247__$2);
var d = app.services.mock.adapter.latest_decision_for_ad(state,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad));
if(cljs.core.truth_(d)){
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad),d], null),app$services$mock$adapter$op_therapist_list_my_ads_$_iter__20246(cljs.core.rest(s__20247__$2)));
} else {
var G__20466 = cljs.core.rest(s__20247__$2);
s__20247__$1 = G__20466;
continue;
}
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(ads);
})());
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"items","items",1031954938),ads,new cljs.core.Keyword(null,"total","total",1916810418),cljs.core.count(ads),new cljs.core.Keyword(null,"placements-by-ad","placements-by-ad",2129087112),placements_by_ad,new cljs.core.Keyword(null,"decisions-by-ad","decisions-by-ad",316612902),decisions_by_ad], null));
});
app.services.mock.adapter.op_therapist_get_my_ad = (function app$services$mock$adapter$op_therapist_get_my_ad(p__20250){
var map__20251 = p__20250;
var map__20251__$1 = cljs.core.__destructure_map(map__20251);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20251__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20251__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var state = cljs.core.deref(app.services.mock.db.db);
var acc = app.services.mock.adapter.account_by_id(state,account_id);
var ad = app.services.mock.adapter.ad_by_id(state,ad_id);
if((acc == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
if((((ad == null)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"deleted")))){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad-not-found","ad-not-found",-1704153383),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(ad),account_id)){
return app.services.contracts.error_response(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"not-ad-owner","not-ad-owner",-1796372886),"\u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A \u044D\u0442\u043E\u043C\u0443 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044E"));
} else {
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"ad","ad",1644742331),ad,new cljs.core.Keyword(null,"placement","placement",768366651),app.services.mock.db.active_placement_for_ad(state,ad_id),new cljs.core.Keyword(null,"latest-decision","latest-decision",-110767984),app.services.mock.adapter.latest_decision_for_ad(state,ad_id),new cljs.core.Keyword(null,"verified-phones","verified-phones",1403763661),new cljs.core.Keyword(null,"verified_phones","verified_phones",-738447659).cljs$core$IFn$_invoke$arity$1(acc),new cljs.core.Keyword(null,"tariffs","tariffs",1208197205),cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"active","active",1895962068),new cljs.core.Keyword(null,"tariffs","tariffs",1208197205).cljs$core$IFn$_invoke$arity$1(state))),new cljs.core.Keyword(null,"boost-price-kzt","boost-price-kzt",-761747526),app.services.mock.adapter.active_boost_price(state),new cljs.core.Keyword(null,"wallet-balance-kzt","wallet-balance-kzt",1238653549),new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc),new cljs.core.Keyword(null,"rejection-reasons","rejection-reasons",-533198879),new cljs.core.Keyword(null,"rejection-reasons","rejection-reasons",-533198879).cljs$core$IFn$_invoke$arity$1(state)], null));

}
}
}
});
app.services.mock.adapter.op_therapist_create_ad = (function app$services$mock$adapter$op_therapist_create_ad(p__20253){
var map__20254 = p__20253;
var map__20254__$1 = cljs.core.__destructure_map(map__20254);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20254__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20254__$1,new cljs.core.Keyword(null,"title","title",636505583));
var description = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20254__$1,new cljs.core.Keyword(null,"description","description",-1428560544));
var therapist_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20254__$1,new cljs.core.Keyword(null,"therapist-name","therapist-name",-647058835));
var phone = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20254__$1,new cljs.core.Keyword(null,"phone","phone",-763596057));
var whatsapp = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20254__$1,new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189));
var district_slug = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20254__$1,new cljs.core.Keyword(null,"district-slug","district-slug",56729737));
var photos = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20254__$1,new cljs.core.Keyword(null,"photos","photos",11691538));
var state = cljs.core.deref(app.services.mock.db.db);
var acc = app.services.mock.adapter.account_by_id(state,account_id);
var draft_count = cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20252_SHARP_){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(p1__20252_SHARP_),account_id)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20252_SHARP_),"draft")) && ((app.services.mock.db.active_placement_for_ad(state,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(p1__20252_SHARP_)) == null)))));
}),new cljs.core.Keyword(null,"ads","ads",-2079525204).cljs$core$IFn$_invoke$arity$1(state)));
var photo_err = ((cljs.core.seq(photos))?app.services.mock.adapter.validate_photos_for_ad(state,photos,null):null);
if((acc == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(acc),"blocked")){
return app.services.contracts.error_response(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-blocked","account-blocked",-1673540864),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D"));
} else {
if((draft_count >= new cljs.core.Keyword(null,"max-drafts-without-placement","max-drafts-without-placement",-264952053).cljs$core$IFn$_invoke$arity$1(app.config.mock_defaults))){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"draft-limit-reached","draft-limit-reached",-961975721),"\u0414\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442 \u043B\u0438\u043C\u0438\u0442 \u0432 10 \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A\u043E\u0432 \u0431\u0435\u0437 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u043E\u0433\u043E \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u044F"));
} else {
if(cljs.core.truth_(photo_err)){
return app.services.contracts.error_response(photo_err);
} else {
var now = app.services.mock.db.now_iso();
var ad = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"district_slug","district_slug",-251241566),new cljs.core.Keyword(null,"city_slug","city_slug",2085457380),new cljs.core.Keyword(null,"account_id","account_id",1488638694),new cljs.core.Keyword(null,"phone","phone",-763596057),new cljs.core.Keyword(null,"therapist_name","therapist_name",-540757208),new cljs.core.Keyword(null,"top_order_key","top_order_key",1205091529),new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),new cljs.core.Keyword(null,"boosted_at","boosted_at",904150545),new cljs.core.Keyword(null,"photos","photos",11691538),new cljs.core.Keyword(null,"moderator_lock","moderator_lock",-1578838381),new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"version","version",425292698),new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189),new cljs.core.Keyword(null,"created_at","created_at",1484050750),new cljs.core.Keyword(null,"approved_rules_version","approved_rules_version",-308263490)],[(function (){var or__5002__auto__ = description;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),district_slug,"astana",account_id,(function (){var or__5002__auto__ = phone;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(acc);
}
})(),(function (){var or__5002__auto__ = therapist_name;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(acc);
}
})(),null,null,(function (){var or__5002__auto__ = title;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),now,null,cljs.core.vec((function (){var or__5002__auto__ = photos;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})()),null,"draft",app.services.mock.db.next_id_BANG_(),(1),whatsapp,now,null]);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"ads","ads",-2079525204),cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ad], 0));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad","ad",1644742331),ad], null));

}
}
}
}
});
app.services.mock.adapter.op_therapist_update_ad = (function app$services$mock$adapter$op_therapist_update_ad(p__20255){
var map__20256 = p__20255;
var map__20256__$1 = cljs.core.__destructure_map(map__20256);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20256__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20256__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var version = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20256__$1,new cljs.core.Keyword(null,"version","version",425292698));
var changes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20256__$1,new cljs.core.Keyword(null,"changes","changes",1492088));
var submit_for_moderation_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20256__$1,new cljs.core.Keyword(null,"submit-for-moderation?","submit-for-moderation?",-1457472841));
var state = cljs.core.deref(app.services.mock.db.db);
var ad = app.services.mock.adapter.ad_by_id(state,ad_id);
var photo_err = ((cljs.core.seq(new cljs.core.Keyword(null,"photos","photos",11691538).cljs$core$IFn$_invoke$arity$1(changes)))?app.services.mock.adapter.validate_photos_for_ad(state,new cljs.core.Keyword(null,"photos","photos",11691538).cljs$core$IFn$_invoke$arity$1(changes),ad_id):null);
if((((ad == null)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"deleted")))){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad-not-found","ad-not-found",-1704153383),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(ad),account_id)){
return app.services.contracts.error_response(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"not-ad-owner","not-ad-owner",-1796372886),"\u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A \u044D\u0442\u043E\u043C\u0443 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044E"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"version","version",425292698).cljs$core$IFn$_invoke$arity$1(ad),version)){
return app.services.contracts.error_response(app.errors.conflict_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"version-conflict","version-conflict",1529170676),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u0431\u044B\u043B\u043E \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u043E. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"expected-version","expected-version",-751566746),version,new cljs.core.Keyword(null,"current-version","current-version",326454225),new cljs.core.Keyword(null,"version","version",425292698).cljs$core$IFn$_invoke$arity$1(ad)], null)));
} else {
if(cljs.core.truth_(photo_err)){
return app.services.contracts.error_response(photo_err);
} else {
var allowed_keys = new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"therapist_name","therapist_name",-540757208),new cljs.core.Keyword(null,"phone","phone",-763596057),new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189),new cljs.core.Keyword(null,"district_slug","district_slug",-251241566),new cljs.core.Keyword(null,"photos","photos",11691538)], null);
var patch = cljs.core.select_keys((function (){var or__5002__auto__ = changes;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})(),allowed_keys);
var now = app.services.mock.db.now_iso();
var updated = (cljs.core.truth_((function (){var and__5000__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"published");
if(and__5000__auto__){
return submit_for_moderation_QMARK_;
} else {
return and__5000__auto__;
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ad,new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"changes","changes",1492088),patch,new cljs.core.Keyword(null,"submitted_at","submitted_at",465764339),now], null)),new cljs.core.Keyword(null,"version","version",425292698),cljs.core.inc),new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),now):cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3((function (){var G__20257 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ad,patch], 0));
if(cljs.core.truth_((function (){var and__5000__auto__ = submit_for_moderation_QMARK_;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["hidden",null,"rejected",null], null), null),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad));
} else {
return and__5000__auto__;
}
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20257,new cljs.core.Keyword(null,"status","status",-1997798413),"pending_moderation");
} else {
return G__20257;
}
})(),new cljs.core.Keyword(null,"version","version",425292698),cljs.core.inc),new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),now));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"ads","ads",-2079525204),app.services.mock.adapter.replace_by_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ad_id,cljs.core.constantly(updated)], 0));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad","ad",1644742331),updated], null));

}
}
}
}
});
app.services.mock.adapter.op_therapist_pay_and_publish = (function app$services$mock$adapter$op_therapist_pay_and_publish(p__20261){
var map__20262 = p__20261;
var map__20262__$1 = cljs.core.__destructure_map(map__20262);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20262__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20262__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var tariff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20262__$1,new cljs.core.Keyword(null,"tariff-id","tariff-id",-1303133043));
var state = cljs.core.deref(app.services.mock.db.db);
var acc = app.services.mock.adapter.account_by_id(state,account_id);
var ad = app.services.mock.adapter.ad_by_id(state,ad_id);
var tariff = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20258_SHARP_){
var and__5000__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(p1__20258_SHARP_),tariff_id);
if(and__5000__auto__){
return new cljs.core.Keyword(null,"active","active",1895962068).cljs$core$IFn$_invoke$arity$1(p1__20258_SHARP_);
} else {
return and__5000__auto__;
}
}),new cljs.core.Keyword(null,"tariffs","tariffs",1208197205).cljs$core$IFn$_invoke$arity$1(state)));
var existing_placement = app.services.mock.db.active_placement_for_ad(state,ad_id);
if((acc == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
if((((ad == null)) || (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(ad),account_id)))){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad-not-found","ad-not-found",-1704153383),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E"));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(acc),"blocked")){
return app.services.contracts.error_response(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-blocked","account-blocked",-1673540864),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D"));
} else {
if(cljs.core.seq(new cljs.core.Keyword(null,"suspension_reasons","suspension_reasons",-1153143393).cljs$core$IFn$_invoke$arity$1(acc))){
return app.services.contracts.error_response(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"publications-suspended","publications-suspended",-630806201),"\u041E\u043F\u043B\u0430\u0442\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430, \u043F\u043E\u043A\u0430 \u043D\u0435 \u043F\u0440\u0438\u043D\u044F\u0442\u0430 \u0430\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u0430\u044F \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432"));
} else {
if((new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc) < (0))){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"negative-wallet-balance","negative-wallet-balance",-1156672053),"\u041F\u043E\u043A\u0443\u043F\u043A\u0438 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u043F\u0440\u0438 \u043E\u0442\u0440\u0438\u0446\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u043C \u0431\u0430\u043B\u0430\u043D\u0441\u0435 \u043A\u043E\u0448\u0435\u043B\u044C\u043A\u0430",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"balance-kzt","balance-kzt",-148500689),new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc)], null)));
} else {
if((tariff == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"tariff-not-found","tariff-not-found",-439858891),"\u0422\u0430\u0440\u0438\u0444 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u0438\u043B\u0438 \u043E\u0442\u043A\u043B\u044E\u0447\u0451\u043D"));
} else {
if(cljs.core.truth_(existing_placement)){
return app.services.contracts.error_response(app.errors.conflict_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"active-placement-exists","active-placement-exists",1326513726),"\u0423 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u0443\u0436\u0435 \u0435\u0441\u0442\u044C \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0435 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"placement-id","placement-id",852201262),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(existing_placement)], null)));
} else {
if((new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc) < new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627).cljs$core$IFn$_invoke$arity$1(tariff))){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"insufficient-funds","insufficient-funds",764063467),"\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0441\u0440\u0435\u0434\u0441\u0442\u0432 \u043D\u0430 \u043A\u043E\u0448\u0435\u043B\u044C\u043A\u0435",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"required-kzt","required-kzt",-1404685291),new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627).cljs$core$IFn$_invoke$arity$1(tariff),new cljs.core.Keyword(null,"balance-kzt","balance-kzt",-148500689),new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc),new cljs.core.Keyword(null,"shortfall-kzt","shortfall-kzt",-2059777345),(new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627).cljs$core$IFn$_invoke$arity$1(tariff) - new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc))], null)));
} else {
var now = app.services.mock.db.now_iso();
var new_balance = (new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc) - new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627).cljs$core$IFn$_invoke$arity$1(tariff));
var placement_id = app.services.mock.db.next_id_BANG_();
var tx_id = app.services.mock.db.next_id_BANG_();
var snapshot_id = app.services.mock.db.next_id_BANG_();
var placement = new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),placement_id,new cljs.core.Keyword(null,"ad_id","ad_id",-58610671),ad_id,new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.Keyword(null,"section","section",-300141526).cljs$core$IFn$_invoke$arity$1(tariff),new cljs.core.Keyword(null,"status","status",-1997798413),"paid_waiting",new cljs.core.Keyword(null,"paid_at","paid_at",1928486922),now,new cljs.core.Keyword(null,"started_at","started_at",856896776),null,new cljs.core.Keyword(null,"ends_at","ends_at",-346372433),null,new cljs.core.Keyword(null,"parts","parts",849007691),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"initial",new cljs.core.Keyword(null,"tariff_id","tariff_id",1922419335),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(tariff),new cljs.core.Keyword(null,"duration_days","duration_days",-933956682),new cljs.core.Keyword(null,"duration_days","duration_days",-933956682).cljs$core$IFn$_invoke$arity$1(tariff),new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627),new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627).cljs$core$IFn$_invoke$arity$1(tariff),new cljs.core.Keyword(null,"paid_at","paid_at",1928486922),now], null)], null)], null);
var tx = new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),tx_id,new cljs.core.Keyword(null,"account_id","account_id",1488638694),account_id,new cljs.core.Keyword(null,"type","type",1174270348),"placement_payment",new cljs.core.Keyword(null,"amount_kzt","amount_kzt",-1183405026),(- new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627).cljs$core$IFn$_invoke$arity$1(tariff)),new cljs.core.Keyword(null,"balance_after_kzt","balance_after_kzt",-688394174),new_balance,new cljs.core.Keyword(null,"ref_type","ref_type",1577943626),"placement",new cljs.core.Keyword(null,"ref_id","ref_id",-1701210249),placement_id,new cljs.core.Keyword(null,"created_at","created_at",1484050750),now], null);
var snapshot = new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"id","id",-1388402092),snapshot_id,new cljs.core.Keyword(null,"ad_id","ad_id",-58610671),ad_id,new cljs.core.Keyword(null,"update_request_id","update_request_id",350279264),null,new cljs.core.Keyword(null,"kind","kind",-717265803),"initial",new cljs.core.Keyword(null,"rules_version","rules_version",-664026483),new cljs.core.Keyword(null,"version","version",425292698).cljs$core$IFn$_invoke$arity$2(cljs.core.last(new cljs.core.Keyword(null,"placement-rules-versions","placement-rules-versions",-1045665536).cljs$core$IFn$_invoke$arity$1(state)),(1)),new cljs.core.Keyword(null,"submitted_at","submitted_at",465764339),now,new cljs.core.Keyword(null,"payload","payload",-383036092),cljs.core.select_keys(ad,new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.Keyword(null,"description","description",-1428560544),new cljs.core.Keyword(null,"therapist_name","therapist_name",-540757208),new cljs.core.Keyword(null,"phone","phone",-763596057),new cljs.core.Keyword(null,"whatsapp","whatsapp",1618580189),new cljs.core.Keyword(null,"city_slug","city_slug",2085457380),new cljs.core.Keyword(null,"district_slug","district_slug",-251241566),new cljs.core.Keyword(null,"photos","photos",11691538)], null))], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(app.services.mock.db.db,(function (s){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$5(cljs.core.update.cljs$core$IFn$_invoke$arity$5(s,new cljs.core.Keyword(null,"accounts","accounts",-935308676),app.services.mock.adapter.replace_by_id,account_id,(function (p1__20259_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__20259_SHARP_,new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630),new_balance);
})),new cljs.core.Keyword(null,"ads","ads",-2079525204),app.services.mock.adapter.replace_by_id,ad_id,(function (p1__20260_SHARP_){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__20260_SHARP_,new cljs.core.Keyword(null,"status","status",-1997798413),"pending_moderation",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.Keyword(null,"section","section",-300141526).cljs$core$IFn$_invoke$arity$1(tariff),new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),now], 0)),new cljs.core.Keyword(null,"version","version",425292698),cljs.core.inc);
})),new cljs.core.Keyword(null,"placements","placements",1757455947),cljs.core.conj,placement),new cljs.core.Keyword(null,"wallet-transactions","wallet-transactions",156989758),cljs.core.conj,tx),new cljs.core.Keyword(null,"submission-snapshots","submission-snapshots",-1135493693),cljs.core.conj,snapshot);
}));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"placement","placement",768366651),placement,new cljs.core.Keyword(null,"transaction","transaction",1777321997),tx,new cljs.core.Keyword(null,"wallet-balance-kzt","wallet-balance-kzt",1238653549),new_balance,new cljs.core.Keyword(null,"ad","ad",1644742331),app.services.mock.adapter.ad_by_id(cljs.core.deref(app.services.mock.db.db),ad_id)], null));

}
}
}
}
}
}
}
}
});
app.services.mock.adapter.op_therapist_boost_ad = (function app$services$mock$adapter$op_therapist_boost_ad(p__20265){
var map__20266 = p__20265;
var map__20266__$1 = cljs.core.__destructure_map(map__20266);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20266__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20266__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var state = cljs.core.deref(app.services.mock.db.db);
var acc = app.services.mock.adapter.account_by_id(state,account_id);
var ad = app.services.mock.adapter.ad_by_id(state,ad_id);
var price = app.services.mock.adapter.active_boost_price(state);
if((acc == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
if((((ad == null)) || (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(ad),account_id)))){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad-not-found","ad-not-found",-1704153383),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"published")){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad-not-published","ad-not-published",2059219292),"\u041F\u043E\u0434\u043D\u044F\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043D\u043E\u0435 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435"));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"section","section",-300141526).cljs$core$IFn$_invoke$arity$1(ad),"top")){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"boost-not-available-for-top","boost-not-available-for-top",-60770031),"\u041F\u043E\u0434\u043D\u044F\u0442\u0438\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0434\u043B\u044F \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439 \u0432 \u0440\u0430\u0437\u0434\u0435\u043B\u0435 \u00AB\u0422\u043E\u043F\u00BB"));
} else {
if((new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc) < (0))){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"negative-wallet-balance","negative-wallet-balance",-1156672053),"\u041F\u043E\u043A\u0443\u043F\u043A\u0438 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u043F\u0440\u0438 \u043E\u0442\u0440\u0438\u0446\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u043C \u0431\u0430\u043B\u0430\u043D\u0441\u0435 \u043A\u043E\u0448\u0435\u043B\u044C\u043A\u0430"));
} else {
if((new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc) < price)){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"insufficient-funds","insufficient-funds",764063467),"\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0441\u0440\u0435\u0434\u0441\u0442\u0432 \u043D\u0430 \u043A\u043E\u0448\u0435\u043B\u044C\u043A\u0435 \u0434\u043B\u044F \u043F\u043E\u0434\u043D\u044F\u0442\u0438\u044F",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"required-kzt","required-kzt",-1404685291),price,new cljs.core.Keyword(null,"balance-kzt","balance-kzt",-148500689),new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc)], null)));
} else {
var now = app.services.mock.db.now_iso();
var new_balance = (new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc) - price);
var tx = new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),app.services.mock.db.next_id_BANG_(),new cljs.core.Keyword(null,"account_id","account_id",1488638694),account_id,new cljs.core.Keyword(null,"type","type",1174270348),"boost",new cljs.core.Keyword(null,"amount_kzt","amount_kzt",-1183405026),(- price),new cljs.core.Keyword(null,"balance_after_kzt","balance_after_kzt",-688394174),new_balance,new cljs.core.Keyword(null,"ref_type","ref_type",1577943626),"ad",new cljs.core.Keyword(null,"ref_id","ref_id",-1701210249),ad_id,new cljs.core.Keyword(null,"created_at","created_at",1484050750),now], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(app.services.mock.db.db,(function (s){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$5(cljs.core.update.cljs$core$IFn$_invoke$arity$5(s,new cljs.core.Keyword(null,"accounts","accounts",-935308676),app.services.mock.adapter.replace_by_id,account_id,(function (p1__20263_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__20263_SHARP_,new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630),new_balance);
})),new cljs.core.Keyword(null,"ads","ads",-2079525204),app.services.mock.adapter.replace_by_id,ad_id,(function (p1__20264_SHARP_){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__20264_SHARP_,new cljs.core.Keyword(null,"boosted_at","boosted_at",904150545),now,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),now], 0)),new cljs.core.Keyword(null,"version","version",425292698),cljs.core.inc);
})),new cljs.core.Keyword(null,"wallet-transactions","wallet-transactions",156989758),cljs.core.conj,tx);
}));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ad","ad",1644742331),app.services.mock.adapter.ad_by_id(cljs.core.deref(app.services.mock.db.db),ad_id),new cljs.core.Keyword(null,"transaction","transaction",1777321997),tx,new cljs.core.Keyword(null,"wallet-balance-kzt","wallet-balance-kzt",1238653549),new_balance], null));

}
}
}
}
}
}
});
app.services.mock.adapter.op_therapist_get_wallet = (function app$services$mock$adapter$op_therapist_get_wallet(p__20268){
var map__20269 = p__20268;
var map__20269__$1 = cljs.core.__destructure_map(map__20269);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20269__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var page = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20269__$1,new cljs.core.Keyword(null,"page","page",849072397),(1));
var page_size = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20269__$1,new cljs.core.Keyword(null,"page-size","page-size",223836073),(10));
var state = cljs.core.deref(app.services.mock.db.db);
var acc = app.services.mock.adapter.account_by_id(state,account_id);
if(cljs.core.not(acc)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
var txs = cljs.core.reverse(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"created_at","created_at",1484050750),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20267_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(p1__20267_SHARP_),account_id);
}),new cljs.core.Keyword(null,"wallet-transactions","wallet-transactions",156989758).cljs$core$IFn$_invoke$arity$1(state))));
var paged = app.services.mock.db.paginate(txs,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"page","page",849072397),page,new cljs.core.Keyword(null,"page-size","page-size",223836073),page_size], null));
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"balance-kzt","balance-kzt",-148500689),new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc),new cljs.core.Keyword(null,"has-debt?","has-debt?",5430277),(new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc) < (0)),new cljs.core.Keyword(null,"transactions","transactions",-1425846118),paged], null));
}
});
app.services.mock.adapter.op_therapist_top_up_wallet = (function app$services$mock$adapter$op_therapist_top_up_wallet(p__20271){
var map__20272 = p__20271;
var map__20272__$1 = cljs.core.__destructure_map(map__20272);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20272__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var amount_kzt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20272__$1,new cljs.core.Keyword(null,"amount-kzt","amount-kzt",-43575566));
var state = cljs.core.deref(app.services.mock.db.db);
var acc = app.services.mock.adapter.account_by_id(state,account_id);
if(cljs.core.not(acc)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
var now = app.services.mock.db.now_iso();
var new_balance = (new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc) + amount_kzt);
var payment_id = app.services.mock.db.next_id_BANG_();
var payment = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"provider_payment_id","provider_payment_id",905185955),new cljs.core.Keyword(null,"account_id","account_id",1488638694),new cljs.core.Keyword(null,"paid_at","paid_at",1928486922),new cljs.core.Keyword(null,"currency","currency",-898327568),new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"provider","provider",-302056900),new cljs.core.Keyword(null,"amount_kzt","amount_kzt",-1183405026),new cljs.core.Keyword(null,"created_at","created_at",1484050750)],[["MK-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(payment_id)].join(''),account_id,now,"KZT","paid",payment_id,"mock-kassa",amount_kzt,now]);
var tx = new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),app.services.mock.db.next_id_BANG_(),new cljs.core.Keyword(null,"account_id","account_id",1488638694),account_id,new cljs.core.Keyword(null,"type","type",1174270348),"top_up",new cljs.core.Keyword(null,"amount_kzt","amount_kzt",-1183405026),amount_kzt,new cljs.core.Keyword(null,"balance_after_kzt","balance_after_kzt",-688394174),new_balance,new cljs.core.Keyword(null,"ref_type","ref_type",1577943626),"payment",new cljs.core.Keyword(null,"ref_id","ref_id",-1701210249),payment_id,new cljs.core.Keyword(null,"created_at","created_at",1484050750),now], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(app.services.mock.db.db,(function (s){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$5(s,new cljs.core.Keyword(null,"accounts","accounts",-935308676),app.services.mock.adapter.replace_by_id,account_id,(function (p1__20270_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__20270_SHARP_,new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630),new_balance);
})),new cljs.core.Keyword(null,"payments","payments",-1324138047),cljs.core.conj,payment),new cljs.core.Keyword(null,"wallet-transactions","wallet-transactions",156989758),cljs.core.conj,tx);
}));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"balance-kzt","balance-kzt",-148500689),new_balance,new cljs.core.Keyword(null,"payment","payment",-1682035288),payment,new cljs.core.Keyword(null,"transaction","transaction",1777321997),tx], null));
}
});
app.services.mock.adapter.op_therapist_list_notifications = (function app$services$mock$adapter$op_therapist_list_notifications(p__20275){
var map__20276 = p__20275;
var map__20276__$1 = cljs.core.__destructure_map(map__20276);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20276__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var state = cljs.core.deref(app.services.mock.db.db);
var items = cljs.core.vec(cljs.core.reverse(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"created_at","created_at",1484050750),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20273_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(p1__20273_SHARP_),account_id);
}),new cljs.core.Keyword(null,"notifications","notifications",1685638001).cljs$core$IFn$_invoke$arity$1(state)))));
var unread = cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20274_SHARP_){
return (new cljs.core.Keyword(null,"read_at","read_at",-582414321).cljs$core$IFn$_invoke$arity$1(p1__20274_SHARP_) == null);
}),items));
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"items","items",1031954938),items,new cljs.core.Keyword(null,"unread-count","unread-count",1531862965),unread], null));
});
app.services.mock.adapter.op_therapist_mark_notification_read = (function app$services$mock$adapter$op_therapist_mark_notification_read(p__20279){
var map__20280 = p__20279;
var map__20280__$1 = cljs.core.__destructure_map(map__20280);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20280__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var notification_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20280__$1,new cljs.core.Keyword(null,"notification-id","notification-id",17683359));
var state = cljs.core.deref(app.services.mock.db.db);
var item = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20277_SHARP_){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(p1__20277_SHARP_),notification_id)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(p1__20277_SHARP_),account_id)));
}),new cljs.core.Keyword(null,"notifications","notifications",1685638001).cljs$core$IFn$_invoke$arity$1(state)));
if(cljs.core.not(item)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"notification-not-found","notification-not-found",-201627610),"\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E"));
} else {
var now = app.services.mock.db.now_iso();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"notifications","notifications",1685638001),app.services.mock.adapter.replace_by_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([notification_id,(function (p1__20278_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__20278_SHARP_,new cljs.core.Keyword(null,"read_at","read_at",-582414321),now);
})], 0));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"notification-id","notification-id",17683359),notification_id,new cljs.core.Keyword(null,"read-at","read-at",-936006929),now], null));
}
});
app.services.mock.adapter.op_therapist_mark_all_notifications_read = (function app$services$mock$adapter$op_therapist_mark_all_notifications_read(p__20281){
var map__20282 = p__20281;
var map__20282__$1 = cljs.core.__destructure_map(map__20282);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20282__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var now = app.services.mock.db.now_iso();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"notifications","notifications",1685638001),(function (items){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (n){
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(n),account_id)) && ((new cljs.core.Keyword(null,"read_at","read_at",-582414321).cljs$core$IFn$_invoke$arity$1(n) == null)))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n,new cljs.core.Keyword(null,"read_at","read_at",-582414321),now);
} else {
return n;
}
}),items);
}));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"read-at","read-at",-936006929),now], null));
});
app.services.mock.adapter.op_therapist_extend_ad = (function app$services$mock$adapter$op_therapist_extend_ad(p__20285){
var map__20286 = p__20285;
var map__20286__$1 = cljs.core.__destructure_map(map__20286);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20286__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20286__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var tariff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20286__$1,new cljs.core.Keyword(null,"tariff-id","tariff-id",-1303133043));
var state = cljs.core.deref(app.services.mock.db.db);
var acc = app.services.mock.adapter.account_by_id(state,account_id);
var ad = app.services.mock.adapter.ad_by_id(state,ad_id);
var placement = app.services.mock.db.active_placement_for_ad(state,ad_id);
var tariff = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20283_SHARP_){
var and__5000__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(p1__20283_SHARP_),tariff_id);
if(and__5000__auto__){
return new cljs.core.Keyword(null,"active","active",1895962068).cljs$core$IFn$_invoke$arity$1(p1__20283_SHARP_);
} else {
return and__5000__auto__;
}
}),new cljs.core.Keyword(null,"tariffs","tariffs",1208197205).cljs$core$IFn$_invoke$arity$1(state)));
if((acc == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
if((((ad == null)) || (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(ad),account_id)))){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad-not-found","ad-not-found",-1704153383),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"published")){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad-not-published","ad-not-published",2059219292),"\u041F\u0440\u043E\u0434\u043B\u0438\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043D\u043E\u0435 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435"));
} else {
if(cljs.core.seq(new cljs.core.Keyword(null,"suspension_reasons","suspension_reasons",-1153143393).cljs$core$IFn$_invoke$arity$1(acc))){
return app.services.contracts.error_response(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"publications-suspended","publications-suspended",-630806201),"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u0438\u043C\u0438\u0442\u0435 \u0430\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u0443\u044E \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u044E \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432"));
} else {
if((new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc) < (0))){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"negative-wallet-balance","negative-wallet-balance",-1156672053),"\u041F\u043E\u043A\u0443\u043F\u043A\u0438 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u043F\u0440\u0438 \u043E\u0442\u0440\u0438\u0446\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u043C \u0431\u0430\u043B\u0430\u043D\u0441\u0435 \u043A\u043E\u0448\u0435\u043B\u044C\u043A\u0430"));
} else {
if((((tariff == null)) || (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"section","section",-300141526).cljs$core$IFn$_invoke$arity$1(tariff),new cljs.core.Keyword(null,"section","section",-300141526).cljs$core$IFn$_invoke$arity$1(ad))))){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"invalid-tariff","invalid-tariff",627225536),"\u0422\u0430\u0440\u0438\u0444 \u043F\u0440\u043E\u0434\u043B\u0435\u043D\u0438\u044F \u0434\u043E\u043B\u0436\u0435\u043D \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u043E\u0432\u0430\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0435\u043C\u0443 \u0440\u0430\u0437\u0434\u0435\u043B\u0443 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F"));
} else {
if((placement == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"placement-not-found","placement-not-found",-1979642740),"\u0410\u043A\u0442\u0438\u0432\u043D\u043E\u0435 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E"));
} else {
if((new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc) < new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627).cljs$core$IFn$_invoke$arity$1(tariff))){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"insufficient-funds","insufficient-funds",764063467),"\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0441\u0440\u0435\u0434\u0441\u0442\u0432 \u043D\u0430 \u043A\u043E\u0448\u0435\u043B\u044C\u043A\u0435",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"required-kzt","required-kzt",-1404685291),new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627).cljs$core$IFn$_invoke$arity$1(tariff),new cljs.core.Keyword(null,"balance-kzt","balance-kzt",-148500689),new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc),new cljs.core.Keyword(null,"shortfall-kzt","shortfall-kzt",-2059777345),(new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627).cljs$core$IFn$_invoke$arity$1(tariff) - new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc))], null)));
} else {
var now = app.services.mock.db.now_iso();
var now_ms = app.services.mock.db.now_ms();
var base_ms = (function (){var x__5087__auto__ = now_ms;
var y__5088__auto__ = (function (){var or__5002__auto__ = app.domain.ads.parse_iso_ms(new cljs.core.Keyword(null,"ends_at","ends_at",-346372433).cljs$core$IFn$_invoke$arity$1(placement));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return now_ms;
}
})();
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var new_ends_at = (new Date((base_ms + (new cljs.core.Keyword(null,"duration_days","duration_days",-933956682).cljs$core$IFn$_invoke$arity$1(tariff) * app.domain.ads.day_ms)))).toISOString();
var new_balance = (new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc) - new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627).cljs$core$IFn$_invoke$arity$1(tariff));
var tx = new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),app.services.mock.db.next_id_BANG_(),new cljs.core.Keyword(null,"account_id","account_id",1488638694),account_id,new cljs.core.Keyword(null,"type","type",1174270348),"placement_extension",new cljs.core.Keyword(null,"amount_kzt","amount_kzt",-1183405026),(- new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627).cljs$core$IFn$_invoke$arity$1(tariff)),new cljs.core.Keyword(null,"balance_after_kzt","balance_after_kzt",-688394174),new_balance,new cljs.core.Keyword(null,"ref_type","ref_type",1577943626),"placement",new cljs.core.Keyword(null,"ref_id","ref_id",-1701210249),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(placement),new cljs.core.Keyword(null,"created_at","created_at",1484050750),now], null);
var updated_placement = cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(placement,new cljs.core.Keyword(null,"ends_at","ends_at",-346372433),new_ends_at),new cljs.core.Keyword(null,"parts","parts",849007691),cljs.core.conj,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"extension",new cljs.core.Keyword(null,"tariff_id","tariff_id",1922419335),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(tariff),new cljs.core.Keyword(null,"duration_days","duration_days",-933956682),new cljs.core.Keyword(null,"duration_days","duration_days",-933956682).cljs$core$IFn$_invoke$arity$1(tariff),new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627),new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627).cljs$core$IFn$_invoke$arity$1(tariff),new cljs.core.Keyword(null,"paid_at","paid_at",1928486922),now], null));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(app.services.mock.db.db,(function (s){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$5(cljs.core.update.cljs$core$IFn$_invoke$arity$5(s,new cljs.core.Keyword(null,"accounts","accounts",-935308676),app.services.mock.adapter.replace_by_id,account_id,(function (p1__20284_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__20284_SHARP_,new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630),new_balance);
})),new cljs.core.Keyword(null,"placements","placements",1757455947),app.services.mock.adapter.replace_by_id,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(placement),cljs.core.constantly(updated_placement)),new cljs.core.Keyword(null,"wallet-transactions","wallet-transactions",156989758),cljs.core.conj,tx);
}));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"placement","placement",768366651),updated_placement,new cljs.core.Keyword(null,"transaction","transaction",1777321997),tx,new cljs.core.Keyword(null,"wallet-balance-kzt","wallet-balance-kzt",1238653549),new_balance], null));

}
}
}
}
}
}
}
}
});
app.services.mock.adapter.op_therapist_deactivate_ad = (function app$services$mock$adapter$op_therapist_deactivate_ad(p__20288){
var map__20289 = p__20288;
var map__20289__$1 = cljs.core.__destructure_map(map__20289);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20289__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20289__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var state = cljs.core.deref(app.services.mock.db.db);
var ad = app.services.mock.adapter.ad_by_id(state,ad_id);
var placement = app.services.mock.db.active_placement_for_ad(state,ad_id);
if((((ad == null)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"deleted")))){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad-not-found","ad-not-found",-1704153383),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(ad),account_id)){
return app.services.contracts.error_response(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"not-ad-owner","not-ad-owner",-1796372886),"\u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A \u044D\u0442\u043E\u043C\u0443 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044E"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"published")){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad-not-published","ad-not-published",2059219292),"\u0414\u0435\u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043D\u043E\u0435 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435"));
} else {
var now = app.services.mock.db.now_iso();
var updated = cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(ad,new cljs.core.Keyword(null,"status","status",-1997798413),"deactivated",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883),null,new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),now], 0)),new cljs.core.Keyword(null,"version","version",425292698),cljs.core.inc);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(app.services.mock.db.db,(function (s){
var G__20290 = cljs.core.update.cljs$core$IFn$_invoke$arity$5(s,new cljs.core.Keyword(null,"ads","ads",-2079525204),app.services.mock.adapter.replace_by_id,ad_id,cljs.core.constantly(updated));
if(cljs.core.truth_(placement)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$5(G__20290,new cljs.core.Keyword(null,"placements","placements",1757455947),app.services.mock.adapter.replace_by_id,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(placement),(function (p1__20287_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__20287_SHARP_,new cljs.core.Keyword(null,"status","status",-1997798413),"deactivated",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"ended_at","ended_at",1150683059),now], 0));
}));
} else {
return G__20290;
}
}));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad","ad",1644742331),updated], null));

}
}
}
});
app.services.mock.adapter.op_therapist_delete_ad = (function app$services$mock$adapter$op_therapist_delete_ad(p__20294){
var map__20295 = p__20294;
var map__20295__$1 = cljs.core.__destructure_map(map__20295);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20295__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20295__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var state = cljs.core.deref(app.services.mock.db.db);
var acc = app.services.mock.adapter.account_by_id(state,account_id);
var ad = app.services.mock.adapter.ad_by_id(state,ad_id);
var placement = app.services.mock.db.active_placement_for_ad(state,ad_id);
if((((acc == null)) || ((((ad == null)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"deleted")))))){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad-not-found","ad-not-found",-1704153383),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(ad),account_id)){
return app.services.contracts.error_response(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"not-ad-owner","not-ad-owner",-1796372886),"\u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A \u044D\u0442\u043E\u043C\u0443 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044E"));
} else {
var now = app.services.mock.db.now_iso();
var total_paid = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627),new cljs.core.Keyword(null,"parts","parts",849007691).cljs$core$IFn$_invoke$arity$1(placement)));
var total_days = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"duration_days","duration_days",-933956682),new cljs.core.Keyword(null,"parts","parts",849007691).cljs$core$IFn$_invoke$arity$1(placement)));
var norm_placement = (cljs.core.truth_(placement)?new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"total_paid_kzt","total_paid_kzt",208407877),total_paid,new cljs.core.Keyword(null,"total_days","total_days",-659562506),(function (){var x__5087__auto__ = (1);
var y__5088__auto__ = total_days;
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})(),new cljs.core.Keyword(null,"published_at","published_at",317200560),new cljs.core.Keyword(null,"started_at","started_at",856896776).cljs$core$IFn$_invoke$arity$1(placement),new cljs.core.Keyword(null,"expires_at","expires_at",-423028958),new cljs.core.Keyword(null,"ends_at","ends_at",-346372433).cljs$core$IFn$_invoke$arity$1(placement)], null):null);
var refund_kzt = app.domain.ads.compute_refund_kzt(ad,norm_placement,app.services.mock.db.now_ms());
var new_balance = (new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc) + refund_kzt);
var tx = (((refund_kzt > (0)))?new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),app.services.mock.db.next_id_BANG_(),new cljs.core.Keyword(null,"account_id","account_id",1488638694),account_id,new cljs.core.Keyword(null,"type","type",1174270348),"refund",new cljs.core.Keyword(null,"amount_kzt","amount_kzt",-1183405026),refund_kzt,new cljs.core.Keyword(null,"balance_after_kzt","balance_after_kzt",-688394174),new_balance,new cljs.core.Keyword(null,"ref_type","ref_type",1577943626),"ad",new cljs.core.Keyword(null,"ref_id","ref_id",-1701210249),ad_id,new cljs.core.Keyword(null,"created_at","created_at",1484050750),now], null):null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(app.services.mock.db.db,(function (s){
var G__20296 = cljs.core.update.cljs$core$IFn$_invoke$arity$5(s,new cljs.core.Keyword(null,"ads","ads",-2079525204),app.services.mock.adapter.replace_by_id,ad_id,(function (p1__20291_SHARP_){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__20291_SHARP_,new cljs.core.Keyword(null,"status","status",-1997798413),"deleted",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883),null,new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),now], 0)),new cljs.core.Keyword(null,"version","version",425292698),cljs.core.inc);
}));
var G__20296__$1 = (cljs.core.truth_(placement)?cljs.core.update.cljs$core$IFn$_invoke$arity$5(G__20296,new cljs.core.Keyword(null,"placements","placements",1757455947),app.services.mock.adapter.replace_by_id,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(placement),(function (p1__20292_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__20292_SHARP_,new cljs.core.Keyword(null,"status","status",-1997798413),"cancelled",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"ended_at","ended_at",1150683059),now], 0));
})):G__20296);
if(cljs.core.truth_(tx)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$5(G__20296__$1,new cljs.core.Keyword(null,"accounts","accounts",-935308676),app.services.mock.adapter.replace_by_id,account_id,(function (p1__20293_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__20293_SHARP_,new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630),new_balance);
})),new cljs.core.Keyword(null,"wallet-transactions","wallet-transactions",156989758),cljs.core.conj,tx);
} else {
return G__20296__$1;
}
}));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),ad_id,new cljs.core.Keyword(null,"refund-kzt","refund-kzt",-1359834061),refund_kzt,new cljs.core.Keyword(null,"wallet-balance-kzt","wallet-balance-kzt",1238653549),new_balance], null));

}
}
});
app.services.mock.adapter.op_therapist_withdraw_update = (function app$services$mock$adapter$op_therapist_withdraw_update(p__20297){
var map__20298 = p__20297;
var map__20298__$1 = cljs.core.__destructure_map(map__20298);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20298__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20298__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var state = cljs.core.deref(app.services.mock.db.db);
var ad = app.services.mock.adapter.ad_by_id(state,ad_id);
if((((ad == null)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"deleted")))){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad-not-found","ad-not-found",-1704153383),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(ad),account_id)){
return app.services.contracts.error_response(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"not-ad-owner","not-ad-owner",-1796372886),"\u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A \u044D\u0442\u043E\u043C\u0443 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044E"));
} else {
var updated = cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(ad,new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883),null,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),app.services.mock.db.now_iso()], 0)),new cljs.core.Keyword(null,"version","version",425292698),cljs.core.inc);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"ads","ads",-2079525204),app.services.mock.adapter.replace_by_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ad_id,cljs.core.constantly(updated)], 0));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad","ad",1644742331),updated], null));

}
}
});
app.services.mock.adapter.op_therapist_get_account = (function app$services$mock$adapter$op_therapist_get_account(p__20301){
var map__20302 = p__20301;
var map__20302__$1 = cljs.core.__destructure_map(map__20302);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20302__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var state = cljs.core.deref(app.services.mock.db.db);
var acc = app.services.mock.adapter.account_by_id(state,account_id);
if(cljs.core.not(acc)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
var ads = cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20299_SHARP_){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(p1__20299_SHARP_),account_id)) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20299_SHARP_),"deleted")));
}),new cljs.core.Keyword(null,"ads","ads",-2079525204).cljs$core$IFn$_invoke$arity$1(state)));
var pending_topups = cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20300_SHARP_){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(p1__20300_SHARP_),account_id)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20300_SHARP_),"pending")));
}),new cljs.core.Keyword(null,"payments","payments",-1324138047).cljs$core$IFn$_invoke$arity$1(state)));
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"account","account",718006320),app.services.mock.adapter.sanitize_account(acc),new cljs.core.Keyword(null,"ads","ads",-2079525204),ads,new cljs.core.Keyword(null,"placements-by-ad","placements-by-ad",2129087112),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = (function app$services$mock$adapter$op_therapist_get_account_$_iter__20303(s__20304){
return (new cljs.core.LazySeq(null,(function (){
var s__20304__$1 = s__20304;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20304__$1);
if(temp__5823__auto__){
var s__20304__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20304__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20304__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20306 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20305 = (0);
while(true){
if((i__20305 < size__5479__auto__)){
var ad = cljs.core._nth(c__5478__auto__,i__20305);
var p = app.services.mock.db.active_placement_for_ad(state,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad));
if(cljs.core.truth_(p)){
cljs.core.chunk_append(b__20306,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad),p], null));

var G__20496 = (i__20305 + (1));
i__20305 = G__20496;
continue;
} else {
var G__20497 = (i__20305 + (1));
i__20305 = G__20497;
continue;
}
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20306),app$services$mock$adapter$op_therapist_get_account_$_iter__20303(cljs.core.chunk_rest(s__20304__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20306),null);
}
} else {
var ad = cljs.core.first(s__20304__$2);
var p = app.services.mock.db.active_placement_for_ad(state,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad));
if(cljs.core.truth_(p)){
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad),p], null),app$services$mock$adapter$op_therapist_get_account_$_iter__20303(cljs.core.rest(s__20304__$2)));
} else {
var G__20498 = cljs.core.rest(s__20304__$2);
s__20304__$1 = G__20498;
continue;
}
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(ads);
})()),new cljs.core.Keyword(null,"pending-topups","pending-topups",-770961401),pending_topups], null));
}
});
app.services.mock.adapter.op_therapist_update_account = (function app$services$mock$adapter$op_therapist_update_account(p__20307){
var map__20308 = p__20307;
var map__20308__$1 = cljs.core.__destructure_map(map__20308);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20308__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20308__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var email = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20308__$1,new cljs.core.Keyword(null,"email","email",1415816706));
var notification_email_consent_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20308__$1,new cljs.core.Keyword(null,"notification-email-consent?","notification-email-consent?",806689621));
var current_password = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20308__$1,new cljs.core.Keyword(null,"current-password","current-password",-10574282));
var new_password = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20308__$1,new cljs.core.Keyword(null,"new-password","new-password",-1530942754));
var state = cljs.core.deref(app.services.mock.db.db);
var acc = app.services.mock.adapter.account_by_id(state,account_id);
if((acc == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
if(cljs.core.truth_((function (){var and__5000__auto__ = new_password;
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"password","password",417022471).cljs$core$IFn$_invoke$arity$1(acc),current_password);
} else {
return and__5000__auto__;
}
})())){
return app.services.contracts.error_response(app.errors.auth_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"invalid-password","invalid-password",-910355107),"\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u043F\u0430\u0440\u043E\u043B\u044C"));
} else {
if(cljs.core.truth_((function (){var and__5000__auto__ = new_password;
if(cljs.core.truth_(and__5000__auto__)){
return (!(app.domain.validation.valid_password_QMARK_(new_password)));
} else {
return and__5000__auto__;
}
})())){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"weak-password","weak-password",890245550),"\u041F\u0430\u0440\u043E\u043B\u044C \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043E\u0442 8 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432 \u0438 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u0431\u0443\u043A\u0432\u0443 \u0438 \u0446\u0438\u0444\u0440\u0443"));
} else {
var now = app.services.mock.db.now_iso();
var updated = (function (){var G__20309 = acc;
var G__20309__$1 = (((!(clojure.string.blank_QMARK_(name))))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20309,new cljs.core.Keyword(null,"name","name",1843675177),clojure.string.trim(name)):G__20309);
var G__20309__$2 = (((!(clojure.string.blank_QMARK_(email))))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(G__20309__$1,new cljs.core.Keyword(null,"email","email",1415816706),clojure.string.lower_case(clojure.string.trim(email)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"email_verified","email_verified",238951503),true], 0)):G__20309__$1);
var G__20309__$3 = (((!((notification_email_consent_QMARK_ == null))))?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20309__$2,new cljs.core.Keyword(null,"notification_email_consent","notification_email_consent",-403033852),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"granted","granted",-1093389318),cljs.core.boolean$(notification_email_consent_QMARK_),new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),now,new cljs.core.Keyword(null,"source","source",-433931539),"MS-19",new cljs.core.Keyword(null,"version","version",425292698),(1)], null)):G__20309__$2);
if(cljs.core.truth_(new_password)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(G__20309__$3,new cljs.core.Keyword(null,"password","password",417022471),new_password,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"last_password_change_at","last_password_change_at",-246586592),now], 0));
} else {
return G__20309__$3;
}
})();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"accounts","accounts",-935308676),app.services.mock.adapter.replace_by_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([account_id,cljs.core.constantly(updated)], 0));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"account","account",718006320),app.services.mock.adapter.sanitize_account(updated)], null));

}
}
}
});
app.services.mock.adapter.op_therapist_change_phone = (function app$services$mock$adapter$op_therapist_change_phone(p__20312){
var map__20313 = p__20312;
var map__20313__$1 = cljs.core.__destructure_map(map__20313);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20313__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var current_password = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20313__$1,new cljs.core.Keyword(null,"current-password","current-password",-10574282));
var new_phone = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20313__$1,new cljs.core.Keyword(null,"new-phone","new-phone",-1234185159));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20313__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var state = cljs.core.deref(app.services.mock.db.db);
var acc = app.services.mock.adapter.account_by_id(state,account_id);
var norm_phone = app.domain.validation.normalize_phone(new_phone);
var taken_QMARK_ = cljs.core.some((function (p1__20310_SHARP_){
return ((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(p1__20310_SHARP_),account_id)) && (((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20310_SHARP_),"deleted")) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(p1__20310_SHARP_),norm_phone)))));
}),new cljs.core.Keyword(null,"accounts","accounts",-935308676).cljs$core$IFn$_invoke$arity$1(state));
var blocked_QMARK_ = cljs.core.some((function (p1__20311_SHARP_){
var and__5000__auto__ = new cljs.core.Keyword(null,"active","active",1895962068).cljs$core$IFn$_invoke$arity$1(p1__20311_SHARP_);
if(cljs.core.truth_(and__5000__auto__)){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"contact_type","contact_type",999021852).cljs$core$IFn$_invoke$arity$1(p1__20311_SHARP_),"phone")) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"value","value",305978217).cljs$core$IFn$_invoke$arity$1(p1__20311_SHARP_),norm_phone)));
} else {
return and__5000__auto__;
}
}),new cljs.core.Keyword(null,"blocked-contacts","blocked-contacts",966643478).cljs$core$IFn$_invoke$arity$1(state));
if((acc == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"password","password",417022471).cljs$core$IFn$_invoke$arity$1(acc),current_password)){
return app.services.contracts.error_response(app.errors.auth_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"invalid-password","invalid-password",-910355107),"\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u043F\u0430\u0440\u043E\u043B\u044C"));
} else {
if(cljs.core.truth_((function (){var or__5002__auto__ = taken_QMARK_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return blocked_QMARK_;
}
})())){
return app.services.contracts.error_response(app.errors.conflict_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"phone-unavailable","phone-unavailable",1662071185),"\u042D\u0442\u043E\u0442 \u043D\u043E\u043C\u0435\u0440 \u0443\u0436\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u0438\u043B\u0438 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(clojure.string.trim(cljs.core.str.cljs$core$IFn$_invoke$arity$1(code)),"123456")){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"invalid-code","invalid-code",472998642),"\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043A\u043E\u0434 \u0438\u0437 SMS (\u0434\u043B\u044F \u0442\u0435\u0441\u0442\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 123456)"));
} else {
var now = app.services.mock.db.now_iso();
var updated = cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,new cljs.core.Keyword(null,"phone","phone",-763596057),norm_phone),new cljs.core.Keyword(null,"verified_phones","verified_phones",-738447659),cljs.core.conj,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"phone","phone",-763596057),norm_phone,new cljs.core.Keyword(null,"verified_at","verified_at",-1769968637),now], null));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"accounts","accounts",-935308676),app.services.mock.adapter.replace_by_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([account_id,cljs.core.constantly(updated)], 0));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"account","account",718006320),app.services.mock.adapter.sanitize_account(updated)], null));

}
}
}
}
});
app.services.mock.adapter.op_therapist_delete_account = (function app$services$mock$adapter$op_therapist_delete_account(p__20316){
var map__20317 = p__20316;
var map__20317__$1 = cljs.core.__destructure_map(map__20317);
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20317__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var current_password = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20317__$1,new cljs.core.Keyword(null,"current-password","current-password",-10574282));
var state = cljs.core.deref(app.services.mock.db.db);
var acc = app.services.mock.adapter.account_by_id(state,account_id);
var pending_topups_QMARK_ = cljs.core.some((function (p1__20314_SHARP_){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(p1__20314_SHARP_),account_id)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20314_SHARP_),"pending")));
}),new cljs.core.Keyword(null,"payments","payments",-1324138047).cljs$core$IFn$_invoke$arity$1(state));
if((acc == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"password","password",417022471).cljs$core$IFn$_invoke$arity$1(acc),current_password)){
return app.services.contracts.error_response(app.errors.auth_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"invalid-password","invalid-password",-910355107),"\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u043F\u0430\u0440\u043E\u043B\u044C"));
} else {
if((((new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc) < (0))) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(acc),"blocked")))){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"wallet-debt","wallet-debt",-1844388815),"\u041F\u043E\u0433\u0430\u0441\u0438\u0442\u0435 \u0434\u043E\u043B\u0433 \u043D\u0430 \u043A\u043E\u0448\u0435\u043B\u044C\u043A\u0435 \u043F\u0435\u0440\u0435\u0434 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0435\u043C \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430"));
} else {
if(cljs.core.truth_(pending_topups_QMARK_)){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"pending-topup","pending-topup",-1164983089),"\u0414\u043E\u0436\u0434\u0438\u0442\u0435\u0441\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u043F\u043E\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F \u043A\u043E\u0448\u0435\u043B\u044C\u043A\u0430"));
} else {
var now = app.services.mock.db.now_iso();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(app.services.mock.db.db,(function (s){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$5(s,new cljs.core.Keyword(null,"accounts","accounts",-935308676),app.services.mock.adapter.replace_by_id,account_id,(function (p1__20315_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__20315_SHARP_,new cljs.core.Keyword(null,"status","status",-1997798413),"deleted",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"deleted_at","deleted_at",-825412893),now], 0));
})),new cljs.core.Keyword(null,"ads","ads",-2079525204),(function (ads){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (ad){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(ad),account_id)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(ad,new cljs.core.Keyword(null,"status","status",-1997798413),"deleted",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),now], 0));
} else {
return ad;
}
}),ads);
}));
}));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"deleted?","deleted?",-486602771),true,new cljs.core.Keyword(null,"was-blocked?","was-blocked?",-1137574867),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(acc),"blocked")], null));

}
}
}
}
});
app.services.mock.adapter.op_staff_login = (function app$services$mock$adapter$op_staff_login(p__20319){
var map__20320 = p__20319;
var map__20320__$1 = cljs.core.__destructure_map(map__20320);
var email = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20320__$1,new cljs.core.Keyword(null,"email","email",1415816706));
var password = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20320__$1,new cljs.core.Keyword(null,"password","password",417022471));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20320__$1,new cljs.core.Keyword(null,"code","code",1586293142));
var norm_email = clojure.string.lower_case(clojure.string.trim(email));
var member = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20318_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"email","email",1415816706).cljs$core$IFn$_invoke$arity$1(p1__20318_SHARP_),norm_email);
}),new cljs.core.Keyword(null,"staff","staff",-921597568).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.services.mock.db.db))));
if((member == null)){
return app.services.contracts.error_response(app.errors.auth_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"invalid-credentials","invalid-credentials",1781585397),"\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 e-mail \u0438\u043B\u0438 \u043F\u0430\u0440\u043E\u043B\u044C"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(member),"active")){
return app.services.contracts.error_response(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"staff-disabled","staff-disabled",-1761176514),"\u0423\u0447\u0451\u0442\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u0430 \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u0430"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"password","password",417022471).cljs$core$IFn$_invoke$arity$1(member),password)){
return app.services.contracts.error_response(app.errors.auth_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"invalid-credentials","invalid-credentials",1781585397),"\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 e-mail \u0438\u043B\u0438 \u043F\u0430\u0440\u043E\u043B\u044C"));
} else {
if(cljs.core.not((function (){var or__5002__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(code,new cljs.core.Keyword(null,"totp_code","totp_code",-1510374358).cljs$core$IFn$_invoke$arity$1(member));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([code]),new cljs.core.Keyword(null,"recovery_codes","recovery_codes",1384050100).cljs$core$IFn$_invoke$arity$1(member));
}
})())){
return app.services.contracts.error_response(app.errors.auth_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"invalid-totp","invalid-totp",-820153675),"\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043A\u043E\u0434 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F"));
} else {
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"session","session",1008279103),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"staff-id","staff-id",720613785),new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(member),new cljs.core.Keyword(null,"email","email",1415816706),new cljs.core.Keyword(null,"email","email",1415816706).cljs$core$IFn$_invoke$arity$1(member),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(member),new cljs.core.Keyword(null,"roles","roles",143379530),cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.keyword,new cljs.core.Keyword(null,"roles","roles",143379530).cljs$core$IFn$_invoke$arity$1(member)),new cljs.core.Keyword(null,"is-head?","is-head?",-494603468),cljs.core.boolean$(new cljs.core.Keyword(null,"is_head","is_head",-1076969437).cljs$core$IFn$_invoke$arity$1(member)),new cljs.core.Keyword(null,"active-role","active-role",-1897018821),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(cljs.core.first(new cljs.core.Keyword(null,"roles","roles",143379530).cljs$core$IFn$_invoke$arity$1(member)))], null)], null));

}
}
}
}
});
app.services.mock.adapter.op_staff_get_moderation_queue = (function app$services$mock$adapter$op_staff_get_moderation_queue(p__20324){
var map__20325 = p__20324;
var map__20325__$1 = cljs.core.__destructure_map(map__20325);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20325__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"moderator","moderator",2064262666));
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
var queue = cljs.core.vec(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20321_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20321_SHARP_),"pending_moderation");
}),new cljs.core.Keyword(null,"ads","ads",-2079525204).cljs$core$IFn$_invoke$arity$1(state))));
var updates = cljs.core.vec(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2((function (p1__20323_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(p1__20323_SHARP_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883),new cljs.core.Keyword(null,"submitted_at","submitted_at",465764339)], null));
}),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20322_SHARP_){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20322_SHARP_),"published")) && ((!((new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883).cljs$core$IFn$_invoke$arity$1(p1__20322_SHARP_) == null)))));
}),new cljs.core.Keyword(null,"ads","ads",-2079525204).cljs$core$IFn$_invoke$arity$1(state))));
var rules_ver = new cljs.core.Keyword(null,"version","version",425292698).cljs$core$IFn$_invoke$arity$2(cljs.core.last(new cljs.core.Keyword(null,"placement-rules-versions","placement-rules-versions",-1045665536).cljs$core$IFn$_invoke$arity$1(state)),(1));
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"items","items",1031954938),queue,new cljs.core.Keyword(null,"total","total",1916810418),cljs.core.count(queue),new cljs.core.Keyword(null,"update-requests","update-requests",1483759313),updates,new cljs.core.Keyword(null,"rules-version","rules-version",-1673730087),rules_ver], null));
}
});
app.services.mock.adapter.op_staff_claim_next_moderation_item = (function app$services$mock$adapter$op_staff_claim_next_moderation_item(p__20326){
var map__20327 = p__20326;
var map__20327__$1 = cljs.core.__destructure_map(map__20327);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20327__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"moderator","moderator",2064262666));
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
var now_ms = app.services.mock.db.now_ms();
var lock_ms = ((new cljs.core.Keyword(null,"moderator-lock-minutes","moderator-lock-minutes",928526013).cljs$core$IFn$_invoke$arity$1(app.config.mock_defaults) * (60)) * (1000));
var available = cljs.core.first(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (ad){
var and__5000__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"pending_moderation");
if(and__5000__auto__){
var lock = new cljs.core.Keyword(null,"moderator_lock","moderator_lock",-1578838381).cljs$core$IFn$_invoke$arity$1(ad);
return (((lock == null)) || (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"staff_id","staff_id",-233319619).cljs$core$IFn$_invoke$arity$1(lock),staff_id)) || (((new Date(new cljs.core.Keyword(null,"expires_at","expires_at",-423028958).cljs$core$IFn$_invoke$arity$1(lock))).getTime() < now_ms)))));
} else {
return and__5000__auto__;
}
}),new cljs.core.Keyword(null,"ads","ads",-2079525204).cljs$core$IFn$_invoke$arity$1(state))));
if(cljs.core.not(available)){
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"item","item",249373802),null], null));
} else {
var expires_iso = (new Date((now_ms + lock_ms))).toISOString();
var lock = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"staff_id","staff_id",-233319619),staff_id,new cljs.core.Keyword(null,"locked_at","locked_at",1334994205),app.services.mock.db.now_iso(),new cljs.core.Keyword(null,"expires_at","expires_at",-423028958),expires_iso], null);
var updated = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(available,new cljs.core.Keyword(null,"moderator_lock","moderator_lock",-1578838381),lock);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"ads","ads",-2079525204),app.services.mock.adapter.replace_by_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(available),cljs.core.constantly(updated)], 0));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"item","item",249373802),updated], null));
}
}
});
app.services.mock.adapter.op_staff_decide_moderation = (function app$services$mock$adapter$op_staff_decide_moderation(p__20329){
var map__20330 = p__20329;
var map__20330__$1 = cljs.core.__destructure_map(map__20330);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20330__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20330__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var decision = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20330__$1,new cljs.core.Keyword(null,"decision","decision",820953053));
var reason_ids = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20330__$1,new cljs.core.Keyword(null,"reason-ids","reason-ids",-1646610827));
var comment = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20330__$1,new cljs.core.Keyword(null,"comment","comment",532206069));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"moderator","moderator",2064262666));
var ad = app.services.mock.adapter.ad_by_id(state,ad_id);
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
if((((ad == null)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad),"deleted")))){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad-not-found","ad-not-found",-1704153383),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E"));
} else {
if(((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"hide","hide",-596913169),null,new cljs.core.Keyword(null,"reject","reject",1415953113),null], null), null),decision)) && (cljs.core.empty_QMARK_(reason_ids)))){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"reasons-required","reasons-required",2066830222),"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u043F\u0440\u0438\u0447\u0438\u043D\u0443 \u0438\u0437 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0430"));
} else {
var now = app.services.mock.db.now_iso();
var new_status = (function (){var G__20331 = decision;
var G__20331__$1 = (((G__20331 instanceof cljs.core.Keyword))?G__20331.fqn:null);
switch (G__20331__$1) {
case "approve":
return "published";

break;
case "reject":
return "rejected";

break;
case "hide":
return "hidden";

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__20331__$1)].join('')));

}
})();
var rules_ver = new cljs.core.Keyword(null,"version","version",425292698).cljs$core$IFn$_invoke$arity$2(cljs.core.last(new cljs.core.Keyword(null,"placement-rules-versions","placement-rules-versions",-1045665536).cljs$core$IFn$_invoke$arity$1(state)),(1));
var history_entry = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"update_request_id","update_request_id",350279264),new cljs.core.Keyword(null,"snapshot_id","snapshot_id",-941186262),new cljs.core.Keyword(null,"internal_reason","internal_reason",200488141),new cljs.core.Keyword(null,"rules_version","rules_version",-664026483),new cljs.core.Keyword(null,"entry_type","entry_type",-675326545),new cljs.core.Keyword(null,"ad_id","ad_id",-58610671),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"correction_deadline_at","correction_deadline_at",-551299431),new cljs.core.Keyword(null,"comment_for_therapist","comment_for_therapist",-496336867),new cljs.core.Keyword(null,"staff_id","staff_id",-233319619),new cljs.core.Keyword(null,"decision","decision",820953053),new cljs.core.Keyword(null,"reason_ids","reason_ids",-1404890882),new cljs.core.Keyword(null,"created_at","created_at",1484050750)],[null,null,null,rules_ver,"decision",ad_id,app.services.mock.db.next_id_BANG_(),null,comment,staff_id,cljs.core.name(decision),cljs.core.vec((function (){var or__5002__auto__ = reason_ids;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})()),now]);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(app.services.mock.db.db,(function (s){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$5(s,new cljs.core.Keyword(null,"ads","ads",-2079525204),app.services.mock.adapter.replace_by_id,ad_id,(function (p1__20328_SHARP_){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3((function (){var G__20332 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__20328_SHARP_,new cljs.core.Keyword(null,"status","status",-1997798413),new_status,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"moderator_lock","moderator_lock",-1578838381),null,new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),now], 0));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(decision,new cljs.core.Keyword(null,"approve","approve",784812935))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(G__20332,new cljs.core.Keyword(null,"approved_rules_version","approved_rules_version",-308263490),rules_ver,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"boosted_at","boosted_at",904150545),now], 0));
} else {
return G__20332;
}
})(),new cljs.core.Keyword(null,"version","version",425292698),cljs.core.inc);
})),new cljs.core.Keyword(null,"moderation-history","moderation-history",-562908295),cljs.core.conj,history_entry);
}));

app.services.mock.db.append_audit_log_BANG_(new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"actor-type","actor-type",817372804),"staff",new cljs.core.Keyword(null,"actor-id","actor-id",897721067),staff_id,new cljs.core.Keyword(null,"group","group",582596132),"moderation",new cljs.core.Keyword(null,"action","action",-811238024),["moderation_",cljs.core.name(decision)].join(''),new cljs.core.Keyword(null,"object-type","object-type",-1889869015),"ad",new cljs.core.Keyword(null,"object-id","object-id",-754527291),ad_id,new cljs.core.Keyword(null,"before","before",-1633692388),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad)], null),new cljs.core.Keyword(null,"after","after",594996914),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),new_status], null)], null));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ad","ad",1644742331),app.services.mock.adapter.ad_by_id(cljs.core.deref(app.services.mock.db.db),ad_id),new cljs.core.Keyword(null,"history-entry","history-entry",47649912),history_entry], null));

}
}
}
});
app.services.mock.adapter.op_staff_search_ads_moderator = (function app$services$mock$adapter$op_staff_search_ads_moderator(p__20334){
var map__20335 = p__20334;
var map__20335__$1 = cljs.core.__destructure_map(map__20335);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20335__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var query = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20335__$1,new cljs.core.Keyword(null,"query","query",-1288509510));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"moderator","moderator",2064262666));
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
var q = clojure.string.trim((function (){var or__5002__auto__ = query;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var id_match = (function (){var temp__5823__auto__ = cljs.core.re_find(/(\d+)/,q);
if(cljs.core.truth_(temp__5823__auto__)){
var vec__20336 = temp__5823__auto__;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20336,(0),null);
var id_str = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20336,(1),null);
return parseInt(id_str,(10));
} else {
return null;
}
})();
var items = cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (ad){
return ((clojure.string.blank_QMARK_(q)) || (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad),id_match)) || (clojure.string.includes_QMARK_(clojure.string.lower_case((function (){var or__5002__auto____$2 = new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(ad);
if(cljs.core.truth_(or__5002__auto____$2)){
return or__5002__auto____$2;
} else {
return "";
}
})()),clojure.string.lower_case(q))))));
}),cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__20333_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20333_SHARP_),"deleted");
}),new cljs.core.Keyword(null,"ads","ads",-2079525204).cljs$core$IFn$_invoke$arity$1(state))));
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"items","items",1031954938),items,new cljs.core.Keyword(null,"total","total",1916810418),cljs.core.count(items)], null));
}
});
app.services.mock.adapter.op_staff_admin_search = (function app$services$mock$adapter$op_staff_admin_search(p__20339){
var map__20340 = p__20339;
var map__20340__$1 = cljs.core.__destructure_map(map__20340);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20340__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var query = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20340__$1,new cljs.core.Keyword(null,"query","query",-1288509510));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"admin","admin",-1239101627));
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
var q = clojure.string.trim(query);
var id_match = (function (){var temp__5823__auto__ = cljs.core.re_find(/(\d+)/,q);
if(cljs.core.truth_(temp__5823__auto__)){
var vec__20341 = temp__5823__auto__;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20341,(0),null);
var id_str = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20341,(1),null);
return parseInt(id_str,(10));
} else {
return null;
}
})();
var matched_ads = cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (ad){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ad),id_match)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(ad),q)));
}),new cljs.core.Keyword(null,"ads","ads",-2079525204).cljs$core$IFn$_invoke$arity$1(state)));
var matched_accounts = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(app.services.mock.adapter.sanitize_account,cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (acc){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(acc),id_match)) || (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"phone","phone",-763596057).cljs$core$IFn$_invoke$arity$1(acc),q)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"email","email",1415816706).cljs$core$IFn$_invoke$arity$1(acc),clojure.string.lower_case(q))))));
}),new cljs.core.Keyword(null,"accounts","accounts",-935308676).cljs$core$IFn$_invoke$arity$1(state)));
app.services.mock.db.append_audit_log_BANG_(new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"actor-type","actor-type",817372804),"staff",new cljs.core.Keyword(null,"actor-id","actor-id",897721067),staff_id,new cljs.core.Keyword(null,"group","group",582596132),"data_access",new cljs.core.Keyword(null,"action","action",-811238024),"admin_search",new cljs.core.Keyword(null,"object-type","object-type",-1889869015),"search",new cljs.core.Keyword(null,"object-id","object-id",-754527291),q,new cljs.core.Keyword(null,"before","before",-1633692388),null,new cljs.core.Keyword(null,"after","after",594996914),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ads-count","ads-count",-263773316),cljs.core.count(matched_ads),new cljs.core.Keyword(null,"accounts-count","accounts-count",-211456973),cljs.core.count(matched_accounts)], null)], null));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ads","ads",-2079525204),matched_ads,new cljs.core.Keyword(null,"accounts","accounts",-935308676),matched_accounts], null));
}
});
app.services.mock.adapter.op_staff_block_account = (function app$services$mock$adapter$op_staff_block_account(p__20345){
var map__20346 = p__20345;
var map__20346__$1 = cljs.core.__destructure_map(map__20346);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20346__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20346__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var reason = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20346__$1,new cljs.core.Keyword(null,"reason","reason",-2070751759));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"admin","admin",-1239101627));
var acc = app.services.mock.adapter.account_by_id(state,account_id);
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
if((acc == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
var now = app.services.mock.db.now_iso();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"accounts","accounts",-935308676),app.services.mock.adapter.replace_by_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([account_id,(function (p1__20344_SHARP_){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__20344_SHARP_,new cljs.core.Keyword(null,"status","status",-1997798413),"blocked",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"block_info","block_info",108507064),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"reasons","reasons",572104841),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [reason], null),new cljs.core.Keyword(null,"blocked_at","blocked_at",-1891391737),now,new cljs.core.Keyword(null,"admin_id","admin_id",1026496815),staff_id], null)], 0)),new cljs.core.Keyword(null,"suspension_reasons","suspension_reasons",-1153143393),(function (rs){
return cljs.core.vec(cljs.core.distinct.cljs$core$IFn$_invoke$arity$1(cljs.core.conj.cljs$core$IFn$_invoke$arity$2((function (){var or__5002__auto__ = rs;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})(),"blocked")));
}));
})], 0));

app.services.mock.db.append_audit_log_BANG_(cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"group","group",582596132),new cljs.core.Keyword(null,"actor-type","actor-type",817372804),new cljs.core.Keyword(null,"object-id","object-id",-754527291),new cljs.core.Keyword(null,"internal-reason","internal-reason",-107355673),new cljs.core.Keyword(null,"object-type","object-type",-1889869015),new cljs.core.Keyword(null,"actor-id","actor-id",897721067),new cljs.core.Keyword(null,"after","after",594996914),new cljs.core.Keyword(null,"action","action",-811238024),new cljs.core.Keyword(null,"before","before",-1633692388)],["violations","staff",account_id,reason,"account",staff_id,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),"blocked"], null),"block_account",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(acc)], null)]));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"account","account",718006320),app.services.mock.adapter.sanitize_account(app.services.mock.adapter.account_by_id(cljs.core.deref(app.services.mock.db.db),account_id))], null));

}
}
});
app.services.mock.adapter.op_staff_unblock_account = (function app$services$mock$adapter$op_staff_unblock_account(p__20348){
var map__20349 = p__20348;
var map__20349__$1 = cljs.core.__destructure_map(map__20349);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20349__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20349__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var internal_reason = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20349__$1,new cljs.core.Keyword(null,"internal-reason","internal-reason",-107355673));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"admin","admin",-1239101627));
var acc = app.services.mock.adapter.account_by_id(state,account_id);
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
if((acc == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"accounts","accounts",-935308676),app.services.mock.adapter.replace_by_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([account_id,(function (p1__20347_SHARP_){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__20347_SHARP_,new cljs.core.Keyword(null,"status","status",-1997798413),"active",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"block_info","block_info",108507064),null], 0)),new cljs.core.Keyword(null,"suspension_reasons","suspension_reasons",-1153143393),(function (rs){
return cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, ["blocked",null], null), null),rs));
}));
})], 0));

app.services.mock.db.append_audit_log_BANG_(cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"group","group",582596132),new cljs.core.Keyword(null,"actor-type","actor-type",817372804),new cljs.core.Keyword(null,"object-id","object-id",-754527291),new cljs.core.Keyword(null,"internal-reason","internal-reason",-107355673),new cljs.core.Keyword(null,"object-type","object-type",-1889869015),new cljs.core.Keyword(null,"actor-id","actor-id",897721067),new cljs.core.Keyword(null,"after","after",594996914),new cljs.core.Keyword(null,"action","action",-811238024),new cljs.core.Keyword(null,"before","before",-1633692388)],["violations","staff",account_id,internal_reason,"account",staff_id,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),"active"], null),"unblock_account",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(acc)], null)]));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"account","account",718006320),app.services.mock.adapter.sanitize_account(app.services.mock.adapter.account_by_id(cljs.core.deref(app.services.mock.db.db),account_id))], null));

}
}
});
app.services.mock.adapter.op_staff_list_disputed_payments = (function app$services$mock$adapter$op_staff_list_disputed_payments(p__20351){
var map__20352 = p__20351;
var map__20352__$1 = cljs.core.__destructure_map(map__20352);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20352__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"admin","admin",-1239101627));
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
var items = cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20350_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(p1__20350_SHARP_),"needs_review");
}),new cljs.core.Keyword(null,"payments","payments",-1324138047).cljs$core$IFn$_invoke$arity$1(state)));
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"items","items",1031954938),items,new cljs.core.Keyword(null,"total","total",1916810418),cljs.core.count(items)], null));
}
});
app.services.mock.adapter.op_staff_resolve_payment = (function app$services$mock$adapter$op_staff_resolve_payment(p__20355){
var map__20356 = p__20355;
var map__20356__$1 = cljs.core.__destructure_map(map__20356);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20356__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var payment_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20356__$1,new cljs.core.Keyword(null,"payment-id","payment-id",-1301783363));
var resolution = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20356__$1,new cljs.core.Keyword(null,"resolution","resolution",-756075601));
var internal_reason = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20356__$1,new cljs.core.Keyword(null,"internal-reason","internal-reason",-107355673));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"admin","admin",-1239101627));
var payment = app.services.mock.db.find_by_id(new cljs.core.Keyword(null,"payments","payments",-1324138047).cljs$core$IFn$_invoke$arity$1(state),payment_id);
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
if(cljs.core.not(new cljs.core.Keyword(null,"is_head","is_head",-1076969437).cljs$core$IFn$_invoke$arity$1(check))){
return app.services.contracts.error_response(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"head-admin-required","head-admin-required",-1708172621),"\u0420\u0430\u0437\u0431\u043E\u0440 \u0441\u043F\u043E\u0440\u043D\u044B\u0445 \u043F\u043B\u0430\u0442\u0435\u0436\u0435\u0439 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u0433\u043B\u0430\u0432\u043D\u043E\u043C\u0443 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0443"));
} else {
if((((payment == null)) || (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(payment),"needs_review")))){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"payment-not-found","payment-not-found",-1372606530),"\u041F\u043B\u0430\u0442\u0451\u0436 \u0434\u043B\u044F \u0440\u0430\u0437\u0431\u043E\u0440\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
var now = app.services.mock.db.now_iso();
var new_status = (function (){var G__20357 = resolution;
var G__20357__$1 = (((G__20357 instanceof cljs.core.Keyword))?G__20357.fqn:null);
switch (G__20357__$1) {
case "credit":
return "paid";

break;
case "refund":
return "not_paid";

break;
case "cancel":
return "not_paid";

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__20357__$1)].join('')));

}
})();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(app.services.mock.db.db,(function (s){
var s1 = cljs.core.update.cljs$core$IFn$_invoke$arity$5(s,new cljs.core.Keyword(null,"payments","payments",-1324138047),app.services.mock.adapter.replace_by_id,payment_id,(function (p1__20353_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__20353_SHARP_,new cljs.core.Keyword(null,"status","status",-1997798413),new_status,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"resolution","resolution",-756075601),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"outcome","outcome",629387309),cljs.core.name(resolution),new cljs.core.Keyword(null,"admin_id","admin_id",1026496815),staff_id,new cljs.core.Keyword(null,"resolved_at","resolved_at",1704387303),now,new cljs.core.Keyword(null,"internal_reason","internal_reason",200488141),internal_reason], null)], 0));
}));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(resolution,new cljs.core.Keyword(null,"credit","credit",782856892))){
var acc = app.services.mock.adapter.account_by_id(s1,new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(payment));
var new_bal = (new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630).cljs$core$IFn$_invoke$arity$1(acc) + new cljs.core.Keyword(null,"amount_kzt","amount_kzt",-1183405026).cljs$core$IFn$_invoke$arity$1(payment));
var tx = new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"id","id",-1388402092),app.services.mock.db.next_id_BANG_(),new cljs.core.Keyword(null,"account_id","account_id",1488638694),new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(payment),new cljs.core.Keyword(null,"type","type",1174270348),"top_up",new cljs.core.Keyword(null,"amount_kzt","amount_kzt",-1183405026),new cljs.core.Keyword(null,"amount_kzt","amount_kzt",-1183405026).cljs$core$IFn$_invoke$arity$1(payment),new cljs.core.Keyword(null,"balance_after_kzt","balance_after_kzt",-688394174),new_bal,new cljs.core.Keyword(null,"ref_type","ref_type",1577943626),"payment",new cljs.core.Keyword(null,"ref_id","ref_id",-1701210249),payment_id,new cljs.core.Keyword(null,"created_at","created_at",1484050750),now], null);
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$5(s1,new cljs.core.Keyword(null,"accounts","accounts",-935308676),app.services.mock.adapter.replace_by_id,new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(payment),(function (p1__20354_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__20354_SHARP_,new cljs.core.Keyword(null,"wallet_balance_kzt","wallet_balance_kzt",-1378606630),new_bal);
})),new cljs.core.Keyword(null,"wallet-transactions","wallet-transactions",156989758),cljs.core.conj,tx);
} else {
return s1;
}
}));

app.services.mock.db.append_audit_log_BANG_(cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"group","group",582596132),new cljs.core.Keyword(null,"actor-type","actor-type",817372804),new cljs.core.Keyword(null,"object-id","object-id",-754527291),new cljs.core.Keyword(null,"internal-reason","internal-reason",-107355673),new cljs.core.Keyword(null,"object-type","object-type",-1889869015),new cljs.core.Keyword(null,"actor-id","actor-id",897721067),new cljs.core.Keyword(null,"after","after",594996914),new cljs.core.Keyword(null,"action","action",-811238024),new cljs.core.Keyword(null,"before","before",-1633692388)],["money","staff",payment_id,internal_reason,"payment",staff_id,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),new_status,new cljs.core.Keyword(null,"resolution","resolution",-756075601),cljs.core.name(resolution)], null),"resolve_payment",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),"needs_review"], null)]));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"payment","payment",-1682035288),app.services.mock.db.find_by_id(new cljs.core.Keyword(null,"payments","payments",-1324138047).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.services.mock.db.db)),payment_id)], null));

}
}
}
});
app.services.mock.adapter.op_staff_list_tariffs = (function app$services$mock$adapter$op_staff_list_tariffs(_){
var state = cljs.core.deref(app.services.mock.db.db);
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"tariffs","tariffs",1208197205),new cljs.core.Keyword(null,"tariffs","tariffs",1208197205).cljs$core$IFn$_invoke$arity$1(state),new cljs.core.Keyword(null,"boost-price-kzt","boost-price-kzt",-761747526),app.services.mock.adapter.active_boost_price(state),new cljs.core.Keyword(null,"settings","settings",1556144875),new cljs.core.Keyword(null,"settings","settings",1556144875).cljs$core$IFn$_invoke$arity$1(state)], null));
});
app.services.mock.adapter.op_staff_update_tariff = (function app$services$mock$adapter$op_staff_update_tariff(p__20358){
var map__20359 = p__20358;
var map__20359__$1 = cljs.core.__destructure_map(map__20359);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20359__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var tariff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20359__$1,new cljs.core.Keyword(null,"tariff-id","tariff-id",-1303133043));
var version = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20359__$1,new cljs.core.Keyword(null,"version","version",425292698));
var price_kzt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20359__$1,new cljs.core.Keyword(null,"price-kzt","price-kzt",-1638641522));
var active = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20359__$1,new cljs.core.Keyword(null,"active","active",1895962068));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"admin","admin",-1239101627));
var tariff = app.services.mock.db.find_by_id(new cljs.core.Keyword(null,"tariffs","tariffs",1208197205).cljs$core$IFn$_invoke$arity$1(state),tariff_id);
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
if(cljs.core.not(new cljs.core.Keyword(null,"is_head","is_head",-1076969437).cljs$core$IFn$_invoke$arity$1(check))){
return app.services.contracts.error_response(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"head-admin-required","head-admin-required",-1708172621),"\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0442\u0430\u0440\u0438\u0444\u043E\u0432 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u0433\u043B\u0430\u0432\u043D\u043E\u043C\u0443 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0443"));
} else {
if((tariff == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"tariff-not-found","tariff-not-found",-439858891),"\u0422\u0430\u0440\u0438\u0444 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"version","version",425292698).cljs$core$IFn$_invoke$arity$1(tariff),version)){
return app.services.contracts.error_response(app.errors.conflict_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"version-conflict","version-conflict",1529170676),"\u0422\u0430\u0440\u0438\u0444 \u0431\u044B\u043B \u0438\u0437\u043C\u0435\u043D\u0451\u043D \u0434\u0440\u0443\u0433\u0438\u043C \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u043E\u043C. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443."));
} else {
var updated = cljs.core.update.cljs$core$IFn$_invoke$arity$3((function (){var G__20360 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(tariff,new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627),price_kzt);
if((!((active == null)))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20360,new cljs.core.Keyword(null,"active","active",1895962068),cljs.core.boolean$(active));
} else {
return G__20360;
}
})(),new cljs.core.Keyword(null,"version","version",425292698),cljs.core.inc);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update,new cljs.core.Keyword(null,"tariffs","tariffs",1208197205),app.services.mock.adapter.replace_by_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([tariff_id,cljs.core.constantly(updated)], 0));

app.services.mock.db.append_audit_log_BANG_(new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"actor-type","actor-type",817372804),"staff",new cljs.core.Keyword(null,"actor-id","actor-id",897721067),staff_id,new cljs.core.Keyword(null,"group","group",582596132),"settings",new cljs.core.Keyword(null,"action","action",-811238024),"update_tariff",new cljs.core.Keyword(null,"object-type","object-type",-1889869015),"tariff",new cljs.core.Keyword(null,"object-id","object-id",-754527291),tariff_id,new cljs.core.Keyword(null,"before","before",-1633692388),tariff,new cljs.core.Keyword(null,"after","after",594996914),updated], null));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tariff","tariff",-616430415),updated], null));

}
}
}
}
});
app.services.mock.adapter.op_staff_get_ad_for_moderation = (function app$services$mock$adapter$op_staff_get_ad_for_moderation(p__20363){
var map__20364 = p__20363;
var map__20364__$1 = cljs.core.__destructure_map(map__20364);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20364__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20364__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"moderator","moderator",2064262666));
var ad = app.services.mock.adapter.ad_by_id(state,ad_id);
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
if((ad == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad-not-found","ad-not-found",-1704153383),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E"));
} else {
var history__$1 = cljs.core.vec(cljs.core.reverse(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"created_at","created_at",1484050750),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20361_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad_id","ad_id",-58610671).cljs$core$IFn$_invoke$arity$1(p1__20361_SHARP_),ad_id);
}),new cljs.core.Keyword(null,"moderation-history","moderation-history",-562908295).cljs$core$IFn$_invoke$arity$1(state)))));
var reports = cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20362_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad_id","ad_id",-58610671).cljs$core$IFn$_invoke$arity$1(p1__20362_SHARP_),ad_id);
}),new cljs.core.Keyword(null,"reports","reports",1629311767).cljs$core$IFn$_invoke$arity$1(state)));
var rules_ver = new cljs.core.Keyword(null,"version","version",425292698).cljs$core$IFn$_invoke$arity$2(cljs.core.last(new cljs.core.Keyword(null,"placement-rules-versions","placement-rules-versions",-1045665536).cljs$core$IFn$_invoke$arity$1(state)),(1));
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"ad","ad",1644742331),ad,new cljs.core.Keyword(null,"placement","placement",768366651),app.services.mock.db.active_placement_for_ad(state,ad_id),new cljs.core.Keyword(null,"history","history",-247395220),history__$1,new cljs.core.Keyword(null,"reports","reports",1629311767),reports,new cljs.core.Keyword(null,"rejection-reasons","rejection-reasons",-533198879),new cljs.core.Keyword(null,"rejection-reasons","rejection-reasons",-533198879).cljs$core$IFn$_invoke$arity$1(state),new cljs.core.Keyword(null,"rules-version","rules-version",-1673730087),rules_ver], null));

}
}
});
app.services.mock.adapter.op_staff_decide_update_request = (function app$services$mock$adapter$op_staff_decide_update_request(p__20366){
var map__20367 = p__20366;
var map__20367__$1 = cljs.core.__destructure_map(map__20367);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20367__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20367__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var decision = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20367__$1,new cljs.core.Keyword(null,"decision","decision",820953053));
var reason_ids = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20367__$1,new cljs.core.Keyword(null,"reason-ids","reason-ids",-1646610827));
var comment = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20367__$1,new cljs.core.Keyword(null,"comment","comment",532206069));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"moderator","moderator",2064262666));
var ad = app.services.mock.adapter.ad_by_id(state,ad_id);
var pending = new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883).cljs$core$IFn$_invoke$arity$1(ad);
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
if((((ad == null)) || ((pending == null)))){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"update-not-found","update-not-found",-685647120),"\u0417\u0430\u043F\u0440\u043E\u0441 \u043D\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(decision,new cljs.core.Keyword(null,"reject","reject",1415953113))) && (cljs.core.empty_QMARK_(reason_ids)))){
return app.services.contracts.error_response(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"reasons-required","reasons-required",2066830222),"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0443 \u043F\u0440\u0438\u0447\u0438\u043D\u0443 \u0438\u0437 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0430"));
} else {
var now = app.services.mock.db.now_iso();
var rules_ver = new cljs.core.Keyword(null,"version","version",425292698).cljs$core$IFn$_invoke$arity$2(cljs.core.last(new cljs.core.Keyword(null,"placement-rules-versions","placement-rules-versions",-1045665536).cljs$core$IFn$_invoke$arity$1(state)),(1));
var history_entry = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"rules_version","rules_version",-664026483),new cljs.core.Keyword(null,"entry_type","entry_type",-675326545),new cljs.core.Keyword(null,"ad_id","ad_id",-58610671),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"comment_for_therapist","comment_for_therapist",-496336867),new cljs.core.Keyword(null,"staff_id","staff_id",-233319619),new cljs.core.Keyword(null,"decision","decision",820953053),new cljs.core.Keyword(null,"reason_ids","reason_ids",-1404890882),new cljs.core.Keyword(null,"created_at","created_at",1484050750)],[rules_ver,"update_decision",ad_id,app.services.mock.db.next_id_BANG_(),comment,staff_id,cljs.core.name(decision),cljs.core.vec((function (){var or__5002__auto__ = reason_ids;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})()),now]);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(app.services.mock.db.db,(function (s){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$5(s,new cljs.core.Keyword(null,"ads","ads",-2079525204),app.services.mock.adapter.replace_by_id,ad_id,(function (p1__20365_SHARP_){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic((function (){var G__20368 = p1__20365_SHARP_;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(decision,new cljs.core.Keyword(null,"approve","approve",784812935))){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([G__20368,new cljs.core.Keyword(null,"changes","changes",1492088).cljs$core$IFn$_invoke$arity$1(pending)], 0));
} else {
return G__20368;
}
})(),new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883),null,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),now], 0)),new cljs.core.Keyword(null,"version","version",425292698),cljs.core.inc);
})),new cljs.core.Keyword(null,"moderation-history","moderation-history",-562908295),cljs.core.conj,history_entry);
}));

app.services.mock.db.append_audit_log_BANG_(new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"actor-type","actor-type",817372804),"staff",new cljs.core.Keyword(null,"actor-id","actor-id",897721067),staff_id,new cljs.core.Keyword(null,"group","group",582596132),"moderation",new cljs.core.Keyword(null,"action","action",-811238024),["update_",cljs.core.name(decision)].join(''),new cljs.core.Keyword(null,"object-type","object-type",-1889869015),"ad",new cljs.core.Keyword(null,"object-id","object-id",-754527291),ad_id,new cljs.core.Keyword(null,"before","before",-1633692388),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883),pending], null),new cljs.core.Keyword(null,"after","after",594996914),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"decision","decision",820953053),cljs.core.name(decision)], null)], null));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ad","ad",1644742331),app.services.mock.adapter.ad_by_id(cljs.core.deref(app.services.mock.db.db),ad_id),new cljs.core.Keyword(null,"history-entry","history-entry",47649912),history_entry], null));

}
}
}
});
app.services.mock.adapter.op_staff_get_admin_account = (function app$services$mock$adapter$op_staff_get_admin_account(p__20372){
var map__20373 = p__20372;
var map__20373__$1 = cljs.core.__destructure_map(map__20373);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20373__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var account_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20373__$1,new cljs.core.Keyword(null,"account-id","account-id",-860833743));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"admin","admin",-1239101627));
var acc = app.services.mock.adapter.account_by_id(state,account_id);
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
if((acc == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account-not-found","account-not-found",1744630432),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D"));
} else {
var ads = cljs.core.vec(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20369_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(p1__20369_SHARP_),account_id);
}),new cljs.core.Keyword(null,"ads","ads",-2079525204).cljs$core$IFn$_invoke$arity$1(state)));
var txs = cljs.core.vec(cljs.core.reverse(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"created_at","created_at",1484050750),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20370_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(p1__20370_SHARP_),account_id);
}),new cljs.core.Keyword(null,"wallet-transactions","wallet-transactions",156989758).cljs$core$IFn$_invoke$arity$1(state)))));
var payments = cljs.core.vec(cljs.core.reverse(cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"created_at","created_at",1484050750),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__20371_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"account_id","account_id",1488638694).cljs$core$IFn$_invoke$arity$1(p1__20371_SHARP_),account_id);
}),new cljs.core.Keyword(null,"payments","payments",-1324138047).cljs$core$IFn$_invoke$arity$1(state)))));
app.services.mock.db.append_audit_log_BANG_(new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"actor-type","actor-type",817372804),"staff",new cljs.core.Keyword(null,"actor-id","actor-id",897721067),staff_id,new cljs.core.Keyword(null,"group","group",582596132),"data_access",new cljs.core.Keyword(null,"action","action",-811238024),"view_account",new cljs.core.Keyword(null,"object-type","object-type",-1889869015),"account",new cljs.core.Keyword(null,"object-id","object-id",-754527291),account_id], null));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"account","account",718006320),app.services.mock.adapter.sanitize_account(acc),new cljs.core.Keyword(null,"ads","ads",-2079525204),ads,new cljs.core.Keyword(null,"transactions","transactions",-1425846118),txs,new cljs.core.Keyword(null,"payments","payments",-1324138047),payments], null));

}
}
});
app.services.mock.adapter.op_staff_delete_ad_violation = (function app$services$mock$adapter$op_staff_delete_ad_violation(p__20375){
var map__20376 = p__20375;
var map__20376__$1 = cljs.core.__destructure_map(map__20376);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20376__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var ad_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20376__$1,new cljs.core.Keyword(null,"ad-id","ad-id",751704740));
var internal_reason = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20376__$1,new cljs.core.Keyword(null,"internal-reason","internal-reason",-107355673));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"admin","admin",-1239101627));
var ad = app.services.mock.adapter.ad_by_id(state,ad_id);
var placement = app.services.mock.db.active_placement_for_ad(state,ad_id);
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
if((ad == null)){
return app.services.contracts.error_response(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ad-not-found","ad-not-found",-1704153383),"\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E"));
} else {
var now = app.services.mock.db.now_iso();
var updated = cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(ad,new cljs.core.Keyword(null,"status","status",-1997798413),"deleted",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"pending_update","pending_update",-1188964883),null,new cljs.core.Keyword(null,"updated_at","updated_at",-460224592),now], 0)),new cljs.core.Keyword(null,"version","version",425292698),cljs.core.inc);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(app.services.mock.db.db,(function (s){
var G__20377 = cljs.core.update.cljs$core$IFn$_invoke$arity$5(s,new cljs.core.Keyword(null,"ads","ads",-2079525204),app.services.mock.adapter.replace_by_id,ad_id,cljs.core.constantly(updated));
if(cljs.core.truth_(placement)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$5(G__20377,new cljs.core.Keyword(null,"placements","placements",1757455947),app.services.mock.adapter.replace_by_id,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(placement),(function (p1__20374_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__20374_SHARP_,new cljs.core.Keyword(null,"status","status",-1997798413),"cancelled",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"ended_at","ended_at",1150683059),now], 0));
}));
} else {
return G__20377;
}
}));

app.services.mock.db.append_audit_log_BANG_(cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"group","group",582596132),new cljs.core.Keyword(null,"actor-type","actor-type",817372804),new cljs.core.Keyword(null,"object-id","object-id",-754527291),new cljs.core.Keyword(null,"internal-reason","internal-reason",-107355673),new cljs.core.Keyword(null,"object-type","object-type",-1889869015),new cljs.core.Keyword(null,"actor-id","actor-id",897721067),new cljs.core.Keyword(null,"after","after",594996914),new cljs.core.Keyword(null,"action","action",-811238024),new cljs.core.Keyword(null,"before","before",-1633692388)],["violations","staff",ad_id,internal_reason,"ad",staff_id,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),"deleted"], null),"delete_ad_violation",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"status","status",-1997798413),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(ad)], null)]));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad","ad",1644742331),updated], null));

}
}
});
app.services.mock.adapter.op_staff_update_boost_and_rotation = (function app$services$mock$adapter$op_staff_update_boost_and_rotation(p__20379){
var map__20380 = p__20379;
var map__20380__$1 = cljs.core.__destructure_map(map__20380);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20380__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var boost_price_kzt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20380__$1,new cljs.core.Keyword(null,"boost-price-kzt","boost-price-kzt",-761747526));
var top_rotation_step = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20380__$1,new cljs.core.Keyword(null,"top-rotation-step","top-rotation-step",-1736718199));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"admin","admin",-1239101627));
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
if(cljs.core.not(new cljs.core.Keyword(null,"is_head","is_head",-1076969437).cljs$core$IFn$_invoke$arity$1(check))){
return app.services.contracts.error_response(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"head-admin-required","head-admin-required",-1708172621),"\u0422\u043E\u043B\u044C\u043A\u043E \u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u043C\u043E\u0436\u0435\u0442 \u043C\u0435\u043D\u044F\u0442\u044C \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B"));
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(app.services.mock.db.db,(function (s){
return cljs.core.assoc_in(cljs.core.update.cljs$core$IFn$_invoke$arity$3(s,new cljs.core.Keyword(null,"boost-prices","boost-prices",-994969387),(function (bps){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__20378_SHARP_){
if(cljs.core.truth_(new cljs.core.Keyword(null,"active","active",1895962068).cljs$core$IFn$_invoke$arity$1(p1__20378_SHARP_))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__20378_SHARP_,new cljs.core.Keyword(null,"price_kzt","price_kzt",-102621627),boost_price_kzt);
} else {
return p1__20378_SHARP_;
}
}),bps);
})),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"settings","settings",1556144875),new cljs.core.Keyword(null,"top_rotation_step","top_rotation_step",1311866821)], null),top_rotation_step);
}));

app.services.mock.db.append_audit_log_BANG_(new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"actor-type","actor-type",817372804),"staff",new cljs.core.Keyword(null,"actor-id","actor-id",897721067),staff_id,new cljs.core.Keyword(null,"group","group",582596132),"settings",new cljs.core.Keyword(null,"action","action",-811238024),"update_boost_and_rotation",new cljs.core.Keyword(null,"object-type","object-type",-1889869015),"settings",new cljs.core.Keyword(null,"object-id","object-id",-754527291),(1),new cljs.core.Keyword(null,"after","after",594996914),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"boost_price_kzt","boost_price_kzt",-1238293420),boost_price_kzt,new cljs.core.Keyword(null,"top_rotation_step","top_rotation_step",1311866821),top_rotation_step], null)], null));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"boost-price-kzt","boost-price-kzt",-761747526),boost_price_kzt,new cljs.core.Keyword(null,"settings","settings",1556144875),new cljs.core.Keyword(null,"settings","settings",1556144875).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.services.mock.db.db))], null));

}
}
});
app.services.mock.adapter.op_staff_publish_legal_doc = (function app$services$mock$adapter$op_staff_publish_legal_doc(p__20381){
var map__20382 = p__20381;
var map__20382__$1 = cljs.core.__destructure_map(map__20382);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20382__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var doc_type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20382__$1,new cljs.core.Keyword(null,"doc-type","doc-type",1137629668));
var effective_date = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20382__$1,new cljs.core.Keyword(null,"effective-date","effective-date",-351755467));
var changes_ru = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20382__$1,new cljs.core.Keyword(null,"changes-ru","changes-ru",-1053045801));
var changes_kk = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20382__$1,new cljs.core.Keyword(null,"changes-kk","changes-kk",-57335697));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"admin","admin",-1239101627));
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
if(cljs.core.not(new cljs.core.Keyword(null,"is_head","is_head",-1076969437).cljs$core$IFn$_invoke$arity$1(check))){
return app.services.contracts.error_response(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"head-admin-required","head-admin-required",-1708172621),"\u041F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u044F \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u0439 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0433\u043B\u0430\u0432\u043D\u043E\u043C\u0443 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0443"));
} else {
var now = app.services.mock.db.now_iso();
var existing = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"legal-docs","legal-docs",-1782592303),doc_type], null));
var next_rev = (cljs.core.apply.cljs$core$IFn$_invoke$arity$3(cljs.core.max,(0),cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"revision","revision",-1350113114),existing)) + (1));
var new_doc = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"revision","revision",-1350113114),next_rev,new cljs.core.Keyword(null,"status","status",-1997798413),"active",new cljs.core.Keyword(null,"effective_date","effective_date",-1487038928),effective_date,new cljs.core.Keyword(null,"title","title",636505583),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ru","ru",-1755311210),(function (){var G__20383 = doc_type;
var G__20383__$1 = (((G__20383 instanceof cljs.core.Keyword))?G__20383.fqn:null);
switch (G__20383__$1) {
case "offer":
return "\u041F\u0443\u0431\u043B\u0438\u0447\u043D\u044B\u0439 \u0434\u043E\u0433\u043E\u0432\u043E\u0440 \u043E\u0444\u0435\u0440\u0442\u044B";

break;
case "privacy":
return "\u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0430 \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438";

break;
default:
return "\u041F\u0440\u0430\u0432\u0438\u043B\u0430 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u044F \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439";

}
})(),new cljs.core.Keyword(null,"kk","kk",685757868),(function (){var G__20384 = doc_type;
var G__20384__$1 = (((G__20384 instanceof cljs.core.Keyword))?G__20384.fqn:null);
switch (G__20384__$1) {
case "offer":
return "\u0416\u0430\u0440\u0438\u044F \u043E\u0444\u0435\u0440\u0442\u0430 \u0448\u0430\u0440\u0442\u044B";

break;
case "privacy":
return "\u049A\u04B1\u043F\u0438\u044F\u043B\u044B\u043B\u044B\u049B \u0441\u0430\u044F\u0441\u0430\u0442\u044B";

break;
default:
return "\u0425\u0430\u0431\u0430\u0440\u043B\u0430\u043D\u0434\u044B\u0440\u0443 \u043E\u0440\u043D\u0430\u043B\u0430\u0441\u0442\u044B\u0440\u0443 \u0435\u0440\u0435\u0436\u0435\u043B\u0435\u0440\u0456";

}
})()], null),new cljs.core.Keyword(null,"changes","changes",1492088),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ru","ru",-1755311210),changes_ru,new cljs.core.Keyword(null,"kk","kk",685757868),changes_kk], null),new cljs.core.Keyword(null,"published_at","published_at",317200560),now], null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.services.mock.db.db,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"legal-docs","legal-docs",-1782592303),doc_type], null),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new_doc], 0));

app.services.mock.db.append_audit_log_BANG_(new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"actor-type","actor-type",817372804),"staff",new cljs.core.Keyword(null,"actor-id","actor-id",897721067),staff_id,new cljs.core.Keyword(null,"group","group",582596132),"legal",new cljs.core.Keyword(null,"action","action",-811238024),"publish_legal_doc",new cljs.core.Keyword(null,"object-type","object-type",-1889869015),cljs.core.name(doc_type),new cljs.core.Keyword(null,"object-id","object-id",-754527291),next_rev,new cljs.core.Keyword(null,"after","after",594996914),new_doc], null));

return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"doc-type","doc-type",1137629668),doc_type,new cljs.core.Keyword(null,"revision","revision",-1350113114),next_rev,new cljs.core.Keyword(null,"doc","doc",1913296891),new_doc], null));

}
}
});
app.services.mock.adapter.op_staff_list_audit_log = (function app$services$mock$adapter$op_staff_list_audit_log(p__20385){
var map__20386 = p__20385;
var map__20386__$1 = cljs.core.__destructure_map(map__20386);
var staff_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20386__$1,new cljs.core.Keyword(null,"staff-id","staff-id",720613785));
var state = cljs.core.deref(app.services.mock.db.db);
var check = app.services.mock.adapter.require_staff_role(state,staff_id,new cljs.core.Keyword(null,"admin","admin",-1239101627));
if(app.errors.error_QMARK_(check)){
return app.services.contracts.error_response(check);
} else {
return app.services.contracts.ok_response(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"items","items",1031954938),cljs.core.vec(cljs.core.reverse(new cljs.core.Keyword(null,"audit-log","audit-log",1352683940).cljs$core$IFn$_invoke$arity$1(state)))], null));
}
});
app.services.mock.adapter.handlers = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword("auth","logout","auth/logout",1413182625),new cljs.core.Keyword("therapist","withdraw-update","therapist/withdraw-update",1498129603),new cljs.core.Keyword("therapist","extend-ad","therapist/extend-ad",1549239075),new cljs.core.Keyword("staff","list-tariffs","staff/list-tariffs",829691683),new cljs.core.Keyword("therapist","deactivate-ad","therapist/deactivate-ad",808212676),new cljs.core.Keyword("therapist","mark-all-notifications-read","therapist/mark-all-notifications-read",324702436),new cljs.core.Keyword("staff","delete-ad-violation","staff/delete-ad-violation",-387644764),new cljs.core.Keyword("therapist","update-ad","therapist/update-ad",-834146971),new cljs.core.Keyword("catalog","reveal-contact","catalog/reveal-contact",863004133),new cljs.core.Keyword("staff","resolve-payment","staff/resolve-payment",-1562828283),new cljs.core.Keyword("staff","unblock-account","staff/unblock-account",-2002612345),new cljs.core.Keyword("staff","update-tariff","staff/update-tariff",914714888),new cljs.core.Keyword("therapist","list-notifications","therapist/list-notifications",-2079131032),new cljs.core.Keyword("therapist","change-phone","therapist/change-phone",-1815773783),new cljs.core.Keyword("therapist","pay-and-publish","therapist/pay-and-publish",-2140373142),new cljs.core.Keyword("staff","block-account","staff/block-account",1276801994),new cljs.core.Keyword("therapist","mark-notification-read","therapist/mark-notification-read",-1431174453),new cljs.core.Keyword("auth","register","auth/register",1973642092),new cljs.core.Keyword("catalog","get-legal-doc","catalog/get-legal-doc",1643357132),new cljs.core.Keyword("auth","request-password-recovery","auth/request-password-recovery",159093390),new cljs.core.Keyword("staff","update-boost-and-rotation","staff/update-boost-and-rotation",418396014),new cljs.core.Keyword("staff","search-ads-moderator","staff/search-ads-moderator",-155974770),new cljs.core.Keyword("staff","get-moderation-queue","staff/get-moderation-queue",-500254770),new cljs.core.Keyword("staff","login","staff/login",14538895),new cljs.core.Keyword("auth","confirm-password-recovery","auth/confirm-password-recovery",-1317460337),new cljs.core.Keyword("staff","claim-next-moderation-item","staff/claim-next-moderation-item",-1602810512),new cljs.core.Keyword("staff","get-ad-for-moderation","staff/get-ad-for-moderation",249623025),new cljs.core.Keyword("catalog","list-ads","catalog/list-ads",1191054001),new cljs.core.Keyword("therapist","get-my-ad","therapist/get-my-ad",1754920466),new cljs.core.Keyword("catalog","submit-report","catalog/submit-report",-137852877),new cljs.core.Keyword("staff","list-audit-log","staff/list-audit-log",-425570893),new cljs.core.Keyword("staff","list-disputed-payments","staff/list-disputed-payments",-1187081677),new cljs.core.Keyword("therapist","top-up-wallet","therapist/top-up-wallet",-1164949677),new cljs.core.Keyword("staff","publish-legal-doc","staff/publish-legal-doc",-1317837612),new cljs.core.Keyword("therapist","delete-ad","therapist/delete-ad",2076987316),new cljs.core.Keyword("catalog","get-ad","catalog/get-ad",-836595242),new cljs.core.Keyword("auth","login","auth/login",49867479),new cljs.core.Keyword("catalog","get-faq","catalog/get-faq",-1580410121),new cljs.core.Keyword("therapist","create-ad","therapist/create-ad",1462624215),new cljs.core.Keyword("therapist","list-tariffs","therapist/list-tariffs",881924665),new cljs.core.Keyword("auth","send-verification-code","auth/send-verification-code",-833510694),new cljs.core.Keyword("therapist","delete-account","therapist/delete-account",551763547),new cljs.core.Keyword("therapist","get-account","therapist/get-account",984547227),new cljs.core.Keyword("staff","admin-search","staff/admin-search",2038969437),new cljs.core.Keyword("staff","decide-moderation","staff/decide-moderation",333774269),new cljs.core.Keyword("therapist","boost-ad","therapist/boost-ad",-649718211),new cljs.core.Keyword("catalog","list-districts","catalog/list-districts",976630910),new cljs.core.Keyword("therapist","update-account","therapist/update-account",1194032446),new cljs.core.Keyword("auth","accept-legal-terms","auth/accept-legal-terms",277451230),new cljs.core.Keyword("therapist","list-my-ads","therapist/list-my-ads",-366733889),new cljs.core.Keyword("therapist","get-wallet","therapist/get-wallet",2141051423),new cljs.core.Keyword("staff","decide-update-request","staff/decide-update-request",-1268784353),new cljs.core.Keyword("staff","get-admin-account","staff/get-admin-account",-2023139457)],[app.services.mock.adapter.op_auth_logout,app.services.mock.adapter.op_therapist_withdraw_update,app.services.mock.adapter.op_therapist_extend_ad,app.services.mock.adapter.op_staff_list_tariffs,app.services.mock.adapter.op_therapist_deactivate_ad,app.services.mock.adapter.op_therapist_mark_all_notifications_read,app.services.mock.adapter.op_staff_delete_ad_violation,app.services.mock.adapter.op_therapist_update_ad,app.services.mock.adapter.op_catalog_reveal_contact,app.services.mock.adapter.op_staff_resolve_payment,app.services.mock.adapter.op_staff_unblock_account,app.services.mock.adapter.op_staff_update_tariff,app.services.mock.adapter.op_therapist_list_notifications,app.services.mock.adapter.op_therapist_change_phone,app.services.mock.adapter.op_therapist_pay_and_publish,app.services.mock.adapter.op_staff_block_account,app.services.mock.adapter.op_therapist_mark_notification_read,app.services.mock.adapter.op_auth_register,app.services.mock.adapter.op_catalog_get_legal_doc,app.services.mock.adapter.op_auth_request_password_recovery,app.services.mock.adapter.op_staff_update_boost_and_rotation,app.services.mock.adapter.op_staff_search_ads_moderator,app.services.mock.adapter.op_staff_get_moderation_queue,app.services.mock.adapter.op_staff_login,app.services.mock.adapter.op_auth_confirm_password_recovery,app.services.mock.adapter.op_staff_claim_next_moderation_item,app.services.mock.adapter.op_staff_get_ad_for_moderation,app.services.mock.adapter.op_catalog_list_ads,app.services.mock.adapter.op_therapist_get_my_ad,app.services.mock.adapter.op_catalog_submit_report,app.services.mock.adapter.op_staff_list_audit_log,app.services.mock.adapter.op_staff_list_disputed_payments,app.services.mock.adapter.op_therapist_top_up_wallet,app.services.mock.adapter.op_staff_publish_legal_doc,app.services.mock.adapter.op_therapist_delete_ad,app.services.mock.adapter.op_catalog_get_ad,app.services.mock.adapter.op_auth_login,app.services.mock.adapter.op_catalog_get_faq,app.services.mock.adapter.op_therapist_create_ad,app.services.mock.adapter.op_therapist_list_tariffs,app.services.mock.adapter.op_auth_send_verification_code,app.services.mock.adapter.op_therapist_delete_account,app.services.mock.adapter.op_therapist_get_account,app.services.mock.adapter.op_staff_admin_search,app.services.mock.adapter.op_staff_decide_moderation,app.services.mock.adapter.op_therapist_boost_ad,app.services.mock.adapter.op_catalog_list_districts,app.services.mock.adapter.op_therapist_update_account,app.services.mock.adapter.op_auth_accept_legal_terms,app.services.mock.adapter.op_therapist_list_my_ads,app.services.mock.adapter.op_therapist_get_wallet,app.services.mock.adapter.op_staff_decide_update_request,app.services.mock.adapter.op_staff_get_admin_account]);
app.services.mock.adapter.invoke = (function app$services$mock$adapter$invoke(op_name,params){
return app.services.mock.db.simulate_async(op_name,(function (){
var temp__5821__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(app.services.mock.adapter.handlers,op_name);
if(cljs.core.truth_(temp__5821__auto__)){
var handler = temp__5821__auto__;
return (handler.cljs$core$IFn$_invoke$arity$1 ? handler.cljs$core$IFn$_invoke$arity$1(params) : handler.call(null,params));
} else {
return app.services.contracts.error_response(app.errors.mock_adapter_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"unimplemented-operation","unimplemented-operation",1688411552),["\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u044F \u043D\u0435 \u0440\u0435\u0430\u043B\u0438\u0437\u043E\u0432\u0430\u043D\u0430 \u0432 mock-\u0430\u0434\u0430\u043F\u0442\u0435\u0440\u0435: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(op_name)].join(''),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"operation","operation",-1267664310),op_name], null)));
}
}));
});

//# sourceMappingURL=app.services.mock.adapter.js.map
