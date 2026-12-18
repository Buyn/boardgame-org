goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___38215 = arguments.length;
var i__5727__auto___38216 = (0);
while(true){
if((i__5727__auto___38216 < len__5726__auto___38215)){
args__5732__auto__.push((arguments[i__5727__auto___38216]));

var G__38217 = (i__5727__auto___38216 + (1));
i__5727__auto___38216 = G__38217;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [["%cshadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join(''),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [["shadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('')], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq37924){
var G__37925 = cljs.core.first(seq37924);
var seq37924__$1 = cljs.core.next(seq37924);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__37925,seq37924__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__37929 = cljs.core.seq(sources);
var chunk__37930 = null;
var count__37931 = (0);
var i__37932 = (0);
while(true){
if((i__37932 < count__37931)){
var map__37939 = chunk__37930.cljs$core$IIndexed$_nth$arity$2(null,i__37932);
var map__37939__$1 = cljs.core.__destructure_map(map__37939);
var src = map__37939__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37939__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37939__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37939__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37939__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e37940){var e_38218 = e37940;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_38218);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_38218.message)].join('')));
}

var G__38219 = seq__37929;
var G__38220 = chunk__37930;
var G__38221 = count__37931;
var G__38222 = (i__37932 + (1));
seq__37929 = G__38219;
chunk__37930 = G__38220;
count__37931 = G__38221;
i__37932 = G__38222;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__37929);
if(temp__5823__auto__){
var seq__37929__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__37929__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__37929__$1);
var G__38223 = cljs.core.chunk_rest(seq__37929__$1);
var G__38224 = c__5525__auto__;
var G__38225 = cljs.core.count(c__5525__auto__);
var G__38226 = (0);
seq__37929 = G__38223;
chunk__37930 = G__38224;
count__37931 = G__38225;
i__37932 = G__38226;
continue;
} else {
var map__37941 = cljs.core.first(seq__37929__$1);
var map__37941__$1 = cljs.core.__destructure_map(map__37941);
var src = map__37941__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37941__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37941__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37941__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37941__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e37942){var e_38227 = e37942;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_38227);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_38227.message)].join('')));
}

var G__38228 = cljs.core.next(seq__37929__$1);
var G__38229 = null;
var G__38230 = (0);
var G__38231 = (0);
seq__37929 = G__38228;
chunk__37930 = G__38229;
count__37931 = G__38230;
i__37932 = G__38231;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.do_js_reload = (function shadow$cljs$devtools$client$browser$do_js_reload(msg,sources,complete_fn,failure_fn){
return shadow.cljs.devtools.client.env.do_js_reload.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(msg,new cljs.core.Keyword(null,"log-missing-fn","log-missing-fn",732676765),(function (fn_sym){
return null;
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"log-call-async","log-call-async",183826192),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call async ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
})], 0)),(function (next){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (next.cljs$core$IFn$_invoke$arity$0 ? next.cljs$core$IFn$_invoke$arity$0() : next.call(null));
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__37945 = cljs.core.seq(js_requires);
var chunk__37946 = null;
var count__37947 = (0);
var i__37948 = (0);
while(true){
if((i__37948 < count__37947)){
var js_ns = chunk__37946.cljs$core$IIndexed$_nth$arity$2(null,i__37948);
var require_str_38232 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_38232);


var G__38233 = seq__37945;
var G__38234 = chunk__37946;
var G__38235 = count__37947;
var G__38236 = (i__37948 + (1));
seq__37945 = G__38233;
chunk__37946 = G__38234;
count__37947 = G__38235;
i__37948 = G__38236;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__37945);
if(temp__5823__auto__){
var seq__37945__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__37945__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__37945__$1);
var G__38237 = cljs.core.chunk_rest(seq__37945__$1);
var G__38238 = c__5525__auto__;
var G__38239 = cljs.core.count(c__5525__auto__);
var G__38240 = (0);
seq__37945 = G__38237;
chunk__37946 = G__38238;
count__37947 = G__38239;
i__37948 = G__38240;
continue;
} else {
var js_ns = cljs.core.first(seq__37945__$1);
var require_str_38241 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_38241);


var G__38242 = cljs.core.next(seq__37945__$1);
var G__38243 = null;
var G__38244 = (0);
var G__38245 = (0);
seq__37945 = G__38242;
chunk__37946 = G__38243;
count__37947 = G__38244;
i__37948 = G__38245;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__37950){
var map__37951 = p__37950;
var map__37951__$1 = cljs.core.__destructure_map(map__37951);
var msg = map__37951__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37951__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37951__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__37952(s__37953){
return (new cljs.core.LazySeq(null,(function (){
var s__37953__$1 = s__37953;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__37953__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var map__37958 = cljs.core.first(xs__6383__auto__);
var map__37958__$1 = cljs.core.__destructure_map(map__37958);
var src = map__37958__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37958__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37958__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5476__auto__ = ((function (s__37953__$1,map__37958,map__37958__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__37951,map__37951__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__37952_$_iter__37954(s__37955){
return (new cljs.core.LazySeq(null,((function (s__37953__$1,map__37958,map__37958__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__37951,map__37951__$1,msg,info,reload_info){
return (function (){
var s__37955__$1 = s__37955;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__37955__$1);
if(temp__5823__auto____$1){
var s__37955__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__37955__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__37955__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__37957 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__37956 = (0);
while(true){
if((i__37956 < size__5479__auto__)){
var warning = cljs.core._nth(c__5478__auto__,i__37956);
cljs.core.chunk_append(b__37957,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__38246 = (i__37956 + (1));
i__37956 = G__38246;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__37957),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__37952_$_iter__37954(cljs.core.chunk_rest(s__37955__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__37957),null);
}
} else {
var warning = cljs.core.first(s__37955__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__37952_$_iter__37954(cljs.core.rest(s__37955__$2)));
}
} else {
return null;
}
break;
}
});})(s__37953__$1,map__37958,map__37958__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__37951,map__37951__$1,msg,info,reload_info))
,null,null));
});})(s__37953__$1,map__37958,map__37958__$1,src,resource_name,warnings,xs__6383__auto__,temp__5823__auto__,map__37951,map__37951__$1,msg,info,reload_info))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(warnings));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__37952(cljs.core.rest(s__37953__$1)));
} else {
var G__38247 = cljs.core.rest(s__37953__$1);
s__37953__$1 = G__38247;
continue;
}
} else {
var G__38248 = cljs.core.rest(s__37953__$1);
s__37953__$1 = G__38248;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__37959_38249 = cljs.core.seq(warnings);
var chunk__37960_38250 = null;
var count__37961_38251 = (0);
var i__37962_38252 = (0);
while(true){
if((i__37962_38252 < count__37961_38251)){
var map__37965_38253 = chunk__37960_38250.cljs$core$IIndexed$_nth$arity$2(null,i__37962_38252);
var map__37965_38254__$1 = cljs.core.__destructure_map(map__37965_38253);
var w_38255 = map__37965_38254__$1;
var msg_38256__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37965_38254__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_38257 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37965_38254__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_38258 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37965_38254__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_38259 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37965_38254__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_38259)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_38257),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_38258),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_38256__$1)].join(''));


