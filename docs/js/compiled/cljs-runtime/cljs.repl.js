goog.provide('cljs.repl');
cljs.repl.print_doc = (function cljs$repl$print_doc(p__34638){
var map__34640 = p__34638;
var map__34640__$1 = cljs.core.__destructure_map(map__34640);
var m = map__34640__$1;
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34640__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var nm = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34640__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["-------------------------"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return [(function (){var temp__5823__auto__ = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(temp__5823__auto__)){
var ns = temp__5823__auto__;
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns),"/"].join('');
} else {
return null;
}
})(),cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('');
}
})()], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Protocol"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m))){
var seq__34651_35111 = cljs.core.seq(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m));
var chunk__34652_35112 = null;
var count__34653_35113 = (0);
var i__34654_35114 = (0);
while(true){
if((i__34654_35114 < count__34653_35113)){
var f_35116 = chunk__34652_35112.cljs$core$IIndexed$_nth$arity$2(null,i__34654_35114);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_35116], 0));


var G__35117 = seq__34651_35111;
var G__35118 = chunk__34652_35112;
var G__35119 = count__34653_35113;
var G__35120 = (i__34654_35114 + (1));
seq__34651_35111 = G__35117;
chunk__34652_35112 = G__35118;
count__34653_35113 = G__35119;
i__34654_35114 = G__35120;
continue;
} else {
var temp__5823__auto___35127 = cljs.core.seq(seq__34651_35111);
if(temp__5823__auto___35127){
var seq__34651_35128__$1 = temp__5823__auto___35127;
if(cljs.core.chunked_seq_QMARK_(seq__34651_35128__$1)){
var c__5525__auto___35129 = cljs.core.chunk_first(seq__34651_35128__$1);
var G__35130 = cljs.core.chunk_rest(seq__34651_35128__$1);
var G__35131 = c__5525__auto___35129;
var G__35132 = cljs.core.count(c__5525__auto___35129);
var G__35133 = (0);
seq__34651_35111 = G__35130;
chunk__34652_35112 = G__35131;
count__34653_35113 = G__35132;
i__34654_35114 = G__35133;
continue;
} else {
var f_35135 = cljs.core.first(seq__34651_35128__$1);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_35135], 0));


var G__35136 = cljs.core.next(seq__34651_35128__$1);
var G__35137 = null;
var G__35138 = (0);
var G__35139 = (0);
seq__34651_35111 = G__35136;
chunk__34652_35112 = G__35137;
count__34653_35113 = G__35138;
i__34654_35114 = G__35139;
continue;
}
} else {
}
}
break;
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m))){
var arglists_35141 = new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m);
}
})())){
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([arglists_35141], 0));
} else {
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),cljs.core.first(arglists_35141)))?cljs.core.second(arglists_35141):arglists_35141)], 0));
}
} else {
}
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"special-form","special-form",-1326536374).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Special Form"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.contains_QMARK_(m,new cljs.core.Keyword(null,"url","url",276297046))){
if(cljs.core.truth_(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
} else {
return null;
}
} else {
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/special_forms#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Macro"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["REPL Special Function"], 0));
} else {
}

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
var seq__34685_35153 = cljs.core.seq(new cljs.core.Keyword(null,"methods","methods",453930866).cljs$core$IFn$_invoke$arity$1(m));
var chunk__34686_35154 = null;
var count__34687_35155 = (0);
var i__34688_35156 = (0);
while(true){
if((i__34688_35156 < count__34687_35155)){
var vec__34711_35158 = chunk__34686_35154.cljs$core$IIndexed$_nth$arity$2(null,i__34688_35156);
var name_35159 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34711_35158,(0),null);
var map__34714_35160 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34711_35158,(1),null);
var map__34714_35161__$1 = cljs.core.__destructure_map(map__34714_35160);
var doc_35162 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34714_35161__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_35164 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34714_35161__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_35159], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_35164], 0));

if(cljs.core.truth_(doc_35162)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_35162], 0));
} else {
}


