goog.provide('app.ui.components.forms');
app.ui.components.forms.field_hint_or_error = (function app$ui$components$forms$field_hint_or_error(id,hint,error){
if((!(clojure.string.blank_QMARK_(error)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"id","id",-1388402092),(cljs.core.truth_(id)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(id),"-error"].join(''):null),new cljs.core.Keyword(null,"role","role",-736691072),"alert",new cljs.core.Keyword(null,"class","class",-2030961996),"mt-1 text-caption text-status-bad"], null),error], null);
} else {
if((!(clojure.string.blank_QMARK_(hint)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),(cljs.core.truth_(id)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(id),"-hint"].join(''):null),new cljs.core.Keyword(null,"class","class",-2030961996),"mt-1 text-caption text-ink-muted"], null),hint], null);
} else {
return null;
}
}
});
/**
 * Pure text input or textarea primitive.
 * Options:
 * - :id          (string)
 * - :name        (string)
 * - :label       (string)
 * - :value       (string)
 * - :type        ("text" | "tel" | "email" | "password" | "number", default "text")
 * - :placeholder (string)
 * - :hint        (string)
 * - :error       (string)
 * - :required?   (boolean)
 * - :disabled?   (boolean)
 * - :multiline?  (boolean)
 * - :rows        (int, default 4)
 * - :on-change   (fn [new-value])
 * - :class       (string)
 */
app.ui.components.forms.text_input = (function app$ui$components$forms$text_input(p__20051){
var map__20052 = p__20051;
var map__20052__$1 = cljs.core.__destructure_map(map__20052);
var disabled_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20052__$1,new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),false);
var on_change = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20052__$1,new cljs.core.Keyword(null,"on-change","on-change",-732046149));
var required_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20052__$1,new cljs.core.Keyword(null,"required?","required?",-872514462),false);
var placeholder = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20052__$1,new cljs.core.Keyword(null,"placeholder","placeholder",-104873083));
var multiline_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20052__$1,new cljs.core.Keyword(null,"multiline?","multiline?",405422918),false);
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20052__$1,new cljs.core.Keyword(null,"value","value",305978217),"");
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20052__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20052__$1,new cljs.core.Keyword(null,"type","type",1174270348),"text");
var hint = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20052__$1,new cljs.core.Keyword(null,"hint","hint",439639918));
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20052__$1,new cljs.core.Keyword(null,"rows","rows",850049680),(4));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20052__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20052__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20052__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20052__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var has_error_QMARK_ = (!(clojure.string.blank_QMARK_(error)));
var input_classes = app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["w-full border rounded-md px-2.5 py-2 bg-surface-paper text-body text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent/35",((has_error_QMARK_)?"border-status-bad":"border-line-strong"),(cljs.core.truth_(disabled_QMARK_)?"bg-surface-fill text-ink-muted cursor-not-allowed":null)], 0));
var common_attrs = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"placeholder","placeholder",-104873083),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"aria-invalid","aria-invalid",242523818),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"aria-describedby","aria-describedby",1826540471),new cljs.core.Keyword(null,"read-only","read-only",-191706886),new cljs.core.Keyword(null,"on-change","on-change",-732046149),new cljs.core.Keyword(null,"required","required",1807647006)],[placeholder,disabled_QMARK_,name,(function (){var or__5002__auto__ = value;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),((has_error_QMARK_)?"true":null),id,input_classes,(cljs.core.truth_((function (){var and__5000__auto__ = id;
if(cljs.core.truth_(and__5000__auto__)){
return has_error_QMARK_;
} else {
return and__5000__auto__;
}
})())?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(id),"-error"].join(''):(cljs.core.truth_((function (){var and__5000__auto__ = id;
if(cljs.core.truth_(and__5000__auto__)){
return (!(clojure.string.blank_QMARK_(hint)));
} else {
return and__5000__auto__;
}
})())?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(id),"-hint"].join(''):null)),(on_change == null),(cljs.core.truth_(on_change)?(function (e){
var G__20073 = e.target.value;
return (on_change.cljs$core$IFn$_invoke$arity$1 ? on_change.cljs$core$IFn$_invoke$arity$1(G__20073) : on_change.call(null,G__20073));
}):null),required_QMARK_]);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["mb-3",class$], 0))], null),((clojure.string.blank_QMARK_(label))?null:new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),id,new cljs.core.Keyword(null,"class","class",-2030961996),"block text-caption font-medium text-ink-muted mb-1"], null),label,(cljs.core.truth_(required_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-status-bad ml-0.5",new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),"*"], null):null)], null)),(cljs.core.truth_(multiline_QMARK_)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"textarea","textarea",-650375824),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(common_attrs,new cljs.core.Keyword(null,"rows","rows",850049680),rows)], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(common_attrs,new cljs.core.Keyword(null,"type","type",1174270348),type)], null)),app.ui.components.forms.field_hint_or_error(id,hint,error)], null);
});
/**
 * Pure select primitive.
 * Options:
 * - :id          (string)
 * - :name        (string)
 * - :label       (string)
 * - :value       (string)
 * - :options     (seq of {:value string :label string})
 * - :placeholder (string, optional first empty option)
 * - :hint        (string)
 * - :error       (string)
 * - :required?   (boolean)
 * - :disabled?   (boolean)
 * - :on-change   (fn [new-value])
 * - :class       (string)
 */
