goog.provide('app.state');
app.state.initial_global_state = (function app$state$initial_global_state(){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"testing-mode?","testing-mode?",496761884),app.config.testing_mode_QMARK_,new cljs.core.Keyword(null,"language","language",-1591107564),app.config.default_language,new cljs.core.Keyword(null,"route","route",329891309),null,new cljs.core.Keyword(null,"therapist-session","therapist-session",1703547322),null,new cljs.core.Keyword(null,"staff-session","staff-session",-407310950),null], null);
});
app.state.initial_feature_state = (function app$state$initial_feature_state(){
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"catalog","catalog",-439057154),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"items","items",1031954938),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"total","total",1916810418),(0),new cljs.core.Keyword(null,"page","page",849072397),(1),new cljs.core.Keyword(null,"page-size","page-size",223836073),(15),new cljs.core.Keyword(null,"district","district",-151530433),null,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),null], null),new cljs.core.Keyword(null,"ad-detail","ad-detail",-983687809),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"loaded-ad-id","loaded-ad-id",1768098464),new cljs.core.Keyword(null,"loading?","loading?",1905707049),new cljs.core.Keyword(null,"photo-index","photo-index",-926292685),new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"captcha-required?","captcha-required?",-1597276007),new cljs.core.Keyword(null,"ad","ad",1644742331),new cljs.core.Keyword(null,"contact-loading?","contact-loading?",572671644),new cljs.core.Keyword(null,"contact","contact",609093372),new cljs.core.Keyword(null,"contact-error","contact-error",1345613181)],[null,false,(0),null,false,null,false,null,null]),new cljs.core.Keyword(null,"legal-doc","legal-doc",-926765456),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"doc-type","doc-type",1137629668),null,new cljs.core.Keyword(null,"data","data",-232669377),null,new cljs.core.Keyword(null,"viewing-scheduled?","viewing-scheduled?",-500759664),false,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),null], null),new cljs.core.Keyword(null,"faq","faq",650618613),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"data","data",-232669377),null,new cljs.core.Keyword(null,"expanded-anchor","expanded-anchor",1260403939),null,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),null], null),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"ads","ads",-2079525204),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"wallet","wallet",1450743621),null,new cljs.core.Keyword(null,"notifications","notifications",1685638001),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"unread-notifications-count","unread-notifications-count",2134919083),(0),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),null], null),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"active-role","active-role",-1897018821),null,new cljs.core.Keyword(null,"queue","queue",1455835879),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"current-item","current-item",-1762631488),null,new cljs.core.Keyword(null,"search-results","search-results",306464634),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),null], null)], null);
});
app.state.initial_ui_state = (function app$state$initial_ui_state(){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"modals","modals",-846966800),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"forms","forms",2045992350),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"alerts","alerts",-2121664427),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"global-loading?","global-loading?",412679502),false,new cljs.core.Keyword(null,"global-error","global-error",894464480),null], null);
});
app.state.initial_cache_state = (function app$state$initial_cache_state(){
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"districts","districts",-344357202),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"tariffs","tariffs",1208197205),null,new cljs.core.Keyword(null,"legal-docs","legal-docs",-1782592303),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"rejection-reasons","rejection-reasons",-533198879),null], null);
});
if((typeof app !== 'undefined') && (typeof app.state !== 'undefined') && (typeof app.state.global_state !== 'undefined')){
} else {
app.state.global_state = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(app.state.initial_global_state());
}
if((typeof app !== 'undefined') && (typeof app.state !== 'undefined') && (typeof app.state.feature_state !== 'undefined')){
} else {
app.state.feature_state = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(app.state.initial_feature_state());
}
if((typeof app !== 'undefined') && (typeof app.state !== 'undefined') && (typeof app.state.ui_state !== 'undefined')){
} else {
app.state.ui_state = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(app.state.initial_ui_state());
}
if((typeof app !== 'undefined') && (typeof app.state !== 'undefined') && (typeof app.state.cache_state !== 'undefined')){
} else {
app.state.cache_state = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(app.state.initial_cache_state());
}
app.state.reset_state_BANG_ = (function app$state$reset_state_BANG_(){
cljs.core.reset_BANG_(app.state.global_state,app.state.initial_global_state());

cljs.core.reset_BANG_(app.state.feature_state,app.state.initial_feature_state());

cljs.core.reset_BANG_(app.state.ui_state,app.state.initial_ui_state());

cljs.core.reset_BANG_(app.state.cache_state,app.state.initial_cache_state());

return null;
});
app.state.set_language_BANG_ = (function app$state$set_language_BANG_(lang){
if(cljs.core.truth_(cljs.core.some(cljs.core.PersistentHashSet.createAsIfByAssoc([lang]),app.config.supported_languages))){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.state.global_state,cljs.core.assoc,new cljs.core.Keyword(null,"language","language",-1591107564),lang);
} else {
return null;
}
});
app.state.set_route_BANG_ = (function app$state$set_route_BANG_(route){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.state.global_state,cljs.core.assoc,new cljs.core.Keyword(null,"route","route",329891309),route);
});
app.state.set_therapist_session_BANG_ = (function app$state$set_therapist_session_BANG_(session){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.state.global_state,cljs.core.assoc,new cljs.core.Keyword(null,"therapist-session","therapist-session",1703547322),session);
});
app.state.clear_therapist_session_BANG_ = (function app$state$clear_therapist_session_BANG_(){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.state.global_state,cljs.core.assoc,new cljs.core.Keyword(null,"therapist-session","therapist-session",1703547322),null);

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.state.feature_state,cljs.core.assoc,new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.Keyword(null,"therapist","therapist",-1726100744).cljs$core$IFn$_invoke$arity$1(app.state.initial_feature_state()));
});
app.state.set_staff_session_BANG_ = (function app$state$set_staff_session_BANG_(session){
var active_role = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"active-role","active-role",-1897018821).cljs$core$IFn$_invoke$arity$1(session);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.first(new cljs.core.Keyword(null,"roles","roles",143379530).cljs$core$IFn$_invoke$arity$1(session));
}
})();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.state.global_state,cljs.core.assoc,new cljs.core.Keyword(null,"staff-session","staff-session",-407310950),(cljs.core.truth_(session)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(session,new cljs.core.Keyword(null,"active-role","active-role",-1897018821),active_role):null));

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.state.feature_state,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"active-role","active-role",-1897018821)], null),active_role);
});
app.state.clear_staff_session_BANG_ = (function app$state$clear_staff_session_BANG_(){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.state.global_state,cljs.core.assoc,new cljs.core.Keyword(null,"staff-session","staff-session",-407310950),null);

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.state.feature_state,cljs.core.assoc,new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"staff","staff",-921597568).cljs$core$IFn$_invoke$arity$1(app.state.initial_feature_state()));
});
app.state.set_feature_slice_BANG_ = (function app$state$set_feature_slice_BANG_(feature_key,data){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(app.state.feature_state,cljs.core.update,feature_key,cljs.core.merge,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([data], 0));
});
app.state.get_feature_slice = (function app$state$get_feature_slice(feature_key){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app.state.feature_state),feature_key);
});
app.state.set_cache_BANG_ = (function app$state$set_cache_BANG_(path,value){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.state.cache_state,cljs.core.assoc_in,path,value);
});
app.state.set_global_error_BANG_ = (function app$state$set_global_error_BANG_(err){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.state.ui_state,cljs.core.assoc,new cljs.core.Keyword(null,"global-error","global-error",894464480),err);
});
app.state.clear_global_error_BANG_ = (function app$state$clear_global_error_BANG_(){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.state.ui_state,cljs.core.assoc,new cljs.core.Keyword(null,"global-error","global-error",894464480),null);
});
app.state.open_modal_BANG_ = (function app$state$open_modal_BANG_(var_args){
var G__20170 = arguments.length;
switch (G__20170) {
case 1:
return app.state.open_modal_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.state.open_modal_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.state.open_modal_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (modal_key){
return app.state.open_modal_BANG_.cljs$core$IFn$_invoke$arity$2(modal_key,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.state.open_modal_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (modal_key,payload){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.state.ui_state,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"modals","modals",-846966800),modal_key], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"open?","open?",1238443125),true,new cljs.core.Keyword(null,"payload","payload",-383036092),payload], null));
}));

