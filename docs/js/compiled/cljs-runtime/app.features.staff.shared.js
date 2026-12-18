goog.provide('app.features.staff.shared');
app.features.staff.shared.staff_logout_BANG_ = (function app$features$staff$shared$staff_logout_BANG_(){
app.state.clear_staff_session_BANG_();

return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/staff/login");
});
/**
 * Shell for isolated /staff moderation and administration panels.
 */
app.features.staff.shared.staff_panel_shell = (function app$features$staff$shared$staff_panel_shell(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20179 = arguments.length;
var i__5727__auto___20180 = (0);
while(true){
if((i__5727__auto___20180 < len__5726__auto___20179)){
args__5732__auto__.push((arguments[i__5727__auto___20180]));

var G__20181 = (i__5727__auto___20180 + (1));
i__5727__auto___20180 = G__20181;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return app.features.staff.shared.staff_panel_shell.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(app.features.staff.shared.staff_panel_shell.cljs$core$IFn$_invoke$arity$variadic = (function (p__20175,children){
var map__20176 = p__20175;
var map__20176__$1 = cljs.core.__destructure_map(map__20176);
var panel = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20176__$1,new cljs.core.Keyword(null,"panel","panel",-558637456));
var active_nav = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20176__$1,new cljs.core.Keyword(null,"active-nav","active-nav",-275650057));
var meta_text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__20176__$1,new cljs.core.Keyword(null,"meta-text","meta-text",-1707028486));
var sess = app.state.staff_session();
var roles = cljs.core.set(new cljs.core.Keyword(null,"roles","roles",143379530).cljs$core$IFn$_invoke$arity$1(sess));
var has_mod_QMARK_ = cljs.core.contains_QMARK_(roles,new cljs.core.Keyword(null,"moderator","moderator",2064262666));
var has_admin_QMARK_ = cljs.core.contains_QMARK_(roles,new cljs.core.Keyword(null,"admin","admin",-1239101627));
var dual_role_QMARK_ = ((has_mod_QMARK_) && (has_admin_QMARK_));
var panel_title = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(panel,new cljs.core.Keyword(null,"admin","admin",-1239101627)))?"\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435":"\u041C\u043E\u0434\u0435\u0440\u0430\u0446\u0438\u044F");
var nav_items = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(panel,new cljs.core.Keyword(null,"admin","admin",-1239101627)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"admin-search","admin-search",1608381245),new cljs.core.Keyword(null,"label","label",1718410804),"\u0410\u043A\u043A\u0430\u0443\u043D\u0442\u044B \u0438 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F",new cljs.core.Keyword(null,"active?","active?",459499776),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_nav,new cljs.core.Keyword(null,"admin-search","admin-search",1608381245)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/staff/admin/search");
})], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"admin-tariffs","admin-tariffs",-194929495),new cljs.core.Keyword(null,"label","label",1718410804),"\u0422\u0430\u0440\u0438\u0444\u044B \u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B",new cljs.core.Keyword(null,"active?","active?",459499776),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_nav,new cljs.core.Keyword(null,"admin-tariffs","admin-tariffs",-194929495)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/staff/admin/tariffs");
})], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"admin-payments","admin-payments",1951760467),new cljs.core.Keyword(null,"label","label",1718410804),"\u041F\u043B\u0430\u0442\u0435\u0436\u0438",new cljs.core.Keyword(null,"active?","active?",459499776),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_nav,new cljs.core.Keyword(null,"admin-payments","admin-payments",1951760467)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/staff/admin/payments");
})], null)], null):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"mod-queue","mod-queue",-746340205),new cljs.core.Keyword(null,"label","label",1718410804),"\u041E\u0447\u0435\u0440\u0435\u0434\u044C",new cljs.core.Keyword(null,"active?","active?",459499776),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_nav,new cljs.core.Keyword(null,"mod-queue","mod-queue",-746340205)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/staff/moderation/queue");
})], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"mod-search","mod-search",541312637),new cljs.core.Keyword(null,"label","label",1718410804),"\u041F\u043E\u0438\u0441\u043A",new cljs.core.Keyword(null,"active?","active?",459499776),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(active_nav,new cljs.core.Keyword(null,"mod-search","mod-search",541312637)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/staff/moderation/search");
})], null)], null));
var switch_label = ((dual_role_QMARK_)?((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(panel,new cljs.core.Keyword(null,"admin","admin",-1239101627)))?"\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u0432 \u041C\u043E\u0434\u0435\u0440\u0430\u0446\u0438\u044E":"\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u0432 \u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435"):null);
var on_switch = ((dual_role_QMARK_)?(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(panel,new cljs.core.Keyword(null,"admin","admin",-1239101627)))?"/staff/moderation/queue":"/staff/admin/search"));
}):null);
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.layout.shells.staff_layout,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"header-props","header-props",742830512),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"panel-title","panel-title",-936837195),panel_title,new cljs.core.Keyword(null,"nav-items","nav-items",1888876708),nav_items,new cljs.core.Keyword(null,"meta-text","meta-text",-1707028486),meta_text,new cljs.core.Keyword(null,"staff-name","staff-name",770857900),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(sess)),(cljs.core.truth_(new cljs.core.Keyword(null,"is-head?","is-head?",-494603468).cljs$core$IFn$_invoke$arity$1(sess))?" (\u0413\u043B\u0430\u0432. \u0430\u0434\u043C\u0438\u043D)":null)].join(''),new cljs.core.Keyword(null,"switch-label","switch-label",-1176201281),switch_label,new cljs.core.Keyword(null,"on-switch","on-switch",-2005657066),on_switch,new cljs.core.Keyword(null,"on-logout","on-logout",814324930),app.features.staff.shared.staff_logout_BANG_], null)], null)], null),children);
}));