app.ui.components.forms.select_input = (function app$ui$components$forms$select_input(p__20093){
var map__20095 = p__20093;
var map__20095__$1 = cljs.core.__destructure_map(map__20095);
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20095__$1,new cljs.core.Keyword(null,"options","options",99638489),cljs.core.PersistentVector.EMPTY);
var disabled_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20095__$1,new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),false);
var on_change = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20095__$1,new cljs.core.Keyword(null,"on-change","on-change",-732046149));
var required_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20095__$1,new cljs.core.Keyword(null,"required?","required?",-872514462),false);
var placeholder = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20095__$1,new cljs.core.Keyword(null,"placeholder","placeholder",-104873083));
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20095__$1,new cljs.core.Keyword(null,"value","value",305978217),"");
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20095__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var hint = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20095__$1,new cljs.core.Keyword(null,"hint","hint",439639918));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20095__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20095__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20095__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20095__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var has_error_QMARK_ = (!(clojure.string.blank_QMARK_(error)));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["mb-3",class$], 0))], null),((clojure.string.blank_QMARK_(label))?null:new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),id,new cljs.core.Keyword(null,"class","class",-2030961996),"block text-caption font-medium text-ink-muted mb-1"], null),label,(cljs.core.truth_(required_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-status-bad ml-0.5",new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true"], null),"*"], null):null)], null)),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"disabled","disabled",-1529784218),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"aria-invalid","aria-invalid",242523818),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"aria-describedby","aria-describedby",1826540471),new cljs.core.Keyword(null,"on-change","on-change",-732046149),new cljs.core.Keyword(null,"required","required",1807647006)],[disabled_QMARK_,name,(function (){var or__5002__auto__ = value;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})(),((has_error_QMARK_)?"true":null),id,app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["w-full border rounded-md px-2.5 py-2 bg-surface-paper text-body text-ink focus:outline-none focus:ring-2 focus:ring-accent/35",((has_error_QMARK_)?"border-status-bad":"border-line-strong"),(cljs.core.truth_(disabled_QMARK_)?"bg-surface-fill text-ink-muted cursor-not-allowed":null)], 0)),(cljs.core.truth_((function (){var and__5000__auto__ = id;
if(cljs.core.truth_(and__5000__auto__)){
return has_error_QMARK_;
} else {
return and__5000__auto__;
}
})())?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(id),"-error"].join(''):(cljs.core.truth_((function (){var and__5000__auto__ = id;
if(cljs.core.truth_(and__5000__auto__)){
return (!(clojure.string.blank_QMARK_(hint)));
} else {
return and__5000__auto__;
}
})())?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(id),"-hint"].join(''):null)),(cljs.core.truth_(on_change)?(function (e){
var G__20125 = e.target.value;
return (on_change.cljs$core$IFn$_invoke$arity$1 ? on_change.cljs$core$IFn$_invoke$arity$1(G__20125) : on_change.call(null,G__20125));
}):(function (_){
return null;
})),required_QMARK_]),((clojure.string.blank_QMARK_(placeholder))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),""], null),placeholder], null)),(function (){var iter__5480__auto__ = (function app$ui$components$forms$select_input_$_iter__20133(s__20134){
return (new cljs.core.LazySeq(null,(function (){
var s__20134__$1 = s__20134;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20134__$1);
if(temp__5823__auto__){
var s__20134__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20134__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20134__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20136 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20135 = (0);
while(true){
if((i__20135 < size__5479__auto__)){
var map__20146 = cljs.core._nth(c__5478__auto__,i__20135);
var map__20146__$1 = cljs.core.__destructure_map(map__20146);
var opt_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20146__$1,new cljs.core.Keyword(null,"value","value",305978217));
var opt_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20146__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var opt_disabled_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20146__$1,new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181));
cljs.core.chunk_append(b__20136,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"value","value",305978217),opt_val,new cljs.core.Keyword(null,"disabled","disabled",-1529784218),opt_disabled_QMARK_], null),opt_label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),opt_val], null)));