(app.state.open_modal_BANG_.cljs$lang$maxFixedArity = 2);

app.state.close_modal_BANG_ = (function app$state$close_modal_BANG_(modal_key){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app.state.ui_state,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"modals","modals",-846966800),modal_key], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"open?","open?",1238443125),false,new cljs.core.Keyword(null,"payload","payload",-383036092),null], null));
});
app.state.testing_mode_QMARK_ = (function app$state$testing_mode_QMARK_(){
return cljs.core.boolean$(new cljs.core.Keyword(null,"testing-mode?","testing-mode?",496761884).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.state.global_state)));
});
app.state.current_language = (function app$state$current_language(){
var or__5002__auto__ = new cljs.core.Keyword(null,"language","language",-1591107564).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.state.global_state));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return app.config.default_language;
}
});
app.state.current_route = (function app$state$current_route(){
return new cljs.core.Keyword(null,"route","route",329891309).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.state.global_state));
});
app.state.therapist_session = (function app$state$therapist_session(){
return new cljs.core.Keyword(null,"therapist-session","therapist-session",1703547322).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.state.global_state));
});
app.state.therapist_authenticated_QMARK_ = (function app$state$therapist_authenticated_QMARK_(){
return (!((new cljs.core.Keyword(null,"account-id","account-id",-860833743).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session()) == null)));
});
app.state.therapist_blocked_QMARK_ = (function app$state$therapist_blocked_QMARK_(){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"blocked","blocked",181326681),new cljs.core.Keyword(null,"status","status",-1997798413).cljs$core$IFn$_invoke$arity$1(app.state.therapist_session()));
});
app.state.staff_session = (function app$state$staff_session(){
return new cljs.core.Keyword(null,"staff-session","staff-session",-407310950).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.state.global_state));
});
app.state.staff_authenticated_QMARK_ = (function app$state$staff_authenticated_QMARK_(){
return (!((new cljs.core.Keyword(null,"staff-id","staff-id",720613785).cljs$core$IFn$_invoke$arity$1(app.state.staff_session()) == null)));
});
app.state.staff_roles = (function app$state$staff_roles(){
return cljs.core.set(new cljs.core.Keyword(null,"roles","roles",143379530).cljs$core$IFn$_invoke$arity$1(app.state.staff_session()));
});
app.state.staff_has_role_QMARK_ = (function app$state$staff_has_role_QMARK_(role){
return cljs.core.contains_QMARK_(app.state.staff_roles(),role);
});
app.state.modal_state = (function app$state$modal_state(modal_key){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(app.state.ui_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"modals","modals",-846966800),modal_key], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"open?","open?",1238443125),false,new cljs.core.Keyword(null,"payload","payload",-383036092),null], null));
});

//# sourceMappingURL=app.state.js.map
