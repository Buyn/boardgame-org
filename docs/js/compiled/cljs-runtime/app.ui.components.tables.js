goog.provide('app.ui.components.tables');
app.ui.components.tables.cell_align_class = (function app$ui$components$tables$cell_align_class(align){
var G__20057 = align;
var G__20057__$1 = (((G__20057 instanceof cljs.core.Keyword))?G__20057.fqn:null);
switch (G__20057__$1) {
case "right":
return "text-right whitespace-nowrap";

break;
case "center":
return "text-center";

break;
default:
return "text-left";

}
});
app.ui.components.tables.row_tone_class = (function app$ui$components$tables$row_tone_class(tone){
var G__20080 = tone;
var G__20080__$1 = (((G__20080 instanceof cljs.core.Keyword))?G__20080.fqn:null);
switch (G__20080__$1) {
case "warn":
return "bg-status-warn-soft";

break;
case "bad":
return "bg-status-bad-soft";

break;
case "ok":
return "bg-status-ok-soft";

break;
case "info":
return "bg-status-info-soft";

break;
default:
return null;

}
});
/**
 * Pure data table primitive for staff panels and wallet history.
 * Options:
 * - :columns       (seq of {:key kw :label string :align (:left|:right|:center) :render (fn [row])})
 * - :rows          (seq of maps)
 * - :row-key       (fn [row], default :id)
 * - :row-tone-fn   (fn [row] -> :warn | :bad | :ok | :info | nil)
 * - :empty-message (string, default "Нет данных")
 * - :loading?      (boolean)
 * - :caption       (string, optional)
 * - :class         (string)
 */
app.ui.components.tables.data_table = (function app$ui$components$tables$data_table(p__20099){
var map__20102 = p__20099;
var map__20102__$1 = cljs.core.__destructure_map(map__20102);
var columns = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20102__$1,new cljs.core.Keyword(null,"columns","columns",1998437288),cljs.core.PersistentVector.EMPTY);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20102__$1,new cljs.core.Keyword(null,"rows","rows",850049680),cljs.core.PersistentVector.EMPTY);
var row_key = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20102__$1,new cljs.core.Keyword(null,"row-key","row-key",-1189010712),new cljs.core.Keyword(null,"id","id",-1388402092));
var row_tone_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20102__$1,new cljs.core.Keyword(null,"row-tone-fn","row-tone-fn",859443613));
var empty_message = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20102__$1,new cljs.core.Keyword(null,"empty-message","empty-message",-1625491415),"\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445");
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__20102__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049),false);
var caption = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20102__$1,new cljs.core.Keyword(null,"caption","caption",-855383902));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20102__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
if(cljs.core.truth_(loading_QMARK_)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["bg-surface-paper border border-line rounded-lg p-4",class$], 0))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.feedback.loading_indicator,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"label","label",1718410804),"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0442\u0430\u0431\u043B\u0438\u0446\u044B\u2026"], null)], null)], null);
} else {
if(cljs.core.empty_QMARK_(rows)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["bg-surface-paper border border-line rounded-lg p-4 text-center text-body text-ink-muted",class$], 0))], null),empty_message], null);
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["overflow-x-auto bg-surface-paper border border-line rounded-lg",class$], 0))], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"table","table",-564943036),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"w-full border-collapse text-[13px]"], null),(cljs.core.truth_(caption)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"caption","caption",-855383902),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"sr-only"], null),caption], null):null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"thead","thead",-291875296),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tr","tr",-1424774646),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"border-b border-line-soft"], null),(function (){var iter__5480__auto__ = (function app$ui$components$tables$data_table_$_iter__20113(s__20114){
return (new cljs.core.LazySeq(null,(function (){
var s__20114__$1 = s__20114;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20114__$1);
if(temp__5823__auto__){
var s__20114__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20114__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20114__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20117 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20116 = (0);
while(true){
if((i__20116 < size__5479__auto__)){
var map__20123 = cljs.core._nth(c__5478__auto__,i__20116);
var map__20123__$1 = cljs.core.__destructure_map(map__20123);
var key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20123__$1,new cljs.core.Keyword(null,"key","key",-1516042587));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20123__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var align = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20123__$1,new cljs.core.Keyword(null,"align","align",1964212802));
cljs.core.chunk_append(b__20117,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"th","th",-545608566),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"scope","scope",-439358418),"col",new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["px-3 py-2 text-caption font-semibold text-ink-muted",app.ui.components.tables.cell_align_class(align)], 0))], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),key], null)));