var G__20214 = (i__20135 + (1));
i__20135 = G__20214;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20136),app$ui$components$forms$select_input_$_iter__20133(cljs.core.chunk_rest(s__20134__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20136),null);
}
} else {
var map__20148 = cljs.core.first(s__20134__$2);
var map__20148__$1 = cljs.core.__destructure_map(map__20148);
var opt_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20148__$1,new cljs.core.Keyword(null,"value","value",305978217));
var opt_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20148__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var opt_disabled_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20148__$1,new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"value","value",305978217),opt_val,new cljs.core.Keyword(null,"disabled","disabled",-1529784218),opt_disabled_QMARK_], null),opt_label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),opt_val], null)),app$ui$components$forms$select_input_$_iter__20133(cljs.core.rest(s__20134__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(options);
})()], null),app.ui.components.forms.field_hint_or_error(id,hint,error)], null);
});
/**
 * Pure checkbox primitive.
 * Options:
 * - :id        (string)
 * - :name      (string)
 * - :label     (string or Hiccup)
 * - :checked?  (boolean)
 * - :disabled? (boolean)
 * - :error     (string)
 * - :on-change (fn [checked?])
 * - :class     (string)
 */
app.ui.components.forms.checkbox = (function app$ui$components$forms$checkbox(p__20152){
var map__20153 = p__20152;
var map__20153__$1 = cljs.core.__destructure_map(map__20153);
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20153__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20153__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20153__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var checked_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20153__$1,new cljs.core.Keyword(null,"checked?","checked?",2024809091),false);
var disabled_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20153__$1,new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),false);
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20153__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var on_change = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20153__$1,new cljs.core.Keyword(null,"on-change","on-change",-732046149));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20153__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var has_error_QMARK_ = (!(clojure.string.blank_QMARK_(error)));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["my-2",class$], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),id,new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["inline-flex items-start gap-2 text-body text-ink",(cljs.core.truth_(disabled_QMARK_)?"opacity-55 cursor-not-allowed":"cursor-pointer")], 0))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"disabled","disabled",-1529784218),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"aria-invalid","aria-invalid",242523818),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"checked","checked",-50955819),new cljs.core.Keyword(null,"read-only","read-only",-191706886),new cljs.core.Keyword(null,"on-change","on-change",-732046149)],[disabled_QMARK_,name,((has_error_QMARK_)?"true":null),"checkbox",id,"mt-0.5 h-4 w-4 rounded border-line-strong text-accent focus:ring-accent/40",cljs.core.boolean$(checked_QMARK_),(on_change == null),(cljs.core.truth_(on_change)?(function (e){
var G__20160 = e.target.checked;
return (on_change.cljs$core$IFn$_invoke$arity$1 ? on_change.cljs$core$IFn$_invoke$arity$1(G__20160) : on_change.call(null,G__20160));
}):null)])], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),label], null)], null),app.ui.components.forms.field_hint_or_error(id,null,error)], null);
});
/**
 * Pure radio button group primitive.
 * Options:
 * - :name      (string)
 * - :label     (string, group legend)
 * - :value     (string)
 * - :options   (seq of {:value string :label string :description string :disabled? boolean})
 * - :disabled? (boolean)
 * - :error     (string)
 * - :on-change (fn [new-value])
 * - :class     (string)
 */
