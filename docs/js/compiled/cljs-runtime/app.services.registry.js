goog.provide('app.services.registry');
if((typeof app !== 'undefined') && (typeof app.services !== 'undefined') && (typeof app.services.registry !== 'undefined') && (typeof app.services.registry.adapter_override !== 'undefined')){
} else {
app.services.registry.adapter_override = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
/**
 * Optional test hook to force :mock, :production, or a custom (fn [op params]) adapter.
 */
app.services.registry.set_adapter_override_BANG_ = (function app$services$registry$set_adapter_override_BANG_(adapter){
return cljs.core.reset_BANG_(app.services.registry.adapter_override,adapter);
});
app.services.registry.clear_adapter_override_BANG_ = (function app$services$registry$clear_adapter_override_BANG_(){
return cljs.core.reset_BANG_(app.services.registry.adapter_override,null);
});
app.services.registry.active_adapter_kind = (function app$services$registry$active_adapter_kind(){
if((cljs.core.deref(app.services.registry.adapter_override) instanceof cljs.core.Keyword)){
return cljs.core.deref(app.services.registry.adapter_override);
} else {
if(cljs.core.fn_QMARK_(cljs.core.deref(app.services.registry.adapter_override))){
return new cljs.core.Keyword(null,"custom","custom",340151948);
} else {
if(((app.state.testing_mode_QMARK_()) || (app.config.testing_mode_QMARK_))){
return new cljs.core.Keyword(null,"mock","mock",-383657858);
} else {
return new cljs.core.Keyword(null,"production","production",1781416239);

}
}
}
});
/**
 * Invokes a service operation by contract name, returning a Promise of {:ok? bool :data/:error ...}.
 */
app.services.registry.call_service = (function app$services$registry$call_service(var_args){
var G__20391 = arguments.length;
switch (G__20391) {
case 1:
return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.services.registry.call_service.cljs$core$IFn$_invoke$arity$1 = (function (op_name){
return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(op_name,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2 = (function (op_name,params){
var temp__5821__auto__ = app.services.contracts.validate_request(op_name,params);
if(cljs.core.truth_(temp__5821__auto__)){
var validation_err = temp__5821__auto__;
return Promise.resolve(app.services.contracts.error_response(validation_err));
} else {
var override = cljs.core.deref(app.services.registry.adapter_override);
if(cljs.core.fn_QMARK_(override)){
var G__20392 = op_name;
var G__20393 = (function (){var or__5002__auto__ = params;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})();
return (override.cljs$core$IFn$_invoke$arity$2 ? override.cljs$core$IFn$_invoke$arity$2(G__20392,G__20393) : override.call(null,G__20392,G__20393));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(app.services.registry.active_adapter_kind(),new cljs.core.Keyword(null,"mock","mock",-383657858))){
return app.services.mock.adapter.invoke(op_name,(function (){var or__5002__auto__ = params;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})());
} else {
return app.services.production.adapter.invoke(op_name,(function (){var or__5002__auto__ = params;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})());

}
}
}
}));

(app.services.registry.call_service.cljs$lang$maxFixedArity = 2);


//# sourceMappingURL=app.services.registry.js.map