var G__38260 = seq__37959_38249;
var G__38261 = chunk__37960_38250;
var G__38262 = count__37961_38251;
var G__38263 = (i__37962_38252 + (1));
seq__37959_38249 = G__38260;
chunk__37960_38250 = G__38261;
count__37961_38251 = G__38262;
i__37962_38252 = G__38263;
continue;
} else {
var temp__5823__auto___38264 = cljs.core.seq(seq__37959_38249);
if(temp__5823__auto___38264){
var seq__37959_38265__$1 = temp__5823__auto___38264;
if(cljs.core.chunked_seq_QMARK_(seq__37959_38265__$1)){
var c__5525__auto___38266 = cljs.core.chunk_first(seq__37959_38265__$1);
var G__38267 = cljs.core.chunk_rest(seq__37959_38265__$1);
var G__38268 = c__5525__auto___38266;
var G__38269 = cljs.core.count(c__5525__auto___38266);
var G__38270 = (0);
seq__37959_38249 = G__38267;
chunk__37960_38250 = G__38268;
count__37961_38251 = G__38269;
i__37962_38252 = G__38270;
continue;
} else {
var map__37966_38271 = cljs.core.first(seq__37959_38265__$1);
var map__37966_38272__$1 = cljs.core.__destructure_map(map__37966_38271);
var w_38273 = map__37966_38272__$1;
var msg_38274__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37966_38272__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_38275 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37966_38272__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_38276 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37966_38272__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_38277 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37966_38272__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_38277)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_38275),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_38276),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_38274__$1)].join(''));


var G__38278 = cljs.core.next(seq__37959_38265__$1);
var G__38279 = null;
var G__38280 = (0);
var G__38281 = (0);
seq__37959_38249 = G__38278;
chunk__37960_38250 = G__38279;
count__37961_38251 = G__38280;
i__37962_38252 = G__38281;
continue;
}
} else {
}
}
break;
}
} else {
}