var G__35167 = seq__34685_35153;
var G__35168 = chunk__34686_35154;
var G__35169 = count__34687_35155;
var G__35170 = (i__34688_35156 + (1));
seq__34685_35153 = G__35167;
chunk__34686_35154 = G__35168;
count__34687_35155 = G__35169;
i__34688_35156 = G__35170;
continue;
} else {
var temp__5823__auto___35171 = cljs.core.seq(seq__34685_35153);
if(temp__5823__auto___35171){
var seq__34685_35173__$1 = temp__5823__auto___35171;
if(cljs.core.chunked_seq_QMARK_(seq__34685_35173__$1)){
var c__5525__auto___35174 = cljs.core.chunk_first(seq__34685_35173__$1);
var G__35175 = cljs.core.chunk_rest(seq__34685_35173__$1);
var G__35176 = c__5525__auto___35174;
var G__35177 = cljs.core.count(c__5525__auto___35174);
var G__35178 = (0);
seq__34685_35153 = G__35175;
chunk__34686_35154 = G__35176;
count__34687_35155 = G__35177;
i__34688_35156 = G__35178;
continue;
} else {
var vec__34716_35179 = cljs.core.first(seq__34685_35173__$1);
var name_35180 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34716_35179,(0),null);
var map__34719_35181 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34716_35179,(1),null);
var map__34719_35182__$1 = cljs.core.__destructure_map(map__34719_35181);
var doc_35183 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34719_35182__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_35184 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34719_35182__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_35180], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_35184], 0));

if(cljs.core.truth_(doc_35183)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_35183], 0));
} else {
}


var G__35188 = cljs.core.next(seq__34685_35173__$1);
var G__35189 = null;
var G__35190 = (0);
var G__35191 = (0);
seq__34685_35153 = G__35188;
chunk__34686_35154 = G__35189;
count__34687_35155 = G__35190;
i__34688_35156 = G__35191;
continue;
}
} else {
}
}
break;
}
} else {
}

if(cljs.core.truth_(n)){
var temp__5823__auto__ = cljs.spec.alpha.get_spec(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ns_name(n)),cljs.core.name(nm)));
if(cljs.core.truth_(temp__5823__auto__)){
var fnspec = temp__5823__auto__;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));

var seq__34726 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"ret","ret",-468222814),new cljs.core.Keyword(null,"fn","fn",-1175266204)], null));
var chunk__34727 = null;
var count__34728 = (0);
var i__34729 = (0);
while(true){
if((i__34729 < count__34728)){
var role = chunk__34727.cljs$core$IIndexed$_nth$arity$2(null,i__34729);
var temp__5823__auto___35195__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5823__auto___35195__$1)){
var spec_35196 = temp__5823__auto___35195__$1;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_35196)], 0));
} else {
}


var G__35200 = seq__34726;
var G__35201 = chunk__34727;
var G__35202 = count__34728;
var G__35203 = (i__34729 + (1));
seq__34726 = G__35200;
chunk__34727 = G__35201;
count__34728 = G__35202;
i__34729 = G__35203;
continue;
} else {
var temp__5823__auto____$1 = cljs.core.seq(seq__34726);
if(temp__5823__auto____$1){
var seq__34726__$1 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(seq__34726__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__34726__$1);
var G__35204 = cljs.core.chunk_rest(seq__34726__$1);
var G__35205 = c__5525__auto__;
var G__35206 = cljs.core.count(c__5525__auto__);
var G__35207 = (0);
seq__34726 = G__35204;
chunk__34727 = G__35205;
count__34728 = G__35206;
i__34729 = G__35207;
continue;
} else {
var role = cljs.core.first(seq__34726__$1);
var temp__5823__auto___35210__$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5823__auto___35210__$2)){
var spec_35212 = temp__5823__auto___35210__$2;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_35212)], 0));
} else {
}


var G__35213 = cljs.core.next(seq__34726__$1);
var G__35214 = null;
var G__35215 = (0);
var G__35216 = (0);
seq__34726 = G__35213;
chunk__34727 = G__35214;
count__34728 = G__35215;
i__34729 = G__35216;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Constructs a data representation for a Error with keys:
 *  :cause - root cause message
 *  :phase - error phase
 *  :via - cause chain, with cause keys:
 *           :type - exception class symbol
 *           :message - exception message
 *           :data - ex-data
 *           :at - top stack element
 *  :trace - root cause stack elements
 */
cljs.repl.Error__GT_map = (function cljs$repl$Error__GT_map(o){
return cljs.core.Throwable__GT_map(o);
});
/**
 * Returns an analysis of the phase, error, cause, and location of an error that occurred
 *   based on Throwable data, as returned by Throwable->map. All attributes other than phase
 *   are optional:
 *  :clojure.error/phase - keyword phase indicator, one of:
 *    :read-source :compile-syntax-check :compilation :macro-syntax-check :macroexpansion
 *    :execution :read-eval-result :print-eval-result
 *  :clojure.error/source - file name (no path)
 *  :clojure.error/line - integer line number
 *  :clojure.error/column - integer column number
 *  :clojure.error/symbol - symbol being expanded/compiled/invoked
 *  :clojure.error/class - cause exception class symbol
 *  :clojure.error/cause - cause exception message
 *  :clojure.error/spec - explain-data for spec error
 */