app.ui.components.forms.radio_group = (function app$ui$components$forms$radio_group(p__20162){
var map__20163 = p__20162;
var map__20163__$1 = cljs.core.__destructure_map(map__20163);
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20163__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20163__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20163__$1,new cljs.core.Keyword(null,"value","value",305978217));
var options = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20163__$1,new cljs.core.Keyword(null,"options","options",99638489),cljs.core.PersistentVector.EMPTY);
var disabled_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20163__$1,new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181),false);
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20163__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var on_change = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20163__$1,new cljs.core.Keyword(null,"on-change","on-change",-732046149));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20163__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var has_error_QMARK_ = (!(clojure.string.blank_QMARK_(error)));
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fieldset","fieldset",-1949770816),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["mb-3",class$], 0)),new cljs.core.Keyword(null,"disabled","disabled",-1529784218),disabled_QMARK_], null),((clojure.string.blank_QMARK_(label))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"legend","legend",-1027192245),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption font-medium text-ink-muted mb-1.5"], null),label], null)),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-1.5",new cljs.core.Keyword(null,"role","role",-736691072),"radiogroup",new cljs.core.Keyword(null,"aria-invalid","aria-invalid",242523818),((has_error_QMARK_)?"true":null)], null),(function (){var iter__5480__auto__ = (function app$ui$components$forms$radio_group_$_iter__20165(s__20166){
return (new cljs.core.LazySeq(null,(function (){
var s__20166__$1 = s__20166;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20166__$1);
if(temp__5823__auto__){
var s__20166__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20166__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20166__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20168 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20167 = (0);
while(true){
if((i__20167 < size__5479__auto__)){
var map__20170 = cljs.core._nth(c__5478__auto__,i__20167);
var map__20170__$1 = cljs.core.__destructure_map(map__20170);
var opt_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20170__$1,new cljs.core.Keyword(null,"value","value",305978217));
var opt_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20170__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var opt_desc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20170__$1,new cljs.core.Keyword(null,"description","description",-1428560544));
var opt_disabled_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20170__$1,new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181));
cljs.core.chunk_append(b__20168,(function (){var opt_id = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(name),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(opt_val)].join('');
var selected_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(value,opt_val);
var item_disabled_QMARK_ = (function (){var or__5002__auto__ = disabled_QMARK_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return opt_disabled_QMARK_;
}
})();
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),opt_id,new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["flex items-start gap-2 text-body text-ink",(cljs.core.truth_(item_disabled_QMARK_)?"opacity-55 cursor-not-allowed":"cursor-pointer")], 0))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"disabled","disabled",-1529784218),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"checked","checked",-50955819),new cljs.core.Keyword(null,"read-only","read-only",-191706886),new cljs.core.Keyword(null,"on-change","on-change",-732046149)],[item_disabled_QMARK_,name,opt_val,"radio",opt_id,"mt-0.5 h-4 w-4 border-line-strong text-accent focus:ring-accent/40",selected_QMARK_,(on_change == null),(cljs.core.truth_(on_change)?((function (i__20167,opt_id,selected_QMARK_,item_disabled_QMARK_,map__20170,map__20170__$1,opt_val,opt_label,opt_desc,opt_disabled_QMARK_,c__5478__auto__,size__5479__auto__,b__20168,s__20166__$2,temp__5823__auto__,has_error_QMARK_,map__20163,map__20163__$1,name,label,value,options,disabled_QMARK_,error,on_change,class$){
return (function (_){
return (on_change.cljs$core$IFn$_invoke$arity$1 ? on_change.cljs$core$IFn$_invoke$arity$1(opt_val) : on_change.call(null,opt_val));
});})(i__20167,opt_id,selected_QMARK_,item_disabled_QMARK_,map__20170,map__20170__$1,opt_val,opt_label,opt_desc,opt_disabled_QMARK_,c__5478__auto__,size__5479__auto__,b__20168,s__20166__$2,temp__5823__auto__,has_error_QMARK_,map__20163,map__20163__$1,name,label,value,options,disabled_QMARK_,error,on_change,class$))
:null)])], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"block"], null),opt_label], null),((clojure.string.blank_QMARK_(opt_desc))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"block text-caption text-ink-muted"], null),opt_desc], null))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),opt_val], null));
})());

