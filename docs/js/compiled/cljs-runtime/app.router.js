goog.provide('app.router');
app.router.normalize_raw_path = (function app$router$normalize_raw_path(raw){
var s = clojure.string.trim((function (){var or__5002__auto__ = raw;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var s__$1 = ((clojure.string.starts_with_QMARK_(s,"#"))?cljs.core.subs.cljs$core$IFn$_invoke$arity$2(s,(1)):s);
var s__$2 = ((clojure.string.blank_QMARK_(s__$1))?"/":s__$1);
if(clojure.string.starts_with_QMARK_(s__$2,"/")){
return s__$2;
} else {
return ["/",s__$2].join('');
}
});
app.router.parse_query_string = (function app$router$parse_query_string(query_str){
if(clojure.string.blank_QMARK_(query_str)){
return cljs.core.PersistentArrayMap.EMPTY;
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,pair){
if(clojure.string.blank_QMARK_(pair)){
return acc;
} else {
var vec__20184 = clojure.string.split.cljs$core$IFn$_invoke$arity$3(pair,/=/,(2));
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20184,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20184,(1),null);
var decoded_k = decodeURIComponent(k);
var decoded_v = (((!((v == null))))?decodeURIComponent(v):"");
if(clojure.string.blank_QMARK_(decoded_k)){
return acc;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(decoded_k),decoded_v);
}
}
}),cljs.core.PersistentArrayMap.EMPTY,clojure.string.split.cljs$core$IFn$_invoke$arity$2(query_str,/&/));
}
});
app.router.format_query_string = (function app$router$format_query_string(query_map){
var pairs = cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__20190){
var vec__20191 = p__20190;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20191,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20191,(1),null);
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(cljs.core.name(k))),"=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))].join('');
}),cljs.core.sort_by.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.name,cljs.core.first),cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__20196){
var vec__20198 = p__20196;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20198,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20198,(1),null);
return (((v == null)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("",v)));
}),query_map)));
if(cljs.core.seq(pairs)){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",pairs);
} else {
return null;
}
});
app.router.parse_url = (function app$router$parse_url(raw){
var normalized = app.router.normalize_raw_path(raw);
var vec__20203 = clojure.string.split.cljs$core$IFn$_invoke$arity$3(normalized,/#/,(2));
var path_and_query = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20203,(0),null);
var hash_anchor = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20203,(1),null);
var vec__20206 = clojure.string.split.cljs$core$IFn$_invoke$arity$3(path_and_query,/\?/,(2));
var path_part = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20206,(0),null);
var query_part = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20206,(1),null);
var trimmed_path = (((((cljs.core.count(path_part) > (1))) && (clojure.string.ends_with_QMARK_(path_part,"/"))))?cljs.core.subs.cljs$core$IFn$_invoke$arity$3(path_part,(0),(cljs.core.count(path_part) - (1))):path_part);
var segments = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(trimmed_path,"/"))?cljs.core.PersistentVector.EMPTY:cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(clojure.string.blank_QMARK_,clojure.string.split.cljs$core$IFn$_invoke$arity$2(trimmed_path,/\//))));
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"raw","raw",1604651272),normalized,new cljs.core.Keyword(null,"path","path",-188191168),trimmed_path,new cljs.core.Keyword(null,"segments","segments",1937535949),segments,new cljs.core.Keyword(null,"query","query",-1288509510),app.router.parse_query_string(query_part),new cljs.core.Keyword(null,"anchor","anchor",1549638489),((clojure.string.blank_QMARK_(hash_anchor))?null:hash_anchor)], null);
});
app.router.build_url = (function app$router$build_url(var_args){
var G__20214 = arguments.length;
switch (G__20214) {
case 1:
return app.router.build_url.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.router.build_url.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return app.router.build_url.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.router.build_url.cljs$core$IFn$_invoke$arity$1 = (function (path){
return app.router.build_url.cljs$core$IFn$_invoke$arity$3(path,null,null);
}));

(app.router.build_url.cljs$core$IFn$_invoke$arity$2 = (function (path,query){
return app.router.build_url.cljs$core$IFn$_invoke$arity$3(path,query,null);
}));

(app.router.build_url.cljs$core$IFn$_invoke$arity$3 = (function (path,query,anchor){
var base = app.router.normalize_raw_path(path);
var qs = app.router.format_query_string(query);
return [base,(cljs.core.truth_(qs)?["?",qs].join(''):null),((clojure.string.blank_QMARK_(anchor))?null:["#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(anchor)].join(''))].join('');
}));

(app.router.build_url.cljs$lang$maxFixedArity = 3);

app.router.href = (function app$router$href(var_args){
var G__20223 = arguments.length;
switch (G__20223) {
case 1:
return app.router.href.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.router.href.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return app.router.href.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.router.href.cljs$core$IFn$_invoke$arity$1 = (function (path){
return app.router.href.cljs$core$IFn$_invoke$arity$3(path,null,null);
}));

(app.router.href.cljs$core$IFn$_invoke$arity$2 = (function (path,query){
return app.router.href.cljs$core$IFn$_invoke$arity$3(path,query,null);
}));

(app.router.href.cljs$core$IFn$_invoke$arity$3 = (function (path,query,anchor){
var url = app.router.build_url.cljs$core$IFn$_invoke$arity$3(path,query,anchor);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(app.config.routing_mode,new cljs.core.Keyword(null,"hash","hash",-13781596))){
return ["#",url].join('');
} else {
return url;
}
}));

(app.router.href.cljs$lang$maxFixedArity = 3);

app.router.valid_lang_QMARK_ = (function app$router$valid_lang_QMARK_(seg){
return cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["ru",null,"kk",null], null), null),seg);
});
app.router.parse_positive_int = (function app$router$parse_positive_int(s){
if(cljs.core.truth_((function (){var and__5000__auto__ = typeof s === 'string';
if(and__5000__auto__){
return cljs.core.re_matches(/^\d+$/,s);
} else {
return and__5000__auto__;
}
})())){
var n = parseInt(s,(10));
if((n > (0))){
return n;
} else {
return null;
}
} else {
return null;
}
});
app.router.valid_doc_types = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, ["privacy",null,"offer",null,"rules",null], null), null);
app.router.match_route = (function app$router$match_route(raw_url){
var map__20232 = app.router.parse_url(raw_url);
var map__20232__$1 = cljs.core.__destructure_map(map__20232);
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20232__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var segments = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20232__$1,new cljs.core.Keyword(null,"segments","segments",1937535949));
var query = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20232__$1,new cljs.core.Keyword(null,"query","query",-1288509510));
var anchor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20232__$1,new cljs.core.Keyword(null,"anchor","anchor",1549638489));
var n = cljs.core.count(segments);
var vec__20233 = segments;
var s0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20233,(0),null);
var s1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20233,(1),null);
var s2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20233,(2),null);
var s3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20233,(3),null);
var base = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"path","path",-188191168),path,new cljs.core.Keyword(null,"query","query",-1288509510),query,new cljs.core.Keyword(null,"anchor","anchor",1549638489),anchor,new cljs.core.Keyword(null,"params","params",710516235),cljs.core.PersistentArrayMap.EMPTY], null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,cljs.core.PersistentVector.EMPTY)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"root","root",-448657453),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"guest","guest",692663006),new cljs.core.Keyword(null,"redirect-to","redirect-to",-1381988340),"/ru/astana"], 0));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n,(2))) && (((app.router.valid_lang_QMARK_(s0)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s1,"astana")))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("guest","catalog","guest/catalog",-336111898),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"guest","guest",692663006),new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"lang","lang",-1819677104),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(s0),new cljs.core.Keyword(null,"city","city",-393302614),"astana"], null)], 0));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n,(2))) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s0,"ad")) && ((!((app.router.parse_positive_int(s1) == null)))))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("guest","ad-detail","guest/ad-detail",-872425545),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"guest","guest",692663006),new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),app.router.parse_positive_int(s1)], null)], 0));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n,(3))) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s0,"ad")) && ((((!((app.router.parse_positive_int(s1) == null)))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s2,"report")))))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("guest","ad-report","guest/ad-report",14834745),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"guest","guest",692663006),new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),app.router.parse_positive_int(s1)], null)], 0));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n,(2))) && (((app.router.valid_lang_QMARK_(s0)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s1,"faq")))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("guest","faq","guest/faq",1357486493),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"guest","guest",692663006),new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"lang","lang",-1819677104),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(s0)], null)], 0));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n,(3))) && (((app.router.valid_lang_QMARK_(s0)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s1,"docs")) && (cljs.core.contains_QMARK_(app.router.valid_doc_types,s2)))))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("guest","legal-doc","guest/legal-doc",-219381672),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"guest","guest",692663006),new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"lang","lang",-1819677104),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(s0),new cljs.core.Keyword(null,"doc-type","doc-type",1137629668),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(s2)], null)], 0));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["login"], null))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("therapist","login","therapist/login",1036041697),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"public","public",1566243851)], 0));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["register"], null))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("therapist","register","therapist/register",-874021254),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"public","public",1566243851)], 0));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["recover"], null))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("therapist","recover","therapist/recover",567059613),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"public","public",1566243851)], 0));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cabinet"], null))) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cabinet","ads"], null))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("therapist","ads","therapist/ads",-1165577950),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"therapist","therapist",-1726100744)], 0));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cabinet","ads","new"], null))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("therapist","ad-new","therapist/ad-new",-1338064994),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"therapist","therapist",-1726100744)], 0));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n,(3))) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s0,"cabinet")) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s1,"ads")) && ((!((app.router.parse_positive_int(s2) == null)))))))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("therapist","ad-detail","therapist/ad-detail",-964397803),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),app.router.parse_positive_int(s2)], null)], 0));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n,(4))) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s0,"cabinet")) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s1,"ads")) && ((((!((app.router.parse_positive_int(s2) == null)))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s3,"edit")))))))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("therapist","ad-edit","therapist/ad-edit",-1214535865),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),app.router.parse_positive_int(s2)], null)], 0));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n,(4))) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s0,"cabinet")) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s1,"ads")) && ((((!((app.router.parse_positive_int(s2) == null)))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s3,"pay")))))))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("therapist","ad-pay","therapist/ad-pay",-1883981402),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),app.router.parse_positive_int(s2)], null)], 0));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cabinet","wallet"], null))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("therapist","wallet","therapist/wallet",1294353339),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"therapist","therapist",-1726100744)], 0));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cabinet","notifications"], null))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("therapist","notifications","therapist/notifications",1877140215),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"therapist","therapist",-1726100744)], 0));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["cabinet","settings"], null))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("therapist","settings","therapist/settings",1143655277),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"therapist","therapist",-1726100744),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"therapist","therapist",-1726100744)], 0));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["staff","login"], null))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("staff","login","staff/login",14538895),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"public","public",1566243851)], 0));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, ["staff"], null))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("staff","home","staff/home",-251987229),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"staff","staff",-921597568)], 0));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["staff","moderation"], null))) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["staff","moderation","queue"], null))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("staff","moderation-queue","staff/moderation-queue",1163877527),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"required-role","required-role",2094754254),new cljs.core.Keyword(null,"moderator","moderator",2064262666)], 0));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n,(4))) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s0,"staff")) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s1,"moderation")) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s2,"ads")) && ((!((app.router.parse_positive_int(s3) == null)))))))))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("staff","moderation-ad","staff/moderation-ad",-622979193),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"required-role","required-role",2094754254),new cljs.core.Keyword(null,"moderator","moderator",2064262666),new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),app.router.parse_positive_int(s3)], null)], 0));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["staff","moderation","search"], null))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("staff","moderation-search","staff/moderation-search",-49279066),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"required-role","required-role",2094754254),new cljs.core.Keyword(null,"moderator","moderator",2064262666)], 0));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["staff","admin"], null))) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["staff","admin","search"], null))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("staff","admin-search","staff/admin-search",2038969437),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"required-role","required-role",2094754254),new cljs.core.Keyword(null,"admin","admin",-1239101627)], 0));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(n,(4))) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s0,"staff")) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s1,"admin")) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s2,"accounts")) && ((!((app.router.parse_positive_int(s3) == null)))))))))))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("staff","admin-account","staff/admin-account",-1435245449),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"required-role","required-role",2094754254),new cljs.core.Keyword(null,"admin","admin",-1239101627),new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),app.router.parse_positive_int(s3)], null)], 0));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["staff","admin","payments"], null))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("staff","admin-payments","staff/admin-payments",1204600371),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"required-role","required-role",2094754254),new cljs.core.Keyword(null,"admin","admin",-1239101627)], 0));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(segments,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, ["staff","admin","tariffs"], null))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword("staff","admin-tariffs","staff/admin-tariffs",-285975735),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"auth","auth",1389754926),new cljs.core.Keyword(null,"staff","staff",-921597568),new cljs.core.Keyword(null,"required-role","required-role",2094754254),new cljs.core.Keyword(null,"admin","admin",-1239101627)], 0));
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(base,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"not-found","not-found",-629079980),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"zone","zone",2068674983),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s0,"staff"))?new cljs.core.Keyword(null,"staff","staff",-921597568):new cljs.core.Keyword(null,"guest","guest",692663006)),new cljs.core.Keyword(null,"error","error",-978969032),app.errors.navigation_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"route-not-found","route-not-found",-1441866484),"\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"path","path",-188191168),path], null))], 0));

}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
/**
 * Pure route resolution applying redirects and role-based access guards.
 */
