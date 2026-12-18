goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async31756 = (function (f,blockable,meta31757){
this.f = f;
this.blockable = blockable;
this.meta31757 = meta31757;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async31756.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_31758,meta31757__$1){
var self__ = this;
var _31758__$1 = this;
return (new cljs.core.async.t_cljs$core$async31756(self__.f,self__.blockable,meta31757__$1));
}));

(cljs.core.async.t_cljs$core$async31756.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_31758){
var self__ = this;
var _31758__$1 = this;
return self__.meta31757;
}));

(cljs.core.async.t_cljs$core$async31756.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31756.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async31756.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async31756.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async31756.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta31757","meta31757",-2048637959,null)], null);
}));

(cljs.core.async.t_cljs$core$async31756.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async31756.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async31756");

(cljs.core.async.t_cljs$core$async31756.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async31756");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async31756.
 */
cljs.core.async.__GT_t_cljs$core$async31756 = (function cljs$core$async$__GT_t_cljs$core$async31756(f,blockable,meta31757){
return (new cljs.core.async.t_cljs$core$async31756(f,blockable,meta31757));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__31751 = arguments.length;
switch (G__31751) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async31756(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__31786 = arguments.length;
switch (G__31786) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error(["Assert failed: ","buffer must be supplied when transducer is","\n","buf-or-n"].join('')));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed. See chan for the semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__31802 = arguments.length;
switch (G__31802) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__31806 = arguments.length;
switch (G__31806) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_35676 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_35676) : fn1.call(null,val_35676));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_35676) : fn1.call(null,val_35676));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__31837 = arguments.length;
switch (G__31837) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5821__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5821__auto__)){
var ret = temp__5821__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5821__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5821__auto__)){
var retb = temp__5821__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5593__auto___35679 = n;
var x_35680 = (0);
while(true){
if((x_35680 < n__5593__auto___35679)){
(a[x_35680] = x_35680);

var G__35681 = (x_35680 + (1));
x_35680 = G__35681;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async31874 = (function (flag,meta31875){
this.flag = flag;
this.meta31875 = meta31875;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async31874.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_31876,meta31875__$1){
var self__ = this;
var _31876__$1 = this;
return (new cljs.core.async.t_cljs$core$async31874(self__.flag,meta31875__$1));
}));

(cljs.core.async.t_cljs$core$async31874.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_31876){
var self__ = this;
var _31876__$1 = this;
return self__.meta31875;
}));

(cljs.core.async.t_cljs$core$async31874.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31874.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async31874.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async31874.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async31874.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta31875","meta31875",1359596742,null)], null);
}));

(cljs.core.async.t_cljs$core$async31874.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async31874.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async31874");

(cljs.core.async.t_cljs$core$async31874.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async31874");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async31874.
 */
cljs.core.async.__GT_t_cljs$core$async31874 = (function cljs$core$async$__GT_t_cljs$core$async31874(flag,meta31875){
return (new cljs.core.async.t_cljs$core$async31874(flag,meta31875));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async31874(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async31909 = (function (flag,cb,meta31910){
this.flag = flag;
this.cb = cb;
this.meta31910 = meta31910;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async31909.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_31911,meta31910__$1){
var self__ = this;
var _31911__$1 = this;
return (new cljs.core.async.t_cljs$core$async31909(self__.flag,self__.cb,meta31910__$1));
}));

(cljs.core.async.t_cljs$core$async31909.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_31911){
var self__ = this;
var _31911__$1 = this;
return self__.meta31910;
}));

(cljs.core.async.t_cljs$core$async31909.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31909.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async31909.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async31909.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async31909.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta31910","meta31910",1480177616,null)], null);
}));