var G__20236 = (i__20167 + (1));
i__20167 = G__20236;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20168),app$ui$components$forms$radio_group_$_iter__20165(cljs.core.chunk_rest(s__20166__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20168),null);
}
} else {
var map__20174 = cljs.core.first(s__20166__$2);
var map__20174__$1 = cljs.core.__destructure_map(map__20174);
var opt_val = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20174__$1,new cljs.core.Keyword(null,"value","value",305978217));
var opt_label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20174__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var opt_desc = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20174__$1,new cljs.core.Keyword(null,"description","description",-1428560544));
var opt_disabled_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20174__$1,new cljs.core.Keyword(null,"disabled?","disabled?",-1523234181));
return cljs.core.cons((function (){var opt_id = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(name),"-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(opt_val)].join('');
var selected_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(value,opt_val);
var item_disabled_QMARK_ = (function (){var or__5002__auto__ = disabled_QMARK_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return opt_disabled_QMARK_;
}
})();
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"for","for",-1323786319),opt_id,new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["flex items-start gap-2 text-body text-ink",(cljs.core.truth_(item_disabled_QMARK_)?"opacity-55 cursor-not-allowed":"cursor-pointer")], 0))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"disabled","disabled",-1529784218),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"checked","checked",-50955819),new cljs.core.Keyword(null,"read-only","read-only",-191706886),new cljs.core.Keyword(null,"on-change","on-change",-732046149)],[item_disabled_QMARK_,name,opt_val,"radio",opt_id,"mt-0.5 h-4 w-4 border-line-strong text-accent focus:ring-accent/40",selected_QMARK_,(on_change == null),(cljs.core.truth_(on_change)?((function (opt_id,selected_QMARK_,item_disabled_QMARK_,map__20174,map__20174__$1,opt_val,opt_label,opt_desc,opt_disabled_QMARK_,s__20166__$2,temp__5823__auto__,has_error_QMARK_,map__20163,map__20163__$1,name,label,value,options,disabled_QMARK_,error,on_change,class$){
return (function (_){
return (on_change.cljs$core$IFn$_invoke$arity$1 ? on_change.cljs$core$IFn$_invoke$arity$1(opt_val) : on_change.call(null,opt_val));
});})(opt_id,selected_QMARK_,item_disabled_QMARK_,map__20174,map__20174__$1,opt_val,opt_label,opt_desc,opt_disabled_QMARK_,s__20166__$2,temp__5823__auto__,has_error_QMARK_,map__20163,map__20163__$1,name,label,value,options,disabled_QMARK_,error,on_change,class$))
:null)])], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"block"], null),opt_label], null),((clojure.string.blank_QMARK_(opt_desc))?null:new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"block text-caption text-ink-muted"], null),opt_desc], null))], null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),opt_val], null));
})(),app$ui$components$forms$radio_group_$_iter__20165(cljs.core.rest(s__20166__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(options);
})()], null),app.ui.components.forms.field_hint_or_error(name,null,error)], null);
});

//# sourceMappingURL=app.ui.components.forms.js.map