app.router.resolve_route = (function app$router$resolve_route(raw_url,p__20257){
var map__20258 = p__20257;
var map__20258__$1 = cljs.core.__destructure_map(map__20258);
var therapist_session = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20258__$1,new cljs.core.Keyword(null,"therapist-session","therapist-session",1703547322));
var staff_session = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20258__$1,new cljs.core.Keyword(null,"staff-session","staff-session",-407310950));
var matched = app.router.match_route(raw_url);
if(cljs.core.truth_(new cljs.core.Keyword(null,"redirect-to","redirect-to",-1381988340).cljs$core$IFn$_invoke$arity$1(matched))){
var target = app.router.match_route(new cljs.core.Keyword(null,"redirect-to","redirect-to",-1381988340).cljs$core$IFn$_invoke$arity$1(matched));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(target,new cljs.core.Keyword(null,"redirected-from","redirected-from",114610492),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(matched));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"auth","auth",1389754926).cljs$core$IFn$_invoke$arity$1(matched),new cljs.core.Keyword(null,"therapist","therapist",-1726100744))) && ((new cljs.core.Keyword(null,"account-id","account-id",-860833743).cljs$core$IFn$_invoke$arity$1(therapist_session) == null)))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(app.router.match_route(app.router.build_url.cljs$core$IFn$_invoke$arity$2("/login",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"redirect","redirect",-1975673286),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(matched)], null))),new cljs.core.Keyword(null,"guard-redirect?","guard-redirect?",870649142),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"redirected-from","redirected-from",114610492),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(matched)], 0));
} else {
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"auth","auth",1389754926).cljs$core$IFn$_invoke$arity$1(matched),new cljs.core.Keyword(null,"staff","staff",-921597568))) && ((new cljs.core.Keyword(null,"staff-id","staff-id",720613785).cljs$core$IFn$_invoke$arity$1(staff_session) == null)))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(app.router.match_route(app.router.build_url.cljs$core$IFn$_invoke$arity$2("/staff/login",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"redirect","redirect",-1975673286),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(matched)], null))),new cljs.core.Keyword(null,"guard-redirect?","guard-redirect?",870649142),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"redirected-from","redirected-from",114610492),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(matched)], 0));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(matched),new cljs.core.Keyword("staff","home","staff/home",-251987229))){
var roles = cljs.core.set(new cljs.core.Keyword(null,"roles","roles",143379530).cljs$core$IFn$_invoke$arity$1(staff_session));
var target_path = ((cljs.core.contains_QMARK_(roles,new cljs.core.Keyword(null,"moderator","moderator",2064262666)))?"/staff/moderation/queue":((cljs.core.contains_QMARK_(roles,new cljs.core.Keyword(null,"admin","admin",-1239101627)))?"/staff/admin/search":"/staff/login"
));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(app.router.match_route(target_path),new cljs.core.Keyword(null,"redirected-from","redirected-from",114610492),new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(matched));
} else {
if(cljs.core.truth_((function (){var and__5000__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"auth","auth",1389754926).cljs$core$IFn$_invoke$arity$1(matched),new cljs.core.Keyword(null,"staff","staff",-921597568));
if(and__5000__auto__){
var and__5000__auto____$1 = new cljs.core.Keyword(null,"required-role","required-role",2094754254).cljs$core$IFn$_invoke$arity$1(matched);
if(cljs.core.truth_(and__5000__auto____$1)){
return (!(cljs.core.contains_QMARK_(cljs.core.set(new cljs.core.Keyword(null,"roles","roles",143379530).cljs$core$IFn$_invoke$arity$1(staff_session)),new cljs.core.Keyword(null,"required-role","required-role",2094754254).cljs$core$IFn$_invoke$arity$1(matched))));
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(matched,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"forbidden","forbidden",-1979448146),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"error","error",-978969032),app.errors.authz_error.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"missing-role","missing-role",79141729),"\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u043F\u0440\u0430\u0432 \u0434\u043B\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A \u044D\u0442\u043E\u043C\u0443 \u0440\u0430\u0437\u0434\u0435\u043B\u0443",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"required-role","required-role",2094754254),new cljs.core.Keyword(null,"required-role","required-role",2094754254).cljs$core$IFn$_invoke$arity$1(matched),new cljs.core.Keyword(null,"roles","roles",143379530),new cljs.core.Keyword(null,"roles","roles",143379530).cljs$core$IFn$_invoke$arity$1(staff_session)], null))], 0));
} else {
return matched;

}
}
}
}
}
});
if((typeof app !== 'undefined') && (typeof app.router !== 'undefined') && (typeof app.router.listener_ref !== 'undefined')){
} else {
app.router.listener_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
app.router.browser_env_QMARK_ = (function app$router$browser_env_QMARK_(){
return (((typeof window !== 'undefined')) && ((typeof window !== 'undefined') && (typeof window.location !== 'undefined')));
});
app.router.current_browser_url = (function app$router$current_browser_url(){
if(app.router.browser_env_QMARK_()){
var h = window.location.hash;
var p = window.location.pathname;
var s = window.location.search;
if((!(clojure.string.blank_QMARK_(h)))){
return h;
} else {
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(p),cljs.core.str.cljs$core$IFn$_invoke$arity$1(s)].join('');
}
} else {
return null;
}
});
app.router.apply_route_BANG_ = (function app$router$apply_route_BANG_(raw_url){
var resolved = app.router.resolve_route(raw_url,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"therapist-session","therapist-session",1703547322),app.state.therapist_session(),new cljs.core.Keyword(null,"staff-session","staff-session",-407310950),app.state.staff_session()], null));
var temp__5823__auto___20296 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(resolved,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"lang","lang",-1819677104)], null));
if(cljs.core.truth_(temp__5823__auto___20296)){
var lang_20297 = temp__5823__auto___20296;
app.state.set_language_BANG_(lang_20297);
} else {
}