var G__20177 = (i__20116 + (1));
i__20116 = G__20177;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20117),app$ui$components$tables$data_table_$_iter__20113(cljs.core.chunk_rest(s__20114__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20117),null);
}
} else {
var map__20124 = cljs.core.first(s__20114__$2);
var map__20124__$1 = cljs.core.__destructure_map(map__20124);
var key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20124__$1,new cljs.core.Keyword(null,"key","key",-1516042587));
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20124__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var align = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20124__$1,new cljs.core.Keyword(null,"align","align",1964212802));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"th","th",-545608566),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"scope","scope",-439358418),"col",new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["px-3 py-2 text-caption font-semibold text-ink-muted",app.ui.components.tables.cell_align_class(align)], 0))], null),label], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),key], null)),app$ui$components$tables$data_table_$_iter__20113(cljs.core.rest(s__20114__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(columns);
})()], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tbody","tbody",-80678300),(function (){var iter__5480__auto__ = (function app$ui$components$tables$data_table_$_iter__20128(s__20129){
return (new cljs.core.LazySeq(null,(function (){
var s__20129__$1 = s__20129;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20129__$1);
if(temp__5823__auto__){
var s__20129__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20129__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20129__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20131 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20130 = (0);
while(true){
if((i__20130 < size__5479__auto__)){
var vec__20133 = cljs.core._nth(c__5478__auto__,i__20130);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20133,(0),null);
var row = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20133,(1),null);
cljs.core.chunk_append(b__20131,(function (){var rk = (function (){var or__5002__auto__ = (cljs.core.truth_(row_key)?(row_key.cljs$core$IFn$_invoke$arity$1 ? row_key.cljs$core$IFn$_invoke$arity$1(row) : row_key.call(null,row)):null);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return idx;
}
})();
var tone = (cljs.core.truth_(row_tone_fn)?(row_tone_fn.cljs$core$IFn$_invoke$arity$1 ? row_tone_fn.cljs$core$IFn$_invoke$arity$1(row) : row_tone_fn.call(null,row)):null);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tr","tr",-1424774646),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["border-b border-line-soft last:border-b-0",app.ui.components.tables.row_tone_class(tone)], 0))], null),(function (){var iter__5480__auto__ = ((function (i__20130,rk,tone,vec__20133,idx,row,c__5478__auto__,size__5479__auto__,b__20131,s__20129__$2,temp__5823__auto__,map__20102,map__20102__$1,columns,rows,row_key,row_tone_fn,empty_message,loading_QMARK_,caption,class$){
return (function app$ui$components$tables$data_table_$_iter__20128_$_iter__20136(s__20137){
return (new cljs.core.LazySeq(null,((function (i__20130,rk,tone,vec__20133,idx,row,c__5478__auto__,size__5479__auto__,b__20131,s__20129__$2,temp__5823__auto__,map__20102,map__20102__$1,columns,rows,row_key,row_tone_fn,empty_message,loading_QMARK_,caption,class$){
return (function (){
var s__20137__$1 = s__20137;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__20137__$1);
if(temp__5823__auto____$1){
var s__20137__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__20137__$2)){
var c__5478__auto____$1 = cljs.core.chunk_first(s__20137__$2);
var size__5479__auto____$1 = cljs.core.count(c__5478__auto____$1);
var b__20139 = cljs.core.chunk_buffer(size__5479__auto____$1);
if((function (){var i__20138 = (0);
while(true){
if((i__20138 < size__5479__auto____$1)){
var map__20145 = cljs.core._nth(c__5478__auto____$1,i__20138);
var map__20145__$1 = cljs.core.__destructure_map(map__20145);
var key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20145__$1,new cljs.core.Keyword(null,"key","key",-1516042587));
var align = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20145__$1,new cljs.core.Keyword(null,"align","align",1964212802));
var render = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20145__$1,new cljs.core.Keyword(null,"render","render",-1408033454));
cljs.core.chunk_append(b__20139,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"td","td",1479933353),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["px-3 py-2 align-top text-ink",app.ui.components.tables.cell_align_class(align)], 0))], null),(cljs.core.truth_(render)?(render.cljs$core$IFn$_invoke$arity$1 ? render.cljs$core$IFn$_invoke$arity$1(row) : render.call(null,row)):cljs.core.get.cljs$core$IFn$_invoke$arity$2(row,key))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),key], null)));

var G__20182 = (i__20138 + (1));
i__20138 = G__20182;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20139),app$ui$components$tables$data_table_$_iter__20128_$_iter__20136(cljs.core.chunk_rest(s__20137__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20139),null);
}
} else {
var map__20152 = cljs.core.first(s__20137__$2);
var map__20152__$1 = cljs.core.__destructure_map(map__20152);
var key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20152__$1,new cljs.core.Keyword(null,"key","key",-1516042587));
var align = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20152__$1,new cljs.core.Keyword(null,"align","align",1964212802));
var render = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20152__$1,new cljs.core.Keyword(null,"render","render",-1408033454));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"td","td",1479933353),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["px-3 py-2 align-top text-ink",app.ui.components.tables.cell_align_class(align)], 0))], null),(cljs.core.truth_(render)?(render.cljs$core$IFn$_invoke$arity$1 ? render.cljs$core$IFn$_invoke$arity$1(row) : render.call(null,row)):cljs.core.get.cljs$core$IFn$_invoke$arity$2(row,key))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),key], null)),app$ui$components$tables$data_table_$_iter__20128_$_iter__20136(cljs.core.rest(s__20137__$2)));
}
} else {
return null;
}
break;
}
});})(i__20130,rk,tone,vec__20133,idx,row,c__5478__auto__,size__5479__auto__,b__20131,s__20129__$2,temp__5823__auto__,map__20102,map__20102__$1,columns,rows,row_key,row_tone_fn,empty_message,loading_QMARK_,caption,class$))
,null,null));
});})(i__20130,rk,tone,vec__20133,idx,row,c__5478__auto__,size__5479__auto__,b__20131,s__20129__$2,temp__5823__auto__,map__20102,map__20102__$1,columns,rows,row_key,row_tone_fn,empty_message,loading_QMARK_,caption,class$))
;
return iter__5480__auto__(columns);
})()], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),rk], null));
})());

