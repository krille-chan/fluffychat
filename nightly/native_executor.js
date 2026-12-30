(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.j0(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.k(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.o_(b)
return new s(c,this)}:function(){if(s===null)s=A.o_(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.o_(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
o9(a,b,c,d){return{i:a,p:b,e:c,x:d}},
mJ(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.o5==null){A.x_()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.e(A.pp("Return interceptor for "+A.y(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.m3
if(o==null)o=$.m3=A.mI(n)
p=q[o]}if(p!=null)return p
p=A.x4(a)
if(p!=null)return p
if(typeof a=="function")return B.dR
s=Object.getPrototypeOf(a)
if(s==null)return B.cv
if(s===Object.prototype)return B.cv
if(typeof q=="function"){o=$.m3
if(o==null)o=$.m3=A.mI(n)
Object.defineProperty(q,o,{value:B.b5,enumerable:false,writable:true,configurable:true})
return B.b5}return B.b5},
p3(a,b){if(a<0||a>4294967295)throw A.e(A.aE(a,0,4294967295,"length",null))
return J.p4(new Array(a),b)},
aj(a,b){if(a<0||a>4294967295)throw A.e(A.aE(a,0,4294967295,"length",null))
return J.p4(new Array(a),b)},
hK(a,b){if(a<0)throw A.e(A.aM("Length must be a non-negative integer: "+a,null))
return A.k(new Array(a),b.m("q<0>"))},
bR(a,b){if(a<0)throw A.e(A.aM("Length must be a non-negative integer: "+a,null))
return A.k(new Array(a),b.m("q<0>"))},
p4(a,b){var s=A.k(a,b.m("q<0>"))
s.$flags=1
return s},
rR(a,b){var s=t.bP
return J.r6(s.a(a),s.a(b))},
dk(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dF.prototype
return J.eN.prototype}if(typeof a=="string")return J.cT.prototype
if(a==null)return J.eM.prototype
if(typeof a=="boolean")return J.hL.prototype
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bS.prototype
if(typeof a=="symbol")return J.dI.prototype
if(typeof a=="bigint")return J.dH.prototype
return a}if(a instanceof A.M)return a
return J.mJ(a)},
a7(a){if(typeof a=="string")return J.cT.prototype
if(a==null)return a
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bS.prototype
if(typeof a=="symbol")return J.dI.prototype
if(typeof a=="bigint")return J.dH.prototype
return a}if(a instanceof A.M)return a
return J.mJ(a)},
b1(a){if(a==null)return a
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bS.prototype
if(typeof a=="symbol")return J.dI.prototype
if(typeof a=="bigint")return J.dH.prototype
return a}if(a instanceof A.M)return a
return J.mJ(a)},
wU(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dF.prototype
return J.eN.prototype}if(a==null)return a
if(!(a instanceof A.M))return J.dd.prototype
return a},
wV(a){if(typeof a=="number")return J.dG.prototype
if(typeof a=="string")return J.cT.prototype
if(a==null)return a
if(!(a instanceof A.M))return J.dd.prototype
return a},
bh(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bS.prototype
if(typeof a=="symbol")return J.dI.prototype
if(typeof a=="bigint")return J.dH.prototype
return a}if(a instanceof A.M)return a
return J.mJ(a)},
ca(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.dk(a).a0(a,b)},
d(a,b){if(typeof b==="number")if(Array.isArray(a)||A.x3(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.b1(a).k(a,b)},
a1(a,b,c){return J.b1(a).i(a,b,c)},
ov(a,b,c){return J.bh(a).hQ(a,b,c)},
ow(a,b,c){return J.bh(a).hR(a,b,c)},
r2(a,b,c){return J.bh(a).hS(a,b,c)},
r3(a,b,c){return J.bh(a).hT(a,b,c)},
r4(a,b,c){return J.bh(a).hU(a,b,c)},
r5(a){return J.bh(a).hV(a)},
ox(a,b,c){return J.bh(a).dF(a,b,c)},
a2(a,b,c){return J.bh(a).hW(a,b,c)},
L(a){return J.bh(a).hX(a)},
D(a,b,c){return J.bh(a).cZ(a,b,c)},
r6(a,b){return J.wV(a).bG(a,b)},
oy(a,b){return J.b1(a).bB(a,b)},
ej(a,b,c,d){return J.b1(a).a6(a,b,c,d)},
r7(a){return J.bh(a).gu(a)},
aT(a){return J.dk(a).gN(a)},
r8(a){return J.a7(a).gd4(a)},
ek(a){return J.b1(a).gK(a)},
an(a){return J.a7(a).gn(a)},
r9(a){return J.bh(a).gcD(a)},
ra(a){return J.dk(a).gb5(a)},
n3(a){if(typeof a==="number")return a>0?1:a<0?-1:a
return J.wU(a).geT(a)},
rb(a,b,c){return J.b1(a).cn(a,b,c)},
rc(a,b){return J.b1(a).cd(a,b)},
oz(a,b,c){return J.b1(a).bP(a,b,c)},
rd(a,b){return J.b1(a).iw(a,b)},
el(a){return J.dk(a).G(a)},
re(a,b){return J.b1(a).iE(a,b)},
hy:function hy(){},
hL:function hL(){},
eM:function eM(){},
eO:function eO(){},
ci:function ci(){},
hZ:function hZ(){},
dd:function dd(){},
bS:function bS(){},
dH:function dH(){},
dI:function dI(){},
q:function q(a){this.$ti=a},
hJ:function hJ(){},
jS:function jS(a){this.$ti=a},
en:function en(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
dG:function dG(){},
dF:function dF(){},
eN:function eN(){},
cT:function cT(){}},A={nh:function nh(){},
rU(a){return new A.dJ("Field '"+a+"' has been assigned during initialization.")},
k1(a){return new A.dJ("Field '"+a+"' has not been initialized.")},
rV(a){return new A.dJ("Field '"+a+"' has already been initialized.")},
bW(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
kN(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
iU(a,b,c){return a},
o6(a){var s,r
for(s=$.b0.length,r=0;r<s;++r)if(a===$.b0[r])return!0
return!1},
dY(a,b,c,d){A.dW(b,"start")
if(c!=null){A.dW(c,"end")
if(b>c)A.P(A.aE(b,0,c,"start",null))}return new A.fm(a,b,c,d.m("fm<0>"))},
rZ(a,b,c,d){if(t.gt.b(a))return new A.cH(a,b,c.m("@<0>").ak(d).m("cH<1,2>"))
return new A.bT(a,b,c.m("@<0>").ak(d).m("bT<1,2>"))},
dE(){return new A.dX("No element")},
rP(){return new A.dX("Too few elements")},
iz:function iz(a){this.a=0
this.b=a},
dJ:function dJ(a){this.a=a},
ag:function ag(a){this.a=a},
kL:function kL(){},
C:function C(){},
aD:function aD(){},
fm:function fm(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
cX:function cX(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bT:function bT(a,b,c){this.a=a
this.b=b
this.$ti=c},
cH:function cH(a,b,c){this.a=a
this.b=b
this.$ti=c},
eS:function eS(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
aW:function aW(a,b,c){this.a=a
this.b=b
this.$ti=c},
fB:function fB(a,b,c){this.a=a
this.b=b
this.$ti=c},
fC:function fC(a,b,c){this.a=a
this.b=b
this.$ti=c},
cI:function cI(a){this.$ti=a},
es:function es(a){this.$ti=a},
c2:function c2(a,b){this.a=a
this.$ti=b},
fD:function fD(a,b){this.a=a
this.$ti=b},
aB:function aB(){},
bY:function bY(){},
e_:function e_(){},
rr(){throw A.e(A.bs("Cannot modify constant Set"))},
qx(a){var s=A.qw(a)
if(s!=null)return s
return"minified:"+a},
x3(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
y(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.el(a)
return s},
ff(a){var s,r=$.pf
if(r==null)r=$.pf=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
ts(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.a(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
i3(a){var s,r,q,p
if(a instanceof A.M)return A.aI(A.b2(a),null)
s=J.dk(a)
if(s===B.dP||s===B.dS||t.cx.b(a)){r=B.b8(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aI(A.b2(a),null)},
pg(a){var s,r,q
if(a==null||typeof a=="number"||A.mp(a))return J.el(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.az)return a.G(0)
if(a instanceof A.co)return a.hs(!0)
s=$.r1()
for(r=0;r<1;++r){q=s[r].nN(a)
if(q!=null)return q}return"Instance of '"+A.i3(a)+"'"},
pe(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
tt(a){var s,r,q,p=A.k([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.I)(a),++r){q=a[r]
if(!A.iT(q))throw A.e(A.c6(q))
if(q<=65535)B.c.C(p,q)
else if(q<=1114111){B.c.C(p,55296+(B.a.j(q-65536,10)&1023))
B.c.C(p,56320+(q&1023))}else throw A.e(A.c6(q))}return A.pe(p)},
ph(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.iT(q))throw A.e(A.c6(q))
if(q<0)throw A.e(A.c6(q))
if(q>65535)return A.tt(a)}return A.pe(a)},
tu(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
dR(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.a.j(s,10)|55296)>>>0,s&1023|56320)}throw A.e(A.aE(a,0,1114111,null,null))},
dQ(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
tr(a){var s=A.dQ(a).getUTCFullYear()+0
return s},
tp(a){var s=A.dQ(a).getUTCMonth()+1
return s},
tl(a){var s=A.dQ(a).getUTCDate()+0
return s},
tm(a){var s=A.dQ(a).getUTCHours()+0
return s},
to(a){var s=A.dQ(a).getUTCMinutes()+0
return s},
tq(a){var s=A.dQ(a).getUTCSeconds()+0
return s},
tn(a){var s=A.dQ(a).getUTCMilliseconds()+0
return s},
tk(a){var s=a.$thrownJsError
if(s==null)return null
return A.c9(s)},
pi(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.aa(a,s)
a.$thrownJsError=s
s.stack=b.G(0)}},
fY(a){throw A.e(A.c6(a))},
a(a,b){if(a==null)J.an(a)
throw A.e(A.mE(a,b))},
mE(a,b){var s,r="index"
if(!A.iT(b))return new A.bi(!0,b,r,null)
s=A.m(J.an(a))
if(b<0||b>=s)return A.ne(b,s,a,null,r)
return A.nF(b,r)},
wL(a,b,c){if(a<0||a>c)return A.aE(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.aE(b,a,c,"end",null)
return new A.bi(!0,b,"end",null)},
c6(a){return new A.bi(!0,a,null,null)},
e(a){return A.aa(a,new Error())},
aa(a,b){var s
if(a==null)a=new A.bF()
b.dartException=a
s=A.xk
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
xk(){return J.el(this.dartException)},
P(a,b){throw A.aa(a,b==null?new Error():b)},
b(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.P(A.vn(a,b,c),s)},
vn(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.gs.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.fp("'"+s+"': Cannot "+o+" "+l+k+n)},
I(a){throw A.e(A.aA(a))},
bX(a){var s,r,q,p,o,n
a=A.xd(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.k([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.l2(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
l3(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
pn(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
ni(a,b){var s=b==null,r=s?null:b.method
return new A.hP(a,r,s?null:b.receiver)},
aS(a){var s
if(a==null)return new A.kf(a)
if(a instanceof A.et){s=a.a
return A.cs(a,s==null?A.iQ(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.cs(a,a.dartException)
return A.ws(a)},
cs(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
ws(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.a.j(r,16)&8191)===10)switch(q){case 438:return A.cs(a,A.ni(A.y(s)+" (Error "+q+")",null))
case 445:case 5007:A.y(s)
return A.cs(a,new A.f1())}}if(a instanceof TypeError){p=$.qC()
o=$.qD()
n=$.qE()
m=$.qF()
l=$.qI()
k=$.qJ()
j=$.qH()
$.qG()
i=$.qL()
h=$.qK()
g=p.bL(s)
if(g!=null)return A.cs(a,A.ni(A.bI(s),g))
else{g=o.bL(s)
if(g!=null){g.method="call"
return A.cs(a,A.ni(A.bI(s),g))}else if(n.bL(s)!=null||m.bL(s)!=null||l.bL(s)!=null||k.bL(s)!=null||j.bL(s)!=null||m.bL(s)!=null||i.bL(s)!=null||h.bL(s)!=null){A.bI(s)
return A.cs(a,new A.f1())}}return A.cs(a,new A.ip(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.fk()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.cs(a,new A.bi(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.fk()
return a},
c9(a){var s
if(a instanceof A.et)return a.b
if(a==null)return new A.fQ(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.fQ(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
iZ(a){if(a==null)return J.aT(a)
if(typeof a=="object")return A.ff(a)
return J.aT(a)},
wI(a){if(typeof a=="number")return B.b.gN(a)
if(a instanceof A.iM)return A.ff(a)
if(a instanceof A.co)return a.gN(a)
return A.iZ(a)},
qf(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
vI(a,b,c,d,e,f){t.Z.a(a)
switch(A.m(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.lR("Unsupported number of arguments for wrapped closure"))},
eg(a,b){var s=a.$identity
if(!!s)return s
s=A.wJ(a,b)
a.$identity=s
return s},
wJ(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.vI)},
ro(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.ii().constructor.prototype):Object.create(new A.dm(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.oH(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.rk(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.oH(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
rk(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.rh)}throw A.e("Error in functionType of tearoff")},
rl(a,b,c,d){var s=A.oG
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
oH(a,b,c,d){if(c)return A.rn(a,b,d)
return A.rl(b.length,d,a,b)},
rm(a,b,c,d){var s=A.oG,r=A.ri
switch(b?-1:a){case 0:throw A.e(new A.ih("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
rn(a,b,c){var s,r
if($.oE==null)$.oE=A.oD("interceptor")
if($.oF==null)$.oF=A.oD("receiver")
s=b.length
r=A.rm(s,c,a,b)
return r},
o_(a){return A.ro(a)},
rh(a,b){return A.fU(v.typeUniverse,A.b2(a.a),b)},
oG(a){return a.a},
ri(a){return a.b},
oD(a){var s,r,q,p=new A.dm("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.e(A.aM("Field name "+a+" not found.",null))},
mI(a){return v.getIsolateTag(a)},
z6(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
x4(a){var s,r,q,p,o,n=A.bI($.qj.$1(a)),m=$.mF[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.mO[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.pQ($.q4.$2(a,n))
if(q!=null){m=$.mF[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.mO[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.mR(s)
$.mF[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.mO[n]=s
return s}if(p==="-"){o=A.mR(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.qq(a,s)
if(p==="*")throw A.e(A.pp(n))
if(v.leafTags[n]===true){o=A.mR(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.qq(a,s)},
qq(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.o9(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
mR(a){return J.o9(a,!1,null,!!a.$iaV)},
x6(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.mR(s)
else return J.o9(s,c,null,null)},
x_(){if(!0===$.o5)return
$.o5=!0
A.x0()},
x0(){var s,r,q,p,o,n,m,l
$.mF=Object.create(null)
$.mO=Object.create(null)
A.wZ()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.qs.$1(o)
if(n!=null){m=A.x6(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
wZ(){var s,r,q,p,o,n,m=B.d9()
m=A.ed(B.da,A.ed(B.db,A.ed(B.b9,A.ed(B.b9,A.ed(B.dc,A.ed(B.dd,A.ed(B.de(B.b8),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.qj=new A.mL(p)
$.q4=new A.mM(o)
$.qs=new A.mN(n)},
ed(a,b){return a(b)||b},
wK(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
xd(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
bt:function bt(a,b){this.a=a
this.b=b},
dp:function dp(){},
dq:function dq(a,b,c){this.a=a
this.b=b
this.$ti=c},
fI:function fI(a,b){this.a=a
this.$ti=b},
dh:function dh(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aU:function aU(a,b){this.a=a
this.$ti=b},
er:function er(){},
ez:function ez(a,b){this.a=a
this.$ti=b},
hx:function hx(){},
dD:function dD(a,b){this.a=a
this.$ti=b},
fj:function fj(){},
l2:function l2(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
f1:function f1(){},
hP:function hP(a,b,c){this.a=a
this.b=b
this.c=c},
ip:function ip(a){this.a=a},
kf:function kf(a){this.a=a},
et:function et(a,b){this.a=a
this.b=b},
fQ:function fQ(a){this.a=a
this.b=null},
az:function az(){},
h7:function h7(){},
h8:function h8(){},
ik:function ik(){},
ii:function ii(){},
dm:function dm(a,b){this.a=a
this.b=b},
ih:function ih(a){this.a=a},
bm:function bm(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
k5:function k5(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
cW:function cW(a,b){this.a=a
this.$ti=b},
Z:function Z(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
eQ:function eQ(a,b){this.a=a
this.$ti=b},
ah:function ah(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cV:function cV(a,b){this.a=a
this.$ti=b},
eP:function eP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cU:function cU(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
mL:function mL(a){this.a=a},
mM:function mM(a){this.a=a},
mN:function mN(a){this.a=a},
co:function co(){},
e6:function e6(){},
c(a){throw A.aa(A.k1(a),new Error())},
z(a){throw A.aa(A.rV(a),new Error())},
j0(a){throw A.aa(A.rU(a),new Error())},
pt(a){var s=new A.lP(a)
return s.b=s},
lP:function lP(a){this.a=a
this.b=null},
aH(a,b,c){},
o(a){var s,r,q
if(t.iy.b(a))return a
s=J.a7(a)
r=A.G(s.gn(a),null,!1,t.z)
for(q=0;q<s.gn(a);++q)B.c.i(r,q,s.k(a,q))
return r},
t2(a,b,c){A.aH(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
t3(a){return new Float32Array(a)},
t4(a,b,c){A.aH(a,b,c)
c=B.a.V(a.byteLength-b,4)
return new Float32Array(a,b,c)},
t5(a,b,c){A.aH(a,b,c)
c=B.a.V(a.byteLength-b,2)
return new Int16Array(a,b,c)},
p8(a){return new Int32Array(a)},
t6(a,b,c){A.aH(a,b,c)
c=B.a.V(a.byteLength-b,4)
return new Int32Array(a,b,c)},
p9(a){return new Int8Array(a)},
t7(a,b,c){var s
A.aH(a,b,c)
s=new Int8Array(a,b)
return s},
t8(a){return new Uint16Array(a)},
kd(a){return new Uint16Array(A.o(a))},
t9(a,b,c){A.aH(a,b,c)
c=B.a.V(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
ta(a){return new Uint32Array(a)},
tb(a,b,c){A.aH(a,b,c)
if(c==null)c=B.a.V(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
dM(a){return new Uint8Array(a)},
dN(a){return new Uint8Array(A.o(a))},
tc(a,b,c){A.aH(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
c5(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.mE(b,a))},
iR(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.e(A.wL(a,b,c))
if(b==null)return c
return b},
cY:function cY(){},
eY:function eY(){},
iN:function iN(a){this.a=a},
hT:function hT(){},
ak:function ak(){},
ck:function ck(){},
aX:function aX(){},
eT:function eT(){},
eU:function eU(){},
eV:function eV(){},
eW:function eW(){},
eX:function eX(){},
eZ:function eZ(){},
f_:function f_(){},
f0:function f0(){},
cZ:function cZ(){},
fK:function fK(){},
fL:function fL(){},
fM:function fM(){},
fN:function fN(){},
nG(a,b){var s=b.c
return s==null?b.c=A.fS(a,"cL",[b.x]):s},
pl(a){var s=a.w
if(s===6||s===7)return A.pl(a.x)
return s===11||s===12},
tA(a){return a.as},
W(a){return A.me(v.typeUniverse,a,!1)},
x2(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.cq(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
cq(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cq(a1,s,a3,a4)
if(r===s)return a2
return A.pD(a1,r,!0)
case 7:s=a2.x
r=A.cq(a1,s,a3,a4)
if(r===s)return a2
return A.pC(a1,r,!0)
case 8:q=a2.y
p=A.eb(a1,q,a3,a4)
if(p===q)return a2
return A.fS(a1,a2.x,p)
case 9:o=a2.x
n=A.cq(a1,o,a3,a4)
m=a2.y
l=A.eb(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.nP(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.eb(a1,j,a3,a4)
if(i===j)return a2
return A.pE(a1,k,i)
case 11:h=a2.x
g=A.cq(a1,h,a3,a4)
f=a2.y
e=A.wn(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.pB(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.eb(a1,d,a3,a4)
o=a2.x
n=A.cq(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.nQ(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.e(A.h3("Attempted to substitute unexpected RTI kind "+a0))}},
eb(a,b,c,d){var s,r,q,p,o=b.length,n=A.mh(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cq(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
wo(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.mh(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cq(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
wn(a,b,c,d){var s,r=b.a,q=A.eb(a,r,c,d),p=b.b,o=A.eb(a,p,c,d),n=b.c,m=A.wo(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.iE()
s.a=q
s.b=o
s.c=m
return s},
k(a,b){a[v.arrayRti]=b
return a},
my(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.wY(s)
return a.$S()}return null},
x1(a,b){var s
if(A.pl(b))if(a instanceof A.az){s=A.my(a)
if(s!=null)return s}return A.b2(a)},
b2(a){if(a instanceof A.M)return A.n(a)
if(Array.isArray(a))return A.au(a)
return A.nV(J.dk(a))},
au(a){var s=a[v.arrayRti],r=t.dG
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
n(a){var s=a.$ti
return s!=null?s:A.nV(a)},
nV(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.vE(a,s)},
vE(a,b){var s=a instanceof A.az?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.uW(v.typeUniverse,s.name)
b.$ccache=r
return r},
wY(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.me(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
wX(a){return A.c8(A.n(a))},
o4(a){var s=A.my(a)
return A.c8(s==null?A.b2(a):s)},
nX(a){var s
if(a instanceof A.co)return A.wP(a.$r,a.fJ())
s=a instanceof A.az?A.my(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.ra(a).a
if(Array.isArray(a))return A.au(a)
return A.b2(a)},
c8(a){var s=a.r
return s==null?a.r=new A.iM(a):s},
wP(a,b){var s,r,q=b,p=q.length
if(p===0)return t.aK
if(0>=p)return A.a(q,0)
s=A.fU(v.typeUniverse,A.nX(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.pG(v.typeUniverse,s,A.nX(q[r]))}return A.fU(v.typeUniverse,s,a)},
bv(a){return A.c8(A.me(v.typeUniverse,a,!1))},
vD(a){var s=this
s.b=A.wl(s)
return s.b(a)},
wl(a){var s,r,q,p,o
if(a===t.K)return A.vO
if(A.dl(a))return A.vS
s=a.w
if(s===6)return A.vz
if(s===1)return A.pV
if(s===7)return A.vJ
r=A.wk(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.dl)){a.f="$i"+q
if(q==="r")return A.vM
if(a===t.m)return A.vL
return A.vR}}else if(s===10){p=A.wK(a.x,a.y)
o=p==null?A.pV:p
return o==null?A.iQ(o):o}return A.vx},
wk(a){if(a.w===8){if(a===t.p)return A.iT
if(a===t.Y||a===t.q)return A.vN
if(a===t.N)return A.vQ
if(a===t.y)return A.mp}return null},
vC(a){var s=this,r=A.vw
if(A.dl(s))r=A.v7
else if(s===t.K)r=A.iQ
else if(A.ei(s)){r=A.vy
if(s===t.w)r=A.v5
else if(s===t.jv)r=A.pQ
else if(s===t.fU)r=A.v3
else if(s===t.jh)r=A.pP
else if(s===t.jX)r=A.v4
else if(s===t.mU)r=A.v6}else if(s===t.p)r=A.m
else if(s===t.N)r=A.bI
else if(s===t.y)r=A.pO
else if(s===t.q)r=A.nR
else if(s===t.Y)r=A.iP
else if(s===t.m)r=A.bH
s.a=r
return s.a(a)},
vx(a){var s=this
if(a==null)return A.ei(s)
return A.qm(v.typeUniverse,A.x1(a,s),s)},
vz(a){if(a==null)return!0
return this.x.b(a)},
vR(a){var s,r=this
if(a==null)return A.ei(r)
s=r.f
if(a instanceof A.M)return!!a[s]
return!!J.dk(a)[s]},
vM(a){var s,r=this
if(a==null)return A.ei(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.M)return!!a[s]
return!!J.dk(a)[s]},
vL(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.M)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
pU(a){if(typeof a=="object"){if(a instanceof A.M)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
vw(a){var s=this
if(a==null){if(A.ei(s))return a}else if(s.b(a))return a
throw A.aa(A.pR(a,s),new Error())},
vy(a){var s=this
if(a==null||s.b(a))return a
throw A.aa(A.pR(a,s),new Error())},
pR(a,b){return new A.e8("TypeError: "+A.pu(a,A.aI(b,null)))},
wF(a,b,c,d){if(A.qm(v.typeUniverse,a,b))return a
throw A.aa(A.uO("The type argument '"+A.aI(a,null)+"' is not a subtype of the type variable bound '"+A.aI(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
pu(a,b){return A.jm(a)+": type '"+A.aI(A.nX(a),null)+"' is not a subtype of type '"+b+"'"},
uO(a){return new A.e8("TypeError: "+a)},
be(a,b){return new A.e8("TypeError: "+A.pu(a,b))},
vJ(a){var s=this
return s.x.b(a)||A.nG(v.typeUniverse,s).b(a)},
vO(a){return a!=null},
iQ(a){if(a!=null)return a
throw A.aa(A.be(a,"Object"),new Error())},
vS(a){return!0},
v7(a){return a},
pV(a){return!1},
mp(a){return!0===a||!1===a},
pO(a){if(!0===a)return!0
if(!1===a)return!1
throw A.aa(A.be(a,"bool"),new Error())},
v3(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.aa(A.be(a,"bool?"),new Error())},
iP(a){if(typeof a=="number")return a
throw A.aa(A.be(a,"double"),new Error())},
v4(a){if(typeof a=="number")return a
if(a==null)return a
throw A.aa(A.be(a,"double?"),new Error())},
iT(a){return typeof a=="number"&&Math.floor(a)===a},
m(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.aa(A.be(a,"int"),new Error())},
v5(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.aa(A.be(a,"int?"),new Error())},
vN(a){return typeof a=="number"},
nR(a){if(typeof a=="number")return a
throw A.aa(A.be(a,"num"),new Error())},
pP(a){if(typeof a=="number")return a
if(a==null)return a
throw A.aa(A.be(a,"num?"),new Error())},
vQ(a){return typeof a=="string"},
bI(a){if(typeof a=="string")return a
throw A.aa(A.be(a,"String"),new Error())},
pQ(a){if(typeof a=="string")return a
if(a==null)return a
throw A.aa(A.be(a,"String?"),new Error())},
bH(a){if(A.pU(a))return a
throw A.aa(A.be(a,"JSObject"),new Error())},
v6(a){if(a==null)return a
if(A.pU(a))return a
throw A.aa(A.be(a,"JSObject?"),new Error())},
pY(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aI(a[q],b)
return s},
w0(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.pY(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aI(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
pS(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.k([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.c.C(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aI(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aI(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aI(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aI(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aI(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aI(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aI(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aI(a.x,b)+">"
if(l===8){p=A.wr(a.x)
o=a.y
return o.length>0?p+("<"+A.pY(o,b)+">"):p}if(l===10)return A.w0(a,b)
if(l===11)return A.pS(a,b,null)
if(l===12)return A.pS(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
wr(a){var s=A.qw(a)
if(s!=null)return s
return"minified:"+a},
uX(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
uW(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.me(a,b,!1)
else if(typeof m=="number"){s=m
r=A.fT(a,5,"#")
q=A.mh(s)
for(p=0;p<s;++p)q[p]=r
o=A.fS(a,b,q)
n[b]=o
return o}else return m},
uV(a,b){return A.pI(a.tR,b)},
uU(a,b){return A.pI(a.eT,b)},
me(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.pF(a,null,b,!1)
r.set(b,s)
return s},
fU(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.pF(a,b,c,!0)
q.set(c,r)
return r},
pG(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.nP(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
pF(a,b,c,d){return A.uL(A.uF(a,b,c,d))},
cp(a,b){b.a=A.vC
b.b=A.vD
return b},
fT(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.br(null,null)
s.w=b
s.as=c
r=A.cp(a,s)
a.eC.set(c,r)
return r},
pD(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.uS(a,b,r,c)
a.eC.set(r,s)
return s},
uS(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.dl(b))if(!(b===t.b||b===t.v))if(s!==6)r=s===7&&A.ei(b.x)
if(r)return b
else if(s===1)return t.b}q=new A.br(null,null)
q.w=6
q.x=b
q.as=c
return A.cp(a,q)},
pC(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.uQ(a,b,r,c)
a.eC.set(r,s)
return s},
uQ(a,b,c,d){var s,r
if(d){s=b.w
if(A.dl(b)||b===t.K)return b
else if(s===1)return A.fS(a,"cL",[b])
else if(b===t.b||b===t.v)return t.gK}r=new A.br(null,null)
r.w=7
r.x=b
r.as=c
return A.cp(a,r)},
uT(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.br(null,null)
s.w=13
s.x=b
s.as=q
r=A.cp(a,s)
a.eC.set(q,r)
return r},
fR(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
uP(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
fS(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.fR(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.br(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.cp(a,r)
a.eC.set(p,q)
return q},
nP(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.fR(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.br(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.cp(a,o)
a.eC.set(q,n)
return n},
pE(a,b,c){var s,r,q="+"+(b+"("+A.fR(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.br(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.cp(a,s)
a.eC.set(q,r)
return r},
pB(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.fR(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.fR(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.uP(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.br(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.cp(a,p)
a.eC.set(r,o)
return o},
nQ(a,b,c,d){var s,r=b.as+("<"+A.fR(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.uR(a,b,c,r,d)
a.eC.set(r,s)
return s},
uR(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.mh(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cq(a,b,r,0)
m=A.eb(a,c,r,0)
return A.nQ(a,n,m,c!==m)}}l=new A.br(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.cp(a,l)},
uF(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
uL(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.uH(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.py(a,r,l,k,!1)
else if(q===46)r=A.py(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.dj(a.u,a.e,k.pop()))
break
case 94:k.push(A.uT(a.u,k.pop()))
break
case 35:k.push(A.fT(a.u,5,"#"))
break
case 64:k.push(A.fT(a.u,2,"@"))
break
case 126:k.push(A.fT(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.uJ(a,k)
break
case 38:A.uI(a,k)
break
case 63:p=a.u
k.push(A.pD(p,A.dj(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.pC(p,A.dj(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.uG(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.pz(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.uM(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.dj(a.u,a.e,m)},
uH(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
py(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.uX(s,o.x)[p]
if(n==null)A.P('No "'+p+'" in "'+A.tA(o)+'"')
d.push(A.fU(s,o,n))}else d.push(p)
return m},
uJ(a,b){var s,r=a.u,q=A.px(a,b),p=b.pop()
if(typeof p=="string")b.push(A.fS(r,p,q))
else{s=A.dj(r,a.e,p)
switch(s.w){case 11:b.push(A.nQ(r,s,q,a.n))
break
default:b.push(A.nP(r,s,q))
break}}},
uG(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.px(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.dj(p,a.e,o)
q=new A.iE()
q.a=s
q.b=n
q.c=m
b.push(A.pB(p,r,q))
return
case-4:b.push(A.pE(p,b.pop(),s))
return
default:throw A.e(A.h3("Unexpected state under `()`: "+A.y(o)))}},
uI(a,b){var s=b.pop()
if(0===s){b.push(A.fT(a.u,1,"0&"))
return}if(1===s){b.push(A.fT(a.u,4,"1&"))
return}throw A.e(A.h3("Unexpected extended operation "+A.y(s)))},
px(a,b){var s=b.splice(a.p)
A.pz(a.u,a.e,s)
a.p=b.pop()
return s},
dj(a,b,c){if(typeof c=="string")return A.fS(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.uK(a,b,c)}else return c},
pz(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.dj(a,b,c[s])},
uM(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.dj(a,b,c[s])},
uK(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.e(A.h3("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.e(A.h3("Bad index "+c+" for "+b.G(0)))},
qm(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.af(a,b,null,c,null)
r.set(c,s)}return s},
af(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.dl(d))return!0
s=b.w
if(s===4)return!0
if(A.dl(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.af(a,c[b.x],c,d,e))return!0
q=d.w
p=t.b
if(b===p||b===t.v){if(q===7)return A.af(a,b,c,d.x,e)
return d===p||d===t.v||q===6}if(d===t.K){if(s===7)return A.af(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.af(a,b.x,c,d,e))return!1
return A.af(a,A.nG(a,b),c,d,e)}if(s===6)return A.af(a,p,c,d,e)&&A.af(a,b.x,c,d,e)
if(q===7){if(A.af(a,b,c,d.x,e))return!0
return A.af(a,b,c,A.nG(a,d),e)}if(q===6)return A.af(a,b,c,p,e)||A.af(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.lZ)return!0
if(q===12){if(b===t.dY)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.af(a,j,c,i,e)||!A.af(a,i,e,j,c))return!1}return A.pT(a,b.x,c,d.x,e)}if(q===11){if(b===t.dY)return!0
if(p)return!1
return A.pT(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.vK(a,b,c,d,e)}if(o&&q===10)return A.vP(a,b,c,d,e)
return!1},
pT(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.af(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.af(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.af(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.af(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.af(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
vK(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.fU(a,b,r[o])
return A.pN(a,p,null,c,d.y,e)}return A.pN(a,b.y,null,c,d.y,e)},
pN(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.af(a,b[s],d,e[s],f))return!1
return!0},
vP(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.af(a,r[s],c,q[s],e))return!1
return!0},
ei(a){var s=a.w,r=!0
if(!(a===t.b||a===t.v))if(!A.dl(a))if(s!==6)r=s===7&&A.ei(a.x)
return r},
dl(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
pI(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
mh(a){return a>0?new Array(a):v.typeUniverse.sEA},
br:function br(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
iE:function iE(){this.c=this.b=this.a=null},
iM:function iM(a){this.a=a},
iC:function iC(){},
e8:function e8(a){this.a=a},
uz(){var s,r,q
if(self.scheduleImmediate!=null)return A.wz()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.eg(new A.lM(s),1)).observe(r,{childList:true})
return new A.lL(s,r,q)}else if(self.setImmediate!=null)return A.wA()
return A.wB()},
uA(a){self.scheduleImmediate(A.eg(new A.lN(t.M.a(a)),0))},
uB(a){self.setImmediate(A.eg(new A.lO(t.M.a(a)),0))},
uC(a){t.M.a(a)
A.uN(0,a)},
uN(a,b){var s=new A.ma()
s.jq(a,b)
return s},
vW(a){return new A.ix(new A.ai($.a6,a.m("ai<0>")),a.m("ix<0>"))},
va(a,b){a.$2(0,null)
b.b=!0
return b.a},
z_(a,b){A.vb(a,b)},
v9(a,b){b.ex(a)},
v8(a,b){b.ey(A.aS(a),A.c9(a))},
vb(a,b){var s,r,q=new A.ml(b),p=new A.mm(b)
if(a instanceof A.ai)a.hr(q,p,t.z)
else{s=t.z
if(a instanceof A.ai)a.iz(q,p,s)
else{r=new A.ai($.a6,t.c)
r.a=8
r.c=a
r.hr(q,p,s)}}},
wu(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.a6
return r.hc(r,t.lD.a(new A.mw(s)),t.x,t.p,t.z)},
j6(a){var s
if(t.C.b(a)){s=a.gcJ()
if(s!=null)return s}return B.ah},
vF(a,b){var s=$.a6
if(s===B.a6)return null
s.kL(s,a,b)
return null},
vG(a,b){if($.a6!==B.a6)A.vF(a,b)
if(b==null)if(t.C.b(a)){b=a.gcJ()
if(b==null){A.pi(a,B.ah)
b=B.ah}}else b=B.ah
else if(t.C.b(a))A.pi(a,b)
return new A.b3(a,b)},
nJ(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.c;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.tB()
b.dW(new A.b3(new A.bi(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.h6(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.dA()
b.dg(n.a)
A.e3(b,p)
return}b.a^=2
o=b.b
o.cU(o,new A.lV(n,b))},
e3(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.u,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.fS(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.e3(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.a6
if(h!==i)$.a6=i
else h=null
d=d.c
if((d&15)===8)new A.lZ(q,e,n).$0()
else if(o){if((d&1)!==0)new A.lY(q,j).$0()}else if((d&2)!==0)new A.lX(e,q).$0()
if(h!=null)$.a6=h
d=q.c
if(d instanceof A.ai){p=q.a.$ti
p=p.m("cL<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.dB(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.nJ(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.dB(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
w1(a,b){var s=t.f
if(s.b(a))return b.hc(b,s.a(a),t.z,t.K,t.l)
s=t.e
if(s.b(a))return b.hd(b,s.a(a),t.z,t.K)
throw A.e(A.n5(a,"onError",u.c))},
vY(){var s,r
for(s=$.ea;s!=null;s=$.ea){$.fW=null
r=s.b
$.ea=r
if(r==null)$.fV=null
s.a.$0()}},
wm(){$.nW=!0
try{A.vY()}finally{$.fW=null
$.nW=!1
if($.ea!=null)$.om().$1(A.q5())}},
pZ(a){var s=new A.iy(a),r=$.fV
if(r==null){$.ea=$.fV=s
if(!$.nW)$.om().$1(A.q5())}else $.fV=r.b=s},
wj(a){var s,r,q,p=$.ea
if(p==null){A.pZ(a)
$.fW=$.fV
return}s=new A.iy(a)
r=$.fW
if(r==null){s.b=p
$.ea=$.fW=s}else{q=r.b
s.b=q
$.fW=r.b=s
if(q==null)$.fV=s}},
yd(a,b){A.iU(a,"stream",t.K)
return new A.iK(b.m("iK<0>"))},
we(a,b){A.wj(new A.ms(a,b))},
wf(a,b){if(B.a6!==a)b=a.mO(b,t.x)
A.pZ(b)},
lM:function lM(a){this.a=a},
lL:function lL(a,b,c){this.a=a
this.b=b
this.c=c},
lN:function lN(a){this.a=a},
lO:function lO(a){this.a=a},
ma:function ma(){},
mb:function mb(a,b){this.a=a
this.b=b},
ix:function ix(a,b){this.a=a
this.b=!1
this.$ti=b},
ml:function ml(a){this.a=a},
mm:function mm(a){this.a=a},
mw:function mw(a){this.a=a},
b3:function b3(a,b){this.a=a
this.b=b},
iA:function iA(){},
fE:function fE(a,b){this.a=a
this.$ti=b},
dg:function dg(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
ai:function ai(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
lS:function lS(a,b){this.a=a
this.b=b},
lW:function lW(a,b){this.a=a
this.b=b},
lV:function lV(a,b){this.a=a
this.b=b},
lU:function lU(a,b){this.a=a
this.b=b},
lT:function lT(a,b){this.a=a
this.b=b},
lZ:function lZ(a,b,c){this.a=a
this.b=b
this.c=c},
m_:function m_(a,b){this.a=a
this.b=b},
m0:function m0(a){this.a=a},
lY:function lY(a,b){this.a=a
this.b=b},
lX:function lX(a,b){this.a=a
this.b=b},
iy:function iy(a){this.a=a
this.b=null},
iK:function iK(a){this.$ti=a},
lJ:function lJ(){},
lK:function lK(a,b,c){this.a=a
this.b=b
this.c=c},
ms:function ms(a,b){this.a=a
this.b=b},
pv(a,b){var s=a[b]
return s===a?null:s},
nL(a,b,c){if(c==null)a[b]=a
else a[b]=c},
nK(){var s=Object.create(null)
A.nL(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
rW(a,b){return new A.bm(a.m("@<0>").ak(b).m("bm<1,2>"))},
nj(a,b,c){return b.m("@<0>").ak(c).m("k4<1,2>").a(A.qf(a,new A.bm(b.m("@<0>").ak(c).m("bm<1,2>"))))},
E(a,b){return new A.bm(a.m("@<0>").ak(b).m("bm<1,2>"))},
rX(a){return new A.di(a.m("di<0>"))},
nk(a){return new A.di(a.m("di<0>"))},
nN(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
dK(a,b,c){var s=A.rW(b,c)
a.bK(0,new A.k6(s,b,c))
return s},
rY(a,b){var s=A.rX(b)
s.cz(0,a)
return s},
nm(a){var s,r
if(A.o6(a))return"{...}"
s=new A.fl("")
try{r={}
B.c.C($.b0,a)
s.a+="{"
r.a=!0
a.bK(0,new A.ka(r,s))
s.a+="}"}finally{if(0>=$.b0.length)return A.a($.b0,-1)
$.b0.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
fF:function fF(){},
e4:function e4(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
fG:function fG(a,b){this.a=a
this.$ti=b},
fH:function fH(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
di:function di(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
iH:function iH(a){this.a=a
this.b=null},
fJ:function fJ(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
k6:function k6(a,b,c){this.a=a
this.b=b
this.c=c},
J:function J(){},
as:function as(){},
ka:function ka(a,b){this.a=a
this.b=b},
cm:function cm(){},
fP:function fP(){},
uZ(a,b,c){var s,r,q,p,o=c-b
if(o<=4096)s=$.qX()
else s=new Uint8Array(o)
for(r=0;r<o;++r){q=b+r
if(!(q<a.length))return A.a(a,q)
p=a[q]
if((p&255)!==p)p=255
s[r]=p}return s},
uY(a,b,c,d){var s=a?$.qW():$.qV()
if(s==null)return null
if(0===c&&d===b.length)return A.pH(s,b)
return A.pH(s,b.subarray(c,d))},
pH(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
v_(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
mg:function mg(){},
mf:function mf(){},
md:function md(){},
mc:function mc(){},
dn:function dn(){},
hc:function hc(){},
he:function he(){},
hQ:function hQ(){},
k3:function k3(){},
k2:function k2(a){this.a=a},
iq:function iq(){},
ir:function ir(a){this.a=a},
iO:function iO(a){this.a=a
this.b=16
this.c=0},
ru(a,b){a=A.aa(a,new Error())
if(a==null)a=A.iQ(a)
a.stack=b.G(0)
throw a},
G(a,b,c,d){var s,r=c?J.hK(a,d):J.p3(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
dL(a,b,c){var s,r=A.k([],c.m("q<0>"))
for(s=J.ek(a);s.F();)B.c.C(r,c.a(s.gR()))
if(b)return r
r.$flags=1
return r},
v(a,b){var s,r
if(Array.isArray(a))return A.k(a.slice(0),b.m("q<0>"))
s=A.k([],b.m("q<0>"))
for(r=J.ek(a);r.F();)B.c.C(s,r.gR())
return s},
p7(a,b,c){var s,r=J.hK(a,c)
for(s=0;s<a;++s)B.c.i(r,s,b.$1(s))
return r},
ij(a,b,c){var s,r,q,p,o
A.dW(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.e(A.aE(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.ph(b>0||c<o?p.slice(b,c):p)}if(t.hD.b(a))return A.tC(a,b,c)
if(r)a=J.rd(a,c)
if(b>0)a=J.rc(a,b)
s=A.v(a,t.p)
return A.ph(s)},
tC(a,b,c){var s=a.length
if(b>=s)return""
return A.tu(a,b,c==null||c>s?s:c)},
pm(a,b,c){var s=J.ek(b)
if(!s.F())return a
if(c.length===0){do a+=A.y(s.gR())
while(s.F())}else{a+=A.y(s.gR())
while(s.F())a=a+c+A.y(s.gR())}return a},
tB(){return A.c9(new Error())},
rs(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
oK(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
hd(a){if(a>=10)return""+a
return"0"+a},
jm(a){if(typeof a=="number"||A.mp(a)||a==null)return J.el(a)
if(typeof a=="string")return JSON.stringify(a)
return A.pg(a)},
rv(a,b){A.iU(a,"error",t.K)
A.iU(b,"stackTrace",t.l)
A.ru(a,b)},
h3(a){return new A.h2(a)},
aM(a,b){return new A.bi(!1,null,b,a)},
n5(a,b,c){return new A.bi(!0,a,b,c)},
tz(a){var s=null
return new A.bV(s,s,!1,s,s,a)},
nF(a,b){return new A.bV(null,null,!0,a,b,"Value not in range")},
aE(a,b,c,d,e){return new A.bV(b,c,!0,a,d,"Invalid value")},
bq(a,b,c){if(0>a||a>c)throw A.e(A.aE(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.aE(b,a,c,"end",null))
return b}return c},
dW(a,b){if(a<0)throw A.e(A.aE(a,0,null,b,null))
return a},
ne(a,b,c,d,e){return new A.hv(b,!0,a,e,"Index out of range")},
bs(a){return new A.fp(a)},
pp(a){return new A.io(a)},
kM(a){return new A.dX(a)},
aA(a){return new A.ha(a)},
oP(a,b,c){return new A.bx(a,b,c)},
rQ(a,b,c){var s,r
if(A.o6(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.k([],t.s)
B.c.C($.b0,a)
try{A.vT(a,s)}finally{if(0>=$.b0.length)return A.a($.b0,-1)
$.b0.pop()}r=A.pm(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
ng(a,b,c){var s,r
if(A.o6(a))return b+"..."+c
s=new A.fl(b)
B.c.C($.b0,a)
try{r=s
r.a=A.pm(r.a,a,", ")}finally{if(0>=$.b0.length)return A.a($.b0,-1)
$.b0.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
vT(a,b){var s,r,q,p,o,n,m,l=a.gK(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.F())return
s=A.y(l.gR())
B.c.C(b,s)
k+=s.length+2;++j}if(!l.F()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gR();++j
if(!l.F()){if(j<=4){B.c.C(b,A.y(p))
return}r=A.y(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gR();++j
for(;l.F();p=o,o=n){n=l.gR();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.c.C(b,"...")
return}}q=A.y(p)
r=A.y(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.c.C(b,m)
B.c.C(b,q)
B.c.C(b,r)},
kg(a,b,c,d){var s
if(B.F===c){s=J.aT(a)
b=J.aT(b)
return A.kN(A.bW(A.bW($.j3(),s),b))}if(B.F===d){s=J.aT(a)
b=J.aT(b)
c=J.aT(c)
return A.kN(A.bW(A.bW(A.bW($.j3(),s),b),c))}s=J.aT(a)
b=J.aT(b)
c=J.aT(c)
d=J.aT(d)
d=A.kN(A.bW(A.bW(A.bW(A.bW($.j3(),s),b),c),d))
return d},
p(a){var s,r,q=$.j3()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.I)(a),++r)q=A.bW(q,J.aT(a[r]))
return A.kN(q)},
cG:function cG(a,b,c){this.a=a
this.b=b
this.c=c},
lQ:function lQ(){},
Y:function Y(){},
h2:function h2(a){this.a=a},
bF:function bF(){},
bi:function bi(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bV:function bV(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
hv:function hv(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
fp:function fp(a){this.a=a},
io:function io(a){this.a=a},
dX:function dX(a){this.a=a},
ha:function ha(a){this.a=a},
hV:function hV(){},
fk:function fk(){},
lR:function lR(a){this.a=a},
bx:function bx(a,b,c){this.a=a
this.b=b
this.c=c},
f:function f(){},
cj:function cj(a,b,c){this.a=a
this.b=b
this.$ti=c},
at:function at(){},
M:function M(){},
iL:function iL(){},
fl:function fl(a){this.a=a},
hg:function hg(a,b){this.a=a
this.$ti=b},
ke:function ke(a){this.a=a},
vi(a,b,c){t.Z.a(a)
if(A.m(c)>=1)return a.$1(b)
return a.$0()},
pX(a){return a==null||A.mp(a)||typeof a=="number"||typeof a=="string"||t.jx.b(a)||t.D.b(a)||t.nn.b(a)||t.m6.b(a)||t.hM.b(a)||t.bW.b(a)||t.W.b(a)||t.pk.b(a)||t.kI.b(a)||t.lo.b(a)||t.fW.b(a)},
o7(a){if(A.pX(a))return a
return new A.mP(new A.e4(t.mp)).$1(a)},
xb(a,b){var s=new A.ai($.a6,b.m("ai<0>")),r=new A.fE(s,b.m("fE<0>"))
a.then(A.eg(new A.mT(r,b),1),A.eg(new A.mU(r),1))
return s},
pW(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
qc(a){if(A.pW(a))return a
return new A.mD(new A.e4(t.mp)).$1(a)},
mP:function mP(a){this.a=a},
mT:function mT(a,b){this.a=a
this.b=b},
mU:function mU(a){this.a=a},
mD:function mD(a){this.a=a},
nb(a,b){var s=new A.jD()
s.j6(a,b)
return s},
jD:function jD(){this.a=$
this.b=0
this.c=2147483647},
eH:function eH(a,b){this.a=a
this.b=b},
hw:function hw(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=!1
_.f=null
_.x=_.w=_.r=0
_.y=e
_.z=null
_.Q=0},
e7:function e7(a,b){this.a=a
this.b=b},
lI:function lI(){},
qy(a){return B.mA},
mk:function mk(a){this.a=a},
rt(a,b,c,d,e,f){var s=A.nM(),r=A.nM(),q=A.nM(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.jj(a,e,s,r,q,p,o,n)
s.ld(d,b,c,f)
s.kB(B.ad)
return s},
oL(a,b,c,d){var s,r=b*2,q=a.length
if(!(r>=0&&r<q))return A.a(a,r)
r=a[r]
s=c*2
if(!(s>=0&&s<q))return A.a(a,s)
s=a[s]
if(r>=s)if(r===s){if(!(b>=0&&b<573))return A.a(d,b)
r=d[b]
if(!(c>=0&&c<573))return A.a(d,c)
r=r<=d[c]}else r=!1
else r=!0
return r},
nM(){return new A.m2()},
uD(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
for(s=0,r=1;r<=15;++r){s=s+c[r-1]<<1>>>0
if(!(r<16))return A.a(l,r)
l[r]=s}for(q=a.length,p=0;p<=b;++p){o=p*2
n=o+1
if(!(n<q))return A.a(a,n)
m=a[n]
if(m===0)continue
if(!(m<16))return A.a(l,m)
n=l[m]
if(!(m<16))return A.a(l,m)
l[m]=n+1
n=A.uE(n,m)
a.$flags&2&&A.b(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
uE(a,b){var s,r=0
do{s=A.aR(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.aR(r,1)},
pw(a){var s,r
if(a<256){s=$.on()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.on()
r=256+A.aR(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
nO(a,b,c,d,e){return new A.m8(a,b,c,d,e)},
aR(a,b){if(a>=0)return B.a.aU(a,b)
else return B.a.aU(a,b)+B.a.P(2,(~b>>>0)+65536&65535)},
e2:function e2(a,b){this.a=a
this.b=b},
jj:function jj(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=null
_.e=_.d=0
_.x=_.w=_.r=_.f=$
_.y=2
_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=$
_.k1=0
_.p3=_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=$
_.p4=c
_.R8=d
_.RG=e
_.rx=f
_.ry=g
_.x1=_.to=$
_.x2=h
_.bp=_.b7=_.bX=_.cm=_.bJ=_.b3=_.bI=_.y2=_.y1=_.xr=$},
bd:function bd(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
m2:function m2(){this.c=this.b=this.a=$},
m8:function m8(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jP:function jP(a,b){var _=this
_.a=a
_.b=null
_.c=b
_.f=!1
_.r=null
_.y=_.x=_.w=0},
lH:function lH(){},
ay(a){return new A.em(a,null,null)},
n4(a){return new A.j5(a,null,null)},
em:function em(a,b,c){this.a=a
this.b=b
this.c=c},
j5:function j5(a,b,c){this.a=a
this.b=b
this.c=c},
eo:function eo(a,b){this.a=a
this.b=b},
p1(a,b,c){return new A.cQ(a.b,a.c+b,c,a.a)},
cQ:function cQ(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=0
_.a=d},
iB:function iB(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.r=_.f=_.e=0
_.w=!1
_.a=d},
nf(a,b,c,d){var s=new A.dC(b)
s.f4(a,b,c,d)
return s},
dC:function dC(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
cR:function cR(){},
td(a,b){var s=b==null?32768:b
return new A.hX(new Uint8Array(s),a)},
hX:function hX(a,b){this.b=0
this.c=a
this.a=b},
f2:function f2(){},
oA(a,b,c){var s,r,q,p,o,n,m
if(b<1||b>9||c<1||c>9)throw A.e(new A.j8("BlurHash components must be between 1 and 9."))
s=a.aO(B.e)
r=J.bR(c,t.fh)
for(q=t.O,p=0;p<c;++p)r[p]=A.G(b,new A.bJ(0,0,0),!1,q)
for(o=0;o<c;++o)for(q=o===0,n=0;n<b;++n){m=n===0&&q?1:2
if(!(o<r.length))return A.a(r,o)
B.c.i(r[o],n,A.vZ(s,n,o,m))}q=A.vq(r)
if(0>=r.length)return A.a(r,0)
return new A.j7(q)},
vq(a){var s,r,q,p,o,n,m,l=a.length
if(0>=l)return A.a(a,0)
s=a[0].length
r=A.G(s*l,new A.bJ(0,0,0),!1,t.O)
for(q=0,p=0;p<l;++p)for(o=0;o<s;++o,q=n){n=q+1
if(!(p<a.length))return A.a(a,p)
m=a[p]
if(!(o<m.length))return A.a(m,o)
B.c.i(r,q,m[o])}return A.vr(r,s,l)},
vr(a,b,c){var s,r,q,p,o,n,m,l,k=B.c.gii(a),j=A.dY(a,1,null,A.au(a).c).nJ(0),i=A.iW(b-1+(c-1)*9,1)
if(j.length!==0){s=A.au(j)
r=Math.max(0,Math.min(82,B.b.b8(new A.aW(j,s.m("A(1)").a(A.wD()),s.m("aW<1,A>")).eJ(0,B.d7)*166-0.5)))
q=(r+1)/166
i+=A.iW(r,1)}else{i+=A.iW(0,1)
q=1}i+=A.iW((A.o8(k.a)<<16>>>0)+(A.o8(k.b)<<8>>>0)+A.o8(k.c),4)
for(s=j.length,p=0;p<j.length;j.length===s||(0,A.I)(j),++p,i=l){o=j[p]
n=o.a/q
m=o.b/q
l=o.c/q
l=i+A.iW(B.b.b8(Math.max(0,Math.min(18,Math.pow(Math.abs(n),0.5)*J.n3(n)*9+9.5)))*19*19+B.b.b8(Math.max(0,Math.min(18,Math.pow(Math.abs(m),0.5)*J.n3(m)*9+9.5)))*19+B.b.b8(Math.max(0,Math.min(18,Math.pow(Math.abs(l),0.5)*J.n3(l)*9+9.5))),2)}return i.charCodeAt(0)==0?i:i},
vX(a){t.O.a(a)
return Math.max(Math.abs(a.a),Math.max(Math.abs(a.b),Math.abs(a.c)))},
vZ(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=null,i=0,h=0,g=0
if(a.ga_()>=3)for(s=a.a,s=s.gK(s),r=3.141592653589793*c,q=3.141592653589793*b;s.F();){p=s.gR()
o=p.gbf()
n=a.a
n=n==null?j:n.a
if(n==null)n=0
n=Math.cos(q*o/n)
o=p.gb9()
m=a.a
m=m==null?j:m.b
if(m==null)m=0
l=d*n*Math.cos(r*o/m)
i+=l*A.mV(A.m(p.gp()))
h+=l*A.mV(A.m(p.gA()))
g+=l*A.mV(A.m(p.gB()))}else for(s=a.a,s=s.gK(s),r=3.141592653589793*c,q=3.141592653589793*b;s.F();){p=s.gR()
o=p.gbf()
n=a.a
n=n==null?j:n.a
if(n==null)n=0
n=Math.cos(q*o/n)
o=p.gb9()
m=a.a
m=m==null?j:m.b
if(m==null)m=0
m=d*n*Math.cos(r*o/m)*A.mV(A.m(p.gp()))
i+=m
h+=m
g+=m}k=1/(a.gJ()*a.gE())
return new A.bJ(i*k,h*k,g*k)},
j7:function j7(a){this.a=a},
j8:function j8(a){this.a=a},
mV(a){var s=a/255
if(s<=0.04045)return s/12.92
return Math.pow((s+0.055)/1.055,2.4)},
o8(a){var s=B.b.H(a,0,1)
if(s<=0.0031308)return B.b.h(s*12.92*255+0.5)
return B.b.h((1.055*Math.pow(s,0.4166666666666667)-0.055)*255+0.5)},
bJ:function bJ(a,b,c){this.a=a
this.b=b
this.c=c},
jg:function jg(a,b){this.a=a
this.b=b},
X:function X(a){this.a=-1
this.b=a},
cu:function cu(a){this.a=a},
rp(a,b,c,d){var s=new Float32Array(4)
s[0]=a
s[1]=b
s[2]=c
s[3]=d
return new A.cv(s)},
cv:function cv(a){this.a=a},
cw:function cw(a){this.a=a},
cx:function cx(a){this.a=a},
cy:function cy(a){this.a=a},
cz:function cz(a){this.a=a},
cB:function cB(a,b){this.a=a
this.b=b},
cC:function cC(a){this.a=a},
cD:function cD(a,b){this.a=a
this.b=b},
cE:function cE(a){this.a=a},
cF:function cF(a,b){this.a=a
this.b=b},
rq(a,b,c){var s=new A.ep(new Uint8Array(3))
s.j0(a,b,c)
return s},
oI(a,b,c,d){var s=new A.cA(new Uint8Array(4))
s.j1(a,b,c,d)
return s},
b5:function b5(a){this.a=a},
ep:function ep(a){this.a=a},
cA:function cA(a){this.a=a},
eq:function eq(a){this.a=a},
hb:function hb(a){this.a=a},
eh(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.cu.k(0,c)
s.toString}return s
case 1:switch(c.a){case 0:return a===0?0:1
case 1:return a
case 2:return a*5
case 3:return a*85
case 4:return a*21845
case 5:return a*1431655765
case 6:return a*42+B.a.j(A.m(a),1)
case 7:return a*10922+B.a.j(A.m(a),1)
case 8:return a*715827882+B.a.j(A.m(a),1)
case 9:case 10:case 11:return a/3}break
case 2:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.j(A.m(a),2)
case 2:return a
case 3:return a*17
case 4:return a*4369
case 5:return a*286331153
case 6:return a*8+B.a.j(A.m(a),1)
case 7:return a*2184+B.a.j(A.m(a),1)
case 8:return a*143165576+B.a.j(A.m(a),1)
case 9:case 10:case 11:return a/15}break
case 3:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.j(A.m(a),6)
case 2:return B.a.j(A.m(a),4)
case 3:return a
case 4:return a*257
case 5:return a*16843009
case 6:return B.a.j(A.m(a),1)
case 7:return a*128+B.a.j(A.m(a),1)
case 8:return a*8421504+B.a.j(A.m(a),1)
case 9:case 10:case 11:return a/255}break
case 4:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.j(A.m(a),14)
case 2:return B.a.j(A.m(a),12)
case 3:return B.a.j(A.m(a),8)
case 4:return a
case 5:return a*65537
case 6:return B.a.j(A.m(a),9)
case 7:return B.a.j(A.m(a),1)
case 8:return a*32768+B.a.j(A.m(a),1)
case 9:case 10:case 11:return a/65535}break
case 5:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.j(A.m(a),30)
case 2:return B.a.j(A.m(a),28)
case 3:return B.a.j(A.m(a),24)
case 4:return B.a.j(A.m(a),16)
case 5:return a
case 6:return B.a.j(A.m(a),25)
case 7:return B.a.j(A.m(a),17)
case 8:return B.a.j(A.m(a),1)
case 9:case 10:case 11:return a/4294967295}break
case 6:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.a.j(A.m(a),5)
case 2:return a<=0?0:B.a.j(A.m(a),3)
case 3:return a<=0?0:a*2+B.a.j(A.m(a),6)
case 4:return a<=0?0:a*516+B.a.j(A.m(a),5)
case 5:return a<=0?0:a*33818640+B.a.j(A.m(a),3)
case 6:return a
case 7:return a<0?a*256:a*258+B.a.j(A.m(a),6)
case 8:return a<0?a*16777216:a*16909320+B.a.j(A.m(a),4)
case 9:case 10:case 11:return a<0?a/128:a/127}break
case 7:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.a.j(A.m(a),13)
case 2:return a<=0?0:B.a.j(A.m(a),11)
case 3:return a<=0?0:B.a.j(A.m(a),7)
case 4:return a<=0?0:a*2+B.a.j(A.m(a),14)
case 5:return a<=0?0:a*131076+B.a.j(A.m(a),13)
case 6:return B.a.j(A.m(a),8)
case 7:return a
case 8:return a<0?a*65536:a*65538+B.a.j(A.m(a),14)
case 9:case 10:case 11:return a<0?a/32768:a/32767}break
case 8:switch(c.a){case 0:return a<=0?0:1
case 1:return a<=0?0:B.a.j(A.m(a),29)
case 2:return a<=0?0:B.a.j(A.m(a),27)
case 3:return a<=0?0:B.a.j(A.m(a),23)
case 4:return a<=0?0:B.a.j(A.m(a),15)
case 5:return a<=0?0:a*2+B.a.j(A.m(a),30)
case 6:return B.a.j(A.m(a),24)
case 7:return B.a.j(A.m(a),16)
case 8:return a
case 9:case 10:case 11:return a<0?a/2147483648:a/2147483647}break
case 9:case 10:case 11:switch(c.a){case 0:return a<=0?0:1
case 1:return B.b.h(B.b.H(a,0,1)*3)
case 2:return B.b.h(B.b.H(a,0,1)*15)
case 3:return B.b.h(B.b.H(a,0,1)*255)
case 4:return B.b.h(B.b.H(a,0,1)*65535)
case 5:return B.b.h(B.b.H(a,0,1)*4294967295)
case 6:return B.b.h(a<0?B.b.H(a,-1,1)*128:B.b.H(a,-1,1)*127)
case 7:return B.b.h(a<0?B.b.H(a,-1,1)*32768:B.b.H(a,-1,1)*32767)
case 8:return B.b.h(a<0?B.b.H(a,-1,1)*2147483648:B.b.H(a,-1,1)*2147483647)
case 9:case 10:case 11:return a}break}},
av:function av(a,b){this.a=a
this.b=b},
ey:function ey(a,b){this.a=a
this.b=b},
h4:function h4(a,b){this.a=a
this.b=b},
ds(a){var s,r=new A.b6(A.E(t.N,t.P))
r.j7(a)
s=a==null?null:a.b
if(s!=null)r.b=new Uint8Array(A.o(s))
return r},
n7(a){var s=new A.b6(A.E(t.N,t.P))
s.bv(a)
return s},
b6:function b6(a){this.b=null
this.c=0
this.a=a},
iD:function iD(a,b){this.a=a
this.b=b},
i(a,b,c){return new A.hf(a,b)},
hf:function hf(a,b){this.a=a
this.b=b},
aO:function aO(a){this.a=a},
jJ:function jJ(a){this.a=a},
oR(a){var s=new A.aC(A.E(t.p,t.r),new A.aO(A.E(t.N,t.P)))
s.i6(a)
return s},
aC:function aC(a,b){this.a=a
this.b=b},
jK:function jK(a){this.a=a},
jL:function jL(a){this.a=a},
rK(a){var s=new Uint16Array(1)
s[0]=a
return new A.bP(s)},
oY(a,b){var s=new A.bP(new Uint16Array(b))
s.jc(a,b)
return s},
jM(a){var s=new Uint32Array(1)
s[0]=a
return new A.b7(s)},
oT(a,b){var s=new A.b7(new Uint32Array(b))
s.j9(a,b)
return s},
oU(a,b){var s,r=J.bR(b,t.i)
for(s=0;s<b;++s)r[s]=new A.ba(a.l(),a.l())
return new A.by(r)},
oX(a,b){var s=new A.bO(new Int16Array(b))
s.jb(a,b)
return s},
oV(a,b){var s=new A.bN(new Int32Array(b))
s.ja(a,b)
return s},
oW(a,b){var s,r,q,p,o=J.bR(b,t.i)
for(s=0;s<b;++s){r=a.l()
q=$.V()
q.$flags&2&&A.b(q)
q[0]=r
r=$.ad()
if(0>=r.length)return A.a(r,0)
p=r[0]
q[0]=a.l()
o[s]=new A.ba(p,r[0])}return new A.bA(o)},
oZ(a,b){var s=new A.ce(new Float32Array(b))
s.jd(a,b)
return s},
oS(a,b){var s=new A.cd(new Float64Array(b))
s.j8(a,b)
return s},
ap:function ap(a,b){this.a=a
this.b=b},
a8:function a8(){},
bl:function bl(a){this.a=a},
cO:function cO(a){this.a=a},
bP:function bP(a){this.a=a},
b7:function b7(a){this.a=a},
by:function by(a){this.a=a},
bz:function bz(a){this.a=a},
bO:function bO(a){this.a=a},
bN:function bN(a){this.a=a},
bA:function bA(a){this.a=a},
ce:function ce(a){this.a=a},
cd:function cd(a){this.a=a},
cf:function cf(a){this.a=a},
cP:function cP(a){this.a=a},
qe(c7,c8,c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6=null
c7=A.qv(c7)
if(c7.gag())c7=A.of(c7)
if(c8===B.be)return c9.eO(c7)
if(B.ct.af(c8))return A.wM(c7,c9,c8,d1)
s=B.lz.k(0,c8)
s.toString
r=c7.gE()
q=c7.gJ()
p=c9.gO()
o=A.R(c6,c6,B.e,0,B.j,r,c6,0,1,p,B.e,q,!1)
n=!1
if(c7.gL()===B.e)if(!c7.gag()){m=c7.ga_()>=3
n=m}l=c7.ga_()
k=n?new Uint8Array(A.o(c7.Z())):c6
j=o.Z()
m=n?p.a*3:0
i=new Int32Array(m)
if(n)for(h=p.a,g=p.b,f=2<g,e=1<g,d=0<g,c=p.c,b=c.length,a=0,a0=0;a<h;++a,a0=a1){a1=a0+1
if(d){a2=a*g
if(!(a2>=0&&a2<b))return A.a(c,a2)
a2=c[a2]}else a2=0
a2=B.a.h(a2)
if(!(a0<m))return A.a(i,a0)
i[a0]=a2
a0=a1+1
if(e){a2=a*g+1
if(!(a2>=0&&a2<b))return A.a(c,a2)
a2=c[a2]}else a2=0
a2=B.a.h(a2)
if(!(a1<m))return A.a(i,a1)
i[a1]=a2
a1=a0+1
if(f){a2=a*g+2
if(!(a2>=0&&a2<b))return A.a(c,a2)
a2=c[a2]}else a2=0
a2=B.a.h(a2)
if(!(a0<m))return A.a(i,a0)
i[a0]=a2}a3=s.length
m=A.k([],t.n)
for(a4=0;a4<a3;++a4)m.push(s[a4][0])
a5=new Float64Array(A.o(m))
m=t.t
h=A.k([],m)
for(a4=0;a4<a3;++a4)h.push(B.b.h(s[a4][1]))
a6=new Int32Array(A.o(h))
h=A.k([],m)
for(a4=0;a4<a3;++a4)h.push(B.b.h(s[a4][2]))
a7=new A.mG(k,q,l,c9,j,i,a3,a6,new Int32Array(A.o(h)),r,a5)
a8=new A.mH(n?c7:A.aP(c7,!1,!1),c9,o,p,s,q,r)
a9=n?a7:a8
if(d0===B.du){b0=q+r-1
for(b1=q-1,b2=0;b2<b0;++b2){b3=b2<r?0:b2-r+1
b4=b2<q?b2:b1
if((b2&1)===0)for(b5=b3;b5<=b4;++b5)a9.$3(b5,b2-b5,1)
else for(b5=b4;b5>=b3;--b5)a9.$3(b5,b2-b5,1)}return o}if(d0===B.dv){b6=Math.max(q,r)
for(b7=1;b7<b6;)b7=b7<<1>>>0
b8=A.k([0,0],m)
b9=b7*b7
for(b2=0;b2<b9;++b2){A.vB(b7,b2,b8)
s=b8[0]
if(s<q&&b8[1]<r)a9.$3(s,b8[1],1)}return o}c0=d0===B.dt
c1=c0?-1:1
for(c2=q-1,c3=0;c3<r;++c3){if(c0)c1*=-1
s=c1===1
c4=s?0:c2
c5=s?q:0
for(b5=c4;b5!==c5;b5+=c1)a9.$3(b5,c3,c1)}return o},
wM(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
a=A.qv(a)
s=B.ct.k(0,c)
r=s.length
q=a.gE()
p=a.gJ()
o=A.R(f,f,B.e,0,B.j,q,f,0,1,b.gO(),B.e,p,!1)
for(n=0;n<q;++n){m=s[B.a.a7(n,r)]
for(l=m.length,k=0;k<p;++k){j=a.a
i=j==null?f:j.S(k,n,f)
if(i==null)i=new A.F()
j=B.a.a7(k,r)
if(!(j<l))return A.a(m,j)
h=(m[j]-0.5)*255*d
g=b.dP(B.b.a4(B.b.H(i.k(0,0)+h,0,255)),B.b.a4(B.b.H(i.k(0,1)+h,0,255)),B.b.a4(B.b.H(i.k(0,2)+h,0,255)))
j=o.a
if(j!=null)j.aT(k,n,g)}}return o},
vB(a,b,c){var s,r,q,p,o,n
B.c.i(c,0,0)
B.c.i(c,1,0)
for(s=b,r=1;r<a;r=r<<1>>>0){q=s>>>1&1
p=(s^q)&1
if(p===0){if(q===1){o=r-1
B.c.i(c,0,o-c[0])
B.c.i(c,1,o-c[1])}n=c[0]
c[0]=c[1]
c[1]=n}B.c.i(c,0,c[0]+r*q)
B.c.i(c,1,c[1]+r*p)
s=s>>>2}},
aN:function aN(a,b){this.a=a
this.b=b},
dr:function dr(a,b){this.a=a
this.b=b},
mG:function mG(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k},
mH:function mH(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
am(a,b,c,d){var s
if(d)s=a<0||b<0
else s=a<1||b<1
if(s)throw A.e(A.j("Invalid image dimensions "+a+"x"+b))
if(c>0&&b!==0&&a>B.a.U(c,b))throw A.e(A.j("Image dimensions "+a+"x"+b+" exceed the maximum of "+c+" pixels"))},
x9(a){return a<=4?1:B.a.V(a+3,4)},
nZ(a,b,c,d){var s=A.x9(c),r=!1
if(d>0)if(s>1)if(a>0)if(b>0)if(!(b!==0&&a>B.a.U(d,b)))r=s!==0&&a*b>B.a.U(d,s)
else r=!0
if(r)throw A.e(A.j("Image of "+a+"x"+b+" with "+c+" samples a pixel exceeds the maximum of "+d+" pixels"))},
bD:function bD(a,b){this.a=a
this.b=b
this.c=0},
oB(a){var s,r,q=new A.je()
if(!A.oC(a))A.P(A.j("Not a bitmap file."))
a.d+=2
s=a.l()
r=$.V()
r.$flags&2&&A.b(r)
r[0]=s
s=$.ad()
if(0>=s.length)return A.a(s,0)
a.d+=4
r[0]=a.l()
q.b=s[0]
return q},
oC(a){if(a.c-a.d<2)return!1
return A.u(a,null,0).q()===19778},
rg(a,b){var s,r,q,p,o=b==null?A.oB(a):b,n=a.d,m=a.l(),l=a.l(),k=$.V()
k.$flags&2&&A.b(k)
k[0]=l
l=$.ad()
if(0>=l.length)return A.a(l,0)
s=l[0]
k[0]=a.l()
l=l[0]
r=a.q()
q=a.q()
p=a.l()
if(p>=14)A.P(A.j("Unsupported BMP compression type: "+p))
if(!(p<14))return A.a(B.aA,p)
p=B.aA[p]
a.l()
k[0]=a.l()
k[0]=a.l()
k=a.l()
a.l()
n=new A.b4(o,s,l,m,r,q,p,k,n)
n.f2(a,b)
return n},
ao:function ao(a,b){this.a=a
this.b=b},
je:function je(){this.b=$},
b4:function b4(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.z=h
_.ay=_.ax=_.at=_.as=$
_.ch=null
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=$
_.fy=i},
rf(a,b){return new A.h5(a,b==null?268435456:b)},
h5:function h5(a,b){var _=this
_.a=$
_.b=null
_.c=a
_.d=b},
jc:function jc(a,b){this.a=a
this.b=b},
ja:function ja(a,b){this.a=a
this.b=b},
j9:function j9(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jb:function jb(a,b,c){this.a=a
this.b=b
this.c=c},
jk:function jk(a,b){var _=this
_.a=$
_.b=null
_.c=a
_.d=b},
jd:function jd(){},
jh:function jh(){},
N:function N(){},
ji:function ji(){},
jl:function jl(){},
hh:function hh(){},
eI:function eI(a,b,c,d){var _=this
_.r=a
_.w=b
_.x=c
_.b=_.a=0
_.c=d},
cK:function cK(a,b){this.a=a
this.b=b},
cJ:function cJ(a,b){this.a=a
this.b=b},
hi:function hi(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
oM(a,b,c,d){var s,r
switch(a.a){case 1:return new A.hD(c,b)
case 2:return new A.eJ(c,d==null?1:d,b)
case 3:return new A.eJ(c,d==null?16:d,b)
case 4:s=d==null?32:d
r=new A.hB(c,s,b)
r.jg(b,c,s)
return r
case 5:return new A.hC(c,d==null?16:d,b)
case 6:return new A.eI(c,d==null?32:d,!1,b)
case 7:return new A.eI(c,d==null?32:d,!0,b)
default:throw A.e(A.j("Invalid compression type: "+a.G(0)))}},
bk:function bk(a,b){this.a=a
this.b=b},
bK:function bK(){},
hz:function hz(){},
rz(a,b,c,d){var s,r,q,p,o,n,m,l,k
if(b===0){if(d!==0)throw A.e(A.j("Incomplete huffman data"))
return}s=a.d
r=a.l()
q=a.l()
a.d+=4
p=a.l()
o=!0
if(r<65537)o=q>=65537
if(o)throw A.e(A.j("Invalid huffman table size"))
a.d+=4
n=A.G(65537,0,!1,t.p)
o=A.k([],t.kw)
m=new Uint8Array(16384)
l=new Int32Array(16384)
k=new A.jr(m,l,new Uint8Array(16384),o)
A.rA(a,b-20,r,q,n)
if(p>8*(b-(a.d-s)))throw A.e(A.j("Error in header for Huffman-encoded data (invalid number of bits)."))
A.rw(n,r,q,k)
A.ry(k,a,p,q,d,c)},
ry(a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a="Error in Huffman-encoded data (invalid code).",a0=A.k([0,0],t.t),a1=a3.d+B.a.V(a4+7,8)
for(s=a2.d,r=a2.a,q=r.length,p=a2.b,o=p.length,n=0;a3.d<a1;){A.n8(a0,a3)
while(m=a0[1],m>=14){l=B.a.aU(a0[0],m-14)&16383
if(!(l<q))return A.a(r,l)
k=r[l]
if(k!==0){B.c.i(a0,1,m-k)
if(!(l<o))return A.a(p,l)
n=A.n9(p[l],a5,a0,a3,a7,n,a6)}else{for(m=s.length,j=0;i=!1,j<s.length;s.length===m||(0,A.I)(s),++j){h=s[j]
g=h.a
for(;;){f=a0[1]
e=f<g
if(!(e&&a3.d<a1))break
A.n8(a0,a3)}if(e)break
f-=g
d=((B.a.aU(a0[0],f)&B.a.P(1,g)-1)>>>0)-h.b
if(d>=0&&d<h.c.length){B.c.i(a0,1,f)
m=h.c
if(!(d>=0&&d<m.length))return A.a(m,d)
c=A.n9(m[d],a5,a0,a3,a7,n,a6)
n=c
i=!0
break}}if(!i)throw A.e(A.j(a))}}}b=8-a4&7
B.c.i(a0,0,B.a.j(a0[0],b))
B.c.i(a0,1,a0[1]-b)
while(s=a0[1],s>0){l=B.a.X(a0[0],14-s)&16383
if(!(l<q))return A.a(r,l)
k=r[l]
if(k!==0){B.c.i(a0,1,s-k)
if(!(l<o))return A.a(p,l)
n=A.n9(p[l],a5,a0,a3,a7,n,a6)}else throw A.e(A.j(a))}if(n!==a6)throw A.e(A.j("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
n9(a,b,c,d,e,f,g){var s,r,q,p,o,n,m="Error in Huffman-encoded data (decoded data are longer than expected)."
if(a===b){if(c[1]<8)A.n8(c,d)
B.c.i(c,1,c[1]-8)
s=B.a.aU(c[0],c[1])&255
if(f+s>g)throw A.e(A.j(m))
r=f-1
q=e.length
if(!(r>=0&&r<q))return A.a(e,r)
p=e[r]
for(r=e.$flags|0;o=s-1,s>0;s=o,f=n){n=f+1
r&2&&A.b(e)
if(!(f<q))return A.a(e,f)
e[f]=p}}else{if(f<g){e.toString
n=f+1
e.$flags&2&&A.b(e)
if(!(f<e.length))return A.a(e,f)
e[f]=a}else throw A.e(A.j(m))
f=n}return f},
rw(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d="Error in Huffman-encoded data (invalid code table entry).",c=A.G(59,null,!1,t.kS)
for(s=a1.a,r=s.$flags|0,q=a1.b,p=q.$flags|0,o=s.length,n=a1.c,m=n.length,l=n.$flags|0,k=t.t;b<=a0;++b){if(!(b<65537))return A.a(a,b)
j=a[b]
i=j>>>6
h=j&63
if(B.a.az(i,h)!==0)throw A.e(A.j(d))
if(h>14){g=B.a.a3(i,h-14)
if(!(g<o))return A.a(s,g)
if(s[g]!==0)throw A.e(A.j(d))
l&2&&A.b(n)
if(!(g<m))return A.a(n,g)
n[g]=1
if(!(h<59))return A.a(c,h)
j=c[h]
if(j==null){j=new A.dt(h,i,A.k([],k))
B.c.i(c,h,j)}B.c.C(j.c,b)}else if(h!==0){j=14-h
f=B.a.X(i,j)
for(e=B.a.X(1,j);e>0;--e,++f){if(!(f<o))return A.a(s,f)
if(s[f]===0){if(!(f<m))return A.a(n,f)
j=n[f]!==0}else j=!0
if(j)throw A.e(A.j(d))
r&2&&A.b(s)
s[f]=h
p&2&&A.b(q)
if(!(f<q.length))return A.a(q,f)
q[f]=b}}}B.c.cz(a1.d,new A.c2(c,t.a4))},
rA(a,b,c,d,e){var s,r,q,p,o,n,m="Error in Huffman-encoded data (unexpected end of code table data).",l="Error in Huffman-encoded data (code table is longer than expected).",k=a.d,j=A.k([0,0],t.t)
for(s=d+1,r=c;r<=d;++r){if(a.d-k>b)throw A.e(A.j(m))
q=A.oN(6,j,a)
B.c.i(e,r,q)
if(q===63){if(a.d-k>b)throw A.e(A.j(m))
p=A.oN(8,j,a)+6
if(r+p>s)throw A.e(A.j(l))
for(;o=p-1,p!==0;p=o,r=n){n=r+1
B.c.i(e,r,0)}--r}else if(q>=59){p=q-59+2
if(r+p>s)throw A.e(A.j(l))
for(;o=p-1,p!==0;p=o,r=n){n=r+1
B.c.i(e,r,0)}--r}}A.rx(e,c,d)},
rx(a,b,c){var s,r,q,p,o,n=A.G(59,0,!1,t.p)
for(s=b;s<=c;++s){if(!(s<65537))return A.a(a,s)
r=a[s]
if(!(r<59))return A.a(n,r)
B.c.i(n,r,n[r]+1)}for(q=0,s=58;s>0;--s,q=p){p=q+n[s]>>>1
B.c.i(n,s,q)}for(s=b;s<=c;++s){if(!(s<65537))return A.a(a,s)
o=a[s]
if(o>0){if(!(o<59))return A.a(n,o)
r=n[o]
B.c.i(n,o,r+1)
B.c.i(a,s,(o|r<<6)>>>0)}}},
n8(a,b){B.c.i(a,0,(a[0]<<8|b.I())>>>0)
B.c.i(a,1,a[1]+8>>>0)},
oN(a,b,c){var s
while(s=b[1],s<a){B.c.i(b,0,(b[0]<<8|J.d(c.a,c.d++))>>>0)
B.c.i(b,1,b[1]+8>>>0)}B.c.i(b,1,s-a)
return(B.a.aU(b[0],b[1])&B.a.P(1,a)-1)>>>0},
jr:function jr(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dt:function dt(a,b,c){this.a=a
this.b=b
this.c=c},
rB(a){var s
if(a.length<8)return!1
s=A.w(a,!1,null,0)
if(s.l()!==20000630)return!1
if(s.I()!==2)return!1
if((s.bw()&4294967289)>>>0!==0)return!1
return!0},
hj:function hj(a){var _=this
_.b=_.a=0
_.c=a
_.d=null
_.e=$},
p2(a,b,c,d){var s=new A.hA(a,A.k([],t.a_),A.E(t.N,t.iW),B.bh,b)
s.j4(a,b,c,d)
return s},
eu:function eu(){},
js:function js(a,b){this.a=a
this.b=b},
hA:function hA(a,b,c,d,e){var _=this
_.a=a
_.b=null
_.c=b
_.d=0
_.e=c
_.r=$
_.x=_.w=0
_.at=$
_.ax=d
_.ay=null
_.ch=$
_.CW=null
_.cx=0
_.cy=null
_.db=e
_.k1=_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=null
_.k2=$
_.k3=null},
hB:function hB(a,b,c){var _=this
_.r=null
_.w=a
_.x=b
_.y=$
_.z=null
_.b=_.a=0
_.c=c},
fO:function fO(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
hC:function hC(a,b,c){var _=this
_.r=a
_.w=b
_.x=null
_.b=_.a=0
_.c=c},
hD:function hD(a,b){var _=this
_.r=null
_.w=a
_.b=_.a=0
_.c=b},
eJ:function eJ(a,b,c){var _=this
_.w=a
_.x=b
_.y=null
_.b=_.a=0
_.c=c},
jn:function jn(a){this.a=null
this.b=a},
jq:function jq(a,b){this.a=a
this.b=b},
jo:function jo(a,b){this.a=a
this.b=b},
jp:function jp(a,b,c){this.a=a
this.b=b
this.c=c},
hl:function hl(){this.b=this.a=0},
hk:function hk(a){this.b=this.a=null
this.c=a},
jt:function jt(a,b){this.a=a
this.b=b},
ju:function ju(){},
na(a){var s=new Uint8Array(a*3)
return new A.du(A.rI(a),a,null,new A.aY(s,a,3))},
rH(a){return new A.du(a.a,a.b,a.c,A.pb(a.d))},
rI(a){var s
for(s=1;s<=8;++s)if(B.a.P(1,s)>=a)return s
return 0},
du:function du(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.f=_.e=null},
eA:function eA(){},
hE:function hE(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=-1
_.y=$},
cb:function cb(a){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=a},
jx:function jx(a){var _=this
_.a=null
_.b=a
_.f=_.e=_.d=_.c=0
_.r=null
_.w=0
_.x=null
_.z=_.y=$
_.Q=null
_.as=0
_.at=null
_.ch=_.ay=_.ax=0
_.CW=null
_.fr=_.dy=_.dx=_.db=_.cy=_.cx=0},
jA:function jA(a,b){this.a=a
this.b=b},
jy:function jy(a,b){this.a=a
this.b=b},
jz:function jz(a,b,c){this.a=a
this.b=b
this.c=c},
jB:function jB(){var _=this
_.b=0
_.as=_.Q=_.z=null
_.ax=_.at=$
_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=0
_.fx=!1
_.fy=$
_.go=0
_.id=null},
jC:function jC(a,b){this.a=a
this.b=b},
oQ(a){var s,r,q,p
if(a.q()!==0)return null
s=a.q()
if(s>=3)return null
if(B.e1[s]===B.bj)return null
r=a.q()
q=J.bR(r,t.aw)
for(p=0;p<r;++p){J.d(a.a,a.d++)
J.d(a.a,a.d++)
J.d(a.a,a.d++);++a.d
a.q()
a.q()
q[p]=new A.hs(a.l(),a.l())}return new A.hr(r,q)},
dw:function dw(a,b){this.a=a
this.b=b},
hr:function hr(a,b){this.d=a
this.e=b},
hs:function hs(a,b){this.d=a
this.e=b},
hq:function hq(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.z=h
_.ay=_.ax=_.at=_.as=$
_.ch=null
_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=$
_.fy=i},
jE:function jE(a){this.b=this.a=null
this.c=a},
jH:function jH(a,b){this.a=a
this.b=b},
jG:function jG(a,b,c){this.a=a
this.b=b
this.c=c},
jF:function jF(a,b){this.a=a
this.b=b},
lG:function lG(){},
jI:function jI(){},
oJ(a,b,c,d,e){var s,r
if(a===b)s=0
else s=a===1&&b===4?2:1
if(c===d)r=0
else r=c===1&&d===4?2:1
return new A.h9(e,s,r)},
h9:function h9(a,b,c){this.e=a
this.f=b
this.r=c},
ql(a){var s=$.r0(),r=s.a,q=r.get(a)
if(q==null){q=A.vf(a)
s.$ti.m("1?").a(q)
r.set(a,q)
s=q}else s=q
return s},
vf(a){var s,r,q,p,o,n=new Uint16Array(512)
for(s=0;s<512;++s)for(r=a,q=1;q<=9;++q){p=r[B.a.a3(s,9-q)&1]
if(p instanceof A.dv){o=p.a
if(!(s<512))return A.a(n,s)
n[s]=(q<<8|o)>>>0
break}if(!(p instanceof A.cN))break
r=p.a}return n},
cc:function cc(){},
cN:function cN(a){this.a=a},
dv:function dv(a){this.a=a},
y1(a,b){var s,r,q,p=b.length,o=B.a.V(p+65519-1,65519)
if(o>255)throw A.e(A.j("ICC profile is too large for a JPEG"))
for(s=0;s<o;){r=s*65519
q=Math.min(r+65519,p)
a.t(255)
a.t(226)
a.a9(16+q-r)
a.a5(B.cj);++s
a.t(s)
a.t(o)
a.a5(A.dZ(b,r,q))}},
jZ:function jZ(a){this.a=a
this.b=0
this.c=!0},
p6(a){var s,r,q,p=null,o=a.x.e
o.toString
s=a.b
r=a.CW
q=t.k
q=new A.k_(a,B.a.U(o+s-1,s),a.gdS(),A.G(r.length,p,!1,q),A.G(r.length,p,!1,q),A.G(r.length,p,!1,q),A.G(r.length,p,!1,q))
q.jh(a)
return q},
qi(a){var s,r=A.p6(a)
r.iG(0,a.gdS())
s=r.d
s===$&&A.c("image")
return s},
k_:function k_(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.y=_.x=_.w=_.r=_.f=_.e=_.d=$
_.z=d
_.Q=e
_.as=f
_.at=g
_.ax=-1},
jT:function jT(){this.d=null},
w_(a){switch(a.a){case 0:return 1
case 1:return 2
case 2:case 3:return 3
case 4:case 5:case 6:case 7:return 4}},
wW(a,b,c,d){var s,r,q=null
if(a==null)return q
if(c!=null&&A.w_(c)===a.length)switch(c.a){case 2:if(!d)s=(b==null?q:b.d)===1
else s=!0
return s?B.ak:B.aj
case 5:return b!=null&&b.d===2?B.bv:B.aR
default:return c}s=a.length
switch(s){case 1:return B.aP
case 2:return B.aQ
case 3:if(b!=null)return b.d===1?B.ak:B.aj
r=!1
if(s===3){if(0>=s)return A.a(a,0)
if(a[0]===82){if(1>=s)return A.a(a,1)
if(a[1]===71){if(2>=s)return A.a(a,2)
s=a[2]===66}else s=r}else s=r}else s=r
return s?B.aj:B.ak
case 4:if(b!=null)return b.d!==0?B.bv:B.dT
r=!1
if(s===4){if(0>=s)return A.a(a,0)
if(a[0]===67){if(1>=s)return A.a(a,1)
if(a[1]===77){if(2>=s)return A.a(a,2)
if(a[2]===89){if(3>=s)return A.a(a,3)
s=a[3]===75}else s=r}else s=r}else s=r}else s=r
if(s)return B.aR
return q
default:return q}},
bC:function bC(a,b){this.a=a
this.b=b},
ch:function ch(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.x=_.w=_.r=_.f=_.e=$
_.y=!1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=$},
jV(){var s,r,q,p,o=A.G(4,null,!1,t.jH),n=A.k([],t.gU),m=t.iM,l=J.hK(0,m)
m=J.hK(0,m)
s=A.k([],t.an)
r=A.k([],t.hg)
q=new Uint8Array(64)
p=new Int32Array(64)
return new A.hM(new A.b6(A.E(t.N,t.P)),o,n,l,m,s,new A.jZ(A.E(t.p,t.D)),r,q,p,new Int16Array(0))},
rS(a,b,c,d,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=B.a.U(8,b),e=f*f
for(s=e>>>1,r=c.length,q=0;q<b;++q){p=d+q
if(!(p<r))return A.a(c,p)
p=c[p]
p.toString
for(o=p.$flags|0,n=q*f,m=0;m<b;++m){for(l=m*f,k=0,j=0;j<f;++j){i=(n+j)*8+l
for(h=0;h<f;++h){g=i+h
if(!(g<64))return A.a(a,g)
k+=a[g]}}l=a0+m
g=B.a.U(k+s,e)
o&2&&A.b(p)
if(!(l<p.length))return A.a(p,l)
p[l]=g}}},
hM:function hM(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.a=0
_.b=1
_.c=!0
_.d=null
_.f=_.e=$
_.r=!1
_.Q=_.y=_.x=_.w=null
_.as=a
_.at=b
_.ax=c
_.ay=d
_.ch=e
_.CW=f
_.cx=!1
_.cy=0
_.dx=_.db=!1
_.dy=null
_.fr=g
_.fx=h
_.fy=i
_.go=j
_.id=k},
e5:function e5(a){this.a=a
this.b=0},
iI:function iI(){},
hN:function hN(a,b){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=a
_.z=b},
k0:function k0(){this.r=this.f=$},
hO:function hO(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.f=$
_.r=null
_.y=c
_.z=d
_.Q=e
_.as=f
_.at=g
_.ax=h
_.ay=null
_.cx=_.CW=_.ch=0
_.cy=!1
_.dx=_.db=0
_.dy=$
_.fr=i},
p5(a,b){var s=b==null?268435456:b
return new A.jW(s,a)},
jW:function jW(a,b){this.a=a
this.c=b},
jX:function jX(a,b,c){this.a=a
this.b=b
this.c=c},
rT(a,b){return a>0?a:a+B.a.X(1,b)-1},
jU:function jU(a,b){this.a=a
this.b=b},
jY:function jY(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.w=_.r=_.f=_.e=$
_.x=e
_.y=f
_.z=g
_.Q=null
_.at=_.as=0},
m1:function m1(a,b){this.a=a
this.b=b},
kn:function kn(a,b,c){this.a=a
this.b=b
this.c=c},
dP:function dP(a,b){this.a=a
this.b=b},
fd:function fd(a,b){this.a=a
this.b=b},
fe:function fe(){},
hF:function hF(a,b,c,d,e,f,g,h,i){var _=this
_.y=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
cl:function cl(a,b){this.a=a
this.b=b},
i1:function i1(){},
hG:function hG(a,b,c){var _=this
_.c=_.b=_.a=0
_.d=-1
_.r=_.f=0
_.z=_.x=_.w=null
_.Q=""
_.at=null
_.ax=a
_.CW=null
_.cx=1
_.cy=0
_.db=b
_.dx=c},
nw(a){var s=t.N,r=A.k([],t.fi),q=A.k([],t.t),p=a==null?268435456:a
return new A.kj(new A.hG(A.E(s,s),r,q),p)},
kj:function kj(a,b){var _=this
_.a=a
_.b=null
_.c=b
_.e=_.d=0
_.f=$
_.r=0},
km:function km(a,b){this.a=a
this.b=b},
kk:function kk(a,b){this.a=a
this.b=b},
kl:function kl(a,b,c){this.a=a
this.b=b
this.c=c},
iG:function iG(){},
te(){return new A.i_()},
tj(a){var s,r,q,p,o=new A.ag(a),n=!1
if(o.gn(0)!==0)if(a.length<=79){if(o.gn(0)===0)A.P(A.dE())
if(o.k(0,0)!==32){if(o.gn(0)===0)A.P(A.dE())
s=o.k(0,o.gn(0)-1)!==32}else s=n
n=s}s=a.length
r=0
for(;;){if(!(n&&r<s))break
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(!(q>=32&&q<=126))p=q>=161&&q<=255
else p=!0
if(p){if(q===32){p=r-1
if(!(p>=0))return A.a(a,p)
p=a.charCodeAt(p)===32}else p=!1
n=!p}else n=!1;++r}return n?a:"ICC_PROFILE"},
th(a,b,c){var s,r,q,p=a.length,o=c.$flags|0,n=1,m=0
for(;;){if(!(m<b&&m<p))break
s=n+1
if(!(m<p))return A.a(a,m)
r=a[m]
o&2&&A.b(c)
if(!(n<c.length))return A.a(c,n)
c[n]=r;++m
n=s}for(m=b;m<p;++m,n=s){s=n+1
r=a[m]
q=m-b
if(!(q>=0))return A.a(a,q)
q=a[q]
o&2&&A.b(c)
if(!(n<c.length))return A.a(c,n)
c[n]=r-q}},
ti(a,b,c){var s,r,q,p,o,n,m,l=a.length
for(s=b.length,r=c.$flags|0,q=1,p=0;p<l;++p,q=o){o=q+1
n=a[p]
if(!(p<s))return A.a(b,p)
m=b[p]
r&2&&A.b(c)
if(!(q<c.length))return A.a(c,q)
c[q]=n-m}},
tf(a,b,c,d){var s,r,q,p,o=a.length,n=b.length,m=d.$flags|0,l=1,k=0
for(;;){if(!(k<c&&k<o))break
s=l+1
if(!(k<o))return A.a(a,k)
r=a[k]
if(!(k<n))return A.a(b,k)
q=b[k]
m&2&&A.b(d)
if(!(l<d.length))return A.a(d,l)
d[l]=r-(q>>>1);++k
l=s}for(k=c;k<o;++k,l=s){s=l+1
r=a[k]
q=k-c
if(!(q>=0))return A.a(a,q)
q=a[q]
if(!(k<n))return A.a(b,k)
p=b[k]
m&2&&A.b(d)
if(!(l<d.length))return A.a(d,l)
d[l]=r-(q+p>>>1)}},
tg(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=a.length,i=b.length,h=d.$flags|0,g=1,f=0
for(;;){if(!(f<c&&f<j))break
s=g+1
if(!(f<j))return A.a(a,f)
r=a[f]
if(!(f<i))return A.a(b,f)
q=b[f]
h&2&&A.b(d)
if(!(g<d.length))return A.a(d,g)
d[g]=r-q;++f
g=s}for(f=c;f<j;++f,g=s){r=f-c
if(!(r>=0))return A.a(a,r)
p=a[r]
if(!(f<i))return A.a(b,f)
o=b[f]
if(!(r<i))return A.a(b,r)
n=b[r]
m=o-n
l=p-n
k=m+l
if(m<0)m=-m
if(l<0)l=-l
if(k<0)k=-k
s=g+1
r=a[f]
if(m<=l&&m<=k)q=p
else q=l<=k?o:n
h&2&&A.b(d)
if(!(g<d.length))return A.a(d,g)
d[g]=r-q}},
i0:function i0(a,b){this.a=a
this.b=b},
i_:function i_(){var _=this
_.a=null
_.c=0
_.e=$
_.f=0
_.r=!1
_.w=null},
kp:function kp(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ko:function ko(a,b,c){this.a=a
this.b=b
this.c=c},
pd(a){switch(a){case"P1":return B.cA
case"P2":return B.cB
case"P3":return B.lK
case"P4":return B.b0
case"P5":return B.cC
case"P6":return B.cD
default:return B.aD}},
bU:function bU(a,b){this.a=a
this.b=b},
i2:function i2(a){this.b=this.a=0
this.e=a},
kq:function kq(a){this.b=this.a=null
this.c=a},
kt:function kt(a,b,c){this.a=a
this.b=b
this.c=c},
ku:function ku(a,b){this.a=a
this.b=b},
ks:function ks(a,b){this.a=a
this.b=b},
kr:function kr(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
i4:function i4(){this.a=null},
i5:function i5(){this.a=null},
bE:function bE(){},
i8:function i8(){this.a=null},
i9:function i9(){this.a=null},
ic:function ic(){this.a=null},
id:function id(){this.a=null},
fg:function fg(a){this.b=a},
ib:function ib(){},
kv:function kv(){var _=this
_.w=_.r=_.f=_.e=$},
db:function db(a){this.a=a
this.c=null},
pj(a,b){var s=A.k([],t.k9),r=b==null?268435456:b
r=new A.i6(s,A.E(t.p,t.ok),a.length,r)
r.jl(a,b)
return r},
nA(a,b,c,d){var s=a/255,r=b/255,q=c/255,p=d/255,o=r*(1-q),n=s*(1-p)
return B.b.h(B.b.H((2*s<q?2*r*s+o+n:p*q-2*(q-s)*(p-r)+o+n)*255,0,255))},
kA(a,b){if(b===0)return 0
return B.a.h(B.a.H(B.b.h(255*(1-(1-a/255)/(b/255))),0,255))},
kC(a,b){return B.a.h(B.a.H(a+b-255,0,255))},
nC(a,b){return B.a.h(B.a.H(255-(255-b)*(255-a),0,255))},
kB(a,b){if(b===255)return 255
return B.b.h(B.b.H(a/255/(1-b/255)*255,0,255))},
nD(a,b){var s=a/255,r=b/255,q=1-r
return B.b.a4(255*(q*r*s+r*(1-q*(1-s))))},
ny(a,b){var s=b/255,r=a/255
if(r<0.5)return B.b.a4(510*s*r)
else return B.b.a4(255*(1-2*(1-s)*(1-r)))},
nE(a,b){if(b<128)return A.kA(a,2*b)
else return A.kB(a,2*(b-128))},
nz(a,b){var s
if(b<128)return A.kC(a,2*b)
else{s=2*(b-128)
return s+a>255?255:a+s}},
nB(a,b){return b<128?Math.min(a,2*b):Math.max(a,2*(b-128))},
nx(a,b){return B.b.a4(b+a-2*b*a/255)},
aQ(a,b,c){var s,r,q
if(a==null)s=0
else{s=a.length
if(c===1){if(!(b>=0&&b<s))return A.a(a,b)
s=a[b]}else{if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]
q=b+1
if(!(q<s))return A.a(a,q)
q=(r<<8|a[q])>>>8
s=q}}return s},
pk(b7,b8,b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.E(t.p,t.dS)
for(s=c1.length,r=0;q=c1.length,r<q;c1.length===s||(0,A.I)(c1),++r){p=c1[r]
b6.i(0,p.a,p)}if(b8===8)o=1
else o=b8===16?2:-1
n=A.R(b5,b5,B.e,0,B.j,c0,b5,0,q,b5,B.e,b9,!1)
if(o===-1)throw A.e(A.j("PSD: unsupported bit depth: "+A.y(b8)))
m=b6.k(0,0)
l=b6.k(0,1)
k=b6.k(0,2)
j=b6.k(0,-1)
i=A.k([0,0,0],t.t)
h=-o
for(s=n.a,s=s.gK(s),g=q>=5,f=q===4,e=q>=2,q=q>=4;s.F();){d=s.gR()
h+=o
switch(b7){case B.cF:d.sp(A.aQ(m.c,h,o))
d.sA(A.aQ(l.c,h,o))
d.sB(A.aQ(k.c,h,o))
d.sv(q?A.aQ(j.c,h,o):255)
if(d.gv()!==0){d.sp((d.gp()+d.gv()-255)*255/d.gv())
d.sA((d.gA()+d.gv()-255)*255/d.gv())
d.sB((d.gB()+d.gv()-255)*255/d.gv())}break
case B.cH:c=A.aQ(m.c,h,o)
b=A.aQ(l.c,h,o)
a=A.aQ(k.c,h,o)
a0=q?A.aQ(j.c,h,o):255
a1=((c*100>>>8)+16)/116
a2=(b-128)/500+a1
a3=a1-(a-128)/200
a4=Math.pow(a1,3)
a1=a4>0.008856?a4:(a1-0.13793103448275862)/7.787
a5=Math.pow(a2,3)
a2=a5>0.008856?a5:(a2-0.13793103448275862)/7.787
a6=Math.pow(a3,3)
a3=a6>0.008856?a6:(a3-0.13793103448275862)/7.787
a2=a2*95.047/100
a1=a1*100/100
a3=a3*108.883/100
a7=a2*3.240454836+a1*-1.53713885+a3*-0.498531547
a8=a2*-0.96926639+a1*1.87601093+a3*0.041556082
a9=a2*0.05564342+a1*-0.20402585+a3*1.05722516
a7=a7>0.0031308?1.055*Math.pow(a7,0.4166666666666667)-0.055:12.92*a7
a8=a8>0.0031308?1.055*Math.pow(a8,0.4166666666666667)-0.055:12.92*a8
a9=a9>0.0031308?1.055*Math.pow(a9,0.4166666666666667)-0.055:12.92*a9
b0=[B.b.a4(B.b.H(a7*255,0,255)),B.b.a4(B.b.H(a8*255,0,255)),B.b.a4(B.b.H(a9*255,0,255))]
c=b0.length
if(0>=c)return A.a(b0,0)
d.sp(b0[0])
if(1>=c)return A.a(b0,1)
d.sA(b0[1])
if(2>=c)return A.a(b0,2)
d.sB(b0[2])
d.sv(a0)
break
case B.cE:b1=A.aQ(m.c,h,o)
a0=e?A.aQ(j.c,h,o):255
d.sp(b1)
d.sA(b1)
d.sB(b1)
d.sv(a0)
break
case B.cG:b2=A.aQ(m.c,h,o)
b3=A.aQ(l.c,h,o)
a1=A.aQ(k.c,h,o)
b4=A.aQ(b6.k(0,f?-1:3).c,h,o)
a0=g?A.aQ(j.c,h,o):255
A.o0(255-b2,255-b3,255-a1,255-b4,i)
d.sp(i[0])
d.sA(i[1])
d.sB(i[2])
d.sv(a0)
break
default:throw A.e(A.j("Unhandled color mode: "+A.y(b7)))}}return n},
bp:function bp(a,b){this.a=a
this.b=b},
i6:function i6(a,b,c,d){var _=this
_.b=_.a=0
_.d=_.c=null
_.e=$
_.r=_.f=null
_.w=a
_.x=$
_.y=null
_.z=b
_.as=$
_.at=c
_.ch=_.ay=_.ax=null
_.CW=d},
i7:function i7(){},
ia:function ia(a,b,c){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=a
_.ch=b
_.cx=null
_.cy=c},
tw(a,b){var s
switch(a){case"lsct":s=b.c-b.d
b.l()
if(s>=12){if(b.aB(4)!=="8BIM")A.P(A.j("Invalid key in layer additional data"))
b.aB(4)}if(s>=16)b.l()
return new A.ib()
default:return new A.fg(b)}},
dS:function dS(){},
kw:function kw(a){this.a=null
this.b=a},
ky:function ky(a,b,c){this.a=a
this.b=b
this.c=c},
kz:function kz(a,b){this.a=a
this.b=b},
kx:function kx(a,b){this.a=a
this.b=b},
ie:function ie(){},
b9:function b9(a,b,c){this.a=a
this.b=b
this.c=c},
T:function T(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dV:function dV(a,b,c){this.a=a
this.b=b
this.$ti=c},
dT:function dT(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
dU:function dU(a){var _=this
_.b=0
_.c=a
_.Q=_.r=_.f=0},
fh:function fh(){this.y=this.b=this.a=0},
ac(a,b){var s,r=a>>>8
if(!(r<256))return A.a(B.Y,r)
r=B.Y[r]
s=b>>>8
if(!(s<256))return A.a(B.Y,s)
return(r<<17|B.Y[s]<<16|B.Y[a&255]<<1|B.Y[b&255])>>>0},
a9:function a9(a){var _=this
_.a=a
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
kD:function kD(a){this.b=this.a=null
this.c=a},
kG:function kG(a,b){this.a=a
this.b=b},
kE:function kE(a,b){this.a=a
this.b=b},
kF:function kF(a,b,c){this.a=a
this.b=b
this.c=c},
tx(a,b,c){var s=new A.kI(a,b,c),r=s.$2(0,0),q=s.$2(0,0),p=new A.dV(r.d1(),q.d1(),t.nv)
p.C(0,s.$2(1,0))
p.C(0,s.$2(2,0))
p.C(0,s.$2(3,0))
p.C(0,s.$2(0,1))
p.C(0,s.$2(1,1))
p.C(0,s.$2(1,2))
p.C(0,s.$2(1,3))
p.C(0,s.$2(2,0))
p.C(0,s.$2(2,1))
p.C(0,s.$2(2,2))
p.C(0,s.$2(2,3))
p.C(0,s.$2(3,0))
p.C(0,s.$2(3,1))
p.C(0,s.$2(3,2))
p.C(0,s.$2(3,3))
return p},
ty(a,b,c){var s=new A.kJ(a,b,c),r=s.$2(0,0),q=s.$2(0,0),p=new A.dV(r.d1(),q.d1(),t.n5)
p.C(0,s.$2(1,0))
p.C(0,s.$2(2,0))
p.C(0,s.$2(3,0))
p.C(0,s.$2(0,1))
p.C(0,s.$2(1,1))
p.C(0,s.$2(1,2))
p.C(0,s.$2(1,3))
p.C(0,s.$2(2,0))
p.C(0,s.$2(2,1))
p.C(0,s.$2(2,2))
p.C(0,s.$2(2,3))
p.C(0,s.$2(3,0))
p.C(0,s.$2(3,1))
p.C(0,s.$2(3,2))
p.C(0,s.$2(3,3))
return p},
fi:function fi(a,b){this.a=a
this.b=b},
kH:function kH(){},
kI:function kI(a,b,c){this.a=a
this.b=b
this.c=c},
kJ:function kJ(a,b,c){this.a=a
this.b=b
this.c=c},
fn:function fn(a){var _=this
_.b=_.a=0
_.c=a
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=_.at=0},
aF:function aF(a,b){this.a=a
this.b=b},
kO:function kO(a){this.a=null
this.b=$
this.c=a},
kQ:function kQ(a,b,c){this.a=a
this.b=b
this.c=c},
kR:function kR(a,b){this.a=a
this.b=b},
kP:function kP(a,b){this.a=a
this.b=b},
tD(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i=d.length
for(s=e===4,r=a.length,q=d.$flags|0,p=c>=3,o=b,n=0;n<i;n+=e,o+=c){m=n+1
l=n+2
if(p){k=o+2
if(!(k>=0&&k<r))return A.a(a,k)
k=a[k]
q&2&&A.b(d)
d[n]=k
k=o+1
if(!(k>=0&&k<r))return A.a(a,k)
k=a[k]
if(!(m<i))return A.a(d,m)
d[m]=k
if(!(o>=0&&o<r))return A.a(a,o)
k=a[o]
if(!(l<i))return A.a(d,l)
d[l]=k
if(s){m=n+3
l=o+3
if(!(l<r))return A.a(a,l)
l=a[l]
if(!(m<i))return A.a(d,m)
d[m]=l}}else{if(!(o>=0&&o<r))return A.a(a,o)
j=a[o]
q&2&&A.b(d)
d[n]=j
if(!(m<i))return A.a(d,m)
d[m]=j
if(!(l<i))return A.a(d,l)
d[l]=j
if(s){m=n+3
l=o+1
if(!(l<r))return A.a(a,l)
l=a[l]
if(!(m<i))return A.a(d,m)
d[m]=l}}}},
kS:function kS(){},
aZ:function aZ(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.f=e},
nH(a,b,c){var s=new A.kY(b,a),r=b+2,q=t.w
s.e=A.G(r,null,!1,q)
s.f=A.G(r,null,!1,q)
return s},
kY:function kY(a,b){var _=this
_.a=a
_.c=b
_.d=0
_.f=_.e=null
_.r=$
_.x=_.w=null
_.y=0
_.z=2
_.as=0
_.at=null},
tE(a){var s,r,q,p,o,n=a.length,m=!0
if(n>=4){if(0>=n)return A.a(a,0)
if(a[0]===255){if(1>=n)return A.a(a,1)
m=a[1]!==216}}if(m)return null
for(s=2;r=s+1,r<n;){if(!(s>=0&&s<n))return A.a(a,s)
if(a[s]!==255)break
for(;;){if(r<n){if(!(r>=0))return A.a(a,r)
m=a[r]===255}else m=!1
if(!m)break;++r}if(r>=n)break
if(!(r>=0))return A.a(a,r)
q=a[r]
if(q===217)break
if(q!==1)m=q>=208&&q<=215
else m=!0
if(m){s=r+1
continue}m=r+2
if(m>=n)break
p=r+1
if(!(p<n))return A.a(a,p)
o=(a[p]<<8|a[m])>>>0
if(o<2||p+o>n)break
s=p+o}return s>2?A.dZ(a,2,s):null},
pK(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=a[1],g=a[0],f=h-g
h=a[3]
s=a[2]
r=h-s
h=a[5]
q=a[4]
p=h-q
h=b[0]
o=2-2*h
n=b[2]
m=2-2*n
l=f!==0?f:1
k=r!==0?r:1
j=p!==0?p:1
i=b[1]
return new A.mj(g,s,q,255/l,127/k,127/j,o,m,n*m/i,h*o/i)},
fo:function fo(a,b,c,d,e,f){var _=this
_.a=a
_.c=_.b=0
_.d=b
_.w=_.r=_.f=_.e=1
_.x=c
_.y=d
_.z=!1
_.Q=1
_.at=_.as=$
_.ax=e
_.ay=f
_.ch=null
_.cx=_.CW=!1
_.db=_.cy=0
_.dy=_.dx=null
_.fx=_.fr=$
_.go=1
_.k1=_.id=0
_.k3=1
_.ok=null
_.p3=_.p2=_.p1=$
_.p4=0},
l1:function l1(){},
l_:function l_(a){this.a=a},
l0:function l0(){},
kZ:function kZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dc:function dc(a,b){this.a=a
this.b=b},
mj:function mj(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j},
ae:function ae(a,b){this.a=a
this.b=b},
bc:function bc(a,b){this.a=a
this.b=b},
il:function il(a){var _=this
_.b=_.a=0
_.d=null
_.f=a},
nl(){var s=new Uint8Array(4096),r=new Uint8Array(4096),q=new Uint32Array(4096)
B.o.a6(q,0,4096,4098)
q=new A.k9(s,r,q)
q.ji()
return q},
k9:function k9(a,b,c){var _=this
_.a=9
_.b=!1
_.e=_.d=_.c=0
_.x=_.w=_.r=_.f=$
_.y=a
_.z=b
_.Q=c
_.as=258
_.at=$},
kT:function kT(a){this.a=null
this.c=$
this.d=a},
kU:function kU(a,b){this.a=a
this.b=b},
kV:function kV(a,b,c){this.a=a
this.b=b
this.c=c},
kW:function kW(){},
kX:function kX(){},
l6(a,b){var s=new Int32Array(4),r=new Int32Array(4),q=new Int8Array(4),p=new Int8Array(4),o=A.G(8,null,!1,t.nX),n=A.G(4,null,!1,t.nk)
return new A.l5(a,b,new A.le(),new A.lq(),new A.l8(s,r),new A.ls(q,p),o,n,new Uint8Array(4))},
aG(a,b,c,d,e){var s,r,q,p,o
for(s=c.length,r=a.$flags|0,q=0;q<e;++q){p=b+q
o=d+q
if(!(o>=0&&o<s))return A.a(c,o)
o=c[o]
r&2&&A.b(a)
if(!(p>=0&&p<a.length))return A.a(a,p)
a[p]=o}},
ps(a,b,c){if(c===0)if(a===0)return b===0?6:5
else return b===0?4:0
return c},
l5:function l5(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=$
_.d=null
_.e=$
_.f=c
_.r=d
_.w=e
_.x=f
_.as=_.Q=_.z=_.y=0
_.ax=_.at=null
_.ch=_.ay=$
_.cx=_.CW=null
_.cy=$
_.db=g
_.dy=h
_.fr=null
_.fy=_.fx=$
_.go=null
_.id=i
_.p3=_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=_.k1=$
_.R8=_.p4=null
_.x2=_.x1=_.to=_.ry=_.rx=_.RG=$
_.xr=null
_.y2=_.y1=0
_.bI=$
_.b3=null
_.bJ=$
_.bX=_.cm=null
_.b7=$},
pq(a){var s=new A.fr(a)
s.b=254
s.c=0
s.d=-8
return s},
fr:function fr(a){var _=this
_.a=a
_.d=_.c=_.b=$
_.e=!1},
H(a,b,c){return B.a.be(B.a.j(a+2*b+c+2,2),32)},
tS(a){var s,r=A.k([A.H(J.d(a.a,a.d+-33),J.d(a.a,a.d+-32),J.d(a.a,a.d+-31)),A.H(J.d(a.a,a.d+-32),J.d(a.a,a.d+-31),J.d(a.a,a.d+-30)),A.H(J.d(a.a,a.d+-31),J.d(a.a,a.d+-30),J.d(a.a,a.d+-29)),A.H(J.d(a.a,a.d+-30),J.d(a.a,a.d+-29),J.d(a.a,a.d+-28))],t.t)
for(s=0;s<4;++s)a.dK(s*32,4,r)},
tK(a){var s=J.d(a.a,a.d+-33),r=J.d(a.a,a.d+-1),q=J.d(a.a,a.d+31),p=J.d(a.a,a.d+63),o=J.d(a.a,a.d+95),n=A.u(a,null,0),m=n.dO(),l=A.H(s,r,q)
m.$flags&2&&A.b(m)
if(0>=m.length)return A.a(m,0)
m[0]=16843009*l
n.d+=32
l=n.dO()
m=A.H(r,q,p)
l.$flags&2&&A.b(l)
if(0>=l.length)return A.a(l,0)
l[0]=16843009*m
n.d+=32
m=n.dO()
l=A.H(q,p,o)
m.$flags&2&&A.b(m)
if(0>=m.length)return A.a(m,0)
m[0]=16843009*l
n.d+=32
l=n.dO()
m=A.H(p,o,o)
l.$flags&2&&A.b(l)
if(0>=l.length)return A.a(l,0)
l[0]=16843009*m},
tI(a){var s,r,q,p
for(s=4,r=0;r<4;++r)s+=J.d(a.a,a.d+(r-32))+J.d(a.a,a.d+(-1+r*32))
s=B.a.j(s,3)
for(r=0;r<4;++r){q=a.a
p=a.d+r*32
J.ej(q,p,p+4,s)}},
nI(a,b){var s,r,q,p,o,n,m=255-J.d(a.a,a.d+-33)
for(s=0,r=0;r<b;++r){q=m+J.d(a.a,a.d+(s-1))
for(p=0;p<b;++p){o=$.mZ()
n=q+J.d(a.a,a.d+(-32+p))
if(!(n>=0&&n<766))return A.a(o,n)
n=o[n]
J.a1(a.a,a.d+(s+p),n)}s+=32}},
tQ(a){A.nI(a,4)},
tR(a){A.nI(a,8)},
tP(a){A.nI(a,16)},
tO(a){var s,r=J.d(a.a,a.d+-1),q=J.d(a.a,a.d+31),p=J.d(a.a,a.d+63),o=J.d(a.a,a.d+95),n=J.d(a.a,a.d+-33),m=J.d(a.a,a.d+-32),l=J.d(a.a,a.d+-31),k=J.d(a.a,a.d+-30),j=J.d(a.a,a.d+-29)
a.i(0,96,A.H(q,p,o))
s=A.H(r,q,p)
a.i(0,97,s)
a.i(0,64,s)
s=A.H(n,r,q)
a.i(0,98,s)
a.i(0,65,s)
a.i(0,32,s)
s=A.H(m,n,r)
a.i(0,99,s)
a.i(0,66,s)
a.i(0,33,s)
a.i(0,0,s)
s=A.H(l,m,n)
a.i(0,67,s)
a.i(0,34,s)
a.i(0,1,s)
s=A.H(k,l,m)
a.i(0,35,s)
a.i(0,2,s)
a.i(0,3,A.H(j,k,l))},
tN(a){var s,r=J.d(a.a,a.d+-32),q=J.d(a.a,a.d+-31),p=J.d(a.a,a.d+-30),o=J.d(a.a,a.d+-29),n=J.d(a.a,a.d+-28),m=J.d(a.a,a.d+-27),l=J.d(a.a,a.d+-26),k=J.d(a.a,a.d+-25)
a.i(0,0,A.H(r,q,p))
s=A.H(q,p,o)
a.i(0,32,s)
a.i(0,1,s)
s=A.H(p,o,n)
a.i(0,64,s)
a.i(0,33,s)
a.i(0,2,s)
s=A.H(o,n,m)
a.i(0,96,s)
a.i(0,65,s)
a.i(0,34,s)
a.i(0,3,s)
s=A.H(n,m,l)
a.i(0,97,s)
a.i(0,66,s)
a.i(0,35,s)
s=A.H(m,l,k)
a.i(0,98,s)
a.i(0,67,s)
a.i(0,99,A.H(l,k,k))},
tU(a){var s=J.d(a.a,a.d+-1),r=J.d(a.a,a.d+31),q=J.d(a.a,a.d+63),p=J.d(a.a,a.d+-33),o=J.d(a.a,a.d+-32),n=J.d(a.a,a.d+-31),m=J.d(a.a,a.d+-30),l=J.d(a.a,a.d+-29),k=B.a.be(B.a.j(p+o+1,1),32)
a.i(0,65,k)
a.i(0,0,k)
k=B.a.be(B.a.j(o+n+1,1),32)
a.i(0,66,k)
a.i(0,1,k)
k=B.a.be(B.a.j(n+m+1,1),32)
a.i(0,67,k)
a.i(0,2,k)
a.i(0,3,B.a.be(B.a.j(m+l+1,1),32))
a.i(0,96,A.H(q,r,s))
a.i(0,64,A.H(r,s,p))
k=A.H(s,p,o)
a.i(0,97,k)
a.i(0,32,k)
k=A.H(p,o,n)
a.i(0,98,k)
a.i(0,33,k)
k=A.H(o,n,m)
a.i(0,99,k)
a.i(0,34,k)
a.i(0,35,A.H(n,m,l))},
tT(a){var s,r=J.d(a.a,a.d+-32),q=J.d(a.a,a.d+-31),p=J.d(a.a,a.d+-30),o=J.d(a.a,a.d+-29),n=J.d(a.a,a.d+-28),m=J.d(a.a,a.d+-27),l=J.d(a.a,a.d+-26),k=J.d(a.a,a.d+-25)
a.i(0,0,B.a.be(B.a.j(r+q+1,1),32))
s=B.a.be(B.a.j(q+p+1,1),32)
a.i(0,64,s)
a.i(0,1,s)
s=B.a.be(B.a.j(p+o+1,1),32)
a.i(0,65,s)
a.i(0,2,s)
s=B.a.be(B.a.j(o+n+1,1),32)
a.i(0,66,s)
a.i(0,3,s)
a.i(0,32,A.H(r,q,p))
s=A.H(q,p,o)
a.i(0,96,s)
a.i(0,33,s)
s=A.H(p,o,n)
a.i(0,97,s)
a.i(0,34,s)
s=A.H(o,n,m)
a.i(0,98,s)
a.i(0,35,s)
a.i(0,67,A.H(n,m,l))
a.i(0,99,A.H(m,l,k))},
tL(a){var s,r=J.d(a.a,a.d+-1),q=J.d(a.a,a.d+31),p=J.d(a.a,a.d+63),o=J.d(a.a,a.d+95)
a.i(0,0,B.a.be(B.a.j(r+q+1,1),32))
s=B.a.be(B.a.j(q+p+1,1),32)
a.i(0,32,s)
a.i(0,2,s)
s=B.a.be(B.a.j(p+o+1,1),32)
a.i(0,64,s)
a.i(0,34,s)
a.i(0,1,A.H(r,q,p))
s=A.H(q,p,o)
a.i(0,33,s)
a.i(0,3,s)
s=A.H(p,o,o)
a.i(0,65,s)
a.i(0,35,s)
a.i(0,99,o)
a.i(0,98,o)
a.i(0,97,o)
a.i(0,96,o)
a.i(0,66,o)
a.i(0,67,o)},
tJ(a){var s=J.d(a.a,a.d+-1),r=J.d(a.a,a.d+31),q=J.d(a.a,a.d+63),p=J.d(a.a,a.d+95),o=J.d(a.a,a.d+-33),n=J.d(a.a,a.d+-32),m=J.d(a.a,a.d+-31),l=J.d(a.a,a.d+-30),k=B.a.be(B.a.j(s+o+1,1),32)
a.i(0,34,k)
a.i(0,0,k)
k=B.a.be(B.a.j(r+s+1,1),32)
a.i(0,66,k)
a.i(0,32,k)
k=B.a.be(B.a.j(q+r+1,1),32)
a.i(0,98,k)
a.i(0,64,k)
a.i(0,96,B.a.be(B.a.j(p+q+1,1),32))
a.i(0,3,A.H(n,m,l))
a.i(0,2,A.H(o,n,m))
k=A.H(s,o,n)
a.i(0,35,k)
a.i(0,1,k)
k=A.H(r,s,o)
a.i(0,67,k)
a.i(0,33,k)
k=A.H(q,r,s)
a.i(0,99,k)
a.i(0,65,k)
a.i(0,97,A.H(p,q,r))},
u4(a){var s
for(s=0;s<16;++s)a.cE(s*32,16,a,-32)},
u2(a){var s,r,q,p,o
for(s=0,r=16;r>0;--r){q=J.d(a.a,a.d+(s-1))
p=a.a
o=a.d+s
J.ej(p,o,o+16,q)
s+=32}},
lc(a,b){var s,r,q
for(s=0;s<16;++s){r=b.a
q=b.d+s*32
J.ej(r,q,q+16,a)}},
tV(a){var s,r
for(s=16,r=0;r<16;++r)s+=J.d(a.a,a.d+(-1+r*32))+J.d(a.a,a.d+(r-32))
A.lc(B.a.j(s,5),a)},
tX(a){var s,r
for(s=8,r=0;r<16;++r)s+=J.d(a.a,a.d+(-1+r*32))
A.lc(B.a.j(s,4),a)},
tW(a){var s,r
for(s=8,r=0;r<16;++r)s+=J.d(a.a,a.d+(r-32))
A.lc(B.a.j(s,4),a)},
tY(a){A.lc(128,a)},
u5(a){var s
for(s=0;s<8;++s)a.cE(s*32,8,a,-32)},
u3(a){var s,r,q,p,o
for(s=0,r=0;r<8;++r){q=J.d(a.a,a.d+(s-1))
p=a.a
o=a.d+s
J.ej(p,o,o+8,q)
s+=32}},
ld(a,b){var s,r,q
for(s=0;s<8;++s){r=b.a
q=b.d+s*32
J.ej(r,q,q+8,a)}},
tZ(a){var s,r
for(s=8,r=0;r<8;++r)s+=J.d(a.a,a.d+(r-32))+J.d(a.a,a.d+(-1+r*32))
A.ld(B.a.j(s,4),a)},
u_(a){var s,r
for(s=4,r=0;r<8;++r)s+=J.d(a.a,a.d+(r-32))
A.ld(B.a.j(s,3),a)},
u0(a){var s,r
for(s=4,r=0;r<8;++r)s+=J.d(a.a,a.d+(-1+r*32))
A.ld(B.a.j(s,3),a)},
u1(a){A.ld(128,a)},
l9(a,b){return B.a.j(a*b+1073741824,16)-16384},
la(a,b,c,d,e){var s=b+c+d*32
a.i(0,s,A.tH(J.d(a.a,a.d+s)+(B.a.j(e+65536,3)-8192)))},
lb(a,b,c,d,e){A.la(a,0,0,b,c+d)
A.la(a,0,1,b,c+e)
A.la(a,0,2,b,c-e)
A.la(a,0,3,b,c-d)},
tM(){var s,r,q,p
if(!$.pr){for(s=-255;s<=255;++s){r=$.oi()
q=255+s
p=s<0?-s:s
r.$flags&2&&A.b(r)
r[q]=p
p=$.oj()
r=B.a.j(r[q],1)
p.$flags&2&&A.b(p)
p[q]=r}for(s=-1020;s<=1020;++s){r=$.ok()
if(s<-128)q=-128
else q=s>127?127:s
r.$flags&2&&A.b(r)
r[1020+s]=q}for(s=-112;s<=112;++s){r=$.ol()
if(s<-16)q=-16
else q=s>15?15:s
r.$flags&2&&A.b(r)
r[112+s]=q}for(s=-255;s<=510;++s){r=$.mZ()
if(s<0)q=0
else q=s>255?255:s
r.$flags&2&&A.b(r)
r[255+s]=q}$.pr=!0}},
tH(a){var s
if((a&-256)>>>0===0)s=a
else s=a<0?0:255
return s},
l7:function l7(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
tG(){var s,r=J.aj(3,t.D)
for(s=0;s<3;++s)r[s]=new Uint8Array(11)
return new A.fq(r)},
uo(){var s,r,q,p,o=new Uint8Array(3),n=J.aj(4,t.ac)
for(s=t.e5,r=0;r<4;++r){q=J.aj(8,s)
for(p=0;p<8;++p)q[p]=A.tG()
n[r]=q}B.d.a6(o,0,3,255)
return new A.lr(o,n)},
le:function le(){this.d=$},
lq:function lq(){},
ls:function ls(a,b){var _=this
_.b=_.a=!1
_.c=!0
_.d=a
_.e=b},
fq:function fq(a){this.a=a},
lr:function lr(a,b){this.a=a
this.b=b},
l8:function l8(a,b){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=a
_.f=b},
bZ:function bZ(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
fw:function fw(){this.b=this.a=0},
iw:function iw(a,b,c){this.a=a
this.b=b
this.c=c},
fx:function fx(a,b){var _=this
_.a=a
_.b=$
_.c=b
_.e=_.d=null
_.f=$},
fy:function fy(a,b,c){this.a=a
this.b=b
this.c=c},
lf(a,b){var s,r=A.k([],t.nK),q=A.k([],t.ip),p=new Uint32Array(2),o=new A.is(a,p)
p=o.e=J.D(B.o.gu(p),0,null)
s=a.I()
p.$flags&2&&A.b(p)
if(0>=p.length)return A.a(p,0)
p[0]=s
s=a.I()
p.$flags&2&&A.b(p)
if(1>=p.length)return A.a(p,1)
p[1]=s
s=a.I()
p.$flags&2&&A.b(p)
if(2>=p.length)return A.a(p,2)
p[2]=s
s=a.I()
p.$flags&2&&A.b(p)
if(3>=p.length)return A.a(p,3)
p[3]=s
s=a.I()
p.$flags&2&&A.b(p)
if(4>=p.length)return A.a(p,4)
p[4]=s
s=a.I()
p.$flags&2&&A.b(p)
if(5>=p.length)return A.a(p,5)
p[5]=s
s=a.I()
p.$flags&2&&A.b(p)
if(6>=p.length)return A.a(p,6)
p[6]=s
s=a.I()
p.$flags&2&&A.b(p)
if(7>=p.length)return A.a(p,7)
p[7]=s
o.b=!1
return new A.fs(o,b,r,q)},
cn(a,b){return B.a.j(a+B.a.P(1,b)-1,b)},
fs:function fs(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=null
_.w=_.r=_.f=0
_.x=null
_.Q=_.z=_.y=0
_.as=null
_.at=0
_.ax=c
_.ay=null
_.ch=d
_.CW=0
_.cx=null
_.cy=$
_.db=0
_.dx=null
_.fr=_.dy=0},
hH:function hH(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=null
_.w=_.r=_.f=0
_.x=null
_.Q=_.z=_.y=0
_.as=null
_.at=0
_.ax=c
_.ay=null
_.ch=d
_.CW=0
_.cx=null
_.cy=$
_.db=0
_.dx=null
_.fr=_.dy=0},
wv(d4,d5,d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=J.aj(12,t.W)
for(s=0;s<12;++s)d3[s]=new Uint32Array(256)
r=d3[0]
q=d3[1]
p=d3[2]
o=d3[3]
n=d3[4]
m=d3[5]
l=d3[6]
k=d3[7]
j=d3[8]
i=d3[9]
h=d3[10]
g=d3[11]
f=d4.length
if(0>=f)return A.a(d4,0)
e=d4[0]
for(d=r.$flags|0,c=q.$flags|0,b=p.$flags|0,a=o.$flags|0,a0=n.$flags|0,a1=m.$flags|0,a2=l.$flags|0,a3=k.$flags|0,a4=j.$flags|0,a5=i.$flags|0,a6=h.$flags|0,a7=g.$flags|0,a8=0;a8<d6;++a8){a9=a8*d5
for(b0=a8>0,b1=a9-d5,b2=0;b2<d5;++b2,e=b4){b3=a9+b2
if(!(b3>=0&&b3<f))return A.a(d4,b3)
b4=d4[b3]
b5=(16711935+((b4&4278255360)>>>0)-((e&4278255360)>>>0)&4278255360|4278255360+(b4&16711935)-(e&16711935)&16711935)>>>0
if(b5!==0)if(b0){b3=b1+b2
if(!(b3>=0&&b3<f))return A.a(d4,b3)
b3=b4===d4[b3]}else b3=!1
else b3=!0
if(b3)continue
b3=b4>>>24&255
b6=r[b3]
d&2&&A.b(r)
if(!(b3<256))return A.a(r,b3)
r[b3]=b6+1
b6=b4>>>16
b3=b6&255
b7=q[b3]
c&2&&A.b(q)
if(!(b3<256))return A.a(q,b3)
q[b3]=b7+1
b7=b4>>>8&255
b3=p[b7]
b&2&&A.b(p)
if(!(b7<256))return A.a(p,b7)
p[b7]=b3+1
b3=b4&255
b8=o[b3]
a&2&&A.b(o)
if(!(b3<256))return A.a(o,b3)
o[b3]=b8+1
b8=b5>>>24&255
b3=n[b8]
a0&2&&A.b(n)
if(!(b8<256))return A.a(n,b8)
n[b8]=b3+1
b3=b5>>>16
b8=b3&255
b9=m[b8]
a1&2&&A.b(m)
if(!(b8<256))return A.a(m,b8)
m[b8]=b9+1
b9=b5>>>8&255
b8=l[b9]
a2&2&&A.b(l)
if(!(b9<256))return A.a(l,b9)
l[b9]=b8+1
b8=b5&255
c0=k[b8]
a3&2&&A.b(k)
if(!(b8<256))return A.a(k,b8)
k[b8]=c0+1
b6=b6-b7&255
c0=j[b6]
a4&2&&A.b(j)
if(!(b6<256))return A.a(j,b6)
j[b6]=c0+1
b7=b4-b7&255
c0=i[b7]
a5&2&&A.b(i)
if(!(b7<256))return A.a(i,b7)
i[b7]=c0+1
b3=b3-b9&255
c0=h[b3]
a6&2&&A.b(h)
if(!(b3<256))return A.a(h,b3)
h[b3]=c0+1
b9=b5-b9&255
c0=g[b9]
a7&2&&A.b(g)
if(!(b9<256))return A.a(g,b9)
g[b9]=c0+1}}f=h[0]
a6&2&&A.b(h)
if(0>=256)return A.a(h,0)
h[0]=f+1
f=g[0]
a7&2&&A.b(g)
if(0>=256)return A.a(g,0)
g[0]=f+1
f=m[0]
a1&2&&A.b(m)
if(0>=256)return A.a(m,0)
m[0]=f+1
f=l[0]
a2&2&&A.b(l)
if(0>=256)return A.a(l,0)
l[0]=f+1
f=k[0]
a3&2&&A.b(k)
if(0>=256)return A.a(k,0)
k[0]=f+1
f=n[0]
a0&2&&A.b(n)
if(0>=256)return A.a(n,0)
n[0]=f+1
c1=new Float64Array(12)
for(c2=0;c2<12;++c2){f=A.vd(d3[c2])
if(!(c2<12))return A.a(c1,c2)
c1[c2]=f}f=c1[0]
d=c1[1]
c=c1[2]
c3=f+d+c+c1[3]
d=c1[4]
b=c1[5]
a=c1[6]
a0=c1[7]
c4=f+c1[8]+c+c1[9]
c=c1[10]
f=c1[11]
c5=A.q2(d5,d7)*A.q2(d6,d7)
c6=d+b+a+a0+c5*(Math.log(14)/0.6931471805599453)
a0=Math.log(24)
c7=c6<c3
c8=c7?c6:c3
c9=c4<c8
if(c9){c8=c4
c7=!1}if(d+c+a+f+c5*(a0/0.6931471805599453)<c8){c7=!0
c9=!0}if(c7&&c9){d0=g
d1=h}else if(c7){d0=k
d1=m}else if(c9){d0=i
d1=j}else{d0=o
d1=q}c2=1
for(;;){if(!(c2<256)){d2=!0
break}if(d1[c2]!==0||d0[c2]!==0){d2=!1
break}++c2}return new A.lg(c9,c7,c7&&!d2)},
q2(a,b){return B.a.j(a+B.a.P(1,b)-1,b)},
vd(a){var s,r,q,p,o,n,m,l,k
for(s=0,r=0,q=0,p=0,o=0;o<256;++o){n=a[o]
if(n!==0){s+=n;++r
p+=n*(Math.log(n)/0.6931471805599453)
if(n>q)q=n}}if(s===0)return 0
p=s*(Math.log(s)/0.6931471805599453)-p
m=r<5
if(m){if(r<=1)return 0
if(r===2)return(99*s+p)/100}if(m)l=r===3?0.95:0.7
else l=0.627
k=l*(2*s-q)+(1-l)*p
return p<k?k:p},
lg:function lg(a,b,c){this.a=a
this.b=b
this.c=c},
wH(b5,b6,b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
if(b5.length<b9||b6.length<b9||b7.length<b9||b8.length<b9)throw A.e(A.aM("computeMatches needs "+b9+" of every plane",null))
s=new Uint32Array(b9)
r=new Int32Array(b9)
q=new A.m4(b9,s,r)
q.jp(b5,b6,b7,b8,b9)
q.nb()
p=new Uint32Array(b9)
o=t.fT
o=A.rY(new A.fB(A.k([1,2,c0-1,c0,c0+1],t.t),t.gw.a(new A.mz(b9)),o),o.m("f.E"))
o=A.v(o,A.n(o).c)
B.c.eW(o)
n=new Int32Array(A.o(o))
m=n.length
if(m>5)throw A.e(A.kM("the near-neighbor walk has five slots, not "+m))
l=new Int32Array(5)
B.u.a6(l,0,5,b9)
for(k=0;k<m;++k){o=n[k]
if(!(k<5))return A.a(l,k)
l[k]=o}j=l[0]
i=l[1]
h=l[2]
g=l[3]
f=l[4]
e=b9-1
for(d=b9,c=0,b=0,a=0,a0=0,a1=0;e>0;){for(;d>e;d=a2){a2=d-1
if(!(a2<b9))return A.a(s,a2)
a3=s[a2]
if(a2>=j){o=a2-j
if(!(o>=0&&o<b9))return A.a(s,o)
o=a3===s[o]}else o=!1
if(o){if(c<4095)++c}else c=0
if(a2>=i){o=a2-i
if(!(o>=0&&o<b9))return A.a(s,o)
o=a3===s[o]}else o=!1
if(o){if(b<4095)++b}else b=0
if(a2>=h){o=a2-h
if(!(o>=0&&o<b9))return A.a(s,o)
o=a3===s[o]}else o=!1
if(o){if(a<4095)++a}else a=0
if(a2>=g){o=a2-g
if(!(o>=0&&o<b9))return A.a(s,o)
o=a3===s[o]}else o=!1
if(o){if(a0<4095)++a0}else a0=0
if(a2>=f){o=a2-f
if(!(o>=0&&o<b9))return A.a(s,o)
o=a3===s[o]}else o=!1
if(o){if(a1<4095)++a1}else a1=0}a4=b9-e
if(a4>4095)a4=4095
if(c>0){a5=j
a6=c}else{a6=0
a5=0}if(b>a6){a5=i
a6=b}if(a>a6){a5=h
a6=a}if(a0>a6){a5=g
a6=a0}if(a1>a6){a5=f
a6=a1}if(a6<a4){a7=a4<256?a4:256
if(!(e<b9))return A.a(r,e)
k=r[e]
a8=0
for(;;){if(!(k>=0&&a8<86))break;++a8
a9=e-k
if(a9>1048456)break
o=k+a6
if(!(o>=0&&o<b9))return A.a(s,o)
o=s[o]
b0=e+a6
if(!(b0>=0&&b0<b9))return A.a(s,b0)
if(o===s[b0]){b1=0
for(;;){if(b1<a4){o=e+b1
if(!(o<b9))return A.a(s,o)
o=s[o]
b0=k+b1
if(!(b0>=0&&b0<b9))return A.a(s,b0)
b0=o===s[b0]
o=b0}else o=!1
if(!o)break;++b1}if(b1>a6){if(b1>=a7){a5=a9
a6=b1
break}a5=a9
a6=b1}}if(!(k>=0&&k<b9))return A.a(r,k)
k=r[k]}}o=a5<<12
if(!(e<b9))return A.a(p,e)
p[e]=(o|a6)>>>0
b0=a5>0
b2=e
for(;;){if(!(b0&&a6<4095))break
b3=b2-1
b4=!0
if(b3>0)if(b3>=a5){b4=b3-a5
if(!(b4>=0&&b4<b9))return A.a(s,b4)
b4=s[b4]
if(!(b3>=0&&b3<b9))return A.a(s,b3)
b4=b4!==s[b3]}if(b4)break;++a6
if(!(b3>=0))return A.a(p,b3)
p[b3]=(o|a6)>>>0
b2=b3}e=b2-1}return new A.lo(p,n)},
xe(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a2.a,a0=a2.b,a1=a2.c
for(s=a0.length,r=0,q=0,p=0;p<a;){if(!(p>=0&&p<s))return A.a(a0,p)
o=a0[p];++r
if(o<=1){++q;++p}else p+=o}n=new Uint8Array(r)
m=new Int32Array(q)
l=r-q
k=new Int32Array(l)
j=new Int32Array(l)
i=new Int32Array(r)
for(h=a1.length,g=0,f=0,e=0,p=0;p<a;){if(!(p>=0&&p<s))return A.a(a0,p)
o=a0[p]
if(!(g<r))return A.a(i,g)
i[g]=p
if(o<=1){if(!(g<r))return A.a(n,g)
n[g]=1
d=f+1
if(!(f<q))return A.a(m,f)
m[f]=p;++p
f=d}else{if(!(e<l))return A.a(k,e)
k[e]=o
c=e+1
if(!(p<h))return A.a(a1,p)
b=a1[p]
if(!(e<l))return A.a(j,e)
j[e]=b
p+=o
e=c}++g}return new A.lh(n,m,k,j,i)},
u6(a,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i=new Float64Array(280),h=new Float64Array(256),g=new Float64Array(256),f=new Float64Array(256),e=new Float64Array(40),d=a.a,c=a.b,b=a.c
for(s=b.length,r=c.length,q=a1.length,p=a0.length,o=a2.length,n=a3.length,m=0;m<d;){if(!(m>=0&&m<r))return A.a(c,m)
l=c[m]
if(l<=1){if(!(m<q))return A.a(a1,m)
k=a1[m]
B.r.i(i,k,B.r.k(i,k)+1)
if(!(m<p))return A.a(a0,m)
k=a0[m]
B.r.i(h,k,B.r.k(h,k)+1)
if(!(m<o))return A.a(a2,m)
k=a2[m]
B.r.i(g,k,B.r.k(g,k)+1)
if(!(m<n))return A.a(a3,m)
k=a3[m]
B.r.i(f,k,B.r.k(f,k)+1);++m}else{k=A.iY(l)
if(!(k>=0&&k<280))return A.a(i,k)
j=i[k]
if(!(k<280))return A.a(i,k)
i[k]=j+1
if(!(m<s))return A.a(b,m)
j=A.j_(A.iV(a4,b[m]))
if(!(j>=0&&j<40))return A.a(e,j)
k=e[j]
if(!(j<40))return A.a(e,j)
e[j]=k+1
m+=l}}return new A.lk(A.iu(i),A.iu(h),A.iu(g),A.iu(f),A.iu(e))},
iu(a){var s,r,q,p,o,n,m,l
for(s=a.length,r=0,q=0;q<s;++q)r+=a[q]
if(r===0){p=new Float64Array(s)
B.r.a6(p,0,s,8)
return p}o=new Float64Array(s)
for(p=r+1,n=0;n<s;++n){m=a[n]
l=Math.log((m>0?m:1)/p)
if(!(n<s))return A.a(o,n)
o[n]=-(l/0.6931471805599453)}return o},
lh:function lh(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lm:function lm(a,b,c){this.a=a
this.b=b
this.c=c},
lo:function lo(a,b){this.a=a
this.b=b},
mz:function mz(a){this.a=a},
m4:function m4(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=$},
lk:function lk(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$},
ll:function ll(a){this.a=a},
is:function is(a,b){var _=this
_.a=0
_.b=!0
_.c=a
_.d=b
_.e=$},
it:function it(a){var _=this
_.a=a
_.d=_.c=_.b=0},
lj:function lj(a,b){this.a=a
this.b=b},
xg(a,b,c,d,e,f,g,h,i,j){var s,r,q,p,o,n,m,l
for(s=j.length,r=0,q=1/0,p=null,o=0;o<3;++o){n=B.e_[o]
m=new Int32Array(s)
if(n>0)A.wt(a,b,c,d,e,f,g,n,m)
else B.u.a6(m,0,s,-1)
l=A.vs(a,b,c,d,e,f,g,h,i,n,m)
if(l<q){p=m
q=l
r=n}}p.toString
B.u.dc(j,0,p)
return r},
wt(a,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=B.a.X(1,a6),e=new Uint32Array(f),d=new Uint8Array(f),c=new A.mu(a2,a,a0,a1),b=new A.mv(32-a6)
for(s=a3.length,r=a5.length,q=a4.length,p=0,o=0,n=0,m=0;m<s;++m)if(a3[m]!==0){if(!(p<q))return A.a(a4,p)
l=c.$1(a4[p])
k=b.$1(l)
if(k>>>0!==k||k>=f)return A.a(d,k)
if(d[k]!==0){if(k>>>0!==k||k>=f)return A.a(e,k)
j=e[k]===l}else j=!1
j=j?k:-1
a7.$flags&2&&A.b(a7)
if(!(p<a7.length))return A.a(a7,p)
a7[p]=j
if(k>>>0!==k||k>=f)return A.a(e,k)
e[k]=l
if(k>>>0!==k||k>=f)return A.a(d,k)
d[k]=1;++p;++n}else{i=o+1
if(!(o<r))return A.a(a5,o)
h=a5[o]
for(g=0;g<h;++g){l=c.$1(n+g)
k=b.$1(l)
if(k>>>0!==k||k>=f)return A.a(e,k)
e[k]=l
if(k>>>0!==k||k>=f)return A.a(d,k)
d[k]=1}n+=h
o=i}},
vs(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=280+(b3>0?B.a.X(1,b3):0),b=t.p,a=A.G(c,0,!1,b),a0=A.G(256,0,!1,b),a1=A.G(256,0,!1,b),a2=A.G(256,0,!1,b),a3=A.G(40,0,!1,b)
for(b=a8.length,s=b0.length,r=b1.length,q=a5.length,p=a4.length,o=a6.length,n=a7.length,m=b4.length,l=a9.length,k=0,j=0,i=0;i<b;++i)if(a8[i]!==0){if(!(k<m))return A.a(b4,k)
h=b4[k]
g=k+1
if(!(k<l))return A.a(a9,k)
f=a9[k]
if(h>=0){e=280+h
if(!(e<c))return A.a(a,e)
B.c.i(a,e,a[e]+1)}else{if(!(f>=0&&f<q))return A.a(a5,f)
e=a5[f]
B.c.i(a,e,B.c.k(a,e)+1)
if(!(f<p))return A.a(a4,f)
e=a4[f]
B.c.i(a0,e,B.c.k(a0,e)+1)
if(!(f<o))return A.a(a6,f)
e=a6[f]
B.c.i(a1,e,B.c.k(a1,e)+1)
if(!(f<n))return A.a(a7,f)
e=a7[f]
B.c.i(a2,e,B.c.k(a2,e)+1)}k=g}else{if(!(j<s))return A.a(b0,j)
e=A.iY(b0[j])
if(!(e>=0&&e<c))return A.a(a,e)
B.c.i(a,e,a[e]+1)
if(!(j<r))return A.a(b1,j)
e=A.j_(A.iV(b2,b1[j]))
if(!(e>=0&&e<40))return A.a(a3,e)
B.c.i(a3,e,a3[e]+1);++j}d=A.iS(a)+A.iS(a0)+A.iS(a1)+A.iS(a2)+A.iS(a3)
for(c=[a,a0,a1,a2,a3],b=c.length,i=0;i<b;++i)for(s=B.c.gK(c[i]);s.F();)if(s.gR()>0)d+=4
return d},
iS(a){var s,r,q,p,o
for(s=a.length,r=0,q=0;q<s;++q)r+=a[q]
if(r===0)return 0
for(p=0,q=0;q<s;++q){o=a[q]
if(o>0)p-=o*(Math.log(o/r)/0.6931471805599453)}return p},
mu:function mu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mv:function mv(a){this.a=a},
nU(a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
for(s=a2.length,r=a1.length,q=0,p=0,o=0;o<a3;++o){if(!(o<r))return A.a(a1,o)
n=a1[o]
n=n<128?n:n-256
if(!(o<s))return A.a(a2,o)
m=a2[o]
q+=n*(m<128?m:m-256)
p+=n*n}if(p===0)return 0
l=B.a.H(B.b.a4(32*q/p),-128,127)
a4.$flags&2&&A.b(a4)
if(0>=6)return A.a(a4,0)
a4[0]=0
a5.$flags&2&&A.b(a5)
if(0>=6)return A.a(a5,0)
a5[0]=0
for(k=l-2,j=l+2,i=1;k<=j;++k)if(k>=-128&&k<=127){h=k&255
h=h<128?h:h-256
if(!(i<6))return A.a(a5,i)
a5[i]=h
g=i+1
if(!(i<6))return A.a(a4,i)
a4[i]=k
i=g}B.u.a6(a6,0,i,0)
for(j=a6.$flags|0,o=0;o<a3;++o){if(!(o<r))return A.a(a1,o)
f=a1[o]
f=f<128?f:f-256
if(!(o<s))return A.a(a2,o)
k=a2[o]
for(e=0;e<i;++e){if(!(e<6))return A.a(a5,e)
d=k-B.a.j(a5[e]*f,5)&255
h=a6[e]
c=d<128?d:256-d
j&2&&A.b(a6)
if(!(e<6))return A.a(a6,e)
a6[e]=h+c}}b=a6[0]
for(a=0,e=1;e<i;++e){if(!(e<6))return A.a(a6,e)
a0=a6[e]
if(a0<b){a=a4[e]
b=a0}}return a&255},
xh(c1,c2,c3,c4,c5,c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=B.a.P(1,c6),a8=B.a.j(c4+a7-1,c6),a9=B.a.j(c5+a7-1,c6),b0=A.k([],t.l3),b1=new Uint32Array(512),b2=new Uint32Array(512),b3=a7*a7,b4=new Uint8Array(b3),b5=new Uint8Array(b3),b6=new Uint8Array(b3),b7=new Uint8Array(b3),b8=new Int32Array(6),b9=new Int32Array(6),c0=new Int32Array(6)
for(s=c2.length,r=c1.length,q=c3.length,p=0;p<a9;++p)for(o=p*a7,n=o+a7,m=0;m<a8;++m){l=m*a7
k=l+a7
k=k<c4?k:c4
j=n<c5?n:c5
for(i=o,h=0;i<j;++i){g=i*c4
for(f=l;f<k;++f){e=g+f
if(!(e>=0&&e<s))return A.a(c2,e)
B.d.i(b4,h,c2[e])
if(!(e<r))return A.a(c1,e)
B.d.i(b5,h,c1[e])
if(!(e<q))return A.a(c3,e)
B.d.i(b6,h,c3[e]);++h}}d=A.nU(b4,b5,h,b8,b9,c0)
c=A.nU(b4,b6,h,b8,b9,c0)
for(b=c-256,a=c<128,a0=0;a0<h;++a0){if(!(a0<b3))return A.a(b6,a0)
a1=b6[a0]
a2=b4[a0]
a3=a?c:b
a2=B.a.j(a3*(a2<128?a2:a2-256),5)
if(!(a0<b3))return A.a(b7,a0)
b7[a0]=a1-a2&255}a4=A.nU(b5,b7,h,b8,b9,c0)
B.c.C(b0,new A.ft(d,c,a4))
for(b=a4-256,a=a4<128,a1=d-256,a2=d<128,a0=0;a0<h;++a0){if(!(a0<b3))return A.a(b5,a0)
a3=b5[a0]
if(!(a3<512))return A.a(b1,a3)
a5=b1[a3]
if(!(a3<512))return A.a(b1,a3)
b1[a3]=a5+1
a5=256+b6[a0]
if(!(a5<512))return A.a(b1,a5)
a3=b1[a5]
if(!(a5<512))return A.a(b1,a5)
b1[a5]=a3+1
a3=b5[a0]
a5=b4[a0]
a6=a2?d:a1
a3=a3-B.a.j(a6*(a5<128?a5:a5-256),5)&255
a5=b2[a3]
if(!(a3<512))return A.a(b2,a3)
b2[a3]=a5+1
a5=b7[a0]
a3=b5[a0]
a6=a?a4:b
a3=256+(a5-B.a.j(a6*(a3<128?a3:a3-256),5)&255)
a5=b2[a3]
if(!(a3<512))return A.a(b2,a3)
b2[a3]=a5+1}}return A.mo(b1,256,0)+A.mo(b1,256,256)-A.mo(b2,256,0)-A.mo(b2,256,256)>a8*a9*24?b0:null},
mo(a,b,c){var s,r,q,p,o
for(s=0,r=0;r<b;++r){q=c+r
if(!(q<512))return A.a(a,q)
s+=a[q]}if(s===0)return 0
for(p=0,r=0;r<b;++r){q=c+r
if(!(q<512))return A.a(a,q)
o=a[q]
if(o>0)p-=o*(Math.log(o/s)/0.6931471805599453)}return p},
wx(a,b,c,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.a.j(a0+B.a.P(1,a2)-1,a2)
for(s=c.$flags|0,r=a.$flags|0,q=c.length,p=b.length,o=a3.length,n=a.length,m=0;m<a1;++m)for(l=m*a0,k=0;k<a0;++k){j=l+k
i=B.a.az(m,a2)*d+B.a.az(k,a2)
if(!(i<o))return A.a(a3,i)
h=a3[i]
if(!(j>=0&&j<n))return A.a(a,j)
g=a[j]
i=h.a
if(!(j<p))return A.a(b,j)
f=b[j]
i=i<128?i:i-256
i=B.b.j(i*(f<128?f:f-256),5)
r&2&&A.b(a)
a[j]=g-i&255
if(!(j<q))return A.a(c,j)
i=c[j]
f=h.b
e=b[j]
f=f<128?f:f-256
f=B.b.j(f*(e<128?e:e-256),5)
e=h.c
e=e<128?e:e-256
e=B.b.j(e*(g<128?g:g-256),5)
s&2&&A.b(c)
c[j]=i-f-e&255}},
ft:function ft(a,b,c){this.a=a
this.b=b
this.c=c},
u8(a,b){return B.a.aU(a+B.a.X(1,b)-1,b)},
u7(a,b){var s,r,q,p,o,n,m,l,k=b.a,j=b.b,i=b.c
for(s=j.$flags|0,r=a.a,q=r.length,p=i.$flags|0,o=0;o<k;){if(!(o>=0&&o<q))return A.a(r,o)
n=r[o]&4095
m=n>=3?n:1
s&2&&A.b(j)
if(!(o<j.length))return A.a(j,o)
j[o]=m
l=r[o]
p&2&&A.b(i)
if(!(o<i.length))return A.a(i,o)
i[o]=l>>>12
o+=m}},
ln:function ln(a){this.a=a},
m5:function m5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iF:function iF(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.z=_.y=_.x=_.w=_.r=$},
fv(a){var s=new Float64Array(5),r=new Int32Array(5),q=new Int32Array(5),p=A.G(5,$.qM(),!1,t.bW),o=new Int32Array(5),n=new Uint32Array(a),m=new Uint32Array(256),l=new Uint32Array(256),k=new Uint32Array(256)
return new A.fu(a,n,m,l,k,new Uint32Array(40),s,r,q,p,o)},
wG(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=a7.length
if(a6<2)return a5
s=t.cy
r=A.k([],s)
q=new Int32Array(a6)
for(p=0;p<a6;++p){o=a7[p]
if(o.gck()===0){q[p]=0
if(r.length===0){n=A.fv(o.a)
o.cY(n)
B.c.C(r,n)}continue}for(m=-1,l=1/0,k=0;j=r.length,k<j;++k){j=r[k].ip(o)
if(!(k<r.length))return A.a(r,k)
i=j-r[k].gck()-o.gck()
if(i<l){l=i
m=k}}if(m>=0)h=l>160&&j<16
else h=!0
if(h){q[p]=j
n=A.fv(o.a)
o.cY(n)
B.c.C(r,n)}else{q[p]=m
if(!(m>=0&&m<j))return A.a(r,m)
o.cY(r[m])}}if(r.length<2)return a5
g=B.c.gii(a7).a
f=r.length
e=J.aj(f,t.d)
for(d=0;d<f;++d)e[d]=A.fv(g)
for(p=0;p<a6;++p){o=a7[p]
if(o.gck()===0)q[p]=p>0?q[p-1]:0
else{for(c=0,l=1/0,k=0;k<r.length;++k){j=r[k].ip(o)
if(!(k<r.length))return A.a(r,k)
i=j-r[k].gck()
if(i<l){l=i
c=k}}q[p]=c}j=q[p]
if(!(j>=0&&j<f))return A.a(e,j)
o.cY(e[j])}j=r.length
b=new Uint32Array(j)
for(d=0;d<a6;++d){k=q[d]
if(!(k>=0&&k<j))return A.a(b,k)
b[k]=b[k]+1}a=new Int32Array(j)
a0=A.k([],s)
for(k=0;k<r.length;++k){s=a0.length
if(!(k<j))return A.a(a,k)
a[k]=s
if(!(k<j))return A.a(b,k)
if(b[k]>0){if(!(k<f))return A.a(e,k)
B.c.C(a0,e[k])}}if(a0.length<2)return a5
for(p=0;p<a6;++p){s=q[p]
if(!(s>=0&&s<j))return A.a(a,s)
q[p]=a[s]}B.c.cj(r)
B.c.cz(r,a0)
a1=A.fv(g)
for(d=0;d<a6;++d)a7[d].cY(a1)
for(s=r.length,a2=0,d=0;j=r.length,d<j;r.length===s||(0,A.I)(r),++d)a2+=r[d].gck()
a3=new Uint32Array(j)
for(d=0;d<a6;++d){k=q[d]
if(!(k>=0&&k<j))return A.a(a3,k)
a3[k]=a3[k]+1}for(a4=0,d=0;d<j;++d){n=a3[d]
if(n>0)a4-=n*(Math.log(n/a6)/0.6931471805599453)}a2+=a4+160
return a2<a1.gck()?new A.li(q,r.length,a2):a5},
mr:function mr(){},
fu:function fu(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=$
_.w=g
_.x=h
_.y=i
_.z=!1
_.Q=j
_.as=k},
li:function li(a,b,c){this.a=a
this.b=b
this.c=c},
iY(a){var s,r
if(a<=4)return 255+a
s=a-1
r=A.mq(s)
return 256+2*r+(B.a.aU(s,r-1)&1)},
qo(a){var s,r
if(a<=4)return B.cI
s=a-1
r=A.mq(s)-1
return new A.bt(r,s-B.a.X(2+(B.a.aU(s,r)&1),r))},
iV(a,b){var s,r=B.a.U(b,a),q=b-r*a
if(q<=8&&r<8){s=r*16+8-q
if(!(s>=0&&s<128))return A.a(B.aq,s)
return B.aq[s]+1}else if(q>a-8&&r<7){s=(r+1)*16+8+a-q
if(!(s>=0&&s<128))return A.a(B.aq,s)
return B.aq[s]+1}return b+120},
j_(a){var s,r=a-1
if(r<4)return r
s=A.mq(r)
return 2*s+(B.a.aU(r,s-1)&1)},
qr(a){var s,r=a-1
if(r<4)return B.cI
s=A.mq(r)-1
return new A.bt(s,r-B.a.X(2+(B.a.aU(r,s)&1),s))},
mq(a){var s
for(s=0;a>1;){a=B.a.j(a,1);++s}return s},
ee(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.p,a2=A.G(a6,0,!1,a1),a3=t.t,a4=A.k([],a3)
for(s=0;s<a6;++s){if(!(s<a5.length))return A.a(a5,s)
if(a5[s]>0)B.c.C(a4,s)}r=a4.length
if(r===0){B.c.i(a2,0,1)
return a2}if(r===1){if(0>=r)return A.a(a4,0)
B.c.i(a2,a4[0],1)
return a2}q=2*r
p=A.G(q,0,!1,a1)
o=A.G(q,-1,!1,a1)
n=A.G(q,-1,!1,a1)
for(m=1;;m*=2){for(s=0;l=a4.length,s<l;++s){a1=a4[s]
if(!(a1<a5.length))return A.a(a5,a1)
B.c.i(p,s,a5[a1])
if(!(s<q))return A.a(p,s)
if(p[s]<m)B.c.i(p,s,m)}a1=A.k(new Array(l),a3)
for(s=0;s<l;++s)a1[s]=s
B.c.eX(a1,new A.mx(p))
for(r=A.au(a1).c,k=a1.$flags|0;a1.length>1;l=h){j=B.c.iv(a1,0)
i=B.c.iv(a1,0)
h=l+1
if(!(j<q))return A.a(p,j)
g=p[j]
if(!(i<q))return A.a(p,i)
B.c.i(p,l,g+p[i])
B.c.i(o,l,j)
B.c.i(n,l,i)
g=a1.length
f=0
for(;;){if(f<g){e=a1[f]
if(!(e<q))return A.a(p,e)
e=p[e]
if(!(l<q))return A.a(p,l)
e=e<=p[l]}else e=!1
if(!e)break;++f}r.a(l)
k&1&&A.b(a1,"insert",2)
if(f>g)A.P(A.nF(f,null))
a1.splice(f,0,l)}d=A.k([a1[0]],a3)
c=A.k([0],a3)
for(b=0;a1=d.length,a1!==0;){if(0>=a1)return A.a(d,-1)
a=d.pop()
if(0>=c.length)return A.a(c,-1)
a0=c.pop()
if(!(a>=0&&a<q))return A.a(o,a)
a1=o[a]
if(a1===-1){if(!(a<a4.length))return A.a(a4,a)
B.c.i(a2,a4[a],a0)
if(a0>b)b=a0}else{B.c.C(d,a1)
if(!(a<q))return A.a(n,a)
B.c.C(d,n[a])
a1=a0+1
B.c.C(c,a1)
B.c.C(c,a1)}}if(b<=a7)break}return a2},
h0(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.k([],t.t)
for(s=c.length,r=0;r<b;++r){if(!(r<s))return A.a(c,r)
if(c[r]>0)B.c.C(e,r)}s=e.length
if(s<=2)s=s===0||B.c.geG(e)<=255
else s=!1
if(s){a.W(1,1)
s=e.length
if(s===0){a.W(0,1)
a.W(0,1)
a.W(0,1)
return}a.W(s-1,1)
if(0>=e.length)return A.a(e,0)
q=e[0]
if(q<=1){a.W(0,1)
a.W(q,1)}else{a.W(1,1)
a.W(q,8)}s=e.length
if(s===2){if(1>=s)return A.a(e,1)
a.W(e[1],8)}else B.c.i(c,q,0)
return}p=A.vg(c,b)
o=A.G(19,0,!1,t.p)
for(s=p.length,n=0;n<p.length;p.length===s||(0,A.I)(p),++n){m=p[n].a
if(!(m>=0&&m<19))return A.a(o,m)
B.c.i(o,m,o[m]+1)}l=A.ee(o,19,7)
k=A.ef(new Int32Array(A.o(l)),19)
s=l.length
r=18
for(;;){if(!(r>=4)){j=4
break}m=B.as[r]
if(!(m<s))return A.a(l,m)
if(l[m]!==0){j=r+1
break}--r}a.W(0,1)
a.W(j-4,4)
for(r=0;r<j;++r){m=B.as[r]
if(!(m<s))return A.a(l,m)
a.W(l[m],3)}a.W(0,1)
for(m=p.length,i=k.length,n=0;n<p.length;p.length===m||(0,A.I)(p),++n){h=p[n]
g=h.a
if(!(g>=0&&g<i))return A.a(k,g)
f=k[g]
if(!(g<s))return A.a(l,g)
a.W(f,l[g])
g=h.b
if(g>0)a.W(h.c,g)}s=e.length
if(s===1){if(0>=s)return A.a(e,0)
B.c.i(c,e[0],0)}},
vg(a,b){var s,r,q,p,o,n,m,l,k,j=A.k([],t.cF)
for(s=a.length,r=0;r<b;){if(!(r>=0&&r<s))return A.a(a,r)
q=a[r]
if(q===0){p=0
for(;;){o=r+p
if(o<b){if(!(o<s))return A.a(a,o)
n=a[o]===0}else n=!1
if(!n)break;++p}for(m=p;m>0;)if(m>=11){l=B.a.H(m,11,138)
B.c.C(j,new A.c3(18,7,l-11))
m-=l}else if(m>=3){l=B.a.H(m,3,10)
B.c.C(j,new A.c3(17,3,l-3))
m-=l}else{B.c.C(j,new A.c3(0,0,0));--m}r=o}else{B.c.C(j,new A.c3(q,0,0));++r
for(;;){if(r<b){if(!(r>=0&&r<s))return A.a(a,r)
n=a[r]===q}else n=!1
if(!n)break
p=0
for(;;){o=r+p
if(o<b){if(!(o>=0&&o<s))return A.a(a,o)
n=a[o]===q&&p<6}else n=!1
if(!n)break;++p}if(p>=3)B.c.C(j,new A.c3(16,2,p-3))
else for(k=0;k<p;++k)B.c.C(j,new A.c3(q,0,0))
r=o}}}return j},
ef(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=t.p,g=A.G(b,0,!1,h)
for(s=a.length,r=0,q=0;q<b;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if(p>r)r=p}if(r===0)return g
o=r+1
n=A.G(o,0,!1,h)
for(q=0;q<b;++q){if(!(q<s))return A.a(a,q)
m=a[q]
if(m>0){if(!(m<o))return A.a(n,m)
B.c.i(n,m,n[m]+1)}}B.c.i(n,0,0)
l=A.G(o,0,!1,h)
for(k=0,j=1;j<=r;++j){h=j-1
if(!(h<o))return A.a(n,h)
k=k+n[h]<<1>>>0
B.c.i(l,j,k)}for(q=0;q<b;++q){if(!(q<s))return A.a(a,q)
i=a[q]
if(i>0){if(!(i<o))return A.a(l,i)
B.c.i(g,q,A.wd(l[i],i))
B.c.i(l,i,l[i]+1)}}return g},
wd(a,b){var s,r
for(s=0,r=0;r<b;++r){s=(s<<1|a&1)>>>0
a=a>>>1}return s},
mx:function mx(a){this.a=a},
c3:function c3(a,b,c){this.a=a
this.b=b
this.c=c},
c_(a,b){return((a^b)>>>1&2139062143)+((a&b)>>>0)},
df(a){if(a<0)return 0
if(a>255)return 255
return a},
lp(a,b,c){return Math.abs(b-c)-Math.abs(a-c)},
u9(a,b,c){return 4278190080},
ua(a,b,c){return a},
uf(a,b,c){if(!(c>=0&&c<b.length))return A.a(b,c)
return b[c]},
ug(a,b,c){var s=c+1
if(!(s>=0&&s<b.length))return A.a(b,s)
return b[s]},
uh(a,b,c){var s=c-1
if(!(s>=0&&s<b.length))return A.a(b,s)
return b[s]},
ui(a,b,c){var s,r,q=b.length
if(!(c>=0&&c<q))return A.a(b,c)
s=b[c]
r=c+1
if(!(r<q))return A.a(b,r)
return A.c_(A.c_(a,b[r]),s)},
uj(a,b,c){var s=c-1
if(!(s>=0&&s<b.length))return A.a(b,s)
return A.c_(a,b[s])},
uk(a,b,c){if(!(c>=0&&c<b.length))return A.a(b,c)
return A.c_(a,b[c])},
ul(a,b,c){var s=c-1,r=b.length
if(!(s>=0&&s<r))return A.a(b,s)
s=b[s]
if(!(c>=0&&c<r))return A.a(b,c)
return A.c_(s,b[c])},
um(a,b,c){var s,r,q=b.length
if(!(c>=0&&c<q))return A.a(b,c)
s=b[c]
r=c+1
if(!(r<q))return A.a(b,r)
return A.c_(s,b[r])},
ub(a,b,c){var s,r,q=c-1,p=b.length
if(!(q>=0&&q<p))return A.a(b,q)
q=b[q]
if(!(c>=0&&c<p))return A.a(b,c)
s=b[c]
r=c+1
if(!(r<p))return A.a(b,r)
r=b[r]
return A.c_(A.c_(a,q),A.c_(s,r))},
uc(a,b,c){var s,r,q=b.length
if(!(c>=0&&c<q))return A.a(b,c)
s=b[c]
r=c-1
if(!(r>=0&&r<q))return A.a(b,r)
r=b[r]
return A.lp(s>>>24,a>>>24,r>>>24)+A.lp(s>>>16&255,a>>>16&255,r>>>16&255)+A.lp(s>>>8&255,a>>>8&255,r>>>8&255)+A.lp(s&255,a&255,r&255)<=0?s:a},
ud(a,b,c){var s,r,q=b.length
if(!(c>=0&&c<q))return A.a(b,c)
s=b[c]
r=c-1
if(!(r>=0&&r<q))return A.a(b,r)
r=b[r]
return(A.df((a>>>24)+(s>>>24)-(r>>>24))<<24|A.df((a>>>16&255)+(s>>>16&255)-(r>>>16&255))<<16|A.df((a>>>8&255)+(s>>>8&255)-(r>>>8&255))<<8|A.df((a&255)+(s&255)-(r&255)))>>>0},
ue(a,b,c){var s,r,q,p,o,n=b.length
if(!(c>=0&&c<n))return A.a(b,c)
s=b[c]
r=c-1
if(!(r>=0&&r<n))return A.a(b,r)
r=b[r]
q=A.c_(a,s)
s=q>>>24
n=q>>>16&255
p=q>>>8&255
o=q>>>0&255
return(A.df(s+B.a.V(s-(r>>>24),2))<<24|A.df(n+B.a.V(n-(r>>>16&255),2))<<16|A.df(p+B.a.V(p-(r>>>8&255),2))<<8|A.df(o+B.a.V(o-(r&255),2)))>>>0},
de:function de(a,b){this.a=a
this.b=b},
iv:function iv(a){var _=this
_.a=a
_.c=_.b=0
_.d=null
_.e=0},
lt:function lt(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
oe(a){var s,r=a.length,q=new Uint8Array(r)
for(s=0;s<r;++s){if(!(s<r))return A.a(q,s)
q[s]=a.charCodeAt(s)}return q},
ww(a,b,c,d,e,f,g,h){var s,r,q=A.a_(!1,8192)
A.ec(q,g>>>1)
A.ec(q,h>>>1)
A.ec(q,f-1)
A.ec(q,e-1)
A.ec(q,B.a.H(c,0,16777215))
q.t(3)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.I)(d),++r)d[r].iI(q)
return J.D(B.d.gu(q.c),0,q.a)},
q7(a){var s,r,q,p,o,n
for(s=a.length,r=4,q=0;q<s;++q){p=a[q].b.length
o=(p&1)===1?1:0
r+=8+p+o}n=A.a_(!1,8192)
n.a5(A.oe("RIFF"))
n.M(r)
n.a5(A.oe("WEBP"))
for(s=a.length,q=0;q<a.length;a.length===s||(0,A.I)(a),++q)a[q].iI(n)
return J.D(B.d.gu(n.c),0,n.a)},
ec(a,b){a.t(b&255)
a.t(B.a.j(b,8)&255)
a.t(B.a.j(b,16)&255)},
c0:function c0(a,b){this.a=a
this.b=b},
fz:function fz(){},
hI:function hI(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.r=_.f=$
_.w=1
_.y=_.x=$},
rJ(){var s,r=J.aj(5,t.lJ)
for(s=0;s<5;++s)r[s]=new A.cM(new Int32Array(0),0)
return new A.eB(r)},
hn:function hn(){this.b=this.a=0},
cM:function cM(a,b){this.a=a
this.b=b},
eB:function eB(a){var _=this
_.a=a
_.b=!1
_.c=0
_.e=_.d=!1
_.f=$},
eC:function eC(){var _=this
_.b=_.a=null
_.e=_.d=0},
ho:function ho(a){this.a=a
this.b=null},
e1:function e1(a,b){this.a=a
this.b=b},
c1:function c1(a,b){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=a
_.r=null
_.w=""
_.y=0
_.z=b
_.as=0
_.at=null
_.ch=_.ay=0},
eK:function eK(a,b){var _=this
_.b=_.a=0
_.c=null
_.e=_.d=!1
_.f=a
_.r=null
_.w=""
_.y=0
_.z=b
_.as=0
_.at=null
_.ch=_.ay=0},
lu:function lu(a){this.a=null
this.b=a
this.c=null},
ly:function ly(a,b){this.a=a
this.b=b},
lw:function lw(a,b){this.a=a
this.b=b},
lx:function lx(a,b,c){this.a=a
this.b=b
this.c=c},
lv:function lv(a,b){this.a=a
this.b=b},
up(a){var s,r,q,p,o,n,m,l,k,j=null,i=t.g,h=0
for(;;){s=a.x
if(s===$){s=a.x=A.k([],i)
r=s}else r=s
if(!(h<s.length))break
if(!(h<r.length))return A.a(r,h)
q=r[h]
p=q.a
o=p==null
n=o?j:p.a
if(n==null)n=0
m=a.a
l=m==null
k=l?j:m.a
if(n<=(k==null?0:k)){p=o?j:p.b
if(p==null)p=0
o=l?j:m.b
p=p>(o==null?0:o)}else p=!0
if(p)throw A.e(A.j("WebP animation frames must fit the "+a.gJ()+"x"+a.gE()+" canvas, but frame "+h+" is "+q.gJ()+"x"+q.gE()+"."));++h}},
lA(a,b){var s
if(a==null)return 0
s=b.$1(a)
return B.a.H(B.b.a4(s),0,255)},
us(a){var s=a.c
if(s==null)return null
return s.b===B.R?s.c:A.nc(s).i9()},
ur(a){var s,r,q,p,o,n
for(s=a.ga8(),r=s.length,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
if(!(p.ga_()===2||p.ga_()===4))continue
for(o=p.a,o=o.gK(o);o.F();){n=o.gR()
if(n.gv()!==n.gD())return!0}}return!1},
uq(a){var s
if(a.gb0().gd4(0))return null
s=A.a_(!1,8192)
a.gb0().b1(s)
return J.D(B.d.gu(s.c),0,s.a)},
lz:function lz(){},
lB:function lB(){},
lC:function lC(){},
lD:function lD(){},
lE:function lE(){},
h_(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=b.gO()
if(h==null||h===a)return b.gY()
s=B.b.h(b.gY())
r=h.gD()
q=h.aa(s)/r
p=h.b>=3
o=p?h.aR(s)/r:q
n=p?h.aQ(s)/r:q
p=h.aK(s)
m=new A.mS(a,a.gD(),q,a.b,o,n,p/r)
p=a.a
if(s<p&&J.ca(m.$1(s),0))return s
for(l=0,k=1/0,j=0;j<p;++j){i=m.$1(j)
if(i<k){if(i===0){l=j
break}k=i
l=j}}return l},
mS:function mS(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
nc(a){return new A.bM(a.a,a.b,B.d.iW(a.c,0))},
hp:function hp(a,b){this.a=a
this.b=b},
bM:function bM(a,b,c){this.a=a
this.b=b
this.c=c},
R(a,b,c,d,e,f,g,h,i,j,k,l,m){var s,r=null,q=new A.a3(r,r,r,r,a,h,e,d,0)
B.c.C(q.ga8(),q)
if(l<0||f<0)A.P(A.aM("Invalid image dimensions "+l+"x"+f,r))
q.c=g
if(b!=null)q.e=A.ds(b)
s=!1
if(j==null)if(m)s=q.gL()===B.A||q.gL()===B.B||q.gL()===B.w||q.gL()===B.e||q.gL()===B.m
q.fu(l,f,c,i,s?q.k_(c,k,i):j)
return q},
ht(a,b,c,d){var s,r,q,p,o=null,n=a.e
n=n==null?o:A.ds(n)
s=a.c
s=s==null?o:A.nc(s)
r=a.w
q=a.r
p=a.f
p=p==null?o:new A.b5(new Uint8Array(A.o(p.a)))
r=new A.a3(o,s,o,n,p,q,r,a.y,a.z)
r.jf(a,b,c,d)
return r},
aP(a,b,c){var s,r,q,p,o,n=null,m=a.a
m=m==null?n:m.aI(c)
s=a.e
s=s==null?n:A.ds(s)
r=a.c
r=r==null?n:A.nc(r)
q=a.w
p=a.r
o=a.f
o=o==null?n:new A.b5(new Uint8Array(A.o(o.a)))
q=new A.a3(m,r,n,s,o,p,q,a.y,a.z)
q.je(a,b,c)
return q},
p_(a){var s,r,q,p,o,n,m=a.a
m=m==null?null:m.T()
s=a.e
r=a.c
q=a.d
p=a.w
o=a.r
n=a.f
n=n==null?null:new A.b5(new Uint8Array(A.o(n.a)))
p=new A.a3(m,r,q,s,n,o,p,a.y,a.z)
B.c.C(p.ga8(),p)
return p},
nd(a,b,c){var s,r,q,p,o
for(s=1/0,r=-1/0,q=0;q<16;++q)if((c&B.a.P(1,q))>>>0!==0){p=b[q]
if(p<s)s=p
if(p>r)r=p}if(a<s)o=s
else o=a>r?r:a
return o},
p0(a,b,c){var s,r=a.aS(0,0)
for(s=b.a,s=s.gK(s);s.F();){A.aJ(r,c,null,null,s.gR())
r.F()}},
rO(a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=a6.a,a4=a7.a,a5=a3==null?a2:a3.gO()
if(!(a3 instanceof A.bB)||!(a4 instanceof A.bB)||a5==null||a5.a===0)return!1
s=a5.a
s=s<256?s:256
r=A.R(a2,a2,B.e,0,B.j,1,a2,0,3,a5,B.e,s,!1)
q=r.a
q.toString
p=t.nu
o=p.a(q).d
for(q=o.$flags|0,n=0;n<s;++n){q&2&&A.b(o)
if(!(n<o.length))return A.a(o,n)
o[n]=n}m=a4.c
l=A.R(a2,a2,B.e,0,B.j,1,a2,0,m,a2,B.e,s,!1)
A.p0(r,l,a8)
q=l.a
q.toString
k=p.a(q).d
j=a3.d
i=a4.d
h=a3.a*a3.b
if(m===4){for(q=k.length,p=i.$flags|0,g=j.length,n=0,f=0;n<h;++n,f+=4){if(!(n<g))return A.a(j,n)
e=j[n]
if(e>=s)return!1
d=e*4
if(!(d<q))return A.a(k,d)
c=k[d]
p&2&&A.b(i)
b=i.length
if(!(f<b))return A.a(i,f)
i[f]=c
c=f+1
a=d+1
if(!(a<q))return A.a(k,a)
a=k[a]
if(!(c<b))return A.a(i,c)
i[c]=a
a=f+2
c=d+2
if(!(c<q))return A.a(k,c)
c=k[c]
if(!(a<b))return A.a(i,a)
i[a]=c
c=f+3
a=d+3
if(!(a<q))return A.a(k,a)
a=k[a]
if(!(c<b))return A.a(i,c)
i[c]=a}return!0}for(q=k.length,p=i.$flags|0,g=j.length,n=0,f=0;n<h;++n){if(!(n<g))return A.a(j,n)
e=j[n]
if(e>=s)return!1
d=e*m
for(a0=0;a0<m;++a0,f=a1){a1=f+1
c=d+a0
if(!(c>=0&&c<q))return A.a(k,c)
c=k[c]
p&2&&A.b(i)
if(!(f>=0&&f<i.length))return A.a(i,f)
i[f]=c}}return!0},
hm:function hm(a,b){this.a=a
this.b=b},
a3:function a3(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=null
_.c=b
_.d=c
_.e=d
_.f=e
_.r=f
_.w=g
_.x=$
_.y=h
_.z=i},
jO:function jO(a,b){this.a=a
this.b=b},
jN:function jN(){},
aq:function aq(){},
rL(a,b,c){return new A.dx(new Uint16Array(a*b*c),a,b,c)},
dx:function dx(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
rM(a,b,c){return new A.cg(new Float32Array(a*b*c),a,b,c)},
cg:function cg(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eD:function eD(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eE:function eE(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eF:function eF(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eG:function eG(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
dy:function dy(a,b,c,d,e,f){var _=this
_.d=a
_.e=b
_.f=c
_.r=null
_.a=d
_.b=e
_.c=f},
bQ:function bQ(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
dz:function dz(a,b,c,d,e,f){var _=this
_.d=a
_.e=b
_.f=c
_.r=null
_.a=d
_.b=e
_.c=f},
rN(a,b,c){return new A.dA(new Uint32Array(a*b*c),a,b,c)},
dA:function dA(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
dB:function dB(a,b,c,d,e,f){var _=this
_.d=a
_.e=b
_.f=c
_.r=null
_.a=d
_.b=e
_.c=f},
bB:function bB(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
eL:function eL(a,b){this.a=a
this.b=b},
b8:function b8(){},
f3:function f3(a,b,c){this.c=a
this.a=b
this.b=c},
f4:function f4(a,b,c){this.c=a
this.a=b
this.b=c},
f5:function f5(a,b,c){this.c=a
this.a=b
this.b=c},
f6:function f6(a,b,c){this.c=a
this.a=b
this.b=c},
f7:function f7(a,b,c){this.c=a
this.a=b
this.b=c},
f8:function f8(a,b,c){this.c=a
this.a=b
this.b=c},
f9:function f9(a,b,c){this.c=a
this.a=b
this.b=c},
dO:function dO(a,b,c){this.c=a
this.a=b
this.b=c},
pb(a){return new A.aY(new Uint8Array(A.o(a.c)),a.a,a.b)},
aY:function aY(a,b,c){this.c=a
this.a=b
this.b=c},
no(a){return new A.d_(-1,0,-a.c,a)},
d_:function d_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
np(a){return new A.d0(-1,0,-a.c,a)},
d0:function d0(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nq(a){return new A.d1(-1,0,-a.c,a)},
d1:function d1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nr(a){return new A.d2(-1,0,-a.c,a)},
d2:function d2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ns(a){return new A.d3(-1,0,-a.c,a)},
d3:function d3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nt(a){return new A.d4(-1,0,-a.c,a)},
d4:function d4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bo(a,b,c,d,e){a.ae(b-1,c)
return new A.hY(a,b,b+d-1,c+e-1)},
hY:function hY(a,b,c,d){var _=this
_.a=a
_.b=b
_.d=c
_.e=d},
fa(a){return new A.d5(-1,0,0,-1,0,a)},
d5:function d5(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
nu(a){return new A.d6(-1,0,-a.c,a)},
d6:function d6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fb(a){return new A.d7(-1,0,0,-2,0,a)},
d7:function d7(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
nv(a){return new A.d8(-1,0,-a.c,a)},
d8:function d8(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fc(a){return new A.d9(-1,0,0,-(a.c<<2>>>0),a)},
d9:function d9(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ki(a){return new A.da(-1,0,-a.c,a)},
da:function da(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
F:function F(){},
q8(a,b){var s
if(b===B.C)s=A.bf(a)>0
else s=a.gL()===B.e&&!a.gag()
return s},
ob(a,b){return b>=5&&b<=8?a.gE():a.gJ()},
oa(a,b){return b>=5&&b<=8?a.gJ():a.gE()},
xf(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q
if(!A.q8(a,c))return!1
s=A.pa(a,l)
r=b.Z()
q=b.a.gau()
if(c===B.C){if(A.bf(b)!==s.b)return!1
A.w9(s,r,q,d,e,f,g,j,k)
return!0}if(b.gL()!==B.e||b.a.c!==a.a.c)return!1
switch(c.a){case 1:A.w7(s,r,q,d,e,f,g,h,i)
return!0
case 3:A.w4(s,r,q,d,e,f,g,h,i)
return!0
case 2:A.w6(s,r,q,d,e,f,g,h,i)
return!0
case 0:case 4:return!1}},
pa(a,b){var s=new A.kh(a.Z(),A.bf(a),A.ob(a,b),A.oa(a,b))
s.jj(a,b)
return s},
w9(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a.b,d=a.a,c=new Int32Array(a3)
for(s=a5.length,r=a.f,q=0;q<a3;++q){if(!(q<s))return A.a(a5,q)
p=a5[q]
r===$&&A.c("colStep")
if(!(q<a3))return A.a(c,q)
c[q]=p*r}for(s=d.length,r=b.$flags|0,p=a6.length,o=a.e,n=a.r,m=a1*e,l=0;l<a4;++l){if(!(l<p))return A.a(a6,l)
k=a6[l]
o===$&&A.c("base")
n===$&&A.c("rowStep")
j=o+k*n
i=(a2+l)*a0+m
for(q=0;q<a3;++q){h=j+c[q]
for(g=0;g<e;++g,i=f){f=i+1
k=h+g
if(!(k>=0&&k<s))return A.a(d,k)
k=d[k]
r&2&&A.b(b)
if(!(i>=0&&i<b.length))return A.a(b,i)
b[i]=k}}}},
w7(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h=a.b,g=a.c-1,f=a.d-1,e=new Int32Array(a3),d=new Int32Array(a3),c=new Float64Array(a3)
for(s=0;s<a3;++s){r=s*a5
q=B.b.h(r)
if(!(s<a3))return A.a(c,s)
c[s]=r-q
p=a.f
p===$&&A.c("colStep")
if(!(s<a3))return A.a(e,s)
e[s]=q*p
o=B.a.H(q+1,0,g)
if(!(s<a3))return A.a(d,s)
d[s]=o*p}for(p=a.a,o=a1*h,n=0;n<a4;++n){m=n*a6
l=B.b.h(m)
k=B.a.H(l+1,0,f)
j=a.e
j===$&&A.c("base")
i=a.r
i===$&&A.c("rowStep")
A.vV(p,j+l*i,j+k*i,b,(a2+n)*a0+o,h,a3,e,d,c,m-l)}},
vV(a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
for(s=a.length,r=(a4&1)===0,q=a6.length,p=a7.length,o=a8.length,n=0;n<a5;++n){if(!(n<q))return A.a(a6,n)
m=a6[n]
l=a0+m
if(!(n<p))return A.a(a7,n)
k=a7[n]
j=a0+k
i=a1+m
h=a1+k
if(!(n<o))return A.a(a8,n)
g=a8[n]
if(r){A.wC(a,l,j,i,h,g,a9,a2,a3,a4)
a3+=a4
continue}for(f=0;f<a4;++f,a3=b){m=l+f
if(!(m>=0&&m<s))return A.a(a,m)
e=a[m]
d=B.d.k(a,j+f)
m=i+f
if(!(m>=0&&m<s))return A.a(a,m)
c=a[m]
b=a3+1
m=B.b.h(e+g*(d-e+a9*(e+B.d.k(a,h+f)-c-d))+a9*(c-e))
a2.$flags&2&&A.b(a2)
if(!(a3>=0&&a3<a2.length))return A.a(a2,a3)
a2[a3]=m}}},
mn(a,b,c,d,e,f){return B.b.h(a+e*(b-a+f*(a+d-c-b))+f*(c-a))},
wC(a,b,c,d,e,f,g,h,a0,a1){var s,r,q,p,o,n,m,l,k=a1-1,j=b+k,i=a.length
if(!(j>=0&&j<i))return A.a(a,j)
s=a[j]
j=c+k
if(!(j>=0&&j<i))return A.a(a,j)
r=a[j]
j=d+k
if(!(j>=0&&j<i))return A.a(a,j)
q=a[j]
j=e+k
if(!(j>=0&&j<i))return A.a(a,j)
if((s^r|s^q|s^a[j])!==0){A.ve(a,b,c,d,e,f,g,h,a0,a1)
return}if(!(b>=0&&b<i))return A.a(a,b)
j=a[b]
if(!(c>=0&&c<i))return A.a(a,c)
p=a[c]
if(!(d>=0&&d<i))return A.a(a,d)
o=a[d]
if(!(e>=0&&e<i))return A.a(a,e)
o=A.mn(j,p,o,a[e],f,g)
h.$flags&2&&A.b(h)
p=h.length
if(!(a0>=0&&a0<p))return A.a(h,a0)
h[a0]=o
if(a1===4){j=a0+1
o=b+1
if(!(o<i))return A.a(a,o)
o=a[o]
n=c+1
if(!(n<i))return A.a(a,n)
n=a[n]
m=d+1
if(!(m<i))return A.a(a,m)
m=a[m]
l=e+1
if(!(l<i))return A.a(a,l)
l=A.mn(o,n,m,a[l],f,g)
if(!(j<p))return A.a(h,j)
h[j]=l
l=a0+2
j=b+2
if(!(j<i))return A.a(a,j)
j=a[j]
m=c+2
if(!(m<i))return A.a(a,m)
m=a[m]
n=d+2
if(!(n<i))return A.a(a,n)
n=a[n]
o=e+2
if(!(o<i))return A.a(a,o)
o=A.mn(j,m,n,a[o],f,g)
if(!(l<p))return A.a(h,l)
h[l]=o}j=a0+k
if(!(j>=0&&j<p))return A.a(h,j)
h[j]=s},
ve(a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=b2-1,a1=a4+a0,a2=a3.length
if(!(a1>=0&&a1<a2))return A.a(a3,a1)
s=a3[a1]
a1=a5+a0
if(!(a1>=0&&a1<a2))return A.a(a3,a1)
r=a3[a1]
a1=a6+a0
if(!(a1>=0&&a1<a2))return A.a(a3,a1)
q=a3[a1]
a1=a7+a0
if(!(a1>=0&&a1<a2))return A.a(a3,a1)
p=a3[a1]
o=s+a8*(r-s+a9*(s+p-q-r))+a9*(q-s)
if(o<=0)for(n=0;n<a0;++n){a1=b1+n
m=a4+n
if(!(m>=0&&m<a2))return A.a(a3,m)
m=a3[m]
l=a5+n
if(!(l>=0&&l<a2))return A.a(a3,l)
l=a3[l]
k=a6+n
if(!(k>=0&&k<a2))return A.a(a3,k)
k=a3[k]
j=a7+n
if(!(j>=0&&j<a2))return A.a(a3,j)
j=A.mn(m,l,k,a3[j],a8,a9)
b0.$flags&2&&A.b(b0)
if(!(a1>=0&&a1<b0.length))return A.a(b0,a1)
b0[a1]=j}else{i=a8*a9
h=(1-a8-a9+i)*s
g=(a8-i)*r
f=(a9-i)*q
e=i*p
if(g>h){d=g
c=a5}else{d=h
c=a4}if(f>d){d=f
c=a6}if(e>d)c=a7
for(a1=b0.$flags|0,n=0;n<a0;++n){m=c+n
if(!(m>=0&&m<a2))return A.a(a3,m)
b=a3[m]
m=a4+n
if(!(m>=0&&m<a2))return A.a(a3,m)
m=a3[m]
l=a5+n
if(!(l>=0&&l<a2))return A.a(a3,l)
l=a3[l]
k=a6+n
if(!(k>=0&&k<a2))return A.a(a3,k)
k=a3[k]
j=a7+n
if(!(j>=0&&j<a2))return A.a(a3,j)
a=b1+n
j=B.b.h(b+(h*(m-b)+g*(l-b)+f*(k-b)+e*(a3[j]-b))/o)
a1&2&&A.b(b0)
if(!(a>=0&&a<b0.length))return A.a(b0,a)
b0[a]=j}}a1=b1+a0
a2=B.b.h(o)
b0.$flags&2&&A.b(b0)
if(!(a1>=0&&a1<b0.length))return A.a(b0,a1)
b0[a1]=a2},
w4(a5,a6,a7,a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a5.b,a3=new Int32Array(b0),a4=new Int32Array(b0)
for(s=0;s<b0;s=q){r=B.b.h(s*b2)
q=s+1
p=B.b.h(q*b2)
if(p===r)++p
if(!(s<b0))return A.a(a3,s)
a3[s]=r
if(!(s<b0))return A.a(a4,s)
a4[s]=p}if((a2&1)===0){A.w5(a5,a6,a7,a8,a9,b0,b1,b3,a3,a4)
return}o=new Int32Array(a2)
for(n=a5.a,m=a8*a2,l=0;l<b1;l=j){k=B.b.h(l*b3)
j=l+1
i=B.b.h(j*b3)
if(i===k)++i
h=(a9+l)*a7+m
for(g=i-k,s=0;s<b0;++s){r=a3[s]
p=a4[s]
for(f=0;f<a2;++f){if(!(f<a2))return A.a(o,f)
o[f]=0}for(e=p-r,d=k;d<i;++d){c=a5.e
c===$&&A.c("base")
b=a5.r
b===$&&A.c("rowStep")
a=a5.f
a===$&&A.c("colStep")
A.wp(n,c+d*b+r*a,e,a,a2,o)}a0=g*e
for(e=a6.$flags|0,f=0;f<a2;++f,h=a1){a1=h+1
c=B.a.U(o[f],a0)
e&2&&A.b(a6)
if(!(h>=0&&h<a6.length))return A.a(a6,h)
a6[h]=c}}}},
w5(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a5.a,a4=a5.f
a4===$&&A.c("colStep")
s=a5.b
r=a5.r
r===$&&A.c("rowStep")
q=s===4
p=new A.j4()
for(o=b4.length,n=b3.length,m=a8*s,l=a6.$flags|0,k=0;k<b1;k=i){j=B.b.h(k*b2)
i=k+1
h=B.b.h(i*b2)
if(h===j)++h
g=(a9+k)*a7+m
for(f=h-j,e=j*r,d=0;d<b0;++d,g=a1){if(!(d<o))return A.a(b4,d)
c=b4[d]
if(!(d<n))return A.a(b3,d)
b=b3[d]
a=c-b
c=a5.e
c===$&&A.c("base")
a0=f*a
p.iZ(a3,c+e+b*a4,a4,r,a,f,s)
a1=g+1
if(p.w){c=p.e
b=p.d
c=B.a.U(c,b)
l&2&&A.b(a6)
a2=a6.length
if(!(g>=0&&g<a2))return A.a(a6,g)
a6[g]=c
if(q){g=a1+1
c=B.a.U(p.f,b)
if(!(a1>=0&&a1<a2))return A.a(a6,a1)
a6[a1]=c
a1=g+1
b=B.a.U(p.r,b)
if(!(g>=0&&g<a2))return A.a(a6,g)
a6[g]=b
g=a1}else g=a1
c=a2}else{c=B.a.U(p.a,a0)
l&2&&A.b(a6)
b=a6.length
if(!(g>=0&&g<b))return A.a(a6,g)
a6[g]=c
if(q){g=a1+1
c=B.a.U(p.b,a0)
if(!(a1>=0&&a1<b))return A.a(a6,a1)
a6[a1]=c
a1=g+1
c=B.a.U(p.c,a0)
if(!(g>=0&&g<b))return A.a(a6,g)
a6[g]=c
g=a1}else g=a1
c=b}a1=g+1
b=B.a.U(p.d,a0)
l&2&&A.b(a6)
if(!(g>=0&&g<c))return A.a(a6,g)
a6[g]=b}}},
wp(a,b,c,d,e,f){var s,r,q,p,o,n,m
for(s=f.length,r=a.length,q=f.$flags|0,p=0;p<c;++p,b+=d)for(o=0;o<e;++o){if(!(o<s))return A.a(f,o)
n=f[o]
m=b+o
if(!(m>=0&&m<r))return A.a(a,m)
m=a[m]
q&2&&A.b(f)
f[o]=n+m}},
w6(d2,d3,d4,d5,d6,d7,d8,d9,e0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6=d2.b,c7=d2.a,c8=d7*4,c9=new Int32Array(c8),d0=new Uint8Array(c8),d1=new Float64Array(d7)
for(s=d2.f,r=d2.c,q=0;q<d7;++q){p=q*d9
o=B.b.h(p)
if(!(q<d7))return A.a(d1,q)
d1[q]=p-o
for(n=q*4,m=0;m<4;++m){l=o+m-1
k=n+m
s===$&&A.c("colStep")
if(!(k<c8))return A.a(c9,k)
c9[k]=l*s
j=l<0||l>=r?0:1
if(!(k<c8))return A.a(d0,k)
d0[k]=j}}i=new Int32Array(4)
h=new Uint8Array(4)
g=new Int32Array(16)
f=new Float64Array(4)
e=new Float64Array(16)
d=(c6&1)===0
c=c6-1
for(s=c7.length,r=d5*c6,n=d2.d,b=0;b<d8;++b){a=b*e0
a0=B.b.h(a)
a1=a-a0
for(k=d2.e,j=d2.r,m=0;m<4;++m){a2=a0+m-1
k===$&&A.c("base")
j===$&&A.c("rowStep")
if(!(m<4))return A.a(i,m)
i[m]=k+a2*j
a3=a2<0||a2>=n?0:1
if(!(m<4))return A.a(h,m)
h[m]=a3}a4=(d6+b)*d4+r
for(q=0;q<d7;++q){k=i[1]
j=q*4
a3=j+1
if(!(a3<c8))return A.a(c9,a3)
a5=k+c9[a3]
for(a6=0;a6<4;++a6)for(k=a6*4,m=0;m<4;++m){a3=k+m
if(h[a6]!==0){a7=j+m
if(!(a7<c8))return A.a(d0,a7)
a7=d0[a7]===0}else a7=!0
if(a7)a7=a5
else{a7=i[a6]
a8=j+m
if(!(a8<c8))return A.a(c9,a8)
a8=a7+c9[a8]
a7=a8}if(!(a3<16))return A.a(g,a3)
g[a3]=a7}a9=d1[q]
b0=!1
b1=5
b2=0
if(d){k=a5+c
if(!(k>=0&&k<s))return A.a(c7,k)
b3=c7[k]
for(b4=!0,b5=0;b5<16;++b5)if(b4){k=g[b5]+c
if(!(k>=0&&k<s))return A.a(c7,k)
b4=c7[k]===b3}else b4=!1
if(!b4){b6=A.vm(c7,g,c,a9,a1,e)
b0=b6>0}else b6=b3
if(b0){for(b5=0;b5<16;++b5)if(e[b5]>0)b2|=B.a.P(1,b5)
b1=A.qb(e,a9,a1)}b7=c}else{b7=c6
b6=0}if(b0)for(k=d3.$flags|0,b8=0;b8<b7;++b8,a4=c4){if(!(b1<16))return A.a(g,b1)
j=g[b1]+b8
if(!(j>=0&&j<s))return A.a(c7,j)
b9=c7[j]
for(c0=255,c1=0,c2=0,b5=0;b5<16;++b5){j=g[b5]+b8
if(!(j>=0&&j<s))return A.a(c7,j)
c3=c7[j]
c2+=e[b5]*(c3-b9)
if((b2&B.a.P(1,b5))>>>0!==0){if(c3<c0)c0=c3
if(c3>c1)c1=c3}}c2=b9+c2/b6
c4=a4+1
if(c2<c0)j=c0
else j=c2>c1?c1:B.b.h(c2)
k&2&&A.b(d3)
if(!(a4>=0&&a4<d3.length))return A.a(d3,a4)
d3[a4]=j}else for(k=d3.$flags|0,b8=0;b8<b7;++b8,a4=c4){for(a6=0;a6<4;++a6){c5=a6*4
if(!(c5<16))return A.a(g,c5)
j=g[c5]+b8
if(!(j>=0&&j<s))return A.a(c7,j)
j=c7[j]
a3=c5+1
if(!(a3<16))return A.a(g,a3)
a3=g[a3]+b8
if(!(a3>=0&&a3<s))return A.a(c7,a3)
a3=c7[a3]
a7=c5+2
if(!(a7<16))return A.a(g,a7)
a7=g[a7]+b8
if(!(a7>=0&&a7<s))return A.a(c7,a7)
a7=c7[a7]
a8=c5+3
if(!(a8<16))return A.a(g,a8)
a8=g[a8]+b8
if(!(a8>=0&&a8<s))return A.a(c7,a8)
a8=A.e9(a9,j,a3,a7,c7[a8])
if(!(a6<4))return A.a(f,a6)
f[a6]=a8}c2=A.e9(a1,f[0],f[1],f[2],f[3])
c4=a4+1
if(c2<0)j=0
else j=c2>255?255:B.b.h(c2)
k&2&&A.b(d3)
if(!(a4>=0&&a4<d3.length))return A.a(d3,a4)
d3[a4]=j}if(d){c4=a4+1
if(b6<0)k=0
else k=b6>255?255:B.b.h(b6)
d3.$flags&2&&A.b(d3)
if(!(a4>=0&&a4<d3.length))return A.a(d3,a4)
d3[a4]=k
a4=c4}}}},
vm(a,b,c,d,e,f){var s,r,q,p
for(s=a.length,r=f.$flags|0,q=0;q<16;++q){p=b[q]+c
if(!(p>=0&&p<s))return A.a(a,p)
p=a[p]
r&2&&A.b(f)
if(!(q<16))return A.a(f,q)
f[q]=p}return A.e9(e,A.e9(d,f[0],f[1],f[2],f[3]),A.e9(d,f[4],f[5],f[6],f[7]),A.e9(d,f[8],f[9],f[10],f[11]),A.e9(d,f[12],f[13],f[14],f[15]))},
e9(a,b,c,d,e){var s=-b,r=a*a
return c+0.5*(a*(s+d)+r*(2*b-5*c+4*d-e)+r*a*(s+3*c-3*d+e))},
kh:function kh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.r=_.f=_.e=$},
j4:function j4(){var _=this
_.r=_.f=_.e=_.d=_.c=_.b=_.a=0
_.w=!1},
xm(a,b,c){switch(a.a){case 4:return!0
case 1:case 2:return b>1||c>1
case 0:case 3:return!1}},
wq(a){var s=Math.abs(a)
return s<1?1-s:0},
vj(a){var s,r=Math.abs(a)
if(r<1)s=(1.5*r-2.5)*r*r+1
else s=r<2?((-0.5*r+2.5)*r-4)*r+2:0
return s},
q1(a){var s
if(a===0)s=1
else{s=3.141592653589793*a
s=Math.sin(s)/s}return s},
vU(a){return Math.abs(a)<3?A.q1(a)*A.q1(a/3):0},
pJ(a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
switch(a0.a){case 2:s=B.lR
break
case 4:s=B.lS
break
default:s=B.lT
break}r=s.a
q=Math.max(1,a4)
p=s.b*q
o=Math.min(a1,B.b.bc(p)*2+1)
n=new Int32Array(a2)
m=new Int32Array(a2)
s=a2*o
l=new Float64Array(s)
for(k=a1-1,j=0;j<a2;++j){i=a3+(j+0.5)*a4
h=B.a.H(B.b.h(i-p+0.5),0,k)
g=Math.min(B.a.H(B.b.h(i+p+0.5),h+1,a1)-h,o)
for(f=j*o,e=0,d=0;d<g;++d){c=r.$1((h+d+0.5-i)/q)
b=f+d
if(!(b>=0&&b<s))return A.a(l,b)
l[b]=c
e+=c}for(d=0;d<g;++d){b=f+d
if(!(b>=0&&b<s))return A.a(l,b)
a=l[b]
if(!(b<s))return A.a(l,b)
l[b]=a/e}if(!(j<a2))return A.a(n,j)
n[j]=h
if(!(j<a2))return A.a(m,j)
m[j]=g}return new A.mi(n,m,l,o)},
w3(c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9
if(c5<=0||c6<=0)return
s=c0.d
r=c0.b
q=A.pJ(c2,r,c5,c7,c9)
p=A.pJ(c2,c0.c,c6,c8,d0)
o=q.a
n=o.length
if(0>=n)return A.a(o,0)
m=o[0]
l=c5-1
if(!(l>=0&&l<n))return A.a(o,l)
o=o[l]
n=q.b
if(!(l<n.length))return A.a(n,l)
k=o+n[l]
j=c0.ng()
i=j&&c2!==B.bt
h=s-1
g=j?s+h:s
f=i?g+2*h:g
e=new Float64Array(r*s)
d=p.d
c=J.bR(d,t.kI)
for(r=c5*f,b=0;b<d;++b)c[b]=new Float64Array(r)
a=new Float64Array(r)
if(j)a0=new Float64Array(c5*s)
else a0=a
a1=c0.e
o=p.a
n=o.length
if(0>=n)return A.a(o,0)
a2=o[0]
for(l=p.c,a3=l.length,a4=!j,a5=p.b,a6=a5.length,a7=0;a7<c6;++a7){if(!(a7<n))return A.a(o,a7)
a8=o[a7]
if(!(a7<a6))return A.a(a5,a7)
a9=a5[a7]
for(b0=a8+a9;a2<b0;++a2){if(a2<a8)continue
b1=B.a.a7(a2,d)
if(!(b1>=0&&b1<c.length))return A.a(c,b1)
b2=c[b1]
if(a1!=null&&a4){b1=a1.a
b3=a1.e
b3===$&&A.c("base")
b4=a1.r
b4===$&&A.c("rowStep")
b5=a1.f
b5===$&&A.c("colStep")
A.vt(b1,b3+a2*b4,b5,q,c5,s,b2)
continue}c0.nz(a2,m,k,e)
if(j)A.vu(e,q,c5,s,f,i,b2)
else A.vv(e,q,c5,s,b2)}B.r.a6(a,0,r,0)
if(i)for(b6=g;b6<r;b6+=f)for(b0=b6+h,b7=0;b7<h;++b7){b1=b6+b7
if(!(b1>=0&&b1<r))return A.a(a,b1)
a[b1]=1/0
b1=b0+b7
if(!(b1>=0&&b1<r))return A.a(a,b1)
a[b1]=-1/0}for(b0=a7*d,b8=0;b8<a9;++b8){b1=b0+b8
if(!(b1>=0&&b1<a3))return A.a(l,b1)
b9=l[b1]
b1=B.a.a7(a8+b8,d)
if(!(b1>=0&&b1<c.length))return A.a(c,b1)
b2=c[b1]
if(i)A.v0(b2,b9,g,h,f,a)
else A.v1(b2,b9,a)}if(j)A.vp(a,c5,s,g,f,i,a0)
c1.nR(c3,c4+a7,c5,a0)}},
vv(a7,a8,a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=a8.c,a6=a8.d
if(b0===3)for(s=b1.$flags|0,r=a8.b,q=r.length,p=a5.length,o=a7.length,n=a8.a,m=n.length,l=0,k=0;l<a9;++l,k+=3){if(!(l<m))return A.a(n,l)
j=n[l]*3
i=l*a6
if(!(l<q))return A.a(r,l)
h=i+r[l]
g=0
f=0
e=0
for(;i<h;++i,j+=3){if(!(i>=0&&i<p))return A.a(a5,i)
d=a5[i]
if(!(j>=0&&j<o))return A.a(a7,j)
g+=a7[j]*d
c=j+1
if(!(c<o))return A.a(a7,c)
f+=a7[c]*d
c=j+2
if(!(c<o))return A.a(a7,c)
e+=a7[c]*d}s&2&&A.b(b1)
c=b1.length
if(!(k<c))return A.a(b1,k)
b1[k]=g
b=k+1
if(!(b<c))return A.a(b1,b)
b1[b]=f
b=k+2
if(!(b<c))return A.a(b1,b)
b1[b]=e}else if(b0===4)for(s=b1.$flags|0,r=a8.b,q=r.length,p=a5.length,o=a7.length,n=a8.a,m=n.length,l=0,k=0;l<a9;++l,k+=4){if(!(l<m))return A.a(n,l)
j=n[l]*4
i=l*a6
if(!(l<q))return A.a(r,l)
h=i+r[l]
g=0
f=0
e=0
a=0
for(;i<h;++i,j+=4){if(!(i>=0&&i<p))return A.a(a5,i)
d=a5[i]
if(!(j>=0&&j<o))return A.a(a7,j)
g+=a7[j]*d
c=j+1
if(!(c<o))return A.a(a7,c)
f+=a7[c]*d
c=j+2
if(!(c<o))return A.a(a7,c)
e+=a7[c]*d
c=j+3
if(!(c<o))return A.a(a7,c)
a+=a7[c]*d}s&2&&A.b(b1)
c=b1.length
if(!(k<c))return A.a(b1,k)
b1[k]=g
b=k+1
if(!(b<c))return A.a(b1,b)
b1[b]=f
b=k+2
if(!(b<c))return A.a(b1,b)
b1[b]=e
b=k+3
if(!(b<c))return A.a(b1,b)
b1[b]=a}else for(s=b1.$flags|0,r=a8.b,q=r.length,p=a7.length,o=a5.length,n=a8.a,m=n.length,l=0,k=0;l<a9;++l){if(!(l<m))return A.a(n,l)
a0=n[l]*b0
for(i=l*a6,a1=0;a1<b0;++a1,k=a4){j=a0+a1
if(!(l<q))return A.a(r,l)
h=i+r[l]
a2=i
a3=0
for(;a2<h;++a2,j+=b0){if(!(j>=0&&j<p))return A.a(a7,j)
c=a7[j]
if(!(a2>=0&&a2<o))return A.a(a5,a2)
a3+=c*a5[a2]}a4=k+1
s&2&&A.b(b1)
if(!(k>=0&&k<b1.length))return A.a(b1,k)
b1[k]=a3}}},
vt(a7,a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=b0.gnk(),a6=b0.d
if(b2===3)for(s=b3.$flags|0,r=b0.b,q=r.length,p=a5.length,o=a7.length,n=b0.a,m=n.length,l=0,k=0;l<b1;++l,k+=3){if(!(l<m))return A.a(n,l)
j=a8+n[l]*a9
i=l*a6
if(!(l<q))return A.a(r,l)
h=i+r[l]
g=0
f=0
e=0
for(;i<h;++i,j+=a9){if(!(i>=0&&i<p))return A.a(a5,i)
d=a5[i]
if(!(j>=0&&j<o))return A.a(a7,j)
g+=a7[j]*d
c=j+1
if(!(c<o))return A.a(a7,c)
f+=a7[c]*d
c=j+2
if(!(c<o))return A.a(a7,c)
e+=a7[c]*d}s&2&&A.b(b3)
c=b3.length
if(!(k<c))return A.a(b3,k)
b3[k]=g*1862645149230957e-24
b=k+1
if(!(b<c))return A.a(b3,b)
b3[b]=f*1862645149230957e-24
b=k+2
if(!(b<c))return A.a(b3,b)
b3[b]=e*1862645149230957e-24}else if(b2===4)for(s=b3.$flags|0,r=b0.b,q=r.length,p=a5.length,o=a7.length,n=b0.a,m=n.length,l=0,k=0;l<b1;++l,k+=4){if(!(l<m))return A.a(n,l)
j=a8+n[l]*a9
i=l*a6
if(!(l<q))return A.a(r,l)
h=i+r[l]
g=0
f=0
e=0
a=0
for(;i<h;++i,j+=a9){if(!(i>=0&&i<p))return A.a(a5,i)
d=a5[i]
if(!(j>=0&&j<o))return A.a(a7,j)
g+=a7[j]*d
c=j+1
if(!(c<o))return A.a(a7,c)
f+=a7[c]*d
c=j+2
if(!(c<o))return A.a(a7,c)
e+=a7[c]*d
c=j+3
if(!(c<o))return A.a(a7,c)
a+=a7[c]*d}s&2&&A.b(b3)
c=b3.length
if(!(k<c))return A.a(b3,k)
b3[k]=g*1862645149230957e-24
b=k+1
if(!(b<c))return A.a(b3,b)
b3[b]=f*1862645149230957e-24
b=k+2
if(!(b<c))return A.a(b3,b)
b3[b]=e*1862645149230957e-24
b=k+3
if(!(b<c))return A.a(b3,b)
b3[b]=a*1862645149230957e-24}else for(s=b3.$flags|0,r=b0.b,q=r.length,p=a7.length,o=a5.length,n=b0.a,m=n.length,l=0,k=0;l<b1;++l){if(!(l<m))return A.a(n,l)
a0=a8+n[l]*a9
for(i=l*a6,a1=0;a1<b2;++a1,k=a4){j=a0+a1
if(!(l<q))return A.a(r,l)
h=i+r[l]
a2=i
a3=0
for(;a2<h;++a2,j+=a9){if(!(j>=0&&j<p))return A.a(a7,j)
c=a7[j]
if(!(a2>=0&&a2<o))return A.a(a5,a2)
a3+=c*a5[a2]}a4=k+1
s&2&&A.b(b3)
if(!(k>=0&&k<b3.length))return A.a(b3,k)
b3[k]=a3*1862645149230957e-24}}},
vu(b2,b3,b4,b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=b3.c,b1=b5-1
for(s=b2.length,r=b0.length,q=2*b1,p=b8.$flags|0,o=b3.a,n=o.length,m=b3.d,l=b3.b,k=l.length,j=0,i=0;j<b4;++j,i+=b6){if(!(j<n))return A.a(o,j)
h=o[j]*b5
g=j*m
if(!(j<k))return A.a(l,j)
f=l[j]
for(e=h+b1,d=0,c=0;c<f;++c,e+=b5){if(!(e>=0&&e<s))return A.a(b2,e)
b=b2[e]
a=g+c
if(!(a>=0&&a<r))return A.a(b0,a)
d+=b*b0[a]}b=i+b1
p&2&&A.b(b8)
a=b8.length
if(!(b>=0&&b<a))return A.a(b8,b)
b8[b]=d
for(b=i+b5,a0=b+b1,a1=b+q,a2=0;a2<b1;++a2){for(e=h,a3=0,a4=0,c=0;c<f;++c,e+=b5){a5=e+a2
if(!(a5>=0&&a5<s))return A.a(b2,a5)
a5=b2[a5]
a6=g+c
if(!(a6>=0&&a6<r))return A.a(b0,a6)
a7=a5*b0[a6]
a3+=a7
a6=e+b1
if(!(a6>=0&&a6<s))return A.a(b2,a6)
a4+=a7*b2[a6]}a5=i+a2
if(!(a5>=0&&a5<a))return A.a(b8,a5)
b8[a5]=a3
a5=b+a2
if(!(a5>=0&&a5<a))return A.a(b8,a5)
b8[a5]=a4
if(b7){for(e=h,a8=1/0,a9=-1/0,c=0;c<f;++c,e+=b5){a5=g+c
if(!(a5>=0&&a5<r))return A.a(b0,a5)
if(b0[a5]>0){a5=e+b1
if(!(a5>=0&&a5<s))return A.a(b2,a5)
a5=b2[a5]>0}else a5=!1
if(a5){a5=e+a2
if(!(a5>=0&&a5<s))return A.a(b2,a5)
a7=b2[a5]
if(a7<a8)a8=a7
if(a7>a9)a9=a7}}a5=a0+a2
if(!(a5>=0&&a5<a))return A.a(b8,a5)
b8[a5]=a8
a5=a1+a2
if(!(a5>=0&&a5<a))return A.a(b8,a5)
b8[a5]=a9}}}},
v1(a,b,c){var s,r,q,p,o,n
for(s=c.length,r=a.length,q=c.$flags|0,p=0;p<s;++p){o=c[p]
if(!(p<r))return A.a(a,p)
n=a[p]
q&2&&A.b(c)
c[p]=o+n*b}},
v0(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j,i,h
for(s=f.length,r=b>0,q=a.length,p=f.$flags|0,o=0;o<s;o+=e){for(n=o+c,m=o;m<n;++m){if(!(m>=0&&m<s))return A.a(f,m)
l=f[m]
if(!(m<q))return A.a(a,m)
k=a[m]
p&2&&A.b(f)
f[m]=l+k*b}if(r)for(l=n+d;n<l;++n){if(!(n>=0&&n<q))return A.a(a,n)
j=a[n]
k=n+d
if(!(k>=0&&k<q))return A.a(a,k)
i=a[k]
if(!(n<s))return A.a(f,n)
h=f[n]
if(j<h)h=j
p&2&&A.b(f)
f[n]=h
if(!(k<s))return A.a(f,k)
h=f[k]
f[k]=i>h?i:h}}},
vp(a,b,c,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=c-1
for(s=a3.$flags|0,r=a.length,q=0,p=0,o=0;q<b;++q,p+=a1,o+=c){n=p+d
if(!(n>=0&&n<r))return A.a(a,n)
m=a[n]
for(n=m>0,l=p+c,k=p+a0,j=k+d,i=0;i<d;++i){h=p+i
if(!(h>=0&&h<r))return A.a(a,h)
g=a[h]
if(n){h=l+i
if(!(h>=0&&h<r))return A.a(a,h)
g=a[h]/m
if(a2){h=k+i
if(!(h>=0&&h<r))return A.a(a,h)
f=a[h]
h=j+i
if(!(h>=0&&h<r))return A.a(a,h)
e=a[h]
if(f<=e)if(g<f)g=f
else if(g>e)g=e}}h=o+i
s&2&&A.b(a3)
if(!(h>=0&&h<a3.length))return A.a(a3,h)
a3[h]=g}n=o+d
s&2&&A.b(a3)
if(!(n>=0&&n<a3.length))return A.a(a3,n)
a3[n]=m}},
mi:function mi(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=$},
m7:function m7(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=null},
m9:function m9(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null},
vc(a){var s=a.gb0().k(0,"ifd0").gbM()
if(s==null)s=1
return new A.bt(A.ob(a,s),A.oa(a,s))},
w8(a6,a7,a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=null,a1="ifd0",a2=A.qn(a6),a3=A.vc(a2),a4=a3.a,a5=a3.b
if(a8==null||a8<=0){b3.toString
a8=B.b.a4(b3*(a5/a4))}if(b3==null||b3<=0)b3=B.b.a4(a8*(a4/a5))
for(a2=a6.ga8(),s=a2.length,r=t.N,q=t.P,p=t.p,o=t.r,n=t.g,m=a0,l=0;l<a2.length;a2.length===s||(0,A.I)(a2),++l){k=a2[l]
j=k.e
j=(j==null?k.e=new A.b6(A.E(r,q)):j).a
if(!j.af(a1))j.i(0,a1,new A.aC(A.E(p,o),new A.aO(A.E(r,q))))
j=j.k(0,a1).a.k(0,274)
i=j==null?a0:j.h(0)
if(i==null)i=1
j=i>=5
h=j&&i<=8
g=k.a
if(h){h=g==null?a0:g.b
f=h==null?0:h}else{h=g==null?a0:g.a
f=h==null?0:h}if(j&&i<=8){j=g==null?a0:g.a
e=j==null?0:j}else{j=g==null?a0:g.b
e=j==null?0:j}d=Math.max(1,B.b.a4(b3*f/a4))
c=Math.max(1,B.b.a4(a8*e/a5))
b=k.x
a=A.q9((b===$?k.x=A.k([],n):b).length>1?A.aP(k,!0,!1):k,a7,c,a9,!1,b1,d)
j=m==null
if(!j)m.aM(a)
if(j)m=a}m.toString
return m},
q9(g1,g2,g3,g4,g5,g6,g7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8=null,f9="ifd0",g0={}
g0.a=g4
s=g7==null
if(s&&g3==null)throw A.e(A.j("Invalid size"))
if(A.qk(g1))return A.w8(g1,g2,g3,g4,!1,g6,!0,g7)
if(g1.gag())g0.a=B.C
r=1
if(g1.gb0().k(0,f9).a.af(274)&&g1.gb0().k(0,f9).gbM()!==1){q=g1.gb0().k(0,f9).gbM()
q.toString
if(q>=2&&q<=8&&B.c.eC(g1.ga8(),new A.mA(g0)))r=q
else g1=A.q6(g1)}p=A.ob(g1,r)
o=A.oa(g1,r)
if(g3==null||g3<=0){g7.toString
g3=B.b.a4(g7*(o/p))}if(s||g7<=0)g7=B.b.a4(g3*(p/o))
if(g7===p&&g3===o)return r===1?A.aP(g1,!1,!1):A.q6(g1)
n=new Int32Array(g7)
for(m=0;m<g7;++m){s=B.a.U(m*p,g7)
if(!(m<g7))return A.a(n,m)
n[m]=s}l=new Int32Array(g3)
for(k=0;k<g3;++k){s=B.a.U(k*o,g3)
if(!(k<g3))return A.a(l,k)
l[k]=s}j=g1.ga8().length
for(s=r>=5,q=t.g,i=r<=8,h=f8,g=0;g<j;++g){f=g1.x
if(f===$)f=g1.x=A.k([],q)
if(!(g<f.length))return A.a(f,g)
e=f[g]
d=A.ht(e,g3,!0,g7)
c=h==null
if(!c)h.aM(d)
if(c)h=d
c=s&&i
b=e.a
if(c){c=b==null?f8:b.a
if(c==null)c=0}else{c=b==null?f8:b.b
if(c==null)c=0}a=c/g3
if(s&&i){c=b==null?f8:b.b
if(c==null)c=0}else{c=b==null?f8:b.a
if(c==null)c=0}a0=c/g7
c=g0.a
if(A.xm(c,a0,a)){b=s&&i
a1=e.a
if(b){b=a1==null?f8:a1.b
if(b==null)b=0}else{b=a1==null?f8:a1.a
if(b==null)b=0}if(s&&i){a2=a1==null?f8:a1.a
if(a2==null)a2=0}else{a2=a1==null?f8:a1.b
if(a2==null)a2=0}a3=e.ga_()
a1=a1==null?f8:a1.gL()
a1=(a1==null?B.e:a1)===B.e?A.pa(e,r):f8
a4=d.a
a5=a4==null
a6=a5?f8:a4.a
if(a6==null)a6=0
a4=a5?f8:a4.gb4()
if((a4==null?B.H:a4)===B.a7){a4=d.a
a4=a4==null?f8:a4.gD()
a4=-(a4==null?0:a4)-1}else a4=0
a5=d.a
a5=a5==null?f8:a5.gD()
if(a5==null)a5=0
A.w3(new A.m7(e,b,a2,a3,a1),new A.m9(d,a6,a4,a5),c,0,0,g7,g3,0,0,a0,a)
continue}if(A.xf(e,d,c,0,0,g7,g3,a0,a,n,l,r))continue
c=g0.a
if(c===B.dQ){a7=e.aw(0,0)
a8=e.ga_()===2||e.ga_()===4
for(k=0;k<g3;k=b0){a9=B.b.h(k*a)
b0=k+1
b1=B.b.h(b0*a)
if(b1===a9)++b1
for(m=0;m<g7;m=b3){b2=B.b.h(m*a0)
b3=m+1
b4=B.b.h(b3*a0)
if(b4===b2)++b4
for(b5=a9,b6=0,b7=0,b8=0,b9=0,c0=0,c1=0,c2=0,c3=0,c4=0,c5=!1,c6=!1;b5<b1;++b5)for(c7=b2;c7<b4;++c7,++c0){c=e.a
if(c!=null)c.S(c7,b5,a7)
c8=a7.gp()
c9=a7.gA()
d0=a7.gB()
d1=a7.gv()
if(c5){c1+=c8*d1
c2+=c9*d1
c3+=d0*d1}else if(c0===0){c4=d1
c5=!1}else{c5=a8&&d1!==c4
if(c5){c1=b6*c4+c8*d1
c2=b7*c4+c9*d1
c3=b8*c4+d0*d1}}c6=c6||d1<0
b6+=c8
b7+=c9
b8+=d0
b9+=d1}if(c5&&!c6){c=d.a
if(c!=null)c.ap(m,k,c1/b9,c2/b9,c3/b9,b9/c0)
continue}c=d.a
if(c!=null)c.ap(m,k,b6/c0,b7/c0,b8/c0,b9/c0)}}}else if(c===B.C){c=e.a
if((c==null?f8:c.gO())!=null)for(k=0;k<g3;++k){if(!(k<g3))return A.a(l,k)
d2=l[k]
for(m=0;m<g7;++m){if(!(m<g7))return A.a(n,m)
c=n[m]
b=e.a
c=b==null?f8:B.b.h(b.aS(c,d2).gY())
if(c==null)c=0
b=d.a
if(b!=null)b.aT(m,k,c)}}else{a7=e.aw(0,0)
for(k=0;k<g3;++k){if(!(k<g3))return A.a(l,k)
b5=l[k]
for(m=0;m<g7;++m){if(!(m<g7))return A.a(n,m)
c=n[m]
b=e.a
if(b!=null)b.S(c,b5,a7)
c=a7.gp()
b=a7.gA()
a1=a7.gB()
a2=a7.gv()
a3=d.a
if(a3!=null)a3.ap(m,k,c,b,a1,a2)}}}}else if(c===B.bt){d3=e.aw(0,0)
d4=e.aw(0,0)
d5=e.aw(0,0)
d6=e.aw(0,0)
c=e.a
b=c==null
a1=b?f8:c.a
d7=(a1==null?0:a1)-1
c=b?f8:c.b
d8=(c==null?0:c)-1
for(k=0;k<g3;++k){d9=k*a
e0=B.b.h(d9)
e1=d9-e0
e2=B.a.H(e0+1,0,d8)
for(m=0;m<g7;++m){e3=m*a0
e4=B.b.h(e3)
e5=e3-e4
e6=B.a.H(e4+1,0,d7)
c=e.a
if(c!=null)c.S(e4,e0,d3)
c=e.a
if(c!=null)c.S(e4,e2,d4)
c=e.a
if(c!=null)c.S(e6,e0,d5)
c=e.a
if(c!=null)c.S(e6,e2,d6)
e7=d3.gv()
e8=d5.gv()
e9=d4.gv()
f0=d6.gv()
f1=e7+e5*(e8-e7+e1*(e7+f0-e9-e8))+e1*(e9-e7)
if((e7!==e8||e7!==e9||e7!==f0)&&f1>0){c=A.fX(d3.gp(),d5.gp(),d4.gp(),d6.gp(),e7,e8,e9,f0,e5,e1,f1)
b=A.fX(d3.gA(),d5.gA(),d4.gA(),d6.gA(),e7,e8,e9,f0,e5,e1,f1)
a1=A.fX(d3.gB(),d5.gB(),d4.gB(),d6.gB(),e7,e8,e9,f0,e5,e1,f1)
a2=d.a
if(a2!=null)a2.ap(m,k,c,b,a1,f1)
continue}c=d3.gp()
b=d5.gp()
a1=d4.gp()
a2=d6.gp()
a3=d3.gA()
a4=d5.gA()
a5=d4.gA()
a6=d6.gA()
f2=d3.gB()
f3=d5.gB()
f4=d4.gB()
f5=d6.gB()
f6=d.a
if(f6!=null)f6.ap(m,k,c+e5*(b-c+e1*(c+a2-a1-b))+e1*(a1-c),a3+e5*(a4-a3+e1*(a3+a6-a5-a4))+e1*(a5-a3),f2+e5*(f3-f2+e1*(f2+f5-f4-f3))+e1*(f4-f2),f1)}}}else for(k=0;k<g3;++k){f7=k*a
for(m=0;m<g7;++m)d.cq(m,k,e.eP(m*a0,f7,g0.a))}}if(r!==1)h.gb0().k(0,f9).sbM(f8)
h.toString
return h},
mA:function mA(a){this.a=a},
wS(a,b){switch(b.a){case 0:A.iX(a)
break
case 1:A.o2(a)
break
case 2:A.qh(a)
break}return a},
o2(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=null,a2=a3.ga8().length
for(s=t.g,r=0;r<a2;++r){q=a3.x
if(q===$)q=a3.x=A.k([],s)
if(!(r<q.length))return A.a(q,r)
p=q[r]
o=p.a
n=o==null
m=n?a1:o.a
if(m==null)m=0
l=n?a1:o.b
if(l==null)l=0
k=B.a.V(l,2)
if(!n){j=J.L(o.gu(o))
if(j==null){o=p.a
o=o==null?a1:o.gu(o)
if(o==null)o=B.d.gu(new Uint8Array(0))
j=J.L(o)}i=p.a.gau()
h=new Uint8Array(i)
for(g=l-1,f=0;f<k;++f,--g){e=f*i
d=g*i
B.d.av(h,0,i,j,e)
B.d.av(j,e,e+i,j,d)
B.d.aq(j,d,d+i,h)}continue}o=a3.a
if((o==null?a1:o.gO())!=null)for(g=l-1,f=0;f<k;++f,--g)for(c=0;c<m;++c){o=p.a
b=o==null?a1:o.S(c,f,a1)
if(b==null)b=new A.F()
o=p.a
a=o==null?a1:o.S(c,g,a1)
if(a==null)a=new A.F()
a0=b.gY()
b.sY(a.gY())
a.sY(a0)}else for(g=l-1,f=0;f<k;++f,--g)for(c=0;c<m;++c){o=p.a
b=o==null?a1:o.S(c,f,a1)
if(b==null)b=new A.F()
o=p.a
a=o==null?a1:o.S(c,g,a1)
if(a==null)a=new A.F()
a0=b.gp()
b.sp(a.gp())
a.sp(a0)
a0=b.gA()
b.sA(a.gA())
a.sA(a0)
a0=b.gB()
b.sB(a.gB())
a.sB(a0)
a0=b.gv()
b.sv(a.gv())
a.sv(a0)}}return a3},
iX(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=null,a1=a2.ga8().length
for(s=t.g,r=0;r<a1;++r){q=a2.x
if(q===$)q=a2.x=A.k([],s)
if(!(r<q.length))return A.a(q,r)
p=q[r]
o=p.a
n=o==null
m=n?a0:o.a
if(m==null)m=0
l=n?a0:o.b
if(l==null)l=0
k=B.a.V(m,2)
j=A.bf(p)
if(j>0){o=p.a
i=o==null?a0:J.L(o.gu(o))
if(i==null){o=p.a
o=o==null?a0:o.gu(o)
if(o==null)o=B.d.gu(new Uint8Array(0))
i=J.L(o)}h=p.a.gau()
for(g=0;g<l;++g)A.qt(i,g*h,m,j)
continue}o=a2.a
if((o==null?a0:o.gO())!=null)for(f=m-1,g=0;g<l;++g)for(e=f,d=0;d<k;++d,--e){o=p.a
c=o==null?a0:o.S(d,g,a0)
if(c==null)c=new A.F()
o=p.a
b=o==null?a0:o.S(e,g,a0)
if(b==null)b=new A.F()
a=c.gY()
c.sY(b.gY())
b.sY(a)}else for(f=m-1,g=0;g<l;++g)for(e=f,d=0;d<k;++d,--e){o=p.a
c=o==null?a0:o.S(d,g,a0)
if(c==null)c=new A.F()
o=p.a
b=o==null?a0:o.S(e,g,a0)
if(b==null)b=new A.F()
a=c.gp()
c.sp(b.gp())
b.sp(a)
a=c.gA()
c.sA(b.gA())
b.sA(a)
a=c.gB()
c.sB(b.gB())
b.sB(a)
a=c.gv()
c.sv(b.gv())
b.sv(a)}}return a2},
qh(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=a1.ga8().length
for(s=t.g,r=0;r<a0;++r){q=a1.x
if(q===$)q=a1.x=A.k([],s)
if(!(r<q.length))return A.a(q,r)
p=q[r]
o=p.a
n=o==null
m=n?a:o.a
if(m==null)m=0
l=n?a:o.b
if(l==null)l=0
k=A.bf(p)
if(k>0){o=p.a
o=o==null?a:J.L(o.gu(o))
if(o==null){o=p.a
o=o==null?a:o.gu(o)
if(o==null)o=B.d.gu(new Uint8Array(0))
o=J.L(o)}A.qt(o,0,m*l,k)
continue}o=p.a
if((o==null?a:o.gO())!=null)for(j=l-1,i=m-1,h=0;h<=j;++h,--j){g=h===j?B.a.V(m,2):m
for(f=i,e=0;e<g;++e,--f){o=p.a
d=o==null?a:o.S(e,h,a)
if(d==null)d=new A.F()
o=p.a
c=o==null?a:o.S(f,j,a)
if(c==null)c=new A.F()
b=d.gY()
d.sY(c.gY())
c.sY(b)}}else for(j=l-1,i=m-1,h=0;h<=j;++h,--j){g=h===j?B.a.V(m,2):m
for(f=i,e=0;e<g;++e,--f){o=p.a
d=o==null?a:o.S(e,h,a)
if(d==null)d=new A.F()
o=p.a
c=o==null?a:o.S(f,j,a)
if(c==null)c=new A.F()
b=d.gp()
d.sp(c.gp())
c.sp(b)
b=d.gA()
d.sA(c.gA())
c.sA(b)
b=d.gB()
d.sB(c.gB())
c.sB(b)
b=d.gv()
d.sv(c.gv())
c.sv(b)}}}return a1},
jv:function jv(a,b){this.a=a
this.b=b},
qk(a){return B.c.hP(a.ga8(),new A.mK(a))},
qn(a){return B.c.eJ(a.ga8(),new A.mQ())},
mK:function mK(a){this.a=a},
mQ:function mQ(){},
fZ(a,b){var s,r,q,p,o=B.bc.i8(A.pA(a,B.a.H(b,64,8192)),!0)
try{s=o.ad(b).Z()
if(J.an(s)===b)o.ad(1).Z()
return s}catch(q){p=A.aS(q)
if(p instanceof A.bx){r=p
p=A.j("Invalid compressed data: "+r.a)
throw A.e(p)}else throw q}finally{o.i0()}},
pA(a,b){var s=new A.iJ(b,B.S)
s.f4(a,B.S,null,null)
return s},
iJ:function iJ(a,b){var _=this
_.f=a
_.b=null
_.c=0
_.d=$
_.a=b},
of(a){var s,r,q,p,o,n,m
for(s=a.ga8(),r=s.length,q=null,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
n=o.a
if((n==null?null:n.gO())!=null){n=o.a
m=o.dG((n==null?null:n.gO()).gL(),!0,o.ga_())}else m=A.aP(o,!0,!1)
n=q==null
if(!n)q.aM(m)
if(n)q=m}q.toString
return q},
y0(a){return B.c.hP(a.ga8(),new A.mX())?A.of(a):a},
mX:function mX(){},
j(a){return new A.hu(a)},
hu:function hu(a){this.a=a},
w(a,b,c,d){var s=J.a7(a),r=s.gn(a)
s=c==null?s.gn(a):d+c
return new A.ab(a,d,Math.min(r,s),d,b)},
u(a,b,c){var s=a.a,r=a.d,q=J.an(s),p=b==null?a.c:a.d+c+b
return new A.ab(s,a.b,Math.min(q,p),r+c,a.e)},
ab:function ab(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nn(a,b,c){var s=new Int32Array(256),r=new Int32Array(0),q=new Int32Array(65536)
s=new A.hU(c,s,r,q,new Uint16Array(65536))
s.lh(b)
s.hM(a)
return s},
hU:function hU(a,b,c,d,e){var _=this
_.a=$
_.b=a
_.c=16
_.d=3
_.f=_.e=$
_.r=null
_.Q=_.z=_.y=_.x=_.w=$
_.as=b
_.at=c
_.ax=d
_.ay=e
_.CW=_.ch=$},
a_(a,b){return new A.hW(a,new Uint8Array(b))},
hW:function hW(a,b){this.a=0
this.b=a
this.c=b},
kK:function kK(a,b){this.a=a
this.b=b},
ig:function ig(){},
ba:function ba(a,b){this.a=a
this.b=b},
hR:function hR(a,b){this.a=a
this.b=b},
k7:function k7(a){this.c=a},
k8:function k8(){},
eR:function eR(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
t_(a){var s=null,r=A.qd(a)
if(r==null)return s
return new A.hS(a,r.gJ(),r.gE(),A.oA(r,4,3).a,s,s,s)},
t0(a){var s,r,q,p,o,n,m=null,l=A.qd(a.a),k=l.gE()>l.gJ()?a.b:m,j=A.q9(l,m,k,B.C,!1,m,l.gJ()>=l.gE()?a.b:m)
k=a.c
s=A.wO(k,j)
if(s==null)return m
r=new Uint8Array(A.o(s))
q=j.gJ()
p=j.gE()
o=l.gE()
n=l.gJ()
k=$.r_().ns(k,m)
return new A.hS(r,q,p,a.d?A.oA(j,4,3).a:m,k,o,n)},
hS:function hS(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
kb:function kb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lF:function lF(a,b,c){this.a=a
this.b=b
this.c=c},
fA:function fA(a,b){this.a=a
this.b=b},
oc(){var s=0,r=A.vW(t.x),q,p,o
var $async$oc=A.wu(function(a,b){if(a===1)return A.v8(b,r)
for(;;)switch(s){case 0:$.mY().hO(new A.eR("[native implementations worker]: Starting...",null,$.oh().$1(null),B.dW))
q=A.bH(v.G.self)
p=new A.mW()
if(typeof p=="function")A.P(A.aM("Attempting to rewrap a JS function.",null))
o=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.vi,p)
o[$.og()]=p
q.onmessage=o
return A.v9(null,r)}})
return A.va($async$oc,r)},
q0(a,b){var s,r,q
try{A.bH(v.G.self).postMessage(A.o7(A.nj(["label",a,"data",b],t.N,t.z)))}catch(q){s=A.aS(q)
r=A.c9(q)
$.mY().ic(u.g+A.y(s)+", "+A.y(r))}},
w2(a,b,c){var s,r,q,p
a=a
if(a!=null)try{s=A.o7(a)
if(s!=null)a=s}catch(p){a=J.el(a)}try{A.bH(v.G.self).postMessage(A.o7(A.nj(["label","stacktrace","origin",c,"error",a,"stacktrace",b.G(0)],t.N,t.X)))}catch(p){r=A.aS(p)
q=A.c9(p)
$.mY().ic(u.g+A.y(r)+", "+A.y(q))}},
mW:function mW(){},
t1(a){var s=B.p.nr(a,".")
if(s<0||s+1>=a.length)return a
return B.p.f_(a,s+1).toLowerCase()},
kc:function kc(a,b){this.a=a
this.b=b},
tF(a){throw A.e(A.bs("Uint64List not supported on the web."))},
jf(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bq(b,c,B.a.U(a.byteLength,s))
return J.ov(B.d.gu(a),a.byteOffset+b*s,(c-b)*s)},
dZ(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bq(b,c,B.a.U(a.byteLength,s))
return J.D(J.r7(a),a.byteOffset+b*s,(c-b)*s)},
po(a,b,c){return J.a2(a,b,c)},
rF(a){return J.ow(a,0,null)},
rG(a){return a.nZ(0,0,null)},
qw(a){return v.mangledGlobalNames[a]},
qp(a,b,c){A.wF(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
wE(a){var s,r=a.c
try{if(A.vA(a,r)){s=A.n4("Invalid gzip header checksum")
throw A.e(s)}}finally{a.c=A.m(r)}},
vA(a,b){var s,r,q,p,o,n,m,l,k,j
if(a.gn(0)<10)return!1
if(a.I()!==31||a.I()!==139||a.I()!==8)return!1
s=a.I()
if((s&2)===0)return!1
a.cd(0,6)
if((s&4)!==0){if(a.gn(0)<2)return!1
r=(a.I()|a.I()<<8)>>>0
if(a.gn(0)<r)return!1
a.cd(0,r)}for(q=0;q<2;++q)if((s&B.fp[q])!==0)for(;;){p=a.c
o=a.d
o===$&&A.c("_length")
if(p<o){o=a.b
o.toString
a.c=p+1
if(!(p>=0&&p<o.length))return A.a(o,p)
p=o[p]!==0}else p=!1
if(!p)break}if(a.gn(0)<2)return!1
n=a.c
p=a.I()
o=a.I()
a.c=b
for(m=n-b,l=a.f,k=0;m>0;){j=Math.min(m,8192)
k=A.bg(a.f0(j<l?j:l).Z(),k)
m-=j}return(k&65535)!==(p|o<<8)>>>0},
qa(a,b){var s,r,q,p,o=a.gdL()
try{s=a.gn(a)
p=s
if(typeof p!=="number")return p.iN()
if(p<=0)return
p=s
if(typeof p!=="number")return p.dQ()
p=p<65536?s:65536
r=new Uint8Array(p)
while(!a.geF()){q=a.is(r,0,J.an(r))
p=q
if(typeof p!=="number")return p.iN()
if(p<=0)break
b.d9(r,q)}}finally{a.dT(o)}},
wT(a){var s=A.o3(a.ad(a.gn(0)).Z(),1)
return s},
o3(a,b){var s=A.v2(a,b)
return s},
v2(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
for(s=d,r=0;s>0;){q=s<3800?s:3800
s-=q
p=r+q
o=p-8
for(;r<=o;f=g){if(!(r>=0&&r<d))return A.a(a,r)
f+=a[r]
n=r+1
if(!(n<d))return A.a(a,n)
m=f+a[n]
n=r+2
if(!(n<d))return A.a(a,n)
l=m+a[n]
n=r+3
if(!(n<d))return A.a(a,n)
k=l+a[n]
n=r+4
if(!(n<d))return A.a(a,n)
j=k+a[n]
n=r+5
if(!(n<d))return A.a(a,n)
i=j+a[n]
n=r+6
if(!(n<d))return A.a(a,n)
h=i+a[n]
n=r+7
if(!(n<d))return A.a(a,n)
g=h+a[n]
e=e+f+m+l+k+j+i+h+g
r+=8}for(;r<p;++r){if(!(r>=0&&r<d))return A.a(a,r)
f+=a[r]
e+=f}f=B.a.a7(f,65521)
e=B.a.a7(e,65521)}return(e<<16|f)>>>0},
bg(a,b){var s,r,q,p
if(t.D.b(a)&&a.length>=32)return A.vl(a,b)
s=J.a7(a)
r=s.gn(a)
b^=4294967295
for(q=0;r>=8;){p=q+1
b=B.D[(b^s.k(a,q))&255]^b>>>8
q=p+1
b=B.D[(b^s.k(a,p))&255]^b>>>8
p=q+1
b=B.D[(b^s.k(a,q))&255]^b>>>8
q=p+1
b=B.D[(b^s.k(a,p))&255]^b>>>8
p=q+1
b=B.D[(b^s.k(a,q))&255]^b>>>8
q=p+1
b=B.D[(b^s.k(a,p))&255]^b>>>8
p=q+1
b=B.D[(b^s.k(a,q))&255]^b>>>8
q=p+1
b=B.D[(b^s.k(a,p))&255]^b>>>8
r-=8}if(r>0)do{p=q+1
b=B.D[(b^s.k(a,q))&255]^b>>>8
if(--r,r>0){q=p
continue}else break}while(!0)
return(b^4294967295)>>>0},
vh(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
vl(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.q3
if(c7==null)c7=$.q3=A.vh(B.D)
s=c8.length
r=J.ov(B.d.gu(c8),c8.byteOffset,s)
q=c9^4294967295
p=s-32
for(o=0;o<=p;){n=q^r.getUint32(o,!0)
m=r.getUint32(o+4,!0)
l=r.getUint32(o+8,!0)
k=r.getUint32(o+12,!0)
j=r.getUint32(o+16,!0)
i=r.getUint32(o+20,!0)
h=r.getUint32(o+24,!0)
g=r.getUint32(o+28,!0)
f=c7[7936+(n&255)]
e=c7[7680+(n>>>8&255)]
d=c7[7424+(n>>>16&255)]
c=7168+(n>>>24)
if(!(c<8192))return A.a(c7,c)
c=c7[c]
b=c7[6912+(m&255)]
a=c7[6656+(m>>>8&255)]
a0=c7[6400+(m>>>16&255)]
a1=6144+(m>>>24)
if(!(a1<8192))return A.a(c7,a1)
a1=c7[a1]
a2=c7[5888+(l&255)]
a3=c7[5632+(l>>>8&255)]
a4=c7[5376+(l>>>16&255)]
a5=5120+(l>>>24)
if(!(a5<8192))return A.a(c7,a5)
a5=c7[a5]
a6=c7[4864+(k&255)]
a7=c7[4608+(k>>>8&255)]
a8=c7[4352+(k>>>16&255)]
a9=4096+(k>>>24)
if(!(a9<8192))return A.a(c7,a9)
a9=c7[a9]
b0=c7[3840+(j&255)]
b1=c7[3584+(j>>>8&255)]
b2=c7[3328+(j>>>16&255)]
b3=3072+(j>>>24)
if(!(b3<8192))return A.a(c7,b3)
b3=c7[b3]
b4=c7[2816+(i&255)]
b5=c7[2560+(i>>>8&255)]
b6=c7[2304+(i>>>16&255)]
b7=2048+(i>>>24)
if(!(b7<8192))return A.a(c7,b7)
b7=c7[b7]
b8=c7[1792+(h&255)]
b9=c7[1536+(h>>>8&255)]
c0=c7[1280+(h>>>16&255)]
c1=1024+(h>>>24)
if(!(c1<8192))return A.a(c7,c1)
c1=c7[c1]
c2=c7[768+(g&255)]
c3=c7[512+(g>>>8&255)]
c4=c7[256+(g>>>16&255)]
c5=g>>>24
if(!(c5<8192))return A.a(c7,c5)
q=f^e^d^c^b^a^a0^a1^a2^a3^a4^a5^a6^a7^a8^a9^b0^b1^b2^b3^b4^b5^b6^b7^b8^b9^c0^c1^c2^c3^c4^c7[c5]
o+=32}for(;o<s;o=c6){c6=o+1
q=c7[(q^c8[o])&255]^q>>>8}return(q^4294967295)>>>0},
iW(a,b){var s,r,q,p=B.lx.gcc()
p=A.v(p,A.n(p).m("f.E"))
for(s=1,r="";s<=b;++s,r=q){q=B.b.h(B.b.a7(a/Math.pow(83,b-s),83))
if(q>=0&&q<p.length){if(!(q>=0&&q<p.length))return A.a(p,q)
q=p[q]}else q=null
q=r+A.y(q)}return r.charCodeAt(0)==0?r:r},
o1(a,b,c,d,e,f,g,h,i,j,k){var s,r,q,p,o,n,m,l
if(j==null)j=0
if(k==null)k=0
if(i==null)i=b.gJ()
if(h==null)h=b.gE()
if(e==null)e=a.gJ()<b.gJ()?a.gJ():b.gJ()
if(d==null)d=a.gE()<b.gE()?a.gE():b.gE()
s=c===B.ae
if(!s&&a.gag())a=A.of(a)
r=h/d
q=i/e
p=t.p
o=J.aj(d,p)
for(n=0;n<d;++n)o[n]=k+B.b.h(n*r)
m=J.aj(e,p)
for(l=0;l<e;++l)m[l]=j+B.b.h(l*q)
if(s)A.vo(b,a,f,g,e,d,m,o,null,B.bd)
else A.vk(b,a,f,g,e,d,m,o,c,!1,null,B.bd)
return a},
vo(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a6.gJ(),a3=a6.gE(),a4=A.bf(a5)
if(a4>0&&A.bf(a6)===a4&&a5.gL()===a6.gL()&&a5.gag()===a6.gag()&&a7>=0&&a8>=0){s=a5.Z()
r=a6.Z()
q=a5.a.gau()
p=a6.a.gau()
o=Math.min(a9,a2-a7)
n=s.length
m=r.$flags|0
l=b1.length
k=b2.length
j=a7*a4
i=0
for(;;){if(!(i<b0&&a8+i<a3))break
if(!(i<k))return A.a(b2,i)
h=b2[i]*q
g=(a8+i)*p+j
for(f=0;f<o;++f){if(!(f<l))return A.a(b1,f)
e=h+b1[f]*a4
for(d=0;d<a4;++d,g=c){c=g+1
b=e+d
if(!(b>=0&&b<n))return A.a(s,b)
b=s[b]
m&2&&A.b(r)
if(!(g>=0&&g<r.length))return A.a(r,g)
r[g]=b}}++i}return}for(n=b1.length,m=b2.length,a=null,i=0;i<b0;++i)for(a0=a8+i,l=a0>=a3,f=0;f<a9;++f){a1=a7+f
if(a1>=a2||l)continue
if(!(f<n))return A.a(b1,f)
k=b1[f]
if(!(i<m))return A.a(b2,i)
j=b2[i]
b=a5.a
a=b==null?null:b.S(k,j,a)
if(a==null)a=new A.F()
a6.cq(a1,a0,a)}},
vk(a,b,c,d,e,f,g,h,i,j,a0,a1){var s,r,q,p,o,n,m,l,k
for(s=g.length,r=h.length,q=null,p=0;p<f;++p)for(o=d+p,n=0;n<e;++n){if(!(n<s))return A.a(g,n)
m=g[n]
if(!(p<r))return A.a(h,p)
l=h[p]
k=a.a
q=k==null?null:k.S(m,l,q)
if(q==null)q=new A.F()
A.wN(b,c+n,o,q,i,!1,a0,a1)}},
wN(a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7
if(!a8.ik(a9,b0))return a8
if(b2===B.ae||a8.gag())if(a8.ik(a9,b0)){a8.aS(a9,b0).ba(b1)
return a8}s=b1.gah()
r=b1.gai()
q=b1.gaj()
p=b1.gn(b1)<4?1:b1.ga1()
if(p===0)return a8
o=a8.aS(a9,b0)
n=o.gah()
m=o.gai()
l=o.gaj()
k=o.ga1()
switch(b2.a){case 0:return a8
case 1:break
case 2:s=Math.max(n,s)
r=Math.max(m,r)
q=Math.max(l,q)
break
case 3:s=1-(1-s)*(1-n)
r=1-(1-r)*(1-m)
q=1-(1-q)*(1-l)
break
case 4:j=p*k
i=1-k
h=1-p
g=s*i+n*h
f=r*i+m*h
e=q*i+l*h
h=B.b.H(p,0.01,1)
i=p<0
d=i?0:1
c=B.b.H(s/h*d,0,0.99)
d=B.b.H(p,0.01,1)
h=i?0:1
b=B.b.H(r/d*h,0,0.99)
h=B.b.H(p,0.01,1)
i=i?0:1
a=B.b.H(q/h*i,0,0.99)
i=n*p
h=m*p
d=l*p
a0=j<s*k+i?0:1
a1=j<r*k+h?0:1
a2=j<q*k+d?0:1
s=(j+g)*(1-a0)+(i/(1-c)+g)*a0
r=(j+f)*(1-a1)+(h/(1-b)+f)*a1
q=(j+e)*(1-a2)+(d/(1-a)+e)*a2
break
case 5:s=n+s
r=m+r
q=l+q
break
case 6:s=Math.min(n,s)
r=Math.min(m,r)
q=Math.min(l,q)
break
case 7:s=n*s
r=m*r
q=l*q
break
case 8:s=s!==0?1-(1-n)/s:0
r=r!==0?1-(1-m)/r:0
q=q!==0?1-(1-l)/q:0
break
case 9:i=1-k
h=1-p
d=s*i
a3=n*h
s=2*n<k?2*s*n+d+a3:p*k-2*(k-n)*(p-s)+d+a3
d=r*i
a3=m*h
r=2*m<k?2*r*m+d+a3:p*k-2*(k-m)*(p-r)+d+a3
i=q*i
h=l*h
q=2*l<k?2*q*l+i+h:p*k-2*(k-l)*(p-q)+i+h
break
case 10:i=k===0
if(i)s=0
else{h=n/k
s=n*(p*h+2*s*(1-h))+s*(1-k)+n*(1-p)}if(i)r=0
else{h=m/k
r=m*(p*h+2*r*(1-h))+r*(1-k)+m*(1-p)}if(i)q=0
else{i=l/k
q=l*(p*i+2*q*(1-i))+q*(1-k)+l*(1-p)}break
case 11:i=2*s
h=1-k
d=1-p
a3=s*h
a4=n*d
s=i<p?i*n+a3+a4:p*k-2*(k-n)*(p-s)+a3+a4
i=2*r
a3=r*h
a4=m*d
r=i<p?i*m+a3+a4:p*k-2*(k-m)*(p-r)+a3+a4
i=2*q
h=q*h
d=l*d
q=i<p?i*l+h+d:p*k-2*(k-l)*(p-q)+h+d
break
case 12:s=Math.abs(s-n)
r=Math.abs(r-m)
q=Math.abs(q-l)
break
case 13:s=n-s
r=m-r
q=l-q
break
case 14:s=s!==0?n/s:0
r=r!==0?m/r:0
q=q!==0?l/q:0
break}a5=1-p
a6=p+k*a5
a7=a6>0?1/a6:0
o.sah((s*p+n*k*a5)*a7)
o.sai((r*p+m*k*a5)*a7)
o.saj((q*p+l*k*a5)*a7)
o.sa1(a6)
return a8},
qg(a,b,c,d,e,f,g){var s,r,q,p,o,n,m=Math.min(d,e),l=Math.min(f,g),k=Math.max(d,e),j=Math.max(f,g)
if(k<0||j<0||m>=a.gJ()||l>=a.gE())return a
s=Math.max(m,0)
r=Math.max(l,0)
q=Math.min(k,a.gJ()-1)
p=Math.min(j,a.gE()-1)
o=a.a.br(0,s,r,q-s+1,p-r+1)
for(n=o.a;o.F();)n.ba(c)
return a},
c7(a){if(a.gJ()<1||a.gE()<1||a.a==null)throw A.e(A.j("Cannot encode an empty image"))},
O(a,b){var s,r,q
try{r=a.$0()
return r}catch(q){s=A.aS(q)
if(s instanceof A.hu)throw q
throw A.e(A.j("Invalid image data: "+A.y(s)))}},
rC(a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=b2<16384,a5=a8>b0?b0:a8
for(s=1;s<=a5;)s=s<<1>>>0
s=s>>>1
r=s>>>1
q=A.k([0,0],t.t)
for(p=a6.length,o=s,s=r;s>=1;o=s,s=r){n=a7+b1*(b0-o)
m=b1*s
l=b1*o
k=a9*s
j=a9*o
for(i=(a8&s)>>>0!==0,h=a9*(a8-o),g=a7;g<=n;g+=l){f=g+h
for(e=g;e<=f;e+=j){d=e+k
c=e+m
b=c+k
if(a4){if(!(e>=0&&e<p))return A.a(a6,e)
a=a6[e]
if(!(c>=0&&c<p))return A.a(a6,c)
A.ev(a,a6[c],q)
a0=q[0]
a1=q[1]
if(!(d>=0&&d<p))return A.a(a6,d)
a=a6[d]
if(!(b>=0&&b<p))return A.a(a6,b)
A.ev(a,a6[b],q)
a2=q[0]
a3=q[1]
A.ev(a0,a2,q)
a=q[0]
a6.$flags&2&&A.b(a6)
a6[e]=a
a6[d]=q[1]
A.ev(a1,a3,q)
a=q[0]
a6.$flags&2&&A.b(a6)
a6[c]=a
a6[b]=q[1]}else{if(!(e>=0&&e<p))return A.a(a6,e)
a=a6[e]
if(!(c>=0&&c<p))return A.a(a6,c)
A.ew(a,a6[c],q)
a0=q[0]
a1=q[1]
if(!(d>=0&&d<p))return A.a(a6,d)
a=a6[d]
if(!(b>=0&&b<p))return A.a(a6,b)
A.ew(a,a6[b],q)
a2=q[0]
a3=q[1]
A.ew(a0,a2,q)
a=q[0]
a6.$flags&2&&A.b(a6)
a6[e]=a
a6[d]=q[1]
A.ew(a1,a3,q)
a=q[0]
a6.$flags&2&&A.b(a6)
a6[c]=a
a6[b]=q[1]}}if(i){c=e+m
if(a4){if(!(e>=0&&e<p))return A.a(a6,e)
a=a6[e]
if(!(c>=0&&c<p))return A.a(a6,c)
A.ev(a,a6[c],q)
a0=q[0]
a=q[1]
a6.$flags&2&&A.b(a6)
a6[c]=a}else{if(!(e>=0&&e<p))return A.a(a6,e)
a=a6[e]
if(!(c>=0&&c<p))return A.a(a6,c)
A.ew(a,a6[c],q)
a0=q[0]
a=q[1]
a6.$flags&2&&A.b(a6)
a6[c]=a}a6.$flags&2&&A.b(a6)
if(!(e>=0&&e<p))return A.a(a6,e)
a6[e]=a0}}if((b0&s)>>>0!==0){f=g+h
for(e=g;e<=f;e+=j){d=e+k
if(a4){if(!(e>=0&&e<p))return A.a(a6,e)
i=a6[e]
if(!(d>=0&&d<p))return A.a(a6,d)
A.ev(i,a6[d],q)
a0=q[0]
i=q[1]
a6.$flags&2&&A.b(a6)
a6[d]=i}else{if(!(e>=0&&e<p))return A.a(a6,e)
i=a6[e]
if(!(d>=0&&d<p))return A.a(a6,d)
A.ew(i,a6[d],q)
a0=q[0]
i=q[1]
a6.$flags&2&&A.b(a6)
a6[d]=i}a6.$flags&2&&A.b(a6)
if(!(e>=0&&e<p))return A.a(a6,e)
a6[e]=a0}}r=s>>>1}},
ev(a,b,c){var s,r,q,p,o=$.aw()
o.$flags&2&&A.b(o)
o[0]=a
s=$.aK()
if(0>=s.length)return A.a(s,0)
r=s[0]
o[0]=b
q=s[0]
p=r+(q&1)+B.a.j(q,1)
B.c.i(c,0,p)
B.c.i(c,1,p-q)},
ew(a,b,c){var s=a-B.a.j(b,1)&65535
B.c.i(c,1,s)
B.c.i(c,0,b+s-32768&65535)},
wR(a){var s,r,q,p,o,n,m=a.toLowerCase()
if(B.p.bo(m,".jpg")||B.p.bo(m,".jpeg")){s=new Uint8Array(64)
r=new Uint8Array(64)
q=new Float32Array(64)
p=new Float32Array(64)
o=new Int32Array(64)
n=new Int32Array(64)
s=new A.jY(s,r,q,p,o,n,new Int32Array(2048))
s.e=s.dh(B.cq,B.ap)
s.f=s.dh(B.bV,B.ap)
s.r=s.dh(B.bz,B.bJ)
s.w=s.dh(B.bO,B.c4)
s.lg()
s.iR(100)
return s}if(B.p.bo(m,".png"))return A.te()
if(B.p.bo(m,".tga"))return new A.kS()
if(B.p.bo(m,".gif"))return new A.jB()
if(B.p.bo(m,".tif")||B.p.bo(m,".tiff"))return new A.kW()
if(B.p.bo(m,".bmp"))return new A.jd()
if(B.p.bo(m,".ico"))return new A.jI()
if(B.p.bo(m,".cur"))return new A.jh()
if(B.p.bo(m,".pvr"))return new A.kH()
if(B.p.bo(m,".webp"))return new A.lz()
if(B.p.bo(m,".ff"))return new A.ju()
return null},
wQ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=268435456,d=A.p5(!0,f)
if(d.aY(a))return d
s=A.nw(f)
if(s.aY(a))return s
r=new A.jx(e)
if(r.aY(a))return r
q=new A.lu(e)
if(q.aY(a))return q
p=new A.kT(e)
if(p.h9(A.w(a,!1,f,0),!0)!=null)return p
o=new A.kw(e)
if(o.aY(a))return o
if(A.rB(a))return new A.jn(e)
n=A.rf(!1,f)
if(n.aY(a))return n
m=new A.hk(e)
if(m.aY(a))return m
l=new A.kq(e)
l.b=A.w(a,!1,f,0)
if(A.pd(l.ee())!==B.aD)return l
k=new A.kO(e)
j=A.w(a,!1,f,0)
i=k.a=new A.fn(B.aE)
i.bv(j)
if(i.im())return k
h=new A.jE(e)
if(h.aY(a))return h
g=new A.kD(e)
if(g.aY(a))return g
return f},
qd(a){var s=A.wQ(a)
return s==null?null:s.bg(a,null)},
wO(a,b){var s=A.wR(a)
if(s==null)return null
return s.bH(b)},
xc(b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
if($.nT==null){s=new Uint8Array(768)
for(r=0;r<256;++r){q=256+r
if(!(q<768))return A.a(s,q)
s[q]=r}for(r=256;r<512;++r){q=256+r
if(!(q<768))return A.a(s,q)
s[q]=255}$.nT=s}for(q=b4.length,p=b7.$flags|0,r=0;r<64;++r){o=b5+r
if(!(o<q))return A.a(b4,o)
o=b4[o]
n=b3[r]
p&2&&A.b(b7)
if(!(r<64))return A.a(b7,r)
b7[r]=o*n}for(m=0,r=0;r<8;++r,m+=8){q=1+m
if(!(q<64))return A.a(b7,q)
o=b7[q]
n=!1
if(o===0){l=2+m
if(!(l<64))return A.a(b7,l)
if(b7[l]===0){l=3+m
if(!(l<64))return A.a(b7,l)
if(b7[l]===0){l=4+m
if(!(l<64))return A.a(b7,l)
if(b7[l]===0){l=5+m
if(!(l<64))return A.a(b7,l)
if(b7[l]===0){l=6+m
if(!(l<64))return A.a(b7,l)
if(b7[l]===0){n=7+m
if(!(n<64))return A.a(b7,n)
n=b7[n]===0}}}}}}if(n){if(!(m<64))return A.a(b7,m)
q=B.a.j(5793*b7[m]+512,10)
k=(q&2147483647)-((q&2147483648)>>>0)
p&2&&A.b(b7)
if(!(m<64))return A.a(b7,m)
b7[m]=k
q=m+1
if(!(q<64))return A.a(b7,q)
b7[q]=k
q=m+2
if(!(q<64))return A.a(b7,q)
b7[q]=k
q=m+3
if(!(q<64))return A.a(b7,q)
b7[q]=k
q=m+4
if(!(q<64))return A.a(b7,q)
b7[q]=k
q=m+5
if(!(q<64))return A.a(b7,q)
b7[q]=k
q=m+6
if(!(q<64))return A.a(b7,q)
b7[q]=k
q=m+7
if(!(q<64))return A.a(b7,q)
b7[q]=k
continue}if(!(m<64))return A.a(b7,m)
n=B.a.j(5793*b7[m]+128,8)
j=(n&2147483647)-((n&2147483648)>>>0)
n=4+m
if(!(n<64))return A.a(b7,n)
l=B.a.j(5793*b7[n]+128,8)
i=(l&2147483647)-((l&2147483648)>>>0)
l=2+m
if(!(l<64))return A.a(b7,l)
h=b7[l]
g=6+m
if(!(g<64))return A.a(b7,g)
f=b7[g]
e=7+m
if(!(e<64))return A.a(b7,e)
d=b7[e]
c=B.a.j(2896*(o-d)+128,8)
b=(c&2147483647)-((c&2147483648)>>>0)
d=B.a.j(2896*(o+d)+128,8)
a=(d&2147483647)-((d&2147483648)>>>0)
d=3+m
if(!(d<64))return A.a(b7,d)
o=b7[d]<<4
a0=(o&2147483647)-((o&2147483648)>>>0)
o=5+m
if(!(o<64))return A.a(b7,o)
c=b7[o]<<4
a1=(c&2147483647)-((c&2147483648)>>>0)
c=B.a.j(j-i+1,1)
k=(c&2147483647)-((c&2147483648)>>>0)
c=B.a.j(j+i+1,1)
j=(c&2147483647)-((c&2147483648)>>>0)
c=B.a.j(h*3784+f*1567+128,8)
c=(c&2147483647)-((c&2147483648)>>>0)
a2=B.a.j(h*1567-f*3784+128,8)
h=(a2&2147483647)-((a2&2147483648)>>>0)
a2=B.a.j(b-a1+1,1)
a2=(a2&2147483647)-((a2&2147483648)>>>0)
a3=B.a.j(b+a1+1,1)
b=(a3&2147483647)-((a3&2147483648)>>>0)
a3=B.a.j(a+a0+1,1)
a3=(a3&2147483647)-((a3&2147483648)>>>0)
a4=B.a.j(a-a0+1,1)
a0=(a4&2147483647)-((a4&2147483648)>>>0)
a4=B.a.j(j-c+1,1)
a4=(a4&2147483647)-((a4&2147483648)>>>0)
c=B.a.j(j+c+1,1)
j=(c&2147483647)-((c&2147483648)>>>0)
c=B.a.j(k-h+1,1)
c=(c&2147483647)-((c&2147483648)>>>0)
a5=B.a.j(k+h+1,1)
i=(a5&2147483647)-((a5&2147483648)>>>0)
a5=B.a.j(b*2276+a3*3406+2048,12)
k=(a5&2147483647)-((a5&2147483648)>>>0)
a3=B.a.j(b*3406-a3*2276+2048,12)
b=(a3&2147483647)-((a3&2147483648)>>>0)
a3=B.a.j(a0*799+a2*4017+2048,12)
a3=(a3&2147483647)-((a3&2147483648)>>>0)
a2=B.a.j(a0*4017-a2*799+2048,12)
a0=(a2&2147483647)-((a2&2147483648)>>>0)
p&2&&A.b(b7)
if(!(m<64))return A.a(b7,m)
b7[m]=j+k
if(!(e<64))return A.a(b7,e)
b7[e]=j-k
if(!(q<64))return A.a(b7,q)
b7[q]=i+a3
if(!(g<64))return A.a(b7,g)
b7[g]=i-a3
if(!(l<64))return A.a(b7,l)
b7[l]=c+a0
if(!(o<64))return A.a(b7,o)
b7[o]=c-a0
if(!(d<64))return A.a(b7,d)
b7[d]=a4+b
if(!(n<64))return A.a(b7,n)
b7[n]=a4-b}for(r=0;r<8;++r){a6=8+r
a7=16+r
a8=24+r
a9=32+r
b0=40+r
b1=48+r
b2=56+r
q=b7[a6]
if(q===0&&b7[a7]===0&&b7[a8]===0&&b7[a9]===0&&b7[b0]===0&&b7[b1]===0&&b7[b2]===0){q=B.a.j(5793*b7[r]+8192,14)
k=(q&2147483647)-((q&2147483648)>>>0)
p&2&&A.b(b7)
if(!(r<64))return A.a(b7,r)
b7[r]=k
if(!(a6<64))return A.a(b7,a6)
b7[a6]=k
if(!(a7<64))return A.a(b7,a7)
b7[a7]=k
if(!(a8<64))return A.a(b7,a8)
b7[a8]=k
if(!(a9<64))return A.a(b7,a9)
b7[a9]=k
if(!(b0<64))return A.a(b7,b0)
b7[b0]=k
if(!(b1<64))return A.a(b7,b1)
b7[b1]=k
if(!(b2<64))return A.a(b7,b2)
b7[b2]=k
continue}o=B.a.j(5793*b7[r]+2048,12)
j=(o&2147483647)-((o&2147483648)>>>0)
o=B.a.j(5793*b7[a9]+2048,12)
i=(o&2147483647)-((o&2147483648)>>>0)
h=b7[a7]
f=b7[b1]
o=b7[b2]
n=B.a.j(2896*(q-o)+2048,12)
b=(n&2147483647)-((n&2147483648)>>>0)
o=B.a.j(2896*(q+o)+2048,12)
a=(o&2147483647)-((o&2147483648)>>>0)
a0=b7[a8]
a1=b7[b0]
o=B.a.j(j-i+1,1)
k=(o&2147483647)-((o&2147483648)>>>0)
o=B.a.j(j+i+1,1)
j=(o&2147483647)-((o&2147483648)>>>0)
o=B.a.j(h*3784+f*1567+2048,12)
q=(o&2147483647)-((o&2147483648)>>>0)
o=B.a.j(h*1567-f*3784+2048,12)
h=(o&2147483647)-((o&2147483648)>>>0)
o=B.a.j(b-a1+1,1)
o=(o&2147483647)-((o&2147483648)>>>0)
n=B.a.j(b+a1+1,1)
b=(n&2147483647)-((n&2147483648)>>>0)
n=B.a.j(a+a0+1,1)
n=(n&2147483647)-((n&2147483648)>>>0)
l=B.a.j(a-a0+1,1)
a0=(l&2147483647)-((l&2147483648)>>>0)
l=B.a.j(j-q+1,1)
l=(l&2147483647)-((l&2147483648)>>>0)
q=B.a.j(j+q+1,1)
j=(q&2147483647)-((q&2147483648)>>>0)
q=B.a.j(k-h+1,1)
q=(q&2147483647)-((q&2147483648)>>>0)
g=B.a.j(k+h+1,1)
i=(g&2147483647)-((g&2147483648)>>>0)
g=B.a.j(b*2276+n*3406+2048,12)
k=(g&2147483647)-((g&2147483648)>>>0)
n=B.a.j(b*3406-n*2276+2048,12)
b=(n&2147483647)-((n&2147483648)>>>0)
n=B.a.j(a0*799+o*4017+2048,12)
n=(n&2147483647)-((n&2147483648)>>>0)
o=B.a.j(a0*4017-o*799+2048,12)
a0=(o&2147483647)-((o&2147483648)>>>0)
p&2&&A.b(b7)
if(!(r<64))return A.a(b7,r)
b7[r]=j+k
if(!(b2<64))return A.a(b7,b2)
b7[b2]=j-k
b7[a6]=i+n
b7[b1]=i-n
b7[a7]=q+a0
b7[b0]=q-a0
b7[a8]=l+b
b7[a9]=l-b}for(q=$.nT,p=b6.$flags|0,r=0;r<64;++r){q.toString
o=B.a.j(b7[r]+8,4)
o=384+((o&2147483647)-((o&2147483648)>>>0))
if(!(o>=0&&o<768))return A.a(q,o)
o=q[o]
p&2&&A.b(b6)
if(!(r<64))return A.a(b6,r)
b6[r]=o}},
cr(a,b){return(a&65535)*b+((a>>>16)*b&65535)*65536>>>0},
x8(d1,d2,d3,d4,d5,d6,d7,d8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=d8.a,c6=d8.b,c7=d8.c,c8=d1.b,c9=c8.length,d0=c9<=5
for(s=0;s<c9;++s){r=c8[s]
d0=d0&&r>=1&&r<c5}q=d3.length
if(q<c5||d4.length<c5||d5.length<c5||d6.length<c5||d1.a.length!==c5||d2.gio().length<=4095||!d0)throw A.e(A.aM("optimalCover needs "+c5+" of every array",null))
p=c5+1
o=new Float64Array(p)
B.r.a6(o,1,p,1/0)
n=new Uint16Array(p)
m=new Uint8Array(p)
l=d2.gio()
k=d1.a
j=new Float64Array(c9)
for(s=0;s<c9;++s){i=d2.ia(c8[s],d7)
if(!(s<c9))return A.a(j,s)
j[s]=i}h=new Int32Array(c9)
g=1+c9
for(i=l.length,f=d4.length,e=d5.length,d=d6.length,c=k.length,b=d2.a,a=b.length,a0=d2.b,a1=a0.length,a2=d2.c,a3=a2.length,a4=d2.d,a5=a4.length,a6=0;a6<c5;a6=b3){a7=o[a6]
if(!(a6<f))return A.a(d4,a6)
a8=d4[a6]
if(!(a8<a))return A.a(b,a8)
a8=b[a8]
if(!(a6<q))return A.a(d3,a6)
a9=d3[a6]
if(!(a9<a1))return A.a(a0,a9)
a9=a0[a9]
if(!(a6<e))return A.a(d5,a6)
b0=d5[a6]
if(!(b0<a3))return A.a(a2,b0)
b0=a2[b0]
if(!(a6<d))return A.a(d6,a6)
b1=d6[a6]
if(!(b1<a5))return A.a(a4,b1)
b2=a7+(a8+a9+b0+a4[b1])
b3=a6+1
if(b2<o[b3]){if(!(b3<p))return A.a(o,b3)
o[b3]=b2
if(!(b3<p))return A.a(n,b3)
n[b3]=1}for(b4=0;b4<g;++b4){if(b4===0){if(!(a6<c))return A.a(k,a6)
b5=k[a6]
b6=b5&4095
if(b6<3)continue
b7=a7+d2.ia(b5>>>12,d7)}else{s=b4-1
if(!(s>=0))return A.a(c8,s)
r=c8[s]
if(a6<r)continue
if(h[s]<=a6){a8=d4[a6]
a9=a6-r
if(!(a9>=0&&a9<f))return A.a(d4,a9)
b0=!0
if(a8===d4[a9]){a8=d3[a6]
if(!(a9<q))return A.a(d3,a9)
if(a8===d3[a9]){a8=d5[a6]
if(!(a9<e))return A.a(d5,a9)
if(a8===d5[a9]){a8=d6[a6]
if(!(a9<d))return A.a(d6,a9)
a9=a8!==d6[a9]
a8=a9}else a8=b0}else a8=b0}else a8=b0
if(a8)continue
b8=b3
for(;;){a8=!1
if(b8<c5){if(!(b8<f))return A.a(d4,b8)
a9=d4[b8]
b0=b8-r
if(!(b0>=0&&b0<f))return A.a(d4,b0)
if(a9===d4[b0]){if(!(b8<q))return A.a(d3,b8)
a9=d3[b8]
if(!(b0<q))return A.a(d3,b0)
if(a9===d3[b0]){if(!(b8<e))return A.a(d5,b8)
a9=d5[b8]
if(!(b0<e))return A.a(d5,b0)
if(a9===d5[b0]){if(!(b8<d))return A.a(d6,b8)
a8=d6[b8]
if(!(b0<d))return A.a(d6,b0)
b0=a8===d6[b0]
a8=b0}}}}if(!a8)break;++b8}if(!(s<c9))return A.a(h,s)
h[s]=b8}b9=h[s]-a6
b6=b9>4095?4095:b9
if(b6<3)continue
b7=a7+j[s]}c0=b6<16?b6:16
for(c1=3;c1<=c0;++c1){if(!(c1<i))return A.a(l,c1)
s=b7+l[c1]
a8=a6+c1
if(!(a8<p))return A.a(o,a8)
if(s<o[a8]){if(!(a8<p))return A.a(o,a8)
o[a8]=s
if(!(a8<p))return A.a(n,a8)
n[a8]=c1
if(!(a8<p))return A.a(m,a8)
m[a8]=b4}}if(b6>c0){if(!(b6<i))return A.a(l,b6)
s=b7+l[b6]
a8=a6+b6
if(!(a8<p))return A.a(o,a8)
if(s<o[a8]){if(!(a8<p))return A.a(o,a8)
o[a8]=s
if(!(a8<p))return A.a(n,a8)
n[a8]=b6
if(!(a8<p))return A.a(m,a8)
m[a8]=b4}}}}for(q=c7.$flags|0,i=c6.$flags|0,c2=c5;c2>0;c2=c3){if(!(c2<p))return A.a(n,c2)
c1=n[c2]
c3=c2-c1
i&2&&A.b(c6)
if(!(c3>=0&&c3<c6.length))return A.a(c6,c3)
c6[c3]=c1
c4=m[c2]
if(c4===0){if(!(c3<c))return A.a(k,c3)
f=k[c3]>>>12}else{f=c4-1
if(!(f>=0&&f<c9))return A.a(c8,f)
f=c8[f]}q&2&&A.b(c7)
if(!(c3<c7.length))return A.a(c7,c3)
c7[c3]=f}},
c4(a,b){return((a^b)>>>1&2139062143)+((a&b)>>>0)},
pL(a,b,c){var s,r,q,p,o=(a>>>24)+(b>>>24)-(c>>>24)
if(o<0)s=0
else s=o>255?255:o
o=(a>>>16&255)+(b>>>16&255)-(c>>>16&255)
if(o<0)r=0
else r=o>255?255:o
o=(a>>>8&255)+(b>>>8&255)-(c>>>8&255)
if(o<0)q=0
else q=o>255?255:o
o=(a&255)+(b&255)-(c&255)
if(o<0)p=0
else p=o>255?255:o
return(s<<24|r<<16|q<<8|p)>>>0},
pM(a,b,c){var s,r,q,p,o=A.c4(a,b),n=o>>>24
n+=B.a.V(n-(c>>>24),2)
if(n<0)s=0
else s=n>255?255:n
n=o>>>16&255
n+=B.a.V(n-(c>>>16&255),2)
if(n<0)r=0
else r=n>255?255:n
n=o>>>8&255
n+=B.a.V(n-(c>>>8&255),2)
if(n<0)q=0
else q=n>255?255:n
n=o&255
n+=B.a.V(n-(c&255),2)
if(n<0)p=0
else p=n>255?255:n
return(s<<24|r<<16|q<<8|p)>>>0},
mt(a,b,c){return Math.abs(b-c)-Math.abs(a-c)},
q_(a,b,c){return A.mt(a>>>24,b>>>24,c>>>24)+A.mt(a>>>16&255,b>>>16&255,c>>>16&255)+A.mt(a>>>8&255,b>>>8&255,c>>>8&255)+A.mt(a&255,b&255,c&255)<=0?a:b},
xa(a,b,c,d,e){switch(a){case 0:return 4278190080
case 1:return b
case 2:return c
case 3:return e
case 4:return d
case 5:return A.c4(A.c4(b,e),c)
case 6:return A.c4(b,d)
case 7:return A.c4(b,c)
case 8:return A.c4(d,c)
case 9:return A.c4(c,e)
case 10:return A.c4(A.c4(b,d),A.c4(c,e))
case 11:return A.q_(c,b,d)
case 12:return A.pL(b,c,d)
default:return A.pM(b,c,d)}},
xi(b5,b6,b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=A.G(b8*b9,11,!1,t.p),b3=new Int32Array(14),b4=new Uint32Array(14)
for(s=b5.length,r=0;r<b9;++r)for(q=r*b8,p=r*c0,o=p+c0,n=0;n<b8;++n){m=n*c0
l=B.a.H(m+c0,0,b6)
k=B.a.H(o,0,b7)
B.u.a6(b3,0,14,0)
j=p===0?1:p
i=m===0?1:m
for(h=j;h<k;++h){g=h*b6
for(f=i;f<l;++f){e=g+f
if(!(e>=0&&e<s))return A.a(b5,e)
d=b5[e]
c=e-1
if(!(c>=0))return A.a(b5,c)
c=b5[c]
b=e-b6
if(!(b>=0&&b<s))return A.a(b5,b)
a=b5[b]
a0=b-1
if(!(a0>=0))return A.a(b5,a0)
a0=b5[a0];++b
if(!(b<s))return A.a(b5,b)
b=b5[b]
a1=((c^a0)>>>1&2139062143)+((c&a0)>>>0)
a2=((a^b)>>>1&2139062143)+((a&b)>>>0)
b4[0]=4278190080
b4[1]=c
b4[2]=a
b4[3]=b
b4[4]=a0
b=((c^b)>>>1&2139062143)+((c&b)>>>0)
b4[5]=((b^a)>>>1&2139062143)+((b&a)>>>0)
b4[6]=a1
b4[7]=((c^a)>>>1&2139062143)+((c&a)>>>0)
b4[8]=((a0^a)>>>1&2139062143)+((a0&a)>>>0)
b4[9]=a2
b4[10]=((a1^a2)>>>1&2139062143)+((a1&a2)>>>0)
b4[11]=A.q_(a,c,a0)
b4[12]=A.pL(c,a,a0)
b4[13]=A.pM(c,a,a0)
for(c=d>>>8,b=d>>>16,a=d>>>24,a3=0;a3<14;++a3){a0=b3[a3]
a4=b4[a3]
a5=a-(a4>>>24)&255
a6=a5<128?a5:256-a5
a5=b-(a4>>>16)&255
a7=a5<128?a5:256-a5
a5=c-(a4>>>8)&255
a8=a5<128?a5:256-a5
a5=d-a4&255
a4=a5<128?a5:256-a5
if(!(a3<14))return A.a(b3,a3)
b3[a3]=a0+(a6+a7+a8+a4)}}}a9=b3[0]
for(b0=0,a3=1;a3<14;++a3){b1=b3[a3]
if(b1<a9){a9=b1
b0=a3}}B.c.i(b2,q+n,b0)}return b2},
wy(a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=B.a.gev(a9)-1
for(s=a1.length,r=b0.length,q=a5.$flags|0,p=a2.$flags|0,o=a3.$flags|0,n=a4.$flags|0,m=0;m<a7;++m){l=m*a6
k=B.a.a3(m,a0)*a8
for(j=m===0,i=0;i<a6;++i){h=l+i
if(j)if(i===0)g=4278190080
else{f=h-1
if(!(f>=0&&f<s))return A.a(a1,f)
g=a1[f]}else{f=h-a6
if(i===0){if(!(f>=0&&f<s))return A.a(a1,f)
g=a1[f]}else{e=k+B.a.a3(i,a0)
if(!(e>=0&&e<r))return A.a(b0,e)
e=b0[e]
d=h-1
if(!(d>=0&&d<s))return A.a(a1,d)
d=a1[d]
if(!(f>=0&&f<s))return A.a(a1,f)
c=a1[f]
b=f-1
if(!(b>=0))return A.a(a1,b)
b=a1[b];++f
if(!(f<s))return A.a(a1,f)
g=A.xa(e,d,c,b,a1[f])}}if(!(h>=0&&h<s))return A.a(a1,h)
a=a1[h]
q&2&&A.b(a5)
if(!(h<a5.length))return A.a(a5,h)
a5[h]=(a>>>24)-(g>>>24)&255
p&2&&A.b(a2)
if(!(h<a2.length))return A.a(a2,h)
a2[h]=(a>>>16)-(g>>>16)&255
o&2&&A.b(a3)
if(!(h<a3.length))return A.a(a3,h)
a3[h]=(a>>>8)-(g>>>8)&255
n&2&&A.b(a4)
if(!(h<a4.length))return A.a(a4,h)
a4[h]=a-g&255}}},
y2(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=b*c,i=A.G(280,0,!1,t.p)
for(s=d.length,r=0;r<s;++r){q=d[r]
if(!(q<280))return A.a(i,q)
B.c.i(i,q,i[q]+1)}p=A.ee(i,280,15)
o=A.ef(new Int32Array(A.o(p)),280)
a.W(0,1)
A.h0(a,280,p)
a.W(1,1)
a.W(0,1)
a.W(0,1)
a.W(0,1)
a.W(1,1)
a.W(0,1)
a.W(0,1)
a.W(0,1)
a.W(1,1)
a.W(0,1)
a.W(1,1)
a.W(255,8)
a.W(1,1)
a.W(0,1)
a.W(0,1)
a.W(0,1)
for(n=o.length,m=p.length,l=0;l<j;++l){if(!(l<s))return A.a(d,l)
q=d[l]
if(!(q<n))return A.a(o,q)
k=o[q]
if(!(q<m))return A.a(p,q)
a.W(k,p[q])}},
ux(a,b,c,d,e,f){A.uu(f,a,b,c,d,e,!0,f)},
uy(a,b,c,d,e,f){A.uv(f,a,b,c,d,e,!0,f)},
uw(a,b,c,d,e,f){A.ut(f,a,b,c,d,e,!0,f)},
e0(a,b,c,d,e){var s,r,q
if(e)for(s=0;s<d;++s){r=J.d(a.a,a.d+s)
q=J.d(b.a,b.d+s)
J.a1(c.a,c.d+s,r+q)}else for(s=0;s<d;++s){r=J.d(a.a,a.d+s)
q=J.d(b.a,b.d+s)
J.a1(c.a,c.d+s,r-q)}},
uu(a,b,c,d,e,f,g,h){var s,r,q=null,p=e*d,o=e+f,n=A.w(a,!1,q,p),m=A.w(h,!1,q,p),l=A.u(g?m:n,q,0)
if(e===0){m.i(0,0,J.d(n.a,n.d))
A.e0(A.u(n,q,1),l,A.u(m,q,1),b-1,g)
l.d+=d
n.d+=d
m.d+=d
e=1}for(s=-d,r=b-1;e<o;){A.e0(n,A.u(l,q,s),m,1,g)
A.e0(A.u(n,q,1),l,A.u(m,q,1),r,g);++e
l.d+=d
n.d+=d
m.d+=d}},
uv(a,b,c,d,e,f,g,h){var s=null,r=e*d,q=e+f,p=A.w(a,!1,s,r),o=A.w(h,!1,s,r),n=A.u(g?o:p,s,0)
if(e===0){o.i(0,0,J.d(p.a,p.d))
A.e0(A.u(p,s,1),n,A.u(o,s,1),b-1,g)
p.d+=d
o.d+=d
e=1}else n.d-=d
while(e<q){A.e0(p,n,o,b,g);++e
n.d+=d
p.d+=d
o.d+=d}},
ut(a,b,c,d,e,f,g,a0){var s,r,q,p,o,n,m=null,l=e*d,k=e+f,j=A.w(a,!1,m,l),i=A.w(a0,!1,m,l),h=A.u(g?i:j,m,0)
if(e===0){i.i(0,0,J.d(j.a,j.d))
A.e0(A.u(j,m,1),h,A.u(i,m,1),b-1,g)
h.d+=d
j.d+=d
i.d+=d
e=1}for(s=-d;e<k;){A.e0(j,A.u(h,m,s),i,1,g)
for(r=1;r<b;++r){q=r-d
p=J.d(h.a,h.d+(r-1))+J.d(h.a,h.d+q)-J.d(h.a,h.d+(q-1))
if((p&4294967040)>>>0===0)o=p
else o=p<0?0:255
q=J.d(j.a,j.d+r)
n=g?o:-o
J.a1(i.a,i.d+r,q+n)}++e
h.d+=d
j.d+=d
i.d+=d}},
bf(a){var s,r,q=a.a
if(q==null)return 0
s=a.gaN()*q.c
if((s&7)!==0)return 0
r=B.a.j(s,3)
return q.gau()===a.gJ()*r?r:0},
xj(a,b,c,d){var s,r,q,p,o,n,m
for(s=a.length,r=a.$flags|0,q=0;q<d;++q){p=b+q
if(!(p>=0&&p<s))return A.a(a,p)
o=a[p]
n=c+q
if(!(n>=0&&n<s))return A.a(a,n)
m=a[n]
r&2&&A.b(a)
a[p]=m
a[n]=o}},
qt(a,b,c,d){var s,r
for(s=b+(c-1)*d,r=b;r<s;r+=d,s-=d)A.xj(a,r,s,d)},
q6(a){var s,r="ifd0"
if(!a.gb0().k(0,r).a.af(274)||a.gb0().k(0,r).gbM()===1)return A.aP(a,!1,!1)
switch(a.gb0().k(0,r).gbM()){case 2:s=A.iX(A.aP(a,!1,!1))
break
case 3:s=A.wS(A.aP(a,!1,!1),B.dJ)
break
case 4:s=A.o2(A.aP(a,!1,!1))
break
case 5:s=A.iX(A.mB(a,90,B.C))
break
case 6:s=A.mB(a,90,B.C)
break
case 7:s=A.iX(A.mB(a,-90,B.C))
break
case 8:s=A.mB(a,-90,B.C)
break
default:s=A.aP(a,!1,!1)
break}s.e=A.ds(a.gb0())
s.gb0().k(0,r).sbM(null)
return s},
mB(b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=B.a.a7(b1,360)
b0=b0.gag()?b0:A.y0(b0)
if(b0.gag())b2=B.C
if(B.a.a7(a9,90)===0)switch(B.a.V(a9,90)){case 1:return A.wi(b0)
case 2:return A.wg(b0)
case 3:return A.wh(b0)
default:return A.aP(b0,!1,!1)}s=a9*3.141592653589793/180
r=Math.cos(s)
q=Math.sin(s)
p=b0.gJ()
o=b0.gJ()
n=b0.gE()
m=b0.gE()
l=0.5*b0.gJ()
k=0.5*b0.gE()
n=Math.abs(p*r)+Math.abs(n*q)
j=0.5*n
m=Math.abs(o*q)+Math.abs(m*r)
i=0.5*m
h=b0.ga8().length
for(p=t.g,g=b0.f,f=null,e=0;e<h;++e){d=b0.x
if(d===$)d=b0.x=A.k([],p)
if(!(e<d.length))return A.a(d,e)
c=d[e]
o=B.b.h(n)
b=A.ht(c,B.b.h(m),!0,o)
o=f==null
if(!o)f.aM(b)
if(o)f=b
a=c.f
if(a==null)a=g
if(a!=null){o=b.a
if(o!=null)o.cA(0,a)}for(o=b.a,o=o.gK(o);o.F();){a0=o.gR()
a1=a0.gbf()
a2=a0.gb9()
a3=a1-j
a4=a2-i
a5=l+a3*r+a4*q
a6=k-a3*q+a4*r
a3=!1
if(a5>=0)if(a6>=0){a4=c.a
a7=a4==null
a8=a7?null:a4.a
if(a5<(a8==null?0:a8)){a3=a7?null:a4.b
a3=a6<(a3==null?0:a3)}}if(a3)b.cq(a1,a2,c.eP(a5,a6,b2))}}f.toString
return f},
wi(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.ga8(),r=s.length,q=b,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
n=o.a
m=n==null
l=m?b:n.b
if(l==null)l=0
n=m?b:n.a
k=A.ht(o,n==null?0:n,!0,l)
n=q==null
if(!n)q.aM(k)
if(n)q=k
n=o.a
n=n==null?b:n.b
j=(n==null?0:n)-1
i=A.bf(o)
if(i>0&&A.bf(k)===i){n=o.a
m=n==null
l=m?b:n.a
h=-(l==null?0:l)*i
g=m?b:J.L(n.gu(n))
if(g==null){n=o.a
n=n==null?b:n.gu(n)
if(n==null)n=B.d.gu(new Uint8Array(0))
g=J.L(n)}n=k.a
f=n==null?b:J.L(n.gu(n))
if(f==null){n=k.a
n=n==null?b:n.gu(n)
if(n==null)n=B.d.gu(new Uint8Array(0))
f=J.L(n)}e=0
for(;;){n=k.a
m=n==null
l=m?b:n.b
if(!(e<(l==null?0:l)))break
l=o.a
l=l==null?b:l.a
if(l==null)l=0
d=m?b:n.a
if(d==null)d=0
n=m?b:n.a
if(n==null)n=0
A.nS(g,(j*l+e)*i,h,f,e*d*i,n,i);++e}continue}e=0
for(;;){n=k.a
n=n==null?b:n.b
if(!(e<(n==null?0:n)))break
c=0
for(;;){n=k.a
n=n==null?b:n.a
if(!(c<(n==null?0:n)))break
n=o.a
n=n==null?b:n.S(e,j-c,b)
k.cq(c,e,n==null?new A.F():n);++c}++e}}q.toString
return q},
wg(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
for(s=a.ga8(),r=s.length,q=c,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
n=o.a
m=n==null
l=m?c:n.a
k=(l==null?0:l)-1
n=m?c:n.b
j=(n==null?0:n)-1
i=A.aP(o,!0,!0)
n=q==null
if(!n)q.aM(i)
if(n)q=i
h=A.bf(o)
if(h>0&&A.bf(i)===h){n=o.a
m=n==null
l=m?c:n.a
if(l==null)l=0
g=m?c:n.b
f=l*(g==null?0:g)
n=m?c:J.L(n.gu(n))
if(n==null){n=o.a
n=n==null?c:n.gu(n)
if(n==null)n=B.d.gu(new Uint8Array(0))
n=J.L(n)}m=i.a
m=m==null?c:J.L(m.gu(m))
if(m==null){m=i.a
m=m==null?c:m.gu(m)
if(m==null)m=B.d.gu(new Uint8Array(0))
m=J.L(m)}A.nS(n,(f-1)*h,-h,m,0,f,h)
continue}e=0
for(;;){n=i.a
n=n==null?c:n.b
if(!(e<(n==null?0:n)))break
n=j-e
d=0
for(;;){m=i.a
m=m==null?c:m.a
if(!(d<(m==null?0:m)))break
m=o.a
m=m==null?c:m.S(k-d,n,c)
i.cq(d,e,m==null?new A.F():m);++d}++e}}q.toString
return q},
wh(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
for(s=a.ga8(),r=s.length,q=c,p=0;p<s.length;s.length===r||(0,A.I)(s),++p){o=s[p]
n=o.a
m=n==null
l=m?c:n.a
k=(l==null?0:l)-1
l=m?c:n.b
if(l==null)l=0
n=m?c:n.a
j=A.ht(o,n==null?0:n,!0,l)
n=q==null
if(!n)q.aM(j)
if(n)q=j
i=A.bf(o)
n=!1
if(i>0)if(A.bf(j)===i){n=o.a
n=n==null?c:n.a
if(n==null)n=0
m=a.a
m=m==null?c:m.a
n=n===(m==null?0:m)}if(n){n=o.a
m=n==null
l=m?c:n.a
h=(l==null?0:l)*i
g=m?c:J.L(n.gu(n))
if(g==null){n=o.a
n=n==null?c:n.gu(n)
if(n==null)n=B.d.gu(new Uint8Array(0))
g=J.L(n)}n=j.a
f=n==null?c:J.L(n.gu(n))
if(f==null){n=j.a
n=n==null?c:n.gu(n)
if(n==null)n=B.d.gu(new Uint8Array(0))
f=J.L(n)}e=0
for(;;){n=j.a
m=n==null
l=m?c:n.b
if(!(e<(l==null?0:l)))break
l=m?c:n.a
if(l==null)l=0
n=m?c:n.a
if(n==null)n=0
A.nS(g,(k-e)*i,h,f,e*l*i,n,i);++e}continue}e=0
for(;;){n=j.a
n=n==null?c:n.b
if(!(e<(n==null?0:n)))break
n=k-e
d=0
for(;;){m=j.a
m=m==null?c:m.a
if(!(d<(m==null?0:m)))break
m=o.a
m=m==null?c:m.S(n,d,c)
j.cq(d,e,m==null?new A.F():m);++d}++e}}q.toString
return q},
nS(a,b,c,d,e,f,g){var s,r,q,p,o,n
for(s=a.length,r=d.$flags|0,q=0;q<f;++q,b+=c)for(p=0;p<g;++p,e=o){o=e+1
n=b+p
if(!(n>=0&&n<s))return A.a(a,n)
n=a[n]
r&2&&A.b(d)
if(!(e>=0&&e<d.length))return A.a(d,e)
d[e]=n}},
fX(a,b,c,d,e,f,g,h,i,j,k){var s,r,q=i*j,p=(1-i-j+q)*e,o=(i-q)*f,n=(j-q)*g,m=q*h
if(o>p){s=o
r=b}else{s=p
r=a}if(n>s){s=n
r=c}if(m>s)r=d
return r+(p*(a-r)+o*(b-r)+n*(c-r)+m*(d-r))/k},
qb(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h=a2*a2,g=h*a2,f=a3*a3,e=f*a3,d=0.5*(-a2+2*h-g),c=3*g,b=1+0.5*(-5*h+c),a=0.5*(a2+4*h-c),a0=0.5*(-h+g)
for(c=a1.$flags|0,s=0.5*(-f+e),r=3*e,q=0.5*(a3+4*f-r),r=1+0.5*(-5*f+r),p=0.5*(-a3+2*f-e),o=0;o<4;++o){if(o===0)n=p
else if(o===1)n=r
else{m=o===2?q:s
n=m}l=o*4
if(!(l<16))return A.a(a1,l)
m=a1[l]
c&2&&A.b(a1)
if(!(l<16))return A.a(a1,l)
a1[l]=m*(n*d)
m=l+1
if(!(m<16))return A.a(a1,m)
k=a1[m]
if(!(m<16))return A.a(a1,m)
a1[m]=k*(n*b)
k=l+2
if(!(k<16))return A.a(a1,k)
m=a1[k]
if(!(k<16))return A.a(a1,k)
a1[k]=m*(n*a)
m=l+3
if(!(m<16))return A.a(a1,m)
k=a1[m]
if(!(m<16))return A.a(a1,m)
a1[m]=k*(n*a0)}for(j=0,i=1;i<16;++i){c=a1[i]
if(!(j>=0&&j<16))return A.a(a1,j)
if(c>a1[j])j=i}return j},
nY(a,b,c,d){var s,r,q
if(!(c<16))return A.a(a,c)
s=a[c]
for(r=0,q=0;q<16;++q)r+=b[q]*(a[q]-s)
return s+r/d},
qv(a){var s
if(a.gL()===B.e&&a.ga_()>=3)return a
s=a.dG(B.e,!0,a.ga_()===4?4:3)
s.z=a.z
return s},
mC(a){var s
a=(a&-a)>>>0
s=a!==0?31:32
if((a&65535)!==0)s-=16
if((a&16711935)!==0)s-=8
if((a&252645135)!==0)s-=4
if((a&858993459)!==0)s-=2
return(a&1431655765)!==0?s-1:s},
xl(a){var s
$.ot().i(0,0,a)
s=$.qZ()
if(0>=s.length)return A.a(s,0)
return s[0]},
qu(a,b,c,d){return(B.a.H(a,0,255)|B.a.H(b,0,255)<<8|B.a.H(c,0,255)<<16|B.a.H(d,0,255)<<24)>>>0},
bu(a,b,c){var s,r,q,p,o,n=b.gn(b),m=b.gL(),l=a.gO(),k=l==null?null:l.gL()
if(k==null)k=a.gL()
s=a.gn(a)
if(n===1){r=a.gn(a)>2?a.gaA():a.k(0,0)
b.i(0,0,A.eh(!B.cJ.cb(0,k)?B.b.b8(r):r,k,m))}else if(n===2){r=s>2?a.gaA():a.k(0,0)
b.i(0,0,A.eh(!B.cJ.cb(0,k)?B.b.b8(r):r,k,m))
b.i(0,1,A.eh(s===2?a.k(0,1):a.gv(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.i(0,q,A.eh(a.k(0,q),k,m))
else if(s===2){p=A.eh(a.k(0,0),k,m)
if(n===3){b.i(0,0,p)
b.i(0,1,p)
b.i(0,2,p)}else{c=A.eh(a.k(0,1),k,m)
b.i(0,0,p)
b.i(0,1,p)
b.i(0,2,p)
b.i(0,3,c)}}else{for(q=0;q<s;++q)b.i(0,q,A.eh(a.k(0,q),k,m))
o=s===1?b.k(0,0):0
for(q=s;q<n;++q)b.i(0,q,q===3?c:o)}return b},
aJ(a,b,c,d,e){var s,r,q=a.gO(),p=q==null?null:q.gL()
if(p==null)p=a.gL()
q=e==null
s=q?null:e.gL()
c=s==null?c:s
if(c==null)c=a.gL()
s=q?null:e.gn(e)
d=s==null?d:s
if(d==null)d=a.gn(a)
if(b==null)b=0
if(c===p&&d===a.gn(a)){if(q)return a.T()
e.ba(a)
return e}switch(c.a){case 3:if(q)r=new A.b5(new Uint8Array(d))
else r=e
return A.bu(a,r,b)
case 0:return A.bu(a,q?new A.cB(d,0):e,b)
case 1:return A.bu(a,q?new A.cD(d,0):e,b)
case 2:if(q){q=d<3?1:2
r=new A.cF(d,new Uint8Array(q))}else r=e
return A.bu(a,r,b)
case 4:if(q)r=new A.cC(new Uint16Array(d))
else r=e
return A.bu(a,r,b)
case 5:if(q)r=new A.cE(new Uint32Array(d))
else r=e
return A.bu(a,r,b)
case 6:if(q)r=new A.cz(new Int8Array(d))
else r=e
return A.bu(a,r,b)
case 7:if(q)r=new A.cx(new Int16Array(d))
else r=e
return A.bu(a,r,b)
case 8:if(q)r=new A.cy(new Int32Array(d))
else r=e
return A.bu(a,r,b)
case 9:if(q)r=new A.cu(new Uint16Array(d))
else r=e
return A.bu(a,r,b)
case 10:if(q)r=new A.cv(new Float32Array(d))
else r=e
return A.bu(a,r,b)
case 11:if(q)r=new A.cw(new Float64Array(d))
else r=e
return A.bu(a,r,b)}},
a4(a){return a.gn(a)<3?a.gp():0.299*a.gp()+0.587*a.gA()+0.114*a.gB()},
o0(a,b,c,d,e){var s=1-d/255
B.c.i(e,0,B.b.a4(255*(1-a/255)*s))
B.c.i(e,1,B.b.a4(255*(1-b/255)*s))
B.c.i(e,2,B.b.a4(255*(1-c/255)*s))},
K(a){var s,r,q,p=$.os()
p.$flags&2&&A.b(p)
p[0]=a
p=$.qY()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.Q==null)A.S()
r=s>>>23&511
p=$.oO.cR()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.rD(s)},
rD(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.a.aU(o+(B.a.X(1,s-1)-1)+(B.a.a3(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
S(){var s,r,q,p,o,n=$.Q
if(n!=null)return n
s=new Uint32Array(65536)
$.Q=J.ow(B.o.gu(s),0,null)
n=new Uint16Array(512)
$.oO.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.rE(r)
n=$.Q
n.toString
return n},
rE(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
tv(a){var s="[Matrix] "+a.a,r=a.c
if(r!=null)s+="\n"+r.G(0)
switch(a.d.a){case 0:A.bH(v.G.console).error("!!!CRITICAL!!! "+s)
break
case 1:A.bH(v.G.console).error(s)
break
case 2:A.bH(v.G.console).warn(s)
break
case 3:A.bH(v.G.console).info(s)
break
case 4:A.bH(v.G.console).debug(s)
break
case 5:A.bH(v.G.console).log(s)
break}},
x5(){return A.oc()}},B={}
var w=[A,J,B]
var $={}
A.nh.prototype={}
J.hy.prototype={
a0(a,b){return a===b},
gN(a){return A.ff(a)},
G(a){return"Instance of '"+A.i3(a)+"'"},
gb5(a){return A.c8(A.nV(this))}}
J.hL.prototype={
G(a){return String(a)},
gN(a){return a?519018:218159},
gb5(a){return A.c8(t.y)},
$iU:1,
$ial:1}
J.eM.prototype={
a0(a,b){return null==b},
G(a){return"null"},
gN(a){return 0},
$iU:1}
J.eO.prototype={$ia5:1}
J.ci.prototype={
gN(a){return 0},
G(a){return String(a)}}
J.hZ.prototype={}
J.dd.prototype={}
J.bS.prototype={
G(a){var s=a[$.qz()]
if(s==null)s=a[$.og()]
if(s==null)return this.j_(a)
return"JavaScript function for "+J.el(s)},
$ibL:1}
J.dH.prototype={
gN(a){return 0},
G(a){return String(a)}}
J.dI.prototype={
gN(a){return 0},
G(a){return String(a)}}
J.q.prototype={
C(a,b){A.au(a).c.a(b)
a.$flags&1&&A.b(a,29)
a.push(b)},
iv(a,b){var s
a.$flags&1&&A.b(a,"removeAt",1)
s=a.length
if(b>=s)throw A.e(A.nF(b,null))
return a.splice(b,1)[0]},
cz(a,b){var s
A.au(a).m("f<1>").a(b)
a.$flags&1&&A.b(a,"addAll",2)
if(Array.isArray(b)){this.js(a,b)
return}for(s=J.ek(b);s.F();)a.push(s.gR())},
js(a,b){var s,r
t.dG.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.e(A.aA(a))
for(r=0;r<s;++r)a.push(b[r])},
cj(a){a.$flags&1&&A.b(a,"clear","clear")
a.length=0},
cn(a,b,c){var s=A.au(a)
return new A.aW(a,s.ak(c).m("1(2)").a(b),s.m("@<1>").ak(c).m("aW<1,2>"))},
nq(a,b){var s,r=A.G(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.i(r,s,A.y(a[s]))
return r.join(b)},
iw(a,b){return A.dY(a,0,A.iU(b,"count",t.p),A.au(a).c)},
cd(a,b){return A.dY(a,b,null,A.au(a).c)},
eJ(a,b){var s,r,q
A.au(a).m("1(1,1)").a(b)
s=a.length
if(s===0)throw A.e(A.dE())
if(0>=s)return A.a(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.e(A.aA(a))}return r},
bB(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
gii(a){if(a.length>0)return a[0]
throw A.e(A.dE())},
geG(a){var s=a.length
if(s>0)return a[s-1]
throw A.e(A.dE())},
a6(a,b,c,d){var s
a.$flags&2&&A.b(a,"fillRange")
A.bq(b,c,a.length)
A.au(a).c.a(d)
for(s=b;s<c;++s)a[s]=d},
hP(a,b){var s,r
A.au(a).m("al(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.e(A.aA(a))}return!1},
eC(a,b){var s,r
A.au(a).m("al(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.e(A.aA(a))}return!0},
eX(a,b){var s,r,q,p,o,n=A.au(a)
n.m("h(1,1)?").a(b)
a.$flags&2&&A.b(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.vH()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.eQ()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.eg(b,2))
if(p>0)this.mg(a,p)},
eW(a){return this.eX(a,null)},
mg(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
cb(a,b){var s
for(s=0;s<a.length;++s)if(J.ca(a[s],b))return!0
return!1},
G(a){return A.ng(a,"[","]")},
gK(a){return new J.en(a,a.length,A.au(a).m("en<1>"))},
gN(a){return A.ff(a)},
gn(a){return a.length},
sn(a,b){a.$flags&1&&A.b(a,"set length","change the length of")
if(b<0)throw A.e(A.aE(b,0,null,"newLength",null))
if(b>a.length)A.au(a).c.a(null)
a.length=b},
k(a,b){if(!(b>=0&&b<a.length))throw A.e(A.mE(a,b))
return a[b]},
i(a,b,c){A.au(a).c.a(c)
a.$flags&2&&A.b(a)
if(!(b>=0&&b<a.length))throw A.e(A.mE(a,b))
a[b]=c},
iE(a,b){return new A.c2(a,b.m("c2<0>"))},
$iar:1,
$iC:1,
$if:1,
$ir:1}
J.hJ.prototype={
nN(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.i3(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.jS.prototype={}
J.en.prototype={
gR(){var s=this.d
return s==null?this.$ti.c.a(s):s},
F(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.I(q)
throw A.e(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iB:1}
J.dG.prototype={
bG(a,b){var s
A.nR(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gdJ(b)
if(this.gdJ(a)===s)return 0
if(this.gdJ(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gdJ(a){return a===0?1/a<0:a<0},
geT(a){var s
if(a>0)s=1
else s=a<0?-1:a
return s},
h(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.e(A.bs(""+a+".toInt()"))},
bc(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.e(A.bs(""+a+".ceil()"))},
b8(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.e(A.bs(""+a+".floor()"))},
a4(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.e(A.bs(""+a+".round()"))},
H(a,b,c){if(this.bG(b,c)>0)throw A.e(A.c6(b))
if(this.bG(a,b)<0)return b
if(this.bG(a,c)>0)return c
return a},
dN(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.e(A.aE(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.a(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.P(A.bs("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.a(p,1)
s=p[1]
if(3>=r)return A.a(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.p.dR("0",o)},
G(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gN(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
a7(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
U(a,b){A.nR(b)
if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.hq(a,b)},
V(a,b){return(a|0)===a?a/b|0:this.hq(a,b)},
hq(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.e(A.bs("Result of truncating division is "+A.y(s)+": "+A.y(a)+" ~/ "+b))},
X(a,b){if(b<0)throw A.e(A.c6(b))
return b>31?0:a<<b>>>0},
P(a,b){return b>31?0:a<<b>>>0},
aU(a,b){var s
if(b<0)throw A.e(A.c6(b))
if(a>0)s=this.az(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
j(a,b){var s
if(a>0)s=this.az(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
a3(a,b){if(0>b)throw A.e(A.c6(b))
return this.az(a,b)},
az(a,b){return b>31?0:a>>>b},
iT(a,b){if(b<0)throw A.e(A.c6(b))
return this.mp(a,b)},
mp(a,b){if(b>31)return 0
return a>>>b},
gb5(a){return A.c8(t.q)},
$ibj:1,
$iA:1,
$il:1}
J.dF.prototype={
geT(a){var s
if(a>0)s=1
else s=a<0?-1:a
return s},
be(a,b){var s=this.X(1,b-1)
return((a&s-1)>>>0)-((a&s)>>>0)},
gev(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.V(q,4294967296)
s+=32}return s-Math.clz32(q)},
gb5(a){return A.c8(t.p)},
$iU:1,
$ih:1}
J.eN.prototype={
gb5(a){return A.c8(t.Y)},
$iU:1}
J.cT.prototype={
bo(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.f_(a,r-s)},
iY(a,b,c){return a.substring(b,A.bq(b,c,a.length))},
f_(a,b){return this.iY(a,b,null)},
dR(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.e(B.df)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
nr(a,b){var s=a.length,r=b.length
if(s+r>s)s-=r
return a.lastIndexOf(b,s)},
bG(a,b){var s
A.bI(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
G(a){return a},
gN(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gb5(a){return A.c8(t.N)},
gn(a){return a.length},
$iar:1,
$iU:1,
$ibj:1,
$ipc:1,
$ia0:1}
A.iz.prototype={
C(a,b){var s
t.L.a(b)
s=t.D.b(b)?b:new Uint8Array(A.o(b))
B.c.C(this.b,s)
this.a=this.a+s.length},
ix(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.qO()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.c.cj(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.I)(s),++o,p=m){n=s[o]
m=p+n.length
B.d.aq(q,p,m,n)}l.a=0
B.c.cj(s)
return q},
gn(a){return this.a}}
A.dJ.prototype={
G(a){return"LateInitializationError: "+this.a}}
A.ag.prototype={
gn(a){return this.a.length},
k(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.kL.prototype={}
A.C.prototype={}
A.aD.prototype={
gK(a){var s=this
return new A.cX(s,s.gn(s),A.n(s).m("cX<aD.E>"))},
cn(a,b,c){var s=A.n(this)
return new A.aW(this,s.ak(c).m("1(aD.E)").a(b),s.m("@<aD.E>").ak(c).m("aW<1,2>"))},
eJ(a,b){var s,r,q,p=this
A.n(p).m("aD.E(aD.E,aD.E)").a(b)
s=p.gn(p)
if(s===0)throw A.e(A.dE())
r=p.bB(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.bB(0,q))
if(s!==p.gn(p))throw A.e(A.aA(p))}return r},
eD(a,b,c,d){var s,r,q,p=this
d.a(b)
A.n(p).ak(d).m("1(1,aD.E)").a(c)
s=p.gn(p)
for(r=b,q=0;q<s;++q){r=c.$2(r,p.bB(0,q))
if(s!==p.gn(p))throw A.e(A.aA(p))}return r}}
A.fm.prototype={
gkK(){var s=J.an(this.a),r=this.c
if(r==null||r>s)return s
return r},
gmt(){var s=J.an(this.a),r=this.b
if(r>s)return s
return r},
gn(a){var s,r=J.an(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
bB(a,b){var s=this,r=s.gmt()+b
if(b<0||r>=s.gkK())throw A.e(A.ne(b,s.gn(0),s,null,"index"))
return J.oy(s.a,r)},
cd(a,b){var s,r,q=this
A.dW(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.cI(q.$ti.m("cI<1>"))
return A.dY(q.a,s,r,q.$ti.c)},
nK(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.a7(n),l=m.gn(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.hK(0,n):J.p3(0,n)}r=A.G(s,m.bB(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.c.i(r,q,m.bB(n,o+q))
if(m.gn(n)<l)throw A.e(A.aA(p))}return r},
nJ(a){return this.nK(0,!0)}}
A.cX.prototype={
gR(){var s=this.d
return s==null?this.$ti.c.a(s):s},
F(){var s,r=this,q=r.a,p=J.a7(q),o=p.gn(q)
if(r.b!==o)throw A.e(A.aA(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.bB(q,s);++r.c
return!0},
$iB:1}
A.bT.prototype={
gK(a){var s=this.a
return new A.eS(s.gK(s),this.b,A.n(this).m("eS<1,2>"))},
gn(a){var s=this.a
return s.gn(s)}}
A.cH.prototype={$iC:1}
A.eS.prototype={
F(){var s=this,r=s.b
if(r.F()){s.a=s.c.$1(r.gR())
return!0}s.a=null
return!1},
gR(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iB:1}
A.aW.prototype={
gn(a){return J.an(this.a)},
bB(a,b){return this.b.$1(J.oy(this.a,b))}}
A.fB.prototype={
gK(a){return new A.fC(J.ek(this.a),this.b,this.$ti.m("fC<1>"))},
cn(a,b,c){var s=this.$ti
return new A.bT(this,s.ak(c).m("1(2)").a(b),s.m("@<1>").ak(c).m("bT<1,2>"))}}
A.fC.prototype={
F(){var s,r
for(s=this.a,r=this.b;s.F();)if(r.$1(s.gR()))return!0
return!1},
gR(){return this.a.gR()},
$iB:1}
A.cI.prototype={
gK(a){return B.d8},
gn(a){return 0},
cn(a,b,c){this.$ti.ak(c).m("1(2)").a(b)
return new A.cI(c.m("cI<0>"))}}
A.es.prototype={
F(){return!1},
gR(){throw A.e(A.dE())},
$iB:1}
A.c2.prototype={
gK(a){return new A.fD(J.ek(this.a),this.$ti.m("fD<1>"))}}
A.fD.prototype={
F(){var s,r
for(s=this.a,r=this.$ti.c;s.F();)if(r.b(s.gR()))return!0
return!1},
gR(){return this.$ti.c.a(this.a.gR())},
$iB:1}
A.aB.prototype={}
A.bY.prototype={
i(a,b,c){A.n(this).m("bY.E").a(c)
throw A.e(A.bs("Cannot modify an unmodifiable list"))},
av(a,b,c,d,e){A.n(this).m("f<bY.E>").a(d)
throw A.e(A.bs("Cannot modify an unmodifiable list"))},
aq(a,b,c,d){return this.av(0,b,c,d,0)},
a6(a,b,c,d){A.n(this).m("bY.E?").a(d)
throw A.e(A.bs("Cannot modify an unmodifiable list"))}}
A.e_.prototype={}
A.bt.prototype={$r:"+(1,2)",$s:1}
A.dp.prototype={
G(a){return A.nm(this)},
$ibn:1}
A.dq.prototype={
gn(a){return this.b.length},
gh_(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
af(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
k(a,b){if(!this.af(b))return null
return this.b[this.a[b]]},
bK(a,b){var s,r,q,p
this.$ti.m("~(1,2)").a(b)
s=this.gh_()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gcc(){return new A.fI(this.gh_(),this.$ti.m("fI<1>"))}}
A.fI.prototype={
gn(a){return this.a.length},
gK(a){var s=this.a
return new A.dh(s,s.length,this.$ti.m("dh<1>"))}}
A.dh.prototype={
gR(){var s=this.d
return s==null?this.$ti.c.a(s):s},
F(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iB:1}
A.aU.prototype={
ce(){var s=this,r=s.$map
if(r==null){r=new A.cU(s.$ti.m("cU<1,2>"))
A.qf(s.a,r)
s.$map=r}return r},
af(a){return this.ce().af(a)},
k(a,b){return this.ce().k(0,b)},
bK(a,b){this.$ti.m("~(1,2)").a(b)
this.ce().bK(0,b)},
gcc(){var s=this.ce()
return new A.cW(s,A.n(s).m("cW<1>"))},
gn(a){return this.ce().a}}
A.er.prototype={
C(a,b){A.n(this).c.a(b)
A.rr()}}
A.ez.prototype={
gn(a){return this.a.length},
gK(a){var s=this.a
return new A.dh(s,s.length,this.$ti.m("dh<1>"))},
ce(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.cU(o.$ti.m("cU<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
n.i(0,p,p)}o.$map=n}return n},
cb(a,b){return this.ce().af(b)}}
A.hx.prototype={
a0(a,b){if(b==null)return!1
return b instanceof A.dD&&this.a.a0(0,b.a)&&A.o4(this)===A.o4(b)},
gN(a){return A.kg(this.a,A.o4(this),B.F,B.F)},
G(a){var s=B.c.nq([A.c8(this.$ti.c)],", ")
return this.a.G(0)+" with "+("<"+s+">")}}
A.dD.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.x2(A.my(this.a),this.$ti)}}
A.fj.prototype={}
A.l2.prototype={
bL(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.f1.prototype={
G(a){return"Null check operator used on a null value"}}
A.hP.prototype={
G(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.ip.prototype={
G(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.kf.prototype={
G(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.et.prototype={}
A.fQ.prototype={
G(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ibb:1}
A.az.prototype={
G(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.qx(r==null?"unknown":r)+"'"},
$ibL:1,
gnU(){return this},
$C:"$1",
$R:1,
$D:null}
A.h7.prototype={$C:"$0",$R:0}
A.h8.prototype={$C:"$2",$R:2}
A.ik.prototype={}
A.ii.prototype={
G(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.qx(s)+"'"}}
A.dm.prototype={
a0(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.dm))return!1
return this.$_target===b.$_target&&this.a===b.a},
gN(a){return(A.iZ(this.a)^A.ff(this.$_target))>>>0},
G(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.i3(this.a)+"'")}}
A.ih.prototype={
G(a){return"RuntimeError: "+this.a}}
A.bm.prototype={
gn(a){return this.a},
gcc(){return new A.cW(this,A.n(this).m("cW<1>"))},
af(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.nl(a)},
nl(a){var s=this.d
if(s==null)return!1
return this.d3(this.fI(s,a),a)>=0},
k(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.nm(b)},
nm(a){var s,r,q=this.d
if(q==null)return null
s=this.fI(q,a)
r=this.d3(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.n(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.f7(s==null?q.b=q.eg():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.f7(r==null?q.c=q.eg():r,b,c)}else q.no(b,c)},
no(a,b){var s,r,q,p,o=this,n=A.n(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.eg()
r=o.dI(a)
q=s[r]
if(q==null)s[r]=[o.eh(a,b)]
else{p=o.d3(q,a)
if(p>=0)q[p].b=b
else q.push(o.eh(a,b))}},
cp(a,b){var s=this
if(typeof b=="string")return s.he(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.he(s.c,b)
else return s.nn(b)},
nn(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.dI(a)
r=n[s]
q=o.d3(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.hw(p)
if(r.length===0)delete n[s]
return p.b},
bK(a,b){var s,r,q=this
A.n(q).m("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.e(A.aA(q))
s=s.c}},
f7(a,b,c){var s,r=A.n(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.eh(b,c)
else s.b=c},
he(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.hw(s)
delete a[b]
return s.b},
h1(){this.r=this.r+1&1073741823},
eh(a,b){var s=this,r=A.n(s),q=new A.k5(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.h1()
return q},
hw(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.h1()},
dI(a){return J.aT(a)&1073741823},
fI(a,b){return a[this.dI(b)]},
d3(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.ca(a[r].a,b))return r
return-1},
G(a){return A.nm(this)},
eg(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ik4:1}
A.k5.prototype={}
A.cW.prototype={
gn(a){return this.a.a},
gK(a){var s=this.a
return new A.Z(s,s.r,s.e,this.$ti.m("Z<1>"))}}
A.Z.prototype={
gR(){return this.d},
F(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.aA(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iB:1}
A.eQ.prototype={
gn(a){return this.a.a},
gK(a){var s=this.a
return new A.ah(s,s.r,s.e,this.$ti.m("ah<1>"))}}
A.ah.prototype={
gR(){return this.d},
F(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.aA(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iB:1}
A.cV.prototype={
gn(a){return this.a.a},
gK(a){var s=this.a
return new A.eP(s,s.r,s.e,this.$ti.m("eP<1,2>"))}}
A.eP.prototype={
gR(){var s=this.d
s.toString
return s},
F(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.aA(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.cj(s.a,s.b,r.$ti.m("cj<1,2>"))
r.c=s.c
return!0}},
$iB:1}
A.cU.prototype={
dI(a){return A.wI(a)&1073741823},
d3(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.ca(a[r].a,b))return r
return-1}}
A.mL.prototype={
$1(a){return this.a(a)},
$S:28}
A.mM.prototype={
$2(a,b){return this.a(a,b)},
$S:24}
A.mN.prototype={
$1(a){return this.a(A.bI(a))},
$S:38}
A.co.prototype={
G(a){return this.hs(!1)},
hs(a){var s,r,q,p,o,n=this.kU(),m=this.fJ(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.pg(o):l+A.y(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
kU(){var s,r=this.$s
while($.m6.length<=r)B.c.C($.m6,null)
s=$.m6[r]
if(s==null){s=this.jS()
B.c.i($.m6,r,s)}return s},
jS(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.bR(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.c.i(j,q,r[s])}}j=A.dL(j,!1,k)
j.$flags=3
return j}}
A.e6.prototype={
fJ(){return[this.a,this.b]},
a0(a,b){if(b==null)return!1
return b instanceof A.e6&&this.$s===b.$s&&J.ca(this.a,b.a)&&J.ca(this.b,b.b)},
gN(a){return A.kg(this.$s,this.a,this.b,B.F)}}
A.lP.prototype={
cR(){var s=this.b
if(s===this)throw A.e(A.k1(this.a))
return s}}
A.cY.prototype={
gcD(a){return a.byteLength},
gb5(a){return B.mg},
cZ(a,b,c){A.aH(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
hX(a){return this.cZ(a,0,null)},
hU(a,b,c){var s
A.aH(a,b,c)
s=new Int8Array(a,b)
return s},
dF(a,b,c){A.aH(a,b,c)
c=B.a.V(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
hV(a){return this.dF(a,0,null)},
hS(a,b,c){A.aH(a,b,c)
c=B.a.V(a.byteLength-b,2)
return new Int16Array(a,b,c)},
hW(a,b,c){A.aH(a,b,c)
if(c==null)c=B.a.V(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
hT(a,b,c){A.aH(a,b,c)
c=B.a.V(a.byteLength-b,4)
return new Int32Array(a,b,c)},
hR(a,b,c){A.aH(a,b,c)
c=B.a.V(a.byteLength-b,4)
return new Float32Array(a,b,c)},
hQ(a,b,c){A.aH(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
$iU:1,
$icY:1,
$ih6:1}
A.eY.prototype={
gu(a){if(((a.$flags|0)&2)!==0)return new A.iN(a.buffer)
else return a.buffer},
li(a,b,c,d){var s=A.aE(b,0,c,d,null)
throw A.e(s)},
fk(a,b,c,d){if(b>>>0!==b||b>c)this.li(a,b,c,d)}}
A.iN.prototype={
gcD(a){return this.a.byteLength},
cZ(a,b,c){var s=A.tc(this.a,b,c)
s.$flags=3
return s},
hX(a){return this.cZ(0,0,null)},
hU(a,b,c){var s=A.t7(this.a,b,c)
s.$flags=3
return s},
dF(a,b,c){var s=A.t9(this.a,b,c)
s.$flags=3
return s},
hV(a){return this.dF(0,0,null)},
hS(a,b,c){var s=A.t5(this.a,b,c)
s.$flags=3
return s},
hW(a,b,c){var s=A.tb(this.a,b,c)
s.$flags=3
return s},
hT(a,b,c){var s=A.t6(this.a,b,c)
s.$flags=3
return s},
hR(a,b,c){var s=A.t4(this.a,b,c)
s.$flags=3
return s},
hQ(a,b,c){var s=A.t2(this.a,b,c)
s.$flags=3
return s},
$ih6:1}
A.hT.prototype={
gb5(a){return B.mh},
$iU:1,
$in6:1}
A.ak.prototype={
gn(a){return a.length},
hk(a,b,c,d,e){var s,r,q
t.dO.a(d)
s=a.length
this.fk(a,b,s,"start")
this.fk(a,c,s,"end")
if(b>c)throw A.e(A.aE(b,0,c,null,null))
r=c-b
if(e<0)throw A.e(A.aM(e,null))
q=d.length
if(q-e<r)throw A.e(A.kM("Not enough elements"))
if(e!==0||q!==r)d=d.subarray(e,e+r)
a.set(d,b)},
$iar:1,
$iaV:1}
A.ck.prototype={
k(a,b){A.c5(b,a,a.length)
return a[b]},
i(a,b,c){A.iP(c)
a.$flags&2&&A.b(a)
A.c5(b,a,a.length)
a[b]=c},
av(a,b,c,d,e){t.id.a(d)
a.$flags&2&&A.b(a,5)
if(t.dQ.b(d)){this.hk(a,b,c,d,e)
return}this.f1(a,b,c,d,e)},
aq(a,b,c,d){return this.av(a,b,c,d,0)},
$iC:1,
$if:1,
$ir:1}
A.aX.prototype={
i(a,b,c){A.m(c)
a.$flags&2&&A.b(a)
A.c5(b,a,a.length)
a[b]=c},
av(a,b,c,d,e){t.fm.a(d)
a.$flags&2&&A.b(a,5)
if(t.aj.b(d)){this.hk(a,b,c,d,e)
return}this.f1(a,b,c,d,e)},
aq(a,b,c,d){return this.av(a,b,c,d,0)},
$iC:1,
$if:1,
$ir:1}
A.eT.prototype={
gb5(a){return B.mi},
$iU:1,
$ijw:1}
A.eU.prototype={
gb5(a){return B.mj},
$iU:1,
$iex:1}
A.eV.prototype={
gb5(a){return B.mk},
k(a,b){A.c5(b,a,a.length)
return a[b]},
bP(a,b,c){return new Int16Array(a.subarray(b,A.iR(b,c,a.length)))},
$iU:1,
$icS:1}
A.eW.prototype={
gb5(a){return B.ml},
k(a,b){A.c5(b,a,a.length)
return a[b]},
$iU:1,
$ijQ:1}
A.eX.prototype={
gb5(a){return B.mm},
k(a,b){A.c5(b,a,a.length)
return a[b]},
$iU:1,
$ijR:1}
A.eZ.prototype={
gb5(a){return B.mo},
k(a,b){A.c5(b,a,a.length)
return a[b]},
$iU:1,
$iim:1}
A.f_.prototype={
gb5(a){return B.mp},
k(a,b){A.c5(b,a,a.length)
return a[b]},
$iU:1,
$ibG:1}
A.f0.prototype={
gb5(a){return B.mq},
gn(a){return a.length},
k(a,b){A.c5(b,a,a.length)
return a[b]},
$iU:1,
$il4:1}
A.cZ.prototype={
gb5(a){return B.mr},
gn(a){return a.length},
k(a,b){A.c5(b,a,a.length)
return a[b]},
bP(a,b,c){return new Uint8Array(a.subarray(b,A.iR(b,c,a.length)))},
iW(a,b){return this.bP(a,b,null)},
$iU:1,
$icZ:1,
$ib_:1}
A.fK.prototype={}
A.fL.prototype={}
A.fM.prototype={}
A.fN.prototype={}
A.br.prototype={
m(a){return A.fU(v.typeUniverse,this,a)},
ak(a){return A.pG(v.typeUniverse,this,a)}}
A.iE.prototype={}
A.iM.prototype={
G(a){return A.aI(this.a,null)}}
A.iC.prototype={
G(a){return this.a}}
A.e8.prototype={$ibF:1}
A.lM.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:16}
A.lL.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:39}
A.lN.prototype={
$0(){this.a.$0()},
$S:18}
A.lO.prototype={
$0(){this.a.$0()},
$S:18}
A.ma.prototype={
jq(a,b){if(self.setTimeout!=null)self.setTimeout(A.eg(new A.mb(this,b),0),a)
else throw A.e(A.bs("`setTimeout()` not found."))}}
A.mb.prototype={
$0(){this.b.$0()},
$S:3}
A.ix.prototype={
ex(a){var s,r=this,q=r.$ti
q.m("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.fd(a)
else{s=r.a
if(q.m("cL<1>").b(a))s.fj(a)
else s.fp(a)}},
ey(a,b){var s
if(b==null)b=A.j6(a)
s=this.a
if(this.b)s.e0(new A.b3(a,b))
else s.dW(new A.b3(a,b))}}
A.ml.prototype={
$1(a){return this.a.$2(0,a)},
$S:9}
A.mm.prototype={
$2(a,b){this.a.$2(1,new A.et(a,t.l.a(b)))},
$S:43}
A.mw.prototype={
$2(a,b){this.a(A.m(a),b)},
$S:29}
A.b3.prototype={
G(a){return A.y(this.a)},
$iY:1,
gcJ(){return this.b}}
A.iA.prototype={
ey(a,b){var s=this.a
if((s.a&30)!==0)throw A.e(A.kM("Future already completed"))
s.dW(A.vG(a,b))},
i4(a){return this.ey(a,null)}}
A.fE.prototype={
ex(a){var s,r=this.$ti
r.m("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.e(A.kM("Future already completed"))
s.fd(r.m("1/").a(a))}}
A.dg.prototype={
nt(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.eu(s,t.nU.a(this.d),a.a,t.y,t.K)},
nf(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.f.b(q))p=l.mi(l,q,m,a.b,o,n,t.l)
else p=l.eu(l,t.e.a(q),m,o,n)
try{o=r.$ti.m("2/").a(p)
return o}catch(s){if(t.do.b(A.aS(s))){if((r.c&1)!==0)throw A.e(A.aM("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.e(A.aM("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.ai.prototype={
iz(a,b,c){var s,r,q,p=this.$ti
p.ak(c).m("1/(2)").a(a)
s=$.a6
if(s===B.a6){if(b!=null&&!t.f.b(b)&&!t.e.b(b))throw A.e(A.n5(b,"onError",u.c))}else{r=p.c
a=s.hd(s,c.m("@<0/>").ak(r).m("1(2)").a(a),c.m("0/"),r)
if(b!=null)b=A.w1(b,s)}q=new A.ai(s,c.m("ai<0>"))
r=b==null?1:3
this.dV(new A.dg(q,r,a,b,p.m("@<1>").ak(c).m("dg<1,2>")))
return q},
hr(a,b,c){var s,r=this.$ti
r.ak(c).m("1/(2)").a(a)
s=new A.ai($.a6,c.m("ai<0>"))
this.dV(new A.dg(s,19,a,b,r.m("@<1>").ak(c).m("dg<1,2>")))
return s},
mn(a){this.a=this.a&1|16
this.c=a},
dg(a){this.a=a.a&30|this.a&1
this.c=a.c},
dV(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.c.a(r.c)
if((s.a&24)===0){s.dV(a)
return}r.dg(s)}q=r.b
q.cU(q,new A.lS(r,a))}},
h6(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.c.a(m.c)
if((n.a&24)===0){n.h6(a)
return}m.dg(n)}l.a=m.dB(a)
s=m.b
s.cU(s,new A.lW(l,m))}},
dA(){var s=t.F.a(this.c)
this.c=null
return this.dB(s)},
dB(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
fp(a){var s,r=this
r.$ti.c.a(a)
s=r.dA()
r.a=8
r.c=a
A.e3(r,s)},
jQ(a){var s=this.dA()
this.dg(a)
A.e3(this,s)},
e0(a){var s=this.dA()
this.mn(a)
A.e3(this,s)},
fd(a){var s=this.$ti
s.m("1/").a(a)
if(s.m("cL<1>").b(a)){this.fj(a)
return}this.jx(a)},
jx(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.cU(s,new A.lU(r,a))},
fj(a){A.nJ(this.$ti.m("cL<1>").a(a),this,!1)
return},
dW(a){var s
this.a^=2
s=this.b
s.cU(s,new A.lT(this,a))},
$icL:1}
A.lS.prototype={
$0(){A.e3(this.a,this.b)},
$S:3}
A.lW.prototype={
$0(){A.e3(this.b,this.a.a)},
$S:3}
A.lV.prototype={
$0(){A.nJ(this.a.a,this.b,!0)},
$S:3}
A.lU.prototype={
$0(){this.a.fp(this.b)},
$S:3}
A.lT.prototype={
$0(){this.a.e0(this.b)},
$S:3}
A.lZ.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.hf(p,t.mY.a(q.d),t.z)}catch(o){s=A.aS(o)
r=A.c9(o)
if(k.c&&t.u.a(k.b.a.c).a===s){q=k.a
q.c=t.u.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.j6(q)
n=k.a
n.c=new A.b3(q,p)
q=n}q.b=!0
return}if(j instanceof A.ai&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.u.a(j.c)
q.b=!0}return}if(j instanceof A.ai){m=k.b.a
l=new A.ai(m.b,m.$ti)
j.iz(new A.m_(l,m),new A.m0(l),t.x)
q=k.a
q.c=l
q.b=!1}},
$S:3}
A.m_.prototype={
$1(a){this.a.jQ(this.b)},
$S:16}
A.m0.prototype={
$2(a,b){A.iQ(a)
t.l.a(b)
this.a.e0(new A.b3(a,b))},
$S:52}
A.lY.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.eu(l,o.m("2/(1)").a(p.d),m,o.m("2/"),n)}catch(k){s=A.aS(k)
r=A.c9(k)
q=s
p=r
if(p==null)p=A.j6(q)
o=this.a
o.c=new A.b3(q,p)
o.b=!0}},
$S:3}
A.lX.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.u.a(l.a.a.c)
p=l.b
if(p.a.nt(s)&&p.a.e!=null){p.c=p.a.nf(s)
p.b=!1}}catch(o){r=A.aS(o)
q=A.c9(o)
p=t.u.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.j6(p)
m=l.b
m.c=new A.b3(p,n)
p=m}p.b=!0}},
$S:3}
A.iy.prototype={}
A.iK.prototype={}
A.lJ.prototype={
mO(a,b){return new A.lK(this,this.mf(this,b.m("0()").a(a),b),b)},
fS(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.we(b,c)
return}r=s.geM()
q=r.gnY()
p=$.a6
try{$.a6=q
s.nd(r,r.gei(),a,b,c)
$.a6=p}catch(m){o=A.aS(m)
n=A.c9(m)
$.a6=p
l=b===o?c:n
q.fS(r,o,l)}},
hf(a,b,c){var s,r,q
c.m("0()").a(b)
r=$.a6
if(r===a)return b.$0()
s=r
$.a6=a
try{r=b.$0()
return r}finally{$.a6=s}q=null.geM()
return null.o_(q,q.gei(),a,b)},
eu(a,b,c,d,e){var s,r,q
d.m("@<0>").ak(e).m("1(2)").a(b)
e.a(c)
r=$.a6
if(r===a)return b.$1(c)
s=r
$.a6=a
try{r=b.$1(c)
return r}finally{$.a6=s}q=null.geM()
return null.nd(q,q.gei(),a,b,c)},
mi(a,b,c,d,e,f,g){var s,r,q
e.m("@<0>").ak(f).ak(g).m("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.a6
if(r===a)return b.$2(c,d)
s=r
$.a6=a
try{r=b.$2(c,d)
return r}finally{$.a6=s}q=null.geM()
return null.o0(q,q.gei(),a,b,c,d)},
mf(a,b,c){c.m("0()").a(b)
return b},
hd(a,b,c,d){c.m("@<0>").ak(d).m("1(2)").a(b)
return b},
hc(a,b,c,d,e){c.m("@<0>").ak(d).ak(e).m("1(2,3)").a(b)
return b},
kL(a,b,c){return null},
cU(a,b){A.wf(a,t.M.a(b))
return}}
A.lK.prototype={
$0(){var s=this.a
return s.hf(s,this.b,this.c)},
$S(){return this.c.m("0()")}}
A.ms.prototype={
$0(){A.rv(this.a,this.b)},
$S:3}
A.fF.prototype={
gn(a){return this.a},
gcc(){return new A.fG(this,this.$ti.m("fG<1>"))},
af(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.jU(a)},
jU(a){var s=this.d
if(s==null)return!1
return this.cM(this.fo(s,a),a)>=0},
k(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.pv(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.pv(q,b)
return r}else return this.l_(b)},
l_(a){var s,r,q=this.d
if(q==null)return null
s=this.fo(q,a)
r=this.cM(s,a)
return r<0?null:s[r+1]},
i(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.fn(s==null?m.b=A.nK():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.fn(r==null?m.c=A.nK():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.nK()
p=A.iZ(b)&1073741823
o=q[p]
if(o==null){A.nL(q,p,[b,c]);++m.a
m.e=null}else{n=m.cM(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
bK(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.m("~(1,2)").a(b)
s=m.fs()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.k(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.e(A.aA(m))}},
fs(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.G(i.a,null,!1,t.z)
s=i.b
r=0
if(s!=null){q=Object.getOwnPropertyNames(s)
p=q.length
for(o=0;o<p;++o){h[r]=q[o];++r}}n=i.c
if(n!=null){q=Object.getOwnPropertyNames(n)
p=q.length
for(o=0;o<p;++o){h[r]=+q[o];++r}}m=i.d
if(m!=null){q=Object.getOwnPropertyNames(m)
p=q.length
for(o=0;o<p;++o){l=m[q[o]]
k=l.length
for(j=0;j<k;j+=2){h[r]=l[j];++r}}}return i.e=h},
fn(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.nL(a,b,c)},
fo(a,b){return a[A.iZ(b)&1073741823]}}
A.e4.prototype={
cM(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.fG.prototype={
gn(a){return this.a.a},
gK(a){var s=this.a
return new A.fH(s,s.fs(),this.$ti.m("fH<1>"))}}
A.fH.prototype={
gR(){var s=this.d
return s==null?this.$ti.c.a(s):s},
F(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.e(A.aA(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iB:1}
A.di.prototype={
gK(a){var s=this,r=new A.fJ(s,s.r,A.n(s).m("fJ<1>"))
r.c=s.e
return r},
gn(a){return this.a},
C(a,b){var s,r,q=this
A.n(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.fm(s==null?q.b=A.nN():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.fm(r==null?q.c=A.nN():r,b)}else return q.jr(b)},
jr(a){var s,r,q,p=this
A.n(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.nN()
r=p.jT(a)
q=s[r]
if(q==null)s[r]=[p.e_(a)]
else{if(p.cM(q,a)>=0)return!1
q.push(p.e_(a))}return!0},
fm(a,b){A.n(this).c.a(b)
if(t.nF.a(a[b])!=null)return!1
a[b]=this.e_(b)
return!0},
e_(a){var s=this,r=new A.iH(A.n(s).c.a(a))
if(s.e==null)s.e=s.f=r
else s.f=s.f.b=r;++s.a
s.r=s.r+1&1073741823
return r},
jT(a){return J.aT(a)&1073741823},
cM(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.ca(a[r].a,b))return r
return-1}}
A.iH.prototype={}
A.fJ.prototype={
gR(){var s=this.d
return s==null?this.$ti.c.a(s):s},
F(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.e(A.aA(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.m("1?").a(r.a)
s.c=r.b
return!0}},
$iB:1}
A.k6.prototype={
$2(a,b){this.a.i(0,this.b.a(a),this.c.a(b))},
$S:54}
A.J.prototype={
gK(a){return new A.cX(a,this.gn(a),A.b2(a).m("cX<J.E>"))},
bB(a,b){return this.k(a,b)},
iE(a,b){return new A.c2(a,b.m("c2<0>"))},
cn(a,b,c){var s=A.b2(a)
return new A.aW(a,s.ak(c).m("1(J.E)").a(b),s.m("@<J.E>").ak(c).m("aW<1,2>"))},
cd(a,b){return A.dY(a,b,null,A.b2(a).m("J.E"))},
iw(a,b){return A.dY(a,0,A.iU(b,"count",t.p),A.b2(a).m("J.E"))},
bP(a,b,c){var s,r=this.gn(a)
if(c==null)c=r
A.bq(b,c,r)
A.bq(b,c,this.gn(a))
s=A.b2(a).m("J.E")
s=A.v(A.dY(a,b,c,s),s)
return s},
a6(a,b,c,d){var s,r,q=A.b2(a)
q.m("J.E?").a(d)
s=d==null?q.m("J.E").a(d):d
A.bq(b,c,this.gn(a))
for(r=b;r<c;++r)this.i(a,r,s)},
av(a,b,c,d,e){var s,r,q
A.b2(a).m("f<J.E>").a(d)
A.bq(b,c,this.gn(a))
s=c-b
if(s===0)return
A.dW(e,"skipCount")
r=J.a7(d)
if(e+s>r.gn(d))throw A.e(A.rP())
if(e<b)for(q=s-1;q>=0;--q)this.i(a,b+q,r.k(d,e+q))
else for(q=0;q<s;++q)this.i(a,b+q,r.k(d,e+q))},
aq(a,b,c,d){return this.av(a,b,c,d,0)},
dc(a,b,c){A.b2(a).m("f<J.E>").a(c)
this.aq(a,b,b+J.an(c),c)},
G(a){return A.ng(a,"[","]")},
$iC:1,
$if:1,
$ir:1}
A.as.prototype={
bK(a,b){var s,r,q,p=A.n(this)
p.m("~(as.K,as.V)").a(b)
for(s=this.gcc(),s=s.gK(s),p=p.m("as.V");s.F();){r=s.gR()
q=this.k(0,r)
b.$2(r,q==null?p.a(q):q)}},
gn(a){var s=this.gcc()
return s.gn(s)},
G(a){return A.nm(this)},
$ibn:1}
A.ka.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.y(a)
r.a=(r.a+=s)+": "
s=A.y(b)
r.a+=s},
$S:55}
A.cm.prototype={
cz(a,b){var s
A.n(this).m("f<1>").a(b)
for(s=b.gK(b);s.F();)this.C(0,s.gR())},
cn(a,b,c){var s=A.n(this)
return new A.cH(this,s.ak(c).m("1(2)").a(b),s.m("@<1>").ak(c).m("cH<1,2>"))},
G(a){return A.ng(this,"{","}")},
$iC:1,
$if:1}
A.fP.prototype={}
A.mg.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:14}
A.mf.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:14}
A.md.prototype={
cB(a){var s,r,q=a.length,p=A.bq(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.e(A.n5(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.mc.prototype={
cB(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bq(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.e(A.oP("Invalid value in input: "+p,null,null))
return this.jW(a,0,r)}}return A.ij(a,0,r)},
jW(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.dR((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.dn.prototype={}
A.hc.prototype={}
A.he.prototype={}
A.hQ.prototype={
cC(a){var s
t.L.a(a)
s=B.dU.cB(a)
return s}}
A.k3.prototype={}
A.k2.prototype={}
A.iq.prototype={
mW(a,b){t.L.a(a)
return(b===!0?B.mt:B.ms).cB(a)}}
A.ir.prototype={
cB(a){return new A.iO(this.a).ft(t.L.a(a),0,null,!0)}}
A.iO.prototype={
ft(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.bq(b,c,a.length)
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.uZ(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.uY(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.e4(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.v_(o)
l.b=0
throw A.e(A.oP(m,a,p+l.c))}return n},
e4(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.a.V(b+c,2)
r=q.e4(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.e4(a,s,c,d)}return q.n0(a,b,c,d)},
n0(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.fl(""),d=b+1,c=a.length
if(!(b>=0&&b<c))return A.a(a,b)
s=a[b]
A:for(r=k.a;;){for(;;d=o){if(!(s>=0&&s<256))return A.a(j,s)
q=j.charCodeAt(s)&31
f=g<=32?s&61694>>>q:(s&63|f<<6)>>>0
p=g+q
if(!(p>=0&&p<144))return A.a(i,p)
g=i.charCodeAt(p)
if(g===0){p=A.dR(f)
e.a+=p
if(d===a0)break A
break}else if((g&1)!==0){if(r)switch(g){case 69:case 67:p=A.dR(h)
e.a+=p
break
case 65:p=A.dR(h)
e.a+=p;--d
break
default:p=A.dR(h)
e.a=(e.a+=p)+p
break}else{k.b=g
k.c=d-1
return""}g=0}if(d===a0)break A
o=d+1
if(!(d>=0&&d<c))return A.a(a,d)
s=a[d]}o=d+1
if(!(d>=0&&d<c))return A.a(a,d)
s=a[d]
if(s<128){for(;;){if(!(o<a0)){n=a0
break}m=o+1
if(!(o>=0&&o<c))return A.a(a,o)
s=a[o]
if(s>=128){n=m-1
o=m
break}o=m}if(n-d<20)for(l=d;l<n;++l){if(!(l<c))return A.a(a,l)
p=A.dR(a[l])
e.a+=p}else{p=A.ij(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.dR(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.cG.prototype={
a0(a,b){var s
if(b==null)return!1
s=!1
if(b instanceof A.cG)if(this.a===b.a)s=this.b===b.b
return s},
gN(a){return A.kg(this.a,this.b,B.F,B.F)},
bG(a,b){var s
t.cs.a(b)
s=B.a.bG(this.a,b.a)
if(s!==0)return s
return B.a.bG(this.b,b.b)},
G(a){var s=this,r=A.rs(A.tr(s)),q=A.hd(A.tp(s)),p=A.hd(A.tl(s)),o=A.hd(A.tm(s)),n=A.hd(A.to(s)),m=A.hd(A.tq(s)),l=A.oK(A.tn(s)),k=s.b,j=k===0?"":A.oK(k)
return r+"-"+q+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"},
$ibj:1}
A.lQ.prototype={
G(a){return this.ac()}}
A.Y.prototype={
gcJ(){return A.tk(this)}}
A.h2.prototype={
G(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.jm(s)
return"Assertion failed"}}
A.bF.prototype={}
A.bi.prototype={
ge8(){return"Invalid argument"+(!this.a?"(s)":"")},
ge7(){return""},
G(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.y(p),n=s.ge8()+q+o
if(!s.a)return n
return n+s.ge7()+": "+A.jm(s.geE())},
geE(){return this.b}}
A.bV.prototype={
geE(){return A.pP(this.b)},
ge8(){return"RangeError"},
ge7(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.y(q):""
else if(q==null)s=": Not greater than or equal to "+A.y(r)
else if(q>r)s=": Not in inclusive range "+A.y(r)+".."+A.y(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.y(r)
return s}}
A.hv.prototype={
geE(){return A.m(this.b)},
ge8(){return"RangeError"},
ge7(){if(A.m(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$ibV:1,
gn(a){return this.f}}
A.fp.prototype={
G(a){return"Unsupported operation: "+this.a}}
A.io.prototype={
G(a){return"UnimplementedError: "+this.a}}
A.dX.prototype={
G(a){return"Bad state: "+this.a}}
A.ha.prototype={
G(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.jm(s)+"."}}
A.hV.prototype={
G(a){return"Out of Memory"},
gcJ(){return null},
$iY:1}
A.fk.prototype={
G(a){return"Stack Overflow"},
gcJ(){return null},
$iY:1}
A.lR.prototype={
G(a){return"Exception: "+this.a}}
A.bx.prototype={
G(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.c
return q!=null?r+(" (at offset "+A.y(q)+")"):r}}
A.f.prototype={
cn(a,b,c){var s=A.n(this)
return A.rZ(this,s.ak(c).m("1(f.E)").a(b),s.m("f.E"),c)},
eD(a,b,c,d){var s,r
d.a(b)
A.n(this).ak(d).m("1(1,f.E)").a(c)
for(s=this.gK(this),r=b;s.F();)r=c.$2(r,s.gR())
return r},
eC(a,b){var s
A.n(this).m("al(f.E)").a(b)
for(s=this.gK(this);s.F();)if(!b.$1(s.gR()))return!1
return!0},
gn(a){var s,r=this.gK(this)
for(s=0;r.F();)++s
return s},
bB(a,b){var s,r
A.dW(b,"index")
s=this.gK(this)
for(r=b;s.F();){if(r===0)return s.gR();--r}throw A.e(A.ne(b,b-r,this,null,"index"))},
G(a){return A.rQ(this,"(",")")}}
A.cj.prototype={
G(a){return"MapEntry("+A.y(this.a)+": "+A.y(this.b)+")"}}
A.at.prototype={
gN(a){return A.M.prototype.gN.call(this,0)},
G(a){return"null"}}
A.M.prototype={$iM:1,
a0(a,b){return this===b},
gN(a){return A.ff(this)},
G(a){return"Instance of '"+A.i3(this)+"'"},
gb5(a){return A.wX(this)},
toString(){return this.G(this)}}
A.iL.prototype={
G(a){return""},
$ibb:1}
A.fl.prototype={
gn(a){return this.a.length},
G(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.hg.prototype={
G(a){return"Expando:null"}}
A.ke.prototype={
G(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.mP.prototype={
$1(a){var s,r,q,p
if(A.pX(a))return a
s=this.a
if(s.af(a))return s.k(0,a)
if(t.av.b(a)){r={}
s.i(0,a,r)
for(s=a.gcc(),s=s.gK(s);s.F();){q=s.gR()
r[q]=this.$1(a.k(0,q))}return r}else if(t.e7.b(a)){p=[]
s.i(0,a,p)
B.c.cz(p,J.rb(a,this,t.z))
return p}else return a},
$S:20}
A.mT.prototype={
$1(a){return this.a.ex(this.b.m("0/?").a(a))},
$S:9}
A.mU.prototype={
$1(a){if(a==null)return this.a.i4(new A.ke(a===undefined))
return this.a.i4(a)},
$S:9}
A.mD.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h
if(A.pW(a))return a
s=this.a
a.toString
if(s.af(a))return s.k(0,a)
if(a instanceof Date){r=a.getTime()
if(r<-864e13||r>864e13)A.P(A.aE(r,-864e13,864e13,"millisecondsSinceEpoch",null))
return new A.cG(r,0,!0)}if(a instanceof RegExp)throw A.e(A.aM("structured clone of RegExp",null))
if(a instanceof Promise)return A.xb(a,t.X)
q=Object.getPrototypeOf(a)
if(q===Object.prototype||q===null){p=t.X
o=A.E(p,p)
s.i(0,a,o)
n=Object.keys(a)
m=[]
for(s=J.b1(n),p=s.gK(n);p.F();)m.push(A.qc(p.gR()))
for(l=0;l<s.gn(n);++l){k=s.k(n,l)
if(!(l<m.length))return A.a(m,l)
j=m[l]
if(k!=null)o.i(0,j,this.$1(a[k]))}return o}if(a instanceof Array){i=a
o=[]
s.i(0,a,o)
h=A.m(a.length)
for(s=J.b1(i),l=0;l<h;++l)o.push(this.$1(s.k(i,l)))
return o}return a},
$S:20}
A.jD.prototype={
j6(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.e(B.dK)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.e(B.dM)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.e(B.dL)
j=B.a.X(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.eH.prototype={
ac(){return"InflateFormat."+this.b}}
A.hw.prototype={
gni(){var s,r=this.z
if(r==null)return 32768
s=r.e+r.f-this.Q
return s>32768?s:32768},
n_(a){var s,r,q,p,o,n,m,l,k,j=this
switch(j.y.a){case 0:s=j.a
r=s.c
q=s.d
q===$&&A.c("_length")
if(r>=q){if(j.r===0&&j.b!==B.bs)throw A.e(A.ay("Empty input is not a "+j.b.b+" stream"))
j.y=B.cY
return!1}if(j.b===B.ai){if(j.c)A.wE(s)
if(!j.lX()){if(j.r!==0)throw A.e(A.ay("Data after the last gzip member"))
s.c=r
j.b=B.W}}if(j.b===B.W)j.md()
j.w=a.e+a.f
r=j.b
j.x=r===B.W?1:0
r=j.e||r===B.bs?j.d:null
s=new A.jP(s,a)
s.mm(r)
j.f=s
j.y=B.my
return!0
case 1:p=a.e+a.f
s=j.c
if(s){j.z=a
j.Q=p}if(!j.f.nj())j.y=B.mz
j.z=null
if(s&&a.e+a.f>p){o=a.aD(p)
s=j.b
if(s===B.ai)j.x=A.bg(o,j.x)
else if(s===B.W)j.x=A.o3(o,j.x)}return!0
case 2:s=j.b
if(s===B.ai){s=j.a
if(s.gn(0)<8)throw A.e(A.ay("Truncated gzip stream"))
n=s.l()
m=s.l()
if(B.a.a7(a.e+a.f-j.w,4294967296)!==m)throw A.e(A.ay("gzip member length does not match"))
if(j.c&&n!==j.x)throw A.e(A.n4("Invalid gzip checksum"))}else if(s===B.W){s=j.a
if(s.gn(0)<4)throw A.e(A.ay("Truncated zlib stream"))
for(l=0,k=0;k<4;++k){r=s.b
r.toString
q=s.c++
if(!(q>=0&&q<r.length))return A.a(r,q)
l=(l<<8|r[q])>>>0}if(j.c&&l!==j.x)throw A.e(A.n4("Invalid zlib checksum"))}++j.r
s=j.b===B.ai
j.y=s?B.cX:B.cY
return s
case 3:return!1}},
lX(){var s,r,q=this.a
if(q.gn(0)<10)return!1
if(q.q()!==35615)return!1
if(q.I()!==8)return!1
s=q.I()
q.l()
q.I()
q.I()
if((s&4)!==0){if(q.gn(0)<2)return!1
r=q.q()
if(q.gn(0)<r)return!1
q.cd(0,r)}if((s&8)!==0&&!this.hn())return!1
if((s&16)!==0&&!this.hn())return!1
if((s&2)!==0){if(q.gn(0)<2)return!1
q.q()}return!0},
hn(){var s,r,q=this.a
for(;;){s=q.c
r=q.d
r===$&&A.c("_length")
if(!(s<r))break
r=q.b
r.toString
q.c=s+1
if(!(s>=0&&s<r.length))return A.a(r,s)
if(r[s]===0)return!0}return!1},
md(){var s,r,q,p,o,n,m="Truncated zlib stream",l=this.a
if(l.gn(0)<2)throw A.e(A.ay(m))
s=l.I()
r=l.I()
if((s&15)!==8)throw A.e(A.ay("Only deflate compression is supported"))
if(B.a.a7(s*256+r,31)!==0)throw A.e(A.ay("Invalid zlib header"))
if((r&32)!==0){if(l.gn(0)<4)throw A.e(A.ay(m))
for(q=0,p=0;p<4;++p){o=l.b
o.toString
n=l.c++
if(!(n>=0&&n<o.length))return A.a(o,n)
q=q*256+o[n]}A.P(A.ay("zlib stream needs a preset dictionary"))
if(A.o3(this.d,1)!==q)A.P(A.ay("zlib stream needs another preset dictionary"))
this.e=!0}},
$irj:1}
A.e7.prototype={
ac(){return"_State."+this.b}}
A.lI.prototype={}
A.mk.prototype={
ig(a,b,c){var s,r
t.L.a(a)
s=a.length
r=A.td(B.a5,s<32768?s+64:null)
this.n6(A.nf(a,B.S,null,null),r,b,!1,c)
return J.D(B.d.gu(r.c),r.c.byteOffset,r.b)},
n6(a,b,c,d,e){var s=b.a
b.a=B.a5
try{this.mM(a,b,c,e)}finally{b.smQ(s)}},
mM(a,b,c,d){var s,r,q,p,o,n,m,l
if(d===8)s=9
else s=d==null?15:d
r=(s-8<<4|8)>>>0
b.t(r)
q=r*256
for(p=0;o=(p|0)>>>0,B.a.a7(q+o,31)!==0;)++p
b.t(o)
n=a.c
m=A.wT(a)
a.c=n
o=d==null?15:d
l=a.gn(0)
A.rt(a,this.a,l,6,b,o)
b.M(m)}}
A.e2.prototype={
ac(){return"_DeflateFlushMode."+this.b}}
A.jj.prototype={
ld(a,b,c,d){var s,r,q,p,o,n,m=this
if(d===8)d=9
s=!0
if(d>=9)if(d<=15)s=a>9
if(s)throw A.e(A.aM("Invalid Deflate parameters",null))
r=m.l1(a)
if(r==null)return!1
$.bw.b=r
m.p1=new Uint16Array(1146)
m.p2=new Uint16Array(122)
m.p3=new Uint16Array(78)
if(c!=null&&c>=0){s=c+262
q=9
for(;;){if(!(q<d&&B.a.P(1,q)<=s))break;++q}s=c+2
p=10
for(;;){if(!(p<14&&B.a.P(1,p)<s))break;++p}o=p
d=q}else o=14
m.as=d
s=m.Q=B.a.P(1,d)
m.at=s-1
m.db=15
m.cy=32768
m.dx=32767
m.dy=5
m.ax=new Uint8Array(s*2)
m.ch=new Uint16Array(s)
m.CW=new Uint16Array(32768)
s=m.y1=B.a.P(1,o)
n=s*4
m.f=new Uint8Array(n)
m.r=n
m.bI=s
m.xr=3*s
m.k4=a
m.w=m.x=m.ok=0
m.c=113
m.d=0
s=m.p4
s.a=m.p1
s.c=$.qU()
s=m.R8
s.a=m.p2
s.c=$.qT()
s=m.RG
s.a=m.p3
s.c=$.qS()
m.bp=m.b7=0
m.bX=8
m.fV()
m.ay=2*m.Q
m.k2=m.fr=m.id=0
m.fx=m.k3=2
m.cx=m.go=0
return!0},
kB(a){var s,r,q,p,o=this,n=o.x
n===$&&A.c("_pending")
if(n!==0)o.eb()
n=o.a
s=n.c
n=n.d
n===$&&A.c("_length")
r=!0
if(s>=n){n=o.k2
n===$&&A.c("_lookAhead")
if(n===0)n=a!==B.aH&&o.c!==666
else n=r}else n=r
if(n){switch($.bw.cR().e){case 0:q=o.kE(a)
break
case 1:q=o.kC(a)
break
case 2:q=o.kD(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.mw){o.aW(2,3)
n=$.n0()
o.cv(256,n)
o.hY()
s=o.bX
s===$&&A.c("_lastEOBLen")
r=o.bp
r===$&&A.c("_numValidBits")
if(1+s+10-r<9){o.aW(2,3)
o.cv(256,n)
o.hY()}o.bX=7}else{o.ht(0,0,!1)
if(a===B.mx){n=o.cy
n===$&&A.c("_hashSize")
s=o.CW
p=0
for(;p<n;++p){s===$&&A.c("_head")
s.$flags&2&&A.b(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.eb()}}if(a!==B.ad)return 0
return 1},
fV(){var s=this,r=s.p1
r===$&&A.c("_dynamicLengthTree")
B.E.a6(r,0,572,0)
r=s.p2
r===$&&A.c("_dynamicDistTree")
B.E.a6(r,0,60,0)
r=s.p3
r===$&&A.c("_bitLengthTree")
B.E.a6(r,0,38,0)
r=s.p1
r.$flags&2&&A.b(r)
r[512]=1
s.y2=s.cm=s.b3=s.bJ=0},
ek(a,b){var s,r,q,p,o,n,m=this.ry
if(!(b>=0&&b<573))return A.a(m,b)
s=m[b]
r=b<<1>>>0
q=m.$flags|0
p=this.x2
for(;;){o=this.to
o===$&&A.c("_heapLen")
if(!(r<=o))break
if(r<o){o=r+1
if(!(o>=0&&o<573))return A.a(m,o)
o=m[o]
if(!(r>=0&&r<573))return A.a(m,r)
o=A.oL(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.oL(a,s,m[r],p))break
o=m[r]
q&2&&A.b(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=o
n=r<<1>>>0
b=r
r=n}q&2&&A.b(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=s},
hh(a,b){var s,r,q,p,o,n,m,l,k,j,i,h="_bitLengthTree",g=a.length
if(1>=g)return A.a(a,1)
s=a[1]
if(s===0){r=138
q=3}else{r=7
q=4}p=(b+1)*2+1
a.$flags&2&&A.b(a)
if(!(p>=0&&p<g))return A.a(a,p)
a[p]=65535
for(p=this.p3,o=0,n=-1,m=0;o<=b;s=k){++o
l=o*2+1
if(!(l<g))return A.a(a,l)
k=a[l];++m
if(m<r&&s===k)continue
else{j=3
if(m<q){p===$&&A.c(h)
l=s*2
if(!(l<78))return A.a(p,l)
i=p[l]
p.$flags&2&&A.b(p)
p[l]=i+m}else if(s!==0){if(s!==n){p===$&&A.c(h)
l=s*2
if(!(l<78))return A.a(p,l)
i=p[l]
p.$flags&2&&A.b(p)
p[l]=i+1}p===$&&A.c(h)
l=p[32]
p.$flags&2&&A.b(p)
p[32]=l+1}else if(m<=10){p===$&&A.c(h)
l=p[34]
p.$flags&2&&A.b(p)
p[34]=l+1}else{p===$&&A.c(h)
l=p[36]
p.$flags&2&&A.b(p)
p[36]=l+1}}if(k===0){q=j
r=138}else if(s===k){q=j
r=6}else{r=7
q=4}n=s
m=0}},
jD(){var s,r,q=this,p=q.p1
p===$&&A.c("_dynamicLengthTree")
s=q.p4.b
s===$&&A.c("maxCode")
q.hh(p,s)
s=q.p2
s===$&&A.c("_dynamicDistTree")
p=q.R8.b
p===$&&A.c("maxCode")
q.hh(s,p)
q.RG.dX(q)
for(r=18;r>=3;--r){p=q.p3
p===$&&A.c("_bitLengthTree")
s=$.oo()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.b3
p===$&&A.c("_optimalLen")
q.b3=p+(3*(r+1)+5+5+4)
return r},
ml(a,b,c){var s,r,q,p,o=this
o.aW(a-257,5)
s=b-1
o.aW(s,5)
o.aW(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.c("_bitLengthTree")
p=$.oo()
if(!(r<p.length))return A.a(p,r)
p=p[r]*2+1
if(!(p<78))return A.a(q,p)
o.aW(q[p],3)}q=o.p1
q===$&&A.c("_dynamicLengthTree")
o.hi(q,a-1)
q=o.p2
q===$&&A.c("_dynamicDistTree")
o.hi(q,s)},
hi(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="_bitLengthTree",e=a.length
if(1>=e)return A.a(a,1)
s=a[1]
if(s===0){r=138
q=3}else{r=7
q=4}for(p=0,o=-1,n=0;p<=b;s=l){++p
m=p*2+1
if(!(m<e))return A.a(a,m)
l=a[m];++n
if(n<r&&s===l)continue
else{k=3
if(n<q){m=s*2
j=m+1
do{i=g.p3
i===$&&A.c(f)
if(!(m<78))return A.a(i,m)
h=i[m]
if(!(j<78))return A.a(i,j)
g.aW(h&65535,i[j]&65535)}while(--n,n!==0)}else if(s!==0){if(s!==o){m=g.p3
m===$&&A.c(f)
j=s*2
if(!(j<78))return A.a(m,j)
i=m[j];++j
if(!(j<78))return A.a(m,j)
g.aW(i&65535,m[j]&65535);--n}m=g.p3
m===$&&A.c(f)
g.aW(m[32]&65535,m[33]&65535)
g.aW(n-3,2)}else{m=g.p3
if(n<=10){m===$&&A.c(f)
g.aW(m[34]&65535,m[35]&65535)
g.aW(n-3,3)}else{m===$&&A.c(f)
g.aW(m[36]&65535,m[37]&65535)
g.aW(n-11,7)}}}if(l===0){q=k
r=138}else if(s===l){q=k
r=6}else{r=7
q=4}o=s
n=0}},
lP(a,b,c){var s,r,q=this
if(c===0)return
s=q.f
s===$&&A.c("_pendingBuffer")
r=q.x
r===$&&A.c("_pending")
B.d.av(s,r,r+c,a,b)
q.x=q.x+c},
bs(a){var s,r=this.f
r===$&&A.c("_pendingBuffer")
s=this.x
s===$&&A.c("_pending")
this.x=s+1
r.$flags&2&&A.b(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a},
cv(a,b){var s,r=a*2,q=b.length
if(!(r<q))return A.a(b,r)
s=b[r];++r
if(!(r<q))return A.a(b,r)
this.aW(s&65535,b[r]&65535)},
aW(a,b){var s,r=this,q="_bitBuffer",p=r.bp
p===$&&A.c("_numValidBits")
s=r.b7
if(p>16-b){s===$&&A.c(q)
p=r.b7=(s|B.a.X(a,p)&65535)>>>0
r.bs(p)
r.bs(A.aR(p,8))
r.b7=A.aR(a,16-r.bp)
r.bp=r.bp+(b-16)}else{s===$&&A.c(q)
r.b7=(s|B.a.X(a,p)&65535)>>>0
r.bp=p+b}},
cW(a,b){var s,r,q,p,o,n=this,m="_dynamicLengthTree",l="_matches",k="_dynamicDistTree",j=n.f
j===$&&A.c("_pendingBuffer")
s=n.bI
s===$&&A.c("_dbuf")
r=n.y2
r===$&&A.c("_lastLit")
r=s+r*2
s=A.aR(a,8)
j.$flags&2&&A.b(j)
if(!(r<j.length))return A.a(j,r)
j[r]=s
s=n.f
r=n.bI
j=n.y2
r=r+j*2+1
s.$flags&2&&A.b(s)
q=s.length
if(!(r<q))return A.a(s,r)
s[r]=a
r=n.xr
r===$&&A.c("_lbuf")
r+=j
if(!(r<q))return A.a(s,r)
s[r]=b
n.y2=j+1
if(a===0){j=n.p1
j===$&&A.c(m)
s=b*2
if(!(s>=0&&s<1146))return A.a(j,s)
r=j[s]
j.$flags&2&&A.b(j)
j[s]=r+1}else{j=n.cm
j===$&&A.c(l)
n.cm=j+1
j=n.p1
j===$&&A.c(m)
s=$.oq()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(j,s)
r=j[s]
j.$flags&2&&A.b(j)
j[s]=r+1
r=n.p2
r===$&&A.c(k)
s=A.pw(a-1)*2
if(!(s<122))return A.a(r,s)
j=r[s]
r.$flags&2&&A.b(r)
r[s]=j+1}j=n.y2
if((j&8191)===0){s=n.k4
s===$&&A.c("_level")
s=s>2}else s=!1
if(s){p=j*8
j=n.id
j===$&&A.c("_strStart")
s=n.fr
s===$&&A.c("_blockStart")
for(o=0;o<30;++o){r=n.p2
r===$&&A.c(k)
q=o*2
if(!(q<122))return A.a(r,q)
q=r[q]
r=$.n_()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.aR(p,3)
r=n.cm
r===$&&A.c(l)
q=n.y2
if(r<q/2&&p<(j-s)/2)return!0
j=q}s=n.y1
s===$&&A.c("_litBufferSize")
return j===s-1},
fq(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.y2
j===$&&A.c("_lastLit")
if(j!==0){s=0
do{j=k.f
j===$&&A.c("_pendingBuffer")
r=k.bI
r===$&&A.c("_dbuf")
r+=s*2
q=j.length
if(!(r<q))return A.a(j,r)
p=j[r];++r
if(!(r<q))return A.a(j,r)
o=p<<8&65280|j[r]&255
r=k.xr
r===$&&A.c("_lbuf")
r+=s
if(!(r<q))return A.a(j,r)
n=j[r]&255;++s
if(o===0)k.cv(n,a)
else{j=$.oq()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.cv(m+256+1,a)
j=$.op()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.qQ()
if(!(m<j.length))return A.a(j,m)
k.aW(n-j[m],l)}--o
m=A.pw(o)
k.cv(m,b)
j=$.n_()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.qP()
if(!(m<j.length))return A.a(j,m)
k.aW(o-j[m],l)}}}while(s<k.y2)}k.cv(256,a)
if(513>=a.length)return A.a(a,513)
k.bX=a[513]},
iO(){var s,r,q,p,o,n="_dynamicLengthTree"
for(s=this.p1,r=0,q=0;r<7;){s===$&&A.c(n)
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}for(o=0;r<128;){s===$&&A.c(n)
p=r*2
if(!(p<1146))return A.a(s,p)
o+=s[p];++r}while(r<256){s===$&&A.c(n)
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}this.y=q>A.aR(o,2)?0:1},
hY(){var s=this,r="_bitBuffer",q=s.bp
q===$&&A.c("_numValidBits")
if(q===16){q=s.b7
q===$&&A.c(r)
s.bs(q)
s.bs(A.aR(q,8))
s.bp=s.b7=0}else if(q>=8){q=s.b7
q===$&&A.c(r)
s.bs(q)
s.b7=A.aR(s.b7,8)
s.bp=s.bp-8}},
fe(){var s=this,r="_bitBuffer",q=s.bp
q===$&&A.c("_numValidBits")
if(q>8){q=s.b7
q===$&&A.c(r)
s.bs(q)
s.bs(A.aR(q,8))}else if(q>0){q=s.b7
q===$&&A.c(r)
s.bs(q)}s.bp=s.b7=0},
c4(a){var s,r,q,p,o,n=this,m=n.fr
m===$&&A.c("_blockStart")
if(m>=0)s=m
else s=-1
r=n.id
r===$&&A.c("_strStart")
m=r-m
r=n.k4
r===$&&A.c("_level")
if(r>0){if(n.y===2)n.iO()
n.p4.dX(n)
n.R8.dX(n)
q=n.jD()
r=n.b3
r===$&&A.c("_optimalLen")
p=A.aR(r+3+7,3)
r=n.bJ
r===$&&A.c("_staticLen")
o=A.aR(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.ht(s,m,a)
else if(o===p){n.aW(2+(a?1:0),3)
n.fq($.n0(),$.or())}else{n.aW(4+(a?1:0),3)
m=n.p4.b
m===$&&A.c("maxCode")
s=n.R8.b
s===$&&A.c("maxCode")
n.ml(m+1,s+1,q+1)
s=n.p1
s===$&&A.c("_dynamicLengthTree")
m=n.p2
m===$&&A.c("_dynamicDistTree")
n.fq(s,m)}n.fV()
if(a)n.fe()
n.fr=n.id
n.eb()},
kE(a){var s,r,q,p,o,n=this,m=n.r
m===$&&A.c("_pendingBufferSize")
s=m-5
s=65535>s?s:65535
for(m=a===B.aH;;){r=n.k2
r===$&&A.c("_lookAhead")
if(r<=1){n.ea()
r=n.k2
q=r===0
if(q&&m)return 0
if(q)break}q=n.id
q===$&&A.c("_strStart")
r=n.id=q+r
n.k2=0
q=n.fr
q===$&&A.c("_blockStart")
p=q+s
if(r>=p){n.k2=r-p
n.id=p
n.c4(!1)}r=n.id
q=n.fr
o=n.Q
o===$&&A.c("_windowSize")
if(r-q>=o-262)n.c4(!1)}m=a===B.ad
n.c4(m)
return m?3:1},
ht(a,b,c){var s,r=this
r.aW(c?1:0,3)
r.fe()
r.bX=8
r.bs(b)
r.bs(A.aR(b,8))
s=(~b>>>0)+65536&65535
r.bs(s)
r.bs(A.aR(s,8))
s=r.ax
s===$&&A.c("_window")
r.lP(s,a,b)},
ea(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="_windowSize",f=h.a
do{s=h.ay
s===$&&A.c("_actualWindowSize")
r=h.k2
r===$&&A.c("_lookAhead")
q=h.id
q===$&&A.c("_strStart")
p=s-r-q
if(p===0&&q===0&&r===0){s=h.Q
s===$&&A.c(g)
p=s}else{s=h.Q
s===$&&A.c(g)
if(q>=s+s-262){r=h.ax
r===$&&A.c("_window")
B.d.av(r,0,s,r,s)
s=h.k1
o=h.Q
h.k1=s-o
h.id=h.id-o
s=h.fr
s===$&&A.c("_blockStart")
h.fr=s-o
s=h.cy
s===$&&A.c("_hashSize")
r=h.CW
r===$&&A.c("_head")
q=r.length
n=r.$flags|0
m=s
l=m
do{--m
if(!(m>=0&&m<q))return A.a(r,m)
k=r[m]&65535
s=k>=o?k-o:0
n&2&&A.b(r)
r[m]=s}while(--l,l!==0)
s=h.ch
s===$&&A.c("_prev")
r=s.length
q=s.$flags|0
m=o
l=m
do{--m
if(!(m>=0&&m<r))return A.a(s,m)
k=s[m]&65535
n=k>=o?k-o:0
q&2&&A.b(s)
s[m]=n}while(--l,l!==0)
p+=o}}s=f.c
r=f.d
r===$&&A.c("_length")
if(s>=r)return
s=h.ax
s===$&&A.c("_window")
l=h.lS(s,h.id+h.k2,p)
s=h.k2=h.k2+l
if(s>=3){r=h.ax
q=h.id
n=r.length
if(q>>>0!==q||q>=n)return A.a(r,q)
j=r[q]&255
h.cx=j
i=h.dy
i===$&&A.c("_hashShift")
i=B.a.X(j,i);++q
if(!(q<n))return A.a(r,q)
q=r[q]
r=h.dx
r===$&&A.c("_hashMask")
h.cx=((i^q&255)&r)>>>0}}while(s<262&&!(f.c>=f.d))},
kC(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="_insertHash",f="_hashShift",e="_window",d="_strStart",c="_hashMask",b="_windowMask"
for(s=a===B.aH,r=$.bw.a,q=0;;){p=h.k2
p===$&&A.c("_lookAhead")
if(p<262){h.ea()
p=h.k2
if(p<262&&s)return 0
if(p===0)break}if(p>=3){p=h.cx
p===$&&A.c(g)
o=h.dy
o===$&&A.c(f)
o=B.a.X(p,o)
p=h.ax
p===$&&A.c(e)
n=h.id
n===$&&A.c(d)
m=n+2
if(!(m>=0&&m<p.length))return A.a(p,m)
m=p[m]
p=h.dx
p===$&&A.c(c)
p=((o^m&255)&p)>>>0
h.cx=p
m=h.CW
m===$&&A.c("_head")
if(!(p<m.length))return A.a(m,p)
o=m[p]
q=o&65535
l=h.ch
l===$&&A.c("_prev")
k=h.at
k===$&&A.c(b)
k=(n&k)>>>0
l.$flags&2&&A.b(l)
if(!(k>=0&&k<l.length))return A.a(l,k)
l[k]=o
m.$flags&2&&A.b(m)
m[p]=n}if(q!==0){p=h.id
p===$&&A.c(d)
o=h.Q
o===$&&A.c("_windowSize")
o=(p-q&65535)<=o-262
p=o}else p=!1
if(p){p=h.ok
p===$&&A.c("_strategy")
if(p!==2)h.fx=h.h0(q)}p=h.fx
p===$&&A.c("_matchLength")
o=h.id
if(p>=3){o===$&&A.c(d)
j=h.cW(o-h.k1,p-3)
p=h.k2
o=h.fx
p-=o
h.k2=p
n=$.bw.b
if(n===$.bw)A.P(A.k1(r))
if(o<=n.b&&p>=3){p=h.fx=o-1
do{o=h.id=h.id+1
n=h.cx
n===$&&A.c(g)
m=h.dy
m===$&&A.c(f)
m=B.a.X(n,m)
n=h.ax
n===$&&A.c(e)
l=o+2
if(!(l>=0&&l<n.length))return A.a(n,l)
l=n[l]
n=h.dx
n===$&&A.c(c)
n=((m^l&255)&n)>>>0
h.cx=n
l=h.CW
l===$&&A.c("_head")
if(!(n<l.length))return A.a(l,n)
m=l[n]
q=m&65535
k=h.ch
k===$&&A.c("_prev")
i=h.at
i===$&&A.c(b)
i=(o&i)>>>0
k.$flags&2&&A.b(k)
if(!(i>=0&&i<k.length))return A.a(k,i)
k[i]=m
l.$flags&2&&A.b(l)
l[n]=o}while(p=h.fx=p-1,p!==0)
h.id=o+1}else{p=h.id=h.id+o
h.fx=0
o=h.ax
o===$&&A.c(e)
n=o.length
if(!(p>=0&&p<n))return A.a(o,p)
m=o[p]&255
h.cx=m
l=h.dy
l===$&&A.c(f)
l=B.a.X(m,l);++p
if(!(p<n))return A.a(o,p)
p=o[p]
o=h.dx
o===$&&A.c(c)
h.cx=((l^p&255)&o)>>>0}}else{p=h.ax
p===$&&A.c(e)
o===$&&A.c(d)
if(!(o>=0&&o<p.length))return A.a(p,o)
j=h.cW(0,p[o]&255)
h.k2=h.k2-1
h.id=h.id+1}if(j)h.c4(!1)}s=a===B.ad
h.c4(s)
return s?3:1},
kD(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="_insertHash",e="_hashShift",d="_window",c="_strStart",b="_hashMask",a="_windowMask",a0="_matchAvailable"
for(s=a1===B.aH,r=$.bw.a,q=0;;){p=g.k2
p===$&&A.c("_lookAhead")
if(p<262){g.ea()
p=g.k2
if(p<262&&s)return 0
if(p===0)break}if(p>=3){p=g.cx
p===$&&A.c(f)
o=g.dy
o===$&&A.c(e)
o=B.a.X(p,o)
p=g.ax
p===$&&A.c(d)
n=g.id
n===$&&A.c(c)
m=n+2
if(!(m>=0&&m<p.length))return A.a(p,m)
m=p[m]
p=g.dx
p===$&&A.c(b)
p=((o^m&255)&p)>>>0
g.cx=p
m=g.CW
m===$&&A.c("_head")
if(!(p<m.length))return A.a(m,p)
o=m[p]
q=o&65535
l=g.ch
l===$&&A.c("_prev")
k=g.at
k===$&&A.c(a)
k=(n&k)>>>0
l.$flags&2&&A.b(l)
if(!(k>=0&&k<l.length))return A.a(l,k)
l[k]=o
m.$flags&2&&A.b(m)
m[p]=n}p=g.fx
p===$&&A.c("_matchLength")
g.k3=p
g.fy=g.k1
g.fx=2
o=!1
if(q!==0){n=$.bw.b
if(n===$.bw)A.P(A.k1(r))
if(p<n.b){p=g.id
p===$&&A.c(c)
o=g.Q
o===$&&A.c("_windowSize")
o=(p-q&65535)<=o-262
p=o}else p=o}else p=o
o=2
if(p){p=g.ok
p===$&&A.c("_strategy")
if(p!==2){p=g.h0(q)
g.fx=p}else p=o
n=!1
if(p<=5)if(g.ok!==1){if(p===3){n=g.id
n===$&&A.c(c)
n=n-g.k1>4096}}else n=!0
if(n){g.fx=2
p=o}}else p=o
o=g.k3
if(o>=3&&p<=o){p=g.id
p===$&&A.c(c)
j=p+g.k2-3
i=g.cW(p-1-g.fy,o-3)
o=g.k2
p=g.k3
g.k2=o-(p-1)
p=g.k3=p-2
do{o=g.id=g.id+1
if(o<=j){n=g.cx
n===$&&A.c(f)
m=g.dy
m===$&&A.c(e)
m=B.a.X(n,m)
n=g.ax
n===$&&A.c(d)
l=o+2
if(!(l>=0&&l<n.length))return A.a(n,l)
l=n[l]
n=g.dx
n===$&&A.c(b)
n=((m^l&255)&n)>>>0
g.cx=n
l=g.CW
l===$&&A.c("_head")
if(!(n<l.length))return A.a(l,n)
m=l[n]
q=m&65535
k=g.ch
k===$&&A.c("_prev")
h=g.at
h===$&&A.c(a)
h=(o&h)>>>0
k.$flags&2&&A.b(k)
if(!(h>=0&&h<k.length))return A.a(k,h)
k[h]=m
l.$flags&2&&A.b(l)
l[n]=o}}while(p=g.k3=p-1,p!==0)
g.go=0
g.fx=2
g.id=o+1
if(i)g.c4(!1)}else{p=g.go
p===$&&A.c(a0)
if(p!==0){p=g.ax
p===$&&A.c(d)
o=g.id
o===$&&A.c(c);--o
if(!(o>=0&&o<p.length))return A.a(p,o)
if(g.cW(0,p[o]&255))g.c4(!1)
g.id=g.id+1
g.k2=g.k2-1}else{g.go=1
p=g.id
p===$&&A.c(c)
g.id=p+1
g.k2=g.k2-1}}}s=g.go
s===$&&A.c(a0)
if(s!==0){s=g.ax
s===$&&A.c(d)
r=g.id
r===$&&A.c(c);--r
if(!(r>=0&&r<s.length))return A.a(s,r)
g.cW(0,s[r]&255)
g.go=0}s=a1===B.ad
g.c4(s)
return s?3:1},
h0(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.bw.cR().d,a0=b.id
a0===$&&A.c("_strStart")
s=b.k3
s===$&&A.c("_prevLength")
r=b.Q
r===$&&A.c("_windowSize")
r-=262
q=a0>r?a0-r:0
p=$.bw.cR().c
r=b.at
r===$&&A.c("_windowMask")
o=b.ax
o===$&&A.c("_window")
n=b.ch
n===$&&A.c("_prev")
m=b.id+258
l=a0+s
k=l-1
j=o.length
if(!(k>=0&&k<j))return A.a(o,k)
i=o[k]
if(!(l>=0&&l<j))return A.a(o,l)
h=o[l]
if(b.k3>=$.bw.cR().a)a=a>>>2
l=b.k2
l===$&&A.c("_lookAhead")
if(p>l)p=l
l=n.length
g=m-258
f=s
e=a0
do{A:{a0=a1+f
if(!(a0>=0&&a0<j))return A.a(o,a0)
s=!0
if(o[a0]===h){--a0
if(!(a0>=0))return A.a(o,a0)
if(o[a0]===i){if(!(a1>=0&&a1<j))return A.a(o,a1)
a0=o[a1]
if(!(e>=0&&e<j))return A.a(o,e)
if(a0===o[e]){d=a1+1
if(!(d<j))return A.a(o,d)
a0=o[d]
s=e+1
if(!(s<j))return A.a(o,s)
s=a0!==o[s]
a0=s}else{a0=s
d=a1}}else{a0=s
d=a1}}else{a0=s
d=a1}if(a0)break A
e+=2;++d
do{++e
if(!(e>=0&&e<j))return A.a(o,e)
a0=o[e];++d
if(!(d>=0&&d<j))return A.a(o,d)
s=!1
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
if(a0===o[d]){++e
if(!(e<j))return A.a(o,e)
a0=o[e];++d
if(!(d<j))return A.a(o,d)
a0=a0===o[d]&&e<m}else a0=s}else a0=s}else a0=s}else a0=s}else a0=s}else a0=s}else a0=s}while(a0)
c=258-(m-e)
if(c>f){b.k1=a1
if(c>=p){f=c
break}a0=g+c
s=a0-1
if(!(s>=0&&s<j))return A.a(o,s)
i=o[s]
if(!(a0<j))return A.a(o,a0)
h=o[a0]
f=c}e=g}a0=a1&r
if(!(a0>=0&&a0<l))return A.a(n,a0)
a1=n[a0]&65535
if(a1>q){--a
a0=a!==0}else a0=!1}while(a0)
a0=b.k2
if(f<=a0)return f
return a0},
lS(a,b,c){var s,r,q,p,o,n,m=this
if(c!==0){s=m.a
r=s.c
s=s.d
s===$&&A.c("_length")
s=r>=s}else s=!0
if(s)return 0
q=m.a.ad(c)
p=q.gn(q)
if(p===0)return 0
o=q.Z()
n=o.length
if(p>n)p=n
B.d.aq(a,b,b+p,o)
m.e+=p
m.d=A.bg(o,m.d)
return p},
eb(){var s,r=this,q=r.x
q===$&&A.c("_pending")
s=r.f
s===$&&A.c("_pendingBuffer")
r.b.d9(s,q)
s=r.w
s===$&&A.c("_pendingOut")
r.w=s+q
q=r.x-q
r.x=q
if(q===0)r.w=0},
l1(a){switch(a){case 0:return new A.bd(0,0,0,0,0)
case 1:return new A.bd(4,4,8,4,1)
case 2:return new A.bd(4,5,16,8,1)
case 3:return new A.bd(4,6,32,32,1)
case 4:return new A.bd(4,4,16,16,2)
case 5:return new A.bd(8,16,32,32,2)
case 6:return new A.bd(8,16,128,128,2)
case 7:return new A.bd(8,32,128,256,2)
case 8:return new A.bd(32,128,258,1024,2)
case 9:return new A.bd(32,258,258,4096,2)}return null}}
A.bd.prototype={}
A.m2.prototype={
kZ(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3="_optimalLen",a4=a2.a
a4===$&&A.c("dynamicTree")
s=a2.c
s===$&&A.c("staticDesc")
r=s.a
q=s.b
p=s.c
o=s.e
for(s=a5.rx,n=s.$flags|0,m=0;m<=15;++m){n&2&&A.b(s)
s[m]=0}l=a5.ry
k=a5.x1
k===$&&A.c("_heapMax")
if(!(k>=0&&k<573))return A.a(l,k)
j=l[k]*2+1
a4.$flags&2&&A.b(a4)
i=a4.length
if(!(j>=0&&j<i))return A.a(a4,j)
a4[j]=0
for(h=k+1,k=r!=null,j=q.length,g=0;h<573;++h){f=l[h]
e=f*2
d=e+1
if(!(d>=0&&d<i))return A.a(a4,d)
c=a4[d]*2+1
if(!(c<i))return A.a(a4,c)
m=a4[c]+1
if(m>o){++g
m=o}a4.$flags&2&&A.b(a4)
a4[d]=m
c=a2.b
c===$&&A.c("maxCode")
if(f>c)continue
if(!(m<16))return A.a(s,m)
c=s[m]
n&2&&A.b(s)
s[m]=c+1
if(f>=p){c=f-p
if(!(c>=0&&c<j))return A.a(q,c)
b=q[c]}else b=0
if(!(e>=0&&e<i))return A.a(a4,e)
a=a4[e]
e=a5.b3
e===$&&A.c(a3)
a5.b3=e+a*(m+b)
if(k){e=a5.bJ
e===$&&A.c("_staticLen")
if(!(d<r.length))return A.a(r,d)
a5.bJ=e+a*(r[d]+b)}}if(g===0)return
m=o-1
do{a0=m
for(;;){if(!(a0>=0&&a0<16))return A.a(s,a0)
k=s[a0]
if(!(k===0))break;--a0}n&2&&A.b(s)
s[a0]=k-1
k=a0+1
if(!(k<16))return A.a(s,k)
s[k]=s[k]+2
if(!(o<16))return A.a(s,o)
s[o]=s[o]-1
g-=2}while(g>0)
for(m=o;m!==0;--m){if(!(m>=0))return A.a(s,m)
f=s[m]
while(f!==0){--h
if(!(h>=0&&h<573))return A.a(l,h)
a1=l[h]
n=a2.b
n===$&&A.c("maxCode")
if(a1>n)continue
n=a1*2
k=n+1
if(!(k>=0&&k<i))return A.a(a4,k)
j=a4[k]
if(j!==m){e=a5.b3
e===$&&A.c(a3)
if(!(n>=0&&n<i))return A.a(a4,n)
a5.b3=e+(m-j)*a4[n]
a4.$flags&2&&A.b(a4)
a4[k]=m}--f}}},
dX(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
a0===$&&A.c("dynamicTree")
s=a.c
s===$&&A.c("staticDesc")
r=s.a
q=s.d
a1.to=0
a1.x1=573
for(s=a0.length,p=a1.ry,o=p.$flags|0,n=a1.x2,m=n.$flags|0,l=a0.$flags|0,k=0,j=-1;k<q;++k){i=k*2
if(!(i<s))return A.a(a0,i)
if(a0[i]!==0){i=++a1.to
o&2&&A.b(p)
if(!(i>=0&&i<573))return A.a(p,i)
p[i]=k
m&2&&A.b(n)
if(!(k<573))return A.a(n,k)
n[k]=0
j=k}else{++i
l&2&&A.b(a0)
if(!(i<s))return A.a(a0,i)
a0[i]=0}}for(i=r!=null;h=a1.to,h<2;){++h
a1.to=h
if(j<2){++j
g=j}else g=0
o&2&&A.b(p)
if(!(h>=0))return A.a(p,h)
p[h]=g
h=g*2
l&2&&A.b(a0)
if(!(h>=0&&h<s))return A.a(a0,h)
a0[h]=1
m&2&&A.b(n)
if(!(g>=0))return A.a(n,g)
n[g]=0
f=a1.b3
f===$&&A.c("_optimalLen")
a1.b3=f-1
if(i){f=a1.bJ
f===$&&A.c("_staticLen");++h
if(!(h<r.length))return A.a(r,h)
a1.bJ=f-r[h]}}a.b=j
for(k=B.a.V(h,2);k>=1;--k)a1.ek(a0,k)
g=q
do{k=p[1]
i=a1.to--
if(!(i>=0&&i<573))return A.a(p,i)
i=p[i]
o&2&&A.b(p)
p[1]=i
a1.ek(a0,1)
e=p[1]
i=--a1.x1
if(!(i>=0&&i<573))return A.a(p,i)
p[i]=k;--i
a1.x1=i
if(!(i>=0))return A.a(p,i)
p[i]=e
i=g*2
h=k*2
if(!(h>=0&&h<s))return A.a(a0,h)
f=a0[h]
d=e*2
if(!(d>=0&&d<s))return A.a(a0,d)
c=a0[d]
l&2&&A.b(a0)
if(!(i<s))return A.a(a0,i)
a0[i]=f+c
if(!(k>=0&&k<573))return A.a(n,k)
c=n[k]
if(!(e>=0&&e<573))return A.a(n,e)
f=n[e]
i=c>f?c:f
m&2&&A.b(n)
if(!(g<573))return A.a(n,g)
n[g]=i+1;++h;++d
if(!(d<s))return A.a(a0,d)
a0[d]=g
if(!(h<s))return A.a(a0,h)
a0[h]=g
b=g+1
p[1]=g
a1.ek(a0,1)
if(a1.to>=2){g=b
continue}else break}while(!0)
s=--a1.x1
o=p[1]
if(!(s>=0&&s<573))return A.a(p,s)
p[s]=o
a.kZ(a1)
A.uD(a0,j,a1.rx)}}
A.m8.prototype={}
A.jP.prototype={
mm(a){return},
jZ(a,b){var s,r,q=this.r,p=this.c,o=a-(p.gn(p)-this.w)
if(q==null||a<1||o>q.length)return!1
s=q.length-o
r=b<o?b:o
p.a5(A.dZ(q,s,s+r))
if(b>r)p.eL(a,b-r)
return!0},
nj(){var s,r="Invalid deflate data",q=null
try{q=this.lr()}catch(s){if(t.b0.b(A.aS(s)))throw A.e(A.ay(r))
else throw s}if(!q&&!this.f)throw A.e(A.ay(r))
return q},
gc6(){var s=this.a
if(s==null)return s
s.d===$&&A.c("_length")
return s},
lr(){var s,r,q,p=this,o=p.gc6()
if(o!=null){s=o.c
r=o.d
r===$&&A.c("_length")
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.bt(3)
s=(q&1)===0
switch(B.a.j(q,1)){case 0:if(p.lB()===-1)return!1
break
case 1:if(p.fz($.qB(),$.qA())===-1)return!1
break
case 2:if(p.ls()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
bt(a){var s,r,q,p,o=this
if(a===0)return 0
while(s=o.y,s<a){s=o.gc6()
r=s.c
s=s.d
s===$&&A.c("_length")
if(r>=s)return-1
s=o.gc6()
r=s.b
r.toString
s=s.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
q=r[s]
s=o.x
r=o.y
o.x=(s|B.a.X(q,r))>>>0
o.y=r+8}r=o.x
p=B.a.P(1,a)
o.x=B.a.az(r,a)
o.y=s-a
return(r&p-1)>>>0},
em(a){var s,r,q,p,o,n,m=this,l=a.a
l===$&&A.c("table")
s=a.b
while(m.y<s){r=m.gc6()
q=r.c
r=r.d
r===$&&A.c("_length")
if(q>=r)break
r=m.gc6()
q=r.b
q.toString
r=r.c++
if(!(r>=0&&r<q.length))return A.a(q,r)
p=q[r]
r=m.x
q=m.y
m.x=(r|B.a.X(p,q))>>>0
m.y=q+8}r=m.x
q=(r&B.a.X(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.y)return-1
m.x=B.a.az(r,n)
m.y-=n
return o&65535},
lB(){var s,r=this
r.y=r.x=0
s=r.bt(16)
if(s!==(r.bt(16)^65535)>>>0)return-1
if(s>r.gc6().gn(0))return-1
r.c.iH(r.gc6().ad(s))
return 0},
ls(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.bt(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.bt(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.bt(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.bt(3)
if(o===-1)return-1
n=B.cb[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.hp(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.D(B.d.gu(l),0,f)
j=J.D(B.d.gu(l),f,s)
if(g.lc(n,m,l)===-1)return-1
i=g.ho(k)
n=i==null
h=n?null:g.ho(j)
if(n||h==null)return-1
return g.fz(i,h)},
hp(a,b){var s,r
t.L.a(a)
try{s=A.nb(a,b)
return s}catch(r){if(A.aS(r) instanceof A.bx)return null
else throw r}},
ho(a){return this.hp(a,!1)},
fz(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=i.c;;){r=i.em(a)
if(r<0||r>285)return-1
if(r===256)break
if(r<256){s.t(r&255)
continue}q=r-257
if(!(q>=0&&q<31))return A.a(B.cp,q)
p=i.bt(B.cp[q])
if(p<0)return-1
if(!(q<29))return A.a(B.ce,q)
o=B.ce[q]+p
n=i.em(b)
if(n<0||n>29)return-1
if(!(n>=0&&n<30))return A.a(B.aX,n)
m=i.bt(B.aX[n])
if(m<0)return-1
l=B.kE[n]+m
if(l<1||l>s.gn(s)-i.w){if(!i.jZ(l,o))return-1
continue}s.eL(l,o)}while(s=i.y,s>=8){i.y=s-8
s=i.gc6()
k=s.c
if(1>=k)s.c=0
else{j=s.d
j===$&&A.c("_length")
if(1<=k-j)s.c=j
else s.c=k-1}}return 0},
lc(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.em(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.bt(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.b(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.bt(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.b(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.bt(7)
if(o===-1)return-1
o+=11
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.b(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
default:if(q<0||q>15)return-1
l=r+1
c.$flags&2&&A.b(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=q
r=l
s=q
break}}return 0}}
A.lH.prototype={
i8(a,b){return new A.cQ(new A.iB(new A.hw(a,B.W,!0,null,B.cX),0,new Uint8Array(65536),B.S),0,null,B.S)}}
A.em.prototype={}
A.j5.prototype={}
A.eo.prototype={
ac(){return"ByteOrder."+this.b}}
A.cQ.prototype={
gdL(){return this.e},
dT(a){return this.e=a},
gn(a){var s=this,r=s.d
if(r!=null)return Math.max(0,r-s.e)
return s.b.iu(s.c+s.e)},
geF(){var s,r,q=this,p=q.d
if(p!=null&&q.e>=p)return!0
s=q.b
r=q.c+q.e
s.dl(r,1)
return r>=s.e+s.f},
i0(){if(this.c===0&&this.d==null){var s=this.b
s.d=new Uint8Array(0)
s.e=s.e+s.f
s.f=0
s.w=!0}},
eZ(a,b){var s,r
if(b==null)b=this.e
s=this.d
if(s!=null){r=Math.max(0,s-b)
a=a==null?r:Math.min(a,r)}return A.p1(this,b,a)},
I(){var s,r=this
if(r.geF())return 0
s=r.b.mP(r.c+r.e);++r.e
return s},
ad(a){var s,r,q=this,p=q.d
if(p!=null)a=Math.max(0,Math.min(a,p-q.e))
s=q.e
r=A.p1(q,s,a)
q.e=s+a
return r},
is(a,b,c){var s,r,q,p=this
if(c<=0)return 0
s=p.d
if(s!=null)c=Math.max(0,Math.min(c,s-p.e))
r=p.b.eH(p.c+p.e,c)
q=r.length
B.d.aq(a,b,b+q,r)
p.e+=q
return q},
Z(){var s,r,q=this,p=q.d
if(p!=null){s=q.e
return q.b.eH(q.c+s,Math.max(0,p-s))}s=q.b
r=q.c+q.e
return s.eH(r,s.iu(r))}}
A.iB.prototype={
gn(a){return this.e+this.f},
dl(a,b){var s,r=this,q=r.e
if(a<q)throw A.e(A.ay("Position "+a+" of the decoded data has already been read past, only the last "+r.f+" bytes from "+q+" are still held"))
r.r=a
q=r.b
s=a+b
for(;;){if(!(!r.w&&r.e+r.f<s))break
if(!q.n_(r))r.w=!0}},
mP(a){var s,r,q=this
q.dl(a,1)
s=q.e
if(a>=s+q.f)return 0
r=q.d
s=a-s
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
eH(a,b){var s,r,q=this
q.dl(a,b)
s=q.e
r=Math.max(0,Math.min(b,s+q.f-a))
if(r===0)return new Uint8Array(0)
s=a-s
return B.d.bP(q.d,s,s+r)},
iu(a){this.dl(a,1125899906842624)
return Math.max(0,this.e+this.f-a)},
eq(a){var s,r,q,p,o=this,n=o.f,m=o.d
if(n+a<=m.length)return
s=o.e
r=Math.max(s,Math.min(o.r-o.c,s+n-o.b.gni()))-s
if(r>0){B.d.av(m,0,n-r,m,r)
n=o.f-=r
o.e+=r}m=n+a
s=o.d
q=s.length
if(m>q){m=Math.max(q*2,m)
p=new Uint8Array(m)
B.d.aq(p,0,n,s)
o.d=p}},
t(a){var s,r,q=this
if(q.f===q.d.length)q.eq(1)
s=q.d
r=q.f++
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
d9(a,b){var s,r,q=this
t.L.a(a)
if(b==null)b=a.length
q.eq(b)
s=q.d
r=q.f
B.d.aq(s,r,r+b,a)
q.f+=b},
a5(a){return this.d9(a,null)},
iH(a){if(a instanceof A.cQ){this.a5(a.Z())
return}A.qa(a,this)},
eL(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
i.eq(b)
s=i.f
r=s-a
if(r<0)throw A.e(A.ay("Back reference before the start of the data"))
q=s+b
if(a>=b){p=i.d
B.d.av(p,s,q,p,r)}else for(p=i.d,o=p.length,n=p.$flags|0,m=r;s<q;s=l,m=k){l=s+1
k=m+1
if(!(m<o))return A.a(p,m)
j=p[m]
n&2&&A.b(p)
if(!(s>=0&&s<o))return A.a(p,s)
p[s]=j}i.f+=b},
iX(a,b){var s,r=this
if(a<0)a=r.e+r.f+a
if(b==null)b=r.e+r.f
else if(b<0)b=r.e+r.f+b
s=r.e
if(a<s)throw A.e(A.ay("Position "+a+" of the decoded data is no longer held"))
return B.d.bP(r.d,a-s,b-s)},
aD(a){return this.iX(a,null)}}
A.dC.prototype={
f4(a,b,c,d){var s,r,q,p
if(d==null)d=0
A.dW(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.D.b(a)?a:new Uint8Array(A.o(a))
p=J.D(B.d.gu(q),q.byteOffset+d,c)
this.b=p
this.d=p.length},
gdL(){return this.c},
gn(a){var s=this.b
return s==null?0:s.length-this.c},
geF(){var s=this.c,r=this.d
r===$&&A.c("_length")
return s>=r},
dT(a){this.c=a},
cd(a,b){var s,r=this,q=r.d
q===$&&A.c("_length")
s=r.c
if(b>=q-s)r.c=q
else if(b<=-s)r.c=0
else r.c=s+b},
eZ(a,b){var s,r=this,q=r.b
if(q==null)return A.nf(A.k([],t.t),B.S,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.c("_length")
a=s-b}return A.nf(q,r.a,a,b)},
I(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
is(a,b,c){var s,r,q,p=this.b
if(p==null)return 0
s=p.length
r=this.c
q=s-r
q=c>q?q:c
if(q<=0)return 0
B.d.av(a,b,b+q,p,r)
this.c+=q
return q},
Z(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gn(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.e(A.aE(q,0,r,"position",null))
return J.D(B.d.gu(n),o.b.byteOffset+o.c,s)}}
A.cR.prototype={
q(){var s=this.I(),r=this.I()
if(this.a===B.a5)return(s<<8|r)>>>0
return(r<<8|s)>>>0},
l(){var s=this,r=s.I(),q=s.I(),p=s.I(),o=s.I()
if(s.a===B.a5)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
ad(a){var s=this,r=s.eZ(a,s.gdL())
s.dT(s.gdL()+r.gn(r))
return r}}
A.hX.prototype={
t(a){var s,r,q=this
if(q.b===q.c.length)q.lq()
s=q.c
r=q.b++
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
d9(a,b){var s,r,q,p,o=this
t.L.a(a)
if(b==null)b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.dr(r-p)
B.d.aq(q,s,r,a)
o.b+=b},
a5(a){return this.d9(a,null)},
iH(a){var s,r,q,p,o,n=this
if(a instanceof A.dC){s=a.gn(0)
while(r=n.b,q=r+s,p=n.c,o=p.length,q>o)n.dr(q-o)
o=a.b
if(o!=null)B.d.av(p,r,q,o,a.c)
n.b+=s
return}if(a instanceof A.cQ){n.a5(a.Z())
return}r=n.b+a.gn(a)
q=n.c
if(r>q.length){r=new Uint8Array(r)
B.d.aq(r,0,n.b,q)
n.c=r}A.qa(a,n)},
eL(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.dr(r-p)
o=s-a
if(a>=b)B.d.av(q,s,r,q,o)
else for(n=q.$flags|0,m=o;s<r;s=l,m=k){l=s+1
k=m+1
if(!(m>=0&&m<p))return A.a(q,m)
j=q[m]
n&2&&A.b(q)
if(!(s>=0))return A.a(q,s)
q[s]=j}i.b+=b},
dr(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.d.aq(s,0,this.b,r)
this.c=s},
lq(){return this.dr(null)},
gn(a){return this.b}}
A.f2.prototype={
M(a){var s=this,r=a&255,q=a>>>24&255,p=a>>>16&255,o=a>>>8&255
if(s.a===B.a5){s.t(q)
s.t(p)
s.t(o)
s.t(r)}else{s.t(r)
s.t(o)
s.t(p)
s.t(q)}},
smQ(a){this.a=t.aO.a(a)}}
A.j7.prototype={}
A.j8.prototype={
G(a){return"Exception: "+this.a}}
A.bJ.prototype={
G(a){return"ColorTriplet("+A.y(this.a)+", "+A.y(this.b)+", "+A.y(this.c)+")"}}
A.jg.prototype={
ac(){return"Channel."+this.b}}
A.X.prototype={
F(){var s=this.b
return++this.a<s.gn(s)},
gR(){return this.b.k(0,this.a)},
$iB:1}
A.cu.prototype={
T(){return new A.cu(new Uint16Array(A.o(this.a)))},
gL(){return B.G},
gn(a){return this.a.length},
gD(){return 1},
gO(){return null},
k(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.Q
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
i(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.K(c)
r.$flags&2&&A.b(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gY(){return this.gp()},
gp(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]
r=$.Q
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.Q
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.Q
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.Q
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.Q
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.Q
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.Q
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
ga1(){return this.gv()/1},
gaA(){return this.a.length===2?this.gp():A.a4(this)},
gK(a){return new A.X(this)},
a0(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gn(b)===this.a.length){s=b.gN(b)
r=A.v(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.cv.prototype={
T(){return new A.cv(new Float32Array(A.o(this.a)))},
gL(){return B.I},
gn(a){return this.a.length},
gD(){return 1},
gO(){return null},
k(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
i(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.b(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gY(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gp(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
gah(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s/1},
gai(){return this.gA()/1},
gaj(){return this.gB()/1},
ga1(){return this.gv()/1},
gaA(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a4(this)
return s},
gK(a){return new A.X(this)},
a0(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gn(b)===this.a.length){s=b.gN(b)
r=A.v(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
al(a,b,c){return A.aJ(this,a,b,c,null)},
aO(a){return this.al(null,a,null)},
$ix:1}
A.cw.prototype={
T(){return new A.cw(new Float64Array(A.o(this.a)))},
gL(){return B.P},
gn(a){return this.a.length},
gD(){return 1},
gO(){return null},
k(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
i(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.b(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gY(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gp(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
ga1(){return this.gv()/1},
gaA(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a4(this)
return s},
gK(a){return new A.X(this)},
a0(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gn(b)===this.a.length){s=b.gN(b)
r=A.v(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.cx.prototype={
T(){return new A.cx(new Int16Array(A.o(this.a)))},
gL(){return B.U},
gn(a){return this.a.length},
gD(){return 32767},
gO(){return null},
k(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
i(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gY(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gp(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga1(){return this.gv()/32767},
gaA(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a4(this)
return s},
gK(a){return new A.X(this)},
a0(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gn(b)===this.a.length){s=b.gN(b)
r=A.v(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.cy.prototype={
T(){return new A.cy(new Int32Array(A.o(this.a)))},
gL(){return B.V},
gn(a){return this.a.length},
gD(){return 2147483647},
gO(){return null},
k(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
i(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gY(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gp(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga1(){return this.gv()/2147483647},
gaA(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a4(this)
return s},
gK(a){return new A.X(this)},
a0(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gn(b)===this.a.length){s=b.gN(b)
r=A.v(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.cz.prototype={
T(){return new A.cz(new Int8Array(A.o(this.a)))},
gL(){return B.T},
gn(a){return this.a.length},
gD(){return 127},
gO(){return null},
k(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
i(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gY(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gp(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga1(){return this.gv()/127},
gaA(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a4(this)
return s},
gK(a){return new A.X(this)},
a0(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gn(b)===this.a.length){s=b.gN(b)
r=A.v(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.cB.prototype={
T(){var s=this.b
s===$&&A.c("data")
return new A.cB(this.a,s)},
gL(){return B.A},
gD(){return 1},
gO(){return null},
c2(a){var s
if(a<this.a){s=this.b
s===$&&A.c("data")
s=B.a.a3(s,7-a)&1}else s=0
return s},
bQ(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.c("data")
this.b=b!==0?(s|B.a.X(1,a))>>>0:(s&~(B.a.X(1,a)&255))>>>0},
k(a,b){return this.c2(b)},
i(a,b,c){return this.bQ(b,c)},
gY(){return this.c2(0)},
gp(){return this.c2(0)},
gA(){return this.c2(this.a===2?0:1)},
gB(){return this.c2(this.a===2?0:2)},
gv(){return this.c2(this.a===2?1:3)},
ga1(){return this.c2(this.a===2?1:3)/1},
gaA(){return this.a===2?this.c2(0):A.a4(this)},
ar(a,b,c,d){var s,r=this
r.bQ(0,a)
s=r.a
if(s===2)r.bQ(1,d)
else if(s>2){r.bQ(1,b)
r.bQ(2,c)
r.bQ(3,d)}},
gK(a){return new A.X(this)},
a0(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gn(b)===this.a){s=b.gN(b)
r=A.v(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1,
gn(a){return this.a}}
A.cC.prototype={
T(){return new A.cC(new Uint16Array(A.o(this.a)))},
gL(){return B.m},
gn(a){return this.a.length},
gD(){return 65535},
gO(){return null},
k(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
i(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gY(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gp(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga1(){return this.gv()/65535},
gaA(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a4(this)
return s},
gK(a){return new A.X(this)},
a0(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gn(b)===this.a.length){s=b.gN(b)
r=A.v(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.cD.prototype={
T(){var s=this.b
s===$&&A.c("data")
return new A.cD(this.a,s)},
gL(){return B.B},
gD(){return 3},
gO(){return null},
c3(a){var s
if(a<this.a){s=this.b
s===$&&A.c("data")
s=B.a.a3(s,6-(a<<1>>>0))&3}else s=0
return s},
bR(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.bE,a)
s=B.bE[a]
r=B.b.h(b)
q=this.b
q===$&&A.c("data")
this.b=(q&s|B.a.X(r&3,6-(a<<1>>>0)))>>>0},
k(a,b){return this.c3(b)},
i(a,b,c){return this.bR(b,c)},
gY(){return this.c3(0)},
gp(){return this.c3(0)},
gA(){return this.c3(this.a===2?0:1)},
gB(){return this.c3(this.a===2?0:2)},
gv(){return this.c3(this.a===2?1:3)},
ga1(){return this.c3(this.a===2?1:3)/3},
gaA(){return this.a===2?this.c3(0):A.a4(this)},
ar(a,b,c,d){var s,r=this
r.bR(0,a)
s=r.a
if(s===2)r.bR(1,d)
else if(s>2){r.bR(1,b)
r.bR(2,c)
r.bR(3,d)}},
gK(a){return new A.X(this)},
a0(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gn(b)===this.a){s=b.gN(b)
r=A.v(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1,
gn(a){return this.a}}
A.cE.prototype={
T(){return new A.cE(new Uint32Array(A.o(this.a)))},
gL(){return B.Q},
gn(a){return this.a.length},
gD(){return 4294967295},
gO(){return null},
k(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
i(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gY(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gp(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga1(){return this.gv()/4294967295},
gaA(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a4(this)
return s},
gK(a){return new A.X(this)},
a0(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gn(b)===this.a.length){s=b.gN(b)
r=A.v(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.cF.prototype={
T(){return new A.cF(this.a,new Uint8Array(A.o(this.b)))},
gL(){return B.w},
gD(){return 15},
gO(){return null},
c5(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.a.a3(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.a.a3(s[1],4-((a&1)<<2))&15}}return s},
bT(a,b){var s,r,q,p
if(a>=this.a)return
s=B.a.H(B.b.h(b),0,15)
if(a>1){a&=1
r=1}else r=0
if(a===0){q=this.b
if(!(r<q.length))return A.a(q,r)
p=q[r]
q.$flags&2&&A.b(q)
q[r]=(p&15|s<<4)>>>0}else if(a===1){q=this.b
if(!(r<q.length))return A.a(q,r)
p=q[r]
q.$flags&2&&A.b(q)
q[r]=(p&240|s)>>>0}},
k(a,b){return this.c5(b)},
i(a,b,c){return this.bT(b,c)},
gY(){return this.c5(0)},
gp(){return this.c5(0)},
gA(){return this.c5(this.a===2?0:1)},
gB(){return this.c5(this.a===2?0:2)},
gv(){return this.c5(this.a===2?1:3)},
ga1(){return this.c5(this.a===2?1:3)/15},
gaA(){return this.a===2?this.c5(0):A.a4(this)},
ar(a,b,c,d){var s,r=this
r.bT(0,a)
s=r.a
if(s===2)r.bT(1,d)
else if(s>2){r.bT(1,b)
r.bT(2,c)
r.bT(3,d)}},
gK(a){return new A.X(this)},
a0(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gn(b)===this.a){s=b.gN(b)
r=A.v(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1,
gn(a){return this.a}}
A.b5.prototype={
j0(a,b,c){var s,r=this.a
r.$flags&2&&A.b(r)
s=r.length
if(0>=s)return A.a(r,0)
r[0]=a
if(1>=s)return A.a(r,1)
r[1]=b
if(2>=s)return A.a(r,2)
r[2]=c},
j1(a,b,c,d){var s,r=this.a
r.$flags&2&&A.b(r)
s=r.length
if(0>=s)return A.a(r,0)
r[0]=a
if(1>=s)return A.a(r,1)
r[1]=b
if(2>=s)return A.a(r,2)
r[2]=c
if(3>=s)return A.a(r,3)
r[3]=d},
T(){return new A.b5(new Uint8Array(A.o(this.a)))},
gL(){return B.e},
gn(a){return this.a.length},
gD(){return 255},
gO(){return null},
k(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
i(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gY(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gp(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:255
return s},
gah(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s/255},
gai(){return this.gA()/255},
gaj(){return this.gB()/255},
ga1(){return this.gv()/255},
gaA(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a4(this)
return s},
gK(a){return new A.X(this)},
a0(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gn(b)===this.a.length){s=b.gN(b)
r=A.v(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
al(a,b,c){return A.aJ(this,a,b,c,null)},
aO(a){return this.al(null,a,null)},
$ix:1}
A.ep.prototype={}
A.cA.prototype={}
A.eq.prototype={
T(){return new A.eq(this.a)},
gL(){return B.e},
gn(a){return 4},
gD(){return 255},
gO(){return null},
k(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.a.az((this.a&B.a.P(255,s))>>>0,s)}else s=0
return s},
i(a,b,c){},
gY(){return this.k(0,0)},
gp(){return this.k(0,0)},
gA(){return this.k(0,1)},
gB(){return this.k(0,2)},
gv(){return this.k(0,3)},
ga1(){return this.gv()/255},
gaA(){return A.a4(this)},
gK(a){return new A.X(this)},
a0(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gn(b)===q.gn(q)){s=b.gN(b)
r=A.v(q,A.n(q).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.hb.prototype={
gv(){return 255},
ga1(){return 1},
gn(a){return 3}}
A.av.prototype={
ac(){return"Format."+this.b}}
A.ey.prototype={
ac(){return"FormatType."+this.b}}
A.h4.prototype={
ac(){return"BlendMode."+this.b}}
A.b6.prototype={
da(a){var s=$.n2()
if(!s.af(a))return"<unknown>"
return s.k(0,a).a},
G(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.Z(s,s.r,s.e,A.n(s).m("Z<1>")),q=t.p,p=t.r,o=t.N,n=t.P,m="";r.F();){l=r.d
m+=l+"\n"
k=s.k(0,l)
for(l=k.a,l=new A.Z(l,l.r,l.e,A.n(l).m("Z<1>"));l.F();){j=l.d
i=k.k(0,j)
m=i==null?m+("\t"+e.da(j)+"\n"):m+("\t"+e.da(j)+": "+i.G(0)+"\n")}for(l=k.b.a,j=new A.Z(l,l.r,l.e,A.n(l).m("Z<1>"));j.F();){h=j.d
m+=h+"\n"
if(!l.af(h))l.i(0,h,new A.aC(A.E(q,p),new A.aO(A.E(o,n))))
g=l.k(0,h)
for(h=g.a,h=new A.Z(h,h.r,h.e,A.n(h).m("Z<1>"));h.F();){f=h.d
i=g.k(0,f)
m=i==null?m+("\t"+e.da(f)+"\n"):m+("\t"+e.da(f)+": "+i.G(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
b1(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.a9(19789)
a8.a9(42)
a8.M(8)
s=a6.a
if(s.k(0,"ifd0")==null)s.i(0,"ifd0",new A.aC(A.E(t.p,t.r),new A.aO(A.E(t.N,t.P))))
r=s.k(0,"ifd1")
q=a6.b
p=q!=null&&q.length!==0&&r!=null
if(p){r.i(0,513,A.jM(0))
r.i(0,514,A.jM(q.length))}else if(r!=null){o=r.a
o.cp(0,513)
o.cp(0,514)}n=A.k(["ifd0"],t.s)
for(o=new A.Z(s,s.r,s.e,A.n(s).m("Z<1>"));o.F();){m=o.d
if(m!=="ifd0")B.c.C(n,m)}o=t.N
m=t.p
l=A.E(o,m)
for(k=n.length,j=t.r,i=t.P,h=8,g=0;g<n.length;n.length===k||(0,A.I)(n),++g){f=n[g]
e=s.k(0,f)
e.toString
l.i(0,f,h)
d=e.b.a
if(d.af("exif")){c=new Uint32Array(1)
c[0]=0
e.i(0,34665,new A.b7(c))}else e.a.cp(0,34665)
if(d.af("interop")){c=new Uint32Array(1)
c[0]=0
e.i(0,40965,new A.b7(c))}else e.a.cp(0,40965)
if(d.af("gps")){c=new Uint32Array(1)
c[0]=0
e.i(0,34853,new A.b7(c))}else e.a.cp(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.ah(e,e.r,e.e,A.n(e).m("ah<2>"));e.F();){c=e.d
b=c.gaJ().a
if(!(b<14))return A.a(B.n,b)
a=B.n[b]*c.gn(c)
if(a>4)h+=a}for(e=new A.Z(d,d.r,d.e,A.n(d).m("Z<1>")),c=f+".";e.F();){b=e.d
if(!d.af(b))d.i(0,b,new A.aC(A.E(m,j),new A.aO(A.E(o,i))))
a0=d.k(0,b)
a0.toString
l.i(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.ah(a0,a0.r,a0.e,A.n(a0).m("ah<2>"));b.F();){a0=b.d
a2=a0.gaJ().a
if(!(a2<14))return A.a(B.n,a2)
a=B.n[a2]*a0.gn(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.k(0,513).bz(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.k(0,f)
e=a5.b.a
if(e.af("exif")){d=a5.k(0,34665)
d.toString
c=l.k(0,f+".exif")
c.toString
d.bz(c)}if(e.af("interop")){d=a5.k(0,40965)
d.toString
c=l.k(0,f+".interop")
c.toString
d.bz(c)}if(e.af("gps")){d=a5.k(0,34853)
d.toString
c=l.k(0,f+".gps")
c.toString
d.bz(c)}d=l.k(0,f)
d.toString
a6.hD(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.M(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.k(0,n[d])
d.toString
a8.M(d)}a6.hE(a8,a5)
for(d=new A.Z(e,e.r,e.e,A.n(e).m("Z<1>")),c=f+".";d.F();){b=d.d
if(!e.af(b))e.i(0,b,new A.aC(A.E(m,j),new A.aO(A.E(o,i))))
a0=e.k(0,b)
a0.toString
b=l.k(0,c+b)
b.toString
a6.hD(a8,a0,b+2+12*a0.a.a+4)
a8.M(0)
a6.hE(a8,a0)}}if(p)a8.a5(q)
a8.b=a7},
hD(a,b,c){var s,r,q,p,o,n,m=b.a
a.a9(m.a)
for(m=new A.Z(m,m.r,m.e,A.n(m).m("Z<1>"));m.F();){s=m.d
r=b.k(0,s)
r.toString
q=s===273
p=q&&r.gaJ()===B.J?B.q:r.gaJ()
o=q&&r.gaJ()===B.J?1:r.gn(r)
a.a9(s)
a.a9(p.a)
a.M(o)
s=r.gaJ().a
if(!(s<14))return A.a(B.n,s)
n=B.n[s]*r.gn(r)
if(n<=4){r.b1(a)
while(n<4){a.t(0);++n}}else{a.M(c)
c+=n}}return c},
hE(a,b){var s,r,q
for(s=b.a,s=new A.ah(s,s.r,s.e,A.n(s).m("ah<2>"));s.F();){r=s.d
q=r.gaJ().a
if(!(q<14))return A.a(B.n,q)
if(B.n[q]*r.gn(r)>4)r.b1(a)}},
bv(c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=this,c4="Length must be a non-negative integer: ",c5=c6.e
c6.e=!0
s=c6.d
a1=c6.q()
if(a1===18761){c6.e=!1
if(c6.q()!==42){c6.e=c5
return!1}}else if(a1===19789){c6.e=!0
if(c6.q()!==42){c6.e=c5
return!1}}else return!1
r=c6.l()
a2=c6.c
a3=s
if(typeof a3!=="number")return A.fY(a3)
c3.c=Math.min(16777216,2*(a2-a3)+1024)
q=0
a3=t.p
a4=A.nk(a3)
a5=c3.a
a6=t.n0
a7=t.r
a8=t.N
a9=t.P
for(;;){b0=r
if(typeof b0!=="number")return b0.eQ()
if(b0>0){b0=q
if(typeof b0!=="number")return b0.dQ()
b0=b0<64&&a4.C(0,r)}else b0=!1
if(!b0)break
try{b0=s
b1=r
if(typeof b0!=="number")return b0.an()
if(typeof b1!=="number")return A.fY(b1)
b1=b0+b1
c6.d=b1
if(a2-b1<2)break
p=new A.aC(A.E(a3,a7),new A.aO(A.E(a8,a9)))
o=c6.q()
b0=o
if(typeof b0!=="number")return b0.dR()
if(b0*12>a2-c6.d)break
n=o
b0=n
if(b0<0)A.P(A.aM(c4+A.y(b0),null))
m=A.k(new Array(b0),a6)
l=0
for(;;){b0=l
b1=n
if(typeof b0!=="number")return b0.dQ()
if(typeof b1!=="number")return A.fY(b1)
if(!(b0<b1))break
J.a1(m,l,c3.h8(c6,s))
b0=l
if(typeof b0!=="number")return b0.an()
l=b0+1}k=m
for(b0=k,b1=b0.length,b2=0;b2<b0.length;b0.length===b1||(0,A.I)(b0),++b2){j=b0[b2]
if(j.b!=null){b3=j.a
b4=j.b
b4.toString
J.a1(p,b3,b4)}}a5.i(0,"ifd"+A.y(q),p)
b0=q
if(typeof b0!=="number")return b0.an()
q=b0+1
r=c6.l()}catch(b5){break}}for(b0=new A.ah(a5,a5.r,a5.e,A.n(a5).m("ah<2>"));b0.F();){i=b0.d
for(b1=B.cs.gcc(),b1=b1.gK(b1);b1.F();){h=b1.gR()
b3=A.m(h)
if(i.a.af(b3))try{g=J.d(i,h).h(0)
b3=s
b4=g
if(typeof b3!=="number")return b3.an()
if(typeof b4!=="number")return A.fY(b4)
c6.d=b3+b4
f=new A.aC(A.E(a3,a7),new A.aO(A.E(a8,a9)))
e=c6.q()
b3=e
if(typeof b3!=="number")return b3.dR()
if(b3*12>a2-c6.d)continue
d=e
b3=d
if(b3<0)A.P(A.aM(c4+A.y(b3),null))
c=A.k(new Array(b3),a6)
b=0
for(;;){b3=b
b4=d
if(typeof b3!=="number")return b3.dQ()
if(typeof b4!=="number")return A.fY(b4)
if(!(b3<b4))break
J.a1(c,b,c3.h8(c6,s))
b3=b
if(typeof b3!=="number")return b3.an()
b=b3+1}a=c
for(b3=a,b4=b3.length,b2=0;b2<b3.length;b3.length===b4||(0,A.I)(b3),++b2){a0=b3[b2]
if(a0.b!=null){b6=a0.a
b7=a0.b
b7.toString
J.a1(f,b6,b7)}}b3=i.b
b4=B.cs.k(0,h)
b4.toString
b3.a.i(0,b4,a9.a(f))}catch(b5){continue}}}c3.b=null
b8=a5.k(0,"ifd1")
if(b8!=null){a3=b8.a
a3=a3.af(513)&&a3.af(514)}else a3=!1
if(a3){b9=b8.k(0,513).h(0)
c0=b8.k(0,514).h(0)
a3=s
if(typeof a3!=="number")return a3.an()
c1=a3+b9
if(c0>0){a3=s
if(typeof a3!=="number")return A.fY(a3)
a2=c1>=a3&&c1+c0<=a2}else a2=!1
if(a2){c2=c6.d
c6.d=c1
c3.b=c6.ad(c0).Z()
c6.d=c2}}c6.e=c5
return!1},
h8(a,b){var s,r,q,p,o,n,m,l,k,j,i
if((this.c-=12)<0)throw A.e(A.j("EXIF entries share too much data"))
s=a.q()
r=a.q()
q=a.l()
p=new A.iD(s,null)
if(r>=14)return p
o=B.bY[r]
n=q*B.n[r]
m=a.d
l=m+4
if(n>this.c){a.d=l
return p}if((n>4?a.d=a.l()+b:m)+n>a.c)return p
k=a.ad(n)
this.c-=n
switch(o.a){case 0:break
case 6:p.b=new A.bz(new Int8Array(A.o(k.cG(0,q))))
break
case 1:p.b=new A.bl(new Uint8Array(A.o(k.ad(q).Z())))
break
case 7:p.b=new A.cf(new Uint8Array(A.o(k.ad(q).Z())))
break
case 2:p.b=new A.cO(q===0?"":k.aB(q-1))
break
case 3:p.b=A.oY(k,q)
break
case 4:p.b=A.oT(k,q)
break
case 5:p.b=A.oU(k,q)
break
case 10:p.b=A.oW(k,q)
break
case 8:p.b=A.oX(k,q)
break
case 9:p.b=A.oV(k,q)
break
case 11:p.b=A.oZ(k,q)
break
case 12:p.b=A.oS(k,q)
break
case 13:if(q===1){m=new A.cP(0)
j=k.l()
i=$.V()
i.$flags&2&&A.b(i)
i[0]=j
j=$.ad()
if(0>=j.length)return A.a(j,0)
m.a=j[0]
p.b=m}break}a.d=l
return p}}
A.iD.prototype={}
A.hf.prototype={}
A.aO.prototype={
j7(a){if(a!=null)a.a.bK(0,new A.jJ(this))},
gd4(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.ah(r,r.r,r.e,A.n(r).m("ah<2>"));r.F();){s=r.d
if(!(s.a.a===0&&s.b.gd4(0)))return!1}return!0},
k(a,b){var s=this.a
if(!s.af(b))s.i(0,b,new A.aC(A.E(t.p,t.r),new A.aO(A.E(t.N,t.P))))
s=s.k(0,b)
s.toString
return s}}
A.jJ.prototype={
$2(a,b){var s
A.bI(a)
s=A.oR(t.P.a(b))
this.a.a.i(0,a,s)
return s},
$S:15}
A.aC.prototype={
i6(a){a.a.bK(0,new A.jK(this))
a.b.a.bK(0,new A.jL(this))},
k(a,b){var s=this.a.k(0,b)
return s},
i(a,b,c){var s,r,q,p,o,n,m=this
if(typeof b=="string")b=B.cr.k(0,b)
if(!A.iT(b))return
if(c==null)m.a.cp(0,b)
else if(c instanceof A.a8)m.a.i(0,b,c)
else{s=$.n2().k(0,b)
if(s!=null)switch(s.b.a){case 1:if(t.L.b(c))m.a.i(0,b,new A.bl(new Uint8Array(A.o(new Uint8Array(A.o(c))))))
else if(typeof c=="number"){r=B.a.h(c)
q=new Uint8Array(1)
q[0]=r
m.a.i(0,b,new A.bl(q))}break
case 2:break
case 3:if(t.L.b(c))m.a.i(0,b,new A.bP(new Uint16Array(A.o(new Uint16Array(A.o(c))))))
else if(typeof c=="number")m.a.i(0,b,A.rK(B.a.h(c)))
break
case 4:if(t.L.b(c))m.a.i(0,b,new A.b7(new Uint32Array(A.o(new Uint32Array(A.o(c))))))
else if(typeof c=="number")m.a.i(0,b,A.jM(B.a.h(c)))
break
case 5:if(t.ee.b(c))m.a.i(0,b,new A.by(A.dL(c,!0,t.i)))
else if(t.L.b(c)&&c.length===2){r=c.length
if(0>=r)return A.a(c,0)
q=c[0]
if(1>=r)return A.a(c,1)
m.a.i(0,b,new A.by(A.k([new A.ba(q,c[1])],t.lf)))}else if(t.eP.b(c)){p=c.length
r=t.i
o=J.bR(p,r)
for(n=0;n<p;++n){if(!(n<c.length))return A.a(c,n)
q=J.d(c[n],0)
if(!(n<c.length))return A.a(c,n)
o[n]=new A.ba(q,J.d(c[n],1))}m.a.i(0,b,new A.by(A.dL(o,!0,r)))}break
case 6:if(t.L.b(c))m.a.i(0,b,new A.bz(new Int8Array(A.o(new Int8Array(A.o(c))))))
else if(typeof c=="number"){r=B.a.h(c)
q=new Int8Array(1)
q[0]=r
m.a.i(0,b,new A.bz(q))}break
case 7:if(t.L.b(c))m.a.i(0,b,new A.cf(new Uint8Array(A.o(new Uint8Array(A.o(c))))))
break
case 8:if(t.L.b(c))m.a.i(0,b,new A.bO(new Int16Array(A.o(new Int16Array(A.o(c))))))
else if(typeof c=="number"){r=B.a.h(c)
q=new Int16Array(1)
q[0]=r
m.a.i(0,b,new A.bO(q))}break
case 9:if(t.L.b(c))m.a.i(0,b,new A.bN(new Int32Array(A.o(new Int32Array(A.o(c))))))
else if(typeof c=="number"){r=B.a.h(c)
q=new Int32Array(1)
q[0]=r
m.a.i(0,b,new A.bN(q))}break
case 10:if(t.ee.b(c))m.a.i(0,b,new A.bA(A.dL(c,!0,t.i)))
else if(t.L.b(c)&&c.length===2){r=c.length
if(0>=r)return A.a(c,0)
q=c[0]
if(1>=r)return A.a(c,1)
m.a.i(0,b,new A.bA(A.k([new A.ba(q,c[1])],t.lf)))}else if(t.eP.b(c)){p=c.length
r=t.i
o=J.bR(p,r)
for(n=0;n<p;++n){if(!(n<c.length))return A.a(c,n)
q=J.d(c[n],0)
if(!(n<c.length))return A.a(c,n)
o[n]=new A.ba(q,J.d(c[n],1))}m.a.i(0,b,new A.bA(A.dL(o,!0,r)))}break
case 11:if(t.bd.b(c))m.a.i(0,b,new A.ce(new Float32Array(A.o(new Float32Array(A.o(c))))))
else if(typeof c=="number"){r=new Float32Array(1)
r[0]=c
m.a.i(0,b,new A.ce(r))}break
case 12:if(t.bd.b(c))m.a.i(0,b,new A.cd(new Float64Array(A.o(new Float64Array(A.o(c))))))
else if(typeof c=="number"){r=new Float64Array(1)
r[0]=c
m.a.i(0,b,new A.cd(r))}break
case 13:if(typeof c=="number")m.a.i(0,b,new A.cP(B.a.h(c)))
break
case 0:break}}},
gbM(){var s=this.a.k(0,274)
return s==null?null:s.h(0)},
sbM(a){this.a.cp(0,274)}}
A.jK.prototype={
$2(a,b){var s
A.m(a)
s=t.r.a(b).T()
this.a.a.i(0,a,s)
return s},
$S:56}
A.jL.prototype={
$2(a,b){var s
A.bI(a)
s=A.oR(t.P.a(b))
this.a.b.a.i(0,a,s)
return s},
$S:15}
A.ap.prototype={
ac(){return"IfdValueType."+this.b}}
A.a8.prototype={
am(a,b){A.m(b)
return 0},
h(a){return this.am(0,0)},
cF(a,b){return 0},
bq(){return new Uint8Array(0)},
G(a){return""},
a0(a,b){var s=this
if(b==null)return!1
return b instanceof A.a8&&s.gaJ()===b.gaJ()&&s.gn(s)===b.gn(b)&&s.gN(s)===b.gN(b)},
gN(a){return 0},
bz(a){}}
A.bl.prototype={
T(){return new A.bl(new Uint8Array(A.o(this.a)))},
gaJ(){return B.bk},
gn(a){return this.a.length},
a0(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bl){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
am(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.am(0,0)},
bz(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bq(){return this.a},
b1(a){a.a5(this.a)},
G(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.cO.prototype={
T(){return new A.cO(this.a)},
gaJ(){return B.l},
gn(a){return this.a.length+1},
a0(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cO){s=this.a
r=b.a
s=s.length+1===r.length+1&&B.p.gN(s)===B.p.gN(r)}else s=!1
return s},
gN(a){return B.p.gN(this.a)},
bq(){return new Uint8Array(A.o(new A.ag(this.a)))},
b1(a){a.a5(new A.ag(this.a))
a.t(0)},
G(a){return this.a}}
A.bP.prototype={
jc(a,b){var s,r,q,p
for(s=this.a,r=s.$flags|0,q=0;q<b;++q){p=a.q()
r&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
T(){return new A.bP(new Uint16Array(A.o(this.a)))},
gaJ(){return B.k},
gn(a){return this.a.length},
a0(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bP){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
am(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.am(0,0)},
bz(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bq(){return J.L(B.E.gu(this.a))},
b1(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.a9(r[s])},
G(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.b7.prototype={
j9(a,b){var s,r,q,p
for(s=this.a,r=s.$flags|0,q=0;q<b;++q){p=a.l()
r&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
T(){return new A.b7(new Uint32Array(A.o(this.a)))},
gaJ(){return B.q},
gn(a){return this.a.length},
a0(a,b){var s,r
if(b==null)return!1
if(b instanceof A.b7){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
am(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.am(0,0)},
bz(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bq(){return J.L(B.o.gu(this.a))},
b1(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.M(r[s])},
G(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.by.prototype={
T(){return new A.by(A.dL(this.a,!0,t.i))},
gaJ(){return B.v},
gn(a){return this.a.length},
am(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b].h(0)},
h(a){return this.am(0,0)},
cF(a,b){var s=this.a
if(!(b<s.length))return A.a(s,b)
return s[b].iA(0)},
a0(a,b){var s,r,q
if(b==null)return!1
if(b instanceof A.by){s=this.a
r=s.length
q=b.a
s=r===q.length&&A.p(s)===A.p(q)}else s=!1
return s},
gN(a){return A.p(this.a)},
b1(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
a.M(p.a)
a.M(p.b)}},
G(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=s[0].G(0)}else s=A.y(s)
return s}}
A.bz.prototype={
T(){return new A.bz(new Int8Array(A.o(this.a)))},
gaJ(){return B.bp},
gn(a){return this.a.length},
a0(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bz){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
am(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.am(0,0)},
bz(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bq(){return J.L(B.aC.gu(this.a))},
b1(a){a.a5(J.D(B.aC.gu(this.a),0,null))},
G(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.bO.prototype={
jb(a,b){var s,r,q,p,o
for(s=this.a,r=s.$flags|0,q=0;q<b;++q){p=a.q()
o=$.aw()
o.$flags&2&&A.b(o)
o[0]=p
p=$.aK()
if(0>=p.length)return A.a(p,0)
p=p[0]
r&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
T(){return new A.bO(new Int16Array(A.o(this.a)))},
gaJ(){return B.bq},
gn(a){return this.a.length},
a0(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bO){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
am(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.am(0,0)},
bz(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bq(){return J.L(B.ab.gu(this.a))},
b1(a){var s,r,q,p=new Int16Array(1),o=J.ox(B.ab.gu(p),0,null),n=this.a,m=n.length
for(s=o.length,r=0;r<m;++r){q=n[r]
if(0>=1)return A.a(p,0)
p[0]=q
if(0>=s)return A.a(o,0)
a.a9(o[0])}},
G(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.bN.prototype={
ja(a,b){var s,r,q,p,o
for(s=this.a,r=s.$flags|0,q=0;q<b;++q){p=a.l()
o=$.V()
o.$flags&2&&A.b(o)
o[0]=p
p=$.ad()
if(0>=p.length)return A.a(p,0)
p=p[0]
r&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
T(){return new A.bN(new Int32Array(A.o(this.a)))},
gaJ(){return B.br},
gn(a){return this.a.length},
a0(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bN){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
am(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.am(0,0)},
bz(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bq(){return J.L(B.u.gu(this.a))},
b1(a){var s,r,q,p=this.a,o=p.length
for(s=0;s<o;++s){r=p[s]
q=$.j2()
q.$flags&2&&A.b(q)
q[0]=r
r=$.n1()
if(0>=r.length)return A.a(r,0)
a.M(r[0])}},
G(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.bA.prototype={
T(){return new A.bA(A.dL(this.a,!0,t.i))},
gaJ(){return B.bl},
gn(a){return this.a.length},
a0(a,b){var s,r,q
if(b==null)return!1
if(b instanceof A.bA){s=this.a
r=s.length
q=b.a
s=r===q.length&&A.p(s)===A.p(q)}else s=!1
return s},
gN(a){return A.p(this.a)},
am(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b].h(0)},
h(a){return this.am(0,0)},
cF(a,b){var s=this.a
if(!(b<s.length))return A.a(s,b)
return s[b].iA(0)},
b1(a){var s,r,q,p,o,n
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
o=$.j2()
o.$flags&2&&A.b(o)
o[0]=p.a
n=$.n1()
if(0>=n.length)return A.a(n,0)
a.M(n[0])
o[0]=p.b
a.M(n[0])}},
G(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=s[0].G(0)}else s=A.y(s)
return s}}
A.ce.prototype={
jd(a,b){var s,r,q,p,o
for(s=this.a,r=s.$flags|0,q=0;q<b;++q){p=a.l()
o=$.V()
o.$flags&2&&A.b(o)
o[0]=p
p=$.ct()
if(0>=p.length)return A.a(p,0)
p=p[0]
r&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
T(){return new A.ce(new Float32Array(A.o(this.a)))},
gaJ(){return B.bm},
gn(a){return this.a.length},
a0(a,b){var s,r
if(b==null)return!1
if(b instanceof A.ce){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
bq(){return J.L(B.a2.gu(this.a))},
cF(a,b){var s=this.a
if(!(b<s.length))return A.a(s,b)
return s[b]},
b1(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.nS(r[s])},
G(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=A.y(s[0])}else s=A.y(s)
return s}}
A.cd.prototype={
j8(a,b){var s,r
for(s=this.a,r=0;r<b;++r)B.r.i(s,r,a.dM())},
T(){return new A.cd(new Float64Array(A.o(this.a)))},
gaJ(){return B.bn},
gn(a){return this.a.length},
a0(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cd){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
cF(a,b){var s=this.a
if(!(b<s.length))return A.a(s,b)
return s[b]},
bq(){return J.L(B.r.gu(this.a))},
b1(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.nT(r[s])},
G(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=A.y(s[0])}else s=A.y(s)
return s}}
A.cf.prototype={
T(){return new A.cf(new Uint8Array(A.o(this.a)))},
gaJ(){return B.J},
gn(a){return this.a.length},
bq(){return this.a},
a0(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cf){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
b1(a){a.a5(this.a)},
G(a){return"<data>"}}
A.cP.prototype={
T(){return A.jM(this.a)},
gaJ(){return B.bo},
gn(a){return 1},
a0(a,b){var s
if(b==null)return!1
s=!1
if(b instanceof A.cP)s=this.a===b.a
return s},
gN(a){return this.a},
am(a,b){if(A.m(b)!==0)throw A.e(A.tz("Ifd tags must have exactly one entry (the offset)"))
return this.a},
h(a){return this.am(0,0)},
bz(a){this.a=a},
bq(){var s=this.a
return new Uint8Array(A.o(A.k([B.a.j(s,24),B.a.j(s,16),B.a.j(s,8),s],t.t)))},
b1(a){a.M(this.a)},
G(a){return"Ifd@"+this.a}}
A.aN.prototype={
ac(){return"DitherKernel."+this.b}}
A.dr.prototype={
ac(){return"DitherScanOrder."+this.b}}
A.mG.prototype={
$3(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=a5.a,a7=a5.b,a8=b3*a7+b2,a9=a5.c,b0=a8*a9,b1=a6.length
if(!(b0>=0&&b0<b1))return A.a(a6,b0)
s=a6[b0]
r=b0+1
if(!(r<b1))return A.a(a6,r)
q=a6[r]
r=b0+2
if(!(r<b1))return A.a(a6,r)
p=a6[r]
o=a5.d.dP(s,q,p)
r=a5.e
r.$flags&2&&A.b(r)
if(!(a8>=0&&a8<r.length))return A.a(r,a8)
r[a8]=o
a8=a5.f
r=o*3
n=a8.length
if(!(r>=0&&r<n))return A.a(a8,r)
m=s-a8[r]
l=r+1
if(!(l<n))return A.a(a8,l)
k=q-a8[l]
r+=2
if(!(r<n))return A.a(a8,r)
j=p-a8[r]
if(m===0&&k===0&&j===0)return
a8=b4===1
i=a8?0:a5.r-1
h=a8?a5.r:-1
for(a8=a5.w,r=a8.length,n=a5.x,l=n.length,g=a5.y,f=a6.$flags|0,e=a5.z,d=e.length,c=i;c!==h;c+=b4){if(!(c>=0&&c<r))return A.a(a8,c)
b=b2+a8[c]
if(!(c<l))return A.a(n,c)
a=b3+n[c]
if(b>=0&&b<a7&&a>=0&&a<g){if(!(c<d))return A.a(e,c)
a0=e[c]
a1=(a*a7+b)*a9
if(!(a1>=0&&a1<b1))return A.a(a6,a1)
a2=a6[a1]+m*a0
if(a2<0)a3=0
else a3=a2>255?255:B.b.h(a2)
f&2&&A.b(a6)
a6[a1]=a3
a3=a1+1
if(!(a3<b1))return A.a(a6,a3)
a2=a6[a3]+k*a0
if(a2<0)a4=0
else a4=a2>255?255:B.b.h(a2)
a6[a3]=a4
a4=a1+2
if(!(a4<b1))return A.a(a6,a4)
a2=a6[a4]+j*a0
if(a2<0)a3=0
else a3=a2>255?255:B.b.h(a2)
a6[a4]=a3}}},
$S:17}
A.mH.prototype={
$3(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=b.a,a0=a.aS(a5,a6),a1=B.b.h(a0.k(0,0)),a2=B.b.h(a0.k(0,1)),a3=B.b.h(a0.k(0,2)),a4=b.b.dP(a1,a2,a3)
b.c.iQ(a5,a6,a4)
s=b.d
r=a1-s.b6(a4,0)
q=a2-s.b6(a4,1)
p=a3-s.b6(a4,2)
if(r===0&&q===0&&p===0)return
s=a7===1
o=s?0:b.e.length-1
n=s?b.e.length:0
for(s=b.e,m=s.length,l=b.f,k=b.r,j=o;j!==n;j+=a7){if(!(j>=0&&j<m))return A.a(s,j)
i=s[j]
h=B.b.h(i[1])
g=B.b.h(i[2])
f=h+a5
e=!1
if(f>=0)if(f<l){f=g+a6
f=f>=0&&f<k}else f=e
else f=e
if(f){d=i[0]
i=a.a
c=i==null?null:i.S(a5+h,a6+g,null)
if(c==null)c=new A.F()
c.sp(c.gp()+r*d)
c.sA(c.gA()+q*d)
c.sB(c.gB()+p*d)}}},
$S:17}
A.bD.prototype={
cw(a,b,c,d){var s,r,q,p,o=this
if(b<=0||c<=0||d<=0)return
s=o.a
if(s<=0)return
r=o.c
q=s-r
if(!(c!==0&&b>B.a.U(q,c)))p=d!==0&&b*c>B.a.U(q,d)
else p=!0
if(p)throw A.e(A.j(o.b+" exceed the maximum of "+s+" pixels"))
o.c=r+b*c*d},
dE(a,b,c){return this.cw(0,b,c,1)}}
A.ao.prototype={
ac(){return"BmpCompression."+this.b}}
A.je.prototype={}
A.b4.prototype={
f2(a,b){var s,r,q,p,o,n,m,l=this,k=l.d,j=k<=40
if(j){s=l.r
s=s===B.af||s===B.aM}else s=!0
if(s){s=l.as=a.l()
r=A.mC(s)
l.CW=r
q=B.a.a3(s,r)
s=q>0
l.cx=s?255/q:0
r=l.at=a.l()
p=A.mC(r)
l.cy=p
o=B.a.a3(r,p)
l.db=s?255/o:0
r=l.ax=a.l()
p=A.mC(r)
l.dx=p
n=B.a.a3(r,p)
l.dy=s?255/n:0
if(!j||l.r===B.aM){j=l.ay=a.l()
s=A.mC(j)
l.fr=s
m=B.a.a3(j,s)
l.fx=m>0?255/m:0}else if(l.f===16){l.ay=4278190080
l.fr=24
l.fx=1}else{l.ay=4278190080
l.fr=24
l.fx=1}}else if(l.f===16){l.as=31744
l.CW=10
l.cx=8.225806451612904
l.at=992
l.cy=5
l.db=8.225806451612904
l.ax=31
l.dx=0
l.dy=8.225806451612904
l.fx=l.fr=l.ay=0}else{l.as=16711680
l.CW=16
l.cx=1
l.at=65280
l.cy=8
l.db=1
l.ax=255
l.dx=0
l.dy=1
l.ay=4278190080
l.fr=24
l.fx=1}j=a.d
a.d=j+(k-(j-l.fy))
if(l.f<=8)l.nC(a)},
gd2(){var s=this.d
if(s!==40)if(s===124){s=this.ay
s===$&&A.c("alphaMask")
s=s===0}else s=!1
else s=!0
return s},
gE(){return Math.abs(this.c)},
nC(a){var s,r,q,p,o,n=this,m=n.z
if(m===0)m=B.a.P(1,n.f)
if(m>B.a.V(a.c-a.d,4))throw A.e(A.j("BMP palette of "+m+" colors is larger than the file"))
n.ch=new A.aY(new Uint8Array(m*3),m,3)
for(s=0;s<m;++s){r=J.d(a.a,a.d++)
q=J.d(a.a,a.d++)
p=J.d(a.a,a.d++)
o=J.d(a.a,a.d++)
n.ch.bm(s,p,q,r,o)}},
n2(a2,a3){var s,r,q,p,o,n,m,l,k,j=this,i="_redShift",h="_redScale",g="greenMask",f="_greenShift",e="_greenScale",d="blueMask",c="_blueShift",b="_blueScale",a="alphaMask",a0="_alphaShift",a1="_alphaScale"
t.jO.a(a3)
if(j.ch!=null){s=j.f
if(s===1){r=a2.I()
for(q=7;q>=0;--q)a3.$4(B.a.aU(r,q)&1,0,0,0)
return}else if(s===2){r=a2.I()
for(q=6;q>=0;q-=2)a3.$4(B.a.aU(r,q)&2,0,0,0)}else if(s===4){r=a2.I()
a3.$4(B.a.j(r,4)&15,0,0,0)
a3.$4(r&15,0,0,0)
return}else if(s===8){a3.$4(a2.I(),0,0,0)
return}}s=j.r
if(s===B.af&&j.f===32){p=a2.l()
s=j.as
s===$&&A.c("redMask")
o=j.CW
o===$&&A.c(i)
o=B.a.a3((p&s)>>>0,o)
s=j.cx
s===$&&A.c(h)
n=B.b.h(o*s)
s=j.at
s===$&&A.c(g)
o=j.cy
o===$&&A.c(f)
o=B.a.a3((p&s)>>>0,o)
s=j.db
s===$&&A.c(e)
m=B.b.h(o*s)
s=j.ax
s===$&&A.c(d)
o=j.dx
o===$&&A.c(c)
o=B.a.a3((p&s)>>>0,o)
s=j.dy
s===$&&A.c(b)
l=B.b.h(o*s)
if(j.gd2())k=255
else{s=j.ay
s===$&&A.c(a)
o=j.fr
o===$&&A.c(a0)
o=B.a.a3((p&s)>>>0,o)
s=j.fx
s===$&&A.c(a1)
k=B.b.h(o*s)}return a3.$4(n,m,l,k)}else{o=j.f
if(o===32&&s===B.aJ){l=a2.I()
m=a2.I()
n=a2.I()
k=a2.I()
return a3.$4(n,m,l,j.gd2()?255:k)}else if(o===24){l=a2.I()
m=a2.I()
return a3.$4(a2.I(),m,l,255)}else if(o===16){p=a2.q()
s=j.as
s===$&&A.c("redMask")
o=j.CW
o===$&&A.c(i)
o=B.a.a3((p&s)>>>0,o)
s=j.cx
s===$&&A.c(h)
n=B.b.h(o*s)
s=j.at
s===$&&A.c(g)
o=j.cy
o===$&&A.c(f)
o=B.a.a3((p&s)>>>0,o)
s=j.db
s===$&&A.c(e)
m=B.b.h(o*s)
s=j.ax
s===$&&A.c(d)
o=j.dx
o===$&&A.c(c)
o=B.a.a3((p&s)>>>0,o)
s=j.dy
s===$&&A.c(b)
l=B.b.h(o*s)
if(j.gd2())k=255
else{s=j.ay
s===$&&A.c(a)
o=j.fr
o===$&&A.c(a0)
o=B.a.a3((p&s)>>>0,o)
s=j.fx
s===$&&A.c(a1)
k=B.b.h(o*s)}return a3.$4(n,m,l,k)}else throw A.e(A.j("Unsupported bitsPerPixel ("+o+") or compression ("+s.G(0)+")."))}},
$iN:1,
gJ(){return this.b}}
A.h5.prototype={
aY(a){var s,r
if(!A.oC(A.w(a,!1,null,0))||a.length<18)return!1
s=A.w(a,!1,null,0)
s.d+=14
r=s.l()
return r>=12&&r<=124},
aL(a){return A.O(new A.jc(this,a),t.bL)},
jB(a){var s
if(!this.aY(a))return null
s=A.w(a,!1,null,0)
this.a=s
return this.b=A.rg(s,null)},
aC(a){return A.O(new A.ja(this,a),t.I)},
jA(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=null,a1=a.b
if(a1==null)return new A.a3(a0,a0,a0,a0,a0,0,B.j,0,0)
s=a.a
s===$&&A.c("_input")
r=a1.a.b
r===$&&A.c("imageOffset")
s.d=r
r=a1.b
A.am(r,a1.gE(),a.d,!1)
q=a1.f
s=a1.r
p=s===B.aK||s===B.aL
if(!p){s=B.a.V(r*q+31,32)
o=a1.gE()
n=a.a
if(s*4*o>n.c-n.d)throw A.e(A.j("Truncated BMP data"))}s=a.c
if(s)m=4
else if(q===1||q===4||q===8)m=1
else{o=q===32?4:3
m=o}if(s)l=B.e
else if(q===1)l=B.A
else{if(q===2)o=B.B
else if(q===4)o=B.w
else o=B.e
l=o}k=s?a0:a1.ch
j=A.R(a0,a0,l,0,B.j,a1.gE(),a0,0,m,k,B.e,r,!1)
if(p){a.ku(a1,j)
return j}i=B.a.V(r*q+31,32)*4
for(h=j.gE()-1,s=a1.c,r=1/s<0,o=s<0,s=s===0;h>=0;--h){g={}
if(!(s?r:o))f=h
else{n=j.a
n=n==null?a0:n.b
f=(n==null?0:n)-1-h}n=a.a
e=n.aD(i)
n.d=n.d+(e.c-e.d)
n=j.a
d=n==null
c=d?a0:n.a
if(c==null)c=0
g.a=0
b=d?a0:n.S(0,f,a0)
if(b==null)b=new A.F()
while(g.a<c)a1.n2(e,new A.j9(g,a,c,a1,b))}return j},
cV(a,b,c,d,e){var s
if(c<0||d<0||c>=b.gJ()||d>=b.gE())return
s=b.aS(c,!B.a.gdJ(a.c)?b.gE()-1-d:d)
if(this.c&&a.ch!=null)s.ar(a.ch.aa(e),a.ch.aR(e),a.ch.aQ(e),a.ch.aK(e))
else s.ar(e,0,0,0)},
ku(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="Unsupported bitsPerPixel (",e="Truncated BMP data",d=") or compression ("
if(a.ch==null)throw A.e(A.j("BMP RLE data requires a palette"))
s=a.r
if(s===B.aK&&a.f!==8)throw A.e(A.j(f+a.f+d+s.G(0)+")."))
r=s===B.aL
if(r&&a.f!==4)throw A.e(A.j(f+a.f+d+s.G(0)+")."))
q=0
p=0
for(;;){s=g.a
s===$&&A.c("_input")
o=s.d
n=o>=s.c
if(!!n)break
A:{if(n)A.P(A.j(e))
n=s.a
s.d=o+1
m=J.d(n,o)
if(m!==0){s=g.a
o=s.d
if(o>=s.c)A.P(A.j(e))
n=s.a
s.d=o+1
l=J.d(n,o)
if(r){k=B.a.j(l,4)&15
j=l&15
for(i=0;i<m;++i){g.cV(a,b,q,p,(i&1)===0?k:j);++q}}else for(i=0;i<m;++i){g.cV(a,b,q,p,l);++q}break A}s=g.a
o=s.d
if(o>=s.c)A.P(A.j(e))
n=s.a
s.d=o+1
h=J.d(n,o)
if(h===0){++p
q=0}else if(h===1)break
else if(h===2){s=g.a
o=s.d
if(o>=s.c)A.P(A.j(e))
n=s.a
s.d=o+1
q+=J.d(n,o)
s=g.a
o=s.d
if(o>=s.c)A.P(A.j(e))
n=s.a
s.d=o+1
p+=J.d(n,o)}else if(r){for(i=0;i<h;){s=g.a
o=s.d
if(o>=s.c)A.P(A.j(e))
n=s.a
s.d=o+1
l=J.d(n,o)
g.cV(a,b,q,p,B.a.j(l,4)&15);++q;++i
if(i<h){g.cV(a,b,q,p,l&15);++q;++i}}if((B.a.j(h+1,1)&1)!==0){s=g.a
o=s.d
if(o>=s.c)A.P(A.j(e))
n=s.a
s.d=o+1
J.d(n,o)}}else{for(i=0;i<h;++i){s=g.a
o=s.d
if(o>=s.c)A.P(A.j(e))
n=s.a
s.d=o+1
g.cV(a,b,q,p,J.d(n,o));++q}if((h&1)!==0){s=g.a
o=s.d
if(o>=s.c)A.P(A.j(e))
n=s.a
s.d=o+1
J.d(n,o)}}}}},
bg(a,b){return A.O(new A.jb(this,a,b),t.H)},
jz(a,b){var s=this.aL(a)
if(s==null||s.b<1||s.gE()<1)return null
return this.aC(0)}}
A.jc.prototype={
$0(){return this.a.jB(this.b)},
$S:26}
A.ja.prototype={
$0(){return this.a.jA(this.b)},
$S:23}
A.j9.prototype={
$4(a,b,c,d){var s,r,q=this,p=q.a
if(p.a<q.c){s=q.b.c&&q.d.ch!=null
r=q.e
if(s){s=q.d
r.ar(s.ch.aa(a),s.ch.aR(a),s.ch.aQ(a),s.ch.aK(a))}else r.ar(a,b,c,d)
r.F();++p.a}},
$S:36}
A.jb.prototype={
$0(){return this.a.jz(this.b,this.c)},
$S:1}
A.jk.prototype={}
A.jd.prototype={
bH(c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=null
A.c7(c6)
s=c6.ga_()
r=c6.a
q=r==null?c5:r.gO()
p=c6.gL()
r=q==null
o=!r
if(o&&s===1){c6=c6.aO(B.e)
q=c5}else{n=p===B.A
if(n&&s===1&&r){q=new A.aY(new Uint8Array(6),2,3)
q.bb(0,0,0,0)
q.bb(1,255,255,255)}else{if(c6.gaN()<8)m=s===2||s===4
else m=!1
if(m)c6=c6.ez(B.e,4)
else if(n&&s===3&&r){c6=c6.eA(B.w,!0)
r=c6.a
q=r==null?c5:r.gO()}else{n=p===B.B
if(n&&s===3&&r){c6=c6.eA(B.e,!0)
r=c6.a
q=r==null?c5:r.gO()}else if(n){c6=c6.eA(B.w,o)
r=c6.a
q=r==null?c5:r.gO()}else{o=p===B.w
if(o&&s===3&&r)c6=c6.aO(B.e)
else if(!((o||p===B.e)&&s===1&&r))if(p===B.e&&s===2)c6=c6.ez(B.e,4)
else if(c6.gbd())c6=c6.ez(B.e,s===2?4:c5)
else if(c6.gag()&&c6.ga_()===4)c6=c6.i5(4)}}}}r=c6.gaN()
o=c6.a
l=r*o.c
if(l===12)l=16
switch(l){case 16:r=B.es
break
case 32:r=B.eb
break
default:r=c5
break}n=r==null
k=n?B.aJ:B.af
o=o.gau()
j=o
if(j==null)j=0
i=B.a.V(c6.gJ()*l+31,32)*4
h=i-j
g=h>0?A.G(h,0,!1,t.p):c5
f=l>=1&&l<=8?B.a.X(1,l):0
e=i*c6.gE()
o=l>8
d=o?124:40
c=d+14
b=f*4
a=c+b
a0=a-a
a1=e+c+b+a0
a2=A.a_(!1,a1)
a2.a9(19778)
a2.M(a1)
a2.M(0)
a2.M(a)
a2.M(d)
a2.M(c6.gJ())
a2.M(c6.gE())
a2.a9(1)
a2.a9(l)
a2.M(k.a)
a2.M(e)
a2.M(11811)
a2.M(11811)
m=l===8
a2.M(m?256:0)
a2.M(m?256:0)
if(o){if(n)r=B.dY
o=r.length
a3=0
for(;a3<o;++a3)a2.M(r[a3])
a2.M(1934772034)
a2.M(0)
a2.M(0)
a2.M(0)
a2.M(0)
a2.M(0)
a2.M(0)
a2.M(0)
a2.M(0)
a2.M(0)
a2.M(0)
a2.M(0)
a2.M(0)
a2.M(2)
a2.M(0)
a2.M(0)
a2.M(0)}r=l===1
o=!r
if(!o||l===4||m)if(q!=null){a4=q.a
if(a4>f)a4=f
for(a5=0;a5<a4;++a5){a2.t(B.b.h(q.aQ(a5)))
a2.t(B.b.h(q.aR(a5)))
a2.t(B.b.h(q.aa(a5)))
a2.t(0)}for(;a5<f;++a5){a2.t(0)
a2.t(0)
a2.t(0)
a2.t(0)}}else if(r){a2.t(0)
a2.t(0)
a2.t(0)
a2.t(0)
a2.t(255)
a2.t(255)
a2.t(255)
a2.t(0)}else if(l===4)for(a5=0;a5<16;++a5){a6=a5*17
a2.t(a6)
a2.t(a6)
a2.t(a6)
a2.t(0)}else if(m)for(a5=0;a5<256;++a5){a2.t(a5)
a2.t(a5)
a2.t(a5)
a2.t(0)}for(a7=a0;a8=a7-1,a7>0;a7=a8)a2.t(0)
if(!o||l===4||m){a9=c6.gcD(0)-j
b0=c6.gE()
for(o=g!=null,n=l===4,b1=0;b1<b0;++b1){m=c6.a
m=m==null?c5:m.gu(m)
if(m==null)m=B.d.gu(new Uint8Array(0))
b2=J.D(m,a9,j)
if(r)a2.a5(b2)
else if(n){a4=b2.length
for(b3=0;b3<a4;++b3){b4=b2[b3]
a2.t(b4>>>4<<4|b4&15)}}else a2.a5(b2)
if(o)a2.a5(g)
a9-=j}return J.D(B.d.gu(a2.c),0,a2.a)}b5=c6.ga_()===4
b0=c6.gE()
b6=c6.gJ()
if(l===16)for(b1=b0-1,r=g!=null,b7=c5;b1>=0;--b1){o=c6.a
b7=o==null?c5:o.S(0,b1,b7)
if(b7==null)b7=new A.F()
for(b8=0;b8<b6;++b8){a2.t((B.b.h(b7.gA())<<4|B.b.h(b7.gB()))>>>0)
a2.t((B.b.h(b7.gv())<<4|B.b.h(b7.gp()))>>>0)
b7.F()}if(r)a2.a5(g)}else{r=b6*(b5?4:3)
b9=new Uint8Array(r)
if(c6.gL()===B.e&&!c6.gag()){c0=c6.Z()
c1=c6.a.gau()
s=c6.ga_()
for(b1=b0-1,o=g!=null,n=c0.length;b1>=0;--b1){for(c2=b1*c1,c3=0;c3<r;c2+=s){c4=c3+1
m=c2+2
if(!(m>=0&&m<n))return A.a(c0,m)
m=c0[m]
if(!(c3<r))return A.a(b9,c3)
b9[c3]=m
c3=c4+1
m=c2+1
if(!(m>=0&&m<n))return A.a(c0,m)
m=c0[m]
if(!(c4<r))return A.a(b9,c4)
b9[c4]=m
c4=c3+1
if(!(c2>=0&&c2<n))return A.a(c0,c2)
m=c0[c2]
if(!(c3<r))return A.a(b9,c3)
b9[c3]=m
if(b5){c3=c4+1
m=c2+3
if(!(m<n))return A.a(c0,m)
m=c0[m]
if(!(c4<r))return A.a(b9,c4)
b9[c4]=m}else c3=c4}a2.a5(b9)
if(o)a2.a5(g)}}else for(b1=b0-1,o=g!=null,b7=c5;b1>=0;--b1){n=c6.a
b7=n==null?c5:n.S(0,b1,b7)
if(b7==null)b7=new A.F()
for(b8=0,c3=0;b8<b6;++b8){c4=c3+1
n=A.m(b7.gB())
if(!(c3<r))return A.a(b9,c3)
b9[c3]=n
c3=c4+1
n=A.m(b7.gA())
if(!(c4<r))return A.a(b9,c4)
b9[c4]=n
c4=c3+1
n=A.m(b7.gp())
if(!(c3<r))return A.a(b9,c3)
b9[c3]=n
if(b5){c3=c4+1
n=A.m(b7.gv())
if(!(c4<r))return A.a(b9,c4)
b9[c4]=n}else c3=c4
b7.F()}a2.a5(b9)
if(o)a2.a5(g)}}return J.D(B.d.gu(a2.c),0,a2.a)}}
A.jh.prototype={
i3(a){return 0},
i_(a){return 0},
gaJ(){return 2}}
A.N.prototype={}
A.ji.prototype={}
A.jl.prototype={}
A.hh.prototype={}
A.eI.prototype={
d5(){return this.w},
bx(a,b,c,d,e){throw A.e(A.j("B44 compression not yet supported."))},
cH(a,b,c){return this.bx(a,b,c,null,null)},
G(a){return A.y(this.r)+" "+this.x}}
A.cK.prototype={
ac(){return"ExrChannelType."+this.b}}
A.cJ.prototype={
ac(){return"ExrChannelName."+this.b}}
A.hi.prototype={
j2(a){var s=this,r=a.d7()
s.a=r
if(r.length===0)return
r=a.l()
if(!(r<3))return A.a(B.bP,r)
s.c=B.bP[r]
a.I()
a.d+=3
s.f=a.l()
s.r=a.l()
r=s.a
if(r==="R"){s.w=!0
s.b=B.dw}else if(r==="G"){s.w=!0
s.b=B.dx}else if(r==="B"){s.w=!0
s.b=B.dy}else if(r==="A"){s.w=!0
s.b=B.dz}else{s.w=!1
s.b=B.dA}switch(s.c.a){case 0:s.d=4
break
case 1:s.d=2
break
case 2:s.d=4
break}}}
A.bk.prototype={
ac(){return"ExrCompressorType."+this.b}}
A.bK.prototype={
bx(a,b,c,d,e){throw A.e(A.j("Unsupported compression type"))},
cH(a,b,c){return this.bx(a,b,c,null,null)}}
A.hz.prototype={}
A.jr.prototype={}
A.dt.prototype={
gn(a){return this.a}}
A.hj.prototype={
j3(a,b){var s,r,q,p,o,n=this,m=A.w(a,!1,null,0)
if(m.l()!==20000630)throw A.e(A.j("File is not an OpenEXR image file."))
s=n.d=m.I()
if(s!==2)throw A.e(A.j("Cannot read version "+s+" image files."))
s=n.e=m.bw()
if((s&4294967289)>>>0!==0)throw A.e(A.j("The file format version number's flag field contains unrecognized flags."))
r=new A.bD(b,"Animation frames")
if((s&16)===0){q=n.c
p=A.p2(q.length,(s&2)!==0,m,b)
if(p.w>0)B.c.C(q,p)}else for(s=n.c;;){p=A.p2(s.length,(n.e&2)!==0,m,b)
q=p.w
if(q<=0)break
r.dE(0,q,p.x)
B.c.C(s,p)}s=n.c
q=s.length
if(q===0)throw A.e(A.j("Error reading image header"))
for(o=0;o<s.length;s.length===q||(0,A.I)(s),++o)s[o].nB(m)
n.m2(m)},
m2(a){var s,r,q,p,o=this
for(s=o.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
o.a=Math.max(o.a,p.w)
o.b=Math.max(o.b,p.x)
if(p.db)o.mb(p,a)
else o.ma(p,a)}},
mb(b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=this.e
b6===$&&A.c("flags")
s=(b6&16)!==0
b6=b7.b
b6.toString
r=b7.CW
q=b7.ay
p=A.u(b8,b5,0)
o=b7.c
n=b7.a
m=0
l=0
k=0
for(;;){j=b7.k1
j.toString
if(!(l<j))break
i=0
for(;;){j=b7.id
j.toString
if(!(i<j))break
j=k!==0
h=0
g=0
for(;;){f=b7.go
if(!(l<f.length))return A.a(f,l)
if(!(h<f[l]))break
e=0
for(;;){f=b7.fy
if(!(i<f.length))return A.a(f,i)
if(!(e<f[i]))break
if(j)break
if(!(k>=0&&k<q.length))return A.a(q,k)
f=q[k]
if(!(g>=0&&g<f.length))return A.a(f,g)
p.d=f[g]
if(s)if(p.l()!==n)throw A.e(A.j("Invalid Image Data"))
d=p.l()
c=p.l()
p.l()
p.l()
b=p.aD(p.l())
f=b.c
p.d=p.d+(f-b.d)
m+=f-b.d
if(m>J.an(b8.a))A.P(A.j("EXR chunks share their data"))
f=b7.dy
f.toString
a=c*f
a0=b7.dx
a0.toString
f=r.bx(b,d*a0,a,a0,f)
a0=f.length
a0=Math.min(a0,a0)
a1=new A.ab(f,0,a0,0,!1)
a2=r.a
a3=r.b
a4=o.length
a5=0
a6=0
for(;;){if(!(a6<a3&&a<this.b))break
for(a7=0;a7<a4;++a7){if(a5>=a0)break
if(!(a7<o.length))return A.a(o,a7)
a8=o[a7]
f=b7.dx
f.toString
a9=d*f
for(b0=0;b0<a2;++b0,++a9){f=a8.c
f===$&&A.c("dataType")
switch(f.a){case 1:f=a1.q()
b1=$.Q
b1=b1!=null?b1:A.S()
if(!(f<b1.length))return A.a(b1,f)
b2=b1[f]
break
case 2:b2=a1.q()
break
case 0:b2=a1.l()
break
default:b2=b5}f=a8.d
f===$&&A.c("dataSize")
a5+=f
f=a8.w
f===$&&A.c("isColorChannel")
if(f){f=b6.a
b3=f==null?b5:f.S(a9,a,b5)
if(b3==null)b3=new A.F()
f=a8.b
f===$&&A.c("nameType")
b3.i(0,f.a,b2)}else{f=a8.a
f===$&&A.c("name")
b1=b6.b
b4=b1!=null?b1.k(0,f):b5
if(b4!=null)b4.aV(a9,a,b2,0,0)}}}++a6;++a}++e;++g}++h}++i;++k}++l}},
ma(a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=null,a8=this.e
a8===$&&A.c("flags")
s=(a8&16)!==0
a8=a9.b
a8.toString
r=a9.CW
q=a9.ay
if(0>=q.length)return A.a(q,0)
p=q[0]
o=a9.cx
n=A.u(b0,a7,0)
for(q=p.length,m=a9.c,l=r!=null,k=0,j=0,i=0;i<q;++i){n.d=p[i]
if(s)if(n.l()!==3.141592653589793)throw A.e(A.j("Invalid Image Data"))
h=n.l()
g=$.V()
g.$flags&2&&A.b(g)
g[0]=h
h=$.ad()
if(0>=h.length)return A.a(h,0)
g[0]=n.l()
f=n.aD(h[0])
h=f.c
n.d=n.d+(h-f.d)
j+=h-f.d
if(j>J.an(b0.a))A.P(A.j("EXR chunks share their data"))
if(l){h=r.cH(f,0,k)
g=h.length
e=new A.ab(h,0,Math.min(g,g),0,!1)}else e=f
d=e.c-e.d
c=m.length
b=0
for(;;){if(!(b<o&&k<this.b))break
h=a9.cy
if(!(k>=0&&k<h.length))return A.a(h,k)
a=h[k]
if(a>=d)break
for(a0=0;a0<c;++a0){if(a>=d)break
if(!(a0<m.length))return A.a(m,a0)
a1=m[a0]
a2=a9.w
for(a3=0;a3<a2;++a3){h=a1.c
h===$&&A.c("dataType")
switch(h.a){case 1:h=e.q()
g=$.Q
g=g!=null?g:A.S()
if(!(h<g.length))return A.a(g,h)
a4=g[h]
break
case 2:a4=e.q()
break
case 0:a4=e.l()
break
default:a4=a7}h=a1.d
h===$&&A.c("dataSize")
a+=h
h=a1.w
h===$&&A.c("isColorChannel")
if(h){h=a8.a
a5=h==null?a7:h.S(a3,k,a7)
if(a5==null)a5=new A.F()
h=a1.b
h===$&&A.c("nameType")
a5.i(0,h.a,a4)}else{h=a1.a
h===$&&A.c("name")
g=a8.b
a6=g!=null?g.k(0,h):a7
if(a6!=null)a6.aV(a3,k,a4,0,0)}}}++b;++k}}},
$iN:1,
gJ(){return this.a},
gE(){return this.b}}
A.eu.prototype={
j4(b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null,b4="dataType",b5="dataWindow",b6=A.E(t.N,t.oD)
for(s=b2.e,r=t.t,q=t.L,p=b2.c,o=B.G;;){n=b9.d7()
if(n.length===0)break
b9.d7()
m=b9.aD(b9.l())
b9.d=b9.d+(m.c-m.d)
s.i(0,n,new A.hh())
switch(n){case"channels":for(;;){l=new A.hi()
l.j2(m)
k=l.a
k===$&&A.c("name")
if(k.length===0)break
j=l.w
j===$&&A.c("isColorChannel")
if(j){++b2.d
k=l.c
k===$&&A.c(b4)
if(k===B.bf)o=B.G
else o=k===B.bg?B.I:B.Q}else{j=l.c
j===$&&A.c(b4)
b6.i(0,k,j)}B.c.C(p,l)}break
case"chromaticities":k=new Float32Array(8)
b2.at=k
j=m.l()
i=$.V()
i.$flags&2&&A.b(i)
i[0]=j
j=$.ct()
if(0>=j.length)return A.a(j,0)
k[0]=j[0]
k=b2.at
i[0]=m.l()
h=j[0]
k.$flags&2&&A.b(k)
k[1]=h
h=b2.at
i[0]=m.l()
k=j[0]
h.$flags&2&&A.b(h)
h[2]=k
k=b2.at
i[0]=m.l()
h=j[0]
k.$flags&2&&A.b(k)
k[3]=h
h=b2.at
i[0]=m.l()
k=j[0]
h.$flags&2&&A.b(h)
h[4]=k
k=b2.at
i[0]=m.l()
h=j[0]
k.$flags&2&&A.b(k)
k[5]=h
h=b2.at
i[0]=m.l()
k=j[0]
h.$flags&2&&A.b(h)
h[6]=k
k=b2.at
i[0]=m.l()
j=j[0]
k.$flags&2&&A.b(k)
k[7]=j
break
case"compression":k=J.d(m.a,m.d++)
if(!(k>=0&&k<8))return A.a(B.c_,k)
b2.ax=B.c_[k]
break
case"dataWindow":k=m.l()
j=$.V()
j.$flags&2&&A.b(j)
j[0]=k
k=$.ad()
if(0>=k.length)return A.a(k,0)
i=k[0]
j[0]=m.l()
h=k[0]
j[0]=m.l()
g=k[0]
j[0]=m.l()
k=q.a(A.k([i,h,g,k[0]],r))
b2.r=k
b2.w=k[2]-k[0]+1
b2.x=k[3]-k[1]+1
break
case"displayWindow":k=m.l()
j=$.V()
j.$flags&2&&A.b(j)
j[0]=k
k=$.ad()
if(0>=k.length)return A.a(k,0)
j[0]=m.l()
j[0]=m.l()
j[0]=m.l()
break
case"lineOrder":break
case"pixelAspectRatio":k=m.l()
j=$.V()
j.$flags&2&&A.b(j)
j[0]=k
k=$.ct()
if(0>=k.length)return A.a(k,0)
break
case"screenWindowCenter":k=m.l()
j=$.V()
j.$flags&2&&A.b(j)
j[0]=k
k=$.ct()
if(0>=k.length)return A.a(k,0)
j[0]=m.l()
break
case"screenWindowWidth":k=m.l()
j=$.V()
j.$flags&2&&A.b(j)
j[0]=k
k=$.ct()
if(0>=k.length)return A.a(k,0)
break
case"tiles":b2.dx=m.l()
b2.dy=m.l()
f=J.d(m.a,m.d++)
b2.fr=f&15
b2.fx=B.a.j(f,4)&15
break
case"type":e=m.d7()
if(e!=="deepscanline")if(e!=="deeptile")throw A.e(A.j("EXR Invalid type: "+e))
break
default:break}}s=b2.w
if(s===0&&b2.x===0)return
A.am(s,b2.x,c0,!1)
A.nZ(b2.w,b2.x,p.length,c0)
s=b2.w
b2.b=A.R(b3,b3,o,0,B.j,b2.x,b3,0,b2.d,b3,B.e,s,!1)
for(s=new A.cV(b6,b6.$ti.m("cV<1,2>")).gK(0);s.F();){d=s.d
switch(d.b.a){case 1:r=b2.w
q=b2.x
r=new A.dx(new Uint16Array(r*q),r,q,1)
break
case 2:r=b2.w
q=b2.x
r=new A.cg(new Float32Array(r*q),r,q,1)
break
case 0:r=b2.w
q=b2.x
r=new A.dA(new Uint32Array(r*q),r,q,1)
break
default:r=b3}q=b2.b
q.toString
q.iP(d.a,r)}if(b2.db){c={}
b=b2.dx
if(b==null)b=0
a=b2.dy
if(a==null)a=0
if(b<1||a<1)throw A.e(A.j("Invalid EXR tile size"))
A.am(b,a,c0,!1)
s=b2.r
s===$&&A.c(b5)
b2.id=b2.jK(s[0],s[2],s[1],s[3])
s=b2.r
b2.k1=b2.jL(s[0],s[2],s[1],s[3])
if(b2.fr!==2)b2.k1=1
s=b2.id
s.toString
r=b2.r
b2.fy=b2.fi(s,r[0],r[2],b2.dx,b2.fx)
r=b2.k1
r.toString
s=b2.r
b2.go=b2.fi(r,s[1],s[3],b2.dy,b2.fx)
s=b2.jJ()
b2.k2=s
s*=Math.min(b,b2.w)
b2.k3=s
b2.CW=A.oM(b2.ax,b2,s,Math.min(a,b2.x))
s=b2.k1
s.toString
r=b2.id
q=b2.fy
p=b2.go
a0=0
a1=0
for(;a1<s;++a1){r.toString
a2=0
for(;a2<r;++a2){if(!(a2<q.length))return A.a(q,a2)
k=q[a2]
if(!(a1<p.length))return A.a(p,a1)
a0+=k*p[a1]}}if(a0*8>b9.c-b9.d)throw A.e(A.j("Truncated EXR data"))
c.a=c.b=0
s=b2.id
s.toString
r=b2.k1
r.toString
b2.ay=A.p7(s*r,new A.js(c,b2),t.W)}else{s=b2.x
b2.ch=new Uint32Array(s+1)
s=t.p
a3=A.E(s,s)
for(s=p.length,a4=0;a4<p.length;p.length===s||(0,A.I)(p),++a4){a5=p[a4]
r=a5.d
r===$&&A.c("dataSize")
q=b2.w
k=a5.f
k===$&&A.c("xSampling")
a6=B.a.U(r*q,k)
k=a5.r
k===$&&A.c("ySampling")
q=a3.k(0,k)
a3.i(0,k,(q==null?0:q)+a6)}for(s=new A.cV(a3,a3.$ti.m("cV<1,2>")).gK(0);s.F();){r=s.d
a7=r.a
a6=r.b
r=b2.r
r===$&&A.c(b5)
a8=B.a.a7(-r[1],a7)
r=b2.x
q=b2.ch
p=q.length
k=q.$flags|0
for(;a8<r;a8+=a7){if(!(a8>=0&&a8<p))return A.a(q,a8)
j=q[a8]
k&2&&A.b(q)
q[a8]=j+a6}}for(s=b2.x,r=b2.ch,q=r.length,a9=0,a8=0;a8<s;++a8){if(!(a8<q))return A.a(r,a8)
a9=Math.max(a9,r[a8])}s=A.oM(b2.ax,b2,a9,b3)
b2.CW=s
s=b2.cx=s.d5()
r=b2.ch
q=r.length
p=new Uint32Array(q)
b2.cy=p
for(--q,b0=0,b1=0;b1<=q;++b1){if(B.a.a7(b1,s)===0)b0=0
p[b1]=b0
b0+=r[b1]}s=B.a.U(b2.x+s,s)
b2.ay=A.k([new Uint32Array(s-1)],t.mD)}},
jK(a,b,c,d){var s,r,q,p,o=this
switch(o.fr){case 0:s=1
break
case 1:r=Math.max(b-a+1,d-c+1)
q=o.fx
A.m(r)
s=(q===0?o.dn(r):o.df(r))+1
break
case 2:p=b-a+1
s=(o.fx===0?o.dn(p):o.df(p))+1
break
default:throw A.e(A.j("Unknown LevelMode format."))}return s},
jL(a,b,c,d){var s,r,q,p,o=this
switch(o.fr){case 0:s=1
break
case 1:r=Math.max(b-a+1,d-c+1)
q=o.fx
A.m(r)
s=(q===0?o.dn(r):o.df(r))+1
break
case 2:p=d-c+1
s=(o.fx===0?o.dn(p):o.df(p))+1
break
default:throw A.e(A.j("Unknown LevelMode format."))}return s},
dn(a){var s
for(s=0;a>1;){++s
a=B.a.j(a,1)}return s},
df(a){var s,r
for(s=0,r=0;a>1;){if((a&1)!==0)r=1;++s
a=B.a.j(a,1)}return s+r},
jJ(){var s,r,q,p,o
for(s=this.c,r=s.length,q=0,p=0;p<r;++p){o=s[p].d
o===$&&A.c("dataSize")
q+=o}return q},
fi(a,b,c,d,e){var s,r,q,p,o,n,m=J.aj(a,t.p)
for(s=e===1,r=c-b+1,q=0;q<a;++q){p=B.a.P(1,q)
o=B.a.U(r,p)
if(s&&o*p<r)++o
n=Math.max(o,1)
d.toString
m[q]=B.a.U(n+d-1,d)}return m}}
A.js.prototype={
$1(a){var s,r,q,p,o=this.b,n=o.fy,m=this.a,l=m.b
if(!(l<n.length))return A.a(n,l)
n=n[l]
s=o.go
r=m.a
if(!(r<s.length))return A.a(s,r)
s=s[r]
q=new Uint32Array(n*s)
p=l+1
m.b=p
if(p===o.id){m.b=0
m.a=r+1}return q},
$S:47}
A.hA.prototype={
nB(a){var s,r,q,p,o,n=this
if(n.db)for(s=0;s<n.ay.length;++s){r=0
for(;;){q=n.ay
if(!(s<q.length))return A.a(q,s)
q=q[s]
if(!(r<q.length))break
p=a.eI()
q.$flags&2&&A.b(q)
q[r]=p;++r}}else{q=n.ay
if(0>=q.length)return A.a(q,0)
o=q[0].length
for(s=0;s<o;++s){q=n.ay
if(0>=q.length)return A.a(q,0)
q=q[0]
p=a.eI()
q.$flags&2&&A.b(q)
if(!(s<q.length))return A.a(q,s)
q[s]=p}}}}
A.hB.prototype={
jg(a,b,c){var s,r,q,p=this,o=a.c.length,n=J.aj(o,t.nA)
for(s=0;s<o;++s)n[s]=new A.fO()
p.y=t.a3.a(n)
r=p.w
r.toString
q=B.a.V(r*p.x,2)
p.z=new Uint16Array(q)},
d5(){return this.x},
bx(a7,a8,a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6="_channelData"
if(b0==null)b0=a5.c.w
if(b1==null)b1=a5.c.cx
s=a8+b0-1
r=a9+b1-1
q=a5.c
p=q.w
if(s>=p)s=p-1
p=q.x
if(r>=p)r=p-1
a5.a=s-a8+1
a5.b=r-a9+1
o=q.c
n=o.length
for(m=0,l=0;l<n;++l){k=o[l]
q=a5.y
q===$&&A.c(a6)
if(!(l<q.length))return A.a(q,l)
j=q[l]
j.b=j.a=m
q=k.f
q===$&&A.c("xSampling")
i=B.a.U(a8,q)
h=B.a.U(s,q)
q=i*q<a8?0:1
q=h-i+q
j.c=q
p=k.r
p===$&&A.c("ySampling")
i=B.a.U(a9,p)
h=B.a.U(r,p)
g=i*p<a9?0:1
g=h-i+g
j.d=g
j.e=p
p=k.d
p===$&&A.c("dataSize")
p=p/2|0
j.f=p
m+=q*g*p}f=a7.q()
e=a7.q()
if(e>=8192)throw A.e(A.j("Error in header for PIZ-compressed data (invalid bitmap size)."))
d=new Uint8Array(8192)
if(f<=e){c=a7.ad(e-f+1)
b=c.c-c.d
for(a=f,l=0;l<b;++l,a=a0){a0=a+1
q=J.d(c.a,c.d+l)
if(!(a<8192))return A.a(d,a)
d[a]=q}}a1=new Uint16Array(65536)
a2=a5.mh(d,a1)
A.rz(a7,a7.l(),a5.z,m)
for(l=0;l<n;++l){q=a5.y
q===$&&A.c(a6)
if(!(l<q.length))return A.a(q,l)
j=q[l]
a=0
for(;;){q=j.f
q===$&&A.c("size")
if(!(a<q))break
p=a5.z
p.toString
g=j.a
g===$&&A.c("start")
a3=j.c
a3===$&&A.c("nx")
a4=j.d
a4===$&&A.c("ny")
A.rC(p,g+a,a3,q,a4,a3*q,a2);++a}}q=a5.z
q.toString
a5.jv(a1,q,m)
q=a5.r
if(q==null){q=a5.w
q.toString
q=a5.r=A.a_(!1,q*a5.x+73728)}q.a=0
for(;a9<=r;++a9)for(l=0;l<n;++l){q=a5.y
q===$&&A.c(a6)
if(!(l<q.length))return A.a(q,l)
j=q[l]
q=j.e
q===$&&A.c("ys")
if(B.a.a7(a9,q)!==0)continue
q=j.c
q===$&&A.c("nx")
p=j.f
p===$&&A.c("size")
a8=q*p
for(;a8>0;--a8){q=a5.r
q.toString
p=a5.z
p.toString
g=j.b
g===$&&A.c("end")
j.b=g+1
if(!(g>=0&&g<p.length))return A.a(p,g)
q.a9(p[g])}}q=a5.r
return J.D(B.d.gu(q.c),0,q.a)},
cH(a,b,c){return this.bx(a,b,c,null,null)},
jv(a,b,c){var s,r,q,p=t.L
p.a(a)
p.a(b)
for(p=b.length,s=b.$flags|0,r=0;r<c;++r){if(!(r<p))return A.a(b,r)
q=b[r]
if(!(q>=0&&q<65536))return A.a(a,q)
q=a[q]
s&2&&A.b(b)
b[r]=q}},
mh(a,b){var s,r,q,p,o,n
for(s=b.$flags|0,r=0,q=0;q<65536;++q){if(q!==0){p=q>>>3
if(!(p<8192))return A.a(a,p)
p=(a[p]&1<<(q&7))>>>0!==0}else p=!0
if(p){o=r+1
s&2&&A.b(b)
if(!(r<65536))return A.a(b,r)
b[r]=q
r=o}}for(o=r;o<65536;o=n){n=o+1
s&2&&A.b(b)
if(!(o<65536))return A.a(b,o)
b[o]=0}return r-1}}
A.fO.prototype={}
A.hC.prototype={
d5(){return this.w},
bx(a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a4.Z(),a3=a1.r
a3.toString
a3=a1.w*a3
s=A.fZ(a2,a3)
a2=a1.x;(a2==null?a1.x=A.a_(!1,a3):a2).a=0
r=A.k([0,0,0,0],t.t)
q=new Uint32Array(1)
p=J.D(B.o.gu(q),0,null)
if(a7==null)a7=a1.c.w
if(a8==null)a8=a1.c.cx
o=a5+a7-1
n=a6+a8-1
a2=a1.c
a3=a2.w
if(o>=a3)o=a3-1
a3=a2.x
if(n>=a3)n=a3-1
a1.a=o-a5+1
a1.b=n-a6+1
a2=a2.c
m=a2.length
for(a3=p.length,l=s.length,k=a6,j=0;k<=n;++k)for(i=0;i<m;++i){if(!(i<a2.length))return A.a(a2,i)
h=a2[i]
g=h.r
g===$&&A.c("ySampling")
if(B.a.a7(a6,g)!==0)continue
g=h.f
g===$&&A.c("xSampling")
f=B.a.U(a5,g)
e=B.a.U(o,g)
g=f*g<a5?0:1
d=e-f+g
if(0>=1)return A.a(q,0)
q[0]=0
g=h.c
g===$&&A.c("dataType")
switch(g.a){case 0:B.c.i(r,0,j)
B.c.i(r,1,r[0]+d)
B.c.i(r,2,r[1]+d)
j=r[2]+d
for(c=0;c<d;++c){g=r[0]
B.c.i(r,0,g+1)
if(!(g>=0&&g<l))return A.a(s,g)
g=s[g]
b=r[1]
B.c.i(r,1,b+1)
if(!(b>=0&&b<l))return A.a(s,b)
b=s[b]
a=r[2]
B.c.i(r,2,a+1)
if(!(a>=0&&a<l))return A.a(s,a)
a=s[a]
q[0]=q[0]+((g<<24|b<<16|a<<8)>>>0)
for(a0=0;a0<4;++a0){g=a1.x
g.toString
if(!(a0<a3))return A.a(p,a0)
g.t(p[a0])}}break
case 1:B.c.i(r,0,j)
B.c.i(r,1,r[0]+d)
j=r[1]+d
for(c=0;c<d;++c){g=r[0]
B.c.i(r,0,g+1)
if(!(g>=0&&g<l))return A.a(s,g)
g=s[g]
b=r[1]
B.c.i(r,1,b+1)
if(!(b>=0&&b<l))return A.a(s,b)
b=s[b]
q[0]=q[0]+((g<<8|b)>>>0)
for(a0=0;a0<2;++a0){g=a1.x
g.toString
if(!(a0<a3))return A.a(p,a0)
g.t(p[a0])}}break
case 2:B.c.i(r,0,j)
B.c.i(r,1,r[0]+d)
B.c.i(r,2,r[1]+d)
j=r[2]+d
for(c=0;c<d;++c){g=r[0]
B.c.i(r,0,g+1)
if(!(g>=0&&g<l))return A.a(s,g)
g=s[g]
b=r[1]
B.c.i(r,1,b+1)
if(!(b>=0&&b<l))return A.a(s,b)
b=s[b]
a=r[2]
B.c.i(r,2,a+1)
if(!(a>=0&&a<l))return A.a(s,a)
a=s[a]
q[0]=q[0]+((g<<24|b<<16|a<<8)>>>0)
for(a0=0;a0<4;++a0){g=a1.x
g.toString
if(!(a0<a3))return A.a(p,a0)
g.t(p[a0])}}break}}a2=a1.x
return J.D(B.d.gu(a2.c),0,a2.a)},
cH(a,b,c){return this.bx(a,b,c,null,null)}}
A.hD.prototype={
d5(){return 1},
bx(a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=a0.c,a=A.a_(!1,(b-a0.d)*2)
if(a3==null)a3=c.c.w
if(a4==null)a4=c.c.cx
s=a1+a3-1
r=a2+a4-1
q=c.c
p=q.w
if(s>=p)s=p-1
q=q.x
if(r>=q)r=q-1
c.a=s-a1+1
c.b=r-a2+1
while(q=a0.d,q<b){p=a0.a
a0.d=q+1
q=J.d(p,q)
p=$.ax()
p.$flags&2&&A.b(p)
p[0]=q
q=$.aL()
if(0>=q.length)return A.a(q,0)
o=q[0]
if(o<0){n=-o
for(;m=n-1,n>0;n=m)a.t(J.d(a0.a,a0.d++))}else for(n=o;m=n-1,n>=0;n=m)a.t(J.d(a0.a,a0.d++))}l=J.D(B.d.gu(a.c),0,a.a)
k=l.length
for(b=l.$flags|0,j=1;j<k;++j){q=l[j-1]
p=l[j]
b&2&&A.b(l)
l[j]=q+p-128}b=c.r
if(b==null||b.length!==k)b=c.r=new Uint8Array(k)
q=B.a.V(k+1,2)
for(i=0,h=0;;q=d,i=f){if(h<k){g=h+1
f=i+1
if(!(i<k))return A.a(l,i)
p=l[i]
b.$flags&2&&A.b(b)
e=b.length
if(!(h<e))return A.a(b,h)
b[h]=p}else break
if(g<k){h=g+1
d=q+1
if(!(q<k))return A.a(l,q)
q=l[q]
if(!(g<e))return A.a(b,g)
b[g]=q}else break}return b},
cH(a,b,c){return this.bx(a,b,c,null,null)},
G(a){return A.y(this.w)}}
A.eJ.prototype={
d5(){return this.x},
bx(a,b,c,d,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a.Z(),e=g.w
if(e==null)e=0
s=A.fZ(f,e*g.x)
if(d==null)d=g.c.w
if(a0==null)a0=g.c.cx
r=b+d-1
q=c+a0-1
f=g.c
e=f.w
if(r>=e)r=e-1
f=f.x
if(q>=f)q=f-1
g.a=r-b+1
g.b=q-c+1
p=s.length
for(f=s.$flags|0,o=1;o<p;++o){e=s[o-1]
n=s[o]
f&2&&A.b(s)
s[o]=e+n-128}f=g.y
if(f==null||f.length!==p)f=g.y=new Uint8Array(p)
e=B.a.V(p+1,2)
for(m=0,l=0;;e=h,m=j){if(l<p){k=l+1
j=m+1
if(!(m<p))return A.a(s,m)
n=s[m]
f.$flags&2&&A.b(f)
i=f.length
if(!(l<i))return A.a(f,l)
f[l]=n}else break
if(k<p){l=k+1
h=e+1
if(!(e<p))return A.a(s,e)
e=s[e]
if(!(k<i))return A.a(f,k)
f[k]=e}else break}return f},
cH(a,b,c){return this.bx(a,b,c,null,null)},
G(a){return A.y(this.w)}}
A.jn.prototype={
aL(a){return A.O(new A.jq(this,a),t._)},
aC(a){return A.O(new A.jo(this,a),t.H)},
kO(a){var s=this.a
if(s==null)return null
s=s.c
if(!(a<s.length))return A.a(s,a)
return s[a].b},
bg(a,b){return A.O(new A.jp(this,a,b),t.H)},
kN(a,b){if(this.aL(a)==null)return null
return this.aC(0)}}
A.jq.prototype={
$0(){var s=this.a,r=new A.hj(A.k([],t.lv))
r.j3(this.b,s.b)
return s.a=r},
$S:5}
A.jo.prototype={
$0(){return this.a.kO(this.b)},
$S:1}
A.jp.prototype={
$0(){return this.a.kN(this.b,this.c)},
$S:1}
A.hl.prototype={
gJ(){return this.a},
gE(){return this.b}}
A.hk.prototype={
aY(a){var s
if(a.length<16)return!1
for(s=0;s<8;++s)if(a[s]!==B.hG[s])return!1
return!0},
aL(a){return A.O(new A.jt(this,a),t._)},
kT(a){var s,r,q,p,o=this
o.b=o.a=null
if(!o.aY(a))return null
s=A.jf(a,0,16)
r=s.getUint32(8,!1)
q=s.getUint32(12,!1)
A.am(r,q,o.c,!1)
o.b=a
p=new A.hl()
p.a=r
p.b=q
return o.a=p},
kS(){var s,r,q,p,o,n,m,l,k=null,j=this.a,i=this.b
if(j==null||i==null)return k
s=B.a.V(i.length-16,8)
r=j.a
s=B.a.U(s,r)
q=j.b
if(s<q)throw A.e(A.j("Truncated farbfeld image"))
p=A.R(k,k,B.m,0,B.j,q,k,0,4,k,B.e,r,!1)
s=p.a
s.toString
o=t.Q.a(s).d
n=A.jf(i,16,k)
for(m=o.length,l=0;l<m;++l){s=n.getUint16(l*2,!1)
o.$flags&2&&A.b(o)
o[l]=s}return p},
bg(a,b){if(this.aL(a)==null)return null
return A.O(this.gkR(),t.H)}}
A.jt.prototype={
$0(){return this.a.kT(this.b)},
$S:5}
A.ju.prototype={
bH(a){var s,r,q,p,o,n,m
A.c7(a)
if(a.gL()!==B.m||a.ga_()!==4||a.gag())a=a.dG(B.m,!0,4)
s=a.a
s.toString
r=t.Q.a(s).d
q=a.gJ()*a.gE()*4
p=new Uint8Array(16+q*2)
B.d.dc(p,0,new A.ag("farbfeld"))
o=A.jf(p,0,null)
s=a.gJ()
o.$flags&2&&A.b(o,11)
o.setUint32(8,s,!1)
o.setUint32(12,a.gE(),!1)
for(s=r.length,n=0,m=16;n<q;++n,m+=2){if(!(n<s))return A.a(r,n)
o.setUint16(m,r[n],!1)}return p}}
A.du.prototype={
iK(){var s,r,q,p,o,n,m=this,l=m.c
if(l==null)return m.d
s=m.e
if(s!=null&&m.f===l)return s
l=m.d
s=l.a
r=new A.aY(new Uint8Array(s*4),s,4)
for(q=0;q<s;++q){p=l.aa(q)
o=l.aR(q)
n=l.aQ(q)
r.bm(q,p,o,n,q===m.c?0:255)}m.f=m.c
return m.e=r}}
A.eA.prototype={
j5(a){var s,r,q,p,o,n,m=this
m.a=a.q()
m.b=a.q()
m.c=a.q()
m.d=a.q()
s=a.I()
m.e=(s&64)!==0
if((s&128)!==0){m.f=A.na(B.a.P(1,(s&7)+1))
for(r=0;q=m.f,r<q.b;++r){p=J.d(a.a,a.d++)
o=J.d(a.a,a.d++)
n=J.d(a.a,a.d++)
q.d.bb(r,p,o,n)
q.e=null}}m.y=a.d-a.b}}
A.hE.prototype={}
A.cb.prototype={$iN:1,
gJ(){return this.a},
gE(){return this.b}}
A.jx.prototype={
aY(a){var s,r
this.r=A.w(a,!1,null,0)
this.a=new A.cb(A.k([],t.lM))
try{s=this.fR()
return s}catch(r){return!1}},
aL(a){return A.O(new A.jA(this,a),t.bT)},
l8(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
g.r=A.w(a,!1,null,0)
g.a=new A.cb(A.k([],t.lM))
if(!g.fR())return null
o=g.a
A.am(o.a,o.b,g.b,!0)
s=A.E(t.p,t.cT)
try{while(o=g.r,n=o.d,n<o.c){m=o.a
o.d=n+1
r=J.d(m,n)
switch(r){case 44:q=g.hl()
if(q==null){o=g.a
return o}o=q
o.r=g.f
o.w=g.d
n=g.c!==0
o.x=n?g.e:-1
if(n){if(q.f==null&&g.a.e!=null){o=g.e
n=J.d(s,o)
if(n==null){n=g.a.e
m=n.a
l=n.b
k=n.c
n=n.d
n=new A.du(m,l,k,new A.aY(new Uint8Array(A.o(n.c)),n.a,n.b))
J.a1(s,o,n)
o=n}else o=n
q.f=o}if(q.f!=null)q.f.c=g.e}B.c.C(g.a.r,q)
break
case 33:o=g.r
p=J.d(o.a,o.d++)
if(J.ca(p,255)){o=g.r
if(o.aB(J.d(o.a,o.d++))==="NETSCAPE2.0"){j=J.d(o.a,o.d++)
i=J.d(o.a,o.d++)
if(j===3&&i===1)g.w=o.q()}else g.dC()}else if(J.ca(p,249)){o=g.r
o.toString
g.lY(o)}else g.dC()
break
case 59:o=g.a
return o
default:break}}}catch(h){}return g.a},
lY(a){var s,r,q,p=this
a.I()
s=a.I()
p.f=a.q()
p.e=a.I()
a.I()
p.d=B.a.j(s,2)&7
p.c=s&1
r=a.dd(1,0)
if(J.d(r.a,r.d)===44){++a.d
q=p.hl()
if(q==null)return
q.r=p.f
q.w=p.d
r=p.c!==0
q.x=r?p.e:-1
if(r){r=q.f
if(r==null&&p.a.e!=null){r=p.a.e
r.toString
r=q.f=A.rH(r)}if(r!=null)r.c=p.e}B.c.C(p.a.r,q)}},
aC(a){return A.O(new A.jy(this,a),t.H)},
l7(a){var s,r,q,p=this,o=p.r
if(o==null||p.a==null)return null
s=p.a.r
r=s.length
if(a>=r)return null
q=s[a]
s=q.y
s===$&&A.c("_inputPosition")
o.d=s
return p.kl(q)},
bg(a,b){return A.O(new A.jz(this,a,b),t.H)},
l6(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.aL(a)==null)return f
s=g.a
r=s.r.length
if(r===1)return g.aC(0)
new A.bD(g.b,"Animation frames").cw(0,s.a,s.b,r)
for(q=f,p=q,o=p,n=o,m=0;s=g.a.r,m<s.length;++m,p=b,o=j){b=s[m]
l=g.aC(m)
if(l==null){if(n==null)return f
break}s=g.a
r=s.a
s=s.b
k=l.a
j=A.R(f,f,B.e,0,B.j,s,f,0,1,k==null?f:k.gO(),B.e,r,!1)
s=j.a
s=s==null?f:s.gO()
s.toString
i=g.jO(s)
s=p==null
if(s)h=f
else h=p.w===3?q:o
if(h==null){r=j.a
a=r==null?f:J.L(r.gu(r))
if(a==null){r=j.a
r=r==null?f:r.gu(r)
if(r==null)r=B.d.gu(new Uint8Array(0))
a=J.L(r)}B.d.a6(a,0,a.length,i)}else g.jX(h,j,i)
if(!s&&p.w===2)g.jP(j,p,i)
q=b.w===3?A.aP(j,!1,!1):f
s=b.a
s===$&&A.c("x")
r=b.b
r===$&&A.c("y")
g.jR(l,j,s,r)
j.y=b.r*10
if(n==null){j.r=g.w
n=j}else n.aM(j)}return n},
jO(a){var s,r,q,p,o,n=a.a
for(s=0;s<n;++s)if(a.aK(s)===0)return s
r=this.a
q=r.e
r=r.c
if(r==null)p=null
else{r=r.a
o=r.length
if(o!==0){if(0>=o)return A.a(r,0)
r=r[0]}else r=0
r=B.a.h(r)
p=r}if(p==null)p=0
if(q==null||p>=q.b)return 0
r=q.d
return this.fH(a,r.aa(p),r.aR(p),r.aQ(p))},
fH(a,b,c,d){var s,r,q,p,o,n,m,l=a.a
for(s=0,r=-1,q=0;q<l;++q){if(a.aK(q)===0)continue
p=b-a.aa(q)
o=c-a.aR(q)
n=d-a.aQ(q)
m=p*p+o*o+n*n
if(m===0)return q
if(r===-1||m<r){r=m
s=q}}return s},
jX(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.Z(),f=b.Z(),e=a.a
e=e==null?null:e.gO()
e.toString
s=b.a
s=s==null?null:s.gO()
s.toString
r=new Uint8Array(256)
q=e.a
q=q<256?q:256
for(p=s.a,o=!0,n=0;n<q;++n){m=e.aa(n)
l=e.aR(n)
k=e.aQ(n)
j=e.aK(n)
if(n<p&&s.aa(n)===m&&s.aR(n)===l&&s.aQ(n)===k&&s.aK(n)===j){if(!(n<256))return A.a(r,n)
r[n]=n
continue}i=j===0?c:this.fH(s,m,l,k)
if(!(n<256))return A.a(r,n)
r[n]=i
o=!1}if(o)B.d.aq(f,0,f.length,g)
else for(h=f.length,e=g.length,s=f.$flags|0,n=0;n<h;++n){if(!(n<e))return A.a(g,n)
p=g[n]
if(!(p<256))return A.a(r,p)
p=r[p]
s&2&&A.b(f)
f[n]=p}},
jP(a,b,c){var s,r,q,p,o,n=a.Z(),m=a.gJ(),l=b.a
l===$&&A.c("x")
if(l<m)s=l
else s=m
r=b.c
r===$&&A.c("width")
q=l+r
q=q<m?q:m
l=b.b
l===$&&A.c("y")
r=b.d
r===$&&A.c("height")
p=l+r
p=p<a.gE()?p:a.gE()
for(o=l;o<p;++o){l=o*m
B.d.a6(n,l+s,l+q,c)}},
hl(){var s,r=this.r
if(r.d>=r.c)return null
s=new A.hE()
s.j5(r);++this.r.d
this.dC()
return s},
kl(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
if(f.x==null){f.x=new Uint8Array(256)
f.y=new Uint8Array(4095)
f.z=new Uint8Array(4096)
f.Q=new Uint32Array(4096)}s=f.as=f.r.I()
r=B.a.X(1,s)
f.fr=r;++r
f.dy=r
f.dx=r+1;++s
f.db=s
f.cy=B.a.X(1,s)
f.ch=0
f.cx=4098
f.ax=f.ay=0
s=f.x
s.toString
s.$flags&2&&A.b(s)
s[0]=0
s=f.Q
s.toString
B.o.a6(s,0,4096,4098)
s=a.c
s===$&&A.c("width")
r=a.d
r===$&&A.c("height")
q=a.a
q===$&&A.c("x")
p=f.a
if(q+s<=p.a){q=a.b
q===$&&A.c("y")
q=q+r>p.b}else q=!0
if(q)return e
q=a.f
o=q==null?p.e:q
if(o==null)o=f.kA(a.x)
f.at=s*r
n=A.R(e,e,B.e,0,B.j,r,e,0,1,o.iK(),B.e,s,!1)
m=new Uint8Array(s)
q=a.e
q===$&&A.c("interlaced")
if(q){q=a.b
q===$&&A.c("y")
for(r=q+r,l=0,k=0;l<4;++l)for(j=q+B.dZ[l];j<r;j+=B.fr[l],++k){if(!f.fN(m))return n
p=n.a
i=p==null
h=i?e:p.a
g=j*(h==null?0:h)
p=i?e:J.L(p.gu(p))
if(p==null){p=n.a
p=p==null?e:p.gu(p)
if(p==null)p=B.d.gu(new Uint8Array(0))
p=J.L(p)}B.d.aq(p,g,g+s,m)}}else for(j=0;j<r;++j){if(!f.fN(m))return n
q=n.a
p=q==null
i=p?e:q.a
g=j*(i==null?0:i)
q=p?e:J.L(q.gu(q))
if(q==null){q=n.a
q=q==null?e:q.gu(q)
if(q==null)q=B.d.gu(new Uint8Array(0))
q=J.L(q)}B.d.aq(q,g,g+s,m)}return n},
kA(a){var s,r,q,p,o,n,m,l=this.as
if(l<1)s=1
else s=l>8?8:l
r=B.a.X(1,s)
q=A.na(r)
for(l=q.d,p=r-1,o=r===1,n=0;n<r;++n){m=o?0:B.b.a4(n*255/p)
l.bb(n,m,m,m)
q.e=null}if(a>=0)q.c=a
return q},
jR(a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a2.a,a=b==null?null:b.gO(),a0=a.a,a1=J.bR(a0,t.y)
for(s=0;s<a0;++s)a1[s]=a.aK(s)!==0
r=a2.Z()
q=a3.Z()
p=a2.gJ()
o=a3.gJ()
n=a3.gE()
b=a2.a
m=a1.length
l=r.length
k=q.$flags|0
j=b==null
i=0
for(;;){h=j?null:b.b
if(!(i<(h==null?0:h)))break
g=i+a5
if(g>=n)break
for(f=i*p,h=g*o,e=0;e<p;++e,++f){d=e+a4
if(d>=o)break
if(!(f>=0&&f<l))return A.a(r,f)
s=r[f]
if(s<m&&a1[s]){c=h+d
k&2&&A.b(q)
if(!(c>=0&&c<q.length))return A.a(q,c)
q[c]=s}}++i}},
fR(){var s,r,q,p,o,n=this,m=n.r.aB(6)
if(m!=="GIF87a"&&m!=="GIF89a")return!1
s=n.a
s.toString
s.a=n.r.q()
s=n.a
s.toString
s.b=n.r.q()
r=n.r.I()
s=n.a
s.toString
s.c=new A.b5(new Uint8Array(A.o(A.k([n.r.I()],t.t))));++n.r.d
if((r&128)!==0){s=n.a
s.toString
s.e=A.na(B.a.P(1,(r&7)+1))
for(q=0;q<n.a.e.b;++q){s=n.r
p=J.d(s.a,s.d++)
s=n.r
o=J.d(s.a,s.d++)
s=n.r
r=J.d(s.a,s.d++)
s=n.a.e
s.d.bb(q,p,o,r)
s.e=null}}n.a.toString
return!0},
fN(a){var s=this,r=s.at
r.toString
s.at=r-a.length
if(!s.kz(a))return!1
if(s.at===0)s.dC()
return!0},
dC(){var s,r,q,p=this.r
if(p.d>=p.c)return!0
s=p.I()
for(;;){if(s!==0){p=this.r
p=p.d<p.c}else p=!1
if(!p)break
p=this.r
r=p.d+=s
if(r>=p.c)return!0
q=p.a
p.d=r+1
s=J.d(q,r)}return!0},
kz(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="_stack",d="_suffix",c=f.ch
if(c>4095)return!1
s=a.length
r=0
if(c!==0){q=a.$flags|0
for(;;){if(!(c!==0&&r<s))break
p=r+1
o=f.y
o===$&&A.c(e)
c=f.ch=c-1
if(!(c>=0))return A.a(o,c)
o=o[c]
q&2&&A.b(a)
if(!(r<s))return A.a(a,r)
a[r]=o
r=p}}for(c=a.$flags|0;r<s;){n=f.CW=f.ky()
if(n==null)return!1
if(n===f.dy)return!1
q=f.fr
if(n===q){o=f.dx
m=f.Q
m.toString
l=Math.min(o,4096)
if(q<l)B.o.a6(m,q,l,4098)
f.dx=f.dy+1
q=f.as+1
f.db=q
f.cy=B.a.X(1,q)
f.cx=4098}else{if(n<q){p=r+1
c&2&&A.b(a)
if(!(r>=0))return A.a(a,r)
a[r]=n
r=p}else{o=f.Q
o.toString
if(n>>>0!==n||n>=4096)return A.a(o,n)
if(o[n]===4098){m=f.dx-2
if(n===m){n=f.cx
k=f.z
k===$&&A.c(d)
j=f.y
j===$&&A.c(e)
i=f.ch++
q=f.ef(o,n,q)
j.$flags&2&&A.b(j)
if(!(i>=0&&i<4095))return A.a(j,i)
j[i]=q
k.$flags&2&&A.b(k)
if(!(m>=0&&m<4096))return A.a(k,m)
k[m]=q}else return!1}h=0
for(;;){g=h+1
if(!(h<=4095&&n>f.fr&&n<=4095))break
q=f.y
q===$&&A.c(e)
o=f.ch++
m=f.z
m===$&&A.c(d)
if(!(n>=0&&n<4096))return A.a(m,n)
m=m[n]
q.$flags&2&&A.b(q)
if(!(o>=0&&o<4095))return A.a(q,o)
q[o]=m
n=f.Q[n]
h=g}if(g>=4095||n>4095)return!1
q=f.y
q===$&&A.c(e)
o=f.ch
m=f.ch=o+1
q.$flags&2&&A.b(q)
if(!(o>=0&&o<4095))return A.a(q,o)
q[o]=n
o=m
for(;;){if(!(o!==0&&r<s))break
p=r+1
o=f.ch=o-1
if(!(o>=0&&o<4095))return A.a(q,o)
m=q[o]
c&2&&A.b(a)
if(!(r>=0&&r<s))return A.a(a,r)
a[r]=m
r=p}}q=f.cx
if(q!==4098){o=f.Q
o.toString
m=f.dx-2
if(!(m>=0&&m<4096))return A.a(o,m)
m=o[m]===4098
o=m}else o=!1
if(o){o=f.Q
o.toString
m=f.dx-2
o.$flags&2&&A.b(o)
if(!(m>=0&&m<4096))return A.a(o,m)
o[m]=q
k=f.CW
j=f.z
i=f.fr
if(k===m){j===$&&A.c(d)
q=f.ef(o,q,i)
j.$flags&2&&A.b(j)
j[m]=q}else{j===$&&A.c(d)
k.toString
q=f.ef(o,k,i)
j.$flags&2&&A.b(j)
j[m]=q}}q=f.CW
q.toString
f.cx=q}}return!0},
ky(){var s,r,q,p,o=this
if(o.db>12)return null
while(s=o.ay,r=o.db,s<r){s=o.jC()
s.toString
r=o.ax
q=o.ay
o.ax=(r|B.a.X(s,q))>>>0
o.ay=q+8}q=o.ax
if(!(r>=0&&r<13))return A.a(B.bI,r)
p=B.bI[r]
o.ax=B.a.az(q,r)
o.ay=s-r
s=o.dx
if(s<4097){++s
o.dx=s
s=s>o.cy&&r<12}else s=!1
if(s){o.cy=o.cy<<1>>>0
o.db=r+1}return q&p},
ef(a,b,c){var s,r,q=0
for(;;){if(b>c){s=q+1
r=q<=4095
q=s}else r=!1
if(!r)break
if(b>4095)return 4098
a.toString
if(!(b>=0))return A.a(a,b)
b=a[b]}return b},
jC(){var s,r,q=this,p=q.x,o=p[0],n=p.$flags|0
if(o===0){o=q.r.I()
n&2&&A.b(p)
p[0]=o
p=q.x
o=p[0]
if(o===0)return null
B.d.aq(p,1,1+o,q.r.ad(o).Z())
p=q.x
s=p[1]
p.$flags&2&&A.b(p)
p[1]=2
p[0]=p[0]-1}else{r=p[1]
n&2&&A.b(p)
p[1]=r+1
if(!(r<256))return A.a(p,r)
s=p[r]
p[0]=o-1}return s}}
A.jA.prototype={
$0(){return this.a.l8(this.b)},
$S:25}
A.jy.prototype={
$0(){return this.a.l7(this.b)},
$S:1}
A.jz.prototype={
$0(){return this.a.l6(this.b,this.c)},
$S:1}
A.jB.prototype={
ghg(){return B.ds},
hL(a,b){var s,r,q,p=this
if(!a.gag())s=a.gL()!==B.e||a.ga_()<3
else s=!1
if(s)a=a.dG(B.e,!0,Math.max(a.ga_(),3))
if(p.id==null){p.id=A.a_(!1,8192)
if(!a.gag()){s=A.nn(a,256,10)
p.as=s
p.z=A.qe(a,B.aN,s,p.ghg(),1)}else p.z=a
p.Q=b
p.at=a.gJ()
p.ax=a.gE()
return}if(p.ay===0){s=p.at
s===$&&A.c("_width")
r=p.ax
r===$&&A.c("_height")
p.hG(s,r)
p.hA()}s=p.z
s.toString
p.hF(s)
s=p.z
s.toString
r=p.at
r===$&&A.c("_width")
q=p.ax
q===$&&A.c("_height")
p.f8(s,r,q);++p.ay
if(!a.gag()){s=A.nn(a,256,10)
p.as=s
p.z=A.qe(a,B.aN,s,p.ghg(),1)}else p.z=a
p.Q=b},
aM(a){return this.hL(a,null)},
dH(){var s,r,q,p,o=this
if(o.id==null)return null
if(o.ay===0){s=o.at
s===$&&A.c("_width")
r=o.ax
r===$&&A.c("_height")
o.hG(s,r)
o.hA()}s=o.z
s.toString
o.hF(s)
s=o.z
s.toString
r=o.at
r===$&&A.c("_width")
q=o.ax
q===$&&A.c("_height")
o.f8(s,r,q)
o.id.t(59)
o.as=o.z=null
o.ay=0
q=o.id
p=J.D(B.d.gu(q.c),0,q.a)
o.id=null
return p},
bH(a){var s,r,q,p,o=this
A.c7(a)
s=a.ga8().length
if(s<=1){o.aM(a)
s=o.dH()
s.toString
return s}o.b=a.r
for(s=a.ga8(),r=s.length,q=0;q<s.length;s.length===r||(0,A.I)(s),++q){p=s[q]
o.hL(p,B.a.V(p.y,10))}s=o.dH()
s.toString
return s},
f8(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(!a.gag())throw A.e(A.j("GIF can only encode palette images."))
s=a.a
r=s==null?null:s.gO()
q=r.a
p=this.id
p.t(44)
p.a9(0)
p.a9(0)
p.a9(b)
p.a9(c)
o=J.D(r.gu(r),0,null)
p.t(135)
n=r.b
if(n===3)p.a5(o)
else if(n===4)for(s=o.length,m=0,l=0;m<q;++m,l+=4){if(!(l<s))return A.a(o,l)
p.t(o[l])
k=l+1
if(!(k<s))return A.a(o,k)
p.t(o[k])
k=l+2
if(!(k<s))return A.a(o,k)
p.t(o[k])}else if(n===1||n===2)for(s=o.length,m=0,l=0;m<q;++m,l+=n){if(!(l>=0&&l<s))return A.a(o,l)
j=o[l]
p.t(j)
p.t(j)
p.t(j)}for(m=q;m<256;++m){p.t(0)
p.t(0)
p.t(0)}this.kJ(a,b,c)},
kJ(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d={}
e.go=e.CW=e.ch=0
e.fy=new Uint8Array(256)
e.id.t(8)
s=new Int32Array(5003)
r=new Int32Array(5003)
q=a.a
p=q.gK(q)
p.F()
e.cx=e.cy=9
e.dx=511
e.dy=256
e.db=257
e.fx=!1
e.fr=258
d.a=!1
o=new A.jC(d,p)
n=o.$0()
for(m=0,l=5003;l<65536;l*=2)++m
m=8-m
for(k=0;k<5003;++k)s[k]=-1
e.cQ(e.dy)
for(j=!0;j;){i=o.$0()
for(j=!1;i!==-1;){h=(i<<12>>>0)+n
k=(B.a.X(i,m)^n)>>>0
if(!(k<5003))return A.a(s,k)
q=s[k]
if(q===h){n=r[k]
i=o.$0()
continue}else if(q>=0){g=5003-k
if(k===0)g=1
do{k-=g
if(k<0)k+=5003
if(!(k>=0&&k<5003))return A.a(s,k)
q=s[k]
if(q===h){n=r[k]
j=!0
break}}while(q>=0)
if(j)break}e.cQ(n)
q=e.fr
if(q<4096){e.fr=q+1
r[k]=q
s[k]=h}else{for(k=0;k<5003;++k)s[k]=-1
q=e.dy
e.fr=q+2
e.fx=!0
e.cQ(q)}f=o.$0()
n=i
i=f}}e.cQ(n)
e.cQ(e.db)
e.id.t(0)},
cQ(a){var s,r=this,q=r.ch,p=r.CW
if(!(p>=0&&p<17))return A.a(B.c7,p)
q&=B.c7[p]
r.ch=q
if(p>0){q=(q|B.a.P(a,p))>>>0
r.ch=q}else{r.ch=a
q=a}p+=r.cx
r.CW=p
while(p>=8){r.fa(q&255)
q=B.a.j(r.ch,8)
r.ch=q
p=r.CW-=8}if(r.fr>r.dx||r.fx)if(r.fx){s=r.cy
r.cx=s
r.dx=B.a.P(1,s)-1
r.fx=!1}else{s=++r.cx
if(s===12)r.dx=4096
else r.dx=B.a.P(1,s)-1}if(a===r.db){while(p>0){r.fa(q&255)
q=B.a.j(r.ch,8)
r.ch=q
p=r.CW-=8}r.hB()}},
hB(){var s,r=this,q=r.go
if(q>0){r.id.t(q)
q=r.id
q.toString
s=r.fy
s===$&&A.c("_block")
q.iF(s,r.go)
r.go=0}},
fa(a){var s,r,q=this,p=q.fy
p===$&&A.c("_block")
s=q.go
r=s+1
q.go=r
p.$flags&2&&A.b(p)
if(!(s<256))return A.a(p,s)
p[s]=a
if(r>=254)q.hB()},
hA(){var s,r=this
r.id.t(33)
r.id.t(255)
r.id.t(11)
r.id.a5(new A.ag("NETSCAPE2.0"))
s=r.id
s.toString
s.a5(A.k([3,1],t.t))
r.id.a9(r.b)
r.id.t(0)},
hF(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
h.id.t(33)
h.id.t(249)
h.id.t(4)
s=a.a
r=s==null?null:s.gO()
q=r.b
p=q-1
o=0
n=0
if(q===4||q===2){m=J.D(r.gu(r),0,null)
l=r.a
for(s=m.length,k=p,j=o;j<l;++j,k+=q){if(!(k>=0&&k<s))return A.a(m,k)
if(m[k]===0){o=j
n=1
break}}}h.id.t(n|8)
s=h.id
s.toString
i=h.Q
s.a9(i==null?80:i)
h.id.t(o)
h.id.t(0)},
hG(a,b){var s=this
s.id.a5(new A.ag("GIF89a"))
s.id.a9(a)
s.id.a9(b)
s.id.t(0)
s.id.t(0)
s.id.t(0)}}
A.jC.prototype={
$0(){var s,r,q=this.a
if(q.a)return-1
s=this.b
r=A.m(s.gR().gY())
if(!s.F())q.a=!0
return r},
$S:19}
A.dw.prototype={
ac(){return"IcoType."+this.b}}
A.hr.prototype={$iN:1,
gJ(){return 0},
gE(){return 0}}
A.hs.prototype={}
A.hq.prototype={
gE(){return B.a.V(A.b4.prototype.gE.call(this),2)},
gd2(){return!(this.d===40&&this.f===32)&&A.b4.prototype.gd2.call(this)}}
A.jE.prototype={
aY(a){var s,r=this,q=A.w(a,!1,null,0)
r.a=q
try{r.b=A.oQ(q)}catch(s){r.b=null}return r.b!=null},
aL(a){return A.O(new A.jH(this,a),t._)},
bg(a,b){return A.O(new A.jG(this,a,b),t.H)},
la(a,b){var s,r,q,p,o,n,m,l=this
if(l.aL(a)==null)return null
s=l.b.e
r=s.length
if(r===1)return l.aC(0)
for(q=0,p=0;p<r;++p)q+=s[p].d
if(q>4*a.length)throw A.e(A.j("ICO images share too much data"))
o=new A.bD(l.c,"Animation frames")
for(n=null,m=0;m<l.b.e.length;++m){b=l.fU(m,o)
if(b==null)continue
if(n==null){b.w=B.j
n=b}else n.aM(b)}return n},
aC(a){return A.O(new A.jF(this,a),t.H)},
fU(b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=this,b1=null,b2=b0.a
if(b2!=null){s=b0.b
s=s==null||b3>=s.d}else s=!0
if(s)return b1
s=b0.b.e
if(!(b3<s.length))return A.a(s,b3)
r=s[b3]
s=t.D.a(b2.a)
b2=b2.b+r.e
q=r.d
p=A.dZ(s,b2,b2+q)
b2=b0.c
o=A.nw(b2)
if(o.aY(p)){if(b4!=null){n=A.nw(b2).aL(p)
if(n==null)return b1
b4.dE(0,n.gJ(),n.gE())}return o.bg(p,0)}m=A.a_(!1,14)
m.a9(19778)
m.M(q)
m.M(0)
m.M(0)
s=A.w(p,!1,b1,0)
q=A.oB(A.w(J.D(B.d.gu(m.c),0,m.a),!1,b1,0))
l=s.d
k=s.l()
j=s.l()
i=$.V()
i.$flags&2&&A.b(i)
i[0]=j
j=$.ad()
if(0>=j.length)return A.a(j,0)
h=j[0]
i[0]=s.l()
j=j[0]
g=s.q()
f=s.q()
e=s.l()
if(e>=14)A.P(A.j("Unsupported BMP compression type: "+e))
if(!(e<14))return A.a(B.aA,e)
e=B.aA[e]
s.l()
i[0]=s.l()
i[0]=s.l()
i=s.l()
s.l()
d=new A.hq(q,h,j,k,g,f,e,i,l)
d.f2(s,q)
if(k!==40&&g!==1)return b1
if(b4!=null)b4.dE(0,h,B.a.V(A.b4.prototype.gE.call(d),2))
c=i===0&&f<=8?40+4*B.a.P(1,f):40+4*i
q.b=c
m.a-=4
m.M(c)
b=A.w(p,!1,b1,0)
a=new A.jk(!0,b2)
a.a=b
a.b=d
a0=a.aC(0)
if(f>=32)return a0
a1=32-B.a.a7(h,32)
a2=B.a.V(a1===32?h:h+a1,8)
for(a3=a0.gE()-1,b2=j<0,s=j===0,j=1/j<0;a3>=0;--a3){if(!(s?j:b2))a4=a3
else{q=a0.a
q=q==null?b1:q.b
a4=(q==null?0:q)-1-a3}a5=b.aD(a2)
b.d=b.d+(a5.c-a5.d)
q=a0.a
a6=q==null?b1:q.S(0,a4,b1)
if(a6==null)a6=new A.F()
for(a7=0;a7<h;){a8=J.d(a5.a,a5.d++)
a9=7
for(;;){if(!(a9>-1&&a7<h))break
if((a8&B.a.X(1,a9))>>>0!==0)a6.sv(0)
a6.F();++a7;--a9}}}return a0},
lb(a){return this.fU(a,null)}}
A.jH.prototype={
$0(){var s=this.a,r=A.w(this.b,!1,null,0)
s.a=r
return s.b=A.oQ(r)},
$S:5}
A.jG.prototype={
$0(){return this.a.la(this.b,this.c)},
$S:1}
A.jF.prototype={
$0(){return this.a.lb(this.b)},
$S:1}
A.lG.prototype={
bH(a){var s
A.c7(a)
s=a.ga8().length
if(s>1)return this.ih(a.ga8())
else return this.ih(A.k([a],t.g))},
ih(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=null
t.aL.a(a)
s=a.length
r=A.a_(!1,8192)
r.a9(0)
r.a9(this.gaJ())
r.a9(s)
q=6+s*16
p=A.k([A.k([],t.t)],t.S)
for(o=a.length,n=0,m=0;m<a.length;a.length===o||(0,A.I)(a),++m){l=a[m]
k=l.a
j=k==null
i=j?g:k.a
if((i==null?0:i)<=256){i=j?g:k.b
i=(i==null?0:i)>256}else i=!0
if(i)throw A.e(A.j("ICO and CUR support only sizes until 256"))
k=j?g:k.a
r.t(k==null?0:k)
k=l.a
k=k==null?g:k.b
r.t(k==null?0:k)
r.t(0)
r.t(0)
r.a9(this.i3(n))
r.a9(this.i_(n))
h=new A.i_().ie(l,!0)
k=h.length
r.M(k)
r.M(q)
q+=k;++n
B.c.C(p,h)}for(o=p.length,m=0;m<p.length;p.length===o||(0,A.I)(p),++m)r.a5(p[m])
return J.D(B.d.gu(r.c),0,r.a)}}
A.jI.prototype={
i3(a){return 0},
i_(a){return 32},
gaJ(){return 1}}
A.h9.prototype={}
A.cc.prototype={}
A.cN.prototype={}
A.dv.prototype={}
A.jZ.prototype={
bv(a){var s,r,q,p,o
if(a.c-a.d<14)return
for(s=0;s<12;++s){r=B.cj[s]
if(J.d(a.a,a.d++)!==r)return}q=a.Z()
p=q.length
if(p>=4&&q[0]===0&&A.jf(q,0,null).getUint32(0,!1)===p)this.f5(1,1,q)
else{if(0>=p)return A.a(q,0)
o=q[0]
if(1>=p)return A.a(q,1)
this.f5(o,q[1],A.dZ(q,2,null))}},
gny(){var s,r,q,p,o=this
if(o.c){s=o.a.a
s=s===0||s!==o.b}else s=!0
if(s)return null
r=new A.iz(A.k([],t.h))
for(s=o.a,q=1;q<=o.b;++q){p=s.k(0,q)
p.toString
r.C(0,p)}return r.ix()},
f5(a,b,c){var s=this,r=s.b
if(r===0)r=s.b=b
if(a===0||a>b||b!==r||s.a.af(a)){s.c=!1
return}s.a.i(0,a,c)}}
A.k_.prototype={
jh(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="ifd0",f="_start",e="_xStep",d="_yStep",c=i.a,b=c.as
if(b.k(0,g).a.af(274)){s=b.k(0,g).gbM()
s.toString
r=s}else r=0
q=r>=5&&r<=8
p=q?i.c:i.b
o=q?i.b:i.c
n=c.gi2()
if(n==null)throw A.e(A.j("Unsupported color mode"))
i.x!==$&&A.z("_colorMode")
i.x=n
s=c.c&&c.b!==8
i.y!==$&&A.z("_fancyUpsampling")
i.y=s
m=n===B.aQ||n===B.bu?4:3
s=A.R(h,h,B.e,0,B.j,o,h,0,m,h,B.e,p,!1)
s.e=A.ds(b)
s.gb0().k(0,g).sbM(h)
s.c=c.Q
i.d!==$&&A.z("image")
i.d=s
c=s.a
c=J.L(c.gu(c))
i.e!==$&&A.z("_data")
i.e=c
l=s.a.gau()
k=i.b-1
j=i.c-1
c=i.f
switch(r){case 2:c!==$&&A.z(f)
i.f=k*m
i.r!==$&&A.z(e)
i.r=-m
i.w!==$&&A.z(d)
i.w=l
break
case 3:c!==$&&A.z(f)
i.f=j*l+k*m
i.r!==$&&A.z(e)
i.r=-m
i.w!==$&&A.z(d)
i.w=-l
break
case 4:c!==$&&A.z(f)
i.f=j*l
i.r!==$&&A.z(e)
i.r=m
i.w!==$&&A.z(d)
i.w=-l
break
case 5:c!==$&&A.z(f)
i.f=0
i.r!==$&&A.z(e)
i.r=l
i.w!==$&&A.z(d)
i.w=m
break
case 6:c!==$&&A.z(f)
i.f=j*m
i.r!==$&&A.z(e)
i.r=l
i.w!==$&&A.z(d)
i.w=-m
break
case 7:c!==$&&A.z(f)
i.f=k*l+j*m
i.r!==$&&A.z(e)
i.r=-l
i.w!==$&&A.z(d)
i.w=-m
break
case 8:c!==$&&A.z(f)
i.f=k*l
i.r!==$&&A.z(e)
i.r=-l
i.w!==$&&A.z(d)
i.w=m
break
default:c!==$&&A.z(f)
i.f=0
i.r!==$&&A.z(e)
i.r=m
i.w!==$&&A.z(d)
i.w=l
break}},
fh(c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=this
t.ja.a(c1)
s=b9.a.CW
for(r=b9.Q,q=b9.b,p=b9.z,o=p.length,n=c1!=null,m=q/2,l=b9.c/2,k=(c0&1)===1,j=!k,i=b9.as,h=i.length,g=0;g<s.length;++g){f=s[g]
e=f.f
d=f.r
c=f.e
b=B.a.j(c0,d)
if(n){if(!(g<c1.length))return A.a(c1,g)
a=c1[g]!=null}else a=!1
if(a){if(!(g<c1.length))return A.a(c1,g)
a0=c1[g]}else{if(!(b<c.length))return A.a(c,b)
a0=c[b]}if(a0==null)return!1
a=d===0
if(a&&e===0){B.c.i(r,g,a0)
continue}if(!(g<o))return A.a(p,g)
a1=p[g]
if(a1==null||a1.length!==q){a1=new Uint8Array(q)
B.c.i(p,g,a1)}a2=e===1
a3=a2?Math.min(a0.length,B.b.bc(m)):0
a4=b9.y
a4===$&&A.c("_fancyUpsampling")
a5=a4&&a2&&a3>2
a6=!1
if(a4)if(d===1){a2=e===0||a5
a6=a2}if(a)if(a5)for(a=a0.length,a2=a1.$flags|0,a7=0;a7<a3;++a7){a8=a7<<1>>>0
if(!(a7<a))return A.a(a0,a7)
a9=a0[a7]
b0=a9*3
if(a8<q){if(a7>0){a4=a7-1
if(!(a4<a))return A.a(a0,a4)
a9=a0[a4]}a2&2&&A.b(a1)
if(!(a8<a1.length))return A.a(a1,a8)
a1[a8]=b0+a9+1>>>2}a4=a8+1
if(a4<q){b1=a7+1
if(b1<a3){if(!(b1<a))return A.a(a0,b1)
b2=a0[b1]}else b2=a0[a7]
a2&2&&A.b(a1)
if(!(a4<a1.length))return A.a(a1,a4)
a1[a4]=b0+b2+2>>>2}}else for(a=a0.length,a2=a1.$flags|0,a8=0;a8<q;++a8){a4=B.a.az(a8,e)
if(!(a4<a))return A.a(a0,a4)
a4=a0[a4]
a2&2&&A.b(a1)
if(!(a8<a1.length))return A.a(a1,a8)
a1[a8]=a4}else if(a6){b3=B.b.bc(l)
b4=k?b+1:b-1
if(b4<0||b4>=b3)b5=a0
else{if(!(b4>=0&&b4<c.length))return A.a(c,b4)
b5=c[b4]}if(b5==null&&j){if(!(g<h))return A.a(i,g)
b5=i[g]}if(b5==null){if(!n)return!1
b5=a0}if(e===0){b6=k?2:1
for(a=a0.length,a2=b5.length,a4=a1.$flags|0,a8=0;a8<q;++a8){if(!(a8<a))return A.a(a0,a8)
b1=a0[a8]
if(!(a8<a2))return A.a(b5,a8)
b7=b5[a8]
a4&2&&A.b(a1)
if(!(a8<a1.length))return A.a(a1,a8)
a1[a8]=b1*3+b7+b6>>>2}}else for(a=a0.length,a2=b5.length,a4=a1.$flags|0,a7=0;a7<a3;++a7){a8=a7<<1>>>0
if(!(a7<a))return A.a(a0,a7)
b1=a0[a7]
if(!(a7<a2))return A.a(b5,a7)
b0=b1*3+b5[a7]
if(a8<q){if(a7>0){b1=a7-1
if(!(b1<a))return A.a(a0,b1)
b7=a0[b1]
if(!(b1<a2))return A.a(b5,b1)
a9=b7*3+b5[b1]}else a9=b0
a4&2&&A.b(a1)
if(!(a8<a1.length))return A.a(a1,a8)
a1[a8]=b0*3+a9+8>>>4}b1=a8+1
if(b1<q){b7=a7+1
if(b7<a3){if(!(b7<a))return A.a(a0,b7)
b8=a0[b7]
if(!(b7<a2))return A.a(b5,b7)
b2=b8*3+b5[b7]}else b2=b0
a4&2&&A.b(a1)
if(!(b1<a1.length))return A.a(a1,b1)
a1[b1]=b0*3+b2+7>>>4}}}else for(a=a0.length,a2=a1.$flags|0,a8=0;a8<q;++a8){a4=B.a.az(a8,e)
if(!(a4<a))return A.a(a0,a4)
a4=a0[a4]
a2&2&&A.b(a1)
if(!(a8<a1.length))return A.a(a1,a8)
a1[a8]=a4}B.c.i(r,g,a1)}return!0},
jF(a){return this.fh(a,null)},
mj(a){var s,r,q,p,o,n,m=this.a.CW
for(s=this.at,r=0;r<m.length;++r){q=m[r]
p=q.e
o=B.a.j(a,q.r)
if(!(o<p.length))return A.a(p,o)
n=p[o]
B.c.i(s,r,n==null?null:new Uint8Array(A.o(n)))}this.ax=a},
hC(b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2="_data",b3="_xStep",b4=b1.f
b4===$&&A.c("_start")
s=b1.w
s===$&&A.c("_yStep")
r=b4+b5*s
b4=b1.x
b4===$&&A.c("_colorMode")
switch(b4.a){case 0:b4=b1.Q
if(0>=b4.length)return A.a(b4,0)
q=b4[0]
b4=b1.b
s=b1.r
p=q.length
o=b1.e
n=r
m=0
while(m<b4){if(!(m<p))return A.a(q,m)
l=q[m]
o===$&&A.c(b2)
o.$flags&2&&A.b(o)
k=o.length
if(!(n>=0&&n<k))return A.a(o,n)
o[n]=l
j=n+1
if(!(j<k))return A.a(o,j)
o[j]=l
j=n+2
if(!(j<k))return A.a(o,j)
o[j]=l;++m
s===$&&A.c(b3)
n+=s}break
case 1:b4=b1.Q
s=b4.length
if(0>=s)return A.a(b4,0)
p=b4[0]
p.toString
if(1>=s)return A.a(b4,1)
i=b4[1]
b4=b1.b
s=b1.r
o=p.length
k=b1.e
j=i.length
n=r
m=0
while(m<b4){if(!(m<o))return A.a(p,m)
l=p[m]
k===$&&A.c(b2)
k.$flags&2&&A.b(k)
h=k.length
if(!(n>=0&&n<h))return A.a(k,n)
k[n]=l
g=n+1
if(!(g<h))return A.a(k,g)
k[g]=l
g=n+2
if(!(g<h))return A.a(k,g)
k[g]=l
g=n+3
if(!(m<j))return A.a(i,m)
f=i[m]
if(!(g<h))return A.a(k,g)
k[g]=f;++m
s===$&&A.c(b3)
n+=s}break
case 2:b4=b1.Q
s=b4.length
if(0>=s)return A.a(b4,0)
p=b4[0]
p.toString
if(1>=s)return A.a(b4,1)
o=b4[1]
o.toString
if(2>=s)return A.a(b4,2)
e=b4[2]
b4=b1.b
s=b1.r
k=b1.e
j=p.length
h=o.length
g=e.length
n=r
m=0
while(m<b4){k===$&&A.c(b2)
if(!(m<j))return A.a(p,m)
f=p[m]
k.$flags&2&&A.b(k)
d=k.length
if(!(n>=0&&n<d))return A.a(k,n)
k[n]=f
f=n+1
if(!(m<h))return A.a(o,m)
c=o[m]
if(!(f<d))return A.a(k,f)
k[f]=c
c=n+2
if(!(m<g))return A.a(e,m)
f=e[m]
if(!(c<d))return A.a(k,c)
k[c]=f;++m
s===$&&A.c(b3)
n+=s}break
case 3:b4=b1.Q
s=b4.length
if(0>=s)return A.a(b4,0)
p=b4[0]
p.toString
if(1>=s)return A.a(b4,1)
o=b4[1]
o.toString
if(2>=s)return A.a(b4,2)
b4=b4[2]
b4.toString
b=$.ou()
s=b1.b
k=b1.r
j=p.length
h=o.length
g=b4.length
f=b1.e
n=r
m=0
while(m<s){if(!(m<j))return A.a(p,m)
l=(p[m]<<8>>>0)+65536
if(!(m<h))return A.a(o,m)
a=o[m]-128
if(!(m<g))return A.a(b4,m)
a0=b4[m]-128
f===$&&A.c(b2)
d=B.a.j(l+359*a0,8)
if(!(d<768))return A.a(b,d)
d=b[d]
f.$flags&2&&A.b(f)
c=f.length
if(!(n>=0&&n<c))return A.a(f,n)
f[n]=d
d=n+1
a1=B.a.j(l-88*a-183*a0,8)
if(!(a1<768))return A.a(b,a1)
a1=b[a1]
if(!(d<c))return A.a(f,d)
f[d]=a1
a1=n+2
d=B.a.j(l+454*a,8)
if(!(d<768))return A.a(b,d)
d=b[d]
if(!(a1<c))return A.a(f,a1)
f[a1]=d;++m
k===$&&A.c(b3)
n+=k}break
case 4:b4=b1.Q
s=b4.length
if(0>=s)return A.a(b4,0)
p=b4[0]
p.toString
if(1>=s)return A.a(b4,1)
o=b4[1]
o.toString
if(2>=s)return A.a(b4,2)
k=b4[2]
k.toString
if(3>=s)return A.a(b4,3)
a2=b4[3]
b4=b1.b
s=b1.r
j=b1.e
h=p.length
g=o.length
f=k.length
d=a2.length
n=r
m=0
while(m<b4){j===$&&A.c(b2)
if(!(m<h))return A.a(p,m)
c=p[m]
j.$flags&2&&A.b(j)
a1=j.length
if(!(n>=0&&n<a1))return A.a(j,n)
j[n]=c
c=n+1
if(!(m<g))return A.a(o,m)
a3=o[m]
if(!(c<a1))return A.a(j,c)
j[c]=a3
a3=n+2
if(!(m<f))return A.a(k,m)
c=k[m]
if(!(a3<a1))return A.a(j,a3)
j[a3]=c
c=n+3
if(!(m<d))return A.a(a2,m)
a3=a2[m]
if(!(c<a1))return A.a(j,c)
j[c]=a3;++m
s===$&&A.c(b3)
n+=s}break
case 5:b4=b1.Q
s=b4.length
if(0>=s)return A.a(b4,0)
p=b4[0]
p.toString
if(1>=s)return A.a(b4,1)
o=b4[1]
o.toString
if(2>=s)return A.a(b4,2)
k=b4[2]
k.toString
if(3>=s)return A.a(b4,3)
a2=b4[3]
b4=b1.b
s=b1.r
j=p.length
h=o.length
g=k.length
f=a2.length
d=b1.e
n=r
m=0
while(m<b4){if(!(m<j))return A.a(p,m)
a4=p[m]
if(!(m<h))return A.a(o,m)
a5=o[m]
if(!(m<g))return A.a(k,m)
b5=k[m]
if(!(m<f))return A.a(a2,m)
a6=255-a2[m]
d===$&&A.c(b2)
c=B.b.a4((255-a4)*a6/255)
d.$flags&2&&A.b(d)
a1=d.length
if(!(n>=0&&n<a1))return A.a(d,n)
d[n]=c
c=n+1
a3=B.b.a4((255-a5)*a6/255)
if(!(c<a1))return A.a(d,c)
d[c]=a3
a3=n+2
c=B.b.a4((255-b5)*a6/255)
if(!(a3<a1))return A.a(d,a3)
d[a3]=c;++m
s===$&&A.c(b3)
n+=s}break
case 6:b4=b1.Q
s=b4.length
if(0>=s)return A.a(b4,0)
p=b4[0]
p.toString
if(1>=s)return A.a(b4,1)
o=b4[1]
o.toString
if(2>=s)return A.a(b4,2)
k=b4[2]
k.toString
if(3>=s)return A.a(b4,3)
a2=b4[3]
b4=b1.b
s=b1.r
j=a2.length
h=b1.e
g=p.length
f=o.length
d=k.length
n=r
m=0
while(m<b4){if(!(m<j))return A.a(a2,m)
a7=a2[m]
h===$&&A.c(b2)
if(!(m<g))return A.a(p,m)
c=p[m]
h.$flags&2&&A.b(h)
a1=h.length
if(!(n>=0&&n<a1))return A.a(h,n)
h[n]=c*a7>>>8
c=n+1
if(!(m<f))return A.a(o,m)
a3=o[m]
if(!(c<a1))return A.a(h,c)
h[c]=a3*a7>>>8
a3=n+2
if(!(m<d))return A.a(k,m)
c=k[m]
if(!(a3<a1))return A.a(h,a3)
h[a3]=c*a7>>>8;++m
s===$&&A.c(b3)
n+=s}break
case 7:b4=b1.Q
s=b4.length
if(0>=s)return A.a(b4,0)
p=b4[0]
p.toString
if(1>=s)return A.a(b4,1)
o=b4[1]
o.toString
if(2>=s)return A.a(b4,2)
k=b4[2]
k.toString
if(3>=s)return A.a(b4,3)
b4=b4[3]
b4.toString
b=$.ou()
s=b1.b
j=b1.r
h=p.length
g=o.length
f=k.length
d=b4.length
c=b1.e
n=r
m=0
while(m<s){if(!(m<h))return A.a(p,m)
a8=(p[m]<<8>>>0)+65536
if(!(m<g))return A.a(o,m)
a=o[m]-128
if(!(m<f))return A.a(k,m)
a0=k[m]-128
a1=B.a.j(a8+359*a0,8)
if(!(a1<768))return A.a(b,a1)
a1=b[a1]
a3=B.a.j(a8-88*a-183*a0,8)
if(!(a3<768))return A.a(b,a3)
a3=b[a3]
a9=B.a.j(a8+454*a,8)
if(!(a9<768))return A.a(b,a9)
a9=b[a9]
if(!(m<d))return A.a(b4,m)
a7=b4[m]
c===$&&A.c(b2)
a1=B.a.j((255-a1)*a7,8)
c.$flags&2&&A.b(c)
b0=c.length
if(!(n>=0&&n<b0))return A.a(c,n)
c[n]=a1
a1=n+1
a3=B.a.j((255-a3)*a7,8)
if(!(a1<b0))return A.a(c,a1)
c[a1]=a3
a3=n+2
a9=B.a.j((255-a9)*a7,8)
if(!(a3<b0))return A.a(c,a3)
c[a3]=a9;++m
j===$&&A.c(b3)
n+=j}break}},
iG(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.ax
if(j>=0){k.ax=-1
s=k.at
if(k.fh(j,s))k.hC(j)
B.c.a6(s,0,s.length,null)}for(r=a;r<b;++r){if(!k.jF(r)){k.mj(r)
break}k.hC(r)}j=k.y
j===$&&A.c("_fancyUpsampling")
if(j&&b<k.c){q=k.a.CW
p=b-1
for(j=k.as,o=0;o<q.length;++o){n=q[o]
if(n.r===1){s=n.e
m=B.a.j(p,1)
if(!(m<s.length))return A.a(s,m)
l=s[m]
B.c.i(j,o,l==null?null:new Uint8Array(A.o(l)))}}}}}
A.jT.prototype={}
A.bC.prototype={
ac(){return"JpegColorMode."+this.b}}
A.ch.prototype={}
A.hM.prototype={
nP(a){var s,r,q,p,o,n=this,m=A.w(t.L.a(a),!0,null,0)
n.e=m
s=m.dd(2,0)
if(J.d(s.a,s.d)!==255||J.d(s.a,s.d+1)!==216)return!1
if(n.cf()!==216)return!1
r=n.cf()
q=!1
p=!1
for(;;){if(r!==217){m=n.e
m=m.d<m.c}else m=!1
if(!m)break
o=n.e.q()
if(o<2)break
m=n.e
m.d=m.d+(o-2)
switch(r){case 192:case 193:case 194:q=!0
break
case 218:if(q)return!0
p=!0
break}r=n.cf()}return q&&p},
bv(a){var s,r,q,p,o,n,m=this
m.e=A.w(t.L.a(a),!0,null,0)
m.lQ()
if(m.ax.length!==1)throw A.e(A.j("Only single frame JPEGs supported"))
s=m.x
s.toString
if(m.dy!=null)return
if(!m.cx){m.cx=!0
s.nx(m.b===8)}for(r=s.z,q=s.y,p=m.CW,o=0;o<r.length;++o){n=q.k(0,r[o])
B.c.C(p,A.oJ(n.a,s.f,n.b,s.r,m.jE(s,n)))}},
gdS(){var s,r=this.x.d
r.toString
s=this.b
return B.a.U(r+s-1,s)},
gi2(){var s=this,r=s.x
r=r==null?null:r.z
return A.wW(r,s.w,s.d,s.r)},
lQ(){var s,r,q,p,o,n,m,l=this
l.cy=0
if(l.cf()!==216)throw A.e(A.j("Start Of Image marker not found."))
s=l.cf()
for(;;){if(s!==217){r=l.e
r===$&&A.c("input")
r=r.d<r.c}else r=!1
if(!r)break
A:{if(s>=208&&s<=215||s===1){s=l.cf()
break A}r=l.e
r===$&&A.c("input")
q=r.q()
if(q<2)A.P(A.j("Invalid Block"))
r=l.e
p=r.aD(q-2)
o=r.d=r.d+(p.c-p.d)
switch(s){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:l.lR(s,p)
break
case 219:l.lU(p)
break
case 192:case 193:case 194:l.lW(s,p)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw A.e(A.j("Unhandled frame type "+B.a.dN(s,16)))
case 196:l.lT(p)
break
case 221:l.y=p.q()
break
case 218:l.m9(p)
break
case 255:if(J.d(r.a,o)!==255)--l.e.d
break
default:n=!1
if(J.d(r.a,o+-3)===255){r=l.e
if(J.d(r.a,r.d+-2)>=192){r=l.e
r=J.d(r.a,r.d+-2)<=254}else r=n}else r=n
if(r){l.e.d-=3
break}if(s!==0)throw A.e(A.j("Unknown JPEG marker "+B.a.dN(s,16)))
break}s=l.cf()}}m=l.fr.gny()
if(m!=null)l.Q=new A.bM("ICC_PROFILE",B.R,m)},
cf(){var s,r=this,q=r.e
q===$&&A.c("input")
if(q.d>=q.c)return 0
do{do{s=r.e.I()
if(s!==255){q=r.e
q=q.d<q.c}else q=!1}while(q)
q=r.e
if(q.d>=q.c)return s
do{s=r.e.I()
if(s===255){q=r.e
q=q.d<q.c}else q=!1}while(q)
if(s===0){q=r.e
q=q.d<q.c}else q=!1}while(q)
return s},
lV(a){if(a.l()!==1165519206)return
if(a.q()!==0)return
this.as.bv(a)},
lR(a,b){var s,r,q,p,o,n=this,m=b
if(n.dy!=null)s=a===225||a===238
else s=!1
if(s)n.dx=!0
if(a===224){s=m
r=!1
if(J.d(s.a,s.d)===74){s=m
if(J.d(s.a,s.d+1)===70){s=m
if(J.d(s.a,s.d+2)===73){s=m
if(J.d(s.a,s.d+3)===70){s=m
s=J.d(s.a,s.d+4)===0}else s=r}else s=r}else s=r}else s=r
if(s){n.r=!0
s=new A.k0()
r=m
J.d(r.a,r.d+5)
r=m
J.d(r.a,r.d+6)
r=m
J.d(r.a,r.d+7)
r=m
J.d(r.a,r.d+8)
r=m
J.d(r.a,r.d+9)
r=m
J.d(r.a,r.d+10)
r=m
J.d(r.a,r.d+11)
r=m
r=J.d(r.a,r.d+12)
s.f=r
q=m
q=J.d(q.a,q.d+13)
s.r=q
n.f=s
m.dd(14+3*r*q,14)}}else if(a===225)n.lV(m)
else if(a===226)n.fr.bv(m)
else if(a===238){s=m
r=!1
if(J.d(s.a,s.d)===65){s=m
if(J.d(s.a,s.d+1)===100){s=m
if(J.d(s.a,s.d+2)===111){s=m
if(J.d(s.a,s.d+3)===98){s=m
if(J.d(s.a,s.d+4)===101){s=m
s=J.d(s.a,s.d+5)===0}else s=r}else s=r}else s=r}else s=r}else s=r
if(s){p=new A.jT()
s=m
J.d(s.a,s.d+6)
s=m
J.d(s.a,s.d+7)
s=m
J.d(s.a,s.d+8)
s=m
J.d(s.a,s.d+9)
s=m
J.d(s.a,s.d+10)
s=m
p.d=J.d(s.a,s.d+11)
n.w=p}}else if(a===254)try{m.nE()}catch(o){}},
lU(a){var s,r,q,p,o,n,m,l,k
for(s=a.c,r=this.at;q=a.d,p=q<s,p;){p=a.a
a.d=q+1
o=J.d(p,q)
n=B.a.j(o,4)
o&=15
if(o>=4)throw A.e(A.j("Invalid number of quantization tables"))
if(r[o]==null)B.c.i(r,o,new Int16Array(64))
m=r[o]
for(q=n!==0,l=0;l<64;++l){k=q?a.q():J.d(a.a,a.d++)
m.toString
p=$.j1()
if(!(l<p.length))return A.a(p,l)
p=p[l]
m.$flags&2&&A.b(m)
if(!(p<64))return A.a(m,p)
m[p]=k}}if(p)throw A.e(A.j("Bad length for DQT block"))},
lW(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
if(i.x!=null)throw A.e(A.j("Duplicate JPG frame data found."))
s=A.E(t.p,t.fg)
r=A.k([],t.t)
q=new A.hN(s,r)
q.b=a===194
q.c=b.I()
q.d=b.q()
q.e=b.q()
p=b.I()
for(o=i.at,n=0;n<p;++n){m=J.d(b.a,b.d++)
l=J.d(b.a,b.d++)
k=B.a.j(l,4)
j=J.d(b.a,b.d++)
B.c.C(r,m)
s.i(0,m,new A.ch(k&15,l&15,o,j))}i.mB(q)
i.x=q
B.c.C(i.ax,q)},
mB(a){var s,r,q,p=a.e
p.toString
s=a.d
s.toString
if(p===0||s===0)throw A.e(A.j("Invalid JPEG dimensions "+p+"x"+s))
r=this.a
if(r>0&&p*s>r)throw A.e(A.j("JPEG dimensions "+p+"x"+s+" exceed the maximum of "+r+" pixels"))
p=a.y
s=p.a
if(s===0||s>4)throw A.e(A.j("Unsupported number of JPEG components: "+s))
for(p=new A.ah(p,p.r,p.e,A.n(p).m("ah<2>"));p.F();){s=p.d
r=s.a
q=!0
if(r>=1)if(r<=4){s=s.b
s=s<1||s>4}else s=q
else s=q
if(s)throw A.e(A.j("Invalid JPEG sampling factor"))}},
lT(a){var s,r,q,p,o,n,m,l,k,j,i,h
for(s=a.c,r=this.ch,q=this.ay;p=a.d,p<s;){o=a.a
a.d=p+1
n=J.d(o,p)
m=new Uint8Array(16)
for(l=0,k=0;k<16;++k){p=J.d(a.a,a.d++)
if(!(k<16))return A.a(m,k)
m[k]=p
l+=m[k]}j=a.aD(l)
a.d=a.d+(j.c-j.d)
i=j.Z()
if((n&16)!==0){n-=16
h=q}else h=r
if(h.length<=n)B.c.sn(h,n+1)
B.c.i(h,n,this.jG(m,i))}},
m9(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
if(++a0.cy>100)throw A.e(A.j("Too many JPEG scans"))
s=a1.I()
if(s<1||s>4)throw A.e(A.j("Invalid SOS block"))
r=a0.x
r.toString
if(a0.gi2()==null)throw A.e(A.j("Unsupported color mode ("+r.y.a+" components)"))
q=A.k([],t.ns)
for(p=a0.ay,o=a0.ch,n=r.y,m=t.hQ,l=0;l<s;++l){k=J.d(a1.a,a1.d++)
j=J.d(a1.a,a1.d++)
if(!n.af(k))throw A.e(A.j("Invalid Component in SOS block"))
i=n.k(0,k)
i.toString
h=B.a.j(j,4)&15
g=j&15
f=o.length
if(h<f){if(!(h<f))return A.a(o,h)
f=o[h]
f.toString
i.Q=m.a(f)
i.at=A.ql(f)}f=p.length
if(g<f){if(!(g<f))return A.a(p,g)
f=p[g]
f.toString
i.as=m.a(f)
i.ax=A.ql(f)}B.c.C(q,i)}e=a1.I()
d=a1.I()
c=a1.I()
p=B.a.j(c,4)
o=r.b
o.toString
if(o&&a0.b===8&&e>0)return
if(a0.dy!=null)throw A.e(B.dh)
b=!1
if(!a0.cx){a0.cx=!0
o=r.z
if(0>=o.length)return A.a(o,0)
o=n.k(0,o[0])
o.toString
if(a0.db){m=r.b
m.toString
if(!m){m=q.length
if(m===n.a)if(m<=1)o=o.a===1&&o.b===1
else o=!0
else o=b
b=o}}r.ir(b,a0.b===8)
if(b)a0.mr(r)}o=a0.e
o===$&&A.c("input")
n=a0.y
a=new A.hO(o,r,q,n,e,d,p&15,c&15,new Int16Array(64))
p=r.w
p===$&&A.c("mcusPerLine")
a.f=p
a.r=r.b
if(b)a.snv(a0.gkb())
a.bW()},
jG(a,b){var s,r,q,p,o,n,m,l,k=A.k([],t.kv),j=16
for(;;){if(!(j>0&&a[j-1]===0))break;--j}s=t.er
B.c.C(k,new A.e5(A.G(2,null,!1,s)))
if(0>=k.length)return A.a(k,0)
r=k[0]
for(q=b.length,p=0,o=0;o<j;){for(n=0;n<a[o];++n){if(0>=k.length)return A.a(k,-1)
r=k.pop()
m=r.b
if(!(p>=0&&p<q))return A.a(b,p)
B.c.i(r.a,m,new A.dv(b[p]))
while(m=r.b,m>0){if(0>=k.length)return A.a(k,-1)
r=k.pop()}r.b=m+1
B.c.C(k,r)
for(;k.length<=o;r=l){m=A.G(2,null,!1,s)
l=new A.e5(m)
B.c.C(k,l)
B.c.i(r.a,r.b,new A.cN(m))}++p}++o
if(o<j){m=A.G(2,null,!1,s)
l=new A.e5(m)
B.c.C(k,l)
B.c.i(r.a,r.b,new A.cN(m))
r=l}}if(0>=k.length)return A.a(k,0)
return k[0].a},
jE(a,b){var s,r,q,p,o,n,m,l,k=b.e
k===$&&A.c("blocksPerLine")
s=b.f
s===$&&A.c("blocksPerColumn")
r=B.a.U(8,this.b)
q=k*r
p=new Int32Array(64)
o=new Uint8Array(64)
n=A.G(s*r,null,!1,t.k)
for(m=0;m<s;++m){for(k=m*r,l=0;l<r;++l)B.c.i(n,k+l,new Uint8Array(q))
this.fg(b,m,n,k,o,p)}b.x=new Int16Array(0)
return n},
fg(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
t.bi.a(a0)
s=B.a.U(8,this.b)
r=a.x
r===$&&A.c("coefficients")
q=a.r
q===$&&A.c("blocksPerLineForMcu")
p=a.c
o=a.d
if(!(o>=0&&o<4))return A.a(p,o)
o=p[o]
o.toString
p=s===8
n=s===1
q=b*q
m=a0.length
l=r.length
k=0
for(;;){j=a.e
j===$&&A.c("blocksPerLine")
if(!(k<j))break
A:{i=q+k
h=i<<6>>>0
if(n){j=a.y?i:h
if(!(j>=0&&j<l))return A.a(r,j)
g=r[j]
if(!(a1<m))return A.a(a0,a1)
j=a0[a1]
j.toString
f=128+B.b.b8((B.b.b8((5793*B.b.b8((5793*(g*o[0])+512)/1024)+8192)/16384)+8)/16)
if(f<0)e=0
else e=f>255?255:f
j.$flags&2&&A.b(j)
if(!(k<j.length))return A.a(j,k)
j[k]=e
break A}A.xc(o,r,h,a2,a3)
d=k*s
if(p)for(j=d+8,c=0;c<8;++c){e=a1+c
if(!(e<m))return A.a(a0,e)
e=a0[e]
if(e!=null)B.d.av(e,d,j,a2,c<<3>>>0)}else A.rS(a2,s,a0,a1,d)}++k}},
i7(a){var s,r,q,p=this
t.L.a(a)
p.db=!0
try{p.bv(a)}catch(s){if(A.aS(s) instanceof A.iI)return p.fw(a)
else throw s}r=p.dy
if(r==null)return A.qi(p)
if(p.dx)return p.fw(a)
q=r.d
q===$&&A.c("image")
q.c=p.Q
return q},
fw(a){var s,r=this
t.L.a(a)
s=A.jV()
s.a=r.a
s.b=r.b
s.c=r.c
s.d=r.d
s.bv(a)
return A.qi(s)},
mr(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=B.a.U(8,c.b),a=c.fx
B.c.cj(a)
for(s=a0.z,r=s.length,q=t.h,p=a0.y,o=c.CW,n=t.k,m=0;m<s.length;s.length===r||(0,A.I)(s),++m){l=p.k(0,s[m])
k=l.a
j=a0.f
i=l.b
h=a0.r
g=l.f
g===$&&A.c("blocksPerColumn")
B.c.C(o,A.oJ(k,j,i,h,A.G(g*b,null,!1,n)))
f=i*b
e=A.k(new Array(f),q)
for(k=l.e,d=0;d<f;++d){k===$&&A.c("blocksPerLine")
e[d]=new Uint8Array(k*b)}B.c.C(a,e)}c.dy=A.p6(c)},
kc(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=a5.x
a6.toString
s=B.a.U(8,a5.b)
for(r=a6.z,q=a5.fy,p=a5.go,o=a6.y,n=a5.CW,m=a5.fx,l=0;l<r.length;++l){k=o.k(0,r[l])
k.toString
if(!(l<n.length))return A.a(n,l)
j=n[l].e
if(!(l<m.length))return A.a(m,l)
i=m[l]
for(h=k.b,g=a7*h,f=0;f<h;++f){e=g+f
d=k.f
d===$&&A.c("blocksPerColumn")
if(e>=d)break
for(d=e*s,c=f*s,b=0;b<s;++b){a=c+b
if(!(a<i.length))return A.a(i,a)
B.c.i(j,d+b,i[a])}a5.fg(k,f,j,d,q,p)}k=k.x
k===$&&A.c("coefficients")
h=a5.id
g=k.length
if(h.length<g)h=a5.id=new Int16Array(g)
B.ab.aq(k,0,g,h)}a0=a6.r*s
a1=a7*a0
a2=Math.min(a1+a0,a5.gdS())
if(a1<a2)a5.dy.iG(a1,a2)
for(l=0;l<r.length;++l){a6=o.k(0,r[l])
a6.toString
if(!(l<n.length))return A.a(n,l)
j=n[l].e
a6=a6.b
a3=a7*a6*s
a6=a3+a6*s
q=j.length
a4=a3
for(;;){if(!(a4<a6&&a4<q))break
B.c.i(j,a4,null);++a4}}}}
A.e5.prototype={}
A.iI.prototype={}
A.hN.prototype={
ir(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=i.y,r=A.n(s).m("Z<1>"),q=new A.Z(s,s.r,s.e,r);q.F();){p=s.k(0,q.d)
i.f=Math.max(i.f,p.a)
i.r=Math.max(i.r,p.b)}q=i.e
q.toString
i.w=B.b.bc(q/8/i.f)
q=i.d
q.toString
i.x=B.b.bc(q/8/i.r)
for(r=new A.Z(s,s.r,s.e,r);r.F();){q=s.k(0,r.d)
q.toString
o=i.e
o.toString
n=q.a
m=B.b.bc(B.b.bc(o/8)*n/i.f)
o=i.d
o.toString
l=q.b
k=B.b.bc(B.b.bc(o/8)*l/i.r)
j=i.w*n
n=i.x
q.e=m
q.f=k
q.r=j
n=q.w=n*l
q.y=b
q.z=a?l:0
o=a?l:n
n=b?1:64
q.x=new Int16Array(j*o*n)}},
nx(a){return this.ir(!1,a)}}
A.k0.prototype={}
A.hO.prototype={
bW(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1="blocksPerLine",a2="blocksPerColumn",a3="mcusPerLine",a4="mcusPerColumn",a5=a0.y,a6=a5.length,a7=a0.r
a7.toString
if(a7)if(a0.Q===0)s=a0.at===0?a0.gkf():a0.gkh()
else s=a0.at===0?a0.gk5():a0.gk7()
else s=a0.gkd()
a7=a6===1
if(a7){if(0>=a6)return A.a(a5,0)
r=a5[0]
q=r.e
q===$&&A.c(a1)
r=r.f
r===$&&A.c(a2)
p=q*r}else{r=a0.f
r===$&&A.c(a3)
q=a0.b.x
q===$&&A.c(a4)
p=r*q}r=a0.z
if(r==null||r===0)a0.z=p
for(r=a0.a,q=t.E,o=0;o<p;){for(n=0;n<a6;++n){if(!(n<a5.length))return A.a(a5,n)
a5[n].ay=0}a0.db=0
m=a0.z
m.toString
l=Math.min(m,p-o)
if(a7){if(0>=a5.length)return A.a(a5,0)
k=a5[0]
for(j=0;j<l;++j){q.a(s)
m=k.e
m===$&&A.c(a1)
i=B.a.U(o,m)
h=B.a.a7(o,m)
m=k.z
m=m>0?B.a.a7(i,m):i
g=k.r
g===$&&A.c("blocksPerLineForMcu")
a0.fA(k,s,m*g+h);++o
if(a0.ay!=null&&B.a.a7(o,k.e)===0)a0.er(B.a.U(o,k.e))}}else for(j=0;j<l;++j){for(n=0;n<a6;++n){if(!(n<a5.length))return A.a(a5,n)
k=a5[n]
f=k.a
e=k.b
for(d=0;d<e;++d)for(c=0;c<f;++c)a0.km(k,s,o,d,c)}++o
if(a0.ay!=null){m=a0.f
m===$&&A.c(a3)
m=B.a.a7(o,m)===0}else m=!1
if(m){m=a0.f
m===$&&A.c(a3)
a0.er(B.a.U(o,m))}}a0.cx=a0.CW=0
m=a0.cy=!1
if(o>=p)break
b=J.d(r.a,r.d)
a=J.d(r.a,r.d+1)
if(b===255)if(a>=208?a<=215:m)r.d+=2
else break}if(a0.ay!=null){if(a7){if(0>=a5.length)return A.a(a5,0)
a5=a5[0].f
a5===$&&A.c(a2)}else{a5=a0.b.x
a5===$&&A.c(a4)}a0.er(a5)}},
er(a){var s,r
while(s=this.ch,s<a){r=this.ay
r.toString
this.ch=s+1
r.$1(s)}},
e9(){var s,r,q=this,p=q.a,o=p.c
for(;;){if(!(q.cx<=24&&!q.cy))break
s=p.d
if(s>=o){q.cy=!0
break}r=J.d(p.a,s)
if(r===255){s=p.d
if(o-s<2||J.d(p.a,s+1)!==0){q.cy=!0
break}p.d+=2}else ++p.d
q.CW=(q.CW<<8|r)>>>0
q.cx+=8}},
dw(){var s=this,r=s.cx
if(r===0){s.e9()
r=s.cx
if(r===0)return null}--r
s.cx=r
return B.a.a3(s.CW,r)&1},
cP(a,b){var s,r,q,p,o,n,m=this
t.hQ.a(a)
if(m.cx<9)m.e9()
s=m.cx
if(s>=9){r=B.a.a3(m.CW,s-9)&511
if(!(r<b.length))return A.a(b,r)
q=b[r]
if(q!==0){m.cx=s-(q>>>8)
return q&255}}for(p=a;;){o=m.dw()
if(o==null)return null
if(o>>>0!==o||o>=2)return A.a(p,o)
n=p[o]
if(n instanceof A.dv)return n.a
if(!(n instanceof A.cN))return null
p=n.a}},
en(a){var s=this,r=s.cx
if(r<a){s.e9()
r=s.cx
if(r<a){s.cx=0
return null}}r-=a
s.cx=r
return(B.a.a3(s.CW,r)&B.a.P(1,a)-1)>>>0},
cT(a){var s
if(a==null)return 0
if(a===1)return this.dw()===1?1:-1
s=this.en(a)
if(s==null)return 0
if(s>=B.a.X(1,a-1))return s
return s+B.a.P(-1,a)+1},
ke(a,b,c){var s,r,q,p,o,n,m,l,k=this,j=a.Q
j===$&&A.c("huffmanTableDC")
s=a.at
s===$&&A.c("huffmanLookupDC")
r=k.cP(j,s)
q=r===0?0:k.cT(r)
j=a.ay
j===$&&A.c("pred")
j+=q
a.ay=j
b.$flags&2&&A.b(b)
s=b.length
if(!(c<s))return A.a(b,c)
b[c]=j
for(p=1;p<64;){j=a.as
j===$&&A.c("huffmanTableAC")
o=a.ax
o===$&&A.c("huffmanLookupAC")
n=k.cP(j,o)
if(n==null)break
m=n&15
l=n>>>4
if(m===0){if(l<15)break
p+=16
continue}p+=l
m=k.cT(m)
j=$.j1()
if(!(p>=0&&p<j.length))return A.a(j,p)
j=c+j[p]
b.$flags&2&&A.b(b)
if(!(j<s))return A.a(b,j)
b[j]=m;++p}},
kg(a,b,c){var s,r,q,p=a.Q
p===$&&A.c("huffmanTableDC")
s=a.at
s===$&&A.c("huffmanLookupDC")
r=this.cP(p,s)
q=r===0?0:B.a.P(this.cT(r),this.ax)
p=a.ay
p===$&&A.c("pred")
p+=q
a.ay=p
b.$flags&2&&A.b(b)
if(!(c<b.length))return A.a(b,c)
b[c]=p},
ki(a,b,c){var s,r
if(!(c<b.length))return A.a(b,c)
s=b[c]
r=this.dw()
r.toString
r=B.a.P(r,this.ax)
b.$flags&2&&A.b(b)
b[c]=(s|r)>>>0},
k6(a,b,c){var s,r,q,p,o,n,m,l=this,k=l.db
if(k>0){l.db=k-1
return}s=l.Q
r=l.as
for(k=l.ax;s<=r;){q=a.as
q===$&&A.c("huffmanTableAC")
p=a.ax
p===$&&A.c("huffmanLookupAC")
p=l.cP(q,p)
p.toString
o=p&15
n=p>>>4
if(o===0){if(n<15){k=l.en(n)
k.toString
l.db=k+B.a.P(1,n)-1
break}s+=16
continue}s+=n
q=$.j1()
if(!(s>=0&&s<q.length))return A.a(q,s)
q=c+q[s]
p=l.cT(o)
m=B.a.P(1,k)
b.$flags&2&&A.b(b)
if(!(q<b.length))return A.a(b,q)
b[q]=p*m;++s}},
eo(a,b){var s,r=B.a.P(1,this.ax),q=this.dw()
q.toString
if(q!==0){if(!(b<a.length))return A.a(a,b)
q=(a[b]&r)>>>0===0}else q=!1
if(q){if(!(b<a.length))return A.a(a,b)
q=a[b]
s=q>=0?r:-r
a.$flags&2&&A.b(a)
a[b]=q+s}},
k8(a,b,c){var s,r,q,p,o,n,m,l,k=this,j=k.Q,i=k.as
A:for(s=b.length,r=k.ax,q=0;j<=i;){p=$.j1()
if(!(j>=0&&j<p.length))return A.a(p,j)
o=c+p[j]
p=k.dx
switch(p){case 0:p=a.as
p===$&&A.c("huffmanTableAC")
n=a.ax
n===$&&A.c("huffmanLookupAC")
m=k.cP(p,n)
if(m==null)throw A.e(A.j("Invalid progressive encoding"))
l=m&15
q=m>>>4
if(l===0)if(q<15){p=k.en(q)
p.toString
k.db=p+B.a.P(1,q)
k.dx=4}else{k.dx=1
q=16}else{if(l!==1)throw A.e(A.j("invalid ACn encoding"))
k.dy=k.cT(l)
k.dx=q!==0?2:3}continue A
case 1:case 2:if(!(o<s))return A.a(b,o)
if(b[o]!==0)k.eo(b,o)
else{--q
if(q===0)k.dx=p===2?3:0}break
case 3:if(!(o<s))return A.a(b,o)
if(b[o]!==0)k.eo(b,o)
else{p=k.dy
p===$&&A.c("successiveACNextValue")
p=B.a.P(p,r)
b.$flags&2&&A.b(b)
b[o]=p
k.dx=0}break
case 4:if(!(o<s))return A.a(b,o)
if(b[o]!==0)k.eo(b,o)
break}++j}if(k.dx===4)if(--k.db===0)k.dx=0},
km(a,b,c,d,e){var s,r,q,p,o="blocksPerLineForMcu"
t.E.a(b)
s=this.f
s===$&&A.c("mcusPerLine")
r=B.a.U(c,s)*a.b+d
q=B.a.a7(c,s)*a.a+e
s=a.w
s===$&&A.c("blocksPerColumnForMcu")
if(r<s){s=a.r
s===$&&A.c(o)
s=q>=s}else s=!0
if(s)return
s=a.z
s=s>0?B.a.a7(r,s):r
p=a.r
p===$&&A.c(o)
this.fA(a,b,s*p+q)},
fA(a,b,c){var s,r,q
t.E.a(b)
s=a.x
s===$&&A.c("coefficients")
if(!a.y){b.$3(a,s,c<<6>>>0)
return}r=this.fr
if(!(c>=0&&c<s.length))return A.a(s,c)
q=s[c]
r.$flags&2&&A.b(r)
r[0]=q
b.$3(a,r,0)
q=r[0]
s.$flags&2&&A.b(s)
s[c]=q},
snv(a){this.ay=t.bZ.a(a)}}
A.jW.prototype={
aY(a){var s,r=a.length,q=!0
if(r>=2){if(0>=r)return A.a(a,0)
if(a[0]===255){if(1>=r)return A.a(a,1)
r=a[1]!==216}else r=q}else r=q
if(r)return!1
try{r=A.jV().nP(a)
return r}catch(s){return!1}},
bg(a,b){return A.O(new A.jX(this,a,b),t.H)},
cC(a){return this.bg(a,null)}}
A.jX.prototype={
$0(){var s=this.a,r=A.jV()
r.a=s.a
r.b=1
r.c=s.c
return r.i7(this.b)},
$S:1}
A.jU.prototype={
ac(){return"JpegChroma."+this.b}}
A.jY.prototype={
iR(a){a=B.a.h(B.a.H(a,1,100))
if(this.Q===a)return
this.lf(a<50?B.b.b8(5000/a):B.a.b8(200-a*2))
this.Q=a},
bH(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
A.c7(a)
s=A.a_(!0,8192)
b.c9(s,216)
b.c9(s,224)
s.a9(16)
s.t(74)
s.t(70)
s.t(73)
s.t(70)
s.t(0)
s.t(1)
s.t(1)
s.t(0)
s.a9(1)
s.a9(1)
s.t(0)
s.t(0)
b.mK(s,a.gb0())
r=a.c
if(r!=null)A.y1(s,r.i9())
b.mI(s)
r=a.gJ()
q=a.gE()
b.c9(s,192)
s.a9(17)
s.t(8)
s.a9(q)
s.a9(r)
s.t(3)
s.t(1)
s.t(17)
s.t(0)
s.t(2)
s.t(17)
s.t(1)
s.t(3)
s.t(17)
s.t(1)
b.mH(s)
b.c9(s,218)
s.a9(12)
s.t(3)
s.t(1)
s.t(0)
s.t(2)
s.t(17)
s.t(3)
s.t(17)
s.t(0)
s.t(63)
s.t(0)
b.at=b.as=0
p=a.gJ()
o=a.gE()
n=a.f
if(n==null)n=B.di
m=new Float32Array(64)
l=new Float32Array(64)
k=new Float32Array(64)
for(r=b.c,q=b.d,j=0,i=0,h=0,g=0;g<o;g+=8)for(f=0;f<p;f+=8){b.jM(a,f,g,p,o,m,l,k,n)
e=b.e
e===$&&A.c("_ydcHuffman")
d=b.r
d===$&&A.c("_yacHuffman")
j=b.el(s,m,r,j,e,d)
d=b.f
d===$&&A.c("_uvdcHuffman")
e=b.w
e===$&&A.c("_uvacHuffman")
i=b.el(s,l,q,i,d,e)
h=b.el(s,k,q,h,b.f,b.w)}c=8-b.at
b.bU(s,B.a.X(1,c)-1,c)
b.c9(s,217)
return J.D(B.d.gu(s.c),0,s.a)},
jM(a,b,c,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a.gL()===B.e&&!a.gag()&&a.ga_()>=3){s=a.a
this.jN(J.L(s.gu(s)),a.a.gau(),a.ga_(),b,c,a0,a1,a2,a3,a4,a5)
return}for(s=this.z,r=c+1,q=null,p=0;p<64;++p){o=p>>>3
n=c+o
m=b+(p&7)
if(n>=a1)n-=r+o-a1
if(m>=a0)m-=m-a0+1
l=a.a
q=l==null?null:l.S(m,n,q)
if(q==null)q=new A.F()
l=q.gO()
l=l==null?null:l.gL()
k=(l==null?q.gL():l)!==B.e?q.aO(B.e):q
j=B.b.h(k.gp())
i=k.gn(k)<3?j:B.b.h(k.gA())
h=k.gn(k)<3?j:B.b.h(k.gB())
if(k.gn(k)===2||k.gn(k)>3){g=k.gn(k)===2?k.k(0,1)/k.gD():k.ga1()
f=1-g
j=B.a.H(B.b.a4(j*g+a5.gp()*f),0,255)
i=B.a.H(B.b.a4(i*g+a5.gA()*f),0,255)
h=B.a.H(B.b.a4(h*g+a5.gB()*f),0,255)}if(!(j>=0&&j<2048))return A.a(s,j)
l=s[j]
e=i+256
if(!(e>=0&&e<2048))return A.a(s,e)
e=s[e]
d=h+512
if(!(d>=0&&d<2048))return A.a(s,d)
d=B.a.j(l+e+s[d],16)
a2.$flags&2&&A.b(a2)
if(!(p<64))return A.a(a2,p)
a2[p]=d-128
d=j+768
if(!(d<2048))return A.a(s,d)
d=s[d]
e=i+1024
if(!(e>=0&&e<2048))return A.a(s,e)
e=s[e]
l=h+1280
if(!(l>=0&&l<2048))return A.a(s,l)
l=B.a.j(d+e+s[l],16)
a3.$flags&2&&A.b(a3)
if(!(p<64))return A.a(a3,p)
a3[p]=l-128
l=j+1280
if(!(l<2048))return A.a(s,l)
l=s[l]
e=i+1536
if(!(e>=0&&e<2048))return A.a(s,e)
e=s[e]
d=h+1792
if(!(d>=0&&d<2048))return A.a(s,d)
d=B.a.j(l+e+s[d],16)
a4.$flags&2&&A.b(a4)
if(!(p<64))return A.a(a4,p)
a4[p]=d-128}},
jN(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this.z,a1=b4.gp(),a2=b4.gA(),a3=b4.gB()
for(s=a6>3,r=a4.length,q=a9-1,p=b0-1,o=0,n=0;o<8;++o){m=a8+o
l=(m<b0?m:p)*a5
for(k=0;k<8;++k,++n){j=a7+k
i=l+(j<a9?j:q)*a6
if(!(i>=0&&i<r))return A.a(a4,i)
h=a4[i]
g=i+1
if(!(g<r))return A.a(a4,g)
f=a4[g]
g=i+2
if(!(g<r))return A.a(a4,g)
e=a4[g]
if(s){g=i+3
if(!(g<r))return A.a(a4,g)
d=a4[g]/255
c=1-d
h=B.a.H(B.b.a4(h*d+a1*c),0,255)
f=B.a.H(B.b.a4(f*d+a2*c),0,255)
e=B.a.H(B.b.a4(e*d+a3*c),0,255)}if(!(h>=0&&h<2048))return A.a(a0,h)
g=a0[h]
b=f+256
if(!(b>=0&&b<2048))return A.a(a0,b)
b=a0[b]
a=e+512
if(!(a>=0&&a<2048))return A.a(a0,a)
a=B.a.j(g+b+a0[a],16)
b1.$flags&2&&A.b(b1)
if(!(n>=0&&n<64))return A.a(b1,n)
b1[n]=a-128
a=h+768
if(!(a<2048))return A.a(a0,a)
a=a0[a]
b=f+1024
if(!(b>=0&&b<2048))return A.a(a0,b)
b=a0[b]
g=e+1280
if(!(g>=0&&g<2048))return A.a(a0,g)
g=B.a.j(a+b+a0[g],16)
b2.$flags&2&&A.b(b2)
if(!(n<64))return A.a(b2,n)
b2[n]=g-128
g=h+1280
if(!(g<2048))return A.a(a0,g)
g=a0[g]
b=f+1536
if(!(b>=0&&b<2048))return A.a(a0,b)
b=a0[b]
a=e+1792
if(!(a>=0&&a<2048))return A.a(a0,a)
a=B.a.j(g+b+a0[a],16)
b3.$flags&2&&A.b(b3)
if(!(n<64))return A.a(b3,n)
b3[n]=a-128}}},
c9(a,b){a.t(255)
a.t(b&255)},
lf(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.b.b8((B.jm[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.a9[q]
r&2&&A.b(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.b.b8((B.fb[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.a9[n]
o&2&&A.b(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.a9,i)
f=B.a9[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.bH[h]
c=B.bH[g]
l&2&&A.b(o)
o[i]=1/(e*d*c*8)
f=r[f]
j&2&&A.b(k)
k[i]=1/(f*d*c*8);++i}},
dh(a,b){var s,r,q,p,o,n,m,l=t.L
l.a(a)
l.a(b)
l=new Int32Array(256)
s=new Uint8Array(256)
for(r=b.length,q=0,p=0,o=1;o<=16;++o){for(n=1;n<=a[o];++n){if(!(p>=0&&p<r))return A.a(b,p)
m=b[p]
if(!(m<256))return A.a(l,m)
l[m]=q
s[m]=o;++p;++q}q*=2}return new A.m1(l,s)},
lg(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.b(s)
s[q]=19595*q
s[q+256]=38470*q
s[q+512]=7471*q+32768
s[q+768]=-11059*q
s[q+1024]=-21709*q
s[q+1280]=32768*q+8421375
s[q+1536]=-27439*q
s[q+1792]=-5329*q}},
kQ(d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5
for(s=d6.$flags|0,r=0,q=0;q<8;++q){if(!(r<64))return A.a(d6,r)
p=d6[r]
o=r+1
if(!(o<64))return A.a(d6,o)
n=d6[o]
m=r+2
if(!(m<64))return A.a(d6,m)
l=d6[m]
k=r+3
if(!(k<64))return A.a(d6,k)
j=d6[k]
i=r+4
if(!(i<64))return A.a(d6,i)
h=d6[i]
g=r+5
if(!(g<64))return A.a(d6,g)
f=d6[g]
e=r+6
if(!(e<64))return A.a(d6,e)
d=d6[e]
c=r+7
if(!(c<64))return A.a(d6,c)
b=d6[c]
a=p+b
a0=p-b
a1=n+d
a2=n-d
a3=l+f
a4=l-f
a5=j+h
a6=a+a5
a7=a-a5
a8=a1+a3
s&2&&A.b(d6)
if(!(r<64))return A.a(d6,r)
d6[r]=a6+a8
if(!(i<64))return A.a(d6,i)
d6[i]=a6-a8
a9=(a1-a3+a7)*0.707106781
if(!(m<64))return A.a(d6,m)
d6[m]=a7+a9
if(!(e<64))return A.a(d6,e)
d6[e]=a7-a9
a6=j-h+a4
b0=a2+a0
b1=(a6-b0)*0.382683433
b2=0.5411961*a6+b1
b3=1.306562965*b0+b1
b4=(a4+a2)*0.707106781
b5=a0+b4
b6=a0-b4
if(!(g<64))return A.a(d6,g)
d6[g]=b6+b2
if(!(k<64))return A.a(d6,k)
d6[k]=b6-b2
if(!(o<64))return A.a(d6,o)
d6[o]=b5+b3
if(!(c<64))return A.a(d6,c)
d6[c]=b5-b3
r+=8}for(r=0,q=0;q<8;++q){if(!(r<64))return A.a(d6,r)
p=d6[r]
o=r+8
if(!(o<64))return A.a(d6,o)
n=d6[o]
m=r+16
if(!(m<64))return A.a(d6,m)
l=d6[m]
k=r+24
if(!(k<64))return A.a(d6,k)
j=d6[k]
i=r+32
if(!(i<64))return A.a(d6,i)
h=d6[i]
g=r+40
if(!(g<64))return A.a(d6,g)
f=d6[g]
e=r+48
if(!(e<64))return A.a(d6,e)
d=d6[e]
c=r+56
if(!(c<64))return A.a(d6,c)
b=d6[c]
b7=p+b
b8=p-b
b9=n+d
c0=n-d
c1=l+f
c2=l-f
c3=j+h
c4=b7+c3
c5=b7-c3
c6=b9+c1
s&2&&A.b(d6)
if(!(r<64))return A.a(d6,r)
d6[r]=c4+c6
if(!(i<64))return A.a(d6,i)
d6[i]=c4-c6
c7=(b9-c1+c5)*0.707106781
if(!(m<64))return A.a(d6,m)
d6[m]=c5+c7
if(!(e<64))return A.a(d6,e)
d6[e]=c5-c7
c4=j-h+c2
c8=c0+b8
c9=(c4-c8)*0.382683433
d0=0.5411961*c4+c9
d1=1.306562965*c8+c9
d2=(c2+c0)*0.707106781
d3=b8+d2
d4=b8-d2
if(!(g<64))return A.a(d6,g)
d6[g]=d4+d0
if(!(k<64))return A.a(d6,k)
d6[k]=d4-d0
if(!(o<64))return A.a(d6,o)
d6[o]=d3+d1
if(!(c<64))return A.a(d6,c)
d6[c]=d3-d1;++r}for(s=this.x,q=0;q<64;++q){d5=d6[q]*d7[q]
o=d5>0?B.b.h(d5+0.5):B.b.h(d5-0.5)
s.$flags&2&&A.b(s)
s[q]=o}return s},
mK(a,b){var s,r
if(b.gd4(0))return
s=A.a_(!1,8192)
b.b1(s)
r=J.D(B.d.gu(s.c),0,s.a)
this.c9(a,225)
a.a9(r.length+8)
a.M(1165519206)
a.a9(0)
a.a5(r)},
mI(a){var s,r,q
this.c9(a,219)
a.a9(132)
a.t(0)
for(s=this.a,r=0;r<64;++r)a.t(s[r])
a.t(1)
for(s=this.b,q=0;q<64;++q)a.t(s[q])},
mH(a){var s,r,q,p,o,n,m,l
this.c9(a,196)
a.a9(418)
a.t(0)
for(s=0;s<16;){++s
a.t(B.cq[s])}for(r=0;r<=11;++r)a.t(B.ap[r])
a.t(16)
for(q=0;q<16;){++q
a.t(B.bz[q])}for(p=0;p<=161;++p)a.t(B.bJ[p])
a.t(1)
for(o=0;o<16;){++o
a.t(B.bV[o])}for(n=0;n<=11;++n)a.t(B.ap[n])
a.t(17)
for(m=0;m<16;){++m
a.t(B.bO[m])}for(l=0;l<=161;++l)a.t(B.c4[l])},
el(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.kQ(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.a9[r]
p=d[r]
s&2&&A.b(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.bU(a,a2.a[0],a2.b[0])
else{n=B.a.gev(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.bU(a,q[n],a2.b[n])
e.bU(a,A.rT(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.bU(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.a.j(j,4)
for(h=1;h<=i;++h)e.bU(a,q[240],p[240])
j&=15}g=c[k]
n=B.a.gev(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.bU(a,q[f],p[f])
e.bU(a,g>0?g:g+B.a.X(1,n)-1,n)
l=k+1}if(m!==63)e.bU(a,q[0],p[0])
return s},
bU(a,b,c){var s,r,q=this
q.as=(B.a.X(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.a.a3(q.as,s)&255
a.t(r)
if(r===255)a.t(0)}q.as=(q.as&B.a.X(1,s)-1)>>>0}}
A.m1.prototype={
gn(a){return this.b}}
A.kn.prototype={}
A.dP.prototype={
ac(){return"PngDisposeMode."+this.b}}
A.fd.prototype={
ac(){return"PngBlendMode."+this.b}}
A.fe.prototype={}
A.hF.prototype={}
A.cl.prototype={
ac(){return"PngFilterType."+this.b}}
A.i1.prototype={
sJ(a){this.a=A.m(a)},
sE(a){this.b=A.m(a)},
sO(a){this.w=t.gy.a(a)},
snM(a){this.x=t.T.a(a)},
sb0(a){this.CW=t.kJ.a(a)},
$iN:1,
gJ(){return this.a},
gE(){return this.b}}
A.hG.prototype={}
A.kj.prototype={
aY(a){var s
if(a.length<8)return!1
for(s=0;s<8;++s)if(a[s]!==B.cd[s])return!1
return!0},
aL(a){return A.O(new A.km(this,a),t._)},
lD(c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=this,c4=null,c5=A.w(c6,!0,c4,0)
c3.f=c5
q=c5.ad(8)
for(p=0;p<8;++p)if(J.d(q.a,q.d+p)!==B.cd[p])return c4
c3.b=null
for(c5=c3.a,o=c5.db,n=t.t,m=c5.dx,l=t.N,k=t.P,j=t.L,i=c3.c,h=c5.ax,g=!1;;){f=c3.f
e=f.d-f.b
d=f.l()
c=c3.f.aB(4)
switch(c){case"tEXt":f=c3.f
b=f.aD(d)
f.d=f.d+(b.c-b.d)
a=b.Z()
a0=a.length
for(p=0;p<a0;++p)if(a[p]===0){f=p+1
h.i(0,B.ba.cC(new Uint8Array(a.subarray(0,A.iR(0,p,a0)))),B.ba.cC(new Uint8Array(a.subarray(f,A.iR(f,c4,a0)))))
break}c3.f.d+=4
break
case"pHYs":f=c3.f
b=f.aD(d)
f.d=f.d+(b.c-b.d)
a1=A.u(b,c4,0)
a1.l()
a1.l()
J.d(a1.a,a1.d++)
c3.f.d+=4
break
case"IHDR":if(g)throw A.e(A.j("PNG with more than one IHDR chunk"))
f=c3.f
b=f.aD(d)
f.d=f.d+(b.c-b.d)
a2=A.u(b,c4,0)
a3=a2.Z()
c5.a=a2.l()
f=a2.l()
c5.b=f
A.am(c5.a,f,i,!1)
c5.c=J.d(a2.a,a2.d++)
c5.d=J.d(a2.a,a2.d++)
J.d(a2.a,a2.d++)
c5.f=J.d(a2.a,a2.d++)
c5.r=J.d(a2.a,a2.d++)
f=c5.d
if(!(f===0||f===2||f===3||f===4||f===6))return c4
if(c5.f!==0)return c4
switch(f){case 0:if(!B.c.cb(A.k([1,2,4,8,16],n),c5.c))return c4
break
case 2:if(!B.c.cb(A.k([8,16],n),c5.c))return c4
break
case 3:if(!B.c.cb(A.k([1,2,4,8],n),c5.c))return c4
break
case 4:if(!B.c.cb(A.k([8,16],n),c5.c))return c4
break
case 6:if(!B.c.cb(A.k([8,16],n),c5.c))return c4
break}if(c3.f.l()!==A.bg(j.a(a3),A.bg(new A.ag(c),0)))throw A.e(A.j("Invalid "+c+" checksum"))
g=!0
break
case"PLTE":f=c3.f
b=f.aD(d)
f.d=f.d+(b.c-b.d)
c5.sO(b.Z())
if(c3.f.l()!==A.bg(j.a(j.a(c5.w)),A.bg(new A.ag(c),0)))throw A.e(A.j("Invalid "+c+" checksum"))
break
case"tRNS":f=c3.f
b=f.aD(d)
f.d=f.d+(b.c-b.d)
c5.snM(b.Z())
a4=c3.f.l()
f=c5.x
f.toString
if(a4!==A.bg(j.a(f),A.bg(new A.ag(c),0)))throw A.e(A.j("Invalid "+c+" checksum"))
break
case"IEND":c3.f.d+=4
break
case"eXIf":f=c3.f
b=f.aD(d)
f.d=f.d+(b.c-b.d)
s=b.Z()
try{f=s
a5=J.a7(f)
a6=a5.gn(f)
a5=a5.gn(f)
a7=new A.b6(A.E(l,k))
a7.bv(new A.ab(f,0,Math.min(a6,a5),0,!1))
r=a7
if(!J.r8(r))c5.sb0(r)}catch(a8){}c3.f.d+=4
break
case"gAMA":if(d!==4)throw A.e(A.j("Invalid gAMA chunk"))
c3.f.l()
c3.f.d+=4
break
case"IDAT":B.c.C(m,e)
f=c3.f
f.d=(f.d+=d)+4
break
case"acTL":c5.cx=c3.f.l()
c5.cy=c3.f.l()
c3.f.d+=4
break
case"fcTL":c3.f.l()
a9=c3.f.l()
b0=c3.f.l()
b1=c3.f.l()
b2=c3.f.l()
b3=c3.f.q()
b4=c3.f.q()
f=c3.f
b5=J.d(f.a,f.d++)
f=c3.f
b6=J.d(f.a,f.d++)
f=c5.a
if(b1+a9>f||b2+b0>c5.b)throw A.e(A.j("APNG frame "+a9+"x"+b0+" at "+b1+","+b2+" is outside the "+f+"x"+c5.b+" canvas"))
if(!(b5>=0&&b5<3))return A.a(B.by,b5)
f=B.by[b5]
if(!(b6>=0&&b6<2))return A.a(B.bW,b6)
a5=B.bW[b6]
B.c.C(o,new A.hF(A.k([],n),a9,b0,b1,b2,b3,b4,f,a5))
c3.f.d+=4
break
case"fdAT":c3.f.l()
B.c.C(B.c.geG(o).y,e)
f=c3.f
f.d=(f.d+=d-4)+4
break
case"bKGD":f=c5.d
if(f===3){f=c3.f
b7=J.d(f.a,f.d++);--d
b8=b7*3
f=c5.w
a5=f.length
if(!(b8>=0&&b8<a5))return A.a(f,b8)
b9=f[b8]
a6=b8+1
if(!(a6<a5))return A.a(f,a6)
c0=f[a6]
a6=b8+2
if(!(a6<a5))return A.a(f,a6)
c1=f[a6]
f=c5.x
if(f!=null){a5=f.length
if(b7<a5){if(!(b7>=0))return A.a(f,b7)
c2=f[b7]===0}else c2=!1
f=c2?0:255
a5=new Uint8Array(4)
a5[0]=b9
a5[1]=c0
a5[2]=c1
a5[3]=f
c5.z=new A.cA(a5)}else{f=new Uint8Array(3)
f[0]=b9
f[1]=c0
f[2]=c1
c5.z=new A.ep(f)}}else if(f===0||f===4){c3.f.q()
d-=2}else if(f===2||f===6){f=c3.f
f.q()
f.q()
f.q()
d-=24}if(d>0)c3.f.d+=d
c3.f.d+=4
break
case"iCCP":c5.Q=c3.f.d7()
f=c3.f
J.d(f.a,f.d++)
f=c5.Q
a5=c3.f
b=a5.aD(d-(f.length+2))
a5.d=a5.d+(b.c-b.d)
c5.at=b.Z()
c3.f.d+=4
break
case"cICP":f=c3.f
a5=f.d
if(d===4){a6=f.a
f.d=a5+1
J.d(a6,a5)
a5=c3.f
J.d(a5.a,a5.d++)
a5=c3.f
J.d(a5.a,a5.d++)
a5=c3.f
J.d(a5.a,a5.d++)}else f.d=a5+d
c3.f.d+=4
break
default:f=c3.f
f.d=(f.d+=d)+4
break}if(c==="IEND")break
f=c3.f
if(f.d>=f.c)return c4}return c5},
aC(a){return A.O(new A.kk(this,a),t.H)},
f6(a){if(a!=null&&this.a.CW!=null)a.e=A.ds(this.a.CW)
return a},
h5(c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=null,b9=b7.a,c0=b9.a,c1=b9.b,c2=b9.db,c3=c2.length
if(c3===0||c4===0){m=A.k([],t.h)
c2=b9.dx
l=c2.length
for(c3=t.L,k=0,j=0;j<l;++j){i=b7.f
i===$&&A.c("_input")
if(!(j<c2.length))return A.a(c2,j)
i.d=c2[j]
h=i.l()
g=b7.f.aB(4)
i=b7.f
f=i.aD(h)
i.d=i.d+(f.c-f.d)
e=f.Z()
k+=e.length
B.c.C(m,e)
if(b7.f.l()!==A.bg(c3.a(e),A.bg(new A.ag(g),0)))throw A.e(A.j("Invalid "+g+" checksum"))}d=new Uint8Array(k)
for(c2=m.length,c=0,b=0;b<m.length;m.length===c2||(0,A.I)(m),++b){e=m[b]
B.d.dc(d,c,e)
c+=e.length}}else{if(c4>=c3)throw A.e(A.j("Invalid Frame Number: "+c4))
if(!(c4<c3))return A.a(c2,c4)
a=c2[c4]
c0=a.b
c1=a.c
A.am(c0,c1,b7.c,!1)
m=A.k([],t.h)
for(c2=a.y,k=0,j=0;j<c2.length;++j){c3=b7.f
c3===$&&A.c("_input")
c3.d=c2[j]
h=c3.l()
c3=b7.f
c3.aB(4)
c3.d+=4
c3=b7.f
f=c3.aD(h-4)
c3.d=c3.d+(f.c-f.d)
e=f.Z()
k+=e.length
B.c.C(m,e)}d=new Uint8Array(k)
for(c2=m.length,c=0,b=0;b<m.length;m.length===c2||(0,A.I)(m),++b){e=m[b]
B.d.dc(d,c,e)
c+=e.length}}c2=b9.d
a0=1
if(!(c2===3))if(!(c2===0)){if(c2===4)c2=2
else c2=c2===6?4:3
a0=c2}s=B.bc.i8(A.pA(d,8192),!0)
b7.e=b7.d=0
a1=b8
if(b9.d===3){c2=b9.w
if(c2!=null){c3=c2.length
a2=Math.min(c3/3|0,256)
a3=b9.x
i=a3!=null
a4=i?a3.length:0
a5=i?4:3
a1=new A.aY(new Uint8Array(a2*a5),a2,a5)
for(i=a5===4,j=0,a6=0;j<a2;++j,a6+=3){if(i&&j<a4){if(!(j<a3.length))return A.a(a3,j)
a7=a3[j]}else a7=255
if(!(a6<c3))return A.a(c2,a6)
a8=c2[a6]
a9=a6+1
if(!(a9<c3))return A.a(c2,a9)
a9=c2[a9]
b0=a6+2
if(!(b0<c3))return A.a(c2,b0)
a1.bm(j,a8,a9,c2[b0],a7)}}}if(b9.d===0&&b9.x!=null&&a1==null&&b9.c<=8){a3=b9.x
c2=a3.length
b1=Math.min(c2,512)
c3=b9.c
a2=B.a.X(1,c3)
i=a2*4
a8=new Uint8Array(i)
a1=new A.aY(a8,a2,4)
if(c3===1)b2=255
else if(c3===2)b2=85
else{c3=c3===4?17:1
b2=c3}for(j=0;j<a2;++j){b3=j*b2
a1.bm(j,b3,b3,b3,255)}for(j=0;j<b1;j+=2){if(!(j<c2))return A.a(a3,j)
c3=a3[j]
a9=j+1
if(!(a9<c2))return A.a(a3,a9)
b4=(c3&255)<<8|a3[a9]&255
if(b4<a2){c3=b4*4+3
if(!(c3<i))return A.a(a8,c3)
a8[c3]=0}}}c2=b9.c
if(c2===1)b5=B.A
else if(c2===2)b5=B.B
else{if(c2===4)c3=B.w
else c3=c2===16?B.m:B.e
b5=c3}c3=b9.d
if(c3===0&&b9.x!=null&&c2>8)a0=4
r=A.R(b8,b8,b5,0,B.j,c1,b8,0,c3===2&&b9.x!=null?4:a0,a1,B.e,c0,!1)
q=b9.a
p=b9.b
b9.a=c0
b9.b=c1
o=c0
n=c1
b7.r=0
try{if(b9.r!==0){c2=o
if(typeof c2!=="number")return c2.an()
c2=B.b.j(c2+7,3)
c3=n
if(typeof c3!=="number")return c3.an()
b7.cg(s,r,0,0,8,8,c2,B.b.j(c3+7,3))
c3=o
if(typeof c3!=="number")return c3.an()
c3=B.b.j(c3+3,3)
c2=n
if(typeof c2!=="number")return c2.an()
b7.cg(s,r,4,0,8,8,c3,B.b.j(c2+7,3))
c2=o
if(typeof c2!=="number")return c2.an()
c2=B.b.j(c2+3,2)
c3=n
if(typeof c3!=="number")return c3.an()
b7.cg(s,r,0,4,4,8,c2,B.b.j(c3+3,3))
c3=o
if(typeof c3!=="number")return c3.an()
c3=B.b.j(c3+1,2)
c2=n
if(typeof c2!=="number")return c2.an()
b7.cg(s,r,2,0,4,4,c3,B.b.j(c2+3,2))
c2=o
if(typeof c2!=="number")return c2.an()
c2=B.b.j(c2+1,1)
c3=n
if(typeof c3!=="number")return c3.an()
b7.cg(s,r,0,2,2,4,c2,B.b.j(c3+1,2))
c3=o
if(typeof c3!=="number")return c3.aU()
c3=B.b.j(c3,1)
c2=n
if(typeof c2!=="number")return c2.an()
b7.cg(s,r,1,0,2,2,c3,B.b.j(c2+1,1))
c2=n
if(typeof c2!=="number")return c2.aU()
b7.cg(s,r,0,1,1,2,o,B.b.j(c2,1))}else b7.lI(s,r)
s.ad(1).Z()}catch(b6){c2=A.aS(b6)
if(c2 instanceof A.em)return b8
else if(c2 instanceof A.bx)return b8
else if(c2 instanceof A.iG)return b8
else throw b6}finally{s.i0()
b9.sJ(q)
b9.sE(p)}c2=b9.at
if(c2!=null)r.c=new A.bM(b9.Q,B.aO,c2)
b9=b9.ax
if(b9.a!==0){c2=b7.b
if(c2==null){c2=t.N
c2=b7.b=A.dK(b9,c2,c2)
b9=c2}else b9=c2
r.siy(b9)}return r},
bg(a,b){return A.O(new A.kl(this,a,b),t.H)},
lC(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=null
if(a.aL(a1)==null)return a0
s=a.a
r=s.db
q=r.length
if(q===0||a2!=null)return a.aC(a2==null?0:a2)
p=Math.min(s.cx,q)
new A.bD(a.c,"Animation frames").cw(0,s.a,s.b,p)
for(q=t.g,o=a0,n=o,m=0;m<p;++m){if(!(m<r.length))return A.a(r,m)
a2=r[m]
l=a.h5(m)
if(l==null)continue
if(n==null||o==null){n=l.i5(l.ga_())
k=a2.f
n.y=B.b.h((k===0||a2.r===0?0:k/a2.r)*1000)
o=n
continue}k=m-1
if(!(k>=0&&k<r.length))return A.a(r,k)
j=r[k]
i=l.a
h=i==null
g=h?a0:i.a
if(g==null)g=0
f=o.a
e=f==null
d=e?a0:f.a
if(g===(d==null?0:d)){i=h?a0:i.b
if(i==null)i=0
h=e?a0:f.b
i=i===(h==null?0:h)&&a2.d===0&&a2.e===0&&a2.x===B.cw}else i=!1
if(i){k=a2.f
l.y=B.b.h((k===0||a2.r===0?0:k/a2.r)*1000)
n.aM(l)
o=l
continue}c=n.x
if(c===$)c=n.x=A.k([],q)
if(!(k<c.length))return A.a(c,k)
o=A.p_(c[k])
b=j.w
if(b===B.cy){k=j.d
i=j.e
h=s.z
if(h==null){h=new Uint8Array(4)
g=new A.cA(h)
h[0]=0
h[1]=0
h[2]=0
h[3]=0
h=g}A.qg(o,!1,h,k,k+j.b-1,i,i+j.c-1)}else if(b===B.cz&&m>1){k=m-2
c=n.x
if(c===$)c=n.x=A.k([],q)
if(!(k>=0&&k<c.length))return A.a(c,k)
i=j.d
h=j.e
g=j.b
f=j.c
o=A.o1(o,c[k],B.aI,f,g,i,h,f,g,i,h)}k=a2.f
o.y=B.b.h((k===0||a2.r===0?0:k/a2.r)*1000)
k=a2.x===B.cx?B.aI:B.ae
o=A.o1(o,l,k,a0,a0,a2.d,a2.e,a0,a0,a0,a0)
n.aM(o)}if(n!=null)n.r=s.cy
return a.f6(n)},
gej(){var s=this.a.d
if(s===4)s=2
else if(s===2)s=3
else s=s===6?4:1
return s},
cg(a,b,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
if(a4===0||a5===0)return
s=c.gej()
r=c.a.c
q=s*r
p=B.a.j(q+7,3)
o=B.a.V(q*a4+7,8)
n=r===8||r===16
m=A.k([0,0,0,0],t.t)
for(l=a1,k=null,j=null,i=0;i<a5;++i,l+=a3,++c.r,j=g){s=a.I()
h=s<5?B.ca[s]:A.P(B.ag)
g=a.ad(o).Z()
s=g.length
if(s!==o)throw A.e(B.ag)
c.hv(h,p,g,j)
if(n){c.hI(g,b,l,a0,a2,a4)
continue}c.e=c.d=0
f=new A.ab(g,0,Math.min(s,s),0,!0)
for(e=a0,d=0;d<a4;++d,e+=a2){c.hb(f,m)
s=b.a
k=s==null?null:s.S(e,l,k)
if(k==null)k=new A.F()
c.hj(k,m)}}},
lI(a,a0){var s,r,q,p,o,n,m,l=this,k=l.gej(),j=l.a,i=j.c,h=k*i,g=j.a,f=j.b,e=B.a.V(g*h+7,8),d=B.a.j(h+7,3),c=i===8||i===16,b=A.k([0,0,0,0],t.t)
k=a0.a
s=k.gK(k)
s.F()
for(r=null,q=0;q<f;++q,r=o){k=a.I()
p=k<5?B.ca[k]:A.P(B.ag)
o=a.ad(e).Z()
k=o.length
if(k!==e)throw A.e(B.ag)
l.hv(p,d,o,r)
if(c){l.hI(o,a0,q,0,1,g)
continue}l.e=l.d=0
n=new A.ab(o,0,Math.min(k,k),0,!0)
for(m=0;m<g;++m){l.hb(n,b)
l.hj(s.gR(),b)
s.F()}}},
hI(a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this.gej(),b=a3.a,a=b.c,a0=this.a,a1=a0.x
if(a0.c===8){s=J.L(b.gu(b))
r=a4*a3.a.gau()+a5*a
q=a6*a
if(a===c){if(a6===1){B.d.aq(s,r,r+a7*c,a2)
return}for(b=a2.length,a0=s.$flags|0,p=0,o=0;p<a7;++p,r+=q)for(n=0;n<c;++n,o=l){m=r+n
l=o+1
if(!(o>=0&&o<b))return A.a(a2,o)
k=a2[o]
a0&2&&A.b(s)
if(!(m>=0&&m<s.length))return A.a(s,m)
s[m]=k}return}b=a1.length
if(0>=b)return A.a(a1,0)
a0=a1[0]
if(1>=b)return A.a(a1,1)
j=(a0&255)<<8|a1[1]&255
if(2>=b)return A.a(a1,2)
a0=a1[2]
if(3>=b)return A.a(a1,3)
i=(a0&255)<<8|a1[3]&255
if(4>=b)return A.a(a1,4)
a0=a1[4]
if(5>=b)return A.a(a1,5)
h=(a0&255)<<8|a1[5]&255
for(b=a2.length,a0=s.$flags|0,p=0,o=0;p<a7;++p,o+=3,r+=q){if(!(o<b))return A.a(a2,o)
g=a2[o]
m=o+1
if(!(m<b))return A.a(a2,m)
f=a2[m]
m=o+2
if(!(m<b))return A.a(a2,m)
e=a2[m]
a0&2&&A.b(s)
m=s.length
if(!(r>=0&&r<m))return A.a(s,r)
s[r]=g
k=r+1
if(!(k<m))return A.a(s,k)
s[k]=f
k=r+2
if(!(k<m))return A.a(s,k)
s[k]=e
k=r+3
d=g===j&&f===i&&e===h?0:255
if(!(k<m))return A.a(s,k)
s[k]=d}return}s=t.Q.a(b).d
r=(a4*a3.gJ()+a5)*a
q=a6*a
if(a===c)for(b=a2.length,a0=s.$flags|0,p=0,o=0;p<a7;++p,r+=q)for(n=0;n<c;++n,o+=2){m=r+n
if(!(o>=0&&o<b))return A.a(a2,o)
k=a2[o]
d=o+1
if(!(d<b))return A.a(a2,d)
d=a2[d]
a0&2&&A.b(s)
if(!(m>=0&&m<s.length))return A.a(s,m)
s[m]=(k<<8|d)>>>0}else if(c===3){b=a1.length
if(0>=b)return A.a(a1,0)
a0=a1[0]
if(1>=b)return A.a(a1,1)
j=(a0&255)<<8|a1[1]&255
if(2>=b)return A.a(a1,2)
a0=a1[2]
if(3>=b)return A.a(a1,3)
i=(a0&255)<<8|a1[3]&255
if(4>=b)return A.a(a1,4)
a0=a1[4]
if(5>=b)return A.a(a1,5)
h=(a0&255)<<8|a1[5]&255
for(b=a2.length,a0=s.$flags|0,p=0,o=0;p<a7;++p,o+=6,r+=q){if(!(o<b))return A.a(a2,o)
m=a2[o]
k=o+1
if(!(k<b))return A.a(a2,k)
g=(m<<8|a2[k])>>>0
k=o+2
if(!(k<b))return A.a(a2,k)
k=a2[k]
m=o+3
if(!(m<b))return A.a(a2,m)
f=(k<<8|a2[m])>>>0
m=o+4
if(!(m<b))return A.a(a2,m)
m=a2[m]
k=o+5
if(!(k<b))return A.a(a2,k)
e=(m<<8|a2[k])>>>0
a0&2&&A.b(s)
k=s.length
if(!(r>=0&&r<k))return A.a(s,r)
s[r]=g
m=r+1
if(!(m<k))return A.a(s,m)
s[m]=f
m=r+2
if(!(m<k))return A.a(s,m)
s[m]=e
m=r+3
d=g===j&&f===i&&e===h?0:65535
if(!(m<k))return A.a(s,m)
s[m]=d}}else{b=a1.length
if(0>=b)return A.a(a1,0)
a0=a1[0]
if(1>=b)return A.a(a1,1)
i=(a0&255)<<8|a1[1]&255
for(b=a2.length,a0=s.$flags|0,p=0,o=0;p<a7;++p,o+=2,r+=q){if(!(o<b))return A.a(a2,o)
m=a2[o]
k=o+1
if(!(k<b))return A.a(a2,k)
f=(m<<8|a2[k])>>>0
a0&2&&A.b(s)
k=s.length
if(!(r>=0&&r<k))return A.a(s,r)
s[r]=f
m=r+1
if(!(m<k))return A.a(s,m)
s[m]=f
m=r+2
if(!(m<k))return A.a(s,m)
s[m]=f
m=r+3
d=f===i?0:65535
if(!(m<k))return A.a(s,m)
s[m]=d}}},
hv(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=c.length,f=b<g?b:g
switch(a.a){case 0:break
case 1:for(s=c.$flags|0,r=b;r<g;++r){q=c[r]
p=r-b
if(!(p>=0))return A.a(c,p)
p=c[p]
s&2&&A.b(c)
c[r]=q+p}break
case 2:if(d!=null)for(s=d.length,q=c.$flags|0,r=0;r<g;++r){p=c[r]
if(!(r<s))return A.a(d,r)
o=d[r]
q&2&&A.b(c)
c[r]=p+o}break
case 3:if(d==null)for(s=c.$flags|0,r=b;r<g;++r){q=c[r]
p=r-b
if(!(p>=0))return A.a(c,p)
p=c[p]
s&2&&A.b(c)
c[r]=q+(p>>>1)}else{for(s=d.length,q=c.$flags|0,r=0;r<f;++r){if(!(r<g))return A.a(c,r)
p=c[r]
if(!(r<s))return A.a(d,r)
o=d[r]
q&2&&A.b(c)
c[r]=p+(o>>>1)}for(r=b;r<g;++r){p=c[r]
o=r-b
if(!(o>=0))return A.a(c,o)
o=c[o]
if(!(r<s))return A.a(d,r)
n=d[r]
q&2&&A.b(c)
c[r]=p+(o+n>>>1)}}break
case 4:if(d==null)for(s=c.$flags|0,r=b;r<g;++r){q=c[r]
p=r-b
if(!(p>=0))return A.a(c,p)
p=c[p]
s&2&&A.b(c)
c[r]=q+p}else{for(s=d.length,q=c.$flags|0,r=0;r<f;++r){if(!(r<g))return A.a(c,r)
p=c[r]
if(!(r<s))return A.a(d,r)
o=d[r]
q&2&&A.b(c)
c[r]=p+o}for(r=b;r<g;++r){p=r-b
if(!(p>=0))return A.a(c,p)
m=c[p]
if(!(r<s))return A.a(d,r)
l=d[r]
if(!(p<s))return A.a(d,p)
k=d[p]
j=l-k
i=m-k
h=j+i
if(j<0)j=-j
if(i<0)i=-i
if(h<0)h=-h
p=c[r]
if(j<=i&&j<=h)o=m
else o=i<=h?l:k
q&2&&A.b(c)
c[r]=p+o}}break}},
bA(a,b){var s,r,q,p,o,n=this
if(b===0)return 0
if(b===8)return a.I()
if(b===16)return a.q()
for(s=a.c;r=n.e,r<b;){r=a.d
if(r>=s)throw A.e(A.j("Invalid PNG data."))
q=a.a
a.d=r+1
p=J.d(q,r)
r=n.e
n.d=B.a.X(p,r)
n.e=r+8}if(b===1)o=1
else if(b===2)o=3
else{if(b===4)s=15
else s=0
o=s}s=r-b
r=B.a.a3(n.d,s)
n.e=s
return r&o},
hb(a,b){var s,r,q=this
t.L.a(b)
s=q.a
r=s.d
switch(r){case 0:B.c.i(b,0,q.bA(a,s.c))
return
case 2:B.c.i(b,0,q.bA(a,s.c))
B.c.i(b,1,q.bA(a,s.c))
B.c.i(b,2,q.bA(a,s.c))
return
case 3:B.c.i(b,0,q.bA(a,s.c))
return
case 4:B.c.i(b,0,q.bA(a,s.c))
B.c.i(b,1,q.bA(a,s.c))
return
case 6:B.c.i(b,0,q.bA(a,s.c))
B.c.i(b,1,q.bA(a,s.c))
B.c.i(b,2,q.bA(a,s.c))
B.c.i(b,3,q.bA(a,s.c))
return}throw A.e(A.j("Invalid color type: "+r+"."))},
hj(a,b){var s,r,q,p,o,n,m,l,k,j
t.L.a(b)
s=this.a
r=s.d
switch(r){case 0:r=s.x
if(r!=null&&s.c>8){s=r.length
if(0>=s)return A.a(r,0)
q=r[0]
if(1>=s)return A.a(r,1)
r=r[1]
p=b[0]
a.ar(p,p,p,p!==((q&255)<<8|r&255)?a.gD():0)
return}a.b2(b[0],0,0)
return
case 2:o=b[0]
p=b[1]
n=b[2]
s=s.x
if(s!=null){r=s.length
if(0>=r)return A.a(s,0)
q=s[0]
if(1>=r)return A.a(s,1)
m=s[1]
if(2>=r)return A.a(s,2)
l=s[2]
if(3>=r)return A.a(s,3)
k=s[3]
if(4>=r)return A.a(s,4)
j=s[4]
if(5>=r)return A.a(s,5)
s=s[5]
if(o!==((q&255)<<8|m&255)||p!==((l&255)<<8|k&255)||n!==((j&255)<<8|s&255)){a.ar(o,p,n,a.gD())
return}}a.b2(o,p,n)
return
case 3:a.sY(b[0])
return
case 4:a.ar(b[0],0,0,b[1])
return
case 6:a.ar(b[0],b[1],b[2],b[3])
return}throw A.e(A.j("Invalid color type: "+r+"."))}}
A.km.prototype={
$0(){return this.a.lD(this.b)},
$S:5}
A.kk.prototype={
$0(){var s=this.a
return s.f6(s.h5(this.b))},
$S:1}
A.kl.prototype={
$0(){return this.a.lC(this.b,this.c)},
$S:1}
A.iG.prototype={}
A.i0.prototype={
ac(){return"PngFilter."+this.b}}
A.i_.prototype={
aM(a){var s,r,q,p,o,n,m=this,l=null,k=8192,j={}
if(!(a.gbd()&&a.gL()!==B.m))s=a.gaN()<8&&!a.gag()&&a.ga_()>1
else s=!0
if(s)a=a.aO(B.e)
if(m.w==null){s=A.a_(!0,k)
m.w=s
s.a5(A.k([137,80,78,71,13,10,26,10],t.t))
r=A.a_(!0,k)
r.M(a.gJ())
r.M(a.gE())
r.t(a.gaN())
if(a.gag())s=3
else if(a.ga_()===1)s=0
else if(a.ga_()===2)s=4
else s=a.ga_()===3?2:6
r.t(s)
r.t(0)
r.t(0)
r.t(0)
s=m.w
s.toString
m.bu(s,"IHDR",J.D(B.d.gu(r.c),0,r.a))
s=a.c
if(s!=null){r=A.a_(!0,k)
r.a5(new A.ag(A.tj(s.a)))
r.t(0)
r.t(0)
r.a5(s.mU())
s=m.w
s.toString
m.bu(s,"iCCP",J.D(B.d.gu(r.c),0,r.a))}if(a.e!=null&&!a.gb0().gd4(0)){s=m.w
s.toString
q=a.gb0()
r=A.a_(!1,k)
q.b1(r)
m.bu(s,"eXIf",J.D(B.d.gu(r.c),0,r.a))}if(a.gag()){s=m.a
if(s!=null){s=s.a
s===$&&A.c("palette")
m.hH(s)}else{s=a.a
s=s==null?l:s.gO()
s.toString
m.hH(s)}}if(m.r){r=A.a_(!0,k)
s=m.e
s===$&&A.c("_frames")
r.M(s)
r.M(m.c)
s=m.w
s.toString
m.bu(s,"acTL",J.D(B.d.gu(r.c),0,r.a))}}s=a.d
if(s!=null)for(s=new A.Z(s,s.r,s.e,A.n(s).m("Z<1>"));s.F();){q=s.d
p=a.d.k(0,q)
p.toString
r=new A.hW(!0,new Uint8Array(8192))
r.a5(B.bb.cB(q))
r.t(0)
r.a5(B.bb.cB(p))
q=m.w
q.toString
m.bu(q,"tEXt",J.D(B.d.gu(r.c),0,r.a))}if(m.r){r=A.a_(!0,k)
r.M(m.f)
r.M(a.gJ())
r.M(a.gE())
r.M(0)
r.M(0)
r.a9(a.y)
r.a9(1000)
r.t(1)
r.t(0)
s=m.w
s.toString
m.bu(s,"fcTL",J.D(B.d.gu(r.c),0,r.a));++m.f}o=m.f<=1
n=o?0:4
r=new Uint8Array(n+65536)
j.a=n
j.b=0
s=new A.kp(j,m,o,r,n)
q=new A.ko(j,r,s)
p=A.a_(!1,(a.a.gau()+1)*a.gE())
m.kV(0,a,new A.kn(l,q,p))
p=t.L.a(J.D(B.d.gu(p.c),0,p.a))
q.$1(A.qy(l).ig(p,l,15))
if(j.a>n||j.b===0)s.$0()},
dH(){var s,r=this,q=r.w
if(q==null)return null
r.bu(q,"IEND",A.k([],t.t))
r.f=0
q=r.w
s=J.D(B.d.gu(q.c),0,q.a)
r.w=null
return s},
ie(a,b){var s,r,q,p,o,n,m,l=this
A.c7(a)
if(!b&&a.w===B.j&&A.qk(a)){a=A.qn(a)
b=!0}if(a.ga8().length<=1||b){l.e=1
l.r=!1
l.aM(a)}else{s=a.ga8().length
l.e=s
l.r=s>1
l.c=a.r
if(a.gag()){r=A.nn(a,256,10)
l.a=r
for(s=a.ga8(),q=s.length,p=0;p<s.length;s.length===q||(0,A.I)(s),++p){o=s[p]
if(o!==a)r.hM(o)}}for(s=a.ga8(),q=s.length,p=0;p<s.length;s.length===q||(0,A.I)(s),++p){o=s[p]
n=l.a
if(n!=null){m=n.eO(o)
n=o.e
if(n!=null)m.e=n
l.aM(m)}else l.aM(o)}}s=l.dH()
s.toString
return s},
bH(a){return this.ie(a,!1)},
hH(a){var s,r,q,p=this
if(a.gL()===B.e&&a.b===3&&a.a===256){s=p.w
s.toString
p.bu(s,"PLTE",J.D(a.gu(a),0,null))}else{s=a.a
r=A.a_(!0,s*3)
for(q=0;q<s;++q){r.t(B.b.h(a.aa(q)))
r.t(B.b.h(a.aR(q)))
r.t(B.b.h(a.aQ(q)))}s=p.w
s.toString
p.bu(s,"PLTE",J.D(B.d.gu(r.c),0,r.a))}s=a.b
if(s===4||s===2){s=a.a
r=A.a_(!0,s)
for(q=0;q<s;++q)r.t(B.b.h(a.aK(q)))
s=p.w
s.toString
p.bu(s,"tRNS",J.D(B.d.gu(r.c),0,r.a))}},
bu(a,b,c){t.L.a(c)
a.M(c.length)
a.a5(new A.ag(b))
a.a5(c)
a.M(A.bg(c,A.bg(new A.ag(b),0)))},
kV(a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a9.gag()?B.lI:B.lJ,a0=a9.gu(0),a1=a9.a.gau(),a2=a9.gag()?1:a9.ga_(),a3=B.a.j(a2*a9.gaN()+7,3),a4=a9.gaN()+7>>>3,a5=new Uint8Array(a1),a6=[a5,new Uint8Array(a1)],a7=a6[1]
a5=a1+1
s=new Uint8Array(a5)
r=a.a
if(0>=a5)return A.a(s,0)
s[0]=r
q=b0.c
p=a4>1
o=J.bh(a0)
n=a6.length
m=a4-1
l=0
k=0
for(;;){j=a9.a
j=j==null?null:j.b
if(!(k<(j==null?0:j)))break
i=o.cZ(a0,l,a1)
j=k&1
if(!(j<n))return A.a(a6,j)
h=a6[j]
if(p)for(j=i.length,g=h.$flags|0,f=0;f<a1;f+=a4)for(e=m,d=0;d<a4;++d,--e){c=f+d
b=f+e
if(!(b>=0&&b<j))return A.a(i,b)
b=i[b]
g&2&&A.b(h)
if(!(c<h.length))return A.a(h,c)
h[c]=b}else B.d.aq(h,0,a1,i)
switch(r){case 0:B.d.aq(s,1,a5,h)
break
case 1:A.th(h,a3,s)
break
case 2:A.ti(h,a7,s)
break
case 3:A.tf(h,a7,a3,s)
break
case 4:A.tg(h,a7,a3,s)
break}q.a5(s);++k
l+=a1
a7=h}}}
A.kp.prototype={
$0(){var s,r,q=this,p=q.b,o=q.d,n=q.a
if(q.c){s=p.w
s.toString
p.bu(s,"IDAT",J.D(B.d.gu(o),0,n.a))}else{s=p.f
o.$flags&2&&A.b(o)
r=o.length
if(0>=r)return A.a(o,0)
o[0]=s>>>24&255
if(1>=r)return A.a(o,1)
o[1]=s>>>16&255
if(2>=r)return A.a(o,2)
o[2]=s>>>8&255
if(3>=r)return A.a(o,3)
o[3]=s&255
p.f=s+1
s=p.w
s.toString
p.bu(s,"fdAT",J.D(B.d.gu(o),0,n.a))}n.a=q.e;++n.b},
$S:3}
A.ko.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=a.length,r=this.a,q=this.b,p=q.length,o=this.c,n=0;n<s;){m=r.a
l=Math.min(s-n,p-m)
B.d.av(q,m,m+l,a,n)
n+=l
if((r.a+=l)===p)o.$0()}},
$S:58}
A.bU.prototype={
ac(){return"PnmFormat."+this.b}}
A.i2.prototype={
gJ(){return this.a},
gE(){return this.b}}
A.kq.prototype={
bg(a,b){return A.O(new A.kt(this,a,b),t.H)},
lE(a,b){if(this.aL(a)==null)return null
return this.aC(0)},
aL(a){return A.O(new A.ku(this,a),t._)},
lG(a){var s,r,q,p=this
p.b=A.w(a,!1,null,0)
s=A.pd(p.ee())
if(s===B.aD)return p.b=null
r=new A.i2(B.aD)
r.e=s
p.a=r
r.a=p.ds()
r=p.a
r.toString
r.b=p.ds()
r=p.a
q=r.a
if(q<1||r.b<1)return p.a=p.b=null
A.am(q,r.b,p.c,!1)
return p.a},
aC(a){return A.O(new A.ks(this,a),t.H)},
lF(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=null,a0=b.a
if(a0==null)return a
s=a0.e
r=a0.a
q=a0.b
if(s===B.cA||s===B.b0){p=A.R(a,a,B.A,0,B.j,q,a,0,1,a,B.e,r,!1)
if(s===B.b0){++b.b.d
o=B.a.j(r+7,3)
b.dY(o*q)
for(n=0;n<q;++n){a0=b.b
m=a0.aD(o)
a0.d=a0.d+(m.c-m.d)
for(l=0;l<r;++l){a0=B.a.aU(J.d(m.a,m.d+(l>>>3)),7-(l&7))
k=p.a
if(k!=null)k.aV(l,n,1-(a0&1),0,0)}}}else{b.dY(r*q)
for(a0=p.a,a0=a0.gK(a0);a0.F();){j=a0.gR()
b.hm()
k=b.b
i=k.d
if(i>=k.c)throw A.e(A.j("Truncated PNM data"))
h=k.a
k.d=i+1
j.sp(J.d(h,i)===49?0:1)}}return p}g=b.ds()
if(g<=0||g>65535)return a
a0=s===B.cC
f=a0||s===B.cD
e=s===B.cB||a0?1:3
d=f&&g>255
if(f)++b.b.d
a0=d?2:1
b.dY(r*q*e*a0)
p=A.R(a,a,b.nc(g),0,B.j,q,a,0,e,a,B.e,r,!1)
c=new A.kr(b,f,d,g,B.a.h(p.gD()))
for(a0=p.a,a0=a0.gK(a0),k=e===1;a0.F();){j=a0.gR()
if(k)j.sp(c.$0())
else j.b2(c.$0(),c.$0(),c.$0())}return p},
dY(a){var s=this.b
if(s.c-s.d<a)throw A.e(A.j("Truncated PNM data"))},
nc(a){if(a>255)return B.m
if(a>15)return B.e
if(a>3)return B.w
if(a>1)return B.B
return B.A},
ds(){var s=A.ts(this.ee(),null)
return s==null?0:s},
hm(){var s,r,q,p=this.b
for(s=p.c;r=p.d,r<s;){q=J.d(p.a,r)
if(q===35)for(;;){r=p.d
if(!(r<s&&J.d(p.a,r)!==10&&J.d(p.a,p.d)!==13))break;++p.d}else{if(q!==32)r=q>=9&&q<=13
else r=!0
if(r)++p.d
else break}}},
ee(){var s,r,q,p,o
if(this.b==null)return""
this.hm()
s=this.b
s.toString
r=A.k([],t.t)
q=s.c
for(;;){p=s.d
if(!(p<q&&r.length<20))break
o=J.d(s.a,p)
if(o!==32)p=o>=9&&o<=13
else p=!0
if(p||o===35)break
B.c.C(r,o);++s.d}return A.ij(r,0,null)}}
A.kt.prototype={
$0(){return this.a.lE(this.b,this.c)},
$S:1}
A.ku.prototype={
$0(){return this.a.lG(this.b)},
$S:5}
A.ks.prototype={
$0(){return this.a.lF(this.b)},
$S:1}
A.kr.prototype={
$0(){var s,r,q,p,o=this
if(o.b){s=o.a
r=s.b
q=o.c?(r.I()<<8|s.b.I())>>>0:r.I()}else q=o.a.ds()
if(q<0)p=0
else{s=o.d
p=q>s?s:q}s=o.d
r=o.e
return s===r?p:B.a.U(p*r+B.a.j(s,1),s)},
$S:19}
A.i4.prototype={
snh(a){t.T.a(a)},
siS(a){t.T.a(a)},
snF(a){t.T.a(a)},
snG(a){t.T.a(a)}}
A.i5.prototype={
sbV(a){t.T.a(a)},
sbY(a){t.T.a(a)}}
A.bE.prototype={}
A.i8.prototype={
sbV(a){t.T.a(a)},
sbY(a){t.T.a(a)}}
A.i9.prototype={
sbV(a){t.T.a(a)},
sbY(a){t.T.a(a)}}
A.ic.prototype={
sbV(a){t.T.a(a)},
sbY(a){t.T.a(a)}}
A.id.prototype={
sbV(a){t.T.a(a)},
sbY(a){t.T.a(a)}}
A.fg.prototype={}
A.ib.prototype={}
A.kv.prototype={
jk(a){var s,r,q,p,o=this
a.q()
a.q()
a.q()
a.q()
s=B.a.V(a.c-a.d,8)
if(s>0){o.e=new Uint16Array(s)
o.f=new Uint16Array(s)
o.r=new Uint16Array(s)
o.w=new Uint16Array(s)
for(r=0;r<s;++r){q=o.e
p=a.q()
q.$flags&2&&A.b(q)
if(!(r<q.length))return A.a(q,r)
q[r]=p
p=o.f
q=a.q()
p.$flags&2&&A.b(p)
if(!(r<p.length))return A.a(p,r)
p[r]=q
q=o.r
p=a.q()
q.$flags&2&&A.b(q)
if(!(r<q.length))return A.a(q,r)
q[r]=p
p=o.w
q=a.q()
p.$flags&2&&A.b(p)
if(!(r<p.length))return A.a(p,r)
p[r]=q}}}}
A.db.prototype={
it(a,b,c,d,e,f,g){if(a.c-a.d<2)return
if(e==null)e=a.q()
switch(e){case 0:d.toString
this.m8(a,b,c,d)
break
case 1:if(f==null)f=this.m5(a,c)
d.toString
this.m7(a,b,c,d,f,g)
break
default:throw A.e(A.j("Unsupported compression: "+e))}},
nD(a,b,c,d){return this.it(a,b,c,d,null,null,0)},
m5(a,b){var s,r,q
if(b*2>a.c-a.d)throw A.e(A.j("Truncated PSD channel"))
s=new Uint16Array(b)
for(r=0;r<b;++r){q=a.q()
if(!(r<b))return A.a(s,r)
s[r]=q}return s},
m8(a,b,c,d){var s,r=b*c
if(d===16)r*=2
if(r>a.c-a.d){s=new Uint8Array(r)
this.c=s
B.d.a6(s,0,r,255)
return}this.c=a.ad(r).Z()},
m7(a,b,c,d,e,f){var s,r,q,p,o,n,m,l=b*c
if(d===16)l*=2
s=new Uint8Array(l)
this.c=s
r=f*c
q=e.length
if(r>=q){B.d.a6(s,0,l,255)
return}for(p=0,o=0;o<c;++o,r=n){n=r+1
if(!(r>=0&&r<q))return A.a(e,r)
m=a.aD(e[r])
a.d=a.d+(m.c-m.d)
s=this.c
s.toString
this.kt(m,s,p)
p+=b}},
kt(a,b,c){var s,r,q,p,o,n,m,l
for(s=a.c,r=b.length;q=a.d,q<s;){p=a.a
a.d=q+1
q=J.d(p,q)
p=$.ax()
p.$flags&2&&A.b(p)
p[0]=q
q=$.aL()
if(0>=q.length)return A.a(q,0)
o=q[0]
if(o<0){o=1-o
q=a.d
if(q>=s)break
p=a.a
a.d=q+1
n=J.d(p,q)
if(c+o>r)o=r-c
for(q=b.$flags|0,m=0;m<o;++m,c=l){l=c+1
q&2&&A.b(b)
if(!(c>=0&&c<r))return A.a(b,c)
b[c]=n}}else{++o
if(c+o>r)o=r-c
o=Math.min(o,s-a.d)
for(m=0;m<o;++m,c=l){l=c+1
q=J.d(a.a,a.d++)
b.$flags&2&&A.b(b)
if(!(c>=0&&c<r))return A.a(b,c)
b[c]=q}}}}}
A.bp.prototype={
ac(){return"PsdColorMode."+this.b}}
A.i6.prototype={
gmR(){var s=this.e
s===$&&A.c("channels")
return s},
jl(a,b){var s,r,q=this
q.as=A.w(a,!0,null,0)
q.lN()
if(q.c!==943870035)return
s=q.as.l()
q.as.ad(s)
s=q.as.l()
q.ax=q.as.ad(s)
s=q.as.l()
q.ay=q.as.ad(s)
r=q.as
q.ch=r.ad(r.c-r.d)},
bW(){var s,r=this
if(r.c===943870035){s=r.as
s===$&&A.c("_input")
s=s==null}else s=!0
if(s)return!1
A.am(r.a,r.b,r.CW,!1)
s=r.e
s===$&&A.c("channels")
if(s<1||s>56)throw A.e(A.j("Invalid number of PSD channels: "+r.gmR()))
r.m3()
r.m4()
r.m6()
r.ch=r.ay=r.ax=r.as=null
return!0},
n1(){if(!this.bW())return null
return this.nH()},
nH(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=null,a2=a0.y
if(a2!=null)return a2
a2=a0.a
a2=A.R(a1,a1,B.e,0,B.j,a0.b,a1,0,4,a1,B.e,a2,!1)
a0.y=a2
a2.cj(0)
for(a2=a0.w,s=0;s<a2.length;++s){r=a2[s]
q=r.y
q===$&&A.c("flags")
if((q&2)!==0)continue
q=r.w
q===$&&A.c("opacity")
p=q/255
o=r.r
n=r.cx
q=r.a
q.toString
m=q
l=0
for(;;){q=r.f
q===$&&A.c("height")
if(!(l<q))break
q=r.a
q.toString
k=q+l
j=r.b
q=m>=0
i=0
for(;;){h=r.e
h===$&&A.c("width")
if(!(i<h))break
h=n.a
g=h==null?a1:h.S(i,l,a1)
if(g==null)g=new A.F()
f=B.b.h(g.gp())
e=B.b.h(g.gA())
d=B.b.h(g.gB())
c=B.b.h(g.gv())
j.toString
if(j>=0&&j<a0.a&&q&&m<a0.b){h=r.b
h.toString
b=a0.y.a
a=b==null?a1:b.S(h+i,k,a1)
if(a==null)a=new A.F()
a0.jy(B.b.h(a.gp()),B.b.h(a.gA()),B.b.h(a.gB()),B.b.h(a.gv()),f,e,d,c,o,p,a)}++i;++j}++l;++m}}a2=a0.y
a2.toString
return a2},
jy(a,b,c,d,e,f,g,h,i,j,k){var s,r,q,p,o,n=h/255*j
switch(i){case 1885434739:s=d
r=c
q=b
p=a
break
case 1852797549:s=h
r=g
q=f
p=e
break
case 1684632435:s=h
r=g
q=f
p=e
break
case 1684107883:p=Math.min(a,e)
q=Math.min(b,f)
r=Math.min(c,g)
s=h
break
case 1836411936:p=B.a.j(a*e,8)
q=B.a.j(b*f,8)
r=B.a.j(c*g,8)
s=h
break
case 1768188278:p=A.kA(a,e)
q=A.kA(b,f)
r=A.kA(c,g)
s=h
break
case 1818391150:p=A.kC(a,e)
q=A.kC(b,f)
r=A.kC(c,g)
s=h
break
case 1684751212:s=h
r=g
q=f
p=e
break
case 1818850405:p=Math.max(a,e)
q=Math.max(b,f)
r=Math.max(c,g)
s=h
break
case 1935897198:p=A.nC(a,e)
q=A.nC(b,f)
r=A.nC(c,g)
s=h
break
case 1684633120:p=A.kB(a,e)
q=A.kB(b,f)
r=A.kB(c,g)
s=h
break
case 1818518631:p=e+a>255?255:a+e
q=f+b>255?255:b+f
r=g+c>255?255:c+g
s=h
break
case 1818706796:s=h
r=g
q=f
p=e
break
case 1870030194:p=A.nA(a,e,d,h)
q=A.nA(b,f,d,h)
r=A.nA(c,g,d,h)
s=h
break
case 1934387572:p=A.nD(a,e)
q=A.nD(b,f)
r=A.nD(c,g)
s=h
break
case 1749838196:p=A.ny(a,e)
q=A.ny(b,f)
r=A.ny(c,g)
s=h
break
case 1984719220:p=A.nE(a,e)
q=A.nE(b,f)
r=A.nE(c,g)
s=h
break
case 1816947060:p=A.nz(a,e)
q=A.nz(b,f)
r=A.nz(c,g)
s=h
break
case 1884055924:p=A.nB(a,e)
q=A.nB(b,f)
r=A.nB(c,g)
s=h
break
case 1749903736:p=e<255-a?0:255
q=f<255-b?0:255
r=g<255-c?0:255
s=h
break
case 1684629094:p=Math.abs(e-a)
q=Math.abs(f-b)
r=Math.abs(g-c)
s=h
break
case 1936553316:p=A.nx(a,e)
q=A.nx(b,f)
r=A.nx(c,g)
s=h
break
case 1718842722:s=h
r=g
q=f
p=e
break
case 1717856630:s=h
r=g
q=f
p=e
break
case 1752524064:s=h
r=g
q=f
p=e
break
case 1935766560:s=h
r=g
q=f
p=e
break
case 1668246642:s=h
r=g
q=f
p=e
break
case 1819634976:s=h
r=g
q=f
p=e
break
default:s=h
r=g
q=f
p=e}o=1-n
k.sp(B.b.h(a*o+p*n))
k.sA(B.b.h(b*o+q*n))
k.sB(B.b.h(c*o+r*n))
k.sv(B.b.h(d*o+s*n))},
lN(){var s,r,q=this,p=q.as
p===$&&A.c("_input")
q.c=p.l()
p=q.as.q()
q.d=p
if(p!==1){q.c=0
return}s=q.as.ad(6)
for(r=0;r<6;++r)if(J.d(s.a,s.d+r)!==0){q.c=0
return}q.e=q.as.q()
q.b=q.as.l()
q.a=q.as.l()
q.f=q.as.q()
p=q.as.q()
if(!(p<8))return A.a(B.co,p)
q.r=B.co[p]},
m3(){var s,r,q,p,o,n,m=this,l=m.ax
l.d=l.b
for(l=m.z;s=m.ax,s.d<s.c;){r=s.l()
q=m.ax.q()
s=m.ax
p=J.d(s.a,s.d++)
m.ax.aB(p)
if((p&1)===0)++m.ax.d
p=m.ax.l()
s=m.ax
o=s.aD(p)
n=s.d+(o.c-o.d)
s.d=n
if((p&1)===1)s.d=n+1
if(r===943868237)l.i(0,q,new A.i7())}},
m4(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c="channels",b=d.ay
b.d=b.b
s=b.l()
if((s&1)!==0)++s
r=d.ay.ad(s)
b=d.w
B.c.cj(b)
if(s>0){q=r.q()
p=$.aw()
p.$flags&2&&A.b(p)
p[0]=q
q=$.aK()
if(0>=q.length)return A.a(q,0)
o=q[0]
if(o<0)o=-o
for(q=t.N,p=t.mi,n=t.k9,m=t.na,l=0;l<o;++l){k=new A.ia(A.E(q,p),A.k([],n),A.k([],m))
k.jm(r)
B.c.C(b,k)}}q=d.CW
j=new A.bD(q,"Animation frames")
i=d.f===16?2:1
p=d.a
n=d.b
m=d.e
m===$&&A.c(c)
h=p*n*m*i
for(p=b.length,g=0;g<b.length;b.length===p||(0,A.I)(b),++g){k=b[g]
n=k.e
n===$&&A.c("width")
m=k.f
m===$&&A.c("height")
A.am(n,m,q,!0)
j.dE(0,k.e,k.f)
m=k.e
n=k.f
f=k.as
f===$&&A.c(c)
h+=m*n*f.length*i}if(h>Math.max(128*d.at,16777216))throw A.e(A.j("PSD data is too small for its size"))
for(l=0;l<b.length;++l)b[l].nA(r,d)
s=d.ay.l()
e=d.ay.ad(s)
if(s>0){e.q()
e.q()
e.q()
e.q()
e.q()
e.q()
e.I()}},
m6(){var s,r,q,p,o,n,m=this,l="channels",k=m.ch
k.d=k.b
s=k.q()
if(s===1){k=m.b
r=m.e
r===$&&A.c(l)
q=k*r
p=new Uint16Array(q)
for(o=0;o<q;++o)p[o]=m.ch.q()}else p=null
m.x=t.cf.a(A.k([],t.mS))
o=0
for(;;){k=m.e
k===$&&A.c(l)
if(!(o<k))break
k=m.x
r=m.ch
r.toString
n=o===3?-1:o
n=new A.db(n)
n.it(r,m.a,m.b,m.f,s,p,o)
B.c.C(k,n);++o}m.y=A.pk(m.r,m.f,m.a,m.b,m.x)},
$iN:1,
gJ(){return this.a},
gE(){return this.b}}
A.i7.prototype={}
A.ia.prototype={
jm(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a4.l(),a3=$.V()
a3.$flags&2&&A.b(a3)
a3[0]=a2
a2=$.ad()
if(0>=a2.length)return A.a(a2,0)
a1.a=a2[0]
a3[0]=a4.l()
a1.b=a2[0]
a3[0]=a4.l()
a1.c=a2[0]
a3[0]=a4.l()
a2=a2[0]
a1.d=a2
a3=a1.b
a3.toString
a1.e=a2-a3
a3=a1.c
a2=a1.a
a2.toString
a1.f=a3-a2
a1.as=t.cf.a(A.k([],t.mS))
s=a4.q()
for(r=0;r<s;++r){a2=a4.q()
a3=$.aw()
a3.$flags&2&&A.b(a3)
a3[0]=a2
a2=$.aK()
if(0>=a2.length)return A.a(a2,0)
q=a2[0]
a4.l()
B.c.C(a1.as,new A.db(q))}p=a4.l()
if(p!==943868237)throw A.e(A.j("Invalid PSD layer signature: "+B.a.dN(p,16)))
a1.r=a4.l()
a1.w=a4.I()
a4.I()
a1.y=a4.I()
if(a4.I()!==0)throw A.e(A.j("Invalid PSD layer data"))
o=a4.l()
n=a4.ad(o)
if(o>0){o=n.l()
if(o>0){m=n.ad(o)
a2=m.d
m.l()
m.l()
m.l()
m.l()
m.I()
m.I()
if(m.c-a2===20)m.d+=2
else{m.I()
m.I()
m.l()
m.l()
m.l()
m.l()}}o=n.l()
if(o>0)new A.kv().jk(n.ad(o))
o=n.I()
n.aB(o)
l=4-B.a.a7(o,4)-1
if(l>0)n.d+=l
for(a2=n.c,a3=a1.ay,k=a1.cy,j=t.t,i=t.dM;n.d<a2;){p=n.l()
if(p!==943868237)throw A.e(A.j("PSD invalid signature for layer additional data: "+B.a.dN(p,16)))
h=n.aB(4)
o=n.l()
g=n.aD(o)
f=n.d+(g.c-g.d)
n.d=f
if((o&1)===1)n.d=f+1
a3.i(0,h,A.tw(h,g))
if(h==="lrFX"){e=A.u(i.a(a3.k(0,"lrFX")).b,null,0)
e.q()
d=e.q()
f=e.c
c=0
for(;;){if(!(c<d&&f-e.d>=12))break
e.aB(4)
b=e.aB(4)
a=e.l()
if(b==="dsdw"){a0=new A.i5()
B.c.C(k,a0)
a0.a=e.l()
e.l()
e.l()
e.l()
e.l()
a0.sbV(A.k([e.q(),e.q(),e.q(),e.q(),e.q()],j))
e.aB(8)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
a0.sbY(A.k([e.q(),e.q(),e.q(),e.q(),e.q()],j))}else if(b==="isdw"){a0=new A.i9()
B.c.C(k,a0)
a0.a=e.l()
e.l()
e.l()
e.l()
e.l()
a0.sbV(A.k([e.q(),e.q(),e.q(),e.q(),e.q()],j))
e.aB(8)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
a0.sbY(A.k([e.q(),e.q(),e.q(),e.q(),e.q()],j))}else if(b==="oglw"){a0=new A.ic()
B.c.C(k,a0)
a0.a=e.l()
e.l()
e.l()
a0.sbV(A.k([e.q(),e.q(),e.q(),e.q(),e.q()],j))
e.aB(8)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
if(a0.a===2)a0.sbY(A.k([e.q(),e.q(),e.q(),e.q(),e.q()],j))}else if(b==="iglw"){a0=new A.i8()
B.c.C(k,a0)
a0.a=e.l()
e.l()
e.l()
a0.sbV(A.k([e.q(),e.q(),e.q(),e.q(),e.q()],j))
e.aB(8)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
if(a0.a===2){J.d(e.a,e.d++)
a0.sbY(A.k([e.q(),e.q(),e.q(),e.q(),e.q()],j))}}else if(b==="bevl"){a0=new A.i4()
B.c.C(k,a0)
a0.a=e.l()
e.l()
e.l()
e.l()
e.aB(8)
e.aB(8)
a0.snh(A.k([e.q(),e.q(),e.q(),e.q(),e.q()],j))
a0.siS(A.k([e.q(),e.q(),e.q(),e.q(),e.q()],j))
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
if(a0.a===2){a0.snF(A.k([e.q(),e.q(),e.q(),e.q(),e.q()],j))
a0.snG(A.k([e.q(),e.q(),e.q(),e.q(),e.q()],j))}}else if(b==="sofi"){a0=new A.id()
B.c.C(k,a0)
a0.a=e.l()
e.aB(4)
a0.sbV(A.k([e.q(),e.q(),e.q(),e.q(),e.q()],j))
J.d(e.a,e.d++)
J.d(e.a,e.d++)
a0.sbY(A.k([e.q(),e.q(),e.q(),e.q(),e.q()],j))}else e.d+=a;++c}}}}},
nA(a,b){var s,r,q,p,o,n=this,m=0
for(;;){s=n.as
s===$&&A.c("channels")
if(!(m<s.length))break
s=s[m]
r=n.e
r===$&&A.c("width")
q=n.f
q===$&&A.c("height")
s.nD(a,r,q,b.f);++m}r=b.r
q=b.f
p=n.e
p===$&&A.c("width")
o=n.f
o===$&&A.c("height")
n.cx=A.pk(r,q,p,o,s)}}
A.dS.prototype={}
A.kw.prototype={
aY(a){var s,r
try{s=A.pj(a,null).c
return s===943870035}catch(r){return!1}},
bg(a,b){return A.O(new A.ky(this,a,b),t.H)},
lL(a,b){var s,r,q,p=this
if(p.aL(a)==null)return null
s=p.a==null?null:1
if(s==null)s=0
if(s===1)return p.aC(0)
for(r=null,q=0;q<s;++q){b=p.aC(q)
if(b==null)continue
if(r==null){b.w=B.bi
r=b}else r.aM(b)}return r},
aL(a){return A.O(new A.kz(this,a),t._)},
lM(a){var s=A.pj(a,this.b)
if(s.c!==943870035)return this.a=null
return this.a=s},
aC(a){return A.O(new A.kx(this,a),t.H)}}
A.ky.prototype={
$0(){return this.a.lL(this.b,this.c)},
$S:1}
A.kz.prototype={
$0(){return this.a.lM(this.b)},
$S:5}
A.kx.prototype={
$0(){var s=this.a.a
return s==null?null:s.n1()},
$S:1}
A.ie.prototype={}
A.b9.prototype={
d1(){return new A.b9(this.a,this.b,this.c)},
eS(a){var s,r=this
t.j.a(a)
s=a.a
if(s<r.a)r.a=s
s=a.b
if(s<r.b)r.b=s
s=a.c
if(s<r.c)r.c=s},
eR(a){var s,r=this
t.j.a(a)
s=a.a
if(s>r.a)r.a=s
s=a.b
if(s>r.b)r.b=s
s=a.c
if(s>r.c)r.c=s}}
A.T.prototype={
d1(){var s=this
return new A.T(s.a,s.b,s.c,s.d)},
an(a,b){var s=this
return new A.T(s.a+b.a,s.b+b.b,s.c+b.c,s.d+b.d)},
eY(a,b){var s=this
return new A.T(s.a-b.a,s.b-b.b,s.c-b.c,s.d-b.d)},
ib(a){var s=this
return s.a*a.a+s.b*a.b+s.c*a.c+s.d*a.d},
eS(a){var s,r=this
t.V.a(a)
s=a.a
if(s<r.a)r.a=s
s=a.b
if(s<r.b)r.b=s
s=a.c
if(s<r.c)r.c=s
s=a.d
if(s<r.d)r.d=s},
eR(a){var s,r=this
t.V.a(a)
s=a.a
if(s>r.a)r.a=s
s=a.b
if(s>r.b)r.b=s
s=a.c
if(s>r.c)r.c=s
s=a.d
if(s>r.d)r.d=s}}
A.dV.prototype={
C(a,b){this.$ti.c.a(b)
this.a.eS(b)
this.b.eR(b)}}
A.dT.prototype={$iN:1,
gJ(){return this.a},
gE(){return this.b}}
A.dU.prototype={$iN:1,
gE(){return this.f},
gJ(){return this.r}}
A.fh.prototype={$iN:1,
gJ(){return this.a},
gE(){return this.b}}
A.a9.prototype={
sd_(a){var s=this.a,r=this.b+1
s.$flags&2&&A.b(s)
if(!(r<s.length))return A.a(s,r)
s[r]=a},
bZ(){var s,r=this.e,q=this.d
if(r){s=q>>>9
if(!(s<32))return A.a(B.t,s)
return new A.b9(B.t[s],B.t[q>>>4&31],B.z[q&15])}else return new A.b9(B.z[q>>>7&15],B.z[q>>>3&15],B.aB[q&7])},
c0(){var s,r=this.e,q=this.d
if(r){s=q>>>9
if(!(s<32))return A.a(B.t,s)
return new A.T(B.t[s],B.t[q>>>4&31],B.z[q&15],255)}else return new A.T(B.z[q>>>7&15],B.z[q>>>3&15],B.aB[q&7],B.aB[q>>>11&7])},
c_(){var s,r=this.r,q=this.f
if(r){s=q>>>10
if(!(s<32))return A.a(B.t,s)
return new A.b9(B.t[s],B.t[q>>>5&31],B.t[q&31])}else return new A.b9(B.z[q>>>8&15],B.z[q>>>4&15],B.z[q&15])},
c1(){var s,r=this.r,q=this.f
if(r){s=q>>>10
if(!(s<32))return A.a(B.t,s)
return new A.T(B.t[s],B.t[q>>>5&31],B.t[q&31],255)}else return new A.T(B.z[q>>>8&15],B.z[q>>>4&15],B.z[q&15],B.aB[q>>>12&7])},
b_(){var s=this,r=s.c?1:0,q=s.d,p=s.e?1:0,o=s.f,n=s.r?1:0
return(r|(q&16383)<<1|p<<15|(o&32767)<<16|n<<31)>>>0},
aP(){var s,r=this,q=r.a,p=r.b+1
if(!(p<q.length))return A.a(q,p)
s=q[p]
r.c=(s&1)===1
r.sd_(r.b_())
r.d=s>>>1&16383
r.sd_(r.b_())
r.e=(s>>>15&1)===1
r.sd_(r.b_())
r.f=s>>>16&32767
r.sd_(r.b_())
r.r=(s>>>31&1)===1
r.sd_(r.b_())}}
A.kD.prototype={
aY(a){var s,r
try{s=this.aL(a)
return s!=null}catch(r){return!1}},
aL(a){return A.O(new A.kG(this,a),t._)},
ms(a){var s,r=this,q=a.length,p=q-(q>>>1&1431655765)>>>0
p=(p&858993459)+(p>>>2&858993459)
if((p+(p>>>4)>>>0&252645135)*16843009>>>0>>>24===1){s=r.ka(a)
if(s!=null){r.a=a
return r.b=s}}s=r.ks(a)
if(s!=null){r.a=a
return r.b=s}s=r.kq(a)
if(s!=null){r.a=a
return r.b=s}return null},
ks(a){var s,r,q=A.w(a,!1,null,0)
if(q.c-q.d<52)return null
if(q.l()!==55727696)return null
s=A.k([0,0,0,0],t.t)
r=new A.dU(s)
q.l()
r.b=q.l()
B.c.i(s,0,q.I())
B.c.i(s,1,q.I())
B.c.i(s,2,q.I())
B.c.i(s,3,q.I())
q.l()
q.l()
r.f=q.l()
r.r=q.l()
q.l()
q.l()
q.l()
q.l()
r.Q=q.l()
return r},
kq(a){var s,r,q=A.w(a,!1,null,0)
if(q.l()!==52)return null
s=new A.dT()
s.b=q.l()
s.a=q.l()
q.l()
s.d=q.l()
q.l()
s.f=q.l()
q.l()
q.l()
q.l()
s.y=q.l()
r=q.l()
s.z=r
s.Q=q.l()
if(r!==559044176)return null
return s},
ka(a){var s,r,q,p,o,n,m=null,l=a.length,k=A.w(a,!1,m,0)
if(k.l()!==0)return m
s=new A.fh()
s.b=k.l()
s.a=k.l()
k.l()
k.l()
k.l()
k.l()
k.l()
k.l()
k.l()
r=k.l()
s.y=r
if(r===559044176)return m
q=0
p=8
if(!(l===32)){o=0
for(;;){if(!(o<10)){q=1
break}n=o<<1>>>0
if((B.a.P(64,n)&l)>>>0!==0){p=B.a.P(16,o)
q=1
break}if((B.a.P(128,n)&l)>>>0!==0){p=B.a.P(16,o)
break}++o}if(o===10)return m}if((q+1)*2===4)return m
s.b=s.a=p
return s},
aC(a){return A.O(new A.kE(this,a),t.H)},
kj(a){var s,r,q=this,p=q.b
if(p==null||q.a==null)return null
A.am(p.gJ(),q.b.gE(),q.c,!1)
p=q.b
if(p instanceof A.fh){p=p.a
s=q.b.gE()
r=q.a
r.toString
return q.e5(p,s,r)}else if(p instanceof A.dT){p=q.a
p.toString
return q.kp(p)}else if(p instanceof A.dU){p=q.a
p.toString
return q.kr(p)}return null},
bg(a,b){return A.O(new A.kF(this,a,b),t.H)},
k0(a,b){if(this.aL(a)==null)return null
return this.aC(0)},
kp(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=a.length
if(e<52||g.b==null)return f
s=g.b
s.toString
t.fF.a(s)
r=A.w(a,!1,f,0)
r.d+=52
q=s.Q
if(q<1)q=(s.d&4096)!==0?6:1
if(q!==1)return f
p=s.a
o=s.b
if(p*o*s.f/8>e-52)return f
switch(s.d&255){case 16:n=A.R(f,f,B.e,0,B.j,o,f,0,4,f,B.e,p,!1)
for(s=n.a,s=s.gK(s);s.F();){m=s.gR()
l=J.d(r.a,r.d++)
k=J.d(r.a,r.d++)
m.sp(k&240)
m.sA((k&15)<<4)
m.sB(l&240)
m.sv((l&15)<<4)}return n
case 17:n=A.R(f,f,B.e,0,B.j,o,f,0,4,f,B.e,p,!1)
for(s=n.a,s=s.gK(s);s.F();){m=s.gR()
j=r.q()
i=(j&1)!==0?255:0
m.sp(j>>>8&248)
m.sA(j>>>3&248)
m.sB((j&62)<<2)
m.sv(i)}return n
case 18:n=A.R(f,f,B.e,0,B.j,o,f,0,4,f,B.e,p,!1)
for(s=n.a,s=s.gK(s);s.F();){m=s.gR()
m.sp(J.d(r.a,r.d++))
m.sA(J.d(r.a,r.d++))
m.sB(J.d(r.a,r.d++))
m.sv(J.d(r.a,r.d++))}return n
case 19:n=A.R(f,f,B.e,0,B.j,o,f,0,3,f,B.e,p,!1)
for(s=n.a,s=s.gK(s);s.F();){m=s.gR()
j=r.q()
m.sp(j>>>8&248)
m.sA(j>>>3&252)
m.sB((j&31)<<3)}return n
case 20:n=A.R(f,f,B.e,0,B.j,o,f,0,3,f,B.e,p,!1)
for(s=n.a,s=s.gK(s);s.F();){m=s.gR()
j=r.q()
m.sp((j&31)<<3)
m.sA(j>>>2&248)
m.sB(j>>>7&248)}return n
case 21:n=A.R(f,f,B.e,0,B.j,o,f,0,3,f,B.e,p,!1)
for(s=n.a,s=s.gK(s);s.F();){m=s.gR()
m.sp(J.d(r.a,r.d++))
m.sA(J.d(r.a,r.d++))
m.sB(J.d(r.a,r.d++))}return n
case 22:n=A.R(f,f,B.e,0,B.j,o,f,0,1,f,B.e,p,!1)
for(s=n.a,s=s.gK(s);s.F();)s.gR().sp(J.d(r.a,r.d++))
return n
case 23:n=A.R(f,f,B.e,0,B.j,o,f,0,4,f,B.e,p,!1)
for(s=n.a,s=s.gK(s);s.F();){m=s.gR()
i=J.d(r.a,r.d++)
h=J.d(r.a,r.d++)
m.sp(h)
m.sA(h)
m.sB(h)
m.sv(i)}return n
case 24:return f
case 25:return s.y===0?g.fD(p,o,r.Z()):g.e5(p,o,r.Z())}return f},
kr(a){var s,r=this.b
if(!(r instanceof A.dU))return null
s=A.w(a,!1,null,0)
s.d=(s.d+=52)+r.Q
if(r.c[0]===0)switch(r.b){case 2:return this.fD(r.r,r.f,s.Z())
case 3:return this.e5(r.r,r.f,s.Z())}return null},
fD(e5,e6,e7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=null,d5=new Uint8Array(A.o(e7)),d6=A.R(d4,d4,B.e,0,B.j,e6,d4,0,3,d4,B.e,e5,!1),d7=e5/4|0,d8=d7-1,d9=J.a2(B.d.gu(d5),0,null),e0=new A.a9(d9),e1=new A.a9(J.a2(B.d.gu(d5),0,null)),e2=new A.a9(J.a2(B.d.gu(d5),0,null)),e3=new A.a9(J.a2(B.d.gu(d5),0,null)),e4=new A.a9(J.a2(B.d.gu(d5),0,null))
for(s=d9.length,r=0,q=0;r<d7;++r,q+=4)for(p=0,o=0;p<d7;++p,o+=4){e0.b=A.ac(p,r)<<1>>>0
e0.aP()
n=e0.b
if(!(n<s))return A.a(d9,n)
m=d9[n]
l=e0.c?4:0
for(k=0,j=0;j<4;++j){i=(r+(j<2?-1:0)&d8)>>>0
h=(i+1&d8)>>>0
for(n=j+q,g=0;g<4;++g){f=(p+(g<2?-1:0)&d8)>>>0
e=(f+1&d8)>>>0
e1.b=A.ac(f,i)<<1>>>0
e1.aP()
e2.b=A.ac(e,i)<<1>>>0
e2.aP()
e3.b=A.ac(f,h)<<1>>>0
e3.aP()
e4.b=A.ac(e,h)<<1>>>0
e4.aP()
d=e1.bZ()
if(!(k>=0&&k<16))return A.a(B.h,k)
c=B.h[k][0]
b=d.a
a=d.b
d=d.c
a0=e2.bZ()
a1=B.h[k][1]
a2=a0.a
a3=a0.b
a0=a0.c
a4=e3.bZ()
a5=B.h[k][2]
a6=a4.a
a7=a4.b
a4=a4.c
a8=e4.bZ()
a9=B.h[k][3]
b0=a8.a
b1=a8.b
a8=a8.c
b2=e1.c_()
b3=B.h[k][0]
b4=b2.a
b5=b2.b
b2=b2.c
b6=e2.c_()
b7=B.h[k][1]
b8=b6.a
b9=b6.b
b6=b6.c
c0=e3.c_()
c1=B.h[k][2]
c2=c0.a
c3=c0.b
c0=c0.c
c4=e4.c_()
c5=B.h[k][3]
c6=c4.a
c7=c4.b
c4=c4.c
c8=B.c6[l+m&3]
c9=c8[0]
d0=c8[1]
d1=B.a.j((b*c+a2*a1+a6*a5+b0*a9)*c9+(b4*b3+b8*b7+c2*c1+c6*c5)*d0,7)
d2=B.a.j((a*c+a3*a1+a7*a5+b1*a9)*c9+(b5*b3+b9*b7+c3*c1+c7*c5)*d0,7)
d3=B.a.j((d*c+a0*a1+a4*a5+a8*a9)*c9+(b2*b3+b6*b7+c0*c1+c4*c5)*d0,7)
d0=d6.a
if(d0!=null)d0.aV(g+o,n,d1,d2,d3)
m=m>>>2;++k}}}return d6},
e5(c1,c2,c3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=null,b1=new Uint8Array(A.o(c3)),b2=A.R(b0,b0,B.e,0,B.j,c2,b0,0,4,b0,B.e,c1,!1),b3=c1/4|0,b4=b3-1,b5=J.a2(B.d.gu(b1),0,null),b6=new A.a9(b5),b7=new A.a9(J.a2(B.d.gu(b1),0,null)),b8=new A.a9(J.a2(B.d.gu(b1),0,null)),b9=new A.a9(J.a2(B.d.gu(b1),0,null)),c0=new A.a9(J.a2(B.d.gu(b1),0,null))
for(s=b5.length,r=0,q=0;r<b3;++r,q+=4)for(p=0,o=0;p<b3;++p,o+=4){b6.b=A.ac(p,r)<<1>>>0
b6.aP()
n=b6.b
if(!(n<s))return A.a(b5,n)
m=b5[n]
l=b6.c?4:0
for(k=0,j=0;j<4;++j){i=(r+(j<2?-1:0)&b4)>>>0
h=(i+1&b4)>>>0
for(n=j+q,g=0;g<4;++g){f=(p+(g<2?-1:0)&b4)>>>0
e=(f+1&b4)>>>0
b7.b=A.ac(f,i)<<1>>>0
b7.aP()
b8.b=A.ac(e,i)<<1>>>0
b8.aP()
b9.b=A.ac(f,h)<<1>>>0
b9.aP()
c0.b=A.ac(e,h)<<1>>>0
c0.aP()
d=b7.c0()
if(!(k>=0&&k<16))return A.a(B.h,k)
c=B.h[k][0]
b=d.a
a=d.b
a0=d.c
d=d.d
a1=b8.c0()
a2=B.h[k][1]
a2=new A.T(b*c,a*c,a0*c,d*c).an(0,new A.T(a1.a*a2,a1.b*a2,a1.c*a2,a1.d*a2))
a1=b9.c0()
c=B.h[k][2]
c=a2.an(0,new A.T(a1.a*c,a1.b*c,a1.c*c,a1.d*c))
a1=c0.c0()
a2=B.h[k][3]
a3=c.an(0,new A.T(a1.a*a2,a1.b*a2,a1.c*a2,a1.d*a2))
a2=b7.c1()
a1=B.h[k][0]
c=a2.a
d=a2.b
a0=a2.c
a2=a2.d
a=b8.c1()
b=B.h[k][1]
b=new A.T(c*a1,d*a1,a0*a1,a2*a1).an(0,new A.T(a.a*b,a.b*b,a.c*b,a.d*b))
a=b9.c1()
a1=B.h[k][2]
a1=b.an(0,new A.T(a.a*a1,a.b*a1,a.c*a1,a.d*a1))
a=c0.c1()
b=B.h[k][3]
a4=a1.an(0,new A.T(a.a*b,a.b*b,a.c*b,a.d*b))
a5=B.c6[l+m&3]
b=a3.a
a=a5[0]
a1=a4.a
a2=a5[1]
a6=B.a.j(b*a+a1*a2,7)
a7=B.a.j(a3.b*a+a4.b*a2,7)
a8=B.a.j(a3.c*a+a4.c*a2,7)
a9=B.a.j(a3.d*a5[2]+a4.d*a5[3],7)
a2=b2.a
if(a2!=null)a2.ap(g+o,n,a6,a7,a8,a9)
m=m>>>2;++k}}}return b2}}
A.kG.prototype={
$0(){return this.a.ms(this.b)},
$S:5}
A.kE.prototype={
$0(){return this.a.kj(this.b)},
$S:1}
A.kF.prototype={
$0(){return this.a.k0(this.b,this.c)},
$S:1}
A.fi.prototype={
ac(){return"PvrFormat."+this.b}}
A.kH.prototype={
bH(a){var s,r,q,p,o
A.c7(a)
s=A.a_(!1,8192)
switch(0){case 0:if(a.ga_()===3){r=this.n4(a)
q=B.lP}else{r=this.n5(a)
q=B.lQ}break}p=a.gE()
o=a.gJ()
s.M(55727696)
s.M(0)
s.M(q.a-1)
s.M(0)
s.M(0)
s.M(0)
s.M(p)
s.M(o)
s.M(1)
s.M(1)
s.M(1)
s.M(1)
s.M(0)
s.a5(r)
return J.D(B.d.gu(s.c),0,s.a)},
n4(d0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9
if(d0.gJ()!==d0.gE())throw A.e(A.j("PVRTC requires a square image."))
s=d0.gJ()
if((s&s-1)>>>0!==0)throw A.e(A.j(u.b))
r=B.a.V(d0.gJ(),4)
q=r-1
s=B.a.V(d0.gJ()*d0.gE(),2)
p=new Uint8Array(s)
s=J.a2(B.d.gu(p),0,null)
o=new A.a9(s)
n=new A.a9(J.a2(B.d.gu(p),0,null))
m=new A.a9(J.a2(B.d.gu(p),0,null))
l=new A.a9(J.a2(B.d.gu(p),0,null))
k=new A.a9(J.a2(B.d.gu(p),0,null))
for(j=s.$flags|0,i=t.j,h=0;h<r;++h)for(g=h*4,f=0;f<r;++f){e=A.tx(d0,f*4,g)
o.b=A.ac(f,h)<<1>>>0
o.aP()
o.c=!1
d=o.b_()
c=o.b+1
j&2&&A.b(s)
if(!(c<s.length))return A.a(s,c)
s[c]=d
d=i.a(e.a)
b=d.a
if(!(b>=0&&b<256))return A.a(B.M,b)
a=B.M[b]
b=d.b
if(!(b>=0&&b<256))return A.a(B.M,b)
a0=B.M[b]
d=d.c
if(!(d>=0&&d<256))return A.a(B.K,d)
o.d=(a<<9|a0<<4|B.K[d])>>>0
s[c]=o.b_()
o.e=!0
s[c]=o.b_()
d=i.a(e.b)
b=d.a
if(!(b>=0&&b<256))return A.a(B.x,b)
a=B.x[b]
b=d.b
if(!(b>=0&&b<256))return A.a(B.x,b)
a0=B.x[b]
d=d.c
if(!(d>=0&&d<256))return A.a(B.x,d)
o.f=(a<<10|a0<<5|B.x[d])>>>0
s[c]=o.b_()
o.r=!0
s[c]=o.b_()}for(h=0,a1=0;h<r;++h,a1+=4)for(f=0,a2=0;f<r;++f,a2+=4){for(a3=0,a4=0,a5=0;a5<4;++a5){a6=(h+(a5<2?-1:0)&q)>>>0
a7=(a6+1&q)>>>0
for(i=a1+a5,a8=0;a8<4;++a8){a9=(f+(a8<2?-1:0)&q)>>>0
b0=(a9+1&q)>>>0
n.b=A.ac(a9,a6)<<1>>>0
n.aP()
m.b=A.ac(b0,a6)<<1>>>0
m.aP()
l.b=A.ac(a9,a7)<<1>>>0
l.aP()
k.b=A.ac(b0,a7)<<1>>>0
k.aP()
g=n.bZ()
if(!(a3>=0&&a3<16))return A.a(B.h,a3)
d=B.h[a3][0]
c=g.a
b=g.b
g=g.c
b1=m.bZ()
b2=B.h[a3][1]
b3=b1.a
b4=b1.b
b1=b1.c
b5=l.bZ()
b6=B.h[a3][2]
b7=b5.a
b8=b5.b
b5=b5.c
b9=k.bZ()
c0=B.h[a3][3]
b7=c*d+b3*b2+b7*b6+b9.a*c0
b8=b*d+b4*b2+b8*b6+b9.b*c0
c0=g*d+b1*b2+b5*b6+b9.c*c0
b9=n.c_()
b6=B.h[a3][0]
b5=b9.a
b2=b9.b
b9=b9.c
b1=m.c_()
d=B.h[a3][1]
g=b1.a
b4=b1.b
b1=b1.c
b=l.c_()
b3=B.h[a3][2]
c=b.a
c1=b.b
b=b.c
c2=k.c_()
c3=B.h[a3][3]
c4=c2.a
c5=c2.b
c2=c2.c
c6=d0.a
c7=c6==null?null:c6.S(a2+a8,i,null)
if(c7==null)c7=new A.F()
g=b5*b6+g*d+c*b3+c4*c3-b7
c5=b2*b6+b4*d+c1*b3+c5*c3-b8
c3=b9*b6+b1*d+b*b3+c2*c3-c0
c8=((B.b.h(c7.gp())*16-b7)*g+(B.b.h(c7.gA())*16-b8)*c5+(B.b.h(c7.gB())*16-c0)*c3)*16
c9=g*g+c5*c5+c3*c3
if(c8>3*c9)++a4
if(c8>8*c9)++a4
if(c8>13*c9)++a4
a4=(a4>>>2|a4<<30)>>>0;++a3}}o.b=A.ac(f,h)<<1>>>0
o.aP()
i=o.b
j&2&&A.b(s)
if(!(i<s.length))return A.a(s,i)
s[i]=a4}return p},
n5(c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1
if(c2.gJ()!==c2.gE())throw A.e(A.j("PVRTC requires a square image."))
s=c2.gJ()
if((s&s-1)>>>0!==0)throw A.e(A.j(u.b))
r=B.a.V(c2.gJ(),4)
q=r-1
s=B.a.V(c2.gJ()*c2.gE(),2)
p=new Uint8Array(s)
s=J.a2(B.d.gu(p),0,null)
o=new A.a9(s)
n=new A.a9(J.a2(B.d.gu(p),0,null))
m=new A.a9(J.a2(B.d.gu(p),0,null))
l=new A.a9(J.a2(B.d.gu(p),0,null))
k=new A.a9(J.a2(B.d.gu(p),0,null))
for(j=t.V,i=s.$flags|0,h=0,g=0;h<r;++h,g+=4)for(f=0,e=0;f<r;++f,e+=4){d=A.ty(c2,e,g)
o.b=A.ac(f,h)<<1>>>0
o.aP()
o.c=!1
c=o.b_()
b=o.b+1
i&2&&A.b(s)
if(!(b<s.length))return A.a(s,b)
s[b]=c
c=j.a(d.a)
a=c.d
if(!(a>=0&&a<256))return A.a(B.az,a)
a0=B.az[a]
a=c.a
a1=c.b
c=c.c
if(a0===7){if(!(a>=0&&a<256))return A.a(B.M,a)
a2=B.M[a]
if(!(a1>=0&&a1<256))return A.a(B.M,a1)
a3=B.M[a1]
if(!(c>=0&&c<256))return A.a(B.K,c)
o.d=(a2<<9|a3<<4|B.K[c])>>>0
s[b]=o.b_()
o.e=!0
s[b]=o.b_()}else{if(!(a>=0&&a<256))return A.a(B.K,a)
a2=B.K[a]
if(!(a1>=0&&a1<256))return A.a(B.K,a1)
a3=B.K[a1]
if(!(c>=0&&c<256))return A.a(B.az,c)
o.d=(a0<<11|a2<<7|a3<<3|B.az[c])>>>0
s[b]=o.b_()
o.e=!1
s[b]=o.b_()}c=j.a(d.b)
a=c.d
if(!(a>=0&&a<256))return A.a(B.bD,a)
a0=B.bD[a]
a=c.a
a1=c.b
c=c.c
if(a0===7){if(!(a>=0&&a<256))return A.a(B.x,a)
a2=B.x[a]
if(!(a1>=0&&a1<256))return A.a(B.x,a1)
a3=B.x[a1]
if(!(c>=0&&c<256))return A.a(B.x,c)
o.f=(a2<<10|a3<<5|B.x[c])>>>0
s[b]=o.b_()
o.r=!0
s[b]=o.b_()}else{if(!(a>=0&&a<256))return A.a(B.X,a)
a2=B.X[a]
if(!(a1>=0&&a1<256))return A.a(B.X,a1)
a3=B.X[a1]
if(!(c>=0&&c<256))return A.a(B.X,c)
o.f=(a0<<12|a2<<8|a3<<4|B.X[c])>>>0
s[b]=o.b_()
o.r=!1
s[b]=o.b_()}}for(h=0,g=0;h<r;++h,g+=4)for(f=0,e=0;f<r;++f,e+=4){for(a4=0,a5=0,a6=0;a6<4;++a6){a7=(h+(a6<2?-1:0)&q)>>>0
a8=(a7+1&q)>>>0
for(j=g+a6,a9=0;a9<4;++a9){b0=(f+(a9<2?-1:0)&q)>>>0
b1=(b0+1&q)>>>0
n.b=A.ac(b0,a7)<<1>>>0
n.aP()
m.b=A.ac(b1,a7)<<1>>>0
m.aP()
l.b=A.ac(b0,a8)<<1>>>0
l.aP()
k.b=A.ac(b1,a8)<<1>>>0
k.aP()
c=n.c0()
if(!(a4>=0&&a4<16))return A.a(B.h,a4)
b=B.h[a4][0]
a=c.a
a1=c.b
b2=c.c
c=c.d
b3=m.c0()
b4=B.h[a4][1]
b4=new A.T(a*b,a1*b,b2*b,c*b).an(0,new A.T(b3.a*b4,b3.b*b4,b3.c*b4,b3.d*b4))
b3=l.c0()
b=B.h[a4][2]
b=b4.an(0,new A.T(b3.a*b,b3.b*b,b3.c*b,b3.d*b))
b3=k.c0()
b4=B.h[a4][3]
b5=b.an(0,new A.T(b3.a*b4,b3.b*b4,b3.c*b4,b3.d*b4))
b4=n.c1()
b3=B.h[a4][0]
b=b4.a
c=b4.b
b2=b4.c
b4=b4.d
a1=m.c1()
a=B.h[a4][1]
a=new A.T(b*b3,c*b3,b2*b3,b4*b3).an(0,new A.T(a1.a*a,a1.b*a,a1.c*a,a1.d*a))
a1=l.c1()
b3=B.h[a4][2]
b3=a.an(0,new A.T(a1.a*b3,a1.b*b3,a1.c*b3,a1.d*b3))
a1=k.c1()
a=B.h[a4][3]
b6=b3.an(0,new A.T(a1.a*a,a1.b*a,a1.c*a,a1.d*a))
a=c2.a
b7=a==null?null:a.S(e+a9,j,null)
if(b7==null)b7=new A.F()
a2=A.m(b7.gp())
a3=A.m(b7.gA())
b8=A.m(b7.gB())
a0=A.m(b7.gv())
b9=b6.eY(0,b5)
c0=new A.T(a2*16,a3*16,b8*16,a0*16).eY(0,b5).ib(b9)*16
c1=b9.ib(b9)
if(c0>3*c1)++a5
if(c0>8*c1)++a5
if(c0>13*c1)++a5
a5=(a5>>>2|a5<<30)>>>0;++a4}}o.b=A.ac(f,h)<<1>>>0
o.aP()
j=o.b
i&2&&A.b(s)
if(!(j<s.length))return A.a(s,j)
s[j]=a5}return p}}
A.kI.prototype={
$2(a,b){var s=this.a.aS(this.b+a,this.c+b)
return new A.b9(A.m(s.gp()),A.m(s.gA()),A.m(s.gB()))},
$S:30}
A.kJ.prototype={
$2(a,b){var s=this.a.aS(this.b+a,this.c+b)
return new A.T(A.m(s.gp()),A.m(s.gA()),A.m(s.gB()),A.m(s.gv()))},
$S:31}
A.fn.prototype={
bv(a){var s,r,q=this
if(a.c-a.d<18)return
q.a=a.I()
q.b=a.I()
s=a.I()
if(s<12){if(!(s>=0))return A.a(B.c1,s)
r=B.c1[s]}else r=B.aE
q.c=r
a.q()
q.e=a.q()
q.f=a.I()
a.q()
a.q()
q.x=a.q()
q.y=a.q()
q.z=a.I()
r=a.I()
q.Q=r
q.at=r>>>4&3},
im(){var s=this,r=s.z
if(r!==8&&r!==16&&r!==24&&r!==32)return!1
r=s.c
if(r===B.N||r===B.O){if(s.e>256||s.b!==1)return!1
r=s.f
if(r!==16&&r!==24&&r!==32)return!1}else if(s.b===1)return!1
return!0},
$iN:1,
gJ(){return this.x},
gE(){return this.y}}
A.aF.prototype={
ac(){return"TgaImageType."+this.b}}
A.kO.prototype={
bg(a,b){return A.O(new A.kQ(this,a,b),t.H)},
mu(a,b){if(this.aL(a)==null)return null
return this.aC(0)},
aL(a){return A.O(new A.kR(this,a),t._)},
mx(a){var s,r,q,p,o=this
o.a=new A.fn(B.aE)
s=A.w(a,!1,null,0)
o.b=s
r=s.ad(18)
o.a.bv(r)
s=o.a
if(!s.im()||s.x<1||s.y<1)return null
q=o.b
q.d+=s.a
p=s.c
if(p===B.N||p===B.O)s.as=q.ad(s.e*B.a.j(s.f,3)).Z()
s=o.a
s.ax=o.b.d
return s},
aC(a){return A.O(new A.kP(this,a),t.H)},
mv(a){var s,r=this,q=r.a
if(q==null)return null
A.am(q.x,q.y,r.c,!1)
q=r.a.c
if(q===B.cL)s=r.fC()
else if(q===B.cK||q===B.O)s=r.mw()
else s=q===B.N?r.fC():null
if(s==null)return null
switch(r.a.at){case 1:return A.iX(s)
case 2:return A.o2(s)
case 3:return A.qh(s)}return s},
fv(a,b){var s,r,q,p,o,n,m,l=this,k=A.w(a,!1,null,0),j=l.a.f
if(j===16){j=l.b
j===$&&A.c("input")
s=j.q()
r=s>>>7&248
q=s>>>2&248
p=(s&31)<<3
o=(s&32768)!==0?0:255
for(n=0;n<l.a.e;++n){b.bF(n,r)
b.bE(n,q)
b.bD(n,p)
b.bC(n,o)}}else{m=j===32
for(n=0;n<l.a.e;++n){p=J.d(k.a,k.d++)
q=J.d(k.a,k.d++)
r=J.d(k.a,k.d++)
o=m?J.d(k.a,k.d++):255
b.bF(n,r)
b.bE(n,q)
b.bD(n,p)
b.bC(n,o)}}},
mw(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c=e.a,b=c.z,a=b===16,a0=a||b===32,a1=c.x,a2=c.y,a3=a0?4:3
c=c.c
s=A.R(d,d,B.e,0,B.j,a2,d,0,a3,d,B.e,a1,c===B.N||c===B.O)
c=s.a
if((c==null?d:c.gO())!=null){c=e.a.as
c.toString
a1=s.a
a1=a1==null?d:a1.gO()
a1.toString
e.fv(c,a1)}r=s.gJ()
q=s.gE()-1
c=b===8
p=0
for(;;){a1=e.b
a1===$&&A.c("input")
a2=a1.d
if(!(a2<a1.c&&q>=0))break
a3=a1.a
a1.d=a2+1
o=J.d(a3,a2)
n=(o&127)+1
m=0
if((o&128)!==0)if(c){a1=e.b
l=J.d(a1.a,a1.d++)
for(k=0;k<n;++k){j=p+1
a1=s.a
if(a1!=null)a1.aT(p,q,l)
if(j>=r){--q
if(q<0){p=m
break}p=0}else p=j}}else{a1=e.b
if(a){i=a1.q()
l=i>>>7&248
h=i>>>2&248
g=(i&31)<<3
f=(i&32768)!==0?0:255
for(k=0;k<n;++k){j=p+1
a1=s.a
if(a1!=null)a1.ap(p,q,l,h,g,f)
if(j>=r){--q
if(q<0){p=m
break}p=0}else p=j}}else{g=J.d(a1.a,a1.d++)
a1=e.b
h=J.d(a1.a,a1.d++)
a1=e.b
l=J.d(a1.a,a1.d++)
if(a0){a1=e.b
f=J.d(a1.a,a1.d++)}else f=255
for(k=0;k<n;++k){j=p+1
a1=s.a
if(a1!=null)a1.ap(p,q,l,h,g,f)
if(j>=r){--q
if(q<0){p=m
break}p=0}else p=j}}}else if(c)for(k=0;k<n;++k){a1=e.b
l=J.d(a1.a,a1.d++)
j=p+1
a1=s.a
if(a1!=null)a1.aT(p,q,l)
if(j>=r){--q
if(q<0){p=m
break}p=0}else p=j}else if(a)for(k=0;k<n;++k){i=e.b.q()
f=(i&32768)!==0?0:255
j=p+1
a1=s.a
if(a1!=null)a1.ap(p,q,i>>>7&248,i>>>2&248,(i&31)<<3,f)
a1=e.b
if(a1.d>=a1.c){p=j
break}if(j>=r){--q
if(q<0){p=m
break}p=0}else p=j}else for(k=0;k<n;++k){a1=e.b
g=J.d(a1.a,a1.d++)
a1=e.b
h=J.d(a1.a,a1.d++)
a1=e.b
l=J.d(a1.a,a1.d++)
if(a0){a1=e.b
f=J.d(a1.a,a1.d++)}else f=255
j=p+1
a1=s.a
if(a1!=null)a1.ap(p,q,l,h,g,f)
if(j>=r){--q
if(q<0){p=m
break}p=0}else p=j}if(p>=r){--q
if(q<0)break
p=0}}return s},
fC(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.b
b===$&&A.c("input")
s=d.a
b.d=s.ax
r=s.z
b=r===16
q=!0
if(!b)if(r!==32){p=s.c
if(p===B.N||p===B.O){p=s.f
p=p===16||p===32}else p=!1
q=p}p=s.x
o=s.y
n=q?4:3
s=s.c
m=A.R(c,c,B.e,0,B.j,o,c,0,n,c,B.e,p,s===B.N||s===B.O)
s=d.a
p=s.c
if(p===B.N||p===B.O){s=s.as
s.toString
p=m.a
p=p==null?c:p.gO()
p.toString
d.fv(s,p)}if(r===8)for(l=m.gE()-1;l>=0;--l){k=0
for(;;){b=m.a
b=b==null?c:b.a
if(!(k<(b==null?0:b)))break
b=d.b
j=J.d(b.a,b.d++)
b=m.a
if(b!=null)b.aT(k,l,j);++k}}else if(b)for(l=m.gE()-1;l>=0;--l){k=0
for(;;){b=m.a
b=b==null?c:b.a
if(!(k<(b==null?0:b)))break
i=d.b.q()
h=(i&32768)!==0?0:255
b=m.a
if(b!=null)b.ap(k,l,i>>>7&248,i>>>2&248,(i&31)<<3,h);++k}}else for(l=m.gE()-1;l>=0;--l){k=0
for(;;){b=m.a
b=b==null?c:b.a
if(!(k<(b==null?0:b)))break
b=d.b
g=J.d(b.a,b.d++)
b=d.b
f=J.d(b.a,b.d++)
b=d.b
e=J.d(b.a,b.d++)
if(q){b=d.b
h=J.d(b.a,b.d++)}else h=255
b=m.a
if(b!=null)b.ap(k,l,e,f,g,h);++k}}return m}}
A.kQ.prototype={
$0(){return this.a.mu(this.b,this.c)},
$S:1}
A.kR.prototype={
$0(){return this.a.mx(this.b)},
$S:5}
A.kP.prototype={
$0(){return this.a.mv(this.b)},
$S:1}
A.kS.prototype={
bH(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
A.c7(a)
if(a.gL()!==B.e)a=a.aO(B.e)
s=a.a
s=s==null?b:s.gO()
r=s==null?b:s.b
if(r==null)r=a.ga_()
q=r===4||r===2
p=q?4:3
o=a.gJ()
n=a.gE()
m=A.a_(!0,18+o*n*p)
l=A.G(18,0,!1,t.p)
B.c.i(l,2,2)
B.c.i(l,12,o&255)
B.c.i(l,13,B.a.j(o,8)&255)
B.c.i(l,14,n&255)
B.c.i(l,15,B.a.j(n,8)&255)
B.c.i(l,16,q?32:24)
m.a5(l)
s=o*p
k=new Uint8Array(s)
if(!a.gag()){j=a.Z()
i=a.a.gau()
for(h=n-1;h>=0;--h){A.tD(j,h*i,r,k,p)
m.a5(k)}}else for(h=n-1,g=b;h>=0;--h){f=a.a
g=f==null?b:f.S(0,h,g)
if(g==null)g=new A.F()
for(e=0,d=0;e<o;++e,g.F()){c=d+1
f=B.b.h(g.gB())
if(!(d<s))return A.a(k,d)
k[d]=f
d=c+1
f=B.b.h(g.gA())
if(!(c<s))return A.a(k,c)
k[c]=f
c=d+1
f=B.b.h(g.gp())
if(!(d<s))return A.a(k,d)
k[d]=f
if(q){d=c+1
f=B.b.h(g.gv())
if(!(c<s))return A.a(k,c)
k[c]=f}else d=c}m.a5(k)}return J.D(B.d.gu(m.c),0,m.a)}}
A.aZ.prototype={
G(a){var s=this,r=s.a,q=$.n2().k(0,r)
if(q!=null)return q.a+": "+s.b.G(0)+" "+s.c
return"<"+r+">: "+s.b.G(0)+" "+s.c},
bh(){var s,r,q,p,o,n,m=this,l=m.e
if(l!=null)return l
l=m.f
s=m.d
l.d=s
r=m.c
q=m.b
p=q!==B.f
if(p){o=q.a
if(!(o<14))return A.a(B.n,o)
o=B.n[o]}else o=0
if(r*o>l.c-s)throw A.e(A.j("Invalid TIFF tag "+m.a+" count: "+r))
if(p){s=q.a
if(!(s<14))return A.a(B.n,s)
s=B.n[s]}else s=0
n=l.ad(r*s)
switch(q.a){case 1:return m.e=new A.bl(new Uint8Array(A.o(n.ad(r).Z())))
case 2:return m.e=new A.cO(r===0?"":n.aB(r-1))
case 7:return m.e=new A.bl(new Uint8Array(A.o(n.ad(r).Z())))
case 3:return m.e=A.oY(n,r)
case 4:return m.e=A.oT(n,r)
case 5:return m.e=A.oU(n,r)
case 11:return m.e=A.oZ(n,r)
case 12:return m.e=A.oS(n,r)
case 6:return m.e=new A.bz(new Int8Array(A.o(n.cG(0,r))))
case 8:return m.e=A.oX(n,r)
case 9:return m.e=A.oV(n,r)
case 10:return m.e=A.oW(n,r)
case 13:case 0:return null}}}
A.kY.prototype={
mY(a,b,c,d){var s,r,q,p=this
p.r=b
p.x=p.w=0
s=B.a.V(p.a+7,8)
for(r=0,q=0;q<d;++q){p.e2(a,r,c)
r+=s}},
e2(a,b,c){var s,r,q,p,o,n,m,l,k=this
k.d=0
for(s=k.a,r=!0;c<s;){while(r){q=k.c7(10)
if(!(q<1024))return A.a(B.aw,q)
p=B.aw[q]
o=B.a.j(p,1)&15
if(o===12){q=(q<<2&12|k.bi(2))>>>0
if(!(q<16))return A.a(B.L,q)
p=B.L[q]
n=B.a.j(p,1)
c+=B.a.j(p,4)&4095
k.aX(4-(n&7))}else if(o===0)throw A.e(A.j("TIFFFaxDecoder0"))
else if(o===15)throw A.e(A.j("TIFFFaxDecoder1"))
else{c+=B.a.j(p,5)&2047
k.aX(10-o)
if((p&1)===0){B.c.i(k.f,k.d++,c)
r=!1}}}if(c===s){if(k.z===2)if(k.w!==0){s=k.x
s.toString
k.x=s+1
k.w=0}break}while(!r){q=k.bi(4)
if(!(q<16))return A.a(B.an,q)
p=B.an[q]
m=p>>>5&2047
l=!0
if(m===100){q=k.c7(9)
if(!(q<512))return A.a(B.ar,q)
p=B.ar[q]
o=B.a.j(p,1)&15
m=B.a.j(p,5)&2047
if(o===12){k.aX(5)
q=k.bi(4)
if(!(q<16))return A.a(B.L,q)
p=B.L[q]
n=B.a.j(p,1)
m=B.a.j(p,4)&4095
k.bn(a,b,c,m)
c+=m
k.aX(4-(n&7))}else if(o===15)throw A.e(A.j("TIFFFaxDecoder2"))
else{k.bn(a,b,c,m)
c+=m
k.aX(9-o)
if((p&1)===0){B.c.i(k.f,k.d++,c)
r=l}}}else{if(m===200){q=k.bi(2)
if(!(q<4))return A.a(B.am,q)
p=B.am[q]
m=p>>>5&2047
k.bn(a,b,c,m)
c+=m
k.aX(2-(p>>>1&15))
B.c.i(k.f,k.d++,c)}else{k.bn(a,b,c,m)
c+=m
k.aX(4-(p>>>1&15))
B.c.i(k.f,k.d++,c)}r=l}}if(c===s){if(k.z===2)if(k.w!==0){s=k.x
s.toString
k.x=s+1
k.w=0}break}}B.c.i(k.f,k.d++,c)},
mZ(a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1="TIFFFaxDecoder4"
a0.r=a3
a0.z=3
a0.x=a0.w=0
s=a0.a
r=B.a.V(s+7,8)
q=A.G(2,null,!1,t.w)
a0.at=a6&1
a0.as=a6>>>2&1
if(a0.h7()!==1)throw A.e(A.j("TIFFFaxDecoder3"))
a0.e2(a2,0,a4)
for(p=r,o=1;o<a5;++o){if(a0.h7()===0){n=a0.e
a0.e=a0.f
a0.f=n
a0.y=0
for(m=a4,l=-1,k=!0,j=0;m<s;){a0.fO(l,k,q)
i=q[0]
h=q[1]
g=a0.bi(7)
if(!(g<128))return A.a(B.au,g)
g=B.au[g]&255
f=g>>>3&15
e=g&7
if(f===0){h.toString
if(h<=l)throw A.e(A.j(a1))
if(!k)a0.bn(a2,p,m,h-m)
a0.aX(7-e)
m=h
l=m}else if(f===1){a0.aX(7-e)
d=j+1
c=d+1
if(k){m+=a0.dj()
B.c.i(a0.f,j,m)
b=a0.di()
a0.bn(a2,p,m,b)
m+=b
B.c.i(a0.f,d,m)}else{b=a0.di()
a0.bn(a2,p,m,b)
m+=b
B.c.i(a0.f,j,m)
m+=a0.dj()
B.c.i(a0.f,d,m)}j=c
l=m}else{if(f<=8){i.toString
a=i+(f-5)
d=j+1
B.c.i(a0.f,j,a)
k=!k
if(k)a0.bn(a2,p,m,a-m)
a0.aX(7-e)}else throw A.e(A.j(a1))
m=a
j=d
l=m}}B.c.i(a0.f,j,m)
a0.d=j+1}else a0.e2(a2,p,a4)
p+=r}},
n3(a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5="TIFFFaxDecoder5"
a4.r=a7
a4.z=4
a4.x=a4.w=0
s=a4.a
r=B.a.V(s+7,8)
q=A.G(2,null,!1,t.w)
p=a4.f
a4.d=0
a4.d=1
B.c.i(p,0,s)
B.c.i(p,a4.d++,s)
for(o=0,n=0;n<a9;++n){m=a4.e
a4.e=a4.f
a4.f=m
a4.y=0
for(l=a8,k=-1,j=!0,i=0;l<s;){a4.fO(k,j,q)
h=q[0]
g=q[1]
f=a4.bi(7)
if(!(f<128))return A.a(B.au,f)
f=B.au[f]&255
e=f>>>3&15
d=f&7
if(e===0){g.toString
if(g<=k)throw A.e(A.j(a5))
if(!j)a4.bn(a6,o,l,g-l)
a4.aX(7-d)
l=g
k=l}else if(e===1){a4.aX(7-d)
c=i+1
b=c+1
if(j){l+=a4.dj()
B.c.i(m,i,l)
a=a4.di()
a4.bn(a6,o,l,a)
l+=a
B.c.i(m,c,l)}else{a=a4.di()
a4.bn(a6,o,l,a)
l+=a
B.c.i(m,i,l)
l+=a4.dj()
B.c.i(m,c,l)}i=b
k=l}else if(e<=8){h.toString
a0=h+(e-5)
c=i+1
B.c.i(m,i,a0)
j=!j
if(j)a4.bn(a6,o,l,a0-l)
a4.aX(7-d)
l=a0
i=c
k=l}else if(e===11){if(a4.bi(3)!==7)throw A.e(A.j(a5))
for(a1=0,a2=!1;!a2;j=a3){while(a4.bi(1)!==1)++a1
if(a1>5){a1-=6
if(!j&&a1>0){c=i+1
B.c.i(m,i,l)
i=c}l+=a1
if(a1>0)j=!0
a3=a4.bi(1)===0
if(a3){if(!j){c=i+1
B.c.i(m,i,l)
i=c}}else if(j){c=i+1
B.c.i(m,i,l)
i=c}j=a3
a2=!0}a3=a1===5
if(a3){if(!j){c=i+1
B.c.i(m,i,l)
i=c}l+=a1}else{l+=a1
c=i+1
B.c.i(m,i,l)
a4.bn(a6,o,l,1);++l
i=c}}}else throw A.e(A.j("TIFFFaxDecoder5 "+e))}B.c.i(m,i,l)
a4.d=i+1
o+=r}},
dj(){var s,r,q,p,o,n,m=this
for(s=0,r=!0;r;){q=m.c7(10)
if(!(q<1024))return A.a(B.aw,q)
p=B.aw[q]
o=B.a.j(p,1)&15
if(o===12){q=(q<<2&12|m.bi(2))>>>0
if(!(q<16))return A.a(B.L,q)
p=B.L[q]
n=B.a.j(p,1)
s+=B.a.j(p,4)&4095
m.aX(4-(n&7))}else if(o===0)throw A.e(A.j("TIFFFaxDecoder0"))
else if(o===15)throw A.e(A.j("TIFFFaxDecoder1"))
else{s+=B.a.j(p,5)&2047
m.aX(10-o)
if((p&1)===0)r=!1}}return s},
di(){var s,r,q,p,o,n,m,l=this
for(s=0,r=!1;!r;){q=l.bi(4)
if(!(q<16))return A.a(B.an,q)
p=B.an[q]
o=p>>>5&2047
if(o===100){q=l.c7(9)
if(!(q<512))return A.a(B.ar,q)
p=B.ar[q]
n=B.a.j(p,1)&15
m=B.a.j(p,5)
if(n===12){l.aX(5)
q=l.bi(4)
if(!(q<16))return A.a(B.L,q)
p=B.L[q]
m=B.a.j(p,1)
s+=B.a.j(p,4)&4095
l.aX(4-(m&7))}else if(n===15)throw A.e(A.j("TIFFFaxDecoder2"))
else{s+=m&2047
l.aX(9-n)
if((p&1)===0)r=!0}}else{if(o===200){q=l.bi(2)
if(!(q<4))return A.a(B.am,q)
p=B.am[q]
s+=p>>>5&2047
l.aX(2-(p>>>1&15))}else{s+=o
l.aX(4-(p>>>1&15))}r=!0}}return s},
h7(){var s,r,q=this,p="TIFFFaxDecoder8",o=q.as
if(o===0){if(q.c7(12)!==1)throw A.e(A.j("TIFFFaxDecoder6"))}else if(o===1){o=q.w
o.toString
s=8-o
if(q.c7(s)!==0)throw A.e(A.j(p))
if(s<4)if(q.c7(8)!==0)throw A.e(A.j(p))
while(r=q.c7(8),r!==1)if(r!==0)throw A.e(A.j(p))}if(q.at===0)return 1
else return q.bi(1)},
fO(a,b,c){var s,r,q,p,o,n,m=this
t.dW.a(c)
s=m.e
r=m.d
q=m.y
p=q>0?q-1:0
p=b?(p&4294967294)>>>0:(p|1)>>>0
for(q=s.length,o=p;o<r;o+=2){if(!(o<q))return A.a(s,o)
n=s[o]
n.toString
a.toString
if(n>a){m.y=o
B.c.i(c,0,n)
break}}if(o>=r)m.y=r
n=o+1
if(n<r){if(!(n<q))return A.a(s,n)
B.c.i(c,1,s[n])}},
bn(a,b,c,d){var s,r,q,p,o=8*b,n=o+A.m(c),m=Math.min(n+d,o+this.a),l=B.a.j(n,3),k=n&7
if(k>0){s=B.a.X(1,7-k)
r=J.d(a.a,a.d+l)
for(;;){if(!(s>0&&n<m))break
r=(r|s)>>>0
s=s>>>1;++n}a.i(0,l,r)}l=B.a.j(n,3)
for(o=m-7;n<o;l=q){q=l+1
J.a1(a.a,a.d+l,255)
n+=8}while(n<m){l=B.a.j(n,3)
o=J.d(a.a,a.d+l)
p=B.a.X(1,7-(n&7))
J.a1(a.a,a.d+l,(o|p)>>>0);++n}},
c7(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.r
e===$&&A.c("data")
s=e.d
r=e.c-s-1
q=f.x
p=f.c
o=0
n=0
if(p===1){q.toString
m=J.d(e.a,s+q)
if(!(q===r)){e=q+1
s=f.r
p=s.a
s=s.d
if(e===r)o=J.d(p,s+e)
else{o=J.d(p,s+e)
e=f.r
n=J.d(e.a,e.d+(q+2))}}}else if(p===2){q.toString
m=B.a1[J.d(e.a,s+q)&255]
if(!(q===r)){e=q+1
s=f.r
p=s.a
s=s.d
if(e===r)o=B.a1[J.d(p,s+e)&255]
else{o=B.a1[J.d(p,s+e)&255]
e=f.r
n=B.a1[J.d(e.a,e.d+(q+2))&255]}}}else throw A.e(A.j("TIFFFaxDecoder7"))
e=f.w
e.toString
l=8-e
k=a-l
if(k>8){j=k-8
i=8}else{i=k
j=0}e=f.x
e.toString
e=f.x=e+1
if(!(l>=0&&l<9))return A.a(B.Z,l)
h=B.a.X(m&B.Z[l],k)
if(!(i>=0))return A.a(B.a_,i)
g=B.a.a3(o&B.a_[i],8-i)
if(j!==0){g=B.a.X(g,j)
if(!(j<9))return A.a(B.a_,j)
g|=B.a.a3(n&B.a_[j],8-j)
f.x=e+1
f.w=j}else if(i===8){f.w=0
f.x=e+1}else f.w=i
return(h|g)>>>0},
bi(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.r
h===$&&A.c("data")
s=h.d
r=h.c-s-1
q=i.x
p=i.c
o=0
if(p===1){q.toString
n=J.d(h.a,s+q)
if(!(q===r)){h=i.r
o=J.d(h.a,h.d+(q+1))}}else if(p===2){q.toString
n=B.a1[J.d(h.a,s+q)&255]
if(!(q===r)){h=i.r
o=B.a1[J.d(h.a,h.d+(q+1))&255]}}else throw A.e(A.j("TIFFFaxDecoder7"))
h=i.w
h.toString
m=8-h
l=a-m
k=m-a
if(k>=0){if(!(m>=0&&m<9))return A.a(B.Z,m)
j=B.a.a3(n&B.Z[m],k)
h+=a
i.w=h
if(h===8){i.w=0
h=i.x
h.toString
i.x=h+1}}else{if(!(m>=0&&m<9))return A.a(B.Z,m)
j=B.a.X(n&B.Z[m],-k)
if(!(l>=0&&l<9))return A.a(B.a_,l)
j=(j|B.a.a3(o&B.a_[l],8-l))>>>0
h=i.x
h.toString
i.x=h+1
i.w=l}return j},
aX(a){var s,r=this,q=r.w
q.toString
s=q-a
if(s<0){q=r.x
q.toString
r.x=q-1
r.w=8+s}else r.w=s}}
A.fo.prototype={
jn(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=null,a1=A.u(a3,a0,0),a2=a3.q()
a.p4=a2*12
for(s=a.a,r=0;r<a2;++r){q=a3.q()
p=a3.q()
o=a3.l()
if(p>13){a3.d+=4
continue}n=B.bY[p]
if(o*B.n[p]>4)m=a3.l()
else{m=a3.d
a3.d=m+4}s.i(0,q,new A.aZ(q,n,o,m,a1))}for(l=new A.ah(s,s.r,s.e,A.n(s).m("ah<2>"));l.F();){k=l.d
q=k.a
if(q===256){k=k.bh()
k=k==null?a0:k.h(0)
a.b=k==null?0:k}else if(q===257){k=k.bh()
k=k==null?a0:k.h(0)
a.c=k==null?0:k}else if(q===262){j=k.bh()
i=j==null?a0:j.h(0)
if(i==null)i=17
if(i<17){if(!(i>=0))return A.a(B.bT,i)
a.d=B.bT[i]}else a.d=B.b2}else if(q===259){k=k.bh()
k=k==null?a0:k.h(0)
a.e=k==null?0:k}else if(q===258){k=k.bh()
k=k==null?a0:k.h(0)
a.f=k==null?0:k}else if(q===277){k=k.bh()
k=k==null?a0:k.h(0)
a.r=k==null?0:k}else if(q===317){k=k.bh()
k=k==null?a0:k.h(0)
a.Q=k==null?0:k}else if(q===339){k=k.bh()
j=k==null?a0:k.h(0)
if(j==null)j=0
if(!(j>=0&&j<4))return A.a(B.bX,j)
a.x=B.bX[j]}else if(q===320){j=k.bh()
if(j!=null){k=J.r5(B.d.gu(j.bq()))
a.ok=k
a.p1=0
k=k.length/3|0
a.p2=k
a.p3=k*2}}}l=a.ok
k=l!=null
if(k&&a.d===B.b3)a.r=1
if(a.b===0||a.c===0)return
if(k&&a.f<=8){h=l.length
for(k=l.$flags|0,r=0;r<h;++r){g=l[r]
k&2&&A.b(l)
l[r]=g>>>8}}if(a.d===B.a4)a.z=!0
a.w=a.r
if(s.af(324)){a.cx=!0
a.cy=a.bS(322)
a.db=a.bS(323)
a.dx=a.dz(324)
a.dy=a.dz(325)}else{a.cx=!1
a.cy=a.cS(322,a.b)
if(!s.af(278))l=a.db=a.cS(323,a.c)
else{f=a.bS(278)
if(f===-1){l=a.c
a.db=l}else{a.db=f
l=f}}k=a.c
if(l>k)a.db=k
a.dx=a.dz(273)
a.dy=a.dz(279)}l=a.b
k=a.cy
a.fr=B.a.U(l+k-1,k)
k=a.c
l=a.db
a.fx=B.a.U(k+l-1,l)
a.go=a.cS(266,1)
a.id=a.bS(292)
a.k1=a.bS(293)
a.bS(338)
a.k3=a.cS(284,1)
switch(a.d.a){case 0:case 1:s=a.f
if(s===1&&a.r===1)a.y=B.cM
else if(s===4&&a.r===1)a.y=B.m1
else if(a.gcO()||B.a.a7(s,8)===0){s=a.r
if(s===1)a.y=B.m2
else if(s===2)a.y=B.m3
else a.y=B.ac}break
case 2:if(a.gcO()||B.a.a7(a.f,8)===0){s=a.r
if(s===3)a.y=B.cN
else if(s===4)a.y=B.m5
else a.y=B.ac}break
case 3:s=!1
if(a.r===1)if(a.ok!=null)if(!a.gcO()){s=a.f
s=s===8||s===16}else s=!0
if(s)a.y=B.m4
break
case 4:if(a.f===1&&a.r===1)a.y=B.cM
break
case 6:a.at=a.as=2
l=s.k(0,530)
e=l==null?a0:l.bh()
if(e!=null&&e.gn(e)>=2){a.as=e.h(0)
a.at=e.am(0,1)}l=s.k(0,532)
d=l==null?a0:l.bh()
if(d!=null&&d.gn(d)>=6)for(l=a.ax,r=0;r<6;++r)B.c.i(l,r,d.cF(0,r))
s=s.k(0,529)
c=s==null?a0:s.bh()
if(c!=null&&c.gn(c)>=3)for(s=a.ay,r=0;r<3;++r)B.c.i(s,r,c.cF(0,r))
s=a.e
if((s===7||s===6)&&a.f===8&&a.r===3)a.y=B.cN
else{s=a.as
if(s===1||s===2||s===4){l=a.at
b=l===1||l===2||l===4}else b=!1
if(a.f===8&&a.r===3&&b)a.y=B.cO
else if(s*a.at===1)a.y=B.ac}break
case 5:if(B.a.a7(a.f,8)===0)a.y=B.ac
s=a.r
if(s===4)a.w=3
else if(s===5)a.w=4
break
default:if(B.a.a7(a.f,8)===0)a.y=B.ac
break}},
gcO(){var s=this.f
return s===1||s===2||s===4},
cC(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=null,a4=a2.r
if(a4<1||a2.f<1)throw A.e(A.j("Invalid TIFF with "+a4+" samples of "+a2.f+" bits"))
a4=a2.x
s=a4===B.a3
r=a4===B.i
a4=a2.f
if(a4===1)q=B.A
else if(a4===2)q=B.B
else{if(a4===4)a4=B.w
else if(s&&a4===16)a4=B.G
else if(s&&a4===32)a4=B.I
else if(s&&a4===64)a4=B.P
else if(r&&a4===8)a4=B.T
else if(r&&a4===16)a4=B.U
else if(r&&a4===32)a4=B.V
else if(a4===16)a4=B.m
else a4=a4===32?B.Q:B.e
q=a4}p=a2.ok!=null&&a2.d===B.b3
o=p?3:a2.w
a4=a2.b
n=a2.c
m=A.R(a3,a3,q,0,B.j,n,a3,0,o,a3,a2.gcO()?B.e:q,a4,p)
if(p){a4=m.a
a4=a4==null?a3:a4.gO()
a4.toString
l=a2.ok
n=l.length
k=Math.min(n/3|0,a4.a)
j=a2.p1
j===$&&A.c("colorMapRed")
i=a2.p2
i===$&&A.c("colorMapGreen")
h=a2.p3
h===$&&A.c("colorMapBlue")
for(g=h,f=i,e=j,d=0;d<k;++d,++e,++f,++g){if(g>=n)break
if(!(e<n))return A.a(l,e)
j=l[e]
if(!(f<n))return A.a(l,f)
a4.bb(d,j,l[f],l[g])}}if(a2.e===6){c=a2.lp(a5)
if(c!=null){b=A.p5(!1,a2.b*a2.c).cC(c)
if(b!=null)a2.fZ(b,m,0,0,Math.min(a2.b,b.gJ()),Math.min(a2.c,b.gE()))
return m}}if(a2.k3===2&&a2.e===7){a2.ko(a5,m)
return m}a=0
a0=0
for(;;){a4=a2.fx
a4===$&&A.c("tilesY")
if(!(a<a4))break
a1=0
for(;;){a4=a2.fr
a4===$&&A.c("tilesX")
if(!(a1<a4))break
a2.kv(a5,m,a1,a);++a1;++a0}++a}return m},
lp(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=null,a1=a.bS(513),a2=a.bS(514),a3=a.dx,a4=a.dy,a5=a7.a,a6=!0
if(!a.cx)if(a1>0)if(a2>=4)if(a1+a2<=J.an(a5))if(a3!=null)if(a4!=null){a6=a3.length
a6=a6===0||a4.length<a6}if(a6)return a0
s=a1+a2
a6=J.b1(a5)
if(a6.k(a5,a1)!==255||a6.k(a5,a1+1)!==216)return a0
r=a1+2
q=1
p=1
o=!1
for(;;){if(!(r+4<=s&&a6.k(a5,r)===255))break
n=a6.k(a5,r+1)
if(n===217)break
if(n===218)return new Uint8Array(A.o(a6.bP(a5,a1,s)))
m=r+2
l=(a6.k(a5,m)<<8|a6.k(a5,r+3))>>>0
if(l<2||m+l>s)return a0
if(n===221)o=!0
else if(n>=192&&n<=194&&l>=8){k=a6.k(a5,r+9)
for(m+=l,j=r+10,i=0;i<k;++i){h=j+i*3
if(h+2>=m)break
g=h+1
q=Math.max(q,B.a.j(a6.k(a5,g),4))
p=Math.max(p,a6.k(a5,g)&15)}}r+=2+l}f=a3.length
for(i=0;i<f;++i){if(!(i<a3.length))return A.a(a3,i)
m=a3[i]
if(!(i<a4.length))return A.a(a4,i)
if(m+a4[i]<=a6.gn(a5)){if(!(i<a4.length))return A.a(a4,i)
m=a4[i]<2}else m=!0
if(m)return a0}if(0>=a3.length)return A.a(a3,0)
if(a6.k(a5,a3[0])===255){if(0>=a3.length)return A.a(a3,0)
m=a6.k(a5,a3[0]+1)!==218}else m=!0
if(m)return a0
if(f>1&&!o){e=8*q
d=8*p
m=a.db
if(B.a.a7(m,d)!==0)return a0
c=B.a.U(a.b+e-1,e)*B.a.U(m,d)
if(c===0||c>65535)return a0}else c=0
b=new A.iz(A.k([],t.h))
b.C(0,a6.bP(a5,a1,r))
m=c!==0
if(m)b.C(0,A.k([255,221,0,4,B.a.j(c,8),c&255],t.t))
for(j=t.t,i=0;i<f;++i){if(i>0&&m)b.C(0,A.k([255,208+(i-1&7)],j))
if(!(i<a3.length))return A.a(a3,i)
g=a3[i]
if(!(i<a4.length))return A.a(a4,i)
b.C(0,a6.bP(a5,g,g+a4[i]))}b.C(0,A.k([255,217],j))
return b.ix()},
gnQ(){var s=this.a
return new A.eQ(s,A.n(s).m("eQ<2>")).eD(0,0,new A.l1(),t.p)},
gnI(){return new A.aW(A.k(["TileOffsets","TileByteCounts","StripOffsets","StripByteCounts"],t.s),t.dw.a(new A.l_(this)),t.dd).eD(0,0,new A.l0(),t.p)},
mV(a){var s,r,q,p,o,n,m=this,l=m.dy
if(l==null||m.e===1)return 0
s=m.e
if(s===7){r=m.a.k(0,347)
if(r!=null){s=r.c
q=r.b
if(q!==B.f){q=q.a
if(!(q<14))return A.a(B.n,q)
q=B.n[q]}else q=0
p=Math.max(s*q-m.cy*m.db,0)*Math.max(l.length,1)}else p=0}else p=s===6?B.a.H(m.bS(514),0,a):0
for(s=l.length,o=0;o<l.length;l.length===s||(0,A.I)(l),++o){n=l[o]
if(n<=0){q=m.e
q=q===2||q===3||q===4}else q=!1
p+=q?a:B.a.H(n,0,a)}return p},
gfY(){var s=this.e
return s===2||s===3||s===4},
kv(b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=!1
if(a8.gcO())if(a8.y!==B.cP)b0=a8.r===1||a8.k3===1
if(b0){a8.kn(b1,b2,b3,b4)
return}if(a8.y===B.cO){a8.kw(b1,b2,b3,b4)
return}b0=a8.fr
b0===$&&A.c("tilesX")
p=b4*b0+b3
b0=a8.dx
if(!(p>=0&&p<b0.length))return A.a(b0,p)
b1.d=b0[p]
b0=a8.cy
o=b3*b0
n=b4*a8.db
m=a8.dy
if(!(p<m.length))return A.a(m,p)
s=m[p]
l=a8.es(n)
m=a8.f
k=B.a.j(m+7,3)
j=b0*l*a8.r*k
r=null
if(m===8||m===16||m===32||m===64){b0=a8.e
if(b0===1)r=b1
else if(b0===5){r=A.w(new Uint8Array(j),b1.e,a9,0)
q=A.nl()
try{q.eB(A.u(b1,s,0),r.a)}catch(i){}a8.hu(r)}else if(b0===32773){r=A.w(new Uint8Array(j),b1.e,a9,0)
a8.e3(A.u(b1,s,0),j,r.a)}else if(b0===32946||b0===8){r=A.w(A.fZ(b1.iC(0,0,s),j),b1.e,a9,0)
a8.hu(r)}else if(b0===6||b0===7){h=a8.fB(b1,s)
if(h!=null)a8.fZ(h,b2,o,n,a8.cy,a8.db)
return}else throw A.e(A.j("Unsupported Compression Type: "+b0))
g=A.k([0,0,0],t.t)
f=r.d
e=a8.cy*a8.r*k
d=n
c=0
for(;;){if(!(c<a8.db&&d<a8.c))break
r.d=f+c*e
for(b=o,a=0;a<a8.cy;++a,++b){b0=r
if(b0.d>=b0.c||b>=a8.b||d>=a8.c)break
b0=a8.r
if(b0===1){b0=a8.x
if(b0===B.a3){b0=a8.f
if(b0===32){b0=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.ct()
if(0>=b0.length)return A.a(b0,0)
a0=b0[0]}else if(b0===64)a0=r.dM()
else if(b0===16){b0=r.q()
m=$.Q
m=m!=null?m:A.S()
if(!(b0<m.length))return A.a(m,b0)
a0=m[b0]}else a0=0
if(b<a8.b&&d<a8.c){b0=b2.a
if(b0!=null)b0.aT(b,d,a0)}}else{m=a8.f
if(m===8)if(b0===B.i){b0=r
b0=J.d(b0.a,b0.d++)
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aL()
if(0>=b0.length)return A.a(b0,0)
a0=b0[0]}else{b0=r
a0=J.d(b0.a,b0.d++)}else if(m===16)if(b0===B.i){b0=r.q()
m=$.aw()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aK()
if(0>=b0.length)return A.a(b0,0)
a0=b0[0]}else a0=r.q()
else if(m===32)if(b0===B.i){b0=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.ad()
if(0>=b0.length)return A.a(b0,0)
a0=b0[0]}else a0=r.l()
else a0=0
if(a8.d===B.a4){b0=b2.a
a1=b0==null?a9:b0.gD()
a0=(a1==null?0:a1)-a0}if(b<a8.b&&d<a8.c){b0=b2.a
if(b0!=null)b0.aT(b,d,a0)}}}else if(b0===2){b0=a8.f
if(b0===8){if(a8.x===B.i){b0=r
b0=J.d(b0.a,b0.d++)
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aL()
if(0>=b0.length)return A.a(b0,0)
a2=b0[0]}else{b0=r
a2=J.d(b0.a,b0.d++)}if(a8.x===B.i){b0=r
b0=J.d(b0.a,b0.d++)
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aL()
if(0>=b0.length)return A.a(b0,0)
a3=b0[0]}else{b0=r
a3=J.d(b0.a,b0.d++)}}else if(b0===16){if(a8.x===B.i){b0=r.q()
m=$.aw()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aK()
if(0>=b0.length)return A.a(b0,0)
a2=b0[0]}else a2=r.q()
if(a8.x===B.i){b0=r.q()
m=$.aw()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aK()
if(0>=b0.length)return A.a(b0,0)
a3=b0[0]}else a3=r.q()}else if(b0===32){if(a8.x===B.i){b0=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.ad()
if(0>=b0.length)return A.a(b0,0)
a2=b0[0]}else a2=r.l()
if(a8.x===B.i){b0=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.ad()
if(0>=b0.length)return A.a(b0,0)
a3=b0[0]}else a3=r.l()}else{a2=0
a3=0}if(b<a8.b&&d<a8.c){b0=b2.a
if(b0!=null)b0.ap(b,d,a2,0,0,a3)}}else if(b0===3){b0=a8.x
if(b0===B.a3){b0=a8.f
if(b0===32){b0=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.ct()
if(0>=b0.length)return A.a(b0,0)
a4=b0[0]
m[0]=r.l()
a5=b0[0]
m[0]=r.l()
a6=b0[0]}else{a5=0
a6=0
if(b0===64)a4=r.dM()
else if(b0===16){b0=r.q()
m=$.Q
m=m!=null?m:A.S()
if(!(b0<m.length))return A.a(m,b0)
a4=m[b0]
b0=r.q()
m=$.Q
m=m!=null?m:A.S()
if(!(b0<m.length))return A.a(m,b0)
a5=m[b0]
b0=r.q()
m=$.Q
m=m!=null?m:A.S()
if(!(b0<m.length))return A.a(m,b0)
a6=m[b0]}else a4=0}if(b<a8.b&&d<a8.c){b0=b2.a
if(b0!=null)b0.aV(b,d,a4,a5,a6)}}else{m=a8.f
if(m===8){if(b0===B.i){b0=r
b0=J.d(b0.a,b0.d++)
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aL()
if(0>=b0.length)return A.a(b0,0)
a4=b0[0]}else{b0=r
a4=J.d(b0.a,b0.d++)}if(a8.x===B.i){b0=r
b0=J.d(b0.a,b0.d++)
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aL()
if(0>=b0.length)return A.a(b0,0)
a5=b0[0]}else{b0=r
a5=J.d(b0.a,b0.d++)}if(a8.x===B.i){b0=r
b0=J.d(b0.a,b0.d++)
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aL()
if(0>=b0.length)return A.a(b0,0)
a6=b0[0]}else{b0=r
a6=J.d(b0.a,b0.d++)}}else if(m===16){if(b0===B.i){b0=r.q()
m=$.aw()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aK()
if(0>=b0.length)return A.a(b0,0)
a4=b0[0]}else a4=r.q()
if(a8.x===B.i){b0=r.q()
m=$.aw()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aK()
if(0>=b0.length)return A.a(b0,0)
a5=b0[0]}else a5=r.q()
if(a8.x===B.i){b0=r.q()
m=$.aw()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aK()
if(0>=b0.length)return A.a(b0,0)
a6=b0[0]}else a6=r.q()}else if(m===32){if(b0===B.i){b0=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.ad()
if(0>=b0.length)return A.a(b0,0)
a4=b0[0]}else a4=r.l()
if(a8.x===B.i){b0=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.ad()
if(0>=b0.length)return A.a(b0,0)
a5=b0[0]}else a5=r.l()
if(a8.x===B.i){b0=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.ad()
if(0>=b0.length)return A.a(b0,0)
a6=b0[0]}else a6=r.l()}else{a4=0
a5=0
a6=0}if(b<a8.b&&d<a8.c){b0=b2.a
if(b0!=null)b0.aV(b,d,a4,a5,a6)}}}else if(b0>=4)if(a8.x===B.a3){b0=a8.f
if(b0===32){b0=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.ct()
if(0>=b0.length)return A.a(b0,0)
a4=b0[0]
m[0]=r.l()
a5=b0[0]
m[0]=r.l()
a6=b0[0]
m[0]=r.l()
a7=b0[0]}else{a5=0
a6=0
a7=0
if(b0===64)a4=r.dM()
else if(b0===16){b0=r.q()
m=$.Q
m=m!=null?m:A.S()
if(!(b0<m.length))return A.a(m,b0)
a4=m[b0]
b0=r.q()
m=$.Q
m=m!=null?m:A.S()
if(!(b0<m.length))return A.a(m,b0)
a5=m[b0]
b0=r.q()
m=$.Q
m=m!=null?m:A.S()
if(!(b0<m.length))return A.a(m,b0)
a6=m[b0]
b0=r.q()
m=$.Q
m=m!=null?m:A.S()
if(!(b0<m.length))return A.a(m,b0)
a7=m[b0]}else a4=0}if(b<a8.b&&d<a8.c){b0=b2.a
if(b0!=null)b0.ap(b,d,a4,a5,a6,a7)}}else{b0=b2.a
a3=b0==null?a9:b0.gD()
if(a3==null)a3=0
b0=a8.f
if(b0===8){if(a8.x===B.i){b0=r
b0=J.d(b0.a,b0.d++)
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aL()
if(0>=b0.length)return A.a(b0,0)
a4=b0[0]}else{b0=r
a4=J.d(b0.a,b0.d++)}if(a8.x===B.i){b0=r
b0=J.d(b0.a,b0.d++)
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aL()
if(0>=b0.length)return A.a(b0,0)
a5=b0[0]}else{b0=r
a5=J.d(b0.a,b0.d++)}if(a8.x===B.i){b0=r
b0=J.d(b0.a,b0.d++)
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aL()
if(0>=b0.length)return A.a(b0,0)
a6=b0[0]}else{b0=r
a6=J.d(b0.a,b0.d++)}if(a8.x===B.i){b0=r
b0=J.d(b0.a,b0.d++)
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aL()
if(0>=b0.length)return A.a(b0,0)
a7=b0[0]}else{b0=r
a7=J.d(b0.a,b0.d++)}if(a8.r===5)if(a8.x===B.i){b0=r
b0=J.d(b0.a,b0.d++)
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aL()
if(0>=b0.length)return A.a(b0,0)
a3=b0[0]}else{b0=r
a3=J.d(b0.a,b0.d++)}}else if(b0===16){if(a8.x===B.i){b0=r.q()
m=$.aw()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aK()
if(0>=b0.length)return A.a(b0,0)
a4=b0[0]}else a4=r.q()
if(a8.x===B.i){b0=r.q()
m=$.aw()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aK()
if(0>=b0.length)return A.a(b0,0)
a5=b0[0]}else a5=r.q()
if(a8.x===B.i){b0=r.q()
m=$.aw()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aK()
if(0>=b0.length)return A.a(b0,0)
a6=b0[0]}else a6=r.q()
if(a8.x===B.i){b0=r.q()
m=$.aw()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aK()
if(0>=b0.length)return A.a(b0,0)
a7=b0[0]}else a7=r.q()
if(a8.r===5)if(a8.x===B.i){b0=r.q()
m=$.aw()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.aK()
if(0>=b0.length)return A.a(b0,0)
a3=b0[0]}else a3=r.q()}else if(b0===32){if(a8.x===B.i){b0=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.ad()
if(0>=b0.length)return A.a(b0,0)
a4=b0[0]}else a4=r.l()
if(a8.x===B.i){b0=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.ad()
if(0>=b0.length)return A.a(b0,0)
a5=b0[0]}else a5=r.l()
if(a8.x===B.i){b0=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.ad()
if(0>=b0.length)return A.a(b0,0)
a6=b0[0]}else a6=r.l()
if(a8.x===B.i){b0=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.ad()
if(0>=b0.length)return A.a(b0,0)
a7=b0[0]}else a7=r.l()
if(a8.r===5)if(a8.x===B.i){b0=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b0
b0=$.ad()
if(0>=b0.length)return A.a(b0,0)
a3=b0[0]}else a3=r.l()}else{a4=0
a5=0
a6=0
a7=0}if(a8.d===B.b4){A.o0(a4,a5,a6,a7,g)
a4=g[0]
a5=g[1]
a6=g[2]
a7=a3}if(b<a8.b&&d<a8.c){b0=b2.a
if(b0!=null)b0.ap(b,d,a4,a5,a6,a7)}}}++c;++d}}else throw A.e(A.j("Unsupported bitsPerSample: "+m))},
fZ(a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=Math.min(a4,Math.min(a0.gJ(),a1.gJ()-a2)),a=Math.min(a5,Math.min(a0.gE(),a1.gE()-a3))
if(b<=0||a<=0)return
s=this.d===B.a4
r=B.a.h(a1.gD())
q=a1.ga_()
p=a0.aS(0,0)
for(o=q===3,n=q===2,m=q===1,l=q>=3,k=0;k<a;++k)for(j=k+a3,i=0;i<b;++i){h=a0.a
if(h!=null)h.S(i,k,p)
g=p.gp()
f=p.gA()
e=p.gB()
if(s){g=r-g
if(l){f=r-f
e=r-e}}if(m){h=a1.a
if(h!=null)h.aT(i+a2,j,g)}else if(n){h=p.gv()
d=a1.a
if(d!=null)d.ap(i+a2,j,g,0,0,h)}else{h=i+a2
if(o){d=a1.a
if(d!=null)d.aV(h,j,g,f,e)}else{d=p.gv()
c=a1.a
if(c!=null)c.ap(h,j,g,f,e,d)}}}},
ll(){var s,r=this,q=null
if(r.e!==7)return q
if(r.k3===2)return B.aP
switch(r.d.a){case 0:case 1:s=r.r
if(s===1)s=B.aP
else s=s===2?B.aQ:q
return s
case 2:s=r.r
if(s===3)s=B.aj
else s=s===4?B.bu:q
return s
case 6:return r.r===3?B.ak:q
case 5:return r.r===4?B.aR:q
default:return q}},
fB(a,b){var s=this,r={},q=a.cG(0,b)
r.a=q
if(s.e===7)r.a=s.lm(q)
return A.O(new A.kZ(r,s,s.e!==6,s.ll()),t.H)},
ko(g0,g1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7=this,f8=f7.dx,f9=f7.dy
if(f8==null||f9==null)throw A.e(A.j("Missing planar JPEG tile offsets"))
s=f7.fr
s===$&&A.c("tilesX")
r=f7.fx
r===$&&A.c("tilesY")
q=s*r
s=f7.d
p=s===B.b4&&f7.r===4
o=s===B.cS&&f7.r===3&&g1.gL()===B.e&&g1.ga_()===3
r=!p
n=!1
if(r)if(g1.gL()===B.e){if(g1.ga_()===f7.r)m=s===B.cR||s===B.cQ||s===B.a4
else m=n
n=m}if(r&&!o&&!n)throw A.e(A.j("Unsupported planar JPEG: photometric "+s.b+", "+f7.r+" samples"))
if(o){s=f7.as
s===$&&A.c("chromaSubH")
l=s}else l=1
if(o){s=f7.at
s===$&&A.c("chromaSubV")
k=s}else k=1
if(l===1||l===2||l===4)s=!(k===1||k===2||k===4)
else s=!0
if(s)throw A.e(A.j("Invalid YCbCrSubSampling: "+l+" x "+k))
j=A.k([],t.h)
if(n){s=g1.a
i=J.L(s.gu(s))}else i=null
h=n?g1.ga_():1
g=f7.d===B.a4
for(s=!n,r=i==null,f=0;f<f7.r;++f){m=f>0
e=m?l:1
d=m?k:1
c=B.a.U(f7.b+e-1,e)
b=B.a.U(f7.c+d-1,d)
a=B.a.U(f7.cy+e-1,e)
a0=B.a.U(f7.db+d-1,d)
if(r)a1=new Uint8Array(c*b)
else a1=i
if(s)B.c.C(j,a1)
a2=n?g1.a.gau():c
a3=n?f:0
for(m=f*q,a4=f===0,a5=0,a6=0;a5<f7.fx;++a5)for(a7=0;a7<f7.fr;++a7,++a6){a8=m+a6
a9=f8.length
if(a8>=a9||a8>=f9.length)throw A.e(A.j("Invalid planar JPEG tile: "+a8))
if(!(a8>=0&&a8<a9))return A.a(f8,a8)
b0=f8[a8]
if(!(a8<f9.length))return A.a(f9,a8)
b1=f9[a8]
g0.d=b0
b2=f7.fB(g0,b1)
if(b2==null)continue
b3=B.a.U(a7*f7.cy,e)
b4=B.a.U(a5*f7.db,d)
a9=b2.a
b5=a9==null
b6=b5?null:a9.a
if(b6==null)b6=0
b7=Math.min(b6,Math.min(a,c-b3))
b5=b5?null:a9.b
if(b5==null)b5=0
b8=Math.min(b5,Math.min(a0,b-b4))
b9=J.L(a9.gu(a9))
c0=b2.a.gau()
c1=b2.ga_()
c2=g&&a4
for(a9=a1.$flags|0,b5=b9.length,b6=b3*h,c3=0;c3<b8;++c3){c4=c3*c0
c5=(b4+c3)*a2+b6+a3
for(c6=0;c6<b7;++c6,c4+=c1){if(!(c4>=0&&c4<b5))return A.a(b9,c4)
c7=b9[c4]
if(c2)c7=255-c7
a9&2&&A.b(a1)
if(!(c5>=0&&c5<a1.length))return A.a(a1,c5)
a1[c5]=c7
c5+=h}}}}if(p){s=j.length
if(0>=s)return A.a(j,0)
c8=j[0]
if(1>=s)return A.a(j,1)
c9=j[1]
if(2>=s)return A.a(j,2)
c3=j[2]
if(3>=s)return A.a(j,3)
d0=j[3]
d1=A.k([0,0,0],t.t)
for(s=c8.length,r=c9.length,m=c3.length,a9=d0.length,d2=0;d2<f7.c;++d2){c5=d2*f7.b
for(d3=0;d3<f7.b;++d3,++c5){if(!(c5>=0&&c5<s))return A.a(c8,c5)
b5=c8[c5]
if(!(c5<r))return A.a(c9,c5)
b6=c9[c5]
if(!(c5<m))return A.a(c3,c5)
d4=c3[c5]
if(!(c5<a9))return A.a(d0,c5)
A.o0(b5,b6,d4,d0[c5],d1)
d4=d1[0]
b6=d1[1]
b5=d1[2]
d5=g1.a
if(d5!=null)d5.aV(d3,d2,d4,b6,b5)}}}else if(o){s=j.length
if(0>=s)return A.a(j,0)
d6=j[0]
if(1>=s)return A.a(j,1)
d7=j[1]
if(2>=s)return A.a(j,2)
d8=j[2]
d9=B.a.U(f7.b+l-1,l)
e0=A.pK(f7.ax,f7.ay)
s=g1.a
e1=J.L(s.gu(s))
e2=g1.a.gau()
for(s=d7.length,r=e0.b,m=e0.e,a9=d8.length,b5=e0.c,b6=e0.f,d4=d6.length,d5=e0.a,e3=e0.d,e4=e0.r,e5=e0.x,e6=e0.y,e7=e0.w,d2=0;d2<f7.c;++d2){e8=B.a.U(d2,k)*d9
e9=d2*f7.b
c5=d2*e2
for(d3=0;d3<f7.b;++d3,++e9,c5+=3){f0=e8+B.a.U(d3,l)
if(!(f0>=0&&f0<s))return A.a(d7,f0)
f1=(d7[f0]-r)*m
if(!(f0<a9))return A.a(d8,f0)
f2=(d8[f0]-b5)*b6
if(!(e9>=0&&e9<d4))return A.a(d6,e9)
f3=(d6[e9]-d5)*e3
f4=B.a.H(B.b.a4(f3+e4*f2),0,255)
e1.$flags&2&&A.b(e1)
f5=e1.length
if(!(c5>=0&&c5<f5))return A.a(e1,c5)
e1[c5]=f4
f4=c5+1
f6=B.a.H(B.b.a4(f3-e5*f1-e6*f2),0,255)
e1.$flags&2&&A.b(e1)
if(!(f4<f5))return A.a(e1,f4)
e1[f4]=f6
f6=c5+2
f4=B.a.H(B.b.a4(f3+e7*f1),0,255)
e1.$flags&2&&A.b(e1)
if(!(f6<f5))return A.a(e1,f6)
e1[f6]=f4}}}},
lm(a){var s,r,q,p,o,n,m,l,k,j,i=this
if(!i.CW){i.CW=!0
s=i.a.k(0,347)
if(s!=null){r=s.bh()
q=r==null?null:r.bq()
if(q!=null)i.ch=A.tE(q)}}p=i.ch
if(p==null)return a
r=a.length
o=r>=2
n=o&&a[0]===255&&a[1]===216?2:0
m=o&&a[r-2]===255&&a[r-1]===217
o=2+p.length
r=o+(r-n)
l=r+(m?0:2)
k=new Uint8Array(l)
if(0>=l)return A.a(k,0)
k[0]=255
if(1>=l)return A.a(k,1)
k[1]=216
B.d.aq(k,2,o,p)
B.d.av(k,o,r,a,n)
if(!m){j=r+1
if(!(r<l))return A.a(k,r)
k[r]=255
if(!(j<l))return A.a(k,j)
k[j]=217}return k},
hu(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.Q
if(a3!==2&&a3!==3)return
s=a4.a
r=B.a.j(a2.f,3)
q=a2.cy
p=a2.r
o=q*p
n=o*r
m=a3===3
l=m?1:r
k=p*l
a3=a4.e
j=a3?l-1:0
i=a3?-1:1
if(m)h=new Uint8Array(n)
else h=null
for(a3=J.a7(s),q=r-1,g=0;f=g+n,f<=a3.gn(s);g=f){for(e=g+k;e<f;e+=l)for(d=e+j,c=0,b=0;b<l;++b,d+=i){c+=a3.k(s,d)+a3.k(s,d-k)
a3.i(s,d,c&255)
c=B.a.j(c,8)}if(h!=null){B.d.av(h,0,n,s,g)
for(p=h.length,b=0;b<r;++b){a=a4.e?b:q-b
for(a0=b*o,e=0;e<o;++e){a1=a0+e
if(!(a1>=0&&a1<p))return A.a(h,a1)
a3.i(s,g+e*r+a,h[a1])}}}}},
kn(b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=a7.fr
a9===$&&A.c("tilesX")
p=b3*a9+b2
a9=a7.dx
if(!(p>=0&&p<a9.length))return A.a(a9,p)
b0.d=a9[p]
a9=a7.cy
o=b2*a9
n=b3*a7.db
m=a7.dy
if(!(p<m.length))return A.a(m,p)
s=m[p]
l=a7.es(n)
m=a7.r
k=a7.f
j=B.a.j(a9*m*k+7,3)
i=j*l
if(a7.gfY())a9=k!==1||m!==1
else a9=!1
if(a9)throw A.e(A.j("Fax compression needs 1 bit per pixel"))
r=b0
if(a7.gfY()){a9=s
if(typeof a9!=="number")return a9.eQ()
a9=a9>0}else a9=!1
if(a9){h=A.u(b0,s,0)
if(h.d>=h.c)a9=new Uint8Array(0)
else a9=h.Z()
r=A.w(a9,!1,a8,0)}q=null
a9=a7.e
if(a9===32773){q=A.w(new Uint8Array(i),!1,a8,0)
a7.e3(A.u(b0,s,0),i,q.a)}else if(a9===5){q=A.w(new Uint8Array(i),!1,a8,0)
try{A.nl().eB(A.u(b0,s,0),q.a)}catch(g){}}else if(a9===2){a9=a7.cy
m=a7.db
q=A.w(new Uint8Array(a9*m),!1,a8,0)
try{A.nH(a7.go,a9,m).mY(q,r,0,a7.db)}catch(g){}}else if(a9===3){a9=a7.cy
m=a7.db
q=A.w(new Uint8Array(a9*m),!1,a8,0)
try{A.nH(a7.go,a9,m).mZ(q,r,0,a7.db,a7.id)}catch(g){}}else if(a9===4){a9=a7.cy
m=a7.db
q=A.w(new Uint8Array(a9*m),!1,a8,0)
try{A.nH(a7.go,a9,m).n3(q,r,0,a7.db,a7.k1)}catch(g){}}else if(a9===8||a9===32946)q=A.w(A.fZ(b0.iC(0,0,s),i),!1,a8,0)
else if(a9===1)q=b0
else throw A.e(A.j("Unsupported Compression Type: "+a9))
f=a7.f
e=B.a.X(1,f)-1
d=Math.min(a7.r,b1.ga_())
c=Math.min(a7.cy,b1.gJ()-o)
b=Math.min(l,b1.gE()-n)
for(a9=8-f,a=a8,a0=0;a0<b;++a0){a1=a0*j
for(m=n+a0,a2=0;a2<c;++a2){k=b1.a
a=k==null?a8:k.S(o+a2,m,a)
if(a==null)a=new A.F()
for(a3=0;a3<d;++a3){a4=(a2*a7.r+a3)*f
a5=a1+B.a.j(a4,3)
k=q
if(a5>=k.c-k.d)return
k=q
a6=(B.a.aU(J.d(k.a,k.d+a5),a9-(a4&7))&e)>>>0
if(a7.z&&a3===0)a6=e-a6
k=b1.a
if((k==null?a8:k.gO())!=null)a.sY(a6)
else a.i(0,a3,a6)}}}},
es(a){var s=this.cx,r=this.db
return s?r:Math.min(r,this.c-a)},
kw(c7,c8,c9,d0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=this,c6=c5.fr
c6===$&&A.c("tilesX")
q=d0*c6+c9
c6=c5.dx
if(!(q>=0&&q<c6.length))return A.a(c6,q)
c7.d=c6[q]
c6=c5.dy
if(!(q<c6.length))return A.a(c6,q)
s=A.u(c7,c6[q],0)
c6=c5.cy
p=c9*c6
o=d0*c5.db
n=c5.as
n===$&&A.c("chromaSubH")
m=c5.at
m===$&&A.c("chromaSubV")
l=B.a.U(c6+n-1,n)
k=B.a.U(c5.es(o)+m-1,m)
j=n*m+2
i=l*k*j
r=null
c6=c5.e
if(c6===1){c6=s
r=s.cG(0,Math.min(i,c6.c-c6.d))}else if(c6===5){r=new Uint8Array(i)
try{A.nl().eB(s,r)}catch(h){}}else if(c6===32773){r=new Uint8Array(i)
c5.e3(s,i,r)}else if(c6===32946||c6===8)r=A.fZ(s.Z(),i)
else throw A.e(A.j("Unsupported Compression Type: "+c6))
g=A.pK(c5.ax,c5.ay)
f=g.a
e=g.b
d=g.c
c=g.d
b=g.e
a=g.f
a0=g.r
a1=g.w
a2=g.x
a3=g.y
a4=J.an(r)
for(a5=0,a6=0;a6<k;++a6)for(c6=o+a6*m,a7=0;a7<l;++a7,a5=a8){a8=a5+j
if(a8>a4)return
a9=(J.d(r,a8-2)-e)*b
b0=(J.d(r,a8-1)-d)*a
b1=a0*b0
b2=a2*a9+a3*b0
b3=a1*a9
for(b4=p+a7*n,b5=a5,b6=0;b6<m;++b6){b7=c6+b6
for(b8=0;b8<n;++b8,++b5){b9=b4+b8
if(b9>=c5.b||b7>=c5.c)continue
c0=(J.d(r,b5)-f)*c
c1=B.a.H(B.b.a4(c0+b1),0,255)
c2=B.a.H(B.b.a4(c0-b2),0,255)
c3=B.a.H(B.b.a4(c0+b3),0,255)
c4=c8.a
if(c4!=null)c4.aV(b9,b7,c1,c2,c3)}}}},
e3(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g
t.L.a(c)
s=a.c-a.d
r=J.a7(c)
q=Math.min(b,r.gn(c))
p=0
o=0
for(;;){if(!(o<q&&p<s))break
n=p+1
m=J.d(a.a,a.d+p)
l=$.ax()
l.$flags&2&&A.b(l)
l[0]=m
m=$.aL()
if(0>=m.length)return A.a(m,0)
k=m[0]
if(k>=0){j=Math.min(k+1,Math.min(q-o,s-n))
for(p=n,i=0;i<j;++i,o=h,p=n){h=o+1
n=p+1
r.i(c,o,J.d(a.a,a.d+p))}}else if(k!==-128){if(n>=s)break
p=n+1
g=J.d(a.a,a.d+n)
j=Math.min(-k+1,q-o)
for(i=0;i<j;++i,o=h){h=o+1
r.i(c,o,g)}}else p=n}},
cS(a,b){var s=this.a
if(!s.af(a))return b
s=s.k(0,a).bh()
s=s==null?null:s.h(0)
return s==null?0:s},
bS(a){return this.cS(a,0)},
dz(a){var s,r=this.a
if(!r.af(a))return null
s=r.k(0,a)
r=s.bh()
r.toString
return A.p7(s.c,r.gbN(r),t.p)}}
A.l1.prototype={
$2(a,b){var s
A.m(a)
t.e8.a(b)
if(b.e==null)s=a
else{s=b.b
if(s!==B.f){s=s.a
if(!(s<14))return A.a(B.n,s)
s=B.n[s]}else s=0
s=a+b.c*s}return s},
$S:32}
A.l_.prototype={
$1(a){return this.a.a.k(0,B.cr.k(0,A.bI(a)))},
$S:33}
A.l0.prototype={
$2(a,b){var s,r
A.m(a)
t.c3.a(b)
if((b==null?null:b.e)==null)s=a
else{s=b.c
r=b.b
if(r!==B.f){r=r.a
if(!(r<14))return A.a(B.n,r)
r=B.n[r]}else r=0
r=a+s*r
s=r}return s},
$S:34}
A.kZ.prototype={
$0(){var s=this,r=A.jV(),q=s.b
r.a=q.cy*q.db
r.c=s.c
r.d=s.d
return r.i7(s.a.a)},
$S:23}
A.dc.prototype={
ac(){return"TiffFormat."+this.b}}
A.mj.prototype={}
A.ae.prototype={
ac(){return"TiffPhotometricType."+this.b}}
A.bc.prototype={
ac(){return"TiffImageType."+this.b}}
A.il.prototype={$iN:1,
gJ(){return this.a},
gE(){return this.b}}
A.k9.prototype={
ji(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.b(s)
s[q]=q}},
eB(a,b){var s,r,q,p,o,n,m,l,k=this,j="_bufferLength"
t.L.a(b)
k.w=b
s=J.an(b)
k.x=0
r=t.D.a(a.a)
k.f=r
q=a.c
k.r=q
p=k.c=a.d
o=!1
if(q-p>=2){q=r.length
if(!(p>=0&&p<q))return A.a(r,p)
if(r[p]===0){++p
if(!(p<q))return A.a(r,p)
p=(r[p]&1)!==0
r=p}else r=o}else r=o
k.b=r
k.fW()
k.e=k.d=0
n=k.ed()
r=k.y
m=0
for(;;){if(!(n!==257&&k.x<s))break
if(n===256){k.fW()
n=k.ed()
k.at=0
if(n===257)break
J.a1(k.w,k.x++,n)
m=n}else{if(n<k.as){k.fQ(n)
q=k.at
q===$&&A.c(j)
l=q-1
for(;l>=0;--l){q=k.w
p=k.x++
if(!(l<4096))return A.a(r,l)
J.a1(q,p,r[l])}q=k.at-1
if(!(q>=0&&q<4096))return A.a(r,q)
k.f9(m,r[q])}else{k.fQ(m)
q=k.at
q===$&&A.c(j)
l=q-1
for(;l>=0;--l){q=k.w
p=k.x++
if(!(l<4096))return A.a(r,l)
J.a1(q,p,r[l])}q=k.w
p=k.x++
o=k.at-1
if(!(o>=0&&o<4096))return A.a(r,o)
J.a1(q,p,r[o])
o=k.at-1
if(!(o>=0&&o<4096))return A.a(r,o)
k.f9(m,r[o])}m=n}n=k.ed()}},
f9(a,b){var s,r,q=this,p=q.as
if(p>4095)return
s=q.z
s.$flags&2&&A.b(s)
s[p]=b
s=q.Q
s.$flags&2&&A.b(s)
s[p]=a
r=q.as=p+1
r=q.b?r:r+1
if(r===512)q.a=10
else if(r===1024)q.a=11
else if(r===2048)q.a=12},
fQ(a){var s,r,q,p,o,n,m,l=this
l.at=0
s=l.y
l.at=1
r=l.z
if(!(a<4096))return A.a(r,a)
q=r[a]
s.$flags&2&&A.b(s)
s[0]=q
q=l.Q
p=q[a]
for(o=1;p!==4098;o=n){n=o+1
l.at=n
if(!(p>=0&&p<4096))return A.a(r,p)
m=r[p]
if(!(o<4096))return A.a(s,o)
s[o]=m
p=q[p]}},
ed(){var s,r,q,p,o=this,n=o.c,m=o.r
m===$&&A.c("_dataLength")
if(n>=m)return 257
if(o.b){for(;s=o.e,r=o.a,s<r;n=p){if(n>=m)return 257
r=o.d
q=o.f
q===$&&A.c("_data")
p=n+1
o.c=p
if(!(n>=0&&n<q.length))return A.a(q,n)
o.d=(r|B.a.X(q[n],s))>>>0
o.e=s+8}n=o.d
m=r-9
if(!(m>=0&&m<4))return A.a(B.ao,m)
m=B.ao[m]
o.d=B.a.az(n,r)
o.e=s-r
return n&m}for(;s=o.e,r=o.a,s<r;n=p){if(n>=m)return 257
r=o.d
q=o.f
q===$&&A.c("_data")
p=n+1
o.c=p
if(!(n>=0&&n<q.length))return A.a(q,n)
o.d=(r<<8>>>0)+q[n]>>>0
o.e=s+8}n=s-r
o.e=n
n=B.a.a3(o.d,n)
r-=9
if(!(r>=0&&r<4))return A.a(B.ao,r)
return n&B.ao[r]},
fW(){var s=this
B.d.a6(s.z,258,s.as,0)
B.o.a6(s.Q,258,s.as,4098)
s.a=9
s.as=258}}
A.kT.prototype={
aC(a){return A.O(new A.kU(this,a),t.H)},
mz(a){var s,r,q=this,p=q.a
if(p==null)return null
p=p.f
if(!(a<p.length))return A.a(p,a)
s=p[a]
p=q.d
A.am(s.b,s.c,p,!1)
A.am(s.cy,s.db,p,!1)
A.nZ(s.b,s.c,s.r,p)
A.nZ(s.cy,s.db,s.r,p)
q.fl(A.k([s],t.fZ))
p=q.c
p===$&&A.c("_input")
r=s.cC(p)
return r},
bg(a,b){return A.O(new A.kV(this,a,b),t.H)},
my(a,b){var s,r,q,p,o,n,m,l,k,j=this,i=null,h=A.w(a,!1,i,0)
j.c=h
h=j.a=j.lZ(h)
if(h==null)return i
h=h.f
s=h.length
if(s>1){r=new A.bD(j.d,"TIFF pages")
for(q=0;q<h.length;h.length===s||(0,A.I)(h),++q){p=h[q]
o=p.b
n=p.c
m=p.r
r.cw(0,o,n,m<=4?1:B.a.V(m+3,4))}j.fl(j.a.f)}l=j.aC(0)
if(l==null)return i
l.e=A.n7(A.w(a,!1,i,0))
l.w=B.bi
for(k=1;k<s;++k)l.aM(j.aC(k))
return l},
fl(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
t.dq.a(a)
s=this.d
if(s<=0)return
r=Math.min(s,281474976710656)
q=new A.bD(r*4,"TIFF tiles")
s=this.c
s===$&&A.c("_input")
p=J.an(s.a)
for(s=a.length,o=p+r,n=0,m=0;m<a.length;a.length===s||(0,A.I)(a),++m){l=a[m]
k=l.fr
k===$&&A.c("tilesX")
j=l.cy
i=l.fx
i===$&&A.c("tilesY")
h=l.db
g=l.r
g=g<=4?1:B.a.V(g+3,4)
q.cw(0,k*j,i*h,g)
n+=l.mV(p)
if(n>o)throw A.e(A.j("TIFF tiles share too much data"))}},
h9(a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null,a=A.k([],t.fZ),a0=new A.il(a),a1=a2.c
if(a1-a2.d<8)return b
q=a2.q()
if(q!==18761&&q!==19789)return b
if(q===19789)a2.e=!0
else a2.e=!1
p=a2.q()
a0.d=p
if(p!==42)return b
o=a2.l()
n=A.u(a2,b,0)
n.d=o
s=n
p=t.p
m=A.nk(p)
l=t.e8
k=t.n
j=0
i=0
h=0
for(;;){if(!(o!==0&&o<a1&&a.length<1024&&m.C(0,o)))break
r=null
try{g=new A.fo(A.E(p,l),B.b2,B.b1,B.cP,A.k([0,255,128,255,128,255],k),A.k([0.299,0.587,0.114],k))
g.jn(s)
r=g
f=r
if(!(f.b!==0&&f.c!==0))break}catch(e){break}B.c.C(a,r)
f=a.length
if(f===1){if(0>=f)return A.a(a,0)
d=a[0]
a0.a=d.b
if(0>=f)return A.a(a,0)
a0.b=d.c}if(a3)break
j+=r.gnQ()
i+=r.gnI()
h+=r.p4
c=J.an(a2.a)
if(j>c+4194304||i>c||h>c)throw A.e(A.j("TIFF pages share too much tag data"))
o=s.l()
if(o!==0)s.d=o}return a.length!==0?a0:b},
lZ(a){return this.h9(a,!1)}}
A.kU.prototype={
$0(){return this.a.mz(this.b)},
$S:1}
A.kV.prototype={
$0(){return this.a.my(this.b,this.c)},
$S:1}
A.kW.prototype={
bH(a){var s,r,q,p,o,n,m,l,k,j,i,h
A.c7(a)
s=a.ga8().length
r=s===0?A.k([a],t.g):a.ga8()
for(s=r.length,q=0;q<s;++q){p=r[q].a
o=p==null
n=o?null:p.a
if((n==null?0:n)>=1){p=o?null:p.b
p=(p==null?0:p)<1||o}else p=!0
if(p)A.P(A.j("Cannot encode an empty image"))}s=t.N
p=t.P
o=A.E(s,p)
for(n=t.p,m=t.r,l=t.t,k=0,j=0;j<r.length;++j){i=new A.aC(A.E(n,m),new A.aO(A.E(s,p)))
o.i(0,"ifd"+j,i)
if(!(j<r.length))return A.a(r,j)
k+=this.jt(i,r[j])+8192
if(r.length>1){i.i(0,"SubfileType",2)
i.i(0,"PageNumber",A.k([j,r.length],l))}}h=A.a_(!1,k)
new A.b6(o).b1(h)
return J.D(B.d.gu(h.c),0,h.a)},
jt(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(b.e!=null)a.i6(b.gb0().k(0,"ifd0"))
if(b.gag())if(b.ga_()!==3){s=b.ga_()===4&&b.eC(0,new A.kX())
r=s}else r=!0
else r=b.ga_()===1
s=!0
if(!b.gbd())if(!(b.gag()&&b.ga_()<3))s=b.gaN()<8&&!r
if(s)b=b.aO(B.e)
if(b.ga_()!==1)s=b.ga_()===2&&!b.gag()
else s=!0
if(s)q=1
else q=b.gag()?3:2
p=b.ga_()
a.i(0,"ImageWidth",b.gJ())
a.i(0,"ImageHeight",b.gE())
a.i(0,"BitsPerSample",b.gaN())
a.i(0,"SampleFormat",this.l4(b).a)
a.i(0,"SamplesPerPixel",b.gag()?1:p)
a.i(0,"Compression",1)
a.i(0,"PhotometricInterpretation",q)
a.i(0,"RowsPerStrip",b.gE())
a.i(0,"PlanarConfiguration",1)
for(o=0;o<21;++o)a.i(0,B.il[o],null)
if(!b.gag())s=p===2||p===4
else s=!1
if(s)a.i(0,"ExtraSamples",2)
a.i(0,"StripByteCounts",b.gcD(0))
n=b.Z()
s=n.length
if(s<=4){m=new Uint8Array(5)
B.d.aq(m,0,s,n)
n=m}a.i(0,"StripOffsets",new A.cf(n))
if(b.gag()){s=b.a
s=s==null?null:s.gO()
s.toString
l=B.a.P(1,b.gaN())
k=Math.min(l,s.a)
j=l*3
i=new Uint16Array(j)
for(h=0;h<3;++h)for(g=h*l,f=0;f<k;++f){e=g+f
d=B.b.h(s.b6(f,h))
if(!(e<j))return A.a(i,e)
i[e]=d<<8>>>0}a.i(0,"ColorMap",i)}return b.gcD(0)},
l4(a){switch(a.gb4().a){case 0:return B.b1
case 1:return B.i
case 2:return B.a3}}}
A.kX.prototype={
$1(a){return t.mK.a(a).ga1()===1},
$S:35}
A.l5.prototype={
cl(){var s,r=this.a,q=r.bw()
if((q&1)!==0)return!1
if((q>>>1&7)>3)return!1
if((q>>>4&1)===0)return!1
this.f.d=q>>>5
if(r.bw()!==2752925)return!1
s=this.b
s.a=r.q()&16383
s.b=r.q()&16383
return!0},
bW(){var s,r,q,p,o=this,n=null
if(!o.l2())return n
s=o.b
r=s.a
o.d=A.R(n,n,B.e,0,B.j,s.b,n,0,4,n,B.e,r,!1)
o.le()
if(!o.lu())return n
r=s.w
if(r.length!==0){q=A.w(new A.ag(r),!1,n,0)
r=o.d
r.toString
r.e=A.n7(q)}p=s.r
if(p!=null)o.d.c=new A.bM("ICC_PROFILE",B.R,p)
return o.d},
l2(){var s,r,q,p,o=this
if(!o.cl())return!1
o.fr=A.uo()
for(s=o.dy,r=0;r<4;++r){q=new Int32Array(2)
p=new Int32Array(2)
B.c.i(s,r,new A.iw(q,p,new Int32Array(2)))}o.y=o.Q=0
s=o.b
q=s.a
o.z=q
s=s.b
o.as=s
o.at=q+15>>>4
o.ax=s+15>>>4
o.k1=0
s=o.a
q=o.f
p=q.d
p===$&&A.c("partitionLength")
p=A.pq(s.aD(p))
o.c=p
s.d+=q.d
p.ab(1)
o.c.ab(1)
o.lA(o.x,o.fr)
o.lt()
if(!o.lw(s))return!1
o.ly()
o.c.ab(1)
o.lx()
return!0},
lA(a,b){var s,r,q,p=this,o=p.c
o===$&&A.c("br")
o=o.ab(1)!==0
a.a=o
if(o){a.b=p.c.ab(1)!==0
if(p.c.ab(1)!==0){a.c=p.c.ab(1)!==0
for(o=a.d,s=0;s<4;++s){if(p.c.ab(1)!==0){r=p.c
q=r.ab(7)
r=r.ab(1)===1?-q:q}else r=0
o.$flags&2&&A.b(o)
o[s]=r}for(o=a.e,s=0;s<4;++s){if(p.c.ab(1)!==0){r=p.c
q=r.ab(6)
r=r.ab(1)===1?-q:q}else r=0
o.$flags&2&&A.b(o)
o[s]=r}}if(a.b)for(s=0;s<3;++s){o=b.a
r=p.c.ab(1)!==0?p.c.ab(8):255
o.$flags&2&&A.b(o)
o[s]=r}}else a.b=!1
return!0},
lt(){var s,r,q,p=this,o=p.w,n=p.c
n===$&&A.c("br")
o.a=n.ab(1)!==0
o.b=p.c.ab(6)
o.c=p.c.ab(3)
n=p.c.ab(1)!==0
o.d=n
if(n)if(p.c.ab(1)!==0){for(n=o.e,s=0;s<4;++s)if(p.c.ab(1)!==0){r=p.c
q=r.ab(6)
r=r.ab(1)===1?-q:q
n.$flags&2&&A.b(n)
n[s]=r}for(n=o.f,s=0;s<4;++s)if(p.c.ab(1)!==0){r=p.c
q=r.ab(6)
r=r.ab(1)===1?-q:q
n.$flags&2&&A.b(n)
n[s]=r}}if(o.b===0)n=0
else n=o.a?1:2
p.b3=n
return!0},
lw(a){var s,r,q,p,o,n,m,l=a.c-a.d,k=this.c
k===$&&A.c("br")
k=B.a.P(1,k.ab(2))
this.cy=k
s=k-1
r=s*3
if(l<r)return!1
for(k=this.db,q=0,p=0;p<s;++p,r=n){o=a.dd(3,q)
n=r+((J.d(o.a,o.d)|J.d(o.a,o.d+1)<<8|J.d(o.a,o.d+2)<<16)>>>0)
if(n>l)n=l
m=new A.fr(a.cr(n-r,r))
m.b=254
m.c=0
m.d=-8
B.c.i(k,p,m)
q+=3}B.c.i(k,s,A.pq(a.cr(l-r,a.d-a.b+r)))
return r<l},
ly(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.c
e===$&&A.c("br")
s=e.ab(7)
r=f.c.ab(1)!==0?f.c.cI(4):0
q=f.c.ab(1)!==0?f.c.cI(4):0
p=f.c.ab(1)!==0?f.c.cI(4):0
o=f.c.ab(1)!==0?f.c.cI(4):0
n=f.c.ab(1)!==0?f.c.cI(4):0
m=f.x
for(e=f.dy,l=m.d,k=0;k<4;++k){if(m.a){j=l[k]
if(!m.c)j+=s}else{if(k>0){i=e[0]
if(!(k>=0&&k<4))return A.a(e,k)
e[k]=i
continue}j=s}h=e[k]
i=h.a
g=j+r
if(g<0)g=0
else if(g>127)g=127
g=B.aV[g]
i.$flags&2&&A.b(i)
i[0]=g
if(j<0)g=0
else g=j>127?127:j
i[1]=B.aW[g]
g=h.b
i=j+q
if(i<0)i=0
else if(i>127)i=127
i=B.aV[i]
g.$flags&2&&A.b(g)
g[0]=i*2
i=j+p
if(i<0)i=0
else if(i>127)i=127
g[1]=B.aW[i]*101581>>>16
if(g[1]<8)g[1]=8
i=h.c
g=j+o
if(g<0)g=0
else if(g>117)g=117
g=B.aV[g]
i.$flags&2&&A.b(i)
i[0]=g
g=j+n
if(g<0)g=0
else if(g>127)g=127
i[1]=B.aW[g]}},
lx(){var s,r,q,p,o,n,m=this,l=m.fr
for(s=0;s<4;++s)for(r=0;r<8;++r)for(q=0;q<3;++q)for(p=0;p<11;++p){o=m.c
o===$&&A.c("br")
n=o.ao(B.ko[s][r][q][p])!==0?m.c.ab(8):B.eR[s][r][q][p]
o=l.b
if(!(s<o.length))return A.a(o,s)
o=o[s]
if(!(r<o.length))return A.a(o,r)
o=o[r].a
if(!(q<o.length))return A.a(o,q)
o=o[q]
o.$flags&2&&A.b(o)
o[p]=n}o=m.c
o===$&&A.c("br")
o=o.ab(1)!==0
m.fx=o
if(o)m.fy=m.c.ab(8)},
lH(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b3
f.toString
if(f>0){s=g.w
for(f=s.e,r=s.f,q=g.x,p=q.e,o=0;o<4;++o){if(q.a){n=p[o]
if(!q.c){m=s.b
m.toString
n+=m}}else n=s.b
for(l=0;l<=1;++l){m=g.bJ
m===$&&A.c("_fStrengths")
if(!(o<m.length))return A.a(m,o)
k=m[o][l]
m=s.d
m===$&&A.c("useLfDelta")
if(m){n.toString
j=n+f[0]
if(l!==0)j+=r[0]}else j=n
j.toString
if(j<0)j=0
else if(j>63)j=63
if(j>0){m=s.c
m===$&&A.c("sharpness")
if(m>0){i=m>4?B.a.j(j,2):B.a.j(j,1)
h=9-m
if(i>h)i=h}else i=j
if(i<1)i=1
k.b=i
k.a=2*j+i
if(j>=40)m=2
else m=j>=15?1:0
k.d=m}else k.a=0
k.c=l!==0}}}},
le(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b,d=e.at
if(d!=null)g.bX=d
d=t.jz
s=J.aj(4,d)
for(r=t.by,q=0;q<4;++q)s[q]=A.k([new A.bZ(),new A.bZ()],r)
g.bJ=t.mL.a(s)
r=g.at
r.toString
s=J.aj(r,t.ij)
for(p=0;p<r;++p){o=new Uint8Array(16)
n=new Uint8Array(8)
s[p]=new A.fy(o,n,new Uint8Array(8))}g.k2=t.f4.a(s)
g.ok=new Uint8Array(832)
r=g.at
r.toString
g.go=new Uint8Array(4*r)
o=g.p4=16*r
n=g.R8=8*r
m=g.b3
m.toString
if(!(m<3))return A.a(B.al,m)
l=B.al[m]
k=l*o
j=(l/2|0)*n
g.p1=A.w(new Uint8Array(16*o+k),!1,f,k)
o=8*n+j
g.p2=A.w(new Uint8Array(o),!1,f,j)
g.p3=A.w(new Uint8Array(o),!1,f,j)
e=e.a
g.RG=A.w(new Uint8Array(e),!1,f,0)
i=e+1>>>1
g.rx=A.w(new Uint8Array(i),!1,f,0)
g.ry=A.w(new Uint8Array(i),!1,f,0)
if(m===2)g.ch=g.ay=0
else{e=B.a.V(g.y-l,16)
g.ay=e
o=B.a.V(g.Q-l,16)
g.ch=o
if(e<0)g.ay=0
if(o<0)g.ch=0}e=B.a.V(g.as+15+l,16)
g.cx=e
o=B.a.V(g.z+15+l,16)
g.CW=o
if(o>r)g.CW=r
o=g.ax
o.toString
if(e>o)g.cx=o
h=r+1
s=J.aj(h,t.f_)
for(p=0;p<h;++p)s[p]=new A.fw()
g.k3=t.jt.a(s)
e=g.at
e.toString
s=J.aj(e,t.h2)
for(p=0;p<e;++p){r=new Int16Array(384)
s[p]=new A.fx(r,new Uint8Array(16))}g.bI=t.as.a(s)
e=g.at
e.toString
s=J.aj(e,t.nC)
for(p=0;p<e;++p)s[p]=new A.bZ()
g.k4=d.a(s)
g.lH()
e=$.oi()
d=$.oj()
r=$.ok()
o=$.ol()
n=$.mZ()
m=new Int32Array(16)
A.tM()
g.e=new A.l7(e,d,r,o,n,m)
return!0},
lu(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d="isIntra4x4"
e.y2=0
s=e.id
r=e.x
q=e.db
p=0
for(;;){o=e.cx
o.toString
if(!(p<o))break
o=e.cy
o===$&&A.c("_numPartitions")
o=(p&o-1)>>>0
if(!(o>=0&&o<8))return A.a(q,o)
n=q[o]
for(;;){p=e.y1
o=e.at
o.toString
if(!(p<o))break
o=e.k3
o===$&&A.c("_mbInfo")
m=o.length
if(0>=m)return A.a(o,0)
l=o[0]
k=1+p
if(!(k<m))return A.a(o,k)
j=o[k]
k=e.bI
k===$&&A.c("_mbData")
if(!(p<k.length))return A.a(k,p)
i=k[p]
if(r.b){p=e.c
p===$&&A.c("br")
p=p.ao(e.fr.a[0])
o=e.c
m=e.fr
e.k1=p===0?o.ao(m.a[1]):2+o.ao(m.a[2])}p=e.fx
p===$&&A.c("_useSkipProba")
if(p){p=e.c
p===$&&A.c("br")
o=e.fy
o===$&&A.c("_skipP")
h=p.ao(o)!==0}else h=!1
e.lv()
if(!h)h=e.lz(j,n)
else{l.a=j.a=0
p=i.b
p===$&&A.c(d)
if(!p)l.b=j.b=0
i.f=i.e=0}p=e.b3
p.toString
if(p>0){p=e.bJ
p===$&&A.c("_fStrengths")
o=e.k1
o===$&&A.c("_segment")
if(!(o<p.length))return A.a(p,o)
o=p[o]
p=i.b
p===$&&A.c(d)
g=o[p?1:0]
o=e.k4
o===$&&A.c("_fInfo")
m=e.y1
if(!(m<o.length))return A.a(o,m)
m=o[m]
m.a=g.a
m.b=g.b
m.d=g.d
m.c=g.c||!h}++e.y1}p=e.k3
p===$&&A.c("_mbInfo")
if(0>=p.length)return A.a(p,0)
p=p[0]
p.b=p.a=0
B.d.a6(s,0,4,0)
e.y1=0
e.me()
p=e.b3
p.toString
f=!1
if(p>0){p=e.y2
o=e.ch
o===$&&A.c("_tlMbY")
if(p>=o){o=e.cx
o.toString
o=p<=o
f=o}}if(!e.kX(f))return!1
p=++e.y2}return!0},
me(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="_dsp",b2=a9.y2,b3=a9.ok
b3===$&&A.c("_yuvBlock")
s=A.w(b3,!1,b0,40)
r=A.w(b3,!1,b0,584)
q=A.w(b3,!1,b0,600)
p=a9.p1
p===$&&A.c("_cacheY")
o=t.D
n=o.a(p.a)
p=a9.p2
p===$&&A.c("_cacheU")
m=o.a(p.a)
p=a9.p3
p===$&&A.c("_cacheV")
l=o.a(p.a)
p=a9.p4
p.toString
o=a9.R8
o.toString
k=b2>0
j=b3.$flags|0
i=0
for(;;){h=a9.at
h.toString
if(!(i<h))break
h=a9.bI
h===$&&A.c("_mbData")
if(!(i<h.length))return A.a(h,i)
g=h[i]
if(i>0){for(f=-1;f<16;++f){h=40+f*32
A.aG(b3,h-4,b3,h+12,4)}for(f=-1;f<8;++f){h=f*32
e=584+h
A.aG(b3,e-4,b3,e+4,4)
h=600+h
A.aG(b3,h-4,b3,h+4,4)}}else{for(f=0;f<16;++f){h=40+f*32-1
j&2&&A.b(b3)
if(!(h<832))return A.a(b3,h)
b3[h]=129}for(f=0;f<8;++f){h=f*32
e=584+h-1
j&2&&A.b(b3)
if(!(e<832))return A.a(b3,e)
b3[e]=129
h=600+h-1
if(!(h<832))return A.a(b3,h)
b3[h]=129}if(k){j&2&&A.b(b3)
b3[567]=129
b3[551]=129
b3[7]=129}}h=a9.k2
h===$&&A.c("_yuvT")
if(!(i<h.length))return A.a(h,i)
d=h[i]
c=g.a
b=g.e
if(k){A.aG(b3,8,d.a,0,16)
A.aG(b3,552,d.b,0,8)
A.aG(b3,568,d.c,0,8)}else if(i===0){B.d.a6(b3,7,28,127)
B.d.a6(b3,551,560,127)
B.d.a6(b3,567,576,127)}h=g.b
h===$&&A.c("isIntra4x4")
if(h){if(k){h=a9.at
h.toString
if(i>=h-1)B.d.a6(b3,24,28,d.a[15])
else{h=a9.k2
e=i+1
if(!(e<h.length))return A.a(h,e)
A.aG(b3,24,h[e].a,0,4)}}A.aG(b3,152,b3,24,4)
A.aG(b3,280,b3,24,4)
A.aG(b3,408,b3,24,4)
for(h=g.c,a=0;a<16;++a,b=b<<2>>>0){a0=A.u(s,b0,B.cl[a])
e=h[a]
if(!(e<10))return A.a(B.c5,e)
B.c5[e].$1(a0)
b.toString
e=a*16
a9.fE(b,new A.ab(c,e,Math.min(384,384),e,!1),a0)}}else{h=A.ps(i,b2,g.c[0])
h.toString
if(!(h<7))return A.a(B.ck,h)
B.ck[h].$1(s)
if(b!==0)for(a=0;a<16;++a,b=b<<2>>>0){a0=A.u(s,b0,B.cl[a])
b.toString
h=a*16
a9.fE(b,new A.ab(c,h,Math.min(384,384),h,!1),a0)}}h=g.f
h===$&&A.c("nonZeroUV")
e=A.ps(i,b2,g.d)
e.toString
if(!(e<7))return A.a(B.aY,e)
B.aY[e].$1(r)
B.aY[e].$1(q)
e=Math.min(384,384)
a1=new A.ab(c,256,e,256,!1)
if((h&255)!==0){a2=a9.e
if((h&170)!==0){a2===$&&A.c(b1)
a2.bO(a1,r)
a2.bO(A.u(a1,b0,16),A.u(r,b0,4))
a3=A.u(a1,b0,32)
a4=A.u(r,b0,128)
a2.bO(a3,a4)
a2.bO(A.u(a3,b0,16),A.u(a4,b0,4))}else{a2===$&&A.c(b1)
a2.iD(a1,r)}}a5=new A.ab(c,320,e,320,!1)
h=h>>>8
if((h&255)!==0){e=a9.e
if((h&170)!==0){e===$&&A.c(b1)
e.bO(a5,q)
e.bO(A.u(a5,b0,16),A.u(q,b0,4))
h=A.u(a5,b0,32)
a2=A.u(q,b0,128)
e.bO(h,a2)
e.bO(A.u(h,b0,16),A.u(a2,b0,4))}else{e===$&&A.c(b1)
e.iD(a5,q)}}h=a9.ax
h.toString
if(b2<h-1){A.aG(d.a,0,b3,520,16)
A.aG(d.b,0,b3,808,8)
A.aG(d.c,0,b3,824,8)}a6=a9.p1.d+i*16
h=i*8
a7=a9.p2.d+h
a8=a9.p3.d+h
for(f=0;f<16;++f)A.aG(n,a6+f*p,b3,40+f*32,16)
for(f=0;f<8;++f){h=f*o
e=f*32
A.aG(m,a7+h,b3,584+e,8)
A.aG(l,a8+h,b3,600+e,8)}++i}},
fE(a,b,c){var s,r,q,p,o,n,m="_dsp"
switch(a>>>30){case 3:s=this.e
s===$&&A.c(m)
s.nL(b,c,!1)
break
case 2:this.e===$&&A.c(m)
r=J.d(b.a,b.d)+4
q=A.l9(J.d(b.a,b.d+4),35468)
p=A.l9(J.d(b.a,b.d+4),85627)
o=A.l9(J.d(b.a,b.d+1),35468)
n=A.l9(J.d(b.a,b.d+1),85627)
A.lb(c,0,r+p,n,o)
A.lb(c,1,r+q,n,o)
A.lb(c,2,r-q,n,o)
A.lb(c,3,r-p,n,o)
break
case 1:s=this.e
s===$&&A.c(m)
s.d8(b,c)
break
default:break}},
kG(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d="_dsp",c=e.p4
c.toString
s=e.k4
s===$&&A.c("_fInfo")
if(!(a>=0&&a<s.length))return A.a(s,a)
r=s[a]
s=e.p1
s===$&&A.c("_cacheY")
q=t.D
p=q.a(s.a)
o=s.d+a*16
n=r.a
if(n===0)return
if(e.b3===1){if(a>0){s=e.e
s===$&&A.c(d)
s.eU(p,o,c,n+4)}if(r.c){s=e.e
s===$&&A.c(d)
s.iU(p,o,c,n)}if(b>0){s=e.e
s===$&&A.c(d)
s.eV(p,o,c,n+4)}if(r.c){s=e.e
s===$&&A.c(d)
s.iV(p,o,c,n)}}else{m=r.b
s=e.R8
s.toString
l=e.p2
l===$&&A.c("_cacheU")
k=q.a(l.a)
j=a*8
i=l.d+j
l=e.p3
l===$&&A.c("_cacheV")
h=q.a(l.a)
g=l.d+j
f=r.d
if(a>0){q=e.e
q===$&&A.c(d)
l=n+4
q.cu(p,o,1,c,16,l,m,f)
q.cu(k,i,1,s,8,l,m,f)
q.cu(h,g,1,s,8,l,m,f)}if(r.c){q=e.e
q===$&&A.c(d)
q.ne(p,o,c,n,m,f)
q.ct(k,i+4,1,s,8,n,m,f)
q.ct(h,g+4,1,s,8,n,m,f)}if(b>0){q=e.e
q===$&&A.c(d)
l=n+4
q.cu(p,o,c,1,16,l,m,f)
q.cu(k,i,s,1,8,l,m,f)
q.cu(h,g,s,1,8,l,m,f)}if(r.c){q=e.e
q===$&&A.c(d)
q.nO(p,o,c,n,m,f)
c=4*s
q.ct(k,i+c,s,1,8,n,m,f)
q.ct(h,g+c,s,1,8,n,m,f)}}},
kW(){var s,r=this,q=r.ay
q===$&&A.c("_tlMbX")
s=q
for(;;){q=r.CW
q.toString
if(!(s<q))break
r.kG(s,r.y2);++s}},
kX(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=null,a1=a.b3
a1.toString
if(!(a1<3))return A.a(B.al,a1)
s=B.al[a1]
a1=a.p4
a1.toString
r=s*a1
a1=a.R8
a1.toString
q=(s/2|0)*a1
a1=a.p1
a1===$&&A.c("_cacheY")
p=-r
o=A.u(a1,a0,p)
a1=a.p2
a1===$&&A.c("_cacheU")
n=-q
m=A.u(a1,a0,n)
a1=a.p3
a1===$&&A.c("_cacheV")
l=A.u(a1,a0,n)
k=a.y2
a1=a.cx
a1.toString
j=k*16
i=(k+1)*16
if(a2)a.kW()
if(k!==0){j-=s
a.to=A.u(o,a0,0)
a.x1=A.u(m,a0,0)
a.x2=A.u(l,a0,0)}else{a.to=A.u(a.p1,a0,0)
a.x1=A.u(a.p2,a0,0)
a.x2=A.u(a.p3,a0,0)}a1=k<a1-1
if(a1)i-=s
h=a.as
if(i>h)i=h
a.xr=null
if(a.bX!=null&&j<i){g=a.xr=a.kx(j,i-j)
if(g==null)return!1}else g=a0
f=a.Q
if(j<f){e=f-j
d=a.to
d===$&&A.c("_y")
c=d.d
b=a.p4
b.toString
d.d=c+b*e
b=a.x1
b===$&&A.c("_u")
c=b.d
d=a.R8
d.toString
d*=B.a.j(e,1)
b.d=c+d
c=a.x2
c===$&&A.c("_v")
c.d+=d
if(g!=null)g.d=g.d+a.b.a*e
j=f}if(j<i){d=a.to
d===$&&A.c("_y")
c=d.d
b=a.y
d.d=c+b
c=a.x1
c===$&&A.c("_u")
d=b>>>1
c.d=c.d+d
c=a.x2
c===$&&A.c("_v")
c.d+=d
if(g!=null)g.d+=b
a.lO(j-f,a.z-b,i-j)}if(a1){a1=a.p1
g=a.p4
g.toString
a1.cE(p,r,o,16*g)
g=a.p2
p=a.R8
p.toString
g.cE(n,q,m,8*p)
p=a.p3
g=a.R8
g.toString
p.cE(n,q,l,8*g)}return!0},
lO(a,b,c){if(b<=0||c<=0)return!1
this.kI(a,b,c)
this.kH(a,b,c)
return!0},
dZ(a){var s
if((a&-4194304)>>>0===0)s=B.a.j(a,14)
else s=a<0?0:255
return s},
ca(a,b,c,d,e){var s,r,q,p
t.D.a(d)
s=19077*a
r=this.dZ(s+26149*c+-3644112)
d.$flags&2&&A.b(d)
q=d.length
if(!(e>=0&&e<q))return A.a(d,e)
d[e]=r
r=e+1
p=this.dZ(s-6419*b-13320*c+2229552)
if(!(r<q))return A.a(d,r)
d[r]=p
p=e+2
s=this.dZ(s+33050*b+-4527440)
if(!(p<q))return A.a(d,p)
d[p]=s
s=e+3
if(!(s<q))return A.a(d,s)
d[s]=255},
dD(c2,c3,c4,c5,c6,c7,c8,c9,d0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=null,a6=t.D,a7=a6.a(c2.a),a8=c2.d,a9=a6.a(c4.a),b0=c4.d,b1=a6.a(c5.a),b2=c5.d,b3=a6.a(c6.a),b4=c6.d,b5=a6.a(c7.a),b6=c7.d,b7=a6.a(c8.a),b8=c8.d,b9=c3==null,c0=b9?a5:a6.a(c3.a),c1=b9?a5:c3.d
if(c1==null)c1=0
b9=c9==null
s=b9?a5:a6.a(c9.a)
r=b9?a5:c9.d
if(r==null)r=0
a6=d0-1
q=B.a.j(a6,1)
b9=a9.length
if(!(b0>=0&&b0<b9))return A.a(a9,b0)
p=a9[b0]
o=b1.length
if(!(b2>=0&&b2<o))return A.a(b1,b2)
n=(p|b1[b2]<<16)>>>0
p=b3.length
if(!(b4>=0&&b4<p))return A.a(b3,b4)
m=b3[b4]
l=b5.length
if(!(b6>=0&&b6<l))return A.a(b5,b6)
k=(m|b5[b6]<<16)>>>0
j=3*n+k+131074>>>2
m=a7.length
if(!(a8>=0&&a8<m))return A.a(a7,a8)
a4.ca(a7[a8],j&255,j>>>16,b7,b8)
i=c0!=null
if(i){j=3*k+n+131074>>>2
if(!(c1>=0&&c1<c0.length))return A.a(c0,c1)
h=c0[c1]
s.toString
a4.ca(h,j&255,j>>>16,s,r)}for(g=1;g<=q;++g,k=d,n=e){h=b0+g
if(!(h<b9))return A.a(a9,h)
h=a9[h]
f=b2+g
if(!(f<o))return A.a(b1,f)
e=(h|b1[f]<<16)>>>0
f=b4+g
if(!(f<p))return A.a(b3,f)
f=b3[f]
h=b6+g
if(!(h<l))return A.a(b5,h)
d=(f|b5[h]<<16)>>>0
c=n+e+k+d+524296
b=c+2*(e+k)>>>3
a=c+2*(n+d)>>>3
j=b+n>>>1
a0=a+e>>>1
h=2*g
f=a8+h
a1=f-1
if(!(a1>=0&&a1<m))return A.a(a7,a1)
a2=(h-1)*4
a4.ca(a7[a1],j&255,j>>>16,b7,b8+a2)
if(!(f<m))return A.a(a7,f)
a1=h*4
a4.ca(a7[f],a0&255,a0>>>16,b7,b8+a1)
if(i){j=a+k>>>1
a0=b+d>>>1
h=c1+h
f=h-1
a3=c0.length
if(!(f>=0&&f<a3))return A.a(c0,f)
f=c0[f]
s.toString
a4.ca(f,j&255,j>>>16,s,r+a2)
if(!(h>=0&&h<a3))return A.a(c0,h)
a4.ca(c0[h],a0&255,a0>>>16,s,r+a1)}}if((d0&1)===0){j=3*n+k+131074>>>2
b9=a8+d0-1
if(!(b9>=0&&b9<m))return A.a(a7,b9)
a6*=4
a4.ca(a7[b9],j&255,j>>>16,b7,b8+a6)
if(i){j=3*k+n+131074>>>2
b9=c1+d0-1
if(!(b9>=0&&b9<c0.length))return A.a(c0,b9)
b9=c0[b9]
s.toString
a4.ca(b9,j&255,j>>>16,s,r+a6)}}},
kH(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.xr
if(f==null)return
s=t.D.a(f.a)
r=f.d
if(a===0){q=c-1
p=a}else{p=a-1
r-=g.b.a
q=c}f=g.Q
o=g.as
if(f+a+c===o)q=o-f-p
n=g.d.Z()
m=g.d.gJ()*4
for(f=g.b.a,o=s.length,l=n.$flags|0,k=0;k<q;++k){j=(k+p)*m+3
for(i=0;i<b;++i,j+=4){h=r+i
if(!(h>=0&&h<o))return A.a(s,h)
h=s[h]
l&2&&A.b(n)
if(!(j>=0&&j<n.length))return A.a(n,j)
n[j]=h}r+=f}},
kI(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=J.D(g.d.gu(0),0,null),d=g.b.a,c=A.w(e,!1,f,a*d*4),b=g.to
b===$&&A.c("_y")
s=A.u(b,f,0)
b=g.x1
b===$&&A.c("_u")
r=A.u(b,f,0)
b=g.x2
b===$&&A.c("_v")
q=A.u(b,f,0)
p=a+a1
o=B.a.j(a0+1,1)
n=d*4
d=g.rx
d===$&&A.c("_tmpU")
m=A.u(d,f,0)
d=g.ry
d===$&&A.c("_tmpV")
l=A.u(d,f,0)
if(a===0){g.dD(s,f,r,q,r,q,c,f,a0)
k=a1}else{d=g.RG
d===$&&A.c("_tmpY")
g.dD(d,s,m,l,r,q,A.u(c,f,-n),c,a0)
k=a1+1}m.su(0,r.a)
l.su(0,q.a)
for(d=2*n,b=-n,j=a;j+=2,j<p;){m.d=r.d
l.d=q.d
i=r.d
h=g.R8
h.toString
r.d=i+h
q.d+=h
c.d+=d
h=s.d
i=g.p4
i.toString
s.d=h+2*i
g.dD(A.u(s,f,-i),s,m,l,r,q,A.u(c,f,b),c,a0)}d=s.d
b=g.p4
b.toString
s.d=d+b
if(g.Q+p<g.as){d=g.RG
d===$&&A.c("_tmpY")
d.dK(0,a0,s)
g.rx.dK(0,o,r)
g.ry.dK(0,o,q);--k}else if((p&1)===0)g.dD(s,f,r,q,r,q,A.u(c,f,n),f,a0)
return k},
kx(a,b){var s,r,q,p,o,n,m,l,k,j=this,i="_alphaPlane",h=j.b,g=h.a,f=h.b
if(a<0||b<=0||a+b>f)return null
if(a===0){h=g*f
j.b7=new Uint8Array(h)
s=j.bX
r=new A.lt(s,g,f)
q=s.I()
p=r.d=q&3
r.e=B.a.j(q,2)&3
r.f=B.a.j(q,4)&3
r.r=B.a.j(q,6)&3
if(r.gil())if(p===0){if(s.c-s.d<h)r.r=1}else if(p===1){o=new A.c1(B.aF,A.k([],t.J))
o.a=g
o.b=f
h=A.k([],t.nK)
p=A.k([],t.ip)
n=new Uint32Array(2)
m=new A.is(s,n)
n=m.e=J.D(B.o.gu(n),0,null)
l=s.I()
n.$flags&2&&A.b(n)
if(0>=n.length)return A.a(n,0)
n[0]=l
l=s.I()
n.$flags&2&&A.b(n)
if(1>=n.length)return A.a(n,1)
n[1]=l
l=s.I()
n.$flags&2&&A.b(n)
if(2>=n.length)return A.a(n,2)
n[2]=l
l=s.I()
n.$flags&2&&A.b(n)
if(3>=n.length)return A.a(n,3)
n[3]=l
l=s.I()
n.$flags&2&&A.b(n)
if(4>=n.length)return A.a(n,4)
n[4]=l
l=s.I()
n.$flags&2&&A.b(n)
if(5>=n.length)return A.a(n,5)
n[5]=l
l=s.I()
n.$flags&2&&A.b(n)
if(6>=n.length)return A.a(n,6)
n[6]=l
s=s.I()
n.$flags&2&&A.b(n)
if(7>=n.length)return A.a(n,7)
n[7]=s
m.b=!1
p=new A.hH(m,o,h,p)
p.dy=g
p.fr=f
r.x=p
p.cL(g,f,!0)
h=r.x
s=h.ch
p=s.length
if(p===1){if(0>=p)return A.a(s,0)
h=s[0].a===B.cU&&h.lk()}else h=!1
if(h){r.y=!0
h=r.x
s=h.c
k=s.a*s.b
h.db=0
s=B.a.a7(k,4)
s=new Uint8Array(k+(4-s))
h.cy=s
h.cx=J.a2(B.d.gu(s),0,null)}else{r.y=!1
r.x.fb(g)}}else r.r=1
j.cm=r}h=j.cm
if(h!=null)if(!h.w){s=j.b7
s===$&&A.c(i)
if(!h.mX(a,b,s))return null}h=j.b7
h===$&&A.c(i)
return A.w(h,!1,null,a*g)},
lz(a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.fr.b,a4=a2.dy,a5=a2.k1
a5===$&&A.c("_segment")
if(!(a5<4))return A.a(a4,a5)
s=a4[a5]
a5=a2.bI
a5===$&&A.c("_mbData")
a4=a2.y1
if(!(a4<a5.length))return A.a(a5,a4)
r=a5[a4]
q=A.w(r.a,!1,null,0)
a4=a2.k3
a4===$&&A.c("_mbInfo")
if(0>=a4.length)return A.a(a4,0)
p=a4[0]
q.nu(0,q.c-q.d,0)
a4=r.b
a4===$&&A.c("isIntra4x4")
if(!a4){o=A.w(new Int16Array(16),!1,null,0)
a4=a6.b
a5=p.b
if(1>=a3.length)return A.a(a3,1)
n=a2.ec(a7,a3[1],a4+a5,s.b,0,o)
a6.b=p.b=n>0?1:0
if(n>1)a2.mA(o,q)
else{m=B.a.j(J.d(o.a,o.d)+3,3)
for(l=0;l<256;l+=16)J.a1(q.a,q.d+l,m)}k=a3[0]
j=1}else{if(3>=a3.length)return A.a(a3,3)
k=a3[3]
j=0}i=a6.a&15
h=p.a&15
for(g=0,f=0;f<4;++f){e=h&1
for(d=0,c=0;c<4;++c){n=a2.ec(a7,k,e+(i&1),s.a,j,q)
e=n>j?1:0
i=i>>>1|e<<7
a4=J.d(q.a,q.d)!==0?1:0
if(n>3)a4=3
else if(n>1)a4=2
d=d<<2|a4
q.d+=16}i=i>>>4
h=h>>>1|e<<7
g=(g<<8|d)>>>0}b=h>>>4
for(a4=a3.length,a=i,a0=0,a1=0;a1<4;a1+=2){a5=4+a1
i=B.a.az(a6.a,a5)
h=B.a.az(p.a,a5)
for(d=0,f=0;f<2;++f){e=h&1
for(c=0;c<2;++c){if(2>=a4)return A.a(a3,2)
n=a2.ec(a7,a3[2],e+(i&1),s.c,0,q)
e=n>0?1:0
i=i>>>1|e<<3
a5=J.d(q.a,q.d)!==0?1:0
if(n>3)a5=3
else if(n>1)a5=2
d=(d<<2|a5)>>>0
q.d+=16}i=i>>>2
h=h>>>1|e<<5}a0=(a0|B.a.P(d,4*a1))>>>0
a=(a|B.a.P(i<<4>>>0,a1))>>>0
b=(b|B.a.P(h&240,a1))>>>0}a6.a=a
p.a=b
r.e=g
r.f=a0
if((a0&43690)===0)s.toString
return(g|a0)>>>0===0},
mA(a,b){var s,r,q,p,o,n,m,l,k,j,i=new Int32Array(16)
for(s=0;s<4;++s){r=12+s
q=J.d(a.a,a.d+s)+J.d(a.a,a.d+r)
p=4+s
o=8+s
n=J.d(a.a,a.d+p)+J.d(a.a,a.d+o)
m=J.d(a.a,a.d+p)-J.d(a.a,a.d+o)
l=J.d(a.a,a.d+s)-J.d(a.a,a.d+r)
if(!(s<16))return A.a(i,s)
i[s]=q+n
if(!(o<16))return A.a(i,o)
i[o]=q-n
i[p]=l+m
if(!(r<16))return A.a(i,r)
i[r]=l-m}for(k=0,s=0;s<4;++s){r=s*4
if(!(r<16))return A.a(i,r)
j=i[r]+3
p=3+r
if(!(p<16))return A.a(i,p)
p=i[p]
q=j+p
o=1+r
if(!(o<16))return A.a(i,o)
o=i[o]
r=2+r
if(!(r<16))return A.a(i,r)
r=i[r]
n=o+r
m=o-r
l=j-p
p=B.a.j(q+n,3)
J.a1(b.a,b.d+k,p)
p=B.a.j(l+m,3)
J.a1(b.a,b.d+(k+16),p)
p=B.a.j(q-n,3)
J.a1(b.a,b.d+(k+32),p)
p=B.a.j(l-m,3)
J.a1(b.a,b.d+(k+48),p)
k+=64}},
l3(a,b){var s,r,q,p,o,n,m
t.L.a(b)
if(a.ao(b[3])===0)s=a.ao(b[4])===0?2:3+a.ao(b[5])
else if(a.ao(b[6])===0)s=a.ao(b[7])===0?5+a.ao(159):7+2*a.ao(165)+a.ao(145)
else{r=a.ao(b[8])
q=9+r
if(!(q<11))return A.a(b,q)
p=2*r+a.ao(b[q])
if(!(p<4))return A.a(B.bF,p)
o=B.bF[p]
n=o.length
for(s=0,m=0;m<n;++m)s+=s+a.ao(o[m])
s+=3+B.a.P(8,p)}return s},
ec(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j
t.ac.a(b)
t.L.a(d)
s=b.length
if(!(e<s))return A.a(b,e)
r=b[e].a
if(!(c<r.length))return A.a(r,c)
q=r[c]
for(;e<16;e=p){if(a.ao(q[0])===0)return e
while(a.ao(q[1])===0){++e
if(!(e>=0&&e<17))return A.a(B.ay,e)
r=B.ay[e]
if(!(r<s))return A.a(b,r)
r=b[r].a
if(0>=r.length)return A.a(r,0)
q=r[0]
if(e===16)return 16}p=e+1
if(!(p>=0&&p<17))return A.a(B.ay,p)
r=B.ay[p]
if(!(r<s))return A.a(b,r)
o=b[r].a
r=o.length
if(a.ao(q[2])===0){if(1>=r)return A.a(o,1)
q=o[1]
n=1}else{n=this.l3(a,q)
if(2>=r)return A.a(o,2)
q=o[2]}if(!(e>=0&&e<16))return A.a(B.bZ,e)
r=B.bZ[e]
m=a.b
m===$&&A.c("_range")
l=a.ff(B.a.j(m,1))
m=a.b
if(m>>>0!==m||m>=128)return A.a(B.av,m)
k=B.av[m]
a.b=B.c8[m]
m=a.d
m===$&&A.c("_bits")
a.d=m-k
m=l!==0?-n:n
j=d[e>0?1:0]
J.a1(f.a,f.d+r,m*j)}return 16},
lv(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.y1,g=4*h,f=i.go,e=i.id,d=i.bI
d===$&&A.c("_mbData")
if(!(h<d.length))return A.a(d,h)
s=d[h]
h=i.c
h===$&&A.c("br")
h=h.ao(145)===0
s.b=h
if(!h){if(i.c.ao(156)!==0)r=i.c.ao(128)!==0?1:3
else r=i.c.ao(163)!==0?2:0
h=s.c
h.$flags&2&&A.b(h)
h[0]=r
f.toString
B.d.a6(f,g,g+4,r)
B.d.a6(e,0,4,r)}else{q=s.c
for(p=0,o=0;o<4;++o,p=j){r=e[o]
for(n=0;n<4;++n){h=g+n
if(!(h<f.length))return A.a(f,h)
d=f[h]
if(!(d<10))return A.a(B.c0,d)
d=B.c0[d]
if(!(r>=0&&r<10))return A.a(d,r)
m=d[r]
l=i.c.ao(m[0])
if(!(l<18))return A.a(B.at,l)
k=B.at[l]
while(k>0){d=i.c
if(!(k<9))return A.a(m,k)
d=2*k+d.ao(m[k])
if(!(d>=0&&d<18))return A.a(B.at,d)
k=B.at[d]}r=-k
f.$flags&2&&A.b(f)
f[h]=r}j=p+4
f.toString
B.d.av(q,p,j,f,g)
e.$flags&2&&A.b(e)
if(!(o<4))return A.a(e,o)
e[o]=r}}if(i.c.ao(142)===0)h=0
else if(i.c.ao(114)===0)h=2
else h=i.c.ao(183)!==0?1:3
s.d=h}}
A.fr.prototype={
ab(a){var s,r
for(s=0;r=a-1,a>0;a=r)s=(s|B.a.X(this.ao(128),r))>>>0
return s},
cI(a){var s=this.ab(a)
return this.ab(1)===1?-s:s},
ao(a){var s,r=this,q=r.b
q===$&&A.c("_range")
s=r.ff(B.a.j(q*a,8))
if(r.b<=126)r.mo()
return s},
ff(a){var s,r,q,p,o,n=this,m="_value",l=n.d
l===$&&A.c("_bits")
if(l<0){s=n.a
r=s.c
q=s.d
if(r-q>=1){p=s.I()
l=n.c
l===$&&A.c(m)
n.c=(p|l<<8)>>>0
l=n.d+8
n.d=l
o=l}else{if(q<r){l=s.I()
s=n.c
s===$&&A.c(m)
n.c=(l|s<<8)>>>0
s=n.d+8
n.d=s
l=s}else if(!n.e){s=n.c
s===$&&A.c(m)
n.c=s<<8>>>0
l+=8
n.d=l
n.e=!0}o=l}}else o=l
l=n.c
l===$&&A.c(m)
if(B.a.aU(l,o)>a){s=n.b
s===$&&A.c("_range")
r=a+1
n.b=s-r
n.c=l-B.a.X(r,o)
return 1}else{n.b=a
return 0}},
mo(){var s,r=this,q=r.b
q===$&&A.c("_range")
if(!(q>=0&&q<128))return A.a(B.av,q)
s=B.av[q]
r.b=B.c8[q]
q=r.d
q===$&&A.c("_bits")
r.d=q-s}}
A.l7.prototype={
eV(a,b,c,d){var s,r
t.D.a(a)
for(s=0;s<16;++s){r=b+s
if(this.h2(a,r,c,d))this.dk(a,r,c)}},
eU(a,b,c,d){var s,r
t.D.a(a)
for(s=0;s<16;++s){r=b+s*c
if(this.h2(a,r,1,d))this.dk(a,r,1)}},
iV(a,b,c,d){var s
t.D.a(a)
for(s=1;s<=3;++s)this.eV(a,b+4*s*c,c,d)},
iU(a,b,c,d){var s
t.D.a(a)
for(s=1;s<=3;++s)this.eU(a,b+4*s,c,d)},
nO(a,b,c,d,e,f){var s
t.D.a(a)
for(s=1;s<=3;++s)this.ct(a,b+4*s*c,c,1,16,d,e,f)},
ne(a,b,c,d,e,f){var s
t.D.a(a)
for(s=1;s<=3;++s)this.ct(a,b+4*s,1,c,16,d,e,f)},
cu(a5,a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
t.D.a(a5)
for(s=3*a7,r=a5.length,q=2*a7,p=a4.c,o=a4.e,n=a5.$flags|0,m=0;m<a9;++m,a6+=a8)if(a4.h3(a5,a6,a7,b0,b1))if(a4.fT(a5,a6,a7,b2))a4.dk(a5,a6,a7)
else{l=a6-s
if(!(l>=0&&l<r))return A.a(a5,l)
k=a5[l]
j=a6-q
if(!(j>=0&&j<r))return A.a(a5,j)
i=a5[j]
h=a6-a7
if(!(h>=0&&h<r))return A.a(a5,h)
g=a5[h]
if(!(a6>=0&&a6<r))return A.a(a5,a6)
f=a5[a6]
e=a6+a7
if(!(e<r))return A.a(a5,e)
d=a5[e]
c=a6+q
if(!(c<r))return A.a(a5,c)
b=a5[c]
a=1020+i-d
if(!(a>=0&&a<2041))return A.a(p,a)
a=1020+3*(f-g)+p[a]
if(!(a>=0&&a<2041))return A.a(p,a)
a0=p[a]
a1=B.a.j(27*a0+63+3456,7)-27
a2=B.a.j(18*a0+63+2304,7)-18
a3=B.a.j(9*a0+63+1152,7)-9
a=255+k+a3
if(!(a<766))return A.a(o,a)
a=o[a]
n&2&&A.b(a5)
a5[l]=a
a=255+i+a2
if(!(a<766))return A.a(o,a)
a5[j]=o[a]
a=255+g+a1
if(!(a<766))return A.a(o,a)
a5[h]=o[a]
a=255+f-a1
if(!(a>=0&&a<766))return A.a(o,a)
a5[a6]=o[a]
a=255+d-a2
if(!(a>=0&&a<766))return A.a(o,a)
a5[e]=o[a]
a=255+b-a3
if(!(a>=0&&a<766))return A.a(o,a)
a5[c]=o[a]}},
ct(a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this
t.D.a(a0)
for(s=2*a2,r=a0.length,q=a.d,p=a.e,o=a0.$flags|0,n=0;n<a4;++n,a1+=a3)if(a.h3(a0,a1,a2,a5,a6))if(a.fT(a0,a1,a2,a7))a.dk(a0,a1,a2)
else{m=a1-s
if(!(m>=0&&m<r))return A.a(a0,m)
l=a0[m]
k=a1-a2
if(!(k>=0&&k<r))return A.a(a0,k)
j=a0[k]
if(!(a1>=0&&a1<r))return A.a(a0,a1)
i=a0[a1]
h=a1+a2
if(!(h<r))return A.a(a0,h)
g=a0[h]
f=3*(i-j)
e=B.a.j(f+4+1024,3)-128+112
if(!(e>=0&&e<225))return A.a(q,e)
d=q[e]
e=B.a.j(f+3+1024,3)-128+112
if(!(e>=0&&e<225))return A.a(q,e)
c=q[e]
b=B.a.j(d+1+16,1)-8
e=255+l+b
if(!(e<766))return A.a(p,e)
e=p[e]
o&2&&A.b(a0)
a0[m]=e
e=255+j+c
if(!(e>=0&&e<766))return A.a(p,e)
a0[k]=p[e]
e=255+i-d
if(!(e>=0&&e<766))return A.a(p,e)
a0[a1]=p[e]
e=255+g-b
if(!(e>=0&&e<766))return A.a(p,e)
a0[h]=p[e]}},
dk(a,b,c){var s,r,q,p,o,n,m,l,k
t.D.a(a)
s=b-2*c
r=a.length
if(!(s>=0&&s<r))return A.a(a,s)
q=a[s]
s=b-c
if(!(s>=0&&s<r))return A.a(a,s)
p=a[s]
if(!(b>=0&&b<r))return A.a(a,b)
o=a[b]
n=b+c
if(!(n<r))return A.a(a,n)
r=this.c
n=1020+q-a[n]
if(!(n>=0&&n<2041))return A.a(r,n)
m=3*(o-p)+r[n]
n=this.d
r=B.a.j(m+4+1024,3)-128+112
if(!(r>=0&&r<225))return A.a(n,r)
l=n[r]
r=B.a.j(m+3+1024,3)-128+112
if(!(r>=0&&r<225))return A.a(n,r)
k=this.e
r=255+p+n[r]
if(!(r>=0&&r<766))return A.a(k,r)
r=k[r]
a.$flags&2&&A.b(a)
a[s]=r
r=255+o-l
if(!(r>=0&&r<766))return A.a(k,r)
a[b]=k[r]},
fT(a,b,c,d){var s,r,q,p,o,n
t.D.a(a)
s=b-2*c
r=a.length
if(!(s>=0&&s<r))return A.a(a,s)
q=a[s]
s=b-c
if(!(s>=0&&s<r))return A.a(a,s)
p=a[s]
if(!(b>=0&&b<r))return A.a(a,b)
o=a[b]
s=b+c
if(!(s<r))return A.a(a,s)
n=a[s]
s=this.a
r=255+q-p
if(!(r>=0&&r<511))return A.a(s,r)
if(s[r]<=d){r=255+n-o
if(!(r>=0&&r<511))return A.a(s,r)
r=s[r]>d
s=r}else s=!0
return s},
h2(a,b,c,d){var s,r,q,p,o,n,m
t.D.a(a)
s=b-2*c
r=a.length
if(!(s>=0&&s<r))return A.a(a,s)
q=a[s]
s=b-c
if(!(s>=0&&s<r))return A.a(a,s)
p=a[s]
if(!(b>=0&&b<r))return A.a(a,b)
o=a[b]
s=b+c
if(!(s<r))return A.a(a,s)
n=a[s]
s=this.a
r=255+p-o
if(!(r>=0&&r<511))return A.a(s,r)
r=s[r]
s=this.b
m=255+q-n
if(!(m>=0&&m<511))return A.a(s,m)
return 2*r+s[m]<=d},
h3(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g
t.D.a(a)
s=b-4*c
r=a.length
if(!(s>=0&&s<r))return A.a(a,s)
q=a[s]
s=3*c
p=b-s
if(!(p>=0&&p<r))return A.a(a,p)
o=a[p]
p=2*c
n=b-p
if(!(n>=0&&n<r))return A.a(a,n)
m=a[n]
n=b-c
if(!(n>=0&&n<r))return A.a(a,n)
l=a[n]
if(!(b>=0&&b<r))return A.a(a,b)
k=a[b]
n=b+c
if(!(n<r))return A.a(a,n)
j=a[n]
p=b+p
if(!(p<r))return A.a(a,p)
i=a[p]
s=b+s
if(!(s<r))return A.a(a,s)
h=a[s]
s=this.a
r=255+l-k
if(!(r>=0&&r<511))return A.a(s,r)
r=s[r]
p=this.b
n=255+m
g=n-j
if(!(g>=0&&g<511))return A.a(p,g)
if(2*r+p[g]>d)return!1
r=255+q-o
if(!(r>=0&&r<511))return A.a(s,r)
p=!1
if(s[r]<=e){r=255+o-m
if(!(r>=0&&r<511))return A.a(s,r)
if(s[r]<=e){r=n-l
if(!(r>=0&&r<511))return A.a(s,r)
if(s[r]<=e){r=255+h-i
if(!(r>=0&&r<511))return A.a(s,r)
if(s[r]<=e){r=255+i-j
if(!(r>=0&&r<511))return A.a(s,r)
if(s[r]<=e){r=255+j-k
if(!(r>=0&&r<511))return A.a(s,r)
r=s[r]<=e
s=r}else s=p}else s=p}else s=p}else s=p}else s=p
return s},
bO(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=t.m6.a(a.a),d=t.D.a(a0.a),c=this.f,b=a.d
for(s=e.length,r=c.$flags|0,q=0,p=0;p<4;++p){if(!(b>=0&&b<s))return A.a(e,b)
o=e[b]
n=b+8
if(!(n<s))return A.a(e,n)
n=e[n]
m=o+n
l=o-n
n=b+4
if(!(n<s))return A.a(e,n)
n=e[n]
o=B.a.j(n*35468+1073741824,16)
k=b+12
if(!(k<s))return A.a(e,k)
k=e[k]
j=o-16384-(B.a.j(k*85627+1073741824,16)-16384)
i=B.a.j(n*85627+1073741824,16)-16384+(B.a.j(k*35468+1073741824,16)-16384)
h=q+1
r&2&&A.b(c)
if(!(q<16))return A.a(c,q)
c[q]=m+i
q=h+1
if(!(h<16))return A.a(c,h)
c[h]=l+j
h=q+1
if(!(q<16))return A.a(c,q)
c[q]=l-j
q=h+1
if(!(h<16))return A.a(c,h)
c[h]=m-i;++b}g=a0.d
for(s=d.$flags|0,r=d.length,q=0,p=0;p<4;++p){if(!(q<16))return A.a(c,q)
f=c[q]+4
o=q+8
if(!(o<16))return A.a(c,o)
o=c[o]
m=f+o
l=f-o
o=q+4
if(!(o<16))return A.a(c,o)
o=c[o]
n=B.a.j(o*35468+1073741824,16)
k=q+12
if(!(k<16))return A.a(c,k)
k=c[k]
j=n-16384-(B.a.j(k*85627+1073741824,16)-16384)
i=B.a.j(o*85627+1073741824,16)-16384+(B.a.j(k*35468+1073741824,16)-16384)
if(!(g>=0&&g<r))return A.a(d,g)
k=d[g]+(B.a.j(m+i+65536,3)-8192)
if((k&-256)>>>0===0)o=k
else o=k<0?0:255
s&2&&A.b(d)
d[g]=o
o=g+1
if(!(o<r))return A.a(d,o)
n=d[o]+(B.a.j(l+j+65536,3)-8192)
if(!((n&-256)>>>0===0))n=n<0?0:255
d[o]=n
n=g+2
if(!(n<r))return A.a(d,n)
o=d[n]+(B.a.j(l-j+65536,3)-8192)
if(!((o&-256)>>>0===0))o=o<0?0:255
d[n]=o
o=g+3
if(!(o<r))return A.a(d,o)
n=d[o]+(B.a.j(m-i+65536,3)-8192)
if(!((n&-256)>>>0===0))n=n<0?0:255
d[o]=n;++q
g+=32}},
nL(a,b,c){this.bO(a,b)
if(c)this.bO(A.u(a,null,16),A.u(b,null,4))},
d8(a,b){var s,r,q,p,o,n
for(s=J.d(a.a,a.d)+4+65536,r=0;r<4;++r)for(q=r*32,p=0;p<4;++p){o=p+q
n=J.d(b.a,b.d+o)+(B.a.j(s,3)-8192)
if(!((n&-256)>>>0===0))n=n<0?0:255
J.a1(b.a,b.d+o,n)}},
iD(a,b){var s=this,r=null
if(J.d(a.a,a.d)!==0)s.d8(a,b)
if(J.d(a.a,a.d+16)!==0)s.d8(A.u(a,r,16),A.u(b,r,4))
if(J.d(a.a,a.d+32)!==0)s.d8(A.u(a,r,32),A.u(b,r,128))
if(J.d(a.a,a.d+48)!==0)s.d8(A.u(a,r,48),A.u(b,r,132))}}
A.le.prototype={}
A.lq.prototype={}
A.ls.prototype={}
A.fq.prototype={}
A.lr.prototype={}
A.l8.prototype={}
A.bZ.prototype={}
A.fw.prototype={}
A.iw.prototype={}
A.fx.prototype={}
A.fy.prototype={}
A.fs.prototype={
cl(){var s,r,q,p,o=this,n=o.b
if(n.aE(8)!==47)return!1
s=n.aE(14)+1
r=n.aE(14)+1
q=n.aE(1)
o.dy=s
o.fr=r
p=o.c
p.f=B.aG
p.a=s
p.b=r
p.d=q!==0
if(n.aE(3)!==0)return!1
return!0},
bW(){var s,r,q,p,o,n,m=this,l=null
m.f=0
if(!m.cl())return l
m.cL(m.dy,m.fr,!0)
m.fb(m.dy)
s=m.dy
m.d=A.R(l,l,B.e,0,B.j,m.fr,l,0,4,l,B.e,s,!1)
s=m.cx
s.toString
r=m.c
q=r.a
p=r.b
if(!m.e1(s,q,p,p,m.glJ()))return l
s=r.w
if(s.length!==0){o=A.w(new A.ag(s),!1,l,0)
s=m.d
s.toString
s.e=A.n7(o)}n=r.r
if(n!=null)m.d.c=new A.bM("ICC_PROFILE",B.R,n)
return m.d},
fb(a){var s,r=this,q=r.c
q=q.a*q.b+a
s=new Uint32Array(q+a*16)
r.cx=s
r.cy=J.D(B.o.gu(s),0,null)
r.db=q
return!0},
mc(a){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=l.b
r=s.aE(2)
q=l.CW
p=B.a.P(1,r)
if((q&p)>>>0!==0)return!1
l.CW=(q|p)>>>0
o=new A.iv(B.cT)
B.c.C(l.ch,o)
if(!(r<4))return A.a(B.cg,r)
q=B.cg[r]
o.a=q
o.b=a[0]
o.c=a[1]
switch(q.a){case 0:case 1:s=s.aE(3)+2
o.e=s
o.d=l.cL(A.cn(o.b,s),A.cn(o.c,o.e),!1)
break
case 3:n=s.aE(8)+1
if(n>16)m=0
else if(n>4)m=1
else{s=n>2?2:3
m=s}B.c.i(a,0,A.cn(o.b,m))
o.e=m
o.d=l.cL(n,1,!1)
l.kM(n,o)
break
case 2:break}return!0},
cL(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(c)for(s=k.b,r=t.t,q=b,p=a;s.aE(1)!==0;){o=A.k([p,q],r)
if(!k.mc(o))throw A.e(A.j("Invalid Transform"))
p=o[0]
q=o[1]}else{q=b
p=a}s=k.b
if(s.aE(1)!==0){n=s.aE(4)
if(!(n>=1&&n<=11))throw A.e(A.j("Invalid Color Cache"))}else n=0
if(!k.m0(p,q,n,c))throw A.e(A.j("Invalid Huffman Codes"))
if(n>0){s=B.a.P(1,n)
k.w=s
k.x=new A.lj(new Uint32Array(s),32-n)}else k.w=0
s=k.c
s.a=p
s.b=q
m=k.z
k.Q=A.cn(p,m)
k.y=m===0?4294967295:B.a.P(1,m)-1
if(c){k.f=0
return null}l=new Uint32Array(p*q)
if(!k.e1(l,p,q,q,null))throw A.e(A.j("Failed to decode image data."))
k.f=0
return l},
e1(b6,b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=506832829
t.ec.a(c0)
s=b4.f
r=B.a.U(s,b7)
q=B.a.a7(s,b7)
p=b7*b8
o=b7*b9
if(s>=o){if(c0!=null)c0.$2(b9,!1)
return!0}n=b4.fL(q,r)
m=b4.w
l=280+m
k=m>0?b4.x:null
j=b4.y
for(m=b6.length,i=b4.b,h=c0!=null,g=b6.$flags|0,f=s;f<o;){if((q&j)>>>0===0){e=b4.cN(b4.as,b4.Q,b4.z,q,r)
d=b4.ax
if(!(e<d.length))return A.a(d,e)
n=d[e]}c=0
if(n.d){d=n.c
g&2&&A.b(b6)
if(!(f>=0&&f<m))return A.a(b6,f)
b6[f]=d;++f;++q
if(q>=b7){++r
if(h&&r<=b9)c0.$2(r,!0)
if(k!=null)for(d=k.a,b=k.b,a=d.$flags|0;s<f;){if(!(s>=0&&s<m))return A.a(b6,s)
a0=b6[s]
a1=B.a.a3(A.cr(a0,b5),b)
a&2&&A.b(d)
if(!(a1<d.length))return A.a(d,a1)
d[a1]=a0;++s}q=c}continue}if(i.a>=32)i.ci()
if(n.e){a2=i.d6()&63
d=n.giq()
if(!(a2<d.length))return A.a(d,a2)
a3=d[a2]
d=a3.a
b=i.a
if(d<256){i.a=b+d
d=a3.b
g&2&&A.b(b6)
if(!(f>=0&&f<m))return A.a(b6,f)
b6[f]=d
a4=0}else{i.a=b+(d-256)
a4=a3.b}if(i.b)break
if(a4===0){++f;++q
if(q>=b7){++r
if(h&&r<=b9)c0.$2(r,!0)
if(k!=null)for(d=k.a,b=k.b,a=d.$flags|0;s<f;){if(!(s>=0&&s<m))return A.a(b6,s)
a0=b6[s]
a1=B.a.a3(A.cr(a0,b5),b)
a&2&&A.b(d)
if(!(a1<d.length))return A.a(d,a1)
d[a1]=a0;++s}q=c}continue}}else a4=n.co(0,i)
if(a4<256){if(n.b){d=n.c
g&2&&A.b(b6)
if(!(f>=0&&f<m))return A.a(b6,f)
b6[f]=(d|a4<<8)>>>0}else{a5=n.co(1,i)
if(i.a>=32)i.ci()
a6=A.qu(n.co(2,i),a4,a5,n.co(3,i))
g&2&&A.b(b6)
if(!(f>=0&&f<m))return A.a(b6,f)
b6[f]=a6}++f;++q
if(q>=b7){++r
if(h&&r<=b9)c0.$2(r,!0)
if(k!=null)for(d=k.a,b=k.b,a=d.$flags|0;s<f;){if(!(s>=0&&s<m))return A.a(b6,s)
a0=b6[s]
a1=B.a.a3(A.cr(a0,b5),b)
a&2&&A.b(d)
if(!(a1<d.length))return A.a(d,a1)
d[a1]=a0;++s}q=c}}else if(a4<280){a7=b4.dq(a4-256)
a8=n.co(4,i)
if(i.a>=32)i.ci()
a9=b4.h4(b7,b4.dq(a8))
if(f<a9||p-f<a7)return!1
else{b0=f-a9
for(b1=0;b1<a7;++b1){d=f+b1
b=b0+b1
if(!(b>=0&&b<m))return A.a(b6,b)
b=b6[b]
g&2&&A.b(b6)
if(!(d>=0&&d<m))return A.a(b6,d)
b6[d]=b}}f+=a7
q+=a7
while(q>=b7){q-=b7;++r
if(h&&r<=b9)c0.$2(r,!0)}if((q&j)>>>0!==0){e=b4.cN(b4.as,b4.Q,b4.z,q,r)
d=b4.ax
if(!(e<d.length))return A.a(d,e)
n=d[e]}if(k!=null)for(d=k.a,b=k.b,a=d.$flags|0;s<f;){if(!(s>=0&&s<m))return A.a(b6,s)
a0=b6[s]
a1=B.a.a3(A.cr(a0,b5),b)
a&2&&A.b(d)
if(!(a1<d.length))return A.a(d,a1)
d[a1]=a0;++s}}else if(a4<l){b2=a4-280
while(s<f){k.toString
if(!(s>=0&&s<m))return A.a(b6,s)
d=b6[s]
b=k.a
a=B.a.a3(A.cr(d,b5),k.b)
b.$flags&2&&A.b(b)
if(!(a<b.length))return A.a(b,a)
b[a]=d;++s}d=k.a
b=d.length
if(!(b2<b))return A.a(d,b2)
a=d[b2]
g&2&&A.b(b6)
if(!(f>=0&&f<m))return A.a(b6,f)
b6[f]=a;++f;++q
if(q>=b7){++r
if(h&&r<=b9)c0.$2(r,!0)
for(a=k.b,a0=d.$flags|0;s<f;){if(!(s>=0&&s<m))return A.a(b6,s)
a1=b6[s]
b3=B.a.a3(A.cr(a1,b5),a)
a0&2&&A.b(d)
if(!(b3<b))return A.a(d,b3)
d[b3]=a1;++s}q=c}}else return!1}if(h)c0.$2(r>b9?b9:r,!1)
b4.f=f
return!0},
lk(){var s,r,q,p,o,n,m,l
if(this.w>0)return!1
for(s=this.at,r=this.ax,q=r.length,p=0;p<s;++p){if(!(p<q))return A.a(r,p)
o=r[p].a
n=o.length
if(1>=n)return A.a(o,1)
m=o[1]
l=m.a
m=m.b
if(!(m<l.length))return A.a(l,m)
if((l[m]&255)>0)return!1
if(2>=n)return A.a(o,2)
m=o[2]
l=m.a
m=m.b
if(!(m<l.length))return A.a(l,m)
if((l[m]&255)>0)return!1
if(3>=n)return A.a(o,3)
n=o[3]
m=n.a
n=n.b
if(!(n<m.length))return A.a(m,n)
if((m[n]&255)>0)return!1}return!0},
kP(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(b&&B.a.a7(a,16)!==0)return
s=g.r
r=a-s
q=g.dy
p=q*s
while(r>0){o=r>16?16:r
n=q*o
m=q*s
l=g.db
g.fc(s,o,p)
for(q=g.dx,k=g.cx,j=0;j<n;++j){q.toString
i=m+j
h=l+j
if(!(h<k.length))return A.a(k,h)
h=k[h]
q.$flags&2&&A.b(q)
if(!(i>=0&&i<q.length))return A.a(q,i)
q[i]=h>>>8&255}r-=o
q=g.dy
p+=o*q
s+=o}g.r=a},
k9(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="_pixels8",d=f.f,c=B.a.U(d,a1),b=B.a.a7(d,a1),a=a1*a2,a0=a1*a3
if(d>=a0){f.dm(c)
return!0}s=f.fL(b,c)
r=f.y
q=f.b
for(;;){if(!(!q.b&&d<a0))break
if((b&r)>>>0===0){p=f.cN(f.as,f.Q,f.z,b,c)
o=f.ax
if(!(p<o.length))return A.a(o,p)
s=o[p]}if(q.a>=32)q.ci()
n=s.co(0,q)
if(n<256){o=f.cy
o===$&&A.c(e)
o.$flags&2&&A.b(o)
if(!(d>=0&&d<o.length))return A.a(o,d)
o[d]=n;++d;++b
if(b>=a1){++c
if(B.a.a7(c,16)===0)f.dm(c)
b=0}}else if(n<280){m=f.dq(n-256)
l=s.co(4,q)
if(q.a>=32)q.ci()
k=f.h4(a1,f.dq(l))
if(d>=k&&a-d>=m)for(o=f.cy,j=0;j<m;++j){o===$&&A.c(e)
i=d+j
h=i-k
g=o.length
if(!(h>=0&&h<g))return A.a(o,h)
h=o[h]
o.$flags&2&&A.b(o)
if(!(i>=0&&i<g))return A.a(o,i)
o[i]=h}else{f.f=d
return!0}d+=m
b+=m
while(b>=a1){b-=a1;++c
if(B.a.a7(c,16)===0)f.dm(c)}if(d<a0&&(b&r)>>>0!==0){p=f.cN(f.as,f.Q,f.z,b,c)
o=f.ax
if(!(p<o.length))return A.a(o,p)
s=o[p]}}else return!1}f.dm(c)
f.f=d
return!0},
dm(a){var s,r,q=this,p=q.r,o=a-p,n=q.cy
n===$&&A.c("_pixels8")
s=A.w(n,!1,null,q.c.a*p)
if(o>0){n=q.dx
n.toString
r=A.w(n,!1,null,q.dy*p)
n=q.ch
if(0>=n.length)return A.a(n,0)
n[0].mS(p,p+o,s,r)}q.r=a},
lK(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.c.a,f=h.r
if(b)if(B.a.a7(a,16)!==0)return
s=a-f
if(s<=0){h.r=a
return}h.fc(f,s,g*f)
g=h.cx
g.toString
r=h.d.Z()
f=h.r
q=h.dy
p=f*q*4
for(o=h.db,f=g.length,n=r.$flags|0,m=0;m<s;++m)for(l=0;l<q;++l,++o){if(!(o>=0&&o<f))return A.a(g,o)
k=g[o]
j=p+1
n&2&&A.b(r)
i=r.length
if(!(p>=0&&p<i))return A.a(r,p)
r[p]=k>>>16&255
p=j+1
if(!(j>=0&&j<i))return A.a(r,j)
r[j]=k>>>8&255
j=p+1
if(!(p>=0&&p<i))return A.a(r,p)
r[p]=k&255
p=j+1
if(!(j>=0&&j<i))return A.a(r,j)
r[j]=k>>>24&255}h.r=a},
fc(a,b,c){var s,r=this,q=r.ch,p=q.length,o=r.c.a,n=a+b,m=r.db,l=r.cx
l.toString
B.o.av(l,m,m+o*b,l,c)
for(;s=p-1,p>0;p=s){if(!(s>=0&&s<q.length))return A.a(q,s)
o=q[s]
l=r.cx
l.toString
o.np(a,n,l,m,l,m)}},
m0(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=1,c=null
if(a1&&e.b.aE(1)!==0){s=2+e.b.aE(3)
r=A.cn(a,s)
q=A.cn(b,s)
p=r*q
o=e.cL(r,q,!1)
if(o==null)return!1
e.z=s
for(n=o.length,m=o.$flags|0,l=d,k=0;k<p;++k){if(!(k<n))return A.a(o,k)
j=o[k]>>>8&65535
m&2&&A.b(o)
o[k]=j
if(j>=l)l=j+1}if(l>1){c=new Int32Array(l)
B.u.a6(c,0,l,-1)
for(d=0,k=0;k<p;++k){if(!(k<n))return A.a(o,k)
i=o[k]
if(!(i<l))return A.a(c,i)
if(c[i]===-1){h=d+1
c[i]=d
d=h}g=c[i]
m&2&&A.b(o)
o[k]=g}}else d=l}else{o=null
l=1}if(e.b.b)return!1
f=e.m1(a0,d,l,c)
if(f==null)return!1
e.as=o
e.at=d
e.ax=f
return!0},
ep(a,b,c,d,e,f){var s=d
do{s-=c
a.a2(b+s,e,f)}while(s>0)},
lo(a,b,c){var s=B.a.X(1,b-c)
while(b<15){s-=a[b]
if(s<=0)break;++b
s=s<<1>>>0}return b-c},
fP(a,b){var s=B.a.X(1,b-1)
while((a&s)>>>0!==0)s=s>>>1
return s!==0?((a&s-1)>>>0)+s:a},
hy(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=B.a.P(1,a6),a3=new Int32Array(16),a4=new Int32Array(16)
for(s=a7.length,r=0;r<a8;++r){if(!(r<s))return A.a(a7,r)
q=a7[r]
if(q>15)return 0
if(!(q>=0))return A.a(a3,q)
p=a3[q]
if(!(q<16))return A.a(a3,q)
a3[q]=p+1}if(a3[0]===a8)return 0
if(1>=16)return A.a(a4,1)
a4[1]=0
for(o=1;o<15;o=n){q=a3[o]
if(q>B.a.P(1,o))return 0
n=o+1
p=a4[o]
if(!(n<16))return A.a(a4,n)
a4[n]=p+q}for(q=a9!=null,r=0;r<a8;++r){if(!(r<s))return A.a(a7,r)
m=a7[r]
if(m>0)if(q){if(!(m<16))return A.a(a4,m)
p=a4[m]
if(p>=a8)return 0
if(!(m<16))return A.a(a4,m)
a4[m]=p+1
a9.$flags&2&&A.b(a9)
if(!(p>=0&&p<a9.length))return A.a(a9,p)
a9[p]=r}else{if(!(m<16))return A.a(a4,m)
p=a4[m]
if(!(m<16))return A.a(a4,m)
a4[m]=p+1}}if(a4[15]===1){if(q){a5.toString
if(0>=a9.length)return A.a(a9,0)
a1.ep(a5,0,1,a2,0,a9[0])}return a2}l=a2-1
for(k=0,j=1,i=1,r=0,o=1,h=2;o<=a6;++o,h=h<<1>>>0){i=i<<1>>>0
j+=i
if(!(o<16))return A.a(a3,o)
i-=a3[o]
if(i<0)return 0
if(a5==null)continue
g=o&255
while(a3[o]>0){f=r+1
if(!(r>=0&&r<a9.length))return A.a(a9,r)
a1.ep(a5,k,h,a2,g,a9[r])
k=a1.fP(k,o)
s=a3[o]
if(!(o<16))return A.a(a3,o)
a3[o]=s-1
r=f}}for(o=a6+1,s=a5!=null,e=a2,d=0,c=4294967295,h=2;o<=15;++o,h=h<<1>>>0){i=i<<1>>>0
j+=i
i-=a3[o]
if(i<0)return 0
g=o-a6&255
while(a3[o]>0){b=(k&l)>>>0
if(b!==c){if(s)d+=e
a=a1.lo(a3,o,a6)
e=B.a.X(1,a)
a2+=e
if(s){q=a5.a
p=a5.b+b
q.$flags&2&&A.b(q)
if(!(p>=0&&p<q.length))return A.a(q,p)
q[p]=(d-b<<8|a+a6&255)>>>0}c=b}if(s){f=r+1
if(!(r>=0&&r<a9.length))return A.a(a9,r)
a0=a9[r]
a1.ep(a5,d+B.a.az(k,a6),h,e,g,a0)
r=f}k=a1.fP(k,o)
q=a3[o]
if(!(o<16))return A.a(a3,o)
a3[o]=q-1}}if(j!==2*a4[15]-1)return 0
return a2},
hz(a,b,c,d){var s,r,q,p,o,n=this.hy(null,b,c,d,null)
if(n===0||a==null)return n
s=a.b
r=s.d
q=s.e
if(r+n>=q){p=new A.eC()
if(n>q)q=n
s=new Int32Array(q)
p.e=q
p.b=p.a=new A.cM(s,0)
a.b=p
s=p}o=new Uint16Array(d)
this.hy(s.b,b,c,d,o)
return n},
m_(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=new A.ho(new A.eC())
b.f3(128)
if(this.hz(b,7,a,19)===0)return!1
s=this.b
if(s.aE(1)!==0){r=2+s.aE(2+2*s.aE(3))
if(r>a0)return!1}else r=a0
for(q=8,p=0;p<a0;r=o){o=r-1
if(r===0)break
if(s.a>=32)s.ci()
n=b.b.a
n.toString
m=s.d6()
l=s.a
k=n.a
m=n.b+(m&127)
if(!(m<k.length))return A.a(k,m)
m=k[m]
s.a=l+(m&255)
j=B.a.j(m,8)
if(j<16){i=p+1
a1.$flags&2&&A.b(a1)
if(!(p>=0&&p<a1.length))return A.a(a1,p)
a1[p]=j
if(j!==0)q=j
p=i}else{h=j-16
if(!(h<3))return A.a(B.bB,h)
g=B.bB[h]
f=B.ey[h]
e=s.aE(g)+f
if(p+e>a0)return!1
d=j===16?q:0
for(n=a1.$flags|0;c=e-1,e>0;e=c,p=i){i=p+1
n&2&&A.b(a1)
if(!(p>=0&&p<a1.length))return A.a(a1,p)
a1[p]=d}}}return!0},
ha(a,b,c){var s,r,q,p,o,n,m,l=this.b,k=l.aE(1)
B.u.a6(b,0,a,0)
if(k!==0){s=l.aE(1)
r=l.aE(l.aE(1)===0?1:8)
b.$flags&2&&A.b(b)
q=b.length
if(!(r<q))return A.a(b,r)
b[r]=1
if(s+1===2){r=l.aE(8)
if(!(r<q))return A.a(b,r)
b[r]=1}p=!0}else{o=new Int32Array(19)
n=l.aE(4)+4
for(m=0;m<n;++m){if(!(m<19))return A.a(B.as,m)
s=B.as[m]
q=l.aE(3)
if(!(s<19))return A.a(o,s)
o[s]=q}p=this.m_(o,a,b)}return p&&!l.b?this.hz(c,8,b,a):0},
de(a,b,c,d){var s=a.ew(b)
d.a+=s
d.b=(d.b|B.a.P(a.eK(b),c))>>>0
return s},
jH(a){var s,r,q,p,o,n,m,l,k=this
for(s=a.a,r=s.length,q=0;q<64;++q){p=a.giq()
if(!(q<p.length))return A.a(p,q)
o=p[q]
if(0>=r)return A.a(s,0)
n=s[0]
p=n.a
m=n.b+q
if(!(m<p.length))return A.a(p,m)
m=p[m]
p=B.a.j(m,8)
if(p>=256){o.a=(m&255)+256
o.b=p}else{o.b=o.a=0
l=B.a.az(q,k.de(n,q,8,o))
if(1>=r)return A.a(s,1)
l=B.a.az(l,k.de(s[1],l,16,o))
if(2>=r)return A.a(s,2)
l=B.a.az(l,k.de(s[2],l,0,o))
if(3>=r)return A.a(s,3)
B.a.az(l,k.de(s[3],l,24,o))}}},
m1(a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=null,a7=a9>0,a8=280+(a7?B.a.P(1,a9):0)
if(!(a9<12))return A.a(B.bK,a9)
s=B.bK[a9]
r=b2==null
if(r&&b0!==b1)return a6
q=new Int32Array(a8)
p=J.aj(b0,t.co)
for(o=0;o<b0;++o)p[o]=A.rJ()
n=new A.ho(new A.eC())
n.f3(Math.min(b0,16)*s)
a5.ay=n
for(n=!r,m=0;m<b1;++m){if(n){if(!(m<b2.length))return A.a(b2,m)
l=b2[m]===-1}else l=!1
if(l)for(k=0;k<5;++k){j=B.bM[k]
if(a5.ha(k===0&&a7?j+B.a.P(1,a9):j,q,a6)===0)return a6}else{if(r)l=m
else{if(!(m<b2.length))return A.a(b2,m)
l=b2[m]}if(!(l>=0&&l<b0))return A.a(p,l)
i=p[l]
h=i.a
for(l=h.length,g=0,f=!0,e=0,k=0;k<5;++k){j=B.bM[k]
if(k===0&&a7)j+=B.a.P(1,a9)
d=a5.ha(j,q,a5.ay)
c=a5.ay.b.b
c.toString
B.c.i(h,k,c)
if(d===0)return a6
if(f&&B.iZ[k]===1){if(!(k<l))return A.a(h,k)
c=h[k]
b=c.a
c=c.b
if(!(c<b.length))return A.a(b,c)
f=(b[c]&255)===0}if(!(k<l))return A.a(h,k)
c=h[k]
b=c.a
c=c.b
if(!(c<b.length))return A.a(b,c)
e+=b[c]&255
c=a5.ay.b
c.d+=d
b=c.b
c.b=new A.cM(b.a,b.b+d)
if(k<=3){a=q[0]
for(a0=1;a0<j;++a0){if(!(a0<a8))return A.a(q,a0)
a1=q[a0]
if(a1>a)a=a1}g+=a}}i.b=f
i.d=!1
c=!1
if(f){if(1>=l)return A.a(h,1)
b=h[1]
a2=b.a
b=b.b
if(!(b<a2.length))return A.a(a2,b)
a3=B.a.j(a2[b],8)
if(2>=l)return A.a(h,2)
b=h[2]
a2=b.a
b=b.b
if(!(b<a2.length))return A.a(a2,b)
a4=B.a.j(a2[b],8)
if(3>=l)return A.a(h,3)
l=h[3]
b=l.a
l=l.b
if(!(l<b.length))return A.a(b,l)
l=(B.a.j(b[l],8)<<24|a3<<16|a4)>>>0
i.c=l
if(e===0){c=h[0]
b=c.a
c=c.b
if(!(c<b.length))return A.a(b,c)
c=B.a.j(b[c],8)<256}if(c){i.d=!0
b=h[0]
a2=b.a
b=b.b
if(!(b<a2.length))return A.a(a2,b)
i.c=(l|B.a.j(a2[b],8)<<8)>>>0}l=c}else l=c
l=!l&&g<6
i.e=l
if(l)a5.jH(i)}}return p},
dq(a){var s
if(a<4)return a+1
s=B.a.j(a-2,1)
return B.a.P(2+(a&1),s)+this.b.aE(s)+1},
h4(a,b){var s,r,q
if(b>120)return b-120
else{s=b-1
if(!(s>=0))return A.a(B.bN,s)
r=B.bN[s]
q=(r>>>4)*a+(8-(r&15))
return q>=1?q:1}},
kM(a,b){var s,r,q,p,o,n,m,l,k=B.a.P(1,B.a.az(8,b.e)),j=new Uint32Array(k),i=b.d
i.toString
s=J.D(B.o.gu(i),0,null)
r=J.D(B.o.gu(j),0,null)
i=b.d
if(0>=i.length)return A.a(i,0)
i=i[0]
if(0>=k)return A.a(j,0)
j[0]=i
q=4*a
for(i=s.length,p=r.length,o=r.$flags|0,n=4;n<q;++n){if(!(n<i))return A.a(s,n)
m=s[n]
l=n-4
if(!(l<p))return A.a(r,l)
l=r[l]
o&2&&A.b(r)
if(!(n<p))return A.a(r,n)
r[n]=m+l&255}for(q=4*k;n<q;++n){o&2&&A.b(r)
if(!(n<p))return A.a(r,n)
r[n]=0}b.d=j
return!0},
cN(a,b,c,d,e){var s
if(c===0||a==null)return 0
s=b*B.a.j(e,c)+B.a.j(d,c)
if(!(s<a.length))return A.a(a,s)
return a[s]},
fL(a,b){var s=this,r=s.cN(s.as,s.Q,s.z,a,b),q=s.ax
if(!(r<q.length))return A.a(q,r)
return q[r]}}
A.hH.prototype={
na(a,b){return this.kP(a,b)}}
A.lg.prototype={}
A.lh.prototype={
gn(a){return this.c}}
A.lm.prototype={}
A.lo.prototype={}
A.mz.prototype={
$1(a){A.m(a)
return a>=1&&a<this.a},
$S:37}
A.m4.prototype={
jp(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a,f=1
for(;;){s=B.a.P(1,f)
if(!(s<g&&f<18))break;++f}h.e!==$&&A.z("_shift")
h.e=32-f
r=new Int32Array(s)
B.u.a6(r,0,s,-1)
h.d!==$&&A.z("_head")
h.d=r
q=h.b
for(s=b.length,r=a.length,p=c.length,o=d.length,n=q.$flags|0,m=0;m<g;++m){if(!(m<s))return A.a(b,m)
l=b[m]
if(!(m<r))return A.a(a,m)
k=a[m]
if(!(m<p))return A.a(c,m)
j=c[m]
if(!(m<o))return A.a(d,m)
i=d[m]
n&2&&A.b(q)
if(!(m<q.length))return A.a(q,m)
q[m]=(l<<24|k<<16|j<<8|i)>>>0}},
nb(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
if(d<=2)return
s=e.b
r=e.c
q=e.d
q===$&&A.c("_head")
for(p=d-1,o=s.length,n=e.e,m=q.length,l=r.$flags|0,k=q.$flags|0,j=0;j<p;j=h){if(!(j<o))return A.a(s,j)
i=s[j]
h=j+1
if(!(h<o))return A.a(s,h)
g=A.cr(s[h],3332679571)
i=A.cr(i,1540483478)
n===$&&A.c("_shift")
f=B.a.iT(g+i>>>0,n)
if(!(f<m))return A.a(q,f)
i=q[f]
l&2&&A.b(r)
if(!(j<r.length))return A.a(r,j)
r[j]=i
k&2&&A.b(q)
q[f]=j}l&2&&A.b(r)
if(!(p<r.length))return A.a(r,p)
r[p]=-1}}
A.lk.prototype={
gio(){var s,r=this,q=r.f
if(q===$){s=new A.ll(r).$0()
r.f!==$&&A.j0("lengthBits")
r.f=s
q=s}return q},
ia(a,b){var s=A.iV(b,a),r=A.qr(s),q=this.e,p=A.j_(s)
if(!(p>=0&&p<q.length))return A.a(q,p)
return q[p]+r.a}}
A.ll.prototype={
$0(){var s,r,q,p,o,n=new Float64Array(4096)
for(s=this.a.a,r=s.length,q=1;q<=4095;++q){p=A.qo(q)
o=A.iY(q)
if(!(o>=0&&o<r))return A.a(s,o)
o=s[o]
if(!(q<4096))return A.a(n,q)
n[q]=o+p.a}return n},
$S:13}
A.is.prototype={
d6(){var s,r,q,p=this.a
if(p<32){s=this.d
r=B.a.a3(s[0],p)
s=s[1]
if(!(p>=0))return A.a(B.aa,p)
q=r+((s&B.aa[p])>>>0)*(B.aa[32-p]+1)}else{s=this.d
q=p===32?s[1]:B.a.a3(s[1],p-32)}return q},
aE(a){var s,r,q=this
if(!q.b&&a<25){s=q.d6()
if(!(a<33))return A.a(B.aa,a)
r=B.aa[a]
q.a+=a
q.ci()
return(s&r)>>>0}else{q.b=!0
throw A.e(A.j("Not enough data in input."))}},
ci(){var s,r,q,p=this,o=p.c,n=p.d,m=n.$flags|0,l=o.c
for(;;){if(!(p.a>=8&&o.d<l))break
s=J.d(o.a,o.d++)
r=n[0]
q=n[1]
m&2&&A.b(n)
n[0]=(r>>>8)+(q&255)*16777216
n[1]=q>>>8
n[1]=(n[1]|s*16777216)>>>0
p.a-=8}}}
A.it.prototype={
l9(){var s=this.a,r=new Uint8Array(s.length*2)
B.d.aq(r,0,this.b,s)
this.a=r},
W(a,b){var s,r,q,p,o,n=this
while(b>0){s=n.d
r=8-s
q=b<r?b:r
p=B.a.X(1,q)
n.c=(n.c|B.a.X((a&p-1)>>>0,s))>>>0
a=B.a.aU(a,q)
b-=q
s+=q
n.d=s
if(s===8){s=n.b
p=n.a
o=p.length
if(s===o){o=new Uint8Array(o*2)
B.d.aq(o,0,s,p)
n.a=o
s=o}else s=p
p=n.b++
o=n.c
s.$flags&2&&A.b(s)
if(!(p<s.length))return A.a(s,p)
s[p]=o
n.d=n.c=0}}},
ij(){var s,r,q,p=this
if(p.d>0){if(p.b===p.a.length)p.l9()
s=p.a
r=p.b++
q=p.c
s.$flags&2&&A.b(s)
if(!(r<s.length))return A.a(s,r)
s[r]=q
p.d=p.c=0}},
eN(){var s=this.b,r=this.a
return s===r.length?r:new Uint8Array(A.o(A.dZ(r,0,s)))}}
A.lj.prototype={}
A.mu.prototype={
$1(a){var s,r,q,p=this,o=p.a
if(!(a>=0&&a<o.length))return A.a(o,a)
o=o[a]
s=p.b
if(!(a<s.length))return A.a(s,a)
s=s[a]
r=p.c
if(!(a<r.length))return A.a(r,a)
r=r[a]
q=p.d
if(!(a<q.length))return A.a(q,a)
return(o<<24|s<<16|r<<8|q[a])>>>0},
$S:22}
A.mv.prototype={
$1(a){return B.a.a3(A.cr(a,506832829),this.a)},
$S:22}
A.ft.prototype={}
A.ln.prototype={
n8(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a3.gJ(),a2=a3.gE()
if(a1<=0||a2<=0||a1>16383||a2>16383)throw A.e(A.j("WebP images must be between 1x1 and 16383x16383, got "+a1+"x"+a2))
s=a1*a2
r=new Uint8Array(s)
q=new Uint8Array(s)
p=new Uint8Array(s)
o=new Uint8Array(s)
n=a3.ga_()===2||a3.ga_()===4
m=a3.ga_()===1
l=a3.gD()
k=l===255?1:255/l
for(j=k===1,i=!1,h=0,g=0;g<a2;++g)for(f=0;f<a1;++f){e=a3.a
d=e==null?null:e.S(f,g,null)
if(d==null)d=new A.F()
c=m?d.gp():d.gA()
b=m?d.gp():d.gB()
if(j){e=B.a.H(B.b.h(c),0,255)
if(!(h>=0&&h<s))return A.a(r,h)
r[h]=e
e=B.a.H(B.b.h(d.gp()),0,255)
if(!(h<s))return A.a(q,h)
q[h]=e
e=B.a.H(B.b.h(b),0,255)
if(!(h<s))return A.a(p,h)
p[h]=e
e=n?B.a.H(B.b.h(d.gv()),0,255):255
if(!(h<s))return A.a(o,h)
o[h]=e}else{e=B.a.H(B.b.a4(c*k),0,255)
if(!(h>=0&&h<s))return A.a(r,h)
r[h]=e
e=B.a.H(B.b.a4(d.gp()*k),0,255)
if(!(h<s))return A.a(q,h)
q[h]=e
e=B.a.H(B.b.a4(b*k),0,255)
if(!(h<s))return A.a(p,h)
p[h]=e
e=n?B.a.H(B.b.a4(d.gv()*k),0,255):255
if(!(h<s))return A.a(o,h)
o[h]=e}if(!(h>=0&&h<s))return A.a(o,h)
if(o[h]!==255)i=!0;++h}j=i?1:0
a=a1-1|a2-1<<14|j<<28
a0=A.a_(!1,8192)
a0.t(47)
a0.t(a&255)
a0.t(a>>>8&255)
a0.t(a>>>16&255)
a0.t(a>>>24&255)
a0.a5(this.n7(q,r,p,o,a1,a2,i))
return J.D(B.d.gu(a0.c),0,a0.a)},
n7(a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=a8+16-1,a=B.a.V(b,16),a0=a9+16-1,a1=B.a.V(a0,16),a2=a8*a9,a3=new Uint32Array(a2)
for(s=a7.length,r=a4.length,q=a5.length,p=a6.length,o=0;o<a2;++o){if(!(o<s))return A.a(a7,o)
n=a7[o]
if(!(o<r))return A.a(a4,o)
m=a4[o]
if(!(o<q))return A.a(a5,o)
l=a5[o]
if(!(o<p))return A.a(a6,o)
a3[o]=(n<<24|m<<16|l<<8|a6[o])>>>0}k=c.jI(a4,a5,a6,a7,a2)
if(k!=null){j=new A.it(new Uint8Array(4096))
c.mL(j,k,a4,a5,a6,a7,a8,a9)
j.ij()
return j.eN()}i=A.wv(a3,a8,a9,4)
n=i.a
if(n){c.jw(a4,a5,a6,a2)
for(o=0;o<a2;++o){if(!(o<s))return A.a(a7,o)
m=a7[o]
if(!(o<r))return A.a(a4,o)
l=a4[o]
if(!(o<q))return A.a(a5,o)
h=a5[o]
if(!(o<p))return A.a(a6,o)
a3[o]=(m<<24|l<<16|h<<8|a6[o])>>>0}}if(i.b){g=A.xi(a3,a8,a9,a,a1,16)
A.wy(a3,a4,a5,a6,a7,a8,a9,a,16,g)}else g=null
if(i.c){f=A.xh(a4,a5,a6,a8,a9,4)
if(f!=null)A.wx(a4,a5,a6,a8,a9,4,f)}else f=null
j=new A.it(new Uint8Array(4096))
if(n){j.W(1,1)
j.W(2,2)}if(g!=null){j.W(1,1)
j.W(0,2)
j.W(2,3)
A.y2(j,a,a1,g)}if(f!=null){e=B.a.j(b,4)
d=B.a.j(a0,4)
j.W(1,1)
j.W(1,2)
j.W(2,3)
c.mG(j,e,d,f)}j.W(0,1)
c.cX(j,a4,a5,a6,a7,a8,a2,!0)
j.ij()
return j.eN()},
cX(d8,d9,e0,e1,e2,e3,e4,e5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4="green",d5=A.wH(d9,e0,e1,e2,e4,e3),d6=new Int32Array(e4),d7=new A.lm(e4,d6,new Int32Array(e4))
A.u7(d5,d7)
A.x8(d5,A.u6(d7,d9,e0,e1,e2,e3),d9,e0,e1,e2,e3,d7)
s=A.xe(d7)
r=s.a
q=s.b
p=s.c
o=s.d
n=s.e
m=p.length
l=new Int32Array(m)
k=new Int32Array(m)
for(d6=o.length,j=0;j<m;++j){l[j]=A.iY(p[j])
if(!(j<d6))return A.a(o,j)
k[j]=A.j_(A.iV(e3,o[j]))}i=q.length
h=new Int32Array(i)
g=A.xg(d9,e0,e1,e2,r,q,p,o,e3,h)
f=g>0
e=280+(f?B.a.X(1,g):0)
if(f){d8.W(1,1)
d8.W(g,4)}else d8.W(0,1)
d=e5?this.mk(d9,e0,e1,e2,r,q,l,k,n,h,e3,e4,e):null
if(e5)if(d==null)d8.W(0,1)
else{d8.W(1,1)
d8.W(d.a-2,3)
this.mJ(d8,d)}f=d==null
c=f?null:d.d.b
if(c==null)c=1
b=r.length
a=new Int32Array(b)
if(!f){a0=d.d.a
a1=d.a
a2=d.b
for(f=a0.length,a3=n.length,a4=0,a5=0,a6=0;a6<b;++a6){if(!(a6<a3))return A.a(n,a6)
a7=n[a6]
while(a8=a7-a4,a8>=e3){a4+=e3;++a5}a8=B.a.a3(a5,a1)*a2+B.a.aU(a8,a1)
if(!(a8<f))return A.a(a0,a8)
a[a6]=a0[a8]}}a9=J.aj(c,t.d)
for(b0=0;b0<c;++b0)a9[b0]=A.fv(e)
for(f=d9.length,a3=e0.length,a8=e1.length,b1=e2.length,b2=0,b3=0,a6=0;a6<b;++a6){b4=a[a6]
if(!(b4>=0&&b4<c))return A.a(a9,b4)
b5=a9[b4]
if(r[a6]!==0){if(!(b2<i))return A.a(h,b2)
b6=h[b2]
b7=b2+1
b8=q[b2]
if(b6>=0)b5.hJ(b6)
else{if(!(b8>=0&&b8<f))return A.a(d9,b8)
b4=d9[b8]
if(!(b8<a3))return A.a(e0,b8)
b9=e0[b8]
if(!(b8<a8))return A.a(e1,b8)
c0=e1[b8]
if(!(b8<b1))return A.a(e2,b8)
b5.hN(b4,b9,c0,e2[b8])}b2=b7}else{if(!(b3<m))return A.a(l,b3)
b5.hK(l[b3],k[b3]);++b3}}c1=A.k([],t.bm)
for(b4=t.L,b0=0;b0<c;++b0){b5=a9[b0]
b9=A.ee(b5.b,e,15)
c0=A.ee(b5.c,256,15)
c2=A.ee(b5.d,256,15)
c3=A.ee(b5.e,256,15)
c4=A.ee(b5.f,40,15)
c5=new A.iF(e,b9,c0,c2,c3,c4)
A.h0(d8,e,b9)
A.h0(d8,256,c0)
A.h0(d8,256,c2)
A.h0(d8,256,c3)
A.h0(d8,40,c4)
c5.r=b4.a(A.ef(new Int32Array(A.o(b9)),e))
c5.w=b4.a(A.ef(new Int32Array(A.o(c0)),256))
c5.x=b4.a(A.ef(new Int32Array(A.o(c2)),256))
c5.y=b4.a(A.ef(new Int32Array(A.o(c3)),256))
c5.z=b4.a(A.ef(new Int32Array(A.o(c4)),40))
B.c.C(c1,c5)}for(b2=0,b3=0,a6=0;a6<b;++a6){b9=a[a6]
if(!(b9>=0&&b9<c1.length))return A.a(c1,b9)
c6=c1[b9]
if(r[a6]!==0){if(!(b2<i))return A.a(h,b2)
b6=h[b2]
b7=b2+1
b8=q[b2]
b9=c6.r
c0=c6.b
if(b6>=0){b9===$&&A.c(d4)
c2=280+b6
b4.a(b9)
b4.a(c0)
if(!(c2<b9.length))return A.a(b9,c2)
b9=b9[c2]
if(!(c2<c0.length))return A.a(c0,c2)
d8.W(b9,c0[c2])}else{b9===$&&A.c(d4)
if(!(b8>=0&&b8<a3))return A.a(e0,b8)
c2=e0[b8]
b4.a(b9)
b4.a(c0)
b9=B.c.k(b9,c2)
if(c2>>>0!==c2||c2>=c0.length)return A.a(c0,c2)
d8.W(b9,c0[c2])
c2=c6.w
c2===$&&A.c("red")
if(!(b8<f))return A.a(d9,b8)
c0=d9[b8]
b4.a(c2)
b9=b4.a(c6.c)
c2=B.c.k(c2,c0)
if(c0>>>0!==c0||c0>=b9.length)return A.a(b9,c0)
d8.W(c2,b9[c0])
c0=c6.x
c0===$&&A.c("blue")
if(!(b8<a8))return A.a(e1,b8)
b9=e1[b8]
b4.a(c0)
c2=b4.a(c6.d)
c0=B.c.k(c0,b9)
if(b9>>>0!==b9||b9>=c2.length)return A.a(c2,b9)
d8.W(c0,c2[b9])
b9=c6.y
b9===$&&A.c("alpha")
if(!(b8<b1))return A.a(e2,b8)
c2=e2[b8]
b4.a(b9)
c0=b4.a(c6.e)
b9=B.c.k(b9,c2)
if(c2>>>0!==c2||c2>=c0.length)return A.a(c0,c2)
d8.W(b9,c0[c2])}b2=b7}else{if(!(b3<m))return A.a(p,b3)
c7=p[b3]
if(!(b3<d6))return A.a(o,b3)
c8=o[b3];++b3
b9=c6.r
b9===$&&A.c(d4)
c0=A.iY(c7)
b4.a(b9)
c2=b4.a(c6.b)
if(!(c0>=0&&c0<b9.length))return A.a(b9,c0)
b9=b9[c0]
if(!(c0<c2.length))return A.a(c2,c0)
d8.W(b9,c2[c0])
c9=A.qo(c7)
d0=c9.a
if(d0>0)d8.W(c9.b,d0)
d1=A.iV(e3,c8)
b9=c6.z
b9===$&&A.c("dist")
c0=A.j_(d1)
b4.a(b9)
c2=b4.a(c6.f)
if(!(c0>=0&&c0<b9.length))return A.a(b9,c0)
b9=b9[c0]
if(!(c0<c2.length))return A.a(c2,c0)
d8.W(b9,c2[c0])
d2=A.qr(d1)
d3=d2.a
if(d3>0)d8.W(d2.b,d3)}}},
mk(b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=B.a.U(c6,c5)
for(s=b9.length,r=c1.length,q=c2.length,p=c3.length,o=b5.length,n=b6.length,m=b7.length,l=b8.length,k=c4.length,j=c0.length,i=t.d,h=null,g=0;g<3;++g){f=B.eM[g]
e=B.a.P(1,f)
d=B.a.j(c5+e-1,f)
c=B.a.j(b4+e-1,f)
e=d*c
if(e<2||e>2600)continue
b=J.aj(e,i)
for(a=0;a<e;++a)b[a]=A.fv(c7)
for(a0=0,a1=0,a2=0,a3=0,a4=0;a4<s;++a4){if(!(a4<p))return A.a(c3,a4)
a5=c3[a4]
while(a6=a5-a2,a6>=c5){a2+=c5;++a3}a6=B.a.az(a3,f)*d+B.a.j(a6,f)
if(!(a6<e))return A.a(b,a6)
a7=b[a6]
if(b9[a4]!==0){if(!(a0<k))return A.a(c4,a0)
a8=c4[a0]
a9=a0+1
if(!(a0<j))return A.a(c0,a0)
b0=c0[a0]
if(a8>=0)a7.hJ(a8)
else{if(!(b0>=0&&b0<o))return A.a(b5,b0)
a6=b5[b0]
if(!(b0<n))return A.a(b6,b0)
b1=b6[b0]
if(!(b0<m))return A.a(b7,b0)
b2=b7[b0]
if(!(b0<l))return A.a(b8,b0)
a7.hN(a6,b1,b2,b8[b0])}a0=a9}else{if(!(a1<r))return A.a(c1,a1)
a6=c1[a1]
if(!(a1<q))return A.a(c2,a1)
a7.hK(a6,c2[a1]);++a1}}b3=A.wG(b)
if(b3!=null)e=h==null||b3.c<h.d.c
else e=!1
if(e)h=new A.m5(f,d,c,b3)}return h},
mJ(a,b){var s,r,q,p,o,n=b.b,m=n*b.c,l=new Uint8Array(m),k=new Uint8Array(m),j=new Uint8Array(m),i=new Uint8Array(m)
B.d.a6(i,0,m,255)
for(s=b.d.a,r=s.length,q=0;q<m;++q){if(!(q<r))return A.a(s,q)
p=s[q]
o=B.a.j(p,8)
if(!(q<m))return A.a(l,q)
l[q]=o&255
if(!(q<m))return A.a(k,q)
k[q]=p&255}this.cX(a,l,k,j,i,n,m,!1)},
jI(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=A.nk(t.p)
for(s=d.length,r=a.length,q=b.length,p=c.length,o=0;o<e;++o){if(!(o<s))return A.a(d,o)
n=d[o]
if(!(o<r))return A.a(a,o)
m=a[o]
if(!(o<q))return A.a(b,o)
l=b[o]
if(!(o<p))return A.a(c,o)
if(k.C(0,(n<<24|m<<16|l<<8|c[o])>>>0)&&k.a>256)return null}s=A.v(k,k.$ti.c)
B.c.eW(s)
return new Uint32Array(A.o(s))},
mL(b5,b6,b7,b8,b9,c0,c1,c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=b6.length
b5.W(1,1)
b5.W(3,2)
b5.W(b4-1,8)
s=new Uint8Array(b4)
r=new Uint8Array(b4)
q=new Uint8Array(b4)
p=new Uint8Array(b4)
for(o=0,n=0,m=0,l=0,k=0;k<b4;++k,l=i,m=f,n=g,o=h){j=b6[k]
i=j>>>24&255
h=j>>>16&255
g=j>>>8&255
f=j&255
if(!(k<b4))return A.a(s,k)
s[k]=h-o&255
if(!(k<b4))return A.a(r,k)
r[k]=g-n&255
if(!(k<b4))return A.a(q,k)
q[k]=f-m&255
if(!(k<b4))return A.a(p,k)
p[k]=i-l&255}this.cX(b5,s,r,q,p,b4,b4,!1)
b5.W(0,1)
e=t.p
d=A.E(e,e)
for(k=0;k<b4;++k)d.i(0,b6[k],k)
if(b4>16)c=0
else if(b4>4)c=1
else{e=b4>2?2:3
c=e}b=A.u8(c1,c)
a=b*c2
a0=new Uint8Array(a)
a1=new Uint8Array(a)
if(c===0)for(e=c1*c2,a2=c0.length,a3=b7.length,a4=b8.length,a5=b9.length,k=0;k<e;++k){if(!(k<a2))return A.a(c0,k)
a6=c0[k]
if(!(k<a3))return A.a(b7,k)
a7=b7[k]
if(!(k<a4))return A.a(b8,k)
a8=b8[k]
if(!(k<a5))return A.a(b9,k)
a8=d.k(0,(a6<<24|a7<<16|a8<<8|b9[k])>>>0)
a8.toString
if(!(k<a))return A.a(a0,k)
a0[k]=a8}else{a9=B.a.az(8,c)
for(e=c0.length,a2=b7.length,a3=b8.length,a4=b9.length,a5=B.a.P(1,c)-1,b0=0;b0<c2;++b0)for(a6=b0*c1,a7=b0*b,b1=0;b1<c1;++b1){k=a6+b1
if(!(k>=0&&k<e))return A.a(c0,k)
a8=c0[k]
if(!(k<a2))return A.a(b7,k)
b2=b7[k]
if(!(k<a3))return A.a(b8,k)
b3=b8[k]
if(!(k<a4))return A.a(b9,k)
b3=d.k(0,(a8<<24|b2<<16|b3<<8|b9[k])>>>0)
b3.toString
b2=a7+B.a.az(b1,c)
if(!(b2<a))return A.a(a0,b2)
a8=a0[b2]
b3=B.a.P(b3,((b1&a5)>>>0)*a9)
if(!(b2<a))return A.a(a0,b2)
a0[b2]=(a8|b3)>>>0}}this.cX(b5,a1,a0,a1,a1,b,a,!0)},
jw(a,b,c,d){var s,r,q,p,o,n,m,l
for(s=a.length,r=b.length,q=a.$flags|0,p=c.length,o=c.$flags|0,n=0;n<d;++n){if(!(n<s))return A.a(a,n)
m=a[n]
if(!(n<r))return A.a(b,n)
l=b[n]
q&2&&A.b(a)
a[n]=m-l&255
if(!(n<p))return A.a(c,n)
l=c[n]
m=b[n]
o&2&&A.b(c)
c[n]=l-m&255}},
mG(a,b,c,d){var s,r,q,p,o,n,m,l
t.p8.a(d)
s=b*c
r=new Uint8Array(s)
q=new Uint8Array(s)
p=new Uint8Array(s)
o=new Uint8Array(s)
B.d.a6(o,0,s,255)
for(n=d.length,m=0;m<s;++m){if(!(m<n))return A.a(d,m)
l=d[m]
r[m]=l.c&255
q[m]=l.b&255
p[m]=l.a&255}this.cX(a,r,q,p,o,b,s,!1)}}
A.m5.prototype={}
A.iF.prototype={}
A.mr.prototype={
$0(){var s,r,q=new Float64Array(4096)
for(s=1;s<4096;++s){r=Math.log(s)
if(!(s<4096))return A.a(q,s)
q[s]=r}return q},
$S:13}
A.fu.prototype={
hN(a,b,c,d){var s,r=this,q=r.b
if(!(b>=0&&b<q.length))return A.a(q,b)
s=q[b]
q.$flags&2&&A.b(q)
q[b]=s+1
if(s===0)r.c8(0,b)
q=r.c
if(!(a>=0&&a<256))return A.a(q,a)
s=q[a]
q.$flags&2&&A.b(q)
q[a]=s+1
if(s===0)r.c8(1,a)
q=r.d
if(!(c>=0&&c<256))return A.a(q,c)
s=q[c]
q.$flags&2&&A.b(q)
q[c]=s+1
if(s===0)r.c8(2,c)
q=r.e
if(!(d>=0&&d<256))return A.a(q,d)
s=q[d]
q.$flags&2&&A.b(q)
q[d]=s+1
if(s===0)r.c8(3,d)},
hJ(a){var s,r=this.b,q=280+a
if(!(q>=0&&q<r.length))return A.a(r,q)
s=r[q]
r.$flags&2&&A.b(r)
r[q]=s+1
if(s===0)this.c8(0,q)},
hK(a,b){var s,r=this,q=r.b
if(!(a>=0&&a<q.length))return A.a(q,a)
s=q[a]
q.$flags&2&&A.b(q)
q[a]=s+1
if(s===0)r.c8(0,a)
q=r.f
if(!(b>=0&&b<40))return A.a(q,b)
s=q[b]
q.$flags&2&&A.b(q)
q[b]=s+1
if(s===0)r.c8(4,b)},
cY(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
for(s=this.Q,r=this.as,q=0;q<5;++q){p=this.gcK()[q]
o=a.gcK()[q]
n=s[q]
m=r[q]
for(l=o.length,k=p.length,j=n.length,i=0;i<m;++i){if(!(i<j))return A.a(n,i)
h=n[i]
if(!(h>=0&&h<l))return A.a(o,h)
if(o[h]===0)a.c8(q,h)
g=o[h]
if(!(h<k))return A.a(p,h)
f=p[h]
o.$flags&2&&A.b(o)
o[h]=g+f}}a.z=!1},
gck(){var s,r,q,p,o,n,m,l,k=this
k.e6()
for(s=k.y,r=k.w,q=k.x,p=0,o=0;o<5;++o){n=r[o]
m=q[o]
if(m===0)n=0
else{if(m<4096){l=$.h1()
if(!(m>=0&&m<l.length))return A.a(l,m)
l=l[m]}else l=Math.log(m)
l=(n+m*l)/0.6931471805599453
n=l}p+=n+s[o]*4}return p},
ip(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
a4.e6()
a5.e6()
for(s=a4.x,r=a5.x,q=a4.w,p=a4.y,o=a5.Q,n=a5.as,m=0,l=0;l<5;++l){k=a4.gcK()[l]
j=a5.gcK()[l]
i=q[l]
h=p[l]
g=o[l]
f=n[l]
for(e=g.length,d=k.length,c=j.length,b=0;b<f;++b){if(!(b<e))return A.a(g,b)
a=g[b]
if(!(a>=0&&a<d))return A.a(k,a)
a0=k[a]
if(!(a<c))return A.a(j,a)
a1=j[a]
if(a0>0){if(a0<4096){a2=$.h1()
if(!(a0<a2.length))return A.a(a2,a0)
a2=a2[a0]}else a2=Math.log(a0)
i+=a0*a2}else ++h
a3=a0+a1
if(a3<4096){a2=$.h1()
if(!(a3<a2.length))return A.a(a2,a3)
a2=a2[a3]}else a2=Math.log(a3)
i-=a3*a2}e=s[l]+r[l]
if(e===0)e=0
else{if(e<4096){d=$.h1()
if(!(e>=0&&e<d.length))return A.a(d,e)
d=d[e]}else d=Math.log(e)
d=(i+e*d)/0.6931471805599453
e=d}m+=e+h*4}return m},
gcK(){var s,r=this,q=r.r
if(q===$){s=A.k([r.b,r.c,r.d,r.e,r.f],t.gF)
r.r!==$&&A.j0("_arrays")
r.r=s
q=s}return q},
c8(a,b){var s,r,q,p,o,n=this.Q
if(!(a<5))return A.a(n,a)
s=n[a]
r=this.as
q=r[a]
if(q===s.length){p=q===0?8:q*2
o=new Int32Array(p)
B.u.aq(o,0,q,s)
B.c.i(n,a,o)
s=o}s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=b
r.$flags&2&&A.b(r)
r[a]=q+1},
e6(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
if(a0.z)return
for(s=a0.w,r=s.$flags|0,q=a0.x,p=q.$flags|0,o=a0.y,n=o.$flags|0,m=a0.Q,l=a0.as,k=0;k<5;++k){j=a0.gcK()[k]
i=m[k]
h=l[k]
for(g=i.length,f=j.length,e=0,d=0,c=0;c<h;++c){if(!(c<g))return A.a(i,c)
b=i[c]
if(!(b>=0&&b<f))return A.a(j,b)
a=j[b]
if(a<4096){b=$.h1()
if(!(a<b.length))return A.a(b,a)
b=b[a]}else b=Math.log(a)
e-=a*b
d+=a}r&2&&A.b(s)
s[k]=e
p&2&&A.b(q)
q[k]=d
n&2&&A.b(o)
o[k]=h}a0.z=!0}}
A.li.prototype={}
A.mx.prototype={
$2(a,b){var s,r,q,p
A.m(a)
A.m(b)
s=this.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]
if(!(b>=0&&b<r))return A.a(s,b)
p=B.a.bG(q,s[b])
return p===0?B.a.bG(a,b):p},
$S:40}
A.c3.prototype={}
A.de.prototype={
ac(){return"VP8LImageTransformType."+this.b}}
A.iv.prototype={
np(a,b,c,d,e,f){var s,r,q,p,o=this,n=o.b
switch(o.a.a){case 2:o.mN(e,f,(b-a)*n)
break
case 0:o.nw(a,b,c,d,e,f)
if(b!==o.c){s=f-n
B.o.av(e,s,s+n,c,f+(b-a-1)*n)}break
case 1:o.mT(a,b,c,d,e,f)
break
case 3:if(d===f&&o.e>0){r=b-a
q=r*A.cn(n,o.e)
p=f+r*n-q
B.o.av(e,p,p+q,c,f)
o.i1(a,b,c,p,e,f)}else o.i1(a,b,c,d,e,f)
break}},
mS(a,b,c,d){var s,r,q,p,o,n,m=this.e,l=B.a.az(8,m),k=this.b,j=this.d
if(l<8){s=B.a.P(1,m)-1
r=B.a.P(1,l)-1
for(q=a;q<b;++q)for(p=0,o=0;o<k;++o){if((o&s)>>>0===0){p=J.d(c.a,c.d);++c.d}m=(p&r)>>>0
if(!(m>=0&&m<j.length))return A.a(j,m)
m=j[m]
J.a1(d.a,d.d,m>>>8&255);++d.d
p=B.a.j(p,l)}}else for(q=a;q<b;++q)for(o=0;o<k;++o){n=J.d(c.a,c.d);++c.d
if(!(n>=0&&n<j.length))return A.a(j,n)
m=j[n]
J.a1(d.a,d.d,m>>>8&255);++d.d}},
i1(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=this.e,i=B.a.az(8,j),h=this.b,g=this.d
if(i<8){s=B.a.P(1,j)-1
r=B.a.P(1,i)-1
for(j=e.$flags|0,q=c.length,p=a;p<b;++p)for(o=0,n=0;n<h;++n,f=l){if((n&s)>>>0===0){m=d+1
if(!(d>=0&&d<q))return A.a(c,d)
o=c[d]>>>8&255
d=m}l=f+1
k=o&r
if(!(k>=0&&k<g.length))return A.a(g,k)
k=g[k]
j&2&&A.b(e)
if(!(f>=0&&f<e.length))return A.a(e,f)
e[f]=k
o=B.a.az(o,i)}}else for(j=c.length,q=e.$flags|0,p=a;p<b;++p)for(n=0;n<h;++n,f=l,d=m){l=f+1
g.toString
m=d+1
if(!(d>=0&&d<j))return A.a(c,d)
k=c[d]>>>8&255
if(!(k<g.length))return A.a(g,k)
k=g[k]
q&2&&A.b(e)
if(!(f>=0&&f<e.length))return A.a(e,f)
e[f]=k}},
mT(a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.b,a1=a.e,a2=B.a.P(1,a1)-1,a3=A.cn(a0,a1),a4=B.a.j(a5,a.e)*a3
for(a1=a7.length,s=a9.$flags|0,r=a5;r<a6;){q=new Uint8Array(3)
for(p=a4,o=0;o<a0;++o){if((o&a2)>>>0===0){n=a.d
m=p+1
if(!(p<n.length))return A.a(n,p)
n=n[p]
q[0]=n&255
q[1]=n>>>8&255
q[2]=n>>>16&255
p=m}n=b0+o
l=a8+o
if(!(l<a1))return A.a(a7,l)
l=a7[l]
k=l>>>8&255
j=q[0]
i=$.ax()
i.$flags&2&&A.b(i)
i[0]=j
j=$.aL()
if(0>=j.length)return A.a(j,0)
h=j[0]
i[0]=k
g=j[0]
f=$.j2()
f.$flags&2&&A.b(f)
f[0]=h*g
e=$.n1()
if(0>=e.length)return A.a(e,0)
d=(l>>>16&255)+(e[0]>>>5)>>>0&255
i[0]=q[1]
h=j[0]
i[0]=k
f[0]=h*j[0]
c=e[0]
i[0]=q[2]
h=j[0]
i[0]=d
f[0]=h*j[0]
b=e[0]
s&2&&A.b(a9)
if(!(n<a9.length))return A.a(a9,n)
a9[n]=(l&4278255360|d<<16|((l&255)+(c>>>5)>>>0)+(b>>>5)>>>0&255)>>>0}b0+=a0
a8+=a0;++r
if((r&a2)>>>0===0)a4+=a3}},
cs(a,b){return(((a&4278255360)>>>0)+((b&4278255360)>>>0)&4278255360|(a&16711935)+(b&16711935)&16711935)>>>0},
nw(b1,b2,b3,b4,b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=4278190080,b0=a8.b
if(b1===0){s=b3.length
if(!(b4<s))return A.a(b3,b4)
r=a8.cs(b3[b4],a9)
b5.$flags&2&&A.b(b5)
q=b5.length
if(!(b6<q))return A.a(b5,b6)
b5[b6]=r
p=b4+1
o=b6+1
n=b0-1
m=b5[b6]
for(r=b5.$flags|0,l=0;l<n;++l){k=p+l
if(!(k<s))return A.a(b3,k)
m=a8.cs(b3[k],m)
k=o+l
r&2&&A.b(b5)
if(!(k<q))return A.a(b5,k)
b5[k]=m}b4+=b0
b6+=b0;++b1}s=a8.e
j=B.a.P(1,s)
i=j-1
h=A.cn(b0,s)
g=B.a.j(b1,a8.e)*h
for(s=b3.length,r=~i,q=b5.length,f=b1;f<b2;){k=b6-b0
if(!(k>=0&&k<q))return A.a(b5,k)
e=b5[k]
if(!(b4<s))return A.a(b3,b4)
k=a8.cs(b3[b4],e)
b5.$flags&2&&A.b(b5)
if(!(b6<q))return A.a(b5,b6)
b5[b6]=k
for(d=g,c=1;c<b0;c=a1,d=b){k=a8.d
b=d+1
if(!(d<k.length))return A.a(k,d)
a=k[d]>>>8&15
a0=$.un[a]
a1=((c&r)>>>0)+j
if(a1>b0)a1=b0
a2=b4+c
k=b6+c
a3=k-b0
a4=a1-c
if(a===0)for(a5=b5.$flags|0,l=0;l<a4;++l){a6=k+l
a7=a2+l
if(!(a7>=0&&a7<s))return A.a(b3,a7)
a7=a8.cs(b3[a7],a9)
a5&2&&A.b(b5)
if(!(a6>=0&&a6<q))return A.a(b5,a6)
b5[a6]=a7}else if(a===1){a5=k-1
if(!(a5>=0&&a5<q))return A.a(b5,a5)
m=b5[a5]
for(a5=b5.$flags|0,l=0;l<a4;++l){a6=a2+l
if(!(a6>=0&&a6<s))return A.a(b3,a6)
m=a8.cs(b3[a6],m)
a6=k+l
a5&2&&A.b(b5)
if(!(a6>=0&&a6<q))return A.a(b5,a6)
b5[a6]=m}}else for(l=0;l<a4;++l){a5=k+l
a6=a5-1
if(!(a6>=0&&a6<q))return A.a(b5,a6)
e=a0.$3(b5[a6],b5,a3+l)
a6=a2+l
if(!(a6>=0&&a6<s))return A.a(b3,a6)
a6=a8.cs(b3[a6],e)
b5.$flags&2&&A.b(b5)
if(!(a5>=0&&a5<q))return A.a(b5,a5)
b5[a5]=a6}}b4+=b0
b6+=b0;++f
if((f&i)>>>0===0)g+=h}},
mN(a,b,c){var s,r,q,p,o,n
for(s=a.length,r=a.$flags|0,q=0;q<c;++q){p=b+q
if(!(p<s))return A.a(a,p)
o=a[p]
n=o>>>8&255
r&2&&A.b(a)
a[p]=(o&4278255360|(o&16711935)+(n<<16|n)&16711935)>>>0}}}
A.lt.prototype={
gil(){var s=this,r=s.d
if(r>1||s.e>=4||s.f>1||s.r!==0)return!1
return!0},
mX(a,b,c){var s,r,q,p,o,n,m=this
if(!m.gil())return!1
s=m.e
if(!(s<4))return A.a(B.cm,s)
r=B.cm[s]
if(m.d===0){s=m.b
q=a*s
p=m.a
B.d.av(c,q,q+b*s,p.a,p.d-p.b+q)}else{s=a+b
p=m.x
p===$&&A.c("_vp8l")
p.dx=c
o=p.c
if(m.y)s=p.k9(o.a,o.b,s)
else{n=p.cx
n.toString
p=p.e1(n,o.a,o.b,s,t.kX.a(p.gn9()))
s=p}if(!s)return!1}if(r!=null){s=m.b
r.$6(s,m.c,s,a,b,c)}if(m.f===1)if(!m.kF(c,m.b,m.c,a,b))return!1
if(a+b>=m.c)m.w=!0
return!0},
kF(a,b,c,d,e){if(b<=0||c<=0||d<0||e<0||d+e>c)return!1
return!0}}
A.c0.prototype={
iI(a){var s,r
a.a5(A.oe(this.a))
s=this.b
r=s.length
a.M(r)
a.a5(s)
if((r&1)===1)a.t(0)}}
A.fz.prototype={
jo(a,b){var s=this,r=a.I()
s.w=0
s.f=(r&1)!==0
s.r=(r&2)===0
s.x=a.d-a.b
s.y=b-16}}
A.hI.prototype={}
A.hn.prototype={}
A.cM.prototype={
gn(a){return this.a.length-this.b},
ew(a){var s=this.a,r=this.b+a
if(!(r<s.length))return A.a(s,r)
return s[r]&255},
eK(a){var s=this.a,r=this.b+a
if(!(r<s.length))return A.a(s,r)
return B.a.j(s[r],8)},
a2(a,b,c){var s=this.a,r=this.b+a
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=(c<<8|b)>>>0}}
A.eB.prototype={
giq(){var s,r,q=this.f
if(q===$){s=J.aj(64,t.lq)
for(r=0;r<64;++r)s[r]=new A.hn()
this.f!==$&&A.j0("packedTable")
this.f=s
q=s}return q},
co(a,b){var s,r,q,p=b.d6()&255,o=this.a
if(!(a<o.length))return A.a(o,a)
s=o[a]
r=s.ew(p)-8
if(r>0){b.a+=8
q=b.d6()
p=p+s.eK(p)+((q&B.a.X(1,r)-1)>>>0)}b.a=b.a+s.ew(p)
return s.eK(p)}}
A.eC.prototype={}
A.ho.prototype={
f3(a){var s=this.b=this.a,r=new Int32Array(a)
s.e=a
s.b=s.a=new A.cM(r,0)}}
A.e1.prototype={
ac(){return"WebPFormat."+this.b}}
A.c1.prototype={$iN:1,
gJ(){return this.a},
gE(){return this.b}}
A.eK.prototype={}
A.lu.prototype={
aY(a){var s,r=A.w(t.L.a(a),!1,null,0)
this.c=r
try{r=this.fK(r)
return r}catch(s){return!1}},
aL(a){return A.O(new A.ly(this,t.L.a(a)),t.f7)},
mE(a){var s,r,q,p,o,n,m,l,k,j=this,i=null,h=A.w(t.L.a(a),!1,i,0)
j.c=h
if(!j.fK(h))return i
h=new A.eK(B.aF,A.k([],t.J))
j.a=h
s=j.c
s.toString
if(!j.fM(s,h))return i
h=j.a
if(h.e)h.f=B.b7
switch(h.f.a){case 3:s=j.b
A.am(h.a,h.b,s,!1)
for(h=j.a,r=h.z,q=r.length,p=0;p<r.length;r.length===q||(0,A.I)(r),++p,h=l){o=r[p]
h=o.c
n=o.d
A.am(h,n,s,!1)
m=o.a
l=j.a
k=l.a
if(m+h>k||o.b+n>l.b)throw A.e(A.j("WebP frame "+h+"x"+n+" at "+m+","+o.b+" is outside the "+k+"x"+l.b+" canvas"))}h.as=h.z.length
return h
case 2:s=j.c
s.toString
s.d=h.ay
if(!A.lf(s,h).cl())return i
h=j.a
A.am(h.a,h.b,j.b,!1)
h=j.a
h.as=h.z.length
return h
case 1:s=j.c
s.toString
s.d=h.ay
if(!A.l6(s,h).cl())return i
h=j.a
A.am(h.a,h.b,j.b,!1)
h=j.a
h.as=h.z.length
return h
case 0:throw A.e(A.j("Unknown format for WebP"))}},
aC(a){return A.O(new A.lw(this,a),t.H)},
kk(a){var s,r,q,p=this,o=p.c
if(o==null||p.a==null)return null
s=p.a
if(s.e){s=s.z
r=s.length
if(a>=r)return null
if(!(a<r))return A.a(s,a)
q=s[a]
s=q.y
s===$&&A.c("_frameSize")
r=q.x
r===$&&A.c("_framePosition")
return p.mD(o.cr(s,r),a,q.d,q.c)}r=s.f
if(r===B.aG)return A.lf(o.cr(s.ch,s.ay),s).bW()
else if(r===B.b6)return A.l6(o.cr(s.ch,s.ay),s).bW()
return null},
bg(a,b){return A.O(new A.lx(this,t.L.a(a),b),t.H)},
mC(a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=null
if(a1.aL(t.L.a(a3))==null)return a2
s=a1.a
r=s.e
if(!r)return a1.aC(0)
new A.bD(a1.b,"Animation frames").cw(0,s.a,s.b,s.as)
for(s=t.N,r=t.P,q=a2,p=q,o=p,n=0;m=a1.a,n<m.as;++n){m=m.z
if(!(n<m.length))return A.a(m,n)
a4=m[n]
l=a1.aC(n)
if(l==null)continue
m=a4.e
l.y=m
if(o==null||p==null){k=a1.a
j=k.a
k=k.b
i=l.ga_()
h=l.a
h=h==null?a2:h.gL()
if(h==null)h=B.e
g=l.y
f=a1.a
e=f.y
d=f.c
f=f.w
if(f.length===0)f=a2
else{f=new A.ag(f)
c=f.gn(0)
b=f.gn(0)
a=new A.b6(A.E(s,r))
a.bv(new A.ab(f,0,Math.min(c,b),0,!1))
f=a}a0=a1.a.r
o=A.R(d,f,h,g,B.j,k,a0==null?a2:new A.bM("ICC_PROFILE",B.R,a0),e,i,a2,B.e,j,!1)
p=o}else{p=A.p_(p)
if(q!=null){k=q.f
k===$&&A.c("clearFrame")}else k=!1
if(k){k=q.a
j=q.b
i=q.c
h=q.d
A.qg(p,!1,$.qN(),k,k+i-1,j,j+h-1)}}p.y=m
m=a4.r
m===$&&A.c("blendFrame")
m=m?B.aI:B.ae
A.o1(p,l,m,a2,a2,a4.a,a4.b,a2,a2,a2,a2)
if(p!==o)o.aM(p)
q=a4}return o},
mD(a,b,c,d){var s,r,q=A.k([],t.J),p=new A.eK(B.aF,q)
if(!this.fM(a,p))return null
if(p.e||q.length!==0||p.f===B.b7)throw A.e(A.j("WebP frame holds an animation"))
q=p.f
s=q===B.aG
if(!s&&q!==B.b6)return null
p.as=this.a.as
q=new A.lv(a,p)
if(!(s?A.lf(q.$0(),p).cl():A.l6(q.$0(),p).cl()))return null
r=p.a
if(r!==d||p.b!==c)throw A.e(A.j("WebP frame bitstream size "+r+"x"+p.b+" does not match its frame size "+d+"x"+c))
A.am(d,c,this.b,!1)
return s?A.lf(q.$0(),p).bW():A.l6(q.$0(),p).bW()},
fK(a){if(a.aB(4)!=="RIFF")return!1
a.l()
if(a.aB(4)!=="WEBP")return!1
return!0},
fM(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(s=a.c,r=a.b;a.d<s;){q=a.aB(4)
p=a.l()
o=p+1>>>1<<1>>>0
n=a.d
m=n-r
switch(q){case"VP8X":if(!this.l5(a,b))return!1
break
case"VP8 ":b.ay=m
b.ch=p
b.f=B.b6
break
case"VP8L":b.ay=m
b.ch=p
b.f=B.aG
break
case"ALPH":b.toString
n=a.a
l=a.e
k=J.a7(n)
j=k.gn(n)
k=k.gn(n)
n=new A.ab(n,0,Math.min(j,k),0,l)
b.at=n
n.d=a.d
a.d+=o
break
case"ANIM":b.f=B.b7
i=a.l()
n=new Uint8Array(4)
n[0]=i>>>16&255
n[1]=i>>>8&255
n[2]=i&255
n[3]=i>>>24&255
b.c=new A.cA(n)
b.y=a.q()
break
case"ANMF":if(!this.l0(a,b,p))return!1
break
case"ICCP":b.toString
h=a.aD(p)
a.d=n+(h.c-h.d)
b.r=h.Z()
break
case"EXIF":b.toString
b.w=a.aB(p)
break
case"XMP ":b.toString
a.aB(p)
break
default:a.d=n+o
break}n=a.d
g=o-(n-r-m)
if(g>0)a.d=n+g}if(!b.d)b.d=b.at!=null
return b.f!==B.aF},
l5(a,b){var s,r,q,p,o=a.I()
if((o&192)!==0)return!1
s=B.a.j(o,4)
r=B.a.j(o,1)
if((o&1)!==0)return!1
if(a.bw()!==0)return!1
q=a.bw()
p=a.bw()
b.a=q+1
b.b=p+1
b.e=(r&1)!==0
b.d=(s&1)!==0
return!0},
l0(a,b,c){var s=new A.hI(a.bw()*2,a.bw()*2,a.bw()+1,a.bw()+1,a.bw())
s.jo(a,c)
if(s.w!==0)return!1
B.c.C(b.z,s)
return!0}}
A.ly.prototype={
$0(){return this.a.mE(this.b)},
$S:41}
A.lw.prototype={
$0(){return this.a.kk(this.b)},
$S:1}
A.lx.prototype={
$0(){return this.a.mC(this.b,this.c)},
$S:1}
A.lv.prototype={
$0(){var s=this.b
return this.a.cr(s.ch,s.ay)},
$S:57}
A.lz.prototype={
bH(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
A.c7(a)
s=a.ga8().length>1
if(s)A.up(a)
r=A.uq(a)
q=A.us(a)
p=this.fF(a)
o=p.length>1
if(!s&&r==null&&q==null&&!o)return A.q7(p)
n=q!=null
m=o||A.ur(a)
l=r!=null
k=n?32:0
m=m?16:0
j=l?8:0
i=s?2:0
h=a.gJ()
g=a.gE()
f=A.a_(!1,8192)
f.t(k|m|j|i|0)
f.t(0)
f.t(0)
f.t(0)
A.ec(f,h-1)
A.ec(f,g-1)
e=A.k([new A.c0("VP8X",J.D(B.d.gu(f.c),0,f.a))],t.iu)
if(n)B.c.C(e,new A.c0("ICCP",q))
if(s){d=a.f
n=A.lA(d,new A.lB())
m=A.lA(d,new A.lC())
k=A.lA(d,new A.lD())
j=A.lA(d,new A.lE())
i=a.r
f=A.a_(!1,8192)
f.M((j<<24|n<<16|m<<8|k)>>>0)
f.a9(B.a.H(i,0,65535))
B.c.C(e,new A.c0("ANIM",J.D(B.d.gu(f.c),0,f.a)))
for(n=a.ga8(),m=n.length,c=0;c<n.length;n.length===m||(0,A.I)(n),++c){b=n[c]
k=b.a
j=k==null
i=j?null:k.a
if(i==null)i=0
k=j?null:k.b
if(k==null)k=0
j=b.y
B.c.C(e,new A.c0("ANMF",A.ww(!1,!0,j,b===a?p:this.fF(b),k,i,0,0)))}}else B.c.cz(e,p)
if(l)B.c.C(e,new A.c0("EXIF",r))
return A.q7(e)},
fF(a){var s=A.k([new A.c0("VP8L",new A.ln(!0).n8(a))],t.iu)
return s}}
A.lB.prototype={
$1(a){var s=a.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
$S:7}
A.lC.prototype={
$1(a){return a.gA()},
$S:7}
A.lD.prototype={
$1(a){return a.gB()},
$S:7}
A.lE.prototype={
$1(a){return a.gv()},
$S:7}
A.mS.prototype={
$1(a){var s,r,q=this,p=q.a,o=q.b,n=p.aa(a)/o,m=n-q.c,l=q.d>=3,k=l?p.aR(a)/o:n,j=k-q.e
l=l?p.aQ(a)/o:n
s=l-q.f
r=p.aK(a)/o-q.r
return m*m+j*j+s*s+r*r},
$S:44}
A.hp.prototype={
ac(){return"IccProfileCompression."+this.b}}
A.bM.prototype={
mU(){var s,r=this
if(r.b===B.aO)return r.c
s=t.L.a(r.c)
s=A.qy(null).ig(s,null,15)
r.c=s
r.b=B.aO
return s},
i9(){var s,r=this
if(r.b===B.R)return r.c
s=A.fZ(r.c,16777216)
r.c=s
r.b=B.R
return s}}
A.hm.prototype={
ac(){return"FrameType."+this.b}}
A.a3.prototype={
ga8(){var s=this.x
return s===$?this.x=A.k([],t.g):s},
jf(a,b,c,d){var s,r,q,p=this,o=a.gL(),n=a.ga_(),m=a.a
p.fu(d,b,o,n,m==null?null:m.gO())
o=a.b
if(o!=null)p.b=A.dK(o,t.N,t.A)
o=a.d
if(o!=null){n=t.N
p.d=A.dK(o,n,n)}B.c.C(p.ga8(),p)
if(!c){s=a.ga8().length
for(o=t.g,r=1;r<s;++r){q=a.x
if(q===$)q=a.x=A.k([],o)
if(!(r<q.length))return A.a(q,r)
p.aM(A.ht(q[r],b,!1,d))}}},
je(a,b,c){var s,r,q,p,o=this,n=a.b
if(n!=null)o.b=A.dK(n,t.N,t.A)
n=a.d
if(n!=null){s=t.N
o.d=A.dK(n,s,s)}B.c.C(o.ga8(),o)
if(!b&&a.ga8().length>1){r=a.ga8().length
for(n=t.g,q=1;q<r;++q){p=a.x
if(p===$)p=a.x=A.k([],n)
if(!(q<p.length))return A.a(p,q)
o.aM(A.aP(p[q],!1,!1))}}},
aM(a){var s=this
if(a==null)a=A.aP(s,!0,!0)
a.z=s.ga8().length
if(s.ga8().length===0||B.c.geG(s.ga8())!==a)B.c.C(s.ga8(),a)
return a},
fu(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.b.bc(a*d/8)
r=new A.dy($,s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.bc(a/8)
r=new A.dy($,s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.b.bc(a*(d<<1>>>0)/8)
r=new A.dz($,s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.bc(a/4)
r=new A.dz($,s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.b.bc(a*1.5):B.b.bc(a/2)
r=new A.dB($,s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.bc(a/2)
r=new A.dB($,s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.bB(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.bB(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.bQ(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.bQ(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=A.rN(a,b,d)
break
case 6:q.a=new A.eG(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.eE(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.eF(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=A.rL(a,b,d)
break
case 10:q.a=A.rM(a,b,d)
break
case 11:q.a=new A.eD(new Float64Array(a*b*4*d),a,b,d)
break}},
G(a){var s=this
return"Image("+s.gJ()+", "+s.gE()+", "+s.gL().b+", "+s.ga_()+")"},
gJ(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gE(){var s=this.a
s=s==null?null:s.b
return s==null?0:s},
gL(){var s=this.a
s=s==null?null:s.gL()
return s==null?B.e:s},
gb4(){var s=this.a
s=s==null?null:s.gb4()
return s==null?B.H:s},
gb0(){var s=this.e
return s==null?this.e=new A.b6(A.E(t.N,t.P)):s},
iP(a,b){var s=this,r=s.b;(r==null?s.b=A.E(t.N,t.A):r).i(0,a,b)
if(s.b.a===0)s.b=null},
gK(a){var s=this.a
return s.gK(s)},
gu(a){var s=this.a
s=s==null?null:s.gu(s)
if(s==null)s=B.d.gu(new Uint8Array(0))
return s},
Z(){var s=this.a
s=s==null?null:J.L(s.gu(s))
return s==null?J.L(this.gu(0)):s},
gcD(a){var s=this.a
s=s==null?null:J.r9(s.gu(s))
return s==null?0:s},
ga_(){var s=this.a
s=s==null?null:s.gO()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s},
gbd(){var s=this.a
s=s==null?null:s.gbd()
return s===!0},
gag(){var s=this.a
return(s==null?null:s.gO())!=null},
gaN(){var s=this.a
s=s==null?null:s.gaN()
return s==null?0:s},
ik(a,b){return a>=0&&b>=0&&a<this.gJ()&&b<this.gE()},
aZ(a,b,c,d){var s=this.a
s=s==null?null:s.aZ(a,b,c,d)
if(s==null)s=new A.b5(new Uint8Array(0))
return s},
S(a,b,c){var s=this.a
s=s==null?null:s.S(a,b,c)
return s==null?new A.F():s},
aS(a,b){return this.S(a,b,null)},
aw(a,b){if(a<0||a>=this.gJ()||b<0||b>=this.gE())return new A.F()
return this.S(a,b,null)},
eP(a,b,c){switch(c.a){case 0:return this.aw(B.b.h(a),B.b.h(b))
case 1:case 3:return this.iM(a,b)
case 2:case 4:return this.iL(a,b)}},
iM(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=B.b.h(a4),a2=a1-(a4>=0?0:1),a3=a2+1
a1=B.b.h(a5)
s=a1-(a5>=0?0:1)
r=s+1
q=a4-a2
p=a5-s
a1=new A.jO(q,p)
o=a0.aw(a2,s)
n=r>=a0.gE()?o:a0.aw(a2,r)
m=a3>=a0.gJ()?o:a0.aw(a3,s)
l=a3>=a0.gJ()||r>=a0.gE()?o:a0.aw(a3,r)
k=o.gv()
j=m.gv()
i=n.gv()
h=l.gv()
g=a1.$4(k,j,i,h)
if(a0.ga_()===2||a0.ga_()===4)f=k===j&&k===i&&k===h
else f=!0
if(!f&&g>0){k=o.gv()
j=m.gv()
i=n.gv()
h=l.gv()
a1=o.gp()
e=m.gp()
d=n.gp()
c=l.gp()
b=A.fX(a1,e,d,c,k,j,i,h,q,p,g)
a1=o.gA()
e=m.gA()
d=n.gA()
c=l.gA()
a=A.fX(a1,e,d,c,k,j,i,h,q,p,g)
a1=o.gB()
e=m.gB()
d=n.gB()
c=l.gB()
return a0.aZ(b,a,A.fX(a1,e,d,c,k,j,i,h,q,p,g),g)}return a0.aZ(a1.$4(o.gp(),m.gp(),n.gp(),l.gp()),a1.$4(o.gA(),m.gA(),n.gA(),l.gA()),a1.$4(o.gB(),m.gB(),n.gB(),l.gB()),g)},
iL(f6,f7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0=this,f1=B.b.h(f6),f2=f1-(f6>=0?0:1),f3=f2-1,f4=f2+1,f5=f2+2
f1=B.b.h(f7)
s=f1-(f7>=0?0:1)
r=s-1
q=s+1
p=s+2
o=f6-f2
n=f7-s
f1=new A.jN()
m=f0.aw(f2,s)
l=m.gv()
k=f3<0
j=!k
i=!j||r<0?m:f0.aw(f3,r)
h=r<0
g=h?m:f0.aw(f2,r)
f=h||f4>=f0.gJ()?m:f0.aw(f4,r)
e=f5>=f0.gJ()||h?m:f0.aw(f5,r)
d=i.gv()
c=g.gv()
b=f.gv()
a=e.gv()
a0=f1.$5(o,d,c,b,a)
a1=d===l&&c===l&&b===l&&a===l
a2=k?m:f0.aw(f3,s)
a3=f4>=f0.gJ()?m:f0.aw(f4,s)
a4=f5>=f0.gJ()?m:f0.aw(f5,s)
a5=a2.gv()
a6=a3.gv()
a7=a4.gv()
a8=f1.$5(o,a5,l,a6,a7)
a9=a5===l&&a6===l&&a7===l
b0=!j||q>=f0.gE()?m:f0.aw(f3,q)
b1=q>=f0.gE()?m:f0.aw(f2,q)
b2=f4>=f0.gJ()||q>=f0.gE()?m:f0.aw(f4,q)
b3=f5>=f0.gJ()||q>=f0.gE()?m:f0.aw(f5,q)
b4=b0.gv()
b5=b1.gv()
b6=b2.gv()
b7=b3.gv()
b8=f1.$5(o,b4,b5,b6,b7)
b9=b4===l&&b5===l&&b6===l&&b7===l
c0=!j||p>=f0.gE()?m:f0.aw(f3,p)
c1=p>=f0.gE()?m:f0.aw(f2,p)
c2=f4>=f0.gJ()||p>=f0.gE()?m:f0.aw(f4,p)
c3=f5>=f0.gJ()||p>=f0.gE()?m:f0.aw(f5,p)
c4=c0.gv()
c5=c1.gv()
c6=c2.gv()
c7=c3.gv()
c8=f1.$5(o,c4,c5,c6,c7)
c9=c4===l&&c5===l&&c6===l&&c7===l
d0=f1.$5(n,a0,a8,b8,c8)
d1=f0.gb4()!==B.a8
d2=f0.gD()
d3=f0.gb4()===B.a7?-d2-1:0
if(f0.ga_()===2||f0.ga_()===4)d4=a1&&a9&&b9&&c9
else d4=!0
if(!d4&&d0>0)return f0.mF(A.k([i,g,f,e,a2,m,a3,a4,b0,b1,b2,b3,c0,c1,c2,c3],t.bF),o,n,d0,d1,d3,d2)
d5=f1.$5(o,i.gp(),g.gp(),f.gp(),e.gp())
d6=f1.$5(o,i.gA(),g.gA(),f.gA(),e.gA())
d7=f1.$5(o,i.gB(),g.gB(),f.gB(),e.gB())
d8=f1.$5(o,a2.gp(),m.gp(),a3.gp(),a4.gp())
d9=f1.$5(o,a2.gA(),m.gA(),a3.gA(),a4.gA())
e0=f1.$5(o,a2.gB(),m.gB(),a3.gB(),a4.gB())
e1=f1.$5(o,b0.gp(),b1.gp(),b2.gp(),b3.gp())
e2=f1.$5(o,b0.gA(),b1.gA(),b2.gA(),b3.gA())
e3=f1.$5(o,b0.gB(),b1.gB(),b2.gB(),b3.gB())
e4=f1.$5(o,c0.gp(),c1.gp(),c2.gp(),c3.gp())
e5=f1.$5(o,c0.gA(),c1.gA(),c2.gA(),c3.gA())
e6=f1.$5(o,c0.gB(),c1.gB(),c2.gB(),c3.gB())
e7=f1.$5(n,d5,d8,e1,e4)
e8=f1.$5(n,d6,d9,e2,e5)
e9=f1.$5(n,d7,e0,e3,e6)
if(d1){if(e7<d3)f1=d3
else f1=e7>d2?d2:e7
if(e8<d3)k=d3
else k=e8>d2?d2:e8
if(e9<d3)j=d3
else j=e9>d2?d2:e9
if(d0<d3)h=d3
else h=d0>d2?d2:d0
return f0.aZ(f1,k,j,h)}return f0.aZ(e7,e8,e9,d0)},
mF(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j
t.ev.a(a)
s=new Float64Array(16)
r=new Float64Array(16)
for(q=0,p=0;p<16;++p){o=a[p].gv()
if(!(p<16))return A.a(s,p)
s[p]=o
if(o!==0)q=(q|B.a.P(1,p))>>>0}n=A.qb(s,b,c)
for(p=0;p<16;++p){m=a[p].gp()
if(!(p<16))return A.a(r,p)
r[p]=m}l=A.nd(A.nY(r,s,n,d),r,q)
for(p=0;p<16;++p){m=a[p].gA()
if(!(p<16))return A.a(r,p)
r[p]=m}k=A.nd(A.nY(r,s,n,d),r,q)
for(p=0;p<16;++p){m=a[p].gB()
if(!(p<16))return A.a(r,p)
r[p]=m}j=A.nd(A.nY(r,s,n,d),r,q)
if(!e)return this.aZ(l,k,j,d)
if(d<f)m=f
else m=d>g?g:d
return this.aZ(l,k,j,m)},
cq(a,b,c){var s=this.a,r=s==null?null:s.gO()
if(r!=null){s=this.a
if(s!=null)s.aT(a,b,A.h_(r,c))
return}s=this.a
if(s!=null)s.ap(a,b,c.gp(),c.gA(),c.gB(),c.gv())},
iQ(a,b,c){var s=this.a
return s==null?null:s.aT(a,b,c)},
gD(){var s=this.a
s=s==null?null:s.gD()
return s==null?0:s},
cA(a,b){var s=this.a
return s==null?null:s.cA(0,b)},
cj(a){return this.cA(0,null)},
d0(b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null
if(b2==null)b2=a9.gL()
if(b4==null)b4=a9.ga_()
s=b1==null
if(s)b1=B.cu.k(0,b2)
r=!1
if(b2===a9.gL())if(b4===a9.ga_()){if(!b5){q=a9.a
q=(q==null?b0:q.gO())==null}else q=!1
if(!q){if(b5){r=a9.a
r=(r==null?b0:r.gO())!=null}}else r=!0}if(r){p=A.aP(a9,!1,!1)
if(!s)s=p.ga_()===2||p.ga_()===4
else s=!1
if(s)for(s=p.ga8(),r=s.length,o=0;o<s.length;s.length===r||(0,A.I)(s),++o)for(q=s[o].a,q=q.gK(q);q.F();){n=q.gR()
b1.toString
n.sv(b1)}return p}for(s=a9.ga8(),r=s.length,q=t.N,m=t.p,l=b0,o=0;o<s.length;s.length===r||(0,A.I)(s),++o){k=s[o]
j=k.a
i=j==null
h=i?b0:j.a
if(h==null)h=0
j=i?b0:j.b
if(j==null)j=0
i=k.e
i=i==null?b0:A.ds(i)
g=k.c
if(g==null)g=b0
else{f=g.a
e=g.b
g=g.c
g=new A.bM(f,e,new Uint8Array(g.subarray(0,A.iR(0,b0,g.length))))}f=k.f
f=f==null?b0:new A.b5(new Uint8Array(A.o(f.a)))
e=k.w
d=k.r
p=A.R(f,i,b2,k.y,e,j,g,d,b4,b0,B.e,h,b5)
j=k.d
p.siy(j!=null?A.dK(j,q,q):b0)
if(l!=null)l.aM(p)
else l=p
j=p.a
c=j==null?b0:j.gO()
j=p.a
j=j==null?b0:j.gO()
b=j==null?b0:j.gL()
if(b==null)b=b2
if(c!=null){j=c.b
a=j===2||j>3
a0=A.E(m,m)
j=k.a
a1=j==null?b0:j.S(0,0,b0)
if(a1==null)a1=new A.F()
for(j=p.a,j=j.gK(j),a2=0;j.F();){a3=j.gR()
a4=B.b.b8(a1.gah()*255)
a5=B.b.b8(a1.gai()*255)
a6=B.b.b8(a1.gaj()*255)
a7=A.qu(a4,a5,a6,a?B.b.b8(a1.ga1()*255):0)
if(a0.af(a7)){i=a0.k(0,a7)
i.toString
a3.sY(i)}else{a0.i(0,a7,a2)
a3.sY(a2)
a8=A.aJ(a1,b1,b,b4,b0)
if(a)c.bm(a2,a8.gp(),a8.gA(),a8.gB(),a8.gv())
else c.bb(a2,a8.gp(),a8.gA(),a8.gB());++a2}a1.F()}}else if(!A.rO(k,p,b1))A.p0(k,p,b1)
if(b3)break}l.toString
return l},
aO(a){return this.d0(null,a,!1,null,!1)},
dG(a,b,c){return this.d0(null,a,b,c,!1)},
i5(a){return this.d0(null,null,!1,a,!1)},
ez(a,b){return this.d0(null,a,!1,b,!1)},
eA(a,b){return this.d0(null,a,!1,null,b)},
k_(a,b,c){var s,r=65536
switch(b.a){case 0:return null
case 1:return null
case 2:return null
case 3:s=a===B.m?r:256
return new A.aY(new Uint8Array(s*c),s,c)
case 4:s=a===B.m?r:256
return new A.f9(new Uint16Array(s*c),s,c)
case 5:s=a===B.m?r:256
return new A.dO(new Uint32Array(s*c),s,c)
case 6:s=a===B.m?r:256
return new A.f8(new Int8Array(s*c),s,c)
case 7:s=a===B.m?r:256
return new A.f6(new Int16Array(s*c),s,c)
case 8:s=a===B.m?r:256
return new A.f7(new Int32Array(s*c),s,c)
case 9:s=a===B.m?r:256
return new A.f3(new Uint16Array(s*c),s,c)
case 10:s=a===B.m?r:256
return new A.f4(new Float32Array(s*c),s,c)
case 11:s=a===B.m?r:256
return new A.f5(new Float64Array(s*c),s,c)}},
siy(a){this.d=t.lG.a(a)}}
A.jO.prototype={
$4(a,b,c,d){var s=this.b
return a+this.a*(b-a+s*(a+d-c-b))+s*(c-a)},
$S:45}
A.jN.prototype={
$5(a,b,c,d,e){var s=-b,r=a*a
return c+0.5*(a*(s+d)+r*(2*b-5*c+4*d-e)+r*a*(s+3*c-3*d+e))},
$S:46}
A.aq.prototype={
gO(){return null},
cA(a,b){var s,r,q,p,o=this
if(o.gO()==null)if(b==null)s=null
else{r=o.gL()
q=b.gn(b)===3?4:null
q=b.al(o.gD(),r,q)
s=q}else s=b
for(r=o.gK(o),q=s==null;r.F();){p=r.gR()
if(q){p.sp(0)
p.sA(0)
p.sB(0)
p.sv(0)}else p.ba(s)}}}
A.dx.prototype={
aI(a){var s=this,r=s.d
if(a)r=new Uint16Array(r.length)
else r=new Uint16Array(A.o(r))
return new A.dx(r,s.a,s.b,s.c)},
T(){return this.aI(!1)},
gL(){return B.G},
gb4(){return B.a8},
gu(a){return B.E.gu(this.d)},
gaN(){return 16},
gau(){return this.a*this.c*2},
gK(a){return A.no(this)},
br(a,b,c,d,e){return A.bo(A.no(this),b,c,d,e)},
gn(a){return this.d.byteLength},
gD(){return 1},
gbd(){return!0},
aZ(a,b,c,d){var s,r
if(d==null){s=new Uint16Array(3)
r=new A.cu(s)
s[0]=A.K(a)
s[1]=A.K(b)
s[2]=A.K(c)
s=r}else{s=new Uint16Array(4)
r=new A.cu(s)
s[0]=A.K(a)
s[1]=A.K(b)
s[2]=A.K(c)
s[3]=A.K(d)
s=r}return s},
S(a,b,c){if(c==null||!(c instanceof A.d_)||c.d!==this)c=A.no(this)
c.ae(a,b)
return c},
aS(a,b){return this.S(a,b,null)},
aT(a,b,c){var s,r=this.c,q=b*this.a*r+a*r
r=this.d
s=A.K(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aV(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=A.K(c)
p.$flags&2&&A.b(p)
s=p.length
if(!(q>=0&&q<s))return A.a(p,q)
p[q]=o
if(r>2){r=q+1
o=A.K(d)
if(!(r<s))return A.a(p,r)
p[r]=o
o=q+2
r=A.K(e)
if(!(o<s))return A.a(p,o)
p[o]=r}},
ap(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d,n=A.K(c)
o.$flags&2&&A.b(o)
s=o.length
if(!(p>=0&&p<s))return A.a(o,p)
o[p]=n
if(q===2){q=p+1
n=A.K(f)
if(!(q<s))return A.a(o,q)
o[q]=n}else if(q>2){n=p+1
r=A.K(d)
if(!(n<s))return A.a(o,n)
o[n]=r
r=p+2
n=A.K(e)
if(!(r<s))return A.a(o,r)
o[r]=n
if(q>3){q=p+3
n=A.K(f)
if(!(q<s))return A.a(o,q)
o[q]=n}}},
G(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.cg.prototype={
aI(a){var s=this,r=s.d
if(a)r=new Float32Array(r.length)
else r=new Float32Array(A.o(r))
return new A.cg(r,s.a,s.b,s.c)},
T(){return this.aI(!1)},
gL(){return B.I},
gb4(){return B.a8},
gu(a){return B.a2.gu(this.d)},
gaN(){return 32},
gK(a){return A.np(this)},
br(a,b,c,d,e){return A.bo(A.np(this),b,c,d,e)},
gn(a){return this.d.byteLength},
gD(){return 1},
gau(){return this.a*this.c*4},
gbd(){return!0},
aZ(a,b,c,d){var s,r
if(d==null){s=new Float32Array(3)
r=new A.cv(s)
s[0]=a
s[1]=b
s[2]=c
s=r}else s=A.rp(a,b,c,d)
return s},
S(a,b,c){if(c==null||!(c instanceof A.d0)||c.d!==this)c=A.np(this)
c.ae(a,b)
return c},
aS(a,b){return this.S(a,b,null)},
aT(a,b,c){var s=this.c,r=b*this.a*s+a*s
s=this.d
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=c},
aV(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d
p.$flags&2&&A.b(p)
s=p.length
if(!(q>=0&&q<s))return A.a(p,q)
p[q]=c
if(r>2){r=q+1
if(!(r<s))return A.a(p,r)
p[r]=d
r=q+2
if(!(r<s))return A.a(p,r)
p[r]=e}},
ap(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d
o.$flags&2&&A.b(o)
s=o.length
if(!(p>=0&&p<s))return A.a(o,p)
o[p]=c
if(q===2){q=p+1
if(!(q<s))return A.a(o,q)
o[q]=f}else if(q>2){r=p+1
if(!(r<s))return A.a(o,r)
o[r]=d
r=p+2
if(!(r<s))return A.a(o,r)
o[r]=e
if(q>3){q=p+3
if(!(q<s))return A.a(o,q)
o[q]=f}}},
G(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
cA(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
if(b==null){s=i.d
B.a2.a6(s,0,s.length,0)
return}s=i.c
r=t.a
q=s===2?A.k([b.gah(),b.ga1()],r):A.k([b.gah(),b.gai(),b.gaj(),b.ga1()],r)
p=i.a*i.b*s
for(r=i.d,o=q.length,n=r.$flags|0,m=0;m<p;m+=s)for(l=0;l<s;++l){k=m+l
if(!(l<o))return A.a(q,l)
j=q[l]
n&2&&A.b(r)
if(!(k>=0&&k<r.length))return A.a(r,k)
r[k]=j}}}
A.eD.prototype={
aI(a){var s=this,r=s.d
if(a)r=new Float64Array(r.length)
else r=new Float64Array(A.o(r))
return new A.eD(r,s.a,s.b,s.c)},
T(){return this.aI(!1)},
gL(){return B.P},
gb4(){return B.a8},
gu(a){return B.r.gu(this.d)},
gn(a){return this.d.byteLength},
gaN(){return 64},
gK(a){return A.nq(this)},
br(a,b,c,d,e){return A.bo(A.nq(this),b,c,d,e)},
gD(){return 1},
gau(){return this.a*this.c*8},
gbd(){return!0},
aZ(a,b,c,d){var s,r
if(d==null){s=new Float64Array(3)
r=new A.cw(s)
s[0]=a
s[1]=b
s[2]=c
s=r}else{s=new Float64Array(4)
r=new A.cw(s)
s[0]=a
s[1]=b
s[2]=c
s[3]=d
s=r}return s},
S(a,b,c){if(c==null||!(c instanceof A.d1)||c.d!==this)c=A.nq(this)
c.ae(a,b)
return c},
aS(a,b){return this.S(a,b,null)},
aT(a,b,c){var s=this.c,r=b*this.a*s+a*s
s=this.d
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=c},
aV(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d
p.$flags&2&&A.b(p)
s=p.length
if(!(q>=0&&q<s))return A.a(p,q)
p[q]=c
if(r>2){r=q+1
if(!(r<s))return A.a(p,r)
p[r]=d
r=q+2
if(!(r<s))return A.a(p,r)
p[r]=e}},
ap(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d
o.$flags&2&&A.b(o)
s=o.length
if(!(p>=0&&p<s))return A.a(o,p)
o[p]=c
if(q===2){q=p+1
if(!(q<s))return A.a(o,q)
o[q]=f}else if(q>2){r=p+1
if(!(r<s))return A.a(o,r)
o[r]=d
r=p+2
if(!(r<s))return A.a(o,r)
o[r]=e
if(q>3){q=p+3
if(!(q<s))return A.a(o,q)
o[q]=f}}},
G(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.eE.prototype={
aI(a){var s=this,r=s.d
if(a)r=new Int16Array(r.length)
else r=new Int16Array(A.o(r))
return new A.eE(r,s.a,s.b,s.c)},
T(){return this.aI(!1)},
gL(){return B.U},
gb4(){return B.a7},
gu(a){return B.ab.gu(this.d)},
gK(a){return A.nr(this)},
br(a,b,c,d,e){return A.bo(A.nr(this),b,c,d,e)},
gn(a){return this.d.byteLength},
gD(){return 32767},
gbd(){return!0},
gaN(){return 16},
gau(){return this.a*this.c*2},
aZ(a,b,c,d){var s,r,q,p,o,n
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new Int16Array(3)
o=new A.cx(p)
p[0]=s
p[1]=r
p[2]=q
s=o}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new Int16Array(4)
n=new A.cx(o)
o[0]=s
o[1]=r
o[2]=q
o[3]=p
s=n}return s},
S(a,b,c){if(c==null||!(c instanceof A.d2)||c.d!==this)c=A.nr(this)
c.ae(a,b)
return c},
aS(a,b){return this.S(a,b,null)},
aT(a,b,c){var s,r=this.c,q=b*this.a*r+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aV(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.h(c)
p.$flags&2&&A.b(p)
s=p.length
if(!(q>=0&&q<s))return A.a(p,q)
p[q]=o
if(r>2){r=q+1
o=B.b.h(d)
if(!(r<s))return A.a(p,r)
p[r]=o
o=q+2
r=B.b.h(e)
if(!(o<s))return A.a(p,o)
p[o]=r}},
ap(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d,n=B.b.h(c)
o.$flags&2&&A.b(o)
s=o.length
if(!(p>=0&&p<s))return A.a(o,p)
o[p]=n
if(q===2){q=p+1
n=B.b.h(f)
if(!(q<s))return A.a(o,q)
o[q]=n}else if(q>2){n=p+1
r=B.b.h(d)
if(!(n<s))return A.a(o,n)
o[n]=r
r=p+2
n=B.b.h(e)
if(!(r<s))return A.a(o,r)
o[r]=n
if(q>3){q=p+3
n=B.b.h(f)
if(!(q<s))return A.a(o,q)
o[q]=n}}},
G(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.eF.prototype={
aI(a){var s=this,r=s.d
if(a)r=new Int32Array(r.length)
else r=new Int32Array(A.o(r))
return new A.eF(r,s.a,s.b,s.c)},
T(){return this.aI(!1)},
gL(){return B.V},
gb4(){return B.a7},
gu(a){return B.u.gu(this.d)},
gaN(){return 32},
gau(){return this.a*this.c*4},
gK(a){return A.ns(this)},
br(a,b,c,d,e){return A.bo(A.ns(this),b,c,d,e)},
gn(a){return this.d.byteLength},
gD(){return 2147483647},
gbd(){return!0},
aZ(a,b,c,d){var s,r,q,p,o,n
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new Int32Array(3)
o=new A.cy(p)
p[0]=s
p[1]=r
p[2]=q
s=o}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new Int32Array(4)
n=new A.cy(o)
o[0]=s
o[1]=r
o[2]=q
o[3]=p
s=n}return s},
S(a,b,c){if(c==null||!(c instanceof A.d3)||c.d!==this)c=A.ns(this)
c.ae(a,b)
return c},
aS(a,b){return this.S(a,b,null)},
aT(a,b,c){var s,r=this.c,q=b*this.a*r+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aV(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.h(c)
p.$flags&2&&A.b(p)
s=p.length
if(!(q>=0&&q<s))return A.a(p,q)
p[q]=o
if(r>2){r=q+1
o=B.b.h(d)
if(!(r<s))return A.a(p,r)
p[r]=o
o=q+2
r=B.b.h(e)
if(!(o<s))return A.a(p,o)
p[o]=r}},
ap(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d,n=B.b.h(c)
o.$flags&2&&A.b(o)
s=o.length
if(!(p>=0&&p<s))return A.a(o,p)
o[p]=n
if(q===2){q=p+1
n=B.b.h(f)
if(!(q<s))return A.a(o,q)
o[q]=n}else if(q>2){n=p+1
r=B.b.h(d)
if(!(n<s))return A.a(o,n)
o[n]=r
r=p+2
n=B.b.h(e)
if(!(r<s))return A.a(o,r)
o[r]=n
if(q>3){q=p+3
n=B.b.h(f)
if(!(q<s))return A.a(o,q)
o[q]=n}}},
G(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.eG.prototype={
aI(a){var s=this,r=s.d
if(a)r=new Int8Array(r.length)
else r=new Int8Array(A.o(r))
return new A.eG(r,s.a,s.b,s.c)},
T(){return this.aI(!1)},
gL(){return B.T},
gb4(){return B.a7},
gu(a){return B.aC.gu(this.d)},
gau(){return this.a*this.c},
gK(a){return A.nt(this)},
br(a,b,c,d,e){return A.bo(A.nt(this),b,c,d,e)},
gn(a){return this.d.byteLength},
gD(){return 127},
gbd(){return!0},
gaN(){return 8},
aZ(a,b,c,d){var s,r,q,p,o,n
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new Int8Array(3)
o=new A.cz(p)
p[0]=s
p[1]=r
p[2]=q
s=o}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new Int8Array(4)
n=new A.cz(o)
o[0]=s
o[1]=r
o[2]=q
o[3]=p
s=n}return s},
S(a,b,c){if(c==null||!(c instanceof A.d4)||c.d!==this)c=A.nt(this)
c.ae(a,b)
return c},
aS(a,b){return this.S(a,b,null)},
aT(a,b,c){var s,r=this.c,q=b*(this.a*r)+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aV(a,b,c,d,e){var s,r=this.c,q=b*(this.a*r)+a*r,p=this.d,o=B.b.h(c)
p.$flags&2&&A.b(p)
s=p.length
if(!(q>=0&&q<s))return A.a(p,q)
p[q]=o
if(r>2){r=q+1
o=B.b.h(d)
if(!(r<s))return A.a(p,r)
p[r]=o
o=q+2
r=B.b.h(e)
if(!(o<s))return A.a(p,o)
p[o]=r}},
ap(a,b,c,d,e,f){var s,r,q=this.c,p=b*(this.a*q)+a*q,o=this.d,n=B.b.h(c)
o.$flags&2&&A.b(o)
s=o.length
if(!(p>=0&&p<s))return A.a(o,p)
o[p]=n
if(q===2){q=p+1
n=B.b.h(f)
if(!(q<s))return A.a(o,q)
o[q]=n}else if(q>2){n=p+1
r=B.b.h(d)
if(!(n<s))return A.a(o,n)
o[n]=r
r=p+2
n=B.b.h(e)
if(!(r<s))return A.a(o,r)
o[r]=n
if(q>3){q=p+3
n=B.b.h(f)
if(!(q<s))return A.a(o,q)
o[q]=n}}},
G(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.dy.prototype={
nV(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.z("data")
this.d=s},
aI(a){var s,r=this,q=r.d
if(a){q===$&&A.c("data")
q=new Uint8Array(q.length)}else{q===$&&A.c("data")
q=new Uint8Array(A.o(q))}s=r.f
s=s==null?null:s.T()
return new A.dy(q,r.e,s,r.a,r.b,r.c)},
T(){return this.aI(!1)},
gL(){return B.A},
gb4(){return B.H},
gn(a){var s=this.d
s===$&&A.c("data")
return s.byteLength},
gD(){var s=this.f
s=s==null?null:s.gD()
return s==null?1:s},
gbd(){return!1},
gu(a){var s=this.d
s===$&&A.c("data")
return B.d.gu(s)},
gaN(){return 1},
gK(a){return A.fa(this)},
br(a,b,c,d,e){return A.bo(A.fa(this),b,c,d,e)},
aZ(a,b,c,d){var s,r,q,p
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new A.cB(3,0)
p.bQ(0,s)
p.bQ(1,r)
p.bQ(2,q)
s=p}else{s=new A.cB(4,0)
s.ar(B.b.h(a),B.b.h(b),B.b.h(c),B.b.h(d))}return s},
S(a,b,c){if(c==null||!(c instanceof A.d5)||c.f!==this)c=A.fa(this)
c.ae(a,b)
return c},
aS(a,b){return this.S(a,b,null)},
aT(a,b,c){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.fa(r):s).ae(a,b)
r.r.aF(0,c)},
aV(a,b,c,d,e){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.fa(r):s).ae(a,b)
r.r.b2(c,d,e)},
ap(a,b,c,d,e,f){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.fa(r):s).ae(a,b)
r.r.ar(c,d,e,f)},
G(a){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
gau(){return this.e},
gO(){return this.f}}
A.bQ.prototype={
aI(a){var s,r=this,q=r.d
if(a)q=new Uint16Array(q.length)
else q=new Uint16Array(A.o(q))
s=r.e
s=s==null?null:s.T()
return new A.bQ(q,s,r.a,r.b,r.c)},
T(){return this.aI(!1)},
gL(){return B.m},
gb4(){return B.H},
gu(a){return B.E.gu(this.d)},
gaN(){return 16},
gD(){var s=this.e
s=s==null?null:s.gD()
return s==null?65535:s},
gau(){return this.a*this.c*2},
gK(a){return A.nu(this)},
br(a,b,c,d,e){return A.bo(A.nu(this),b,c,d,e)},
gn(a){return this.d.byteLength},
gbd(){return!0},
aZ(a,b,c,d){var s,r,q,p,o,n
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new Uint16Array(3)
o=new A.cC(p)
p[0]=s
p[1]=r
p[2]=q
s=o}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new Uint16Array(4)
n=new A.cC(o)
o[0]=s
o[1]=r
o[2]=q
o[3]=p
s=n}return s},
S(a,b,c){if(c==null||!(c instanceof A.d6)||c.d!==this)c=A.nu(this)
c.ae(a,b)
return c},
aS(a,b){return this.S(a,b,null)},
aT(a,b,c){var s,r=this.c,q=b*this.a*r+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aV(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.h(c)
p.$flags&2&&A.b(p)
s=p.length
if(!(q>=0&&q<s))return A.a(p,q)
p[q]=o
if(r>2){r=q+1
o=B.b.h(d)
if(!(r<s))return A.a(p,r)
p[r]=o
o=q+2
r=B.b.h(e)
if(!(o<s))return A.a(p,o)
p[o]=r}},
ap(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d,n=B.b.h(c)
o.$flags&2&&A.b(o)
s=o.length
if(!(p>=0&&p<s))return A.a(o,p)
o[p]=n
if(q===2){q=p+1
n=B.b.h(f)
if(!(q<s))return A.a(o,q)
o[q]=n}else if(q>2){n=p+1
r=B.b.h(d)
if(!(n<s))return A.a(o,n)
o[n]=r
r=p+2
n=B.b.h(e)
if(!(r<s))return A.a(o,r)
o[r]=n
if(q>3){q=p+3
n=B.b.h(f)
if(!(q<s))return A.a(o,q)
o[q]=n}}},
G(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gO(){return this.e}}
A.dz.prototype={
nW(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.z("data")
this.d=s},
aI(a){var s,r=this,q=r.d
if(a){q===$&&A.c("data")
q=new Uint8Array(q.length)}else{q===$&&A.c("data")
q=new Uint8Array(A.o(q))}s=r.f
s=s==null?null:s.T()
return new A.dz(q,r.e,s,r.a,r.b,r.c)},
T(){return this.aI(!1)},
gL(){return B.B},
gb4(){return B.H},
gaN(){return 2},
gu(a){var s=this.d
s===$&&A.c("data")
return B.d.gu(s)},
gK(a){return A.fb(this)},
br(a,b,c,d,e){return A.bo(A.fb(this),b,c,d,e)},
gn(a){var s=this.d
s===$&&A.c("data")
return s.byteLength},
gD(){var s=this.f
s=s==null?null:s.gD()
return s==null?3:s},
gbd(){return!1},
aZ(a,b,c,d){var s,r,q,p
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new A.cD(3,0)
p.bR(0,s)
p.bR(1,r)
p.bR(2,q)
s=p}else{s=new A.cD(4,0)
s.ar(B.b.h(a),B.b.h(b),B.b.h(c),B.b.h(d))}return s},
S(a,b,c){if(c==null||!(c instanceof A.d7)||c.f!==this)c=A.fb(this)
c.ae(a,b)
return c},
aS(a,b){return this.S(a,b,null)},
aT(a,b,c){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.fb(r):s).ae(a,b)
r.r.aG(0,c)},
aV(a,b,c,d,e){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.fb(r):s).ae(a,b)
r.r.b2(c,d,e)},
ap(a,b,c,d,e,f){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.fb(r):s).ae(a,b)
r.r.ar(c,d,e,f)},
G(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
gau(){return this.e},
gO(){return this.f}}
A.dA.prototype={
aI(a){var s=this,r=s.d
if(a)r=new Uint32Array(r.length)
else r=new Uint32Array(A.o(r))
return new A.dA(r,s.a,s.b,s.c)},
T(){return this.aI(!1)},
gL(){return B.Q},
gb4(){return B.H},
gu(a){return B.o.gu(this.d)},
gau(){return this.a*this.c*4},
gaN(){return 32},
gD(){return 4294967295},
gK(a){return A.nv(this)},
br(a,b,c,d,e){return A.bo(A.nv(this),b,c,d,e)},
gn(a){return this.d.byteLength},
gbd(){return!0},
aZ(a,b,c,d){var s,r,q,p,o,n
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new Uint32Array(3)
o=new A.cE(p)
p[0]=s
p[1]=r
p[2]=q
s=o}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new Uint32Array(4)
n=new A.cE(o)
o[0]=s
o[1]=r
o[2]=q
o[3]=p
s=n}return s},
S(a,b,c){if(c==null||!(c instanceof A.d8)||c.d!==this)c=A.nv(this)
c.ae(a,b)
return c},
aS(a,b){return this.S(a,b,null)},
aT(a,b,c){var s,r=this.c,q=b*this.a*r+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aV(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.h(c)
p.$flags&2&&A.b(p)
s=p.length
if(!(q>=0&&q<s))return A.a(p,q)
p[q]=o
if(r>2){r=q+1
o=B.b.h(d)
if(!(r<s))return A.a(p,r)
p[r]=o
o=q+2
r=B.b.h(e)
if(!(o<s))return A.a(p,o)
p[o]=r}},
ap(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d,n=B.b.h(c)
o.$flags&2&&A.b(o)
s=o.length
if(!(p>=0&&p<s))return A.a(o,p)
o[p]=n
if(q===2){q=p+1
n=B.b.h(f)
if(!(q<s))return A.a(o,q)
o[q]=n}else if(q>2){n=p+1
r=B.b.h(d)
if(!(n<s))return A.a(o,n)
o[n]=r
r=p+2
n=B.b.h(e)
if(!(r<s))return A.a(o,r)
o[r]=n
if(q>3){q=p+3
n=B.b.h(f)
if(!(q<s))return A.a(o,q)
o[q]=n}}},
G(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.dB.prototype={
nX(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.z("data")
this.d=s},
aI(a){var s,r=this,q=r.d
if(a){q===$&&A.c("data")
q=new Uint8Array(q.length)}else{q===$&&A.c("data")
q=new Uint8Array(A.o(q))}s=r.f
s=s==null?null:s.T()
return new A.dB(q,r.e,s,r.a,r.b,r.c)},
T(){return this.aI(!1)},
gL(){return B.w},
gb4(){return B.H},
gu(a){var s=this.d
s===$&&A.c("data")
return B.d.gu(s)},
gK(a){return A.fc(this)},
br(a,b,c,d,e){return A.bo(A.fc(this),b,c,d,e)},
gn(a){var s=this.d
s===$&&A.c("data")
return s.byteLength},
gD(){var s=this.f
s=s==null?null:s.gD()
return s==null?15:s},
gbd(){return!1},
gaN(){return 4},
aZ(a,b,c,d){var s,r,q,p,o
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new A.cF(3,new Uint8Array(2))
p.bT(0,s)
p.bT(1,r)
p.bT(2,q)
s=p}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new A.cF(4,new Uint8Array(2))
o.ar(s,r,q,p)
s=o}return s},
S(a,b,c){if(c==null||!(c instanceof A.d9)||c.e!==this)c=A.fc(this)
c.ae(a,b)
return c},
aS(a,b){return this.S(a,b,null)},
aT(a,b,c){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.fc(r):s).ae(a,b)
r.r.aH(0,c)},
aV(a,b,c,d,e){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.fc(r):s).ae(a,b)
r.r.b2(c,d,e)},
ap(a,b,c,d,e,f){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.fc(r):s).ae(a,b)
r.r.ar(c,d,e,f)},
G(a){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
gau(){return this.e},
gO(){return this.f}}
A.bB.prototype={
aI(a){var s,r=this,q=r.d
if(a)q=new Uint8Array(q.length)
else q=new Uint8Array(A.o(q))
s=r.e
s=s==null?null:s.T()
return new A.bB(q,s,r.a,r.b,r.c)},
T(){return this.aI(!1)},
gL(){return B.e},
gb4(){return B.H},
gu(a){return B.d.gu(this.d)},
gau(){return this.a*this.c},
gaN(){return 8},
gK(a){return A.ki(this)},
br(a,b,c,d,e){return A.bo(A.ki(this),b,c,d,e)},
gn(a){return this.d.byteLength},
gD(){var s=this.e
s=s==null?null:s.gD()
return s==null?255:s},
gbd(){return!1},
aZ(a,b,c,d){return d==null?A.rq(B.b.h(B.b.H(a,0,255)),B.b.h(B.b.H(b,0,255)),B.b.h(B.b.H(c,0,255))):A.oI(B.b.h(B.b.H(a,0,255)),B.b.h(B.b.H(b,0,255)),B.b.h(B.b.H(c,0,255)),B.b.h(B.b.H(d,0,255)))},
S(a,b,c){if(c==null||!(c instanceof A.da)||c.d!==this)c=A.ki(this)
c.ae(a,b)
return c},
aS(a,b){return this.S(a,b,null)},
aT(a,b,c){var s,r=this.c,q=b*(this.a*r)+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aV(a,b,c,d,e){var s,r=this.c,q=b*(this.a*r)+a*r,p=this.d,o=B.b.h(c)
p.$flags&2&&A.b(p)
s=p.length
if(!(q>=0&&q<s))return A.a(p,q)
p[q]=o
if(r>2){r=q+1
o=B.b.h(d)
if(!(r<s))return A.a(p,r)
p[r]=o
o=q+2
r=B.b.h(e)
if(!(o<s))return A.a(p,o)
p[o]=r}},
ap(a,b,c,d,e,f){var s,r,q=this.c,p=b*(this.a*q)+a*q,o=this.d,n=B.b.h(c)
o.$flags&2&&A.b(o)
s=o.length
if(!(p>=0&&p<s))return A.a(o,p)
o[p]=n
if(q===2){q=p+1
n=B.b.h(f)
if(!(q<s))return A.a(o,q)
o[q]=n}else if(q>2){n=p+1
r=B.b.h(d)
if(!(n<s))return A.a(o,n)
o[n]=r
r=p+2
n=B.b.h(e)
if(!(r<s))return A.a(o,r)
o[r]=n
if(q>3){q=p+3
n=B.b.h(f)
if(!(q<s))return A.a(o,q)
o[q]=n}}},
G(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
cA(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=b==null?null:b.aO(B.e),e=g.c
if(e===1){s=f==null?0:B.a.H(A.m(f.gp()),0,255)
e=g.d
B.d.a6(e,0,e.length,s)}else if(e===2){e=f==null
s=e?0:B.a.H(A.m(f.gp()),0,255)
r=e?0:B.a.H(A.m(f.gv()),0,255)
q=J.ox(B.d.gu(g.d),0,null)
B.E.a6(q,0,q.length,(r<<8|s)>>>0)}else if(e===4){e=f==null
s=e?0:B.a.H(A.m(f.gp()),0,255)
p=e?0:B.a.H(A.m(f.gA()),0,255)
o=e?0:B.a.H(A.m(f.gB()),0,255)
r=e?0:B.a.H(A.m(f.gv()),0,255)
n=J.a2(B.d.gu(g.d),0,null)
B.o.a6(n,0,n.length,(r<<24|o<<16|p<<8|s)>>>0)}else{e=f==null
s=e?0:B.a.H(A.m(f.gp()),0,255)
p=e?0:B.a.H(A.m(f.gA()),0,255)
o=e?0:B.a.H(A.m(f.gB()),0,255)
for(m=A.ki(g),e=m.d,l=e.c,k=l>2,l=l>0,e=e.d,j=e.$flags|0;m.F();){if(l){i=m.c
h=B.b.h(B.a.H(s,0,255))
j&2&&A.b(e)
if(!(i>=0&&i<e.length))return A.a(e,i)
e[i]=h}if(k){i=m.c+1
h=B.b.h(B.a.H(p,0,255))
j&2&&A.b(e)
if(!(i>=0&&i<e.length))return A.a(e,i)
e[i]=h}if(k){i=m.c+2
h=B.b.h(B.a.H(o,0,255))
j&2&&A.b(e)
if(!(i>=0&&i<e.length))return A.a(e,i)
e[i]=h}}}},
gO(){return this.e}}
A.eL.prototype={
ac(){return"Interpolation."+this.b}}
A.b8.prototype={}
A.f3.prototype={
T(){return new A.f3(new Uint16Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.E.gu(this.c)},
gL(){return B.G},
gD(){return 1},
a2(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=A.K(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
bb(a,b,c,d){var s,r,q,p=this.b
a*=p
s=this.c
r=A.K(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(p>2){p=a+1
r=A.K(c)
if(!(p<q))return A.a(s,p)
s[p]=r
r=a+2
p=A.K(d)
if(!(r<q))return A.a(s,r)
s[r]=p}},
bm(a,b,c,d,e){var s,r,q,p,o=this.b
a*=o
s=this.c
r=A.K(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o===2){o=a+1
r=A.K(e)
if(!(o<q))return A.a(s,o)
s[o]=r}else if(o>2){r=a+1
p=A.K(c)
if(!(r<q))return A.a(s,r)
s[r]=p
p=a+2
r=A.K(d)
if(!(p<q))return A.a(s,p)
s[p]=r
if(o>3){o=a+3
r=A.K(e)
if(!(o<q))return A.a(s,o)
s[o]=r}}},
b6(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.Q
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aa(a){var s,r
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=$.Q
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
return r[s]},
aR(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.Q
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
return s[r]},
aQ(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.Q
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
return s[r]},
aK(a){var s,r,q=this.b
if(q<4&&q!==2)return 1
s=this.c
r=q===2?1:3
r=a*q+r
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
q=$.Q
q=q!=null?q:A.S()
if(!(r<q.length))return A.a(q,r)
return q[r]},
bF(a,b){return this.a2(a,0,b)},
bE(a,b){if(this.b>2)this.a2(a,1,b)},
bD(a,b){if(this.b>2)this.a2(a,2,b)},
bC(a,b){return this.a2(a,this.b===2?1:3,b)}}
A.f4.prototype={
T(){return new A.f4(new Float32Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.a2.gu(this.c)},
gL(){return B.I},
gD(){return 1},
a2(a,b,c){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=c}},
bb(a,b,c,d){var s,r,q=this.b
a*=q
s=this.c
s.$flags&2&&A.b(s)
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
s[a]=b
if(q>2){q=a+1
if(!(q<r))return A.a(s,q)
s[q]=c
q=a+2
if(!(q<r))return A.a(s,q)
s[q]=d}},
bm(a,b,c,d,e){var s,r,q,p=this.b
a*=p
s=this.c
s.$flags&2&&A.b(s)
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
s[a]=b
if(p===2){p=a+1
if(!(p<r))return A.a(s,p)
s[p]=e}else if(p>2){q=a+1
if(!(q<r))return A.a(s,q)
s[q]=c
q=a+2
if(!(q<r))return A.a(s,q)
s[q]=d
if(p>3){p=a+3
if(!(p<r))return A.a(s,p)
s[p]=e}}},
b6(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aa(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aR(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aQ(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aK(a){var s,r,q=this.b
if(q<4&&q!==2)return 1
s=this.c
r=q===2?1:3
r=a*q+r
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bF(a,b){return this.a2(a,0,b)},
bE(a,b){if(this.b>2)this.a2(a,1,b)},
bD(a,b){if(this.b>2)this.a2(a,2,b)},
bC(a,b){return this.a2(a,this.b===2?1:3,b)}}
A.f5.prototype={
T(){return new A.f5(new Float64Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.r.gu(this.c)},
gL(){return B.P},
gD(){return 1},
a2(a,b,c){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=c}},
bb(a,b,c,d){var s,r,q=this.b
a*=q
s=this.c
s.$flags&2&&A.b(s)
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
s[a]=b
if(q>2){q=a+1
if(!(q<r))return A.a(s,q)
s[q]=c
q=a+2
if(!(q<r))return A.a(s,q)
s[q]=d}},
bm(a,b,c,d,e){var s,r,q,p=this.b
a*=p
s=this.c
s.$flags&2&&A.b(s)
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
s[a]=b
if(p===2){p=a+1
if(!(p<r))return A.a(s,p)
s[p]=e}else if(p>2){q=a+1
if(!(q<r))return A.a(s,q)
s[q]=c
q=a+2
if(!(q<r))return A.a(s,q)
s[q]=d
if(p>3){p=a+3
if(!(p<r))return A.a(s,p)
s[p]=e}}},
b6(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aa(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aR(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aQ(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aK(a){var s,r,q=this.b
if(q<4&&q!==2)return 1
s=this.c
r=q===2?1:3
r=a*q+r
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bF(a,b){return this.a2(a,0,b)},
bE(a,b){if(this.b>2)this.a2(a,1,b)},
bD(a,b){if(this.b>2)this.a2(a,2,b)},
bC(a,b){return this.a2(a,this.b===2?1:3,b)}}
A.f6.prototype={
T(){return new A.f6(new Int16Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.ab.gu(this.c)},
gL(){return B.U},
gD(){return 32767},
a2(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
bb(a,b,c,d){var s,r,q,p=this.b
a*=p
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(p>2){p=a+1
r=B.b.h(c)
if(!(p<q))return A.a(s,p)
s[p]=r
r=a+2
p=B.b.h(d)
if(!(r<q))return A.a(s,r)
s[r]=p}},
bm(a,b,c,d,e){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o===2){o=a+1
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}else if(o>2){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
p=a+2
r=B.b.h(d)
if(!(p<q))return A.a(s,p)
s[p]=r
if(o>3){o=a+3
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}}},
b6(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aa(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aR(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aQ(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aK(a){var s,r,q=this.b
if(q<4&&q!==2)return 32767
s=this.c
r=q===2?1:3
r=a*q+r
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bF(a,b){return this.a2(a,0,b)},
bE(a,b){if(this.b>2)this.a2(a,1,b)},
bD(a,b){if(this.b>2)this.a2(a,2,b)},
bC(a,b){return this.a2(a,this.b===2?1:3,b)}}
A.f7.prototype={
T(){return new A.f7(new Int32Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.u.gu(this.c)},
gL(){return B.V},
gD(){return 2147483647},
a2(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
bb(a,b,c,d){var s,r,q,p=this.b
a*=p
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(p>2){p=a+1
r=B.b.h(c)
if(!(p<q))return A.a(s,p)
s[p]=r
r=a+2
p=B.b.h(d)
if(!(r<q))return A.a(s,r)
s[r]=p}},
bm(a,b,c,d,e){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o===2){o=a+1
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}else if(o>2){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
p=a+2
r=B.b.h(d)
if(!(p<q))return A.a(s,p)
s[p]=r
if(o>3){o=a+3
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}}},
b6(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aa(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aR(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aQ(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aK(a){var s,r,q=this.b
if(q<4&&q!==2)return 2147483647
s=this.c
r=q===2?1:3
r=a*q+r
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bF(a,b){return this.a2(a,0,b)},
bE(a,b){if(this.b>2)this.a2(a,1,b)},
bD(a,b){if(this.b>2)this.a2(a,2,b)},
bC(a,b){return this.a2(a,this.b===2?1:3,b)}}
A.f8.prototype={
T(){return new A.f8(new Int8Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.aC.gu(this.c)},
gL(){return B.T},
gD(){return 127},
a2(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
bb(a,b,c,d){var s,r,q,p=this.b
a*=p
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(p>2){p=a+1
r=B.b.h(c)
if(!(p<q))return A.a(s,p)
s[p]=r
r=a+2
p=B.b.h(d)
if(!(r<q))return A.a(s,r)
s[r]=p}},
bm(a,b,c,d,e){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o===2){o=a+1
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}else if(o>2){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
p=a+2
r=B.b.h(d)
if(!(p<q))return A.a(s,p)
s[p]=r
if(o>3){o=a+3
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}}},
b6(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aa(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aR(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aQ(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aK(a){var s,r,q=this.b
if(q<4&&q!==2)return 127
s=this.c
r=q===2?1:3
r=a*q+r
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bF(a,b){return this.a2(a,0,b)},
bE(a,b){if(this.b>2)this.a2(a,1,b)},
bD(a,b){if(this.b>2)this.a2(a,2,b)},
bC(a,b){return this.a2(a,this.b===2?1:3,b)}}
A.f9.prototype={
T(){return new A.f9(new Uint16Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.E.gu(this.c)},
gL(){return B.m},
gD(){return 65535},
a2(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
bb(a,b,c,d){var s,r,q,p=this.b
a*=p
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(p>2){p=a+1
r=B.b.h(c)
if(!(p<q))return A.a(s,p)
s[p]=r
r=a+2
p=B.b.h(d)
if(!(r<q))return A.a(s,r)
s[r]=p}},
bm(a,b,c,d,e){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o===2){o=a+1
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}else if(o>2){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
p=a+2
r=B.b.h(d)
if(!(p<q))return A.a(s,p)
s[p]=r
if(o>3){o=a+3
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}}},
b6(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aa(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aR(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aQ(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aK(a){var s,r,q=this.b
if(q<4&&q!==2)return 65535
s=this.c
r=q===2?1:3
r=a*q+r
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bF(a,b){return this.a2(a,0,b)},
bE(a,b){if(this.b>2)this.a2(a,1,b)},
bD(a,b){if(this.b>2)this.a2(a,2,b)},
bC(a,b){return this.a2(a,this.b===2?1:3,b)}}
A.dO.prototype={
T(){return new A.dO(new Uint32Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.o.gu(this.c)},
gL(){return B.Q},
gD(){return 4294967295},
a2(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
bb(a,b,c,d){var s,r,q,p=this.b
a*=p
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(p>2){p=a+1
r=B.b.h(c)
if(!(p<q))return A.a(s,p)
s[p]=r
r=a+2
p=B.b.h(d)
if(!(r<q))return A.a(s,r)
s[r]=p}},
bm(a,b,c,d,e){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o===2){o=a+1
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}else if(o>2){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
p=a+2
r=B.b.h(d)
if(!(p<q))return A.a(s,p)
s[p]=r
if(o>3){o=a+3
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}}},
b6(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aa(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aR(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aQ(a){var s,r=this.b
if(r===2)return this.aa(a)
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aK(a){var s,r,q=this.b
if(q<4&&q!==2)return 4294967295
s=this.c
r=q===2?1:3
r=a*q+r
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bF(a,b){return this.a2(a,0,b)},
bE(a,b){if(this.b>2)this.a2(a,1,b)},
bD(a,b){if(this.b>2)this.a2(a,2,b)},
bC(a,b){return this.a2(a,this.b===2?1:3,b)}}
A.aY.prototype={
T(){return A.pb(this)},
gu(a){return B.d.gu(this.c)},
gL(){return B.e},
gD(){return 255},
a2(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
bb(a,b,c,d){var s,r,q,p=this.b
a*=p
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(p>2){p=a+1
r=B.b.h(c)
if(!(p<q))return A.a(s,p)
s[p]=r
r=a+2
p=B.b.h(d)
if(!(r<q))return A.a(s,r)
s[r]=p}},
bm(a,b,c,d,e){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o===2){o=a+1
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}else if(o>2){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
p=a+2
r=B.b.h(d)
if(!(p<q))return A.a(s,p)
s[p]=r
if(o>3){o=a+3
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}}},
b6(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aa(a){var s,r
a*=this.b
s=this.c
r=s.length
if(a>=r)return 0
if(!(a>=0))return A.a(s,a)
return s[a]},
aR(a){var s,r,q=this.b
if(q===2)return this.aa(a)
if(q<2)return 0
a*=q
q=this.c
s=q.length
if(a>=s)return 0
r=a+1
if(!(r>=0&&r<s))return A.a(q,r)
return q[r]},
aQ(a){var s,r,q=this.b
if(q===2)return this.aa(a)
if(q<3)return 0
a*=q
q=this.c
s=q.length
if(a>=s)return 0
r=a+2
if(!(r>=0&&r<s))return A.a(q,r)
return q[r]},
aK(a){var s,r,q,p=this.b
if(p<4&&p!==2)return 255
a*=p
s=this.c
r=s.length
if(a>=r)return 0
q=a+(p===2?1:3)
if(!(q>=0&&q<r))return A.a(s,q)
return s[q]},
bF(a,b){return this.a2(a,0,b)},
bE(a,b){if(this.b>2)this.a2(a,1,b)},
bD(a,b){if(this.b>2)this.a2(a,2,b)},
bC(a,b){return this.a2(a,this.b===2?1:3,b)}}
A.d_.prototype={
T(){var s=this
return new A.d_(s.a,s.b,s.c,s.d)},
gL(){return B.G},
gn(a){return this.d.c},
gO(){return null},
gD(){return 1},
gbf(){return this.a},
gb9(){return this.b},
ae(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
F(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
k(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.Q
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
i(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.K(c)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gY(){return this.gp()},
sY(a){this.sp(a)},
gp(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.Q
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sp(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.K(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.Q
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.Q
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sA(a){var s,r,q=this.d
if(q.c>2){q=q.d
s=this.c+1
r=A.K(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gB(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.Q
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.Q
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sB(a){var s,r,q=this.d
if(q.c>2){q=q.d
s=this.c+2
r=A.K(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gv(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.Q
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.Q
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.K(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.K(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gah(){return this.gp()/1},
sah(a){this.sp(a)},
gai(){return this.gA()/1},
sai(a){this.sA(a)},
gaj(){return this.gB()/1},
saj(a){this.sB(a)},
ga1(){return this.gv()/1},
sa1(a){this.sv(a)},
gaA(){return this.d.c===2?this.gp():A.a4(this)},
ba(a){var s=this
if(s.d.c>0){s.sp(a.gp())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())}},
b2(a,b,c){var s,r,q,p=this,o=p.d,n=o.c
if(n>0){o=o.d
s=p.c
r=A.K(a)
o.$flags&2&&A.b(o)
q=o.length
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=r
if(n>2){n=p.c+1
s=A.K(b)
if(!(n>=0&&n<q))return A.a(o,n)
o[n]=s
s=p.c+2
n=A.K(c)
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=n}}},
ar(a,b,c,d){var s,r,q,p=this,o=p.d,n=o.c
if(n>0){o=o.d
s=p.c
r=A.K(a)
o.$flags&2&&A.b(o)
q=o.length
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=r
if(n===2){n=p.c+1
s=A.K(d)
if(!(n>=0&&n<q))return A.a(o,n)
o[n]=s}else if(n>2){s=p.c+1
r=A.K(b)
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=r
r=p.c+2
s=A.K(c)
if(!(r>=0&&r<q))return A.a(o,r)
o[r]=s
if(n>3){n=p.c+3
s=A.K(d)
if(!(n>=0&&n<q))return A.a(o,n)
o[n]=s}}}},
gK(a){return new A.X(this)},
a0(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d_){s=A.v(n,A.n(n).m("f.E"))
s=A.p(s)
r=A.v(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=J.a7(b)
r=n.d
q=r.c
if(s.gn(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.k(b,3))return!1}}}return!0}return!1},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
al(a,b,c){return A.aJ(this,a,b,c,null)},
aO(a){return this.al(null,a,null)},
$iB:1,
$ix:1,
$it:1}
A.d0.prototype={
T(){var s=this
return new A.d0(s.a,s.b,s.c,s.d)},
gn(a){return this.d.c},
gO(){return null},
gD(){return 1},
gL(){return B.I},
gbf(){return this.a},
gb9(){return this.b},
ae(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
F(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
k(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
i(a,b,c){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
r.$flags&2&&A.b(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=c}},
gY(){return this.gp()},
sY(a){this.sp(a)},
gp(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sp(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.b(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sA(a){var s,r=this.d
if(r.c>2){r=r.d
s=this.c+1
r.$flags&2&&A.b(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gB(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sB(a){var s,r=this.d
if(r.c>2){r=r.d
s=this.c+2
r.$flags&2&&A.b(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gv(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sv(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gah(){return this.gp()/1},
sah(a){this.sp(a)},
gai(){return this.gA()/1},
sai(a){this.sA(a)},
gaj(){return this.gB()/1},
saj(a){this.sB(a)},
ga1(){return this.gv()/1},
sa1(a){this.sv(a)},
gaA(){return this.d.c===2?this.gp():A.a4(this)},
ba(a){var s=this
s.sp(a.gp())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())},
b2(a,b,c){var s,r=this.d,q=r.d,p=this.c
q.$flags&2&&A.b(q)
s=q.length
if(!(p>=0&&p<s))return A.a(q,p)
q[p]=a
if(r.c>2){r=p+1
if(!(r<s))return A.a(q,r)
q[r]=b
p+=2
if(!(p<s))return A.a(q,p)
q[p]=c}},
ar(a,b,c,d){var s,r,q=this.d,p=q.d,o=this.c
p.$flags&2&&A.b(p)
s=p.length
if(!(o>=0&&o<s))return A.a(p,o)
p[o]=a
q=q.c
if(q===2){q=o+1
if(!(q<s))return A.a(p,q)
p[q]=d}else if(q>2){r=o+1
if(!(r<s))return A.a(p,r)
p[r]=b
r=o+2
if(!(r<s))return A.a(p,r)
p[r]=c
if(q>3){q=o+3
if(!(q<s))return A.a(p,q)
p[q]=d}}},
gK(a){return new A.X(this)},
a0(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d0){s=A.v(n,A.n(n).m("f.E"))
s=A.p(s)
r=A.v(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=J.a7(b)
r=n.d
q=r.c
if(s.gn(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.k(b,3))return!1}}}return!0}return!1},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
al(a,b,c){return A.aJ(this,a,b,c,null)},
aO(a){return this.al(null,a,null)},
$iB:1,
$ix:1,
$it:1}
A.d1.prototype={
T(){var s=this
return new A.d1(s.a,s.b,s.c,s.d)},
gn(a){return this.d.c},
gO(){return null},
gD(){return 1},
gL(){return B.P},
gbf(){return this.a},
gb9(){return this.b},
ae(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
F(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
k(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
i(a,b,c){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
r.$flags&2&&A.b(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=c}},
gY(){return this.gp()},
sY(a){this.sp(a)},
gp(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sp(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.b(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sA(a){var s,r=this.d
if(r.c>2){r=r.d
s=this.c+1
r.$flags&2&&A.b(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gB(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sB(a){var s,r=this.d
if(r.c>2){r=r.d
s=this.c+2
r.$flags&2&&A.b(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gv(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sv(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gah(){return this.gp()/1},
sah(a){this.sp(a)},
gai(){return this.gA()/1},
sai(a){this.sA(a)},
gaj(){return this.gB()/1},
saj(a){this.sB(a)},
ga1(){return this.gv()/1},
sa1(a){this.sv(a)},
gaA(){return this.d.c===2?this.gp():A.a4(this)},
ba(a){var s=this
s.sp(a.gp())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())},
b2(a,b,c){var s,r=this.d,q=r.d,p=this.c
q.$flags&2&&A.b(q)
s=q.length
if(!(p>=0&&p<s))return A.a(q,p)
q[p]=a
if(r.c>2){r=p+1
if(!(r<s))return A.a(q,r)
q[r]=b
p+=2
if(!(p<s))return A.a(q,p)
q[p]=c}},
ar(a,b,c,d){var s,r,q=this.d,p=q.d,o=this.c
p.$flags&2&&A.b(p)
s=p.length
if(!(o>=0&&o<s))return A.a(p,o)
p[o]=a
q=q.c
if(q===2){q=o+1
if(!(q<s))return A.a(p,q)
p[q]=d}else if(q>2){r=o+1
if(!(r<s))return A.a(p,r)
p[r]=b
r=o+2
if(!(r<s))return A.a(p,r)
p[r]=c
if(q>3){q=o+3
if(!(q<s))return A.a(p,q)
p[q]=d}}},
gK(a){return new A.X(this)},
a0(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d1){s=A.v(n,A.n(n).m("f.E"))
s=A.p(s)
r=A.v(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=J.a7(b)
r=n.d
q=r.c
if(s.gn(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.k(b,3))return!1}}}return!0}return!1},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
al(a,b,c){return A.aJ(this,a,b,c,null)},
aO(a){return this.al(null,a,null)},
$iB:1,
$ix:1,
$it:1}
A.d2.prototype={
T(){var s=this
return new A.d2(s.a,s.b,s.c,s.d)},
gn(a){return this.d.c},
gO(){return null},
gD(){return 32767},
gL(){return B.U},
gbf(){return this.a},
gb9(){return this.b},
ae(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
F(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
k(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
i(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.h(c)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gY(){return this.gp()},
sY(a){this.sp(a)},
gp(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sp(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sA(a){var s,r,q=this.d
if(q.c>2){q=q.d
s=this.c+1
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gB(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sB(a){var s,r,q=this.d
if(q.c>2){q=q.d
s=this.c+2
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gv(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=32767
return s},
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gah(){return this.gp()/32767},
sah(a){this.sp(a*32767)},
gai(){return this.gA()/32767},
sai(a){this.sA(a*32767)},
gaj(){return this.gB()/32767},
saj(a){this.sB(a*32767)},
ga1(){return this.gv()/32767},
sa1(a){this.sv(a*32767)},
gaA(){return this.d.c===2?this.gp():A.a4(this)},
ba(a){var s=this
s.sp(a.gp())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())},
b2(a,b,c){var s,r,q,p=this.d,o=p.c
if(o>0){p=p.d
s=this.c
r=B.a.h(a)
p.$flags&2&&A.b(p)
q=p.length
if(!(s>=0&&s<q))return A.a(p,s)
p[s]=r
if(o>2){o=s+1
r=B.a.h(b)
if(!(o<q))return A.a(p,o)
p[o]=r
s+=2
r=B.a.h(c)
if(!(s<q))return A.a(p,s)
p[s]=r}}},
ar(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
if(n>0){o=o.d
s=this.c
r=B.a.h(a)
o.$flags&2&&A.b(o)
q=o.length
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=r
if(n===2){n=s+1
s=B.a.h(d)
if(!(n<q))return A.a(o,n)
o[n]=s}else if(n>2){r=s+1
p=B.a.h(b)
if(!(r<q))return A.a(o,r)
o[r]=p
p=s+2
r=B.a.h(c)
if(!(p<q))return A.a(o,p)
o[p]=r
if(n>3){n=s+3
s=B.a.h(d)
if(!(n<q))return A.a(o,n)
o[n]=s}}}},
gK(a){return new A.X(this)},
a0(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d2){s=A.v(n,A.n(n).m("f.E"))
s=A.p(s)
r=A.v(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=J.a7(b)
r=n.d
q=r.c
if(s.gn(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.k(b,3))return!1}}}return!0}return!1},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
al(a,b,c){return A.aJ(this,a,b,c,null)},
aO(a){return this.al(null,a,null)},
$iB:1,
$ix:1,
$it:1}
A.d3.prototype={
T(){var s=this
return new A.d3(s.a,s.b,s.c,s.d)},
gn(a){return this.d.c},
gO(){return null},
gD(){return 2147483647},
gL(){return B.V},
gbf(){return this.a},
gb9(){return this.b},
ae(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
F(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
k(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
i(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.h(c)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gY(){return this.gp()},
sY(a){this.sp(a)},
gp(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sp(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sA(a){var s,r,q=this.d
if(q.c>2){q=q.d
s=this.c+1
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gB(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sB(a){var s,r,q=this.d
if(q.c>2){q=q.d
s=this.c+2
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gv(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=2147483647
return s},
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gah(){return this.gp()/2147483647},
sah(a){this.sp(a*2147483647)},
gai(){return this.gA()/2147483647},
sai(a){this.sA(a*2147483647)},
gaj(){return this.gB()/2147483647},
saj(a){this.sB(a*2147483647)},
ga1(){return this.gv()/2147483647},
sa1(a){this.sv(a*2147483647)},
gaA(){return this.d.c===2?this.gp():A.a4(this)},
ba(a){var s=this
s.sp(a.gp())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())},
b2(a,b,c){var s,r,q,p=this.d,o=p.c
if(o>0){p=p.d
s=this.c
r=B.a.h(a)
p.$flags&2&&A.b(p)
q=p.length
if(!(s>=0&&s<q))return A.a(p,s)
p[s]=r
if(o>2){o=s+1
r=B.a.h(b)
if(!(o<q))return A.a(p,o)
p[o]=r
s+=2
r=B.a.h(c)
if(!(s<q))return A.a(p,s)
p[s]=r}}},
ar(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
if(n>0){o=o.d
s=this.c
r=B.a.h(a)
o.$flags&2&&A.b(o)
q=o.length
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=r
if(n===2){n=s+1
s=B.a.h(d)
if(!(n<q))return A.a(o,n)
o[n]=s}else if(n>2){r=s+1
p=B.a.h(b)
if(!(r<q))return A.a(o,r)
o[r]=p
p=s+2
r=B.a.h(c)
if(!(p<q))return A.a(o,p)
o[p]=r
if(n>3){n=s+3
s=B.a.h(d)
if(!(n<q))return A.a(o,n)
o[n]=s}}}},
gK(a){return new A.X(this)},
a0(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d3){s=A.v(n,A.n(n).m("f.E"))
s=A.p(s)
r=A.v(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=J.a7(b)
r=n.d
q=r.c
if(s.gn(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.k(b,3))return!1}}}return!0}return!1},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
al(a,b,c){return A.aJ(this,a,b,c,null)},
aO(a){return this.al(null,a,null)},
$iB:1,
$ix:1,
$it:1}
A.d4.prototype={
T(){var s=this
return new A.d4(s.a,s.b,s.c,s.d)},
gn(a){return this.d.c},
gO(){return null},
gD(){return 127},
gL(){return B.T},
gbf(){return this.a},
gb9(){return this.b},
ae(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
F(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
k(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
i(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.h(c)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gY(){return this.gp()},
sY(a){this.sp(a)},
gp(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sp(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sA(a){var s,r,q=this.d
if(q.c>2){q=q.d
s=this.c+1
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gB(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sB(a){var s,r,q=this.d
if(q.c>2){q=q.d
s=this.c+2
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gv(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=127
return s},
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gah(){return this.gp()/127},
sah(a){this.sp(a*127)},
gai(){return this.gA()/127},
sai(a){this.sA(a*127)},
gaj(){return this.gB()/127},
saj(a){this.sB(a*127)},
ga1(){return this.gv()/127},
sa1(a){this.sv(a*127)},
gaA(){return this.d.c===2?this.gp():A.a4(this)},
ba(a){var s=this
s.sp(a.gp())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())},
b2(a,b,c){var s,r,q,p=this.d,o=p.c
if(o>0){p=p.d
s=this.c
r=B.a.h(a)
p.$flags&2&&A.b(p)
q=p.length
if(!(s>=0&&s<q))return A.a(p,s)
p[s]=r
if(o>2){o=s+1
r=B.a.h(b)
if(!(o<q))return A.a(p,o)
p[o]=r
s+=2
r=B.a.h(c)
if(!(s<q))return A.a(p,s)
p[s]=r}}},
ar(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
if(n>0){o=o.d
s=this.c
r=B.a.h(a)
o.$flags&2&&A.b(o)
q=o.length
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=r
if(n===2){n=s+1
s=B.a.h(d)
if(!(n<q))return A.a(o,n)
o[n]=s}else if(n>2){r=s+1
p=B.a.h(b)
if(!(r<q))return A.a(o,r)
o[r]=p
p=s+2
r=B.a.h(c)
if(!(p<q))return A.a(o,p)
o[p]=r
if(n>3){n=s+3
s=B.a.h(d)
if(!(n<q))return A.a(o,n)
o[n]=s}}}},
gK(a){return new A.X(this)},
a0(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d4){s=A.v(n,A.n(n).m("f.E"))
s=A.p(s)
r=A.v(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=J.a7(b)
r=n.d
q=r.c
if(s.gn(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.k(b,3))return!1}}}return!0}return!1},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
al(a,b,c){return A.aJ(this,a,b,c,null)},
aO(a){return this.al(null,a,null)},
$iB:1,
$ix:1,
$it:1}
A.hY.prototype={
F(){var s=this,r=s.a
if(r.gbf()+1>s.d){r.ae(s.b,r.gb9()+1)
return r.gb9()<=s.e}return r.F()},
gR(){return this.a},
$iB:1}
A.d5.prototype={
T(){var s=this
return new A.d5(s.a,s.b,s.c,s.d,s.e,s.f)},
gn(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.f.f},
gD(){return this.f.gD()},
gL(){return B.A},
gbf(){return this.a},
gb9(){return this.b},
ae(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.f
r=b*s.e
q.e=r
s=a*s.c
q.c=r+B.a.j(s,3)
q.d=s&7},
gR(){return this},
F(){var s,r=this,q=++r.a,p=r.f
if(q===p.a){r.a=0
q=++r.b
r.d=0
r.c=r.e=r.e+p.e
return q<p.b}s=p.c
if(p.f!=null||s===1){if(++r.d>7){r.d=0;++r.c}}else{q*=s
r.d=q&7
r.c=r.e+B.a.j(q,3)}q=r.c
p=p.d
p===$&&A.c("data")
return q<p.byteLength},
dt(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.c("data")
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.a.a3(s[q],p)&1},
bj(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dt(a):0
else s=r.b6(this.dt(0),a)
return s},
aF(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=7-(this.d+a)
if(r<0){++s
r+=8}q=m.d
q===$&&A.c("data")
if(!(s>=0&&s<q.length))return A.a(q,s)
p=q[s]
o=B.a.H(B.b.h(b),0,1)
if(!(r>=0&&r<8))return A.a(B.bR,r)
n=B.bR[r]
q=B.a.X(o,r)
m=m.d
m.$flags&2&&A.b(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(p&n|q)>>>0},
k(a,b){return this.bj(b)},
i(a,b,c){return this.aF(b,c)},
gY(){return this.dt(0)},
sY(a){this.aF(0,a)},
gp(){return this.bj(0)},
sp(a){this.aF(0,a)},
gA(){return this.gn(0)===2?this.bj(0):this.bj(1)},
sA(a){if(this.f.c!==2)this.aF(1,a)},
gB(){return this.gn(0)===2?this.bj(0):this.bj(2)},
sB(a){if(this.f.c!==2)this.aF(2,a)},
gv(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.aK(s.dt(0))
else{q=r.c
if(q===2)r=s.bj(1)
else r=q<4?r.gD():s.bj(3)}return r},
sv(a){this.aF(this.f.c===2?1:3,a)},
gah(){return this.bj(0)/this.f.gD()},
sah(a){this.aF(0,a*this.f.gD())},
gai(){return this.gA()/this.f.gD()},
sai(a){var s=this.f,r=s.gD()
if(s.c!==2)this.aF(1,a*r)},
gaj(){return this.gB()/this.f.gD()},
saj(a){var s=this.f,r=s.gD()
if(s.c!==2)this.aF(2,a*r)},
ga1(){return this.gv()/this.f.gD()},
sa1(a){var s=this.f,r=s.gD()
s=s.c===2?1:3
this.aF(s,a*r)},
gaA(){return this.f.c===2?this.bj(0):A.a4(this)},
ba(a){var s,r=this,q=r.f,p=q.f
if(p!=null)r.aF(0,A.h_(p,a))
else{r.aF(0,a.gp())
p=a.gA()
q=q.c===2
s=!q
if(s)r.aF(1,p)
p=a.gB()
if(s)r.aF(2,p)
p=a.gv()
r.aF(q?1:3,p)}},
b2(a,b,c){var s=this,r=s.f.c
if(r>0){s.aF(0,a)
if(r>2){s.aF(1,b)
s.aF(2,c)}}},
ar(a,b,c,d){var s=this,r=s.f.c
if(r>0){s.aF(0,a)
if(r===2)s.aF(1,d)
else if(r>2){s.aF(1,b)
s.aF(2,c)
if(r>3)s.aF(3,d)}}},
gK(a){return new A.X(this)},
a0(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d5){s=A.v(p,A.n(p).m("f.E"))
s=A.p(s)
r=A.v(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.a7(b)
if(s.gn(b)!==q)return!1
if(p.bj(0)!==s.k(b,0))return!1
if(q>1){if(p.bj(1)!==s.k(b,1))return!1
if(q>2){if(p.bj(2)!==s.k(b,2))return!1
if(q>3)if(p.bj(3)!==s.k(b,3))return!1}}return!0}return!1},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
al(a,b,c){return A.aJ(this,a,b,c,null)},
aO(a){return this.al(null,a,null)},
$iB:1,
$ix:1,
$it:1}
A.d6.prototype={
T(){var s=this
return new A.d6(s.a,s.b,s.c,s.d)},
gn(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.d.e},
gD(){return this.d.gD()},
gL(){return B.m},
gbf(){return this.a},
gb9(){return this.b},
ae(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
F(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
by(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.b6(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
k(a,b){return this.by(b)},
i(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.h(c)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gY(){var s=this.d.d,r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
sY(a){this.sp(a)},
gp(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.aa(r[s])
r=s}return r},
sp(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gA(){var s,r=this,q=r.d,p=q.e
if(p==null){p=q.c
if(p===2){q=q.d
p=r.c
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else if(p>1){q=q.d
p=r.c+1
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=0}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.aR(q[s])
q=s}return q},
sA(a){var s,r,q=this.d
if(q.c>2){q=q.d
s=this.c+1
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gB(){var s,r=this,q=r.d,p=q.e
if(p==null){p=q.c
if(p===2){q=q.d
p=r.c
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else if(p>2){q=q.d
p=r.c+2
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=0}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.aQ(q[s])
q=s}return q},
sB(a){var s,r,q=this.d
if(q.c>2){q=q.d
s=this.c+2
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gv(){var s,r=this,q=r.d,p=q.e
if(p==null){p=q.c
if(p===2){q=q.d
p=r.c+1
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else if(p>3){q=q.d
p=r.c+3
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=q.gD()}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.aK(q[s])
q=s}return q},
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gah(){return this.gp()/this.d.gD()},
sah(a){this.sp(a*this.d.gD())},
gai(){return this.gA()/this.d.gD()},
sai(a){this.sA(a*this.d.gD())},
gaj(){return this.gB()/this.d.gD()},
saj(a){this.sB(a*this.d.gD())},
ga1(){return this.gv()/this.d.gD()},
sa1(a){this.sv(a*this.d.gD())},
gaA(){return this.d.c===2?this.gp():A.a4(this)},
ba(a){var s=this,r=s.d.e
if(r!=null)s.sp(A.h_(r,a))
else{s.sp(a.gp())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())}},
b2(a,b,c){var s,r,q,p=this.d,o=p.c
if(o>0){p=p.d
s=this.c
r=B.a.h(a)
p.$flags&2&&A.b(p)
q=p.length
if(!(s>=0&&s<q))return A.a(p,s)
p[s]=r
if(o>2){o=s+1
r=B.a.h(b)
if(!(o<q))return A.a(p,o)
p[o]=r
s+=2
r=B.a.h(c)
if(!(s<q))return A.a(p,s)
p[s]=r}}},
ar(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
if(n>0){o=o.d
s=this.c
r=B.a.h(a)
o.$flags&2&&A.b(o)
q=o.length
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=r
if(n===2){n=s+1
s=B.a.h(d)
if(!(n<q))return A.a(o,n)
o[n]=s}else if(n>2){r=s+1
p=B.a.h(b)
if(!(r<q))return A.a(o,r)
o[r]=p
p=s+2
r=B.a.h(c)
if(!(p<q))return A.a(o,p)
o[p]=r
if(n>3){n=s+3
s=B.a.h(d)
if(!(n<q))return A.a(o,n)
o[n]=s}}}},
gK(a){return new A.X(this)},
a0(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d6){s=A.v(p,A.n(p).m("f.E"))
s=A.p(s)
r=A.v(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.a7(b)
if(s.gn(b)!==q)return!1
if(p.by(0)!==s.k(b,0))return!1
if(q>1){if(p.by(1)!==s.k(b,1))return!1
if(q>2){if(p.by(2)!==s.k(b,2))return!1
if(q>3)if(p.by(3)!==s.k(b,3))return!1}}return!0}return!1},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
al(a,b,c){return A.aJ(this,a,b,c,null)},
aO(a){return this.al(null,a,null)},
$iB:1,
$ix:1,
$it:1}
A.d7.prototype={
T(){var s=this
return new A.d7(s.a,s.b,s.c,s.d,s.e,s.f)},
gn(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.f.f},
gD(){return this.f.gD()},
gL(){return B.B},
ghZ(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gbf(){return this.a},
gb9(){return this.b},
ae(a,b){var s,r,q,p=this
p.a=a
p.b=b
s=p.ghZ()
r=b*p.f.e
p.e=r
q=a*s
p.c=r+B.a.j(q,3)
p.d=q&7},
gR(){return this},
F(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.ghZ()
s.d=r&7
s.c=s.e+B.a.j(r,3)}r=s.c
q=q.d
q===$&&A.c("data")
return r<q.length},
du(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.c("data")
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.a3(s[r],q)&3},
bk(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.du(a):0
else s=r.b6(this.du(0),a)
return s},
aG(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=6-(this.d+(a<<1>>>0))
if(r<0){++s
r+=8}q=m.d
q===$&&A.c("data")
if(!(s>=0&&s<q.length))return A.a(q,s)
p=q[s]
o=B.a.H(B.b.h(b),0,3)
q=B.a.j(r,1)
if(!(q<4))return A.a(B.bx,q)
n=B.bx[q]
q=B.a.X(o,r)
m=m.d
m.$flags&2&&A.b(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(p&n|q)>>>0},
k(a,b){return this.bk(b)},
i(a,b,c){return this.aG(b,c)},
gY(){return this.du(0)},
sY(a){this.aG(0,a)},
gp(){return this.bk(0)},
sp(a){this.aG(0,a)},
gA(){return this.gn(0)===2?this.bk(0):this.bk(1)},
sA(a){if(this.f.c!==2)this.aG(1,a)},
gB(){return this.gn(0)===2?this.bk(0):this.bk(2)},
sB(a){if(this.f.c!==2)this.aG(2,a)},
gv(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.aK(s.du(0))
else{q=r.c
if(q===2)r=s.bk(1)
else r=q<4?r.gD():s.bk(3)}return r},
sv(a){this.aG(this.f.c===2?1:3,a)},
gah(){return this.bk(0)/this.f.gD()},
sah(a){this.aG(0,a*this.f.gD())},
gai(){return this.gA()/this.f.gD()},
sai(a){var s=this.f,r=s.gD()
if(s.c!==2)this.aG(1,a*r)},
gaj(){return this.gB()/this.f.gD()},
saj(a){var s=this.f,r=s.gD()
if(s.c!==2)this.aG(2,a*r)},
ga1(){return this.gv()/this.f.gD()},
sa1(a){var s=this.f,r=s.gD()
s=s.c===2?1:3
this.aG(s,a*r)},
gaA(){return this.f.c===2?this.bk(0):A.a4(this)},
ba(a){var s,r=this,q=r.f,p=q.f
if(p!=null)r.aG(0,A.h_(p,a))
else{r.aG(0,a.gp())
p=a.gA()
q=q.c===2
s=!q
if(s)r.aG(1,p)
p=a.gB()
if(s)r.aG(2,p)
p=a.gv()
r.aG(q?1:3,p)}},
b2(a,b,c){var s=this,r=s.f.c
if(r>0){s.aG(0,a)
if(r>2){s.aG(1,b)
s.aG(2,c)}}},
ar(a,b,c,d){var s=this,r=s.f.c
if(r>0){s.aG(0,a)
if(r===2)s.aG(1,d)
else if(r>2){s.aG(1,b)
s.aG(2,c)
if(r>3)s.aG(3,d)}}},
gK(a){return new A.X(this)},
a0(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d7){s=A.v(p,A.n(p).m("f.E"))
s=A.p(s)
r=A.v(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.a7(b)
if(s.gn(b)!==q)return!1
if(p.bk(0)!==s.k(b,0))return!1
if(q>1){if(p.bk(1)!==s.k(b,1))return!1
if(q>2){if(p.bk(2)!==s.k(b,2))return!1
if(q>3)if(p.bk(3)!==s.k(b,3))return!1}}return!0}return!1},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
al(a,b,c){return A.aJ(this,a,b,c,null)},
aO(a){return this.al(null,a,null)},
$iB:1,
$ix:1,
$it:1}
A.d8.prototype={
T(){var s=this
return new A.d8(s.a,s.b,s.c,s.d)},
gn(a){return this.d.c},
gO(){return null},
gD(){return 4294967295},
gL(){return B.Q},
gbf(){return this.a},
gb9(){return this.b},
ae(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
F(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
k(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
i(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.h(c)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gY(){return this.gp()},
sY(a){this.sp(a)},
gp(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sp(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sA(a){var s,r,q=this.d
if(q.c>2){q=q.d
s=this.c+1
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gB(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sB(a){var s,r,q=this.d
if(q.c>2){q=q.d
s=this.c+2
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gv(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=4294967295
return s},
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gah(){return this.gp()/4294967295},
sah(a){this.sp(a*4294967295)},
gai(){return this.gA()/4294967295},
sai(a){this.sA(a*4294967295)},
gaj(){return this.gB()/4294967295},
saj(a){this.sB(a*4294967295)},
ga1(){return this.gv()/4294967295},
sa1(a){this.sv(a*4294967295)},
gaA(){return this.d.c===2?this.gp():A.a4(this)},
ba(a){var s=this
s.sp(a.gp())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())},
b2(a,b,c){var s,r,q,p=this.d,o=p.c
if(o>0){p=p.d
s=this.c
r=B.a.h(a)
p.$flags&2&&A.b(p)
q=p.length
if(!(s>=0&&s<q))return A.a(p,s)
p[s]=r
if(o>2){o=s+1
r=B.a.h(b)
if(!(o<q))return A.a(p,o)
p[o]=r
s+=2
r=B.a.h(c)
if(!(s<q))return A.a(p,s)
p[s]=r}}},
ar(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
if(n>0){o=o.d
s=this.c
r=B.a.h(a)
o.$flags&2&&A.b(o)
q=o.length
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=r
if(n===2){n=s+1
s=B.a.h(d)
if(!(n<q))return A.a(o,n)
o[n]=s}else if(n>2){r=s+1
p=B.a.h(b)
if(!(r<q))return A.a(o,r)
o[r]=p
p=s+2
r=B.a.h(c)
if(!(p<q))return A.a(o,p)
o[p]=r
if(n>3){n=s+3
s=B.a.h(d)
if(!(n<q))return A.a(o,n)
o[n]=s}}}},
gK(a){return new A.X(this)},
a0(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d8){s=A.v(n,A.n(n).m("f.E"))
s=A.p(s)
r=A.v(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=J.a7(b)
r=n.d
q=r.c
if(s.gn(b)!==q)return!1
r=r.d
p=n.c
o=r.length
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,0))return!1
if(q>1){p=n.c+1
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,1))return!1
if(q>2){p=n.c+2
if(!(p>=0&&p<o))return A.a(r,p)
if(r[p]!==s.k(b,2))return!1
if(q>3){q=n.c+3
if(!(q>=0&&q<o))return A.a(r,q)
if(r[q]!==s.k(b,3))return!1}}}return!0}return!1},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
al(a,b,c){return A.aJ(this,a,b,c,null)},
aO(a){return this.al(null,a,null)},
$iB:1,
$ix:1,
$it:1}
A.d9.prototype={
T(){var s=this
return new A.d9(s.a,s.b,s.c,s.d,s.e)},
gn(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.e.f},
gD(){return this.e.gD()},
gL(){return B.w},
gbf(){return this.a},
gb9(){return this.b},
ae(a,b){var s,r,q,p=this
p.a=a
p.b=b
s=p.e
r=s.c*4
q=s.e
if(r===4)s=b*q+B.a.j(a,1)
else if(r===8)s=b*q+a
else{s=b*q
s=r===16?s+(a<<1>>>0):s+B.a.j(a*r,3)}p.c=s
s=a*r
p.d=r>7?s&4:s&7},
gR(){return this},
F(){var s,r,q,p=this,o=p.e
if(++p.a===o.a){p.a=0
s=++p.b
p.d=0
p.c=s*o.e
return s<o.b}r=o.c
s=o.f!=null||r===1
q=p.d
if(s){s=q+4
p.d=s
if(s>7){p.d=0;++p.c}}else{s=p.d=q+(r<<2>>>0)
while(s>7){s-=8
p.d=s;++p.c}}s=p.c
o=o.d
o===$&&A.c("data")
return s<o.length},
dv(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.c("data")
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.a3(s[r],q)&15},
bl(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.dv(a):0
else s=r.b6(this.dv(0),a)
return s},
aH(a,b){var s,r,q,p,o,n,m=this.e
if(a>=m.c)return
s=this.c
r=4-(this.d+(a<<2>>>0))
if(r<0){r+=8;++s}q=m.d
q===$&&A.c("data")
if(!(s>=0&&s<q.length))return A.a(q,s)
p=q[s]
o=B.a.H(B.b.h(b),0,15)
n=r===4?15:240
q=B.a.X(o,r)
m=m.d
m.$flags&2&&A.b(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(p&n|q)>>>0},
k(a,b){return this.bl(b)},
i(a,b,c){return this.aH(b,c)},
gY(){return this.dv(0)},
sY(a){this.aH(0,a)},
gp(){return this.bl(0)},
sp(a){this.aH(0,a)},
gA(){return this.gn(0)===2?this.bl(0):this.bl(1)},
sA(a){if(this.e.c!==2)this.aH(1,a)},
gB(){return this.gn(0)===2?this.bl(0):this.bl(2)},
sB(a){if(this.e.c!==2)this.aH(2,a)},
gv(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.aK(s.dv(0))
else{q=r.c
if(q===2)r=s.bl(1)
else r=q<4?r.gD():s.bl(3)}return r},
sv(a){this.aH(this.e.c===2?1:3,a)},
gah(){return this.bl(0)/this.e.gD()},
sah(a){this.aH(0,a*this.e.gD())},
gai(){return this.gA()/this.e.gD()},
sai(a){var s=this.e,r=s.gD()
if(s.c!==2)this.aH(1,a*r)},
gaj(){return this.gB()/this.e.gD()},
saj(a){var s=this.e,r=s.gD()
if(s.c!==2)this.aH(2,a*r)},
ga1(){return this.gv()/this.e.gD()},
sa1(a){var s=this.e,r=s.gD()
s=s.c===2?1:3
this.aH(s,a*r)},
gaA(){return this.e.c===2?this.bl(0):A.a4(this)},
ba(a){var s,r=this,q=r.e,p=q.f
if(p!=null)r.aH(0,A.h_(p,a))
else{r.aH(0,a.gp())
p=a.gA()
q=q.c===2
s=!q
if(s)r.aH(1,p)
p=a.gB()
if(s)r.aH(2,p)
p=a.gv()
r.aH(q?1:3,p)}},
b2(a,b,c){var s=this,r=s.e.c
if(r>0){s.aH(0,a)
if(r>2){s.aH(1,b)
s.aH(2,c)}}},
ar(a,b,c,d){var s=this,r=s.e.c
if(r>0){s.aH(0,a)
if(r===2)s.aH(1,d)
else if(r>2){s.aH(1,b)
s.aH(2,c)
if(r>3)s.aH(3,d)}}},
gK(a){return new A.X(this)},
a0(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d9){s=A.v(p,A.n(p).m("f.E"))
s=A.p(s)
r=A.v(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){q=p.e.c
s=J.a7(b)
if(s.gn(b)!==q)return!1
if(p.bl(0)!==s.k(b,0))return!1
if(q>1){if(p.bl(1)!==s.k(b,1))return!1
if(q>2){if(p.bl(2)!==s.k(b,2))return!1
if(q>3)if(p.bl(3)!==s.k(b,3))return!1}}return!0}return!1},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
al(a,b,c){return A.aJ(this,a,b,c,null)},
aO(a){return this.al(null,a,null)},
$iB:1,
$ix:1,
$it:1}
A.da.prototype={
T(){var s=this
return new A.da(s.a,s.b,s.c,s.d)},
gn(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.d.e},
gD(){return this.d.gD()},
gL(){return B.e},
gbf(){return this.a},
gb9(){return this.b},
ae(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
F(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
by(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.b6(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
k(a,b){return this.by(b)},
i(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.h(B.b.H(c,0,255))
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gY(){var s=this.d.d,r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
sY(a){var s=this.d.d,r=this.c,q=B.b.h(B.b.H(a,0,255))
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=q},
gp(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.aa(r[s])
r=s}return r},
sp(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.h(B.b.H(a,0,255))
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gA(){var s,r=this,q=r.d,p=q.e
if(p==null){p=q.c
if(p===2){q=q.d
p=r.c
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else if(p>1){q=q.d
p=r.c+1
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=0}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.aR(q[s])
q=s}return q},
sA(a){var s,r,q=this.d
if(q.c>2){q=q.d
s=this.c+1
r=B.b.h(B.b.H(a,0,255))
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gB(){var s,r=this,q=r.d,p=q.e
if(p==null){p=q.c
if(p===2){q=q.d
p=r.c
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else if(p>2){q=q.d
p=r.c+2
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=0}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.aQ(q[s])
q=s}return q},
sB(a){var s,r,q=this.d
if(q.c>2){q=q.d
s=this.c+2
r=B.b.h(B.b.H(a,0,255))
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gv(){var s,r=this,q=r.d,p=q.e
if(p==null){p=q.c
if(p===2){q=q.d
p=r.c+1
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else if(p>3){q=q.d
p=r.c+3
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=255}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.aK(q[s])
q=s}return q},
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.h(B.b.H(a,0,255))
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.h(B.b.H(a,0,255))
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gah(){return this.gp()/this.d.gD()},
sah(a){this.sp(a*this.d.gD())},
gai(){return this.gA()/this.d.gD()},
sai(a){this.sA(a*this.d.gD())},
gaj(){return this.gB()/this.d.gD()},
saj(a){this.sB(a*this.d.gD())},
ga1(){return this.gv()/this.d.gD()},
sa1(a){this.sv(a*this.d.gD())},
gaA(){return this.d.c===2?this.gp():A.a4(this)},
ba(a){var s=this,r=s.d.e
if(r!=null)s.sY(A.h_(r,a))
else{s.sp(a.gp())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())}},
b2(a,b,c){var s,r,q,p=this.d,o=p.c
if(o>0){p=p.d
s=this.c
r=B.a.h(a)
p.$flags&2&&A.b(p)
q=p.length
if(!(s>=0&&s<q))return A.a(p,s)
p[s]=r
if(o>2){o=s+1
r=B.a.h(b)
if(!(o<q))return A.a(p,o)
p[o]=r
s+=2
r=B.a.h(c)
if(!(s<q))return A.a(p,s)
p[s]=r}}},
ar(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
if(n>0){o=o.d
s=this.c
r=B.a.h(a)
o.$flags&2&&A.b(o)
q=o.length
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=r
if(n===2){n=s+1
s=B.a.h(d)
if(!(n<q))return A.a(o,n)
o[n]=s}else if(n>2){r=s+1
p=B.a.h(b)
if(!(r<q))return A.a(o,r)
o[r]=p
p=s+2
r=B.a.h(c)
if(!(p<q))return A.a(o,p)
o[p]=r
if(n>3){n=s+3
s=B.a.h(d)
if(!(n<q))return A.a(o,n)
o[n]=s}}}},
gK(a){return new A.X(this)},
a0(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.da){s=A.v(p,A.n(p).m("f.E"))
s=A.p(s)
r=A.v(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.a7(b)
if(s.gn(b)!==q)return!1
if(p.by(0)!==s.k(b,0))return!1
if(q>1){if(p.by(1)!==s.k(b,1))return!1
if(q>2){if(p.by(2)!==s.k(b,2))return!1
if(q>3)if(p.by(3)!==s.k(b,3))return!1}}return!0}return!1},
gN(a){var s=A.v(this,A.n(this).m("f.E"))
return A.p(s)},
al(a,b,c){return A.aJ(this,a,b,c,null)},
aO(a){return this.al(null,a,null)},
$iB:1,
$ix:1,
$it:1}
A.F.prototype={
T(){return new A.F()},
gbf(){return 0},
gb9(){return 0},
gn(a){return 0},
gD(){return 0},
gL(){return B.e},
gO(){return null},
k(a,b){return 0},
i(a,b,c){},
gY(){return 0},
sY(a){},
gp(){return 0},
sp(a){},
gA(){return 0},
sA(a){},
gB(){return 0},
sB(a){},
gv(){return 0},
sv(a){},
gah(){return 0},
sah(a){},
gai(){return 0},
sai(a){},
gaj(){return 0},
saj(a){},
ga1(){return 0},
sa1(a){},
gaA(){return 0},
ba(a){},
b2(a,b,c){},
ar(a,b,c,d){},
ae(a,b){},
gR(){return this},
F(){return!1},
a0(a,b){if(b==null)return!1
return b instanceof A.F},
gN(a){return 0},
gK(a){return new A.X(this)},
al(a,b,c){return this},
aO(a){return this.al(null,a,null)},
$iB:1,
$ix:1,
$it:1}
A.kh.prototype={
jj(a,b){var s=this,r="base",q="colStep",p="rowStep",o=a.a.gau(),n=s.b,m=(a.gJ()-1)*n,l=(a.gE()-1)*o,k=s.e
switch(b){case 2:k!==$&&A.z(r)
s.e=m
s.f!==$&&A.z(q)
s.f=-n
s.r!==$&&A.z(p)
s.r=o
break
case 3:k!==$&&A.z(r)
s.e=l+m
s.f!==$&&A.z(q)
s.f=-n
s.r!==$&&A.z(p)
s.r=-o
break
case 4:k!==$&&A.z(r)
s.e=l
s.f!==$&&A.z(q)
s.f=n
s.r!==$&&A.z(p)
s.r=-o
break
case 5:k!==$&&A.z(r)
s.e=0
s.f!==$&&A.z(q)
s.f=o
s.r!==$&&A.z(p)
s.r=n
break
case 6:k!==$&&A.z(r)
s.e=l
s.f!==$&&A.z(q)
s.f=-o
s.r!==$&&A.z(p)
s.r=n
break
case 7:k!==$&&A.z(r)
s.e=l+m
s.f!==$&&A.z(q)
s.f=-o
s.r!==$&&A.z(p)
s.r=-n
break
case 8:k!==$&&A.z(r)
s.e=m
s.f!==$&&A.z(q)
s.f=o
s.r!==$&&A.z(p)
s.r=-n
break
default:k!==$&&A.z(r)
s.e=0
s.f!==$&&A.z(q)
s.f=n
s.r!==$&&A.z(p)
s.r=o
break}}}
A.j4.prototype={
iZ(a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=b0-1,a3=b0===4
for(s=a4.length,r=a5,q=0,p=0,o=0,n=0,m=0,l=0,k=0,j=0,i=255,h=0;h<a9;++h,r=g){g=r+a7
for(f=r,e=0;e<a8;++e,f+=a6){d=f+a2
if(!(d>=0&&d<s))return A.a(a4,d)
c=a4[d]
if(!(f>=0&&f<s))return A.a(a4,f)
b=a4[f]
n+=c
j|=c
i&=c
q+=b
m+=b*c
if(a3){d=f+1
if(!(d<s))return A.a(a4,d)
a=a4[d]
d=f+2
if(!(d<s))return A.a(a4,d)
a0=a4[d]
p+=a
o+=a0
l+=a*c
k+=a0*c}}}a1.a=q
a1.b=p
a1.c=o
a1.d=n
a1.e=m
a1.f=l
a1.r=k
a1.w=j!==i}}
A.mi.prototype={
gnk(){var s,r,q,p,o,n=this,m=n.e
if(m===$){s=A.k([],t.t)
for(r=n.c,q=r.length,p=0;p<q;++p)s.push(B.b.a4(r[p]*536870912))
o=new Int32Array(A.o(s))
n.e!==$&&A.j0("intValues")
n.e=o
m=o}return m}}
A.m7.prototype={
nz(a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.d,e=a1*f,d=a2*f,c=g.e,b=g.a,a=b.a
if(c!=null){s=c.a
b=c.f
b===$&&A.c("colStep")
r=c.e
r===$&&A.c("base")
q=c.r
q===$&&A.c("rowStep")
p=r+a0*q+a1*b
if(b===f)for(b=s.length,r=a3.$flags|0,o=e;o<d;++o,p=n){n=p+1
if(!(p>=0&&p<b))return A.a(s,p)
q=s[p]
r&2&&A.b(a3)
if(!(o>=0&&o<a3.length))return A.a(a3,o)
a3[o]=q}else for(r=s.length,q=a3.$flags|0,o=e;o<d;p+=b)for(m=0;m<f;++m,o=l){l=o+1
k=p+m
if(!(k>=0&&k<r))return A.a(s,k)
k=s[k]
q&2&&A.b(a3)
if(!(o>=0&&o<a3.length))return A.a(a3,o)
a3[o]=k}}else if(a instanceof A.bQ&&!b.gag()){s=a.d
j=a0*g.b*f
for(b=s.length,r=a3.$flags|0,o=e;o<d;++o){q=j+o
if(!(q>=0&&q<b))return A.a(s,q)
q=s[q]
r&2&&A.b(a3)
if(!(o>=0&&o<a3.length))return A.a(a3,o)
a3[o]=q}}else if(a instanceof A.cg){s=a.d
j=a0*g.b*f
for(b=s.length,r=a3.$flags|0,o=e;o<d;++o){q=j+o
if(!(q>=0&&q<b))return A.a(s,q)
q=s[q]
r&2&&A.b(a3)
if(!(o>=0&&o<a3.length))return A.a(a3,o)
a3[o]=q}}else for(o=e,i=a1;i<a2;++i){r=g.f
q=b.a
h=q==null?null:q.S(i,a0,r)
if(h==null)h=new A.F()
g.f=h
for(m=0;m<f;++m,o=l){l=o+1
r=h.k(0,m)
a3.$flags&2&&A.b(a3)
if(!(o>=0&&o<a3.length))return A.a(a3,o)
a3[o]=r}}},
ng(){var s,r,q,p,o,n,m,l,k=this,j=k.d
if((j&1)===1)return!1
s=k.e
r=s==null?null:s.a
if(r!=null){s=j-1
q=r.length
if(!(s>=0&&s<q))return A.a(r,s)
p=r[s]
for(o=k.b*k.c*j,n=s;n<o;n+=j){if(!(n>=0&&n<q))return A.a(r,n)
if(r[n]!==p)return!0}return!1}for(s=k.a.a,s=s.gK(s),p=null,m=!1;s.F();){l=s.gR().gv()
if(p==null)p=l
m=m||l!==p
if(l<0)return!1}return m}}
A.m9.prototype={
nR(a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.a,d=e.ga_(),c=a2*d,b=e.a,a=(a1*f.b+a0)*d
if(b instanceof A.bB){s=b.d
for(e=s.$flags|0,r=a3.length,q=0;q<c;++q,a=o){if(!(q<r))return A.a(a3,q)
p=a3[q]
o=a+1
if(p<=0)n=0
else n=p>=255?255:B.b.h(p+0.5)
e&2&&A.b(s)
if(!(a>=0&&a<s.length))return A.a(s,a)
s[a]=n}}else if(b instanceof A.bQ){s=b.d
for(e=s.$flags|0,r=a3.length,q=0;q<c;++q,a=o){if(!(q<r))return A.a(a3,q)
p=a3[q]
o=a+1
if(p<=0)n=0
else n=p>=65535?65535:B.b.h(p+0.5)
e&2&&A.b(s)
if(!(a>=0&&a<s.length))return A.a(s,a)
s[a]=n}}else if(b instanceof A.cg){s=b.d
for(e=a3.length,r=s.$flags|0,q=0;q<c;++q,a=o){o=a+1
if(!(q<e))return A.a(a3,q)
n=a3[q]
r&2&&A.b(s)
if(!(a>=0&&a<s.length))return A.a(s,a)
s[a]=n}}else{m=e.gb4()===B.a8
for(r=f.d,n=f.c,l=a3.length,k=a0,q=0;q<c;++k){j=f.e
i=e.a
h=i==null?null:i.S(k,a1,j)
if(h==null)h=new A.F()
f.e=h
for(g=0;g<d;++g,++q){if(m){if(!(q>=0&&q<l))return A.a(a3,q)
j=a3[q]}else{if(!(q>=0&&q<l))return A.a(a3,q)
j=a3[q]
if(j<=n)j=n
else if(j>=r)j=r
j=B.b.a4(j)}h.i(0,g,j)}}}}}
A.mA.prototype={
$1(a){return A.q8(t.I.a(a),this.a.a)},
$S:11}
A.jv.prototype={
ac(){return"FlipDirection."+this.b}}
A.mK.prototype={
$1(a){var s
t.I.a(a)
s=this.a
return a.gJ()!==s.gJ()||a.gE()!==s.gE()},
$S:11}
A.mQ.prototype={
$2(a,b){var s=t.I
s.a(a)
s.a(b)
return b.gJ()*b.gE()>a.gJ()*a.gE()?b:a},
$S:48}
A.iJ.prototype={
ad(a){var s=this.f
return this.f0(a<s?a:s)}}
A.mX.prototype={
$1(a){return t.I.a(a).gag()},
$S:11}
A.hu.prototype={
G(a){return"ImageException: "+this.a}}
A.ab.prototype={
gn(a){return this.c-this.d},
i(a,b,c){J.a1(this.a,this.d+b,c)
return c},
cE(a,b,c,d){var s=this.a,r=J.b1(s),q=this.d+a
if(c instanceof A.ab)r.av(s,q,q+b,c.a,c.d+d)
else r.av(s,q,q+b,t.L.a(c),d)},
dK(a,b,c){return this.cE(a,b,c,0)},
nu(a,b,c){var s=this.a,r=this.d+a
J.ej(s,r,r+b,c)},
dU(a,b,c){var s=this,r=c!=null?s.b+c:s.d
return A.w(s.a,s.e,a,r+b)},
aD(a){return this.dU(a,0,null)},
dd(a,b){return this.dU(a,b,null)},
cr(a,b){return this.dU(a,0,b)},
I(){return J.d(this.a,this.d++)},
ad(a){var s=this.aD(a)
this.d=this.d+(s.c-s.d)
return s},
aB(a){var s,r,q,p,o,n=this
if(a==null){s=A.k([],t.t)
for(r=n.c;q=n.d,q<r;){p=n.a
n.d=q+1
o=J.d(p,q)
if(o===0)return A.ij(s,0,null)
B.c.C(s,o)}throw A.e(A.j("EOF reached without finding string terminator (length: "+A.y(a)+")"))}return A.ij(n.ad(a).Z(),0,null)},
d7(){return this.aB(null)},
nE(){var s,r,q,p,o=this,n=A.k([],t.t)
for(s=o.c;r=o.d,r<s;){q=o.a
o.d=r+1
p=J.d(q,r)
if(p===0){t.L.a(n)
return new A.iO(!0).ft(n,0,null,!0)}B.c.C(n,p)}return B.dg.mW(n,!0)},
q(){var s=this,r=J.d(s.a,s.d++)&255,q=J.d(s.a,s.d++)&255
if(s.e)return r<<8|q
return q<<8|r},
bw(){var s=this,r=J.d(s.a,s.d++)&255,q=J.d(s.a,s.d++)&255,p=J.d(s.a,s.d++)&255
if(s.e)return p|q<<8|r<<16
return r|q<<8|p<<16},
l(){var s=this,r=J.d(s.a,s.d++)&255,q=J.d(s.a,s.d++)&255,p=J.d(s.a,s.d++)&255,o=J.d(s.a,s.d++)&255
if(s.e)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
dM(){return A.xl(this.eI())},
eI(){var s=this,r=J.d(s.a,s.d++)&255,q=J.d(s.a,s.d++)&255,p=J.d(s.a,s.d++)&255,o=J.d(s.a,s.d++)&255,n=J.d(s.a,s.d++)&255,m=J.d(s.a,s.d++)&255,l=J.d(s.a,s.d++)&255,k=J.d(s.a,s.d++)&255
if(s.e)return(B.a.P(r,56)|B.a.P(q,48)|B.a.P(p,40)|B.a.P(o,32)|n<<24|m<<16|l<<8|k)>>>0
return(B.a.P(k,56)|B.a.P(l,48)|B.a.P(m,40)|B.a.P(n,32)|o<<24|p<<16|q<<8|r)>>>0},
iC(a,b,c){var s,r=this,q=r.a
if(t.D.b(q))return r.cG(b,c)
s=r.b+r.d+b
return J.oz(q,s,c<=0?r.c:s+c)},
cG(a,b){var s,r,q=this,p=b==null?q.c-q.d-a:b,o=q.a
if(t.D.b(o)){s=q.d+a
return A.dZ(o,s,s+p)}r=q.d+a
r=new Uint8Array(A.o(J.oz(o,r,r+p)))
return r},
Z(){return this.cG(0,null)},
dO(){var s,r,q,p=this,o=p.a
if(t.D.b(o)){s=p.d
r=o.BYTES_PER_ELEMENT
q=(A.bq(s,s+((p.c-s&4294967292)>>>0),B.a.U(o.byteLength,r))-s)*r
if(B.a.a7(q,4)!==0)A.P(A.aM("The number of bytes to view must be a multiple of 4",null))
return J.a2(B.d.gu(o),o.byteOffset+s*r,B.a.V(q,4))}return J.a2(B.d.gu(p.Z()),0,null)},
su(a,b){this.a=t.L.a(b)}}
A.hU.prototype={
gO(){var s=this.a
s===$&&A.c("palette")
return s},
hM(a){var s,r,q,p,o,n,m,l,k,j,i=this
i.ln(a)
i.kY()
i.lj()
i.jY()
B.u.a6(i.ax,0,65536,0)
s=i.c
r=s*4
q=i.at=new Int32Array(r)
for(p=i.Q,o=0;o<s;++o)for(n=o*4,m=0;m<4;++m){l=n+m
p===$&&A.c("_palette")
k=p.b
if(m<k){j=p.c
k=o*k+m
if(!(k>=0&&k<j.length))return A.a(j,k)
k=j[k]}else k=0
k=B.a.h(k)
if(!(l<r))return A.a(q,l)
q[l]=k}},
iJ(a){var s=B.b.h(a.gp()),r=B.b.h(a.gA())
return this.fX(B.b.h(a.gB()),r,s)},
dP(a,b,c){var s,r=this,q=(a<<16|b<<8|c)>>>0,p=(q^q>>>11)&65535,o=r.ax,n=q+1
if(o[p]===n)return r.ay[p]
s=r.fX(c,b,a)
o.$flags&2&&A.b(o)
o[p]=n
o=r.ay
o.$flags&2&&A.b(o)
o[p]=s
return s},
lh(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.c=Math.max(a,4)
g.f=f-g.d
g.r=f-1
s=B.b.V(f,8)
g.w=s
g.x=s*256
g.Q=new A.dO(new Uint32Array(1024),256,4)
g.a=new A.aY(new Uint8Array(768),256,3)
g.d=3
g.e=2
s=B.b.j(f,3)
g.y=new Int32Array(s)
s=g.z=new Float64Array(f*3)
r=g.ch=new Float64Array(f)
q=g.CW=new Float64Array(f)
p=s.length
if(0>=p)return A.a(s,0)
s[0]=0
if(1>=p)return A.a(s,1)
s[1]=0
if(2>=p)return A.a(s,2)
s[2]=0
if(3>=p)return A.a(s,3)
s[3]=255
if(4>=p)return A.a(s,4)
s[4]=255
if(5>=p)return A.a(s,5)
s[5]=255
o=1/f
for(n=q.length,m=r.length,l=0;l<3;++l){if(!(l<n))return A.a(q,l)
q[l]=o
if(!(l<m))return A.a(r,l)
r[l]=0}for(k=3*3,j=g.f,l=3;l<f;++l,k=i){i=k+1
h=255*(l-3)/j
if(!(k<p))return A.a(s,k)
s[k]=h
k=i+1
if(!(i<p))return A.a(s,i)
s[i]=h
i=k+1
if(!(k<p))return A.a(s,k)
s[k]=h
if(!(l<n))return A.a(q,l)
q[l]=o
if(!(l<m))return A.a(r,l)
r[l]=0}},
jY(){var s,r,q,p,o,n,m
for(s=0;s<this.c;++s){r=this.a
r===$&&A.c("palette")
q=this.Q
q===$&&A.c("_palette")
p=q.b
if(2<p){o=q.c
n=s*p+2
if(!(n>=0&&n<o.length))return A.a(o,n)
n=o[n]
o=n}else o=0
if(1<p){n=q.c
m=s*p+1
if(!(m>=0&&m<n.length))return A.a(n,m)
m=n[m]
n=m}else n=0
if(0<p){q=q.c
p=s*p
if(!(p>=0&&p<q.length))return A.a(q,p)
p=q[p]
q=p}else q=0
r.bb(s,Math.abs(o),Math.abs(n),Math.abs(q))}},
fX(a,b,c){var s,r,q,p,o,n,m,l,k,j=this.at,i=this.as
if(!(b>=0&&b<256))return A.a(i,b)
s=i[b]
r=s-1
q=this.c
i=j.length
p=1000
o=-1
for(;;){n=s<q
if(!(n||r>=0))break
if(n){n=s*4
m=n+1
if(!(m>=0&&m<i))return A.a(j,m)
l=j[m]-b
if(l>=p)s=q
else{if(l<0)l=-l
if(!(n>=0&&n<i))return A.a(j,n)
k=j[n]-a
l+=k<0?-k:k
if(l<p){n+=2
if(!(n<i))return A.a(j,n)
k=j[n]-c
l+=k<0?-k:k
if(l<p){o=s
p=l}}++s}}if(r>=0){n=r*4
m=n+1
if(!(m>=0&&m<i))return A.a(j,m)
l=b-j[m]
if(l>=p)r=-1
else{if(l<0)l=-l
if(!(n>=0&&n<i))return A.a(j,n)
k=j[n]-a
l+=k<0?-k:k
if(l<p){n+=2
if(!(n<i))return A.a(j,n)
k=j[n]-c
l+=k<0?-k:k
if(l<p){o=r
p=l}}--r}}}return o},
kY(){var s,r,q,p,o,n,m,l=this,k="_palette"
for(s=0,r=0;s<l.c;++s){for(q=0;q<3;++q,++r){p=l.z
p===$&&A.c("_network")
if(!(r>=0&&r<p.length))return A.a(p,r)
o=B.a.H(B.b.h(0.5+p[r]),0,255)
p=l.Q
p===$&&A.c(k)
n=p.b
if(q<n){p=p.c
n=s*n+q
m=B.a.h(o)
p.$flags&2&&A.b(p)
if(!(n>=0&&n<p.length))return A.a(p,n)
p[n]=m}}p=l.Q
p===$&&A.c(k)
n=p.b
if(3<n){p=p.c
n=s*n+3
m=B.a.h(s)
p.$flags&2&&A.b(p)
if(!(n>=0&&n<p.length))return A.a(p,n)
p[n]=m}}},
lj(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.c,r=b.Q,q=b.as,p=q.$flags|0,o=0,n=0,m=0;m<s;m=g){r===$&&A.c("_palette")
l=r.b
k=1<l
if(k){j=r.c
i=m*l+1
if(!(i>=0&&i<j.length))return A.a(j,i)
h=j[i]}else h=0
for(g=m+1,f=g,e=m;f<s;++f){if(k){j=r.c
i=f*l+1
if(!(i>=0&&i<j.length))return A.a(j,i)
i=j[i]
j=i}else j=0
if(j<h){if(k){j=r.c
i=f*l+1
if(!(i>=0&&i<j.length))return A.a(j,i)
h=j[i]}else h=0
e=f}}if(m!==e){j=0<l
if(j){i=r.c
d=e*l
if(!(d>=0&&d<i.length))return A.a(i,d)
f=i[d]}else f=0
if(j){i=r.c
d=m*l
if(!(d>=0&&d<i.length))return A.a(i,d)
d=i[d]
i=d}else i=0
if(j){c=e*l
d=r.c
i=B.a.h(i)
d.$flags&2&&A.b(d)
if(!(c>=0&&c<d.length))return A.a(d,c)
d[c]=i}if(j){c=m*l
j=r.c
i=B.a.h(f)
j.$flags&2&&A.b(j)
if(!(c>=0&&c<j.length))return A.a(j,c)
j[c]=i}if(k){j=r.c
i=e*l+1
if(!(i>=0&&i<j.length))return A.a(j,i)
f=j[i]}else f=0
if(k){j=r.c
i=m*l+1
if(!(i>=0&&i<j.length))return A.a(j,i)
i=j[i]
j=i}else j=0
if(k){i=r.c
d=e*l+1
j=B.a.h(j)
i.$flags&2&&A.b(i)
if(!(d>=0&&d<i.length))return A.a(i,d)
i[d]=j}if(k){k=r.c
j=m*l+1
i=B.a.h(f)
k.$flags&2&&A.b(k)
if(!(j>=0&&j<k.length))return A.a(k,j)
k[j]=i}k=2<l
if(k){j=r.c
i=e*l+2
if(!(i>=0&&i<j.length))return A.a(j,i)
f=j[i]}else f=0
if(k){j=r.c
i=m*l+2
if(!(i>=0&&i<j.length))return A.a(j,i)
i=j[i]
j=i}else j=0
if(k){i=r.c
d=e*l+2
j=B.a.h(j)
i.$flags&2&&A.b(i)
if(!(d>=0&&d<i.length))return A.a(i,d)
i[d]=j}if(k){k=r.c
j=m*l+2
i=B.a.h(f)
k.$flags&2&&A.b(k)
if(!(j>=0&&j<k.length))return A.a(k,j)
k[j]=i}k=3<l
if(k){j=r.c
i=e*l+3
if(!(i>=0&&i<j.length))return A.a(j,i)
f=j[i]}else f=0
if(k){j=r.c
i=m*l+3
if(!(i>=0&&i<j.length))return A.a(j,i)
i=j[i]
j=i}else j=0
if(k){i=r.c
d=e*l+3
j=B.a.h(j)
i.$flags&2&&A.b(i)
if(!(d>=0&&d<i.length))return A.a(i,d)
i[d]=j}if(k){k=r.c
l=m*l+3
j=B.a.h(f)
k.$flags&2&&A.b(k)
if(!(l>=0&&l<k.length))return A.a(k,l)
k[l]=j}}if(h!==o){p&2&&A.b(q)
if(!(o>=0&&o<256))return A.a(q,o)
q[o]=n+m>>>1
for(f=o+1;f<h;++f){if(!(f<256))return A.a(q,f)
q[f]=m}n=m
o=h}}s=b.r
s.toString
r=B.a.j(n+s,1)
p&2&&A.b(q)
if(!(o>=0&&o<256))return A.a(q,o)
q[o]=r
for(g=o+1;g<256;++g)q[g]=s},
hx(a,b){var s,r,q,p
for(s=this.y,r=a*a,q=0;q<a;++q){s===$&&A.c("_radiusPower")
p=B.b.h(b*((r-q*q)*256/r))
s.$flags&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
ln(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6="_network",a7=a5.x
a7===$&&A.c("initBiasRadius")
s=30+B.a.V(a5.b-1,3)
r=a8.gJ()*a8.gE()
q=B.a.j(a7,8)
if(q<=1)q=0
a5.hx(q,1024)
if(r<1509)p=a5.b=1
else if(B.a.a7(r,499)!==0)p=499
else if(B.a.a7(r,491)!==0)p=491
else p=B.a.a7(r,487)!==0?487:503
o=B.a.U(r,a5.b)
n=Math.max(B.a.V(o,100),1)
m=a8.gJ()
l=a8.gE()
for(k=a7,j=1024,i=0,h=0,g=0,f=0,e=null;f<o;){a7=a8.a
e=a7==null?null:a7.S(h,g,e)
if(e==null)e=new A.F()
d=e.gp()
c=e.gA()
b=e.gB()
if(f===0){a7=a5.z
a7===$&&A.c(a6)
a=a5.e
a===$&&A.c("bgColor")
a*=3
a7.$flags&2&&A.b(a7)
a0=a7.length
if(!(a>=0&&a<a0))return A.a(a7,a)
a7[a]=b
a1=a+1
if(!(a1<a0))return A.a(a7,a1)
a7[a1]=c
a+=2
if(!(a<a0))return A.a(a7,a)
a7[a]=d}a2=a5.mq(b,c,d)
if(a2<0)a2=a5.jV(b,c,d)
if(a2>=a5.d){a3=j/1024
a4=a2*3
a7=a5.z
a7===$&&A.c(a6)
a=a7.length
if(!(a4>=0&&a4<a))return A.a(a7,a4)
a0=a7[a4]
a7.$flags&2&&A.b(a7)
a7[a4]=a0-a3*(a0-b)
a0=a4+1
if(!(a0<a))return A.a(a7,a0)
a1=a7[a0]
a7[a0]=a1-a3*(a1-c)
a1=a4+2
if(!(a1<a))return A.a(a7,a1)
a=a7[a1]
a7[a1]=a-a3*(a-d)
if(q>0)a5.ju(a3,q,a2,b,c,d)}i+=p
h+=p
while(h>=m){h-=m;++g}while(i>=r){i-=r
g-=l}++f
if(B.a.a7(f,n)===0){j-=B.a.U(j,s)
k-=B.a.V(k,30)
q=B.a.j(k,8)
if(q<=1)q=0
a5.hx(q,j)}}},
ju(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="_network",d=a0-b,c=f.d-1
if(d<c)d=c
s=a0+b
r=f.c
if(s>r)s=r
q=a0+1
p=a0-1
o=f.y
n=f.z
m=1
for(;;){l=q<s
if(!(l||p>d))break
o===$&&A.c("_radiusPower")
k=m+1
if(!(m<o.length))return A.a(o,m)
j=o[m]
if(l){i=q*3
n===$&&A.c(e)
l=n.length
if(!(i>=0&&i<l))return A.a(n,i)
h=n[i]
n.$flags&2&&A.b(n)
n[i]=h-j*(h-a1)/262144
h=i+1
if(!(h<l))return A.a(n,h)
g=n[h]
n[h]=g-j*(g-a2)/262144
g=i+2
if(!(g<l))return A.a(n,g)
l=n[g]
n[g]=l-j*(l-a3)/262144;++q}if(p>d){i=p*3
n===$&&A.c(e)
l=n.length
if(!(i>=0&&i<l))return A.a(n,i)
h=n[i]
n.$flags&2&&A.b(n)
n[i]=h-j*(h-a1)/262144
h=i+1
if(!(h<l))return A.a(n,h)
g=n[h]
n[h]=g-j*(g-a2)/262144
g=i+2
if(!(g<l))return A.a(n,g)
l=n[g]
n[g]=l-j*(l-a3)/262144;--p}m=k}},
jV(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=1e30
for(s=b.d,r=s*3,q=b.c,p=b.CW,o=b.ch,n=b.z,m=a,l=m,k=-1,j=-1;s<q;++s,r=i){n===$&&A.c("_network")
i=r+1
h=n.length
if(!(r<h))return A.a(n,r)
g=n[r]-a0
if(g<0)g=-g
r=i+1
if(!(i<h))return A.a(n,i)
f=n[i]-a1
if(f<0)f=-f
i=r+1
if(!(r<h))return A.a(n,r)
e=n[r]-a2
if(e<0)e=-e
g=g+f+e
if(g<l){k=s
l=g}o===$&&A.c("_bias")
if(!(s<o.length))return A.a(o,s)
d=g-o[s]
if(d<m){j=s
m=d}p===$&&A.c("_freq")
if(!(s<p.length))return A.a(p,s)
h=p[s]
p.$flags&2&&A.b(p)
p[s]=h-0.0009765625*h
h=o[s]
c=p[s]
o.$flags&2&&A.b(o)
o[s]=h+c}p===$&&A.c("_freq")
if(!(k>=0&&k<p.length))return A.a(p,k)
q=p[k]
p.$flags&2&&A.b(p)
p[k]=q+0.0009765625
o===$&&A.c("_bias")
if(!(k<o.length))return A.a(o,k)
q=o[k]
o.$flags&2&&A.b(o)
o[k]=q-1
return j},
mq(a,b,c){var s,r,q,p,o,n,m
for(s=this.d,r=this.z,q=0,p=0;q<s;++q){r===$&&A.c("_network")
o=p+1
n=r.length
if(!(p<n))return A.a(r,p)
m=!1
if(r[p]===a){p=o+1
if(!(o<n))return A.a(r,o)
if(r[o]===b){o=p+1
if(!(p<n))return A.a(r,p)
n=r[p]===c
p=o}else n=m}else{n=m
p=o}if(n)return q}return-1}}
A.hW.prototype={
t(a){var s,r=this,q=r.a
if(q===r.c.length)r.fG(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=a&255},
iF(a,b){var s,r,q=this
t.L.a(a)
if(b==null)b=J.an(a)
s=q.a+b
if(s>q.c.length)q.fG(s)
s=q.c
r=q.a
B.d.aq(s,r,r+b,a)
q.a+=b},
a5(a){return this.iF(a,null)},
a9(a){var s=this
A.m(a)
if(s.b){s.t(B.a.j(a,8)&255)
s.t(a&255)
return}s.t(a&255)
s.t(B.a.j(a,8)&255)},
M(a){var s=this
if(s.b){s.t(B.a.j(a,24)&255)
s.t(B.a.j(a,16)&255)
s.t(B.a.j(a,8)&255)
s.t(a&255)
return}s.t(a&255)
s.t(B.a.j(a,8)&255)
s.t(B.a.j(a,16)&255)
s.t(B.a.j(a,24)&255)},
nS(a){var s,r,q=this,p=new Float32Array(1)
p[0]=a
s=J.D(B.a2.gu(p),0,null)
if(q.b){if(3>=s.length)return A.a(s,3)
q.t(s[3])
q.t(s[2])
q.t(s[1])
q.t(s[0])
return}r=s.length
if(0>=r)return A.a(s,0)
q.t(s[0])
if(1>=r)return A.a(s,1)
q.t(s[1])
if(2>=r)return A.a(s,2)
q.t(s[2])
if(3>=r)return A.a(s,3)
q.t(s[3])},
nT(a){var s,r,q=this,p=new Float64Array(1)
p[0]=a
s=J.D(B.r.gu(p),0,null)
if(q.b){if(7>=s.length)return A.a(s,7)
q.t(s[7])
q.t(s[6])
q.t(s[5])
q.t(s[4])
q.t(s[3])
q.t(s[2])
q.t(s[1])
q.t(s[0])
return}r=s.length
if(0>=r)return A.a(s,0)
q.t(s[0])
if(1>=r)return A.a(s,1)
q.t(s[1])
if(2>=r)return A.a(s,2)
q.t(s[2])
if(3>=r)return A.a(s,3)
q.t(s[3])
if(4>=r)return A.a(s,4)
q.t(s[4])
if(5>=r)return A.a(s,5)
q.t(s[5])
if(6>=r)return A.a(s,6)
q.t(s[6])
if(7>=r)return A.a(s,7)
q.t(s[7])},
fG(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.d.aq(q,0,this.a,s)
this.c=q},
gn(a){return this.a}}
A.kK.prototype={
ac(){return"QuantizerType."+this.b}}
A.ig.prototype={
eO(a){var s,r,q=a.gJ(),p=A.R(null,null,B.e,0,B.j,a.gE(),null,0,1,this.gO(),B.e,q,!1)
q=p.a
s=q.gK(q)
s.F()
p.z=a.z
p.w=a.w
p.y=a.y
for(q=a.a,q=q.gK(q);q.F();){r=q.gR()
s.gR().i(0,0,this.iJ(r))
s.F()}return p}}
A.ba.prototype={
h(a){var s=this.b
return s===0?0:B.a.U(this.a,s)},
iA(a){var s=this.b
return s===0?0:this.a/s},
a0(a,b){if(b==null)return!1
return b instanceof A.ba&&this.a===b.a&&this.b===b.b},
gN(a){return A.kg(this.a,this.b,B.F,B.F)},
G(a){return""+this.a+"/"+this.b}}
A.hR.prototype={
ac(){return"Level."+this.b}}
A.k7.prototype={
hO(a){B.c.C(this.c,a)
if(a.d.a<=3)A.tv(a)},
ic(a){return this.hO(new A.eR(a,null,$.oh().$1(null),B.dV))}}
A.k8.prototype={
$1(a){return a},
$S:49}
A.eR.prototype={}
A.hS.prototype={
iB(){var s,r=this,q=A.E(t.N,t.z)
q.i(0,"bytes",r.a)
q.i(0,"width",r.b)
q.i(0,"height",r.c)
s=r.e
if(s!=null)q.i(0,"mimeType",s)
s=r.d
if(s!=null)q.i(0,"blurhash",s)
s=r.f
if(s!=null)q.i(0,"originalHeight",s)
s=r.r
if(s!=null)q.i(0,"originalWidth",s)
return q}}
A.kb.prototype={}
A.lF.prototype={}
A.fA.prototype={
ac(){return"WebWorkerOperations."+this.b}}
A.mW.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=t.n1.a(A.qc(A.bH(a).data))
try{n=j
m=n.k(0,"label")
if(n.af("name")){l=A.m(n.k(0,"name"))
if(!(l>=0&&l<2))return A.a(B.cn,l)
l=B.cn[l]}else l=null
s=new A.lF(m,l,n.k(0,"data"))
switch(s.b){case B.cV:n=A.dK(t.av.a(s.c),t.N,t.z)
r=A.t0(new A.kb(t.D.a(n.k(0,"bytes")),A.m(n.k(0,"maxDimension")),A.bI(n.k(0,"fileName")),A.pO(n.k(0,"calcBlurhash"))))
n=A.iP(s.a)
m=r
A.q0(n,m==null?null:m.iB())
break
case B.cW:n=J.re(t.gs.a(s.c),t.p)
n=A.v(n,n.$ti.m("f.E"))
q=A.t_(new Uint8Array(A.o(n)))
n=A.iP(s.a)
q=q
A.q0(n,q==null?null:q.iB())
break
default:throw A.e(new A.bF())}}catch(k){p=A.aS(k)
o=A.c9(k)
A.w2(p,o,A.iP(J.d(j,"label")))}},
$S:50}
A.kc.prototype={
ns(a,b){var s,r=A.t1(a)
this.a.k(0,r)
s=B.ly.k(0,r)
if(s!=null)return s
return null}};(function aliases(){var s=J.ci.prototype
s.j_=s.G
s=A.J.prototype
s.f1=s.av
s=A.cR.prototype
s.f0=s.ad})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_1,q=hunkHelpers._static_0,p=hunkHelpers.installInstanceTearOff,o=hunkHelpers._instance_0u,n=hunkHelpers._instance_1u,m=hunkHelpers._instance_2u,l=hunkHelpers.installStaticTearOff
s(J,"vH","rR",51)
r(A,"wz","uA",12)
r(A,"wA","uB",12)
r(A,"wB","uC",12)
q(A,"q5","wm",3)
r(A,"wD","vX",53)
p(A.a8.prototype,"gbN",1,0,null,["$1","$0"],["am","h"],4,0,0)
p(A.bl.prototype,"gbN",1,0,null,["$1","$0"],["am","h"],4,0,0)
p(A.bP.prototype,"gbN",1,0,null,["$1","$0"],["am","h"],4,0,0)
p(A.b7.prototype,"gbN",1,0,null,["$1","$0"],["am","h"],4,0,0)
p(A.by.prototype,"gbN",1,0,null,["$1","$0"],["am","h"],4,0,0)
p(A.bz.prototype,"gbN",1,0,null,["$1","$0"],["am","h"],4,0,0)
p(A.bO.prototype,"gbN",1,0,null,["$1","$0"],["am","h"],4,0,0)
p(A.bN.prototype,"gbN",1,0,null,["$1","$0"],["am","h"],4,0,0)
p(A.bA.prototype,"gbN",1,0,null,["$1","$0"],["am","h"],4,0,0)
p(A.cP.prototype,"gbN",1,0,null,["$1","$0"],["am","h"],4,0,0)
o(A.hk.prototype,"gkR","kS",1)
n(A.hM.prototype,"gkb","kc",27)
var k
p(k=A.hO.prototype,"gkd",0,3,null,["$3"],["ke"],6,0,0)
p(k,"gkf",0,3,null,["$3"],["kg"],6,0,0)
p(k,"gkh",0,3,null,["$3"],["ki"],6,0,0)
p(k,"gk5",0,3,null,["$3"],["k6"],6,0,0)
p(k,"gk7",0,3,null,["$3"],["k8"],6,0,0)
r(A,"xw","tS",0)
r(A,"xp","tK",0)
r(A,"xn","tI",0)
r(A,"xu","tQ",0)
r(A,"xv","tR",0)
r(A,"xt","tP",0)
r(A,"xs","tO",0)
r(A,"xr","tN",0)
r(A,"xy","tU",0)
r(A,"xx","tT",0)
r(A,"xq","tL",0)
r(A,"xo","tJ",0)
r(A,"xJ","u4",0)
r(A,"xH","u2",0)
r(A,"xz","tV",0)
r(A,"xB","tX",0)
r(A,"xA","tW",0)
r(A,"xC","tY",0)
r(A,"xK","u5",0)
r(A,"xI","u3",0)
r(A,"xD","tZ",0)
r(A,"xE","u_",0)
r(A,"xF","u0",0)
r(A,"xG","u1",0)
m(A.fs.prototype,"glJ","lK",21)
m(A.hH.prototype,"gn9","na",21)
l(A,"od",3,null,["$3"],["u9"],2,0)
l(A,"xL",3,null,["$3"],["ua"],2,0)
l(A,"xQ",3,null,["$3"],["uf"],2,0)
l(A,"xR",3,null,["$3"],["ug"],2,0)
l(A,"xS",3,null,["$3"],["uh"],2,0)
l(A,"xT",3,null,["$3"],["ui"],2,0)
l(A,"xU",3,null,["$3"],["uj"],2,0)
l(A,"xV",3,null,["$3"],["uk"],2,0)
l(A,"xW",3,null,["$3"],["ul"],2,0)
l(A,"xX",3,null,["$3"],["um"],2,0)
l(A,"xM",3,null,["$3"],["ub"],2,0)
l(A,"xN",3,null,["$3"],["uc"],2,0)
l(A,"xO",3,null,["$3"],["ud"],2,0)
l(A,"xP",3,null,["$3"],["ue"],2,0)
r(A,"wc","wq",8)
r(A,"wa","vj",8)
r(A,"wb","vU",8)
l(A,"x7",2,null,["$1$2","$2"],["qp",function(a,b){return A.qp(a,b,t.q)}],42,0)
l(A,"xZ",6,null,["$6"],["ux"],10,0)
l(A,"y_",6,null,["$6"],["uy"],10,0)
l(A,"xY",6,null,["$6"],["uw"],10,0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.M,null)
q(A.M,[A.nh,J.hy,A.fj,J.en,A.iz,A.Y,A.J,A.kL,A.f,A.cX,A.eS,A.fC,A.es,A.fD,A.aB,A.bY,A.co,A.dp,A.dh,A.cm,A.az,A.l2,A.kf,A.et,A.fQ,A.as,A.k5,A.Z,A.ah,A.eP,A.lP,A.iN,A.br,A.iE,A.iM,A.ma,A.ix,A.b3,A.iA,A.dg,A.ai,A.iy,A.iK,A.lJ,A.fH,A.iH,A.fJ,A.hc,A.dn,A.iO,A.cG,A.lQ,A.hV,A.fk,A.lR,A.bx,A.cj,A.at,A.iL,A.fl,A.hg,A.ke,A.jD,A.hw,A.lI,A.jj,A.bd,A.m2,A.m8,A.jP,A.lH,A.cR,A.f2,A.j7,A.j8,A.bJ,A.X,A.aO,A.iD,A.hf,A.aC,A.a8,A.bD,A.je,A.b4,A.ji,A.jl,A.N,A.hh,A.bK,A.hi,A.jr,A.dt,A.hj,A.eu,A.fO,A.du,A.eA,A.cb,A.hr,A.hs,A.h9,A.cc,A.jZ,A.k_,A.jT,A.ch,A.hM,A.e5,A.iI,A.hN,A.k0,A.hO,A.m1,A.kn,A.fe,A.i1,A.iG,A.bE,A.dS,A.kv,A.db,A.i6,A.i7,A.ia,A.ie,A.dV,A.dT,A.dU,A.fh,A.a9,A.fn,A.aZ,A.kY,A.fo,A.mj,A.il,A.k9,A.l5,A.fr,A.l7,A.le,A.lq,A.ls,A.fq,A.lr,A.l8,A.bZ,A.fw,A.iw,A.fx,A.fy,A.fs,A.lg,A.lh,A.lm,A.lo,A.m4,A.lk,A.is,A.it,A.lj,A.ft,A.ln,A.m5,A.iF,A.fu,A.li,A.c3,A.iv,A.lt,A.c0,A.fz,A.hn,A.cM,A.eB,A.eC,A.ho,A.c1,A.bM,A.b8,A.hY,A.kh,A.j4,A.mi,A.m7,A.m9,A.hu,A.ab,A.ig,A.hW,A.ba,A.k7,A.eR,A.hS,A.kb,A.lF,A.kc])
q(J.hy,[J.hL,J.eM,J.eO,J.dH,J.dI,J.dG,J.cT])
q(J.eO,[J.ci,J.q,A.cY,A.eY])
q(J.ci,[J.hZ,J.dd,J.bS])
r(J.hJ,A.fj)
r(J.jS,J.q)
q(J.dG,[J.dF,J.eN])
q(A.Y,[A.dJ,A.bF,A.hP,A.ip,A.ih,A.iC,A.h2,A.bi,A.fp,A.io,A.dX,A.ha])
r(A.e_,A.J)
r(A.ag,A.e_)
q(A.f,[A.C,A.bT,A.fB,A.c2,A.fI,A.cu,A.cv,A.cw,A.cx,A.cy,A.cz,A.cB,A.cC,A.cD,A.cE,A.cF,A.b5,A.eq,A.a3,A.aq,A.d_,A.d0,A.d1,A.d2,A.d3,A.d4,A.d5,A.d6,A.d7,A.d8,A.d9,A.da,A.F])
q(A.C,[A.aD,A.cI,A.cW,A.eQ,A.cV,A.fG])
q(A.aD,[A.fm,A.aW])
r(A.cH,A.bT)
r(A.e6,A.co)
r(A.bt,A.e6)
q(A.dp,[A.dq,A.aU])
q(A.cm,[A.er,A.fP])
r(A.ez,A.er)
q(A.az,[A.hx,A.h7,A.h8,A.ik,A.mL,A.mN,A.lM,A.lL,A.ml,A.m_,A.mP,A.mT,A.mU,A.mD,A.mG,A.mH,A.j9,A.js,A.ko,A.l_,A.kX,A.mz,A.mu,A.mv,A.lB,A.lC,A.lD,A.lE,A.mS,A.jO,A.jN,A.mA,A.mK,A.mX,A.k8,A.mW])
r(A.dD,A.hx)
r(A.f1,A.bF)
q(A.ik,[A.ii,A.dm])
q(A.as,[A.bm,A.fF])
r(A.cU,A.bm)
q(A.h8,[A.mM,A.mm,A.mw,A.m0,A.k6,A.ka,A.jJ,A.jK,A.jL,A.kI,A.kJ,A.l1,A.l0,A.mx,A.mQ])
q(A.eY,[A.hT,A.ak])
q(A.ak,[A.fK,A.fM])
r(A.fL,A.fK)
r(A.ck,A.fL)
r(A.fN,A.fM)
r(A.aX,A.fN)
q(A.ck,[A.eT,A.eU])
q(A.aX,[A.eV,A.eW,A.eX,A.eZ,A.f_,A.f0,A.cZ])
r(A.e8,A.iC)
q(A.h7,[A.lN,A.lO,A.mb,A.lS,A.lW,A.lV,A.lU,A.lT,A.lZ,A.lY,A.lX,A.lK,A.ms,A.mg,A.mf,A.jc,A.ja,A.jb,A.jq,A.jo,A.jp,A.jt,A.jA,A.jy,A.jz,A.jC,A.jH,A.jG,A.jF,A.jX,A.km,A.kk,A.kl,A.kp,A.kt,A.ku,A.ks,A.kr,A.ky,A.kz,A.kx,A.kG,A.kE,A.kF,A.kQ,A.kR,A.kP,A.kZ,A.kU,A.kV,A.ll,A.mr,A.ly,A.lw,A.lx,A.lv])
r(A.fE,A.iA)
r(A.e4,A.fF)
r(A.di,A.fP)
q(A.hc,[A.md,A.mc,A.ir])
r(A.he,A.dn)
q(A.he,[A.hQ,A.iq])
r(A.k3,A.md)
r(A.k2,A.mc)
q(A.bi,[A.bV,A.hv])
q(A.lQ,[A.eH,A.e7,A.e2,A.eo,A.jg,A.av,A.ey,A.h4,A.ap,A.aN,A.dr,A.ao,A.cK,A.cJ,A.bk,A.dw,A.bC,A.jU,A.dP,A.fd,A.cl,A.i0,A.bU,A.bp,A.fi,A.aF,A.dc,A.ae,A.bc,A.de,A.e1,A.hp,A.hm,A.eL,A.jv,A.kK,A.hR,A.fA])
r(A.mk,A.lI)
r(A.em,A.bx)
r(A.j5,A.em)
q(A.cR,[A.cQ,A.dC])
q(A.f2,[A.iB,A.hX])
q(A.b5,[A.ep,A.cA])
r(A.hb,A.eq)
r(A.b6,A.aO)
q(A.a8,[A.bl,A.cO,A.bP,A.b7,A.by,A.bz,A.bO,A.bN,A.bA,A.ce,A.cd,A.cf,A.cP])
q(A.ji,[A.h5,A.jn,A.hk,A.jx,A.jE,A.jW,A.kj,A.kq,A.kw,A.kD,A.kO,A.kT,A.lu])
r(A.jk,A.h5)
q(A.jl,[A.jd,A.lG,A.ju,A.jB,A.jY,A.i_,A.kH,A.kS,A.kW,A.lz])
q(A.lG,[A.jh,A.jI])
r(A.hz,A.bK)
q(A.hz,[A.eI,A.hB,A.hC,A.hD,A.eJ])
r(A.hA,A.eu)
q(A.N,[A.hl,A.i2])
r(A.hE,A.eA)
r(A.hq,A.b4)
q(A.cc,[A.cN,A.dv])
r(A.hF,A.fe)
r(A.hG,A.i1)
q(A.bE,[A.i4,A.i5,A.i8,A.i9,A.ic,A.id])
q(A.dS,[A.fg,A.ib])
q(A.ie,[A.b9,A.T])
r(A.hH,A.fs)
r(A.hI,A.fz)
r(A.eK,A.c1)
q(A.aq,[A.dx,A.cg,A.eD,A.eE,A.eF,A.eG,A.dy,A.bQ,A.dz,A.dA,A.dB,A.bB])
q(A.b8,[A.f3,A.f4,A.f5,A.f6,A.f7,A.f8,A.f9,A.dO,A.aY])
r(A.iJ,A.dC)
r(A.hU,A.ig)
s(A.e_,A.bY)
s(A.fK,A.J)
s(A.fL,A.aB)
s(A.fM,A.J)
s(A.fN,A.aB)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{h:"int",A:"double",l:"num",a0:"String",al:"bool",at:"Null",r:"List",M:"Object",bn:"Map",a5:"JSObject"},mangledNames:{},types:["~(ab)","a3?()","h(h,bG,h)","~()","h([h])","N?()","~(ch,cS,h)","l(x)","A(A)","~(@)","~(h,h,h,h,h,b_)","al(a3)","~(~())","ex()","@()","~(a0,aC)","at(@)","~(h,h,h)","at()","h()","M?(M?)","~(h,al)","h(h)","a3()","@(@,a0)","cb?()","b4?()","~(h)","@(@)","~(h,@)","b9(h,h)","T(h,h)","h(h,aZ)","aZ?(a0)","h(h,aZ?)","al(t)","~(l,l,l,l)","al(h)","@(a0)","at(~())","h(h,h)","c1?()","0^(0^,0^)<l>","at(@,bb)","A(h)","l(l,l,l,l)","l(l,l,l,l,l)","bG(h)","a3(a3,a3)","bb?(bb?)","at(a5)","h(@,@)","at(M,bb)","A(bJ)","~(@,@)","~(M?,M?)","~(h,a8)","ab()","~(b_)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.bt&&a.b(c.a)&&b.b(c.b)}}
A.uV(v.typeUniverse,JSON.parse('{"bS":"ci","hZ":"ci","dd":"ci","yb":"cY","hL":{"al":[],"U":[]},"eM":{"U":[]},"eO":{"a5":[]},"ci":{"a5":[]},"q":{"r":["1"],"C":["1"],"a5":[],"f":["1"],"ar":["1"]},"hJ":{"fj":[]},"jS":{"q":["1"],"r":["1"],"C":["1"],"a5":[],"f":["1"],"ar":["1"]},"en":{"B":["1"]},"dG":{"A":[],"l":[],"bj":["l"]},"dF":{"A":[],"h":[],"l":[],"bj":["l"],"U":[]},"eN":{"A":[],"l":[],"bj":["l"],"U":[]},"cT":{"a0":[],"bj":["a0"],"pc":[],"ar":["@"],"U":[]},"dJ":{"Y":[]},"ag":{"J":["h"],"bY":["h"],"r":["h"],"C":["h"],"f":["h"],"J.E":"h","bY.E":"h"},"C":{"f":["1"]},"aD":{"C":["1"],"f":["1"]},"fm":{"aD":["1"],"C":["1"],"f":["1"],"f.E":"1","aD.E":"1"},"cX":{"B":["1"]},"bT":{"f":["2"],"f.E":"2"},"cH":{"bT":["1","2"],"C":["2"],"f":["2"],"f.E":"2"},"eS":{"B":["2"]},"aW":{"aD":["2"],"C":["2"],"f":["2"],"f.E":"2","aD.E":"2"},"fB":{"f":["1"],"f.E":"1"},"fC":{"B":["1"]},"cI":{"C":["1"],"f":["1"],"f.E":"1"},"es":{"B":["1"]},"c2":{"f":["1"],"f.E":"1"},"fD":{"B":["1"]},"e_":{"J":["1"],"bY":["1"],"r":["1"],"C":["1"],"f":["1"]},"bt":{"e6":[],"co":[]},"dp":{"bn":["1","2"]},"dq":{"dp":["1","2"],"bn":["1","2"]},"fI":{"f":["1"],"f.E":"1"},"dh":{"B":["1"]},"aU":{"dp":["1","2"],"bn":["1","2"]},"er":{"cm":["1"],"C":["1"],"f":["1"]},"ez":{"er":["1"],"cm":["1"],"C":["1"],"f":["1"]},"hx":{"az":[],"bL":[]},"dD":{"az":[],"bL":[]},"f1":{"bF":[],"Y":[]},"hP":{"Y":[]},"ip":{"Y":[]},"fQ":{"bb":[]},"az":{"bL":[]},"h7":{"az":[],"bL":[]},"h8":{"az":[],"bL":[]},"ik":{"az":[],"bL":[]},"ii":{"az":[],"bL":[]},"dm":{"az":[],"bL":[]},"ih":{"Y":[]},"bm":{"as":["1","2"],"k4":["1","2"],"bn":["1","2"],"as.K":"1","as.V":"2"},"cW":{"C":["1"],"f":["1"],"f.E":"1"},"Z":{"B":["1"]},"eQ":{"C":["1"],"f":["1"],"f.E":"1"},"ah":{"B":["1"]},"cV":{"C":["cj<1,2>"],"f":["cj<1,2>"],"f.E":"cj<1,2>"},"eP":{"B":["cj<1,2>"]},"cU":{"bm":["1","2"],"as":["1","2"],"k4":["1","2"],"bn":["1","2"],"as.K":"1","as.V":"2"},"e6":{"co":[]},"cY":{"a5":[],"h6":[],"U":[]},"eY":{"a5":[]},"iN":{"h6":[]},"hT":{"n6":[],"a5":[],"U":[]},"ak":{"aV":["1"],"a5":[],"ar":["1"]},"ck":{"J":["A"],"ak":["A"],"r":["A"],"aV":["A"],"C":["A"],"a5":[],"ar":["A"],"f":["A"],"aB":["A"]},"aX":{"J":["h"],"ak":["h"],"r":["h"],"aV":["h"],"C":["h"],"a5":[],"ar":["h"],"f":["h"],"aB":["h"]},"eT":{"ck":[],"jw":[],"J":["A"],"ak":["A"],"r":["A"],"aV":["A"],"C":["A"],"a5":[],"ar":["A"],"f":["A"],"aB":["A"],"U":[],"J.E":"A"},"eU":{"ck":[],"ex":[],"J":["A"],"ak":["A"],"r":["A"],"aV":["A"],"C":["A"],"a5":[],"ar":["A"],"f":["A"],"aB":["A"],"U":[],"J.E":"A"},"eV":{"aX":[],"cS":[],"J":["h"],"ak":["h"],"r":["h"],"aV":["h"],"C":["h"],"a5":[],"ar":["h"],"f":["h"],"aB":["h"],"U":[],"J.E":"h"},"eW":{"aX":[],"jQ":[],"J":["h"],"ak":["h"],"r":["h"],"aV":["h"],"C":["h"],"a5":[],"ar":["h"],"f":["h"],"aB":["h"],"U":[],"J.E":"h"},"eX":{"aX":[],"jR":[],"J":["h"],"ak":["h"],"r":["h"],"aV":["h"],"C":["h"],"a5":[],"ar":["h"],"f":["h"],"aB":["h"],"U":[],"J.E":"h"},"eZ":{"aX":[],"im":[],"J":["h"],"ak":["h"],"r":["h"],"aV":["h"],"C":["h"],"a5":[],"ar":["h"],"f":["h"],"aB":["h"],"U":[],"J.E":"h"},"f_":{"aX":[],"bG":[],"J":["h"],"ak":["h"],"r":["h"],"aV":["h"],"C":["h"],"a5":[],"ar":["h"],"f":["h"],"aB":["h"],"U":[],"J.E":"h"},"f0":{"aX":[],"l4":[],"J":["h"],"ak":["h"],"r":["h"],"aV":["h"],"C":["h"],"a5":[],"ar":["h"],"f":["h"],"aB":["h"],"U":[],"J.E":"h"},"cZ":{"aX":[],"b_":[],"J":["h"],"ak":["h"],"r":["h"],"aV":["h"],"C":["h"],"a5":[],"ar":["h"],"f":["h"],"aB":["h"],"U":[],"J.E":"h"},"iC":{"Y":[]},"e8":{"bF":[],"Y":[]},"b3":{"Y":[]},"fE":{"iA":["1"]},"ai":{"cL":["1"]},"fF":{"as":["1","2"],"bn":["1","2"]},"e4":{"fF":["1","2"],"as":["1","2"],"bn":["1","2"],"as.K":"1","as.V":"2"},"fG":{"C":["1"],"f":["1"],"f.E":"1"},"fH":{"B":["1"]},"di":{"cm":["1"],"C":["1"],"f":["1"]},"fJ":{"B":["1"]},"J":{"r":["1"],"C":["1"],"f":["1"]},"as":{"bn":["1","2"]},"cm":{"C":["1"],"f":["1"]},"fP":{"cm":["1"],"C":["1"],"f":["1"]},"he":{"dn":["a0","r<h>"]},"hQ":{"dn":["a0","r<h>"]},"iq":{"dn":["a0","r<h>"]},"cG":{"bj":["cG"]},"A":{"l":[],"bj":["l"]},"h":{"l":[],"bj":["l"]},"r":{"C":["1"],"f":["1"]},"l":{"bj":["l"]},"a0":{"bj":["a0"],"pc":[]},"h2":{"Y":[]},"bF":{"Y":[]},"bi":{"Y":[]},"bV":{"Y":[]},"hv":{"bV":[],"Y":[]},"fp":{"Y":[]},"io":{"Y":[]},"dX":{"Y":[]},"ha":{"Y":[]},"hV":{"Y":[]},"fk":{"Y":[]},"iL":{"bb":[]},"hw":{"rj":[]},"cQ":{"cR":[]},"iB":{"f2":[]},"dC":{"cR":[]},"hX":{"f2":[]},"X":{"B":["l"]},"cu":{"x":[],"f":["l"],"f.E":"l"},"cv":{"x":[],"f":["l"],"f.E":"l"},"cw":{"x":[],"f":["l"],"f.E":"l"},"cx":{"x":[],"f":["l"],"f.E":"l"},"cy":{"x":[],"f":["l"],"f.E":"l"},"cz":{"x":[],"f":["l"],"f.E":"l"},"cB":{"x":[],"f":["l"],"f.E":"l"},"cC":{"x":[],"f":["l"],"f.E":"l"},"cD":{"x":[],"f":["l"],"f.E":"l"},"cE":{"x":[],"f":["l"],"f.E":"l"},"cF":{"x":[],"f":["l"],"f.E":"l"},"b5":{"x":[],"f":["l"],"f.E":"l"},"ep":{"x":[],"f":["l"],"f.E":"l"},"cA":{"x":[],"f":["l"],"f.E":"l"},"eq":{"x":[],"f":["l"],"f.E":"l"},"hb":{"x":[],"f":["l"],"f.E":"l"},"b6":{"aO":[]},"bl":{"a8":[]},"cO":{"a8":[]},"bP":{"a8":[]},"b7":{"a8":[]},"by":{"a8":[]},"bz":{"a8":[]},"bO":{"a8":[]},"bN":{"a8":[]},"bA":{"a8":[]},"ce":{"a8":[]},"cd":{"a8":[]},"cf":{"a8":[]},"cP":{"a8":[]},"b4":{"N":[]},"eI":{"bK":[]},"hz":{"bK":[]},"hj":{"N":[]},"hA":{"eu":[]},"hB":{"bK":[]},"hC":{"bK":[]},"hD":{"bK":[]},"eJ":{"bK":[]},"hl":{"N":[]},"hE":{"eA":[]},"cb":{"N":[]},"hr":{"N":[]},"hq":{"b4":[],"N":[]},"cN":{"cc":[]},"dv":{"cc":[]},"hF":{"fe":[]},"i1":{"N":[]},"hG":{"N":[]},"i2":{"N":[]},"i4":{"bE":[]},"i5":{"bE":[]},"i8":{"bE":[]},"i9":{"bE":[]},"ic":{"bE":[]},"id":{"bE":[]},"fg":{"dS":[]},"ib":{"dS":[]},"i6":{"N":[]},"dT":{"N":[]},"dU":{"N":[]},"fh":{"N":[]},"fn":{"N":[]},"il":{"N":[]},"hI":{"fz":[]},"c1":{"N":[]},"eK":{"c1":[],"N":[]},"a3":{"f":["t"],"f.E":"t"},"aq":{"f":["t"]},"dx":{"aq":[],"f":["t"],"f.E":"t"},"cg":{"aq":[],"f":["t"],"f.E":"t"},"eD":{"aq":[],"f":["t"],"f.E":"t"},"eE":{"aq":[],"f":["t"],"f.E":"t"},"eF":{"aq":[],"f":["t"],"f.E":"t"},"eG":{"aq":[],"f":["t"],"f.E":"t"},"dy":{"aq":[],"f":["t"],"f.E":"t"},"bQ":{"aq":[],"f":["t"],"f.E":"t"},"dz":{"aq":[],"f":["t"],"f.E":"t"},"dA":{"aq":[],"f":["t"],"f.E":"t"},"dB":{"aq":[],"f":["t"],"f.E":"t"},"bB":{"aq":[],"f":["t"],"f.E":"t"},"f3":{"b8":[]},"f4":{"b8":[]},"f5":{"b8":[]},"f6":{"b8":[]},"f7":{"b8":[]},"f8":{"b8":[]},"f9":{"b8":[]},"dO":{"b8":[]},"aY":{"b8":[]},"d_":{"t":[],"x":[],"f":["l"],"B":["t"],"f.E":"l"},"d0":{"t":[],"x":[],"f":["l"],"B":["t"],"f.E":"l"},"d1":{"t":[],"x":[],"f":["l"],"B":["t"],"f.E":"l"},"d2":{"t":[],"x":[],"f":["l"],"B":["t"],"f.E":"l"},"d3":{"t":[],"x":[],"f":["l"],"B":["t"],"f.E":"l"},"d4":{"t":[],"x":[],"f":["l"],"B":["t"],"f.E":"l"},"hY":{"B":["t"]},"d5":{"t":[],"x":[],"f":["l"],"B":["t"],"f.E":"l"},"d6":{"t":[],"x":[],"f":["l"],"B":["t"],"f.E":"l"},"d7":{"t":[],"x":[],"f":["l"],"B":["t"],"f.E":"l"},"d8":{"t":[],"x":[],"f":["l"],"B":["t"],"f.E":"l"},"d9":{"t":[],"x":[],"f":["l"],"B":["t"],"f.E":"l"},"da":{"t":[],"x":[],"f":["l"],"B":["t"],"f.E":"l"},"F":{"t":[],"x":[],"f":["l"],"B":["t"],"f.E":"l"},"iJ":{"cR":[]},"hU":{"ig":[]},"jR":{"r":["h"],"C":["h"],"f":["h"]},"b_":{"r":["h"],"C":["h"],"f":["h"]},"l4":{"r":["h"],"C":["h"],"f":["h"]},"cS":{"r":["h"],"C":["h"],"f":["h"]},"im":{"r":["h"],"C":["h"],"f":["h"]},"jQ":{"r":["h"],"C":["h"],"f":["h"]},"bG":{"r":["h"],"C":["h"],"f":["h"]},"jw":{"r":["A"],"C":["A"],"f":["A"]},"ex":{"r":["A"],"C":["A"],"f":["A"]},"x":{"f":["l"]},"t":{"x":[],"B":["t"],"f":["l"]}}'))
A.uU(v.typeUniverse,JSON.parse('{"C":1,"e_":1,"ak":1,"fP":1,"hc":2,"ie":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",b:"PVRTC requires a power-of-two sized image.",g:"[native implementations worker] Error responding: "}
var t=(function rtii(){var s=A.W
return{u:s("b3"),lo:s("h6"),fW:s("n6"),aO:s("eo"),G:s("x"),O:s("bJ"),bP:s("bj<@>"),cq:s("dq<a0,h>"),cs:s("cG"),gt:s("C<@>"),C:s("Y"),iW:s("hh"),oD:s("cK"),pk:s("jw"),kI:s("ex"),Z:s("bL"),cT:s("du"),co:s("eB"),lq:s("hn"),lJ:s("cM"),aw:s("hs"),P:s("aC"),r:s("a8"),I:s("a3"),A:s("aq"),Q:s("bQ"),nu:s("bB"),m6:s("cS"),bW:s("jQ"),jx:s("jR"),id:s("f<A>"),e7:s("f<@>"),fm:s("f<h>"),an:s("q<h9>"),a_:s("q<hi>"),kw:s("q<dt>"),lv:s("q<eu>"),lM:s("q<eA>"),nK:s("q<eB>"),g:s("q<a3>"),ns:s("q<ch>"),hc:s("q<r<r<r<h>>>>"),o:s("q<r<r<h>>>"),hg:s("q<r<b_>>"),B:s("q<r<A>>"),S:s("q<r<h>>"),U:s("q<r<l>>"),hf:s("q<M>"),bF:s("q<t>"),fi:s("q<fe>"),mS:s("q<db>"),na:s("q<bE>"),k9:s("q<ia>"),lf:s("q<ba>"),s:s("q<a0>"),fZ:s("q<fo>"),gF:s("q<bG>"),h:s("q<b_>"),by:s("q<bZ>"),l3:s("q<ft>"),cy:s("q<fu>"),ip:s("q<iv>"),iu:s("q<c0>"),J:s("q<fz>"),cF:s("q<c3>"),n0:s("q<iD>"),bm:s("q<iF>"),kv:s("q<e5>"),n:s("q<A>"),dG:s("q<@>"),t:s("q<h>"),gU:s("q<hN?>"),mD:s("q<bG?>"),a:s("q<l>"),R:s("q<~(ab)>"),iy:s("ar<@>"),v:s("eM"),m:s("a5"),dY:s("bS"),dX:s("aV<@>"),fg:s("ch"),n1:s("k4<@,@>"),ev:s("r<x>"),fh:s("r<bJ>"),aL:s("r<a3>"),mL:s("r<r<bZ>>"),eP:s("r<r<h>>"),cf:s("r<db>"),ee:s("r<ba>"),dq:s("r<fo>"),ac:s("r<fq>"),jz:s("r<bZ>"),p8:s("r<ft>"),jt:s("r<fw>"),as:s("r<fx>"),f4:s("r<fy>"),bd:s("r<A>"),gs:s("r<@>"),L:s("r<h>"),hQ:s("r<cc?>"),bi:s("r<b_?>"),a3:s("r<fO?>"),dW:s("r<h?>"),av:s("bn<@,@>"),dd:s("aW<a0,aZ?>"),dQ:s("ck"),aj:s("aX"),dO:s("ak<@>"),hD:s("cZ"),b:s("at"),K:s("M"),mK:s("t"),dS:s("db"),ok:s("i7"),dM:s("fg"),mi:s("dS"),fF:s("dT"),nv:s("dV<b9>"),n5:s("dV<T>"),j:s("b9"),V:s("T"),b0:s("bV"),i:s("ba"),lZ:s("yc"),aK:s("+()"),l:s("bb"),N:s("a0"),e8:s("aZ"),aJ:s("U"),do:s("bF"),hM:s("im"),W:s("bG"),nn:s("l4"),D:s("b_"),cx:s("dd"),e5:s("fq"),nC:s("bZ"),d:s("fu"),f_:s("fw"),h2:s("fx"),ij:s("fy"),fT:s("fB<h>"),a4:s("c2<dt>"),c:s("ai<@>"),mp:s("e4<M?,M?>"),nA:s("fO"),y:s("al"),nU:s("al(M)"),gw:s("al(h)"),Y:s("A"),z:s("@"),mY:s("@()"),e:s("@(M)"),f:s("@(M,bb)"),p:s("h"),bL:s("b4?"),_:s("N?"),kJ:s("b6?"),kS:s("dt?"),gK:s("cL<at>?"),bT:s("cb?"),er:s("cc?"),H:s("a3?"),jH:s("cS?"),mU:s("a5?"),T:s("r<h>?"),iM:s("r<cc?>?"),ja:s("r<b_?>?"),gy:s("r<h?>?"),lG:s("bn<a0,a0>?"),X:s("M?"),jv:s("a0?"),c3:s("aZ?"),dw:s("aZ?(a0)"),k:s("b_?"),nX:s("fr?"),nk:s("iw?"),f7:s("c1?"),F:s("dg<@,@>?"),nF:s("iH?"),fU:s("al?"),jX:s("A?"),w:s("h?"),jh:s("l?"),bZ:s("~(h)?"),ec:s("~(h,al)?"),q:s("l"),x:s("~"),M:s("~()"),E:s("~(ch,cS,h)"),kX:s("~(h,al)"),lD:s("~(h,@)"),jO:s("~(l,l,l,l)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.dP=J.hy.prototype
B.c=J.q.prototype
B.a=J.dF.prototype
B.b=J.dG.prototype
B.p=J.cT.prototype
B.dR=J.bS.prototype
B.dS=J.eO.prototype
B.a2=A.eT.prototype
B.r=A.eU.prototype
B.ab=A.eV.prototype
B.u=A.eW.prototype
B.aC=A.eX.prototype
B.E=A.eZ.prototype
B.o=A.f_.prototype
B.d=A.cZ.prototype
B.cv=J.hZ.prototype
B.b5=J.dd.prototype
B.ae=new A.h4(0,"direct")
B.aI=new A.h4(1,"alpha")
B.aJ=new A.ao(0,"none")
B.aK=new A.ao(1,"rle8")
B.aL=new A.ao(2,"rle4")
B.af=new A.ao(3,"bitfields")
B.aM=new A.ao(6,"alphaBitfields")
B.S=new A.eo(0,"littleEndian")
B.a5=new A.eo(1,"bigEndian")
B.d7=new A.dD(A.x7(),A.W("dD<A>"))
B.d8=new A.es(A.W("es<0&>"))
B.b8=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.d9=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.de=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.da=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.dd=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.dc=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.db=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.b9=function(hooks) { return hooks; }

B.ba=new A.hQ()
B.bb=new A.k3()
B.df=new A.hV()
B.F=new A.kL()
B.dg=new A.iq()
B.bc=new A.lH()
B.a6=new A.lJ()
B.ag=new A.iG()
B.dh=new A.iI()
B.ah=new A.iL()
B.bd=new A.jg(4,"luminance")
B.di=new A.hb(4294967295)
B.be=new A.aN(0,"none")
B.aN=new A.aN(1,"floydSteinberg")
B.dq=new A.aN(8,"bayer4x4")
B.ds=new A.dr(0,"raster")
B.dt=new A.dr(1,"serpentine")
B.du=new A.dr(2,"zigzag")
B.dv=new A.dr(3,"hilbert")
B.dw=new A.cJ(0,"red")
B.dx=new A.cJ(1,"green")
B.dy=new A.cJ(2,"blue")
B.dz=new A.cJ(3,"alpha")
B.dA=new A.cJ(4,"other")
B.bf=new A.cK(1,"half")
B.bg=new A.cK(2,"float")
B.bh=new A.bk(0,"none")
B.dJ=new A.jv(2,"both")
B.dK=new A.bx("Invalid Huffman code length",null,null)
B.dL=new A.bx("Incomplete Huffman table",null,null)
B.dM=new A.bx("Oversubscribed Huffman table",null,null)
B.H=new A.ey(0,"uint")
B.a7=new A.ey(1,"int")
B.a8=new A.ey(2,"float")
B.A=new A.av(0,"uint1")
B.B=new A.av(1,"uint2")
B.I=new A.av(10,"float32")
B.P=new A.av(11,"float64")
B.w=new A.av(2,"uint4")
B.e=new A.av(3,"uint8")
B.m=new A.av(4,"uint16")
B.Q=new A.av(5,"uint32")
B.T=new A.av(6,"int8")
B.U=new A.av(7,"int16")
B.V=new A.av(8,"int32")
B.G=new A.av(9,"float16")
B.bi=new A.hm(1,"page")
B.j=new A.hm(2,"sequence")
B.R=new A.hp(0,"none")
B.aO=new A.hp(1,"deflate")
B.bj=new A.dw(2,"cur")
B.f=new A.ap(0,"none")
B.bk=new A.ap(1,"byte")
B.bl=new A.ap(10,"sRational")
B.bm=new A.ap(11,"single")
B.bn=new A.ap(12,"double")
B.bo=new A.ap(13,"ifd")
B.l=new A.ap(2,"ascii")
B.k=new A.ap(3,"short")
B.q=new A.ap(4,"long")
B.v=new A.ap(5,"rational")
B.bp=new A.ap(6,"sByte")
B.J=new A.ap(7,"undefined")
B.bq=new A.ap(8,"sShort")
B.br=new A.ap(9,"sLong")
B.ai=new A.eH(0,"gzip")
B.W=new A.eH(1,"zlib")
B.bs=new A.eH(2,"raw")
B.C=new A.eL(0,"nearest")
B.bt=new A.eL(1,"linear")
B.dQ=new A.eL(3,"average")
B.mB=new A.jU(0,"yuv444")
B.aP=new A.bC(0,"grayscale")
B.aQ=new A.bC(1,"grayscaleAlpha")
B.aj=new A.bC(2,"rgb")
B.ak=new A.bC(3,"yCbCr")
B.bu=new A.bC(4,"rgba")
B.aR=new A.bC(5,"cmyk")
B.dT=new A.bC(6,"adobeCmyk")
B.bv=new A.bC(7,"adobeYcck")
B.dU=new A.k2(!1)
B.dV=new A.hR(1,"error")
B.dW=new A.hR(3,"info")
B.K=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15],t.t)
B.dY=s([0,0,0,0],t.t)
B.al=s([0,2,8],t.t)
B.dZ=s([0,4,2,1],t.t)
B.e_=s([0,8,10],t.t)
B.dN=new A.dw(0,"invalid")
B.dO=new A.dw(1,"ico")
B.e1=s([B.dN,B.dO,B.bj],A.W("q<dw>"))
B.eb=s([16711680,65280,255,4278190080],t.t)
B.eg=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],t.t)
B.bx=s([252,243,207,63],t.t)
B.lC=new A.dP(0,"none")
B.cy=new A.dP(1,"background")
B.cz=new A.dP(2,"previous")
B.by=s([B.lC,B.cy,B.cz],A.W("q<dP>"))
B.am=s([292,260,226,226],t.t)
B.bz=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.em=s([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],t.t)
B.bB=s([2,3,7],t.t)
B.an=s([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],t.t)
B.ep=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],t.t)
B.es=s([3840,240,15,61440],t.t)
B.ey=s([3,3,11],t.t)
B.eM=s([4,5,6],t.t)
B.bD=s([0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7],t.t)
B.aZ=s([128,128,128,128,128,128,128,128,128,128,128],t.t)
B.bG=s([B.aZ,B.aZ,B.aZ],t.S)
B.fn=s([253,136,254,255,228,219,128,128,128,128,128],t.t)
B.hw=s([189,129,242,255,227,213,255,219,128,128,128],t.t)
B.hB=s([106,126,227,252,214,209,255,255,128,128,128],t.t)
B.jg=s([B.fn,B.hw,B.hB],t.S)
B.jo=s([1,98,248,255,236,226,255,255,128,128,128],t.t)
B.eE=s([181,133,238,254,221,234,255,154,128,128,128],t.t)
B.eC=s([78,134,202,247,198,180,255,219,128,128,128],t.t)
B.jR=s([B.jo,B.eE,B.eC],t.S)
B.fi=s([1,185,249,255,243,255,128,128,128,128,128],t.t)
B.jl=s([184,150,247,255,236,224,128,128,128,128,128],t.t)
B.kM=s([77,110,216,255,236,230,128,128,128,128,128],t.t)
B.iJ=s([B.fi,B.jl,B.kM],t.S)
B.iS=s([1,101,251,255,241,255,128,128,128,128,128],t.t)
B.fl=s([170,139,241,252,236,209,255,255,128,128,128],t.t)
B.j_=s([37,116,196,243,228,255,255,255,128,128,128],t.t)
B.f4=s([B.iS,B.fl,B.j_],t.S)
B.hS=s([1,204,254,255,245,255,128,128,128,128,128],t.t)
B.l4=s([207,160,250,255,238,128,128,128,128,128,128],t.t)
B.l3=s([102,103,231,255,211,171,128,128,128,128,128],t.t)
B.fQ=s([B.hS,B.l4,B.l3],t.S)
B.eW=s([1,152,252,255,240,255,128,128,128,128,128],t.t)
B.lc=s([177,135,243,255,234,225,128,128,128,128,128],t.t)
B.iE=s([80,129,211,255,194,224,128,128,128,128,128],t.t)
B.jf=s([B.eW,B.lc,B.iE],t.S)
B.bL=s([1,1,255,128,128,128,128,128,128,128,128],t.t)
B.jH=s([246,1,255,128,128,128,128,128,128,128,128],t.t)
B.ij=s([255,128,128,128,128,128,128,128,128,128,128],t.t)
B.ln=s([B.bL,B.jH,B.ij],t.S)
B.fI=s([B.bG,B.jg,B.jR,B.iJ,B.f4,B.fQ,B.jf,B.ln],t.o)
B.kO=s([198,35,237,223,193,187,162,160,145,155,62],t.t)
B.fm=s([131,45,198,221,172,176,220,157,252,221,1],t.t)
B.kN=s([68,47,146,208,149,167,221,162,255,223,128],t.t)
B.i1=s([B.kO,B.fm,B.kN],t.S)
B.jU=s([1,149,241,255,221,224,255,255,128,128,128],t.t)
B.k9=s([184,141,234,253,222,220,255,199,128,128,128],t.t)
B.ie=s([81,99,181,242,176,190,249,202,255,255,128],t.t)
B.kz=s([B.jU,B.k9,B.ie],t.S)
B.kn=s([1,129,232,253,214,197,242,196,255,255,128],t.t)
B.l1=s([99,121,210,250,201,198,255,202,128,128,128],t.t)
B.jh=s([23,91,163,242,170,187,247,210,255,255,128],t.t)
B.ip=s([B.kn,B.l1,B.jh],t.S)
B.h7=s([1,200,246,255,234,255,128,128,128,128,128],t.t)
B.kk=s([109,178,241,255,231,245,255,255,128,128,128],t.t)
B.el=s([44,130,201,253,205,192,255,255,128,128,128],t.t)
B.kD=s([B.h7,B.kk,B.el],t.S)
B.eP=s([1,132,239,251,219,209,255,165,128,128,128],t.t)
B.e2=s([94,136,225,251,218,190,255,255,128,128,128],t.t)
B.kp=s([22,100,174,245,186,161,255,199,128,128,128],t.t)
B.iQ=s([B.eP,B.e2,B.kp],t.S)
B.k8=s([1,182,249,255,232,235,128,128,128,128,128],t.t)
B.j9=s([124,143,241,255,227,234,128,128,128,128,128],t.t)
B.hs=s([35,77,181,251,193,211,255,205,128,128,128],t.t)
B.hD=s([B.k8,B.j9,B.hs],t.S)
B.lo=s([1,157,247,255,236,231,255,255,128,128,128],t.t)
B.fH=s([121,141,235,255,225,227,255,255,128,128,128],t.t)
B.kl=s([45,99,188,251,195,217,255,224,128,128,128],t.t)
B.f3=s([B.lo,B.fH,B.kl],t.S)
B.e3=s([1,1,251,255,213,255,128,128,128,128,128],t.t)
B.er=s([203,1,248,255,255,128,128,128,128,128,128],t.t)
B.ka=s([137,1,177,255,224,255,128,128,128,128,128],t.t)
B.eX=s([B.e3,B.er,B.ka],t.S)
B.k1=s([B.i1,B.kz,B.ip,B.kD,B.iQ,B.hD,B.f3,B.eX],t.o)
B.fV=s([253,9,248,251,207,208,255,192,128,128,128],t.t)
B.jI=s([175,13,224,243,193,185,249,198,255,255,128],t.t)
B.ll=s([73,17,171,221,161,179,236,167,255,234,128],t.t)
B.jx=s([B.fV,B.jI,B.ll],t.S)
B.jZ=s([1,95,247,253,212,183,255,255,128,128,128],t.t)
B.ix=s([239,90,244,250,211,209,255,255,128,128,128],t.t)
B.kL=s([155,77,195,248,188,195,255,255,128,128,128],t.t)
B.k7=s([B.jZ,B.ix,B.kL],t.S)
B.hU=s([1,24,239,251,218,219,255,205,128,128,128],t.t)
B.jK=s([201,51,219,255,196,186,128,128,128,128,128],t.t)
B.iw=s([69,46,190,239,201,218,255,228,128,128,128],t.t)
B.jW=s([B.hU,B.jK,B.iw],t.S)
B.hz=s([1,191,251,255,255,128,128,128,128,128,128],t.t)
B.iY=s([223,165,249,255,213,255,128,128,128,128,128],t.t)
B.jn=s([141,124,248,255,255,128,128,128,128,128,128],t.t)
B.km=s([B.hz,B.iY,B.jn],t.S)
B.i6=s([1,16,248,255,255,128,128,128,128,128,128],t.t)
B.fF=s([190,36,230,255,236,255,128,128,128,128,128],t.t)
B.fo=s([149,1,255,128,128,128,128,128,128,128,128],t.t)
B.eQ=s([B.i6,B.fF,B.fo],t.S)
B.jj=s([1,226,255,128,128,128,128,128,128,128,128],t.t)
B.jA=s([247,192,255,128,128,128,128,128,128,128,128],t.t)
B.kK=s([240,128,255,128,128,128,128,128,128,128,128],t.t)
B.eu=s([B.jj,B.jA,B.kK],t.S)
B.kC=s([1,134,252,255,255,128,128,128,128,128,128],t.t)
B.j8=s([213,62,250,255,255,128,128,128,128,128,128],t.t)
B.l9=s([55,93,255,128,128,128,128,128,128,128,128],t.t)
B.ji=s([B.kC,B.j8,B.l9],t.S)
B.fe=s([B.jx,B.k7,B.jW,B.km,B.eQ,B.eu,B.ji,B.bG],t.o)
B.ja=s([202,24,213,235,186,191,220,160,240,175,255],t.t)
B.fk=s([126,38,182,232,169,184,228,174,255,187,128],t.t)
B.eT=s([61,46,138,219,151,178,240,170,255,216,128],t.t)
B.k5=s([B.ja,B.fk,B.eT],t.S)
B.iD=s([1,112,230,250,199,191,247,159,255,255,128],t.t)
B.f2=s([166,109,228,252,211,215,255,174,128,128,128],t.t)
B.iU=s([39,77,162,232,172,180,245,178,255,255,128],t.t)
B.k3=s([B.iD,B.f2,B.iU],t.S)
B.iF=s([1,52,220,246,198,199,249,220,255,255,128],t.t)
B.fO=s([124,74,191,243,183,193,250,221,255,255,128],t.t)
B.hr=s([24,71,130,219,154,170,243,182,255,255,128],t.t)
B.k2=s([B.iF,B.fO,B.hr],t.S)
B.hp=s([1,182,225,249,219,240,255,224,128,128,128],t.t)
B.l7=s([149,150,226,252,216,205,255,171,128,128,128],t.t)
B.lt=s([28,108,170,242,183,194,254,223,255,255,128],t.t)
B.kY=s([B.hp,B.l7,B.lt],t.S)
B.lu=s([1,81,230,252,204,203,255,192,128,128,128],t.t)
B.kh=s([123,102,209,247,188,196,255,233,128,128,128],t.t)
B.kI=s([20,95,153,243,164,173,255,203,128,128,128],t.t)
B.ki=s([B.lu,B.kh,B.kI],t.S)
B.ib=s([1,222,248,255,216,213,128,128,128,128,128],t.t)
B.j7=s([168,175,246,252,235,205,255,255,128,128,128],t.t)
B.hu=s([47,116,215,255,211,212,255,255,128,128,128],t.t)
B.fA=s([B.ib,B.j7,B.hu],t.S)
B.ia=s([1,121,236,253,212,214,255,255,128,128,128],t.t)
B.iG=s([141,84,213,252,201,202,255,219,128,128,128],t.t)
B.jv=s([42,80,160,240,162,185,255,205,128,128,128],t.t)
B.hF=s([B.ia,B.iG,B.jv],t.S)
B.lg=s([244,1,255,128,128,128,128,128,128,128,128],t.t)
B.e0=s([238,1,255,128,128,128,128,128,128,128,128],t.t)
B.jC=s([B.bL,B.lg,B.e0],t.S)
B.ej=s([B.k5,B.k3,B.k2,B.kY,B.ki,B.fA,B.hF,B.jC],t.o)
B.eR=s([B.fI,B.k1,B.fe,B.ej],t.hc)
B.ao=s([511,1023,2047,4095],t.t)
B.bE=s([63,207,243,252],t.t)
B.fb=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.ap=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.fp=s([8,16],t.t)
B.fr=s([8,8,4,2],t.t)
B.ed=s([173,148,140],t.t)
B.ee=s([176,155,140,135],t.t)
B.ea=s([180,157,141,134,130],t.t)
B.eq=s([254,254,243,230,196,177,153,140,133,130,129],t.t)
B.bF=s([B.ed,B.ee,B.ea,B.eq],t.S)
B.fv=s([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],t.t)
B.bH=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.n)
B.bI=s([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],t.t)
B.fL=s([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],t.t)
B.bJ=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.aq=s([96,73,55,39,23,13,5,1,255,255,255,255,255,255,255,255,101,78,58,42,26,16,8,2,0,3,9,17,27,43,59,79,102,86,62,46,32,20,10,6,4,7,11,21,33,47,63,87,105,90,70,52,37,28,18,14,12,15,19,29,38,53,71,91,110,99,82,66,48,35,30,24,22,25,31,36,49,67,83,100,115,108,94,76,64,50,44,40,34,41,45,51,65,77,95,109,118,113,103,92,80,68,60,56,54,57,61,69,81,93,104,114,119,116,111,106,97,88,84,74,72,75,85,89,98,107,112,117],t.t)
B.n=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.bK=s([2954,2956,2958,2962,2970,2986,3018,3082,3212,3468,3980,5004],t.t)
B.bM=s([280,256,256,256,40],t.t)
B.a9=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.ar=s([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],t.t)
B.aV=s([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],t.t)
B.bN=s([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],t.t)
B.aW=s([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],t.t)
B.bO=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.hg=s([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],t.t)
B.dB=new A.cK(0,"uint")
B.bP=s([B.dB,B.bf,B.bg],A.W("q<cK>"))
B.aX=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.X=s([0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15],t.t)
B.hG=s([102,97,114,98,102,101,108,100],t.t)
B.bR=s([254,253,251,247,239,223,191,127],t.t)
B.hN=s([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],t.t)
B.aY=s([A.xD(),A.xv(),A.xK(),A.xI(),A.xF(),A.xE(),A.xG()],t.R)
B.hO=s([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],t.t)
B.a4=new A.ae(0,"whiteIsZero")
B.cQ=new A.ae(1,"blackIsZero")
B.cR=new A.ae(2,"rgb")
B.b3=new A.ae(3,"palette")
B.mc=new A.ae(4,"transparencyMask")
B.b4=new A.ae(5,"cmyk")
B.cS=new A.ae(6,"yCbCr")
B.md=new A.ae(7,"reserved7")
B.me=new A.ae(8,"cieLab")
B.mf=new A.ae(9,"iccLab")
B.m6=new A.ae(10,"ituLab")
B.m7=new A.ae(11,"logL")
B.m8=new A.ae(12,"logLuv")
B.m9=new A.ae(13,"colorFilterArray")
B.ma=new A.ae(14,"linearRaw")
B.mb=new A.ae(15,"depth")
B.b2=new A.ae(16,"unknown")
B.bT=s([B.a4,B.cQ,B.cR,B.b3,B.mc,B.b4,B.cS,B.md,B.me,B.mf,B.m6,B.m7,B.m8,B.m9,B.ma,B.mb,B.b2],A.W("q<ae>"))
B.bV=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.x=s([0,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,30,30,30,30,30,30,30,30,31,31,31,31,31,31,31,31,31],t.t)
B.cw=new A.fd(0,"source")
B.cx=new A.fd(1,"over")
B.bW=s([B.cw,B.cx],A.W("q<fd>"))
B.m0=new A.dc(0,"invalid")
B.b1=new A.dc(1,"uint")
B.i=new A.dc(2,"int")
B.a3=new A.dc(3,"float")
B.bX=s([B.m0,B.b1,B.i,B.a3],A.W("q<dc>"))
B.as=s([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],t.t)
B.at=s([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],t.t)
B.bY=s([B.f,B.bk,B.l,B.k,B.q,B.v,B.bp,B.J,B.bq,B.br,B.bl,B.bm,B.bn,B.bo],A.W("q<ap>"))
B.il=s(["TileWidth","TileLength","TileOffsets","TileByteCounts","SubfileType","OldSubfileType","PageNumber","ExtraSamples","ColorMap","Predictor","FillOrder","T4Options","T6Options","YCbCrCoefficients","YCbCrSubSampling","YCbCrPositioning","JPEGProc","JPEGInterchangeFormat","JPEGInterchangeFormatLength",330,347],t.hf)
B.bZ=s([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],t.t)
B.dC=new A.bk(1,"rle")
B.dD=new A.bk(2,"zips")
B.dE=new A.bk(3,"zip")
B.dF=new A.bk(4,"piz")
B.dG=new A.bk(5,"pxr24")
B.dH=new A.bk(6,"b44")
B.dI=new A.bk(7,"b44a")
B.c_=s([B.bh,B.dC,B.dD,B.dE,B.dF,B.dG,B.dH,B.dI],A.W("q<bk>"))
B.jr=s([231,120,48,89,115,113,120,152,112],t.t)
B.ek=s([152,179,64,126,170,118,46,70,95],t.t)
B.iv=s([175,69,143,80,85,82,72,155,103],t.t)
B.eH=s([56,58,10,171,218,189,17,13,152],t.t)
B.iT=s([114,26,17,163,44,195,21,10,173],t.t)
B.j6=s([121,24,80,195,26,62,44,64,85],t.t)
B.iP=s([144,71,10,38,171,213,144,34,26],t.t)
B.kr=s([170,46,55,19,136,160,33,206,71],t.t)
B.h8=s([63,20,8,114,114,208,12,9,226],t.t)
B.hT=s([81,40,11,96,182,84,29,16,36],t.t)
B.e4=s([B.jr,B.ek,B.iv,B.eH,B.iT,B.j6,B.iP,B.kr,B.h8,B.hT],t.S)
B.fE=s([134,183,89,137,98,101,106,165,148],t.t)
B.kc=s([72,187,100,130,157,111,32,75,80],t.t)
B.jd=s([66,102,167,99,74,62,40,234,128],t.t)
B.et=s([41,53,9,178,241,141,26,8,107],t.t)
B.hM=s([74,43,26,146,73,166,49,23,157],t.t)
B.hj=s([65,38,105,160,51,52,31,115,128],t.t)
B.hm=s([104,79,12,27,217,255,87,17,7],t.t)
B.it=s([87,68,71,44,114,51,15,186,23],t.t)
B.k4=s([47,41,14,110,182,183,21,17,194],t.t)
B.jG=s([66,45,25,102,197,189,23,18,22],t.t)
B.kJ=s([B.fE,B.kc,B.jd,B.et,B.hM,B.hj,B.hm,B.it,B.k4,B.jG],t.S)
B.jq=s([88,88,147,150,42,46,45,196,205],t.t)
B.iV=s([43,97,183,117,85,38,35,179,61],t.t)
B.ht=s([39,53,200,87,26,21,43,232,171],t.t)
B.ii=s([56,34,51,104,114,102,29,93,77],t.t)
B.iK=s([39,28,85,171,58,165,90,98,64],t.t)
B.hd=s([34,22,116,206,23,34,43,166,73],t.t)
B.e5=s([107,54,32,26,51,1,81,43,31],t.t)
B.ku=s([68,25,106,22,64,171,36,225,114],t.t)
B.fD=s([34,19,21,102,132,188,16,76,124],t.t)
B.kT=s([62,18,78,95,85,57,50,48,51],t.t)
B.fS=s([B.jq,B.iV,B.ht,B.ii,B.iK,B.hd,B.e5,B.ku,B.fD,B.kT],t.S)
B.iH=s([193,101,35,159,215,111,89,46,111],t.t)
B.fd=s([60,148,31,172,219,228,21,18,111],t.t)
B.eN=s([112,113,77,85,179,255,38,120,114],t.t)
B.kP=s([40,42,1,196,245,209,10,25,109],t.t)
B.i8=s([88,43,29,140,166,213,37,43,154],t.t)
B.hf=s([61,63,30,155,67,45,68,1,209],t.t)
B.hA=s([100,80,8,43,154,1,51,26,71],t.t)
B.ew=s([142,78,78,16,255,128,34,197,171],t.t)
B.iC=s([41,40,5,102,211,183,4,1,221],t.t)
B.h_=s([51,50,17,168,209,192,23,25,82],t.t)
B.fR=s([B.iH,B.fd,B.eN,B.kP,B.i8,B.hf,B.hA,B.ew,B.iC,B.h_],t.S)
B.hq=s([138,31,36,171,27,166,38,44,229],t.t)
B.fP=s([67,87,58,169,82,115,26,59,179],t.t)
B.jQ=s([63,59,90,180,59,166,93,73,154],t.t)
B.kF=s([40,40,21,116,143,209,34,39,175],t.t)
B.eB=s([47,15,16,183,34,223,49,45,183],t.t)
B.fj=s([46,17,33,183,6,98,15,32,183],t.t)
B.lw=s([57,46,22,24,128,1,54,17,37],t.t)
B.hC=s([65,32,73,115,28,128,23,128,205],t.t)
B.jc=s([40,3,9,115,51,192,18,6,223],t.t)
B.hJ=s([87,37,9,115,59,77,64,21,47],t.t)
B.iB=s([B.hq,B.fP,B.jQ,B.kF,B.eB,B.fj,B.lw,B.hC,B.jc,B.hJ],t.S)
B.lf=s([104,55,44,218,9,54,53,130,226],t.t)
B.f1=s([64,90,70,205,40,41,23,26,57],t.t)
B.jP=s([54,57,112,184,5,41,38,166,213],t.t)
B.he=s([30,34,26,133,152,116,10,32,134],t.t)
B.jy=s([39,19,53,221,26,114,32,73,255],t.t)
B.fY=s([31,9,65,234,2,15,1,118,73],t.t)
B.iA=s([75,32,12,51,192,255,160,43,51],t.t)
B.hh=s([88,31,35,67,102,85,55,186,85],t.t)
B.hY=s([56,21,23,111,59,205,45,37,192],t.t)
B.hZ=s([55,38,70,124,73,102,1,34,98],t.t)
B.lj=s([B.lf,B.f1,B.jP,B.he,B.jy,B.fY,B.iA,B.hh,B.hY,B.hZ],t.S)
B.hX=s([125,98,42,88,104,85,117,175,82],t.t)
B.hl=s([95,84,53,89,128,100,113,101,45],t.t)
B.j0=s([75,79,123,47,51,128,81,171,1],t.t)
B.eZ=s([57,17,5,71,102,57,53,41,49],t.t)
B.jJ=s([38,33,13,121,57,73,26,1,85],t.t)
B.l6=s([41,10,67,138,77,110,90,47,114],t.t)
B.iy=s([115,21,2,10,102,255,166,23,6],t.t)
B.fG=s([101,29,16,10,85,128,101,196,26],t.t)
B.hy=s([57,18,10,102,102,213,34,20,43],t.t)
B.i7=s([117,20,15,36,163,128,68,1,26],t.t)
B.is=s([B.hX,B.hl,B.j0,B.eZ,B.jJ,B.l6,B.iy,B.fG,B.hy,B.i7],t.S)
B.hH=s([102,61,71,37,34,53,31,243,192],t.t)
B.l2=s([69,60,71,38,73,119,28,222,37],t.t)
B.hK=s([68,45,128,34,1,47,11,245,171],t.t)
B.e9=s([62,17,19,70,146,85,55,62,70],t.t)
B.lr=s([37,43,37,154,100,163,85,160,1],t.t)
B.kZ=s([63,9,92,136,28,64,32,201,85],t.t)
B.kf=s([75,15,9,9,64,255,184,119,16],t.t)
B.fM=s([86,6,28,5,64,255,25,248,1],t.t)
B.jD=s([56,8,17,132,137,255,55,116,128],t.t)
B.eU=s([58,15,20,82,135,57,26,121,40],t.t)
B.iN=s([B.hH,B.l2,B.hK,B.e9,B.lr,B.kZ,B.kf,B.fM,B.jD,B.eU],t.S)
B.j4=s([164,50,31,137,154,133,25,35,218],t.t)
B.fK=s([51,103,44,131,131,123,31,6,158],t.t)
B.kW=s([86,40,64,135,148,224,45,183,128],t.t)
B.iu=s([22,26,17,131,240,154,14,1,209],t.t)
B.fg=s([45,16,21,91,64,222,7,1,197],t.t)
B.kG=s([56,21,39,155,60,138,23,102,213],t.t)
B.li=s([83,12,13,54,192,255,68,47,28],t.t)
B.je=s([85,26,85,85,128,128,32,146,171],t.t)
B.ik=s([18,11,7,63,144,171,4,4,246],t.t)
B.fT=s([35,27,10,146,174,171,12,26,128],t.t)
B.ic=s([B.j4,B.fK,B.kW,B.iu,B.fg,B.kG,B.li,B.je,B.ik,B.fT],t.S)
B.k0=s([190,80,35,99,180,80,126,54,45],t.t)
B.kq=s([85,126,47,87,176,51,41,20,32],t.t)
B.jL=s([101,75,128,139,118,146,116,128,85],t.t)
B.kb=s([56,41,15,176,236,85,37,9,62],t.t)
B.eV=s([71,30,17,119,118,255,17,18,138],t.t)
B.iM=s([101,38,60,138,55,70,43,26,142],t.t)
B.ig=s([146,36,19,30,171,255,97,27,20],t.t)
B.jp=s([138,45,61,62,219,1,81,188,64],t.t)
B.kQ=s([32,41,20,117,151,142,20,21,163],t.t)
B.ks=s([112,19,12,61,195,128,48,4,24],t.t)
B.jV=s([B.k0,B.kq,B.jL,B.kb,B.eV,B.iM,B.ig,B.jp,B.kQ,B.ks],t.S)
B.c0=s([B.e4,B.kJ,B.fS,B.fR,B.iB,B.lj,B.is,B.iN,B.ic,B.jV],t.o)
B.aE=new A.aF(0,"none")
B.N=new A.aF(1,"palette")
B.cL=new A.aF(2,"rgb")
B.lV=new A.aF(3,"gray")
B.lW=new A.aF(4,"reserved4")
B.lX=new A.aF(5,"reserved5")
B.lY=new A.aF(6,"reserved6")
B.lZ=new A.aF(7,"reserved7")
B.m_=new A.aF(8,"reserved8")
B.O=new A.aF(9,"paletteRle")
B.cK=new A.aF(10,"rgbRle")
B.lU=new A.aF(11,"grayRle")
B.c1=s([B.aE,B.N,B.cL,B.lV,B.lW,B.lX,B.lY,B.lZ,B.m_,B.O,B.cK,B.lU],A.W("q<aF>"))
B.c4=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.iZ=s([0,1,1,1,0],t.t)
B.c5=s([A.xn(),A.xu(),A.xw(),A.xp(),A.xs(),A.xy(),A.xr(),A.xx(),A.xo(),A.xq()],t.R)
B.aU=s([8,0,8,0],t.t)
B.f_=s([5,3,5,3],t.t)
B.ez=s([3,5,3,5],t.t)
B.bw=s([0,8,0,8],t.t)
B.bC=s([4,4,4,4],t.t)
B.eL=s([4,4,0,0],t.t)
B.c6=s([B.aU,B.f_,B.ez,B.bw,B.aU,B.bC,B.eL,B.bw],t.S)
B.c7=s([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535],t.t)
B.au=s([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],t.t)
B.jm=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.Y=s([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],t.t)
B.c8=s([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],t.t)
B.av=s([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],t.t)
B.L=s([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],t.t)
B.aw=s([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],t.t)
B.jM=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.M=s([0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,30,30,30,30,30,30,30,30,31],t.t)
B.ay=s([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],t.t)
B.lD=new A.cl(0,"none")
B.lE=new A.cl(1,"sub")
B.lF=new A.cl(2,"up")
B.lG=new A.cl(3,"average")
B.lH=new A.cl(4,"paeth")
B.ca=s([B.lD,B.lE,B.lF,B.lG,B.lH],A.W("q<cl>"))
B.D=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.Z=s([0,1,3,7,15,31,63,127,255],t.t)
B.cb=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.az=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7],t.t)
B.y=s([255,255,255,255,255,255,255,255,255,255,255],t.t)
B.a0=s([B.y,B.y,B.y],t.S)
B.ih=s([176,246,255,255,255,255,255,255,255,255,255],t.t)
B.lb=s([223,241,252,255,255,255,255,255,255,255,255],t.t)
B.fy=s([249,253,253,255,255,255,255,255,255,255,255],t.t)
B.iz=s([B.ih,B.lb,B.fy],t.S)
B.hV=s([255,244,252,255,255,255,255,255,255,255,255],t.t)
B.hE=s([234,254,254,255,255,255,255,255,255,255,255],t.t)
B.cf=s([253,255,255,255,255,255,255,255,255,255,255],t.t)
B.fJ=s([B.hV,B.hE,B.cf],t.S)
B.kV=s([255,246,254,255,255,255,255,255,255,255,255],t.t)
B.jz=s([239,253,254,255,255,255,255,255,255,255,255],t.t)
B.cc=s([254,255,254,255,255,255,255,255,255,255,255],t.t)
B.kd=s([B.kV,B.jz,B.cc],t.S)
B.bS=s([255,248,254,255,255,255,255,255,255,255,255],t.t)
B.h3=s([251,255,254,255,255,255,255,255,255,255,255],t.t)
B.j5=s([B.bS,B.h3,B.y],t.S)
B.aT=s([255,253,254,255,255,255,255,255,255,255,255],t.t)
B.j2=s([251,254,254,255,255,255,255,255,255,255,255],t.t)
B.hb=s([B.aT,B.j2,B.cc],t.S)
B.eF=s([255,254,253,255,254,255,255,255,255,255,255],t.t)
B.hR=s([250,255,254,255,254,255,255,255,255,255,255],t.t)
B.ax=s([254,255,255,255,255,255,255,255,255,255,255],t.t)
B.i9=s([B.eF,B.hR,B.ax],t.S)
B.hx=s([B.a0,B.iz,B.fJ,B.kd,B.j5,B.hb,B.i9,B.a0],t.o)
B.ei=s([217,255,255,255,255,255,255,255,255,255,255],t.t)
B.id=s([225,252,241,253,255,255,254,255,255,255,255],t.t)
B.jO=s([234,250,241,250,253,255,253,254,255,255,255],t.t)
B.kt=s([B.ei,B.id,B.jO],t.S)
B.b_=s([255,254,255,255,255,255,255,255,255,255,255],t.t)
B.fB=s([223,254,254,255,255,255,255,255,255,255,255],t.t)
B.fh=s([238,253,254,254,255,255,255,255,255,255,255],t.t)
B.jw=s([B.b_,B.fB,B.fh],t.S)
B.hI=s([249,254,255,255,255,255,255,255,255,255,255],t.t)
B.kS=s([B.bS,B.hI,B.y],t.S)
B.kw=s([255,253,255,255,255,255,255,255,255,255,255],t.t)
B.j1=s([247,254,255,255,255,255,255,255,255,255,255],t.t)
B.iR=s([B.kw,B.j1,B.y],t.S)
B.fc=s([252,255,255,255,255,255,255,255,255,255,255],t.t)
B.ev=s([B.aT,B.fc,B.y],t.S)
B.ch=s([255,254,254,255,255,255,255,255,255,255,255],t.t)
B.ff=s([B.ch,B.cf,B.y],t.S)
B.ju=s([255,254,253,255,255,255,255,255,255,255,255],t.t)
B.bU=s([250,255,255,255,255,255,255,255,255,255,255],t.t)
B.fa=s([B.ju,B.bU,B.ax],t.S)
B.eI=s([B.kt,B.jw,B.kS,B.iR,B.ev,B.ff,B.fa,B.a0],t.o)
B.jX=s([186,251,250,255,255,255,255,255,255,255,255],t.t)
B.h0=s([234,251,244,254,255,255,255,255,255,255,255],t.t)
B.ke=s([251,251,243,253,254,255,254,255,255,255,255],t.t)
B.h9=s([B.jX,B.h0,B.ke],t.S)
B.h5=s([236,253,254,255,255,255,255,255,255,255,255],t.t)
B.js=s([251,253,253,254,254,255,255,255,255,255,255],t.t)
B.i_=s([B.aT,B.h5,B.js],t.S)
B.k_=s([254,254,254,255,255,255,255,255,255,255,255],t.t)
B.h1=s([B.ch,B.k_,B.y],t.S)
B.kj=s([254,254,255,255,255,255,255,255,255,255,255],t.t)
B.h4=s([B.b_,B.kj,B.ax],t.S)
B.ci=s([B.y,B.ax,B.y],t.S)
B.eG=s([B.h9,B.i_,B.h1,B.h4,B.ci,B.a0,B.a0,B.a0],t.o)
B.hP=s([248,255,255,255,255,255,255,255,255,255,255],t.t)
B.hk=s([250,254,252,254,255,255,255,255,255,255,255],t.t)
B.fZ=s([248,254,249,253,255,255,255,255,255,255,255],t.t)
B.i2=s([B.hP,B.hk,B.fZ],t.S)
B.eD=s([255,253,253,255,255,255,255,255,255,255,255],t.t)
B.kB=s([246,253,253,255,255,255,255,255,255,255,255],t.t)
B.ha=s([252,254,251,254,254,255,255,255,255,255,255],t.t)
B.kA=s([B.eD,B.kB,B.ha],t.S)
B.lp=s([255,254,252,255,255,255,255,255,255,255,255],t.t)
B.fX=s([248,254,253,255,255,255,255,255,255,255,255],t.t)
B.f9=s([253,255,254,254,255,255,255,255,255,255,255],t.t)
B.jb=s([B.lp,B.fX,B.f9],t.S)
B.lh=s([255,251,254,255,255,255,255,255,255,255,255],t.t)
B.iI=s([245,251,254,255,255,255,255,255,255,255,255],t.t)
B.iL=s([253,253,254,255,255,255,255,255,255,255,255],t.t)
B.fu=s([B.lh,B.iI,B.iL],t.S)
B.fw=s([255,251,253,255,255,255,255,255,255,255,255],t.t)
B.hW=s([252,253,254,255,255,255,255,255,255,255,255],t.t)
B.k6=s([B.fw,B.hW,B.b_],t.S)
B.f5=s([255,252,255,255,255,255,255,255,255,255,255],t.t)
B.le=s([249,255,254,255,255,255,255,255,255,255,255],t.t)
B.hn=s([255,255,254,255,255,255,255,255,255,255,255],t.t)
B.e8=s([B.f5,B.le,B.hn],t.S)
B.ls=s([255,255,253,255,255,255,255,255,255,255,255],t.t)
B.h2=s([B.ls,B.bU,B.y],t.S)
B.f8=s([B.i2,B.kA,B.jb,B.fu,B.k6,B.e8,B.h2,B.ci],t.o)
B.ko=s([B.hx,B.eI,B.eG,B.f8],t.hc)
B.d2=new A.ao(4,"jpeg")
B.d3=new A.ao(5,"png")
B.d4=new A.ao(7,"reserved7")
B.d5=new A.ao(8,"reserved8")
B.d6=new A.ao(9,"reserved9")
B.cZ=new A.ao(10,"reserved10")
B.d_=new A.ao(11,"cmyk")
B.d0=new A.ao(12,"cmykRle8")
B.d1=new A.ao(13,"cmykRle4")
B.aA=s([B.aJ,B.aK,B.aL,B.af,B.d2,B.d3,B.aM,B.d4,B.d5,B.d6,B.cZ,B.d_,B.d0,B.d1],A.W("q<ao>"))
B.a_=s([0,128,192,224,240,248,252,254,255],t.t)
B.cd=s([137,80,78,71,13,10,26,10],t.t)
B.aa=s([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],t.t)
B.ce=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.kE=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.cT=new A.de(0,"predictor")
B.mu=new A.de(1,"crossColor")
B.mv=new A.de(2,"subtractGreen")
B.cU=new A.de(3,"colorIndexing")
B.cg=s([B.cT,B.mu,B.mv,B.cU],A.W("q<de>"))
B.z=s([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],t.t)
B.cj=s([73,67,67,95,80,82,79,70,73,76,69,0],t.t)
B.ck=s([A.xz(),A.xt(),A.xJ(),A.xH(),A.xB(),A.xA(),A.xC()],t.R)
B.cl=s([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],t.t)
B.cm=s([null,A.xZ(),A.y_(),A.xY()],A.W("q<~(h,h,h,h,h,b_)?>"))
B.cV=new A.fA(0,"shrinkImage")
B.cW=new A.fA(1,"calcImageMetadata")
B.cn=s([B.cV,B.cW],A.W("q<fA>"))
B.aB=s([0,36,72,109,145,182,218,255],t.t)
B.t=s([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],t.t)
B.ld=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.lL=new A.bp(0,"bitmap")
B.cE=new A.bp(1,"grayscale")
B.lM=new A.bp(2,"indexed")
B.cF=new A.bp(3,"rgb")
B.cG=new A.bp(4,"cmyk")
B.lN=new A.bp(5,"multiChannel")
B.lO=new A.bp(6,"duoTone")
B.cH=new A.bp(7,"lab")
B.co=s([B.lL,B.cE,B.lM,B.cF,B.cG,B.lN,B.lO,B.cH],A.W("q<bp>"))
B.cp=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.cq=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.eo=s([2,6,2,6],t.t)
B.f6=s([6,2,6,2],t.t)
B.en=s([2,2,6,6],t.t)
B.ef=s([1,3,3,9],t.t)
B.eJ=s([4,0,12,0],t.t)
B.ex=s([3,1,9,3],t.t)
B.fq=s([8,8,0,0],t.t)
B.eK=s([4,12,0,0],t.t)
B.ec=s([16,0,0,0],t.t)
B.e7=s([12,4,0,0],t.t)
B.f7=s([6,6,2,2],t.t)
B.eA=s([3,9,1,3],t.t)
B.e6=s([12,0,4,0],t.t)
B.fx=s([9,3,3,1],t.t)
B.h=s([B.bC,B.eo,B.aU,B.f6,B.en,B.ef,B.eJ,B.ex,B.fq,B.eK,B.ec,B.e7,B.f7,B.eA,B.e6,B.fx],t.S)
B.a1=s([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],t.t)
B.lB={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.cr=new A.dq(B.lB,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],t.cq)
B.lA={"0":0,"1":1,"2":2,"3":3,"4":4,"5":5,"6":6,"7":7,"8":8,"9":9,A:10,B:11,C:12,D:13,E:14,F:15,G:16,H:17,I:18,J:19,K:20,L:21,M:22,N:23,O:24,P:25,Q:26,R:27,S:28,T:29,U:30,V:31,W:32,X:33,Y:34,Z:35,a:36,b:37,c:38,d:39,e:40,f:41,g:42,h:43,i:44,j:45,k:46,l:47,m:48,n:49,o:50,p:51,q:52,r:53,s:54,t:55,u:56,v:57,w:58,x:59,y:60,z:61,"#":62,$:63,"%":64,"*":65,"+":66,",":67,"-":68,".":69,":":70,";":71,"=":72,"?":73,"@":74,"[":75,"]":76,"^":77,_:78,"{":79,"|":80,"}":81,"~":82}
B.lx=new A.dq(B.lA,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82],t.cq)
B.ly=new A.aU(["ez","application/andrew-inset","aw","application/applixware","atom","application/atom+xml","atomcat","application/atomcat+xml","atomsvc","application/atomsvc+xml","ccxml","application/ccxml+xml","cdmia","application/cdmi-capability","cdmic","application/cdmi-container","cdmid","application/cdmi-domain","cdmio","application/cdmi-object","cdmiq","application/cdmi-queue","cu","application/cu-seeme","davmount","application/davmount+xml","dcm","application/dicom","dbk","application/docbook+xml","dssc","application/dssc+der","xdssc","application/dssc+xml","ecma","application/ecmascript","emma","application/emma+xml","epub","application/epub+zip","exi","application/exi","pfr","application/font-tdpfr","gml","application/gml+xml","gpx","application/gpx+xml","gxf","application/gxf","stk","application/hyperstudio","ink","application/inkml+xml","inkml","application/inkml+xml","ipfix","application/ipfix","jar","application/java-archive","ser","application/java-serialized-object","class","application/java-vm","json","application/json","jsonml","application/jsonml+json","lostxml","application/lost+xml","hqx","application/mac-binhex40","cpt","application/mac-compactpro","mads","application/mads+xml","webmanifest","application/manifest+json","mrc","application/marc","mrcx","application/marcxml+xml","nb","application/mathematica","ma","application/mathematica","mb","application/mathematica","mathml","application/mathml+xml","mbox","application/mbox","mscml","application/mediaservercontrol+xml","metalink","application/metalink+xml","meta4","application/metalink4+xml","mets","application/mets+xml","mods","application/mods+xml","mp21","application/mp21","m21","application/mp21","mp4s","application/mp4","doc","application/msword","dot","application/msword","mxf","application/mxf","bin","application/octet-stream","bpk","application/octet-stream","deploy","application/octet-stream","dist","application/octet-stream","distz","application/octet-stream","dms","application/octet-stream","dump","application/octet-stream","elc","application/octet-stream","lrf","application/octet-stream","mar","application/octet-stream","pkg","application/octet-stream","so","application/octet-stream","oda","application/oda","opf","application/oebps-package+xml","ogx","application/ogg","omdoc","application/omdoc+xml","onetoc","application/onenote","onepkg","application/onenote","onetmp","application/onenote","onetoc2","application/onenote","oxps","application/oxps","xer","application/patch-ops-error+xml","pdf","application/pdf","pgp","application/pgp-encrypted","asc","application/pgp-signature","sig","application/pgp-signature","prf","application/pics-rules","p10","application/pkcs10","p7m","application/pkcs7-mime","p7c","application/pkcs7-mime","p7s","application/pkcs7-signature","p8","application/pkcs8","ac","application/pkix-attr-cert","cer","application/pkix-cert","crl","application/pkix-crl","pkipath","application/pkix-pkipath","pki","application/pkixcmp","pls","application/pls+xml","ps","application/postscript","ai","application/postscript","eps","application/postscript","cww","application/prs.cww","pskcxml","application/pskc+xml","rdf","application/rdf+xml","rif","application/reginfo+xml","rnc","application/relax-ng-compact-syntax","rl","application/resource-lists+xml","rld","application/resource-lists-diff+xml","rs","application/rls-services+xml","gbr","application/rpki-ghostbusters","mft","application/rpki-manifest","roa","application/rpki-roa","rsd","application/rsd+xml","rss","application/rss+xml","rtf","application/rtf","sbml","application/sbml+xml","scq","application/scvp-cv-request","scs","application/scvp-cv-response","spq","application/scvp-vp-request","spp","application/scvp-vp-response","sdp","application/sdp","setpay","application/set-payment-initiation","setreg","application/set-registration-initiation","shf","application/shf+xml","smil","application/smil+xml","smi","application/smil+xml","rq","application/sparql-query","srx","application/sparql-results+xml","gram","application/srgs","grxml","application/srgs+xml","sru","application/sru+xml","ssdl","application/ssdl+xml","ssml","application/ssml+xml","tei","application/tei+xml","teicorpus","application/tei+xml","tfi","application/thraud+xml","tsd","application/timestamped-data","toml","application/toml","plb","application/vnd.3gpp.pic-bw-large","psb","application/vnd.3gpp.pic-bw-small","pvb","application/vnd.3gpp.pic-bw-var","tcap","application/vnd.3gpp2.tcap","pwn","application/vnd.3m.post-it-notes","aso","application/vnd.accpac.simply.aso","imp","application/vnd.accpac.simply.imp","acu","application/vnd.acucobol","atc","application/vnd.acucorp","acutc","application/vnd.acucorp","air","application/vnd.adobe.air-application-installer-package+zip","fcdt","application/vnd.adobe.formscentral.fcdt","fxp","application/vnd.adobe.fxp","fxpl","application/vnd.adobe.fxp","xdp","application/vnd.adobe.xdp+xml","xfdf","application/vnd.adobe.xfdf","ahead","application/vnd.ahead.space","azf","application/vnd.airzip.filesecure.azf","azs","application/vnd.airzip.filesecure.azs","azw","application/vnd.amazon.ebook","acc","application/vnd.americandynamics.acc","ami","application/vnd.amiga.ami","apk","application/vnd.android.package-archive","cii","application/vnd.anser-web-certificate-issue-initiation","fti","application/vnd.anser-web-funds-transfer-initiation","atx","application/vnd.antix.game-component","mpkg","application/vnd.apple.installer+xml","m3u8","application/vnd.apple.mpegurl","swi","application/vnd.aristanetworks.swi","iota","application/vnd.astraea-software.iota","aep","application/vnd.audiograph","mpm","application/vnd.blueice.multipass","bmi","application/vnd.bmi","rep","application/vnd.businessobjects","cdxml","application/vnd.chemdraw+xml","mmd","application/vnd.chipnuts.karaoke-mmd","cdy","application/vnd.cinderella","cla","application/vnd.claymore","rp9","application/vnd.cloanto.rp9","c4g","application/vnd.clonk.c4group","c4d","application/vnd.clonk.c4group","c4f","application/vnd.clonk.c4group","c4p","application/vnd.clonk.c4group","c4u","application/vnd.clonk.c4group","c11amc","application/vnd.cluetrust.cartomobile-config","c11amz","application/vnd.cluetrust.cartomobile-config-pkg","csp","application/vnd.commonspace","cdbcmsg","application/vnd.contact.cmsg","cmc","application/vnd.cosmocaller","clkx","application/vnd.crick.clicker","clkk","application/vnd.crick.clicker.keyboard","clkp","application/vnd.crick.clicker.palette","clkt","application/vnd.crick.clicker.template","clkw","application/vnd.crick.clicker.wordbank","wbs","application/vnd.criticaltools.wbs+xml","pml","application/vnd.ctc-posml","ppd","application/vnd.cups-ppd","car","application/vnd.curl.car","pcurl","application/vnd.curl.pcurl","rdz","application/vnd.data-vision.rdz","uvf","application/vnd.dece.data","uvd","application/vnd.dece.data","uvvd","application/vnd.dece.data","uvvf","application/vnd.dece.data","uvt","application/vnd.dece.ttml+xml","uvvt","application/vnd.dece.ttml+xml","uvx","application/vnd.dece.unspecified","uvvx","application/vnd.dece.unspecified","uvz","application/vnd.dece.zip","uvvz","application/vnd.dece.zip","fe_launch","application/vnd.denovo.fcselayout-link","dna","application/vnd.dna","mlp","application/vnd.dolby.mlp","dpg","application/vnd.dpgraph","dfac","application/vnd.dreamfactory","kpxx","application/vnd.ds-keypoint","ait","application/vnd.dvb.ait","svc","application/vnd.dvb.service","geo","application/vnd.dynageo","mag","application/vnd.ecowin.chart","nml","application/vnd.enliven","esf","application/vnd.epson.esf","msf","application/vnd.epson.msf","qam","application/vnd.epson.quickanime","slt","application/vnd.epson.salt","ssf","application/vnd.epson.ssf","es3","application/vnd.eszigno3+xml","et3","application/vnd.eszigno3+xml","ez2","application/vnd.ezpix-album","ez3","application/vnd.ezpix-package","fdf","application/vnd.fdf","mseed","application/vnd.fdsn.mseed","seed","application/vnd.fdsn.seed","dataless","application/vnd.fdsn.seed","gph","application/vnd.flographit","ftc","application/vnd.fluxtime.clip","fm","application/vnd.framemaker","book","application/vnd.framemaker","frame","application/vnd.framemaker","maker","application/vnd.framemaker","fnc","application/vnd.frogans.fnc","ltf","application/vnd.frogans.ltf","fsc","application/vnd.fsc.weblaunch","oas","application/vnd.fujitsu.oasys","oa2","application/vnd.fujitsu.oasys2","oa3","application/vnd.fujitsu.oasys3","fg5","application/vnd.fujitsu.oasysgp","bh2","application/vnd.fujitsu.oasysprs","ddd","application/vnd.fujixerox.ddd","xdw","application/vnd.fujixerox.docuworks","xbd","application/vnd.fujixerox.docuworks.binder","fzs","application/vnd.fuzzysheet","txd","application/vnd.genomatix.tuxedo","ggb","application/vnd.geogebra.file","ggs","application/vnd.geogebra.slides","ggt","application/vnd.geogebra.tool","gex","application/vnd.geometry-explorer","gre","application/vnd.geometry-explorer","gxt","application/vnd.geonext","g2w","application/vnd.geoplan","g3w","application/vnd.geospace","gmx","application/vnd.gmx","kml","application/vnd.google-earth.kml+xml","kmz","application/vnd.google-earth.kmz","gqf","application/vnd.grafeq","gqs","application/vnd.grafeq","gac","application/vnd.groove-account","ghf","application/vnd.groove-help","gim","application/vnd.groove-identity-message","grv","application/vnd.groove-injector","gtm","application/vnd.groove-tool-message","tpl","application/vnd.groove-tool-template","vcg","application/vnd.groove-vcard","hal","application/vnd.hal+xml","zmm","application/vnd.handheld-entertainment+xml","hbci","application/vnd.hbci","les","application/vnd.hhe.lesson-player","hpgl","application/vnd.hp-hpgl","hpid","application/vnd.hp-hpid","hps","application/vnd.hp-hps","jlt","application/vnd.hp-jlyt","pcl","application/vnd.hp-pcl","pclxl","application/vnd.hp-pclxl","sfd-hdstx","application/vnd.hydrostatix.sof-data","mpy","application/vnd.ibm.minipay","afp","application/vnd.ibm.modcap","list3820","application/vnd.ibm.modcap","listafp","application/vnd.ibm.modcap","irm","application/vnd.ibm.rights-management","sc","application/vnd.ibm.secure-container","icc","application/vnd.iccprofile","icm","application/vnd.iccprofile","igl","application/vnd.igloader","ivp","application/vnd.immervision-ivp","ivu","application/vnd.immervision-ivu","igm","application/vnd.insors.igm","xpw","application/vnd.intercon.formnet","xpx","application/vnd.intercon.formnet","i2g","application/vnd.intergeo","qbo","application/vnd.intu.qbo","qfx","application/vnd.intu.qfx","rcprofile","application/vnd.ipunplugged.rcprofile","irp","application/vnd.irepository.package+xml","xpr","application/vnd.is-xpr","fcs","application/vnd.isac.fcs","jam","application/vnd.jam","rms","application/vnd.jcp.javame.midlet-rms","jisp","application/vnd.jisp","joda","application/vnd.joost.joda-archive","ktz","application/vnd.kahootz","ktr","application/vnd.kahootz","karbon","application/vnd.kde.karbon","chrt","application/vnd.kde.kchart","kfo","application/vnd.kde.kformula","flw","application/vnd.kde.kivio","kon","application/vnd.kde.kontour","kpr","application/vnd.kde.kpresenter","kpt","application/vnd.kde.kpresenter","ksp","application/vnd.kde.kspread","kwd","application/vnd.kde.kword","kwt","application/vnd.kde.kword","htke","application/vnd.kenameaapp","kia","application/vnd.kidspiration","kne","application/vnd.kinar","knp","application/vnd.kinar","skp","application/vnd.koan","skd","application/vnd.koan","skm","application/vnd.koan","skt","application/vnd.koan","sse","application/vnd.kodak-descriptor","lasxml","application/vnd.las.las+xml","lbd","application/vnd.llamagraphics.life-balance.desktop","lbe","application/vnd.llamagraphics.life-balance.exchange+xml","123","application/vnd.lotus-1-2-3","apr","application/vnd.lotus-approach","pre","application/vnd.lotus-freelance","nsf","application/vnd.lotus-notes","org","application/vnd.lotus-organizer","scm","application/vnd.lotus-screencam","lwp","application/vnd.lotus-wordpro","portpkg","application/vnd.macports.portpkg","mcd","application/vnd.mcd","mc1","application/vnd.medcalcdata","cdkey","application/vnd.mediastation.cdkey","mwf","application/vnd.mfer","mfm","application/vnd.mfmp","flo","application/vnd.micrografx.flo","igx","application/vnd.micrografx.igx","mif","application/vnd.mif","daf","application/vnd.mobius.daf","dis","application/vnd.mobius.dis","mbk","application/vnd.mobius.mbk","mqy","application/vnd.mobius.mqy","msl","application/vnd.mobius.msl","plc","application/vnd.mobius.plc","txf","application/vnd.mobius.txf","mpn","application/vnd.mophun.application","mpc","application/vnd.mophun.certificate","xul","application/vnd.mozilla.xul+xml","cil","application/vnd.ms-artgalry","cab","application/vnd.ms-cab-compressed","xls","application/vnd.ms-excel","xla","application/vnd.ms-excel","xlc","application/vnd.ms-excel","xlm","application/vnd.ms-excel","xlt","application/vnd.ms-excel","xlw","application/vnd.ms-excel","xlam","application/vnd.ms-excel.addin.macroenabled.12","xlsb","application/vnd.ms-excel.sheet.binary.macroenabled.12","xlsm","application/vnd.ms-excel.sheet.macroenabled.12","xltm","application/vnd.ms-excel.template.macroenabled.12","eot","application/vnd.ms-fontobject","chm","application/vnd.ms-htmlhelp","ims","application/vnd.ms-ims","lrm","application/vnd.ms-lrm","thmx","application/vnd.ms-officetheme","cat","application/vnd.ms-pki.seccat","stl","application/vnd.ms-pki.stl","ppt","application/vnd.ms-powerpoint","pot","application/vnd.ms-powerpoint","pps","application/vnd.ms-powerpoint","ppam","application/vnd.ms-powerpoint.addin.macroenabled.12","pptm","application/vnd.ms-powerpoint.presentation.macroenabled.12","sldm","application/vnd.ms-powerpoint.slide.macroenabled.12","ppsm","application/vnd.ms-powerpoint.slideshow.macroenabled.12","potm","application/vnd.ms-powerpoint.template.macroenabled.12","mpp","application/vnd.ms-project","mpt","application/vnd.ms-project","docm","application/vnd.ms-word.document.macroenabled.12","dotm","application/vnd.ms-word.template.macroenabled.12","wps","application/vnd.ms-works","wcm","application/vnd.ms-works","wdb","application/vnd.ms-works","wks","application/vnd.ms-works","wpl","application/vnd.ms-wpl","xps","application/vnd.ms-xpsdocument","mseq","application/vnd.mseq","mus","application/vnd.musician","msty","application/vnd.muvee.style","taglet","application/vnd.mynfc","nlu","application/vnd.neurolanguage.nlu","ntf","application/vnd.nitf","nitf","application/vnd.nitf","nnd","application/vnd.noblenet-directory","nns","application/vnd.noblenet-sealer","nnw","application/vnd.noblenet-web","ngdat","application/vnd.nokia.n-gage.data","n-gage","application/vnd.nokia.n-gage.symbian.install","rpst","application/vnd.nokia.radio-preset","rpss","application/vnd.nokia.radio-presets","edm","application/vnd.novadigm.edm","edx","application/vnd.novadigm.edx","ext","application/vnd.novadigm.ext","odc","application/vnd.oasis.opendocument.chart","otc","application/vnd.oasis.opendocument.chart-template","odb","application/vnd.oasis.opendocument.database","odf","application/vnd.oasis.opendocument.formula","odft","application/vnd.oasis.opendocument.formula-template","odg","application/vnd.oasis.opendocument.graphics","otg","application/vnd.oasis.opendocument.graphics-template","odi","application/vnd.oasis.opendocument.image","oti","application/vnd.oasis.opendocument.image-template","odp","application/vnd.oasis.opendocument.presentation","otp","application/vnd.oasis.opendocument.presentation-template","ods","application/vnd.oasis.opendocument.spreadsheet","ots","application/vnd.oasis.opendocument.spreadsheet-template","odt","application/vnd.oasis.opendocument.text","odm","application/vnd.oasis.opendocument.text-master","ott","application/vnd.oasis.opendocument.text-template","oth","application/vnd.oasis.opendocument.text-web","xo","application/vnd.olpc-sugar","dd2","application/vnd.oma.dd2+xml","oxt","application/vnd.openofficeorg.extension","pptx","application/vnd.openxmlformats-officedocument.presentationml.presentation","sldx","application/vnd.openxmlformats-officedocument.presentationml.slide","ppsx","application/vnd.openxmlformats-officedocument.presentationml.slideshow","potx","application/vnd.openxmlformats-officedocument.presentationml.template","xlsx","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet","xltx","application/vnd.openxmlformats-officedocument.spreadsheetml.template","docx","application/vnd.openxmlformats-officedocument.wordprocessingml.document","dotx","application/vnd.openxmlformats-officedocument.wordprocessingml.template","mgp","application/vnd.osgeo.mapguide.package","dp","application/vnd.osgi.dp","esa","application/vnd.osgi.subsystem","pdb","application/vnd.palm","oprc","application/vnd.palm","pqa","application/vnd.palm","paw","application/vnd.pawaafile","str","application/vnd.pg.format","ei6","application/vnd.pg.osasli","efif","application/vnd.picsel","wg","application/vnd.pmi.widget","plf","application/vnd.pocketlearn","pbd","application/vnd.powerbuilder6","box","application/vnd.previewsystems.box","mgz","application/vnd.proteus.magazine","qps","application/vnd.publishare-delta-tree","ptid","application/vnd.pvi.ptid1","qxd","application/vnd.quark.quarkxpress","qwd","application/vnd.quark.quarkxpress","qwt","application/vnd.quark.quarkxpress","qxb","application/vnd.quark.quarkxpress","qxl","application/vnd.quark.quarkxpress","qxt","application/vnd.quark.quarkxpress","bed","application/vnd.realvnc.bed","mxl","application/vnd.recordare.musicxml","musicxml","application/vnd.recordare.musicxml+xml","cryptonote","application/vnd.rig.cryptonote","cod","application/vnd.rim.cod","rm","application/vnd.rn-realmedia","rmvb","application/vnd.rn-realmedia-vbr","link66","application/vnd.route66.link66+xml","st","application/vnd.sailingtracker.track","see","application/vnd.seemail","sema","application/vnd.sema","semd","application/vnd.semd","semf","application/vnd.semf","ifm","application/vnd.shana.informed.formdata","itp","application/vnd.shana.informed.formtemplate","iif","application/vnd.shana.informed.interchange","ipk","application/vnd.shana.informed.package","twd","application/vnd.simtech-mindmapper","twds","application/vnd.simtech-mindmapper","mmf","application/vnd.smaf","teacher","application/vnd.smart.teacher","sdkm","application/vnd.solent.sdkm+xml","sdkd","application/vnd.solent.sdkm+xml","dxp","application/vnd.spotfire.dxp","sfs","application/vnd.spotfire.sfs","sdc","application/vnd.stardivision.calc","sda","application/vnd.stardivision.draw","sdd","application/vnd.stardivision.impress","smf","application/vnd.stardivision.math","sdw","application/vnd.stardivision.writer","vor","application/vnd.stardivision.writer","sgl","application/vnd.stardivision.writer-global","smzip","application/vnd.stepmania.package","sm","application/vnd.stepmania.stepchart","sxc","application/vnd.sun.xml.calc","stc","application/vnd.sun.xml.calc.template","sxd","application/vnd.sun.xml.draw","std","application/vnd.sun.xml.draw.template","sxi","application/vnd.sun.xml.impress","sti","application/vnd.sun.xml.impress.template","sxm","application/vnd.sun.xml.math","sxw","application/vnd.sun.xml.writer","sxg","application/vnd.sun.xml.writer.global","stw","application/vnd.sun.xml.writer.template","sus","application/vnd.sus-calendar","susp","application/vnd.sus-calendar","svd","application/vnd.svd","sis","application/vnd.symbian.install","sisx","application/vnd.symbian.install","xsm","application/vnd.syncml+xml","bdm","application/vnd.syncml.dm+wbxml","xdm","application/vnd.syncml.dm+xml","tao","application/vnd.tao.intent-module-archive","pcap","application/vnd.tcpdump.pcap","cap","application/vnd.tcpdump.pcap","dmp","application/vnd.tcpdump.pcap","tmo","application/vnd.tmobile-livetv","tpt","application/vnd.trid.tpt","mxs","application/vnd.triscape.mxs","tra","application/vnd.trueapp","ufd","application/vnd.ufdl","ufdl","application/vnd.ufdl","utz","application/vnd.uiq.theme","umj","application/vnd.umajin","unityweb","application/vnd.unity","uoml","application/vnd.uoml+xml","vcx","application/vnd.vcx","vsd","application/vnd.visio","vss","application/vnd.visio","vst","application/vnd.visio","vsw","application/vnd.visio","vis","application/vnd.visionary","vsf","application/vnd.vsf","wbxml","application/vnd.wap.wbxml","wmlc","application/vnd.wap.wmlc","wmlsc","application/vnd.wap.wmlscriptc","wtb","application/vnd.webturbo","nbp","application/vnd.wolfram.player","wpd","application/vnd.wordperfect","wqd","application/vnd.wqd","stf","application/vnd.wt.stf","xar","application/vnd.xara","xfdl","application/vnd.xfdl","hvd","application/vnd.yamaha.hv-dic","hvs","application/vnd.yamaha.hv-script","hvp","application/vnd.yamaha.hv-voice","osf","application/vnd.yamaha.openscoreformat","osfpvg","application/vnd.yamaha.openscoreformat.osfpvg+xml","saf","application/vnd.yamaha.smaf-audio","spf","application/vnd.yamaha.smaf-phrase","cmp","application/vnd.yellowriver-custom-menu","zir","application/vnd.zul","zirz","application/vnd.zul","zaz","application/vnd.zzazz.deck+xml","vxml","application/voicexml+xml","wasm","application/wasm","wgt","application/widget","hlp","application/winhlp","wsdl","application/wsdl+xml","wspolicy","application/wspolicy+xml","7z","application/x-7z-compressed","abw","application/x-abiword","ace","application/x-ace-compressed","dmg","application/x-apple-diskimage","aab","application/x-authorware-bin","u32","application/x-authorware-bin","vox","application/x-authorware-bin","x32","application/x-authorware-bin","aam","application/x-authorware-map","aas","application/x-authorware-seg","bcpio","application/x-bcpio","torrent","application/x-bittorrent","blb","application/x-blorb","blorb","application/x-blorb","bz","application/x-bzip","bz2","application/x-bzip2","boz","application/x-bzip2","cbr","application/x-cbr","cb7","application/x-cbr","cba","application/x-cbr","cbt","application/x-cbr","cbz","application/x-cbr","vcd","application/x-cdlink","cfs","application/x-cfs-compressed","chat","application/x-chat","pgn","application/x-chess-pgn","nsc","application/x-conference","cpio","application/x-cpio","csh","application/x-csh","deb","application/x-debian-package","udeb","application/x-debian-package","dgc","application/x-dgc-compressed","dir","application/x-director","cct","application/x-director","cst","application/x-director","cxt","application/x-director","dcr","application/x-director","dxr","application/x-director","fgd","application/x-director","swa","application/x-director","w3d","application/x-director","wad","application/x-doom","ncx","application/x-dtbncx+xml","dtb","application/x-dtbook+xml","res","application/x-dtbresource+xml","dvi","application/x-dvi","evy","application/x-envoy","eva","application/x-eva","bdf","application/x-font-bdf","gsf","application/x-font-ghostscript","psf","application/x-font-linux-psf","pcf","application/x-font-pcf","snf","application/x-font-snf","pfa","application/x-font-type1","afm","application/x-font-type1","pfb","application/x-font-type1","pfm","application/x-font-type1","arc","application/x-freearc","spl","application/x-futuresplash","gca","application/x-gca-compressed","ulx","application/x-glulx","gnumeric","application/x-gnumeric","gramps","application/x-gramps-xml","gtar","application/x-gtar","hdf","application/x-hdf","install","application/x-install-instructions","iso","application/x-iso9660-image","jnlp","application/x-java-jnlp-file","latex","application/x-latex","lzh","application/x-lzh-compressed","lha","application/x-lzh-compressed","mie","application/x-mie","prc","application/x-mobipocket-ebook","mobi","application/x-mobipocket-ebook","application","application/x-ms-application","lnk","application/x-ms-shortcut","wmd","application/x-ms-wmd","wmz","application/x-ms-wmz","xbap","application/x-ms-xbap","mdb","application/x-msaccess","obd","application/x-msbinder","crd","application/x-mscardfile","clp","application/x-msclip","exe","application/x-msdownload","bat","application/x-msdownload","com","application/x-msdownload","dll","application/x-msdownload","msi","application/x-msdownload","mvb","application/x-msmediaview","m13","application/x-msmediaview","m14","application/x-msmediaview","wmf","application/x-msmetafile","emf","application/x-msmetafile","emz","application/x-msmetafile","mny","application/x-msmoney","pub","application/x-mspublisher","scd","application/x-msschedule","trm","application/x-msterminal","wri","application/x-mswrite","nc","application/x-netcdf","cdf","application/x-netcdf","nzb","application/x-nzb","p12","application/x-pkcs12","pfx","application/x-pkcs12","p7b","application/x-pkcs7-certificates","spc","application/x-pkcs7-certificates","p7r","application/x-pkcs7-certreqresp","rar","application/x-rar-compressed","ris","application/x-research-info-systems","sh","application/x-sh","shar","application/x-shar","swf","application/x-shockwave-flash","xap","application/x-silverlight-app","sql","application/x-sql","sit","application/x-stuffit","sitx","application/x-stuffitx","srt","application/x-subrip","sv4cpio","application/x-sv4cpio","sv4crc","application/x-sv4crc","t3","application/x-t3vm-image","gam","application/x-tads","tar","application/x-tar","tcl","application/x-tcl","tex","application/x-tex","tfm","application/x-tex-tfm","texinfo","application/x-texinfo","texi","application/x-texinfo","obj","application/x-tgif","ustar","application/x-ustar","src","application/x-wais-source","der","application/x-x509-ca-cert","crt","application/x-x509-ca-cert","fig","application/x-xfig","xlf","application/x-xliff+xml","xpi","application/x-xpinstall","xz","application/x-xz","z1","application/x-zmachine","z2","application/x-zmachine","z3","application/x-zmachine","z4","application/x-zmachine","z5","application/x-zmachine","z6","application/x-zmachine","z7","application/x-zmachine","z8","application/x-zmachine","xaml","application/xaml+xml","xdf","application/xcap-diff+xml","xenc","application/xenc+xml","xhtml","application/xhtml+xml","xht","application/xhtml+xml","xml","application/xml","xsl","application/xml","dtd","application/xml-dtd","xop","application/xop+xml","xpl","application/xproc+xml","xslt","application/xslt+xml","xspf","application/xspf+xml","mxml","application/xv+xml","xhvml","application/xv+xml","xvm","application/xv+xml","xvml","application/xv+xml","yang","application/yang","yin","application/yin+xml","zip","application/zip","aac","audio/aac","adp","audio/adpcm","au","audio/basic","snd","audio/basic","mid","audio/midi","kar","audio/midi","midi","audio/midi","rmi","audio/midi","m4a","audio/mp4","mp4a","audio/mp4","mp3","audio/mpeg","m2a","audio/mpeg","m3a","audio/mpeg","mp2","audio/mpeg","mp2a","audio/mpeg","mpga","audio/mpeg","ogg","audio/ogg","oga","audio/ogg","opus","audio/ogg","spx","audio/ogg","s3m","audio/s3m","sil","audio/silk","uva","audio/vnd.dece.audio","uvva","audio/vnd.dece.audio","eol","audio/vnd.digital-winds","dra","audio/vnd.dra","dts","audio/vnd.dts","dtshd","audio/vnd.dts.hd","lvp","audio/vnd.lucent.voice","pya","audio/vnd.ms-playready.media.pya","ecelp4800","audio/vnd.nuera.ecelp4800","ecelp7470","audio/vnd.nuera.ecelp7470","ecelp9600","audio/vnd.nuera.ecelp9600","rip","audio/vnd.rip","weba","audio/webm","aif","audio/x-aiff","aifc","audio/x-aiff","aiff","audio/x-aiff","caf","audio/x-caf","flac","audio/x-flac","mka","audio/x-matroska","m3u","audio/x-mpegurl","wax","audio/x-ms-wax","wma","audio/x-ms-wma","ram","audio/x-pn-realaudio","ra","audio/x-pn-realaudio","rmp","audio/x-pn-realaudio-plugin","wav","audio/x-wav","xm","audio/xm","cdx","chemical/x-cdx","cif","chemical/x-cif","cmdf","chemical/x-cmdf","cml","chemical/x-cml","csml","chemical/x-csml","xyz","chemical/x-xyz","ttc","font/collection","otf","font/otf","ttf","font/ttf","woff","font/woff","woff2","font/woff2","avif","image/avif","bmp","image/bmp","cgm","image/cgm","g3","image/g3fax","gif","image/gif","heic","image/heic","heif","image/heif","ief","image/ief","jpg","image/jpeg","jpe","image/jpeg","jpeg","image/jpeg","jxl","image/jxl","ktx","image/ktx","png","image/png","btif","image/prs.btif","sgi","image/sgi","svg","image/svg+xml","svgz","image/svg+xml","tiff","image/tiff","tif","image/tiff","psd","image/vnd.adobe.photoshop","uvi","image/vnd.dece.graphic","uvg","image/vnd.dece.graphic","uvvg","image/vnd.dece.graphic","uvvi","image/vnd.dece.graphic","djvu","image/vnd.djvu","djv","image/vnd.djvu","sub","image/vnd.dvb.subtitle","dwg","image/vnd.dwg","dxf","image/vnd.dxf","fbs","image/vnd.fastbidsheet","fpx","image/vnd.fpx","fst","image/vnd.fst","mmr","image/vnd.fujixerox.edmics-mmr","rlc","image/vnd.fujixerox.edmics-rlc","mdi","image/vnd.ms-modi","wdp","image/vnd.ms-photo","npx","image/vnd.net-fpx","wbmp","image/vnd.wap.wbmp","xif","image/vnd.xiff","webp","image/webp","3ds","image/x-3ds","ras","image/x-cmu-raster","cmx","image/x-cmx","fh","image/x-freehand","fh4","image/x-freehand","fh5","image/x-freehand","fh7","image/x-freehand","fhc","image/x-freehand","ico","image/x-icon","sid","image/x-mrsid-image","pcx","image/x-pcx","pic","image/x-pict","pct","image/x-pict","pnm","image/x-portable-anymap","pbm","image/x-portable-bitmap","pgm","image/x-portable-graymap","ppm","image/x-portable-pixmap","rgb","image/x-rgb","tga","image/x-tga","xbm","image/x-xbitmap","xpm","image/x-xpixmap","xwd","image/x-xwindowdump","eml","message/rfc822","mime","message/rfc822","gltf","model/gltf+json","glb","model/gltf-binary","igs","model/iges","iges","model/iges","msh","model/mesh","mesh","model/mesh","silo","model/mesh","dae","model/vnd.collada+xml","dwf","model/vnd.dwf","gdl","model/vnd.gdl","gtw","model/vnd.gtw","vtu","model/vnd.vtu","vrml","model/vrml","wrl","model/vrml","x3db","model/x3d+binary","x3dbz","model/x3d+binary","x3dv","model/x3d+vrml","x3dvz","model/x3d+vrml","x3d","model/x3d+xml","x3dz","model/x3d+xml","appcache","text/cache-manifest","ics","text/calendar","ifb","text/calendar","css","text/css","csv","text/csv","html","text/html","htm","text/html","js","text/javascript","mjs","text/javascript","md","text/markdown","markdown","text/markdown","n3","text/n3","txt","text/plain","conf","text/plain","def","text/plain","in","text/plain","list","text/plain","log","text/plain","text","text/plain","dsc","text/prs.lines.tag","rtx","text/richtext","sgml","text/sgml","sgm","text/sgml","tsv","text/tab-separated-values","t","text/troff","man","text/troff","me","text/troff","ms","text/troff","roff","text/troff","tr","text/troff","ttl","text/turtle","uri","text/uri-list","uris","text/uri-list","urls","text/uri-list","vcard","text/vcard","curl","text/vnd.curl","dcurl","text/vnd.curl.dcurl","mcurl","text/vnd.curl.mcurl","scurl","text/vnd.curl.scurl","fly","text/vnd.fly","flx","text/vnd.fmi.flexstor","gv","text/vnd.graphviz","3dml","text/vnd.in3d.3dml","spot","text/vnd.in3d.spot","jad","text/vnd.sun.j2me.app-descriptor","wml","text/vnd.wap.wml","wmls","text/vnd.wap.wmlscript","asm","text/x-asm","s","text/x-asm","c","text/x-c","cc","text/x-c","cpp","text/x-c","cxx","text/x-c","dic","text/x-c","h","text/x-c","hh","text/x-c","dart","text/x-dart","f","text/x-fortran","f77","text/x-fortran","f90","text/x-fortran","for","text/x-fortran","java","text/x-java-source","nfo","text/x-nfo","opml","text/x-opml","pas","text/x-pascal","p","text/x-pascal","etx","text/x-setext","sfv","text/x-sfv","uu","text/x-uuencode","vcs","text/x-vcalendar","vcf","text/x-vcard","3gp","video/3gpp","3g2","video/3gpp2","h261","video/h261","h263","video/h263","h264","video/h264","jpgv","video/jpeg","jpm","video/jpm","jpgm","video/jpm","mj2","video/mj2","mjp2","video/mj2","ts","video/mp2t","m2t","video/mp2t","m2ts","video/mp2t","mts","video/mp2t","mp4","video/mp4","mp4v","video/mp4","mpg4","video/mp4","mpg","video/mpeg","m1v","video/mpeg","m2v","video/mpeg","mpe","video/mpeg","mpeg","video/mpeg","ogv","video/ogg","mov","video/quicktime","qt","video/quicktime","uvh","video/vnd.dece.hd","uvvh","video/vnd.dece.hd","uvm","video/vnd.dece.mobile","uvvm","video/vnd.dece.mobile","uvp","video/vnd.dece.pd","uvvp","video/vnd.dece.pd","uvs","video/vnd.dece.sd","uvvs","video/vnd.dece.sd","uvv","video/vnd.dece.video","uvvv","video/vnd.dece.video","dvb","video/vnd.dvb.file","fvt","video/vnd.fvt","mxu","video/vnd.mpegurl","m4u","video/vnd.mpegurl","pyv","video/vnd.ms-playready.media.pyv","uvu","video/vnd.uvvu.mp4","uvvu","video/vnd.uvvu.mp4","viv","video/vnd.vivo","webm","video/webm","f4v","video/x-f4v","fli","video/x-fli","flv","video/x-flv","m4v","video/x-m4v","mkv","video/x-matroska","mk3d","video/x-matroska","mks","video/x-matroska","mng","video/x-mng","asf","video/x-ms-asf","asx","video/x-ms-asf","vob","video/x-ms-vob","wm","video/x-ms-wm","wmv","video/x-ms-wmv","wmx","video/x-ms-wmx","wvx","video/x-ms-wvx","avi","video/x-msvideo","movie","video/x-sgi-movie","smv","video/x-smv","ice","x-conference/x-cooltalk"],A.W("aU<a0,a0>"))
B.cs=new A.aU([34665,"exif",40965,"interop",34853,"gps"],A.W("aU<h,a0>"))
B.dj=new A.aN(2,"falseFloydSteinberg")
B.dk=new A.aN(3,"jarvisJudiceNinke")
B.dl=new A.aN(4,"stucki")
B.dm=new A.aN(5,"burkes")
B.dn=new A.aN(6,"atkinson")
B.aS=s([0,0,0],t.a)
B.iO=s([B.aS,B.aS,B.aS],t.U)
B.iX=s([0.4375,1,0],t.a)
B.iW=s([0.1875,-1,1],t.a)
B.eO=s([0.3125,0,1],t.a)
B.jT=s([0.0625,1,1],t.a)
B.jt=s([B.iX,B.iW,B.eO,B.jT],t.U)
B.hv=s([0.375,1,0],t.a)
B.lq=s([0.375,0,1],t.a)
B.l_=s([0.25,1,1],t.a)
B.ft=s([B.hv,B.lq,B.l_],t.U)
B.dX=s([0.14583333333333334,1,0],t.a)
B.jk=s([0.10416666666666667,2,0],t.a)
B.c2=s([0.0625,-2,1],t.a)
B.jS=s([0.10416666666666667,-1,1],t.a)
B.kU=s([0.14583333333333334,0,1],t.a)
B.io=s([0.10416666666666667,1,1],t.a)
B.c9=s([0.0625,2,1],t.a)
B.iq=s([0.020833333333333332,-2,2],t.a)
B.ho=s([0.0625,-1,2],t.a)
B.ky=s([0.10416666666666667,0,2],t.a)
B.kH=s([0.0625,1,2],t.a)
B.i5=s([0.020833333333333332,2,2],t.a)
B.j3=s([B.dX,B.jk,B.c2,B.jS,B.kU,B.io,B.c9,B.iq,B.ho,B.ky,B.kH,B.i5],t.U)
B.kg=s([0.19047619047619047,1,0],t.a)
B.lm=s([0.09523809523809523,2,0],t.a)
B.eS=s([0.047619047619047616,-2,1],t.a)
B.hi=s([0.09523809523809523,-1,1],t.a)
B.kX=s([0.19047619047619047,0,1],t.a)
B.i3=s([0.09523809523809523,1,1],t.a)
B.fN=s([0.047619047619047616,2,1],t.a)
B.l8=s([0.023809523809523808,-2,2],t.a)
B.kR=s([0.047619047619047616,-1,2],t.a)
B.lv=s([0.09523809523809523,0,2],t.a)
B.hc=s([0.047619047619047616,1,2],t.a)
B.kv=s([0.023809523809523808,2,2],t.a)
B.h6=s([B.kg,B.lm,B.eS,B.hi,B.kX,B.i3,B.fN,B.l8,B.kR,B.lv,B.hc,B.kv],t.U)
B.la=s([0.25,1,0],t.a)
B.bQ=s([0.125,2,0],t.a)
B.bA=s([0.125,-1,1],t.a)
B.jN=s([0.25,0,1],t.a)
B.c3=s([0.125,1,1],t.a)
B.l5=s([B.la,B.bQ,B.c2,B.bA,B.jN,B.c3,B.c9],t.U)
B.im=s([0.125,1,0],t.a)
B.hL=s([0.125,0,1],t.a)
B.jB=s([0.125,0,2],t.a)
B.fs=s([B.im,B.bQ,B.bA,B.hL,B.c3,B.jB],t.U)
B.lz=new A.aU([B.be,B.iO,B.aN,B.jt,B.dj,B.ft,B.dk,B.j3,B.dl,B.h6,B.dm,B.l5,B.dn,B.fs],A.W("aU<aN,r<r<l>>>"))
B.dp=new A.aN(7,"bayer2x2")
B.dr=new A.aN(9,"bayer8x8")
B.jE=s([0,0.5],t.n)
B.jY=s([0.75,0.25],t.n)
B.fU=s([B.jE,B.jY],t.B)
B.i0=s([0,0.5,0.125,0.625],t.n)
B.lk=s([0.75,0.25,0.875,0.375],t.n)
B.jF=s([0.1875,0.6875,0.0625,0.5625],t.n)
B.i4=s([0.9375,0.4375,0.8125,0.3125],t.n)
B.eY=s([B.i0,B.lk,B.jF,B.i4],t.B)
B.hQ=s([0,0.5,0.125,0.625,0.03125,0.53125,0.15625,0.65625],t.n)
B.fC=s([0.75,0.25,0.875,0.375,0.78125,0.28125,0.90625,0.40625],t.n)
B.eh=s([0.1875,0.6875,0.0625,0.5625,0.21875,0.71875,0.09375,0.59375],t.n)
B.fz=s([0.9375,0.4375,0.8125,0.3125,0.96875,0.46875,0.84375,0.34375],t.n)
B.ir=s([0.046875,0.546875,0.171875,0.671875,0.015625,0.515625,0.140625,0.640625],t.n)
B.f0=s([0.796875,0.296875,0.921875,0.421875,0.765625,0.265625,0.890625,0.390625],t.n)
B.kx=s([0.234375,0.734375,0.109375,0.609375,0.203125,0.703125,0.078125,0.578125],t.n)
B.l0=s([0.984375,0.484375,0.859375,0.359375,0.953125,0.453125,0.828125,0.328125],t.n)
B.fW=s([B.hQ,B.fC,B.eh,B.fz,B.ir,B.f0,B.kx,B.l0],t.B)
B.ct=new A.aU([B.dp,B.fU,B.dq,B.eY,B.dr,B.fW],A.W("aU<aN,r<r<A>>>"))
B.cu=new A.aU([B.A,1,B.B,3,B.w,15,B.e,255,B.m,65535,B.Q,4294967295,B.T,127,B.U,32767,B.V,2147483647,B.G,1,B.I,1,B.P,1],A.W("aU<av,h>"))
B.lI=new A.i0(0,"none")
B.lJ=new A.i0(4,"paeth")
B.aD=new A.bU(0,"invalid")
B.cA=new A.bU(1,"pbm")
B.cB=new A.bU(2,"pgm2")
B.cC=new A.bU(3,"pgm5")
B.lK=new A.bU(4,"ppm3")
B.cD=new A.bU(5,"ppm6")
B.b0=new A.bU(6,"pbm4")
B.mC=new A.fi(0,"auto")
B.lP=new A.fi(3,"rgb4")
B.lQ=new A.fi(4,"rgba4")
B.mD=new A.kK(1,"neural")
B.cI=new A.bt(0,0)
B.lR=new A.bt(A.wa(),2)
B.lS=new A.bt(A.wb(),3)
B.lT=new A.bt(A.wc(),1)
B.cJ=new A.ez([B.G,B.I,B.P],A.W("ez<av>"))
B.cM=new A.bc(0,"bilevel")
B.m1=new A.bc(1,"gray4bit")
B.m2=new A.bc(2,"gray")
B.m3=new A.bc(3,"grayAlpha")
B.m4=new A.bc(4,"palette")
B.cN=new A.bc(5,"rgb")
B.m5=new A.bc(6,"rgba")
B.cO=new A.bc(7,"yCbCrSub")
B.ac=new A.bc(8,"generic")
B.cP=new A.bc(9,"invalid")
B.mg=A.bv("h6")
B.mh=A.bv("n6")
B.mi=A.bv("jw")
B.mj=A.bv("ex")
B.mk=A.bv("cS")
B.ml=A.bv("jQ")
B.mm=A.bv("jR")
B.mn=A.bv("M")
B.mo=A.bv("im")
B.mp=A.bv("bG")
B.mq=A.bv("l4")
B.mr=A.bv("b_")
B.ms=new A.ir(!1)
B.mt=new A.ir(!0)
B.aF=new A.e1(0,"undefined")
B.b6=new A.e1(1,"lossy")
B.aG=new A.e1(2,"lossless")
B.b7=new A.e1(3,"animated")
B.aH=new A.e2(0,"none")
B.mw=new A.e2(1,"partial")
B.mx=new A.e2(2,"full")
B.ad=new A.e2(3,"finish")
B.cX=new A.e7(0,"header")
B.my=new A.e7(1,"blocks")
B.mz=new A.e7(2,"trailer")
B.cY=new A.e7(3,"done")
B.mA=new A.mk(null)})();(function staticFields(){$.m3=null
$.b0=A.k([],t.hf)
$.pf=null
$.oF=null
$.oE=null
$.qj=null
$.q4=null
$.qs=null
$.mF=null
$.mO=null
$.o5=null
$.m6=A.k([],A.W("q<r<M>?>"))
$.ea=null
$.fV=null
$.fW=null
$.nW=!1
$.a6=B.a6
$.bw=A.pt("_config")
$.q3=null
$.nT=null
$.pr=!1
$.un=A.k([A.od(),A.xL(),A.xQ(),A.xR(),A.xS(),A.xT(),A.xU(),A.xV(),A.xW(),A.xX(),A.xM(),A.xN(),A.xO(),A.xP(),A.od(),A.od()],A.W("q<h(h,bG,h)>"))
$.Q=null
$.oO=A.pt("_eLut")})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal,r=hunkHelpers.lazy
s($,"y4","qz",()=>A.mI("_$dart_dartClosure"))
s($,"y3","og",()=>A.mI("_$dart_dartClosure_dartJSInterop"))
s($,"yw","qO",()=>A.dM(0))
s($,"z5","r1",()=>A.k([new J.hJ()],A.W("q<fj>")))
s($,"ye","qC",()=>A.bX(A.l3({
toString:function(){return"$receiver$"}})))
s($,"yf","qD",()=>A.bX(A.l3({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"yg","qE",()=>A.bX(A.l3(null)))
s($,"yh","qF",()=>A.bX(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"yk","qI",()=>A.bX(A.l3(void 0)))
s($,"yl","qJ",()=>A.bX(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"yj","qH",()=>A.bX(A.pn(null)))
s($,"yi","qG",()=>A.bX(function(){try{null.$method$}catch(q){return q.message}}()))
s($,"yn","qL",()=>A.bX(A.pn(void 0)))
s($,"ym","qK",()=>A.bX(function(){try{(void 0).$method$}catch(q){return q.message}}()))
s($,"yv","om",()=>A.uz())
s($,"yM","qX",()=>A.dM(4096))
s($,"yK","qV",()=>new A.mg().$0())
s($,"yL","qW",()=>new A.mf().$0())
s($,"z2","j3",()=>A.iZ(B.mn))
s($,"yD","op",()=>A.dN(B.eg))
s($,"yC","n_",()=>A.dN(B.aX))
s($,"yB","qR",()=>A.dN(B.ep))
s($,"yA","oo",()=>A.dN(B.cb))
s($,"yx","on",()=>A.dN(B.fL))
s($,"yE","oq",()=>A.dN(B.hg))
s($,"yz","qQ",()=>A.kd(B.em))
s($,"yy","qP",()=>A.kd(B.fv))
s($,"yJ","n0",()=>A.kd(B.hN))
s($,"yH","or",()=>A.kd(B.hO))
s($,"yI","qU",()=>A.nO($.n0(),$.op(),257,286,15))
s($,"yG","qT",()=>A.nO($.or(),$.n_(),0,30,15))
s($,"yF","qS",()=>A.nO(null,$.qR(),0,19,7))
s($,"y6","qB",()=>A.nb(B.ld,!1))
s($,"y5","qA",()=>A.nb(B.jM,!1))
s($,"z7","n2",()=>{var q=null,p="ISOSpeed"
return A.nj([11,A.i("ProcessingSoftware",B.l,q),254,A.i("SubfileType",B.q,1),255,A.i("OldSubfileType",B.q,1),256,A.i("ImageWidth",B.q,1),257,A.i("ImageLength",B.q,1),258,A.i("BitsPerSample",B.k,1),259,A.i("Compression",B.k,1),262,A.i("PhotometricInterpretation",B.k,1),263,A.i("Thresholding",B.k,1),264,A.i("CellWidth",B.k,1),265,A.i("CellLength",B.k,1),266,A.i("FillOrder",B.k,1),269,A.i("DocumentName",B.l,q),270,A.i("ImageDescription",B.l,q),271,A.i("Make",B.l,q),272,A.i("Model",B.l,q),273,A.i("StripOffsets",B.q,q),274,A.i("Orientation",B.k,1),277,A.i("SamplesPerPixel",B.k,1),278,A.i("RowsPerStrip",B.q,1),279,A.i("StripByteCounts",B.q,1),280,A.i("MinSampleValue",B.k,1),281,A.i("MaxSampleValue",B.k,1),282,A.i("XResolution",B.v,1),283,A.i("YResolution",B.v,1),284,A.i("PlanarConfiguration",B.k,1),285,A.i("PageName",B.l,q),286,A.i("XPosition",B.v,1),287,A.i("YPosition",B.v,1),290,A.i("GrayResponseUnit",B.k,1),291,A.i("GrayResponseCurve",B.f,q),292,A.i("T4Options",B.f,q),293,A.i("T6Options",B.f,q),296,A.i("ResolutionUnit",B.k,1),297,A.i("PageNumber",B.k,2),300,A.i("ColorResponseUnit",B.f,q),301,A.i("TransferFunction",B.k,768),305,A.i("Software",B.l,q),306,A.i("DateTime",B.l,q),315,A.i("Artist",B.l,q),316,A.i("HostComputer",B.l,q),317,A.i("Predictor",B.k,1),318,A.i("WhitePoint",B.v,2),319,A.i("PrimaryChromaticities",B.v,6),320,A.i("ColorMap",B.k,q),321,A.i("HalftoneHints",B.k,2),322,A.i("TileWidth",B.q,1),323,A.i("TileLength",B.q,1),324,A.i("TileOffsets",B.q,q),325,A.i("TileByteCounts",B.q,q),326,A.i("BadFaxLines",B.f,q),327,A.i("CleanFaxData",B.f,q),328,A.i("ConsecutiveBadFaxLines",B.f,q),332,A.i("InkSet",B.f,q),333,A.i("InkNames",B.f,q),334,A.i("NumberofInks",B.f,q),336,A.i("DotRange",B.f,q),337,A.i("TargetPrinter",B.l,q),338,A.i("ExtraSamples",B.k,q),339,A.i("SampleFormat",B.k,1),340,A.i("SMinSampleValue",B.f,q),341,A.i("SMaxSampleValue",B.f,q),342,A.i("TransferRange",B.f,q),343,A.i("ClipPath",B.f,q),512,A.i("JPEGProc",B.f,q),513,A.i("JPEGInterchangeFormat",B.f,q),514,A.i("JPEGInterchangeFormatLength",B.f,q),529,A.i("YCbCrCoefficients",B.v,3),530,A.i("YCbCrSubSampling",B.k,1),531,A.i("YCbCrPositioning",B.k,1),532,A.i("ReferenceBlackWhite",B.v,6),700,A.i("ApplicationNotes",B.k,1),18246,A.i("Rating",B.k,1),33421,A.i("CFARepeatPatternDim",B.f,q),33422,A.i("CFAPattern",B.f,q),33423,A.i("BatteryLevel",B.f,q),33432,A.i("Copyright",B.l,q),33434,A.i("ExposureTime",B.v,1),33437,A.i("FNumber",B.v,q),33723,A.i("IPTC-NAA",B.q,1),34665,A.i("ExifOffset",B.f,q),34675,A.i("InterColorProfile",B.f,q),34850,A.i("ExposureProgram",B.k,1),34852,A.i("SpectralSensitivity",B.l,q),34853,A.i("GPSOffset",B.f,q),34855,A.i(p,B.q,1),34856,A.i("OECF",B.f,q),34864,A.i("SensitivityType",B.k,1),34866,A.i("RecommendedExposureIndex",B.q,1),34867,A.i(p,B.q,1),36864,A.i("ExifVersion",B.J,q),36867,A.i("DateTimeOriginal",B.l,q),36868,A.i("DateTimeDigitized",B.l,q),36880,A.i("OffsetTime",B.l,q),36881,A.i("OffsetTimeOriginal",B.l,q),36882,A.i("OffsetTimeDigitized",B.l,q),37121,A.i("ComponentsConfiguration",B.J,q),37122,A.i("CompressedBitsPerPixel",B.f,q),37377,A.i("ShutterSpeedValue",B.f,q),37378,A.i("ApertureValue",B.f,q),37379,A.i("BrightnessValue",B.f,q),37380,A.i("ExposureBiasValue",B.f,q),37381,A.i("MaxApertureValue",B.f,q),37382,A.i("SubjectDistance",B.f,q),37383,A.i("MeteringMode",B.f,q),37384,A.i("LightSource",B.f,q),37385,A.i("Flash",B.f,q),37386,A.i("FocalLength",B.f,q),37396,A.i("SubjectArea",B.f,q),37500,A.i("MakerNote",B.J,q),37510,A.i("UserComment",B.J,q),37520,A.i("SubSecTime",B.f,q),37521,A.i("SubSecTimeOriginal",B.f,q),37522,A.i("SubSecTimeDigitized",B.f,q),40091,A.i("XPTitle",B.f,q),40092,A.i("XPComment",B.f,q),40093,A.i("XPAuthor",B.f,q),40094,A.i("XPKeywords",B.f,q),40095,A.i("XPSubject",B.f,q),40960,A.i("FlashPixVersion",B.f,q),40961,A.i("ColorSpace",B.k,1),40962,A.i("ExifImageWidth",B.k,1),40963,A.i("ExifImageLength",B.k,1),40964,A.i("RelatedSoundFile",B.f,q),40965,A.i("InteroperabilityOffset",B.f,q),41483,A.i("FlashEnergy",B.f,q),41484,A.i("SpatialFrequencyResponse",B.f,q),41486,A.i("FocalPlaneXResolution",B.f,q),41487,A.i("FocalPlaneYResolution",B.f,q),41488,A.i("FocalPlaneResolutionUnit",B.f,q),41492,A.i("SubjectLocation",B.f,q),41493,A.i("ExposureIndex",B.f,q),41495,A.i("SensingMethod",B.f,q),41728,A.i("FileSource",B.f,q),41729,A.i("SceneType",B.f,q),41730,A.i("CVAPattern",B.f,q),41985,A.i("CustomRendered",B.f,q),41986,A.i("ExposureMode",B.f,q),41987,A.i("WhiteBalance",B.f,q),41988,A.i("DigitalZoomRatio",B.f,q),41989,A.i("FocalLengthIn35mmFilm",B.f,q),41990,A.i("SceneCaptureType",B.f,q),41991,A.i("GainControl",B.f,q),41992,A.i("Contrast",B.f,q),41993,A.i("Saturation",B.f,q),41994,A.i("Sharpness",B.f,q),41995,A.i("DeviceSettingDescription",B.f,q),41996,A.i("SubjectDistanceRange",B.f,q),42016,A.i("ImageUniqueID",B.f,q),42032,A.i("CameraOwnerName",B.l,q),42033,A.i("BodySerialNumber",B.l,q),42034,A.i("LensSpecification",B.f,q),42035,A.i("LensMake",B.l,q),42036,A.i("LensModel",B.l,q),42037,A.i("LensSerialNumber",B.l,q),42240,A.i("Gamma",B.v,1),50341,A.i("PrintIM",B.f,q),59932,A.i("Padding",B.f,q),59933,A.i("OffsetSchema",B.f,q),65e3,A.i("OwnerName",B.l,q),65001,A.i("SerialNumber",B.l,q)],t.p,A.W("hf"))})
s($,"z4","r0",()=>new A.hg(new WeakMap(),A.W("hg<im>")))
s($,"z0","ou",()=>{var q,p=A.dM(768),o=J.bR(256,t.p)
for(q=0;q<256;++q)o[q]=q
B.d.aq(p,256,512,o)
B.d.a6(p,512,768,255)
return p})
s($,"y7","j1",()=>A.dN(A.k([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],t.t)))
r($,"yo","oi",()=>A.dM(511))
r($,"yp","oj",()=>A.dM(511))
r($,"yr","ok",()=>A.p9(2041))
r($,"ys","ol",()=>A.p9(225))
r($,"yq","mZ",()=>A.dM(766))
s($,"z3","h1",()=>new A.mr().$0())
s($,"yt","qM",()=>A.p8(0))
s($,"yu","qN",()=>A.oI(0,0,0,0))
s($,"yY","ax",()=>A.dM(1))
s($,"yZ","aL",()=>J.r4(B.d.gu($.ax()),0,null))
s($,"yR","aw",()=>A.t8(1))
s($,"yS","aK",()=>J.r2(B.E.gu($.aw()),0,null))
s($,"yT","V",()=>A.ta(1))
s($,"yV","ad",()=>J.r3(B.o.gu($.V()),0,null))
s($,"yU","ct",()=>A.rF(B.o.gu($.V())))
s($,"yP","j2",()=>A.p8(1))
s($,"yQ","n1",()=>A.po(B.u.gu($.j2()),0,null))
s($,"yN","os",()=>A.t3(1))
s($,"yO","qY",()=>A.po(B.a2.gu($.os()),0,null))
s($,"yW","ot",()=>A.tF(1))
s($,"yX","qZ",()=>{var q=$.ot()
return A.rG(q.gu(q))})
s($,"y8","mY",()=>new A.k7(A.k([],A.W("q<eR>"))))
r($,"y9","oh",()=>new A.k8())
s($,"z1","r_",()=>{var q=t.N
return new A.kc(A.E(q,q),A.k([],A.W("q<ya>")))})})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.cY,SharedArrayBuffer:A.cY,ArrayBufferView:A.eY,DataView:A.hT,Float32Array:A.eT,Float64Array:A.eU,Int16Array:A.eV,Int32Array:A.eW,Int8Array:A.eX,Uint16Array:A.eZ,Uint32Array:A.f_,Uint8ClampedArray:A.f0,CanvasPixelArray:A.f0,Uint8Array:A.cZ})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.ak.$nativeSuperclassTag="ArrayBufferView"
A.fK.$nativeSuperclassTag="ArrayBufferView"
A.fL.$nativeSuperclassTag="ArrayBufferView"
A.ck.$nativeSuperclassTag="ArrayBufferView"
A.fM.$nativeSuperclassTag="ArrayBufferView"
A.fN.$nativeSuperclassTag="ArrayBufferView"
A.aX.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$0=function(){return this()}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$1$1=function(a){return this(a)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.x5
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
//# sourceMappingURL=native_executor.js.map