app.state.set_route_BANG_(resolved);

return resolved;
});
app.router.navigate_BANG_ = (function app$router$navigate_BANG_(var_args){
var G__20265 = arguments.length;
switch (G__20265) {
case 1:
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (path){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$3(path,null,null);
}));

(app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (path,query){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$3(path,query,null);
}));

(app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (path,query,anchor){
var url = app.router.build_url.cljs$core$IFn$_invoke$arity$3(path,query,anchor);
var resolved = app.router.apply_route_BANG_(url);
if(app.router.browser_env_QMARK_()){
var target_url_20303 = app.router.build_url.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(resolved),new cljs.core.Keyword(null,"query","query",-1288509510).cljs$core$IFn$_invoke$arity$1(resolved),new cljs.core.Keyword(null,"anchor","anchor",1549638489).cljs$core$IFn$_invoke$arity$1(resolved));
(window.location.hash = ["#",target_url_20303].join(''));
} else {
}

return resolved;
}));

(app.router.navigate_BANG_.cljs$lang$maxFixedArity = 3);

app.router.start_BANG_ = (function app$router$start_BANG_(){
if(app.router.browser_env_QMARK_()){
var temp__5823__auto___20304 = cljs.core.deref(app.router.listener_ref);
if(cljs.core.truth_(temp__5823__auto___20304)){
var prev_20305 = temp__5823__auto___20304;
window.removeEventListener("hashchange",prev_20305);
} else {
}

var handler = (function (_event){
return app.router.apply_route_BANG_(app.router.current_browser_url());
});
cljs.core.reset_BANG_(app.router.listener_ref,handler);

window.addEventListener("hashchange",handler);

return app.router.apply_route_BANG_(app.router.current_browser_url());
} else {
return null;
}
});
app.router.stop_BANG_ = (function app$router$stop_BANG_(){
if(cljs.core.truth_((function (){var and__5000__auto__ = app.router.browser_env_QMARK_();
if(and__5000__auto__){
return cljs.core.deref(app.router.listener_ref);
} else {
return and__5000__auto__;
}
})())){
window.removeEventListener("hashchange",cljs.core.deref(app.router.listener_ref));

return cljs.core.reset_BANG_(app.router.listener_ref,null);
} else {
return null;
}
});

//# sourceMappingURL=app.router.js.map