(cljs.core.async.t_cljs$core$async31909.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async31909.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async31909");

(cljs.core.async.t_cljs$core$async31909.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async31909");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async31909.
 */
cljs.core.async.__GT_t_cljs$core$async31909 = (function cljs$core$async$__GT_t_cljs$core$async31909(flag,cb,meta31910){
return (new cljs.core.async.t_cljs$core$async31909(flag,cb,meta31910));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async31909(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error(["Assert failed: ","alts must have at least one channel operation","\n","(pos? (count ports))"].join('')));
}

var flag = cljs.core.async.alt_flag();
var n = cljs.core.count(ports);
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null,(0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null,(1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,n,idxs,priority){
return (function (p1__31996_SHARP_){
var G__32034 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__31996_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__32034) : fret.call(null,G__32034));
});})(i,val,idx,port,wport,flag,n,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,n,idxs,priority){
return (function (p1__31997_SHARP_){
var G__32043 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__31997_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__32043) : fret.call(null,G__32043));
});})(i,idx,port,wport,flag,n,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5002__auto__ = wport;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return port;
}
})()], null));
} else {
var G__35689 = (i + (1));
i = G__35689;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5002__auto__ = ret;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5823__auto__ = (function (){var and__5000__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null);
if(cljs.core.truth_(and__5000__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null);
} else {
return and__5000__auto__;
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var got = temp__5823__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___35693 = arguments.length;
var i__5727__auto___35694 = (0);
while(true){
if((i__5727__auto___35694 < len__5726__auto___35693)){
args__5732__auto__.push((arguments[i__5727__auto___35694]));

var G__35695 = (i__5727__auto___35694 + (1));
i__5727__auto___35694 = G__35695;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__32075){
var map__32077 = p__32075;
var map__32077__$1 = cljs.core.__destructure_map(map__32077);
var opts = map__32077__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq32054){
var G__32055 = cljs.core.first(seq32054);
var seq32054__$1 = cljs.core.next(seq32054);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__32055,seq32054__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__32137 = arguments.length;
switch (G__32137) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__31633__auto___35705 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_32216){
var state_val_32217 = (state_32216[(1)]);
if((state_val_32217 === (7))){
var inst_32207 = (state_32216[(2)]);
var state_32216__$1 = state_32216;
var statearr_32237_35710 = state_32216__$1;
(statearr_32237_35710[(2)] = inst_32207);

(statearr_32237_35710[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32217 === (1))){
var state_32216__$1 = state_32216;
var statearr_32238_35712 = state_32216__$1;
(statearr_32238_35712[(2)] = null);

(statearr_32238_35712[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32217 === (4))){
var inst_32177 = (state_32216[(7)]);
var inst_32177__$1 = (state_32216[(2)]);
var inst_32181 = (inst_32177__$1 == null);
var state_32216__$1 = (function (){var statearr_32239 = state_32216;
(statearr_32239[(7)] = inst_32177__$1);

return statearr_32239;
})();
if(cljs.core.truth_(inst_32181)){
var statearr_32240_35714 = state_32216__$1;
(statearr_32240_35714[(1)] = (5));

} else {
var statearr_32241_35715 = state_32216__$1;
(statearr_32241_35715[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32217 === (13))){
var state_32216__$1 = state_32216;
var statearr_32243_35716 = state_32216__$1;
(statearr_32243_35716[(2)] = null);

(statearr_32243_35716[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32217 === (6))){
var inst_32177 = (state_32216[(7)]);
var state_32216__$1 = state_32216;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_32216__$1,(11),to,inst_32177);
} else {
if((state_val_32217 === (3))){
var inst_32209 = (state_32216[(2)]);
var state_32216__$1 = state_32216;
return cljs.core.async.impl.ioc_helpers.return_chan(state_32216__$1,inst_32209);
} else {
if((state_val_32217 === (12))){
var state_32216__$1 = state_32216;
var statearr_32246_35717 = state_32216__$1;
(statearr_32246_35717[(2)] = null);

(statearr_32246_35717[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32217 === (2))){
var state_32216__$1 = state_32216;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_32216__$1,(4),from);
} else {
if((state_val_32217 === (11))){
var inst_32195 = (state_32216[(2)]);
var state_32216__$1 = state_32216;
if(cljs.core.truth_(inst_32195)){
var statearr_32247_35719 = state_32216__$1;
(statearr_32247_35719[(1)] = (12));

} else {
var statearr_32248_35720 = state_32216__$1;
(statearr_32248_35720[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32217 === (9))){
var state_32216__$1 = state_32216;
var statearr_32249_35721 = state_32216__$1;
(statearr_32249_35721[(2)] = null);

(statearr_32249_35721[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32217 === (5))){
var state_32216__$1 = state_32216;
if(cljs.core.truth_(close_QMARK_)){
var statearr_32250_35722 = state_32216__$1;
(statearr_32250_35722[(1)] = (8));

} else {
var statearr_32251_35726 = state_32216__$1;
(statearr_32251_35726[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32217 === (14))){
var inst_32205 = (state_32216[(2)]);
var state_32216__$1 = state_32216;
var statearr_32252_35727 = state_32216__$1;
(statearr_32252_35727[(2)] = inst_32205);

(statearr_32252_35727[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32217 === (10))){
var inst_32192 = (state_32216[(2)]);
var state_32216__$1 = state_32216;
var statearr_32253_35728 = state_32216__$1;
(statearr_32253_35728[(2)] = inst_32192);

(statearr_32253_35728[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32217 === (8))){
var inst_32188 = cljs.core.async.close_BANG_(to);
var state_32216__$1 = state_32216;
var statearr_32254_35733 = state_32216__$1;
(statearr_32254_35733[(2)] = inst_32188);

(statearr_32254_35733[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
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
return (function() {
var cljs$core$async$state_machine__30317__auto__ = null;
var cljs$core$async$state_machine__30317__auto____0 = (function (){
var statearr_32262 = [null,null,null,null,null,null,null,null];
(statearr_32262[(0)] = cljs$core$async$state_machine__30317__auto__);

(statearr_32262[(1)] = (1));

return statearr_32262;
});
var cljs$core$async$state_machine__30317__auto____1 = (function (state_32216){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_32216);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e32263){var ex__30320__auto__ = e32263;
var statearr_32264_35736 = state_32216;
(statearr_32264_35736[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_32216[(4)]))){
var statearr_32266_35739 = state_32216;
(statearr_32266_35739[(1)] = cljs.core.first((state_32216[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35746 = state_32216;
state_32216 = G__35746;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$state_machine__30317__auto__ = function(state_32216){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30317__auto____1.call(this,state_32216);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30317__auto____0;
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30317__auto____1;
return cljs$core$async$state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_32270 = f__31634__auto__();
(statearr_32270[(6)] = c__31633__auto___35705);

return statearr_32270;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__32282){
var vec__32283 = p__32282;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32283,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32283,(1),null);
var job = vec__32283;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__31633__auto___35749 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_32297){
var state_val_32298 = (state_32297[(1)]);
if((state_val_32298 === (1))){
var state_32297__$1 = state_32297;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_32297__$1,(2),res,v);
} else {
if((state_val_32298 === (2))){
var inst_32290 = (state_32297[(2)]);
var inst_32295 = cljs.core.async.close_BANG_(res);
var state_32297__$1 = (function (){var statearr_32316 = state_32297;
(statearr_32316[(7)] = inst_32290);

return statearr_32316;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_32297__$1,inst_32295);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____0 = (function (){
var statearr_32323 = [null,null,null,null,null,null,null,null];
(statearr_32323[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__);

(statearr_32323[(1)] = (1));

return statearr_32323;
});
var cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____1 = (function (state_32297){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_32297);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e32324){var ex__30320__auto__ = e32324;
var statearr_32325_35756 = state_32297;
(statearr_32325_35756[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_32297[(4)]))){
var statearr_32330_35757 = state_32297;
(statearr_32330_35757[(1)] = cljs.core.first((state_32297[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35758 = state_32297;
state_32297 = G__35758;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__ = function(state_32297){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____1.call(this,state_32297);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_32339 = f__31634__auto__();
(statearr_32339[(6)] = c__31633__auto___35749);

return statearr_32339;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__32356){
var vec__32369 = p__32356;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32369,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__32369,(1),null);
var job = vec__32369;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null,v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5593__auto___35761 = n;
var __35762 = (0);
while(true){
if((__35762 < n__5593__auto___35761)){
var G__32394_35764 = type;
var G__32394_35765__$1 = (((G__32394_35764 instanceof cljs.core.Keyword))?G__32394_35764.fqn:null);
switch (G__32394_35765__$1) {
case "compute":
var c__31633__auto___35771 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__35762,c__31633__auto___35771,G__32394_35764,G__32394_35765__$1,n__5593__auto___35761,jobs,results,process__$1,async){
return (function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = ((function (__35762,c__31633__auto___35771,G__32394_35764,G__32394_35765__$1,n__5593__auto___35761,jobs,results,process__$1,async){
return (function (state_32432){
var state_val_32433 = (state_32432[(1)]);
if((state_val_32433 === (1))){
var state_32432__$1 = state_32432;
var statearr_32453_35772 = state_32432__$1;
(statearr_32453_35772[(2)] = null);

(statearr_32453_35772[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32433 === (2))){
var state_32432__$1 = state_32432;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_32432__$1,(4),jobs);
} else {
if((state_val_32433 === (3))){
var inst_32426 = (state_32432[(2)]);
var state_32432__$1 = state_32432;
return cljs.core.async.impl.ioc_helpers.return_chan(state_32432__$1,inst_32426);
} else {
if((state_val_32433 === (4))){
var inst_32412 = (state_32432[(2)]);
var inst_32418 = process__$1(inst_32412);
var state_32432__$1 = state_32432;
if(cljs.core.truth_(inst_32418)){
var statearr_32468_35774 = state_32432__$1;
(statearr_32468_35774[(1)] = (5));

} else {
var statearr_32469_35775 = state_32432__$1;
(statearr_32469_35775[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32433 === (5))){
var state_32432__$1 = state_32432;
var statearr_32470_35776 = state_32432__$1;
(statearr_32470_35776[(2)] = null);

(statearr_32470_35776[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32433 === (6))){
var state_32432__$1 = state_32432;
var statearr_32471_35778 = state_32432__$1;
(statearr_32471_35778[(2)] = null);

(statearr_32471_35778[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32433 === (7))){
var inst_32424 = (state_32432[(2)]);
var state_32432__$1 = state_32432;
var statearr_32472_35779 = state_32432__$1;
(statearr_32472_35779[(2)] = inst_32424);

(statearr_32472_35779[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__35762,c__31633__auto___35771,G__32394_35764,G__32394_35765__$1,n__5593__auto___35761,jobs,results,process__$1,async))
;
return ((function (__35762,switch__30316__auto__,c__31633__auto___35771,G__32394_35764,G__32394_35765__$1,n__5593__auto___35761,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____0 = (function (){
var statearr_32473 = [null,null,null,null,null,null,null];
(statearr_32473[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__);

(statearr_32473[(1)] = (1));

return statearr_32473;
});
var cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____1 = (function (state_32432){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_32432);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e32474){var ex__30320__auto__ = e32474;
var statearr_32475_35785 = state_32432;
(statearr_32475_35785[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_32432[(4)]))){
var statearr_32476_35786 = state_32432;
(statearr_32476_35786[(1)] = cljs.core.first((state_32432[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35796 = state_32432;
state_32432 = G__35796;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__ = function(state_32432){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____1.call(this,state_32432);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__;
})()
;})(__35762,switch__30316__auto__,c__31633__auto___35771,G__32394_35764,G__32394_35765__$1,n__5593__auto___35761,jobs,results,process__$1,async))
})();
var state__31635__auto__ = (function (){var statearr_32478 = f__31634__auto__();
(statearr_32478[(6)] = c__31633__auto___35771);

return statearr_32478;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
});})(__35762,c__31633__auto___35771,G__32394_35764,G__32394_35765__$1,n__5593__auto___35761,jobs,results,process__$1,async))
);


break;
case "async":
var c__31633__auto___35797 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__35762,c__31633__auto___35797,G__32394_35764,G__32394_35765__$1,n__5593__auto___35761,jobs,results,process__$1,async){
return (function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = ((function (__35762,c__31633__auto___35797,G__32394_35764,G__32394_35765__$1,n__5593__auto___35761,jobs,results,process__$1,async){
return (function (state_32496){
var state_val_32498 = (state_32496[(1)]);
if((state_val_32498 === (1))){
var state_32496__$1 = state_32496;
var statearr_32501_35799 = state_32496__$1;
(statearr_32501_35799[(2)] = null);

(statearr_32501_35799[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32498 === (2))){
var state_32496__$1 = state_32496;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_32496__$1,(4),jobs);
} else {
if((state_val_32498 === (3))){
var inst_32492 = (state_32496[(2)]);
var state_32496__$1 = state_32496;
return cljs.core.async.impl.ioc_helpers.return_chan(state_32496__$1,inst_32492);
} else {
if((state_val_32498 === (4))){
var inst_32483 = (state_32496[(2)]);
var inst_32484 = async(inst_32483);
var state_32496__$1 = state_32496;
if(cljs.core.truth_(inst_32484)){
var statearr_32505_35808 = state_32496__$1;
(statearr_32505_35808[(1)] = (5));

} else {
var statearr_32506_35809 = state_32496__$1;
(statearr_32506_35809[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32498 === (5))){
var state_32496__$1 = state_32496;
var statearr_32510_35810 = state_32496__$1;
(statearr_32510_35810[(2)] = null);

(statearr_32510_35810[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32498 === (6))){
var state_32496__$1 = state_32496;
var statearr_32516_35812 = state_32496__$1;
(statearr_32516_35812[(2)] = null);

(statearr_32516_35812[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32498 === (7))){
var inst_32490 = (state_32496[(2)]);
var state_32496__$1 = state_32496;
var statearr_32517_35814 = state_32496__$1;
(statearr_32517_35814[(2)] = inst_32490);

(statearr_32517_35814[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__35762,c__31633__auto___35797,G__32394_35764,G__32394_35765__$1,n__5593__auto___35761,jobs,results,process__$1,async))
;
return ((function (__35762,switch__30316__auto__,c__31633__auto___35797,G__32394_35764,G__32394_35765__$1,n__5593__auto___35761,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____0 = (function (){
var statearr_32521 = [null,null,null,null,null,null,null];
(statearr_32521[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__);

(statearr_32521[(1)] = (1));

return statearr_32521;
});
var cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____1 = (function (state_32496){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_32496);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e32522){var ex__30320__auto__ = e32522;
var statearr_32523_35818 = state_32496;
(statearr_32523_35818[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_32496[(4)]))){
var statearr_32524_35820 = state_32496;
(statearr_32524_35820[(1)] = cljs.core.first((state_32496[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35821 = state_32496;
state_32496 = G__35821;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__ = function(state_32496){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____1.call(this,state_32496);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__;
})()
;})(__35762,switch__30316__auto__,c__31633__auto___35797,G__32394_35764,G__32394_35765__$1,n__5593__auto___35761,jobs,results,process__$1,async))
})();
var state__31635__auto__ = (function (){var statearr_32529 = f__31634__auto__();
(statearr_32529[(6)] = c__31633__auto___35797);

return statearr_32529;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
});})(__35762,c__31633__auto___35797,G__32394_35764,G__32394_35765__$1,n__5593__auto___35761,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__32394_35765__$1)].join('')));

}

var G__35823 = (__35762 + (1));
__35762 = G__35823;
continue;
} else {
}
break;
}

var c__31633__auto___35824 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_32557){
var state_val_32558 = (state_32557[(1)]);
if((state_val_32558 === (7))){
var inst_32550 = (state_32557[(2)]);
var state_32557__$1 = state_32557;
var statearr_32559_35826 = state_32557__$1;
(statearr_32559_35826[(2)] = inst_32550);

(statearr_32559_35826[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32558 === (1))){
var state_32557__$1 = state_32557;
var statearr_32560_35827 = state_32557__$1;
(statearr_32560_35827[(2)] = null);

(statearr_32560_35827[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32558 === (4))){
var inst_32532 = (state_32557[(7)]);
var inst_32532__$1 = (state_32557[(2)]);
var inst_32533 = (inst_32532__$1 == null);
var state_32557__$1 = (function (){var statearr_32565 = state_32557;
(statearr_32565[(7)] = inst_32532__$1);

return statearr_32565;
})();
if(cljs.core.truth_(inst_32533)){
var statearr_32566_35828 = state_32557__$1;
(statearr_32566_35828[(1)] = (5));

} else {
var statearr_32567_35829 = state_32557__$1;
(statearr_32567_35829[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32558 === (6))){
var inst_32537 = (state_32557[(8)]);
var inst_32532 = (state_32557[(7)]);
var inst_32537__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_32539 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_32542 = [inst_32532,inst_32537__$1];
var inst_32543 = (new cljs.core.PersistentVector(null,2,(5),inst_32539,inst_32542,null));
var state_32557__$1 = (function (){var statearr_32569 = state_32557;
(statearr_32569[(8)] = inst_32537__$1);

return statearr_32569;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_32557__$1,(8),jobs,inst_32543);
} else {
if((state_val_32558 === (3))){
var inst_32552 = (state_32557[(2)]);
var state_32557__$1 = state_32557;
return cljs.core.async.impl.ioc_helpers.return_chan(state_32557__$1,inst_32552);
} else {
if((state_val_32558 === (2))){
var state_32557__$1 = state_32557;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_32557__$1,(4),from);
} else {
if((state_val_32558 === (9))){
var inst_32547 = (state_32557[(2)]);
var state_32557__$1 = (function (){var statearr_32571 = state_32557;
(statearr_32571[(9)] = inst_32547);

return statearr_32571;
})();
var statearr_32572_35831 = state_32557__$1;
(statearr_32572_35831[(2)] = null);

(statearr_32572_35831[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32558 === (5))){
var inst_32535 = cljs.core.async.close_BANG_(jobs);
var state_32557__$1 = state_32557;
var statearr_32574_35832 = state_32557__$1;
(statearr_32574_35832[(2)] = inst_32535);

(statearr_32574_35832[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32558 === (8))){
var inst_32537 = (state_32557[(8)]);
var inst_32545 = (state_32557[(2)]);
var state_32557__$1 = (function (){var statearr_32578 = state_32557;
(statearr_32578[(10)] = inst_32545);

return statearr_32578;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_32557__$1,(9),results,inst_32537);
} else {
return null;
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
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____0 = (function (){
var statearr_32582 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_32582[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__);

(statearr_32582[(1)] = (1));

return statearr_32582;
});
var cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____1 = (function (state_32557){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_32557);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e32588){var ex__30320__auto__ = e32588;
var statearr_32589_35833 = state_32557;
(statearr_32589_35833[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_32557[(4)]))){
var statearr_32590_35834 = state_32557;
(statearr_32590_35834[(1)] = cljs.core.first((state_32557[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35838 = state_32557;
state_32557 = G__35838;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__ = function(state_32557){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____1.call(this,state_32557);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_32591 = f__31634__auto__();
(statearr_32591[(6)] = c__31633__auto___35824);

return statearr_32591;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));


var c__31633__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_32644){
var state_val_32645 = (state_32644[(1)]);
if((state_val_32645 === (7))){
var inst_32639 = (state_32644[(2)]);
var state_32644__$1 = state_32644;
var statearr_32650_35846 = state_32644__$1;
(statearr_32650_35846[(2)] = inst_32639);

(statearr_32650_35846[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32645 === (20))){
var state_32644__$1 = state_32644;
var statearr_32651_35849 = state_32644__$1;
(statearr_32651_35849[(2)] = null);

(statearr_32651_35849[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32645 === (1))){
var state_32644__$1 = state_32644;
var statearr_32652_35850 = state_32644__$1;
(statearr_32652_35850[(2)] = null);

(statearr_32652_35850[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32645 === (4))){
var inst_32599 = (state_32644[(7)]);
var inst_32599__$1 = (state_32644[(2)]);
var inst_32602 = (inst_32599__$1 == null);
var state_32644__$1 = (function (){var statearr_32654 = state_32644;
(statearr_32654[(7)] = inst_32599__$1);

return statearr_32654;
})();
if(cljs.core.truth_(inst_32602)){
var statearr_32657_35853 = state_32644__$1;
(statearr_32657_35853[(1)] = (5));

} else {
var statearr_32659_35856 = state_32644__$1;
(statearr_32659_35856[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32645 === (15))){
var inst_32618 = (state_32644[(8)]);
var state_32644__$1 = state_32644;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_32644__$1,(18),to,inst_32618);
} else {
if((state_val_32645 === (21))){
var inst_32634 = (state_32644[(2)]);
var state_32644__$1 = state_32644;
var statearr_32662_35859 = state_32644__$1;
(statearr_32662_35859[(2)] = inst_32634);

(statearr_32662_35859[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32645 === (13))){
var inst_32636 = (state_32644[(2)]);
var state_32644__$1 = (function (){var statearr_32665 = state_32644;
(statearr_32665[(9)] = inst_32636);

return statearr_32665;
})();
var statearr_32666_35860 = state_32644__$1;
(statearr_32666_35860[(2)] = null);

(statearr_32666_35860[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32645 === (6))){
var inst_32599 = (state_32644[(7)]);
var state_32644__$1 = state_32644;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_32644__$1,(11),inst_32599);
} else {
if((state_val_32645 === (17))){
var inst_32629 = (state_32644[(2)]);
var state_32644__$1 = state_32644;
if(cljs.core.truth_(inst_32629)){
var statearr_32669_35869 = state_32644__$1;
(statearr_32669_35869[(1)] = (19));

} else {
var statearr_32670_35870 = state_32644__$1;
(statearr_32670_35870[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32645 === (3))){
var inst_32641 = (state_32644[(2)]);
var state_32644__$1 = state_32644;
return cljs.core.async.impl.ioc_helpers.return_chan(state_32644__$1,inst_32641);
} else {
if((state_val_32645 === (12))){
var inst_32615 = (state_32644[(10)]);
var state_32644__$1 = state_32644;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_32644__$1,(14),inst_32615);
} else {
if((state_val_32645 === (2))){
var state_32644__$1 = state_32644;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_32644__$1,(4),results);
} else {
if((state_val_32645 === (19))){
var state_32644__$1 = state_32644;
var statearr_32680_35875 = state_32644__$1;
(statearr_32680_35875[(2)] = null);

(statearr_32680_35875[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32645 === (11))){
var inst_32615 = (state_32644[(2)]);
var state_32644__$1 = (function (){var statearr_32689 = state_32644;
(statearr_32689[(10)] = inst_32615);

return statearr_32689;
})();
var statearr_32690_35876 = state_32644__$1;
(statearr_32690_35876[(2)] = null);

(statearr_32690_35876[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32645 === (9))){
var state_32644__$1 = state_32644;
var statearr_32699_35877 = state_32644__$1;
(statearr_32699_35877[(2)] = null);

(statearr_32699_35877[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32645 === (5))){
var state_32644__$1 = state_32644;
if(cljs.core.truth_(close_QMARK_)){
var statearr_32701_35878 = state_32644__$1;
(statearr_32701_35878[(1)] = (8));

} else {
var statearr_32702_35879 = state_32644__$1;
(statearr_32702_35879[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32645 === (14))){
var inst_32620 = (state_32644[(11)]);
var inst_32618 = (state_32644[(8)]);
var inst_32618__$1 = (state_32644[(2)]);
var inst_32619 = (inst_32618__$1 == null);
var inst_32620__$1 = cljs.core.not(inst_32619);
var state_32644__$1 = (function (){var statearr_32703 = state_32644;
(statearr_32703[(11)] = inst_32620__$1);

(statearr_32703[(8)] = inst_32618__$1);

return statearr_32703;
})();
if(inst_32620__$1){
var statearr_32704_35880 = state_32644__$1;
(statearr_32704_35880[(1)] = (15));

} else {
var statearr_32705_35881 = state_32644__$1;
(statearr_32705_35881[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32645 === (16))){
var inst_32620 = (state_32644[(11)]);
var state_32644__$1 = state_32644;
var statearr_32716_35882 = state_32644__$1;
(statearr_32716_35882[(2)] = inst_32620);

(statearr_32716_35882[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32645 === (10))){
var inst_32609 = (state_32644[(2)]);
var state_32644__$1 = state_32644;
var statearr_32724_35886 = state_32644__$1;
(statearr_32724_35886[(2)] = inst_32609);

(statearr_32724_35886[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32645 === (18))){
var inst_32626 = (state_32644[(2)]);
var state_32644__$1 = state_32644;
var statearr_32726_35887 = state_32644__$1;
(statearr_32726_35887[(2)] = inst_32626);

(statearr_32726_35887[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32645 === (8))){
var inst_32606 = cljs.core.async.close_BANG_(to);
var state_32644__$1 = state_32644;
var statearr_32734_35888 = state_32644__$1;
(statearr_32734_35888[(2)] = inst_32606);

(statearr_32734_35888[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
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
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____0 = (function (){
var statearr_32744 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_32744[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__);

(statearr_32744[(1)] = (1));

return statearr_32744;
});
var cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____1 = (function (state_32644){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_32644);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e32767){var ex__30320__auto__ = e32767;
var statearr_32768_35889 = state_32644;
(statearr_32768_35889[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_32644[(4)]))){
var statearr_32770_35890 = state_32644;
(statearr_32770_35890[(1)] = cljs.core.first((state_32644[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35891 = state_32644;
state_32644 = G__35891;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__ = function(state_32644){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____1.call(this,state_32644);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__30317__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_32773 = f__31634__auto__();
(statearr_32773[(6)] = c__31633__auto__);

return statearr_32773;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));

return c__31633__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__32779 = arguments.length;
switch (G__32779) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__32799 = arguments.length;
switch (G__32799) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__32818 = arguments.length;
switch (G__32818) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__31633__auto___35912 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_32862){
var state_val_32864 = (state_32862[(1)]);
if((state_val_32864 === (7))){
var inst_32852 = (state_32862[(2)]);
var state_32862__$1 = state_32862;
var statearr_32870_35917 = state_32862__$1;
(statearr_32870_35917[(2)] = inst_32852);

(statearr_32870_35917[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32864 === (1))){
var state_32862__$1 = state_32862;
var statearr_32875_35918 = state_32862__$1;
(statearr_32875_35918[(2)] = null);

(statearr_32875_35918[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32864 === (4))){
var inst_32830 = (state_32862[(7)]);
var inst_32830__$1 = (state_32862[(2)]);
var inst_32831 = (inst_32830__$1 == null);
var state_32862__$1 = (function (){var statearr_32879 = state_32862;
(statearr_32879[(7)] = inst_32830__$1);

return statearr_32879;
})();
if(cljs.core.truth_(inst_32831)){
var statearr_32880_35919 = state_32862__$1;
(statearr_32880_35919[(1)] = (5));

} else {
var statearr_32882_35920 = state_32862__$1;
(statearr_32882_35920[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32864 === (13))){
var state_32862__$1 = state_32862;
var statearr_32883_35921 = state_32862__$1;
(statearr_32883_35921[(2)] = null);

(statearr_32883_35921[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32864 === (6))){
var inst_32830 = (state_32862[(7)]);
var inst_32837 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_32830) : p.call(null,inst_32830));
var state_32862__$1 = state_32862;
if(cljs.core.truth_(inst_32837)){
var statearr_32885_35922 = state_32862__$1;
(statearr_32885_35922[(1)] = (9));

} else {
var statearr_32886_35927 = state_32862__$1;
(statearr_32886_35927[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32864 === (3))){
var inst_32854 = (state_32862[(2)]);
var state_32862__$1 = state_32862;
return cljs.core.async.impl.ioc_helpers.return_chan(state_32862__$1,inst_32854);
} else {
if((state_val_32864 === (12))){
var state_32862__$1 = state_32862;
var statearr_32890_35932 = state_32862__$1;
(statearr_32890_35932[(2)] = null);

(statearr_32890_35932[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32864 === (2))){
var state_32862__$1 = state_32862;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_32862__$1,(4),ch);
} else {
if((state_val_32864 === (11))){
var inst_32830 = (state_32862[(7)]);
var inst_32841 = (state_32862[(2)]);
var state_32862__$1 = state_32862;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_32862__$1,(8),inst_32841,inst_32830);
} else {
if((state_val_32864 === (9))){
var state_32862__$1 = state_32862;
var statearr_32895_35937 = state_32862__$1;
(statearr_32895_35937[(2)] = tc);

(statearr_32895_35937[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32864 === (5))){
var inst_32833 = cljs.core.async.close_BANG_(tc);
var inst_32835 = cljs.core.async.close_BANG_(fc);
var state_32862__$1 = (function (){var statearr_32898 = state_32862;
(statearr_32898[(8)] = inst_32833);

return statearr_32898;
})();
var statearr_32899_35938 = state_32862__$1;
(statearr_32899_35938[(2)] = inst_32835);

(statearr_32899_35938[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32864 === (14))){
var inst_32850 = (state_32862[(2)]);
var state_32862__$1 = state_32862;
var statearr_32902_35939 = state_32862__$1;
(statearr_32902_35939[(2)] = inst_32850);

(statearr_32902_35939[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32864 === (10))){
var state_32862__$1 = state_32862;
var statearr_32907_35940 = state_32862__$1;
(statearr_32907_35940[(2)] = fc);

(statearr_32907_35940[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32864 === (8))){
var inst_32843 = (state_32862[(2)]);
var state_32862__$1 = state_32862;
if(cljs.core.truth_(inst_32843)){
var statearr_32909_35942 = state_32862__$1;
(statearr_32909_35942[(1)] = (12));

} else {
var statearr_32910_35943 = state_32862__$1;
(statearr_32910_35943[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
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
return (function() {
var cljs$core$async$state_machine__30317__auto__ = null;
var cljs$core$async$state_machine__30317__auto____0 = (function (){
var statearr_32919 = [null,null,null,null,null,null,null,null,null];
(statearr_32919[(0)] = cljs$core$async$state_machine__30317__auto__);

(statearr_32919[(1)] = (1));

return statearr_32919;
});
var cljs$core$async$state_machine__30317__auto____1 = (function (state_32862){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_32862);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e32923){var ex__30320__auto__ = e32923;
var statearr_32924_35952 = state_32862;
(statearr_32924_35952[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_32862[(4)]))){
var statearr_32929_35953 = state_32862;
(statearr_32929_35953[(1)] = cljs.core.first((state_32862[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35958 = state_32862;
state_32862 = G__35958;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$state_machine__30317__auto__ = function(state_32862){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30317__auto____1.call(this,state_32862);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30317__auto____0;
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30317__auto____1;
return cljs$core$async$state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_32938 = f__31634__auto__();
(statearr_32938[(6)] = c__31633__auto___35912);

return statearr_32938;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__31633__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_32968){
var state_val_32969 = (state_32968[(1)]);
if((state_val_32969 === (7))){
var inst_32964 = (state_32968[(2)]);
var state_32968__$1 = state_32968;
var statearr_32970_35966 = state_32968__$1;
(statearr_32970_35966[(2)] = inst_32964);

(statearr_32970_35966[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32969 === (1))){
var inst_32945 = init;
var inst_32947 = inst_32945;
var state_32968__$1 = (function (){var statearr_32972 = state_32968;
(statearr_32972[(7)] = inst_32947);

return statearr_32972;
})();
var statearr_32973_35967 = state_32968__$1;
(statearr_32973_35967[(2)] = null);

(statearr_32973_35967[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32969 === (4))){
var inst_32950 = (state_32968[(8)]);
var inst_32950__$1 = (state_32968[(2)]);
var inst_32951 = (inst_32950__$1 == null);
var state_32968__$1 = (function (){var statearr_32977 = state_32968;
(statearr_32977[(8)] = inst_32950__$1);

return statearr_32977;
})();
if(cljs.core.truth_(inst_32951)){
var statearr_32978_35971 = state_32968__$1;
(statearr_32978_35971[(1)] = (5));

} else {
var statearr_32979_35972 = state_32968__$1;
(statearr_32979_35972[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32969 === (6))){
var inst_32947 = (state_32968[(7)]);
var inst_32954 = (state_32968[(9)]);
var inst_32950 = (state_32968[(8)]);
var inst_32954__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_32947,inst_32950) : f.call(null,inst_32947,inst_32950));
var inst_32955 = cljs.core.reduced_QMARK_(inst_32954__$1);
var state_32968__$1 = (function (){var statearr_32981 = state_32968;
(statearr_32981[(9)] = inst_32954__$1);

return statearr_32981;
})();
if(inst_32955){
var statearr_32982_35973 = state_32968__$1;
(statearr_32982_35973[(1)] = (8));

} else {
var statearr_32984_35974 = state_32968__$1;
(statearr_32984_35974[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32969 === (3))){
var inst_32966 = (state_32968[(2)]);
var state_32968__$1 = state_32968;
return cljs.core.async.impl.ioc_helpers.return_chan(state_32968__$1,inst_32966);
} else {
if((state_val_32969 === (2))){
var state_32968__$1 = state_32968;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_32968__$1,(4),ch);
} else {
if((state_val_32969 === (9))){
var inst_32954 = (state_32968[(9)]);
var inst_32947 = inst_32954;
var state_32968__$1 = (function (){var statearr_32993 = state_32968;
(statearr_32993[(7)] = inst_32947);

return statearr_32993;
})();
var statearr_32995_35980 = state_32968__$1;
(statearr_32995_35980[(2)] = null);

(statearr_32995_35980[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32969 === (5))){
var inst_32947 = (state_32968[(7)]);
var state_32968__$1 = state_32968;
var statearr_32999_35985 = state_32968__$1;
(statearr_32999_35985[(2)] = inst_32947);

(statearr_32999_35985[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32969 === (10))){
var inst_32962 = (state_32968[(2)]);
var state_32968__$1 = state_32968;
var statearr_33002_35986 = state_32968__$1;
(statearr_33002_35986[(2)] = inst_32962);

(statearr_33002_35986[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_32969 === (8))){
var inst_32954 = (state_32968[(9)]);
var inst_32958 = cljs.core.deref(inst_32954);
var state_32968__$1 = state_32968;
var statearr_33003_35989 = state_32968__$1;
(statearr_33003_35989[(2)] = inst_32958);

(statearr_33003_35989[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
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
return (function() {
var cljs$core$async$reduce_$_state_machine__30317__auto__ = null;
var cljs$core$async$reduce_$_state_machine__30317__auto____0 = (function (){
var statearr_33015 = [null,null,null,null,null,null,null,null,null,null];
(statearr_33015[(0)] = cljs$core$async$reduce_$_state_machine__30317__auto__);

(statearr_33015[(1)] = (1));

return statearr_33015;
});
var cljs$core$async$reduce_$_state_machine__30317__auto____1 = (function (state_32968){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_32968);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e33027){var ex__30320__auto__ = e33027;
var statearr_33029_35994 = state_32968;
(statearr_33029_35994[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_32968[(4)]))){
var statearr_33034_35995 = state_32968;
(statearr_33034_35995[(1)] = cljs.core.first((state_32968[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__35997 = state_32968;
state_32968 = G__35997;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__30317__auto__ = function(state_32968){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__30317__auto____1.call(this,state_32968);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__30317__auto____0;
cljs$core$async$reduce_$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__30317__auto____1;
return cljs$core$async$reduce_$_state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_33044 = f__31634__auto__();
(statearr_33044[(6)] = c__31633__auto__);

return statearr_33044;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));

return c__31633__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__31633__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_33059){
var state_val_33060 = (state_33059[(1)]);
if((state_val_33060 === (1))){
var inst_33052 = cljs.core.async.reduce(f__$1,init,ch);
var state_33059__$1 = state_33059;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_33059__$1,(2),inst_33052);
} else {
if((state_val_33060 === (2))){
var inst_33054 = (state_33059[(2)]);
var inst_33056 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_33054) : f__$1.call(null,inst_33054));
var state_33059__$1 = state_33059;
return cljs.core.async.impl.ioc_helpers.return_chan(state_33059__$1,inst_33056);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__30317__auto__ = null;
var cljs$core$async$transduce_$_state_machine__30317__auto____0 = (function (){
var statearr_33073 = [null,null,null,null,null,null,null];
(statearr_33073[(0)] = cljs$core$async$transduce_$_state_machine__30317__auto__);

(statearr_33073[(1)] = (1));

return statearr_33073;
});
var cljs$core$async$transduce_$_state_machine__30317__auto____1 = (function (state_33059){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_33059);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e33080){var ex__30320__auto__ = e33080;
var statearr_33083_36003 = state_33059;
(statearr_33083_36003[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_33059[(4)]))){
var statearr_33094_36004 = state_33059;
(statearr_33094_36004[(1)] = cljs.core.first((state_33059[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__36005 = state_33059;
state_33059 = G__36005;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__30317__auto__ = function(state_33059){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__30317__auto____1.call(this,state_33059);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__30317__auto____0;
cljs$core$async$transduce_$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__30317__auto____1;
return cljs$core$async$transduce_$_state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_33100 = f__31634__auto__();
(statearr_33100[(6)] = c__31633__auto__);

return statearr_33100;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));

return c__31633__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__33107 = arguments.length;
switch (G__33107) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__31633__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_33145){
var state_val_33147 = (state_33145[(1)]);
if((state_val_33147 === (7))){
var inst_33123 = (state_33145[(2)]);
var state_33145__$1 = state_33145;
var statearr_33157_36014 = state_33145__$1;
(statearr_33157_36014[(2)] = inst_33123);

(statearr_33157_36014[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33147 === (1))){
var inst_33117 = cljs.core.seq(coll);
var inst_33118 = inst_33117;
var state_33145__$1 = (function (){var statearr_33165 = state_33145;
(statearr_33165[(7)] = inst_33118);

return statearr_33165;
})();
var statearr_33166_36018 = state_33145__$1;
(statearr_33166_36018[(2)] = null);

(statearr_33166_36018[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33147 === (4))){
var inst_33118 = (state_33145[(7)]);
var inst_33121 = cljs.core.first(inst_33118);
var state_33145__$1 = state_33145;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_33145__$1,(7),ch,inst_33121);
} else {
if((state_val_33147 === (13))){
var inst_33137 = (state_33145[(2)]);
var state_33145__$1 = state_33145;
var statearr_33172_36025 = state_33145__$1;
(statearr_33172_36025[(2)] = inst_33137);

(statearr_33172_36025[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33147 === (6))){
var inst_33126 = (state_33145[(2)]);
var state_33145__$1 = state_33145;
if(cljs.core.truth_(inst_33126)){
var statearr_33175_36031 = state_33145__$1;
(statearr_33175_36031[(1)] = (8));

} else {
var statearr_33178_36032 = state_33145__$1;
(statearr_33178_36032[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33147 === (3))){
var inst_33143 = (state_33145[(2)]);
var state_33145__$1 = state_33145;
return cljs.core.async.impl.ioc_helpers.return_chan(state_33145__$1,inst_33143);
} else {
if((state_val_33147 === (12))){
var state_33145__$1 = state_33145;
var statearr_33184_36033 = state_33145__$1;
(statearr_33184_36033[(2)] = null);

(statearr_33184_36033[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33147 === (2))){
var inst_33118 = (state_33145[(7)]);
var state_33145__$1 = state_33145;
if(cljs.core.truth_(inst_33118)){
var statearr_33189_36034 = state_33145__$1;
(statearr_33189_36034[(1)] = (4));

} else {
var statearr_33193_36035 = state_33145__$1;
(statearr_33193_36035[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33147 === (11))){
var inst_33134 = cljs.core.async.close_BANG_(ch);
var state_33145__$1 = state_33145;
var statearr_33199_36036 = state_33145__$1;
(statearr_33199_36036[(2)] = inst_33134);

(statearr_33199_36036[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33147 === (9))){
var state_33145__$1 = state_33145;
if(cljs.core.truth_(close_QMARK_)){
var statearr_33202_36037 = state_33145__$1;
(statearr_33202_36037[(1)] = (11));

} else {
var statearr_33203_36038 = state_33145__$1;
(statearr_33203_36038[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33147 === (5))){
var inst_33118 = (state_33145[(7)]);
var state_33145__$1 = state_33145;
var statearr_33208_36041 = state_33145__$1;
(statearr_33208_36041[(2)] = inst_33118);

(statearr_33208_36041[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33147 === (10))){
var inst_33140 = (state_33145[(2)]);
var state_33145__$1 = state_33145;
var statearr_33216_36042 = state_33145__$1;
(statearr_33216_36042[(2)] = inst_33140);

(statearr_33216_36042[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33147 === (8))){
var inst_33118 = (state_33145[(7)]);
var inst_33129 = cljs.core.next(inst_33118);
var inst_33118__$1 = inst_33129;
var state_33145__$1 = (function (){var statearr_33220 = state_33145;
(statearr_33220[(7)] = inst_33118__$1);

return statearr_33220;
})();
var statearr_33221_36046 = state_33145__$1;
(statearr_33221_36046[(2)] = null);

(statearr_33221_36046[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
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
return (function() {
var cljs$core$async$state_machine__30317__auto__ = null;
var cljs$core$async$state_machine__30317__auto____0 = (function (){
var statearr_33232 = [null,null,null,null,null,null,null,null];
(statearr_33232[(0)] = cljs$core$async$state_machine__30317__auto__);

(statearr_33232[(1)] = (1));

return statearr_33232;
});
var cljs$core$async$state_machine__30317__auto____1 = (function (state_33145){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_33145);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e33235){var ex__30320__auto__ = e33235;
var statearr_33236_36050 = state_33145;
(statearr_33236_36050[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_33145[(4)]))){
var statearr_33237_36051 = state_33145;
(statearr_33237_36051[(1)] = cljs.core.first((state_33145[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__36052 = state_33145;
state_33145 = G__36052;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$state_machine__30317__auto__ = function(state_33145){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30317__auto____1.call(this,state_33145);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30317__auto____0;
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30317__auto____1;
return cljs$core$async$state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_33240 = f__31634__auto__();
(statearr_33240[(6)] = c__31633__auto__);

return statearr_33240;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));

return c__31633__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__33248 = arguments.length;
switch (G__33248) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_36058 = (function (_){
var x__5350__auto__ = (((_ == null))?null:_);
var m__5351__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5351__auto__.call(null,_));
} else {
var m__5349__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5349__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_36058(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_36059 = (function (m,ch,close_QMARK_){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5351__auto__.call(null,m,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5349__auto__.call(null,m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_36059(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_36065 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null,m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_36065(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_36066 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null,m));
} else {
var m__5349__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_36066(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async33298 = (function (ch,cs,meta33299){
this.ch = ch;
this.cs = cs;
this.meta33299 = meta33299;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async33298.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_33300,meta33299__$1){
var self__ = this;
var _33300__$1 = this;
return (new cljs.core.async.t_cljs$core$async33298(self__.ch,self__.cs,meta33299__$1));
}));

(cljs.core.async.t_cljs$core$async33298.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_33300){
var self__ = this;
var _33300__$1 = this;
return self__.meta33299;
}));

(cljs.core.async.t_cljs$core$async33298.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33298.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async33298.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33298.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async33298.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async33298.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async33298.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta33299","meta33299",-1730213020,null)], null);
}));

(cljs.core.async.t_cljs$core$async33298.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async33298.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async33298");

(cljs.core.async.t_cljs$core$async33298.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async33298");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async33298.
 */
cljs.core.async.__GT_t_cljs$core$async33298 = (function cljs$core$async$__GT_t_cljs$core$async33298(ch,cs,meta33299){
return (new cljs.core.async.t_cljs$core$async33298(ch,cs,meta33299));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async33298(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__31633__auto___36072 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_33467){
var state_val_33468 = (state_33467[(1)]);
if((state_val_33468 === (7))){
var inst_33461 = (state_33467[(2)]);
var state_33467__$1 = state_33467;
var statearr_33474_36074 = state_33467__$1;
(statearr_33474_36074[(2)] = inst_33461);

(statearr_33474_36074[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (20))){
var inst_33358 = (state_33467[(7)]);
var inst_33370 = cljs.core.first(inst_33358);
var inst_33371 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_33370,(0),null);
var inst_33372 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_33370,(1),null);
var state_33467__$1 = (function (){var statearr_33479 = state_33467;
(statearr_33479[(8)] = inst_33371);

return statearr_33479;
})();
if(cljs.core.truth_(inst_33372)){
var statearr_33480_36077 = state_33467__$1;
(statearr_33480_36077[(1)] = (22));

} else {
var statearr_33481_36078 = state_33467__$1;
(statearr_33481_36078[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (27))){
var inst_33401 = (state_33467[(9)]);
var inst_33409 = (state_33467[(10)]);
var inst_33323 = (state_33467[(11)]);
var inst_33403 = (state_33467[(12)]);
var inst_33409__$1 = cljs.core._nth(inst_33401,inst_33403);
var inst_33410 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_33409__$1,inst_33323,done);
var state_33467__$1 = (function (){var statearr_33487 = state_33467;
(statearr_33487[(10)] = inst_33409__$1);

return statearr_33487;
})();
if(cljs.core.truth_(inst_33410)){
var statearr_33490_36079 = state_33467__$1;
(statearr_33490_36079[(1)] = (30));

} else {
var statearr_33491_36080 = state_33467__$1;
(statearr_33491_36080[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (1))){
var state_33467__$1 = state_33467;
var statearr_33492_36081 = state_33467__$1;
(statearr_33492_36081[(2)] = null);

(statearr_33492_36081[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (24))){
var inst_33358 = (state_33467[(7)]);
var inst_33377 = (state_33467[(2)]);
var inst_33378 = cljs.core.next(inst_33358);
var inst_33332 = inst_33378;
var inst_33333 = null;
var inst_33334 = (0);
var inst_33335 = (0);
var state_33467__$1 = (function (){var statearr_33502 = state_33467;
(statearr_33502[(13)] = inst_33334);

(statearr_33502[(14)] = inst_33335);

(statearr_33502[(15)] = inst_33377);

(statearr_33502[(16)] = inst_33332);

(statearr_33502[(17)] = inst_33333);

return statearr_33502;
})();
var statearr_33504_36082 = state_33467__$1;
(statearr_33504_36082[(2)] = null);

(statearr_33504_36082[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (39))){
var state_33467__$1 = state_33467;
var statearr_33512_36083 = state_33467__$1;
(statearr_33512_36083[(2)] = null);

(statearr_33512_36083[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (4))){
var inst_33323 = (state_33467[(11)]);
var inst_33323__$1 = (state_33467[(2)]);
var inst_33324 = (inst_33323__$1 == null);
var state_33467__$1 = (function (){var statearr_33513 = state_33467;
(statearr_33513[(11)] = inst_33323__$1);

return statearr_33513;
})();
if(cljs.core.truth_(inst_33324)){
var statearr_33514_36084 = state_33467__$1;
(statearr_33514_36084[(1)] = (5));

} else {
var statearr_33515_36085 = state_33467__$1;
(statearr_33515_36085[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (15))){
var inst_33334 = (state_33467[(13)]);
var inst_33335 = (state_33467[(14)]);
var inst_33332 = (state_33467[(16)]);
var inst_33333 = (state_33467[(17)]);
var inst_33352 = (state_33467[(2)]);
var inst_33355 = (inst_33335 + (1));
var tmp33505 = inst_33334;
var tmp33506 = inst_33332;
var tmp33507 = inst_33333;
var inst_33332__$1 = tmp33506;
var inst_33333__$1 = tmp33507;
var inst_33334__$1 = tmp33505;
var inst_33335__$1 = inst_33355;
var state_33467__$1 = (function (){var statearr_33519 = state_33467;
(statearr_33519[(13)] = inst_33334__$1);

(statearr_33519[(14)] = inst_33335__$1);

(statearr_33519[(16)] = inst_33332__$1);

(statearr_33519[(18)] = inst_33352);

(statearr_33519[(17)] = inst_33333__$1);

return statearr_33519;
})();
var statearr_33521_36090 = state_33467__$1;
(statearr_33521_36090[(2)] = null);

(statearr_33521_36090[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (21))){
var inst_33381 = (state_33467[(2)]);
var state_33467__$1 = state_33467;
var statearr_33526_36091 = state_33467__$1;
(statearr_33526_36091[(2)] = inst_33381);

(statearr_33526_36091[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (31))){
var inst_33409 = (state_33467[(10)]);
var inst_33413 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_33409);
var state_33467__$1 = state_33467;
var statearr_33527_36102 = state_33467__$1;
(statearr_33527_36102[(2)] = inst_33413);

(statearr_33527_36102[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (32))){
var inst_33401 = (state_33467[(9)]);
var inst_33402 = (state_33467[(19)]);
var inst_33400 = (state_33467[(20)]);
var inst_33403 = (state_33467[(12)]);
var inst_33415 = (state_33467[(2)]);
var inst_33416 = (inst_33403 + (1));
var tmp33523 = inst_33401;
var tmp33524 = inst_33402;
var tmp33525 = inst_33400;
var inst_33400__$1 = tmp33525;
var inst_33401__$1 = tmp33523;
var inst_33402__$1 = tmp33524;
var inst_33403__$1 = inst_33416;
var state_33467__$1 = (function (){var statearr_33530 = state_33467;
(statearr_33530[(9)] = inst_33401__$1);

(statearr_33530[(19)] = inst_33402__$1);

(statearr_33530[(20)] = inst_33400__$1);

(statearr_33530[(12)] = inst_33403__$1);

(statearr_33530[(21)] = inst_33415);

return statearr_33530;
})();
var statearr_33533_36108 = state_33467__$1;
(statearr_33533_36108[(2)] = null);

(statearr_33533_36108[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (40))){
var inst_33431 = (state_33467[(22)]);
var inst_33436 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_33431);
var state_33467__$1 = state_33467;
var statearr_33535_36109 = state_33467__$1;
(statearr_33535_36109[(2)] = inst_33436);

(statearr_33535_36109[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (33))){
var inst_33419 = (state_33467[(23)]);
var inst_33421 = cljs.core.chunked_seq_QMARK_(inst_33419);
var state_33467__$1 = state_33467;
if(inst_33421){
var statearr_33544_36110 = state_33467__$1;
(statearr_33544_36110[(1)] = (36));

} else {
var statearr_33545_36111 = state_33467__$1;
(statearr_33545_36111[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (13))){
var inst_33346 = (state_33467[(24)]);
var inst_33349 = cljs.core.async.close_BANG_(inst_33346);
var state_33467__$1 = state_33467;
var statearr_33549_36112 = state_33467__$1;
(statearr_33549_36112[(2)] = inst_33349);

(statearr_33549_36112[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (22))){
var inst_33371 = (state_33467[(8)]);
var inst_33374 = cljs.core.async.close_BANG_(inst_33371);
var state_33467__$1 = state_33467;
var statearr_33553_36117 = state_33467__$1;
(statearr_33553_36117[(2)] = inst_33374);

(statearr_33553_36117[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (36))){
var inst_33419 = (state_33467[(23)]);
var inst_33424 = cljs.core.chunk_first(inst_33419);
var inst_33425 = cljs.core.chunk_rest(inst_33419);
var inst_33426 = cljs.core.count(inst_33424);
var inst_33400 = inst_33425;
var inst_33401 = inst_33424;
var inst_33402 = inst_33426;
var inst_33403 = (0);
var state_33467__$1 = (function (){var statearr_33555 = state_33467;
(statearr_33555[(9)] = inst_33401);

(statearr_33555[(19)] = inst_33402);

(statearr_33555[(20)] = inst_33400);

(statearr_33555[(12)] = inst_33403);

return statearr_33555;
})();
var statearr_33556_36118 = state_33467__$1;
(statearr_33556_36118[(2)] = null);

(statearr_33556_36118[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (41))){
var inst_33419 = (state_33467[(23)]);
var inst_33438 = (state_33467[(2)]);
var inst_33439 = cljs.core.next(inst_33419);
var inst_33400 = inst_33439;
var inst_33401 = null;
var inst_33402 = (0);
var inst_33403 = (0);
var state_33467__$1 = (function (){var statearr_33560 = state_33467;
(statearr_33560[(9)] = inst_33401);

(statearr_33560[(19)] = inst_33402);

(statearr_33560[(20)] = inst_33400);

(statearr_33560[(12)] = inst_33403);

(statearr_33560[(25)] = inst_33438);

return statearr_33560;
})();
var statearr_33562_36122 = state_33467__$1;
(statearr_33562_36122[(2)] = null);

(statearr_33562_36122[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (43))){
var state_33467__$1 = state_33467;
var statearr_33563_36123 = state_33467__$1;
(statearr_33563_36123[(2)] = null);

(statearr_33563_36123[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (29))){
var inst_33449 = (state_33467[(2)]);
var state_33467__$1 = state_33467;
var statearr_33564_36124 = state_33467__$1;
(statearr_33564_36124[(2)] = inst_33449);

(statearr_33564_36124[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (44))){
var inst_33458 = (state_33467[(2)]);
var state_33467__$1 = (function (){var statearr_33566 = state_33467;
(statearr_33566[(26)] = inst_33458);

return statearr_33566;
})();
var statearr_33567_36125 = state_33467__$1;
(statearr_33567_36125[(2)] = null);

(statearr_33567_36125[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (6))){
var inst_33392 = (state_33467[(27)]);
var inst_33391 = cljs.core.deref(cs);
var inst_33392__$1 = cljs.core.keys(inst_33391);
var inst_33393 = cljs.core.count(inst_33392__$1);
var inst_33394 = cljs.core.reset_BANG_(dctr,inst_33393);
var inst_33399 = cljs.core.seq(inst_33392__$1);
var inst_33400 = inst_33399;
var inst_33401 = null;
var inst_33402 = (0);
var inst_33403 = (0);
var state_33467__$1 = (function (){var statearr_33572 = state_33467;
(statearr_33572[(27)] = inst_33392__$1);

(statearr_33572[(9)] = inst_33401);

(statearr_33572[(19)] = inst_33402);

(statearr_33572[(20)] = inst_33400);

(statearr_33572[(12)] = inst_33403);

(statearr_33572[(28)] = inst_33394);

return statearr_33572;
})();
var statearr_33574_36130 = state_33467__$1;
(statearr_33574_36130[(2)] = null);

(statearr_33574_36130[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (28))){
var inst_33400 = (state_33467[(20)]);
var inst_33419 = (state_33467[(23)]);
var inst_33419__$1 = cljs.core.seq(inst_33400);
var state_33467__$1 = (function (){var statearr_33576 = state_33467;
(statearr_33576[(23)] = inst_33419__$1);

return statearr_33576;
})();
if(inst_33419__$1){
var statearr_33577_36134 = state_33467__$1;
(statearr_33577_36134[(1)] = (33));

} else {
var statearr_33578_36135 = state_33467__$1;
(statearr_33578_36135[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (25))){
var inst_33402 = (state_33467[(19)]);
var inst_33403 = (state_33467[(12)]);
var inst_33406 = (inst_33403 < inst_33402);
var inst_33407 = inst_33406;
var state_33467__$1 = state_33467;
if(cljs.core.truth_(inst_33407)){
var statearr_33579_36136 = state_33467__$1;
(statearr_33579_36136[(1)] = (27));

} else {
var statearr_33580_36137 = state_33467__$1;
(statearr_33580_36137[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (34))){
var state_33467__$1 = state_33467;
var statearr_33584_36138 = state_33467__$1;
(statearr_33584_36138[(2)] = null);

(statearr_33584_36138[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (17))){
var state_33467__$1 = state_33467;
var statearr_33586_36139 = state_33467__$1;
(statearr_33586_36139[(2)] = null);

(statearr_33586_36139[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (3))){
var inst_33464 = (state_33467[(2)]);
var state_33467__$1 = state_33467;
return cljs.core.async.impl.ioc_helpers.return_chan(state_33467__$1,inst_33464);
} else {
if((state_val_33468 === (12))){
var inst_33386 = (state_33467[(2)]);
var state_33467__$1 = state_33467;
var statearr_33593_36141 = state_33467__$1;
(statearr_33593_36141[(2)] = inst_33386);

(statearr_33593_36141[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (2))){
var state_33467__$1 = state_33467;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_33467__$1,(4),ch);
} else {
if((state_val_33468 === (23))){
var state_33467__$1 = state_33467;
var statearr_33601_36144 = state_33467__$1;
(statearr_33601_36144[(2)] = null);

(statearr_33601_36144[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (35))){
var inst_33447 = (state_33467[(2)]);
var state_33467__$1 = state_33467;
var statearr_33607_36145 = state_33467__$1;
(statearr_33607_36145[(2)] = inst_33447);

(statearr_33607_36145[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (19))){
var inst_33358 = (state_33467[(7)]);
var inst_33362 = cljs.core.chunk_first(inst_33358);
var inst_33363 = cljs.core.chunk_rest(inst_33358);
var inst_33364 = cljs.core.count(inst_33362);
var inst_33332 = inst_33363;
var inst_33333 = inst_33362;
var inst_33334 = inst_33364;
var inst_33335 = (0);
var state_33467__$1 = (function (){var statearr_33609 = state_33467;
(statearr_33609[(13)] = inst_33334);

(statearr_33609[(14)] = inst_33335);

(statearr_33609[(16)] = inst_33332);

(statearr_33609[(17)] = inst_33333);

return statearr_33609;
})();
var statearr_33612_36149 = state_33467__$1;
(statearr_33612_36149[(2)] = null);

(statearr_33612_36149[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (11))){
var inst_33332 = (state_33467[(16)]);
var inst_33358 = (state_33467[(7)]);
var inst_33358__$1 = cljs.core.seq(inst_33332);
var state_33467__$1 = (function (){var statearr_33615 = state_33467;
(statearr_33615[(7)] = inst_33358__$1);

return statearr_33615;
})();
if(inst_33358__$1){
var statearr_33616_36150 = state_33467__$1;
(statearr_33616_36150[(1)] = (16));

} else {
var statearr_33617_36151 = state_33467__$1;
(statearr_33617_36151[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (9))){
var inst_33388 = (state_33467[(2)]);
var state_33467__$1 = state_33467;
var statearr_33618_36152 = state_33467__$1;
(statearr_33618_36152[(2)] = inst_33388);

(statearr_33618_36152[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (5))){
var inst_33330 = cljs.core.deref(cs);
var inst_33331 = cljs.core.seq(inst_33330);
var inst_33332 = inst_33331;
var inst_33333 = null;
var inst_33334 = (0);
var inst_33335 = (0);
var state_33467__$1 = (function (){var statearr_33620 = state_33467;
(statearr_33620[(13)] = inst_33334);

(statearr_33620[(14)] = inst_33335);

(statearr_33620[(16)] = inst_33332);

(statearr_33620[(17)] = inst_33333);

return statearr_33620;
})();
var statearr_33621_36154 = state_33467__$1;
(statearr_33621_36154[(2)] = null);

(statearr_33621_36154[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (14))){
var state_33467__$1 = state_33467;
var statearr_33622_36155 = state_33467__$1;
(statearr_33622_36155[(2)] = null);

(statearr_33622_36155[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (45))){
var inst_33455 = (state_33467[(2)]);
var state_33467__$1 = state_33467;
var statearr_33623_36156 = state_33467__$1;
(statearr_33623_36156[(2)] = inst_33455);

(statearr_33623_36156[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (26))){
var inst_33392 = (state_33467[(27)]);
var inst_33451 = (state_33467[(2)]);
var inst_33452 = cljs.core.seq(inst_33392);
var state_33467__$1 = (function (){var statearr_33624 = state_33467;
(statearr_33624[(29)] = inst_33451);

return statearr_33624;
})();
if(inst_33452){
var statearr_33626_36158 = state_33467__$1;
(statearr_33626_36158[(1)] = (42));

} else {
var statearr_33627_36159 = state_33467__$1;
(statearr_33627_36159[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (16))){
var inst_33358 = (state_33467[(7)]);
var inst_33360 = cljs.core.chunked_seq_QMARK_(inst_33358);
var state_33467__$1 = state_33467;
if(inst_33360){
var statearr_33636_36160 = state_33467__$1;
(statearr_33636_36160[(1)] = (19));

} else {
var statearr_33638_36161 = state_33467__$1;
(statearr_33638_36161[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (38))){
var inst_33442 = (state_33467[(2)]);
var state_33467__$1 = state_33467;
var statearr_33642_36162 = state_33467__$1;
(statearr_33642_36162[(2)] = inst_33442);

(statearr_33642_36162[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (30))){
var state_33467__$1 = state_33467;
var statearr_33643_36164 = state_33467__$1;
(statearr_33643_36164[(2)] = null);

(statearr_33643_36164[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (10))){
var inst_33335 = (state_33467[(14)]);
var inst_33333 = (state_33467[(17)]);
var inst_33343 = cljs.core._nth(inst_33333,inst_33335);
var inst_33346 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_33343,(0),null);
var inst_33347 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_33343,(1),null);
var state_33467__$1 = (function (){var statearr_33646 = state_33467;
(statearr_33646[(24)] = inst_33346);

return statearr_33646;
})();
if(cljs.core.truth_(inst_33347)){
var statearr_33647_36168 = state_33467__$1;
(statearr_33647_36168[(1)] = (13));

} else {
var statearr_33648_36169 = state_33467__$1;
(statearr_33648_36169[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (18))){
var inst_33384 = (state_33467[(2)]);
var state_33467__$1 = state_33467;
var statearr_33649_36170 = state_33467__$1;
(statearr_33649_36170[(2)] = inst_33384);

(statearr_33649_36170[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (42))){
var state_33467__$1 = state_33467;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_33467__$1,(45),dchan);
} else {
if((state_val_33468 === (37))){
var inst_33323 = (state_33467[(11)]);
var inst_33419 = (state_33467[(23)]);
var inst_33431 = (state_33467[(22)]);
var inst_33431__$1 = cljs.core.first(inst_33419);
var inst_33432 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_33431__$1,inst_33323,done);
var state_33467__$1 = (function (){var statearr_33650 = state_33467;
(statearr_33650[(22)] = inst_33431__$1);

return statearr_33650;
})();
if(cljs.core.truth_(inst_33432)){
var statearr_33660_36171 = state_33467__$1;
(statearr_33660_36171[(1)] = (39));

} else {
var statearr_33661_36173 = state_33467__$1;
(statearr_33661_36173[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33468 === (8))){
var inst_33334 = (state_33467[(13)]);
var inst_33335 = (state_33467[(14)]);
var inst_33337 = (inst_33335 < inst_33334);
var inst_33338 = inst_33337;
var state_33467__$1 = state_33467;
if(cljs.core.truth_(inst_33338)){
var statearr_33664_36175 = state_33467__$1;
(statearr_33664_36175[(1)] = (10));

} else {
var statearr_33665_36176 = state_33467__$1;
(statearr_33665_36176[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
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
return (function() {
var cljs$core$async$mult_$_state_machine__30317__auto__ = null;
var cljs$core$async$mult_$_state_machine__30317__auto____0 = (function (){
var statearr_33669 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_33669[(0)] = cljs$core$async$mult_$_state_machine__30317__auto__);

(statearr_33669[(1)] = (1));

return statearr_33669;
});
var cljs$core$async$mult_$_state_machine__30317__auto____1 = (function (state_33467){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_33467);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e33674){var ex__30320__auto__ = e33674;
var statearr_33675_36183 = state_33467;
(statearr_33675_36183[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_33467[(4)]))){
var statearr_33678_36184 = state_33467;
(statearr_33678_36184[(1)] = cljs.core.first((state_33467[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__36185 = state_33467;
state_33467 = G__36185;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__30317__auto__ = function(state_33467){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__30317__auto____1.call(this,state_33467);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__30317__auto____0;
cljs$core$async$mult_$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__30317__auto____1;
return cljs$core$async$mult_$_state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_33684 = f__31634__auto__();
(statearr_33684[(6)] = c__31633__auto___36072);

return statearr_33684;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__33694 = arguments.length;
switch (G__33694) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_36189 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null,m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_36189(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_36193 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null,m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_36193(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_36198 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null,m));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_36198(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_36202 = (function (m,state_map){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5351__auto__.call(null,m,state_map));
} else {
var m__5349__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5349__auto__.call(null,m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_36202(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_36203 = (function (m,mode){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5351__auto__.call(null,m,mode));
} else {
var m__5349__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5349__auto__.call(null,m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_36203(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___36206 = arguments.length;
var i__5727__auto___36207 = (0);
while(true){
if((i__5727__auto___36207 < len__5726__auto___36206)){
args__5732__auto__.push((arguments[i__5727__auto___36207]));

var G__36209 = (i__5727__auto___36207 + (1));
i__5727__auto___36207 = G__36209;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__33737){
var map__33738 = p__33737;
var map__33738__$1 = cljs.core.__destructure_map(map__33738);
var opts = map__33738__$1;
var statearr_33739_36215 = state;
(statearr_33739_36215[(1)] = cont_block);


var temp__5823__auto__ = cljs.core.async.do_alts((function (val){
var statearr_33741_36216 = state;
(statearr_33741_36216[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5823__auto__)){
var cb = temp__5823__auto__;
var statearr_33744_36217 = state;
(statearr_33744_36217[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq33731){
var G__33732 = cljs.core.first(seq33731);
var seq33731__$1 = cljs.core.next(seq33731);
var G__33733 = cljs.core.first(seq33731__$1);
var seq33731__$2 = cljs.core.next(seq33731__$1);
var G__33734 = cljs.core.first(seq33731__$2);
var seq33731__$3 = cljs.core.next(seq33731__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__33732,G__33733,G__33734,seq33731__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async33762 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta33763){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta33763 = meta33763;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async33762.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_33764,meta33763__$1){
var self__ = this;
var _33764__$1 = this;
return (new cljs.core.async.t_cljs$core$async33762(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta33763__$1));
}));

(cljs.core.async.t_cljs$core$async33762.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_33764){
var self__ = this;
var _33764__$1 = this;
return self__.meta33763;
}));

(cljs.core.async.t_cljs$core$async33762.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33762.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async33762.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async33762.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async33762.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async33762.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async33762.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async33762.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async33762.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta33763","meta33763",-187457009,null)], null);
}));

(cljs.core.async.t_cljs$core$async33762.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async33762.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async33762");

(cljs.core.async.t_cljs$core$async33762.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async33762");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async33762.
 */
cljs.core.async.__GT_t_cljs$core$async33762 = (function cljs$core$async$__GT_t_cljs$core$async33762(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta33763){
return (new cljs.core.async.t_cljs$core$async33762(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta33763));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null,v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && ((!(cljs.core.empty_QMARK_(solos))))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async33762(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__31633__auto___36238 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_33853){
var state_val_33854 = (state_33853[(1)]);
if((state_val_33854 === (7))){
var inst_33813 = (state_33853[(2)]);
var state_33853__$1 = state_33853;
if(cljs.core.truth_(inst_33813)){
var statearr_33860_36239 = state_33853__$1;
(statearr_33860_36239[(1)] = (8));

} else {
var statearr_33861_36241 = state_33853__$1;
(statearr_33861_36241[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (20))){
var inst_33803 = (state_33853[(7)]);
var state_33853__$1 = state_33853;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_33853__$1,(23),out,inst_33803);
} else {
if((state_val_33854 === (1))){
var inst_33783 = calc_state();
var inst_33787 = cljs.core.__destructure_map(inst_33783);
var inst_33788 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_33787,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_33789 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_33787,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_33790 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_33787,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_33791 = inst_33783;
var state_33853__$1 = (function (){var statearr_33867 = state_33853;
(statearr_33867[(8)] = inst_33791);

(statearr_33867[(9)] = inst_33790);

(statearr_33867[(10)] = inst_33788);

(statearr_33867[(11)] = inst_33789);

return statearr_33867;
})();
var statearr_33870_36246 = state_33853__$1;
(statearr_33870_36246[(2)] = null);

(statearr_33870_36246[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (24))){
var inst_33794 = (state_33853[(12)]);
var inst_33791 = inst_33794;
var state_33853__$1 = (function (){var statearr_33871 = state_33853;
(statearr_33871[(8)] = inst_33791);

return statearr_33871;
})();
var statearr_33872_36247 = state_33853__$1;
(statearr_33872_36247[(2)] = null);

(statearr_33872_36247[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (4))){
var inst_33803 = (state_33853[(7)]);
var inst_33808 = (state_33853[(13)]);
var inst_33802 = (state_33853[(2)]);
var inst_33803__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_33802,(0),null);
var inst_33804 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_33802,(1),null);
var inst_33808__$1 = (inst_33803__$1 == null);
var state_33853__$1 = (function (){var statearr_33876 = state_33853;
(statearr_33876[(7)] = inst_33803__$1);

(statearr_33876[(13)] = inst_33808__$1);

(statearr_33876[(14)] = inst_33804);

return statearr_33876;
})();
if(cljs.core.truth_(inst_33808__$1)){
var statearr_33883_36257 = state_33853__$1;
(statearr_33883_36257[(1)] = (5));

} else {
var statearr_33884_36258 = state_33853__$1;
(statearr_33884_36258[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (15))){
var inst_33827 = (state_33853[(15)]);
var inst_33795 = (state_33853[(16)]);
var inst_33827__$1 = cljs.core.empty_QMARK_(inst_33795);
var state_33853__$1 = (function (){var statearr_33888 = state_33853;
(statearr_33888[(15)] = inst_33827__$1);

return statearr_33888;
})();
if(inst_33827__$1){
var statearr_33889_36259 = state_33853__$1;
(statearr_33889_36259[(1)] = (17));

} else {
var statearr_33890_36260 = state_33853__$1;
(statearr_33890_36260[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (21))){
var inst_33794 = (state_33853[(12)]);
var inst_33791 = inst_33794;
var state_33853__$1 = (function (){var statearr_33892 = state_33853;
(statearr_33892[(8)] = inst_33791);

return statearr_33892;
})();
var statearr_33898_36262 = state_33853__$1;
(statearr_33898_36262[(2)] = null);

(statearr_33898_36262[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (13))){
var inst_33820 = (state_33853[(2)]);
var inst_33821 = calc_state();
var inst_33791 = inst_33821;
var state_33853__$1 = (function (){var statearr_33899 = state_33853;
(statearr_33899[(17)] = inst_33820);

(statearr_33899[(8)] = inst_33791);

return statearr_33899;
})();
var statearr_33900_36263 = state_33853__$1;
(statearr_33900_36263[(2)] = null);

(statearr_33900_36263[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (22))){
var inst_33847 = (state_33853[(2)]);
var state_33853__$1 = state_33853;
var statearr_33901_36264 = state_33853__$1;
(statearr_33901_36264[(2)] = inst_33847);

(statearr_33901_36264[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (6))){
var inst_33804 = (state_33853[(14)]);
var inst_33811 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_33804,change);
var state_33853__$1 = state_33853;
var statearr_33902_36266 = state_33853__$1;
(statearr_33902_36266[(2)] = inst_33811);

(statearr_33902_36266[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (25))){
var state_33853__$1 = state_33853;
var statearr_33909_36267 = state_33853__$1;
(statearr_33909_36267[(2)] = null);

(statearr_33909_36267[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (17))){
var inst_33796 = (state_33853[(18)]);
var inst_33804 = (state_33853[(14)]);
var inst_33829 = (inst_33796.cljs$core$IFn$_invoke$arity$1 ? inst_33796.cljs$core$IFn$_invoke$arity$1(inst_33804) : inst_33796.call(null,inst_33804));
var inst_33830 = cljs.core.not(inst_33829);
var state_33853__$1 = state_33853;
var statearr_33910_36268 = state_33853__$1;
(statearr_33910_36268[(2)] = inst_33830);

(statearr_33910_36268[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (3))){
var inst_33851 = (state_33853[(2)]);
var state_33853__$1 = state_33853;
return cljs.core.async.impl.ioc_helpers.return_chan(state_33853__$1,inst_33851);
} else {
if((state_val_33854 === (12))){
var state_33853__$1 = state_33853;
var statearr_33920_36269 = state_33853__$1;
(statearr_33920_36269[(2)] = null);

(statearr_33920_36269[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (2))){
var inst_33791 = (state_33853[(8)]);
var inst_33794 = (state_33853[(12)]);
var inst_33794__$1 = cljs.core.__destructure_map(inst_33791);
var inst_33795 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_33794__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_33796 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_33794__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_33797 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_33794__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_33853__$1 = (function (){var statearr_33922 = state_33853;
(statearr_33922[(18)] = inst_33796);

(statearr_33922[(12)] = inst_33794__$1);

(statearr_33922[(16)] = inst_33795);

return statearr_33922;
})();
return cljs.core.async.ioc_alts_BANG_(state_33853__$1,(4),inst_33797);
} else {
if((state_val_33854 === (23))){
var inst_33838 = (state_33853[(2)]);
var state_33853__$1 = state_33853;
if(cljs.core.truth_(inst_33838)){
var statearr_33924_36272 = state_33853__$1;
(statearr_33924_36272[(1)] = (24));

} else {
var statearr_33925_36274 = state_33853__$1;
(statearr_33925_36274[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (19))){
var inst_33833 = (state_33853[(2)]);
var state_33853__$1 = state_33853;
var statearr_33930_36276 = state_33853__$1;
(statearr_33930_36276[(2)] = inst_33833);

(statearr_33930_36276[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (11))){
var inst_33804 = (state_33853[(14)]);
var inst_33817 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_33804);
var state_33853__$1 = state_33853;
var statearr_33936_36277 = state_33853__$1;
(statearr_33936_36277[(2)] = inst_33817);

(statearr_33936_36277[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (9))){
var inst_33824 = (state_33853[(19)]);
var inst_33804 = (state_33853[(14)]);
var inst_33795 = (state_33853[(16)]);
var inst_33824__$1 = (inst_33795.cljs$core$IFn$_invoke$arity$1 ? inst_33795.cljs$core$IFn$_invoke$arity$1(inst_33804) : inst_33795.call(null,inst_33804));
var state_33853__$1 = (function (){var statearr_33940 = state_33853;
(statearr_33940[(19)] = inst_33824__$1);

return statearr_33940;
})();
if(cljs.core.truth_(inst_33824__$1)){
var statearr_33941_36278 = state_33853__$1;
(statearr_33941_36278[(1)] = (14));

} else {
var statearr_33942_36279 = state_33853__$1;
(statearr_33942_36279[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (5))){
var inst_33808 = (state_33853[(13)]);
var state_33853__$1 = state_33853;
var statearr_33946_36281 = state_33853__$1;
(statearr_33946_36281[(2)] = inst_33808);

(statearr_33946_36281[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (14))){
var inst_33824 = (state_33853[(19)]);
var state_33853__$1 = state_33853;
var statearr_33947_36285 = state_33853__$1;
(statearr_33947_36285[(2)] = inst_33824);

(statearr_33947_36285[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (26))){
var inst_33843 = (state_33853[(2)]);
var state_33853__$1 = state_33853;
var statearr_33953_36286 = state_33853__$1;
(statearr_33953_36286[(2)] = inst_33843);

(statearr_33953_36286[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (16))){
var inst_33835 = (state_33853[(2)]);
var state_33853__$1 = state_33853;
if(cljs.core.truth_(inst_33835)){
var statearr_33962_36287 = state_33853__$1;
(statearr_33962_36287[(1)] = (20));

} else {
var statearr_33963_36288 = state_33853__$1;
(statearr_33963_36288[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (10))){
var inst_33849 = (state_33853[(2)]);
var state_33853__$1 = state_33853;
var statearr_33964_36293 = state_33853__$1;
(statearr_33964_36293[(2)] = inst_33849);

(statearr_33964_36293[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (18))){
var inst_33827 = (state_33853[(15)]);
var state_33853__$1 = state_33853;
var statearr_33966_36297 = state_33853__$1;
(statearr_33966_36297[(2)] = inst_33827);

(statearr_33966_36297[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_33854 === (8))){
var inst_33803 = (state_33853[(7)]);
var inst_33815 = (inst_33803 == null);
var state_33853__$1 = state_33853;
if(cljs.core.truth_(inst_33815)){
var statearr_33969_36307 = state_33853__$1;
(statearr_33969_36307[(1)] = (11));

} else {
var statearr_33970_36309 = state_33853__$1;
(statearr_33970_36309[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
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
return (function() {
var cljs$core$async$mix_$_state_machine__30317__auto__ = null;
var cljs$core$async$mix_$_state_machine__30317__auto____0 = (function (){
var statearr_33978 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_33978[(0)] = cljs$core$async$mix_$_state_machine__30317__auto__);

(statearr_33978[(1)] = (1));

return statearr_33978;
});
var cljs$core$async$mix_$_state_machine__30317__auto____1 = (function (state_33853){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_33853);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e33979){var ex__30320__auto__ = e33979;
var statearr_33981_36319 = state_33853;
(statearr_33981_36319[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_33853[(4)]))){
var statearr_33982_36324 = state_33853;
(statearr_33982_36324[(1)] = cljs.core.first((state_33853[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__36329 = state_33853;
state_33853 = G__36329;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__30317__auto__ = function(state_33853){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__30317__auto____1.call(this,state_33853);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__30317__auto____0;
cljs$core$async$mix_$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__30317__auto____1;
return cljs$core$async$mix_$_state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_33983 = f__31634__auto__();
(statearr_33983[(6)] = c__31633__auto___36238);

return statearr_33983;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_36343 = (function (p,v,ch,close_QMARK_){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5351__auto__.call(null,p,v,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5349__auto__.call(null,p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_36343(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_36351 = (function (p,v,ch){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5351__auto__.call(null,p,v,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5349__auto__.call(null,p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_36351(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_36355 = (function() {
var G__36357 = null;
var G__36357__1 = (function (p){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5351__auto__.call(null,p));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5349__auto__.call(null,p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__36357__2 = (function (p,v){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5351__auto__.call(null,p,v));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5349__auto__.call(null,p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__36357 = function(p,v){
switch(arguments.length){
case 1:
return G__36357__1.call(this,p);
case 2:
return G__36357__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__36357.cljs$core$IFn$_invoke$arity$1 = G__36357__1;
G__36357.cljs$core$IFn$_invoke$arity$2 = G__36357__2;
return G__36357;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__34026 = arguments.length;
switch (G__34026) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_36355(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_36355(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async34042 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta34043){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta34043 = meta34043;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async34042.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_34044,meta34043__$1){
var self__ = this;
var _34044__$1 = this;
return (new cljs.core.async.t_cljs$core$async34042(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta34043__$1));
}));

(cljs.core.async.t_cljs$core$async34042.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_34044){
var self__ = this;
var _34044__$1 = this;
return self__.meta34043;
}));

(cljs.core.async.t_cljs$core$async34042.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async34042.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async34042.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async34042.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async34042.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5823__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5823__auto__)){
var m = temp__5823__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async34042.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async34042.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async34042.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta34043","meta34043",676543564,null)], null);
}));

(cljs.core.async.t_cljs$core$async34042.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async34042.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async34042");

(cljs.core.async.t_cljs$core$async34042.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async34042");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async34042.
 */
cljs.core.async.__GT_t_cljs$core$async34042 = (function cljs$core$async$__GT_t_cljs$core$async34042(ch,topic_fn,buf_fn,mults,ensure_mult,meta34043){
return (new cljs.core.async.t_cljs$core$async34042(ch,topic_fn,buf_fn,mults,ensure_mult,meta34043));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__34034 = arguments.length;
switch (G__34034) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__34032_SHARP_){
if(cljs.core.truth_((p1__34032_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__34032_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__34032_SHARP_.call(null,topic)))){
return p1__34032_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__34032_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async34042(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__31633__auto___36374 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_34171){
var state_val_34172 = (state_34171[(1)]);
if((state_val_34172 === (7))){
var inst_34165 = (state_34171[(2)]);
var state_34171__$1 = state_34171;
var statearr_34183_36378 = state_34171__$1;
(statearr_34183_36378[(2)] = inst_34165);

(statearr_34183_36378[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (20))){
var state_34171__$1 = state_34171;
var statearr_34185_36380 = state_34171__$1;
(statearr_34185_36380[(2)] = null);

(statearr_34185_36380[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (1))){
var state_34171__$1 = state_34171;
var statearr_34188_36382 = state_34171__$1;
(statearr_34188_36382[(2)] = null);

(statearr_34188_36382[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (24))){
var inst_34135 = (state_34171[(7)]);
var inst_34154 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_34135);
var state_34171__$1 = state_34171;
var statearr_34189_36386 = state_34171__$1;
(statearr_34189_36386[(2)] = inst_34154);

(statearr_34189_36386[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (4))){
var inst_34074 = (state_34171[(8)]);
var inst_34074__$1 = (state_34171[(2)]);
var inst_34075 = (inst_34074__$1 == null);
var state_34171__$1 = (function (){var statearr_34192 = state_34171;
(statearr_34192[(8)] = inst_34074__$1);

return statearr_34192;
})();
if(cljs.core.truth_(inst_34075)){
var statearr_34193_36389 = state_34171__$1;
(statearr_34193_36389[(1)] = (5));

} else {
var statearr_34194_36390 = state_34171__$1;
(statearr_34194_36390[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (15))){
var inst_34127 = (state_34171[(2)]);
var state_34171__$1 = state_34171;
var statearr_34195_36392 = state_34171__$1;
(statearr_34195_36392[(2)] = inst_34127);

(statearr_34195_36392[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (21))){
var inst_34159 = (state_34171[(2)]);
var state_34171__$1 = (function (){var statearr_34196 = state_34171;
(statearr_34196[(9)] = inst_34159);

return statearr_34196;
})();
var statearr_34197_36398 = state_34171__$1;
(statearr_34197_36398[(2)] = null);

(statearr_34197_36398[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (13))){
var inst_34104 = (state_34171[(10)]);
var inst_34106 = cljs.core.chunked_seq_QMARK_(inst_34104);
var state_34171__$1 = state_34171;
if(inst_34106){
var statearr_34198_36402 = state_34171__$1;
(statearr_34198_36402[(1)] = (16));

} else {
var statearr_34199_36403 = state_34171__$1;
(statearr_34199_36403[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (22))){
var inst_34146 = (state_34171[(2)]);
var state_34171__$1 = state_34171;
if(cljs.core.truth_(inst_34146)){
var statearr_34200_36404 = state_34171__$1;
(statearr_34200_36404[(1)] = (23));

} else {
var statearr_34201_36405 = state_34171__$1;
(statearr_34201_36405[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (6))){
var inst_34135 = (state_34171[(7)]);
var inst_34074 = (state_34171[(8)]);
var inst_34139 = (state_34171[(11)]);
var inst_34135__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_34074) : topic_fn.call(null,inst_34074));
var inst_34138 = cljs.core.deref(mults);
var inst_34139__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_34138,inst_34135__$1);
var state_34171__$1 = (function (){var statearr_34206 = state_34171;
(statearr_34206[(7)] = inst_34135__$1);

(statearr_34206[(11)] = inst_34139__$1);

return statearr_34206;
})();
if(cljs.core.truth_(inst_34139__$1)){
var statearr_34207_36407 = state_34171__$1;
(statearr_34207_36407[(1)] = (19));

} else {
var statearr_34208_36408 = state_34171__$1;
(statearr_34208_36408[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (25))){
var inst_34156 = (state_34171[(2)]);
var state_34171__$1 = state_34171;
var statearr_34209_36409 = state_34171__$1;
(statearr_34209_36409[(2)] = inst_34156);

(statearr_34209_36409[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (17))){
var inst_34104 = (state_34171[(10)]);
var inst_34113 = cljs.core.first(inst_34104);
var inst_34114 = cljs.core.async.muxch_STAR_(inst_34113);
var inst_34115 = cljs.core.async.close_BANG_(inst_34114);
var inst_34118 = cljs.core.next(inst_34104);
var inst_34086 = inst_34118;
var inst_34087 = null;
var inst_34088 = (0);
var inst_34089 = (0);
var state_34171__$1 = (function (){var statearr_34223 = state_34171;
(statearr_34223[(12)] = inst_34115);

(statearr_34223[(13)] = inst_34089);

(statearr_34223[(14)] = inst_34088);

(statearr_34223[(15)] = inst_34086);

(statearr_34223[(16)] = inst_34087);

return statearr_34223;
})();
var statearr_34229_36413 = state_34171__$1;
(statearr_34229_36413[(2)] = null);

(statearr_34229_36413[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (3))){
var inst_34167 = (state_34171[(2)]);
var state_34171__$1 = state_34171;
return cljs.core.async.impl.ioc_helpers.return_chan(state_34171__$1,inst_34167);
} else {
if((state_val_34172 === (12))){
var inst_34129 = (state_34171[(2)]);
var state_34171__$1 = state_34171;
var statearr_34230_36416 = state_34171__$1;
(statearr_34230_36416[(2)] = inst_34129);

(statearr_34230_36416[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (2))){
var state_34171__$1 = state_34171;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_34171__$1,(4),ch);
} else {
if((state_val_34172 === (23))){
var state_34171__$1 = state_34171;
var statearr_34239_36419 = state_34171__$1;
(statearr_34239_36419[(2)] = null);

(statearr_34239_36419[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (19))){
var inst_34074 = (state_34171[(8)]);
var inst_34139 = (state_34171[(11)]);
var inst_34144 = cljs.core.async.muxch_STAR_(inst_34139);
var state_34171__$1 = state_34171;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_34171__$1,(22),inst_34144,inst_34074);
} else {
if((state_val_34172 === (11))){
var inst_34104 = (state_34171[(10)]);
var inst_34086 = (state_34171[(15)]);
var inst_34104__$1 = cljs.core.seq(inst_34086);
var state_34171__$1 = (function (){var statearr_34243 = state_34171;
(statearr_34243[(10)] = inst_34104__$1);

return statearr_34243;
})();
if(inst_34104__$1){
var statearr_34244_36420 = state_34171__$1;
(statearr_34244_36420[(1)] = (13));

} else {
var statearr_34245_36421 = state_34171__$1;
(statearr_34245_36421[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (9))){
var inst_34131 = (state_34171[(2)]);
var state_34171__$1 = state_34171;
var statearr_34246_36422 = state_34171__$1;
(statearr_34246_36422[(2)] = inst_34131);

(statearr_34246_36422[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (5))){
var inst_34082 = cljs.core.deref(mults);
var inst_34083 = cljs.core.vals(inst_34082);
var inst_34084 = cljs.core.seq(inst_34083);
var inst_34086 = inst_34084;
var inst_34087 = null;
var inst_34088 = (0);
var inst_34089 = (0);
var state_34171__$1 = (function (){var statearr_34253 = state_34171;
(statearr_34253[(13)] = inst_34089);

(statearr_34253[(14)] = inst_34088);

(statearr_34253[(15)] = inst_34086);

(statearr_34253[(16)] = inst_34087);

return statearr_34253;
})();
var statearr_34254_36424 = state_34171__$1;
(statearr_34254_36424[(2)] = null);

(statearr_34254_36424[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (14))){
var state_34171__$1 = state_34171;
var statearr_34258_36425 = state_34171__$1;
(statearr_34258_36425[(2)] = null);

(statearr_34258_36425[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (16))){
var inst_34104 = (state_34171[(10)]);
var inst_34108 = cljs.core.chunk_first(inst_34104);
var inst_34109 = cljs.core.chunk_rest(inst_34104);
var inst_34110 = cljs.core.count(inst_34108);
var inst_34086 = inst_34109;
var inst_34087 = inst_34108;
var inst_34088 = inst_34110;
var inst_34089 = (0);
var state_34171__$1 = (function (){var statearr_34259 = state_34171;
(statearr_34259[(13)] = inst_34089);

(statearr_34259[(14)] = inst_34088);

(statearr_34259[(15)] = inst_34086);

(statearr_34259[(16)] = inst_34087);

return statearr_34259;
})();
var statearr_34272_36430 = state_34171__$1;
(statearr_34272_36430[(2)] = null);

(statearr_34272_36430[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (10))){
var inst_34089 = (state_34171[(13)]);
var inst_34088 = (state_34171[(14)]);
var inst_34086 = (state_34171[(15)]);
var inst_34087 = (state_34171[(16)]);
var inst_34097 = cljs.core._nth(inst_34087,inst_34089);
var inst_34099 = cljs.core.async.muxch_STAR_(inst_34097);
var inst_34100 = cljs.core.async.close_BANG_(inst_34099);
var inst_34101 = (inst_34089 + (1));
var tmp34255 = inst_34088;
var tmp34256 = inst_34086;
var tmp34257 = inst_34087;
var inst_34086__$1 = tmp34256;
var inst_34087__$1 = tmp34257;
var inst_34088__$1 = tmp34255;
var inst_34089__$1 = inst_34101;
var state_34171__$1 = (function (){var statearr_34275 = state_34171;
(statearr_34275[(13)] = inst_34089__$1);

(statearr_34275[(14)] = inst_34088__$1);

(statearr_34275[(15)] = inst_34086__$1);

(statearr_34275[(16)] = inst_34087__$1);

(statearr_34275[(17)] = inst_34100);

return statearr_34275;
})();
var statearr_34276_36433 = state_34171__$1;
(statearr_34276_36433[(2)] = null);

(statearr_34276_36433[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (18))){
var inst_34124 = (state_34171[(2)]);
var state_34171__$1 = state_34171;
var statearr_34281_36434 = state_34171__$1;
(statearr_34281_36434[(2)] = inst_34124);

(statearr_34281_36434[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34172 === (8))){
var inst_34089 = (state_34171[(13)]);
var inst_34088 = (state_34171[(14)]);
var inst_34094 = (inst_34089 < inst_34088);
var inst_34095 = inst_34094;
var state_34171__$1 = state_34171;
if(cljs.core.truth_(inst_34095)){
var statearr_34284_36435 = state_34171__$1;
(statearr_34284_36435[(1)] = (10));

} else {
var statearr_34288_36436 = state_34171__$1;
(statearr_34288_36436[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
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
return (function() {
var cljs$core$async$state_machine__30317__auto__ = null;
var cljs$core$async$state_machine__30317__auto____0 = (function (){
var statearr_34291 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_34291[(0)] = cljs$core$async$state_machine__30317__auto__);

(statearr_34291[(1)] = (1));

return statearr_34291;
});
var cljs$core$async$state_machine__30317__auto____1 = (function (state_34171){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_34171);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e34294){var ex__30320__auto__ = e34294;
var statearr_34295_36440 = state_34171;
(statearr_34295_36440[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_34171[(4)]))){
var statearr_34296_36441 = state_34171;
(statearr_34296_36441[(1)] = cljs.core.first((state_34171[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__36443 = state_34171;
state_34171 = G__36443;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$state_machine__30317__auto__ = function(state_34171){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30317__auto____1.call(this,state_34171);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30317__auto____0;
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30317__auto____1;
return cljs$core$async$state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_34305 = f__31634__auto__();
(statearr_34305[(6)] = c__31633__auto___36374);

return statearr_34305;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__34312 = arguments.length;
switch (G__34312) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__34334 = arguments.length;
switch (G__34334) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__34348 = arguments.length;
switch (G__34348) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__31633__auto___36456 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_34403){
var state_val_34404 = (state_34403[(1)]);
if((state_val_34404 === (7))){
var state_34403__$1 = state_34403;
var statearr_34408_36457 = state_34403__$1;
(statearr_34408_36457[(2)] = null);

(statearr_34408_36457[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34404 === (1))){
var state_34403__$1 = state_34403;
var statearr_34411_36458 = state_34403__$1;
(statearr_34411_36458[(2)] = null);

(statearr_34411_36458[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34404 === (4))){
var inst_34360 = (state_34403[(7)]);
var inst_34361 = (state_34403[(8)]);
var inst_34366 = (inst_34361 < inst_34360);
var state_34403__$1 = state_34403;
if(cljs.core.truth_(inst_34366)){
var statearr_34416_36459 = state_34403__$1;
(statearr_34416_36459[(1)] = (6));

} else {
var statearr_34417_36460 = state_34403__$1;
(statearr_34417_36460[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34404 === (15))){
var inst_34389 = (state_34403[(9)]);
var inst_34394 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_34389);
var state_34403__$1 = state_34403;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_34403__$1,(17),out,inst_34394);
} else {
if((state_val_34404 === (13))){
var inst_34389 = (state_34403[(9)]);
var inst_34389__$1 = (state_34403[(2)]);
var inst_34390 = cljs.core.some(cljs.core.nil_QMARK_,inst_34389__$1);
var state_34403__$1 = (function (){var statearr_34418 = state_34403;
(statearr_34418[(9)] = inst_34389__$1);

return statearr_34418;
})();
if(cljs.core.truth_(inst_34390)){
var statearr_34419_36461 = state_34403__$1;
(statearr_34419_36461[(1)] = (14));

} else {
var statearr_34420_36462 = state_34403__$1;
(statearr_34420_36462[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34404 === (6))){
var state_34403__$1 = state_34403;
var statearr_34421_36468 = state_34403__$1;
(statearr_34421_36468[(2)] = null);

(statearr_34421_36468[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34404 === (17))){
var inst_34396 = (state_34403[(2)]);
var state_34403__$1 = (function (){var statearr_34429 = state_34403;
(statearr_34429[(10)] = inst_34396);

return statearr_34429;
})();
var statearr_34430_36469 = state_34403__$1;
(statearr_34430_36469[(2)] = null);

(statearr_34430_36469[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34404 === (3))){
var inst_34401 = (state_34403[(2)]);
var state_34403__$1 = state_34403;
return cljs.core.async.impl.ioc_helpers.return_chan(state_34403__$1,inst_34401);
} else {
if((state_val_34404 === (12))){
var _ = (function (){var statearr_34431 = state_34403;
(statearr_34431[(4)] = cljs.core.rest((state_34403[(4)])));

return statearr_34431;
})();
var state_34403__$1 = state_34403;
var ex34428 = (state_34403__$1[(2)]);
var statearr_34435_36471 = state_34403__$1;
(statearr_34435_36471[(5)] = ex34428);


if((ex34428 instanceof Object)){
var statearr_34436_36472 = state_34403__$1;
(statearr_34436_36472[(1)] = (11));

(statearr_34436_36472[(5)] = null);

} else {
throw ex34428;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34404 === (2))){
var inst_34359 = cljs.core.reset_BANG_(dctr,cnt);
var inst_34360 = cnt;
var inst_34361 = (0);
var state_34403__$1 = (function (){var statearr_34437 = state_34403;
(statearr_34437[(7)] = inst_34360);

(statearr_34437[(11)] = inst_34359);

(statearr_34437[(8)] = inst_34361);

return statearr_34437;
})();
var statearr_34441_36474 = state_34403__$1;
(statearr_34441_36474[(2)] = null);

(statearr_34441_36474[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34404 === (11))){
var inst_34368 = (state_34403[(2)]);
var inst_34369 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_34403__$1 = (function (){var statearr_34442 = state_34403;
(statearr_34442[(12)] = inst_34368);

return statearr_34442;
})();
var statearr_34443_36475 = state_34403__$1;
(statearr_34443_36475[(2)] = inst_34369);

(statearr_34443_36475[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34404 === (9))){
var inst_34361 = (state_34403[(8)]);
var _ = (function (){var statearr_34450 = state_34403;
(statearr_34450[(4)] = cljs.core.cons((12),(state_34403[(4)])));

return statearr_34450;
})();
var inst_34375 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_34361) : chs__$1.call(null,inst_34361));
var inst_34376 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_34361) : done.call(null,inst_34361));
var inst_34377 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_34375,inst_34376);
var ___$1 = (function (){var statearr_34451 = state_34403;
(statearr_34451[(4)] = cljs.core.rest((state_34403[(4)])));

return statearr_34451;
})();
var state_34403__$1 = state_34403;
var statearr_34452_36479 = state_34403__$1;
(statearr_34452_36479[(2)] = inst_34377);

(statearr_34452_36479[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34404 === (5))){
var inst_34387 = (state_34403[(2)]);
var state_34403__$1 = (function (){var statearr_34456 = state_34403;
(statearr_34456[(13)] = inst_34387);

return statearr_34456;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_34403__$1,(13),dchan);
} else {
if((state_val_34404 === (14))){
var inst_34392 = cljs.core.async.close_BANG_(out);
var state_34403__$1 = state_34403;
var statearr_34457_36484 = state_34403__$1;
(statearr_34457_36484[(2)] = inst_34392);

(statearr_34457_36484[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34404 === (16))){
var inst_34399 = (state_34403[(2)]);
var state_34403__$1 = state_34403;
var statearr_34458_36485 = state_34403__$1;
(statearr_34458_36485[(2)] = inst_34399);

(statearr_34458_36485[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34404 === (10))){
var inst_34361 = (state_34403[(8)]);
var inst_34380 = (state_34403[(2)]);
var inst_34381 = (inst_34361 + (1));
var inst_34361__$1 = inst_34381;
var state_34403__$1 = (function (){var statearr_34460 = state_34403;
(statearr_34460[(14)] = inst_34380);

(statearr_34460[(8)] = inst_34361__$1);

return statearr_34460;
})();
var statearr_34461_36487 = state_34403__$1;
(statearr_34461_36487[(2)] = null);

(statearr_34461_36487[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34404 === (8))){
var inst_34385 = (state_34403[(2)]);
var state_34403__$1 = state_34403;
var statearr_34467_36488 = state_34403__$1;
(statearr_34467_36488[(2)] = inst_34385);

(statearr_34467_36488[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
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
return (function() {
var cljs$core$async$state_machine__30317__auto__ = null;
var cljs$core$async$state_machine__30317__auto____0 = (function (){
var statearr_34469 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_34469[(0)] = cljs$core$async$state_machine__30317__auto__);

(statearr_34469[(1)] = (1));

return statearr_34469;
});
var cljs$core$async$state_machine__30317__auto____1 = (function (state_34403){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_34403);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e34470){var ex__30320__auto__ = e34470;
var statearr_34474_36490 = state_34403;
(statearr_34474_36490[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_34403[(4)]))){
var statearr_34477_36491 = state_34403;
(statearr_34477_36491[(1)] = cljs.core.first((state_34403[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__36492 = state_34403;
state_34403 = G__36492;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$state_machine__30317__auto__ = function(state_34403){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30317__auto____1.call(this,state_34403);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30317__auto____0;
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30317__auto____1;
return cljs$core$async$state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_34478 = f__31634__auto__();
(statearr_34478[(6)] = c__31633__auto___36456);

return statearr_34478;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__34486 = arguments.length;
switch (G__34486) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__31633__auto___36499 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_34531){
var state_val_34532 = (state_34531[(1)]);
if((state_val_34532 === (7))){
var inst_34505 = (state_34531[(7)]);
var inst_34498 = (state_34531[(8)]);
var inst_34498__$1 = (state_34531[(2)]);
var inst_34505__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_34498__$1,(0),null);
var inst_34512 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_34498__$1,(1),null);
var inst_34513 = (inst_34505__$1 == null);
var state_34531__$1 = (function (){var statearr_34533 = state_34531;
(statearr_34533[(7)] = inst_34505__$1);

(statearr_34533[(8)] = inst_34498__$1);

(statearr_34533[(9)] = inst_34512);

return statearr_34533;
})();
if(cljs.core.truth_(inst_34513)){
var statearr_34534_36502 = state_34531__$1;
(statearr_34534_36502[(1)] = (8));

} else {
var statearr_34535_36503 = state_34531__$1;
(statearr_34535_36503[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34532 === (1))){
var inst_34488 = cljs.core.vec(chs);
var inst_34489 = inst_34488;
var state_34531__$1 = (function (){var statearr_34536 = state_34531;
(statearr_34536[(10)] = inst_34489);

return statearr_34536;
})();
var statearr_34537_36505 = state_34531__$1;
(statearr_34537_36505[(2)] = null);

(statearr_34537_36505[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34532 === (4))){
var inst_34489 = (state_34531[(10)]);
var state_34531__$1 = state_34531;
return cljs.core.async.ioc_alts_BANG_(state_34531__$1,(7),inst_34489);
} else {
if((state_val_34532 === (6))){
var inst_34527 = (state_34531[(2)]);
var state_34531__$1 = state_34531;
var statearr_34539_36509 = state_34531__$1;
(statearr_34539_36509[(2)] = inst_34527);

(statearr_34539_36509[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34532 === (3))){
var inst_34529 = (state_34531[(2)]);
var state_34531__$1 = state_34531;
return cljs.core.async.impl.ioc_helpers.return_chan(state_34531__$1,inst_34529);
} else {
if((state_val_34532 === (2))){
var inst_34489 = (state_34531[(10)]);
var inst_34491 = cljs.core.count(inst_34489);
var inst_34492 = (inst_34491 > (0));
var state_34531__$1 = state_34531;
if(cljs.core.truth_(inst_34492)){
var statearr_34541_36512 = state_34531__$1;
(statearr_34541_36512[(1)] = (4));

} else {
var statearr_34543_36513 = state_34531__$1;
(statearr_34543_36513[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34532 === (11))){
var inst_34489 = (state_34531[(10)]);
var inst_34520 = (state_34531[(2)]);
var tmp34540 = inst_34489;
var inst_34489__$1 = tmp34540;
var state_34531__$1 = (function (){var statearr_34545 = state_34531;
(statearr_34545[(11)] = inst_34520);

(statearr_34545[(10)] = inst_34489__$1);

return statearr_34545;
})();
var statearr_34546_36515 = state_34531__$1;
(statearr_34546_36515[(2)] = null);

(statearr_34546_36515[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34532 === (9))){
var inst_34505 = (state_34531[(7)]);
var state_34531__$1 = state_34531;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_34531__$1,(11),out,inst_34505);
} else {
if((state_val_34532 === (5))){
var inst_34525 = cljs.core.async.close_BANG_(out);
var state_34531__$1 = state_34531;
var statearr_34547_36516 = state_34531__$1;
(statearr_34547_36516[(2)] = inst_34525);

(statearr_34547_36516[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34532 === (10))){
var inst_34523 = (state_34531[(2)]);
var state_34531__$1 = state_34531;
var statearr_34548_36518 = state_34531__$1;
(statearr_34548_36518[(2)] = inst_34523);

(statearr_34548_36518[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34532 === (8))){
var inst_34505 = (state_34531[(7)]);
var inst_34498 = (state_34531[(8)]);
var inst_34489 = (state_34531[(10)]);
var inst_34512 = (state_34531[(9)]);
var inst_34515 = (function (){var cs = inst_34489;
var vec__34494 = inst_34498;
var v = inst_34505;
var c = inst_34512;
return (function (p1__34482_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__34482_SHARP_);
});
})();
var inst_34516 = cljs.core.filterv(inst_34515,inst_34489);
var inst_34489__$1 = inst_34516;
var state_34531__$1 = (function (){var statearr_34549 = state_34531;
(statearr_34549[(10)] = inst_34489__$1);

return statearr_34549;
})();
var statearr_34550_36522 = state_34531__$1;
(statearr_34550_36522[(2)] = null);

(statearr_34550_36522[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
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
return (function() {
var cljs$core$async$state_machine__30317__auto__ = null;
var cljs$core$async$state_machine__30317__auto____0 = (function (){
var statearr_34556 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_34556[(0)] = cljs$core$async$state_machine__30317__auto__);

(statearr_34556[(1)] = (1));

return statearr_34556;
});
var cljs$core$async$state_machine__30317__auto____1 = (function (state_34531){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_34531);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e34557){var ex__30320__auto__ = e34557;
var statearr_34558_36525 = state_34531;
(statearr_34558_36525[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_34531[(4)]))){
var statearr_34559_36526 = state_34531;
(statearr_34559_36526[(1)] = cljs.core.first((state_34531[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__36530 = state_34531;
state_34531 = G__36530;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$state_machine__30317__auto__ = function(state_34531){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30317__auto____1.call(this,state_34531);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30317__auto____0;
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30317__auto____1;
return cljs$core$async$state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_34567 = f__31634__auto__();
(statearr_34567[(6)] = c__31633__auto___36499);

return statearr_34567;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__34573 = arguments.length;
switch (G__34573) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__31633__auto___36540 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_34603){
var state_val_34604 = (state_34603[(1)]);
if((state_val_34604 === (7))){
var inst_34583 = (state_34603[(7)]);
var inst_34583__$1 = (state_34603[(2)]);
var inst_34584 = (inst_34583__$1 == null);
var inst_34585 = cljs.core.not(inst_34584);
var state_34603__$1 = (function (){var statearr_34608 = state_34603;
(statearr_34608[(7)] = inst_34583__$1);

return statearr_34608;
})();
if(inst_34585){
var statearr_34609_36545 = state_34603__$1;
(statearr_34609_36545[(1)] = (8));

} else {
var statearr_34610_36546 = state_34603__$1;
(statearr_34610_36546[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34604 === (1))){
var inst_34578 = (0);
var state_34603__$1 = (function (){var statearr_34611 = state_34603;
(statearr_34611[(8)] = inst_34578);

return statearr_34611;
})();
var statearr_34612_36547 = state_34603__$1;
(statearr_34612_36547[(2)] = null);

(statearr_34612_36547[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34604 === (4))){
var state_34603__$1 = state_34603;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_34603__$1,(7),ch);
} else {
if((state_val_34604 === (6))){
var inst_34596 = (state_34603[(2)]);
var state_34603__$1 = state_34603;
var statearr_34613_36548 = state_34603__$1;
(statearr_34613_36548[(2)] = inst_34596);

(statearr_34613_36548[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34604 === (3))){
var inst_34598 = (state_34603[(2)]);
var inst_34600 = cljs.core.async.close_BANG_(out);
var state_34603__$1 = (function (){var statearr_34621 = state_34603;
(statearr_34621[(9)] = inst_34598);

return statearr_34621;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_34603__$1,inst_34600);
} else {
if((state_val_34604 === (2))){
var inst_34578 = (state_34603[(8)]);
var inst_34580 = (inst_34578 < n);
var state_34603__$1 = state_34603;
if(cljs.core.truth_(inst_34580)){
var statearr_34630_36552 = state_34603__$1;
(statearr_34630_36552[(1)] = (4));

} else {
var statearr_34631_36553 = state_34603__$1;
(statearr_34631_36553[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34604 === (11))){
var inst_34578 = (state_34603[(8)]);
var inst_34588 = (state_34603[(2)]);
var inst_34589 = (inst_34578 + (1));
var inst_34578__$1 = inst_34589;
var state_34603__$1 = (function (){var statearr_34632 = state_34603;
(statearr_34632[(10)] = inst_34588);

(statearr_34632[(8)] = inst_34578__$1);

return statearr_34632;
})();
var statearr_34633_36555 = state_34603__$1;
(statearr_34633_36555[(2)] = null);

(statearr_34633_36555[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34604 === (9))){
var state_34603__$1 = state_34603;
var statearr_34634_36556 = state_34603__$1;
(statearr_34634_36556[(2)] = null);

(statearr_34634_36556[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34604 === (5))){
var state_34603__$1 = state_34603;
var statearr_34635_36558 = state_34603__$1;
(statearr_34635_36558[(2)] = null);

(statearr_34635_36558[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34604 === (10))){
var inst_34593 = (state_34603[(2)]);
var state_34603__$1 = state_34603;
var statearr_34636_36560 = state_34603__$1;
(statearr_34636_36560[(2)] = inst_34593);

(statearr_34636_36560[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34604 === (8))){
var inst_34583 = (state_34603[(7)]);
var state_34603__$1 = state_34603;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_34603__$1,(11),out,inst_34583);
} else {
return null;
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
return (function() {
var cljs$core$async$state_machine__30317__auto__ = null;
var cljs$core$async$state_machine__30317__auto____0 = (function (){
var statearr_34639 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_34639[(0)] = cljs$core$async$state_machine__30317__auto__);

(statearr_34639[(1)] = (1));

return statearr_34639;
});
var cljs$core$async$state_machine__30317__auto____1 = (function (state_34603){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_34603);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e34642){var ex__30320__auto__ = e34642;
var statearr_34643_36563 = state_34603;
(statearr_34643_36563[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_34603[(4)]))){
var statearr_34644_36565 = state_34603;
(statearr_34644_36565[(1)] = cljs.core.first((state_34603[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__36566 = state_34603;
state_34603 = G__36566;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$state_machine__30317__auto__ = function(state_34603){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30317__auto____1.call(this,state_34603);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30317__auto____0;
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30317__auto____1;
return cljs$core$async$state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_34646 = f__31634__auto__();
(statearr_34646[(6)] = c__31633__auto___36540);

return statearr_34646;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async34674 = (function (f,ch,meta34657,_,fn1,meta34675){
this.f = f;
this.ch = ch;
this.meta34657 = meta34657;
this._ = _;
this.fn1 = fn1;
this.meta34675 = meta34675;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async34674.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_34676,meta34675__$1){
var self__ = this;
var _34676__$1 = this;
return (new cljs.core.async.t_cljs$core$async34674(self__.f,self__.ch,self__.meta34657,self__._,self__.fn1,meta34675__$1));
}));

(cljs.core.async.t_cljs$core$async34674.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_34676){
var self__ = this;
var _34676__$1 = this;
return self__.meta34675;
}));

(cljs.core.async.t_cljs$core$async34674.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async34674.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async34674.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async34674.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__34648_SHARP_){
var G__34679 = (((p1__34648_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__34648_SHARP_) : self__.f.call(null,p1__34648_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__34679) : f1.call(null,G__34679));
});
}));

(cljs.core.async.t_cljs$core$async34674.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta34657","meta34657",1618244647,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async34656","cljs.core.async/t_cljs$core$async34656",-1814608174,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta34675","meta34675",1205497750,null)], null);
}));

(cljs.core.async.t_cljs$core$async34674.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async34674.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async34674");

(cljs.core.async.t_cljs$core$async34674.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async34674");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async34674.
 */
cljs.core.async.__GT_t_cljs$core$async34674 = (function cljs$core$async$__GT_t_cljs$core$async34674(f,ch,meta34657,_,fn1,meta34675){
return (new cljs.core.async.t_cljs$core$async34674(f,ch,meta34657,_,fn1,meta34675));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async34656 = (function (f,ch,meta34657){
this.f = f;
this.ch = ch;
this.meta34657 = meta34657;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async34656.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_34658,meta34657__$1){
var self__ = this;
var _34658__$1 = this;
return (new cljs.core.async.t_cljs$core$async34656(self__.f,self__.ch,meta34657__$1));
}));

(cljs.core.async.t_cljs$core$async34656.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_34658){
var self__ = this;
var _34658__$1 = this;
return self__.meta34657;
}));

(cljs.core.async.t_cljs$core$async34656.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async34656.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async34656.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async34656.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async34656.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async34674(self__.f,self__.ch,self__.meta34657,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5000__auto__ = ret;
if(cljs.core.truth_(and__5000__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5000__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__34695 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__34695) : self__.f.call(null,G__34695));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async34656.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async34656.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async34656.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta34657","meta34657",1618244647,null)], null);
}));

(cljs.core.async.t_cljs$core$async34656.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async34656.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async34656");

(cljs.core.async.t_cljs$core$async34656.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async34656");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async34656.
 */
cljs.core.async.__GT_t_cljs$core$async34656 = (function cljs$core$async$__GT_t_cljs$core$async34656(f,ch,meta34657){
return (new cljs.core.async.t_cljs$core$async34656(f,ch,meta34657));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async34656(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async34707 = (function (f,ch,meta34708){
this.f = f;
this.ch = ch;
this.meta34708 = meta34708;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async34707.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_34709,meta34708__$1){
var self__ = this;
var _34709__$1 = this;
return (new cljs.core.async.t_cljs$core$async34707(self__.f,self__.ch,meta34708__$1));
}));

(cljs.core.async.t_cljs$core$async34707.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_34709){
var self__ = this;
var _34709__$1 = this;
return self__.meta34708;
}));

(cljs.core.async.t_cljs$core$async34707.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async34707.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async34707.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async34707.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async34707.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async34707.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async34707.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta34708","meta34708",554724997,null)], null);
}));

(cljs.core.async.t_cljs$core$async34707.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async34707.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async34707");

(cljs.core.async.t_cljs$core$async34707.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async34707");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async34707.
 */
cljs.core.async.__GT_t_cljs$core$async34707 = (function cljs$core$async$__GT_t_cljs$core$async34707(f,ch,meta34708){
return (new cljs.core.async.t_cljs$core$async34707(f,ch,meta34708));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async34707(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async34722 = (function (p,ch,meta34723){
this.p = p;
this.ch = ch;
this.meta34723 = meta34723;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async34722.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_34724,meta34723__$1){
var self__ = this;
var _34724__$1 = this;
return (new cljs.core.async.t_cljs$core$async34722(self__.p,self__.ch,meta34723__$1));
}));

(cljs.core.async.t_cljs$core$async34722.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_34724){
var self__ = this;
var _34724__$1 = this;
return self__.meta34723;
}));

(cljs.core.async.t_cljs$core$async34722.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async34722.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async34722.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async34722.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async34722.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async34722.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async34722.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async34722.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta34723","meta34723",2025984340,null)], null);
}));

(cljs.core.async.t_cljs$core$async34722.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async34722.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async34722");

(cljs.core.async.t_cljs$core$async34722.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async34722");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async34722.
 */
cljs.core.async.__GT_t_cljs$core$async34722 = (function cljs$core$async$__GT_t_cljs$core$async34722(p,ch,meta34723){
return (new cljs.core.async.t_cljs$core$async34722(p,ch,meta34723));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async34722(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__34761 = arguments.length;
switch (G__34761) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__31633__auto___36583 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_34811){
var state_val_34812 = (state_34811[(1)]);
if((state_val_34812 === (7))){
var inst_34805 = (state_34811[(2)]);
var state_34811__$1 = state_34811;
var statearr_34829_36585 = state_34811__$1;
(statearr_34829_36585[(2)] = inst_34805);

(statearr_34829_36585[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34812 === (1))){
var state_34811__$1 = state_34811;
var statearr_34834_36586 = state_34811__$1;
(statearr_34834_36586[(2)] = null);

(statearr_34834_36586[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34812 === (4))){
var inst_34782 = (state_34811[(7)]);
var inst_34782__$1 = (state_34811[(2)]);
var inst_34783 = (inst_34782__$1 == null);
var state_34811__$1 = (function (){var statearr_34843 = state_34811;
(statearr_34843[(7)] = inst_34782__$1);

return statearr_34843;
})();
if(cljs.core.truth_(inst_34783)){
var statearr_34848_36587 = state_34811__$1;
(statearr_34848_36587[(1)] = (5));

} else {
var statearr_34856_36588 = state_34811__$1;
(statearr_34856_36588[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34812 === (6))){
var inst_34782 = (state_34811[(7)]);
var inst_34787 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_34782) : p.call(null,inst_34782));
var state_34811__$1 = state_34811;
if(cljs.core.truth_(inst_34787)){
var statearr_34877_36589 = state_34811__$1;
(statearr_34877_36589[(1)] = (8));

} else {
var statearr_34886_36590 = state_34811__$1;
(statearr_34886_36590[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34812 === (3))){
var inst_34807 = (state_34811[(2)]);
var state_34811__$1 = state_34811;
return cljs.core.async.impl.ioc_helpers.return_chan(state_34811__$1,inst_34807);
} else {
if((state_val_34812 === (2))){
var state_34811__$1 = state_34811;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_34811__$1,(4),ch);
} else {
if((state_val_34812 === (11))){
var inst_34795 = (state_34811[(2)]);
var state_34811__$1 = state_34811;
var statearr_34905_36591 = state_34811__$1;
(statearr_34905_36591[(2)] = inst_34795);

(statearr_34905_36591[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34812 === (9))){
var state_34811__$1 = state_34811;
var statearr_34907_36592 = state_34811__$1;
(statearr_34907_36592[(2)] = null);

(statearr_34907_36592[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34812 === (5))){
var inst_34785 = cljs.core.async.close_BANG_(out);
var state_34811__$1 = state_34811;
var statearr_34918_36593 = state_34811__$1;
(statearr_34918_36593[(2)] = inst_34785);

(statearr_34918_36593[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34812 === (10))){
var inst_34798 = (state_34811[(2)]);
var state_34811__$1 = (function (){var statearr_34920 = state_34811;
(statearr_34920[(8)] = inst_34798);

return statearr_34920;
})();
var statearr_34922_36594 = state_34811__$1;
(statearr_34922_36594[(2)] = null);

(statearr_34922_36594[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_34812 === (8))){
var inst_34782 = (state_34811[(7)]);
var state_34811__$1 = state_34811;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_34811__$1,(11),out,inst_34782);
} else {
return null;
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
return (function() {
var cljs$core$async$state_machine__30317__auto__ = null;
var cljs$core$async$state_machine__30317__auto____0 = (function (){
var statearr_34927 = [null,null,null,null,null,null,null,null,null];
(statearr_34927[(0)] = cljs$core$async$state_machine__30317__auto__);

(statearr_34927[(1)] = (1));

return statearr_34927;
});
var cljs$core$async$state_machine__30317__auto____1 = (function (state_34811){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_34811);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e34928){var ex__30320__auto__ = e34928;
var statearr_34929_36596 = state_34811;
(statearr_34929_36596[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_34811[(4)]))){
var statearr_34931_36597 = state_34811;
(statearr_34931_36597[(1)] = cljs.core.first((state_34811[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__36598 = state_34811;
state_34811 = G__36598;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$state_machine__30317__auto__ = function(state_34811){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30317__auto____1.call(this,state_34811);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30317__auto____0;
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30317__auto____1;
return cljs$core$async$state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_34934 = f__31634__auto__();
(statearr_34934[(6)] = c__31633__auto___36583);

return statearr_34934;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__34940 = arguments.length;
switch (G__34940) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__31633__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_35010){
var state_val_35011 = (state_35010[(1)]);
if((state_val_35011 === (7))){
var inst_35005 = (state_35010[(2)]);
var state_35010__$1 = state_35010;
var statearr_35019_36608 = state_35010__$1;
(statearr_35019_36608[(2)] = inst_35005);

(statearr_35019_36608[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (20))){
var inst_34975 = (state_35010[(7)]);
var inst_34986 = (state_35010[(2)]);
var inst_34987 = cljs.core.next(inst_34975);
var inst_34960 = inst_34987;
var inst_34961 = null;
var inst_34962 = (0);
var inst_34963 = (0);
var state_35010__$1 = (function (){var statearr_35020 = state_35010;
(statearr_35020[(8)] = inst_34962);

(statearr_35020[(9)] = inst_34986);

(statearr_35020[(10)] = inst_34960);

(statearr_35020[(11)] = inst_34961);

(statearr_35020[(12)] = inst_34963);

return statearr_35020;
})();
var statearr_35021_36609 = state_35010__$1;
(statearr_35021_36609[(2)] = null);

(statearr_35021_36609[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (1))){
var state_35010__$1 = state_35010;
var statearr_35023_36613 = state_35010__$1;
(statearr_35023_36613[(2)] = null);

(statearr_35023_36613[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (4))){
var inst_34948 = (state_35010[(13)]);
var inst_34948__$1 = (state_35010[(2)]);
var inst_34949 = (inst_34948__$1 == null);
var state_35010__$1 = (function (){var statearr_35024 = state_35010;
(statearr_35024[(13)] = inst_34948__$1);

return statearr_35024;
})();
if(cljs.core.truth_(inst_34949)){
var statearr_35029_36614 = state_35010__$1;
(statearr_35029_36614[(1)] = (5));

} else {
var statearr_35030_36616 = state_35010__$1;
(statearr_35030_36616[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (15))){
var state_35010__$1 = state_35010;
var statearr_35048_36617 = state_35010__$1;
(statearr_35048_36617[(2)] = null);

(statearr_35048_36617[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (21))){
var state_35010__$1 = state_35010;
var statearr_35053_36618 = state_35010__$1;
(statearr_35053_36618[(2)] = null);

(statearr_35053_36618[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (13))){
var inst_34962 = (state_35010[(8)]);
var inst_34960 = (state_35010[(10)]);
var inst_34961 = (state_35010[(11)]);
var inst_34963 = (state_35010[(12)]);
var inst_34971 = (state_35010[(2)]);
var inst_34972 = (inst_34963 + (1));
var tmp35036 = inst_34962;
var tmp35037 = inst_34960;
var tmp35038 = inst_34961;
var inst_34960__$1 = tmp35037;
var inst_34961__$1 = tmp35038;
var inst_34962__$1 = tmp35036;
var inst_34963__$1 = inst_34972;
var state_35010__$1 = (function (){var statearr_35054 = state_35010;
(statearr_35054[(14)] = inst_34971);

(statearr_35054[(8)] = inst_34962__$1);

(statearr_35054[(10)] = inst_34960__$1);

(statearr_35054[(11)] = inst_34961__$1);

(statearr_35054[(12)] = inst_34963__$1);

return statearr_35054;
})();
var statearr_35057_36622 = state_35010__$1;
(statearr_35057_36622[(2)] = null);

(statearr_35057_36622[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (22))){
var state_35010__$1 = state_35010;
var statearr_35063_36624 = state_35010__$1;
(statearr_35063_36624[(2)] = null);

(statearr_35063_36624[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (6))){
var inst_34948 = (state_35010[(13)]);
var inst_34958 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_34948) : f.call(null,inst_34948));
var inst_34959 = cljs.core.seq(inst_34958);
var inst_34960 = inst_34959;
var inst_34961 = null;
var inst_34962 = (0);
var inst_34963 = (0);
var state_35010__$1 = (function (){var statearr_35074 = state_35010;
(statearr_35074[(8)] = inst_34962);

(statearr_35074[(10)] = inst_34960);

(statearr_35074[(11)] = inst_34961);

(statearr_35074[(12)] = inst_34963);

return statearr_35074;
})();
var statearr_35079_36626 = state_35010__$1;
(statearr_35079_36626[(2)] = null);

(statearr_35079_36626[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (17))){
var inst_34975 = (state_35010[(7)]);
var inst_34979 = cljs.core.chunk_first(inst_34975);
var inst_34980 = cljs.core.chunk_rest(inst_34975);
var inst_34981 = cljs.core.count(inst_34979);
var inst_34960 = inst_34980;
var inst_34961 = inst_34979;
var inst_34962 = inst_34981;
var inst_34963 = (0);
var state_35010__$1 = (function (){var statearr_35085 = state_35010;
(statearr_35085[(8)] = inst_34962);

(statearr_35085[(10)] = inst_34960);

(statearr_35085[(11)] = inst_34961);

(statearr_35085[(12)] = inst_34963);

return statearr_35085;
})();
var statearr_35086_36632 = state_35010__$1;
(statearr_35086_36632[(2)] = null);

(statearr_35086_36632[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (3))){
var inst_35007 = (state_35010[(2)]);
var state_35010__$1 = state_35010;
return cljs.core.async.impl.ioc_helpers.return_chan(state_35010__$1,inst_35007);
} else {
if((state_val_35011 === (12))){
var inst_34995 = (state_35010[(2)]);
var state_35010__$1 = state_35010;
var statearr_35092_36633 = state_35010__$1;
(statearr_35092_36633[(2)] = inst_34995);

(statearr_35092_36633[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (2))){
var state_35010__$1 = state_35010;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_35010__$1,(4),in$);
} else {
if((state_val_35011 === (23))){
var inst_35003 = (state_35010[(2)]);
var state_35010__$1 = state_35010;
var statearr_35096_36634 = state_35010__$1;
(statearr_35096_36634[(2)] = inst_35003);

(statearr_35096_36634[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (19))){
var inst_34990 = (state_35010[(2)]);
var state_35010__$1 = state_35010;
var statearr_35097_36635 = state_35010__$1;
(statearr_35097_36635[(2)] = inst_34990);

(statearr_35097_36635[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (11))){
var inst_34975 = (state_35010[(7)]);
var inst_34960 = (state_35010[(10)]);
var inst_34975__$1 = cljs.core.seq(inst_34960);
var state_35010__$1 = (function (){var statearr_35106 = state_35010;
(statearr_35106[(7)] = inst_34975__$1);

return statearr_35106;
})();
if(inst_34975__$1){
var statearr_35110_36636 = state_35010__$1;
(statearr_35110_36636[(1)] = (14));

} else {
var statearr_35115_36638 = state_35010__$1;
(statearr_35115_36638[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (9))){
var inst_34997 = (state_35010[(2)]);
var inst_34998 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_35010__$1 = (function (){var statearr_35134 = state_35010;
(statearr_35134[(15)] = inst_34997);

return statearr_35134;
})();
if(cljs.core.truth_(inst_34998)){
var statearr_35143_36645 = state_35010__$1;
(statearr_35143_36645[(1)] = (21));

} else {
var statearr_35145_36646 = state_35010__$1;
(statearr_35145_36646[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (5))){
var inst_34951 = cljs.core.async.close_BANG_(out);
var state_35010__$1 = state_35010;
var statearr_35152_36648 = state_35010__$1;
(statearr_35152_36648[(2)] = inst_34951);

(statearr_35152_36648[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (14))){
var inst_34975 = (state_35010[(7)]);
var inst_34977 = cljs.core.chunked_seq_QMARK_(inst_34975);
var state_35010__$1 = state_35010;
if(inst_34977){
var statearr_35166_36650 = state_35010__$1;
(statearr_35166_36650[(1)] = (17));

} else {
var statearr_35172_36651 = state_35010__$1;
(statearr_35172_36651[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (16))){
var inst_34993 = (state_35010[(2)]);
var state_35010__$1 = state_35010;
var statearr_35185_36653 = state_35010__$1;
(statearr_35185_36653[(2)] = inst_34993);

(statearr_35185_36653[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35011 === (10))){
var inst_34961 = (state_35010[(11)]);
var inst_34963 = (state_35010[(12)]);
var inst_34969 = cljs.core._nth(inst_34961,inst_34963);
var state_35010__$1 = state_35010;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_35010__$1,(13),out,inst_34969);
} else {
if((state_val_35011 === (18))){
var inst_34975 = (state_35010[(7)]);
var inst_34984 = cljs.core.first(inst_34975);
var state_35010__$1 = state_35010;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_35010__$1,(20),out,inst_34984);
} else {
if((state_val_35011 === (8))){
var inst_34962 = (state_35010[(8)]);
var inst_34963 = (state_35010[(12)]);
var inst_34965 = (inst_34963 < inst_34962);
var inst_34966 = inst_34965;
var state_35010__$1 = state_35010;
if(cljs.core.truth_(inst_34966)){
var statearr_35217_36654 = state_35010__$1;
(statearr_35217_36654[(1)] = (10));

} else {
var statearr_35220_36655 = state_35010__$1;
(statearr_35220_36655[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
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
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__30317__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__30317__auto____0 = (function (){
var statearr_35227 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_35227[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__30317__auto__);

(statearr_35227[(1)] = (1));

return statearr_35227;
});
var cljs$core$async$mapcat_STAR__$_state_machine__30317__auto____1 = (function (state_35010){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_35010);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e35228){var ex__30320__auto__ = e35228;
var statearr_35230_36657 = state_35010;
(statearr_35230_36657[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_35010[(4)]))){
var statearr_35231_36658 = state_35010;
(statearr_35231_36658[(1)] = cljs.core.first((state_35010[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__36659 = state_35010;
state_35010 = G__36659;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__30317__auto__ = function(state_35010){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__30317__auto____1.call(this,state_35010);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__30317__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__30317__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_35233 = f__31634__auto__();
(statearr_35233[(6)] = c__31633__auto__);

return statearr_35233;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));

return c__31633__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__35241 = arguments.length;
switch (G__35241) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__35250 = arguments.length;
switch (G__35250) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__35264 = arguments.length;
switch (G__35264) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__31633__auto___36671 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_35300){
var state_val_35301 = (state_35300[(1)]);
if((state_val_35301 === (7))){
var inst_35295 = (state_35300[(2)]);
var state_35300__$1 = state_35300;
var statearr_35302_36672 = state_35300__$1;
(statearr_35302_36672[(2)] = inst_35295);

(statearr_35302_36672[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35301 === (1))){
var inst_35275 = null;
var state_35300__$1 = (function (){var statearr_35307 = state_35300;
(statearr_35307[(7)] = inst_35275);

return statearr_35307;
})();
var statearr_35314_36673 = state_35300__$1;
(statearr_35314_36673[(2)] = null);

(statearr_35314_36673[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35301 === (4))){
var inst_35278 = (state_35300[(8)]);
var inst_35278__$1 = (state_35300[(2)]);
var inst_35279 = (inst_35278__$1 == null);
var inst_35280 = cljs.core.not(inst_35279);
var state_35300__$1 = (function (){var statearr_35323 = state_35300;
(statearr_35323[(8)] = inst_35278__$1);

return statearr_35323;
})();
if(inst_35280){
var statearr_35324_36674 = state_35300__$1;
(statearr_35324_36674[(1)] = (5));

} else {
var statearr_35325_36676 = state_35300__$1;
(statearr_35325_36676[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35301 === (6))){
var state_35300__$1 = state_35300;
var statearr_35326_36678 = state_35300__$1;
(statearr_35326_36678[(2)] = null);

(statearr_35326_36678[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35301 === (3))){
var inst_35297 = (state_35300[(2)]);
var inst_35298 = cljs.core.async.close_BANG_(out);
var state_35300__$1 = (function (){var statearr_35327 = state_35300;
(statearr_35327[(9)] = inst_35297);

return statearr_35327;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_35300__$1,inst_35298);
} else {
if((state_val_35301 === (2))){
var state_35300__$1 = state_35300;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_35300__$1,(4),ch);
} else {
if((state_val_35301 === (11))){
var inst_35278 = (state_35300[(8)]);
var inst_35289 = (state_35300[(2)]);
var inst_35275 = inst_35278;
var state_35300__$1 = (function (){var statearr_35333 = state_35300;
(statearr_35333[(10)] = inst_35289);

(statearr_35333[(7)] = inst_35275);

return statearr_35333;
})();
var statearr_35334_36683 = state_35300__$1;
(statearr_35334_36683[(2)] = null);

(statearr_35334_36683[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35301 === (9))){
var inst_35278 = (state_35300[(8)]);
var state_35300__$1 = state_35300;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_35300__$1,(11),out,inst_35278);
} else {
if((state_val_35301 === (5))){
var inst_35278 = (state_35300[(8)]);
var inst_35275 = (state_35300[(7)]);
var inst_35284 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_35278,inst_35275);
var state_35300__$1 = state_35300;
if(inst_35284){
var statearr_35342_36685 = state_35300__$1;
(statearr_35342_36685[(1)] = (8));

} else {
var statearr_35345_36686 = state_35300__$1;
(statearr_35345_36686[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35301 === (10))){
var inst_35292 = (state_35300[(2)]);
var state_35300__$1 = state_35300;
var statearr_35354_36687 = state_35300__$1;
(statearr_35354_36687[(2)] = inst_35292);

(statearr_35354_36687[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35301 === (8))){
var inst_35275 = (state_35300[(7)]);
var tmp35335 = inst_35275;
var inst_35275__$1 = tmp35335;
var state_35300__$1 = (function (){var statearr_35358 = state_35300;
(statearr_35358[(7)] = inst_35275__$1);

return statearr_35358;
})();
var statearr_35361_36689 = state_35300__$1;
(statearr_35361_36689[(2)] = null);

(statearr_35361_36689[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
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
return (function() {
var cljs$core$async$state_machine__30317__auto__ = null;
var cljs$core$async$state_machine__30317__auto____0 = (function (){
var statearr_35363 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_35363[(0)] = cljs$core$async$state_machine__30317__auto__);

(statearr_35363[(1)] = (1));

return statearr_35363;
});
var cljs$core$async$state_machine__30317__auto____1 = (function (state_35300){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_35300);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e35376){var ex__30320__auto__ = e35376;
var statearr_35378_36690 = state_35300;
(statearr_35378_36690[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_35300[(4)]))){
var statearr_35379_36691 = state_35300;
(statearr_35379_36691[(1)] = cljs.core.first((state_35300[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__36692 = state_35300;
state_35300 = G__36692;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$state_machine__30317__auto__ = function(state_35300){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30317__auto____1.call(this,state_35300);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30317__auto____0;
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30317__auto____1;
return cljs$core$async$state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_35381 = f__31634__auto__();
(statearr_35381[(6)] = c__31633__auto___36671);

return statearr_35381;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__35388 = arguments.length;
switch (G__35388) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__31633__auto___36694 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_35442){
var state_val_35443 = (state_35442[(1)]);
if((state_val_35443 === (7))){
var inst_35436 = (state_35442[(2)]);
var state_35442__$1 = state_35442;
var statearr_35446_36699 = state_35442__$1;
(statearr_35446_36699[(2)] = inst_35436);

(statearr_35446_36699[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35443 === (1))){
var inst_35397 = (new Array(n));
var inst_35398 = inst_35397;
var inst_35399 = (0);
var state_35442__$1 = (function (){var statearr_35447 = state_35442;
(statearr_35447[(7)] = inst_35399);

(statearr_35447[(8)] = inst_35398);

return statearr_35447;
})();
var statearr_35448_36701 = state_35442__$1;
(statearr_35448_36701[(2)] = null);

(statearr_35448_36701[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35443 === (4))){
var inst_35402 = (state_35442[(9)]);
var inst_35402__$1 = (state_35442[(2)]);
var inst_35403 = (inst_35402__$1 == null);
var inst_35404 = cljs.core.not(inst_35403);
var state_35442__$1 = (function (){var statearr_35453 = state_35442;
(statearr_35453[(9)] = inst_35402__$1);

return statearr_35453;
})();
if(inst_35404){
var statearr_35459_36703 = state_35442__$1;
(statearr_35459_36703[(1)] = (5));

} else {
var statearr_35461_36704 = state_35442__$1;
(statearr_35461_36704[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35443 === (15))){
var inst_35430 = (state_35442[(2)]);
var state_35442__$1 = state_35442;
var statearr_35469_36706 = state_35442__$1;
(statearr_35469_36706[(2)] = inst_35430);

(statearr_35469_36706[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35443 === (13))){
var state_35442__$1 = state_35442;
var statearr_35473_36707 = state_35442__$1;
(statearr_35473_36707[(2)] = null);

(statearr_35473_36707[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35443 === (6))){
var inst_35399 = (state_35442[(7)]);
var inst_35426 = (inst_35399 > (0));
var state_35442__$1 = state_35442;
if(cljs.core.truth_(inst_35426)){
var statearr_35474_36709 = state_35442__$1;
(statearr_35474_36709[(1)] = (12));

} else {
var statearr_35475_36710 = state_35442__$1;
(statearr_35475_36710[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35443 === (3))){
var inst_35438 = (state_35442[(2)]);
var state_35442__$1 = state_35442;
return cljs.core.async.impl.ioc_helpers.return_chan(state_35442__$1,inst_35438);
} else {
if((state_val_35443 === (12))){
var inst_35398 = (state_35442[(8)]);
var inst_35428 = cljs.core.vec(inst_35398);
var state_35442__$1 = state_35442;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_35442__$1,(15),out,inst_35428);
} else {
if((state_val_35443 === (2))){
var state_35442__$1 = state_35442;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_35442__$1,(4),ch);
} else {
if((state_val_35443 === (11))){
var inst_35418 = (state_35442[(2)]);
var inst_35419 = (new Array(n));
var inst_35398 = inst_35419;
var inst_35399 = (0);
var state_35442__$1 = (function (){var statearr_35480 = state_35442;
(statearr_35480[(10)] = inst_35418);

(statearr_35480[(7)] = inst_35399);

(statearr_35480[(8)] = inst_35398);

return statearr_35480;
})();
var statearr_35481_36711 = state_35442__$1;
(statearr_35481_36711[(2)] = null);

(statearr_35481_36711[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35443 === (9))){
var inst_35398 = (state_35442[(8)]);
var inst_35416 = cljs.core.vec(inst_35398);
var state_35442__$1 = state_35442;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_35442__$1,(11),out,inst_35416);
} else {
if((state_val_35443 === (5))){
var inst_35399 = (state_35442[(7)]);
var inst_35398 = (state_35442[(8)]);
var inst_35402 = (state_35442[(9)]);
var inst_35410 = (state_35442[(11)]);
var inst_35409 = (inst_35398[inst_35399] = inst_35402);
var inst_35410__$1 = (inst_35399 + (1));
var inst_35411 = (inst_35410__$1 < n);
var state_35442__$1 = (function (){var statearr_35482 = state_35442;
(statearr_35482[(12)] = inst_35409);

(statearr_35482[(11)] = inst_35410__$1);

return statearr_35482;
})();
if(cljs.core.truth_(inst_35411)){
var statearr_35483_36716 = state_35442__$1;
(statearr_35483_36716[(1)] = (8));

} else {
var statearr_35485_36717 = state_35442__$1;
(statearr_35485_36717[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35443 === (14))){
var inst_35433 = (state_35442[(2)]);
var inst_35434 = cljs.core.async.close_BANG_(out);
var state_35442__$1 = (function (){var statearr_35490 = state_35442;
(statearr_35490[(13)] = inst_35433);

return statearr_35490;
})();
var statearr_35492_36720 = state_35442__$1;
(statearr_35492_36720[(2)] = inst_35434);

(statearr_35492_36720[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35443 === (10))){
var inst_35422 = (state_35442[(2)]);
var state_35442__$1 = state_35442;
var statearr_35493_36722 = state_35442__$1;
(statearr_35493_36722[(2)] = inst_35422);

(statearr_35493_36722[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35443 === (8))){
var inst_35398 = (state_35442[(8)]);
var inst_35410 = (state_35442[(11)]);
var tmp35486 = inst_35398;
var inst_35398__$1 = tmp35486;
var inst_35399 = inst_35410;
var state_35442__$1 = (function (){var statearr_35498 = state_35442;
(statearr_35498[(7)] = inst_35399);

(statearr_35498[(8)] = inst_35398__$1);

return statearr_35498;
})();
var statearr_35501_36726 = state_35442__$1;
(statearr_35501_36726[(2)] = null);

(statearr_35501_36726[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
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
return (function() {
var cljs$core$async$state_machine__30317__auto__ = null;
var cljs$core$async$state_machine__30317__auto____0 = (function (){
var statearr_35504 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_35504[(0)] = cljs$core$async$state_machine__30317__auto__);

(statearr_35504[(1)] = (1));

return statearr_35504;
});
var cljs$core$async$state_machine__30317__auto____1 = (function (state_35442){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_35442);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e35506){var ex__30320__auto__ = e35506;
var statearr_35507_36727 = state_35442;
(statearr_35507_36727[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_35442[(4)]))){
var statearr_35511_36728 = state_35442;
(statearr_35511_36728[(1)] = cljs.core.first((state_35442[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__36733 = state_35442;
state_35442 = G__36733;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$state_machine__30317__auto__ = function(state_35442){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30317__auto____1.call(this,state_35442);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30317__auto____0;
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30317__auto____1;
return cljs$core$async$state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_35516 = f__31634__auto__();
(statearr_35516[(6)] = c__31633__auto___36694);

return statearr_35516;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__35523 = arguments.length;
switch (G__35523) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__31633__auto___36744 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__31634__auto__ = (function (){var switch__30316__auto__ = (function (state_35586){
var state_val_35587 = (state_35586[(1)]);
if((state_val_35587 === (7))){
var inst_35576 = (state_35586[(2)]);
var state_35586__$1 = state_35586;
var statearr_35590_36747 = state_35586__$1;
(statearr_35590_36747[(2)] = inst_35576);

(statearr_35590_36747[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35587 === (1))){
var inst_35531 = [];
var inst_35532 = inst_35531;
var inst_35533 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_35586__$1 = (function (){var statearr_35592 = state_35586;
(statearr_35592[(7)] = inst_35533);

(statearr_35592[(8)] = inst_35532);

return statearr_35592;
})();
var statearr_35593_36749 = state_35586__$1;
(statearr_35593_36749[(2)] = null);

(statearr_35593_36749[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35587 === (4))){
var inst_35536 = (state_35586[(9)]);
var inst_35536__$1 = (state_35586[(2)]);
var inst_35539 = (inst_35536__$1 == null);
var inst_35540 = cljs.core.not(inst_35539);
var state_35586__$1 = (function (){var statearr_35594 = state_35586;
(statearr_35594[(9)] = inst_35536__$1);

return statearr_35594;
})();
if(inst_35540){
var statearr_35595_36750 = state_35586__$1;
(statearr_35595_36750[(1)] = (5));

} else {
var statearr_35596_36752 = state_35586__$1;
(statearr_35596_36752[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35587 === (15))){
var inst_35532 = (state_35586[(8)]);
var inst_35568 = cljs.core.vec(inst_35532);
var state_35586__$1 = state_35586;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_35586__$1,(18),out,inst_35568);
} else {
if((state_val_35587 === (13))){
var inst_35562 = (state_35586[(2)]);
var state_35586__$1 = state_35586;
var statearr_35598_36755 = state_35586__$1;
(statearr_35598_36755[(2)] = inst_35562);

(statearr_35598_36755[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35587 === (6))){
var inst_35532 = (state_35586[(8)]);
var inst_35564 = inst_35532.length;
var inst_35565 = (inst_35564 > (0));
var state_35586__$1 = state_35586;
if(cljs.core.truth_(inst_35565)){
var statearr_35600_36756 = state_35586__$1;
(statearr_35600_36756[(1)] = (15));

} else {
var statearr_35601_36757 = state_35586__$1;
(statearr_35601_36757[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35587 === (17))){
var inst_35573 = (state_35586[(2)]);
var inst_35574 = cljs.core.async.close_BANG_(out);
var state_35586__$1 = (function (){var statearr_35602 = state_35586;
(statearr_35602[(10)] = inst_35573);

return statearr_35602;
})();
var statearr_35603_36759 = state_35586__$1;
(statearr_35603_36759[(2)] = inst_35574);

(statearr_35603_36759[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35587 === (3))){
var inst_35578 = (state_35586[(2)]);
var state_35586__$1 = state_35586;
return cljs.core.async.impl.ioc_helpers.return_chan(state_35586__$1,inst_35578);
} else {
if((state_val_35587 === (12))){
var inst_35532 = (state_35586[(8)]);
var inst_35554 = cljs.core.vec(inst_35532);
var state_35586__$1 = state_35586;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_35586__$1,(14),out,inst_35554);
} else {
if((state_val_35587 === (2))){
var state_35586__$1 = state_35586;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_35586__$1,(4),ch);
} else {
if((state_val_35587 === (11))){
var inst_35536 = (state_35586[(9)]);
var inst_35542 = (state_35586[(11)]);
var inst_35532 = (state_35586[(8)]);
var inst_35551 = inst_35532.push(inst_35536);
var tmp35608 = inst_35532;
var inst_35532__$1 = tmp35608;
var inst_35533 = inst_35542;
var state_35586__$1 = (function (){var statearr_35612 = state_35586;
(statearr_35612[(7)] = inst_35533);

(statearr_35612[(8)] = inst_35532__$1);

(statearr_35612[(12)] = inst_35551);

return statearr_35612;
})();
var statearr_35613_36763 = state_35586__$1;
(statearr_35613_36763[(2)] = null);

(statearr_35613_36763[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35587 === (9))){
var inst_35533 = (state_35586[(7)]);
var inst_35546 = cljs.core.keyword_identical_QMARK_(inst_35533,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_35586__$1 = state_35586;
var statearr_35614_36768 = state_35586__$1;
(statearr_35614_36768[(2)] = inst_35546);

(statearr_35614_36768[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35587 === (5))){
var inst_35536 = (state_35586[(9)]);
var inst_35542 = (state_35586[(11)]);
var inst_35533 = (state_35586[(7)]);
var inst_35543 = (state_35586[(13)]);
var inst_35542__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_35536) : f.call(null,inst_35536));
var inst_35543__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_35542__$1,inst_35533);
var state_35586__$1 = (function (){var statearr_35616 = state_35586;
(statearr_35616[(11)] = inst_35542__$1);

(statearr_35616[(13)] = inst_35543__$1);

return statearr_35616;
})();
if(inst_35543__$1){
var statearr_35617_36779 = state_35586__$1;
(statearr_35617_36779[(1)] = (8));

} else {
var statearr_35618_36781 = state_35586__$1;
(statearr_35618_36781[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35587 === (14))){
var inst_35536 = (state_35586[(9)]);
var inst_35542 = (state_35586[(11)]);
var inst_35556 = (state_35586[(2)]);
var inst_35558 = [];
var inst_35559 = inst_35558.push(inst_35536);
var inst_35532 = inst_35558;
var inst_35533 = inst_35542;
var state_35586__$1 = (function (){var statearr_35619 = state_35586;
(statearr_35619[(14)] = inst_35559);

(statearr_35619[(7)] = inst_35533);

(statearr_35619[(15)] = inst_35556);

(statearr_35619[(8)] = inst_35532);

return statearr_35619;
})();
var statearr_35620_36788 = state_35586__$1;
(statearr_35620_36788[(2)] = null);

(statearr_35620_36788[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35587 === (16))){
var state_35586__$1 = state_35586;
var statearr_35625_36789 = state_35586__$1;
(statearr_35625_36789[(2)] = null);

(statearr_35625_36789[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35587 === (10))){
var inst_35548 = (state_35586[(2)]);
var state_35586__$1 = state_35586;
if(cljs.core.truth_(inst_35548)){
var statearr_35628_36796 = state_35586__$1;
(statearr_35628_36796[(1)] = (11));

} else {
var statearr_35629_36801 = state_35586__$1;
(statearr_35629_36801[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35587 === (18))){
var inst_35570 = (state_35586[(2)]);
var state_35586__$1 = state_35586;
var statearr_35633_36802 = state_35586__$1;
(statearr_35633_36802[(2)] = inst_35570);

(statearr_35633_36802[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_35587 === (8))){
var inst_35543 = (state_35586[(13)]);
var state_35586__$1 = state_35586;
var statearr_35634_36805 = state_35586__$1;
(statearr_35634_36805[(2)] = inst_35543);

(statearr_35634_36805[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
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
return (function() {
var cljs$core$async$state_machine__30317__auto__ = null;
var cljs$core$async$state_machine__30317__auto____0 = (function (){
var statearr_35636 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_35636[(0)] = cljs$core$async$state_machine__30317__auto__);

(statearr_35636[(1)] = (1));

return statearr_35636;
});
var cljs$core$async$state_machine__30317__auto____1 = (function (state_35586){
while(true){
var ret_value__30318__auto__ = (function (){try{while(true){
var result__30319__auto__ = switch__30316__auto__(state_35586);
if(cljs.core.keyword_identical_QMARK_(result__30319__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__30319__auto__;
}
break;
}
}catch (e35637){var ex__30320__auto__ = e35637;
var statearr_35638_36806 = state_35586;
(statearr_35638_36806[(2)] = ex__30320__auto__);


if(cljs.core.seq((state_35586[(4)]))){
var statearr_35639_36810 = state_35586;
(statearr_35639_36810[(1)] = cljs.core.first((state_35586[(4)])));

} else {
throw ex__30320__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__30318__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__36819 = state_35586;
state_35586 = G__36819;
continue;
} else {
return ret_value__30318__auto__;
}
break;
}
});
cljs$core$async$state_machine__30317__auto__ = function(state_35586){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__30317__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__30317__auto____1.call(this,state_35586);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__30317__auto____0;
cljs$core$async$state_machine__30317__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__30317__auto____1;
return cljs$core$async$state_machine__30317__auto__;
})()
})();
var state__31635__auto__ = (function (){var statearr_35642 = f__31634__auto__();
(statearr_35642[(6)] = c__31633__auto___36744);

return statearr_35642;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__31635__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