cljs.repl.ex_triage = (function cljs$repl$ex_triage(datafied_throwable){
var map__34847 = datafied_throwable;
var map__34847__$1 = cljs.core.__destructure_map(map__34847);
var via = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34847__$1,new cljs.core.Keyword(null,"via","via",-1904457336));
var trace = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34847__$1,new cljs.core.Keyword(null,"trace","trace",-1082747415));
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__34847__$1,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"execution","execution",253283524));
var map__34851 = cljs.core.last(via);
var map__34851__$1 = cljs.core.__destructure_map(map__34851);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34851__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34851__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34851__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var map__34854 = data;
var map__34854__$1 = cljs.core.__destructure_map(map__34854);
var problems = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34854__$1,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814));
var fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34854__$1,new cljs.core.Keyword("cljs.spec.alpha","fn","cljs.spec.alpha/fn",408600443));
var caller = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34854__$1,new cljs.core.Keyword("cljs.spec.test.alpha","caller","cljs.spec.test.alpha/caller",-398302390));
var map__34855 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.first(via));
var map__34855__$1 = cljs.core.__destructure_map(map__34855);
var top_data = map__34855__$1;
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34855__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__34906 = phase;
var G__34906__$1 = (((G__34906 instanceof cljs.core.Keyword))?G__34906.fqn:null);
switch (G__34906__$1) {
case "read-source":
var map__34919 = data;
var map__34919__$1 = cljs.core.__destructure_map(map__34919);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34919__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34919__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var G__34921 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.second(via)),top_data], 0));
var G__34921__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34921,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__34921);
var G__34921__$2 = (cljs.core.truth_((function (){var fexpr__34926 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__34926.cljs$core$IFn$_invoke$arity$1 ? fexpr__34926.cljs$core$IFn$_invoke$arity$1(source) : fexpr__34926.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__34921__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__34921__$1);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34921__$2,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__34921__$2;
}

break;
case "compile-syntax-check":
case "compilation":
case "macro-syntax-check":
case "macroexpansion":
var G__34930 = top_data;
var G__34930__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34930,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__34930);
var G__34930__$2 = (cljs.core.truth_((function (){var fexpr__34932 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__34932.cljs$core$IFn$_invoke$arity$1 ? fexpr__34932.cljs$core$IFn$_invoke$arity$1(source) : fexpr__34932.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__34930__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__34930__$1);
var G__34930__$3 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34930__$2,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__34930__$2);
var G__34930__$4 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34930__$3,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__34930__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34930__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__34930__$4;
}

break;
case "read-eval-result":
case "print-eval-result":
var vec__34935 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34935,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34935,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34935,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34935,(3),null);
var G__34941 = top_data;
var G__34941__$1 = (cljs.core.truth_(line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34941,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),line):G__34941);
var G__34941__$2 = (cljs.core.truth_(file)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34941__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file):G__34941__$1);
var G__34941__$3 = (cljs.core.truth_((function (){var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34941__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null))):G__34941__$2);
var G__34941__$4 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34941__$3,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__34941__$3);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34941__$4,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__34941__$4;
}

break;
case "execution":
var vec__34943 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34943,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34943,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34943,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34943,(3),null);
var file__$1 = cljs.core.first(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__34828_SHARP_){
var or__5002__auto__ = (p1__34828_SHARP_ == null);
if(or__5002__auto__){
return or__5002__auto__;
} else {
var fexpr__34953 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__34953.cljs$core$IFn$_invoke$arity$1 ? fexpr__34953.cljs$core$IFn$_invoke$arity$1(p1__34828_SHARP_) : fexpr__34953.call(null,p1__34828_SHARP_));
}
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(caller),file], null)));
var err_line = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(caller);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return line;
}
})();
var G__34967 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type], null);
var G__34967__$1 = (cljs.core.truth_(err_line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34967,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),err_line):G__34967);
var G__34967__$2 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34967__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__34967__$1);
var G__34967__$3 = (cljs.core.truth_((function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34967__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null));
}
})()):G__34967__$2);
var G__34967__$4 = (cljs.core.truth_(file__$1)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34967__$3,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file__$1):G__34967__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__34967__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__34967__$4;
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__34906__$1)].join('')));

}
})(),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),phase);
});
/**
 * Returns a string from exception data, as produced by ex-triage.
 *   The first line summarizes the exception phase and location.
 *   The subsequent lines describe the cause.
 */
