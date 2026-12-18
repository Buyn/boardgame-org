goog.provide('app.features.guest.faq');
app.features.guest.faq.faq_i18n = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ru","ru",-1755311210),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"title","title",636505583),"\u0412\u043E\u043F\u0440\u043E\u0441\u044B \u0438 \u043E\u0442\u0432\u0435\u0442\u044B",new cljs.core.Keyword(null,"loading","loading",-737050189),"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u0432 \u0438 \u043E\u0442\u0432\u0435\u0442\u043E\u0432\u2026",new cljs.core.Keyword(null,"guest-section","guest-section",1902275493),"\u0414\u043B\u044F \u0442\u0435\u0445, \u043A\u0442\u043E \u0438\u0449\u0435\u0442 \u043C\u0430\u0441\u0441\u0430\u0436\u0438\u0441\u0442\u0430",new cljs.core.Keyword(null,"therapist-section","therapist-section",875013606),"\u0414\u043B\u044F \u043C\u0430\u0441\u0441\u0430\u0436\u0438\u0441\u0442\u043E\u0432",new cljs.core.Keyword(null,"not-found-prompt","not-found-prompt",-1464608479),"\u041D\u0435 \u043D\u0430\u0448\u043B\u0438 \u043E\u0442\u0432\u0435\u0442?",new cljs.core.Keyword(null,"write-support","write-support",1811254192),"\u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u0432 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0443"], null),new cljs.core.Keyword(null,"kk","kk",685757868),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"title","title",636505583),"\u0421\u04B1\u0440\u0430\u049B\u0442\u0430\u0440 \u043C\u0435\u043D \u0436\u0430\u0443\u0430\u043F\u0442\u0430\u0440",new cljs.core.Keyword(null,"loading","loading",-737050189),"\u0421\u04B1\u0440\u0430\u049B\u0442\u0430\u0440 \u043C\u0435\u043D \u0436\u0430\u0443\u0430\u043F\u0442\u0430\u0440 \u0436\u04AF\u043A\u0442\u0435\u043B\u0443\u0434\u0435\u2026",new cljs.core.Keyword(null,"guest-section","guest-section",1902275493),"\u041C\u0430\u0441\u0441\u0430\u0436\u0438\u0441\u0442 \u0456\u0437\u0434\u0435\u0439\u0442\u0456\u043D\u0434\u0435\u0440\u0433\u0435",new cljs.core.Keyword(null,"therapist-section","therapist-section",875013606),"\u041C\u0430\u0441\u0441\u0430\u0436\u0438\u0441\u0442\u0435\u0440\u0433\u0435",new cljs.core.Keyword(null,"not-found-prompt","not-found-prompt",-1464608479),"\u0416\u0430\u0443\u0430\u043F \u0442\u0430\u043F\u043F\u0430\u0434\u044B\u04A3\u044B\u0437 \u0431\u0430?",new cljs.core.Keyword(null,"write-support","write-support",1811254192),"\u049A\u043E\u043B\u0434\u0430\u0443 \u049B\u044B\u0437\u043C\u0435\u0442\u0456\u043D\u0435 \u0436\u0430\u0437\u044B\u04A3\u044B\u0437"], null)], null);
app.features.guest.faq.ftr = (function app$features$guest$faq$ftr(lang,k){
var or__5002__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.features.guest.faq.faq_i18n,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [lang,k], null));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(app.features.guest.faq.faq_i18n,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ru","ru",-1755311210),k], null));
}
});
app.features.guest.faq.load_faq_BANG_ = (function app$features$guest$faq$load_faq_BANG_(var_args){
var G__20400 = arguments.length;
switch (G__20400) {
case 0:
return app.features.guest.faq.load_faq_BANG_.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return app.features.guest.faq.load_faq_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(app.features.guest.faq.load_faq_BANG_.cljs$core$IFn$_invoke$arity$0 = (function (){
return app.features.guest.faq.load_faq_BANG_.cljs$core$IFn$_invoke$arity$1(null);
}));

(app.features.guest.faq.load_faq_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (initial_anchor){
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"faq","faq",650618613),(function (){var G__20408 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),true,new cljs.core.Keyword(null,"error","error",-978969032),null], null);
if((!(clojure.string.blank_QMARK_(initial_anchor)))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__20408,new cljs.core.Keyword(null,"expanded-anchor","expanded-anchor",1260403939),initial_anchor);
} else {
return G__20408;
}
})());