var G__20183 = (i__20130 + (1));
i__20130 = G__20183;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20131),app$ui$components$tables$data_table_$_iter__20128(cljs.core.chunk_rest(s__20129__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20131),null);
}
} else {
var vec__20162 = cljs.core.first(s__20129__$2);
var idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20162,(0),null);
var row = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__20162,(1),null);
return cljs.core.cons((function (){var rk = (function (){var or__5002__auto__ = (cljs.core.truth_(row_key)?(row_key.cljs$core$IFn$_invoke$arity$1 ? row_key.cljs$core$IFn$_invoke$arity$1(row) : row_key.call(null,row)):null);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return idx;
}
})();
var tone = (cljs.core.truth_(row_tone_fn)?(row_tone_fn.cljs$core$IFn$_invoke$arity$1 ? row_tone_fn.cljs$core$IFn$_invoke$arity$1(row) : row_tone_fn.call(null,row)):null);
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tr","tr",-1424774646),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["border-b border-line-soft last:border-b-0",app.ui.components.tables.row_tone_class(tone)], 0))], null),(function (){var iter__5480__auto__ = ((function (rk,tone,vec__20162,idx,row,s__20129__$2,temp__5823__auto__,map__20102,map__20102__$1,columns,rows,row_key,row_tone_fn,empty_message,loading_QMARK_,caption,class$){
return (function app$ui$components$tables$data_table_$_iter__20128_$_iter__20165(s__20166){
return (new cljs.core.LazySeq(null,(function (){
var s__20166__$1 = s__20166;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__20166__$1);
if(temp__5823__auto____$1){
var s__20166__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__20166__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20166__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20168 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20167 = (0);
while(true){
if((i__20167 < size__5479__auto__)){
var map__20169 = cljs.core._nth(c__5478__auto__,i__20167);
var map__20169__$1 = cljs.core.__destructure_map(map__20169);
var key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20169__$1,new cljs.core.Keyword(null,"key","key",-1516042587));
var align = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20169__$1,new cljs.core.Keyword(null,"align","align",1964212802));
var render = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20169__$1,new cljs.core.Keyword(null,"render","render",-1408033454));
cljs.core.chunk_append(b__20168,cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"td","td",1479933353),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["px-3 py-2 align-top text-ink",app.ui.components.tables.cell_align_class(align)], 0))], null),(cljs.core.truth_(render)?(render.cljs$core$IFn$_invoke$arity$1 ? render.cljs$core$IFn$_invoke$arity$1(row) : render.call(null,row)):cljs.core.get.cljs$core$IFn$_invoke$arity$2(row,key))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),key], null)));

var G__20189 = (i__20167 + (1));
i__20167 = G__20189;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20168),app$ui$components$tables$data_table_$_iter__20128_$_iter__20165(cljs.core.chunk_rest(s__20166__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20168),null);
}
} else {
var map__20170 = cljs.core.first(s__20166__$2);
var map__20170__$1 = cljs.core.__destructure_map(map__20170);
var key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20170__$1,new cljs.core.Keyword(null,"key","key",-1516042587));
var align = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20170__$1,new cljs.core.Keyword(null,"align","align",1964212802));
var render = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20170__$1,new cljs.core.Keyword(null,"render","render",-1408033454));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"td","td",1479933353),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["px-3 py-2 align-top text-ink",app.ui.components.tables.cell_align_class(align)], 0))], null),(cljs.core.truth_(render)?(render.cljs$core$IFn$_invoke$arity$1 ? render.cljs$core$IFn$_invoke$arity$1(row) : render.call(null,row)):cljs.core.get.cljs$core$IFn$_invoke$arity$2(row,key))], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),key], null)),app$ui$components$tables$data_table_$_iter__20128_$_iter__20165(cljs.core.rest(s__20166__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(rk,tone,vec__20162,idx,row,s__20129__$2,temp__5823__auto__,map__20102,map__20102__$1,columns,rows,row_key,row_tone_fn,empty_message,loading_QMARK_,caption,class$))
;
return iter__5480__auto__(columns);
})()], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),rk], null));
})(),app$ui$components$tables$data_table_$_iter__20128(cljs.core.rest(s__20129__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2(cljs.core.vector,rows));
})()], null)], null)], null);

}
}
});

//# sourceMappingURL=app.ui.components.tables.js.map