cljs.repl.ex_str = (function cljs$repl$ex_str(p__35017){
var map__35018 = p__35017;
var map__35018__$1 = cljs.core.__destructure_map(map__35018);
var triage_data = map__35018__$1;
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35018__$1,new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35018__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35018__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35018__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var symbol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35018__$1,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35018__$1,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890));
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35018__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742));
var spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35018__$1,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595));
var loc = [cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = source;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "<cljs repl>";
}
})()),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = line;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (1);
}
})()),(cljs.core.truth_(column)?[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column)].join(''):"")].join('');
var class_name = cljs.core.name((function (){var or__5002__auto__ = class$;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var simple_class = class_name;
var cause_type = ((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["RuntimeException",null,"Exception",null], null), null),simple_class))?"":[" (",simple_class,")"].join(''));
var format = goog.string.format;
var G__35035 = phase;
var G__35035__$1 = (((G__35035 instanceof cljs.core.Keyword))?G__35035.fqn:null);
switch (G__35035__$1) {
case "read-source":
return (format.cljs$core$IFn$_invoke$arity$3 ? format.cljs$core$IFn$_invoke$arity$3("Syntax error reading source at (%s).\n%s\n",loc,cause) : format.call(null,"Syntax error reading source at (%s).\n%s\n",loc,cause));

break;
case "macro-syntax-check":
var G__35043 = "Syntax error macroexpanding %sat (%s).\n%s";
var G__35044 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__35045 = loc;
var G__35046 = (cljs.core.truth_(spec)?(function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__35049_35251 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__35050_35252 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__35051_35253 = true;
var _STAR_print_fn_STAR__temp_val__35052_35254 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__35051_35253);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__35052_35254);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__35012_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__35012_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__35050_35252);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__35049_35251);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})():(format.cljs$core$IFn$_invoke$arity$2 ? format.cljs$core$IFn$_invoke$arity$2("%s\n",cause) : format.call(null,"%s\n",cause)));
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__35043,G__35044,G__35045,G__35046) : format.call(null,G__35043,G__35044,G__35045,G__35046));

break;
case "macroexpansion":
var G__35058 = "Unexpected error%s macroexpanding %sat (%s).\n%s\n";
var G__35059 = cause_type;
var G__35060 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__35061 = loc;
var G__35062 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__35058,G__35059,G__35060,G__35061,G__35062) : format.call(null,G__35058,G__35059,G__35060,G__35061,G__35062));

break;
case "compile-syntax-check":
var G__35064 = "Syntax error%s compiling %sat (%s).\n%s\n";
var G__35065 = cause_type;
var G__35066 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__35067 = loc;
var G__35068 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__35064,G__35065,G__35066,G__35067,G__35068) : format.call(null,G__35064,G__35065,G__35066,G__35067,G__35068));

break;
case "compilation":
var G__35069 = "Unexpected error%s compiling %sat (%s).\n%s\n";
var G__35070 = cause_type;
var G__35071 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__35072 = loc;
var G__35073 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__35069,G__35070,G__35071,G__35072,G__35073) : format.call(null,G__35069,G__35070,G__35071,G__35072,G__35073));

break;
case "read-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "print-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "execution":
if(cljs.core.truth_(spec)){
var G__35075 = "Execution error - invalid arguments to %s at (%s).\n%s";
var G__35076 = symbol;
var G__35077 = loc;
var G__35078 = (function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__35080_35259 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__35081_35260 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__35082_35261 = true;
var _STAR_print_fn_STAR__temp_val__35083_35262 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__35082_35261);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__35083_35262);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__35013_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__35013_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__35081_35260);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__35080_35259);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})();
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__35075,G__35076,G__35077,G__35078) : format.call(null,G__35075,G__35076,G__35077,G__35078));
} else {
var G__35087 = "Execution error%s at %s(%s).\n%s\n";
var G__35088 = cause_type;
var G__35089 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__35090 = loc;
var G__35091 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__35087,G__35088,G__35089,G__35090,G__35091) : format.call(null,G__35087,G__35088,G__35089,G__35090,G__35091));
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__35035__$1)].join('')));

}
});
cljs.repl.error__GT_str = (function cljs$repl$error__GT_str(error){
return cljs.repl.ex_str(cljs.repl.ex_triage(cljs.repl.Error__GT_map(error)));
});

//# sourceMappingURL=cljs.repl.js.map