return app.services.registry.call_service.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("catalog","get-faq","catalog/get-faq",-1580410121),cljs.core.PersistentArrayMap.EMPTY).then((function (resp){
if(cljs.core.truth_(new cljs.core.Keyword(null,"ok?","ok?",447310304).cljs$core$IFn$_invoke$arity$1(resp))){
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"faq","faq",650618613),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(resp),new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),null], null));
} else {
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"faq","faq",650618613),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"loading?","loading?",1905707049),false,new cljs.core.Keyword(null,"error","error",-978969032),new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(resp)], null));
}

return resp;
}));
}));

(app.features.guest.faq.load_faq_BANG_.cljs$lang$maxFixedArity = 1);

app.features.guest.faq.toggle_question_BANG_ = (function app$features$guest$faq$toggle_question_BANG_(anchor){
var current = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app.state.feature_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"faq","faq",650618613),new cljs.core.Keyword(null,"expanded-anchor","expanded-anchor",1260403939)], null));
var next_anchor = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current,anchor))?null:anchor);
var lang_str = cljs.core.name(app.state.current_language());
app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"faq","faq",650618613),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"expanded-anchor","expanded-anchor",1260403939),next_anchor], null));

return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$3(["/",lang_str,"/faq"].join(''),null,next_anchor);
});
app.features.guest.faq.faq_accordion_section = (function app$features$guest$faq$faq_accordion_section(section_title,items,expanded_anchor,lang){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2.5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h2","h2",-372662728),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"section-title","section-title",1261938902).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.typography)], null),section_title], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-2"], null),(function (){var iter__5480__auto__ = (function app$features$guest$faq$faq_accordion_section_$_iter__20420(s__20421){
return (new cljs.core.LazySeq(null,(function (){
var s__20421__$1 = s__20421;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__20421__$1);
if(temp__5823__auto__){
var s__20421__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__20421__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__20421__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__20423 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__20422 = (0);
while(true){
if((i__20422 < size__5479__auto__)){
var map__20428 = cljs.core._nth(c__5478__auto__,i__20422);
var map__20428__$1 = cljs.core.__destructure_map(map__20428);
var anchor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20428__$1,new cljs.core.Keyword(null,"anchor","anchor",1549638489));
var question = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20428__$1,new cljs.core.Keyword(null,"question","question",-1411720117));
var answer = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20428__$1,new cljs.core.Keyword(null,"answer","answer",-742633163));
cljs.core.chunk_append(b__20423,(function (){var open_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(anchor,expanded_anchor);
var q_text = (function (){var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(question,lang);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"ru","ru",-1755311210).cljs$core$IFn$_invoke$arity$1(question);
}
})();
var a_text = (function (){var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(answer,lang);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"ru","ru",-1755311210).cljs$core$IFn$_invoke$arity$1(answer);
}
})();
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),anchor,new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["border rounded-lg transition-colors",((open_QMARK_)?"border-status-info-border bg-status-info-soft":"border-line bg-surface-paper")], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-expanded","aria-expanded",-1360942393),open_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (i__20422,open_QMARK_,q_text,a_text,map__20428,map__20428__$1,anchor,question,answer,c__5478__auto__,size__5479__auto__,b__20423,s__20421__$2,temp__5823__auto__){
return (function (){
return app.features.guest.faq.toggle_question_BANG_(anchor);
});})(i__20422,open_QMARK_,q_text,a_text,map__20428,map__20428__$1,anchor,question,answer,c__5478__auto__,size__5479__auto__,b__20423,s__20421__$2,temp__5823__auto__))
,new cljs.core.Keyword(null,"class","class",-2030961996),"w-full text-left px-4 py-3 flex items-center justify-between gap-3 text-body font-medium text-ink"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),q_text], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"class","class",-2030961996),"text-ink-muted shrink-0"], null),((open_QMARK_)?"\u25B4":"\u25BE")], null)], null),((open_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"px-4 pb-3.5 text-body text-ink leading-relaxed border-t border-line-soft/60 pt-2.5"], null),a_text], null):null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),anchor], null));
})());