if((!(shadow.cljs.devtools.client.env.autoload))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(((cljs.core.empty_QMARK_(warnings)) || (shadow.cljs.devtools.client.env.ignore_warnings))){
var sources_to_get = shadow.cljs.devtools.client.env.filter_reload_sources(info,reload_info);
if(cljs.core.not(cljs.core.seq(sources_to_get))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"after-load","after-load",-1278503285)], null)))){
} else {
shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("reloading code but no :after-load hooks are configured!",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["https://shadow-cljs.github.io/docs/UsersGuide.html#_lifecycle_hooks"], 0));
}

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__37949_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__37949_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
}));
}
} else {
return null;
}
}
});
shadow.cljs.devtools.client.browser.page_load_uri = (cljs.core.truth_(goog.global.document)?goog.Uri.parse(document.location.href):null);
shadow.cljs.devtools.client.browser.match_paths = (function shadow$cljs$devtools$client$browser$match_paths(old,new$){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",shadow.cljs.devtools.client.browser.page_load_uri.getScheme())){
var rel_new = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new$,(1));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,[rel_new,"?"].join(''))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5000__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5000__auto__){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5000__auto____$1){
return cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__37968 = node_uri;
G__37968.setQuery(null);

G__37968.setPath(new$);

return G__37968;
})());
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__37969){
var map__37970 = p__37969;
var map__37970__$1 = cljs.core.__destructure_map(map__37970);
var msg = map__37970__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37970__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37970__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__37971 = cljs.core.seq(updates);
var chunk__37973 = null;
var count__37974 = (0);
var i__37975 = (0);
while(true){
if((i__37975 < count__37974)){
var path = chunk__37973.cljs$core$IIndexed$_nth$arity$2(null,i__37975);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__38085_38282 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__38089_38283 = null;
var count__38090_38284 = (0);
var i__38091_38285 = (0);
while(true){
if((i__38091_38285 < count__38090_38284)){
var node_38286 = chunk__38089_38283.cljs$core$IIndexed$_nth$arity$2(null,i__38091_38285);
if(cljs.core.not(node_38286.shadow$old)){
var path_match_38287 = shadow.cljs.devtools.client.browser.match_paths(node_38286.getAttribute("href"),path);
if(cljs.core.truth_(path_match_38287)){
var new_link_38288 = (function (){var G__38117 = node_38286.cloneNode(true);
G__38117.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_38287),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__38117;
})();
(node_38286.shadow$old = true);

(new_link_38288.onload = ((function (seq__38085_38282,chunk__38089_38283,count__38090_38284,i__38091_38285,seq__37971,chunk__37973,count__37974,i__37975,new_link_38288,path_match_38287,node_38286,path,map__37970,map__37970__$1,msg,updates,reload_info){
return (function (e){
var seq__38118_38289 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__38120_38290 = null;
var count__38121_38291 = (0);
var i__38122_38292 = (0);
while(true){
if((i__38122_38292 < count__38121_38291)){
var map__38126_38293 = chunk__38120_38290.cljs$core$IIndexed$_nth$arity$2(null,i__38122_38292);
var map__38126_38294__$1 = cljs.core.__destructure_map(map__38126_38293);
var task_38295 = map__38126_38294__$1;
var fn_str_38296 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38126_38294__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38297 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38126_38294__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38298 = goog.getObjectByName(fn_str_38296,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38297)].join(''));

(fn_obj_38298.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38298.cljs$core$IFn$_invoke$arity$2(path,new_link_38288) : fn_obj_38298.call(null,path,new_link_38288));


var G__38299 = seq__38118_38289;
var G__38300 = chunk__38120_38290;
var G__38301 = count__38121_38291;
var G__38302 = (i__38122_38292 + (1));
seq__38118_38289 = G__38299;
chunk__38120_38290 = G__38300;
count__38121_38291 = G__38301;
i__38122_38292 = G__38302;
continue;
} else {
var temp__5823__auto___38303 = cljs.core.seq(seq__38118_38289);
if(temp__5823__auto___38303){
var seq__38118_38304__$1 = temp__5823__auto___38303;
if(cljs.core.chunked_seq_QMARK_(seq__38118_38304__$1)){
var c__5525__auto___38305 = cljs.core.chunk_first(seq__38118_38304__$1);
var G__38306 = cljs.core.chunk_rest(seq__38118_38304__$1);
var G__38307 = c__5525__auto___38305;
var G__38308 = cljs.core.count(c__5525__auto___38305);
var G__38309 = (0);
seq__38118_38289 = G__38306;
chunk__38120_38290 = G__38307;
count__38121_38291 = G__38308;
i__38122_38292 = G__38309;
continue;
} else {
var map__38127_38310 = cljs.core.first(seq__38118_38304__$1);
var map__38127_38311__$1 = cljs.core.__destructure_map(map__38127_38310);
var task_38312 = map__38127_38311__$1;
var fn_str_38313 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38127_38311__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38314 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38127_38311__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38315 = goog.getObjectByName(fn_str_38313,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38314)].join(''));

(fn_obj_38315.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38315.cljs$core$IFn$_invoke$arity$2(path,new_link_38288) : fn_obj_38315.call(null,path,new_link_38288));


var G__38316 = cljs.core.next(seq__38118_38304__$1);
var G__38317 = null;
var G__38318 = (0);
var G__38319 = (0);
seq__38118_38289 = G__38316;
chunk__38120_38290 = G__38317;
count__38121_38291 = G__38318;
i__38122_38292 = G__38319;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_38286);
});})(seq__38085_38282,chunk__38089_38283,count__38090_38284,i__38091_38285,seq__37971,chunk__37973,count__37974,i__37975,new_link_38288,path_match_38287,node_38286,path,map__37970,map__37970__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_38287], 0));

goog.dom.insertSiblingAfter(new_link_38288,node_38286);


var G__38320 = seq__38085_38282;
var G__38321 = chunk__38089_38283;
var G__38322 = count__38090_38284;
var G__38323 = (i__38091_38285 + (1));
seq__38085_38282 = G__38320;
chunk__38089_38283 = G__38321;
count__38090_38284 = G__38322;
i__38091_38285 = G__38323;
continue;
} else {
var G__38324 = seq__38085_38282;
var G__38325 = chunk__38089_38283;
var G__38326 = count__38090_38284;
var G__38327 = (i__38091_38285 + (1));
seq__38085_38282 = G__38324;
chunk__38089_38283 = G__38325;
count__38090_38284 = G__38326;
i__38091_38285 = G__38327;
continue;
}
} else {
var G__38328 = seq__38085_38282;
var G__38329 = chunk__38089_38283;
var G__38330 = count__38090_38284;
var G__38331 = (i__38091_38285 + (1));
seq__38085_38282 = G__38328;
chunk__38089_38283 = G__38329;
count__38090_38284 = G__38330;
i__38091_38285 = G__38331;
continue;
}
} else {
var temp__5823__auto___38332 = cljs.core.seq(seq__38085_38282);
if(temp__5823__auto___38332){
var seq__38085_38333__$1 = temp__5823__auto___38332;
if(cljs.core.chunked_seq_QMARK_(seq__38085_38333__$1)){
var c__5525__auto___38334 = cljs.core.chunk_first(seq__38085_38333__$1);
var G__38335 = cljs.core.chunk_rest(seq__38085_38333__$1);
var G__38336 = c__5525__auto___38334;
var G__38337 = cljs.core.count(c__5525__auto___38334);
var G__38338 = (0);
seq__38085_38282 = G__38335;
chunk__38089_38283 = G__38336;
count__38090_38284 = G__38337;
i__38091_38285 = G__38338;
continue;
} else {
var node_38339 = cljs.core.first(seq__38085_38333__$1);
if(cljs.core.not(node_38339.shadow$old)){
var path_match_38340 = shadow.cljs.devtools.client.browser.match_paths(node_38339.getAttribute("href"),path);
if(cljs.core.truth_(path_match_38340)){
var new_link_38341 = (function (){var G__38128 = node_38339.cloneNode(true);
G__38128.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_38340),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__38128;
})();
(node_38339.shadow$old = true);

(new_link_38341.onload = ((function (seq__38085_38282,chunk__38089_38283,count__38090_38284,i__38091_38285,seq__37971,chunk__37973,count__37974,i__37975,new_link_38341,path_match_38340,node_38339,seq__38085_38333__$1,temp__5823__auto___38332,path,map__37970,map__37970__$1,msg,updates,reload_info){
return (function (e){
var seq__38129_38342 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__38131_38343 = null;
var count__38132_38344 = (0);
var i__38133_38345 = (0);
while(true){
if((i__38133_38345 < count__38132_38344)){
var map__38137_38346 = chunk__38131_38343.cljs$core$IIndexed$_nth$arity$2(null,i__38133_38345);
var map__38137_38347__$1 = cljs.core.__destructure_map(map__38137_38346);
var task_38348 = map__38137_38347__$1;
var fn_str_38349 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38137_38347__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38350 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38137_38347__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38351 = goog.getObjectByName(fn_str_38349,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38350)].join(''));

(fn_obj_38351.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38351.cljs$core$IFn$_invoke$arity$2(path,new_link_38341) : fn_obj_38351.call(null,path,new_link_38341));


var G__38352 = seq__38129_38342;
var G__38353 = chunk__38131_38343;
var G__38354 = count__38132_38344;
var G__38355 = (i__38133_38345 + (1));
seq__38129_38342 = G__38352;
chunk__38131_38343 = G__38353;
count__38132_38344 = G__38354;
i__38133_38345 = G__38355;
continue;
} else {
var temp__5823__auto___38356__$1 = cljs.core.seq(seq__38129_38342);
if(temp__5823__auto___38356__$1){
var seq__38129_38357__$1 = temp__5823__auto___38356__$1;
if(cljs.core.chunked_seq_QMARK_(seq__38129_38357__$1)){
var c__5525__auto___38358 = cljs.core.chunk_first(seq__38129_38357__$1);
var G__38359 = cljs.core.chunk_rest(seq__38129_38357__$1);
var G__38360 = c__5525__auto___38358;
var G__38361 = cljs.core.count(c__5525__auto___38358);
var G__38362 = (0);
seq__38129_38342 = G__38359;
chunk__38131_38343 = G__38360;
count__38132_38344 = G__38361;
i__38133_38345 = G__38362;
continue;
} else {
var map__38138_38363 = cljs.core.first(seq__38129_38357__$1);
var map__38138_38364__$1 = cljs.core.__destructure_map(map__38138_38363);
var task_38365 = map__38138_38364__$1;
var fn_str_38366 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38138_38364__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38367 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38138_38364__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38368 = goog.getObjectByName(fn_str_38366,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38367)].join(''));

(fn_obj_38368.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38368.cljs$core$IFn$_invoke$arity$2(path,new_link_38341) : fn_obj_38368.call(null,path,new_link_38341));


var G__38369 = cljs.core.next(seq__38129_38357__$1);
var G__38370 = null;
var G__38371 = (0);
var G__38372 = (0);
seq__38129_38342 = G__38369;
chunk__38131_38343 = G__38370;
count__38132_38344 = G__38371;
i__38133_38345 = G__38372;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_38339);
});})(seq__38085_38282,chunk__38089_38283,count__38090_38284,i__38091_38285,seq__37971,chunk__37973,count__37974,i__37975,new_link_38341,path_match_38340,node_38339,seq__38085_38333__$1,temp__5823__auto___38332,path,map__37970,map__37970__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_38340], 0));

goog.dom.insertSiblingAfter(new_link_38341,node_38339);


var G__38373 = cljs.core.next(seq__38085_38333__$1);
var G__38374 = null;
var G__38375 = (0);
var G__38376 = (0);
seq__38085_38282 = G__38373;
chunk__38089_38283 = G__38374;
count__38090_38284 = G__38375;
i__38091_38285 = G__38376;
continue;
} else {
var G__38377 = cljs.core.next(seq__38085_38333__$1);
var G__38378 = null;
var G__38379 = (0);
var G__38380 = (0);
seq__38085_38282 = G__38377;
chunk__38089_38283 = G__38378;
count__38090_38284 = G__38379;
i__38091_38285 = G__38380;
continue;
}
} else {
var G__38381 = cljs.core.next(seq__38085_38333__$1);
var G__38382 = null;
var G__38383 = (0);
var G__38384 = (0);
seq__38085_38282 = G__38381;
chunk__38089_38283 = G__38382;
count__38090_38284 = G__38383;
i__38091_38285 = G__38384;
continue;
}
}
} else {
}
}
break;
}


