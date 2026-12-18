goog.provide('app.errors');
app.errors.error_types = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"service","service",-1963054559),null,new cljs.core.Keyword(null,"navigation","navigation",369417),null,new cljs.core.Keyword(null,"mock-adapter","mock-adapter",-849942290),null,new cljs.core.Keyword(null,"auth","auth",1389754926),null,new cljs.core.Keyword(null,"unexpected","unexpected",-1137752424),null,new cljs.core.Keyword(null,"authz","authz",-1592347558),null,new cljs.core.Keyword(null,"validation","validation",-2141396518),null], null), null);
app.errors.make_error = (function app$errors$make_error(p__19961){
var map__19972 = p__19961;
var map__19972__$1 = cljs.core.__destructure_map(map__19972);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__19972__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"unexpected","unexpected",-1137752424));
var code = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__19972__$1,new cljs.core.Keyword(null,"code","code",1586293142),new cljs.core.Keyword(null,"unknown","unknown",-935977881));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__19972__$1,new cljs.core.Keyword(null,"message","message",-406056002),"\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043D\u0435\u043F\u0440\u0435\u0434\u0432\u0438\u0434\u0435\u043D\u043D\u0430\u044F \u043E\u0448\u0438\u0431\u043A\u0430");
var details = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__19972__$1,new cljs.core.Keyword(null,"details","details",1956795411),cljs.core.PersistentArrayMap.EMPTY);
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__19972__$1,new cljs.core.Keyword(null,"cause","cause",231901252));
var normalized_type = ((cljs.core.contains_QMARK_(app.errors.error_types,type))?type:new cljs.core.Keyword(null,"unexpected","unexpected",-1137752424));
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"error?","error?",-460689159),true,new cljs.core.Keyword(null,"type","type",1174270348),normalized_type,new cljs.core.Keyword(null,"code","code",1586293142),code,new cljs.core.Keyword(null,"message","message",-406056002),message,new cljs.core.Keyword(null,"details","details",1956795411),(function (){var or__5002__auto__ = details;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})(),new cljs.core.Keyword(null,"cause","cause",231901252),cause], null);
});
app.errors.error_QMARK_ = (function app$errors$error_QMARK_(x){
return ((cljs.core.map_QMARK_(x)) && (new cljs.core.Keyword(null,"error?","error?",-460689159).cljs$core$IFn$_invoke$arity$1(x) === true));
});
app.errors.validation_error = (function app$errors$validation_error(var_args){
var G__20027 = arguments.length;
switch (G__20027) {
case 1:
return app.errors.validation_error.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.errors.validation_error.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return app.errors.validation_error.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.errors.validation_error.cljs$core$IFn$_invoke$arity$1 = (function (message){
return app.errors.validation_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"validation-failed","validation-failed",2116364501),message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.validation_error.cljs$core$IFn$_invoke$arity$2 = (function (code,message){
return app.errors.validation_error.cljs$core$IFn$_invoke$arity$3(code,message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.validation_error.cljs$core$IFn$_invoke$arity$3 = (function (code,message,details){
return app.errors.make_error(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"validation","validation",-2141396518),new cljs.core.Keyword(null,"code","code",1586293142),code,new cljs.core.Keyword(null,"message","message",-406056002),message,new cljs.core.Keyword(null,"details","details",1956795411),details], null));
}));

(app.errors.validation_error.cljs$lang$maxFixedArity = 3);

app.errors.auth_error = (function app$errors$auth_error(var_args){
var G__20039 = arguments.length;
switch (G__20039) {
case 1:
return app.errors.auth_error.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.errors.auth_error.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return app.errors.auth_error.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.errors.auth_error.cljs$core$IFn$_invoke$arity$1 = (function (message){
return app.errors.auth_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"unauthenticated","unauthenticated",-2029628705),message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.auth_error.cljs$core$IFn$_invoke$arity$2 = (function (code,message){
return app.errors.auth_error.cljs$core$IFn$_invoke$arity$3(code,message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.auth_error.cljs$core$IFn$_invoke$arity$3 = (function (code,message,details){
return app.errors.make_error(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"code","code",1586293142),code,new cljs.core.Keyword(null,"message","message",-406056002),message,new cljs.core.Keyword(null,"details","details",1956795411),details], null));
}));

(app.errors.auth_error.cljs$lang$maxFixedArity = 3);

app.errors.authz_error = (function app$errors$authz_error(var_args){
var G__20041 = arguments.length;
switch (G__20041) {
case 1:
return app.errors.authz_error.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.errors.authz_error.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return app.errors.authz_error.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.errors.authz_error.cljs$core$IFn$_invoke$arity$1 = (function (message){
return app.errors.authz_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"forbidden","forbidden",-1979448146),message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.authz_error.cljs$core$IFn$_invoke$arity$2 = (function (code,message){
return app.errors.authz_error.cljs$core$IFn$_invoke$arity$3(code,message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.authz_error.cljs$core$IFn$_invoke$arity$3 = (function (code,message,details){
return app.errors.make_error(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"authz","authz",-1592347558),new cljs.core.Keyword(null,"code","code",1586293142),code,new cljs.core.Keyword(null,"message","message",-406056002),message,new cljs.core.Keyword(null,"details","details",1956795411),details], null));
}));

(app.errors.authz_error.cljs$lang$maxFixedArity = 3);

app.errors.not_found_error = (function app$errors$not_found_error(var_args){
var G__20051 = arguments.length;
switch (G__20051) {
case 1:
return app.errors.not_found_error.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return app.errors.not_found_error.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$1 = (function (message){
return app.errors.not_found_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"not-found","not-found",-629079980),message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$2 = (function (code,message){
return app.errors.not_found_error.cljs$core$IFn$_invoke$arity$3(code,message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.not_found_error.cljs$core$IFn$_invoke$arity$3 = (function (code,message,details){
return app.errors.make_error(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"service","service",-1963054559),new cljs.core.Keyword(null,"code","code",1586293142),code,new cljs.core.Keyword(null,"message","message",-406056002),message,new cljs.core.Keyword(null,"details","details",1956795411),details], null));
}));

(app.errors.not_found_error.cljs$lang$maxFixedArity = 3);

app.errors.conflict_error = (function app$errors$conflict_error(var_args){
var G__20075 = arguments.length;
switch (G__20075) {
case 1:
return app.errors.conflict_error.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.errors.conflict_error.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return app.errors.conflict_error.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.errors.conflict_error.cljs$core$IFn$_invoke$arity$1 = (function (message){
return app.errors.conflict_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"conflict","conflict",1978796605),message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.conflict_error.cljs$core$IFn$_invoke$arity$2 = (function (code,message){
return app.errors.conflict_error.cljs$core$IFn$_invoke$arity$3(code,message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.conflict_error.cljs$core$IFn$_invoke$arity$3 = (function (code,message,details){
return app.errors.make_error(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"service","service",-1963054559),new cljs.core.Keyword(null,"code","code",1586293142),code,new cljs.core.Keyword(null,"message","message",-406056002),message,new cljs.core.Keyword(null,"details","details",1956795411),details], null));
}));

(app.errors.conflict_error.cljs$lang$maxFixedArity = 3);

app.errors.service_error = (function app$errors$service_error(var_args){
var G__20100 = arguments.length;
switch (G__20100) {
case 1:
return app.errors.service_error.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.errors.service_error.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return app.errors.service_error.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.errors.service_error.cljs$core$IFn$_invoke$arity$1 = (function (message){
return app.errors.service_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"service-unavailable","service-unavailable",751643155),message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.service_error.cljs$core$IFn$_invoke$arity$2 = (function (code,message){
return app.errors.service_error.cljs$core$IFn$_invoke$arity$3(code,message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.service_error.cljs$core$IFn$_invoke$arity$3 = (function (code,message,details){
return app.errors.make_error(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"service","service",-1963054559),new cljs.core.Keyword(null,"code","code",1586293142),code,new cljs.core.Keyword(null,"message","message",-406056002),message,new cljs.core.Keyword(null,"details","details",1956795411),details], null));
}));

(app.errors.service_error.cljs$lang$maxFixedArity = 3);

app.errors.mock_adapter_error = (function app$errors$mock_adapter_error(var_args){
var G__20110 = arguments.length;
switch (G__20110) {
case 1:
return app.errors.mock_adapter_error.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.errors.mock_adapter_error.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return app.errors.mock_adapter_error.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.errors.mock_adapter_error.cljs$core$IFn$_invoke$arity$1 = (function (message){
return app.errors.mock_adapter_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"mock-error","mock-error",-2005103288),message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.mock_adapter_error.cljs$core$IFn$_invoke$arity$2 = (function (code,message){
return app.errors.mock_adapter_error.cljs$core$IFn$_invoke$arity$3(code,message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.mock_adapter_error.cljs$core$IFn$_invoke$arity$3 = (function (code,message,details){
return app.errors.make_error(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"mock-adapter","mock-adapter",-849942290),new cljs.core.Keyword(null,"code","code",1586293142),code,new cljs.core.Keyword(null,"message","message",-406056002),message,new cljs.core.Keyword(null,"details","details",1956795411),details], null));
}));

(app.errors.mock_adapter_error.cljs$lang$maxFixedArity = 3);

app.errors.navigation_error = (function app$errors$navigation_error(var_args){
var G__20115 = arguments.length;
switch (G__20115) {
case 1:
return app.errors.navigation_error.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.errors.navigation_error.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return app.errors.navigation_error.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.errors.navigation_error.cljs$core$IFn$_invoke$arity$1 = (function (message){
return app.errors.navigation_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"route-not-found","route-not-found",-1441866484),message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.navigation_error.cljs$core$IFn$_invoke$arity$2 = (function (code,message){
return app.errors.navigation_error.cljs$core$IFn$_invoke$arity$3(code,message,cljs.core.PersistentArrayMap.EMPTY);
}));

(app.errors.navigation_error.cljs$core$IFn$_invoke$arity$3 = (function (code,message,details){
return app.errors.make_error(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"navigation","navigation",369417),new cljs.core.Keyword(null,"code","code",1586293142),code,new cljs.core.Keyword(null,"message","message",-406056002),message,new cljs.core.Keyword(null,"details","details",1956795411),details], null));
}));

(app.errors.navigation_error.cljs$lang$maxFixedArity = 3);

app.errors.unexpected_error = (function app$errors$unexpected_error(var_args){
var G__20117 = arguments.length;
switch (G__20117) {
case 1:
return app.errors.unexpected_error.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.errors.unexpected_error.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return app.errors.unexpected_error.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.errors.unexpected_error.cljs$core$IFn$_invoke$arity$1 = (function (message){
return app.errors.unexpected_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"unexpected","unexpected",-1137752424),message,null);
}));

(app.errors.unexpected_error.cljs$core$IFn$_invoke$arity$2 = (function (message,cause){
return app.errors.unexpected_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"unexpected","unexpected",-1137752424),message,cause);
}));

(app.errors.unexpected_error.cljs$core$IFn$_invoke$arity$3 = (function (code,message,cause){
return app.errors.make_error(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"unexpected","unexpected",-1137752424),new cljs.core.Keyword(null,"code","code",1586293142),code,new cljs.core.Keyword(null,"message","message",-406056002),message,new cljs.core.Keyword(null,"cause","cause",231901252),cause], null));
}));

(app.errors.unexpected_error.cljs$lang$maxFixedArity = 3);

app.errors.user_message = (function app$errors$user_message(err){
if(app.errors.error_QMARK_(err)){
var or__5002__auto__ = new cljs.core.Keyword(null,"message","message",-406056002).cljs$core$IFn$_invoke$arity$1(err);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u043E\u0437\u0436\u0435.";
}
} else {
return "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043D\u0435\u043F\u0440\u0435\u0434\u0432\u0438\u0434\u0435\u043D\u043D\u0430\u044F \u043E\u0448\u0438\u0431\u043A\u0430.";
}
});
app.errors.format_diagnostic = (function app$errors$format_diagnostic(err){
if(app.errors.error_QMARK_(err)){
return ["[",cljs.core.name(new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(err)),"/",cljs.core.name((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"code","code",1586293142).cljs$core$IFn$_invoke$arity$1(err);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"unknown","unknown",-935977881);
}
})()),"] ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"message","message",-406056002).cljs$core$IFn$_invoke$arity$1(err)),((cljs.core.seq(new cljs.core.Keyword(null,"details","details",1956795411).cljs$core$IFn$_invoke$arity$1(err)))?[" ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"details","details",1956795411).cljs$core$IFn$_invoke$arity$1(err)], 0))].join(''):null)].join('');
} else {
return ["[unexpected] ",cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([err], 0))].join('');
}
});

//# sourceMappingURL=app.errors.js.map