var G__20472 = (i__20422 + (1));
i__20422 = G__20472;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__20423),app$features$guest$faq$faq_accordion_section_$_iter__20420(cljs.core.chunk_rest(s__20421__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__20423),null);
}
} else {
var map__20430 = cljs.core.first(s__20421__$2);
var map__20430__$1 = cljs.core.__destructure_map(map__20430);
var anchor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20430__$1,new cljs.core.Keyword(null,"anchor","anchor",1549638489));
var question = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20430__$1,new cljs.core.Keyword(null,"question","question",-1411720117));
var answer = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20430__$1,new cljs.core.Keyword(null,"answer","answer",-742633163));
return cljs.core.cons((function (){var open_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(anchor,expanded_anchor);
var q_text = (function (){var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(question,lang);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"ru","ru",-1755311210).cljs$core$IFn$_invoke$arity$1(question);
}
})();
var a_text = (function (){var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(answer,lang);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"ru","ru",-1755311210).cljs$core$IFn$_invoke$arity$1(answer);
}
})();
return cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"id","id",-1388402092),anchor,new cljs.core.Keyword(null,"class","class",-2030961996),app.ui.design_system.tokens.cx.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["border rounded-lg transition-colors",((open_QMARK_)?"border-status-info-border bg-status-info-soft":"border-line bg-surface-paper")], 0))], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"aria-expanded","aria-expanded",-1360942393),open_QMARK_,new cljs.core.Keyword(null,"on-click","on-click",1632826543),((function (open_QMARK_,q_text,a_text,map__20430,map__20430__$1,anchor,question,answer,s__20421__$2,temp__5823__auto__){
return (function (){
return app.features.guest.faq.toggle_question_BANG_(anchor);
});})(open_QMARK_,q_text,a_text,map__20430,map__20430__$1,anchor,question,answer,s__20421__$2,temp__5823__auto__))
,new cljs.core.Keyword(null,"class","class",-2030961996),"w-full text-left px-4 py-3 flex items-center justify-between gap-3 text-body font-medium text-ink"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),q_text], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"aria-hidden","aria-hidden",399337029),"true",new cljs.core.Keyword(null,"class","class",-2030961996),"text-ink-muted shrink-0"], null),((open_QMARK_)?"\u25B4":"\u25BE")], null)], null),((open_QMARK_)?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"px-4 pb-3.5 text-body text-ink leading-relaxed border-t border-line-soft/60 pt-2.5"], null),a_text], null):null)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),anchor], null));
})(),app$features$guest$faq$faq_accordion_section_$_iter__20420(cljs.core.rest(s__20421__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(items);
})()], null)], null);
});
app.features.guest.faq.faq_view = (function app$features$guest$faq$faq_view(){
var lang = app.state.current_language();
var route = app.state.current_route();
var map__20446 = new cljs.core.Keyword(null,"faq","faq",650618613).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app.state.feature_state));
var map__20446__$1 = cljs.core.__destructure_map(map__20446);
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20446__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var loading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20446__$1,new cljs.core.Keyword(null,"loading?","loading?",1905707049));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20446__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var expanded_anchor = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20446__$1,new cljs.core.Keyword(null,"expanded-anchor","expanded-anchor",1260403939));
var active_anchor = (function (){var or__5002__auto__ = expanded_anchor;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"anchor","anchor",1549638489).cljs$core$IFn$_invoke$arity$1(route);
}
})();
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.guest.shared.guest_page_shell,cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"space-y-5"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"page-title","page-title",-915898735).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.typography)], null),app.features.guest.faq.ftr(lang,new cljs.core.Keyword(null,"title","title",636505583))], null),(cljs.core.truth_((function (){var and__5000__auto__ = loading_QMARK_;
if(cljs.core.truth_(and__5000__auto__)){
return (data == null);
} else {
return and__5000__auto__;
}
})())?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.feedback.loading_indicator,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"label","label",1718410804),app.features.guest.faq.ftr(lang,new cljs.core.Keyword(null,"loading","loading",-737050189))], null)], null):(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.error_banner,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"message","message",-406056002),app.errors.user_message(error),new cljs.core.Keyword(null,"on-retry","on-retry",-610804293),(function (){
return app.features.guest.faq.load_faq_BANG_.cljs$core$IFn$_invoke$arity$1(active_anchor);
})], null)], null):(cljs.core.truth_(data)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.guest.faq.faq_accordion_section,app.features.guest.faq.ftr(lang,new cljs.core.Keyword(null,"guest-section","guest-section",1902275493)),new cljs.core.Keyword(null,"guest","guest",692663006).cljs$core$IFn$_invoke$arity$1(data),active_anchor,lang], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.guest.faq.faq_accordion_section,app.features.guest.faq.ftr(lang,new cljs.core.Keyword(null,"therapist-section","therapist-section",875013606)),new cljs.core.Keyword(null,"therapist","therapist",-1726100744).cljs$core$IFn$_invoke$arity$1(data),active_anchor,lang], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted pt-2"], null),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(app.features.guest.faq.ftr(lang,new cljs.core.Keyword(null,"not-found-prompt","not-found-prompt",-1464608479)))," "].join(''),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"button",new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.state.open_modal_BANG_.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"guest-support","guest-support",1001807239));
}),new cljs.core.Keyword(null,"class","class",-2030961996),"text-accent underline underline-offset-2"], null),app.features.guest.faq.ftr(lang,new cljs.core.Keyword(null,"write-support","write-support",1811254192))], null)], null)], null):null
)))], null)], null);
});
app.features.guest.faq.faq_page = (function app$features$guest$faq$faq_page(){
return reagent.core.create_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"display-name","display-name",694513143),"guest-faq-page",new cljs.core.Keyword(null,"component-did-mount","component-did-mount",-1126910518),(function (_){
var anchor = new cljs.core.Keyword(null,"anchor","anchor",1549638489).cljs$core$IFn$_invoke$arity$1(app.state.current_route());
return app.features.guest.faq.load_faq_BANG_.cljs$core$IFn$_invoke$arity$1(anchor);
}),new cljs.core.Keyword(null,"component-did-update","component-did-update",-1468549173),(function (_,___$1){
var anchor = new cljs.core.Keyword(null,"anchor","anchor",1549638489).cljs$core$IFn$_invoke$arity$1(app.state.current_route());
var expanded = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app.state.feature_state),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"faq","faq",650618613),new cljs.core.Keyword(null,"expanded-anchor","expanded-anchor",1260403939)], null));
if((((!(clojure.string.blank_QMARK_(anchor)))) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(anchor,expanded)))){
return app.state.set_feature_slice_BANG_(new cljs.core.Keyword(null,"faq","faq",650618613),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"expanded-anchor","expanded-anchor",1260403939),anchor], null));
} else {
return null;
}
}),new cljs.core.Keyword(null,"reagent-render","reagent-render",-985383853),app.features.guest.faq.faq_view], null));
});

//# sourceMappingURL=app.features.guest.faq.js.map