var G__38385 = seq__37971;
var G__38386 = chunk__37973;
var G__38387 = count__37974;
var G__38388 = (i__37975 + (1));
seq__37971 = G__38385;
chunk__37973 = G__38386;
count__37974 = G__38387;
i__37975 = G__38388;
continue;
} else {
var G__38389 = seq__37971;
var G__38390 = chunk__37973;
var G__38391 = count__37974;
var G__38392 = (i__37975 + (1));
seq__37971 = G__38389;
chunk__37973 = G__38390;
count__37974 = G__38391;
i__37975 = G__38392;
continue;
}
} else {
var temp__5823__auto__ = cljs.core.seq(seq__37971);
if(temp__5823__auto__){
var seq__37971__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__37971__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__37971__$1);
var G__38393 = cljs.core.chunk_rest(seq__37971__$1);
var G__38394 = c__5525__auto__;
var G__38395 = cljs.core.count(c__5525__auto__);
var G__38396 = (0);
seq__37971 = G__38393;
chunk__37973 = G__38394;
count__37974 = G__38395;
i__37975 = G__38396;
continue;
} else {
var path = cljs.core.first(seq__37971__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__38139_38397 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__38143_38398 = null;
var count__38144_38399 = (0);
var i__38145_38400 = (0);
while(true){
if((i__38145_38400 < count__38144_38399)){
var node_38401 = chunk__38143_38398.cljs$core$IIndexed$_nth$arity$2(null,i__38145_38400);
if(cljs.core.not(node_38401.shadow$old)){
var path_match_38402 = shadow.cljs.devtools.client.browser.match_paths(node_38401.getAttribute("href"),path);
if(cljs.core.truth_(path_match_38402)){
var new_link_38403 = (function (){var G__38171 = node_38401.cloneNode(true);
G__38171.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_38402),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__38171;
})();
(node_38401.shadow$old = true);

(new_link_38403.onload = ((function (seq__38139_38397,chunk__38143_38398,count__38144_38399,i__38145_38400,seq__37971,chunk__37973,count__37974,i__37975,new_link_38403,path_match_38402,node_38401,path,seq__37971__$1,temp__5823__auto__,map__37970,map__37970__$1,msg,updates,reload_info){
return (function (e){
var seq__38172_38404 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__38174_38405 = null;
var count__38175_38406 = (0);
var i__38176_38407 = (0);
while(true){
if((i__38176_38407 < count__38175_38406)){
var map__38180_38408 = chunk__38174_38405.cljs$core$IIndexed$_nth$arity$2(null,i__38176_38407);
var map__38180_38409__$1 = cljs.core.__destructure_map(map__38180_38408);
var task_38410 = map__38180_38409__$1;
var fn_str_38411 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38180_38409__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38412 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38180_38409__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38413 = goog.getObjectByName(fn_str_38411,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38412)].join(''));

(fn_obj_38413.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38413.cljs$core$IFn$_invoke$arity$2(path,new_link_38403) : fn_obj_38413.call(null,path,new_link_38403));


var G__38414 = seq__38172_38404;
var G__38415 = chunk__38174_38405;
var G__38416 = count__38175_38406;
var G__38417 = (i__38176_38407 + (1));
seq__38172_38404 = G__38414;
chunk__38174_38405 = G__38415;
count__38175_38406 = G__38416;
i__38176_38407 = G__38417;
continue;
} else {
var temp__5823__auto___38418__$1 = cljs.core.seq(seq__38172_38404);
if(temp__5823__auto___38418__$1){
var seq__38172_38419__$1 = temp__5823__auto___38418__$1;
if(cljs.core.chunked_seq_QMARK_(seq__38172_38419__$1)){
var c__5525__auto___38420 = cljs.core.chunk_first(seq__38172_38419__$1);
var G__38421 = cljs.core.chunk_rest(seq__38172_38419__$1);
var G__38422 = c__5525__auto___38420;
var G__38423 = cljs.core.count(c__5525__auto___38420);
var G__38424 = (0);
seq__38172_38404 = G__38421;
chunk__38174_38405 = G__38422;
count__38175_38406 = G__38423;
i__38176_38407 = G__38424;
continue;
} else {
var map__38181_38425 = cljs.core.first(seq__38172_38419__$1);
var map__38181_38426__$1 = cljs.core.__destructure_map(map__38181_38425);
var task_38427 = map__38181_38426__$1;
var fn_str_38428 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38181_38426__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38429 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38181_38426__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38430 = goog.getObjectByName(fn_str_38428,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38429)].join(''));

(fn_obj_38430.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38430.cljs$core$IFn$_invoke$arity$2(path,new_link_38403) : fn_obj_38430.call(null,path,new_link_38403));


var G__38431 = cljs.core.next(seq__38172_38419__$1);
var G__38432 = null;
var G__38433 = (0);
var G__38434 = (0);
seq__38172_38404 = G__38431;
chunk__38174_38405 = G__38432;
count__38175_38406 = G__38433;
i__38176_38407 = G__38434;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_38401);
});})(seq__38139_38397,chunk__38143_38398,count__38144_38399,i__38145_38400,seq__37971,chunk__37973,count__37974,i__37975,new_link_38403,path_match_38402,node_38401,path,seq__37971__$1,temp__5823__auto__,map__37970,map__37970__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_38402], 0));

goog.dom.insertSiblingAfter(new_link_38403,node_38401);


var G__38435 = seq__38139_38397;
var G__38436 = chunk__38143_38398;
var G__38437 = count__38144_38399;
var G__38438 = (i__38145_38400 + (1));
seq__38139_38397 = G__38435;
chunk__38143_38398 = G__38436;
count__38144_38399 = G__38437;
i__38145_38400 = G__38438;
continue;
} else {
var G__38439 = seq__38139_38397;
var G__38440 = chunk__38143_38398;
var G__38441 = count__38144_38399;
var G__38442 = (i__38145_38400 + (1));
seq__38139_38397 = G__38439;
chunk__38143_38398 = G__38440;
count__38144_38399 = G__38441;
i__38145_38400 = G__38442;
continue;
}
} else {
var G__38443 = seq__38139_38397;
var G__38444 = chunk__38143_38398;
var G__38445 = count__38144_38399;
var G__38446 = (i__38145_38400 + (1));
seq__38139_38397 = G__38443;
chunk__38143_38398 = G__38444;
count__38144_38399 = G__38445;
i__38145_38400 = G__38446;
continue;
}
} else {
var temp__5823__auto___38447__$1 = cljs.core.seq(seq__38139_38397);
if(temp__5823__auto___38447__$1){
var seq__38139_38448__$1 = temp__5823__auto___38447__$1;
if(cljs.core.chunked_seq_QMARK_(seq__38139_38448__$1)){
var c__5525__auto___38449 = cljs.core.chunk_first(seq__38139_38448__$1);
var G__38450 = cljs.core.chunk_rest(seq__38139_38448__$1);
var G__38451 = c__5525__auto___38449;
var G__38452 = cljs.core.count(c__5525__auto___38449);
var G__38453 = (0);
seq__38139_38397 = G__38450;
chunk__38143_38398 = G__38451;
count__38144_38399 = G__38452;
i__38145_38400 = G__38453;
continue;
} else {
var node_38454 = cljs.core.first(seq__38139_38448__$1);
if(cljs.core.not(node_38454.shadow$old)){
var path_match_38455 = shadow.cljs.devtools.client.browser.match_paths(node_38454.getAttribute("href"),path);
if(cljs.core.truth_(path_match_38455)){
var new_link_38456 = (function (){var G__38182 = node_38454.cloneNode(true);
G__38182.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_38455),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__38182;
})();
(node_38454.shadow$old = true);

(new_link_38456.onload = ((function (seq__38139_38397,chunk__38143_38398,count__38144_38399,i__38145_38400,seq__37971,chunk__37973,count__37974,i__37975,new_link_38456,path_match_38455,node_38454,seq__38139_38448__$1,temp__5823__auto___38447__$1,path,seq__37971__$1,temp__5823__auto__,map__37970,map__37970__$1,msg,updates,reload_info){
return (function (e){
var seq__38183_38457 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__38185_38458 = null;
var count__38186_38459 = (0);
var i__38187_38460 = (0);
while(true){
if((i__38187_38460 < count__38186_38459)){
var map__38191_38461 = chunk__38185_38458.cljs$core$IIndexed$_nth$arity$2(null,i__38187_38460);
var map__38191_38462__$1 = cljs.core.__destructure_map(map__38191_38461);
var task_38463 = map__38191_38462__$1;
var fn_str_38464 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38191_38462__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38465 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38191_38462__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38466 = goog.getObjectByName(fn_str_38464,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38465)].join(''));

(fn_obj_38466.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38466.cljs$core$IFn$_invoke$arity$2(path,new_link_38456) : fn_obj_38466.call(null,path,new_link_38456));


var G__38467 = seq__38183_38457;
var G__38468 = chunk__38185_38458;
var G__38469 = count__38186_38459;
var G__38470 = (i__38187_38460 + (1));
seq__38183_38457 = G__38467;
chunk__38185_38458 = G__38468;
count__38186_38459 = G__38469;
i__38187_38460 = G__38470;
continue;
} else {
var temp__5823__auto___38471__$2 = cljs.core.seq(seq__38183_38457);
if(temp__5823__auto___38471__$2){
var seq__38183_38472__$1 = temp__5823__auto___38471__$2;
if(cljs.core.chunked_seq_QMARK_(seq__38183_38472__$1)){
var c__5525__auto___38473 = cljs.core.chunk_first(seq__38183_38472__$1);
var G__38474 = cljs.core.chunk_rest(seq__38183_38472__$1);
var G__38475 = c__5525__auto___38473;
var G__38476 = cljs.core.count(c__5525__auto___38473);
var G__38477 = (0);
seq__38183_38457 = G__38474;
chunk__38185_38458 = G__38475;
count__38186_38459 = G__38476;
i__38187_38460 = G__38477;
continue;
} else {
var map__38192_38478 = cljs.core.first(seq__38183_38472__$1);
var map__38192_38479__$1 = cljs.core.__destructure_map(map__38192_38478);
var task_38480 = map__38192_38479__$1;
var fn_str_38481 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38192_38479__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_38482 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38192_38479__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_38483 = goog.getObjectByName(fn_str_38481,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_38482)].join(''));

(fn_obj_38483.cljs$core$IFn$_invoke$arity$2 ? fn_obj_38483.cljs$core$IFn$_invoke$arity$2(path,new_link_38456) : fn_obj_38483.call(null,path,new_link_38456));


var G__38484 = cljs.core.next(seq__38183_38472__$1);
var G__38485 = null;
var G__38486 = (0);
var G__38487 = (0);
seq__38183_38457 = G__38484;
chunk__38185_38458 = G__38485;
count__38186_38459 = G__38486;
i__38187_38460 = G__38487;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_38454);
});})(seq__38139_38397,chunk__38143_38398,count__38144_38399,i__38145_38400,seq__37971,chunk__37973,count__37974,i__37975,new_link_38456,path_match_38455,node_38454,seq__38139_38448__$1,temp__5823__auto___38447__$1,path,seq__37971__$1,temp__5823__auto__,map__37970,map__37970__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_38455], 0));

goog.dom.insertSiblingAfter(new_link_38456,node_38454);


var G__38488 = cljs.core.next(seq__38139_38448__$1);
var G__38489 = null;
var G__38490 = (0);
var G__38491 = (0);
seq__38139_38397 = G__38488;
chunk__38143_38398 = G__38489;
count__38144_38399 = G__38490;
i__38145_38400 = G__38491;
continue;
} else {
var G__38492 = cljs.core.next(seq__38139_38448__$1);
var G__38493 = null;
var G__38494 = (0);
var G__38495 = (0);
seq__38139_38397 = G__38492;
chunk__38143_38398 = G__38493;
count__38144_38399 = G__38494;
i__38145_38400 = G__38495;
continue;
}
} else {
var G__38496 = cljs.core.next(seq__38139_38448__$1);
var G__38497 = null;
var G__38498 = (0);
var G__38499 = (0);
seq__38139_38397 = G__38496;
chunk__38143_38398 = G__38497;
count__38144_38399 = G__38498;
i__38145_38400 = G__38499;
continue;
}
}
} else {
}
}
break;
}