(app.features.staff.shared.staff_panel_shell.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(app.features.staff.shared.staff_panel_shell.cljs$lang$applyTo = (function (seq20171){
var G__20173 = cljs.core.first(seq20171);
var seq20171__$1 = cljs.core.next(seq20171);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__20173,seq20171__$1);
}));

app.features.staff.shared.staff_home_page = (function app$features$staff$shared$staff_home_page(){
var sess = app.state.staff_session();
var roles = cljs.core.set(new cljs.core.Keyword(null,"roles","roles",143379530).cljs$core$IFn$_invoke$arity$1(sess));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.staff.shared.staff_panel_shell,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"panel","panel",-558637456),((cljs.core.contains_QMARK_(roles,new cljs.core.Keyword(null,"moderator","moderator",2064262666)))?new cljs.core.Keyword(null,"moderation","moderation",235258928):new cljs.core.Keyword(null,"admin","admin",-1239101627))], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"bg-surface-paper border border-line rounded-xl p-6 max-w-lg mx-auto space-y-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-page-title font-bold text-ink"], null),"\u041F\u0430\u043D\u0435\u043B\u044C \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u043E\u0432"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink-muted"], null),["\u0412\u044B \u0432\u043E\u0448\u043B\u0438 \u043A\u0430\u043A ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(sess)),"."].join('')], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"flex flex-wrap gap-2"], null),((cljs.core.contains_QMARK_(roles,new cljs.core.Keyword(null,"moderator","moderator",2064262666)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/staff/moderation/queue");
})], null),"\u041E\u0447\u0435\u0440\u0435\u0434\u044C \u043C\u043E\u0434\u0435\u0440\u0430\u0446\u0438\u0438"], null):null),((cljs.core.contains_QMARK_(roles,new cljs.core.Keyword(null,"admin","admin",-1239101627)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"secondary","secondary",-669381460),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/staff/admin/search");
})], null),"\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435"], null):null)], null)], null)], null);
});

//# sourceMappingURL=app.features.staff.shared.js.map
