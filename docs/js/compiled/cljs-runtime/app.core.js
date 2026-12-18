goog.provide('app.core');
if((typeof app !== 'undefined') && (typeof app.core !== 'undefined') && (typeof app.core.root !== 'undefined')){
} else {
app.core.root = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
app.core.not_found_page = (function app$core$not_found_page(route){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.guest.shared.guest_page_shell,cljs.core.PersistentArrayMap.EMPTY,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"py-8 text-center space-y-4"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"page-title","page-title",-915898735).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.typography)], null),"404 \u2014 \u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink-muted"], null),["\u041C\u0430\u0440\u0448\u0440\u0443\u0442 \u00AB",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(route)),"\u00BB \u043D\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442 \u0438\u043B\u0438 \u0431\u044B\u043B \u0443\u0434\u0430\u043B\u0451\u043D."].join('')], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"primary","primary",817773892),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/ru/astana");
})], null),"\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u043D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E"], null)], null)], null)], null);
});
app.core.forbidden_page = (function app$core$forbidden_page(route){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.layout.shells.staff_layout,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"header-props","header-props",742830512),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"nav-items","nav-items",1888876708),cljs.core.PersistentVector.EMPTY], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.alerts.error_banner,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"\u0414\u043E\u0441\u0442\u0443\u043F \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D",new cljs.core.Keyword(null,"message","message",-406056002),app.errors.user_message(new cljs.core.Keyword(null,"error","error",-978969032).cljs$core$IFn$_invoke$arity$1(route))], null)], null)], null);
});
app.core.stage_placeholder_page = (function app$core$stage_placeholder_page(route,title,description){
var zone = new cljs.core.Keyword(null,"zone","zone",2068674983).cljs$core$IFn$_invoke$arity$1(route);
var content = new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"section","section",-300141526),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"py-6 space-y-3"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"h1","h1",-1896887462),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.Keyword(null,"page-title","page-title",-915898735).cljs$core$IFn$_invoke$arity$1(app.ui.design_system.tokens.typography)], null),title], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-body text-ink-muted"], null),description], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"p","p",151049309),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"text-caption text-ink-muted"], null),["\u041C\u0430\u0440\u0448\u0440\u0443\u0442: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(route))," (",cljs.core.name(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(route)),")"].join('')], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.components.buttons.button,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"variant","variant",-424354234),new cljs.core.Keyword(null,"default","default",-1987822328),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return app.router.navigate_BANG_.cljs$core$IFn$_invoke$arity$1("/ru/astana");
})], null),"\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E"], null)], null)], null);
var G__20240 = zone;
var G__20240__$1 = (((G__20240 instanceof cljs.core.Keyword))?G__20240.fqn:null);
switch (G__20240__$1) {
case "staff":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.layout.shells.staff_layout,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"header-props","header-props",742830512),cljs.core.PersistentArrayMap.EMPTY], null),content], null);

break;
case "therapist":
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.ui.layout.shells.therapist_layout,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"header-props","header-props",742830512),cljs.core.PersistentArrayMap.EMPTY], null),content], null);

break;
default:
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.guest.shared.guest_page_shell,cljs.core.PersistentArrayMap.EMPTY,content], null);

}
});
app.core.root_component = (function app$core$root_component(){
var route = (function (){var or__5002__auto__ = app.state.current_route();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return app.router.resolve_route("/ru/astana",cljs.core.PersistentArrayMap.EMPTY);
}
})();
var G__20241 = new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(route);
var G__20241__$1 = (((G__20241 instanceof cljs.core.Keyword))?G__20241.fqn:null);
switch (G__20241__$1) {
case "guest/catalog":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.guest.home.home_page], null);

break;
case "guest/ad-detail":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.guest.ad_detail.ad_detail_page], null);

break;
case "guest/ad-report":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.guest.report.report_page], null);

break;
case "guest/faq":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.guest.faq.faq_page], null);

break;
case "guest/legal-doc":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.guest.legal_doc.legal_doc_page], null);

break;
case "not-found":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.core.not_found_page,route], null);

break;
case "forbidden":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.core.forbidden_page,route], null);

break;
case "therapist/login":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.auth.login_page], null);

break;
case "therapist/register":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.auth.register_page], null);

break;
case "therapist/recover":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.auth.recover_page], null);

break;
case "therapist/ads":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.ads.my_ads_page], null);

break;
case "therapist/ad-new":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.ads.ad_form_page,cljs.core.PersistentArrayMap.EMPTY], null);

break;
case "therapist/ad-detail":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.ads.ad_detail_page,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(route,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"ad-id","ad-id",751704740)], null))], null)], null);

break;
case "therapist/ad-edit":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.ads.ad_form_page,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(route,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"ad-id","ad-id",751704740)], null))], null)], null);

break;
case "therapist/ad-pay":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.pay.pay_page,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(route,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"ad-id","ad-id",751704740)], null)),new cljs.core.Keyword(null,"mode","mode",654403691),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(route,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"query","query",-1288509510),new cljs.core.Keyword(null,"mode","mode",654403691)], null))], null)], null);

break;
case "therapist/wallet":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.wallet.wallet_page], null);

break;
case "therapist/notifications":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.notifications.notifications_page], null);

break;
case "therapist/settings":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.therapist.settings.settings_page,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tab","tab",-559583621),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(route,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"query","query",-1288509510),new cljs.core.Keyword(null,"tab","tab",-559583621)], null))], null)], null);

break;
case "staff/login":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.staff.auth.staff_login_page], null);

break;
case "staff/home":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.staff.shared.staff_home_page], null);

break;
case "staff/moderation-queue":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.staff.moderation.moderation_queue_page], null);

break;
case "staff/moderation-ad":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.staff.moderation.moderation_ad_page,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ad-id","ad-id",751704740),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(route,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"ad-id","ad-id",751704740)], null))], null)], null);

break;
case "staff/moderation-search":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.staff.moderation.moderation_search_page], null);

break;
case "staff/admin-search":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.staff.admin_accounts.admin_search_page], null);

break;
case "staff/admin-account":
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.staff.admin_accounts.admin_account_page,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"account-id","account-id",-860833743),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(route,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"account-id","account-id",-860833743)], null))], null)], null);

break;
case "staff/admin-payments":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.staff.admin_ops.admin_payments_page], null);

break;
case "staff/admin-tariffs":
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.features.staff.admin_ops.admin_tariffs_page], null);

break;
default:
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.core.stage_placeholder_page,route,"\u0420\u0430\u0437\u0434\u0435\u043B \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F","\u042D\u043A\u0440\u0430\u043D \u0431\u0443\u0434\u0435\u0442 \u0440\u0435\u0430\u043B\u0438\u0437\u043E\u0432\u0430\u043D \u043D\u0430 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C \u044D\u0442\u0430\u043F\u0435."], null);

}
});
app.core.mount_root = (function app$core$mount_root(){
var temp__5823__auto__ = document.getElementById(app.config.root_element_id);
if(cljs.core.truth_(temp__5823__auto__)){
var el = temp__5823__auto__;
if(cljs.core.truth_(cljs.core.deref(app.core.root))){
} else {
cljs.core.reset_BANG_(app.core.root,reagent.dom.client.create_root(el));
}

return reagent.dom.client.render.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app.core.root),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [app.core.root_component], null));
} else {
return null;
}
});
app.core.init = (function app$core$init(){
app.router.start_BANG_();

return app.core.mount_root();
});
goog.exportSymbol('app.core.init', app.core.init);

//# sourceMappingURL=app.core.js.map