var G__38500 = cljs.core.next(seq__37971__$1);
var G__38501 = null;
var G__38502 = (0);
var G__38503 = (0);
seq__37971 = G__38500;
chunk__37973 = G__38501;
count__37974 = G__38502;
i__37975 = G__38503;
continue;
} else {
var G__38504 = cljs.core.next(seq__37971__$1);
var G__38505 = null;
var G__38506 = (0);
var G__38507 = (0);
seq__37971 = G__38504;
chunk__37973 = G__38505;
count__37974 = G__38506;
i__37975 = G__38507;
continue;
}
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.global_eval = (function shadow$cljs$devtools$client$browser$global_eval(js){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("undefined",typeof(module))){
return eval(js);
} else {
return (0,eval)(js);;
}
});
shadow.cljs.devtools.client.browser.runtime_info = (((typeof SHADOW_CONFIG !== 'undefined'))?shadow.json.to_clj.cljs$core$IFn$_invoke$arity$1(SHADOW_CONFIG):null);
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),[(cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null)))))))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)," [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM),"]"].join(''),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$4 = (function (this$,code,success,fail){
var this$__$1 = this;
try{var G__38194 = shadow.cljs.devtools.client.browser.global_eval(code);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__38194) : success.call(null,G__38194));
}catch (e38193){var e = e38193;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$5 = (function (this$,ns,p__38195,success,fail){
var map__38196 = p__38195;
var map__38196__$1 = cljs.core.__destructure_map(map__38196);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38196__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
try{var G__38198 = shadow.cljs.devtools.client.browser.global_eval(js);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__38198) : success.call(null,G__38198));
}catch (e38197){var e = e38197;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__38199,done,error){
var map__38200 = p__38199;
var map__38200__$1 = cljs.core.__destructure_map(map__38200);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38200__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__38201,done,error){
var map__38202 = p__38201;
var map__38202__$1 = cljs.core.__destructure_map(map__38202);
var msg = map__38202__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38202__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38202__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38202__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__38203){
var map__38204 = p__38203;
var map__38204__$1 = cljs.core.__destructure_map(map__38204);
var src = map__38204__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38204__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5000__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5000__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__38205 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__38205) : done.call(null,G__38205));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__38206){
var map__38207 = p__38206;
var map__38207__$1 = cljs.core.__destructure_map(map__38207);
var msg__$1 = map__38207__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38207__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null,sources_to_load));
}catch (e38208){var ex = e38208;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null,ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__38209){
var map__38210 = p__38209;
var map__38210__$1 = cljs.core.__destructure_map(map__38210);
var env = map__38210__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38210__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg(["#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))," ready!"].join(''));
}),new cljs.core.Keyword(null,"on-disconnect","on-disconnect",-809021814),(function (e){
if(cljs.core.truth_(cljs.core.deref(shadow.cljs.devtools.client.browser.ws_was_welcome_ref))){
shadow.cljs.devtools.client.hud.connection_error("The Websocket connection was closed!");

return cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-reconnect","on-reconnect",1239988702),(function (e){
return shadow.cljs.devtools.client.hud.connection_error("Reconnecting ...");
}),new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"access-denied","access-denied",959449406),(function (msg){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);

return shadow.cljs.devtools.client.hud.connection_error(["Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."," Is the watch for this build running?"].join(''));
}),new cljs.core.Keyword(null,"cljs-asset-update","cljs-asset-update",1224093028),(function (msg){
return shadow.cljs.devtools.client.browser.handle_asset_update(msg);
}),new cljs.core.Keyword(null,"cljs-build-configure","cljs-build-configure",-2089891268),(function (msg){
return null;
}),new cljs.core.Keyword(null,"cljs-build-start","cljs-build-start",-725781241),(function (msg){
shadow.cljs.devtools.client.hud.hud_hide();

shadow.cljs.devtools.client.hud.load_start();

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-start","build-start",-959649480)));
}),new cljs.core.Keyword(null,"cljs-build-complete","cljs-build-complete",273626153),(function (msg){
var msg__$1 = shadow.cljs.devtools.client.env.add_warnings_to_info(msg);
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.hud.hud_warnings(msg__$1);

shadow.cljs.devtools.client.browser.handle_build_complete(runtime,msg__$1);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-complete","build-complete",-501868472)));
}),new cljs.core.Keyword(null,"cljs-build-failure","cljs-build-failure",1718154990),(function (msg){
shadow.cljs.devtools.client.hud.load_end();

shadow.cljs.devtools.client.hud.hud_error(msg);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-failure","build-failure",-2107487466)));
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__38211){
var map__38212 = p__38211;
var map__38212__$1 = cljs.core.__destructure_map(map__38212);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38212__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38212__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-disconnect","client-disconnect",640227957),event_op)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(client_id,shadow.cljs.devtools.client.env.worker_client_id)))){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was stopped!");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-connect","client-connect",-1113973888),event_op)){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was restarted. Reload required!");
} else {
return null;
}
}
})], null)], null));

return svc;
}),(function (p__38213){
var map__38214 = p__38213;
var map__38214__$1 = cljs.core.__destructure_map(map__38214);
var svc = map__38214__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__38214__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map
