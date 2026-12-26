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
if(a[b]!==s){A.o9(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.j(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.nW(b)
return new s(c,this)}:function(){if(s===null)s=A.nW(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.nW(a).prototype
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
o5(a,b,c,d){return{i:a,p:b,e:c,x:d}},
mE(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.o1==null){A.wE()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.e(A.pl("Return interceptor for "+A.y(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.m0
if(o==null)o=$.m0=A.mD(n)
p=q[o]}if(p!=null)return p
p=A.wJ(a)
if(p!=null)return p
if(typeof a=="function")return B.dP
s=Object.getPrototypeOf(a)
if(s==null)return B.ct
if(s===Object.prototype)return B.ct
if(typeof q=="function"){o=$.m0
if(o==null)o=$.m0=A.mD(n)
Object.defineProperty(q,o,{value:B.b6,enumerable:false,writable:true,configurable:true})
return B.b6}return B.b6},
p_(a,b){if(a<0||a>4294967295)throw A.e(A.at(a,0,4294967295,"length",null))
return J.p0(new Array(a),b)},
aj(a,b){if(a<0||a>4294967295)throw A.e(A.at(a,0,4294967295,"length",null))
return J.p0(new Array(a),b)},
hH(a,b){if(a<0)throw A.e(A.aU("Length must be a non-negative integer: "+a,null))
return A.j(new Array(a),b.m("q<0>"))},
bN(a,b){if(a<0)throw A.e(A.aU("Length must be a non-negative integer: "+a,null))
return A.j(new Array(a),b.m("q<0>"))},
p0(a,b){var s=A.j(a,b.m("q<0>"))
s.$flags=1
return s},
rI(a,b){var s=t.bP
return J.qZ(s.a(a),s.a(b))},
dj(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dD.prototype
return J.eJ.prototype}if(typeof a=="string")return J.cQ.prototype
if(a==null)return J.eI.prototype
if(typeof a=="boolean")return J.hI.prototype
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bO.prototype
if(typeof a=="symbol")return J.dG.prototype
if(typeof a=="bigint")return J.dF.prototype
return a}if(a instanceof A.M)return a
return J.mE(a)},
a8(a){if(typeof a=="string")return J.cQ.prototype
if(a==null)return a
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bO.prototype
if(typeof a=="symbol")return J.dG.prototype
if(typeof a=="bigint")return J.dF.prototype
return a}if(a instanceof A.M)return a
return J.mE(a)},
b0(a){if(a==null)return a
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bO.prototype
if(typeof a=="symbol")return J.dG.prototype
if(typeof a=="bigint")return J.dF.prototype
return a}if(a instanceof A.M)return a
return J.mE(a)},
wy(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dD.prototype
return J.eJ.prototype}if(a==null)return a
if(!(a instanceof A.M))return J.db.prototype
return a},
wz(a){if(typeof a=="number")return J.dE.prototype
if(typeof a=="string")return J.cQ.prototype
if(a==null)return a
if(!(a instanceof A.M))return J.db.prototype
return a},
bt(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bO.prototype
if(typeof a=="symbol")return J.dG.prototype
if(typeof a=="bigint")return J.dF.prototype
return a}if(a instanceof A.M)return a
return J.mE(a)},
c7(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.dj(a).a_(a,b)},
d(a,b){if(typeof b==="number")if(Array.isArray(a)||A.wI(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.b0(a).k(a,b)},
a0(a,b,c){return J.b0(a).i(a,b,c)},
os(a,b,c){return J.bt(a).hE(a,b,c)},
ot(a,b,c){return J.bt(a).hF(a,b,c)},
qW(a,b,c){return J.bt(a).hG(a,b,c)},
qX(a,b,c){return J.bt(a).hH(a,b,c)},
mZ(a,b,c){return J.bt(a).hI(a,b,c)},
qY(a){return J.bt(a).hJ(a)},
ou(a,b,c){return J.bt(a).dD(a,b,c)},
a1(a,b,c){return J.bt(a).hK(a,b,c)},
L(a){return J.bt(a).hL(a)},
C(a,b,c){return J.bt(a).cZ(a,b,c)},
qZ(a,b){return J.wz(a).bG(a,b)},
ov(a,b){return J.b0(a).bI(a,b)},
ee(a,b,c,d){return J.b0(a).ab(a,b,c,d)},
aS(a){return J.dj(a).gN(a)},
r_(a){return J.a8(a).gd3(a)},
fX(a){return J.b0(a).gJ(a)},
aT(a){return J.a8(a).gt(a)},
r0(a){return J.bt(a).gcD(a)},
r1(a){return J.dj(a).gb2(a)},
n_(a){if(typeof a==="number")return a>0?1:a<0?-1:a
return J.wy(a).geK(a)},
r2(a,b,c){return J.b0(a).co(a,b,c)},
r3(a,b){return J.b0(a).cd(a,b)},
n0(a,b,c){return J.b0(a).bF(a,b,c)},
r4(a,b){return J.b0(a).ij(a,b)},
ef(a){return J.dj(a).E(a)},
r5(a,b){return J.b0(a).ir(a,b)},
hv:function hv(){},
hI:function hI(){},
eI:function eI(){},
eK:function eK(){},
ce:function ce(){},
hW:function hW(){},
db:function db(){},
bO:function bO(){},
dF:function dF(){},
dG:function dG(){},
q:function q(a){this.$ti=a},
hG:function hG(){},
jS:function jS(a){this.$ti=a},
eh:function eh(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
dE:function dE(){},
dD:function dD(){},
eJ:function eJ(){},
cQ:function cQ(){}},A={ne:function ne(){},
rL(a){return new A.dH("Field '"+a+"' has been assigned during initialization.")},
k1(a){return new A.dH("Field '"+a+"' has not been initialized.")},
rM(a){return new A.dH("Field '"+a+"' has already been initialized.")},
bT(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
kN(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
iU(a,b,c){return a},
o2(a){var s,r
for(s=$.b_.length,r=0;r<s;++r)if(a===$.b_[r])return!0
return!1},
dU(a,b,c,d){A.d9(b,"start")
if(c!=null){A.d9(c,"end")
if(b>c)A.R(A.at(b,0,c,"start",null))}return new A.fi(a,b,c,d.m("fi<0>"))},
rQ(a,b,c,d){if(t.gt.b(a))return new A.cE(a,b,c.m("@<0>").ap(d).m("cE<1,2>"))
return new A.bP(a,b,c.m("@<0>").ap(d).m("bP<1,2>"))},
dC(){return new A.dT("No element")},
oZ(){return new A.dT("Too few elements")},
iz:function iz(a){this.a=0
this.b=a},
dH:function dH(a){this.a=a},
ai:function ai(a){this.a=a},
kL:function kL(){},
B:function B(){},
aO:function aO(){},
fi:function fi(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
cU:function cU(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bP:function bP(a,b,c){this.a=a
this.b=b
this.$ti=c},
cE:function cE(a,b,c){this.a=a
this.b=b
this.$ti=c},
eO:function eO(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
bm:function bm(a,b,c){this.a=a
this.b=b
this.$ti=c},
fw:function fw(a,b,c){this.a=a
this.b=b
this.$ti=c},
fx:function fx(a,b,c){this.a=a
this.b=b
this.$ti=c},
cF:function cF(a){this.$ti=a},
em:function em(a){this.$ti=a},
de:function de(a,b){this.a=a
this.$ti=b},
fy:function fy(a,b){this.a=a
this.$ti=b},
aC:function aC(){},
bV:function bV(){},
dV:function dV(){},
ri(){throw A.e(A.br("Cannot modify constant Set"))},
qq(a){var s=A.qp(a)
if(s!=null)return s
return"minified:"+a},
wI(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
y(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.ef(a)
return s},
fb(a){var s,r=$.pb
if(r==null)r=$.pb=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
tj(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.a(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
i0(a){var s,r,q,p
if(a instanceof A.M)return A.aH(A.b1(a),null)
s=J.dj(a)
if(s===B.dM||s===B.dQ||t.cx.b(a)){r=B.b8(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aH(A.b1(a),null)},
pc(a){var s,r,q
if(a==null||typeof a=="number"||A.mk(a))return J.ef(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aA)return a.E(0)
if(a instanceof A.ck)return a.hh(!0)
s=$.qV()
for(r=0;r<1;++r){q=s[r].nB(a)
if(q!=null)return q}return"Instance of '"+A.i0(a)+"'"},
pa(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
tk(a){var s,r,q,p=A.j([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.K)(a),++r){q=a[r]
if(!A.iT(q))throw A.e(A.c3(q))
if(q<=65535)B.c.C(p,q)
else if(q<=1114111){B.c.C(p,55296+(B.a.j(q-65536,10)&1023))
B.c.C(p,56320+(q&1023))}else throw A.e(A.c3(q))}return A.pa(p)},
pd(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.iT(q))throw A.e(A.c3(q))
if(q<0)throw A.e(A.c3(q))
if(q>65535)return A.tk(a)}return A.pa(a)},
tl(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
dO(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.a.j(s,10)|55296)>>>0,s&1023|56320)}throw A.e(A.at(a,0,1114111,null,null))},
dN(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
ti(a){var s=A.dN(a).getUTCFullYear()+0
return s},
tg(a){var s=A.dN(a).getUTCMonth()+1
return s},
tc(a){var s=A.dN(a).getUTCDate()+0
return s},
td(a){var s=A.dN(a).getUTCHours()+0
return s},
tf(a){var s=A.dN(a).getUTCMinutes()+0
return s},
th(a){var s=A.dN(a).getUTCSeconds()+0
return s},
te(a){var s=A.dN(a).getUTCMilliseconds()+0
return s},
tb(a){var s=a.$thrownJsError
if(s==null)return null
return A.c6(s)},
pe(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.ab(a,s)
a.$thrownJsError=s
s.stack=b.E(0)}},
iY(a){throw A.e(A.c3(a))},
a(a,b){if(a==null)J.aT(a)
throw A.e(A.mz(a,b))},
mz(a,b){var s,r="index"
if(!A.iT(b))return new A.bg(!0,b,r,null)
s=A.m(J.aT(a))
if(b<0||b>=s)return A.nb(b,s,a,null,r)
return A.nB(b,r)},
wp(a,b,c){if(a<0||a>c)return A.at(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.at(b,a,c,"end",null)
return new A.bg(!0,b,"end",null)},
c3(a){return new A.bg(!0,a,null,null)},
e(a){return A.ab(a,new Error())},
ab(a,b){var s
if(a==null)a=new A.bC()
b.dartException=a
s=A.wZ
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
wZ(){return J.ef(this.dartException)},
R(a,b){throw A.ab(a,b==null?new Error():b)},
b(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.R(A.vb(a,b,c),s)},
vb(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.fk("'"+s+"': Cannot "+o+" "+l+k+n)},
K(a){throw A.e(A.aB(a))},
bU(a){var s,r,q,p,o,n
a=A.wS(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.j([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.l_(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
l0(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
pj(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
nf(a,b){var s=b==null,r=s?null:b.method
return new A.hM(a,r,s?null:b.receiver)},
aR(a){var s
if(a==null)return new A.kg(a)
if(a instanceof A.en){s=a.a
return A.cp(a,s==null?A.iQ(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.cp(a,a.dartException)
return A.w6(a)},
cp(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
w6(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.a.j(r,16)&8191)===10)switch(q){case 438:return A.cp(a,A.nf(A.y(s)+" (Error "+q+")",null))
case 445:case 5007:A.y(s)
return A.cp(a,new A.eY())}}if(a instanceof TypeError){p=$.qv()
o=$.qw()
n=$.qx()
m=$.qy()
l=$.qB()
k=$.qC()
j=$.qA()
$.qz()
i=$.qE()
h=$.qD()
g=p.bN(s)
if(g!=null)return A.cp(a,A.nf(A.c0(s),g))
else{g=o.bN(s)
if(g!=null){g.method="call"
return A.cp(a,A.nf(A.c0(s),g))}else if(n.bN(s)!=null||m.bN(s)!=null||l.bN(s)!=null||k.bN(s)!=null||j.bN(s)!=null||m.bN(s)!=null||i.bN(s)!=null||h.bN(s)!=null){A.c0(s)
return A.cp(a,new A.eY())}}return A.cp(a,new A.ip(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.fg()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.cp(a,new A.bg(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.fg()
return a},
c6(a){var s
if(a instanceof A.en)return a.b
if(a==null)return new A.fL(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.fL(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
j_(a){if(a==null)return J.aS(a)
if(typeof a=="object")return A.fb(a)
return J.aS(a)},
wm(a){if(typeof a=="number")return B.b.gN(a)
if(a instanceof A.iM)return A.fb(a)
if(a instanceof A.ck)return a.gN(a)
return A.j_(a)},
q9(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
vs(a,b,c,d,e,f){t.Z.a(a)
switch(A.m(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.lO("Unsupported number of arguments for wrapped closure"))},
eb(a,b){var s=a.$identity
if(!!s)return s
s=A.wn(a,b)
a.$identity=s
return s},
wn(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.vs)},
rf(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.ie().constructor.prototype):Object.create(new A.dl(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.oD(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.rb(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.oD(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
rb(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.r8)}throw A.e("Error in functionType of tearoff")},
rc(a,b,c,d){var s=A.oC
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
oD(a,b,c,d){if(c)return A.re(a,b,d)
return A.rc(b.length,d,a,b)},
rd(a,b,c,d){var s=A.oC,r=A.r9
switch(b?-1:a){case 0:throw A.e(new A.id("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
re(a,b,c){var s,r
if($.oA==null)$.oA=A.oz("interceptor")
if($.oB==null)$.oB=A.oz("receiver")
s=b.length
r=A.rd(s,c,a,b)
return r},
nW(a){return A.rf(a)},
r8(a,b){return A.fP(v.typeUniverse,A.b1(a.a),b)},
oC(a){return a.a},
r9(a){return a.b},
oz(a){var s,r,q,p=new A.dl("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.e(A.aU("Field name "+a+" not found.",null))},
mD(a){return v.getIsolateTag(a)},
yK(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
wJ(a){var s,r,q,p,o,n=A.c0($.qd.$1(a)),m=$.mA[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.mJ[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.pL($.pZ.$2(a,n))
if(q!=null){m=$.mA[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.mJ[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.mM(s)
$.mA[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.mJ[n]=s
return s}if(p==="-"){o=A.mM(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.qk(a,s)
if(p==="*")throw A.e(A.pl(n))
if(v.leafTags[n]===true){o=A.mM(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.qk(a,s)},
qk(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.o5(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
mM(a){return J.o5(a,!1,null,!!a.$iaW)},
wL(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.mM(s)
else return J.o5(s,c,null,null)},
wE(){if(!0===$.o1)return
$.o1=!0
A.wF()},
wF(){var s,r,q,p,o,n,m,l
$.mA=Object.create(null)
$.mJ=Object.create(null)
A.wD()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.qm.$1(o)
if(n!=null){m=A.wL(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
wD(){var s,r,q,p,o,n,m=B.d6()
m=A.e8(B.d7,A.e8(B.d8,A.e8(B.b9,A.e8(B.b9,A.e8(B.d9,A.e8(B.da,A.e8(B.db(B.b8),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.qd=new A.mG(p)
$.pZ=new A.mH(o)
$.qm=new A.mI(n)},
e8(a,b){return a(b)||b},
wo(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
wS(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
cl:function cl(a,b){this.a=a
this.b=b},
dn:function dn(){},
dp:function dp(a,b,c){this.a=a
this.b=b
this.$ti=c},
fD:function fD(a,b){this.a=a
this.$ti=b},
dg:function dg(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aV:function aV(a,b){this.a=a
this.$ti=b},
el:function el(){},
et:function et(a,b){this.a=a
this.$ti=b},
hu:function hu(){},
dB:function dB(a,b){this.a=a
this.$ti=b},
ff:function ff(){},
l_:function l_(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
eY:function eY(){},
hM:function hM(a,b,c){this.a=a
this.b=b
this.c=c},
ip:function ip(a){this.a=a},
kg:function kg(a){this.a=a},
en:function en(a,b){this.a=a
this.b=b},
fL:function fL(a){this.a=a
this.b=null},
aA:function aA(){},
h2:function h2(){},
h3:function h3(){},
ih:function ih(){},
ie:function ie(){},
dl:function dl(a,b){this.a=a
this.b=b},
id:function id(a){this.a=a},
bl:function bl(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
k5:function k5(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
cT:function cT(a,b){this.a=a
this.$ti=b},
Y:function Y(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
k6:function k6(a,b){this.a=a
this.$ti=b},
aq:function aq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cS:function cS(a,b){this.a=a
this.$ti=b},
eL:function eL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cR:function cR(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
mG:function mG(a){this.a=a},
mH:function mH(a){this.a=a},
mI:function mI(a){this.a=a},
ck:function ck(){},
e1:function e1(){},
c(a){throw A.ab(A.k1(a),new Error())},
z(a){throw A.ab(A.rM(a),new Error())},
o9(a){throw A.ab(A.rL(a),new Error())},
pp(a){var s=new A.lM(a)
return s.b=s},
lM:function lM(a){this.a=a
this.b=null},
aG(a,b,c){},
o(a){var s,r,q
if(t.iy.b(a))return a
s=J.a8(a)
r=A.H(s.gt(a),null,!1,t.z)
for(q=0;q<s.gt(a);++q)B.c.i(r,q,s.k(a,q))
return r},
rU(a,b,c){A.aG(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
rV(a){return new Float32Array(a)},
rW(a,b,c){A.aG(a,b,c)
c=B.a.T(a.byteLength-b,4)
return new Float32Array(a,b,c)},
rX(a,b,c){A.aG(a,b,c)
c=B.a.T(a.byteLength-b,2)
return new Int16Array(a,b,c)},
p4(a){return new Int32Array(a)},
rY(a,b,c){A.aG(a,b,c)
c=B.a.T(a.byteLength-b,4)
return new Int32Array(a,b,c)},
p5(a){return new Int8Array(a)},
rZ(a,b,c){A.aG(a,b,c)
return c==null?new Int8Array(a,b):new Int8Array(a,b,c)},
t_(a){return new Uint16Array(a)},
ke(a){return new Uint16Array(A.o(a))},
t0(a,b,c){A.aG(a,b,c)
c=B.a.T(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
t1(a){return new Uint32Array(a)},
t2(a,b,c){A.aG(a,b,c)
if(c==null)c=B.a.T(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
dJ(a){return new Uint8Array(a)},
dK(a){return new Uint8Array(A.o(a))},
t3(a,b,c){A.aG(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
c2(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.mz(b,a))},
iR(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.e(A.wp(a,b,c))
if(b==null)return c
return b},
cV:function cV(){},
eU:function eU(){},
iN:function iN(a){this.a=a},
hQ:function hQ(){},
al:function al(){},
cg:function cg(){},
aX:function aX(){},
eP:function eP(){},
eQ:function eQ(){},
eR:function eR(){},
eS:function eS(){},
eT:function eT(){},
eV:function eV(){},
eW:function eW(){},
eX:function eX(){},
cW:function cW(){},
fF:function fF(){},
fG:function fG(){},
fH:function fH(){},
fI:function fI(){},
nC(a,b){var s=b.c
return s==null?b.c=A.fN(a,"cI",[b.x]):s},
ph(a){var s=a.w
if(s===6||s===7)return A.ph(a.x)
return s===11||s===12},
tr(a){return a.as},
W(a){return A.ma(v.typeUniverse,a,!1)},
wH(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.cn(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
cn(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cn(a1,s,a3,a4)
if(r===s)return a2
return A.pz(a1,r,!0)
case 7:s=a2.x
r=A.cn(a1,s,a3,a4)
if(r===s)return a2
return A.py(a1,r,!0)
case 8:q=a2.y
p=A.e6(a1,q,a3,a4)
if(p===q)return a2
return A.fN(a1,a2.x,p)
case 9:o=a2.x
n=A.cn(a1,o,a3,a4)
m=a2.y
l=A.e6(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.nL(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.e6(a1,j,a3,a4)
if(i===j)return a2
return A.pA(a1,k,i)
case 11:h=a2.x
g=A.cn(a1,h,a3,a4)
f=a2.y
e=A.w2(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.px(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.e6(a1,d,a3,a4)
o=a2.x
n=A.cn(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.nM(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.e(A.fZ("Attempted to substitute unexpected RTI kind "+a0))}},
e6(a,b,c,d){var s,r,q,p,o=b.length,n=A.md(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cn(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
w3(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.md(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cn(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
w2(a,b,c,d){var s,r=b.a,q=A.e6(a,r,c,d),p=b.b,o=A.e6(a,p,c,d),n=b.c,m=A.w3(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.iE()
s.a=q
s.b=o
s.c=m
return s},
j(a,b){a[v.arrayRti]=b
return a},
mt(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.wC(s)
return a.$S()}return null},
wG(a,b){var s
if(A.ph(b))if(a instanceof A.aA){s=A.mt(a)
if(s!=null)return s}return A.b1(a)},
b1(a){if(a instanceof A.M)return A.n(a)
if(Array.isArray(a))return A.ag(a)
return A.nR(J.dj(a))},
ag(a){var s=a[v.arrayRti],r=t.dG
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
n(a){var s=a.$ti
return s!=null?s:A.nR(a)},
nR(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.vo(a,s)},
vo(a,b){var s=a instanceof A.aA?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.uN(v.typeUniverse,s.name)
b.$ccache=r
return r},
wC(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.ma(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
wB(a){return A.c5(A.n(a))},
o0(a){var s=A.mt(a)
return A.c5(s==null?A.b1(a):s)},
nT(a){var s
if(a instanceof A.ck)return A.wt(a.$r,a.fz())
s=a instanceof A.aA?A.mt(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.r1(a).a
if(Array.isArray(a))return A.ag(a)
return A.b1(a)},
c5(a){var s=a.r
return s==null?a.r=new A.iM(a):s},
wt(a,b){var s,r,q=b,p=q.length
if(p===0)return t.aK
if(0>=p)return A.a(q,0)
s=A.fP(v.typeUniverse,A.nT(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.pC(v.typeUniverse,s,A.nT(q[r]))}return A.fP(v.typeUniverse,s,a)},
bu(a){return A.c5(A.ma(v.typeUniverse,a,!1))},
vn(a){var s=this
s.b=A.w0(s)
return s.b(a)},
w0(a){var s,r,q,p,o
if(a===t.K)return A.vy
if(A.dk(a))return A.vC
s=a.w
if(s===6)return A.vj
if(s===1)return A.pQ
if(s===7)return A.vt
r=A.w_(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.dk)){a.f="$i"+q
if(q==="r")return A.vw
if(a===t.m)return A.vv
return A.vB}}else if(s===10){p=A.wo(a.x,a.y)
o=p==null?A.pQ:p
return o==null?A.iQ(o):o}return A.vh},
w_(a){if(a.w===8){if(a===t.p)return A.iT
if(a===t.Y||a===t.q)return A.vx
if(a===t.N)return A.vA
if(a===t.y)return A.mk}return null},
vm(a){var s=this,r=A.vg
if(A.dk(s))r=A.uX
else if(s===t.K)r=A.iQ
else if(A.ed(s)){r=A.vi
if(s===t.w)r=A.uV
else if(s===t.jv)r=A.pL
else if(s===t.fU)r=A.uT
else if(s===t.jh)r=A.pK
else if(s===t.jX)r=A.uU
else if(s===t.mU)r=A.uW}else if(s===t.p)r=A.m
else if(s===t.N)r=A.c0
else if(s===t.y)r=A.pJ
else if(s===t.q)r=A.nN
else if(s===t.Y)r=A.iP
else if(s===t.m)r=A.bE
s.a=r
return s.a(a)},
vh(a){var s=this
if(a==null)return A.ed(s)
return A.qg(v.typeUniverse,A.wG(a,s),s)},
vj(a){if(a==null)return!0
return this.x.b(a)},
vB(a){var s,r=this
if(a==null)return A.ed(r)
s=r.f
if(a instanceof A.M)return!!a[s]
return!!J.dj(a)[s]},
vw(a){var s,r=this
if(a==null)return A.ed(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.M)return!!a[s]
return!!J.dj(a)[s]},
vv(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.M)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
pP(a){if(typeof a=="object"){if(a instanceof A.M)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
vg(a){var s=this
if(a==null){if(A.ed(s))return a}else if(s.b(a))return a
throw A.ab(A.pM(a,s),new Error())},
vi(a){var s=this
if(a==null||s.b(a))return a
throw A.ab(A.pM(a,s),new Error())},
pM(a,b){return new A.e3("TypeError: "+A.pq(a,A.aH(b,null)))},
wj(a,b,c,d){if(A.qg(v.typeUniverse,a,b))return a
throw A.ab(A.uF("The type argument '"+A.aH(a,null)+"' is not a subtype of the type variable bound '"+A.aH(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
pq(a,b){return A.jn(a)+": type '"+A.aH(A.nT(a),null)+"' is not a subtype of type '"+b+"'"},
uF(a){return new A.e3("TypeError: "+a)},
bd(a,b){return new A.e3("TypeError: "+A.pq(a,b))},
vt(a){var s=this
return s.x.b(a)||A.nC(v.typeUniverse,s).b(a)},
vy(a){return a!=null},
iQ(a){if(a!=null)return a
throw A.ab(A.bd(a,"Object"),new Error())},
vC(a){return!0},
uX(a){return a},
pQ(a){return!1},
mk(a){return!0===a||!1===a},
pJ(a){if(!0===a)return!0
if(!1===a)return!1
throw A.ab(A.bd(a,"bool"),new Error())},
uT(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.ab(A.bd(a,"bool?"),new Error())},
iP(a){if(typeof a=="number")return a
throw A.ab(A.bd(a,"double"),new Error())},
uU(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ab(A.bd(a,"double?"),new Error())},
iT(a){return typeof a=="number"&&Math.floor(a)===a},
m(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.ab(A.bd(a,"int"),new Error())},
uV(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.ab(A.bd(a,"int?"),new Error())},
vx(a){return typeof a=="number"},
nN(a){if(typeof a=="number")return a
throw A.ab(A.bd(a,"num"),new Error())},
pK(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ab(A.bd(a,"num?"),new Error())},
vA(a){return typeof a=="string"},
c0(a){if(typeof a=="string")return a
throw A.ab(A.bd(a,"String"),new Error())},
pL(a){if(typeof a=="string")return a
if(a==null)return a
throw A.ab(A.bd(a,"String?"),new Error())},
bE(a){if(A.pP(a))return a
throw A.ab(A.bd(a,"JSObject"),new Error())},
uW(a){if(a==null)return a
if(A.pP(a))return a
throw A.ab(A.bd(a,"JSObject?"),new Error())},
pT(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aH(a[q],b)
return s},
vK(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.pT(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aH(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
pN(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.j([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.c.C(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aH(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aH(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aH(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aH(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aH(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aH(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aH(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aH(a.x,b)+">"
if(l===8){p=A.w5(a.x)
o=a.y
return o.length>0?p+("<"+A.pT(o,b)+">"):p}if(l===10)return A.vK(a,b)
if(l===11)return A.pN(a,b,null)
if(l===12)return A.pN(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
w5(a){var s=A.qp(a)
if(s!=null)return s
return"minified:"+a},
uO(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
uN(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.ma(a,b,!1)
else if(typeof m=="number"){s=m
r=A.fO(a,5,"#")
q=A.md(s)
for(p=0;p<s;++p)q[p]=r
o=A.fN(a,b,q)
n[b]=o
return o}else return m},
uM(a,b){return A.pE(a.tR,b)},
uL(a,b){return A.pE(a.eT,b)},
ma(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.pB(a,null,b,!1)
r.set(b,s)
return s},
fP(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.pB(a,b,c,!0)
q.set(c,r)
return r},
pC(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.nL(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
pB(a,b,c,d){return A.uC(A.uw(a,b,c,d))},
cm(a,b){b.a=A.vm
b.b=A.vn
return b},
fO(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.bq(null,null)
s.w=b
s.as=c
r=A.cm(a,s)
a.eC.set(c,r)
return r},
pz(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.uJ(a,b,r,c)
a.eC.set(r,s)
return s},
uJ(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.dk(b))if(!(b===t.b||b===t.v))if(s!==6)r=s===7&&A.ed(b.x)
if(r)return b
else if(s===1)return t.b}q=new A.bq(null,null)
q.w=6
q.x=b
q.as=c
return A.cm(a,q)},
py(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.uH(a,b,r,c)
a.eC.set(r,s)
return s},
uH(a,b,c,d){var s,r
if(d){s=b.w
if(A.dk(b)||b===t.K)return b
else if(s===1)return A.fN(a,"cI",[b])
else if(b===t.b||b===t.v)return t.gK}r=new A.bq(null,null)
r.w=7
r.x=b
r.as=c
return A.cm(a,r)},
uK(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.bq(null,null)
s.w=13
s.x=b
s.as=q
r=A.cm(a,s)
a.eC.set(q,r)
return r},
fM(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
uG(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
fN(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.fM(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.bq(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.cm(a,r)
a.eC.set(p,q)
return q},
nL(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.fM(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.bq(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.cm(a,o)
a.eC.set(q,n)
return n},
pA(a,b,c){var s,r,q="+"+(b+"("+A.fM(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.bq(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.cm(a,s)
a.eC.set(q,r)
return r},
px(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.fM(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.fM(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.uG(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.bq(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.cm(a,p)
a.eC.set(r,o)
return o},
nM(a,b,c,d){var s,r=b.as+("<"+A.fM(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.uI(a,b,c,r,d)
a.eC.set(r,s)
return s},
uI(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.md(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cn(a,b,r,0)
m=A.e6(a,c,r,0)
return A.nM(a,n,m,c!==m)}}l=new A.bq(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.cm(a,l)},
uw(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
uC(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.uy(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.pu(a,r,l,k,!1)
else if(q===46)r=A.pu(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.di(a.u,a.e,k.pop()))
break
case 94:k.push(A.uK(a.u,k.pop()))
break
case 35:k.push(A.fO(a.u,5,"#"))
break
case 64:k.push(A.fO(a.u,2,"@"))
break
case 126:k.push(A.fO(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.uA(a,k)
break
case 38:A.uz(a,k)
break
case 63:p=a.u
k.push(A.pz(p,A.di(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.py(p,A.di(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.ux(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.pv(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.uD(a.u,a.e,o)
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
return A.di(a.u,a.e,m)},
uy(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
pu(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.uO(s,o.x)[p]
if(n==null)A.R('No "'+p+'" in "'+A.tr(o)+'"')
d.push(A.fP(s,o,n))}else d.push(p)
return m},
uA(a,b){var s,r=a.u,q=A.pt(a,b),p=b.pop()
if(typeof p=="string")b.push(A.fN(r,p,q))
else{s=A.di(r,a.e,p)
switch(s.w){case 11:b.push(A.nM(r,s,q,a.n))
break
default:b.push(A.nL(r,s,q))
break}}},
ux(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.pt(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.di(p,a.e,o)
q=new A.iE()
q.a=s
q.b=n
q.c=m
b.push(A.px(p,r,q))
return
case-4:b.push(A.pA(p,b.pop(),s))
return
default:throw A.e(A.fZ("Unexpected state under `()`: "+A.y(o)))}},
uz(a,b){var s=b.pop()
if(0===s){b.push(A.fO(a.u,1,"0&"))
return}if(1===s){b.push(A.fO(a.u,4,"1&"))
return}throw A.e(A.fZ("Unexpected extended operation "+A.y(s)))},
pt(a,b){var s=b.splice(a.p)
A.pv(a.u,a.e,s)
a.p=b.pop()
return s},
di(a,b,c){if(typeof c=="string")return A.fN(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.uB(a,b,c)}else return c},
pv(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.di(a,b,c[s])},
uD(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.di(a,b,c[s])},
uB(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.e(A.fZ("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.e(A.fZ("Bad index "+c+" for "+b.E(0)))},
qg(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.ah(a,b,null,c,null)
r.set(c,s)}return s},
ah(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.dk(d))return!0
s=b.w
if(s===4)return!0
if(A.dk(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.ah(a,c[b.x],c,d,e))return!0
q=d.w
p=t.b
if(b===p||b===t.v){if(q===7)return A.ah(a,b,c,d.x,e)
return d===p||d===t.v||q===6}if(d===t.K){if(s===7)return A.ah(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.ah(a,b.x,c,d,e))return!1
return A.ah(a,A.nC(a,b),c,d,e)}if(s===6)return A.ah(a,p,c,d,e)&&A.ah(a,b.x,c,d,e)
if(q===7){if(A.ah(a,b,c,d.x,e))return!0
return A.ah(a,b,c,A.nC(a,d),e)}if(q===6)return A.ah(a,b,c,p,e)||A.ah(a,b,c,d.x,e)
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
if(!A.ah(a,j,c,i,e)||!A.ah(a,i,e,j,c))return!1}return A.pO(a,b.x,c,d.x,e)}if(q===11){if(b===t.dY)return!0
if(p)return!1
return A.pO(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.vu(a,b,c,d,e)}if(o&&q===10)return A.vz(a,b,c,d,e)
return!1},
pO(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.ah(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.ah(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.ah(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.ah(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.ah(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
vu(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.fP(a,b,r[o])
return A.pI(a,p,null,c,d.y,e)}return A.pI(a,b.y,null,c,d.y,e)},
pI(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.ah(a,b[s],d,e[s],f))return!1
return!0},
vz(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.ah(a,r[s],c,q[s],e))return!1
return!0},
ed(a){var s=a.w,r=!0
if(!(a===t.b||a===t.v))if(!A.dk(a))if(s!==6)r=s===7&&A.ed(a.x)
return r},
dk(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
pE(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
md(a){return a>0?new Array(a):v.typeUniverse.sEA},
bq:function bq(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
iE:function iE(){this.c=this.b=this.a=null},
iM:function iM(a){this.a=a},
iC:function iC(){},
e3:function e3(a){this.a=a},
uq(){var s,r,q
if(self.scheduleImmediate!=null)return A.wd()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.eb(new A.lJ(s),1)).observe(r,{childList:true})
return new A.lI(s,r,q)}else if(self.setImmediate!=null)return A.we()
return A.wf()},
ur(a){self.scheduleImmediate(A.eb(new A.lK(t.M.a(a)),0))},
us(a){self.setImmediate(A.eb(new A.lL(t.M.a(a)),0))},
ut(a){t.M.a(a)
A.uE(0,a)},
uE(a,b){var s=new A.m6()
s.jd(a,b)
return s},
vF(a){return new A.ix(new A.ak($.a7,a.m("ak<0>")),a.m("ix<0>"))},
v_(a,b){a.$2(0,null)
b.b=!0
return b.a},
yD(a,b){A.v0(a,b)},
uZ(a,b){b.es(a)},
uY(a,b){b.eu(A.aR(a),A.c6(a))},
v0(a,b){var s,r,q=new A.mg(b),p=new A.mh(b)
if(a instanceof A.ak)a.hg(q,p,t.z)
else{s=t.z
if(a instanceof A.ak)a.il(q,p,s)
else{r=new A.ak($.a7,t.c)
r.a=8
r.c=a
r.hg(q,p,s)}}},
w8(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.a7
return r.h0(r,t.lD.a(new A.mr(s)),t.x,t.p,t.z)},
j6(a){var s
if(t.C.b(a)){s=a.gcI()
if(s!=null)return s}return B.af},
vp(a,b){var s=$.a7
if(s===B.a6)return null
s.ky(s,a,b)
return null},
vq(a,b){if($.a7!==B.a6)A.vp(a,b)
if(b==null)if(t.C.b(a)){b=a.gcI()
if(b==null){A.pe(a,B.af)
b=B.af}}else b=B.af
else if(t.C.b(a))A.pe(a,b)
return new A.b2(a,b)},
nF(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.c;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.ts()
b.dT(new A.b2(new A.bg(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.fV(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.dz()
b.df(n.a)
A.dZ(b,p)
return}b.a^=2
o=b.b
o.cS(o,new A.lS(n,b))},
dZ(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.u,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.fI(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.dZ(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.a7
if(h!==i)$.a7=i
else h=null
d=d.c
if((d&15)===8)new A.lW(q,e,n).$0()
else if(o){if((d&1)!==0)new A.lV(q,j).$0()}else if((d&2)!==0)new A.lU(e,q).$0()
if(h!=null)$.a7=h
d=q.c
if(d instanceof A.ak){p=q.a.$ti
p=p.m("cI<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.dA(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.nF(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.dA(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
vL(a,b){var s=t.f
if(s.b(a))return b.h0(b,s.a(a),t.z,t.K,t.l)
s=t.e
if(s.b(a))return b.h1(b,s.a(a),t.z,t.K)
throw A.e(A.n2(a,"onError",u.c))},
vH(){var s,r
for(s=$.e5;s!=null;s=$.e5){$.fR=null
r=s.b
$.e5=r
if(r==null)$.fQ=null
s.a.$0()}},
w1(){$.nS=!0
try{A.vH()}finally{$.fR=null
$.nS=!1
if($.e5!=null)$.oj().$1(A.q_())}},
pU(a){var s=new A.iy(a),r=$.fQ
if(r==null){$.e5=$.fQ=s
if(!$.nS)$.oj().$1(A.q_())}else $.fQ=r.b=s},
vZ(a){var s,r,q,p=$.e5
if(p==null){A.pU(a)
$.fR=$.fQ
return}s=new A.iy(a)
r=$.fR
if(r==null){s.b=p
$.e5=$.fR=s}else{q=r.b
s.b=q
$.fR=r.b=s
if(q==null)$.fQ=s}},
xR(a,b){A.iU(a,"stream",t.K)
return new A.iK(b.m("iK<0>"))},
vU(a,b){A.vZ(new A.mn(a,b))},
vV(a,b){if(B.a6!==a)b=a.mC(b,t.x)
A.pU(b)},
lJ:function lJ(a){this.a=a},
lI:function lI(a,b,c){this.a=a
this.b=b
this.c=c},
lK:function lK(a){this.a=a},
lL:function lL(a){this.a=a},
m6:function m6(){},
m7:function m7(a,b){this.a=a
this.b=b},
ix:function ix(a,b){this.a=a
this.b=!1
this.$ti=b},
mg:function mg(a){this.a=a},
mh:function mh(a){this.a=a},
mr:function mr(a){this.a=a},
b2:function b2(a,b){this.a=a
this.b=b},
iA:function iA(){},
fz:function fz(a,b){this.a=a
this.$ti=b},
df:function df(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
ak:function ak(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
lP:function lP(a,b){this.a=a
this.b=b},
lT:function lT(a,b){this.a=a
this.b=b},
lS:function lS(a,b){this.a=a
this.b=b},
lR:function lR(a,b){this.a=a
this.b=b},
lQ:function lQ(a,b){this.a=a
this.b=b},
lW:function lW(a,b,c){this.a=a
this.b=b
this.c=c},
lX:function lX(a,b){this.a=a
this.b=b},
lY:function lY(a){this.a=a},
lV:function lV(a,b){this.a=a
this.b=b},
lU:function lU(a,b){this.a=a
this.b=b},
iy:function iy(a){this.a=a
this.b=null},
iK:function iK(a){this.$ti=a},
lG:function lG(){},
lH:function lH(a,b,c){this.a=a
this.b=b
this.c=c},
mn:function mn(a,b){this.a=a
this.b=b},
pr(a,b){var s=a[b]
return s===a?null:s},
nH(a,b,c){if(c==null)a[b]=a
else a[b]=c},
nG(){var s=Object.create(null)
A.nH(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
rN(a,b){return new A.bl(a.m("@<0>").ap(b).m("bl<1,2>"))},
ng(a,b,c){return b.m("@<0>").ap(c).m("k4<1,2>").a(A.q9(a,new A.bl(b.m("@<0>").ap(c).m("bl<1,2>"))))},
E(a,b){return new A.bl(a.m("@<0>").ap(b).m("bl<1,2>"))},
rO(a){return new A.dh(a.m("dh<0>"))},
nh(a){return new A.dh(a.m("dh<0>"))},
nJ(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
eM(a,b,c){var s=A.rN(b,c)
a.bM(0,new A.k7(s,b,c))
return s},
rP(a,b){var s=A.rO(b)
s.cX(0,a)
return s},
nj(a){var s,r
if(A.o2(a))return"{...}"
s=new A.fh("")
try{r={}
B.c.C($.b_,a)
s.a+="{"
r.a=!0
a.bM(0,new A.kb(r,s))
s.a+="}"}finally{if(0>=$.b_.length)return A.a($.b_,-1)
$.b_.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
fA:function fA(){},
e_:function e_(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
fB:function fB(a,b){this.a=a
this.$ti=b},
fC:function fC(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
dh:function dh(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
iH:function iH(a){this.a=a
this.b=null},
fE:function fE(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
k7:function k7(a,b,c){this.a=a
this.b=b
this.c=c},
J:function J(){},
ar:function ar(){},
kb:function kb(a,b){this.a=a
this.b=b},
ci:function ci(){},
fK:function fK(){},
uQ(a,b,c){var s,r,q,p,o=c-b
if(o<=4096)s=$.qQ()
else s=new Uint8Array(o)
for(r=0;r<o;++r){q=b+r
if(!(q<a.length))return A.a(a,q)
p=a[q]
if((p&255)!==p)p=255
s[r]=p}return s},
uP(a,b,c,d){var s=a?$.qP():$.qO()
if(s==null)return null
if(0===c&&d===b.length)return A.pD(s,b)
return A.pD(s,b.subarray(c,d))},
pD(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
uR(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
mc:function mc(){},
mb:function mb(){},
m9:function m9(){},
m8:function m8(){},
dm:function dm(){},
h7:function h7(){},
h9:function h9(){},
hN:function hN(){},
k3:function k3(){},
k2:function k2(a){this.a=a},
iq:function iq(){},
ir:function ir(a){this.a=a},
iO:function iO(a){this.a=a
this.b=16
this.c=0},
rl(a,b){a=A.ab(a,new Error())
if(a==null)a=A.iQ(a)
a.stack=b.E(0)
throw a},
H(a,b,c,d){var s,r=c?J.hH(a,d):J.p_(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
dI(a,b,c){var s,r,q=A.j([],c.m("q<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.K)(a),++r)B.c.C(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
u(a,b){var s,r
if(Array.isArray(a))return A.j(a.slice(0),b.m("q<0>"))
s=A.j([],b.m("q<0>"))
for(r=J.fX(a);r.H();)B.c.C(s,r.gS())
return s},
p3(a,b,c){var s,r=J.hH(a,c)
for(s=0;s<a;++s)B.c.i(r,s,b.$1(s))
return r},
ig(a,b,c){var s,r,q,p,o
A.d9(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.e(A.at(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.pd(b>0||c<o?p.slice(b,c):p)}if(t.hD.b(a))return A.tt(a,b,c)
if(r)a=J.r4(a,c)
if(b>0)a=J.r3(a,b)
s=A.u(a,t.p)
return A.pd(s)},
tt(a,b,c){var s=a.length
if(b>=s)return""
return A.tl(a,b,c==null||c>s?s:c)},
pi(a,b,c){var s=J.fX(b)
if(!s.H())return a
if(c.length===0){do a+=A.y(s.gS())
while(s.H())}else{a+=A.y(s.gS())
while(s.H())a=a+c+A.y(s.gS())}return a},
ts(){return A.c6(new Error())},
rj(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
oG(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
h8(a){if(a>=10)return""+a
return"0"+a},
jn(a){if(typeof a=="number"||A.mk(a)||a==null)return J.ef(a)
if(typeof a=="string")return JSON.stringify(a)
return A.pc(a)},
rm(a,b){A.iU(a,"error",t.K)
A.iU(b,"stackTrace",t.l)
A.rl(a,b)},
fZ(a){return new A.fY(a)},
aU(a,b){return new A.bg(!1,null,b,a)},
n2(a,b,c){return new A.bg(!0,a,b,c)},
tq(a){var s=null
return new A.bS(s,s,!1,s,s,a)},
nB(a,b){return new A.bS(null,null,!0,a,b,"Value not in range")},
at(a,b,c,d,e){return new A.bS(b,c,!0,a,d,"Invalid value")},
bp(a,b,c){if(0>a||a>c)throw A.e(A.at(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.at(b,a,c,"end",null))
return b}return c},
d9(a,b){if(a<0)throw A.e(A.at(a,0,null,b,null))
return a},
nb(a,b,c,d,e){return new A.hs(b,!0,a,e,"Index out of range")},
br(a){return new A.fk(a)},
pl(a){return new A.io(a)},
kM(a){return new A.dT(a)},
aB(a){return new A.h5(a)},
oL(a,b,c){return new A.bw(a,b,c)},
rH(a,b,c){var s,r
if(A.o2(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.j([],t.s)
B.c.C($.b_,a)
try{A.vD(a,s)}finally{if(0>=$.b_.length)return A.a($.b_,-1)
$.b_.pop()}r=A.pi(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
nd(a,b,c){var s,r
if(A.o2(a))return b+"..."+c
s=new A.fh(b)
B.c.C($.b_,a)
try{r=s
r.a=A.pi(r.a,a,", ")}finally{if(0>=$.b_.length)return A.a($.b_,-1)
$.b_.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
vD(a,b){var s,r,q,p,o,n,m,l=a.gJ(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.H())return
s=A.y(l.gS())
B.c.C(b,s)
k+=s.length+2;++j}if(!l.H()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gS();++j
if(!l.H()){if(j<=4){B.c.C(b,A.y(p))
return}r=A.y(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gS();++j
for(;l.H();p=o,o=n){n=l.gS();++j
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
kh(a,b,c,d){var s
if(B.G===c){s=J.aS(a)
b=J.aS(b)
return A.kN(A.bT(A.bT($.j3(),s),b))}if(B.G===d){s=J.aS(a)
b=J.aS(b)
c=J.aS(c)
return A.kN(A.bT(A.bT(A.bT($.j3(),s),b),c))}s=J.aS(a)
b=J.aS(b)
c=J.aS(c)
d=J.aS(d)
d=A.kN(A.bT(A.bT(A.bT(A.bT($.j3(),s),b),c),d))
return d},
p(a){var s,r,q=$.j3()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.K)(a),++r)q=A.bT(q,J.aS(a[r]))
return A.kN(q)},
cD:function cD(a,b,c){this.a=a
this.b=b
this.c=c},
lN:function lN(){},
Z:function Z(){},
fY:function fY(a){this.a=a},
bC:function bC(){},
bg:function bg(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bS:function bS(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
hs:function hs(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
fk:function fk(a){this.a=a},
io:function io(a){this.a=a},
dT:function dT(a){this.a=a},
h5:function h5(a){this.a=a},
hS:function hS(){},
fg:function fg(){},
lO:function lO(a){this.a=a},
bw:function bw(a,b,c){this.a=a
this.b=b
this.c=c},
f:function f(){},
cf:function cf(a,b,c){this.a=a
this.b=b
this.$ti=c},
as:function as(){},
M:function M(){},
iL:function iL(){},
fh:function fh(a){this.a=a},
hb:function hb(a,b){this.a=a
this.$ti=b},
kf:function kf(a){this.a=a},
v7(a,b,c){t.Z.a(a)
if(A.m(c)>=1)return a.$1(b)
return a.$0()},
pS(a){return a==null||A.mk(a)||typeof a=="number"||typeof a=="string"||t.jx.b(a)||t.D.b(a)||t.nn.b(a)||t.m6.b(a)||t.hM.b(a)||t.bW.b(a)||t.W.b(a)||t.pk.b(a)||t.kI.b(a)||t.lo.b(a)||t.fW.b(a)},
o3(a){if(A.pS(a))return a
return new A.mK(new A.e_(t.mp)).$1(a)},
wQ(a,b){var s=new A.ak($.a7,b.m("ak<0>")),r=new A.fz(s,b.m("fz<0>"))
a.then(A.eb(new A.mO(r,b),1),A.eb(new A.mP(r),1))
return s},
pR(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
q6(a){if(A.pR(a))return a
return new A.my(new A.e_(t.mp)).$1(a)},
mK:function mK(a){this.a=a},
mO:function mO(a,b){this.a=a
this.b=b},
mP:function mP(a){this.a=a},
my:function my(a){this.a=a},
n8(a,b){var s=new A.jD()
s.iV(a,b)
return s},
jD:function jD(){this.a=$
this.b=0
this.c=2147483647},
eD:function eD(a,b){this.a=a
this.b=b},
ht:function ht(a,b,c,d,e){var _=this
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
e2:function e2(a,b){this.a=a
this.b=b},
lF:function lF(){},
qr(a){return B.mx},
mf:function mf(a){this.a=a},
rk(a,b,c,d,e,f){var s=A.nI(),r=A.nI(),q=A.nI(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.jk(a,e,s,r,q,p,o,n)
s.l0(d,b,c,f)
s.ko(B.ab)
return s},
oH(a,b,c,d){var s,r=b*2,q=a.length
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
nI(){return new A.m_()},
uu(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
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
n=A.uv(n,m)
a.$flags&2&&A.b(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
uv(a,b){var s,r=0
do{s=A.aQ(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.aQ(r,1)},
ps(a){var s,r
if(a<256){s=$.ok()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.ok()
r=256+A.aQ(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
nK(a,b,c,d,e){return new A.m5(a,b,c,d,e)},
aQ(a,b){if(a>=0)return B.a.aR(a,b)
else return B.a.aR(a,b)+B.a.P(2,(~b>>>0)+65536&65535)},
dY:function dY(a,b){this.a=a
this.b=b},
jk:function jk(a,b,c,d,e,f,g,h){var _=this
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
_.bo=_.b4=_.bX=_.cn=_.bL=_.b1=_.bK=_.y2=_.y1=_.xr=$},
bc:function bc(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
m_:function m_(){this.c=this.b=this.a=$},
m5:function m5(a,b,c,d,e){var _=this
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
lE:function lE(){},
az(a){return new A.eg(a,null,null)},
n1(a){return new A.j5(a,null,null)},
eg:function eg(a,b,c){this.a=a
this.b=b
this.c=c},
j5:function j5(a,b,c){this.a=a
this.b=b
this.c=c},
ei:function ei(a,b){this.a=a
this.b=b},
oX(a,b,c){return new A.cN(a.b,a.c+b,c,a.a)},
cN:function cN(a,b,c,d){var _=this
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
nc(a,b,c,d){var s=new A.dA(b)
s.eW(a,b,c,d)
return s},
dA:function dA(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
cO:function cO(){},
t4(a,b){var s=b==null?32768:b
return new A.hU(new Uint8Array(s),a)},
hU:function hU(a,b){this.b=0
this.c=a
this.a=b},
eZ:function eZ(){},
ow(a,b,c){var s,r,q,p,o,n,m
if(b<1||b>9||c<1||c>9)throw A.e(new A.j8("BlurHash components must be between 1 and 9."))
s=a.aS(B.e)
r=J.bN(c,t.fh)
for(q=t.O,p=0;p<c;++p)r[p]=A.H(b,new A.bF(0,0,0),!1,q)
for(o=0;o<c;++o)for(q=o===0,n=0;n<b;++n){m=n===0&&q?1:2
if(!(o<r.length))return A.a(r,o)
B.c.i(r[o],n,A.vI(s,n,o,m))}q=A.vd(r)
if(0>=r.length)return A.a(r,0)
return new A.j7(q)},
vd(a){var s,r,q,p,o,n,m,l=a.length
if(0>=l)return A.a(a,0)
s=a[0].length
r=A.H(s*l,new A.bF(0,0,0),!1,t.O)
for(q=0,p=0;p<l;++p)for(o=0;o<s;++o,q=n){n=q+1
if(!(p<a.length))return A.a(a,p)
m=a[p]
if(!(o<m.length))return A.a(m,o)
B.c.i(r,q,m[o])}return A.ve(r,s,l)},
ve(a,b,c){var s,r,q,p,o,n,m,l,k=B.c.gi5(a),j=A.dU(a,1,null,A.ag(a).c).nx(0),i=A.iW(b-1+(c-1)*9,1)
if(j.length!==0){s=A.ag(j)
r=Math.max(0,Math.min(82,B.b.b5(new A.bm(j,s.m("D(1)").a(A.wh()),s.m("bm<1,D>")).eB(0,B.d4)*166-0.5)))
q=(r+1)/166
i+=A.iW(r,1)}else{i+=A.iW(0,1)
q=1}i+=A.iW((A.o4(k.a)<<16>>>0)+(A.o4(k.b)<<8>>>0)+A.o4(k.c),4)
for(s=j.length,p=0;p<j.length;j.length===s||(0,A.K)(j),++p,i=l){o=j[p]
n=o.a/q
m=o.b/q
l=o.c/q
l=i+A.iW(B.b.b5(Math.max(0,Math.min(18,Math.pow(Math.abs(n),0.5)*J.n_(n)*9+9.5)))*19*19+B.b.b5(Math.max(0,Math.min(18,Math.pow(Math.abs(m),0.5)*J.n_(m)*9+9.5)))*19+B.b.b5(Math.max(0,Math.min(18,Math.pow(Math.abs(l),0.5)*J.n_(l)*9+9.5))),2)}return i.charCodeAt(0)==0?i:i},
vG(a){t.O.a(a)
return Math.max(Math.abs(a.a),Math.max(Math.abs(a.b),Math.abs(a.c)))},
vI(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=null,i=0,h=0,g=0
if(a.ga0()>=3)for(s=a.a,s=s.gJ(s),r=3.141592653589793*c,q=3.141592653589793*b;s.H();){p=s.gS()
o=p.gbb()
n=a.a
n=n==null?j:n.a
if(n==null)n=0
n=Math.cos(q*o/n)
o=p.gb6()
m=a.a
m=m==null?j:m.b
if(m==null)m=0
l=d*n*Math.cos(r*o/m)
i+=l*A.mQ(A.m(p.gq()))
h+=l*A.mQ(A.m(p.gv()))
g+=l*A.mQ(A.m(p.gB()))}else for(s=a.a,s=s.gJ(s),r=3.141592653589793*c,q=3.141592653589793*b;s.H();){p=s.gS()
o=p.gbb()
n=a.a
n=n==null?j:n.a
if(n==null)n=0
n=Math.cos(q*o/n)
o=p.gb6()
m=a.a
m=m==null?j:m.b
if(m==null)m=0
m=d*n*Math.cos(r*o/m)*A.mQ(A.m(p.gq()))
i+=m
h+=m
g+=m}k=1/(a.gK()*a.gI())
return new A.bF(i*k,h*k,g*k)},
j7:function j7(a){this.a=a},
j8:function j8(a){this.a=a},
mQ(a){var s=a/255
if(s<=0.04045)return s/12.92
return Math.pow((s+0.055)/1.055,2.4)},
o4(a){var s=B.b.G(a,0,1)
if(s<=0.0031308)return B.b.h(s*12.92*255+0.5)
return B.b.h((1.055*Math.pow(s,0.4166666666666667)-0.055)*255+0.5)},
bF:function bF(a,b,c){this.a=a
this.b=b
this.c=c},
jh:function jh(a,b){this.a=a
this.b=b},
X:function X(a){this.a=-1
this.b=a},
cr:function cr(a){this.a=a},
rg(a,b,c,d){var s=new Float32Array(4)
s[0]=a
s[1]=b
s[2]=c
s[3]=d
return new A.cs(s)},
cs:function cs(a){this.a=a},
ct:function ct(a){this.a=a},
cu:function cu(a){this.a=a},
cv:function cv(a){this.a=a},
cw:function cw(a){this.a=a},
cy:function cy(a,b){this.a=a
this.b=b},
cz:function cz(a){this.a=a},
cA:function cA(a,b){this.a=a
this.b=b},
cB:function cB(a){this.a=a},
cC:function cC(a,b){this.a=a
this.b=b},
rh(a,b,c){var s=new A.ej(new Uint8Array(3))
s.iP(a,b,c)
return s},
oE(a,b,c,d){var s=new A.cx(new Uint8Array(4))
s.iQ(a,b,c,d)
return s},
bh:function bh(a){this.a=a},
ej:function ej(a){this.a=a},
cx:function cx(a){this.a=a},
ek:function ek(a){this.a=a},
h6:function h6(a){this.a=a},
ec(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.cs.k(0,c)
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
case 1:return B.b.h(B.b.G(a,0,1)*3)
case 2:return B.b.h(B.b.G(a,0,1)*15)
case 3:return B.b.h(B.b.G(a,0,1)*255)
case 4:return B.b.h(B.b.G(a,0,1)*65535)
case 5:return B.b.h(B.b.G(a,0,1)*4294967295)
case 6:return B.b.h(a<0?B.b.G(a,-1,1)*128:B.b.G(a,-1,1)*127)
case 7:return B.b.h(a<0?B.b.G(a,-1,1)*32768:B.b.G(a,-1,1)*32767)
case 8:return B.b.h(a<0?B.b.G(a,-1,1)*2147483648:B.b.G(a,-1,1)*2147483647)
case 9:case 10:case 11:return a}break}},
av:function av(a,b){this.a=a
this.b=b},
es:function es(a,b){this.a=a
this.b=b},
h_:function h_(a,b){this.a=a
this.b=b},
dr(a){var s,r=new A.b4(A.E(t.N,t.P))
r.iW(a)
s=a==null?null:a.b
if(s!=null)r.b=new Uint8Array(A.o(s))
return r},
n3(a){var s=new A.b4(A.E(t.N,t.P))
s.bv(a)
return s},
b4:function b4(a){this.b=null
this.c=0
this.a=a},
iD:function iD(a,b){this.a=a
this.b=b},
i(a,b,c){return new A.ha(a,b)},
ha:function ha(a,b){this.a=a
this.b=b},
aN:function aN(a){this.a=a},
jJ:function jJ(a){this.a=a},
oN(a){var s=new A.aD(A.E(t.p,t.r),new A.aN(A.E(t.N,t.P)))
s.hW(a)
return s},
aD:function aD(a,b){this.a=a
this.b=b},
jK:function jK(a){this.a=a},
jL:function jL(a){this.a=a},
rB(a){var s=new Uint16Array(1)
s[0]=a
return new A.bL(s)},
oU(a,b){var s=new A.bL(new Uint16Array(b))
s.j0(a,b)
return s},
jM(a){var s=new Uint32Array(1)
s[0]=a
return new A.b5(s)},
oP(a,b){var s=new A.b5(new Uint32Array(b))
s.iY(a,b)
return s},
oQ(a,b){var s,r=J.bN(b,t.i)
for(s=0;s<b;++s)r[s]=new A.b9(a.l(),a.l())
return new A.bx(r)},
oT(a,b){var s=new A.bK(new Int16Array(b))
s.j_(a,b)
return s},
oR(a,b){var s=new A.bJ(new Int32Array(b))
s.iZ(a,b)
return s},
oS(a,b){var s,r,q,p,o=J.bN(b,t.i)
for(s=0;s<b;++s){r=a.l()
q=$.V()
q.$flags&2&&A.b(q)
q[0]=r
r=$.ae()
if(0>=r.length)return A.a(r,0)
p=r[0]
q[0]=a.l()
o[s]=new A.b9(p,r[0])}return new A.bz(o)},
oV(a,b){var s=new A.cb(new Float32Array(b))
s.j1(a,b)
return s},
oO(a,b){var s=new A.ca(new Float64Array(b))
s.iX(a,b)
return s},
an:function an(a,b){this.a=a
this.b=b},
a9:function a9(){},
bk:function bk(a){this.a=a},
cK:function cK(a){this.a=a},
bL:function bL(a){this.a=a},
b5:function b5(a){this.a=a},
bx:function bx(a){this.a=a},
by:function by(a){this.a=a},
bK:function bK(a){this.a=a},
bJ:function bJ(a){this.a=a},
bz:function bz(a){this.a=a},
cb:function cb(a){this.a=a},
ca:function ca(a){this.a=a},
cc:function cc(a){this.a=a},
cL:function cL(a){this.a=a},
q8(c7,c8,c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6=null
if(c7.gai())c7=A.oc(c7)
if(c8===B.be)return c9.eF(c7)
if(B.cr.ad(c8))return A.wq(c7,c9,c8,d1)
s=B.ly.k(0,c8)
s.toString
r=c7.gI()
q=c7.gK()
p=c9.gO()
o=A.Q(c6,c6,B.e,0,B.j,r,c6,0,1,p,B.e,q,!1)
n=!1
if(c7.gL()===B.e)if(!c7.gai()){m=c7.ga0()>=3
n=m}l=c7.ga0()
k=n?new Uint8Array(A.o(c7.X())):c6
j=o.X()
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
m=A.j([],t.n)
for(a4=0;a4<a3;++a4)m.push(s[a4][0])
a5=new Float64Array(A.o(m))
m=t.t
h=A.j([],m)
for(a4=0;a4<a3;++a4)h.push(B.b.h(s[a4][1]))
a6=new Int32Array(A.o(h))
h=A.j([],m)
for(a4=0;a4<a3;++a4)h.push(B.b.h(s[a4][2]))
a7=new A.mB(k,q,l,c9,j,i,a3,a6,new Int32Array(A.o(h)),r,a5)
a8=new A.mC(n?c7:A.aw(c7,!1,!1),c9,o,p,s,q,r)
a9=n?a7:a8
if(d0===B.dr){b0=q+r-1
for(b1=q-1,b2=0;b2<b0;++b2){b3=b2<r?0:b2-r+1
b4=b2<q?b2:b1
if((b2&1)===0)for(b5=b3;b5<=b4;++b5)a9.$3(b5,b2-b5,1)
else for(b5=b4;b5>=b3;--b5)a9.$3(b5,b2-b5,1)}return o}if(d0===B.ds){b6=Math.max(q,r)
for(b7=1;b7<b6;)b7=b7<<1>>>0
b8=A.j([0,0],m)
b9=b7*b7
for(b2=0;b2<b9;++b2){A.vl(b7,b2,b8)
s=b8[0]
if(s<q&&b8[1]<r)a9.$3(s,b8[1],1)}return o}c0=d0===B.dq
c1=c0?-1:1
for(c2=q-1,c3=0;c3<r;++c3){if(c0)c1*=-1
s=c1===1
c4=s?0:c2
c5=s?q:0
for(b5=c4;b5!==c5;b5+=c1)a9.$3(b5,c3,c1)}return o},
wq(a,b,c,d){var s,r,q,p,o,n,m,l,k=null,j=B.cr.k(0,c),i=j.length,h=a.gI(),g=a.gK(),f=A.Q(k,k,B.e,0,B.j,h,k,0,1,b.gO(),B.e,g,!1)
for(s=0;s<h;++s){r=j[B.a.a7(s,i)]
for(q=r.length,p=0;p<g;++p){o=a.a
n=o==null?k:o.R(p,s,k)
if(n==null)n=new A.F()
o=B.a.a7(p,i)
if(!(o<q))return A.a(r,o)
m=(r[o]-0.5)*255*d
l=b.dN(B.b.a5(B.b.G(n.k(0,0)+m,0,255)),B.b.a5(B.b.G(n.k(0,1)+m,0,255)),B.b.a5(B.b.G(n.k(0,2)+m,0,255)))
o=f.a
if(o!=null)o.aQ(p,s,l)}}return f},
vl(a,b,c){var s,r,q,p,o,n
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
aM:function aM(a,b){this.a=a
this.b=b},
dq:function dq(a,b){this.a=a
this.b=b},
mB:function mB(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
mC:function mC(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
au(a,b,c,d){var s
if(d)s=a<0||b<0
else s=a<1||b<1
if(s)throw A.e(A.k("Invalid image dimensions "+a+"x"+b))
if(c>0&&b!==0&&a>B.a.U(c,b))throw A.e(A.k("Image dimensions "+a+"x"+b+" exceed the maximum of "+c+" pixels"))},
wO(a){return a<=4?1:B.a.T(a+3,4)},
nV(a,b,c,d){var s=A.wO(c),r=!1
if(d>0)if(s>1)if(a>0)if(b>0)if(!(b!==0&&a>B.a.U(d,b)))r=s!==0&&a*b>B.a.U(d,s)
else r=!0
if(r)throw A.e(A.k("Image of "+a+"x"+b+" with "+c+" samples a pixel exceeds the maximum of "+d+" pixels"))},
bQ:function bQ(a,b){this.a=a
this.b=b
this.c=0},
ox(a){var s,r,q=new A.je()
if(!A.oy(a))A.R(A.k("Not a bitmap file."))
a.d+=2
s=a.l()
r=$.V()
r.$flags&2&&A.b(r)
r[0]=s
s=$.ae()
if(0>=s.length)return A.a(s,0)
a.d+=4
r[0]=a.l()
q.b=s[0]
return q},
oy(a){if(a.c-a.d<2)return!1
return A.v(a,null,0).p()===19778},
r7(a,b){var s,r,q,p,o=b==null?A.ox(a):b,n=a.d,m=a.l(),l=a.l(),k=$.V()
k.$flags&2&&A.b(k)
k[0]=l
l=$.ae()
if(0>=l.length)return A.a(l,0)
s=l[0]
k[0]=a.l()
l=l[0]
r=a.p()
q=a.p()
p=a.l()
if(p>=14)A.R(A.k("Unsupported BMP compression type: "+p))
if(!(p<14))return A.a(B.aA,p)
p=B.aA[p]
a.l()
k[0]=a.l()
k[0]=a.l()
k=a.l()
a.l()
n=new A.b3(o,s,l,m,r,q,p,k,n)
n.eU(a,b)
return n},
am:function am(a,b){this.a=a
this.b=b},
je:function je(){this.b=$},
b3:function b3(a,b,c,d,e,f,g,h,i){var _=this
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
r6(a,b){return new A.h0(a,b==null?268435456:b)},
h0:function h0(a,b){var _=this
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
jl:function jl(a,b){var _=this
_.a=$
_.b=null
_.c=a
_.d=b},
jd:function jd(){},
ji:function ji(){},
N:function N(){},
jj:function jj(){},
jm:function jm(){},
hc:function hc(){},
eE:function eE(a,b,c,d){var _=this
_.r=a
_.w=b
_.x=c
_.b=_.a=0
_.c=d},
cH:function cH(a,b){this.a=a
this.b=b},
cG:function cG(a,b){this.a=a
this.b=b},
hd:function hd(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
oI(a,b,c,d){var s,r
switch(a.a){case 1:return new A.hA(c,b)
case 2:return new A.eF(c,d==null?1:d,b)
case 3:return new A.eF(c,d==null?16:d,b)
case 4:s=d==null?32:d
r=new A.hy(c,s,b)
r.j4(b,c,s)
return r
case 5:return new A.hz(c,d==null?16:d,b)
case 6:return new A.eE(c,d==null?32:d,!1,b)
case 7:return new A.eE(c,d==null?32:d,!0,b)
default:throw A.e(A.k("Invalid compression type: "+a.E(0)))}},
bj:function bj(a,b){this.a=a
this.b=b},
bG:function bG(){},
hw:function hw(){},
rq(a,b,c,d){var s,r,q,p,o,n,m,l
if(b===0){if(d!==0)throw A.e(A.k("Incomplete huffman data"))
return}s=a.d
r=a.l()
q=a.l()
a.d+=4
p=a.l()
o=!0
if(r<65537)o=q>=65537
if(o)throw A.e(A.k("Invalid huffman table size"))
a.d+=4
n=A.H(65537,0,!1,t.p)
m=J.aj(16384,t.ho)
for(l=0;l<16384;++l)m[l]=new A.he()
A.rr(a,b-20,r,q,n)
if(p>8*(b-(a.d-s)))throw A.e(A.k("Error in header for Huffman-encoded data (invalid number of bits)."))
A.rn(n,r,q,m)
A.rp(n,m,a,p,q,d,c)},
rp(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j="Error in Huffman-encoded data (invalid code).",i=A.j([0,0],t.t),h=c.d+B.a.T(d+7,8)
for(s=b.length,r=0;c.d<h;){A.n4(i,c)
while(q=i[1],q>=14){p=B.a.aR(i[0],q-14)&16383
if(!(p<s))return A.a(b,p)
o=b[p]
p=o.a
if(p!==0){B.c.i(i,1,q-p)
r=A.n5(o.b,e,i,c,g,r,f)}else{if(o.c==null)throw A.e(A.k(j))
for(n=0;n<o.b;++n){q=o.c
if(!(n<q.length))return A.a(q,n)
q=q[n]
if(!(q<65537))return A.a(a,q)
m=a[q]&63
for(;;){q=i[1]
if(!(q<m&&c.d<h))break
A.n4(i,c)}if(q>=m){p=o.c
if(!(n<p.length))return A.a(p,n)
p=p[n]
if(!(p<65537))return A.a(a,p)
q-=m
if(a[p]>>>6===(B.a.aR(i[0],q)&B.a.P(1,m)-1)>>>0){B.c.i(i,1,q)
q=o.c
if(!(n<q.length))return A.a(q,n)
l=A.n5(q[n],e,i,c,g,r,f)
r=l
break}}}if(n===o.b)throw A.e(A.k(j))}}}k=8-d&7
B.c.i(i,0,B.a.j(i[0],k))
B.c.i(i,1,i[1]-k)
while(q=i[1],q>0){p=B.a.W(i[0],14-q)&16383
if(!(p<s))return A.a(b,p)
o=b[p]
p=o.a
if(p!==0){B.c.i(i,1,q-p)
r=A.n5(o.b,e,i,c,g,r,f)}else throw A.e(A.k(j))}if(r!==f)throw A.e(A.k("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
n5(a,b,c,d,e,f,g){var s,r,q,p,o,n,m="Error in Huffman-encoded data (decoded data are longer than expected)."
if(a===b){if(c[1]<8)A.n4(c,d)
B.c.i(c,1,c[1]-8)
s=B.a.aR(c[0],c[1])&255
if(f+s>g)throw A.e(A.k(m))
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
e[f]=a}else throw A.e(A.k(m))
f=n}return f},
rn(a,b,c,d){var s,r,q,p,o,n,m,l,k="Error in Huffman-encoded data (invalid code table entry)."
for(s=d.length,r=t.t;b<=c;++b){if(!(b<65537))return A.a(a,b)
q=a[b]
p=q>>>6
o=q&63
if(B.a.av(p,o)!==0)throw A.e(A.k(k))
if(o>14){q=B.a.a3(p,o-14)
if(!(q<s))return A.a(d,q)
n=d[q]
if(n.a!==0)throw A.e(A.k(k));++n.b
q=n.c
if(q==null){q=A.j([],r)
n.snk(q)}B.c.C(q,b)}else if(o!==0){q=14-o
m=B.a.W(p,q)
if(!(m<s))return A.a(d,m)
for(l=B.a.W(1,q);l>0;--l,++m){if(!(m<s))return A.a(d,m)
n=d[m]
if(n.a!==0||n.c!=null)throw A.e(A.k(k))
n.a=o
n.b=b}}}},
rr(a,b,c,d,e){var s,r,q,p,o,n="Error in Huffman-encoded data (unexpected end of code table data).",m="Error in Huffman-encoded data (code table is longer than expected).",l=a.d,k=A.j([0,0],t.t)
for(s=d+1;c<=d;++c){if(a.d-l>b)throw A.e(A.k(n))
r=A.oJ(6,k,a)
B.c.i(e,c,r)
if(r===63){if(a.d-l>b)throw A.e(A.k(n))
q=A.oJ(8,k,a)+6
if(c+q>s)throw A.e(A.k(m))
for(;p=q-1,q!==0;q=p,c=o){o=c+1
B.c.i(e,c,0)}--c}else if(r>=59){q=r-59+2
if(c+q>s)throw A.e(A.k(m))
for(;p=q-1,q!==0;q=p,c=o){o=c+1
B.c.i(e,c,0)}--c}}A.ro(e)},
ro(a){var s,r,q,p,o,n=A.H(59,0,!1,t.p)
for(s=0;s<65537;++s){r=a[s]
if(!(r<59))return A.a(n,r)
B.c.i(n,r,n[r]+1)}for(q=0,s=58;s>0;--s,q=p){p=q+n[s]>>>1
B.c.i(n,s,q)}for(s=0;s<65537;++s){o=a[s]
if(o>0){if(!(o<59))return A.a(n,o)
r=n[o]
B.c.i(n,o,r+1)
B.c.i(a,s,(o|r<<6)>>>0)}}},
n4(a,b){B.c.i(a,0,(a[0]<<8|b.F())>>>0)
B.c.i(a,1,a[1]+8>>>0)},
oJ(a,b,c){var s
while(s=b[1],s<a){B.c.i(b,0,(b[0]<<8|J.d(c.a,c.d++))>>>0)
B.c.i(b,1,b[1]+8>>>0)}B.c.i(b,1,s-a)
return(B.a.aR(b[0],b[1])&B.a.P(1,a)-1)>>>0},
he:function he(){this.b=this.a=0
this.c=null},
rs(a){var s
if(a.length<8)return!1
s=A.w(a,!1,null,0)
if(s.l()!==20000630)return!1
if(s.F()!==2)return!1
if((s.bw()&4294967289)>>>0!==0)return!1
return!0},
hf:function hf(a){var _=this
_.b=_.a=0
_.c=a
_.d=null
_.e=$},
oY(a,b,c,d){var s=new A.hx(a,A.j([],t.a_),A.E(t.N,t.iW),B.bh,b)
s.iT(a,b,c,d)
return s},
eo:function eo(){},
js:function js(a,b){this.a=a
this.b=b},
hx:function hx(a,b,c,d,e){var _=this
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
hy:function hy(a,b,c){var _=this
_.r=null
_.w=a
_.x=b
_.y=$
_.z=null
_.b=_.a=0
_.c=c},
fJ:function fJ(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
hz:function hz(a,b,c){var _=this
_.r=a
_.w=b
_.x=null
_.b=_.a=0
_.c=c},
hA:function hA(a,b){var _=this
_.r=null
_.w=a
_.b=_.a=0
_.c=b},
eF:function eF(a,b,c){var _=this
_.w=a
_.x=b
_.y=null
_.b=_.a=0
_.c=c},
jo:function jo(a){this.a=null
this.b=a},
jr:function jr(a,b){this.a=a
this.b=b},
jp:function jp(a,b){this.a=a
this.b=b},
jq:function jq(a,b,c){this.a=a
this.b=b
this.c=c},
hh:function hh(){this.b=this.a=0},
hg:function hg(a){this.b=this.a=null
this.c=a},
jt:function jt(a,b){this.a=a
this.b=b},
ju:function ju(){},
n6(a){var s=new Uint8Array(a*3)
return new A.eu(A.rz(a),a,null,new A.aY(s,a,3))},
ry(a){return new A.eu(a.a,a.b,a.c,A.p6(a.d))},
rz(a){var s
for(s=1;s<=8;++s)if(B.a.P(1,s)>=a)return s
return 0},
eu:function eu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ev:function ev(){},
hB:function hB(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.x=-1
_.y=$},
c8:function c8(a){var _=this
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
oM(a){var s,r,q,p
if(a.p()!==0)return null
s=a.p()
if(s>=3)return null
if(B.e_[s]===B.bj)return null
r=a.p()
q=J.bN(r,t.aw)
for(p=0;p<r;++p){J.d(a.a,a.d++)
J.d(a.a,a.d++)
J.d(a.a,a.d++);++a.d
a.p()
a.p()
q[p]=new A.hp(a.l(),a.l())}return new A.ho(r,q)},
dt:function dt(a,b){this.a=a
this.b=b},
ho:function ho(a,b){this.d=a
this.e=b},
hp:function hp(a,b){this.d=a
this.e=b},
hn:function hn(a,b,c,d,e,f,g,h,i){var _=this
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
lD:function lD(){},
jI:function jI(){},
oF(a,b,c,d,e){var s,r
if(a===b)s=0
else s=a===1&&b===4?2:1
if(c===d)r=0
else r=c===1&&d===4?2:1
return new A.h4(e,s,r)},
h4:function h4(a,b,c){this.e=a
this.f=b
this.r=c},
qf(a){var s=$.qU(),r=s.a,q=r.get(a)
if(q==null){q=A.v4(a)
s.$ti.m("1?").a(q)
r.set(a,q)
s=q}else s=q
return s},
v4(a){var s,r,q,p,o,n=new Uint16Array(512)
for(s=0;s<512;++s)for(r=a,q=1;q<=9;++q){p=r[B.a.a3(s,9-q)&1]
if(p instanceof A.ds){o=p.a
if(!(s<512))return A.a(n,s)
n[s]=(q<<8|o)>>>0
break}if(!(p instanceof A.cJ))break
r=p.a}return n},
c9:function c9(){},
cJ:function cJ(a){this.a=a},
ds:function ds(a){this.a=a},
xF(a,b){var s,r,q,p=b.length,o=B.a.T(p+65519-1,65519)
if(o>255)throw A.e(A.k("ICC profile is too large for a JPEG"))
for(s=0;s<o;){r=s*65519
q=Math.min(r+65519,p)
a.n(255)
a.n(226)
a.a6(16+q-r)
a.a4(B.ci);++s
a.n(s)
a.n(o)
a.a4(A.im(b,r,q))}},
jZ:function jZ(a){this.a=a
this.b=0
this.c=!0},
p2(a){var s,r,q,p=null,o=a.x.e
o.toString
s=a.b
r=a.CW
q=t.k
q=new A.k_(a,B.a.U(o+s-1,s),a.gdP(),A.H(r.length,p,!1,q),A.H(r.length,p,!1,q),A.H(r.length,p,!1,q),A.H(r.length,p,!1,q))
q.j5(a)
return q},
qc(a){var s,r=A.p2(a)
r.it(0,a.gdP())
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
vJ(a){switch(a.a){case 0:return 1
case 1:return 2
case 2:case 3:return 3
case 4:case 5:case 6:case 7:return 4}},
wA(a,b,c,d){var s,r,q=null
if(a==null)return q
if(c!=null&&A.vJ(c)===a.length)switch(c.a){case 2:if(!d)s=(b==null?q:b.d)===1
else s=!0
return s?B.ak:B.aj
case 5:return b!=null&&b.d===2?B.bu:B.aR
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
case 4:if(b!=null)return b.d!==0?B.bu:B.dR
r=!1
if(s===4){if(0>=s)return A.a(a,0)
if(a[0]===67){if(1>=s)return A.a(a,1)
if(a[1]===77){if(2>=s)return A.a(a,2)
if(a[2]===89){if(3>=s)return A.a(a,3)
s=a[3]===75}else s=r}else s=r}else s=r}else s=r
if(s)return B.aR
return q
default:return q}},
bA:function bA(a,b){this.a=a
this.b=b},
cd:function cd(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.x=_.w=_.r=_.f=_.e=$
_.y=!1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=$},
jV(){var s,r,q,p,o=A.H(4,null,!1,t.jH),n=A.j([],t.gU),m=t.iM,l=J.hH(0,m)
m=J.hH(0,m)
s=A.j([],t.an)
r=A.j([],t.hg)
q=new Uint8Array(64)
p=new Int32Array(64)
return new A.hJ(new A.b4(A.E(t.N,t.P)),o,n,l,m,s,new A.jZ(A.E(t.p,t.D)),r,q,p,new Int16Array(0))},
rJ(a,b,c,d,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=B.a.U(8,b),e=f*f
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
hJ:function hJ(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
e0:function e0(a){this.a=a
this.b=0},
iI:function iI(){},
hK:function hK(a,b){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=a
_.z=b},
k0:function k0(){this.r=this.f=$},
hL:function hL(a,b,c,d,e,f,g,h,i){var _=this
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
p1(a,b){var s=b==null?268435456:b
return new A.jW(s,a)},
jW:function jW(a,b){this.a=a
this.c=b},
jX:function jX(a,b,c){this.a=a
this.b=b
this.c=c},
rK(a,b){return a>0?a:a+B.a.W(1,b)-1},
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
lZ:function lZ(a,b){this.a=a
this.b=b},
kn:function kn(a,b,c){this.a=a
this.b=b
this.c=c},
dM:function dM(a,b){this.a=a
this.b=b},
f9:function f9(a,b){this.a=a
this.b=b},
fa:function fa(){},
hC:function hC(a,b,c,d,e,f,g,h,i){var _=this
_.y=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
ch:function ch(a,b){this.a=a
this.b=b},
hZ:function hZ(){},
hD:function hD(a,b,c){var _=this
_.c=_.b=_.a=0
_.d=-1
_.r=_.f=0
_.z=_.x=_.w=null
_.Q=""
_.at=null
_.ax=a
_.CW=null
_.cx=1
_.db=b
_.dx=c},
p8(a){var s=t.N,r=A.j([],t.fi),q=A.j([],t.t),p=a==null?268435456:a
return new A.kj(new A.hD(A.E(s,s),r,q),p)},
kj:function kj(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=0
_.e=$
_.f=0},
km:function km(a,b){this.a=a
this.b=b},
kk:function kk(a,b){this.a=a
this.b=b},
kl:function kl(a,b,c){this.a=a
this.b=b
this.c=c},
iG:function iG(){},
t5(){return new A.hX()},
ta(a){var s,r,q,p,o=new A.ai(a),n=!1
if(o.gt(0)!==0)if(a.length<=79){if(o.gt(0)===0)A.R(A.dC())
if(o.k(0,0)!==32){if(o.gt(0)===0)A.R(A.dC())
s=o.k(0,o.gt(0)-1)!==32}else s=n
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
t8(a,b,c){var s,r,q,p=a.length,o=c.$flags|0,n=1,m=0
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
t9(a,b,c){var s,r,q,p,o,n,m,l=a.length
for(s=b.length,r=c.$flags|0,q=1,p=0;p<l;++p,q=o){o=q+1
n=a[p]
if(!(p<s))return A.a(b,p)
m=b[p]
r&2&&A.b(c)
if(!(q<c.length))return A.a(c,q)
c[q]=n-m}},
t6(a,b,c,d){var s,r,q,p,o=a.length,n=b.length,m=d.$flags|0,l=1,k=0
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
t7(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=a.length,i=b.length,h=d.$flags|0,g=1,f=0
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
hY:function hY(a,b){this.a=a
this.b=b},
hX:function hX(){var _=this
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
p9(a){switch(a){case"P1":return B.cy
case"P2":return B.cz
case"P3":return B.lJ
case"P4":return B.b0
case"P5":return B.cA
case"P6":return B.cB
default:return B.aD}},
bR:function bR(a,b){this.a=a
this.b=b},
i_:function i_(a){this.b=this.a=0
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
i1:function i1(){this.a=null},
i2:function i2(){this.a=null},
bB:function bB(){},
i5:function i5(){this.a=null},
i6:function i6(){this.a=null},
i9:function i9(){this.a=null},
ia:function ia(){this.a=null},
fc:function fc(a){this.b=a},
i8:function i8(){},
kv:function kv(){var _=this
_.w=_.r=_.f=_.e=$},
d8:function d8(a){this.a=a
this.c=null},
pf(a,b){var s=A.j([],t.k9),r=b==null?268435456:b
r=new A.i3(s,A.E(t.p,t.ok),a.length,r)
r.j7(a,b)
return r},
nw(a,b,c,d){var s=a/255,r=b/255,q=c/255,p=d/255,o=r*(1-q),n=s*(1-p)
return B.b.h(B.b.G((2*s<q?2*r*s+o+n:p*q-2*(q-s)*(p-r)+o+n)*255,0,255))},
kA(a,b){if(b===0)return 0
return B.a.h(B.a.G(B.b.h(255*(1-(1-a/255)/(b/255))),0,255))},
kC(a,b){return B.a.h(B.a.G(a+b-255,0,255))},
ny(a,b){return B.a.h(B.a.G(255-(255-b)*(255-a),0,255))},
kB(a,b){if(b===255)return 255
return B.b.h(B.b.G(a/255/(1-b/255)*255,0,255))},
nz(a,b){var s=a/255,r=b/255,q=1-r
return B.b.a5(255*(q*r*s+r*(1-q*(1-s))))},
nu(a,b){var s=b/255,r=a/255
if(r<0.5)return B.b.a5(510*s*r)
else return B.b.a5(255*(1-2*(1-s)*(1-r)))},
nA(a,b){if(b<128)return A.kA(a,2*b)
else return A.kB(a,2*(b-128))},
nv(a,b){var s
if(b<128)return A.kC(a,2*b)
else{s=2*(b-128)
return s+a>255?255:a+s}},
nx(a,b){return b<128?Math.min(a,2*b):Math.max(a,2*(b-128))},
nt(a,b){return B.b.a5(b+a-2*b*a/255)},
aP(a,b,c){var s,r,q
if(a==null)s=0
else{s=a.length
if(c===1){if(!(b>=0&&b<s))return A.a(a,b)
s=a[b]}else{if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]
q=b+1
if(!(q<s))return A.a(a,q)
q=(r<<8|a[q])>>>8
s=q}}return s},
pg(b7,b8,b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.E(t.p,t.dS)
for(s=c1.length,r=0;q=c1.length,r<q;c1.length===s||(0,A.K)(c1),++r){p=c1[r]
b6.i(0,p.a,p)}if(b8===8)o=1
else o=b8===16?2:-1
n=A.Q(b5,b5,B.e,0,B.j,c0,b5,0,q,b5,B.e,b9,!1)
if(o===-1)throw A.e(A.k("PSD: unsupported bit depth: "+A.y(b8)))
m=b6.k(0,0)
l=b6.k(0,1)
k=b6.k(0,2)
j=b6.k(0,-1)
i=A.j([0,0,0],t.t)
h=-o
for(s=n.a,s=s.gJ(s),g=q>=5,f=q===4,e=q>=2,q=q>=4;s.H();){d=s.gS()
h+=o
switch(b7){case B.cD:d.sq(A.aP(m.c,h,o))
d.sv(A.aP(l.c,h,o))
d.sB(A.aP(k.c,h,o))
d.sA(q?A.aP(j.c,h,o):255)
if(d.gA()!==0){d.sq((d.gq()+d.gA()-255)*255/d.gA())
d.sv((d.gv()+d.gA()-255)*255/d.gA())
d.sB((d.gB()+d.gA()-255)*255/d.gA())}break
case B.cF:c=A.aP(m.c,h,o)
b=A.aP(l.c,h,o)
a=A.aP(k.c,h,o)
a0=q?A.aP(j.c,h,o):255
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
b0=[B.b.a5(B.b.G(a7*255,0,255)),B.b.a5(B.b.G(a8*255,0,255)),B.b.a5(B.b.G(a9*255,0,255))]
c=b0.length
if(0>=c)return A.a(b0,0)
d.sq(b0[0])
if(1>=c)return A.a(b0,1)
d.sv(b0[1])
if(2>=c)return A.a(b0,2)
d.sB(b0[2])
d.sA(a0)
break
case B.cC:b1=A.aP(m.c,h,o)
a0=e?A.aP(j.c,h,o):255
d.sq(b1)
d.sv(b1)
d.sB(b1)
d.sA(a0)
break
case B.cE:b2=A.aP(m.c,h,o)
b3=A.aP(l.c,h,o)
a1=A.aP(k.c,h,o)
b4=A.aP(b6.k(0,f?-1:3).c,h,o)
a0=g?A.aP(j.c,h,o):255
A.nX(255-b2,255-b3,255-a1,255-b4,i)
d.sq(i[0])
d.sv(i[1])
d.sB(i[2])
d.sA(a0)
break
default:throw A.e(A.k("Unhandled color mode: "+A.y(b7)))}}return n},
bo:function bo(a,b){this.a=a
this.b=b},
i3:function i3(a,b,c,d){var _=this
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
i4:function i4(){},
i7:function i7(a,b,c){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=a
_.ch=b
_.cx=null
_.cy=c},
tn(a,b){var s
switch(a){case"lsct":s=b.c-b.d
b.l()
if(s>=12){if(b.aB(4)!=="8BIM")A.R(A.k("Invalid key in layer additional data"))
b.aB(4)}if(s>=16)b.l()
return new A.i8()
default:return new A.fc(b)}},
dP:function dP(){},
kw:function kw(a){this.a=null
this.b=a},
ky:function ky(a,b,c){this.a=a
this.b=b
this.c=c},
kz:function kz(a,b){this.a=a
this.b=b},
kx:function kx(a,b){this.a=a
this.b=b},
ib:function ib(){},
b8:function b8(a,b,c){this.a=a
this.b=b
this.c=c},
T:function T(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
dS:function dS(a,b,c){this.a=a
this.b=b
this.$ti=c},
dQ:function dQ(){var _=this
_.Q=_.z=_.y=_.f=_.d=_.b=_.a=0},
dR:function dR(a){var _=this
_.b=0
_.c=a
_.Q=_.r=_.f=0},
fd:function fd(){this.y=this.b=this.a=0},
ad(a,b){var s,r=a>>>8
if(!(r<256))return A.a(B.Z,r)
r=B.Z[r]
s=b>>>8
if(!(s<256))return A.a(B.Z,s)
return(r<<17|B.Z[s]<<16|B.Z[a&255]<<1|B.Z[b&255])>>>0},
aa:function aa(a){var _=this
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
to(a,b,c){var s=new A.kI(a,b,c),r=s.$2(0,0),q=s.$2(0,0),p=new A.dS(r.d0(),q.d0(),t.nv)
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
tp(a,b,c){var s=new A.kJ(a,b,c),r=s.$2(0,0),q=s.$2(0,0),p=new A.dS(r.d0(),q.d0(),t.n5)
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
fe:function fe(a,b){this.a=a
this.b=b},
kH:function kH(){},
kI:function kI(a,b,c){this.a=a
this.b=b
this.c=c},
kJ:function kJ(a,b,c){this.a=a
this.b=b
this.c=c},
fj:function fj(a){var _=this
_.b=_.a=0
_.c=a
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=_.at=0},
aE:function aE(a,b){this.a=a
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
tu(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i=d.length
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
kT:function kT(a){this.a=a
this.c=this.b=0},
ii:function ii(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.f=e},
nD(a,b,c){var s=new A.kY(b,a),r=b+2,q=t.w
s.e=A.H(r,null,!1,q)
s.f=A.H(r,null,!1,q)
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
tv(a){var s,r,q,p,o,n=a.length,m=!0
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
s=p+o}return s>2?A.im(a,2,s):null},
pF(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=a[1],g=a[0],f=h-g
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
return new A.me(g,s,q,255/l,127/k,127/j,o,m,n*m/i,h*o/i)},
ij:function ij(a,b,c,d,e,f){var _=this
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
_.p3=_.p2=_.p1=$},
kZ:function kZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
da:function da(a,b){this.a=a
this.b=b},
me:function me(a,b,c,d,e,f,g,h,i,j){var _=this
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
af:function af(a,b){this.a=a
this.b=b},
bb:function bb(a,b){this.a=a
this.b=b},
ik:function ik(a){var _=this
_.b=_.a=0
_.d=null
_.f=a},
ni(){return new A.ka(new Uint8Array(4096))},
ka:function ka(a){var _=this
_.a=9
_.b=!1
_.e=_.d=_.c=0
_.x=_.w=_.r=_.f=$
_.y=a
_.Q=_.z=$
_.as=null
_.at=$},
kU:function kU(a){this.a=null
this.c=$
this.d=a},
kV:function kV(a,b){this.a=a
this.b=b},
kW:function kW(a,b,c){this.a=a
this.b=b
this.c=c},
kX:function kX(){},
l3(a,b){var s=new Int32Array(4),r=new Int32Array(4),q=new Int8Array(4),p=new Int8Array(4),o=A.H(8,null,!1,t.nX),n=A.H(4,null,!1,t.nk)
return new A.l2(a,b,new A.lb(),new A.ln(),new A.l5(s,r),new A.lp(q,p),o,n,new Uint8Array(4))},
aF(a,b,c,d,e){var s,r,q,p,o
for(s=c.length,r=a.$flags|0,q=0;q<e;++q){p=b+q
o=d+q
if(!(o>=0&&o<s))return A.a(c,o)
o=c[o]
r&2&&A.b(a)
if(!(p>=0&&p<a.length))return A.a(a,p)
a[p]=o}},
po(a,b,c){if(c===0)if(a===0)return b===0?6:5
else return b===0?4:0
return c},
l2:function l2(a,b,c,d,e,f,g,h,i){var _=this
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
_.bK=$
_.b1=null
_.bL=$
_.bX=_.cn=null
_.b4=$},
pm(a){var s=new A.fm(a)
s.b=254
s.c=0
s.d=-8
return s},
fm:function fm(a){var _=this
_.a=a
_.d=_.c=_.b=$
_.e=!1},
G(a,b,c){return B.a.ba(B.a.j(a+2*b+c+2,2),32)},
tJ(a){var s,r=A.j([A.G(J.d(a.a,a.d+-33),J.d(a.a,a.d+-32),J.d(a.a,a.d+-31)),A.G(J.d(a.a,a.d+-32),J.d(a.a,a.d+-31),J.d(a.a,a.d+-30)),A.G(J.d(a.a,a.d+-31),J.d(a.a,a.d+-30),J.d(a.a,a.d+-29)),A.G(J.d(a.a,a.d+-30),J.d(a.a,a.d+-29),J.d(a.a,a.d+-28))],t.t)
for(s=0;s<4;++s)a.dH(s*32,4,r)},
tB(a){var s=J.d(a.a,a.d+-33),r=J.d(a.a,a.d+-1),q=J.d(a.a,a.d+31),p=J.d(a.a,a.d+63),o=J.d(a.a,a.d+95),n=A.v(a,null,0),m=n.dL(),l=A.G(s,r,q)
m.$flags&2&&A.b(m)
if(0>=m.length)return A.a(m,0)
m[0]=16843009*l
n.d+=32
l=n.dL()
m=A.G(r,q,p)
l.$flags&2&&A.b(l)
if(0>=l.length)return A.a(l,0)
l[0]=16843009*m
n.d+=32
m=n.dL()
l=A.G(q,p,o)
m.$flags&2&&A.b(m)
if(0>=m.length)return A.a(m,0)
m[0]=16843009*l
n.d+=32
l=n.dL()
m=A.G(p,o,o)
l.$flags&2&&A.b(l)
if(0>=l.length)return A.a(l,0)
l[0]=16843009*m},
tz(a){var s,r,q,p
for(s=4,r=0;r<4;++r)s+=J.d(a.a,a.d+(r-32))+J.d(a.a,a.d+(-1+r*32))
s=B.a.j(s,3)
for(r=0;r<4;++r){q=a.a
p=a.d+r*32
J.ee(q,p,p+4,s)}},
nE(a,b){var s,r,q,p,o,n,m=255-J.d(a.a,a.d+-33)
for(s=0,r=0;r<b;++r){q=m+J.d(a.a,a.d+(s-1))
for(p=0;p<b;++p){o=$.mU()
n=q+J.d(a.a,a.d+(-32+p))
if(!(n>=0&&n<766))return A.a(o,n)
n=o[n]
J.a0(a.a,a.d+(s+p),n)}s+=32}},
tH(a){A.nE(a,4)},
tI(a){A.nE(a,8)},
tG(a){A.nE(a,16)},
tF(a){var s,r=J.d(a.a,a.d+-1),q=J.d(a.a,a.d+31),p=J.d(a.a,a.d+63),o=J.d(a.a,a.d+95),n=J.d(a.a,a.d+-33),m=J.d(a.a,a.d+-32),l=J.d(a.a,a.d+-31),k=J.d(a.a,a.d+-30),j=J.d(a.a,a.d+-29)
a.i(0,96,A.G(q,p,o))
s=A.G(r,q,p)
a.i(0,97,s)
a.i(0,64,s)
s=A.G(n,r,q)
a.i(0,98,s)
a.i(0,65,s)
a.i(0,32,s)
s=A.G(m,n,r)
a.i(0,99,s)
a.i(0,66,s)
a.i(0,33,s)
a.i(0,0,s)
s=A.G(l,m,n)
a.i(0,67,s)
a.i(0,34,s)
a.i(0,1,s)
s=A.G(k,l,m)
a.i(0,35,s)
a.i(0,2,s)
a.i(0,3,A.G(j,k,l))},
tE(a){var s,r=J.d(a.a,a.d+-32),q=J.d(a.a,a.d+-31),p=J.d(a.a,a.d+-30),o=J.d(a.a,a.d+-29),n=J.d(a.a,a.d+-28),m=J.d(a.a,a.d+-27),l=J.d(a.a,a.d+-26),k=J.d(a.a,a.d+-25)
a.i(0,0,A.G(r,q,p))
s=A.G(q,p,o)
a.i(0,32,s)
a.i(0,1,s)
s=A.G(p,o,n)
a.i(0,64,s)
a.i(0,33,s)
a.i(0,2,s)
s=A.G(o,n,m)
a.i(0,96,s)
a.i(0,65,s)
a.i(0,34,s)
a.i(0,3,s)
s=A.G(n,m,l)
a.i(0,97,s)
a.i(0,66,s)
a.i(0,35,s)
s=A.G(m,l,k)
a.i(0,98,s)
a.i(0,67,s)
a.i(0,99,A.G(l,k,k))},
tL(a){var s=J.d(a.a,a.d+-1),r=J.d(a.a,a.d+31),q=J.d(a.a,a.d+63),p=J.d(a.a,a.d+-33),o=J.d(a.a,a.d+-32),n=J.d(a.a,a.d+-31),m=J.d(a.a,a.d+-30),l=J.d(a.a,a.d+-29),k=B.a.ba(B.a.j(p+o+1,1),32)
a.i(0,65,k)
a.i(0,0,k)
k=B.a.ba(B.a.j(o+n+1,1),32)
a.i(0,66,k)
a.i(0,1,k)
k=B.a.ba(B.a.j(n+m+1,1),32)
a.i(0,67,k)
a.i(0,2,k)
a.i(0,3,B.a.ba(B.a.j(m+l+1,1),32))
a.i(0,96,A.G(q,r,s))
a.i(0,64,A.G(r,s,p))
k=A.G(s,p,o)
a.i(0,97,k)
a.i(0,32,k)
k=A.G(p,o,n)
a.i(0,98,k)
a.i(0,33,k)
k=A.G(o,n,m)
a.i(0,99,k)
a.i(0,34,k)
a.i(0,35,A.G(n,m,l))},
tK(a){var s,r=J.d(a.a,a.d+-32),q=J.d(a.a,a.d+-31),p=J.d(a.a,a.d+-30),o=J.d(a.a,a.d+-29),n=J.d(a.a,a.d+-28),m=J.d(a.a,a.d+-27),l=J.d(a.a,a.d+-26),k=J.d(a.a,a.d+-25)
a.i(0,0,B.a.ba(B.a.j(r+q+1,1),32))
s=B.a.ba(B.a.j(q+p+1,1),32)
a.i(0,64,s)
a.i(0,1,s)
s=B.a.ba(B.a.j(p+o+1,1),32)
a.i(0,65,s)
a.i(0,2,s)
s=B.a.ba(B.a.j(o+n+1,1),32)
a.i(0,66,s)
a.i(0,3,s)
a.i(0,32,A.G(r,q,p))
s=A.G(q,p,o)
a.i(0,96,s)
a.i(0,33,s)
s=A.G(p,o,n)
a.i(0,97,s)
a.i(0,34,s)
s=A.G(o,n,m)
a.i(0,98,s)
a.i(0,35,s)
a.i(0,67,A.G(n,m,l))
a.i(0,99,A.G(m,l,k))},
tC(a){var s,r=J.d(a.a,a.d+-1),q=J.d(a.a,a.d+31),p=J.d(a.a,a.d+63),o=J.d(a.a,a.d+95)
a.i(0,0,B.a.ba(B.a.j(r+q+1,1),32))
s=B.a.ba(B.a.j(q+p+1,1),32)
a.i(0,32,s)
a.i(0,2,s)
s=B.a.ba(B.a.j(p+o+1,1),32)
a.i(0,64,s)
a.i(0,34,s)
a.i(0,1,A.G(r,q,p))
s=A.G(q,p,o)
a.i(0,33,s)
a.i(0,3,s)
s=A.G(p,o,o)
a.i(0,65,s)
a.i(0,35,s)
a.i(0,99,o)
a.i(0,98,o)
a.i(0,97,o)
a.i(0,96,o)
a.i(0,66,o)
a.i(0,67,o)},
tA(a){var s=J.d(a.a,a.d+-1),r=J.d(a.a,a.d+31),q=J.d(a.a,a.d+63),p=J.d(a.a,a.d+95),o=J.d(a.a,a.d+-33),n=J.d(a.a,a.d+-32),m=J.d(a.a,a.d+-31),l=J.d(a.a,a.d+-30),k=B.a.ba(B.a.j(s+o+1,1),32)
a.i(0,34,k)
a.i(0,0,k)
k=B.a.ba(B.a.j(r+s+1,1),32)
a.i(0,66,k)
a.i(0,32,k)
k=B.a.ba(B.a.j(q+r+1,1),32)
a.i(0,98,k)
a.i(0,64,k)
a.i(0,96,B.a.ba(B.a.j(p+q+1,1),32))
a.i(0,3,A.G(n,m,l))
a.i(0,2,A.G(o,n,m))
k=A.G(s,o,n)
a.i(0,35,k)
a.i(0,1,k)
k=A.G(r,s,o)
a.i(0,67,k)
a.i(0,33,k)
k=A.G(q,r,s)
a.i(0,99,k)
a.i(0,65,k)
a.i(0,97,A.G(p,q,r))},
tW(a){var s
for(s=0;s<16;++s)a.cE(s*32,16,a,-32)},
tU(a){var s,r,q,p,o
for(s=0,r=16;r>0;--r){q=J.d(a.a,a.d+(s-1))
p=a.a
o=a.d+s
J.ee(p,o,o+16,q)
s+=32}},
l9(a,b){var s,r,q
for(s=0;s<16;++s){r=b.a
q=b.d+s*32
J.ee(r,q,q+16,a)}},
tM(a){var s,r
for(s=16,r=0;r<16;++r)s+=J.d(a.a,a.d+(-1+r*32))+J.d(a.a,a.d+(r-32))
A.l9(B.a.j(s,5),a)},
tO(a){var s,r
for(s=8,r=0;r<16;++r)s+=J.d(a.a,a.d+(-1+r*32))
A.l9(B.a.j(s,4),a)},
tN(a){var s,r
for(s=8,r=0;r<16;++r)s+=J.d(a.a,a.d+(r-32))
A.l9(B.a.j(s,4),a)},
tP(a){A.l9(128,a)},
tX(a){var s
for(s=0;s<8;++s)a.cE(s*32,8,a,-32)},
tV(a){var s,r,q,p,o
for(s=0,r=0;r<8;++r){q=J.d(a.a,a.d+(s-1))
p=a.a
o=a.d+s
J.ee(p,o,o+8,q)
s+=32}},
la(a,b){var s,r,q
for(s=0;s<8;++s){r=b.a
q=b.d+s*32
J.ee(r,q,q+8,a)}},
tQ(a){var s,r
for(s=8,r=0;r<8;++r)s+=J.d(a.a,a.d+(r-32))+J.d(a.a,a.d+(-1+r*32))
A.la(B.a.j(s,4),a)},
tR(a){var s,r
for(s=4,r=0;r<8;++r)s+=J.d(a.a,a.d+(r-32))
A.la(B.a.j(s,3),a)},
tS(a){var s,r
for(s=4,r=0;r<8;++r)s+=J.d(a.a,a.d+(-1+r*32))
A.la(B.a.j(s,3),a)},
tT(a){A.la(128,a)},
l6(a,b){return B.a.j(a*b+1073741824,16)-16384},
l7(a,b,c,d,e){var s=b+c+d*32
a.i(0,s,A.ty(J.d(a.a,a.d+s)+(B.a.j(e+65536,3)-8192)))},
l8(a,b,c,d,e){A.l7(a,0,0,b,c+d)
A.l7(a,0,1,b,c+e)
A.l7(a,0,2,b,c-e)
A.l7(a,0,3,b,c-d)},
tD(){var s,r,q,p
if(!$.pn){for(s=-255;s<=255;++s){r=$.of()
q=255+s
p=s<0?-s:s
r.$flags&2&&A.b(r)
r[q]=p
p=$.og()
r=B.a.j(r[q],1)
p.$flags&2&&A.b(p)
p[q]=r}for(s=-1020;s<=1020;++s){r=$.oh()
if(s<-128)q=-128
else q=s>127?127:s
r.$flags&2&&A.b(r)
r[1020+s]=q}for(s=-112;s<=112;++s){r=$.oi()
if(s<-16)q=-16
else q=s>15?15:s
r.$flags&2&&A.b(r)
r[112+s]=q}for(s=-255;s<=510;++s){r=$.mU()
if(s<0)q=0
else q=s>255?255:s
r.$flags&2&&A.b(r)
r[255+s]=q}$.pn=!0}},
ty(a){var s
if((a&-256)>>>0===0)s=a
else s=a<0?0:255
return s},
l4:function l4(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
tx(){var s,r=J.aj(3,t.D)
for(s=0;s<3;++s)r[s]=new Uint8Array(11)
return new A.fl(r)},
uf(){var s,r,q,p,o=new Uint8Array(3),n=J.aj(4,t.ac)
for(s=t.e5,r=0;r<4;++r){q=J.aj(8,s)
for(p=0;p<8;++p)q[p]=A.tx()
n[r]=q}B.d.ab(o,0,3,255)
return new A.lo(o,n)},
lb:function lb(){this.d=$},
ln:function ln(){},
lp:function lp(a,b){var _=this
_.b=_.a=!1
_.c=!0
_.d=a
_.e=b},
fl:function fl(a){this.a=a},
lo:function lo(a,b){this.a=a
this.b=b},
l5:function l5(a,b){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=a
_.f=b},
bW:function bW(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
fr:function fr(){this.b=this.a=0},
iw:function iw(a,b,c){this.a=a
this.b=b
this.c=c},
fs:function fs(a,b){var _=this
_.a=a
_.b=$
_.c=b
_.e=_.d=null
_.f=$},
ft:function ft(a,b,c){this.a=a
this.b=b
this.c=c},
lc(a,b){var s,r=A.j([],t.nK),q=A.j([],t.ip),p=new Uint32Array(2),o=new A.is(a,p)
p=o.e=J.C(B.p.gu(p),0,null)
s=a.F()
p.$flags&2&&A.b(p)
if(0>=p.length)return A.a(p,0)
p[0]=s
s=a.F()
p.$flags&2&&A.b(p)
if(1>=p.length)return A.a(p,1)
p[1]=s
s=a.F()
p.$flags&2&&A.b(p)
if(2>=p.length)return A.a(p,2)
p[2]=s
s=a.F()
p.$flags&2&&A.b(p)
if(3>=p.length)return A.a(p,3)
p[3]=s
s=a.F()
p.$flags&2&&A.b(p)
if(4>=p.length)return A.a(p,4)
p[4]=s
s=a.F()
p.$flags&2&&A.b(p)
if(5>=p.length)return A.a(p,5)
p[5]=s
s=a.F()
p.$flags&2&&A.b(p)
if(6>=p.length)return A.a(p,6)
p[6]=s
s=a.F()
p.$flags&2&&A.b(p)
if(7>=p.length)return A.a(p,7)
p[7]=s
o.b=!1
return new A.fn(o,b,r,q)},
cj(a,b){return B.a.j(a+B.a.P(1,b)-1,b)},
fn:function fn(a,b,c,d){var _=this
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
hE:function hE(a,b,c,d){var _=this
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
w9(d4,d5,d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=J.aj(12,t.W)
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
for(c2=0;c2<12;++c2){f=A.v2(d3[c2])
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
c5=A.pX(d5,d7)*A.pX(d6,d7)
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
break}++c2}return new A.ld(c9,c7,c7&&!d2)},
pX(a,b){return B.a.j(a+B.a.P(1,b)-1,b)},
v2(a){var s,r,q,p,o,n,m,l,k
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
ld:function ld(a,b,c){this.a=a
this.b=b
this.c=c},
wl(b5,b6,b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
if(b5.length<b9||b6.length<b9||b7.length<b9||b8.length<b9)throw A.e(A.aU("computeMatches needs "+b9+" of every plane",null))
s=new Uint32Array(b9)
r=new Int32Array(b9)
q=new A.m1(b9,s,r)
q.jb(b5,b6,b7,b8,b9)
q.n1()
p=new Uint32Array(b9)
o=t.fT
o=A.rP(new A.fw(A.j([1,2,c0-1,c0,c0+1],t.t),t.gw.a(new A.mu(b9)),o),o.m("f.E"))
o=A.u(o,A.n(o).c)
B.c.eN(o)
n=new Int32Array(A.o(o))
m=n.length
if(m>5)throw A.e(A.kM("the near-neighbor walk has five slots, not "+m))
l=new Int32Array(5)
B.u.ab(l,0,5,b9)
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
b2=b3}e=b2-1}return new A.ll(p,n)},
wT(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a2.a,a0=a2.b,a1=a2.c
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
e=c}++g}return new A.le(n,m,k,j,i)},
tY(a,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i=new Float64Array(280),h=new Float64Array(256),g=new Float64Array(256),f=new Float64Array(256),e=new Float64Array(40),d=a.a,c=a.b,b=a.c
for(s=b.length,r=c.length,q=a1.length,p=a0.length,o=a2.length,n=a3.length,m=0;m<d;){if(!(m>=0&&m<r))return A.a(c,m)
l=c[m]
if(l<=1){if(!(m<q))return A.a(a1,m)
k=a1[m]
B.q.i(i,k,B.q.k(i,k)+1)
if(!(m<p))return A.a(a0,m)
k=a0[m]
B.q.i(h,k,B.q.k(h,k)+1)
if(!(m<o))return A.a(a2,m)
k=a2[m]
B.q.i(g,k,B.q.k(g,k)+1)
if(!(m<n))return A.a(a3,m)
k=a3[m]
B.q.i(f,k,B.q.k(f,k)+1);++m}else{k=A.iZ(l)
if(!(k>=0&&k<280))return A.a(i,k)
j=i[k]
if(!(k<280))return A.a(i,k)
i[k]=j+1
if(!(m<s))return A.a(b,m)
j=A.j0(A.iV(a4,b[m]))
if(!(j>=0&&j<40))return A.a(e,j)
k=e[j]
if(!(j<40))return A.a(e,j)
e[j]=k+1
m+=l}}return new A.lh(A.iu(i),A.iu(h),A.iu(g),A.iu(f),A.iu(e))},
iu(a){var s,r,q,p,o,n,m,l
for(s=a.length,r=0,q=0;q<s;++q)r+=a[q]
if(r===0){p=new Float64Array(s)
B.q.ab(p,0,s,8)
return p}o=new Float64Array(s)
for(p=r+1,n=0;n<s;++n){m=a[n]
l=Math.log((m>0?m:1)/p)
if(!(n<s))return A.a(o,n)
o[n]=-(l/0.6931471805599453)}return o},
le:function le(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lj:function lj(a,b,c){this.a=a
this.b=b
this.c=c},
ll:function ll(a,b){this.a=a
this.b=b},
mu:function mu(a){this.a=a},
m1:function m1(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=$},
lh:function lh(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$},
li:function li(a){this.a=a},
is:function is(a,b){var _=this
_.a=0
_.b=!0
_.c=a
_.d=b
_.e=$},
it:function it(a){var _=this
_.a=a
_.d=_.c=_.b=0},
lg:function lg(a,b){this.a=a
this.b=b},
wV(a,b,c,d,e,f,g,h,i,j){var s,r,q,p,o,n,m,l
for(s=j.length,r=0,q=1/0,p=null,o=0;o<3;++o){n=B.dY[o]
m=new Int32Array(s)
if(n>0)A.w7(a,b,c,d,e,f,g,n,m)
else B.u.ab(m,0,s,-1)
l=A.vf(a,b,c,d,e,f,g,h,i,n,m)
if(l<q){p=m
q=l
r=n}}p.toString
B.u.da(j,0,p)
return r},
w7(a,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=B.a.W(1,a6),e=new Uint32Array(f),d=new Uint8Array(f),c=new A.mp(a2,a,a0,a1),b=new A.mq(32-a6)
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
vf(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=280+(b3>0?B.a.W(1,b3):0),b=t.p,a=A.H(c,0,!1,b),a0=A.H(256,0,!1,b),a1=A.H(256,0,!1,b),a2=A.H(256,0,!1,b),a3=A.H(40,0,!1,b)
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
e=A.iZ(b0[j])
if(!(e>=0&&e<c))return A.a(a,e)
B.c.i(a,e,a[e]+1)
if(!(j<r))return A.a(b1,j)
e=A.j0(A.iV(b2,b1[j]))
if(!(e>=0&&e<40))return A.a(a3,e)
B.c.i(a3,e,a3[e]+1);++j}d=A.iS(a)+A.iS(a0)+A.iS(a1)+A.iS(a2)+A.iS(a3)
for(c=[a,a0,a1,a2,a3],b=c.length,i=0;i<b;++i)for(s=B.c.gJ(c[i]);s.H();)if(s.gS()>0)d+=4
return d},
iS(a){var s,r,q,p,o
for(s=a.length,r=0,q=0;q<s;++q)r+=a[q]
if(r===0)return 0
for(p=0,q=0;q<s;++q){o=a[q]
if(o>0)p-=o*(Math.log(o/r)/0.6931471805599453)}return p},
mp:function mp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
mq:function mq(a){this.a=a},
nQ(a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
for(s=a2.length,r=a1.length,q=0,p=0,o=0;o<a3;++o){if(!(o<r))return A.a(a1,o)
n=a1[o]
n=n<128?n:n-256
if(!(o<s))return A.a(a2,o)
m=a2[o]
q+=n*(m<128?m:m-256)
p+=n*n}if(p===0)return 0
l=B.a.G(B.b.a5(32*q/p),-128,127)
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
i=g}B.u.ab(a6,0,i,0)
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
wW(c1,c2,c3,c4,c5,c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=B.a.P(1,c6),a8=B.a.j(c4+a7-1,c6),a9=B.a.j(c5+a7-1,c6),b0=A.j([],t.l3),b1=new Uint32Array(512),b2=new Uint32Array(512),b3=a7*a7,b4=new Uint8Array(b3),b5=new Uint8Array(b3),b6=new Uint8Array(b3),b7=new Uint8Array(b3),b8=new Int32Array(6),b9=new Int32Array(6),c0=new Int32Array(6)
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
B.d.i(b6,h,c3[e]);++h}}d=A.nQ(b4,b5,h,b8,b9,c0)
c=A.nQ(b4,b6,h,b8,b9,c0)
for(b=c-256,a=c<128,a0=0;a0<h;++a0){if(!(a0<b3))return A.a(b6,a0)
a1=b6[a0]
a2=b4[a0]
a3=a?c:b
a2=B.a.j(a3*(a2<128?a2:a2-256),5)
if(!(a0<b3))return A.a(b7,a0)
b7[a0]=a1-a2&255}a4=A.nQ(b5,b7,h,b8,b9,c0)
B.c.C(b0,new A.fo(d,c,a4))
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
b2[a3]=a5+1}}return A.mj(b1,256,0)+A.mj(b1,256,256)-A.mj(b2,256,0)-A.mj(b2,256,256)>a8*a9*24?b0:null},
mj(a,b,c){var s,r,q,p,o
for(s=0,r=0;r<b;++r){q=c+r
if(!(q<512))return A.a(a,q)
s+=a[q]}if(s===0)return 0
for(p=0,r=0;r<b;++r){q=c+r
if(!(q<512))return A.a(a,q)
o=a[q]
if(o>0)p-=o*(Math.log(o/s)/0.6931471805599453)}return p},
wb(a,b,c,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.a.j(a0+B.a.P(1,a2)-1,a2)
for(s=c.$flags|0,r=a.$flags|0,q=c.length,p=b.length,o=a3.length,n=a.length,m=0;m<a1;++m)for(l=m*a0,k=0;k<a0;++k){j=l+k
i=B.a.av(m,a2)*d+B.a.av(k,a2)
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
fo:function fo(a,b,c){this.a=a
this.b=b
this.c=c},
u_(a,b){return B.a.aR(a+B.a.W(1,b)-1,b)},
tZ(a,b){var s,r,q,p,o,n,m,l,k=b.a,j=b.b,i=b.c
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
lk:function lk(a){this.a=a},
m2:function m2(a,b,c,d){var _=this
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
fq(a){var s=new Float64Array(5),r=new Int32Array(5),q=new Int32Array(5),p=A.H(5,$.qF(),!1,t.bW),o=new Int32Array(5),n=new Uint32Array(a),m=new Uint32Array(256),l=new Uint32Array(256),k=new Uint32Array(256)
return new A.fp(a,n,m,l,k,new Uint32Array(40),s,r,q,p,o)},
wk(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=a7.length
if(a6<2)return a5
s=t.cy
r=A.j([],s)
q=new Int32Array(a6)
for(p=0;p<a6;++p){o=a7[p]
if(o.gcl()===0){q[p]=0
if(r.length===0){n=A.fq(o.a)
o.cY(n)
B.c.C(r,n)}continue}for(m=-1,l=1/0,k=0;j=r.length,k<j;++k){j=r[k].ib(o)
if(!(k<r.length))return A.a(r,k)
i=j-r[k].gcl()-o.gcl()
if(i<l){l=i
m=k}}if(m>=0)h=l>160&&j<16
else h=!0
if(h){q[p]=j
n=A.fq(o.a)
o.cY(n)
B.c.C(r,n)}else{q[p]=m
if(!(m>=0&&m<j))return A.a(r,m)
o.cY(r[m])}}if(r.length<2)return a5
g=B.c.gi5(a7).a
f=r.length
e=J.aj(f,t.d)
for(d=0;d<f;++d)e[d]=A.fq(g)
for(p=0;p<a6;++p){o=a7[p]
if(o.gcl()===0)q[p]=p>0?q[p-1]:0
else{for(c=0,l=1/0,k=0;k<r.length;++k){j=r[k].ib(o)
if(!(k<r.length))return A.a(r,k)
i=j-r[k].gcl()
if(i<l){l=i
c=k}}q[p]=c}j=q[p]
if(!(j>=0&&j<f))return A.a(e,j)
o.cY(e[j])}j=r.length
b=new Uint32Array(j)
for(d=0;d<a6;++d){k=q[d]
if(!(k>=0&&k<j))return A.a(b,k)
b[k]=b[k]+1}a=new Int32Array(j)
a0=A.j([],s)
for(k=0;k<r.length;++k){s=a0.length
if(!(k<j))return A.a(a,k)
a[k]=s
if(!(k<j))return A.a(b,k)
if(b[k]>0){if(!(k<f))return A.a(e,k)
B.c.C(a0,e[k])}}if(a0.length<2)return a5
for(p=0;p<a6;++p){s=q[p]
if(!(s>=0&&s<j))return A.a(a,s)
q[p]=a[s]}B.c.cj(r)
B.c.cX(r,a0)
a1=A.fq(g)
for(d=0;d<a6;++d)a7[d].cY(a1)
for(s=r.length,a2=0,d=0;j=r.length,d<j;r.length===s||(0,A.K)(r),++d)a2+=r[d].gcl()
a3=new Uint32Array(j)
for(d=0;d<a6;++d){k=q[d]
if(!(k>=0&&k<j))return A.a(a3,k)
a3[k]=a3[k]+1}for(a4=0,d=0;d<j;++d){n=a3[d]
if(n>0)a4-=n*(Math.log(n/a6)/0.6931471805599453)}a2+=a4+160
return a2<a1.gcl()?new A.lf(q,r.length,a2):a5},
mm:function mm(){},
fp:function fp(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
lf:function lf(a,b,c){this.a=a
this.b=b
this.c=c},
iZ(a){var s,r
if(a<=4)return 255+a
s=a-1
r=A.ml(s)
return 256+2*r+(B.a.aR(s,r-1)&1)},
qi(a){var s,r
if(a<=4)return B.cG
s=a-1
r=A.ml(s)-1
return new A.cl(r,s-B.a.W(2+(B.a.aR(s,r)&1),r))},
iV(a,b){var s,r=B.a.U(b,a),q=b-r*a
if(q<=8&&r<8){s=r*16+8-q
if(!(s>=0&&s<128))return A.a(B.aq,s)
return B.aq[s]+1}else if(q>a-8&&r<7){s=(r+1)*16+8+a-q
if(!(s>=0&&s<128))return A.a(B.aq,s)
return B.aq[s]+1}return b+120},
j0(a){var s,r=a-1
if(r<4)return r
s=A.ml(r)
return 2*s+(B.a.aR(r,s-1)&1)},
ql(a){var s,r=a-1
if(r<4)return B.cG
s=A.ml(r)-1
return new A.cl(s,r-B.a.W(2+(B.a.aR(r,s)&1),s))},
ml(a){var s
for(s=0;a>1;){a=B.a.j(a,1);++s}return s},
e9(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.p,a2=A.H(a6,0,!1,a1),a3=t.t,a4=A.j([],a3)
for(s=0;s<a6;++s){if(!(s<a5.length))return A.a(a5,s)
if(a5[s]>0)B.c.C(a4,s)}r=a4.length
if(r===0){B.c.i(a2,0,1)
return a2}if(r===1){if(0>=r)return A.a(a4,0)
B.c.i(a2,a4[0],1)
return a2}q=2*r
p=A.H(q,0,!1,a1)
o=A.H(q,-1,!1,a1)
n=A.H(q,-1,!1,a1)
for(m=1;;m*=2){for(s=0;l=a4.length,s<l;++s){a1=a4[s]
if(!(a1<a5.length))return A.a(a5,a1)
B.c.i(p,s,a5[a1])
if(!(s<q))return A.a(p,s)
if(p[s]<m)B.c.i(p,s,m)}a1=A.j(new Array(l),a3)
for(s=0;s<l;++s)a1[s]=s
B.c.eO(a1,new A.ms(p))
for(r=A.ag(a1).c,k=a1.$flags|0;a1.length>1;l=h){j=B.c.ii(a1,0)
i=B.c.ii(a1,0)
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
if(f>g)A.R(A.nB(f,null))
a1.splice(f,0,l)}d=A.j([a1[0]],a3)
c=A.j([0],a3)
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
fV(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.j([],t.t)
for(s=c.length,r=0;r<b;++r){if(!(r<s))return A.a(c,r)
if(c[r]>0)B.c.C(e,r)}s=e.length
if(s<=2)s=s===0||B.c.gey(e)<=255
else s=!1
if(s){a.V(1,1)
s=e.length
if(s===0){a.V(0,1)
a.V(0,1)
a.V(0,1)
return}a.V(s-1,1)
if(0>=e.length)return A.a(e,0)
q=e[0]
if(q<=1){a.V(0,1)
a.V(q,1)}else{a.V(1,1)
a.V(q,8)}s=e.length
if(s===2){if(1>=s)return A.a(e,1)
a.V(e[1],8)}else B.c.i(c,q,0)
return}p=A.v5(c,b)
o=A.H(19,0,!1,t.p)
for(s=p.length,n=0;n<p.length;p.length===s||(0,A.K)(p),++n){m=p[n].a
if(!(m>=0&&m<19))return A.a(o,m)
B.c.i(o,m,o[m]+1)}l=A.e9(o,19,7)
k=A.ea(new Int32Array(A.o(l)),19)
s=l.length
r=18
for(;;){if(!(r>=4)){j=4
break}m=B.as[r]
if(!(m<s))return A.a(l,m)
if(l[m]!==0){j=r+1
break}--r}a.V(0,1)
a.V(j-4,4)
for(r=0;r<j;++r){m=B.as[r]
if(!(m<s))return A.a(l,m)
a.V(l[m],3)}a.V(0,1)
for(m=p.length,i=k.length,n=0;n<p.length;p.length===m||(0,A.K)(p),++n){h=p[n]
g=h.a
if(!(g>=0&&g<i))return A.a(k,g)
f=k[g]
if(!(g<s))return A.a(l,g)
a.V(f,l[g])
g=h.b
if(g>0)a.V(h.c,g)}s=e.length
if(s===1){if(0>=s)return A.a(e,0)
B.c.i(c,e[0],0)}},
v5(a,b){var s,r,q,p,o,n,m,l,k,j=A.j([],t.cF)
for(s=a.length,r=0;r<b;){if(!(r>=0&&r<s))return A.a(a,r)
q=a[r]
if(q===0){p=0
for(;;){o=r+p
if(o<b){if(!(o<s))return A.a(a,o)
n=a[o]===0}else n=!1
if(!n)break;++p}for(m=p;m>0;)if(m>=11){l=B.a.G(m,11,138)
B.c.C(j,new A.c_(18,7,l-11))
m-=l}else if(m>=3){l=B.a.G(m,3,10)
B.c.C(j,new A.c_(17,3,l-3))
m-=l}else{B.c.C(j,new A.c_(0,0,0));--m}r=o}else{B.c.C(j,new A.c_(q,0,0));++r
for(;;){if(r<b){if(!(r>=0&&r<s))return A.a(a,r)
n=a[r]===q}else n=!1
if(!n)break
p=0
for(;;){o=r+p
if(o<b){if(!(o>=0&&o<s))return A.a(a,o)
n=a[o]===q&&p<6}else n=!1
if(!n)break;++p}if(p>=3)B.c.C(j,new A.c_(16,2,p-3))
else for(k=0;k<p;++k)B.c.C(j,new A.c_(q,0,0))
r=o}}}return j},
ea(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=t.p,g=A.H(b,0,!1,h)
for(s=a.length,r=0,q=0;q<b;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if(p>r)r=p}if(r===0)return g
o=r+1
n=A.H(o,0,!1,h)
for(q=0;q<b;++q){if(!(q<s))return A.a(a,q)
m=a[q]
if(m>0){if(!(m<o))return A.a(n,m)
B.c.i(n,m,n[m]+1)}}B.c.i(n,0,0)
l=A.H(o,0,!1,h)
for(k=0,j=1;j<=r;++j){h=j-1
if(!(h<o))return A.a(n,h)
k=k+n[h]<<1>>>0
B.c.i(l,j,k)}for(q=0;q<b;++q){if(!(q<s))return A.a(a,q)
i=a[q]
if(i>0){if(!(i<o))return A.a(l,i)
B.c.i(g,q,A.vT(l[i],i))
B.c.i(l,i,l[i]+1)}}return g},
vT(a,b){var s,r
for(s=0,r=0;r<b;++r){s=(s<<1|a&1)>>>0
a=a>>>1}return s},
ms:function ms(a){this.a=a},
c_:function c_(a,b,c){this.a=a
this.b=b
this.c=c},
bX(a,b){return((a^b)>>>1&2139062143)+((a&b)>>>0)},
dd(a){if(a<0)return 0
if(a>255)return 255
return a},
lm(a,b,c){return Math.abs(b-c)-Math.abs(a-c)},
u0(a,b,c){return 4278190080},
u1(a,b,c){return a},
u6(a,b,c){if(!(c>=0&&c<b.length))return A.a(b,c)
return b[c]},
u7(a,b,c){var s=c+1
if(!(s>=0&&s<b.length))return A.a(b,s)
return b[s]},
u8(a,b,c){var s=c-1
if(!(s>=0&&s<b.length))return A.a(b,s)
return b[s]},
u9(a,b,c){var s,r,q=b.length
if(!(c>=0&&c<q))return A.a(b,c)
s=b[c]
r=c+1
if(!(r<q))return A.a(b,r)
return A.bX(A.bX(a,b[r]),s)},
ua(a,b,c){var s=c-1
if(!(s>=0&&s<b.length))return A.a(b,s)
return A.bX(a,b[s])},
ub(a,b,c){if(!(c>=0&&c<b.length))return A.a(b,c)
return A.bX(a,b[c])},
uc(a,b,c){var s=c-1,r=b.length
if(!(s>=0&&s<r))return A.a(b,s)
s=b[s]
if(!(c>=0&&c<r))return A.a(b,c)
return A.bX(s,b[c])},
ud(a,b,c){var s,r,q=b.length
if(!(c>=0&&c<q))return A.a(b,c)
s=b[c]
r=c+1
if(!(r<q))return A.a(b,r)
return A.bX(s,b[r])},
u2(a,b,c){var s,r,q=c-1,p=b.length
if(!(q>=0&&q<p))return A.a(b,q)
q=b[q]
if(!(c>=0&&c<p))return A.a(b,c)
s=b[c]
r=c+1
if(!(r<p))return A.a(b,r)
r=b[r]
return A.bX(A.bX(a,q),A.bX(s,r))},
u3(a,b,c){var s,r,q=b.length
if(!(c>=0&&c<q))return A.a(b,c)
s=b[c]
r=c-1
if(!(r>=0&&r<q))return A.a(b,r)
r=b[r]
return A.lm(s>>>24,a>>>24,r>>>24)+A.lm(s>>>16&255,a>>>16&255,r>>>16&255)+A.lm(s>>>8&255,a>>>8&255,r>>>8&255)+A.lm(s&255,a&255,r&255)<=0?s:a},
u4(a,b,c){var s,r,q=b.length
if(!(c>=0&&c<q))return A.a(b,c)
s=b[c]
r=c-1
if(!(r>=0&&r<q))return A.a(b,r)
r=b[r]
return(A.dd((a>>>24)+(s>>>24)-(r>>>24))<<24|A.dd((a>>>16&255)+(s>>>16&255)-(r>>>16&255))<<16|A.dd((a>>>8&255)+(s>>>8&255)-(r>>>8&255))<<8|A.dd((a&255)+(s&255)-(r&255)))>>>0},
u5(a,b,c){var s,r,q,p,o,n=b.length
if(!(c>=0&&c<n))return A.a(b,c)
s=b[c]
r=c-1
if(!(r>=0&&r<n))return A.a(b,r)
r=b[r]
q=A.bX(a,s)
s=q>>>24
n=q>>>16&255
p=q>>>8&255
o=q>>>0&255
return(A.dd(s+B.a.T(s-(r>>>24),2))<<24|A.dd(n+B.a.T(n-(r>>>16&255),2))<<16|A.dd(p+B.a.T(p-(r>>>8&255),2))<<8|A.dd(o+B.a.T(o-(r&255),2)))>>>0},
dc:function dc(a,b){this.a=a
this.b=b},
iv:function iv(a){var _=this
_.a=a
_.c=_.b=0
_.d=null
_.e=0},
lq:function lq(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
ob(a){var s,r=a.length,q=new Uint8Array(r)
for(s=0;s<r;++s){if(!(s<r))return A.a(q,s)
q[s]=a.charCodeAt(s)}return q},
wa(a,b,c,d,e,f,g,h){var s,r,q=A.a_(!1,8192)
A.e7(q,g>>>1)
A.e7(q,h>>>1)
A.e7(q,f-1)
A.e7(q,e-1)
A.e7(q,B.a.G(c,0,16777215))
q.n(3)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.K)(d),++r)d[r].iv(q)
return J.C(B.d.gu(q.c),0,q.a)},
q1(a){var s,r,q,p,o,n
for(s=a.length,r=4,q=0;q<s;++q){p=a[q].b.length
o=(p&1)===1?1:0
r+=8+p+o}n=A.a_(!1,8192)
n.a4(A.ob("RIFF"))
n.M(r)
n.a4(A.ob("WEBP"))
for(s=a.length,q=0;q<a.length;a.length===s||(0,A.K)(a),++q)a[q].iv(n)
return J.C(B.d.gu(n.c),0,n.a)},
e7(a,b){a.n(b&255)
a.n(B.a.j(b,8)&255)
a.n(B.a.j(b,16)&255)},
bY:function bY(a,b){this.a=a
this.b=b},
fu:function fu(){},
hF:function hF(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.r=_.f=$
_.w=1
_.y=_.x=$},
n7(a){var s,r=J.bN(a,t.a6)
for(s=0;s<a;++s)r[s]=new A.hj()
return new A.ex(r,0)},
rA(){var s,r,q=J.aj(5,t.lJ)
for(s=0;s<5;++s)q[s]=A.n7(0)
r=J.aj(64,t.lq)
for(s=0;s<64;++s)r[s]=new A.hk()
return new A.ew(q,r)},
hj:function hj(){this.b=this.a=0},
hk:function hk(){this.b=this.a=0},
ex:function ex(a,b){this.a=a
this.b=b},
ew:function ew(a,b){var _=this
_.a=a
_.b=!1
_.c=0
_.e=_.d=!1
_.f=b},
ey:function ey(){var _=this
_.b=_.a=null
_.e=_.d=0},
hl:function hl(a){this.a=a
this.b=null},
dX:function dX(a,b){this.a=a
this.b=b},
bZ:function bZ(a,b){var _=this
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
eG:function eG(a,b){var _=this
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
lr:function lr(a){this.a=null
this.b=a
this.c=null},
lv:function lv(a,b){this.a=a
this.b=b},
lt:function lt(a,b){this.a=a
this.b=b},
lu:function lu(a,b,c){this.a=a
this.b=b
this.c=c},
ls:function ls(a,b){this.a=a
this.b=b},
ug(a){var s,r,q,p,o,n,m,l,k,j=null,i=t.g,h=0
for(;;){s=a.x
if(s===$){s=a.x=A.j([],i)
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
if(p)throw A.e(A.k("WebP animation frames must fit the "+a.gK()+"x"+a.gI()+" canvas, but frame "+h+" is "+q.gK()+"x"+q.gI()+"."));++h}},
lx(a,b){var s
if(a==null)return 0
s=b.$1(a)
return B.a.G(B.b.a5(s),0,255)},
uj(a){var s=a.c
if(s==null)return null
return s.b===B.S?s.c:A.n9(s).hZ()},
ui(a){var s,r,q,p,o,n
for(s=a.ga8(),r=s.length,q=0;q<s.length;s.length===r||(0,A.K)(s),++q){p=s[q]
if(!(p.ga0()===2||p.ga0()===4))continue
for(o=p.a,o=o.gJ(o);o.H();){n=o.gS()
if(n.gA()!==n.gD())return!0}}return!1},
uh(a){var s
if(a.gaZ().gd3(0))return null
s=A.a_(!1,8192)
a.gaZ().b_(s)
return J.C(B.d.gu(s.c),0,s.a)},
lw:function lw(){},
ly:function ly(){},
lz:function lz(){},
lA:function lA(){},
lB:function lB(){},
fU(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b.gO()
if(f==null||f===a)return b.gY()
s=B.b.h(b.gY())
r=f.gD()
q=f.aP(s)/r
p=f.b
o=p>=3
n=o?f.aN(s)/r:q
m=o?f.aM(s)/r:q
l=p>=4?f.aH(s)/r:1
k=new A.mN(a,a.gD(),q,a.b,n,m,l)
p=a.a
if(s<p&&J.c7(k.$1(s),0))return s
for(j=0,i=1/0,h=0;h<p;++h){g=k.$1(h)
if(g<i){if(g===0){j=h
break}i=g
j=h}}return j},
mN:function mN(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
n9(a){return new A.bI(a.a,a.b,B.d.iK(a.c,0))},
hm:function hm(a,b){this.a=a
this.b=b},
bI:function bI(a,b,c){this.a=a
this.b=b
this.c=c},
Q(a,b,c,d,e,f,g,h,i,j,k,l,m){var s,r=null,q=new A.a4(r,r,r,a,h,e,d,0)
B.c.C(q.ga8(),q)
if(l<0||f<0)A.R(A.aU("Invalid image dimensions "+l+"x"+f,r))
q.c=g
if(b!=null)q.e=A.dr(b)
s=!1
if(j==null)if(m)s=q.gL()===B.A||q.gL()===B.w||q.gL()===B.B||q.gL()===B.e||q.gL()===B.m
q.fj(l,f,c,i,s?q.jN(c,k,i):j)
return q},
hq(a,b,c,d){var s,r,q,p,o=null,n=a.e
n=n==null?o:A.dr(n)
s=a.c
s=s==null?o:A.n9(s)
r=a.w
q=a.r
p=a.f
p=p==null?o:new A.bh(new Uint8Array(A.o(p.a)))
r=new A.a4(o,s,n,p,q,r,a.y,a.z)
r.j3(a,b,c,d)
return r},
aw(a,b,c){var s,r,q,p,o,n=null,m=a.a
m=m==null?n:m.bu(c)
s=a.e
s=s==null?n:A.dr(s)
r=a.c
r=r==null?n:A.n9(r)
q=a.w
p=a.r
o=a.f
o=o==null?n:new A.bh(new Uint8Array(A.o(o.a)))
q=new A.a4(m,r,s,o,p,q,a.y,a.z)
q.j2(a,b,c)
return q},
na(a,b,c){var s,r,q,p,o
for(s=1/0,r=-1/0,q=0;q<16;++q)if((c&B.a.P(1,q))>>>0!==0){p=b[q]
if(p<s)s=p
if(p>r)r=p}if(a<s)o=s
else o=a>r?r:a
return o},
oW(a,b,c){var s,r=a.aO(0,0)
for(s=b.a,s=s.gJ(s);s.H();){A.aJ(r,c,null,null,s.gS())
r.H()}},
rF(a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=null,a3=a6.a,a4=a7.a,a5=a3==null?a2:a3.gO()
if(!(a3 instanceof A.bM)||!(a4 instanceof A.bM)||a5==null||a5.a===0)return!1
s=a5.a
s=s<256?s:256
r=A.Q(a2,a2,B.e,0,B.j,1,a2,0,3,a5,B.e,s,!1)
q=r.a
q.toString
p=t.nu
o=p.a(q).d
for(q=o.$flags|0,n=0;n<s;++n){q&2&&A.b(o)
if(!(n<o.length))return A.a(o,n)
o[n]=n}m=a4.c
l=A.Q(a2,a2,B.e,0,B.j,1,a2,0,m,a2,B.e,s,!1)
A.oW(r,l,a8)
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
hi:function hi(a,b){this.a=a
this.b=b},
a4:function a4(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=null
_.c=b
_.d=null
_.e=c
_.f=d
_.r=e
_.w=f
_.x=$
_.y=g
_.z=h},
jO:function jO(a,b){this.a=a
this.b=b},
jN:function jN(){},
ao:function ao(){},
rC(a,b,c){return new A.du(new Uint16Array(a*b*c),a,b,c)},
du:function du(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
rD(a,b,c){return new A.dv(new Float32Array(a*b*c),a,b,c)},
dv:function dv(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
ez:function ez(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eA:function eA(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eB:function eB(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
eC:function eC(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
dw:function dw(a,b,c,d,e,f){var _=this
_.d=a
_.e=b
_.f=c
_.r=null
_.a=d
_.b=e
_.c=f},
cM:function cM(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
dx:function dx(a,b,c,d,e,f){var _=this
_.d=a
_.e=b
_.f=c
_.r=null
_.a=d
_.b=e
_.c=f},
rE(a,b,c){return new A.dy(new Uint32Array(a*b*c),a,b,c)},
dy:function dy(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
dz:function dz(a,b,c,d,e,f){var _=this
_.d=a
_.e=b
_.f=c
_.r=null
_.a=d
_.b=e
_.c=f},
bM:function bM(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
eH:function eH(a,b){this.a=a
this.b=b},
b7:function b7(){},
f_:function f_(a,b,c){this.c=a
this.a=b
this.b=c},
f0:function f0(a,b,c){this.c=a
this.a=b
this.b=c},
f1:function f1(a,b,c){this.c=a
this.a=b
this.b=c},
f2:function f2(a,b,c){this.c=a
this.a=b
this.b=c},
f3:function f3(a,b,c){this.c=a
this.a=b
this.b=c},
f4:function f4(a,b,c){this.c=a
this.a=b
this.b=c},
f5:function f5(a,b,c){this.c=a
this.a=b
this.b=c},
dL:function dL(a,b,c){this.c=a
this.a=b
this.b=c},
p6(a){return new A.aY(new Uint8Array(A.o(a.c)),a.a,a.b)},
aY:function aY(a,b,c){this.c=a
this.a=b
this.b=c},
nl(a){return new A.cX(-1,0,-a.c,a)},
cX:function cX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nm(a){return new A.cY(-1,0,-a.c,a)},
cY:function cY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nn(a){return new A.cZ(-1,0,-a.c,a)},
cZ:function cZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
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
bn(a,b,c,d,e){a.ac(b-1,c)
return new A.hV(a,b,b+d-1,c+e-1)},
hV:function hV(a,b,c,d){var _=this
_.a=a
_.b=b
_.d=c
_.e=d},
f6(a){return new A.d2(-1,0,0,-1,0,a)},
d2:function d2(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
nr(a){return new A.d3(-1,0,-a.c,a)},
d3:function d3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
f7(a){return new A.d4(-1,0,0,-2,0,a)},
d4:function d4(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
ns(a){return new A.d5(-1,0,-a.c,a)},
d5:function d5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
f8(a){return new A.d6(-1,0,0,-(a.c<<2>>>0),a)},
d6:function d6(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ki(a){return new A.d7(-1,0,-a.c,a)},
d7:function d7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
F:function F(){},
q2(a,b){var s
if(b===B.C)s=A.be(a)>0
else s=a.gL()===B.e&&!a.gai()
return s},
o7(a,b){return b>=5&&b<=8?a.gI():a.gK()},
o6(a,b){return b>=5&&b<=8?a.gK():a.gI()},
wU(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q,p,o
if(!A.q2(a,c))return!1
s=a.X()
r=A.be(a)
q=new A.m3(s,r,A.o7(a,l),A.o6(a,l))
q.jc(a,l)
p=b.X()
o=b.a.gaq()
if(c===B.C){if(A.be(b)!==r)return!1
A.vS(q,p,o,d,e,f,g,j,k)
return!0}if(b.gL()!==B.e||b.a.c!==a.a.c)return!1
switch(c.a){case 1:A.vQ(q,p,o,d,e,f,g,h,i)
return!0
case 3:A.vN(q,p,o,d,e,f,g,h,i)
return!0
case 2:A.vP(q,p,o,d,e,f,g,h,i)
return!0
case 0:return!1}},
vS(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a.b,d=a.a,c=new Int32Array(a3)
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
vQ(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h=a.b,g=a.c-1,f=a.d-1,e=new Int32Array(a3),d=new Int32Array(a3),c=new Float64Array(a3)
for(s=0;s<a3;++s){r=s*a5
q=B.b.h(r)
if(!(s<a3))return A.a(c,s)
c[s]=r-q
p=a.f
p===$&&A.c("colStep")
if(!(s<a3))return A.a(e,s)
e[s]=q*p
o=B.a.G(q+1,0,g)
if(!(s<a3))return A.a(d,s)
d[s]=o*p}for(p=a.a,o=a1*h,n=0;n<a4;++n){m=n*a6
l=B.b.h(m)
k=B.a.G(l+1,0,f)
j=a.e
j===$&&A.c("base")
i=a.r
i===$&&A.c("rowStep")
A.vE(p,j+l*i,j+k*i,b,(a2+n)*a0+o,h,a3,e,d,c,m-l)}},
vE(a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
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
if(r){A.wg(a,l,j,i,h,g,a9,a2,a3,a4)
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
mi(a,b,c,d,e,f){return B.b.h(a+e*(b-a+f*(a+d-c-b))+f*(c-a))},
wg(a,b,c,d,e,f,g,h,a0,a1){var s,r,q,p,o,n,m,l,k=a1-1,j=b+k,i=a.length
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
if((s^r|s^q|s^a[j])!==0){A.v3(a,b,c,d,e,f,g,h,a0,a1)
return}if(!(b>=0&&b<i))return A.a(a,b)
j=a[b]
if(!(c>=0&&c<i))return A.a(a,c)
p=a[c]
if(!(d>=0&&d<i))return A.a(a,d)
o=a[d]
if(!(e>=0&&e<i))return A.a(a,e)
o=A.mi(j,p,o,a[e],f,g)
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
l=A.mi(o,n,m,a[l],f,g)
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
o=A.mi(j,m,n,a[o],f,g)
if(!(l<p))return A.a(h,l)
h[l]=o}j=a0+k
if(!(j>=0&&j<p))return A.a(h,j)
h[j]=s},
v3(a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=b2-1,a1=a4+a0,a2=a3.length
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
j=A.mi(m,l,k,a3[j],a8,a9)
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
vN(a5,a6,a7,a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a5.b,a3=new Int32Array(b0),a4=new Int32Array(b0)
for(s=0;s<b0;s=q){r=B.b.h(s*b2)
q=s+1
p=B.b.h(q*b2)
if(p===r)++p
if(!(s<b0))return A.a(a3,s)
a3[s]=r
if(!(s<b0))return A.a(a4,s)
a4[s]=p}if((a2&1)===0){A.vO(a5,a6,a7,a8,a9,b0,b1,b3,a3,a4)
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
A.w4(n,c+d*b+r*a,e,a,a2,o)}a0=g*e
for(e=a6.$flags|0,f=0;f<a2;++f,h=a1){a1=h+1
c=B.a.U(o[f],a0)
e&2&&A.b(a6)
if(!(h>=0&&h<a6.length))return A.a(a6,h)
a6[h]=c}}}},
vO(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=a5.a,a4=a5.f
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
p.iN(a3,c+e+b*a4,a4,r,a,f,s)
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
w4(a,b,c,d,e,f){var s,r,q,p,o,n,m
for(s=f.length,r=a.length,q=f.$flags|0,p=0;p<c;++p,b+=d)for(o=0;o<e;++o){if(!(o<s))return A.a(f,o)
n=f[o]
m=b+o
if(!(m>=0&&m<r))return A.a(a,m)
m=a[m]
q&2&&A.b(f)
f[o]=n+m}},
vP(d2,d3,d4,d5,d6,d7,d8,d9,e0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6=d2.b,c7=d2.a,c8=d7*4,c9=new Int32Array(c8),d0=new Uint8Array(c8),d1=new Float64Array(d7)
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
if(!b4){b6=A.va(c7,g,c,a9,a1,e)
b0=b6>0}else b6=b3
if(b0){for(b5=0;b5<16;++b5)if(e[b5]>0)b2|=B.a.P(1,b5)
b1=A.q5(e,a9,a1)}b7=c}else{b7=c6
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
a8=A.e4(a9,j,a3,a7,c7[a8])
if(!(a6<4))return A.a(f,a6)
f[a6]=a8}c2=A.e4(a1,f[0],f[1],f[2],f[3])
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
va(a,b,c,d,e,f){var s,r,q,p
for(s=a.length,r=f.$flags|0,q=0;q<16;++q){p=b[q]+c
if(!(p>=0&&p<s))return A.a(a,p)
p=a[p]
r&2&&A.b(f)
if(!(q<16))return A.a(f,q)
f[q]=p}return A.e4(e,A.e4(d,f[0],f[1],f[2],f[3]),A.e4(d,f[4],f[5],f[6],f[7]),A.e4(d,f[8],f[9],f[10],f[11]),A.e4(d,f[12],f[13],f[14],f[15]))},
e4(a,b,c,d,e){var s=-b,r=a*a
return c+0.5*(a*(s+d)+r*(2*b-5*c+4*d-e)+r*a*(s+3*c-3*d+e))},
m3:function m3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.r=_.f=_.e=$},
j4:function j4(){var _=this
_.r=_.f=_.e=_.d=_.c=_.b=_.a=0
_.w=!1},
v1(a){var s=a.gaZ().k(0,"ifd0").gbO()
if(s==null)s=1
return new A.cl(A.o7(a,s),A.o6(a,s))},
vR(a6,a7,a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=null,a1="ifd0",a2=A.qh(a6),a3=A.v1(a2),a4=a3.a,a5=a3.b
if(a8==null||a8<=0){b3.toString
a8=B.b.a5(b3*(a5/a4))}if(b3==null||b3<=0)b3=B.b.a5(a8*(a4/a5))
for(a2=a6.ga8(),s=a2.length,r=t.N,q=t.P,p=t.p,o=t.r,n=t.g,m=a0,l=0;l<a2.length;a2.length===s||(0,A.K)(a2),++l){k=a2[l]
j=k.e
j=(j==null?k.e=new A.b4(A.E(r,q)):j).a
if(!j.ad(a1))j.i(0,a1,new A.aD(A.E(p,o),new A.aN(A.E(r,q))))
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
e=j==null?0:j}d=Math.max(1,B.b.a5(b3*f/a4))
c=Math.max(1,B.b.a5(a8*e/a5))
b=k.x
a=A.q3((b===$?k.x=A.j([],n):b).length>1?A.aw(k,!0,!1):k,a7,c,a9,!1,b1,d)
j=m==null
if(!j)m.aI(a)
if(j)m=a}m.toString
return m},
q3(g1,g2,g3,g4,g5,g6,g7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8=null,f9="ifd0",g0={}
g0.a=g4
s=g7==null
if(s&&g3==null)throw A.e(A.k("Invalid size"))
if(A.qe(g1))return A.vR(g1,g2,g3,g4,!1,g6,!0,g7)
if(g1.gai())g0.a=B.C
r=1
if(g1.gaZ().k(0,f9).a.ad(274)&&g1.gaZ().k(0,f9).gbO()!==1){q=g1.gaZ().k(0,f9).gbO()
q.toString
if(q>=2&&q<=8&&B.c.mZ(g1.ga8(),new A.mv(g0)))r=q
else g1=A.q0(g1)}p=A.o7(g1,r)
o=A.o6(g1,r)
if(g3==null||g3<=0){g7.toString
g3=B.b.a5(g7*(o/p))}if(s||g7<=0)g7=B.b.a5(g3*(p/o))
if(g7===p&&g3===o)return r===1?A.aw(g1,!1,!1):A.q0(g1)
n=new Int32Array(g7)
for(m=0;m<g7;++m){s=B.a.U(m*p,g7)
if(!(m<g7))return A.a(n,m)
n[m]=s}l=new Int32Array(g3)
for(k=0;k<g3;++k){s=B.a.U(k*o,g3)
if(!(k<g3))return A.a(l,k)
l[k]=s}j=g1.ga8().length
for(s=r>=5,q=t.g,i=r<=8,h=f8,g=0;g<j;++g){f=g1.x
if(f===$)f=g1.x=A.j([],q)
if(!(g<f.length))return A.a(f,g)
e=f[g]
d=A.hq(e,g3,!0,g7)
c=h==null
if(!c)h.aI(d)
if(c)h=d
c=s&&i
b=e.a
if(c){c=b==null?f8:b.a
if(c==null)c=0}else{c=b==null?f8:b.b
if(c==null)c=0}a=c/g3
if(s&&i){c=b==null?f8:b.b
if(c==null)c=0}else{c=b==null?f8:b.a
if(c==null)c=0}a0=c/g7
if(A.wU(e,d,g0.a,0,0,g7,g3,a0,a,n,l,r))continue
c=g0.a
if(c===B.dO){a1=e.au(0,0)
a2=e.ga0()===2||e.ga0()===4
for(k=0;k<g3;k=a4){a3=B.b.h(k*a)
a4=k+1
a5=B.b.h(a4*a)
if(a5===a3)++a5
for(m=0;m<g7;m=a7){a6=B.b.h(m*a0)
a7=m+1
a8=B.b.h(a7*a0)
if(a8===a6)++a8
for(a9=a3,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,b7=0,b8=0,b9=!1,c0=!1;a9<a5;++a9)for(c1=a6;c1<a8;++c1,++b4){c=e.a
if(c!=null)c.R(c1,a9,a1)
c2=a1.gq()
c3=a1.gv()
c4=a1.gB()
c5=a1.gA()
if(b9){b5+=c2*c5
b6+=c3*c5
b7+=c4*c5}else if(b4===0){b8=c5
b9=!1}else{b9=a2&&c5!==b8
if(b9){b5=b0*b8+c2*c5
b6=b1*b8+c3*c5
b7=b2*b8+c4*c5}}c0=c0||c5<0
b0+=c2
b1+=c3
b2+=c4
b3+=c5}if(b9&&!c0){c=d.a
if(c!=null)c.am(m,k,b5/b3,b6/b3,b7/b3,b3/b4)
continue}c=d.a
if(c!=null)c.am(m,k,b0/b4,b1/b4,b2/b4,b3/b4)}}}else if(c===B.C){c=e.a
if((c==null?f8:c.gO())!=null)for(k=0;k<g3;++k){if(!(k<g3))return A.a(l,k)
c6=l[k]
for(m=0;m<g7;++m){if(!(m<g7))return A.a(n,m)
c=n[m]
b=e.a
c=b==null?f8:B.b.h(b.aO(c,c6).gY())
if(c==null)c=0
b=d.a
if(b!=null)b.aQ(m,k,c)}}else{a1=e.au(0,0)
for(k=0;k<g3;++k){if(!(k<g3))return A.a(l,k)
a9=l[k]
for(m=0;m<g7;++m){if(!(m<g7))return A.a(n,m)
c=n[m]
b=e.a
if(b!=null)b.R(c,a9,a1)
c=a1.gq()
b=a1.gv()
c7=a1.gB()
c8=a1.gA()
c9=d.a
if(c9!=null)c9.am(m,k,c,b,c7,c8)}}}}else if(c===B.dN){d0=e.au(0,0)
d1=e.au(0,0)
d2=e.au(0,0)
d3=e.au(0,0)
c=e.a
b=c==null
c7=b?f8:c.a
d4=(c7==null?0:c7)-1
c=b?f8:c.b
d5=(c==null?0:c)-1
for(k=0;k<g3;++k){d6=k*a
d7=B.b.h(d6)
d8=d6-d7
d9=B.a.G(d7+1,0,d5)
for(m=0;m<g7;++m){e0=m*a0
e1=B.b.h(e0)
e2=e0-e1
e3=B.a.G(e1+1,0,d4)
c=e.a
if(c!=null)c.R(e1,d7,d0)
c=e.a
if(c!=null)c.R(e1,d9,d1)
c=e.a
if(c!=null)c.R(e3,d7,d2)
c=e.a
if(c!=null)c.R(e3,d9,d3)
e4=d0.gA()
e5=d2.gA()
e6=d1.gA()
e7=d3.gA()
e8=e4+e2*(e5-e4+d8*(e4+e7-e6-e5))+d8*(e6-e4)
if((e4!==e5||e4!==e6||e4!==e7)&&e8>0){c=A.fS(d0.gq(),d2.gq(),d1.gq(),d3.gq(),e4,e5,e6,e7,e2,d8,e8)
b=A.fS(d0.gv(),d2.gv(),d1.gv(),d3.gv(),e4,e5,e6,e7,e2,d8,e8)
c7=A.fS(d0.gB(),d2.gB(),d1.gB(),d3.gB(),e4,e5,e6,e7,e2,d8,e8)
c8=d.a
if(c8!=null)c8.am(m,k,c,b,c7,e8)
continue}c=d0.gq()
b=d2.gq()
c7=d1.gq()
c8=d3.gq()
c9=d0.gv()
e9=d2.gv()
f0=d1.gv()
f1=d3.gv()
f2=d0.gB()
f3=d2.gB()
f4=d1.gB()
f5=d3.gB()
f6=d.a
if(f6!=null)f6.am(m,k,c+e2*(b-c+d8*(c+c8-c7-b))+d8*(c7-c),c9+e2*(e9-c9+d8*(c9+f1-f0-e9))+d8*(f0-c9),f2+e2*(f3-f2+d8*(f2+f5-f4-f3))+d8*(f4-f2),e8)}}}else for(k=0;k<g3;++k){f7=k*a
for(m=0;m<g7;++m)d.cr(m,k,e.eG(m*a0,f7,g0.a))}}if(r!==1)h.gaZ().k(0,f9).sbO(f8)
h.toString
return h},
mv:function mv(a){this.a=a},
ww(a,b){switch(b.a){case 0:A.iX(a)
break
case 1:A.nZ(a)
break
case 2:A.qb(a)
break}return a},
nZ(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=null,a2=a3.ga8().length
for(s=t.g,r=0;r<a2;++r){q=a3.x
if(q===$)q=a3.x=A.j([],s)
if(!(r<q.length))return A.a(q,r)
p=q[r]
o=p.a
n=o==null
m=n?a1:o.a
if(m==null)m=0
l=n?a1:o.b
if(l==null)l=0
k=B.a.T(l,2)
if(!n){j=J.L(o.gu(o))
if(j==null){o=p.a
o=o==null?a1:o.gu(o)
if(o==null)o=B.d.gu(new Uint8Array(0))
j=J.L(o)}i=p.a.gaq()
h=new Uint8Array(i)
for(g=l-1,f=0;f<k;++f,--g){e=f*i
d=g*i
B.d.ar(h,0,i,j,e)
B.d.ar(j,e,e+i,j,d)
B.d.an(j,d,d+i,h)}continue}o=a3.a
if((o==null?a1:o.gO())!=null)for(g=l-1,f=0;f<k;++f,--g)for(c=0;c<m;++c){o=p.a
b=o==null?a1:o.R(c,f,a1)
if(b==null)b=new A.F()
o=p.a
a=o==null?a1:o.R(c,g,a1)
if(a==null)a=new A.F()
a0=b.gY()
b.sY(a.gY())
a.sY(a0)}else for(g=l-1,f=0;f<k;++f,--g)for(c=0;c<m;++c){o=p.a
b=o==null?a1:o.R(c,f,a1)
if(b==null)b=new A.F()
o=p.a
a=o==null?a1:o.R(c,g,a1)
if(a==null)a=new A.F()
a0=b.gq()
b.sq(a.gq())
a.sq(a0)
a0=b.gv()
b.sv(a.gv())
a.sv(a0)
a0=b.gB()
b.sB(a.gB())
a.sB(a0)
a0=b.gA()
b.sA(a.gA())
a.sA(a0)}}return a3},
iX(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=null,a1=a2.ga8().length
for(s=t.g,r=0;r<a1;++r){q=a2.x
if(q===$)q=a2.x=A.j([],s)
if(!(r<q.length))return A.a(q,r)
p=q[r]
o=p.a
n=o==null
m=n?a0:o.a
if(m==null)m=0
l=n?a0:o.b
if(l==null)l=0
k=B.a.T(m,2)
j=A.be(p)
if(j>0){o=p.a
i=o==null?a0:J.L(o.gu(o))
if(i==null){o=p.a
o=o==null?a0:o.gu(o)
if(o==null)o=B.d.gu(new Uint8Array(0))
i=J.L(o)}h=p.a.gaq()
for(g=0;g<l;++g)A.qn(i,g*h,m,j)
continue}o=a2.a
if((o==null?a0:o.gO())!=null)for(f=m-1,g=0;g<l;++g)for(e=f,d=0;d<k;++d,--e){o=p.a
c=o==null?a0:o.R(d,g,a0)
if(c==null)c=new A.F()
o=p.a
b=o==null?a0:o.R(e,g,a0)
if(b==null)b=new A.F()
a=c.gY()
c.sY(b.gY())
b.sY(a)}else for(f=m-1,g=0;g<l;++g)for(e=f,d=0;d<k;++d,--e){o=p.a
c=o==null?a0:o.R(d,g,a0)
if(c==null)c=new A.F()
o=p.a
b=o==null?a0:o.R(e,g,a0)
if(b==null)b=new A.F()
a=c.gq()
c.sq(b.gq())
b.sq(a)
a=c.gv()
c.sv(b.gv())
b.sv(a)
a=c.gB()
c.sB(b.gB())
b.sB(a)
a=c.gA()
c.sA(b.gA())
b.sA(a)}}return a2},
qb(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=a1.ga8().length
for(s=t.g,r=0;r<a0;++r){q=a1.x
if(q===$)q=a1.x=A.j([],s)
if(!(r<q.length))return A.a(q,r)
p=q[r]
o=p.a
n=o==null
m=n?a:o.a
if(m==null)m=0
l=n?a:o.b
if(l==null)l=0
k=A.be(p)
if(k>0){o=p.a
o=o==null?a:J.L(o.gu(o))
if(o==null){o=p.a
o=o==null?a:o.gu(o)
if(o==null)o=B.d.gu(new Uint8Array(0))
o=J.L(o)}A.qn(o,0,m*l,k)
continue}o=p.a
if((o==null?a:o.gO())!=null)for(j=l-1,i=m-1,h=0;h<=j;++h,--j){g=h===j?B.a.T(m,2):m
for(f=i,e=0;e<g;++e,--f){o=p.a
d=o==null?a:o.R(e,h,a)
if(d==null)d=new A.F()
o=p.a
c=o==null?a:o.R(f,j,a)
if(c==null)c=new A.F()
b=d.gY()
d.sY(c.gY())
c.sY(b)}}else for(j=l-1,i=m-1,h=0;h<=j;++h,--j){g=h===j?B.a.T(m,2):m
for(f=i,e=0;e<g;++e,--f){o=p.a
d=o==null?a:o.R(e,h,a)
if(d==null)d=new A.F()
o=p.a
c=o==null?a:o.R(f,j,a)
if(c==null)c=new A.F()
b=d.gq()
d.sq(c.gq())
c.sq(b)
b=d.gv()
d.sv(c.gv())
c.sv(b)
b=d.gB()
d.sB(c.gB())
c.sB(b)
b=d.gA()
d.sA(c.gA())
c.sA(b)}}}return a1},
jv:function jv(a,b){this.a=a
this.b=b},
qe(a){return B.c.hD(a.ga8(),new A.mF(a))},
qh(a){return B.c.eB(a.ga8(),new A.mL())},
mF:function mF(a){this.a=a},
mL:function mL(){},
fT(a,b){var s,r,q,p,o=B.bc.hY(A.pw(a),!0)
try{s=o.ae(b).X()
if(J.aT(s)===b)o.ae(1).X()
return s}catch(q){p=A.aR(q)
if(p instanceof A.bw){r=p
p=A.k("Invalid compressed data: "+r.a)
throw A.e(p)}else throw q}finally{o.hP()}},
pw(a){var s=new A.iJ(B.T)
s.eW(a,B.T,null,null)
return s},
iJ:function iJ(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
oc(a){var s,r,q,p,o,n,m
for(s=a.ga8(),r=s.length,q=null,p=0;p<s.length;s.length===r||(0,A.K)(s),++p){o=s[p]
n=o.a
m=(n==null?null:n.gO())!=null?o.mJ(!0,o.ga0()):A.aw(o,!0,!1)
n=q==null
if(!n)q.aI(m)
if(n)q=m}q.toString
return q},
xE(a){return B.c.hD(a.ga8(),new A.mS())?A.oc(a):a},
mS:function mS(){},
k(a){return new A.hr(a)},
hr:function hr(a){this.a=a},
w(a,b,c,d){var s=J.a8(a),r=s.gt(a)
s=c==null?s.gt(a):d+c
return new A.ac(a,d,Math.min(r,s),d,b)},
v(a,b,c){var s=a.a,r=a.d,q=J.aT(s),p=b==null?a.c:a.d+c+b
return new A.ac(s,a.b,Math.min(q,p),r+c,a.e)},
ac:function ac(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
nk(a,b,c){var s=new Int32Array(256),r=new Int32Array(0),q=new Int32Array(65536)
s=new A.hR(c,s,r,q,new Uint16Array(65536))
s.l4(b)
s.hA(a)
return s},
hR:function hR(a,b,c,d,e){var _=this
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
a_(a,b){return new A.hT(a,new Uint8Array(b))},
hT:function hT(a,b){this.a=0
this.b=a
this.c=b},
kK:function kK(a,b){this.a=a
this.b=b},
ic:function ic(){},
b9:function b9(a,b){this.a=a
this.b=b},
hO:function hO(a,b){this.a=a
this.b=b},
k8:function k8(a){this.c=a},
k9:function k9(){},
eN:function eN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rR(a){var s=null,r=A.q7(a)
if(r==null)return s
return new A.hP(a,r.gK(),r.gI(),A.ow(r,4,3).a,s,s,s)},
rS(a){var s,r,q,p,o,n,m=null,l=A.q7(a.a),k=l.gI()>l.gK()?a.b:m,j=A.q3(l,m,k,B.C,!1,m,l.gK()>=l.gI()?a.b:m)
k=a.c
s=A.ws(k,j)
if(s==null)return m
r=new Uint8Array(A.o(s))
q=j.gK()
p=j.gI()
o=l.gI()
n=l.gK()
k=$.qT().ng(k,m)
return new A.hP(r,q,p,a.d?A.ow(j,4,3).a:m,k,o,n)},
hP:function hP(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
kc:function kc(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lC:function lC(a,b,c){this.a=a
this.b=b
this.c=c},
fv:function fv(a,b){this.a=a
this.b=b},
o8(){var s=0,r=A.vF(t.x),q,p,o
var $async$o8=A.w8(function(a,b){if(a===1)return A.uY(b,r)
for(;;)switch(s){case 0:$.mT().hC(new A.eN("[native implementations worker]: Starting...",null,$.oe().$1(null),B.dU))
q=A.bE(v.G.self)
p=new A.mR()
if(typeof p=="function")A.R(A.aU("Attempting to rewrap a JS function.",null))
o=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.v7,p)
o[$.od()]=p
q.onmessage=o
return A.uZ(null,r)}})
return A.v_($async$o8,r)},
pW(a,b){var s,r,q
try{A.bE(v.G.self).postMessage(A.o3(A.ng(["label",a,"data",b],t.N,t.z)))}catch(q){s=A.aR(q)
r=A.c6(q)
$.mT().i1(u.g+A.y(s)+", "+A.y(r))}},
vM(a,b,c){var s,r,q,p
a=a
if(a!=null)try{s=A.o3(a)
if(s!=null)a=s}catch(p){a=J.ef(a)}try{A.bE(v.G.self).postMessage(A.o3(A.ng(["label","stacktrace","origin",c,"error",a,"stacktrace",b.E(0)],t.N,t.X)))}catch(p){r=A.aR(p)
q=A.c6(p)
$.mT().i1(u.g+A.y(r)+", "+A.y(q))}},
mR:function mR(){},
rT(a){var s=B.n.nf(a,".")
if(s<0||s+1>=a.length)return a
return B.n.eR(a,s+1).toLowerCase()},
kd:function kd(a,b){this.a=a
this.b=b},
tw(a){throw A.e(A.br("Uint64List not supported on the web."))},
jg(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bp(b,c,B.a.U(a.byteLength,s))
return J.os(B.d.gu(a),a.byteOffset+b*s,(c-b)*s)},
rG(a,b,c){return J.mZ(a,b,c)},
im(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bp(b,c,B.a.U(a.byteLength,s))
return J.C(B.d.gu(a),a.byteOffset+b*s,(c-b)*s)},
pk(a,b,c){return J.a1(a,b,c)},
rw(a){return J.ot(a,0,null)},
rx(a){return a.nL(0,0,null)},
qp(a){return v.mangledGlobalNames[a]},
qj(a,b,c){A.wj(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
wi(a){var s,r=a.c
try{if(A.vk(a,r)){s=A.n1("Invalid gzip header checksum")
throw A.e(s)}}finally{a.c=A.m(r)}},
vk(a,b){var s,r,q,p,o,n,m,l,k
if(a.gt(0)<10)return!1
if(a.F()!==31||a.F()!==139||a.F()!==8)return!1
s=a.F()
if((s&2)===0)return!1
a.cd(0,6)
if((s&4)!==0){if(a.gt(0)<2)return!1
r=(a.F()|a.F()<<8)>>>0
if(a.gt(0)<r)return!1
a.cd(0,r)}for(q=0;q<2;++q)if((s&B.fn[q])!==0)for(;;){p=a.c
o=a.d
o===$&&A.c("_length")
if(p<o){o=a.b
o.toString
a.c=p+1
if(!(p>=0&&p<o.length))return A.a(o,p)
p=o[p]!==0}else p=!1
if(!p)break}if(a.gt(0)<2)return!1
n=a.c
p=a.F()
o=a.F()
a.c=b
for(m=n-b,l=0;m>0;){k=Math.min(m,8192)
l=A.bf(a.eS(k<8192?k:8192).X(),l)
m-=k}return(l&65535)!==(p|o<<8)>>>0},
q4(a,b){var s,r,q,p,o=a.gdI()
try{s=a.gt(a)
p=s
if(typeof p!=="number")return p.iB()
if(p<=0)return
p=s
if(typeof p!=="number")return p.dO()
p=p<65536?s:65536
r=new Uint8Array(p)
while(!a.gex()){q=a.ie(r,0,J.aT(r))
p=q
if(typeof p!=="number")return p.iB()
if(p<=0)break
b.d8(r,q)}}finally{a.dQ(o)}},
wx(a){var s=A.o_(a.ae(a.gt(0)).X(),1)
return s},
o_(a,b){var s=A.uS(a,b)
return s},
uS(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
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
bf(a,b){var s,r,q,p
if(t.D.b(a)&&a.length>=32)return A.v9(a,b)
s=J.a8(a)
r=s.gt(a)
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
v6(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
v9(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.pY
if(c7==null)c7=$.pY=A.v6(B.D)
s=c8.length
r=J.os(B.d.gu(c8),c8.byteOffset,s)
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
iW(a,b){var s,r,q,p=B.lw.gcc()
p=A.u(p,A.n(p).m("f.E"))
for(s=1,r="";s<=b;++s,r=q){q=B.b.h(B.b.a7(a/Math.pow(83,b-s),83))
if(q>=0&&q<p.length){if(!(q>=0&&q<p.length))return A.a(p,q)
q=p[q]}else q=null
q=r+A.y(q)}return r.charCodeAt(0)==0?r:r},
nY(a,b,c,d,e,f,g,h,i,j,k){var s,r,q,p,o,n,m,l
if(j==null)j=0
if(k==null)k=0
if(i==null)i=b.gK()
if(h==null)h=b.gI()
if(e==null)e=a.gK()<b.gK()?a.gK():b.gK()
if(d==null)d=a.gI()<b.gI()?a.gI():b.gI()
s=c===B.ac
if(!s&&a.gai())a=A.oc(a)
r=h/d
q=i/e
p=t.p
o=J.aj(d,p)
for(n=0;n<d;++n)o[n]=k+B.b.h(n*r)
m=J.aj(e,p)
for(l=0;l<e;++l)m[l]=j+B.b.h(l*q)
if(s)A.vc(b,a,f,g,e,d,m,o,null,B.bd)
else A.v8(b,a,f,g,e,d,m,o,c,!1,null,B.bd)
return a},
vc(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a6.gK(),a3=a6.gI(),a4=A.be(a5)
if(a4>0&&A.be(a6)===a4&&a5.gL()===a6.gL()&&a5.gai()===a6.gai()&&a7>=0&&a8>=0){s=a5.X()
r=a6.X()
q=a5.a.gaq()
p=a6.a.gaq()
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
a=b==null?null:b.R(k,j,a)
if(a==null)a=new A.F()
a6.cr(a1,a0,a)}},
v8(a,b,c,d,e,f,g,h,i,j,a0,a1){var s,r,q,p,o,n,m,l,k
for(s=g.length,r=h.length,q=null,p=0;p<f;++p)for(o=d+p,n=0;n<e;++n){if(!(n<s))return A.a(g,n)
m=g[n]
if(!(p<r))return A.a(h,p)
l=h[p]
k=a.a
q=k==null?null:k.R(m,l,q)
if(q==null)q=new A.F()
A.wr(b,c+n,o,q,i,!1,a0,a1)}},
wr(a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7
if(!a8.i7(a9,b0))return a8
if(b2===B.ac||a8.gai())if(a8.i7(a9,b0)){a8.aO(a9,b0).bc(b1)
return a8}s=b1.gaf()
r=b1.gag()
q=b1.gah()
p=b1.gt(b1)<4?1:b1.ga1()
if(p===0)return a8
o=a8.aO(a9,b0)
n=o.gaf()
m=o.gag()
l=o.gah()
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
h=B.b.G(p,0.01,1)
i=p<0
d=i?0:1
c=B.b.G(s/h*d,0,0.99)
d=B.b.G(p,0.01,1)
h=i?0:1
b=B.b.G(r/d*h,0,0.99)
h=B.b.G(p,0.01,1)
i=i?0:1
a=B.b.G(q/h*i,0,0.99)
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
o.saf((s*p+n*k*a5)*a7)
o.sag((r*p+m*k*a5)*a7)
o.sah((q*p+l*k*a5)*a7)
o.sa1(a6)
return a8},
qa(a,b,c,d,e,f,g){var s,r=B.b.G(Math.min(d,e),0,a.gK()-1),q=B.b.G(Math.min(f,g),0,a.gI()-1),p=B.b.G(Math.max(d,e),0,a.gK()-1),o=B.b.G(Math.max(f,g),0,a.gI()-1),n=a.a.bq(0,r,q,p-r+1,o-q+1)
for(s=n.a;n.H();)s.bc(c)
return a},
c4(a){if(a.gK()<1||a.gI()<1||a.a==null)throw A.e(A.k("Cannot encode an empty image"))},
O(a,b){var s,r,q
try{r=a.$0()
return r}catch(q){s=A.aR(q)
if(s instanceof A.hr)throw q
throw A.e(A.k("Invalid image data: "+A.y(s)))}},
rt(a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=b2<16384,a5=a8>b0?b0:a8
for(s=1;s<=a5;)s=s<<1>>>0
s=s>>>1
r=s>>>1
q=A.j([0,0],t.t)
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
A.ep(a,a6[c],q)
a0=q[0]
a1=q[1]
if(!(d>=0&&d<p))return A.a(a6,d)
a=a6[d]
if(!(b>=0&&b<p))return A.a(a6,b)
A.ep(a,a6[b],q)
a2=q[0]
a3=q[1]
A.ep(a0,a2,q)
a=q[0]
a6.$flags&2&&A.b(a6)
a6[e]=a
a6[d]=q[1]
A.ep(a1,a3,q)
a=q[0]
a6.$flags&2&&A.b(a6)
a6[c]=a
a6[b]=q[1]}else{if(!(e>=0&&e<p))return A.a(a6,e)
a=a6[e]
if(!(c>=0&&c<p))return A.a(a6,c)
A.eq(a,a6[c],q)
a0=q[0]
a1=q[1]
if(!(d>=0&&d<p))return A.a(a6,d)
a=a6[d]
if(!(b>=0&&b<p))return A.a(a6,b)
A.eq(a,a6[b],q)
a2=q[0]
a3=q[1]
A.eq(a0,a2,q)
a=q[0]
a6.$flags&2&&A.b(a6)
a6[e]=a
a6[d]=q[1]
A.eq(a1,a3,q)
a=q[0]
a6.$flags&2&&A.b(a6)
a6[c]=a
a6[b]=q[1]}}if(i){c=e+m
if(a4){if(!(e>=0&&e<p))return A.a(a6,e)
a=a6[e]
if(!(c>=0&&c<p))return A.a(a6,c)
A.ep(a,a6[c],q)
a0=q[0]
a=q[1]
a6.$flags&2&&A.b(a6)
a6[c]=a}else{if(!(e>=0&&e<p))return A.a(a6,e)
a=a6[e]
if(!(c>=0&&c<p))return A.a(a6,c)
A.eq(a,a6[c],q)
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
A.ep(i,a6[d],q)
a0=q[0]
i=q[1]
a6.$flags&2&&A.b(a6)
a6[d]=i}else{if(!(e>=0&&e<p))return A.a(a6,e)
i=a6[e]
if(!(d>=0&&d<p))return A.a(a6,d)
A.eq(i,a6[d],q)
a0=q[0]
i=q[1]
a6.$flags&2&&A.b(a6)
a6[d]=i}a6.$flags&2&&A.b(a6)
if(!(e>=0&&e<p))return A.a(a6,e)
a6[e]=a0}}r=s>>>1}},
ep(a,b,c){var s,r,q,p,o=$.ax()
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
eq(a,b,c){var s=a-B.a.j(b,1)&65535
B.c.i(c,1,s)
B.c.i(c,0,b+s-32768&65535)},
wv(a){var s,r,q,p,o,n,m=a.toLowerCase()
if(B.n.bn(m,".jpg")||B.n.bn(m,".jpeg")){s=new Uint8Array(64)
r=new Uint8Array(64)
q=new Float32Array(64)
p=new Float32Array(64)
o=new Int32Array(64)
n=new Int32Array(64)
s=new A.jY(s,r,q,p,o,n,new Int32Array(2048))
s.e=s.dg(B.cp,B.ap)
s.f=s.dg(B.bU,B.ap)
s.r=s.dg(B.by,B.bI)
s.w=s.dg(B.bN,B.c3)
s.l3()
s.iF(100)
return s}if(B.n.bn(m,".png"))return A.t5()
if(B.n.bn(m,".tga"))return new A.kS()
if(B.n.bn(m,".gif"))return new A.jB()
if(B.n.bn(m,".tif")||B.n.bn(m,".tiff"))return new A.kX()
if(B.n.bn(m,".bmp"))return new A.jd()
if(B.n.bn(m,".ico"))return new A.jI()
if(B.n.bn(m,".cur"))return new A.ji()
if(B.n.bn(m,".pvr"))return new A.kH()
if(B.n.bn(m,".webp"))return new A.lw()
if(B.n.bn(m,".ff"))return new A.ju()
return null},
wu(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=268435456,d=A.p1(!0,f)
if(d.aW(a))return d
s=A.p8(f)
if(s.aW(a))return s
r=new A.jx(e)
if(r.aW(a))return r
q=new A.lr(e)
if(q.aW(a))return q
p=new A.kU(e)
if(p.fY(A.w(a,!1,f,0),!0)!=null)return p
o=new A.kw(e)
if(o.aW(a))return o
if(A.rs(a))return new A.jo(e)
n=A.r6(!1,f)
if(n.aW(a))return n
m=new A.hg(e)
if(m.aW(a))return m
l=new A.kq(e)
l.b=A.w(a,!1,f,0)
if(A.p9(l.eb())!==B.aD)return l
k=new A.kO(e)
j=A.w(a,!1,f,0)
i=k.a=new A.fj(B.aE)
i.bv(j)
if(i.i9())return k
h=new A.jE(e)
if(h.aW(a))return h
g=new A.kD(e)
if(g.aW(a))return g
return f},
q7(a){var s=A.wu(a)
return s==null?null:s.bf(a,null)},
ws(a,b){var s=A.wv(a)
if(s==null)return null
return s.bJ(b)},
wR(b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
if($.nP==null){s=new Uint8Array(768)
for(r=0;r<256;++r){q=256+r
if(!(q<768))return A.a(s,q)
s[q]=r}for(r=256;r<512;++r){q=256+r
if(!(q<768))return A.a(s,q)
s[q]=255}$.nP=s}for(q=b4.length,p=b7.$flags|0,r=0;r<64;++r){o=b5+r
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
b7[a9]=l-b}for(q=$.nP,p=b6.$flags|0,r=0;r<64;++r){q.toString
o=B.a.j(b7[r]+8,4)
o=384+((o&2147483647)-((o&2147483648)>>>0))
if(!(o>=0&&o<768))return A.a(q,o)
o=q[o]
p&2&&A.b(b6)
if(!(r<64))return A.a(b6,r)
b6[r]=o}},
co(a,b){return(a&65535)*b+((a>>>16)*b&65535)*65536>>>0},
wN(d1,d2,d3,d4,d5,d6,d7,d8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=d8.a,c6=d8.b,c7=d8.c,c8=d1.b,c9=c8.length,d0=c9<=5
for(s=0;s<c9;++s){r=c8[s]
d0=d0&&r>=1&&r<c5}q=d3.length
if(q<c5||d4.length<c5||d5.length<c5||d6.length<c5||d1.a.length!==c5||d2.gia().length<=4095||!d0)throw A.e(A.aU("optimalCover needs "+c5+" of every array",null))
p=c5+1
o=new Float64Array(p)
B.q.ab(o,1,p,1/0)
n=new Uint16Array(p)
m=new Uint8Array(p)
l=d2.gia()
k=d1.a
j=new Float64Array(c9)
for(s=0;s<c9;++s){i=d2.i_(c8[s],d7)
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
b7=a7+d2.i_(b5>>>12,d7)}else{s=b4-1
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
c1(a,b){return((a^b)>>>1&2139062143)+((a&b)>>>0)},
pG(a,b,c){var s,r,q,p,o=(a>>>24)+(b>>>24)-(c>>>24)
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
pH(a,b,c){var s,r,q,p,o=A.c1(a,b),n=o>>>24
n+=B.a.T(n-(c>>>24),2)
if(n<0)s=0
else s=n>255?255:n
n=o>>>16&255
n+=B.a.T(n-(c>>>16&255),2)
if(n<0)r=0
else r=n>255?255:n
n=o>>>8&255
n+=B.a.T(n-(c>>>8&255),2)
if(n<0)q=0
else q=n>255?255:n
n=o&255
n+=B.a.T(n-(c&255),2)
if(n<0)p=0
else p=n>255?255:n
return(s<<24|r<<16|q<<8|p)>>>0},
mo(a,b,c){return Math.abs(b-c)-Math.abs(a-c)},
pV(a,b,c){return A.mo(a>>>24,b>>>24,c>>>24)+A.mo(a>>>16&255,b>>>16&255,c>>>16&255)+A.mo(a>>>8&255,b>>>8&255,c>>>8&255)+A.mo(a&255,b&255,c&255)<=0?a:b},
wP(a,b,c,d,e){switch(a){case 0:return 4278190080
case 1:return b
case 2:return c
case 3:return e
case 4:return d
case 5:return A.c1(A.c1(b,e),c)
case 6:return A.c1(b,d)
case 7:return A.c1(b,c)
case 8:return A.c1(d,c)
case 9:return A.c1(c,e)
case 10:return A.c1(A.c1(b,d),A.c1(c,e))
case 11:return A.pV(c,b,d)
case 12:return A.pG(b,c,d)
default:return A.pH(b,c,d)}},
wX(b5,b6,b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=A.H(b8*b9,11,!1,t.p),b3=new Int32Array(14),b4=new Uint32Array(14)
for(s=b5.length,r=0;r<b9;++r)for(q=r*b8,p=r*c0,o=p+c0,n=0;n<b8;++n){m=n*c0
l=B.a.G(m+c0,0,b6)
k=B.a.G(o,0,b7)
B.u.ab(b3,0,14,0)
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
b4[11]=A.pV(a,c,a0)
b4[12]=A.pG(c,a,a0)
b4[13]=A.pH(c,a,a0)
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
wc(a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=B.a.ger(a9)-1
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
g=A.wP(e,d,c,b,a1[f])}}if(!(h>=0&&h<s))return A.a(a1,h)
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
xG(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=b*c,i=A.H(280,0,!1,t.p)
for(s=d.length,r=0;r<s;++r){q=d[r]
if(!(q<280))return A.a(i,q)
B.c.i(i,q,i[q]+1)}p=A.e9(i,280,15)
o=A.ea(new Int32Array(A.o(p)),280)
a.V(0,1)
A.fV(a,280,p)
a.V(1,1)
a.V(0,1)
a.V(0,1)
a.V(0,1)
a.V(1,1)
a.V(0,1)
a.V(0,1)
a.V(0,1)
a.V(1,1)
a.V(0,1)
a.V(1,1)
a.V(255,8)
a.V(1,1)
a.V(0,1)
a.V(0,1)
a.V(0,1)
for(n=o.length,m=p.length,l=0;l<j;++l){if(!(l<s))return A.a(d,l)
q=d[l]
if(!(q<n))return A.a(o,q)
k=o[q]
if(!(q<m))return A.a(p,q)
a.V(k,p[q])}},
uo(a,b,c,d,e,f){A.ul(f,a,b,c,d,e,!0,f)},
up(a,b,c,d,e,f){A.um(f,a,b,c,d,e,!0,f)},
un(a,b,c,d,e,f){A.uk(f,a,b,c,d,e,!0,f)},
dW(a,b,c,d,e){var s,r,q
if(e)for(s=0;s<d;++s){r=J.d(a.a,a.d+s)
q=J.d(b.a,b.d+s)
J.a0(c.a,c.d+s,r+q)}else for(s=0;s<d;++s){r=J.d(a.a,a.d+s)
q=J.d(b.a,b.d+s)
J.a0(c.a,c.d+s,r-q)}},
ul(a,b,c,d,e,f,g,h){var s,r,q=null,p=e*d,o=e+f,n=A.w(a,!1,q,p),m=A.w(h,!1,q,p),l=A.v(g?m:n,q,0)
if(e===0){m.i(0,0,J.d(n.a,n.d))
A.dW(A.v(n,q,1),l,A.v(m,q,1),b-1,g)
l.d+=d
n.d+=d
m.d+=d
e=1}for(s=-d,r=b-1;e<o;){A.dW(n,A.v(l,q,s),m,1,g)
A.dW(A.v(n,q,1),l,A.v(m,q,1),r,g);++e
l.d+=d
n.d+=d
m.d+=d}},
um(a,b,c,d,e,f,g,h){var s=null,r=e*d,q=e+f,p=A.w(a,!1,s,r),o=A.w(h,!1,s,r),n=A.v(g?o:p,s,0)
if(e===0){o.i(0,0,J.d(p.a,p.d))
A.dW(A.v(p,s,1),n,A.v(o,s,1),b-1,g)
p.d+=d
o.d+=d
e=1}else n.d-=d
while(e<q){A.dW(p,n,o,b,g);++e
n.d+=d
p.d+=d
o.d+=d}},
uk(a,b,c,d,e,f,g,a0){var s,r,q,p,o,n,m=null,l=e*d,k=e+f,j=A.w(a,!1,m,l),i=A.w(a0,!1,m,l),h=A.v(g?i:j,m,0)
if(e===0){i.i(0,0,J.d(j.a,j.d))
A.dW(A.v(j,m,1),h,A.v(i,m,1),b-1,g)
h.d+=d
j.d+=d
i.d+=d
e=1}for(s=-d;e<k;){A.dW(j,A.v(h,m,s),i,1,g)
for(r=1;r<b;++r){q=r-d
p=J.d(h.a,h.d+(r-1))+J.d(h.a,h.d+q)-J.d(h.a,h.d+(q-1))
if((p&4294967040)>>>0===0)o=p
else o=p<0?0:255
q=J.d(j.a,j.d+r)
n=g?o:-o
J.a0(i.a,i.d+r,q+n)}++e
h.d+=d
j.d+=d
i.d+=d}},
be(a){var s,r,q=a.a
if(q==null)return 0
s=a.gaV()*q.c
if((s&7)!==0)return 0
r=B.a.j(s,3)
return q.gaq()===a.gK()*r?r:0},
wY(a,b,c,d){var s,r,q,p,o,n,m
for(s=a.length,r=a.$flags|0,q=0;q<d;++q){p=b+q
if(!(p>=0&&p<s))return A.a(a,p)
o=a[p]
n=c+q
if(!(n>=0&&n<s))return A.a(a,n)
m=a[n]
r&2&&A.b(a)
a[p]=m
a[n]=o}},
qn(a,b,c,d){var s,r
for(s=b+(c-1)*d,r=b;r<s;r+=d,s-=d)A.wY(a,r,s,d)},
q0(a){var s,r="ifd0"
if(!a.gaZ().k(0,r).a.ad(274)||a.gaZ().k(0,r).gbO()===1)return A.aw(a,!1,!1)
switch(a.gaZ().k(0,r).gbO()){case 2:s=A.iX(A.aw(a,!1,!1))
break
case 3:s=A.ww(A.aw(a,!1,!1),B.dG)
break
case 4:s=A.nZ(A.aw(a,!1,!1))
break
case 5:s=A.iX(A.mw(a,90,B.C))
break
case 6:s=A.mw(a,90,B.C)
break
case 7:s=A.iX(A.mw(a,-90,B.C))
break
case 8:s=A.mw(a,-90,B.C)
break
default:s=A.aw(a,!1,!1)
break}s.e=A.dr(a.gaZ())
s.gaZ().k(0,r).sbO(null)
return s},
mw(b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=B.a.a7(b1,360)
b0=b0.gai()?b0:A.xE(b0)
if(b0.gai())b2=B.C
if(B.a.a7(a9,90)===0)switch(B.a.T(a9,90)){case 1:return A.vY(b0)
case 2:return A.vW(b0)
case 3:return A.vX(b0)
default:return A.aw(b0,!1,!1)}s=a9*3.141592653589793/180
r=Math.cos(s)
q=Math.sin(s)
p=b0.gK()
o=b0.gK()
n=b0.gI()
m=b0.gI()
l=0.5*b0.gK()
k=0.5*b0.gI()
n=Math.abs(p*r)+Math.abs(n*q)
j=0.5*n
m=Math.abs(o*q)+Math.abs(m*r)
i=0.5*m
h=b0.ga8().length
for(p=t.g,g=b0.f,f=null,e=0;e<h;++e){d=b0.x
if(d===$)d=b0.x=A.j([],p)
if(!(e<d.length))return A.a(d,e)
c=d[e]
o=B.b.h(n)
b=A.hq(c,B.b.h(m),!0,o)
o=f==null
if(!o)f.aI(b)
if(o)f=b
a=c.f
if(a==null)a=g
if(a!=null){o=b.a
if(o!=null)o.be(0,a)}for(o=b.a,o=o.gJ(o);o.H();){a0=o.gS()
a1=a0.gbb()
a2=a0.gb6()
a3=a1-j
a4=a2-i
a5=l+a3*r+a4*q
a6=k-a3*q+a4*r
a3=!1
if(a5>=0)if(a6>=0){a4=c.a
a7=a4==null
a8=a7?null:a4.a
if(a5<(a8==null?0:a8)){a3=a7?null:a4.b
a3=a6<(a3==null?0:a3)}}if(a3)b.cr(a1,a2,c.eG(a5,a6,b2))}}f.toString
return f},
vY(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.ga8(),r=s.length,q=b,p=0;p<s.length;s.length===r||(0,A.K)(s),++p){o=s[p]
n=o.a
m=n==null
l=m?b:n.b
if(l==null)l=0
n=m?b:n.a
k=A.hq(o,n==null?0:n,!0,l)
n=q==null
if(!n)q.aI(k)
if(n)q=k
n=o.a
n=n==null?b:n.b
j=(n==null?0:n)-1
i=A.be(o)
if(i>0&&A.be(k)===i){n=o.a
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
A.nO(g,(j*l+e)*i,h,f,e*d*i,n,i);++e}continue}e=0
for(;;){n=k.a
n=n==null?b:n.b
if(!(e<(n==null?0:n)))break
c=0
for(;;){n=k.a
n=n==null?b:n.a
if(!(c<(n==null?0:n)))break
n=o.a
n=n==null?b:n.R(e,j-c,b)
k.cr(c,e,n==null?new A.F():n);++c}++e}}q.toString
return q},
vW(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
for(s=a.ga8(),r=s.length,q=c,p=0;p<s.length;s.length===r||(0,A.K)(s),++p){o=s[p]
n=o.a
m=n==null
l=m?c:n.a
k=(l==null?0:l)-1
n=m?c:n.b
j=(n==null?0:n)-1
i=A.aw(o,!0,!0)
n=q==null
if(!n)q.aI(i)
if(n)q=i
h=A.be(o)
if(h>0&&A.be(i)===h){n=o.a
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
m=J.L(m)}A.nO(n,(f-1)*h,-h,m,0,f,h)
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
m=m==null?c:m.R(k-d,n,c)
i.cr(d,e,m==null?new A.F():m);++d}++e}}q.toString
return q},
vX(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
for(s=a.ga8(),r=s.length,q=c,p=0;p<s.length;s.length===r||(0,A.K)(s),++p){o=s[p]
n=o.a
m=n==null
l=m?c:n.a
k=(l==null?0:l)-1
l=m?c:n.b
if(l==null)l=0
n=m?c:n.a
j=A.hq(o,n==null?0:n,!0,l)
n=q==null
if(!n)q.aI(j)
if(n)q=j
i=A.be(o)
n=!1
if(i>0)if(A.be(j)===i){n=o.a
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
A.nO(g,(k-e)*i,h,f,e*l*i,n,i);++e}continue}e=0
for(;;){n=j.a
n=n==null?c:n.b
if(!(e<(n==null?0:n)))break
n=k-e
d=0
for(;;){m=j.a
m=m==null?c:m.a
if(!(d<(m==null?0:m)))break
m=o.a
m=m==null?c:m.R(n,d,c)
j.cr(d,e,m==null?new A.F():m);++d}++e}}q.toString
return q},
nO(a,b,c,d,e,f,g){var s,r,q,p,o,n
for(s=a.length,r=d.$flags|0,q=0;q<f;++q,b+=c)for(p=0;p<g;++p,e=o){o=e+1
n=b+p
if(!(n>=0&&n<s))return A.a(a,n)
n=a[n]
r&2&&A.b(d)
if(!(e>=0&&e<d.length))return A.a(d,e)
d[e]=n}},
fS(a,b,c,d,e,f,g,h,i,j,k){var s,r,q=i*j,p=(1-i-j+q)*e,o=(i-q)*f,n=(j-q)*g,m=q*h
if(o>p){s=o
r=b}else{s=p
r=a}if(n>s){s=n
r=c}if(m>s)r=d
return r+(p*(a-r)+o*(b-r)+n*(c-r)+m*(d-r))/k},
q5(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h=a2*a2,g=h*a2,f=a3*a3,e=f*a3,d=0.5*(-a2+2*h-g),c=3*g,b=1+0.5*(-5*h+c),a=0.5*(a2+4*h-c),a0=0.5*(-h+g)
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
nU(a,b,c,d){var s,r,q
if(!(c<16))return A.a(a,c)
s=a[c]
for(r=0,q=0;q<16;++q)r+=b[q]*(a[q]-s)
return s+r/d},
mx(a){var s
a=(a&-a)>>>0
s=a!==0?31:32
if((a&65535)!==0)s-=16
if((a&16711935)!==0)s-=8
if((a&252645135)!==0)s-=4
if((a&858993459)!==0)s-=2
return(a&1431655765)!==0?s-1:s},
x_(a){var s
$.oq().i(0,0,a)
s=$.qS()
if(0>=s.length)return A.a(s,0)
return s[0]},
qo(a,b,c,d){return(B.a.G(a,0,255)|B.a.G(b,0,255)<<8|B.a.G(c,0,255)<<16|B.a.G(d,0,255)<<24)>>>0},
bs(a,b,c){var s,r,q,p,o,n=b.gt(b),m=b.gL(),l=a.gO(),k=l==null?null:l.gL()
if(k==null)k=a.gL()
s=a.gt(a)
if(n===1){r=a.gt(a)>2?a.gaz():a.k(0,0)
b.i(0,0,A.ec(!B.cH.bH(0,k)?B.b.b5(r):r,k,m))}else if(n===2){r=s>2?a.gaz():a.k(0,0)
b.i(0,0,A.ec(!B.cH.bH(0,k)?B.b.b5(r):r,k,m))
b.i(0,1,A.ec(s===2?a.k(0,1):a.gA(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.i(0,q,A.ec(a.k(0,q),k,m))
else if(s===2){p=A.ec(a.k(0,0),k,m)
if(n===3){b.i(0,0,p)
b.i(0,1,p)
b.i(0,2,p)}else{c=A.ec(a.k(0,1),k,m)
b.i(0,0,p)
b.i(0,1,p)
b.i(0,2,p)
b.i(0,3,c)}}else{for(q=0;q<s;++q)b.i(0,q,A.ec(a.k(0,q),k,m))
o=s===1?b.k(0,0):0
for(q=s;q<n;++q)b.i(0,q,q===3?c:o)}return b},
aJ(a,b,c,d,e){var s,r,q=a.gO(),p=q==null?null:q.gL()
if(p==null)p=a.gL()
q=e==null
s=q?null:e.gL()
c=s==null?c:s
if(c==null)c=a.gL()
s=q?null:e.gt(e)
d=s==null?d:s
if(d==null)d=a.gt(a)
if(b==null)b=0
if(c===p&&d===a.gt(a)){if(q)return a.Z()
e.bc(a)
return e}switch(c.a){case 3:if(q)r=new A.bh(new Uint8Array(d))
else r=e
return A.bs(a,r,b)
case 0:return A.bs(a,q?new A.cy(d,0):e,b)
case 1:return A.bs(a,q?new A.cA(d,0):e,b)
case 2:if(q){q=d<3?1:2
r=new A.cC(d,new Uint8Array(q))}else r=e
return A.bs(a,r,b)
case 4:if(q)r=new A.cz(new Uint16Array(d))
else r=e
return A.bs(a,r,b)
case 5:if(q)r=new A.cB(new Uint32Array(d))
else r=e
return A.bs(a,r,b)
case 6:if(q)r=new A.cw(new Int8Array(d))
else r=e
return A.bs(a,r,b)
case 7:if(q)r=new A.cu(new Int16Array(d))
else r=e
return A.bs(a,r,b)
case 8:if(q)r=new A.cv(new Int32Array(d))
else r=e
return A.bs(a,r,b)
case 9:if(q)r=new A.cr(new Uint16Array(d))
else r=e
return A.bs(a,r,b)
case 10:if(q)r=new A.cs(new Float32Array(d))
else r=e
return A.bs(a,r,b)
case 11:if(q)r=new A.ct(new Float64Array(d))
else r=e
return A.bs(a,r,b)}},
a3(a){return a.gt(a)<3?a.gq():0.299*a.gq()+0.587*a.gv()+0.114*a.gB()},
nX(a,b,c,d,e){var s=1-d/255
B.c.i(e,0,B.b.a5(255*(1-a/255)*s))
B.c.i(e,1,B.b.a5(255*(1-b/255)*s))
B.c.i(e,2,B.b.a5(255*(1-c/255)*s))},
I(a){var s,r,q,p=$.op()
p.$flags&2&&A.b(p)
p[0]=a
p=$.qR()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.P==null)A.S()
r=s>>>23&511
p=$.oK.cP()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.ru(s)},
ru(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.a.aR(o+(B.a.W(1,s-1)-1)+(B.a.a3(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
S(){var s,r,q,p,o,n=$.P
if(n!=null)return n
s=new Uint32Array(65536)
$.P=J.ot(B.p.gu(s),0,null)
n=new Uint16Array(512)
$.oK.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.rv(r)
n=$.P
n.toString
return n},
rv(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
tm(a){var s="[Matrix] "+a.a,r=a.c
if(r!=null)s+="\n"+r.E(0)
switch(a.d.a){case 0:A.bE(v.G.console).error("!!!CRITICAL!!! "+s)
break
case 1:A.bE(v.G.console).error(s)
break
case 2:A.bE(v.G.console).warn(s)
break
case 3:A.bE(v.G.console).info(s)
break
case 4:A.bE(v.G.console).debug(s)
break
case 5:A.bE(v.G.console).log(s)
break}},
wK(){return A.o8()}},B={}
var w=[A,J,B]
var $={}
A.ne.prototype={}
J.hv.prototype={
a_(a,b){return a===b},
gN(a){return A.fb(a)},
E(a){return"Instance of '"+A.i0(a)+"'"},
gb2(a){return A.c5(A.nR(this))}}
J.hI.prototype={
E(a){return String(a)},
gN(a){return a?519018:218159},
gb2(a){return A.c5(t.y)},
$iU:1,
$iaI:1}
J.eI.prototype={
a_(a,b){return null==b},
E(a){return"null"},
gN(a){return 0},
$iU:1}
J.eK.prototype={$ia5:1}
J.ce.prototype={
gN(a){return 0},
E(a){return String(a)}}
J.hW.prototype={}
J.db.prototype={}
J.bO.prototype={
E(a){var s=a[$.qs()]
if(s==null)s=a[$.od()]
if(s==null)return this.iO(a)
return"JavaScript function for "+J.ef(s)},
$ibH:1}
J.dF.prototype={
gN(a){return 0},
E(a){return String(a)}}
J.dG.prototype={
gN(a){return 0},
E(a){return String(a)}}
J.q.prototype={
C(a,b){A.ag(a).c.a(b)
a.$flags&1&&A.b(a,29)
a.push(b)},
ii(a,b){var s
a.$flags&1&&A.b(a,"removeAt",1)
s=a.length
if(b>=s)throw A.e(A.nB(b,null))
return a.splice(b,1)[0]},
cX(a,b){var s
A.ag(a).m("f<1>").a(b)
a.$flags&1&&A.b(a,"addAll",2)
if(Array.isArray(b)){this.jf(a,b)
return}for(s=J.fX(b);s.H();)a.push(s.gS())},
jf(a,b){var s,r
t.dG.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.e(A.aB(a))
for(r=0;r<s;++r)a.push(b[r])},
cj(a){a.$flags&1&&A.b(a,"clear","clear")
a.length=0},
co(a,b,c){var s=A.ag(a)
return new A.bm(a,s.ap(c).m("1(2)").a(b),s.m("@<1>").ap(c).m("bm<1,2>"))},
ne(a,b){var s,r=A.H(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.i(r,s,A.y(a[s]))
return r.join(b)},
ij(a,b){return A.dU(a,0,A.iU(b,"count",t.p),A.ag(a).c)},
cd(a,b){return A.dU(a,b,null,A.ag(a).c)},
eB(a,b){var s,r,q
A.ag(a).m("1(1,1)").a(b)
s=a.length
if(s===0)throw A.e(A.dC())
if(0>=s)return A.a(a,0)
r=a[0]
for(q=1;q<s;++q){r=b.$2(r,a[q])
if(s!==a.length)throw A.e(A.aB(a))}return r},
bI(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
bF(a,b,c){if(b<0||b>a.length)throw A.e(A.at(b,0,a.length,"start",null))
if(c==null)c=a.length
else if(c<b||c>a.length)throw A.e(A.at(c,b,a.length,"end",null))
if(b===c)return A.j([],A.ag(a))
return A.j(a.slice(b,c),A.ag(a))},
gi5(a){if(a.length>0)return a[0]
throw A.e(A.dC())},
gey(a){var s=a.length
if(s>0)return a[s-1]
throw A.e(A.dC())},
ar(a,b,c,d,e){var s,r,q,p
A.ag(a).m("f<1>").a(d)
a.$flags&2&&A.b(a,5)
A.bp(b,c,a.length)
s=c-b
if(s===0)return
A.d9(e,"skipCount")
r=d
q=J.a8(r)
if(e+s>q.gt(r))throw A.e(A.oZ())
if(e<b)for(p=s-1;p>=0;--p)a[b+p]=q.k(r,e+p)
else for(p=0;p<s;++p)a[b+p]=q.k(r,e+p)},
ab(a,b,c,d){var s,r,q=A.ag(a)
q.m("1?").a(d)
a.$flags&2&&A.b(a,"fillRange")
A.bp(b,c,a.length)
s=d==null?q.c.a(d):d
for(r=b;r<c;++r)a[r]=s},
hD(a,b){var s,r
A.ag(a).m("aI(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.e(A.aB(a))}return!1},
mZ(a,b){var s,r
A.ag(a).m("aI(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.e(A.aB(a))}return!0},
eO(a,b){var s,r,q,p,o,n=A.ag(a)
n.m("h(1,1)?").a(b)
a.$flags&2&&A.b(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.vr()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.iA()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.eb(b,2))
if(p>0)this.m3(a,p)},
eN(a){return this.eO(a,null)},
m3(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
bH(a,b){var s
for(s=0;s<a.length;++s)if(J.c7(a[s],b))return!0
return!1},
E(a){return A.nd(a,"[","]")},
gJ(a){return new J.eh(a,a.length,A.ag(a).m("eh<1>"))},
gN(a){return A.fb(a)},
gt(a){return a.length},
st(a,b){a.$flags&1&&A.b(a,"set length","change the length of")
if(b<0)throw A.e(A.at(b,0,null,"newLength",null))
if(b>a.length)A.ag(a).c.a(null)
a.length=b},
k(a,b){if(!(b>=0&&b<a.length))throw A.e(A.mz(a,b))
return a[b]},
i(a,b,c){A.ag(a).c.a(c)
a.$flags&2&&A.b(a)
if(!(b>=0&&b<a.length))throw A.e(A.mz(a,b))
a[b]=c},
ir(a,b){return new A.de(a,b.m("de<0>"))},
$iap:1,
$iB:1,
$if:1,
$ir:1}
J.hG.prototype={
nB(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.i0(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.jS.prototype={}
J.eh.prototype={
gS(){var s=this.d
return s==null?this.$ti.c.a(s):s},
H(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.K(q)
throw A.e(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iA:1}
J.dE.prototype={
bG(a,b){var s
A.nN(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gdG(b)
if(this.gdG(a)===s)return 0
if(this.gdG(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gdG(a){return a===0?1/a<0:a<0},
geK(a){var s
if(a>0)s=1
else s=a<0?-1:a
return s},
h(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.e(A.br(""+a+".toInt()"))},
bd(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.e(A.br(""+a+".ceil()"))},
b5(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.e(A.br(""+a+".floor()"))},
a5(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.e(A.br(""+a+".round()"))},
G(a,b,c){if(this.bG(b,c)>0)throw A.e(A.c3(b))
if(this.bG(a,b)<0)return b
if(this.bG(a,c)>0)return c
return a},
dK(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.e(A.at(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.a(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.R(A.br("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.a(p,1)
s=p[1]
if(3>=r)return A.a(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.n.eH("0",o)},
E(a){if(a===0&&1/a<0)return"-0.0"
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
U(a,b){A.nN(b)
if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.hf(a,b)},
T(a,b){return(a|0)===a?a/b|0:this.hf(a,b)},
hf(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.e(A.br("Result of truncating division is "+A.y(s)+": "+A.y(a)+" ~/ "+b))},
W(a,b){if(b<0)throw A.e(A.c3(b))
return b>31?0:a<<b>>>0},
P(a,b){return b>31?0:a<<b>>>0},
aR(a,b){var s
if(b<0)throw A.e(A.c3(b))
if(a>0)s=this.av(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
j(a,b){var s
if(a>0)s=this.av(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
a3(a,b){if(0>b)throw A.e(A.c3(b))
return this.av(a,b)},
av(a,b){return b>31?0:a>>>b},
iH(a,b){if(b<0)throw A.e(A.c3(b))
return this.mc(a,b)},
mc(a,b){if(b>31)return 0
return a>>>b},
gb2(a){return A.c5(t.q)},
$ibi:1,
$iD:1,
$il:1}
J.dD.prototype={
geK(a){var s
if(a>0)s=1
else s=a<0?-1:a
return s},
ba(a,b){var s=this.W(1,b-1)
return((a&s-1)>>>0)-((a&s)>>>0)},
ger(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.T(q,4294967296)
s+=32}return s-Math.clz32(q)},
gb2(a){return A.c5(t.p)},
$iU:1,
$ih:1}
J.eJ.prototype={
gb2(a){return A.c5(t.Y)},
$iU:1}
J.cQ.prototype={
bn(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.eR(a,r-s)},
iM(a,b,c){return a.substring(b,A.bp(b,c,a.length))},
eR(a,b){return this.iM(a,b,null)},
eH(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.e(B.dc)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
nf(a,b){var s=a.length,r=b.length
if(s+r>s)s-=r
return a.lastIndexOf(b,s)},
bG(a,b){var s
A.c0(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
E(a){return a},
gN(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gb2(a){return A.c5(t.N)},
gt(a){return a.length},
$iap:1,
$iU:1,
$ibi:1,
$ip7:1,
$ia2:1}
A.iz.prototype={
C(a,b){var s
t.L.a(b)
s=t.D.b(b)?b:new Uint8Array(A.o(b))
B.c.C(this.b,s)
this.a=this.a+s.length},
ik(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.qH()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.c.cj(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.K)(s),++o,p=m){n=s[o]
m=p+n.length
B.d.an(q,p,m,n)}l.a=0
B.c.cj(s)
return q},
gt(a){return this.a}}
A.dH.prototype={
E(a){return"LateInitializationError: "+this.a}}
A.ai.prototype={
gt(a){return this.a.length},
k(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.kL.prototype={}
A.B.prototype={}
A.aO.prototype={
gJ(a){var s=this
return new A.cU(s,s.gt(s),A.n(s).m("cU<aO.E>"))},
co(a,b,c){var s=A.n(this)
return new A.bm(this,s.ap(c).m("1(aO.E)").a(b),s.m("@<aO.E>").ap(c).m("bm<1,2>"))},
eB(a,b){var s,r,q,p=this
A.n(p).m("aO.E(aO.E,aO.E)").a(b)
s=p.gt(p)
if(s===0)throw A.e(A.dC())
r=p.bI(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.bI(0,q))
if(s!==p.gt(p))throw A.e(A.aB(p))}return r}}
A.fi.prototype={
gkx(){var s=J.aT(this.a),r=this.c
if(r==null||r>s)return s
return r},
gmg(){var s=J.aT(this.a),r=this.b
if(r>s)return s
return r},
gt(a){var s,r=J.aT(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
bI(a,b){var s=this,r=s.gmg()+b
if(b<0||r>=s.gkx())throw A.e(A.nb(b,s.gt(0),s,null,"index"))
return J.ov(s.a,r)},
cd(a,b){var s,r,q=this
A.d9(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.cF(q.$ti.m("cF<1>"))
return A.dU(q.a,s,r,q.$ti.c)},
ny(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.a8(n),l=m.gt(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.hH(0,n):J.p_(0,n)}r=A.H(s,m.bI(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.c.i(r,q,m.bI(n,o+q))
if(m.gt(n)<l)throw A.e(A.aB(p))}return r},
nx(a){return this.ny(0,!0)}}
A.cU.prototype={
gS(){var s=this.d
return s==null?this.$ti.c.a(s):s},
H(){var s,r=this,q=r.a,p=J.a8(q),o=p.gt(q)
if(r.b!==o)throw A.e(A.aB(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.bI(q,s);++r.c
return!0},
$iA:1}
A.bP.prototype={
gJ(a){var s=this.a
return new A.eO(s.gJ(s),this.b,A.n(this).m("eO<1,2>"))},
gt(a){var s=this.a
return s.gt(s)}}
A.cE.prototype={$iB:1}
A.eO.prototype={
H(){var s=this,r=s.b
if(r.H()){s.a=s.c.$1(r.gS())
return!0}s.a=null
return!1},
gS(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iA:1}
A.bm.prototype={
gt(a){return J.aT(this.a)},
bI(a,b){return this.b.$1(J.ov(this.a,b))}}
A.fw.prototype={
gJ(a){return new A.fx(J.fX(this.a),this.b,this.$ti.m("fx<1>"))},
co(a,b,c){var s=this.$ti
return new A.bP(this,s.ap(c).m("1(2)").a(b),s.m("@<1>").ap(c).m("bP<1,2>"))}}
A.fx.prototype={
H(){var s,r
for(s=this.a,r=this.b;s.H();)if(r.$1(s.gS()))return!0
return!1},
gS(){return this.a.gS()},
$iA:1}
A.cF.prototype={
gJ(a){return B.d5},
gt(a){return 0},
co(a,b,c){this.$ti.ap(c).m("1(2)").a(b)
return new A.cF(c.m("cF<0>"))}}
A.em.prototype={
H(){return!1},
gS(){throw A.e(A.dC())},
$iA:1}
A.de.prototype={
gJ(a){return new A.fy(J.fX(this.a),this.$ti.m("fy<1>"))}}
A.fy.prototype={
H(){var s,r
for(s=this.a,r=this.$ti.c;s.H();)if(r.b(s.gS()))return!0
return!1},
gS(){return this.$ti.c.a(this.a.gS())},
$iA:1}
A.aC.prototype={}
A.bV.prototype={
i(a,b,c){A.n(this).m("bV.E").a(c)
throw A.e(A.br("Cannot modify an unmodifiable list"))},
ar(a,b,c,d,e){A.n(this).m("f<bV.E>").a(d)
throw A.e(A.br("Cannot modify an unmodifiable list"))},
an(a,b,c,d){return this.ar(0,b,c,d,0)},
ab(a,b,c,d){A.n(this).m("bV.E?").a(d)
throw A.e(A.br("Cannot modify an unmodifiable list"))}}
A.dV.prototype={}
A.cl.prototype={$r:"+(1,2)",$s:1}
A.dn.prototype={
E(a){return A.nj(this)},
$ib6:1}
A.dp.prototype={
gt(a){return this.b.length},
gfO(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
ad(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
k(a,b){if(!this.ad(b))return null
return this.b[this.a[b]]},
bM(a,b){var s,r,q,p
this.$ti.m("~(1,2)").a(b)
s=this.gfO()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gcc(){return new A.fD(this.gfO(),this.$ti.m("fD<1>"))}}
A.fD.prototype={
gt(a){return this.a.length},
gJ(a){var s=this.a
return new A.dg(s,s.length,this.$ti.m("dg<1>"))}}
A.dg.prototype={
gS(){var s=this.d
return s==null?this.$ti.c.a(s):s},
H(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iA:1}
A.aV.prototype={
ce(){var s=this,r=s.$map
if(r==null){r=new A.cR(s.$ti.m("cR<1,2>"))
A.q9(s.a,r)
s.$map=r}return r},
ad(a){return this.ce().ad(a)},
k(a,b){return this.ce().k(0,b)},
bM(a,b){this.$ti.m("~(1,2)").a(b)
this.ce().bM(0,b)},
gcc(){var s=this.ce()
return new A.cT(s,A.n(s).m("cT<1>"))},
gt(a){return this.ce().a}}
A.el.prototype={
C(a,b){A.n(this).c.a(b)
A.ri()}}
A.et.prototype={
gt(a){return this.a.length},
gJ(a){var s=this.a
return new A.dg(s,s.length,this.$ti.m("dg<1>"))},
ce(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.cR(o.$ti.m("cR<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.K)(s),++q){p=s[q]
n.i(0,p,p)}o.$map=n}return n},
bH(a,b){return this.ce().ad(b)}}
A.hu.prototype={
a_(a,b){if(b==null)return!1
return b instanceof A.dB&&this.a.a_(0,b.a)&&A.o0(this)===A.o0(b)},
gN(a){return A.kh(this.a,A.o0(this),B.G,B.G)},
E(a){var s=B.c.ne([A.c5(this.$ti.c)],", ")
return this.a.E(0)+" with "+("<"+s+">")}}
A.dB.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.wH(A.mt(this.a),this.$ti)}}
A.ff.prototype={}
A.l_.prototype={
bN(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.eY.prototype={
E(a){return"Null check operator used on a null value"}}
A.hM.prototype={
E(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.ip.prototype={
E(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.kg.prototype={
E(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.en.prototype={}
A.fL.prototype={
E(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iba:1}
A.aA.prototype={
E(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.qq(r==null?"unknown":r)+"'"},
$ibH:1,
gnG(){return this},
$C:"$1",
$R:1,
$D:null}
A.h2.prototype={$C:"$0",$R:0}
A.h3.prototype={$C:"$2",$R:2}
A.ih.prototype={}
A.ie.prototype={
E(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.qq(s)+"'"}}
A.dl.prototype={
a_(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.dl))return!1
return this.$_target===b.$_target&&this.a===b.a},
gN(a){return(A.j_(this.a)^A.fb(this.$_target))>>>0},
E(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.i0(this.a)+"'")}}
A.id.prototype={
E(a){return"RuntimeError: "+this.a}}
A.bl.prototype={
gt(a){return this.a},
gcc(){return new A.cT(this,A.n(this).m("cT<1>"))},
ad(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.n9(a)},
n9(a){var s=this.d
if(s==null)return!1
return this.d2(this.fw(s,a),a)>=0},
k(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.na(b)},
na(a){var s,r,q=this.d
if(q==null)return null
s=this.fw(q,a)
r=this.d2(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.n(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.eZ(s==null?q.b=q.ed():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.eZ(r==null?q.c=q.ed():r,b,c)}else q.nc(b,c)},
nc(a,b){var s,r,q,p,o=this,n=A.n(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.ed()
r=o.dF(a)
q=s[r]
if(q==null)s[r]=[o.ee(a,b)]
else{p=o.d2(q,a)
if(p>=0)q[p].b=b
else q.push(o.ee(a,b))}},
cq(a,b){var s=this
if(typeof b=="string")return s.h2(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.h2(s.c,b)
else return s.nb(b)},
nb(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.dF(a)
r=n[s]
q=o.d2(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.hk(p)
if(r.length===0)delete n[s]
return p.b},
bM(a,b){var s,r,q=this
A.n(q).m("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.e(A.aB(q))
s=s.c}},
eZ(a,b,c){var s,r=A.n(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.ee(b,c)
else s.b=c},
h2(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.hk(s)
delete a[b]
return s.b},
fQ(){this.r=this.r+1&1073741823},
ee(a,b){var s=this,r=A.n(s),q=new A.k5(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.fQ()
return q},
hk(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.fQ()},
dF(a){return J.aS(a)&1073741823},
fw(a,b){return a[this.dF(b)]},
d2(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.c7(a[r].a,b))return r
return-1},
E(a){return A.nj(this)},
ed(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ik4:1}
A.k5.prototype={}
A.cT.prototype={
gt(a){return this.a.a},
gJ(a){var s=this.a
return new A.Y(s,s.r,s.e,this.$ti.m("Y<1>"))}}
A.Y.prototype={
gS(){return this.d},
H(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.aB(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iA:1}
A.k6.prototype={
gt(a){return this.a.a},
gJ(a){var s=this.a
return new A.aq(s,s.r,s.e,this.$ti.m("aq<1>"))}}
A.aq.prototype={
gS(){return this.d},
H(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.aB(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iA:1}
A.cS.prototype={
gt(a){return this.a.a},
gJ(a){var s=this.a
return new A.eL(s,s.r,s.e,this.$ti.m("eL<1,2>"))}}
A.eL.prototype={
gS(){var s=this.d
s.toString
return s},
H(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.aB(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.cf(s.a,s.b,r.$ti.m("cf<1,2>"))
r.c=s.c
return!0}},
$iA:1}
A.cR.prototype={
dF(a){return A.wm(a)&1073741823},
d2(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.c7(a[r].a,b))return r
return-1}}
A.mG.prototype={
$1(a){return this.a(a)},
$S:34}
A.mH.prototype={
$2(a,b){return this.a(a,b)},
$S:28}
A.mI.prototype={
$1(a){return this.a(A.c0(a))},
$S:35}
A.ck.prototype={
E(a){return this.hh(!1)},
hh(a){var s,r,q,p,o,n=this.kH(),m=this.fz(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.pc(o):l+A.y(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
kH(){var s,r=this.$s
while($.m4.length<=r)B.c.C($.m4,null)
s=$.m4[r]
if(s==null){s=this.jF()
B.c.i($.m4,r,s)}return s},
jF(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.bN(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.c.i(j,q,r[s])}}j=A.dI(j,!1,k)
j.$flags=3
return j}}
A.e1.prototype={
fz(){return[this.a,this.b]},
a_(a,b){if(b==null)return!1
return b instanceof A.e1&&this.$s===b.$s&&J.c7(this.a,b.a)&&J.c7(this.b,b.b)},
gN(a){return A.kh(this.$s,this.a,this.b,B.G)}}
A.lM.prototype={
cP(){var s=this.b
if(s===this)throw A.e(A.k1(this.a))
return s}}
A.cV.prototype={
gcD(a){return a.byteLength},
gb2(a){return B.md},
cZ(a,b,c){A.aG(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
hL(a){return this.cZ(a,0,null)},
hI(a,b,c){A.aG(a,b,c)
return c==null?new Int8Array(a,b):new Int8Array(a,b,c)},
dD(a,b,c){A.aG(a,b,c)
c=B.a.T(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
hJ(a){return this.dD(a,0,null)},
hG(a,b,c){A.aG(a,b,c)
c=B.a.T(a.byteLength-b,2)
return new Int16Array(a,b,c)},
hK(a,b,c){A.aG(a,b,c)
if(c==null)c=B.a.T(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
hH(a,b,c){A.aG(a,b,c)
c=B.a.T(a.byteLength-b,4)
return new Int32Array(a,b,c)},
hF(a,b,c){A.aG(a,b,c)
c=B.a.T(a.byteLength-b,4)
return new Float32Array(a,b,c)},
hE(a,b,c){A.aG(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
$iU:1,
$icV:1,
$ih1:1}
A.eU.prototype={
gu(a){if(((a.$flags|0)&2)!==0)return new A.iN(a.buffer)
else return a.buffer},
l5(a,b,c,d){var s=A.at(b,0,c,d,null)
throw A.e(s)},
fb(a,b,c,d){if(b>>>0!==b||b>c)this.l5(a,b,c,d)},
$ia6:1}
A.iN.prototype={
gcD(a){return this.a.byteLength},
cZ(a,b,c){var s=A.t3(this.a,b,c)
s.$flags=3
return s},
hL(a){return this.cZ(0,0,null)},
hI(a,b,c){var s=A.rZ(this.a,b,c)
s.$flags=3
return s},
dD(a,b,c){var s=A.t0(this.a,b,c)
s.$flags=3
return s},
hJ(a){return this.dD(0,0,null)},
hG(a,b,c){var s=A.rX(this.a,b,c)
s.$flags=3
return s},
hK(a,b,c){var s=A.t2(this.a,b,c)
s.$flags=3
return s},
hH(a,b,c){var s=A.rY(this.a,b,c)
s.$flags=3
return s},
hF(a,b,c){var s=A.rW(this.a,b,c)
s.$flags=3
return s},
hE(a,b,c){var s=A.rU(this.a,b,c)
s.$flags=3
return s},
$ih1:1}
A.hQ.prototype={
gb2(a){return B.me},
$iU:1,
$ijf:1}
A.al.prototype={
gt(a){return a.length},
h9(a,b,c,d,e){var s,r,q
t.dO.a(d)
s=a.length
this.fb(a,b,s,"start")
this.fb(a,c,s,"end")
if(b>c)throw A.e(A.at(b,0,c,null,null))
r=c-b
if(e<0)throw A.e(A.aU(e,null))
q=d.length
if(q-e<r)throw A.e(A.kM("Not enough elements"))
if(e!==0||q!==r)d=d.subarray(e,e+r)
a.set(d,b)},
$iap:1,
$iaW:1}
A.cg.prototype={
k(a,b){A.c2(b,a,a.length)
return a[b]},
i(a,b,c){A.iP(c)
a.$flags&2&&A.b(a)
A.c2(b,a,a.length)
a[b]=c},
ar(a,b,c,d,e){t.id.a(d)
a.$flags&2&&A.b(a,5)
if(t.dQ.b(d)){this.h9(a,b,c,d,e)
return}this.eT(a,b,c,d,e)},
an(a,b,c,d){return this.ar(a,b,c,d,0)},
$iB:1,
$if:1,
$ir:1}
A.aX.prototype={
i(a,b,c){A.m(c)
a.$flags&2&&A.b(a)
A.c2(b,a,a.length)
a[b]=c},
ar(a,b,c,d,e){t.fm.a(d)
a.$flags&2&&A.b(a,5)
if(t.aj.b(d)){this.h9(a,b,c,d,e)
return}this.eT(a,b,c,d,e)},
an(a,b,c,d){return this.ar(a,b,c,d,0)},
$iB:1,
$if:1,
$ir:1}
A.eP.prototype={
gb2(a){return B.mf},
$iU:1,
$ijw:1}
A.eQ.prototype={
gb2(a){return B.mg},
$iU:1,
$ier:1}
A.eR.prototype={
gb2(a){return B.mh},
k(a,b){A.c2(b,a,a.length)
return a[b]},
bF(a,b,c){return new Int16Array(a.subarray(b,A.iR(b,c,a.length)))},
$iU:1,
$icP:1}
A.eS.prototype={
gb2(a){return B.mi},
k(a,b){A.c2(b,a,a.length)
return a[b]},
$iU:1,
$ijQ:1}
A.eT.prototype={
gb2(a){return B.mj},
k(a,b){A.c2(b,a,a.length)
return a[b]},
$iU:1,
$ijR:1}
A.eV.prototype={
gb2(a){return B.ml},
k(a,b){A.c2(b,a,a.length)
return a[b]},
$iU:1,
$iil:1}
A.eW.prototype={
gb2(a){return B.mm},
k(a,b){A.c2(b,a,a.length)
return a[b]},
$iU:1,
$ibD:1}
A.eX.prototype={
gb2(a){return B.mn},
gt(a){return a.length},
k(a,b){A.c2(b,a,a.length)
return a[b]},
$iU:1,
$il1:1}
A.cW.prototype={
gb2(a){return B.mo},
gt(a){return a.length},
k(a,b){A.c2(b,a,a.length)
return a[b]},
bF(a,b,c){return new Uint8Array(a.subarray(b,A.iR(b,c,a.length)))},
iK(a,b){return this.bF(a,b,null)},
$iU:1,
$icW:1,
$iaZ:1}
A.fF.prototype={}
A.fG.prototype={}
A.fH.prototype={}
A.fI.prototype={}
A.bq.prototype={
m(a){return A.fP(v.typeUniverse,this,a)},
ap(a){return A.pC(v.typeUniverse,this,a)}}
A.iE.prototype={}
A.iM.prototype={
E(a){return A.aH(this.a,null)}}
A.iC.prototype={
E(a){return this.a}}
A.e3.prototype={$ibC:1}
A.lJ.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:20}
A.lI.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:24}
A.lK.prototype={
$0(){this.a.$0()},
$S:22}
A.lL.prototype={
$0(){this.a.$0()},
$S:22}
A.m6.prototype={
jd(a,b){if(self.setTimeout!=null)self.setTimeout(A.eb(new A.m7(this,b),0),a)
else throw A.e(A.br("`setTimeout()` not found."))}}
A.m7.prototype={
$0(){this.b.$0()},
$S:3}
A.ix.prototype={
es(a){var s,r=this,q=r.$ti
q.m("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.f4(a)
else{s=r.a
if(q.m("cI<1>").b(a))s.fa(a)
else s.ff(a)}},
eu(a,b){var s
if(b==null)b=A.j6(a)
s=this.a
if(this.b)s.dY(new A.b2(a,b))
else s.dT(new A.b2(a,b))}}
A.mg.prototype={
$1(a){return this.a.$2(0,a)},
$S:8}
A.mh.prototype={
$2(a,b){this.a.$2(1,new A.en(a,t.l.a(b)))},
$S:39}
A.mr.prototype={
$2(a,b){this.a(A.m(a),b)},
$S:53}
A.b2.prototype={
E(a){return A.y(this.a)},
$iZ:1,
gcI(){return this.b}}
A.iA.prototype={
eu(a,b){var s=this.a
if((s.a&30)!==0)throw A.e(A.kM("Future already completed"))
s.dT(A.vq(a,b))},
hT(a){return this.eu(a,null)}}
A.fz.prototype={
es(a){var s,r=this.$ti
r.m("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.e(A.kM("Future already completed"))
s.f4(r.m("1/").a(a))}}
A.df.prototype={
nh(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.ep(s,t.nU.a(this.d),a.a,t.y,t.K)},
n5(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.f.b(q))p=l.m5(l,q,m,a.b,o,n,t.l)
else p=l.ep(l,t.e.a(q),m,o,n)
try{o=r.$ti.m("2/").a(p)
return o}catch(s){if(t.do.b(A.aR(s))){if((r.c&1)!==0)throw A.e(A.aU("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.e(A.aU("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.ak.prototype={
il(a,b,c){var s,r,q,p=this.$ti
p.ap(c).m("1/(2)").a(a)
s=$.a7
if(s===B.a6){if(b!=null&&!t.f.b(b)&&!t.e.b(b))throw A.e(A.n2(b,"onError",u.c))}else{r=p.c
a=s.h1(s,c.m("@<0/>").ap(r).m("1(2)").a(a),c.m("0/"),r)
if(b!=null)b=A.vL(b,s)}q=new A.ak(s,c.m("ak<0>"))
r=b==null?1:3
this.dS(new A.df(q,r,a,b,p.m("@<1>").ap(c).m("df<1,2>")))
return q},
hg(a,b,c){var s,r=this.$ti
r.ap(c).m("1/(2)").a(a)
s=new A.ak($.a7,c.m("ak<0>"))
this.dS(new A.df(s,19,a,b,r.m("@<1>").ap(c).m("df<1,2>")))
return s},
ma(a){this.a=this.a&1|16
this.c=a},
df(a){this.a=a.a&30|this.a&1
this.c=a.c},
dS(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.c.a(r.c)
if((s.a&24)===0){s.dS(a)
return}r.df(s)}q=r.b
q.cS(q,new A.lP(r,a))}},
fV(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.c.a(m.c)
if((n.a&24)===0){n.fV(a)
return}m.df(n)}l.a=m.dA(a)
s=m.b
s.cS(s,new A.lT(l,m))}},
dz(){var s=t.F.a(this.c)
this.c=null
return this.dA(s)},
dA(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
ff(a){var s,r=this
r.$ti.c.a(a)
s=r.dz()
r.a=8
r.c=a
A.dZ(r,s)},
jD(a){var s=this.dz()
this.df(a)
A.dZ(this,s)},
dY(a){var s=this.dz()
this.ma(a)
A.dZ(this,s)},
f4(a){var s=this.$ti
s.m("1/").a(a)
if(s.m("cI<1>").b(a)){this.fa(a)
return}this.jk(a)},
jk(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.cS(s,new A.lR(r,a))},
fa(a){A.nF(this.$ti.m("cI<1>").a(a),this,!1)
return},
dT(a){var s
this.a^=2
s=this.b
s.cS(s,new A.lQ(this,a))},
$icI:1}
A.lP.prototype={
$0(){A.dZ(this.a,this.b)},
$S:3}
A.lT.prototype={
$0(){A.dZ(this.b,this.a.a)},
$S:3}
A.lS.prototype={
$0(){A.nF(this.a.a,this.b,!0)},
$S:3}
A.lR.prototype={
$0(){this.a.ff(this.b)},
$S:3}
A.lQ.prototype={
$0(){this.a.dY(this.b)},
$S:3}
A.lW.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.h4(p,t.mY.a(q.d),t.z)}catch(o){s=A.aR(o)
r=A.c6(o)
if(k.c&&t.u.a(k.b.a.c).a===s){q=k.a
q.c=t.u.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.j6(q)
n=k.a
n.c=new A.b2(q,p)
q=n}q.b=!0
return}if(j instanceof A.ak&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.u.a(j.c)
q.b=!0}return}if(j instanceof A.ak){m=k.b.a
l=new A.ak(m.b,m.$ti)
j.il(new A.lX(l,m),new A.lY(l),t.x)
q=k.a
q.c=l
q.b=!1}},
$S:3}
A.lX.prototype={
$1(a){this.a.jD(this.b)},
$S:20}
A.lY.prototype={
$2(a,b){A.iQ(a)
t.l.a(b)
this.a.dY(new A.b2(a,b))},
$S:48}
A.lV.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.ep(l,o.m("2/(1)").a(p.d),m,o.m("2/"),n)}catch(k){s=A.aR(k)
r=A.c6(k)
q=s
p=r
if(p==null)p=A.j6(q)
o=this.a
o.c=new A.b2(q,p)
o.b=!0}},
$S:3}
A.lU.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.u.a(l.a.a.c)
p=l.b
if(p.a.nh(s)&&p.a.e!=null){p.c=p.a.n5(s)
p.b=!1}}catch(o){r=A.aR(o)
q=A.c6(o)
p=t.u.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.j6(p)
m=l.b
m.c=new A.b2(p,n)
p=m}p.b=!0}},
$S:3}
A.iy.prototype={}
A.iK.prototype={}
A.lG.prototype={
mC(a,b){return new A.lH(this,this.m2(this,b.m("0()").a(a),b),b)},
fI(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.vU(b,c)
return}r=s.geD()
q=r.gnK()
p=$.a7
try{$.a7=q
s.n3(r,r.gef(),a,b,c)
$.a7=p}catch(m){o=A.aR(m)
n=A.c6(m)
$.a7=p
l=b===o?c:n
q.fI(r,o,l)}},
h4(a,b,c){var s,r,q
c.m("0()").a(b)
r=$.a7
if(r===a)return b.$0()
s=r
$.a7=a
try{r=b.$0()
return r}finally{$.a7=s}q=null.geD()
return null.nM(q,q.gef(),a,b)},
ep(a,b,c,d,e){var s,r,q
d.m("@<0>").ap(e).m("1(2)").a(b)
e.a(c)
r=$.a7
if(r===a)return b.$1(c)
s=r
$.a7=a
try{r=b.$1(c)
return r}finally{$.a7=s}q=null.geD()
return null.n3(q,q.gef(),a,b,c)},
m5(a,b,c,d,e,f,g){var s,r,q
e.m("@<0>").ap(f).ap(g).m("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.a7
if(r===a)return b.$2(c,d)
s=r
$.a7=a
try{r=b.$2(c,d)
return r}finally{$.a7=s}q=null.geD()
return null.nN(q,q.gef(),a,b,c,d)},
m2(a,b,c){c.m("0()").a(b)
return b},
h1(a,b,c,d){c.m("@<0>").ap(d).m("1(2)").a(b)
return b},
h0(a,b,c,d,e){c.m("@<0>").ap(d).ap(e).m("1(2,3)").a(b)
return b},
ky(a,b,c){return null},
cS(a,b){A.vV(a,t.M.a(b))
return}}
A.lH.prototype={
$0(){var s=this.a
return s.h4(s,this.b,this.c)},
$S(){return this.c.m("0()")}}
A.mn.prototype={
$0(){A.rm(this.a,this.b)},
$S:3}
A.fA.prototype={
gt(a){return this.a},
gcc(){return new A.fB(this,this.$ti.m("fB<1>"))},
ad(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.jH(a)},
jH(a){var s=this.d
if(s==null)return!1
return this.cL(this.fe(s,a),a)>=0},
k(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.pr(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.pr(q,b)
return r}else return this.kN(b)},
kN(a){var s,r,q=this.d
if(q==null)return null
s=this.fe(q,a)
r=this.cL(s,a)
return r<0?null:s[r+1]},
i(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.fd(s==null?m.b=A.nG():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.fd(r==null?m.c=A.nG():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.nG()
p=A.j_(b)&1073741823
o=q[p]
if(o==null){A.nH(q,p,[b,c]);++m.a
m.e=null}else{n=m.cL(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
bM(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.m("~(1,2)").a(b)
s=m.fh()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.k(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.e(A.aB(m))}},
fh(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.H(i.a,null,!1,t.z)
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
fd(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.nH(a,b,c)},
fe(a,b){return a[A.j_(b)&1073741823]}}
A.e_.prototype={
cL(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.fB.prototype={
gt(a){return this.a.a},
gJ(a){var s=this.a
return new A.fC(s,s.fh(),this.$ti.m("fC<1>"))}}
A.fC.prototype={
gS(){var s=this.d
return s==null?this.$ti.c.a(s):s},
H(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.e(A.aB(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iA:1}
A.dh.prototype={
gJ(a){var s=this,r=new A.fE(s,s.r,A.n(s).m("fE<1>"))
r.c=s.e
return r},
gt(a){return this.a},
C(a,b){var s,r,q=this
A.n(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.fc(s==null?q.b=A.nJ():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.fc(r==null?q.c=A.nJ():r,b)}else return q.je(b)},
je(a){var s,r,q,p=this
A.n(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.nJ()
r=p.jG(a)
q=s[r]
if(q==null)s[r]=[p.dX(a)]
else{if(p.cL(q,a)>=0)return!1
q.push(p.dX(a))}return!0},
fc(a,b){A.n(this).c.a(b)
if(t.nF.a(a[b])!=null)return!1
a[b]=this.dX(b)
return!0},
dX(a){var s=this,r=new A.iH(A.n(s).c.a(a))
if(s.e==null)s.e=s.f=r
else s.f=s.f.b=r;++s.a
s.r=s.r+1&1073741823
return r},
jG(a){return J.aS(a)&1073741823},
cL(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.c7(a[r].a,b))return r
return-1}}
A.iH.prototype={}
A.fE.prototype={
gS(){var s=this.d
return s==null?this.$ti.c.a(s):s},
H(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.e(A.aB(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.m("1?").a(r.a)
s.c=r.b
return!0}},
$iA:1}
A.k7.prototype={
$2(a,b){this.a.i(0,this.b.a(a),this.c.a(b))},
$S:50}
A.J.prototype={
gJ(a){return new A.cU(a,this.gt(a),A.b1(a).m("cU<J.E>"))},
bI(a,b){return this.k(a,b)},
bH(a,b){var s,r=this.gt(a)
for(s=0;s<r;++s){if(this.k(a,s)===b)return!0
if(r!==this.gt(a))throw A.e(A.aB(a))}return!1},
ir(a,b){return new A.de(a,b.m("de<0>"))},
co(a,b,c){var s=A.b1(a)
return new A.bm(a,s.ap(c).m("1(J.E)").a(b),s.m("@<J.E>").ap(c).m("bm<1,2>"))},
cd(a,b){return A.dU(a,b,null,A.b1(a).m("J.E"))},
ij(a,b){return A.dU(a,0,A.iU(b,"count",t.p),A.b1(a).m("J.E"))},
bF(a,b,c){var s,r=this.gt(a)
if(c==null)c=r
A.bp(b,c,r)
A.bp(b,c,this.gt(a))
s=A.b1(a).m("J.E")
s=A.u(A.dU(a,b,c,s),s)
return s},
ab(a,b,c,d){var s,r,q=A.b1(a)
q.m("J.E?").a(d)
s=d==null?q.m("J.E").a(d):d
A.bp(b,c,this.gt(a))
for(r=b;r<c;++r)this.i(a,r,s)},
ar(a,b,c,d,e){var s,r,q
A.b1(a).m("f<J.E>").a(d)
A.bp(b,c,this.gt(a))
s=c-b
if(s===0)return
A.d9(e,"skipCount")
r=J.a8(d)
if(e+s>r.gt(d))throw A.e(A.oZ())
if(e<b)for(q=s-1;q>=0;--q)this.i(a,b+q,r.k(d,e+q))
else for(q=0;q<s;++q)this.i(a,b+q,r.k(d,e+q))},
an(a,b,c,d){return this.ar(a,b,c,d,0)},
da(a,b,c){A.b1(a).m("f<J.E>").a(c)
this.an(a,b,b+J.aT(c),c)},
E(a){return A.nd(a,"[","]")},
$iB:1,
$if:1,
$ir:1}
A.ar.prototype={
bM(a,b){var s,r,q,p=A.n(this)
p.m("~(ar.K,ar.V)").a(b)
for(s=this.gcc(),s=s.gJ(s),p=p.m("ar.V");s.H();){r=s.gS()
q=this.k(0,r)
b.$2(r,q==null?p.a(q):q)}},
gt(a){var s=this.gcc()
return s.gt(s)},
E(a){return A.nj(this)},
$ib6:1}
A.kb.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.y(a)
r.a=(r.a+=s)+": "
s=A.y(b)
r.a+=s},
$S:51}
A.ci.prototype={
cX(a,b){var s
A.n(this).m("f<1>").a(b)
for(s=b.gJ(b);s.H();)this.C(0,s.gS())},
co(a,b,c){var s=A.n(this)
return new A.cE(this,s.ap(c).m("1(2)").a(b),s.m("@<1>").ap(c).m("cE<1,2>"))},
E(a){return A.nd(this,"{","}")},
$iB:1,
$if:1}
A.fK.prototype={}
A.mc.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:21}
A.mb.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:21}
A.m9.prototype={
cz(a){var s,r,q=a.length,p=A.bp(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.e(A.n2(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.m8.prototype={
cz(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bp(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.e(A.oL("Invalid value in input: "+p,null,null))
return this.jJ(a,0,r)}}return A.ig(a,0,r)},
jJ(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.dO((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.dm.prototype={}
A.h7.prototype={}
A.h9.prototype={}
A.hN.prototype={
cC(a){var s
t.L.a(a)
s=B.dS.cz(a)
return s}}
A.k3.prototype={}
A.k2.prototype={}
A.iq.prototype={
mL(a,b){t.L.a(a)
return(b===!0?B.mq:B.mp).cz(a)}}
A.ir.prototype={
cz(a){return new A.iO(this.a).fi(t.L.a(a),0,null,!0)}}
A.iO.prototype={
fi(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.bp(b,c,a.length)
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.uQ(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.uP(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.e1(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.uR(o)
l.b=0
throw A.e(A.oL(m,a,p+l.c))}return n},
e1(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.a.T(b+c,2)
r=q.e1(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.e1(a,s,c,d)}return q.mQ(a,b,c,d)},
mQ(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.fh(""),d=b+1,c=a.length
if(!(b>=0&&b<c))return A.a(a,b)
s=a[b]
A:for(r=k.a;;){for(;;d=o){if(!(s>=0&&s<256))return A.a(j,s)
q=j.charCodeAt(s)&31
f=g<=32?s&61694>>>q:(s&63|f<<6)>>>0
p=g+q
if(!(p>=0&&p<144))return A.a(i,p)
g=i.charCodeAt(p)
if(g===0){p=A.dO(f)
e.a+=p
if(d===a0)break A
break}else if((g&1)!==0){if(r)switch(g){case 69:case 67:p=A.dO(h)
e.a+=p
break
case 65:p=A.dO(h)
e.a+=p;--d
break
default:p=A.dO(h)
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
p=A.dO(a[l])
e.a+=p}else{p=A.ig(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.dO(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.cD.prototype={
a_(a,b){var s
if(b==null)return!1
s=!1
if(b instanceof A.cD)if(this.a===b.a)s=this.b===b.b
return s},
gN(a){return A.kh(this.a,this.b,B.G,B.G)},
bG(a,b){var s
t.cs.a(b)
s=B.a.bG(this.a,b.a)
if(s!==0)return s
return B.a.bG(this.b,b.b)},
E(a){var s=this,r=A.rj(A.ti(s)),q=A.h8(A.tg(s)),p=A.h8(A.tc(s)),o=A.h8(A.td(s)),n=A.h8(A.tf(s)),m=A.h8(A.th(s)),l=A.oG(A.te(s)),k=s.b,j=k===0?"":A.oG(k)
return r+"-"+q+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"},
$ibi:1}
A.lN.prototype={
E(a){return this.aa()}}
A.Z.prototype={
gcI(){return A.tb(this)}}
A.fY.prototype={
E(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.jn(s)
return"Assertion failed"}}
A.bC.prototype={}
A.bg.prototype={
ge5(){return"Invalid argument"+(!this.a?"(s)":"")},
ge4(){return""},
E(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.y(p),n=s.ge5()+q+o
if(!s.a)return n
return n+s.ge4()+": "+A.jn(s.gew())},
gew(){return this.b}}
A.bS.prototype={
gew(){return A.pK(this.b)},
ge5(){return"RangeError"},
ge4(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.y(q):""
else if(q==null)s=": Not greater than or equal to "+A.y(r)
else if(q>r)s=": Not in inclusive range "+A.y(r)+".."+A.y(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.y(r)
return s}}
A.hs.prototype={
gew(){return A.m(this.b)},
ge5(){return"RangeError"},
ge4(){if(A.m(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$ibS:1,
gt(a){return this.f}}
A.fk.prototype={
E(a){return"Unsupported operation: "+this.a}}
A.io.prototype={
E(a){return"UnimplementedError: "+this.a}}
A.dT.prototype={
E(a){return"Bad state: "+this.a}}
A.h5.prototype={
E(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.jn(s)+"."}}
A.hS.prototype={
E(a){return"Out of Memory"},
gcI(){return null},
$iZ:1}
A.fg.prototype={
E(a){return"Stack Overflow"},
gcI(){return null},
$iZ:1}
A.lO.prototype={
E(a){return"Exception: "+this.a}}
A.bw.prototype={
E(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.c
return q!=null?r+(" (at offset "+A.y(q)+")"):r}}
A.f.prototype={
co(a,b,c){var s=A.n(this)
return A.rQ(this,s.ap(c).m("1(f.E)").a(b),s.m("f.E"),c)},
gt(a){var s,r=this.gJ(this)
for(s=0;r.H();)++s
return s},
bI(a,b){var s,r
A.d9(b,"index")
s=this.gJ(this)
for(r=b;s.H();){if(r===0)return s.gS();--r}throw A.e(A.nb(b,b-r,this,null,"index"))},
E(a){return A.rH(this,"(",")")}}
A.cf.prototype={
E(a){return"MapEntry("+A.y(this.a)+": "+A.y(this.b)+")"}}
A.as.prototype={
gN(a){return A.M.prototype.gN.call(this,0)},
E(a){return"null"}}
A.M.prototype={$iM:1,
a_(a,b){return this===b},
gN(a){return A.fb(this)},
E(a){return"Instance of '"+A.i0(this)+"'"},
gb2(a){return A.wB(this)},
toString(){return this.E(this)}}
A.iL.prototype={
E(a){return""},
$iba:1}
A.fh.prototype={
gt(a){return this.a.length},
E(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.hb.prototype={
E(a){return"Expando:null"}}
A.kf.prototype={
E(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.mK.prototype={
$1(a){var s,r,q,p
if(A.pS(a))return a
s=this.a
if(s.ad(a))return s.k(0,a)
if(t.av.b(a)){r={}
s.i(0,a,r)
for(s=a.gcc(),s=s.gJ(s);s.H();){q=s.gS()
r[q]=this.$1(a.k(0,q))}return r}else if(t.e7.b(a)){p=[]
s.i(0,a,p)
B.c.cX(p,J.r2(a,this,t.z))
return p}else return a},
$S:14}
A.mO.prototype={
$1(a){return this.a.es(this.b.m("0/?").a(a))},
$S:8}
A.mP.prototype={
$1(a){if(a==null)return this.a.hT(new A.kf(a===undefined))
return this.a.hT(a)},
$S:8}
A.my.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h
if(A.pR(a))return a
s=this.a
a.toString
if(s.ad(a))return s.k(0,a)
if(a instanceof Date){r=a.getTime()
if(r<-864e13||r>864e13)A.R(A.at(r,-864e13,864e13,"millisecondsSinceEpoch",null))
return new A.cD(r,0,!0)}if(a instanceof RegExp)throw A.e(A.aU("structured clone of RegExp",null))
if(a instanceof Promise)return A.wQ(a,t.X)
q=Object.getPrototypeOf(a)
if(q===Object.prototype||q===null){p=t.X
o=A.E(p,p)
s.i(0,a,o)
n=Object.keys(a)
m=[]
for(s=J.b0(n),p=s.gJ(n);p.H();)m.push(A.q6(p.gS()))
for(l=0;l<s.gt(n);++l){k=s.k(n,l)
if(!(l<m.length))return A.a(m,l)
j=m[l]
if(k!=null)o.i(0,j,this.$1(a[k]))}return o}if(a instanceof Array){i=a
o=[]
s.i(0,a,o)
h=A.m(a.length)
for(s=J.b0(i),l=0;l<h;++l)o.push(this.$1(s.k(i,l)))
return o}return a},
$S:14}
A.jD.prototype={
iV(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.e(B.dH)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.e(B.dJ)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.e(B.dI)
j=B.a.W(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.eD.prototype={
aa(){return"InflateFormat."+this.b}}
A.ht.prototype={
gn7(){var s,r=this.z
if(r==null)return 32768
s=r.e+r.f-this.Q
return s>32768?s:32768},
mP(a){var s,r,q,p,o,n,m,l,k,j=this
switch(j.y.a){case 0:s=j.a
r=s.c
q=s.d
q===$&&A.c("_length")
if(r>=q){if(j.r===0&&j.b!==B.bs)throw A.e(A.az("Empty input is not a "+j.b.b+" stream"))
j.y=B.cV
return!1}if(j.b===B.ai){if(j.c)A.wi(s)
if(!j.lK()){if(j.r!==0)throw A.e(A.az("Data after the last gzip member"))
s.c=r
j.b=B.X}}if(j.b===B.X)j.m0()
j.w=a.e+a.f
r=j.b
j.x=r===B.X?1:0
r=j.e||r===B.bs?j.d:null
s=new A.jP(s,a)
s.m9(r)
j.f=s
j.y=B.mv
return!0
case 1:p=a.e+a.f
s=j.c
if(s){j.z=a
j.Q=p}if(!j.f.n8())j.y=B.mw
j.z=null
if(s&&a.e+a.f>p){o=a.aC(p)
s=j.b
if(s===B.ai)j.x=A.bf(o,j.x)
else if(s===B.X)j.x=A.o_(o,j.x)}return!0
case 2:s=j.b
if(s===B.ai){s=j.a
if(s.gt(0)<8)throw A.e(A.az("Truncated gzip stream"))
n=s.l()
m=s.l()
if(B.a.a7(a.e+a.f-j.w,4294967296)!==m)throw A.e(A.az("gzip member length does not match"))
if(j.c&&n!==j.x)throw A.e(A.n1("Invalid gzip checksum"))}else if(s===B.X){s=j.a
if(s.gt(0)<4)throw A.e(A.az("Truncated zlib stream"))
for(l=0,k=0;k<4;++k){r=s.b
r.toString
q=s.c++
if(!(q>=0&&q<r.length))return A.a(r,q)
l=(l<<8|r[q])>>>0}if(j.c&&l!==j.x)throw A.e(A.n1("Invalid zlib checksum"))}++j.r
s=j.b===B.ai
j.y=s?B.cU:B.cV
return s
case 3:return!1}},
lK(){var s,r,q=this.a
if(q.gt(0)<10)return!1
if(q.p()!==35615)return!1
if(q.F()!==8)return!1
s=q.F()
q.l()
q.F()
q.F()
if((s&4)!==0){if(q.gt(0)<2)return!1
r=q.p()
if(q.gt(0)<r)return!1
q.cd(0,r)}if((s&8)!==0&&!this.hc())return!1
if((s&16)!==0&&!this.hc())return!1
if((s&2)!==0){if(q.gt(0)<2)return!1
q.p()}return!0},
hc(){var s,r,q=this.a
for(;;){s=q.c
r=q.d
r===$&&A.c("_length")
if(!(s<r))break
r=q.b
r.toString
q.c=s+1
if(!(s>=0&&s<r.length))return A.a(r,s)
if(r[s]===0)return!0}return!1},
m0(){var s,r,q,p,o,n,m="Truncated zlib stream",l=this.a
if(l.gt(0)<2)throw A.e(A.az(m))
s=l.F()
r=l.F()
if((s&15)!==8)throw A.e(A.az("Only deflate compression is supported"))
if(B.a.a7(s*256+r,31)!==0)throw A.e(A.az("Invalid zlib header"))
if((r&32)!==0){if(l.gt(0)<4)throw A.e(A.az(m))
for(q=0,p=0;p<4;++p){o=l.b
o.toString
n=l.c++
if(!(n>=0&&n<o.length))return A.a(o,n)
q=q*256+o[n]}A.R(A.az("zlib stream needs a preset dictionary"))
if(A.o_(this.d,1)!==q)A.R(A.az("zlib stream needs another preset dictionary"))
this.e=!0}},
$ira:1}
A.e2.prototype={
aa(){return"_State."+this.b}}
A.lF.prototype={}
A.mf.prototype={
i3(a,b,c){var s,r
t.L.a(a)
s=a.length
r=A.t4(B.a5,s<32768?s+64:null)
this.mW(A.nc(a,B.T,null,null),r,b,!1,c)
return J.C(B.d.gu(r.c),r.c.byteOffset,r.b)},
mW(a,b,c,d,e){var s=b.a
b.a=B.a5
try{this.mz(a,b,c,e)}finally{b.smE(s)}},
mz(a,b,c,d){var s,r,q,p,o,n,m,l
if(d===8)s=9
else s=d==null?15:d
r=(s-8<<4|8)>>>0
b.n(r)
q=r*256
for(p=0;o=(p|0)>>>0,B.a.a7(q+o,31)!==0;)++p
b.n(o)
n=a.c
m=A.wx(a)
a.c=n
o=d==null?15:d
l=a.gt(0)
A.rk(a,this.a,l,6,b,o)
b.M(m)}}
A.dY.prototype={
aa(){return"_DeflateFlushMode."+this.b}}
A.jk.prototype={
l0(a,b,c,d){var s,r,q,p,o,n,m=this
if(d===8)d=9
s=!0
if(d>=9)if(d<=15)s=a>9
if(s)throw A.e(A.aU("Invalid Deflate parameters",null))
r=m.kP(a)
if(r==null)return!1
$.bv.b=r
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
m.bK=s
m.xr=3*s
m.k4=a
m.w=m.x=m.ok=0
m.c=113
m.d=0
s=m.p4
s.a=m.p1
s.c=$.qN()
s=m.R8
s.a=m.p2
s.c=$.qM()
s=m.RG
s.a=m.p3
s.c=$.qL()
m.bo=m.b4=0
m.bX=8
m.fK()
m.ay=2*m.Q
m.k2=m.fr=m.id=0
m.fx=m.k3=2
m.cx=m.go=0
return!0},
ko(a){var s,r,q,p,o=this,n=o.x
n===$&&A.c("_pending")
if(n!==0)o.e8()
n=o.a
s=n.c
n=n.d
n===$&&A.c("_length")
r=!0
if(s>=n){n=o.k2
n===$&&A.c("_lookAhead")
if(n===0)n=a!==B.aH&&o.c!==666
else n=r}else n=r
if(n){switch($.bv.cP().e){case 0:q=o.kr(a)
break
case 1:q=o.kp(a)
break
case 2:q=o.kq(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.mt){o.aT(2,3)
n=$.mW()
o.cw(256,n)
o.hM()
s=o.bX
s===$&&A.c("_lastEOBLen")
r=o.bo
r===$&&A.c("_numValidBits")
if(1+s+10-r<9){o.aT(2,3)
o.cw(256,n)
o.hM()}o.bX=7}else{o.hi(0,0,!1)
if(a===B.mu){n=o.cy
n===$&&A.c("_hashSize")
s=o.CW
p=0
for(;p<n;++p){s===$&&A.c("_head")
s.$flags&2&&A.b(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.e8()}}if(a!==B.ab)return 0
return 1},
fK(){var s=this,r=s.p1
r===$&&A.c("_dynamicLengthTree")
B.F.ab(r,0,572,0)
r=s.p2
r===$&&A.c("_dynamicDistTree")
B.F.ab(r,0,60,0)
r=s.p3
r===$&&A.c("_bitLengthTree")
B.F.ab(r,0,38,0)
r=s.p1
r.$flags&2&&A.b(r)
r[512]=1
s.y2=s.cn=s.b1=s.bL=0},
eh(a,b){var s,r,q,p,o,n,m=this.ry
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
o=A.oH(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.oH(a,s,m[r],p))break
o=m[r]
q&2&&A.b(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=o
n=r<<1>>>0
b=r
r=n}q&2&&A.b(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=s},
h6(a,b){var s,r,q,p,o,n,m,l,k,j,i,h="_bitLengthTree",g=a.length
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
jq(){var s,r,q=this,p=q.p1
p===$&&A.c("_dynamicLengthTree")
s=q.p4.b
s===$&&A.c("maxCode")
q.h6(p,s)
s=q.p2
s===$&&A.c("_dynamicDistTree")
p=q.R8.b
p===$&&A.c("maxCode")
q.h6(s,p)
q.RG.dU(q)
for(r=18;r>=3;--r){p=q.p3
p===$&&A.c("_bitLengthTree")
s=$.ol()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.b1
p===$&&A.c("_optimalLen")
q.b1=p+(3*(r+1)+5+5+4)
return r},
m8(a,b,c){var s,r,q,p,o=this
o.aT(a-257,5)
s=b-1
o.aT(s,5)
o.aT(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.c("_bitLengthTree")
p=$.ol()
if(!(r<p.length))return A.a(p,r)
p=p[r]*2+1
if(!(p<78))return A.a(q,p)
o.aT(q[p],3)}q=o.p1
q===$&&A.c("_dynamicLengthTree")
o.h7(q,a-1)
q=o.p2
q===$&&A.c("_dynamicDistTree")
o.h7(q,s)},
h7(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="_bitLengthTree",e=a.length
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
g.aT(h&65535,i[j]&65535)}while(--n,n!==0)}else if(s!==0){if(s!==o){m=g.p3
m===$&&A.c(f)
j=s*2
if(!(j<78))return A.a(m,j)
i=m[j];++j
if(!(j<78))return A.a(m,j)
g.aT(i&65535,m[j]&65535);--n}m=g.p3
m===$&&A.c(f)
g.aT(m[32]&65535,m[33]&65535)
g.aT(n-3,2)}else{m=g.p3
if(n<=10){m===$&&A.c(f)
g.aT(m[34]&65535,m[35]&65535)
g.aT(n-3,3)}else{m===$&&A.c(f)
g.aT(m[36]&65535,m[37]&65535)
g.aT(n-11,7)}}}if(l===0){q=k
r=138}else if(s===l){q=k
r=6}else{r=7
q=4}o=s
n=0}},
lC(a,b,c){var s,r,q=this
if(c===0)return
s=q.f
s===$&&A.c("_pendingBuffer")
r=q.x
r===$&&A.c("_pending")
B.d.ar(s,r,r+c,a,b)
q.x=q.x+c},
br(a){var s,r=this.f
r===$&&A.c("_pendingBuffer")
s=this.x
s===$&&A.c("_pending")
this.x=s+1
r.$flags&2&&A.b(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a},
cw(a,b){var s,r=a*2,q=b.length
if(!(r<q))return A.a(b,r)
s=b[r];++r
if(!(r<q))return A.a(b,r)
this.aT(s&65535,b[r]&65535)},
aT(a,b){var s,r=this,q="_bitBuffer",p=r.bo
p===$&&A.c("_numValidBits")
s=r.b4
if(p>16-b){s===$&&A.c(q)
p=r.b4=(s|B.a.W(a,p)&65535)>>>0
r.br(p)
r.br(A.aQ(p,8))
r.b4=A.aQ(a,16-r.bo)
r.bo=r.bo+(b-16)}else{s===$&&A.c(q)
r.b4=(s|B.a.W(a,p)&65535)>>>0
r.bo=p+b}},
cU(a,b){var s,r,q,p,o,n=this,m="_dynamicLengthTree",l="_matches",k="_dynamicDistTree",j=n.f
j===$&&A.c("_pendingBuffer")
s=n.bK
s===$&&A.c("_dbuf")
r=n.y2
r===$&&A.c("_lastLit")
r=s+r*2
s=A.aQ(a,8)
j.$flags&2&&A.b(j)
if(!(r<j.length))return A.a(j,r)
j[r]=s
s=n.f
r=n.bK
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
j[s]=r+1}else{j=n.cn
j===$&&A.c(l)
n.cn=j+1
j=n.p1
j===$&&A.c(m)
s=$.on()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(j,s)
r=j[s]
j.$flags&2&&A.b(j)
j[s]=r+1
r=n.p2
r===$&&A.c(k)
s=A.ps(a-1)*2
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
r=$.mV()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.aQ(p,3)
r=n.cn
r===$&&A.c(l)
q=n.y2
if(r<q/2&&p<(j-s)/2)return!0
j=q}s=n.y1
s===$&&A.c("_litBufferSize")
return j===s-1},
fg(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.y2
j===$&&A.c("_lastLit")
if(j!==0){s=0
do{j=k.f
j===$&&A.c("_pendingBuffer")
r=k.bK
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
if(o===0)k.cw(n,a)
else{j=$.on()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.cw(m+256+1,a)
j=$.om()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.qJ()
if(!(m<j.length))return A.a(j,m)
k.aT(n-j[m],l)}--o
m=A.ps(o)
k.cw(m,b)
j=$.mV()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.qI()
if(!(m<j.length))return A.a(j,m)
k.aT(o-j[m],l)}}}while(s<k.y2)}k.cw(256,a)
if(513>=a.length)return A.a(a,513)
k.bX=a[513]},
iC(){var s,r,q,p,o,n="_dynamicLengthTree"
for(s=this.p1,r=0,q=0;r<7;){s===$&&A.c(n)
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}for(o=0;r<128;){s===$&&A.c(n)
p=r*2
if(!(p<1146))return A.a(s,p)
o+=s[p];++r}while(r<256){s===$&&A.c(n)
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}this.y=q>A.aQ(o,2)?0:1},
hM(){var s=this,r="_bitBuffer",q=s.bo
q===$&&A.c("_numValidBits")
if(q===16){q=s.b4
q===$&&A.c(r)
s.br(q)
s.br(A.aQ(q,8))
s.bo=s.b4=0}else if(q>=8){q=s.b4
q===$&&A.c(r)
s.br(q)
s.b4=A.aQ(s.b4,8)
s.bo=s.bo-8}},
f5(){var s=this,r="_bitBuffer",q=s.bo
q===$&&A.c("_numValidBits")
if(q>8){q=s.b4
q===$&&A.c(r)
s.br(q)
s.br(A.aQ(q,8))}else if(q>0){q=s.b4
q===$&&A.c(r)
s.br(q)}s.bo=s.b4=0},
c4(a){var s,r,q,p,o,n=this,m=n.fr
m===$&&A.c("_blockStart")
if(m>=0)s=m
else s=-1
r=n.id
r===$&&A.c("_strStart")
m=r-m
r=n.k4
r===$&&A.c("_level")
if(r>0){if(n.y===2)n.iC()
n.p4.dU(n)
n.R8.dU(n)
q=n.jq()
r=n.b1
r===$&&A.c("_optimalLen")
p=A.aQ(r+3+7,3)
r=n.bL
r===$&&A.c("_staticLen")
o=A.aQ(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.hi(s,m,a)
else if(o===p){n.aT(2+(a?1:0),3)
n.fg($.mW(),$.oo())}else{n.aT(4+(a?1:0),3)
m=n.p4.b
m===$&&A.c("maxCode")
s=n.R8.b
s===$&&A.c("maxCode")
n.m8(m+1,s+1,q+1)
s=n.p1
s===$&&A.c("_dynamicLengthTree")
m=n.p2
m===$&&A.c("_dynamicDistTree")
n.fg(s,m)}n.fK()
if(a)n.f5()
n.fr=n.id
n.e8()},
kr(a){var s,r,q,p,o,n=this,m=n.r
m===$&&A.c("_pendingBufferSize")
s=m-5
s=65535>s?s:65535
for(m=a===B.aH;;){r=n.k2
r===$&&A.c("_lookAhead")
if(r<=1){n.e7()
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
if(r-q>=o-262)n.c4(!1)}m=a===B.ab
n.c4(m)
return m?3:1},
hi(a,b,c){var s,r=this
r.aT(c?1:0,3)
r.f5()
r.bX=8
r.br(b)
r.br(A.aQ(b,8))
s=(~b>>>0)+65536&65535
r.br(s)
r.br(A.aQ(s,8))
s=r.ax
s===$&&A.c("_window")
r.lC(s,a,b)},
e7(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="_windowSize",f=h.a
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
B.d.ar(r,0,s,r,s)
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
l=h.lF(s,h.id+h.k2,p)
s=h.k2=h.k2+l
if(s>=3){r=h.ax
q=h.id
n=r.length
if(q>>>0!==q||q>=n)return A.a(r,q)
j=r[q]&255
h.cx=j
i=h.dy
i===$&&A.c("_hashShift")
i=B.a.W(j,i);++q
if(!(q<n))return A.a(r,q)
q=r[q]
r=h.dx
r===$&&A.c("_hashMask")
h.cx=((i^q&255)&r)>>>0}}while(s<262&&!(f.c>=f.d))},
kp(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="_insertHash",f="_hashShift",e="_window",d="_strStart",c="_hashMask",b="_windowMask"
for(s=a===B.aH,r=$.bv.a,q=0;;){p=h.k2
p===$&&A.c("_lookAhead")
if(p<262){h.e7()
p=h.k2
if(p<262&&s)return 0
if(p===0)break}if(p>=3){p=h.cx
p===$&&A.c(g)
o=h.dy
o===$&&A.c(f)
o=B.a.W(p,o)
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
if(p!==2)h.fx=h.fP(q)}p=h.fx
p===$&&A.c("_matchLength")
o=h.id
if(p>=3){o===$&&A.c(d)
j=h.cU(o-h.k1,p-3)
p=h.k2
o=h.fx
p-=o
h.k2=p
n=$.bv.b
if(n===$.bv)A.R(A.k1(r))
if(o<=n.b&&p>=3){p=h.fx=o-1
do{o=h.id=h.id+1
n=h.cx
n===$&&A.c(g)
m=h.dy
m===$&&A.c(f)
m=B.a.W(n,m)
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
l=B.a.W(m,l);++p
if(!(p<n))return A.a(o,p)
p=o[p]
o=h.dx
o===$&&A.c(c)
h.cx=((l^p&255)&o)>>>0}}else{p=h.ax
p===$&&A.c(e)
o===$&&A.c(d)
if(!(o>=0&&o<p.length))return A.a(p,o)
j=h.cU(0,p[o]&255)
h.k2=h.k2-1
h.id=h.id+1}if(j)h.c4(!1)}s=a===B.ab
h.c4(s)
return s?3:1},
kq(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="_insertHash",e="_hashShift",d="_window",c="_strStart",b="_hashMask",a="_windowMask",a0="_matchAvailable"
for(s=a1===B.aH,r=$.bv.a,q=0;;){p=g.k2
p===$&&A.c("_lookAhead")
if(p<262){g.e7()
p=g.k2
if(p<262&&s)return 0
if(p===0)break}if(p>=3){p=g.cx
p===$&&A.c(f)
o=g.dy
o===$&&A.c(e)
o=B.a.W(p,o)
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
if(q!==0){n=$.bv.b
if(n===$.bv)A.R(A.k1(r))
if(p<n.b){p=g.id
p===$&&A.c(c)
o=g.Q
o===$&&A.c("_windowSize")
o=(p-q&65535)<=o-262
p=o}else p=o}else p=o
o=2
if(p){p=g.ok
p===$&&A.c("_strategy")
if(p!==2){p=g.fP(q)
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
i=g.cU(p-1-g.fy,o-3)
o=g.k2
p=g.k3
g.k2=o-(p-1)
p=g.k3=p-2
do{o=g.id=g.id+1
if(o<=j){n=g.cx
n===$&&A.c(f)
m=g.dy
m===$&&A.c(e)
m=B.a.W(n,m)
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
if(g.cU(0,p[o]&255))g.c4(!1)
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
g.cU(0,s[r]&255)
g.go=0}s=a1===B.ab
g.c4(s)
return s?3:1},
fP(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.bv.cP().d,a0=b.id
a0===$&&A.c("_strStart")
s=b.k3
s===$&&A.c("_prevLength")
r=b.Q
r===$&&A.c("_windowSize")
r-=262
q=a0>r?a0-r:0
p=$.bv.cP().c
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
if(b.k3>=$.bv.cP().a)a=a>>>2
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
lF(a,b,c){var s,r,q,p,o,n,m=this
if(c!==0){s=m.a
r=s.c
s=s.d
s===$&&A.c("_length")
s=r>=s}else s=!0
if(s)return 0
q=m.a.ae(c)
p=q.gt(q)
if(p===0)return 0
o=q.X()
n=o.length
if(p>n)p=n
B.d.an(a,b,b+p,o)
m.e+=p
m.d=A.bf(o,m.d)
return p},
e8(){var s,r=this,q=r.x
q===$&&A.c("_pending")
s=r.f
s===$&&A.c("_pendingBuffer")
r.b.d8(s,q)
s=r.w
s===$&&A.c("_pendingOut")
r.w=s+q
q=r.x-q
r.x=q
if(q===0)r.w=0},
kP(a){switch(a){case 0:return new A.bc(0,0,0,0,0)
case 1:return new A.bc(4,4,8,4,1)
case 2:return new A.bc(4,5,16,8,1)
case 3:return new A.bc(4,6,32,32,1)
case 4:return new A.bc(4,4,16,16,2)
case 5:return new A.bc(8,16,32,32,2)
case 6:return new A.bc(8,16,128,128,2)
case 7:return new A.bc(8,32,128,256,2)
case 8:return new A.bc(32,128,258,1024,2)
case 9:return new A.bc(32,258,258,4096,2)}return null}}
A.bc.prototype={}
A.m_.prototype={
kM(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3="_optimalLen",a4=a2.a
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
e=a5.b1
e===$&&A.c(a3)
a5.b1=e+a*(m+b)
if(k){e=a5.bL
e===$&&A.c("_staticLen")
if(!(d<r.length))return A.a(r,d)
a5.bL=e+a*(r[d]+b)}}if(g===0)return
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
if(j!==m){e=a5.b1
e===$&&A.c(a3)
if(!(n>=0&&n<i))return A.a(a4,n)
a5.b1=e+(m-j)*a4[n]
a4.$flags&2&&A.b(a4)
a4[k]=m}--f}}},
dU(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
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
f=a1.b1
f===$&&A.c("_optimalLen")
a1.b1=f-1
if(i){f=a1.bL
f===$&&A.c("_staticLen");++h
if(!(h<r.length))return A.a(r,h)
a1.bL=f-r[h]}}a.b=j
for(k=B.a.T(h,2);k>=1;--k)a1.eh(a0,k)
g=q
do{k=p[1]
i=a1.to--
if(!(i>=0&&i<573))return A.a(p,i)
i=p[i]
o&2&&A.b(p)
p[1]=i
a1.eh(a0,1)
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
a1.eh(a0,1)
if(a1.to>=2){g=b
continue}else break}while(!0)
s=--a1.x1
o=p[1]
if(!(s>=0&&s<573))return A.a(p,s)
p[s]=o
a.kM(a1)
A.uu(a0,j,a1.rx)}}
A.m5.prototype={}
A.jP.prototype={
m9(a){return},
jM(a,b){var s,r,q=this.r,p=this.c,o=a-(p.gt(p)-this.w)
if(q==null||a<1||o>q.length)return!1
s=q.length-o
r=b<o?b:o
p.a4(A.im(q,s,s+r))
if(b>r)p.eC(a,b-r)
return!0},
n8(){var s,r="Invalid deflate data",q=null
try{q=this.le()}catch(s){if(t.b0.b(A.aR(s)))throw A.e(A.az(r))
else throw s}if(!q&&!this.f)throw A.e(A.az(r))
return q},
gc6(){var s=this.a
if(s==null)return s
s.d===$&&A.c("_length")
return s},
le(){var s,r,q,p=this,o=p.gc6()
if(o!=null){s=o.c
r=o.d
r===$&&A.c("_length")
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.bs(3)
s=(q&1)===0
switch(B.a.j(q,1)){case 0:if(p.lo()===-1)return!1
break
case 1:if(p.fm($.qu(),$.qt())===-1)return!1
break
case 2:if(p.lf()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
bs(a){var s,r,q,p,o=this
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
o.x=(s|B.a.W(q,r))>>>0
o.y=r+8}r=o.x
p=B.a.P(1,a)
o.x=B.a.av(r,a)
o.y=s-a
return(r&p-1)>>>0},
ej(a){var s,r,q,p,o,n,m=this,l=a.a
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
m.x=(r|B.a.W(p,q))>>>0
m.y=q+8}r=m.x
q=(r&B.a.W(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.y)return-1
m.x=B.a.av(r,n)
m.y-=n
return o&65535},
lo(){var s,r,q=this
q.y=q.x=0
s=q.bs(16)
if(s!==(q.bs(16)^65535)>>>0)return-1
if(s>q.gc6().gt(0))return-1
r=q.gc6()
r.toString
q.c.iu(r.eS(s<8192?s:8192))
return 0},
lf(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.bs(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.bs(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.bs(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.bs(3)
if(o===-1)return-1
n=B.ca[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.he(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.C(B.d.gu(l),0,f)
j=J.C(B.d.gu(l),f,s)
if(g.l_(n,m,l)===-1)return-1
i=g.hd(k)
n=i==null
h=n?null:g.hd(j)
if(n||h==null)return-1
return g.fm(i,h)},
he(a,b){var s,r
t.L.a(a)
try{s=A.n8(a,b)
return s}catch(r){if(A.aR(r) instanceof A.bw)return null
else throw r}},
hd(a){return this.he(a,!1)},
fm(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=i.c;;){r=i.ej(a)
if(r<0||r>285)return-1
if(r===256)break
if(r<256){s.n(r&255)
continue}q=r-257
if(!(q>=0&&q<31))return A.a(B.co,q)
p=i.bs(B.co[q])
if(p<0)return-1
if(!(q<29))return A.a(B.cd,q)
o=B.cd[q]+p
n=i.ej(b)
if(n<0||n>29)return-1
if(!(n>=0&&n<30))return A.a(B.aX,n)
m=i.bs(B.aX[n])
if(m<0)return-1
l=B.kC[n]+m
if(l<1||l>s.gt(s)-i.w){if(!i.jM(l,o))return-1
continue}s.eC(l,o)}while(s=i.y,s>=8){i.y=s-8
s=i.gc6()
k=s.c
if(1>=k)s.c=0
else{j=s.d
j===$&&A.c("_length")
if(1<=k-j)s.c=j
else s.c=k-1}}return 0},
l_(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.ej(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.bs(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.b(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.bs(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.b(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.bs(7)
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
A.lE.prototype={
hY(a,b){return new A.cN(new A.iB(new A.ht(a,B.X,!0,null,B.cU),0,new Uint8Array(65536),B.T),0,null,B.T)}}
A.eg.prototype={}
A.j5.prototype={}
A.ei.prototype={
aa(){return"ByteOrder."+this.b}}
A.cN.prototype={
gdI(){return this.e},
dQ(a){return this.e=a},
gt(a){var s=this,r=s.d
if(r!=null)return Math.max(0,r-s.e)
return s.b.ih(s.c+s.e)},
gex(){var s,r,q=this,p=q.d
if(p!=null&&q.e>=p)return!0
s=q.b
r=q.c+q.e
s.dk(r,1)
return r>=s.e+s.f},
hP(){if(this.c===0&&this.d==null){var s=this.b
s.d=new Uint8Array(0)
s.e=s.e+s.f
s.f=0
s.w=!0}},
eQ(a,b){var s,r
if(b==null)b=this.e
s=this.d
if(s!=null){r=Math.max(0,s-b)
a=a==null?r:Math.min(a,r)}return A.oX(this,b,a)},
F(){var s,r=this
if(r.gex())return 0
s=r.b.mD(r.c+r.e);++r.e
return s},
ae(a){var s,r,q=this,p=q.d
if(p!=null)a=Math.max(0,Math.min(a,p-q.e))
s=q.e
r=A.oX(q,s,a)
q.e=s+a
return r},
ie(a,b,c){var s,r,q,p=this
if(c<=0)return 0
s=p.d
if(s!=null)c=Math.max(0,Math.min(c,s-p.e))
r=p.b.ez(p.c+p.e,c)
q=r.length
B.d.an(a,b,b+q,r)
p.e+=q
return q},
X(){var s,r,q=this,p=q.d
if(p!=null){s=q.e
return q.b.ez(q.c+s,Math.max(0,p-s))}s=q.b
r=q.c+q.e
return s.ez(r,s.ih(r))}}
A.iB.prototype={
gt(a){return this.e+this.f},
dk(a,b){var s,r=this,q=r.e
if(a<q)throw A.e(A.az("Position "+a+" of the decoded data has already been read past, only the last "+r.f+" bytes from "+q+" are still held"))
r.r=a
q=r.b
s=a+b
for(;;){if(!(!r.w&&r.e+r.f<s))break
if(!q.mP(r))r.w=!0}},
mD(a){var s,r,q=this
q.dk(a,1)
s=q.e
if(a>=s+q.f)return 0
r=q.d
s=a-s
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
ez(a,b){var s,r,q=this
q.dk(a,b)
s=q.e
r=Math.max(0,Math.min(b,s+q.f-a))
if(r===0)return new Uint8Array(0)
s=a-s
return B.d.bF(q.d,s,s+r)},
ih(a){this.dk(a,1125899906842624)
return Math.max(0,this.e+this.f-a)},
en(a){var s,r,q,p,o=this,n=o.f,m=o.d
if(n+a<=m.length)return
s=o.e
r=Math.max(s,Math.min(o.r-o.c,s+n-o.b.gn7()))-s
if(r>0){B.d.ar(m,0,n-r,m,r)
n=o.f-=r
o.e+=r}m=n+a
s=o.d
q=s.length
if(m>q){m=Math.max(q*2,m)
p=new Uint8Array(m)
B.d.an(p,0,n,s)
o.d=p}},
n(a){var s,r,q=this
if(q.f===q.d.length)q.en(1)
s=q.d
r=q.f++
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
d8(a,b){var s,r,q=this
t.L.a(a)
if(b==null)b=a.length
q.en(b)
s=q.d
r=q.f
B.d.an(s,r,r+b,a)
q.f+=b},
a4(a){return this.d8(a,null)},
iu(a){if(a instanceof A.cN){this.a4(a.X())
return}A.q4(a,this)},
eC(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
i.en(b)
s=i.f
r=s-a
if(r<0)throw A.e(A.az("Back reference before the start of the data"))
q=s+b
if(a>=b){p=i.d
B.d.ar(p,s,q,p,r)}else for(p=i.d,o=p.length,n=p.$flags|0,m=r;s<q;s=l,m=k){l=s+1
k=m+1
if(!(m<o))return A.a(p,m)
j=p[m]
n&2&&A.b(p)
if(!(s>=0&&s<o))return A.a(p,s)
p[s]=j}i.f+=b},
iL(a,b){var s,r=this
if(a<0)a=r.e+r.f+a
if(b==null)b=r.e+r.f
else if(b<0)b=r.e+r.f+b
s=r.e
if(a<s)throw A.e(A.az("Position "+a+" of the decoded data is no longer held"))
return B.d.bF(r.d,a-s,b-s)},
aC(a){return this.iL(a,null)}}
A.dA.prototype={
eW(a,b,c,d){var s,r,q,p
if(d==null)d=0
A.d9(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.D.b(a)?a:new Uint8Array(A.o(a))
p=J.C(B.d.gu(q),q.byteOffset+d,c)
this.b=p
this.d=p.length},
gdI(){return this.c},
gt(a){var s=this.b
return s==null?0:s.length-this.c},
gex(){var s=this.c,r=this.d
r===$&&A.c("_length")
return s>=r},
dQ(a){this.c=a},
cd(a,b){var s,r=this,q=r.d
q===$&&A.c("_length")
s=r.c
if(b>=q-s)r.c=q
else if(b<=-s)r.c=0
else r.c=s+b},
eQ(a,b){var s,r=this,q=r.b
if(q==null)return A.nc(A.j([],t.t),B.T,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.c("_length")
a=s-b}return A.nc(q,r.a,a,b)},
F(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
ie(a,b,c){var s,r,q,p=this.b
if(p==null)return 0
s=p.length
r=this.c
q=s-r
q=c>q?q:c
if(q<=0)return 0
B.d.ar(a,b,b+q,p,r)
this.c+=q
return q},
X(){var s,r,q,p,o=this,n=o.b
if(n==null)return new Uint8Array(0)
s=o.gt(0)
r=n.length
q=o.c
p=r-q
if(s<0||s>p)s=p
if(q<0)throw A.e(A.at(q,0,r,"position",null))
return J.C(B.d.gu(n),o.b.byteOffset+o.c,s)}}
A.cO.prototype={
p(){var s=this.F(),r=this.F()
if(this.a===B.a5)return(s<<8|r)>>>0
return(r<<8|s)>>>0},
l(){var s=this,r=s.F(),q=s.F(),p=s.F(),o=s.F()
if(s.a===B.a5)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
ae(a){var s=this,r=s.eQ(a,s.gdI())
s.dQ(s.gdI()+r.gt(r))
return r}}
A.hU.prototype={
n(a){var s,r,q=this
if(q.b===q.c.length)q.ld()
s=q.c
r=q.b++
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
d8(a,b){var s,r,q,p,o=this
t.L.a(a)
if(b==null)b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.dq(r-p)
B.d.an(q,s,r,a)
o.b+=b},
a4(a){return this.d8(a,null)},
iu(a){var s,r,q,p,o,n=this
if(a instanceof A.dA){s=a.gt(0)
while(r=n.b,q=r+s,p=n.c,o=p.length,q>o)n.dq(q-o)
o=a.b
if(o!=null)B.d.ar(p,r,q,o,a.c)
n.b+=s
return}if(a instanceof A.cN){n.a4(a.X())
return}r=n.b+a.gt(a)
q=n.c
if(r>q.length){r=new Uint8Array(r)
B.d.an(r,0,n.b,q)
n.c=r}A.q4(a,n)},
eC(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.dq(r-p)
o=s-a
if(a>=b)B.d.ar(q,s,r,q,o)
else for(n=q.$flags|0,m=o;s<r;s=l,m=k){l=s+1
k=m+1
if(!(m>=0&&m<p))return A.a(q,m)
j=q[m]
n&2&&A.b(q)
if(!(s>=0))return A.a(q,s)
q[s]=j}i.b+=b},
dq(a){var s,r=this.c,q=r.length,p=q+(a==null?1:a),o=q===0?32768:q*2
if(o<p)o=p
s=new Uint8Array(o)
B.d.an(s,0,this.b,r)
this.c=s},
ld(){return this.dq(null)},
gt(a){return this.b}}
A.eZ.prototype={
M(a){var s=this,r=a&255,q=a>>>24&255,p=a>>>16&255,o=a>>>8&255
if(s.a===B.a5){s.n(q)
s.n(p)
s.n(o)
s.n(r)}else{s.n(r)
s.n(o)
s.n(p)
s.n(q)}},
smE(a){this.a=t.aO.a(a)}}
A.j7.prototype={}
A.j8.prototype={
E(a){return"Exception: "+this.a}}
A.bF.prototype={
E(a){return"ColorTriplet("+A.y(this.a)+", "+A.y(this.b)+", "+A.y(this.c)+")"}}
A.jh.prototype={
aa(){return"Channel."+this.b}}
A.X.prototype={
H(){var s=this.b
return++this.a<s.gt(s)},
gS(){return this.b.k(0,this.a)},
$iA:1}
A.cr.prototype={
Z(){return new A.cr(new Uint16Array(A.o(this.a)))},
gL(){return B.H},
gt(a){return this.a.length},
gD(){return 1},
gO(){return null},
k(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.P
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
i(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.I(c)
r.$flags&2&&A.b(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gY(){return this.gq()},
gq(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]
r=$.P
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.P
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.P
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.P
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.P
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.P
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.P
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
ga1(){return this.gA()/1},
gaz(){return this.a.length===2?this.gq():A.a3(this)},
gJ(a){return new A.X(this)},
a_(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gN(b)
r=A.u(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.cs.prototype={
Z(){return new A.cs(new Float32Array(A.o(this.a)))},
gL(){return B.I},
gt(a){return this.a.length},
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
gq(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
gaf(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s/1},
gag(){return this.gv()/1},
gah(){return this.gB()/1},
ga1(){return this.gA()/1},
gaz(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gJ(a){return new A.X(this)},
a_(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gN(b)
r=A.u(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
aS(a){return A.aJ(this,null,a,null,null)},
$ix:1}
A.ct.prototype={
Z(){return new A.ct(new Float64Array(A.o(this.a)))},
gL(){return B.Q},
gt(a){return this.a.length},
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
gq(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:1
return s},
ga1(){return this.gA()/1},
gaz(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gJ(a){return new A.X(this)},
a_(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gN(b)
r=A.u(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.cu.prototype={
Z(){return new A.cu(new Int16Array(A.o(this.a)))},
gL(){return B.V},
gt(a){return this.a.length},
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
gq(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga1(){return this.gA()/32767},
gaz(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gJ(a){return new A.X(this)},
a_(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gN(b)
r=A.u(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.cv.prototype={
Z(){return new A.cv(new Int32Array(A.o(this.a)))},
gL(){return B.W},
gt(a){return this.a.length},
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
gq(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga1(){return this.gA()/2147483647},
gaz(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gJ(a){return new A.X(this)},
a_(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gN(b)
r=A.u(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.cw.prototype={
Z(){return new A.cw(new Int8Array(A.o(this.a)))},
gL(){return B.U},
gt(a){return this.a.length},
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
gq(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga1(){return this.gA()/127},
gaz(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gJ(a){return new A.X(this)},
a_(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gN(b)
r=A.u(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.cy.prototype={
Z(){var s=this.b
s===$&&A.c("data")
return new A.cy(this.a,s)},
gL(){return B.A},
gD(){return 1},
gO(){return null},
c2(a){var s
if(a<this.a){s=this.b
s===$&&A.c("data")
s=B.a.a3(s,7-a)&1}else s=0
return s},
bR(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.c("data")
this.b=b!==0?(s|B.a.W(1,a))>>>0:(s&~(B.a.W(1,a)&255))>>>0},
k(a,b){return this.c2(b)},
i(a,b,c){return this.bR(b,c)},
gY(){return this.c2(0)},
gq(){return this.c2(0)},
gv(){return this.c2(this.a===2?0:1)},
gB(){return this.c2(this.a===2?0:2)},
gA(){return this.c2(this.a===2?1:3)},
ga1(){return this.c2(this.a===2?1:3)/1},
gaz(){return this.a===2?this.c2(0):A.a3(this)},
ao(a,b,c,d){var s,r=this
r.bR(0,a)
s=r.a
if(s===2)r.bR(1,d)
else if(s>2){r.bR(1,b)
r.bR(2,c)
r.bR(3,d)}},
gJ(a){return new A.X(this)},
a_(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a){s=b.gN(b)
r=A.u(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1,
gt(a){return this.a}}
A.cz.prototype={
Z(){return new A.cz(new Uint16Array(A.o(this.a)))},
gL(){return B.m},
gt(a){return this.a.length},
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
gq(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga1(){return this.gA()/65535},
gaz(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gJ(a){return new A.X(this)},
a_(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gN(b)
r=A.u(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.cA.prototype={
Z(){var s=this.b
s===$&&A.c("data")
return new A.cA(this.a,s)},
gL(){return B.w},
gD(){return 3},
gO(){return null},
c3(a){var s
if(a<this.a){s=this.b
s===$&&A.c("data")
s=B.a.a3(s,6-(a<<1>>>0))&3}else s=0
return s},
bS(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.bD,a)
s=B.bD[a]
r=B.b.h(b)
q=this.b
q===$&&A.c("data")
this.b=(q&s|B.a.W(r&3,6-(a<<1>>>0)))>>>0},
k(a,b){return this.c3(b)},
i(a,b,c){return this.bS(b,c)},
gY(){return this.c3(0)},
gq(){return this.c3(0)},
gv(){return this.c3(this.a===2?0:1)},
gB(){return this.c3(this.a===2?0:2)},
gA(){return this.c3(this.a===2?1:3)},
ga1(){return this.c3(this.a===2?1:3)/3},
gaz(){return this.a===2?this.c3(0):A.a3(this)},
ao(a,b,c,d){var s,r=this
r.bS(0,a)
s=r.a
if(s===2)r.bS(1,d)
else if(s>2){r.bS(1,b)
r.bS(2,c)
r.bS(3,d)}},
gJ(a){return new A.X(this)},
a_(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a){s=b.gN(b)
r=A.u(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1,
gt(a){return this.a}}
A.cB.prototype={
Z(){return new A.cB(new Uint32Array(A.o(this.a)))},
gL(){return B.R},
gt(a){return this.a.length},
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
gq(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:0
return s},
ga1(){return this.gA()/4294967295},
gaz(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gJ(a){return new A.X(this)},
a_(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gN(b)
r=A.u(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.cC.prototype={
Z(){return new A.cC(this.a,new Uint8Array(A.o(this.b)))},
gL(){return B.B},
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
s=B.a.G(B.b.h(b),0,15)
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
gq(){return this.c5(0)},
gv(){return this.c5(this.a===2?0:1)},
gB(){return this.c5(this.a===2?0:2)},
gA(){return this.c5(this.a===2?1:3)},
ga1(){return this.c5(this.a===2?1:3)/15},
gaz(){return this.a===2?this.c5(0):A.a3(this)},
ao(a,b,c,d){var s,r=this
r.bT(0,a)
s=r.a
if(s===2)r.bT(1,d)
else if(s>2){r.bT(1,b)
r.bT(2,c)
r.bT(3,d)}},
gJ(a){return new A.X(this)},
a_(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a){s=b.gN(b)
r=A.u(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1,
gt(a){return this.a}}
A.bh.prototype={
iP(a,b,c){var s,r=this.a
r.$flags&2&&A.b(r)
s=r.length
if(0>=s)return A.a(r,0)
r[0]=a
if(1>=s)return A.a(r,1)
r[1]=b
if(2>=s)return A.a(r,2)
r[2]=c},
iQ(a,b,c,d){var s,r=this.a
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
Z(){return new A.bh(new Uint8Array(A.o(this.a)))},
gL(){return B.e},
gt(a){return this.a.length},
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
gq(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>1?s[1]:0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]}else s=r>2?s[2]:0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]}else s=r>3?s[3]:255
return s},
gaf(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s/255},
gag(){return this.gv()/255},
gah(){return this.gB()/255},
ga1(){return this.gA()/255},
gaz(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gJ(a){return new A.X(this)},
a_(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gN(b)
r=A.u(this,A.n(this).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
aS(a){return A.aJ(this,null,a,null,null)},
$ix:1}
A.ej.prototype={}
A.cx.prototype={}
A.ek.prototype={
Z(){return new A.ek(this.a)},
gL(){return B.e},
gt(a){return 4},
gD(){return 255},
gO(){return null},
k(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.a.av((this.a&B.a.P(255,s))>>>0,s)}else s=0
return s},
i(a,b,c){},
gY(){return this.k(0,0)},
gq(){return this.k(0,0)},
gv(){return this.k(0,1)},
gB(){return this.k(0,2)},
gA(){return this.k(0,3)},
ga1(){return this.gA()/255},
gaz(){return A.a3(this)},
gJ(a){return new A.X(this)},
a_(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===q.gt(q)){s=b.gN(b)
r=A.u(q,A.n(q).m("f.E"))
s=s===A.p(r)}return s},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
$ix:1}
A.h6.prototype={
gA(){return 255},
ga1(){return 1},
gt(a){return 3}}
A.av.prototype={
aa(){return"Format."+this.b}}
A.es.prototype={
aa(){return"FormatType."+this.b}}
A.h_.prototype={
aa(){return"BlendMode."+this.b}}
A.b4.prototype={
d9(a){var s=$.mY()
if(!s.ad(a))return"<unknown>"
return s.k(0,a).a},
E(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.Y(s,s.r,s.e,A.n(s).m("Y<1>")),q=t.p,p=t.r,o=t.N,n=t.P,m="";r.H();){l=r.d
m+=l+"\n"
k=s.k(0,l)
for(l=k.a,l=new A.Y(l,l.r,l.e,A.n(l).m("Y<1>"));l.H();){j=l.d
i=k.k(0,j)
m=i==null?m+("\t"+e.d9(j)+"\n"):m+("\t"+e.d9(j)+": "+i.E(0)+"\n")}for(l=k.b.a,j=new A.Y(l,l.r,l.e,A.n(l).m("Y<1>"));j.H();){h=j.d
m+=h+"\n"
if(!l.ad(h))l.i(0,h,new A.aD(A.E(q,p),new A.aN(A.E(o,n))))
g=l.k(0,h)
for(h=g.a,h=new A.Y(h,h.r,h.e,A.n(h).m("Y<1>"));h.H();){f=h.d
i=g.k(0,f)
m=i==null?m+("\t"+e.d9(f)+"\n"):m+("\t"+e.d9(f)+": "+i.E(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
b_(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=this,a7=a8.b
a8.b=!0
a8.a6(19789)
a8.a6(42)
a8.M(8)
s=a6.a
if(s.k(0,"ifd0")==null)s.i(0,"ifd0",new A.aD(A.E(t.p,t.r),new A.aN(A.E(t.N,t.P))))
r=s.k(0,"ifd1")
q=a6.b
p=q!=null&&q.length!==0&&r!=null
if(p){r.i(0,513,A.jM(0))
r.i(0,514,A.jM(q.length))}else if(r!=null){o=r.a
o.cq(0,513)
o.cq(0,514)}n=A.j(["ifd0"],t.s)
for(o=new A.Y(s,s.r,s.e,A.n(s).m("Y<1>"));o.H();){m=o.d
if(m!=="ifd0")B.c.C(n,m)}o=t.N
m=t.p
l=A.E(o,m)
for(k=n.length,j=t.r,i=t.P,h=8,g=0;g<n.length;n.length===k||(0,A.K)(n),++g){f=n[g]
e=s.k(0,f)
e.toString
l.i(0,f,h)
d=e.b.a
if(d.ad("exif")){c=new Uint32Array(1)
c[0]=0
e.i(0,34665,new A.b5(c))}else e.a.cq(0,34665)
if(d.ad("interop")){c=new Uint32Array(1)
c[0]=0
e.i(0,40965,new A.b5(c))}else e.a.cq(0,40965)
if(d.ad("gps")){c=new Uint32Array(1)
c[0]=0
e.i(0,34853,new A.b5(c))}else e.a.cq(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.aq(e,e.r,e.e,A.n(e).m("aq<2>"));e.H();){c=e.d
b=c.gaG().a
if(!(b<14))return A.a(B.r,b)
a=B.r[b]*c.gt(c)
if(a>4)h+=a}for(e=new A.Y(d,d.r,d.e,A.n(d).m("Y<1>")),c=f+".";e.H();){b=e.d
if(!d.ad(b))d.i(0,b,new A.aD(A.E(m,j),new A.aN(A.E(o,i))))
a0=d.k(0,b)
a0.toString
l.i(0,c+b,h)
a0=a0.a
a1=2+12*a0.a+4
for(b=new A.aq(a0,a0.r,a0.e,A.n(a0).m("aq<2>"));b.H();){a0=b.d
a2=a0.gaG().a
if(!(a2<14))return A.a(B.r,a2)
a=B.r[a2]*a0.gt(a0)
if(a>4)a1+=a}h+=a1}}if(p)r.k(0,513).bz(h)
a3=n.length
for(k=a3-1,a4=0;a4<a3;++a4){if(!(a4<n.length))return A.a(n,a4)
f=n[a4]
a5=s.k(0,f)
e=a5.b.a
if(e.ad("exif")){d=a5.k(0,34665)
d.toString
c=l.k(0,f+".exif")
c.toString
d.bz(c)}if(e.ad("interop")){d=a5.k(0,40965)
d.toString
c=l.k(0,f+".interop")
c.toString
d.bz(c)}if(e.ad("gps")){d=a5.k(0,34853)
d.toString
c=l.k(0,f+".gps")
c.toString
d.bz(c)}d=l.k(0,f)
d.toString
a6.hr(a8,a5,d+2+12*a5.a.a+4)
if(a4===k)a8.M(0)
else{d=a4+1
if(!(d<n.length))return A.a(n,d)
d=l.k(0,n[d])
d.toString
a8.M(d)}a6.hs(a8,a5)
for(d=new A.Y(e,e.r,e.e,A.n(e).m("Y<1>")),c=f+".";d.H();){b=d.d
if(!e.ad(b))e.i(0,b,new A.aD(A.E(m,j),new A.aN(A.E(o,i))))
a0=e.k(0,b)
a0.toString
b=l.k(0,c+b)
b.toString
a6.hr(a8,a0,b+2+12*a0.a.a+4)
a8.M(0)
a6.hs(a8,a0)}}if(p)a8.a4(q)
a8.b=a7},
hr(a,b,c){var s,r,q,p,o,n,m=b.a
a.a6(m.a)
for(m=new A.Y(m,m.r,m.e,A.n(m).m("Y<1>"));m.H();){s=m.d
r=b.k(0,s)
r.toString
q=s===273
p=q&&r.gaG()===B.J?B.o:r.gaG()
o=q&&r.gaG()===B.J?1:r.gt(r)
a.a6(s)
a.a6(p.a)
a.M(o)
s=r.gaG().a
if(!(s<14))return A.a(B.r,s)
n=B.r[s]*r.gt(r)
if(n<=4){r.b_(a)
while(n<4){a.n(0);++n}}else{a.M(c)
c+=n}}return c},
hs(a,b){var s,r,q
for(s=b.a,s=new A.aq(s,s.r,s.e,A.n(s).m("aq<2>"));s.H();){r=s.d
q=r.gaG().a
if(!(q<14))return A.a(B.r,q)
if(B.r[q]*r.gt(r)>4)r.b_(a)}},
bv(c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=this,c4="Length must be a non-negative integer: ",c5=c6.e
c6.e=!0
s=c6.d
a1=c6.p()
if(a1===18761){c6.e=!1
if(c6.p()!==42){c6.e=c5
return!1}}else if(a1===19789){c6.e=!0
if(c6.p()!==42){c6.e=c5
return!1}}else return!1
r=c6.l()
c3.c=0
q=0
a2=t.p
a3=A.nh(a2)
a4=c3.a
a5=t.n0
a6=c6.c
a7=t.r
a8=t.N
a9=t.P
for(;;){b0=r
if(typeof b0!=="number")return b0.iA()
if(b0>0){b0=q
if(typeof b0!=="number")return b0.dO()
b0=b0<64&&a3.C(0,r)}else b0=!1
if(!b0)break
try{b0=s
b1=r
if(typeof b0!=="number")return b0.ak()
if(typeof b1!=="number")return A.iY(b1)
b1=b0+b1
c6.d=b1
if(a6-b1<2)break
p=new A.aD(A.E(a2,a7),new A.aN(A.E(a8,a9)))
o=c6.p()
b0=o
if(typeof b0!=="number")return b0.eH()
if(b0*12>a6-c6.d)break
n=o
b0=n
if(b0<0)A.R(A.aU(c4+A.y(b0),null))
m=A.j(new Array(b0),a5)
l=0
for(;;){b0=l
b1=n
if(typeof b0!=="number")return b0.dO()
if(typeof b1!=="number")return A.iY(b1)
if(!(b0<b1))break
J.a0(m,l,c3.fX(c6,s))
b0=l
if(typeof b0!=="number")return b0.ak()
l=b0+1}k=m
for(b0=k,b1=b0.length,b2=0;b2<b0.length;b0.length===b1||(0,A.K)(b0),++b2){j=b0[b2]
if(j.b!=null){b3=j.a
b4=j.b
b4.toString
J.a0(p,b3,b4)}}a4.i(0,"ifd"+A.y(q),p)
b0=q
if(typeof b0!=="number")return b0.ak()
q=b0+1
r=c6.l()}catch(b5){break}}for(b0=new A.aq(a4,a4.r,a4.e,A.n(a4).m("aq<2>"));b0.H();){i=b0.d
for(b1=B.cq.gcc(),b1=b1.gJ(b1);b1.H();){h=b1.gS()
b3=A.m(h)
if(i.a.ad(b3))try{g=J.d(i,h).h(0)
b3=s
b4=g
if(typeof b3!=="number")return b3.ak()
if(typeof b4!=="number")return A.iY(b4)
c6.d=b3+b4
f=new A.aD(A.E(a2,a7),new A.aN(A.E(a8,a9)))
e=c6.p()
d=e
b4=d
if(b4<0)A.R(A.aU(c4+A.y(b4),null))
c=A.j(new Array(b4),a5)
b=0
for(;;){b3=b
b4=d
if(typeof b3!=="number")return b3.dO()
if(typeof b4!=="number")return A.iY(b4)
if(!(b3<b4))break
J.a0(c,b,c3.fX(c6,s))
b3=b
if(typeof b3!=="number")return b3.ak()
b=b3+1}a=c
for(b3=a,b4=b3.length,b2=0;b2<b3.length;b3.length===b4||(0,A.K)(b3),++b2){a0=b3[b2]
if(a0.b!=null){b6=a0.a
b7=a0.b
b7.toString
J.a0(f,b6,b7)}}b3=i.b
b4=B.cq.k(0,h)
b4.toString
b3.a.i(0,b4,a9.a(f))}catch(b5){continue}}}c3.b=null
b8=a4.k(0,"ifd1")
if(b8!=null){a2=b8.a
a2=a2.ad(513)&&a2.ad(514)}else a2=!1
if(a2){b9=b8.k(0,513).h(0)
c0=b8.k(0,514).h(0)
a2=s
if(typeof a2!=="number")return a2.ak()
c1=a2+b9
if(c0>0){a2=s
if(typeof a2!=="number")return A.iY(a2)
a2=c1>=a2&&c1+c0<=a6}else a2=!1
if(a2){c2=c6.d
c6.d=c1
c3.b=c6.ae(c0).X()
c6.d=c2}}c6.e=c5
return!1},
fX(a,b){var s,r,q,p,o,n,m,l=a.p(),k=a.p(),j=a.l(),i=new A.iD(l,null)
if(k>=14)return i
s=B.bX[k]
r=j*B.r[k]
if(this.c+r>16777216)return i
q=a.d
if((r>4?a.d=a.l()+b:q)+r>a.c)return i
p=a.ae(r)
this.c+=r
switch(s.a){case 0:break
case 6:i.b=new A.by(new Int8Array(A.o(J.mZ(B.d.gu(p.X()),0,j))))
break
case 1:i.b=new A.bk(new Uint8Array(A.o(p.ae(j).X())))
break
case 7:i.b=new A.cc(new Uint8Array(A.o(p.ae(j).X())))
break
case 2:i.b=new A.cK(j===0?"":p.aB(j-1))
break
case 3:i.b=A.oU(p,j)
break
case 4:i.b=A.oP(p,j)
break
case 5:i.b=A.oQ(p,j)
break
case 10:i.b=A.oS(p,j)
break
case 8:i.b=A.oT(p,j)
break
case 9:i.b=A.oR(p,j)
break
case 11:i.b=A.oV(p,j)
break
case 12:i.b=A.oO(p,j)
break
case 13:if(j===1){o=new A.cL(0)
n=p.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=n
n=$.ae()
if(0>=n.length)return A.a(n,0)
o.a=n[0]
i.b=o}break}a.d=q+4
return i}}
A.iD.prototype={}
A.ha.prototype={}
A.aN.prototype={
iW(a){if(a!=null)a.a.bM(0,new A.jJ(this))},
gd3(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.aq(r,r.r,r.e,A.n(r).m("aq<2>"));r.H();){s=r.d
if(!(s.a.a===0&&s.b.gd3(0)))return!1}return!0},
k(a,b){var s=this.a
if(!s.ad(b))s.i(0,b,new A.aD(A.E(t.p,t.r),new A.aN(A.E(t.N,t.P))))
s=s.k(0,b)
s.toString
return s}}
A.jJ.prototype={
$2(a,b){var s
A.c0(a)
s=A.oN(t.P.a(b))
this.a.a.i(0,a,s)
return s},
$S:15}
A.aD.prototype={
hW(a){a.a.bM(0,new A.jK(this))
a.b.a.bM(0,new A.jL(this))},
k(a,b){var s=this.a.k(0,b)
return s},
i(a,b,c){var s,r,q,p,o,n,m=this
if(typeof b=="string")b=B.lv.k(0,b)
if(!A.iT(b))return
if(c==null)m.a.cq(0,b)
else if(c instanceof A.a9)m.a.i(0,b,c)
else{s=$.mY().k(0,b)
if(s!=null)switch(s.b.a){case 1:if(t.L.b(c))m.a.i(0,b,new A.bk(new Uint8Array(A.o(new Uint8Array(A.o(c))))))
else if(typeof c=="number"){r=B.a.h(c)
q=new Uint8Array(1)
q[0]=r
m.a.i(0,b,new A.bk(q))}break
case 2:break
case 3:if(t.L.b(c))m.a.i(0,b,new A.bL(new Uint16Array(A.o(new Uint16Array(A.o(c))))))
else if(typeof c=="number")m.a.i(0,b,A.rB(B.a.h(c)))
break
case 4:if(t.L.b(c))m.a.i(0,b,new A.b5(new Uint32Array(A.o(new Uint32Array(A.o(c))))))
else if(typeof c=="number")m.a.i(0,b,A.jM(B.a.h(c)))
break
case 5:if(t.ee.b(c))m.a.i(0,b,new A.bx(A.dI(c,!0,t.i)))
else if(t.L.b(c)&&c.length===2){r=c.length
if(0>=r)return A.a(c,0)
q=c[0]
if(1>=r)return A.a(c,1)
m.a.i(0,b,new A.bx(A.j([new A.b9(q,c[1])],t.lf)))}else if(t.eP.b(c)){p=c.length
r=t.i
o=J.bN(p,r)
for(n=0;n<p;++n){if(!(n<c.length))return A.a(c,n)
q=J.d(c[n],0)
if(!(n<c.length))return A.a(c,n)
o[n]=new A.b9(q,J.d(c[n],1))}m.a.i(0,b,new A.bx(A.dI(o,!0,r)))}break
case 6:if(t.L.b(c))m.a.i(0,b,new A.by(new Int8Array(A.o(new Int8Array(A.o(c))))))
else if(typeof c=="number"){r=B.a.h(c)
q=new Int8Array(1)
q[0]=r
m.a.i(0,b,new A.by(q))}break
case 7:if(t.L.b(c))m.a.i(0,b,new A.cc(new Uint8Array(A.o(new Uint8Array(A.o(c))))))
break
case 8:if(t.L.b(c))m.a.i(0,b,new A.bK(new Int16Array(A.o(new Int16Array(A.o(c))))))
else if(typeof c=="number"){r=B.a.h(c)
q=new Int16Array(1)
q[0]=r
m.a.i(0,b,new A.bK(q))}break
case 9:if(t.L.b(c))m.a.i(0,b,new A.bJ(new Int32Array(A.o(new Int32Array(A.o(c))))))
else if(typeof c=="number"){r=B.a.h(c)
q=new Int32Array(1)
q[0]=r
m.a.i(0,b,new A.bJ(q))}break
case 10:if(t.ee.b(c))m.a.i(0,b,new A.bz(A.dI(c,!0,t.i)))
else if(t.L.b(c)&&c.length===2){r=c.length
if(0>=r)return A.a(c,0)
q=c[0]
if(1>=r)return A.a(c,1)
m.a.i(0,b,new A.bz(A.j([new A.b9(q,c[1])],t.lf)))}else if(t.eP.b(c)){p=c.length
r=t.i
o=J.bN(p,r)
for(n=0;n<p;++n){if(!(n<c.length))return A.a(c,n)
q=J.d(c[n],0)
if(!(n<c.length))return A.a(c,n)
o[n]=new A.b9(q,J.d(c[n],1))}m.a.i(0,b,new A.bz(A.dI(o,!0,r)))}break
case 11:if(t.bd.b(c))m.a.i(0,b,new A.cb(new Float32Array(A.o(new Float32Array(A.o(c))))))
else if(typeof c=="number"){r=new Float32Array(1)
r[0]=c
m.a.i(0,b,new A.cb(r))}break
case 12:if(t.bd.b(c))m.a.i(0,b,new A.ca(new Float64Array(A.o(new Float64Array(A.o(c))))))
else if(typeof c=="number"){r=new Float64Array(1)
r[0]=c
m.a.i(0,b,new A.ca(r))}break
case 13:if(typeof c=="number")m.a.i(0,b,new A.cL(B.a.h(c)))
break
case 0:break}}},
gbO(){var s=this.a.k(0,274)
return s==null?null:s.h(0)},
sbO(a){this.a.cq(0,274)}}
A.jK.prototype={
$2(a,b){var s
A.m(a)
s=t.r.a(b).Z()
this.a.a.i(0,a,s)
return s},
$S:43}
A.jL.prototype={
$2(a,b){var s
A.c0(a)
s=A.oN(t.P.a(b))
this.a.b.a.i(0,a,s)
return s},
$S:15}
A.an.prototype={
aa(){return"IfdValueType."+this.b}}
A.a9.prototype={
aj(a,b){A.m(b)
return 0},
h(a){return this.aj(0,0)},
cF(a,b){return 0},
bp(){return new Uint8Array(0)},
E(a){return""},
a_(a,b){var s=this
if(b==null)return!1
return b instanceof A.a9&&s.gaG()===b.gaG()&&s.gt(s)===b.gt(b)&&s.gN(s)===b.gN(b)},
gN(a){return 0},
bz(a){}}
A.bk.prototype={
Z(){return new A.bk(new Uint8Array(A.o(this.a)))},
gaG(){return B.bk},
gt(a){return this.a.length},
a_(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bk){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
aj(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.aj(0,0)},
bz(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bp(){return this.a},
b_(a){a.a4(this.a)},
E(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.cK.prototype={
Z(){return new A.cK(this.a)},
gaG(){return B.l},
gt(a){return this.a.length+1},
a_(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cK){s=this.a
r=b.a
s=s.length+1===r.length+1&&B.n.gN(s)===B.n.gN(r)}else s=!1
return s},
gN(a){return B.n.gN(this.a)},
bp(){return new Uint8Array(A.o(new A.ai(this.a)))},
b_(a){a.a4(new A.ai(this.a))
a.n(0)},
E(a){return this.a}}
A.bL.prototype={
j0(a,b){var s,r,q,p
for(s=this.a,r=s.$flags|0,q=0;q<b;++q){p=a.p()
r&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
Z(){return new A.bL(new Uint16Array(A.o(this.a)))},
gaG(){return B.k},
gt(a){return this.a.length},
a_(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bL){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
aj(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.aj(0,0)},
bz(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bp(){return J.L(B.F.gu(this.a))},
b_(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.a6(r[s])},
E(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.b5.prototype={
iY(a,b){var s,r,q,p
for(s=this.a,r=s.$flags|0,q=0;q<b;++q){p=a.l()
r&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
Z(){return new A.b5(new Uint32Array(A.o(this.a)))},
gaG(){return B.o},
gt(a){return this.a.length},
a_(a,b){var s,r
if(b==null)return!1
if(b instanceof A.b5){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
aj(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.aj(0,0)},
bz(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bp(){return J.L(B.p.gu(this.a))},
b_(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.M(r[s])},
E(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.bx.prototype={
Z(){return new A.bx(A.dI(this.a,!0,t.i))},
gaG(){return B.v},
gt(a){return this.a.length},
aj(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b].h(0)},
h(a){return this.aj(0,0)},
cF(a,b){var s=this.a
if(!(b<s.length))return A.a(s,b)
return s[b].im(0)},
a_(a,b){var s,r,q
if(b==null)return!1
if(b instanceof A.bx){s=this.a
r=s.length
q=b.a
s=r===q.length&&A.p(s)===A.p(q)}else s=!1
return s},
gN(a){return A.p(this.a)},
b_(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.K)(s),++q){p=s[q]
a.M(p.a)
a.M(p.b)}},
E(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=s[0].E(0)}else s=A.y(s)
return s}}
A.by.prototype={
Z(){return new A.by(new Int8Array(A.o(this.a)))},
gaG(){return B.bp},
gt(a){return this.a.length},
a_(a,b){var s,r
if(b==null)return!1
if(b instanceof A.by){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
aj(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.aj(0,0)},
bz(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bp(){return J.L(B.aC.gu(this.a))},
b_(a){a.a4(J.C(B.aC.gu(this.a),0,null))},
E(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.bK.prototype={
j_(a,b){var s,r,q,p,o
for(s=this.a,r=s.$flags|0,q=0;q<b;++q){p=a.p()
o=$.ax()
o.$flags&2&&A.b(o)
o[0]=p
p=$.aK()
if(0>=p.length)return A.a(p,0)
p=p[0]
r&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
Z(){return new A.bK(new Int16Array(A.o(this.a)))},
gaG(){return B.bq},
gt(a){return this.a.length},
a_(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bK){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
aj(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.aj(0,0)},
bz(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bp(){return J.L(B.a9.gu(this.a))},
b_(a){var s,r,q,p=new Int16Array(1),o=J.ou(B.a9.gu(p),0,null),n=this.a,m=n.length
for(s=o.length,r=0;r<m;++r){q=n[r]
if(0>=1)return A.a(p,0)
p[0]=q
if(0>=s)return A.a(o,0)
a.a6(o[0])}},
E(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.bJ.prototype={
iZ(a,b){var s,r,q,p,o
for(s=this.a,r=s.$flags|0,q=0;q<b;++q){p=a.l()
o=$.V()
o.$flags&2&&A.b(o)
o[0]=p
p=$.ae()
if(0>=p.length)return A.a(p,0)
p=p[0]
r&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
Z(){return new A.bJ(new Int32Array(A.o(this.a)))},
gaG(){return B.br},
gt(a){return this.a.length},
a_(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bJ){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
aj(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.aj(0,0)},
bz(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bp(){return J.L(B.u.gu(this.a))},
b_(a){var s,r,q,p=this.a,o=p.length
for(s=0;s<o;++s){r=p[s]
q=$.j2()
q.$flags&2&&A.b(q)
q[0]=r
r=$.mX()
if(0>=r.length)return A.a(r,0)
a.M(r[0])}},
E(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.bz.prototype={
Z(){return new A.bz(A.dI(this.a,!0,t.i))},
gaG(){return B.bl},
gt(a){return this.a.length},
a_(a,b){var s,r,q
if(b==null)return!1
if(b instanceof A.bz){s=this.a
r=s.length
q=b.a
s=r===q.length&&A.p(s)===A.p(q)}else s=!1
return s},
gN(a){return A.p(this.a)},
aj(a,b){var s
A.m(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b].h(0)},
h(a){return this.aj(0,0)},
cF(a,b){var s=this.a
if(!(b<s.length))return A.a(s,b)
return s[b].im(0)},
b_(a){var s,r,q,p,o,n
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.K)(s),++q){p=s[q]
o=$.j2()
o.$flags&2&&A.b(o)
o[0]=p.a
n=$.mX()
if(0>=n.length)return A.a(n,0)
a.M(n[0])
o[0]=p.b
a.M(n[0])}},
E(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=s[0].E(0)}else s=A.y(s)
return s}}
A.cb.prototype={
j1(a,b){var s,r,q,p,o
for(s=this.a,r=s.$flags|0,q=0;q<b;++q){p=a.l()
o=$.V()
o.$flags&2&&A.b(o)
o[0]=p
p=$.cq()
if(0>=p.length)return A.a(p,0)
p=p[0]
r&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
Z(){return new A.cb(new Float32Array(A.o(this.a)))},
gaG(){return B.bm},
gt(a){return this.a.length},
a_(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cb){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
bp(){return J.L(B.a2.gu(this.a))},
cF(a,b){var s=this.a
if(!(b<s.length))return A.a(s,b)
return s[b]},
b_(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.nE(r[s])},
E(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=A.y(s[0])}else s=A.y(s)
return s}}
A.ca.prototype={
iX(a,b){var s,r
for(s=this.a,r=0;r<b;++r)B.q.i(s,r,a.dJ())},
Z(){return new A.ca(new Float64Array(A.o(this.a)))},
gaG(){return B.bn},
gt(a){return this.a.length},
a_(a,b){var s,r
if(b==null)return!1
if(b instanceof A.ca){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
cF(a,b){var s=this.a
if(!(b<s.length))return A.a(s,b)
return s[b]},
bp(){return J.L(B.q.gu(this.a))},
b_(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.nF(r[s])},
E(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=A.y(s[0])}else s=A.y(s)
return s}}
A.cc.prototype={
Z(){return new A.cc(new Uint8Array(A.o(this.a)))},
gaG(){return B.J},
gt(a){return this.a.length},
bp(){return this.a},
a_(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cc){s=this.a
r=b.a
s=s.length===r.length&&A.p(s)===A.p(r)}else s=!1
return s},
gN(a){return A.p(this.a)},
b_(a){a.a4(this.a)},
E(a){return"<data>"}}
A.cL.prototype={
Z(){return A.jM(this.a)},
gaG(){return B.bo},
gt(a){return 1},
a_(a,b){var s
if(b==null)return!1
s=!1
if(b instanceof A.cL)s=this.a===b.a
return s},
gN(a){return this.a},
aj(a,b){if(A.m(b)!==0)throw A.e(A.tq("Ifd tags must have exactly one entry (the offset)"))
return this.a},
h(a){return this.aj(0,0)},
bz(a){this.a=a},
bp(){var s=this.a
return new Uint8Array(A.o(A.j([B.a.j(s,24),B.a.j(s,16),B.a.j(s,8),s],t.t)))},
b_(a){a.M(this.a)},
E(a){return"Ifd@"+this.a}}
A.aM.prototype={
aa(){return"DitherKernel."+this.b}}
A.dq.prototype={
aa(){return"DitherScanOrder."+this.b}}
A.mB.prototype={
$3(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=a5.a,a7=a5.b,a8=b3*a7+b2,a9=a5.c,b0=a8*a9,b1=a6.length
if(!(b0>=0&&b0<b1))return A.a(a6,b0)
s=a6[b0]
r=b0+1
if(!(r<b1))return A.a(a6,r)
q=a6[r]
r=b0+2
if(!(r<b1))return A.a(a6,r)
p=a6[r]
o=a5.d.dN(s,q,p)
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
$S:16}
A.mC.prototype={
$3(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=b.a,a0=a.aO(a5,a6),a1=B.b.h(a0.k(0,0)),a2=B.b.h(a0.k(0,1)),a3=B.b.h(a0.k(0,2)),a4=b.b.dN(a1,a2,a3)
b.c.iE(a5,a6,a4)
s=b.d
r=a1-s.b3(a4,0)
q=a2-s.b3(a4,1)
p=a3-s.b3(a4,2)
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
c=i==null?null:i.R(a5+h,a6+g,null)
if(c==null)c=new A.F()
c.sq(c.gq()+r*d)
c.sv(c.gv()+q*d)
c.sB(c.gB()+p*d)}}},
$S:16}
A.bQ.prototype={
cW(a,b,c,d){var s,r,q,p,o=this
if(b<=0||c<=0||d<=0)return
s=o.a
if(s<=0)return
r=o.c
q=s-r
if(!(c!==0&&b>B.a.U(q,c)))p=d!==0&&b*c>B.a.U(q,d)
else p=!0
if(p)throw A.e(A.k(o.b+" exceed the maximum of "+s+" pixels"))
o.c=r+b*c*d},
eq(a,b,c){return this.cW(0,b,c,1)}}
A.am.prototype={
aa(){return"BmpCompression."+this.b}}
A.je.prototype={}
A.b3.prototype={
eU(a,b){var s,r,q,p,o,n,m,l=this,k=l.d,j=k<=40
if(j){s=l.r
s=s===B.ad||s===B.aM}else s=!0
if(s){s=l.as=a.l()
r=A.mx(s)
l.CW=r
q=B.a.a3(s,r)
s=q>0
l.cx=s?255/q:0
r=l.at=a.l()
p=A.mx(r)
l.cy=p
o=B.a.a3(r,p)
l.db=s?255/o:0
r=l.ax=a.l()
p=A.mx(r)
l.dx=p
n=B.a.a3(r,p)
l.dy=s?255/n:0
if(!j||l.r===B.aM){j=l.ay=a.l()
s=A.mx(j)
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
if(l.f<=8)l.nq(a)},
gd1(){var s=this.d
if(s!==40)if(s===124){s=this.ay
s===$&&A.c("alphaMask")
s=s===0}else s=!1
else s=!0
return s},
gI(){return Math.abs(this.c)},
nq(a){var s,r,q,p,o,n=this,m=n.z
if(m===0)m=B.a.P(1,n.f)
if(m>B.a.T(a.c-a.d,4))throw A.e(A.k("BMP palette of "+m+" colors is larger than the file"))
n.ch=new A.aY(new Uint8Array(m*3),m,3)
for(s=0;s<m;++s){r=J.d(a.a,a.d++)
q=J.d(a.a,a.d++)
p=J.d(a.a,a.d++)
o=J.d(a.a,a.d++)
n.ch.bl(s,p,q,r,o)}},
mS(a2,a3){var s,r,q,p,o,n,m,l,k,j=this,i="_redShift",h="_redScale",g="greenMask",f="_greenShift",e="_greenScale",d="blueMask",c="_blueShift",b="_blueScale",a="alphaMask",a0="_alphaShift",a1="_alphaScale"
t.jO.a(a3)
if(j.ch!=null){s=j.f
if(s===1){r=a2.F()
for(q=7;q>=0;--q)a3.$4(B.a.aR(r,q)&1,0,0,0)
return}else if(s===2){r=a2.F()
for(q=6;q>=0;q-=2)a3.$4(B.a.aR(r,q)&2,0,0,0)}else if(s===4){r=a2.F()
a3.$4(B.a.j(r,4)&15,0,0,0)
a3.$4(r&15,0,0,0)
return}else if(s===8){a3.$4(a2.F(),0,0,0)
return}}s=j.r
if(s===B.ad&&j.f===32){p=a2.l()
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
if(j.gd1())k=255
else{s=j.ay
s===$&&A.c(a)
o=j.fr
o===$&&A.c(a0)
o=B.a.a3((p&s)>>>0,o)
s=j.fx
s===$&&A.c(a1)
k=B.b.h(o*s)}return a3.$4(n,m,l,k)}else{o=j.f
if(o===32&&s===B.aJ){l=a2.F()
m=a2.F()
n=a2.F()
k=a2.F()
return a3.$4(n,m,l,j.gd1()?255:k)}else if(o===24){l=a2.F()
m=a2.F()
return a3.$4(a2.F(),m,l,255)}else if(o===16){p=a2.p()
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
if(j.gd1())k=255
else{s=j.ay
s===$&&A.c(a)
o=j.fr
o===$&&A.c(a0)
o=B.a.a3((p&s)>>>0,o)
s=j.fx
s===$&&A.c(a1)
k=B.b.h(o*s)}return a3.$4(n,m,l,k)}else throw A.e(A.k("Unsupported bitsPerPixel ("+o+") or compression ("+s.E(0)+")."))}},
$iN:1}
A.h0.prototype={
aW(a){var s,r
if(!A.oy(A.w(a,!1,null,0))||a.length<18)return!1
s=A.w(a,!1,null,0)
s.d+=14
r=s.l()
return r>=12&&r<=124},
aK(a){return A.O(new A.jc(this,a),t.bL)},
jo(a){var s
if(!this.aW(a))return null
s=A.w(a,!1,null,0)
this.a=s
return this.b=A.r7(s,null)},
aw(a){return A.O(new A.ja(this,a),t.I)},
jn(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=null,a1=a.b
if(a1==null)return new A.a4(a0,a0,a0,a0,0,B.j,0,0)
s=a.a
s===$&&A.c("_input")
r=a1.a.b
r===$&&A.c("imageOffset")
s.d=r
r=a1.b
A.au(r,a1.gI(),a.d,!1)
q=a1.f
s=a1.r
p=s===B.aK||s===B.aL
if(!p){s=B.a.T(r*q+31,32)
o=a1.gI()
n=a.a
if(s*4*o>n.c-n.d)throw A.e(A.k("Truncated BMP data"))}s=a.c
if(s)m=4
else if(q===1||q===4||q===8)m=1
else{o=q===32?4:3
m=o}if(s)l=B.e
else if(q===1)l=B.A
else{if(q===2)o=B.w
else if(q===4)o=B.B
else o=B.e
l=o}k=s?a0:a1.ch
j=A.Q(a0,a0,l,0,B.j,a1.gI(),a0,0,m,k,B.e,r,!1)
if(p){a.kh(a1,j)
return j}i=B.a.T(r*q+31,32)*4
for(h=j.gI()-1,s=a1.c,r=1/s<0,o=s<0,s=s===0;h>=0;--h){g={}
if(!(s?r:o))f=h
else{n=j.a
n=n==null?a0:n.b
f=(n==null?0:n)-1-h}n=a.a
e=n.aC(i)
n.d=n.d+(e.c-e.d)
n=j.a
d=n==null
c=d?a0:n.a
if(c==null)c=0
g.a=0
b=d?a0:n.R(0,f,a0)
if(b==null)b=new A.F()
while(g.a<c)a1.mS(e,new A.j9(g,a,c,a1,b))}return j},
cT(a,b,c,d,e){var s
if(c<0||d<0||c>=b.gK()||d>=b.gI())return
s=b.aO(c,!B.a.gdG(a.c)?b.gI()-1-d:d)
if(this.c&&a.ch!=null)s.ao(a.ch.aP(e),a.ch.aN(e),a.ch.aM(e),a.ch.aH(e))
else s.ao(e,0,0,0)},
kh(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="Unsupported bitsPerPixel (",e="Truncated BMP data",d=") or compression ("
if(a.ch==null)throw A.e(A.k("BMP RLE data requires a palette"))
s=a.r
if(s===B.aK&&a.f!==8)throw A.e(A.k(f+a.f+d+s.E(0)+")."))
r=s===B.aL
if(r&&a.f!==4)throw A.e(A.k(f+a.f+d+s.E(0)+")."))
q=0
p=0
for(;;){s=g.a
s===$&&A.c("_input")
o=s.d
n=o>=s.c
if(!!n)break
A:{if(n)A.R(A.k(e))
n=s.a
s.d=o+1
m=J.d(n,o)
if(m!==0){s=g.a
o=s.d
if(o>=s.c)A.R(A.k(e))
n=s.a
s.d=o+1
l=J.d(n,o)
if(r){k=B.a.j(l,4)&15
j=l&15
for(i=0;i<m;++i){g.cT(a,b,q,p,(i&1)===0?k:j);++q}}else for(i=0;i<m;++i){g.cT(a,b,q,p,l);++q}break A}s=g.a
o=s.d
if(o>=s.c)A.R(A.k(e))
n=s.a
s.d=o+1
h=J.d(n,o)
if(h===0){++p
q=0}else if(h===1)break
else if(h===2){s=g.a
o=s.d
if(o>=s.c)A.R(A.k(e))
n=s.a
s.d=o+1
q+=J.d(n,o)
s=g.a
o=s.d
if(o>=s.c)A.R(A.k(e))
n=s.a
s.d=o+1
p+=J.d(n,o)}else if(r){for(i=0;i<h;){s=g.a
o=s.d
if(o>=s.c)A.R(A.k(e))
n=s.a
s.d=o+1
l=J.d(n,o)
g.cT(a,b,q,p,B.a.j(l,4)&15);++q;++i
if(i<h){g.cT(a,b,q,p,l&15);++q;++i}}if((B.a.j(h+1,1)&1)!==0){s=g.a
o=s.d
if(o>=s.c)A.R(A.k(e))
n=s.a
s.d=o+1
J.d(n,o)}}else{for(i=0;i<h;++i){s=g.a
o=s.d
if(o>=s.c)A.R(A.k(e))
n=s.a
s.d=o+1
g.cT(a,b,q,p,J.d(n,o));++q}if((h&1)!==0){s=g.a
o=s.d
if(o>=s.c)A.R(A.k(e))
n=s.a
s.d=o+1
J.d(n,o)}}}}},
bf(a,b){return A.O(new A.jb(this,a,b),t.H)},
jm(a,b){var s=this.aK(a)
if(s==null||s.b<1||s.gI()<1)return null
return this.aw(0)}}
A.jc.prototype={
$0(){return this.a.jo(this.b)},
$S:32}
A.ja.prototype={
$0(){return this.a.jn(this.b)},
$S:18}
A.j9.prototype={
$4(a,b,c,d){var s,r,q=this,p=q.a
if(p.a<q.c){s=q.b.c&&q.d.ch!=null
r=q.e
if(s){s=q.d
r.ao(s.ch.aP(a),s.ch.aN(a),s.ch.aM(a),s.ch.aH(a))}else r.ao(a,b,c,d)
r.H();++p.a}},
$S:26}
A.jb.prototype={
$0(){return this.a.jm(this.b,this.c)},
$S:1}
A.jl.prototype={}
A.jd.prototype={
bJ(c7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6=null
A.c4(c7)
s=c7.ga0()
r=c7.a
q=r==null?c6:r.gO()
p=c7.gL()
r=p===B.A
if(r&&s===1&&q==null){q=new A.aY(new Uint8Array(6),2,3)
q.b7(0,0,0,0)
q.b7(1,255,255,255)}else if(r&&s===2){c7=c7.mK(B.w,1,!0)
r=c7.a
q=r==null?c6:r.gO()}else if(r&&s===3&&q==null){c7=c7.cB(B.B,!0)
r=c7.a
q=r==null?c6:r.gO()}else if(r&&s===4)c7=c7.cA(B.e,4)
else{r=p===B.w
if(r&&s===1&&q==null){c7=c7.cB(B.w,!0)
r=c7.a
q=r==null?c6:r.gO()}else if(r&&s===2){c7=c7.cB(B.e,!0)
r=c7.a
q=r==null?c6:r.gO()}else if(r&&s===3&&q==null){c7=c7.cB(B.e,!0)
r=c7.a
q=r==null?c6:r.gO()}else if(r&&s===4){c7=c7.cB(B.e,!0)
r=c7.a
q=r==null?c6:r.gO()}else{r=p===B.B
if(r&&s===1&&q==null){c7=c7.cB(B.e,!0)
r=c7.a
q=r==null?c6:r.gO()}else if(r&&s===2)c7=c7.cA(B.e,3)
else if(r&&s===3&&q==null)c7=c7.cA(B.e,3)
else if(r&&s===4)c7=c7.cA(B.e,4)
else{r=p===B.e
if(!(r&&s===1&&q==null))if(r&&s===2)c7=c7.cA(B.e,4)
else if(c7.gb9())c7=c7.cA(B.e,s===2?4:c6)
else if(c7.gai()&&c7.ga0()===4)c7=c7.hU(4)}}}r=c7.gaV()
o=c7.a
n=r*o.c
if(n===12)n=16
switch(n){case 16:r=B.eq
break
case 32:r=B.e9
break
default:r=c6
break}m=r==null
l=m?B.aJ:B.ad
o=o.gaq()
k=o
if(k==null)k=0
j=B.a.T(c7.gK()*n+31,32)*4
i=j-k
h=i>0?A.H(i,0,!1,t.p):c6
g=n>=1&&n<=8?B.a.W(1,n):0
f=j*c7.gI()
o=n>8
e=o?124:40
d=e+14
c=g*4
b=d+c
a=b-b
a0=f+d+c+a
a1=A.a_(!1,a0)
a1.a6(19778)
a1.M(a0)
a1.M(0)
a1.M(b)
a1.M(e)
a1.M(c7.gK())
a1.M(c7.gI())
a1.a6(1)
a1.a6(n)
a1.M(l.a)
a1.M(f)
a1.M(11811)
a1.M(11811)
a2=n===8
a1.M(a2?256:0)
a1.M(a2?256:0)
if(o){if(m)r=B.dW
o=r.length
a3=0
for(;a3<o;++a3)a1.M(r[a3])
a1.M(1934772034)
a1.M(0)
a1.M(0)
a1.M(0)
a1.M(0)
a1.M(0)
a1.M(0)
a1.M(0)
a1.M(0)
a1.M(0)
a1.M(0)
a1.M(0)
a1.M(0)
a1.M(2)
a1.M(0)
a1.M(0)
a1.M(0)}r=n===1
o=!r
if(!o||n===2||n===4||a2)if(q!=null){a4=q.a
if(a4>g)a4=g
for(a5=0;a5<a4;++a5){a1.n(B.b.h(q.aM(a5)))
a1.n(B.b.h(q.aN(a5)))
a1.n(B.b.h(q.aP(a5)))
a1.n(0)}for(;a5<g;++a5){a1.n(0)
a1.n(0)
a1.n(0)
a1.n(0)}}else if(r){a1.n(0)
a1.n(0)
a1.n(0)
a1.n(0)
a1.n(255)
a1.n(255)
a1.n(255)
a1.n(0)}else if(n===2)for(a5=0;a5<4;++a5){a6=a5*85
a1.n(a6)
a1.n(a6)
a1.n(a6)
a1.n(0)}else if(n===4)for(a5=0;a5<16;++a5){a6=a5*17
a1.n(a6)
a1.n(a6)
a1.n(a6)
a1.n(0)}else if(a2)for(a5=0;a5<256;++a5){a1.n(a5)
a1.n(a5)
a1.n(a5)
a1.n(0)}for(a7=a;a8=a7-1,a7>0;a7=a8)a1.n(0)
if(!o||n===2||n===4||a2){a9=c7.gcD(0)-k
b0=c7.gI()
for(o=h!=null,m=n===4,a2=n===2,b1=0;b1<b0;++b1){b2=c7.a
b2=b2==null?c6:b2.gu(b2)
if(b2==null)b2=B.d.gu(new Uint8Array(0))
b3=J.C(b2,a9,k)
if(r)a1.a4(b3)
else if(a2){a4=b3.length
for(b4=0;b4<a4;++b4){b5=b3[b4]
a1.n((b5&15)<<4|b5>>>4)}}else if(m){a4=b3.length
for(b4=0;b4<a4;++b4){b5=b3[b4]
a1.n(b5>>>4<<4|b5&15)}}else a1.a4(b3)
if(o)a1.a4(h)
a9-=k}return J.C(B.d.gu(a1.c),0,a1.a)}b6=c7.ga0()===4
b0=c7.gI()
b7=c7.gK()
if(n===16)for(b1=b0-1,r=h!=null,b8=c6;b1>=0;--b1){o=c7.a
b8=o==null?c6:o.R(0,b1,b8)
if(b8==null)b8=new A.F()
for(b9=0;b9<b7;++b9){a1.n((B.b.h(b8.gv())<<4|B.b.h(b8.gB()))>>>0)
a1.n((B.b.h(b8.gA())<<4|B.b.h(b8.gq()))>>>0)
b8.H()}if(r)a1.a4(h)}else{r=b7*(b6?4:3)
c0=new Uint8Array(r)
if(c7.gL()===B.e&&!c7.gai()){c1=c7.X()
c2=c7.a.gaq()
s=c7.ga0()
for(b1=b0-1,o=h!=null,m=c1.length;b1>=0;--b1){for(c3=b1*c2,c4=0;c4<r;c3+=s){c5=c4+1
a2=c3+2
if(!(a2>=0&&a2<m))return A.a(c1,a2)
a2=c1[a2]
if(!(c4<r))return A.a(c0,c4)
c0[c4]=a2
c4=c5+1
a2=c3+1
if(!(a2>=0&&a2<m))return A.a(c1,a2)
a2=c1[a2]
if(!(c5<r))return A.a(c0,c5)
c0[c5]=a2
c5=c4+1
if(!(c3>=0&&c3<m))return A.a(c1,c3)
a2=c1[c3]
if(!(c4<r))return A.a(c0,c4)
c0[c4]=a2
if(b6){c4=c5+1
a2=c3+3
if(!(a2<m))return A.a(c1,a2)
a2=c1[a2]
if(!(c5<r))return A.a(c0,c5)
c0[c5]=a2}else c4=c5}a1.a4(c0)
if(o)a1.a4(h)}}else for(b1=b0-1,o=h!=null,b8=c6;b1>=0;--b1){m=c7.a
b8=m==null?c6:m.R(0,b1,b8)
if(b8==null)b8=new A.F()
for(b9=0,c4=0;b9<b7;++b9){c5=c4+1
m=A.m(b8.gB())
if(!(c4<r))return A.a(c0,c4)
c0[c4]=m
c4=c5+1
m=A.m(b8.gv())
if(!(c5<r))return A.a(c0,c5)
c0[c5]=m
c5=c4+1
m=A.m(b8.gq())
if(!(c4<r))return A.a(c0,c4)
c0[c4]=m
if(b6){c4=c5+1
m=A.m(b8.gA())
if(!(c5<r))return A.a(c0,c5)
c0[c5]=m}else c4=c5
b8.H()}a1.a4(c0)
if(o)a1.a4(h)}}return J.C(B.d.gu(a1.c),0,a1.a)}}
A.ji.prototype={
hS(a){return 0},
hO(a){return 0},
gaG(){return 2}}
A.N.prototype={}
A.jj.prototype={}
A.jm.prototype={}
A.hc.prototype={}
A.eE.prototype={
d4(){return this.w},
bx(a,b,c,d,e){throw A.e(A.k("B44 compression not yet supported."))},
cG(a,b,c){return this.bx(a,b,c,null,null)},
E(a){return A.y(this.r)+" "+this.x}}
A.cH.prototype={
aa(){return"ExrChannelType."+this.b}}
A.cG.prototype={
aa(){return"ExrChannelName."+this.b}}
A.hd.prototype={
iR(a){var s=this,r=a.d6()
s.a=r
if(r.length===0)return
r=a.l()
if(!(r<3))return A.a(B.bO,r)
s.c=B.bO[r]
a.F()
a.d+=3
s.f=a.l()
s.r=a.l()
r=s.a
if(r==="R"){s.w=!0
s.b=B.dt}else if(r==="G"){s.w=!0
s.b=B.du}else if(r==="B"){s.w=!0
s.b=B.dv}else if(r==="A"){s.w=!0
s.b=B.dw}else{s.w=!1
s.b=B.dx}switch(s.c.a){case 0:s.d=4
break
case 1:s.d=2
break
case 2:s.d=4
break}}}
A.bj.prototype={
aa(){return"ExrCompressorType."+this.b}}
A.bG.prototype={
bx(a,b,c,d,e){throw A.e(A.k("Unsupported compression type"))},
cG(a,b,c){return this.bx(a,b,c,null,null)}}
A.hw.prototype={}
A.he.prototype={
snk(a){this.c=t.T.a(a)}}
A.hf.prototype={
iS(a,b){var s,r,q,p,o,n=this,m=A.w(a,!1,null,0)
if(m.l()!==20000630)throw A.e(A.k("File is not an OpenEXR image file."))
s=n.d=m.F()
if(s!==2)throw A.e(A.k("Cannot read version "+s+" image files."))
s=n.e=m.bw()
if((s&4294967289)>>>0!==0)throw A.e(A.k("The file format version number's flag field contains unrecognized flags."))
r=new A.bQ(b,"Animation frames")
if((s&16)===0){q=n.c
p=A.oY(q.length,(s&2)!==0,m,b)
if(p.w>0)B.c.C(q,p)}else for(s=n.c;;){p=A.oY(s.length,(n.e&2)!==0,m,b)
q=p.w
if(q<=0)break
r.eq(0,q,p.x)
B.c.C(s,p)}s=n.c
q=s.length
if(q===0)throw A.e(A.k("Error reading image header"))
for(o=0;o<s.length;s.length===q||(0,A.K)(s),++o)s[o].np(m)
n.lQ(m)},
lQ(a){var s,r,q,p,o=this
for(s=o.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.K)(s),++q){p=s[q]
o.a=Math.max(o.a,p.w)
o.b=Math.max(o.b,p.x)
if(p.db)o.lZ(p,a)
else o.lY(p,a)}},
lZ(b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5=this.e
b5===$&&A.c("flags")
s=(b5&16)!==0
b5=b6.b
b5.toString
r=b6.CW
q=b6.ay
p=A.v(b7,b4,0)
o=b6.c
n=b6.a
m=0
l=0
for(;;){k=b6.k1
k.toString
if(!(m<k))break
j=0
for(;;){k=b6.id
k.toString
if(!(j<k))break
k=l!==0
i=0
h=0
for(;;){g=b6.go
if(!(m<g.length))return A.a(g,m)
if(!(i<g[m]))break
f=0
for(;;){g=b6.fy
if(!(j<g.length))return A.a(g,j)
if(!(f<g[j]))break
if(k)break
if(!(l>=0&&l<q.length))return A.a(q,l)
g=q[l]
if(!(h>=0&&h<g.length))return A.a(g,h)
p.d=g[h]
if(s)if(p.l()!==n)throw A.e(A.k("Invalid Image Data"))
e=p.l()
d=p.l()
p.l()
p.l()
c=p.aC(p.l())
p.d=p.d+(c.c-c.d)
g=b6.dy
g.toString
b=d*g
a=b6.dx
a.toString
g=r.bx(c,e*a,b,a,g)
a=g.length
a=Math.min(a,a)
a0=new A.ac(g,0,a,0,!1)
a1=r.a
a2=r.b
a3=o.length
a4=0
a5=0
for(;;){if(!(a5<a2&&b<this.b))break
for(a6=0;a6<a3;++a6){if(a4>=a)break
if(!(a6<o.length))return A.a(o,a6)
a7=o[a6]
g=b6.dx
g.toString
a8=e*g
for(a9=0;a9<a1;++a9,++a8){g=a7.c
g===$&&A.c("dataType")
switch(g.a){case 1:g=a0.p()
b0=$.P
b0=b0!=null?b0:A.S()
if(!(g<b0.length))return A.a(b0,g)
b1=b0[g]
break
case 2:b1=a0.p()
break
case 0:b1=a0.l()
break
default:b1=b4}g=a7.d
g===$&&A.c("dataSize")
a4+=g
g=a7.w
g===$&&A.c("isColorChannel")
if(g){g=b5.a
b2=g==null?b4:g.R(a8,b,b4)
if(b2==null)b2=new A.F()
g=a7.b
g===$&&A.c("nameType")
b2.i(0,g.a,b1)}else{g=a7.a
g===$&&A.c("name")
b0=b5.b
b3=b0!=null?b0.k(0,g):b4
if(b3!=null)b3.aJ(a8,b,b1,0,0)}}}++a5;++b}++f;++h}++i}++j;++l}++m}},
lY(a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=null,a7=this.e
a7===$&&A.c("flags")
s=(a7&16)!==0
a7=a8.b
a7.toString
r=a8.CW
q=a8.ay
if(0>=q.length)return A.a(q,0)
p=q[0]
o=a8.cx
n=A.v(a9,a6,0)
for(q=p.length,m=a8.c,l=r!=null,k=0,j=0;j<q;++j){n.d=p[j]
if(s)if(n.l()!==3.141592653589793)throw A.e(A.k("Invalid Image Data"))
i=n.l()
h=$.V()
h.$flags&2&&A.b(h)
h[0]=i
i=$.ae()
if(0>=i.length)return A.a(i,0)
h[0]=n.l()
g=n.aC(i[0])
n.d=n.d+(g.c-g.d)
if(l){i=r.cG(g,0,k)
h=i.length
f=new A.ac(i,0,Math.min(h,h),0,!1)}else f=g
e=f.c-f.d
d=m.length
c=0
for(;;){if(!(c<o&&k<this.b))break
i=a8.cy
if(!(k>=0&&k<i.length))return A.a(i,k)
b=i[k]
if(b>=e)break
for(a=0;a<d;++a){if(b>=e)break
if(!(a<m.length))return A.a(m,a)
a0=m[a]
a1=a8.w
for(a2=0;a2<a1;++a2){i=a0.c
i===$&&A.c("dataType")
switch(i.a){case 1:i=f.p()
h=$.P
h=h!=null?h:A.S()
if(!(i<h.length))return A.a(h,i)
a3=h[i]
break
case 2:a3=f.p()
break
case 0:a3=f.l()
break
default:a3=a6}i=a0.d
i===$&&A.c("dataSize")
b+=i
i=a0.w
i===$&&A.c("isColorChannel")
if(i){i=a7.a
a4=i==null?a6:i.R(a2,k,a6)
if(a4==null)a4=new A.F()
i=a0.b
i===$&&A.c("nameType")
a4.i(0,i.a,a3)}else{i=a0.a
i===$&&A.c("name")
h=a7.b
a5=h!=null?h.k(0,i):a6
if(a5!=null)a5.aJ(a2,k,a3,0,0)}}}++c;++k}}},
$iN:1}
A.eo.prototype={
iT(b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null,b4="dataType",b5="dataWindow",b6=A.E(t.N,t.oD)
for(s=b2.e,r=t.t,q=t.L,p=b2.c,o=B.H;;){n=b9.d6()
if(n.length===0)break
b9.d6()
m=b9.aC(b9.l())
b9.d=b9.d+(m.c-m.d)
s.i(0,n,new A.hc())
switch(n){case"channels":for(;;){l=new A.hd()
l.iR(m)
k=l.a
k===$&&A.c("name")
if(k.length===0)break
j=l.w
j===$&&A.c("isColorChannel")
if(j){++b2.d
k=l.c
k===$&&A.c(b4)
if(k===B.bf)o=B.H
else o=k===B.bg?B.I:B.R}else{j=l.c
j===$&&A.c(b4)
b6.i(0,k,j)}B.c.C(p,l)}break
case"chromaticities":k=new Float32Array(8)
b2.at=k
j=m.l()
i=$.V()
i.$flags&2&&A.b(i)
i[0]=j
j=$.cq()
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
if(!(k>=0&&k<8))return A.a(B.bZ,k)
b2.ax=B.bZ[k]
break
case"dataWindow":k=m.l()
j=$.V()
j.$flags&2&&A.b(j)
j[0]=k
k=$.ae()
if(0>=k.length)return A.a(k,0)
i=k[0]
j[0]=m.l()
h=k[0]
j[0]=m.l()
g=k[0]
j[0]=m.l()
k=q.a(A.j([i,h,g,k[0]],r))
b2.r=k
b2.w=k[2]-k[0]+1
b2.x=k[3]-k[1]+1
break
case"displayWindow":k=m.l()
j=$.V()
j.$flags&2&&A.b(j)
j[0]=k
k=$.ae()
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
k=$.cq()
if(0>=k.length)return A.a(k,0)
break
case"screenWindowCenter":k=m.l()
j=$.V()
j.$flags&2&&A.b(j)
j[0]=k
k=$.cq()
if(0>=k.length)return A.a(k,0)
j[0]=m.l()
break
case"screenWindowWidth":k=m.l()
j=$.V()
j.$flags&2&&A.b(j)
j[0]=k
k=$.cq()
if(0>=k.length)return A.a(k,0)
break
case"tiles":b2.dx=m.l()
b2.dy=m.l()
f=J.d(m.a,m.d++)
b2.fr=f&15
b2.fx=B.a.j(f,4)&15
break
case"type":e=m.d6()
if(e!=="deepscanline")if(e!=="deeptile")throw A.e(A.k("EXR Invalid type: "+e))
break
default:break}}s=b2.w
if(s===0&&b2.x===0)return
A.au(s,b2.x,c0,!1)
A.nV(b2.w,b2.x,p.length,c0)
s=b2.w
b2.b=A.Q(b3,b3,o,0,B.j,b2.x,b3,0,b2.d,b3,B.e,s,!1)
for(s=new A.cS(b6,b6.$ti.m("cS<1,2>")).gJ(0);s.H();){d=s.d
switch(d.b.a){case 1:r=b2.w
q=b2.x
r=new A.du(new Uint16Array(r*q),r,q,1)
break
case 2:r=b2.w
q=b2.x
r=new A.dv(new Float32Array(r*q),r,q,1)
break
case 0:r=b2.w
q=b2.x
r=new A.dy(new Uint32Array(r*q),r,q,1)
break
default:r=b3}q=b2.b
q.toString
q.iD(d.a,r)}if(b2.db){c={}
b=b2.dx
if(b==null)b=0
a=b2.dy
if(a==null)a=0
if(b<1||a<1)throw A.e(A.k("Invalid EXR tile size"))
A.au(b,a,c0,!1)
s=b2.r
s===$&&A.c(b5)
b2.id=b2.jx(s[0],s[2],s[1],s[3])
s=b2.r
b2.k1=b2.jy(s[0],s[2],s[1],s[3])
if(b2.fr!==2)b2.k1=1
s=b2.id
s.toString
r=b2.r
b2.fy=b2.f9(s,r[0],r[2],b2.dx,b2.fx)
r=b2.k1
r.toString
s=b2.r
b2.go=b2.f9(r,s[1],s[3],b2.dy,b2.fx)
s=b2.jw()
b2.k2=s
r=b2.dx
r.toString
r=s*r
b2.k3=r
b2.CW=A.oI(b2.ax,b2,r,b2.dy)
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
a0+=k*p[a1]}}if(a0*8>b9.c-b9.d)throw A.e(A.k("Truncated EXR data"))
c.a=c.b=0
s=b2.id
s.toString
r=b2.k1
r.toString
b2.ay=A.p3(s*r,new A.js(c,b2),t.W)}else{s=b2.x
b2.ch=new Uint32Array(s+1)
s=t.p
a3=A.E(s,s)
for(s=p.length,a4=0;a4<p.length;p.length===s||(0,A.K)(p),++a4){a5=p[a4]
r=a5.d
r===$&&A.c("dataSize")
q=b2.w
k=a5.f
k===$&&A.c("xSampling")
a6=B.a.U(r*q,k)
k=a5.r
k===$&&A.c("ySampling")
q=a3.k(0,k)
a3.i(0,k,(q==null?0:q)+a6)}for(s=new A.cS(a3,a3.$ti.m("cS<1,2>")).gJ(0);s.H();){r=s.d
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
a9=Math.max(a9,r[a8])}s=A.oI(b2.ax,b2,a9,b3)
b2.CW=s
s=b2.cx=s.d4()
r=b2.ch
q=r.length
p=new Uint32Array(q)
b2.cy=p
for(--q,b0=0,b1=0;b1<=q;++b1){if(B.a.a7(b1,s)===0)b0=0
p[b1]=b0
b0+=r[b1]}s=B.a.U(b2.x+s,s)
b2.ay=A.j([new Uint32Array(s-1)],t.mD)}},
jx(a,b,c,d){var s,r,q,p,o=this
switch(o.fr){case 0:s=1
break
case 1:r=Math.max(b-a+1,d-c+1)
q=o.fx
A.m(r)
s=(q===0?o.dm(r):o.de(r))+1
break
case 2:p=b-a+1
s=(o.fx===0?o.dm(p):o.de(p))+1
break
default:throw A.e(A.k("Unknown LevelMode format."))}return s},
jy(a,b,c,d){var s,r,q,p,o=this
switch(o.fr){case 0:s=1
break
case 1:r=Math.max(b-a+1,d-c+1)
q=o.fx
A.m(r)
s=(q===0?o.dm(r):o.de(r))+1
break
case 2:p=d-c+1
s=(o.fx===0?o.dm(p):o.de(p))+1
break
default:throw A.e(A.k("Unknown LevelMode format."))}return s},
dm(a){var s
for(s=0;a>1;){++s
a=B.a.j(a,1)}return s},
de(a){var s,r
for(s=0,r=0;a>1;){if((a&1)!==0)r=1;++s
a=B.a.j(a,1)}return s+r},
jw(){var s,r,q,p,o
for(s=this.c,r=s.length,q=0,p=0;p<r;++p){o=s[p].d
o===$&&A.c("dataSize")
q+=o}return q},
f9(a,b,c,d,e){var s,r,q,p,o,n,m=J.aj(a,t.p)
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
$S:23}
A.hx.prototype={
np(a){var s,r,q,p,o,n=this
if(n.db)for(s=0;s<n.ay.length;++s){r=0
for(;;){q=n.ay
if(!(s<q.length))return A.a(q,s)
q=q[s]
if(!(r<q.length))break
p=a.eA()
q.$flags&2&&A.b(q)
q[r]=p;++r}}else{q=n.ay
if(0>=q.length)return A.a(q,0)
o=q[0].length
for(s=0;s<o;++s){q=n.ay
if(0>=q.length)return A.a(q,0)
q=q[0]
p=a.eA()
q.$flags&2&&A.b(q)
if(!(s<q.length))return A.a(q,s)
q[s]=p}}}}
A.hy.prototype={
j4(a,b,c){var s,r,q,p=this,o=a.c.length,n=J.aj(o,t.nA)
for(s=0;s<o;++s)n[s]=new A.fJ()
p.y=t.a3.a(n)
r=p.w
r.toString
q=B.a.T(r*p.x,2)
p.z=new Uint16Array(q)},
d4(){return this.x},
bx(a7,a8,a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6="_channelData"
if(b0==null)b0=a5.c.w
if(b1==null)b1=a5.c.cx
s=a8+b0-1
r=a9+b1-1
q=a5.c
p=q.w
if(s>p)s=p-1
p=q.x
if(r>p)r=p-1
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
m+=q*g*p}f=a7.p()
e=a7.p()
if(e>=8192)throw A.e(A.k("Error in header for PIZ-compressed data (invalid bitmap size)."))
d=new Uint8Array(8192)
if(f<=e){c=a7.ae(e-f+1)
b=c.c-c.d
for(a=f,l=0;l<b;++l,a=a0){a0=a+1
q=J.d(c.a,c.d+l)
if(!(a<8192))return A.a(d,a)
d[a]=q}}a1=new Uint16Array(65536)
a2=a5.m4(d,a1)
A.rq(a7,a7.l(),a5.z,m)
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
A.rt(p,g+a,a3,q,a4,a3*q,a2);++a}}q=a5.z
q.toString
a5.ji(a1,q,m)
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
q.a6(p[g])}}q=a5.r
return J.C(B.d.gu(q.c),0,q.a)},
cG(a,b,c){return this.bx(a,b,c,null,null)},
ji(a,b,c){var s,r,q,p=t.L
p.a(a)
p.a(b)
for(p=b.length,s=b.$flags|0,r=0;r<c;++r){if(!(r<p))return A.a(b,r)
q=b[r]
if(!(q>=0&&q<65536))return A.a(a,q)
q=a[q]
s&2&&A.b(b)
b[r]=q}},
m4(a,b){var s,r,q,p,o,n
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
A.fJ.prototype={}
A.hz.prototype={
d4(){return this.w},
bx(a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a4.X(),a3=a1.r
a3.toString
a3=a1.w*a3
s=A.fT(a2,a3)
a2=a1.x;(a2==null?a1.x=A.a_(!1,a3):a2).a=0
r=A.j([0,0,0,0],t.t)
q=new Uint32Array(1)
p=J.C(B.p.gu(q),0,null)
if(a7==null)a7=a1.c.w
if(a8==null)a8=a1.c.cx
o=a5+a7-1
n=a6+a8-1
a2=a1.c
a3=a2.w
if(o>a3)o=a3-1
a3=a2.x
if(n>a3)n=a3-1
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
g.n(p[a0])}}break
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
g.n(p[a0])}}break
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
g.n(p[a0])}}break}}a2=a1.x
return J.C(B.d.gu(a2.c),0,a2.a)},
cG(a,b,c){return this.bx(a,b,c,null,null)}}
A.hA.prototype={
d4(){return 1},
bx(a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=a0.c,a=A.a_(!1,(b-a0.d)*2)
if(a3==null)a3=c.c.w
if(a4==null)a4=c.c.cx
s=a1+a3-1
r=a2+a4-1
q=c.c
p=q.w
if(s>p)s=p-1
q=q.x
if(r>q)r=q-1
c.a=s-a1+1
c.b=r-a2+1
while(q=a0.d,q<b){p=a0.a
a0.d=q+1
q=J.d(p,q)
p=$.ay()
p.$flags&2&&A.b(p)
p[0]=q
q=$.aL()
if(0>=q.length)return A.a(q,0)
o=q[0]
if(o<0){n=-o
for(;m=n-1,n>0;n=m)a.n(J.d(a0.a,a0.d++))}else for(n=o;m=n-1,n>=0;n=m)a.n(J.d(a0.a,a0.d++))}l=J.C(B.d.gu(a.c),0,a.a)
k=l.length
for(b=l.$flags|0,j=1;j<k;++j){q=l[j-1]
p=l[j]
b&2&&A.b(l)
l[j]=q+p-128}b=c.r
if(b==null||b.length!==k)b=c.r=new Uint8Array(k)
q=B.a.T(k+1,2)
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
cG(a,b,c){return this.bx(a,b,c,null,null)},
E(a){return A.y(this.w)}}
A.eF.prototype={
d4(){return this.x},
bx(a,b,c,d,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a.X(),e=g.w
if(e==null)e=0
s=A.fT(f,e*g.x)
if(d==null)d=g.c.w
if(a0==null)a0=g.c.cx
r=b+d-1
q=c+a0-1
f=g.c
e=f.w
if(r>e)r=e-1
f=f.x
if(q>f)q=f-1
g.a=r-b+1
g.b=q-c+1
p=s.length
for(f=s.$flags|0,o=1;o<p;++o){e=s[o-1]
n=s[o]
f&2&&A.b(s)
s[o]=e+n-128}f=g.y
if(f==null||f.length!==p)f=g.y=new Uint8Array(p)
e=B.a.T(p+1,2)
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
cG(a,b,c){return this.bx(a,b,c,null,null)},
E(a){return A.y(this.w)}}
A.jo.prototype={
aK(a){return A.O(new A.jr(this,a),t._)},
aw(a){return A.O(new A.jp(this,a),t.H)},
kB(a){var s=this.a
if(s==null)return null
s=s.c
if(!(a<s.length))return A.a(s,a)
return s[a].b},
bf(a,b){return A.O(new A.jq(this,a,b),t.H)},
kA(a,b){if(this.aK(a)==null)return null
return this.aw(0)}}
A.jr.prototype={
$0(){var s=this.a,r=new A.hf(A.j([],t.lv))
r.iS(this.b,s.b)
return s.a=r},
$S:5}
A.jp.prototype={
$0(){return this.a.kB(this.b)},
$S:1}
A.jq.prototype={
$0(){return this.a.kA(this.b,this.c)},
$S:1}
A.hh.prototype={}
A.hg.prototype={
aW(a){var s
if(a.length<16)return!1
for(s=0;s<8;++s)if(a[s]!==B.hE[s])return!1
return!0},
aK(a){return A.O(new A.jt(this,a),t._)},
kG(a){var s,r,q,p,o=this
o.b=o.a=null
if(!o.aW(a))return null
s=A.jg(a,0,16)
r=s.getUint32(8,!1)
q=s.getUint32(12,!1)
A.au(r,q,o.c,!1)
o.b=a
p=new A.hh()
p.a=r
p.b=q
return o.a=p},
kF(){var s,r,q,p,o,n,m,l,k=null,j=this.a,i=this.b
if(j==null||i==null)return k
s=B.a.T(i.length-16,8)
r=j.a
s=B.a.U(s,r)
q=j.b
if(s<q)throw A.e(A.k("Truncated farbfeld image"))
p=A.Q(k,k,B.m,0,B.j,q,k,0,4,k,B.e,r,!1)
s=p.a
s.toString
o=t.Q.a(s).d
n=A.jg(i,16,k)
for(m=o.length,l=0;l<m;++l){s=n.getUint16(l*2,!1)
o.$flags&2&&A.b(o)
o[l]=s}return p},
bf(a,b){if(this.aK(a)==null)return null
return A.O(this.gkE(),t.H)}}
A.jt.prototype={
$0(){return this.a.kG(this.b)},
$S:5}
A.ju.prototype={
bJ(a){var s,r,q,p,o,n,m
A.c4(a)
if(a.gL()!==B.m||a.ga0()!==4||a.gai())a=a.hV(B.m,!0,4)
s=a.a
s.toString
r=t.Q.a(s).d
q=a.gK()*a.gI()*4
p=new Uint8Array(16+q*2)
B.d.da(p,0,new A.ai("farbfeld"))
o=A.jg(p,0,null)
s=a.gK()
o.$flags&2&&A.b(o,11)
o.setUint32(8,s,!1)
o.setUint32(12,a.gI(),!1)
for(s=r.length,n=0,m=16;n<q;++n,m+=2){if(!(n<s))return A.a(r,n)
o.setUint16(m,r[n],!1)}return p}}
A.eu.prototype={
ix(){var s,r,q,p,o,n,m,l=this
if(l.c==null)return l.d
s=l.d
r=s.a
q=new A.aY(new Uint8Array(r*4),r,4)
for(p=0;p<r;++p){o=s.aP(p)
n=s.aN(p)
m=s.aM(p)
q.bl(p,o,n,m,p===l.c?0:255)}return q}}
A.ev.prototype={
iU(a){var s,r,q,p,o,n,m=this
m.a=a.p()
m.b=a.p()
m.c=a.p()
m.d=a.p()
s=a.F()
m.e=(s&64)!==0
if((s&128)!==0){m.f=A.n6(B.a.P(1,(s&7)+1))
for(r=0;q=m.f,r<q.b;++r){p=J.d(a.a,a.d++)
o=J.d(a.a,a.d++)
n=J.d(a.a,a.d++)
q.d.b7(r,p,o,n)}}m.y=a.d-a.b}}
A.hB.prototype={}
A.c8.prototype={$iN:1}
A.jx.prototype={
aW(a){var s,r
this.r=A.w(a,!1,null,0)
this.a=new A.c8(A.j([],t.lM))
try{s=this.fH()
return s}catch(r){return!1}},
aK(a){return A.O(new A.jA(this,a),t.bT)},
kW(a){var s,r,q,p,o,n,m,l,k,j,i=this
i.r=A.w(a,!1,null,0)
i.a=new A.c8(A.j([],t.lM))
if(!i.fH())return null
p=i.a
A.au(p.a,p.b,i.b,!0)
try{while(p=i.r,o=p.d,o<p.c){n=p.a
p.d=o+1
s=J.d(n,o)
switch(s){case 44:r=i.ha()
if(r==null){p=i.a
return p}p=r
p.r=i.f
p.w=i.d
o=i.c!==0
p.x=o?i.e:-1
if(o){if(r.f==null&&i.a.e!=null){p=i.a.e
o=p.a
n=p.b
m=p.c
p=p.d
r.f=new A.eu(o,n,m,new A.aY(new Uint8Array(A.o(p.c)),p.a,p.b))}if(r.f!=null)r.f.c=i.e}B.c.C(i.a.r,r)
break
case 33:p=i.r
q=J.d(p.a,p.d++)
if(J.c7(q,255)){p=i.r
if(p.aB(J.d(p.a,p.d++))==="NETSCAPE2.0"){l=J.d(p.a,p.d++)
k=J.d(p.a,p.d++)
if(l===3&&k===1)i.w=p.p()}else i.dB()}else if(J.c7(q,249)){p=i.r
p.toString
i.lL(p)}else i.dB()
break
case 59:p=i.a
return p
default:break}}}catch(j){}return i.a},
lL(a){var s,r,q,p=this
a.F()
s=a.F()
p.f=a.p()
p.e=a.F()
a.F()
p.d=B.a.j(s,2)&7
p.c=s&1
r=a.dc(1,0)
if(J.d(r.a,r.d)===44){++a.d
q=p.ha()
if(q==null)return
q.r=p.f
q.w=p.d
r=p.c!==0
q.x=r?p.e:-1
if(r){r=q.f
if(r==null&&p.a.e!=null){r=p.a.e
r.toString
r=q.f=A.ry(r)}if(r!=null)r.c=p.e}B.c.C(p.a.r,q)}},
aw(a){return A.O(new A.jy(this,a),t.H)},
kV(a){var s,r,q,p=this,o=p.r
if(o==null||p.a==null)return null
s=p.a.r
r=s.length
if(a>=r)return null
q=s[a]
s=q.y
s===$&&A.c("_inputPosition")
o.d=s
return p.k9(q)},
bf(a,b){return A.O(new A.jz(this,a,b),t.H)},
kU(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.aK(a)==null)return f
s=g.a
r=s.r.length
if(r===1)return g.aw(0)
new A.bQ(g.b,"Animation frames").cW(0,s.a,s.b,r)
for(q=f,p=q,o=p,n=o,m=0;s=g.a.r,m<s.length;++m,p=b,o=j){b=s[m]
l=g.aw(m)
if(l==null){if(n==null)return f
break}s=g.a
r=s.a
s=s.b
k=l.a
j=A.Q(f,f,B.e,0,B.j,s,f,0,1,k==null?f:k.gO(),B.e,r,!1)
s=j.a
s=s==null?f:s.gO()
s.toString
i=g.jB(s)
s=p==null
if(s)h=f
else h=p.w===3?q:o
if(h==null){r=j.a
a=r==null?f:J.L(r.gu(r))
if(a==null){r=j.a
r=r==null?f:r.gu(r)
if(r==null)r=B.d.gu(new Uint8Array(0))
a=J.L(r)}B.d.ab(a,0,a.length,i)}else g.jK(h,j,i)
if(!s&&p.w===2)g.jC(j,p,i)
q=b.w===3?A.aw(j,!1,!1):f
s=b.a
s===$&&A.c("x")
r=b.b
r===$&&A.c("y")
g.jE(l,j,s,r)
j.y=b.r*10
if(n==null){j.r=g.w
n=j}else n.aI(j)}return n},
jB(a){var s,r,q,p,o,n=a.a
for(s=0;s<n;++s)if(a.aH(s)===0)return s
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
return this.fv(a,r.aP(p),r.aN(p),r.aM(p))},
fv(a,b,c,d){var s,r,q,p,o,n,m,l=a.a
for(s=0,r=-1,q=0;q<l;++q){if(a.aH(q)===0)continue
p=b-a.aP(q)
o=c-a.aN(q)
n=d-a.aM(q)
m=p*p+o*o+n*n
if(m===0)return q
if(r===-1||m<r){r=m
s=q}}return s},
jK(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.X(),f=b.X(),e=a.a
e=e==null?null:e.gO()
e.toString
s=b.a
s=s==null?null:s.gO()
s.toString
r=new Uint8Array(256)
q=e.a
q=q<256?q:256
for(p=s.a,o=!0,n=0;n<q;++n){m=e.aP(n)
l=e.aN(n)
k=e.aM(n)
j=e.aH(n)
if(n<p&&s.aP(n)===m&&s.aN(n)===l&&s.aM(n)===k&&s.aH(n)===j){if(!(n<256))return A.a(r,n)
r[n]=n
continue}i=j===0?c:this.fv(s,m,l,k)
if(!(n<256))return A.a(r,n)
r[n]=i
o=!1}if(o)B.d.an(f,0,f.length,g)
else for(h=f.length,e=g.length,s=f.$flags|0,n=0;n<h;++n){if(!(n<e))return A.a(g,n)
p=g[n]
if(!(p<256))return A.a(r,p)
p=r[p]
s&2&&A.b(f)
f[n]=p}},
jC(a,b,c){var s,r,q,p,o,n=a.X(),m=a.gK(),l=b.a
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
p=p<a.gI()?p:a.gI()
for(o=l;o<p;++o){l=o*m
B.d.ab(n,l+s,l+q,c)}},
ha(){var s,r=this.r
if(r.d>=r.c)return null
s=new A.hB()
s.iU(r);++this.r.d
this.dB()
return s},
k9(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
if(f.x==null){f.x=new Uint8Array(256)
f.y=new Uint8Array(4095)
f.z=new Uint8Array(4096)
f.Q=new Uint32Array(4096)}s=f.as=f.r.F()
r=B.a.W(1,s)
f.fr=r;++r
f.dy=r
f.dx=r+1;++s
f.db=s
f.cy=B.a.W(1,s)
f.ch=0
f.cx=4098
f.ax=f.ay=0
s=f.x
s.toString
s.$flags&2&&A.b(s)
s[0]=0
s=f.Q
s.toString
B.p.ab(s,0,4096,4098)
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
if(o==null)o=f.kn(a.x)
f.at=s*r
n=A.Q(e,e,B.e,0,B.j,r,e,0,1,o.ix(),B.e,s,!1)
m=new Uint8Array(s)
q=a.e
q===$&&A.c("interlaced")
if(q){q=a.b
q===$&&A.c("y")
for(r=q+r,l=0,k=0;l<4;++l)for(j=q+B.dX[l];j<r;j+=B.fp[l],++k){if(!f.fD(m))return n
p=n.a
i=p==null
h=i?e:p.a
g=j*(h==null?0:h)
p=i?e:J.L(p.gu(p))
if(p==null){p=n.a
p=p==null?e:p.gu(p)
if(p==null)p=B.d.gu(new Uint8Array(0))
p=J.L(p)}B.d.an(p,g,g+s,m)}}else for(j=0;j<r;++j){if(!f.fD(m))return n
q=n.a
p=q==null
i=p?e:q.a
g=j*(i==null?0:i)
q=p?e:J.L(q.gu(q))
if(q==null){q=n.a
q=q==null?e:q.gu(q)
if(q==null)q=B.d.gu(new Uint8Array(0))
q=J.L(q)}B.d.an(q,g,g+s,m)}return n},
kn(a){var s,r,q,p,o,n,m,l=this.as
if(l<1)s=1
else s=l>8?8:l
r=B.a.W(1,s)
q=A.n6(r)
for(l=q.d,p=r-1,o=r===1,n=0;n<r;++n){m=o?0:B.b.a5(n*255/p)
l.b7(n,m,m,m)}if(a>=0)q.c=a
return q},
jE(a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a2.a,a=b==null?null:b.gO(),a0=a.a,a1=J.bN(a0,t.y)
for(s=0;s<a0;++s)a1[s]=a.aH(s)!==0
r=a2.X()
q=a3.X()
p=a2.gK()
o=a3.gK()
n=a3.gI()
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
fH(){var s,r,q,p,o,n=this,m=n.r.aB(6)
if(m!=="GIF87a"&&m!=="GIF89a")return!1
s=n.a
s.toString
s.a=n.r.p()
s=n.a
s.toString
s.b=n.r.p()
r=n.r.F()
s=n.a
s.toString
s.c=new A.bh(new Uint8Array(A.o(A.j([n.r.F()],t.t))));++n.r.d
if((r&128)!==0){s=n.a
s.toString
s.e=A.n6(B.a.P(1,(r&7)+1))
for(q=0;q<n.a.e.b;++q){s=n.r
p=J.d(s.a,s.d++)
s=n.r
o=J.d(s.a,s.d++)
s=n.r
r=J.d(s.a,s.d++)
n.a.e.d.b7(q,p,o,r)}}n.a.toString
return!0},
fD(a){var s=this,r=s.at
r.toString
s.at=r-a.length
if(!s.km(a))return!1
if(s.at===0)s.dB()
return!0},
dB(){var s,r,q,p=this.r
if(p.d>=p.c)return!0
s=p.F()
for(;;){if(s!==0){p=this.r
p=p.d<p.c}else p=!1
if(!p)break
p=this.r
r=p.d+=s
if(r>=p.c)return!0
q=p.a
p.d=r+1
s=J.d(q,r)}return!0},
km(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="_stack",e="_suffix",d=g.ch
if(d>4095)return!1
s=a.length
r=0
if(d!==0){q=a.$flags|0
for(;;){if(!(d!==0&&r<s))break
p=r+1
o=g.y
o===$&&A.c(f)
d=g.ch=d-1
if(!(d>=0))return A.a(o,d)
o=o[d]
q&2&&A.b(a)
if(!(r<s))return A.a(a,r)
a[r]=o
r=p}}for(d=a.$flags|0;r<s;){n=g.CW=g.kl()
if(n==null)return!1
q=g.dy
if(n===q)return!1
o=g.fr
if(n===o){for(o=g.Q,m=0;m<=4095;++m){o.toString
o.$flags&2&&A.b(o)
o[m]=4098}g.dx=q+1
q=g.as+1
g.db=q
g.cy=B.a.W(1,q)
g.cx=4098}else{if(n<o){p=r+1
d&2&&A.b(a)
if(!(r>=0))return A.a(a,r)
a[r]=n
r=p}else{q=g.Q
q.toString
if(n>>>0!==n||n>=4096)return A.a(q,n)
if(q[n]===4098){l=g.dx-2
if(n===l){n=g.cx
k=g.z
k===$&&A.c(e)
j=g.y
j===$&&A.c(f)
i=g.ch++
o=g.ec(q,n,o)
j.$flags&2&&A.b(j)
if(!(i>=0&&i<4095))return A.a(j,i)
j[i]=o
k.$flags&2&&A.b(k)
if(!(l>=0&&l<4096))return A.a(k,l)
k[l]=o}else return!1}m=0
for(;;){h=m+1
if(!(m<=4095&&n>g.fr&&n<=4095))break
q=g.y
q===$&&A.c(f)
o=g.ch++
l=g.z
l===$&&A.c(e)
if(!(n>=0&&n<4096))return A.a(l,n)
l=l[n]
q.$flags&2&&A.b(q)
if(!(o>=0&&o<4095))return A.a(q,o)
q[o]=l
n=g.Q[n]
m=h}if(h>=4095||n>4095)return!1
q=g.y
q===$&&A.c(f)
o=g.ch
l=g.ch=o+1
q.$flags&2&&A.b(q)
if(!(o>=0&&o<4095))return A.a(q,o)
q[o]=n
o=l
for(;;){if(!(o!==0&&r<s))break
p=r+1
o=g.ch=o-1
if(!(o>=0&&o<4095))return A.a(q,o)
l=q[o]
d&2&&A.b(a)
if(!(r>=0&&r<s))return A.a(a,r)
a[r]=l
r=p}}q=g.cx
if(q!==4098){o=g.Q
o.toString
l=g.dx-2
if(!(l>=0&&l<4096))return A.a(o,l)
l=o[l]===4098
o=l}else o=!1
if(o){o=g.Q
o.toString
l=g.dx-2
o.$flags&2&&A.b(o)
if(!(l>=0&&l<4096))return A.a(o,l)
o[l]=q
k=g.CW
j=g.z
i=g.fr
if(k===l){j===$&&A.c(e)
q=g.ec(o,q,i)
j.$flags&2&&A.b(j)
j[l]=q}else{j===$&&A.c(e)
k.toString
q=g.ec(o,k,i)
j.$flags&2&&A.b(j)
j[l]=q}}q=g.CW
q.toString
g.cx=q}}return!0},
kl(){var s,r,q,p,o=this
if(o.db>12)return null
while(s=o.ay,r=o.db,s<r){s=o.jp()
s.toString
r=o.ax
q=o.ay
o.ax=(r|B.a.W(s,q))>>>0
o.ay=q+8}q=o.ax
if(!(r>=0&&r<13))return A.a(B.bH,r)
p=B.bH[r]
o.ax=B.a.av(q,r)
o.ay=s-r
s=o.dx
if(s<4097){++s
o.dx=s
s=s>o.cy&&r<12}else s=!1
if(s){o.cy=o.cy<<1>>>0
o.db=r+1}return q&p},
ec(a,b,c){var s,r,q=0
for(;;){if(b>c){s=q+1
r=q<=4095
q=s}else r=!1
if(!r)break
if(b>4095)return 4098
a.toString
if(!(b>=0))return A.a(a,b)
b=a[b]}return b},
jp(){var s,r,q=this,p=q.x,o=p[0],n=p.$flags|0
if(o===0){o=q.r.F()
n&2&&A.b(p)
p[0]=o
p=q.x
o=p[0]
if(o===0)return null
B.d.an(p,1,1+o,q.r.ae(o).X())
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
$0(){return this.a.kW(this.b)},
$S:25}
A.jy.prototype={
$0(){return this.a.kV(this.b)},
$S:1}
A.jz.prototype={
$0(){return this.a.kU(this.b,this.c)},
$S:1}
A.jB.prototype={
gh5(){return B.dp},
hz(a,b){var s,r,q,p=this
if(!a.gai())s=a.gL()!==B.e||a.ga0()<3
else s=!1
if(s)a=a.hV(B.e,!0,Math.max(a.ga0(),3))
if(p.id==null){p.id=A.a_(!1,8192)
if(!a.gai()){s=A.nk(a,256,10)
p.as=s
p.z=A.q8(a,B.aN,s,p.gh5(),1)}else p.z=a
p.Q=b
p.at=a.gK()
p.ax=a.gI()
return}if(p.ay===0){s=p.at
s===$&&A.c("_width")
r=p.ax
r===$&&A.c("_height")
p.hu(s,r)
p.ho()}s=p.z
s.toString
p.ht(s)
s=p.z
s.toString
r=p.at
r===$&&A.c("_width")
q=p.ax
q===$&&A.c("_height")
p.f_(s,r,q);++p.ay
if(!a.gai()){s=A.nk(a,256,10)
p.as=s
p.z=A.q8(a,B.aN,s,p.gh5(),1)}else p.z=a
p.Q=b},
aI(a){return this.hz(a,null)},
dE(){var s,r,q,p,o=this
if(o.id==null)return null
if(o.ay===0){s=o.at
s===$&&A.c("_width")
r=o.ax
r===$&&A.c("_height")
o.hu(s,r)
o.ho()}s=o.z
s.toString
o.ht(s)
s=o.z
s.toString
r=o.at
r===$&&A.c("_width")
q=o.ax
q===$&&A.c("_height")
o.f_(s,r,q)
o.id.n(59)
o.as=o.z=null
o.ay=0
q=o.id
p=J.C(B.d.gu(q.c),0,q.a)
o.id=null
return p},
bJ(a){var s,r,q,p,o=this
A.c4(a)
s=a.ga8().length
if(s<=1){o.aI(a)
s=o.dE()
s.toString
return s}o.b=a.r
for(s=a.ga8(),r=s.length,q=0;q<s.length;s.length===r||(0,A.K)(s),++q){p=s[q]
o.hz(p,B.a.T(p.y,10))}s=o.dE()
s.toString
return s},
f_(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(!a.gai())throw A.e(A.k("GIF can only encode palette images."))
s=a.a
r=s==null?null:s.gO()
q=r.a
p=this.id
p.n(44)
p.a6(0)
p.a6(0)
p.a6(b)
p.a6(c)
o=J.C(r.gu(r),0,null)
p.n(135)
n=r.b
if(n===3)p.a4(o)
else if(n===4)for(s=o.length,m=0,l=0;m<q;++m,l+=4){if(!(l<s))return A.a(o,l)
p.n(o[l])
k=l+1
if(!(k<s))return A.a(o,k)
p.n(o[k])
k=l+2
if(!(k<s))return A.a(o,k)
p.n(o[k])}else if(n===1||n===2)for(s=o.length,m=0,l=0;m<q;++m,l+=n){if(!(l>=0&&l<s))return A.a(o,l)
j=o[l]
p.n(j)
p.n(j)
p.n(j)}for(m=q;m<256;++m){p.n(0)
p.n(0)
p.n(0)}this.kw(a,b,c)},
kw(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d={}
e.go=e.CW=e.ch=0
e.fy=new Uint8Array(256)
e.id.n(8)
s=new Int32Array(5003)
r=new Int32Array(5003)
q=a.a
p=q.gJ(q)
p.H()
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
e.cO(e.dy)
for(j=!0;j;){i=o.$0()
for(j=!1;i!==-1;){h=(i<<12>>>0)+n
k=(B.a.W(i,m)^n)>>>0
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
if(j)break}e.cO(n)
q=e.fr
if(q<4096){e.fr=q+1
r[k]=q
s[k]=h}else{for(k=0;k<5003;++k)s[k]=-1
q=e.dy
e.fr=q+2
e.fx=!0
e.cO(q)}f=o.$0()
n=i
i=f}}e.cO(n)
e.cO(e.db)
e.id.n(0)},
cO(a){var s,r=this,q=r.ch,p=r.CW
if(!(p>=0&&p<17))return A.a(B.c6,p)
q&=B.c6[p]
r.ch=q
if(p>0){q=(q|B.a.P(a,p))>>>0
r.ch=q}else{r.ch=a
q=a}p+=r.cx
r.CW=p
while(p>=8){r.f1(q&255)
q=B.a.j(r.ch,8)
r.ch=q
p=r.CW-=8}if(r.fr>r.dx||r.fx)if(r.fx){s=r.cy
r.cx=s
r.dx=B.a.P(1,s)-1
r.fx=!1}else{s=++r.cx
if(s===12)r.dx=4096
else r.dx=B.a.P(1,s)-1}if(a===r.db){while(p>0){r.f1(q&255)
q=B.a.j(r.ch,8)
r.ch=q
p=r.CW-=8}r.hp()}},
hp(){var s,r=this,q=r.go
if(q>0){r.id.n(q)
q=r.id
q.toString
s=r.fy
s===$&&A.c("_block")
q.is(s,r.go)
r.go=0}},
f1(a){var s,r,q=this,p=q.fy
p===$&&A.c("_block")
s=q.go
r=s+1
q.go=r
p.$flags&2&&A.b(p)
if(!(s<256))return A.a(p,s)
p[s]=a
if(r>=254)q.hp()},
ho(){var s,r=this
r.id.n(33)
r.id.n(255)
r.id.n(11)
r.id.a4(new A.ai("NETSCAPE2.0"))
s=r.id
s.toString
s.a4(A.j([3,1],t.t))
r.id.a6(r.b)
r.id.n(0)},
ht(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
h.id.n(33)
h.id.n(249)
h.id.n(4)
s=a.a
r=s==null?null:s.gO()
q=r.b
p=q-1
o=0
n=0
if(q===4||q===2){m=J.C(r.gu(r),0,null)
l=r.a
for(s=m.length,k=p,j=o;j<l;++j,k+=q){if(!(k>=0&&k<s))return A.a(m,k)
if(m[k]===0){o=j
n=1
break}}}h.id.n(n|8)
s=h.id
s.toString
i=h.Q
s.a6(i==null?80:i)
h.id.n(o)
h.id.n(0)},
hu(a,b){var s=this
s.id.a4(new A.ai("GIF89a"))
s.id.a6(a)
s.id.a6(b)
s.id.n(0)
s.id.n(0)
s.id.n(0)}}
A.jC.prototype={
$0(){var s,r,q=this.a
if(q.a)return-1
s=this.b
r=A.m(s.gS().gY())
if(!s.H())q.a=!0
return r},
$S:12}
A.dt.prototype={
aa(){return"IcoType."+this.b}}
A.ho.prototype={$iN:1}
A.hp.prototype={}
A.hn.prototype={
gI(){return B.a.T(A.b3.prototype.gI.call(this),2)},
gd1(){return!(this.d===40&&this.f===32)&&A.b3.prototype.gd1.call(this)}}
A.jE.prototype={
aW(a){var s,r=this,q=A.w(a,!1,null,0)
r.a=q
try{r.b=A.oM(q)}catch(s){r.b=null}return r.b!=null},
aK(a){return A.O(new A.jH(this,a),t._)},
bf(a,b){return A.O(new A.jG(this,a,b),t.H)},
kY(a,b){var s,r,q,p,o,n,m=this,l=null
if(m.aK(a)==null)return l
s=m.b.e.length
if(s===1)return m.aw(0)
r=new A.bQ(m.c,"Animation frames")
for(q=l,p=0;p<m.b.e.length;++p){b=m.aw(p)
if(b==null)continue
s=b.a
o=s==null
n=o?l:s.a
if(n==null)n=0
s=o?l:s.b
r.eq(0,n,s==null?0:s)
if(q==null){b.w=B.j
q=b}else q.aI(b)}return q},
aw(a){return A.O(new A.jF(this,a),t.H)},
kZ(b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=a9.a
if(b1!=null){s=a9.b
s=s==null||b2>=s.d}else s=!0
if(s)return b0
s=a9.b.e
if(!(b2<s.length))return A.a(s,b2)
r=s[b2]
s=b1.a
b1=b1.b+r.e
q=r.d
p=J.n0(s,b1,b1+q)
b1=a9.c
o=A.p8(b1)
t.D.a(p)
if(o.aW(p))return o.bf(p,0)
n=A.a_(!1,14)
n.a6(19778)
n.M(q)
n.M(0)
n.M(0)
s=A.w(p,!1,b0,0)
q=A.ox(A.w(J.C(B.d.gu(n.c),0,n.a),!1,b0,0))
m=s.d
l=s.l()
k=s.l()
j=$.V()
j.$flags&2&&A.b(j)
j[0]=k
k=$.ae()
if(0>=k.length)return A.a(k,0)
i=k[0]
j[0]=s.l()
k=k[0]
h=s.p()
g=s.p()
f=s.l()
if(f>=14)A.R(A.k("Unsupported BMP compression type: "+f))
if(!(f<14))return A.a(B.aA,f)
f=B.aA[f]
s.l()
j[0]=s.l()
j[0]=s.l()
j=s.l()
s.l()
e=new A.hn(q,i,k,l,h,g,f,j,m)
e.eU(s,q)
if(l!==40&&h!==1)return b0
d=j===0&&g<=8?40+4*B.a.P(1,g):40+4*j
q.b=d
n.a-=4
n.M(d)
c=A.w(p,!1,b0,0)
b=new A.jl(!0,b1)
b.a=c
b.b=e
a=b.aw(0)
if(g>=32)return a
a0=32-B.a.a7(i,32)
a1=B.a.T(a0===32?i:i+a0,8)
for(b1=k<0,s=k===0,k=1/k<0,a2=0;a2<B.a.T(A.b3.prototype.gI.call(e),2);++a2){if(!(s?k:b1))a3=a2
else{q=a.a
q=q==null?b0:q.b
a3=(q==null?0:q)-1-a2}a4=c.aC(a1)
c.d=c.d+(a4.c-a4.d)
q=a.a
a5=q==null?b0:q.R(0,a3,b0)
if(a5==null)a5=new A.F()
for(a6=0;a6<i;){a7=J.d(a4.a,a4.d++)
a8=7
for(;;){if(!(a8>-1&&a6<i))break
if((a7&B.a.W(1,a8))>>>0!==0)a5.sA(0)
a5.H();++a6;--a8}}}return a}}
A.jH.prototype={
$0(){var s=this.a,r=A.w(this.b,!1,null,0)
s.a=r
return s.b=A.oM(r)},
$S:5}
A.jG.prototype={
$0(){return this.a.kY(this.b,this.c)},
$S:1}
A.jF.prototype={
$0(){return this.a.kZ(this.b)},
$S:1}
A.lD.prototype={
bJ(a){var s
A.c4(a)
s=a.ga8().length
if(s>1)return this.i4(a.ga8())
else return this.i4(A.j([a],t.g))},
i4(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=null
t.aL.a(a)
s=a.length
r=A.a_(!1,8192)
r.a6(0)
r.a6(this.gaG())
r.a6(s)
q=6+s*16
p=A.j([A.j([],t.t)],t.S)
for(o=a.length,n=0,m=0;m<a.length;a.length===o||(0,A.K)(a),++m){l=a[m]
k=l.a
j=k==null
i=j?g:k.a
if((i==null?0:i)<=256){i=j?g:k.b
i=(i==null?0:i)>256}else i=!0
if(i)throw A.e(A.k("ICO and CUR support only sizes until 256"))
k=j?g:k.a
r.n(k==null?0:k)
k=l.a
k=k==null?g:k.b
r.n(k==null?0:k)
r.n(0)
r.n(0)
r.a6(this.hS(n))
r.a6(this.hO(n))
h=new A.hX().i2(l,!0)
k=h.length
r.M(k)
r.M(q)
q+=k;++n
B.c.C(p,h)}for(o=p.length,m=0;m<p.length;p.length===o||(0,A.K)(p),++m)r.a4(p[m])
return J.C(B.d.gu(r.c),0,r.a)}}
A.jI.prototype={
hS(a){return 0},
hO(a){return 32},
gaG(){return 1}}
A.h4.prototype={}
A.c9.prototype={}
A.cJ.prototype={}
A.ds.prototype={}
A.jZ.prototype={
bv(a){var s,r,q,p,o
if(a.c-a.d<14)return
for(s=0;s<12;++s){r=B.ci[s]
if(J.d(a.a,a.d++)!==r)return}q=a.X()
p=q.length
if(p>=4&&q[0]===0&&A.jg(q,0,null).getUint32(0,!1)===p)this.eX(1,1,q)
else{if(0>=p)return A.a(q,0)
o=q[0]
if(1>=p)return A.a(q,1)
this.eX(o,q[1],A.im(q,2,null))}},
gnn(){var s,r,q,p,o=this
if(o.c){s=o.a.a
s=s===0||s!==o.b}else s=!0
if(s)return null
r=new A.iz(A.j([],t.h))
for(s=o.a,q=1;q<=o.b;++q){p=s.k(0,q)
p.toString
r.C(0,p)}return r.ik()},
eX(a,b,c){var s=this,r=s.b
if(r===0)r=s.b=b
if(a===0||a>b||b!==r||s.a.ad(a)){s.c=!1
return}s.a.i(0,a,c)}}
A.k_.prototype={
j5(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="ifd0",f="_start",e="_xStep",d="_yStep",c=i.a,b=c.as
if(b.k(0,g).a.ad(274)){s=b.k(0,g).gbO()
s.toString
r=s}else r=0
q=r>=5&&r<=8
p=q?i.c:i.b
o=q?i.b:i.c
n=c.ghR()
if(n==null)throw A.e(A.k("Unsupported color mode"))
i.x!==$&&A.z("_colorMode")
i.x=n
s=c.c&&c.b!==8
i.y!==$&&A.z("_fancyUpsampling")
i.y=s
m=n===B.aQ||n===B.bt?4:3
s=A.Q(h,h,B.e,0,B.j,o,h,0,m,h,B.e,p,!1)
s.e=A.dr(b)
s.gaZ().k(0,g).sbO(h)
s.c=c.Q
i.d!==$&&A.z("image")
i.d=s
c=s.a
c=J.L(c.gu(c))
i.e!==$&&A.z("_data")
i.e=c
l=s.a.gaq()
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
f8(c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=this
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
a3=a2?Math.min(a0.length,B.b.bd(m)):0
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
a1[a4]=b0+b2+2>>>2}}else for(a=a0.length,a2=a1.$flags|0,a8=0;a8<q;++a8){a4=B.a.av(a8,e)
if(!(a4<a))return A.a(a0,a4)
a4=a0[a4]
a2&2&&A.b(a1)
if(!(a8<a1.length))return A.a(a1,a8)
a1[a8]=a4}else if(a6){b3=B.b.bd(l)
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
a1[b1]=b0*3+b2+7>>>4}}}else for(a=a0.length,a2=a1.$flags|0,a8=0;a8<q;++a8){a4=B.a.av(a8,e)
if(!(a4<a))return A.a(a0,a4)
a4=a0[a4]
a2&2&&A.b(a1)
if(!(a8<a1.length))return A.a(a1,a8)
a1[a8]=a4}B.c.i(r,g,a1)}return!0},
js(a){return this.f8(a,null)},
m6(a){var s,r,q,p,o,n,m=this.a.CW
for(s=this.at,r=0;r<m.length;++r){q=m[r]
p=q.e
o=B.a.j(a,q.r)
if(!(o<p.length))return A.a(p,o)
n=p[o]
B.c.i(s,r,n==null?null:new Uint8Array(A.o(n)))}this.ax=a},
hq(b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2="_data",b3="_xStep",b4=b1.f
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
b=$.or()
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
c=B.b.a5((255-a4)*a6/255)
d.$flags&2&&A.b(d)
a1=d.length
if(!(n>=0&&n<a1))return A.a(d,n)
d[n]=c
c=n+1
a3=B.b.a5((255-a5)*a6/255)
if(!(c<a1))return A.a(d,c)
d[c]=a3
a3=n+2
c=B.b.a5((255-b5)*a6/255)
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
b=$.or()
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
it(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.ax
if(j>=0){k.ax=-1
s=k.at
if(k.f8(j,s))k.hq(j)
B.c.ab(s,0,s.length,null)}for(r=a;r<b;++r){if(!k.js(r)){k.m6(r)
break}k.hq(r)}j=k.y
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
A.bA.prototype={
aa(){return"JpegColorMode."+this.b}}
A.cd.prototype={}
A.hJ.prototype={
nD(a){var s,r,q,p,o,n=this,m=A.w(t.L.a(a),!0,null,0)
n.e=m
s=m.dc(2,0)
if(J.d(s.a,s.d)!==255||J.d(s.a,s.d+1)!==216)return!1
if(n.cf()!==216)return!1
r=n.cf()
q=!1
p=!1
for(;;){if(r!==217){m=n.e
m=m.d<m.c}else m=!1
if(!m)break
o=n.e.p()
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
m.lD()
if(m.ax.length!==1)throw A.e(A.k("Only single frame JPEGs supported"))
s=m.x
s.toString
if(m.dy!=null)return
if(!m.cx){m.cx=!0
s.nm(m.b===8)}for(r=s.z,q=s.y,p=m.CW,o=0;o<r.length;++o){n=q.k(0,r[o])
B.c.C(p,A.oF(n.a,s.f,n.b,s.r,m.jr(s,n)))}},
gdP(){var s,r=this.x.d
r.toString
s=this.b
return B.a.U(r+s-1,s)},
ghR(){var s=this,r=s.x
r=r==null?null:r.z
return A.wA(r,s.w,s.d,s.r)},
lD(){var s,r,q,p,o,n,m,l=this
l.cy=0
if(l.cf()!==216)throw A.e(A.k("Start Of Image marker not found."))
s=l.cf()
for(;;){if(s!==217){r=l.e
r===$&&A.c("input")
r=r.d<r.c}else r=!1
if(!r)break
A:{if(s>=208&&s<=215||s===1){s=l.cf()
break A}r=l.e
r===$&&A.c("input")
q=r.p()
if(q<2)A.R(A.k("Invalid Block"))
r=l.e
p=r.aC(q-2)
o=r.d=r.d+(p.c-p.d)
switch(s){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:l.lE(s,p)
break
case 219:l.lH(p)
break
case 192:case 193:case 194:l.lJ(s,p)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw A.e(A.k("Unhandled frame type "+B.a.dK(s,16)))
case 196:l.lG(p)
break
case 221:l.y=p.p()
break
case 218:l.lX(p)
break
case 255:if(J.d(r.a,o)!==255)--l.e.d
break
default:n=!1
if(J.d(r.a,o+-3)===255){r=l.e
if(J.d(r.a,r.d+-2)>=192){r=l.e
r=J.d(r.a,r.d+-2)<=254}else r=n}else r=n
if(r){l.e.d-=3
break}if(s!==0)throw A.e(A.k("Unknown JPEG marker "+B.a.dK(s,16)))
break}s=l.cf()}}m=l.fr.gnn()
if(m!=null)l.Q=new A.bI("ICC_PROFILE",B.S,m)},
cf(){var s,r=this,q=r.e
q===$&&A.c("input")
if(q.d>=q.c)return 0
do{do{s=r.e.F()
if(s!==255){q=r.e
q=q.d<q.c}else q=!1}while(q)
q=r.e
if(q.d>=q.c)return s
do{s=r.e.F()
if(s===255){q=r.e
q=q.d<q.c}else q=!1}while(q)
if(s===0){q=r.e
q=q.d<q.c}else q=!1}while(q)
return s},
lI(a){if(a.l()!==1165519206)return
if(a.p()!==0)return
this.as.bv(a)},
lE(a,b){var s,r,q,p,o,n=this,m=b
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
m.dc(14+3*r*q,14)}}else if(a===225)n.lI(m)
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
n.w=p}}else if(a===254)try{m.ns()}catch(o){}},
lH(a){var s,r,q,p,o,n,m,l,k
for(s=a.c,r=this.at;q=a.d,p=q<s,p;){p=a.a
a.d=q+1
o=J.d(p,q)
n=B.a.j(o,4)
o&=15
if(o>=4)throw A.e(A.k("Invalid number of quantization tables"))
if(r[o]==null)B.c.i(r,o,new Int16Array(64))
m=r[o]
for(q=n!==0,l=0;l<64;++l){k=q?a.p():J.d(a.a,a.d++)
m.toString
p=$.j1()
if(!(l<p.length))return A.a(p,l)
p=p[l]
m.$flags&2&&A.b(m)
if(!(p<64))return A.a(m,p)
m[p]=k}}if(p)throw A.e(A.k("Bad length for DQT block"))},
lJ(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
if(i.x!=null)throw A.e(A.k("Duplicate JPG frame data found."))
s=A.E(t.p,t.fg)
r=A.j([],t.t)
q=new A.hK(s,r)
q.b=a===194
q.c=b.F()
q.d=b.p()
q.e=b.p()
p=b.F()
for(o=i.at,n=0;n<p;++n){m=J.d(b.a,b.d++)
l=J.d(b.a,b.d++)
k=B.a.j(l,4)
j=J.d(b.a,b.d++)
B.c.C(r,m)
s.i(0,m,new A.cd(k&15,l&15,o,j))}i.mo(q)
i.x=q
B.c.C(i.ax,q)},
mo(a){var s,r,q,p=a.e
p.toString
s=a.d
s.toString
if(p===0||s===0)throw A.e(A.k("Invalid JPEG dimensions "+p+"x"+s))
r=this.a
if(r>0&&p*s>r)throw A.e(A.k("JPEG dimensions "+p+"x"+s+" exceed the maximum of "+r+" pixels"))
p=a.y
s=p.a
if(s===0||s>4)throw A.e(A.k("Unsupported number of JPEG components: "+s))
for(p=new A.aq(p,p.r,p.e,A.n(p).m("aq<2>"));p.H();){s=p.d
r=s.a
q=!0
if(r>=1)if(r<=4){s=s.b
s=s<1||s>4}else s=q
else s=q
if(s)throw A.e(A.k("Invalid JPEG sampling factor"))}},
lG(a){var s,r,q,p,o,n,m,l,k,j,i,h
for(s=a.c,r=this.ch,q=this.ay;p=a.d,p<s;){o=a.a
a.d=p+1
n=J.d(o,p)
m=new Uint8Array(16)
for(l=0,k=0;k<16;++k){p=J.d(a.a,a.d++)
if(!(k<16))return A.a(m,k)
m[k]=p
l+=m[k]}j=a.aC(l)
a.d=a.d+(j.c-j.d)
i=j.X()
if((n&16)!==0){n-=16
h=q}else h=r
if(h.length<=n)B.c.st(h,n+1)
B.c.i(h,n,this.jt(m,i))}},
lX(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
if(++a0.cy>100)throw A.e(A.k("Too many JPEG scans"))
s=a1.F()
if(s<1||s>4)throw A.e(A.k("Invalid SOS block"))
r=a0.x
r.toString
if(a0.ghR()==null)throw A.e(A.k("Unsupported color mode ("+r.y.a+" components)"))
q=A.j([],t.ns)
for(p=a0.ay,o=a0.ch,n=r.y,m=t.hQ,l=0;l<s;++l){k=J.d(a1.a,a1.d++)
j=J.d(a1.a,a1.d++)
if(!n.ad(k))throw A.e(A.k("Invalid Component in SOS block"))
i=n.k(0,k)
i.toString
h=B.a.j(j,4)&15
g=j&15
f=o.length
if(h<f){if(!(h<f))return A.a(o,h)
f=o[h]
f.toString
i.Q=m.a(f)
i.at=A.qf(f)}f=p.length
if(g<f){if(!(g<f))return A.a(p,g)
f=p[g]
f.toString
i.as=m.a(f)
i.ax=A.qf(f)}B.c.C(q,i)}e=a1.F()
d=a1.F()
c=a1.F()
p=B.a.j(c,4)
o=r.b
o.toString
if(o&&a0.b===8&&e>0)return
if(a0.dy!=null)throw A.e(B.de)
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
b=o}}r.ic(b,a0.b===8)
if(b)a0.me(r)}o=a0.e
o===$&&A.c("input")
n=a0.y
a=new A.hL(o,r,q,n,e,d,p&15,c&15,new Int16Array(64))
p=r.w
p===$&&A.c("mcusPerLine")
a.f=p
a.r=r.b
if(b)a.snj(a0.gjV())
a.bW()},
jt(a,b){var s,r,q,p,o,n,m,l,k=A.j([],t.kv),j=16
for(;;){if(!(j>0&&a[j-1]===0))break;--j}s=t.er
B.c.C(k,new A.e0(A.H(2,null,!1,s)))
if(0>=k.length)return A.a(k,0)
r=k[0]
for(q=b.length,p=0,o=0;o<j;){for(n=0;n<a[o];++n){if(0>=k.length)return A.a(k,-1)
r=k.pop()
m=r.b
if(!(p>=0&&p<q))return A.a(b,p)
B.c.i(r.a,m,new A.ds(b[p]))
while(m=r.b,m>0){if(0>=k.length)return A.a(k,-1)
r=k.pop()}r.b=m+1
B.c.C(k,r)
for(;k.length<=o;r=l){m=A.H(2,null,!1,s)
l=new A.e0(m)
B.c.C(k,l)
B.c.i(r.a,r.b,new A.cJ(m))}++p}++o
if(o<j){m=A.H(2,null,!1,s)
l=new A.e0(m)
B.c.C(k,l)
B.c.i(r.a,r.b,new A.cJ(m))
r=l}}if(0>=k.length)return A.a(k,0)
return k[0].a},
jr(a,b){var s,r,q,p,o,n,m,l,k=b.e
k===$&&A.c("blocksPerLine")
s=b.f
s===$&&A.c("blocksPerColumn")
r=B.a.U(8,this.b)
q=k*r
p=new Int32Array(64)
o=new Uint8Array(64)
n=A.H(s*r,null,!1,t.k)
for(m=0;m<s;++m){for(k=m*r,l=0;l<r;++l)B.c.i(n,k+l,new Uint8Array(q))
this.f7(b,m,n,k,o,p)}b.x=new Int16Array(0)
return n},
f7(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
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
f=128+B.b.b5((B.b.b5((5793*B.b.b5((5793*(g*o[0])+512)/1024)+8192)/16384)+8)/16)
if(f<0)e=0
else e=f>255?255:f
j.$flags&2&&A.b(j)
if(!(k<j.length))return A.a(j,k)
j[k]=e
break A}A.wR(o,r,h,a2,a3)
d=k*s
if(p)for(j=d+8,c=0;c<8;++c){e=a1+c
if(!(e<m))return A.a(a0,e)
e=a0[e]
if(e!=null)B.d.ar(e,d,j,a2,c<<3>>>0)}else A.rJ(a2,s,a0,a1,d)}++k}},
hX(a){var s,r,q,p=this
t.L.a(a)
p.db=!0
try{p.bv(a)}catch(s){if(A.aR(s) instanceof A.iI)return p.fl(a)
else throw s}r=p.dy
if(r==null)return A.qc(p)
if(p.dx)return p.fl(a)
q=r.d
q===$&&A.c("image")
q.c=p.Q
return q},
fl(a){var s,r=this
t.L.a(a)
s=A.jV()
s.a=r.a
s.b=r.b
s.c=r.c
s.d=r.d
s.bv(a)
return A.qc(s)},
me(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=B.a.U(8,c.b),a=c.fx
B.c.cj(a)
for(s=a0.z,r=s.length,q=t.h,p=a0.y,o=c.CW,n=t.k,m=0;m<s.length;s.length===r||(0,A.K)(s),++m){l=p.k(0,s[m])
k=l.a
j=a0.f
i=l.b
h=a0.r
g=l.f
g===$&&A.c("blocksPerColumn")
B.c.C(o,A.oF(k,j,i,h,A.H(g*b,null,!1,n)))
f=i*b
e=A.j(new Array(f),q)
for(k=l.e,d=0;d<f;++d){k===$&&A.c("blocksPerLine")
e[d]=new Uint8Array(k*b)}B.c.C(a,e)}c.dy=A.p2(c)},
jW(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=a5.x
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
B.c.i(j,d+b,i[a])}a5.f7(k,f,j,d,q,p)}k=k.x
k===$&&A.c("coefficients")
h=a5.id
g=k.length
if(h.length<g)h=a5.id=new Int16Array(g)
B.a9.an(k,0,g,h)}a0=a6.r*s
a1=a7*a0
a2=Math.min(a1+a0,a5.gdP())
if(a1<a2)a5.dy.it(a1,a2)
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
A.e0.prototype={}
A.iI.prototype={}
A.hK.prototype={
ic(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=i.y,r=A.n(s).m("Y<1>"),q=new A.Y(s,s.r,s.e,r);q.H();){p=s.k(0,q.d)
i.f=Math.max(i.f,p.a)
i.r=Math.max(i.r,p.b)}q=i.e
q.toString
i.w=B.b.bd(q/8/i.f)
q=i.d
q.toString
i.x=B.b.bd(q/8/i.r)
for(r=new A.Y(s,s.r,s.e,r);r.H();){q=s.k(0,r.d)
q.toString
o=i.e
o.toString
n=q.a
m=B.b.bd(B.b.bd(o/8)*n/i.f)
o=i.d
o.toString
l=q.b
k=B.b.bd(B.b.bd(o/8)*l/i.r)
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
nm(a){return this.ic(!1,a)}}
A.k0.prototype={}
A.hL.prototype={
bW(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0="blocksPerLine",a1="blocksPerColumn",a2="mcusPerLine",a3="mcusPerColumn",a4=a.y,a5=a4.length,a6=a.r
a6.toString
if(a6)if(a.Q===0)s=a.at===0?a.gk_():a.gk5()
else s=a.at===0?a.gjP():a.gjR()
else s=a.gjX()
a6=a5===1
if(a6){if(0>=a5)return A.a(a4,0)
r=a4[0]
q=r.e
q===$&&A.c(a0)
r=r.f
r===$&&A.c(a1)
p=q*r}else{r=a.f
r===$&&A.c(a2)
q=a.b.x
q===$&&A.c(a3)
p=r*q}r=a.z
if(r==null||r===0)a.z=p
for(r=a.a,q=t.E,o=0;o<p;){for(n=0;n<a5;++n){if(!(n<a4.length))return A.a(a4,n)
a4[n].ay=0}a.db=0
if(a6){if(0>=a4.length)return A.a(a4,0)
m=a4[0]
l=0
for(;;){k=a.z
k.toString
if(!(l<k))break
q.a(s)
k=m.e
k===$&&A.c(a0)
j=B.a.U(o,k)
i=B.a.a7(o,k)
k=m.z
k=k>0?B.a.a7(j,k):j
h=m.r
h===$&&A.c("blocksPerLineForMcu")
a.fn(m,s,k*h+i);++o
if(a.ay!=null&&B.a.a7(o,m.e)===0)a.eo(B.a.U(o,m.e));++l}}else{l=0
for(;;){k=a.z
k.toString
if(!(l<k))break
for(n=0;n<a5;++n){if(!(n<a4.length))return A.a(a4,n)
m=a4[n]
g=m.a
f=m.b
for(e=0;e<f;++e)for(d=0;d<g;++d)a.ka(m,s,o,e,d)}++o
if(a.ay!=null){k=a.f
k===$&&A.c(a2)
k=B.a.a7(o,k)===0}else k=!1
if(k){k=a.f
k===$&&A.c(a2)
a.eo(B.a.U(o,k))}++l}}a.cx=a.CW=0
k=a.cy=!1
if(o>=p)break
c=J.d(r.a,r.d)
b=J.d(r.a,r.d+1)
if(c===255)if(b>=208?b<=215:k)r.d+=2
else break}if(a.ay!=null){if(a6){if(0>=a4.length)return A.a(a4,0)
a4=a4[0].f
a4===$&&A.c(a1)}else{a4=a.b.x
a4===$&&A.c(a3)}a.eo(a4)}},
eo(a){var s,r
while(s=this.ch,s<a){r=this.ay
r.toString
this.ch=s+1
r.$1(s)}},
e6(){var s,r,q=this,p=q.a,o=p.c
for(;;){if(!(q.cx<=24&&!q.cy))break
s=p.d
if(s>=o){q.cy=!0
break}r=J.d(p.a,s)
if(r===255){s=p.d
if(o-s<2||J.d(p.a,s+1)!==0){q.cy=!0
break}p.d+=2}else ++p.d
q.CW=(q.CW<<8|r)>>>0
q.cx+=8}},
dv(){var s=this,r=s.cx
if(r===0){s.e6()
r=s.cx
if(r===0)return null}--r
s.cx=r
return B.a.a3(s.CW,r)&1},
cN(a,b){var s,r,q,p,o,n,m=this
t.hQ.a(a)
if(m.cx<9)m.e6()
s=m.cx
if(s>=9){r=B.a.a3(m.CW,s-9)&511
if(!(r<b.length))return A.a(b,r)
q=b[r]
if(q!==0){m.cx=s-(q>>>8)
return q&255}}for(p=a;;){o=m.dv()
if(o==null)return null
if(o>>>0!==o||o>=2)return A.a(p,o)
n=p[o]
if(n instanceof A.ds)return n.a
if(!(n instanceof A.cJ))return null
p=n.a}},
ek(a){var s=this,r=s.cx
if(r<a){s.e6()
r=s.cx
if(r<a){s.cx=0
return null}}r-=a
s.cx=r
return(B.a.a3(s.CW,r)&B.a.P(1,a)-1)>>>0},
cR(a){var s
if(a==null)return 0
if(a===1)return this.dv()===1?1:-1
s=this.ek(a)
if(s==null)return 0
if(s>=B.a.W(1,a-1))return s
return s+B.a.P(-1,a)+1},
jY(a,b,c){var s,r,q,p,o,n,m,l,k=this,j=a.Q
j===$&&A.c("huffmanTableDC")
s=a.at
s===$&&A.c("huffmanLookupDC")
r=k.cN(j,s)
q=r===0?0:k.cR(r)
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
n=k.cN(j,o)
if(n==null)break
m=n&15
l=n>>>4
if(m===0){if(l<15)break
p+=16
continue}p+=l
m=k.cR(m)
j=$.j1()
if(!(p>=0&&p<j.length))return A.a(j,p)
j=c+j[p]
b.$flags&2&&A.b(b)
if(!(j<s))return A.a(b,j)
b[j]=m;++p}},
k0(a,b,c){var s,r,q,p=a.Q
p===$&&A.c("huffmanTableDC")
s=a.at
s===$&&A.c("huffmanLookupDC")
r=this.cN(p,s)
q=r===0?0:B.a.P(this.cR(r),this.ax)
p=a.ay
p===$&&A.c("pred")
p+=q
a.ay=p
b.$flags&2&&A.b(b)
if(!(c<b.length))return A.a(b,c)
b[c]=p},
k6(a,b,c){var s,r
if(!(c<b.length))return A.a(b,c)
s=b[c]
r=this.dv()
r.toString
r=B.a.P(r,this.ax)
b.$flags&2&&A.b(b)
b[c]=(s|r)>>>0},
jQ(a,b,c){var s,r,q,p,o,n,m,l=this,k=l.db
if(k>0){l.db=k-1
return}s=l.Q
r=l.as
for(k=l.ax;s<=r;){q=a.as
q===$&&A.c("huffmanTableAC")
p=a.ax
p===$&&A.c("huffmanLookupAC")
p=l.cN(q,p)
p.toString
o=p&15
n=p>>>4
if(o===0){if(n<15){k=l.ek(n)
k.toString
l.db=k+B.a.P(1,n)-1
break}s+=16
continue}s+=n
q=$.j1()
if(!(s>=0&&s<q.length))return A.a(q,s)
q=c+q[s]
p=l.cR(o)
m=B.a.P(1,k)
b.$flags&2&&A.b(b)
if(!(q<b.length))return A.a(b,q)
b[q]=p*m;++s}},
el(a,b){var s,r=B.a.P(1,this.ax),q=this.dv()
q.toString
if(q!==0){if(!(b<a.length))return A.a(a,b)
q=(a[b]&r)>>>0===0}else q=!1
if(q){if(!(b<a.length))return A.a(a,b)
q=a[b]
s=q>=0?r:-r
a.$flags&2&&A.b(a)
a[b]=q+s}},
jS(a,b,c){var s,r,q,p,o,n,m,l,k=this,j=k.Q,i=k.as
A:for(s=b.length,r=k.ax,q=0;j<=i;){p=$.j1()
if(!(j>=0&&j<p.length))return A.a(p,j)
o=c+p[j]
p=k.dx
switch(p){case 0:p=a.as
p===$&&A.c("huffmanTableAC")
n=a.ax
n===$&&A.c("huffmanLookupAC")
m=k.cN(p,n)
if(m==null)throw A.e(A.k("Invalid progressive encoding"))
l=m&15
q=m>>>4
if(l===0)if(q<15){p=k.ek(q)
p.toString
k.db=p+B.a.P(1,q)
k.dx=4}else{k.dx=1
q=16}else{if(l!==1)throw A.e(A.k("invalid ACn encoding"))
k.dy=k.cR(l)
k.dx=q!==0?2:3}continue A
case 1:case 2:if(!(o<s))return A.a(b,o)
if(b[o]!==0)k.el(b,o)
else{--q
if(q===0)k.dx=p===2?3:0}break
case 3:if(!(o<s))return A.a(b,o)
if(b[o]!==0)k.el(b,o)
else{p=k.dy
p===$&&A.c("successiveACNextValue")
p=B.a.P(p,r)
b.$flags&2&&A.b(b)
b[o]=p
k.dx=0}break
case 4:if(!(o<s))return A.a(b,o)
if(b[o]!==0)k.el(b,o)
break}++j}if(k.dx===4)if(--k.db===0)k.dx=0},
ka(a,b,c,d,e){var s,r,q,p,o="blocksPerLineForMcu"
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
this.fn(a,b,s*p+q)},
fn(a,b,c){var s,r,q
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
snj(a){this.ay=t.bZ.a(a)}}
A.jW.prototype={
aW(a){var s,r=a.length,q=!0
if(r>=2){if(0>=r)return A.a(a,0)
if(a[0]===255){if(1>=r)return A.a(a,1)
r=a[1]!==216}else r=q}else r=q
if(r)return!1
try{r=A.jV().nD(a)
return r}catch(s){return!1}},
bf(a,b){return A.O(new A.jX(this,a,b),t.H)},
cC(a){return this.bf(a,null)}}
A.jX.prototype={
$0(){var s=this.a,r=A.jV()
r.a=s.a
r.b=1
r.c=s.c
return r.hX(this.b)},
$S:1}
A.jU.prototype={
aa(){return"JpegChroma."+this.b}}
A.jY.prototype={
iF(a){a=B.a.h(B.a.G(a,1,100))
if(this.Q===a)return
this.l2(a<50?B.b.b5(5000/a):B.a.b5(200-a*2))
this.Q=a},
bJ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
A.c4(a)
s=A.a_(!0,8192)
b.ca(s,216)
b.ca(s,224)
s.a6(16)
s.n(74)
s.n(70)
s.n(73)
s.n(70)
s.n(0)
s.n(1)
s.n(1)
s.n(0)
s.a6(1)
s.a6(1)
s.n(0)
s.n(0)
b.mx(s,a.gaZ())
r=a.c
if(r!=null)A.xF(s,r.hZ())
b.mv(s)
r=a.gK()
q=a.gI()
b.ca(s,192)
s.a6(17)
s.n(8)
s.a6(q)
s.a6(r)
s.n(3)
s.n(1)
s.n(17)
s.n(0)
s.n(2)
s.n(17)
s.n(1)
s.n(3)
s.n(17)
s.n(1)
b.mu(s)
b.ca(s,218)
s.a6(12)
s.n(3)
s.n(1)
s.n(0)
s.n(2)
s.n(17)
s.n(3)
s.n(17)
s.n(0)
s.n(63)
s.n(0)
b.at=b.as=0
p=a.gK()
o=a.gI()
n=a.f
if(n==null)n=B.df
m=new Float32Array(64)
l=new Float32Array(64)
k=new Float32Array(64)
for(r=b.c,q=b.d,j=0,i=0,h=0,g=0;g<o;g+=8)for(f=0;f<p;f+=8){b.jz(a,f,g,p,o,m,l,k,n)
e=b.e
e===$&&A.c("_ydcHuffman")
d=b.r
d===$&&A.c("_yacHuffman")
j=b.ei(s,m,r,j,e,d)
d=b.f
d===$&&A.c("_uvdcHuffman")
e=b.w
e===$&&A.c("_uvacHuffman")
i=b.ei(s,l,q,i,d,e)
h=b.ei(s,k,q,h,b.f,b.w)}c=8-b.at
b.bU(s,B.a.W(1,c)-1,c)
b.ca(s,217)
return J.C(B.d.gu(s.c),0,s.a)},
jz(a,b,c,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a.gL()===B.e&&!a.gai()&&a.ga0()>=3){s=a.a
this.jA(J.L(s.gu(s)),a.a.gaq(),a.ga0(),b,c,a0,a1,a2,a3,a4,a5)
return}for(s=this.z,r=c+1,q=null,p=0;p<64;++p){o=p>>>3
n=c+o
m=b+(p&7)
if(n>=a1)n-=r+o-a1
if(m>=a0)m-=m-a0+1
l=a.a
q=l==null?null:l.R(m,n,q)
if(q==null)q=new A.F()
l=q.gO()
l=l==null?null:l.gL()
k=(l==null?q.gL():l)!==B.e?q.aS(B.e):q
j=B.b.h(k.gq())
i=k.gt(k)<3?j:B.b.h(k.gv())
h=k.gt(k)<3?j:B.b.h(k.gB())
if(k.gt(k)===2||k.gt(k)>3){g=k.gt(k)===2?k.k(0,1)/k.gD():k.ga1()
f=1-g
j=B.a.G(B.b.a5(j*g+a5.gq()*f),0,255)
i=B.a.G(B.b.a5(i*g+a5.gv()*f),0,255)
h=B.a.G(B.b.a5(h*g+a5.gB()*f),0,255)}if(!(j>=0&&j<2048))return A.a(s,j)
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
jA(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this.z,a1=b4.gq(),a2=b4.gv(),a3=b4.gB()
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
h=B.a.G(B.b.a5(h*d+a1*c),0,255)
f=B.a.G(B.b.a5(f*d+a2*c),0,255)
e=B.a.G(B.b.a5(e*d+a3*c),0,255)}if(!(h>=0&&h<2048))return A.a(a0,h)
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
ca(a,b){a.n(255)
a.n(b&255)},
l2(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.b.b5((B.jk[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.a7[q]
r&2&&A.b(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.b.b5((B.f9[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.a7[n]
o&2&&A.b(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.a7,i)
f=B.a7[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.bG[h]
c=B.bG[g]
l&2&&A.b(o)
o[i]=1/(e*d*c*8)
f=r[f]
j&2&&A.b(k)
k[i]=1/(f*d*c*8);++i}},
dg(a,b){var s,r,q,p,o,n,m,l=t.L
l.a(a)
l.a(b)
l=new Int32Array(256)
s=new Uint8Array(256)
for(r=b.length,q=0,p=0,o=1;o<=16;++o){for(n=1;n<=a[o];++n){if(!(p>=0&&p<r))return A.a(b,p)
m=b[p]
if(!(m<256))return A.a(l,m)
l[m]=q
s[m]=o;++p;++q}q*=2}return new A.lZ(l,s)},
l3(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.b(s)
s[q]=19595*q
s[q+256]=38470*q
s[q+512]=7471*q+32768
s[q+768]=-11059*q
s[q+1024]=-21709*q
s[q+1280]=32768*q+8421375
s[q+1536]=-27439*q
s[q+1792]=-5329*q}},
kD(d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5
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
mx(a,b){var s,r
if(b.gd3(0))return
s=A.a_(!1,8192)
b.b_(s)
r=J.C(B.d.gu(s.c),0,s.a)
this.ca(a,225)
a.a6(r.length+8)
a.M(1165519206)
a.a6(0)
a.a4(r)},
mv(a){var s,r,q
this.ca(a,219)
a.a6(132)
a.n(0)
for(s=this.a,r=0;r<64;++r)a.n(s[r])
a.n(1)
for(s=this.b,q=0;q<64;++q)a.n(s[q])},
mu(a){var s,r,q,p,o,n,m,l
this.ca(a,196)
a.a6(418)
a.n(0)
for(s=0;s<16;){++s
a.n(B.cp[s])}for(r=0;r<=11;++r)a.n(B.ap[r])
a.n(16)
for(q=0;q<16;){++q
a.n(B.by[q])}for(p=0;p<=161;++p)a.n(B.bI[p])
a.n(1)
for(o=0;o<16;){++o
a.n(B.bU[o])}for(n=0;n<=11;++n)a.n(B.ap[n])
a.n(17)
for(m=0;m<16;){++m
a.n(B.bN[m])}for(l=0;l<=161;++l)a.n(B.c3[l])},
ei(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.kD(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.a7[r]
p=d[r]
s&2&&A.b(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.bU(a,a2.a[0],a2.b[0])
else{n=B.a.ger(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.bU(a,q[n],a2.b[n])
e.bU(a,A.rK(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.bU(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.a.j(j,4)
for(h=1;h<=i;++h)e.bU(a,q[240],p[240])
j&=15}g=c[k]
n=B.a.ger(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.bU(a,q[f],p[f])
e.bU(a,g>0?g:g+B.a.W(1,n)-1,n)
l=k+1}if(m!==63)e.bU(a,q[0],p[0])
return s},
bU(a,b,c){var s,r,q=this
q.as=(B.a.W(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.a.a3(q.as,s)&255
a.n(r)
if(r===255)a.n(0)}q.as=(q.as&B.a.W(1,s)-1)>>>0}}
A.lZ.prototype={
gt(a){return this.b}}
A.kn.prototype={}
A.dM.prototype={
aa(){return"PngDisposeMode."+this.b}}
A.f9.prototype={
aa(){return"PngBlendMode."+this.b}}
A.fa.prototype={}
A.hC.prototype={}
A.ch.prototype={
aa(){return"PngFilterType."+this.b}}
A.hZ.prototype={
sK(a){this.a=A.m(a)},
sI(a){this.b=A.m(a)},
sO(a){this.w=t.gy.a(a)},
snA(a){this.x=t.T.a(a)},
saZ(a){this.CW=t.kJ.a(a)},
$iN:1}
A.hD.prototype={}
A.kj.prototype={
aW(a){var s
if(a.length<8)return!1
for(s=0;s<8;++s)if(a[s]!==B.cc[s])return!1
return!0},
aK(a){return A.O(new A.km(this,a),t._)},
lq(c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=this,c2=null,c3=A.w(c4,!0,c2,0)
c1.e=c3
q=c3.ae(8)
for(p=0;p<8;++p)if(J.d(q.a,q.d+p)!==B.cc[p])return c2
for(c3=c1.a,o=c3.db,n=t.t,m=c3.dx,l=t.N,k=t.P,j=t.L,i=c1.b,h=c3.ax;;){g=c1.e
f=g.d-g.b
e=g.l()
d=c1.e.aB(4)
switch(d){case"tEXt":g=c1.e
c=g.aC(e)
g.d=g.d+(c.c-c.d)
b=c.X()
a=b.length
for(p=0;p<a;++p)if(b[p]===0){g=p+1
h.i(0,B.ba.cC(new Uint8Array(b.subarray(0,A.iR(0,p,a)))),B.ba.cC(new Uint8Array(b.subarray(g,A.iR(g,c2,a)))))
break}c1.e.d+=4
break
case"pHYs":g=c1.e
c=g.aC(e)
g.d=g.d+(c.c-c.d)
a0=A.v(c,c2,0)
a0.l()
a0.l()
J.d(a0.a,a0.d++)
c1.e.d+=4
break
case"IHDR":g=c1.e
c=g.aC(e)
g.d=g.d+(c.c-c.d)
a1=A.v(c,c2,0)
a2=a1.X()
c3.a=a1.l()
g=a1.l()
c3.b=g
A.au(c3.a,g,i,!1)
c3.c=J.d(a1.a,a1.d++)
c3.d=J.d(a1.a,a1.d++)
J.d(a1.a,a1.d++)
c3.f=J.d(a1.a,a1.d++)
c3.r=J.d(a1.a,a1.d++)
g=c3.d
if(!(g===0||g===2||g===3||g===4||g===6))return c2
if(c3.f!==0)return c2
switch(g){case 0:if(!B.c.bH(A.j([1,2,4,8,16],n),c3.c))return c2
break
case 2:if(!B.c.bH(A.j([8,16],n),c3.c))return c2
break
case 3:if(!B.c.bH(A.j([1,2,4,8],n),c3.c))return c2
break
case 4:if(!B.c.bH(A.j([8,16],n),c3.c))return c2
break
case 6:if(!B.c.bH(A.j([8,16],n),c3.c))return c2
break}if(c1.e.l()!==A.bf(j.a(a2),A.bf(new A.ai(d),0)))throw A.e(A.k("Invalid "+d+" checksum"))
break
case"PLTE":g=c1.e
c=g.aC(e)
g.d=g.d+(c.c-c.d)
c3.sO(c.X())
if(c1.e.l()!==A.bf(j.a(j.a(c3.w)),A.bf(new A.ai(d),0)))throw A.e(A.k("Invalid "+d+" checksum"))
break
case"tRNS":g=c1.e
c=g.aC(e)
g.d=g.d+(c.c-c.d)
c3.snA(c.X())
a3=c1.e.l()
g=c3.x
g.toString
if(a3!==A.bf(j.a(g),A.bf(new A.ai(d),0)))throw A.e(A.k("Invalid "+d+" checksum"))
break
case"IEND":c1.e.d+=4
break
case"eXIf":g=c1.e
c=g.aC(e)
g.d=g.d+(c.c-c.d)
s=c.X()
try{g=s
a4=J.a8(g)
a5=a4.gt(g)
a4=a4.gt(g)
a6=new A.b4(A.E(l,k))
a6.bv(new A.ac(g,0,Math.min(a5,a4),0,!1))
r=a6
if(!J.r_(r))c3.saZ(r)}catch(a7){}c1.e.d+=4
break
case"gAMA":if(e!==4)throw A.e(A.k("Invalid gAMA chunk"))
c1.e.l()
c1.e.d+=4
break
case"IDAT":B.c.C(m,f)
g=c1.e
g.d=(g.d+=e)+4
break
case"acTL":c3.cx=c1.e.l()
c1.e.l()
c1.e.d+=4
break
case"fcTL":c1.e.l()
a8=c1.e.l()
a9=c1.e.l()
b0=c1.e.l()
b1=c1.e.l()
b2=c1.e.p()
b3=c1.e.p()
g=c1.e
b4=J.d(g.a,g.d++)
g=c1.e
b5=J.d(g.a,g.d++)
g=c3.a
if(b0+a8>g||b1+a9>c3.b)throw A.e(A.k("APNG frame "+a8+"x"+a9+" at "+b0+","+b1+" is outside the "+g+"x"+c3.b+" canvas"))
if(!(b4>=0&&b4<3))return A.a(B.bx,b4)
g=B.bx[b4]
if(!(b5>=0&&b5<2))return A.a(B.bV,b5)
a4=B.bV[b5]
B.c.C(o,new A.hC(A.j([],n),a8,a9,b0,b1,b2,b3,g,a4))
c1.e.d+=4
break
case"fdAT":c1.e.l()
B.c.C(B.c.gey(o).y,f)
g=c1.e
g.d=(g.d+=e-4)+4
break
case"bKGD":g=c3.d
if(g===3){g=c1.e
b6=J.d(g.a,g.d++);--e
b7=b6*3
g=c3.w
a4=g.length
if(!(b7>=0&&b7<a4))return A.a(g,b7)
b8=g[b7]
a5=b7+1
if(!(a5<a4))return A.a(g,a5)
b9=g[a5]
a5=b7+2
if(!(a5<a4))return A.a(g,a5)
c0=g[a5]
g=c3.x
if(g!=null){g=B.d.bH(g,b6)?0:255
a4=new Uint8Array(4)
a4[0]=b8
a4[1]=b9
a4[2]=c0
a4[3]=g
c3.z=new A.cx(a4)}else{g=new Uint8Array(3)
g[0]=b8
g[1]=b9
g[2]=c0
c3.z=new A.ej(g)}}else if(g===0||g===4){c1.e.p()
e-=2}else if(g===2||g===6){g=c1.e
g.p()
g.p()
g.p()
e-=24}if(e>0)c1.e.d+=e
c1.e.d+=4
break
case"iCCP":c3.Q=c1.e.d6()
g=c1.e
J.d(g.a,g.d++)
g=c3.Q
a4=c1.e
c=a4.aC(e-(g.length+2))
a4.d=a4.d+(c.c-c.d)
c3.at=c.X()
c1.e.d+=4
break
case"cICP":g=c1.e
a4=g.d
if(e===4){a5=g.a
g.d=a4+1
J.d(a5,a4)
a4=c1.e
J.d(a4.a,a4.d++)
a4=c1.e
J.d(a4.a,a4.d++)
a4=c1.e
J.d(a4.a,a4.d++)}else g.d=a4+e
c1.e.d+=4
break
default:g=c1.e
g.d=(g.d+=e)+4
break}if(d==="IEND")break
g=c1.e
if(g.d>=g.c)return c2}return c3},
aw(a){return A.O(new A.kk(this,a),t.H)},
eY(a){if(a!=null&&this.a.CW!=null)a.e=A.dr(this.a.CW)
return a},
fU(c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=null,b9=b7.a,c0=b9.a,c1=b9.b,c2=b9.db,c3=c2.length
if(c3===0||c4===0){m=A.j([],t.h)
c2=b9.dx
l=c2.length
for(c3=t.L,k=0,j=0;j<l;++j){i=b7.e
i===$&&A.c("_input")
if(!(j<c2.length))return A.a(c2,j)
i.d=c2[j]
h=i.l()
g=b7.e.aB(4)
i=b7.e
f=i.aC(h)
i.d=i.d+(f.c-f.d)
e=f.X()
k+=e.length
B.c.C(m,e)
if(b7.e.l()!==A.bf(c3.a(e),A.bf(new A.ai(g),0)))throw A.e(A.k("Invalid "+g+" checksum"))}d=new Uint8Array(k)
for(c2=m.length,c=0,b=0;b<m.length;m.length===c2||(0,A.K)(m),++b){e=m[b]
B.d.da(d,c,e)
c+=e.length}}else{if(c4>=c3)throw A.e(A.k("Invalid Frame Number: "+c4))
if(!(c4<c3))return A.a(c2,c4)
a=c2[c4]
c0=a.b
c1=a.c
A.au(c0,c1,b7.b,!1)
m=A.j([],t.h)
for(c2=a.y,k=0,j=0;j<c2.length;++j){c3=b7.e
c3===$&&A.c("_input")
c3.d=c2[j]
h=c3.l()
c3=b7.e
c3.aB(4)
c3.d+=4
c3=b7.e
f=c3.aC(h-4)
c3.d=c3.d+(f.c-f.d)
e=f.X()
k+=e.length
B.c.C(m,e)}d=new Uint8Array(k)
for(c2=m.length,c=0,b=0;b<m.length;m.length===c2||(0,A.K)(m),++b){e=m[b]
B.d.da(d,c,e)
c+=e.length}}c2=b9.d
a0=1
if(!(c2===3))if(!(c2===0)){if(c2===4)c2=2
else c2=c2===6?4:3
a0=c2}s=B.bc.hY(A.pw(d),!0)
b7.d=b7.c=0
a1=b8
if(b9.d===3){c2=b9.w
if(c2!=null){c3=c2.length
a2=c3/3|0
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
a1.bl(j,a8,a9,c2[b0],a7)}}}if(b9.d===0&&b9.x!=null&&a1==null&&b9.c<=8){a3=b9.x
b1=a3.length
c2=b9.c
a2=B.a.W(1,c2)
c3=a2*4
i=new Uint8Array(c3)
a1=new A.aY(i,a2,4)
if(c2===1)b2=255
else if(c2===2)b2=85
else{c2=c2===4?17:1
b2=c2}for(j=0;j<a2;++j){b3=j*b2
a1.bl(j,b3,b3,b3,255)}for(j=0;j<b1;j+=2){c2=a3[j]
a8=j+1
if(!(a8<b1))return A.a(a3,a8)
b4=(c2&255)<<8|a3[a8]&255
if(b4<a2){c2=b4*4+3
if(!(c2<c3))return A.a(i,c2)
i[c2]=0}}}c2=b9.c
if(c2===1)b5=B.A
else if(c2===2)b5=B.w
else{if(c2===4)c3=B.B
else c3=c2===16?B.m:B.e
b5=c3}c3=b9.d
if(c3===0&&b9.x!=null&&c2>8)a0=4
r=A.Q(b8,b8,b5,0,B.j,c1,b8,0,c3===2&&b9.x!=null?4:a0,a1,B.e,c0,!1)
q=b9.a
p=b9.b
b9.a=c0
b9.b=c1
o=c0
n=c1
b7.f=0
try{if(b9.r!==0){c2=o
if(typeof c2!=="number")return c2.ak()
c2=B.b.j(c2+7,3)
c3=n
if(typeof c3!=="number")return c3.ak()
b7.cg(s,r,0,0,8,8,c2,B.b.j(c3+7,3))
c3=o
if(typeof c3!=="number")return c3.ak()
c3=B.b.j(c3+3,3)
c2=n
if(typeof c2!=="number")return c2.ak()
b7.cg(s,r,4,0,8,8,c3,B.b.j(c2+7,3))
c2=o
if(typeof c2!=="number")return c2.ak()
c2=B.b.j(c2+3,2)
c3=n
if(typeof c3!=="number")return c3.ak()
b7.cg(s,r,0,4,4,8,c2,B.b.j(c3+3,3))
c3=o
if(typeof c3!=="number")return c3.ak()
c3=B.b.j(c3+1,2)
c2=n
if(typeof c2!=="number")return c2.ak()
b7.cg(s,r,2,0,4,4,c3,B.b.j(c2+3,2))
c2=o
if(typeof c2!=="number")return c2.ak()
c2=B.b.j(c2+1,1)
c3=n
if(typeof c3!=="number")return c3.ak()
b7.cg(s,r,0,2,2,4,c2,B.b.j(c3+1,2))
c3=o
if(typeof c3!=="number")return c3.aR()
c3=B.b.j(c3,1)
c2=n
if(typeof c2!=="number")return c2.ak()
b7.cg(s,r,1,0,2,2,c3,B.b.j(c2+1,1))
c2=n
if(typeof c2!=="number")return c2.aR()
b7.cg(s,r,0,1,1,2,o,B.b.j(c2,1))}else b7.lv(s,r)
s.ae(1).X()}catch(b6){c2=A.aR(b6)
if(c2 instanceof A.eg)return b8
else if(c2 instanceof A.bw)return b8
else if(c2 instanceof A.iG)return b8
else throw b6}finally{s.hP()
b9.sK(q)
b9.sI(p)}c2=b9.at
if(c2!=null)r.c=new A.bI(b9.Q,B.aO,c2)
b9=b9.ax
if(b9.a!==0)r.mB(b9)
return r},
bf(a,b){return A.O(new A.kl(this,t.D.a(a),b),t.H)},
lp(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=null
if(a.aK(a1)==null)return a0
s=a.a
r=s.db
q=r.length
if(q===0||a2!=null)return a.aw(a2==null?0:a2)
p=Math.min(s.cx,q)
new A.bQ(a.b,"Animation frames").cW(0,s.a,s.b,p)
for(q=t.g,o=a0,n=o,m=0;m<p;++m){if(!(m<r.length))return A.a(r,m)
a2=r[m]
l=a.fU(m)
if(l==null)continue
if(n==null||o==null){n=l.hU(l.ga0())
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
i=i===(h==null?0:h)&&a2.d===0&&a2.e===0&&a2.x===B.cu}else i=!1
if(i){k=a2.f
l.y=B.b.h((k===0||a2.r===0?0:k/a2.r)*1000)
n.aI(l)
o=l
continue}c=n.x
if(c===$)c=n.x=A.j([],q)
if(!(k<c.length))return A.a(c,k)
o=A.aw(c[k],!1,!1)
b=j.w
if(b===B.cw){k=j.d
i=j.e
h=s.z
if(h==null){h=new Uint8Array(4)
g=new A.cx(h)
h[0]=0
h[1]=0
h[2]=0
h[3]=0
h=g}A.qa(o,!1,h,k,k+j.b-1,i,i+j.c-1)}else if(b===B.cx&&m>1){k=m-2
c=n.x
if(c===$)c=n.x=A.j([],q)
if(!(k>=0&&k<c.length))return A.a(c,k)
i=j.d
h=j.e
g=j.b
f=j.c
o=A.nY(o,c[k],B.aI,f,g,i,h,f,g,i,h)}k=a2.f
o.y=B.b.h((k===0||a2.r===0?0:k/a2.r)*1000)
k=a2.x===B.cv?B.aI:B.ac
o=A.nY(o,l,k,a0,a0,a2.d,a2.e,a0,a0,a0,a0)
n.aI(o)}return a.eY(n)},
geg(){var s=this.a.d
if(s===4)s=2
else if(s===2)s=3
else s=s===6?4:1
return s},
cg(a,b,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
if(a4===0||a5===0)return
s=c.geg()
r=c.a.c
q=s*r
p=B.a.j(q+7,3)
o=B.a.T(q*a4+7,8)
n=r===8||r===16
m=A.j([0,0,0,0],t.t)
for(l=a1,k=null,j=null,i=0;i<a5;++i,l+=a3,++c.f,j=g){s=a.F()
h=s<5?B.c9[s]:A.R(B.ae)
g=a.ae(o).X()
s=g.length
if(s!==o)throw A.e(B.ae)
c.hj(h,p,g,j)
if(n){c.hw(g,b,l,a0,a2,a4)
continue}c.d=c.c=0
f=new A.ac(g,0,Math.min(s,s),0,!0)
for(e=a0,d=0;d<a4;++d,e+=a2){c.h_(f,m)
s=b.a
k=s==null?null:s.R(e,l,k)
if(k==null)k=new A.F()
c.h8(k,m)}}},
lv(a,a0){var s,r,q,p,o,n,m,l=this,k=l.geg(),j=l.a,i=j.c,h=k*i,g=j.a,f=j.b,e=B.a.T(g*h+7,8),d=B.a.j(h+7,3),c=i===8||i===16,b=A.j([0,0,0,0],t.t)
k=a0.a
s=k.gJ(k)
s.H()
for(r=null,q=0;q<f;++q,r=o){k=a.F()
p=k<5?B.c9[k]:A.R(B.ae)
o=a.ae(e).X()
k=o.length
if(k!==e)throw A.e(B.ae)
l.hj(p,d,o,r)
if(c){l.hw(o,a0,q,0,1,g)
continue}l.d=l.c=0
n=new A.ac(o,0,Math.min(k,k),0,!0)
for(m=0;m<g;++m){l.h_(n,b)
l.h8(s.gS(),b)
s.H()}}},
hw(a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this.geg(),b=a3.a,a=b.c,a0=this.a,a1=a0.x
if(a0.c===8){s=J.L(b.gu(b))
r=a4*a3.a.gaq()+a5*a
q=a6*a
if(a===c){if(a6===1){B.d.an(s,r,r+a7*c,a2)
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
r=(a4*a3.gK()+a5)*a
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
hj(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=c.length,f=b<g?b:g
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
if(b===8)return a.F()
if(b===16)return a.p()
for(s=a.c;r=n.d,r<b;){r=a.d
if(r>=s)throw A.e(A.k("Invalid PNG data."))
q=a.a
a.d=r+1
p=J.d(q,r)
r=n.d
n.c=B.a.W(p,r)
n.d=r+8}if(b===1)o=1
else if(b===2)o=3
else{if(b===4)s=15
else s=0
o=s}s=r-b
r=B.a.a3(n.c,s)
n.d=s
return r&o},
h_(a,b){var s,r,q=this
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
return}throw A.e(A.k("Invalid color type: "+r+"."))},
h8(a,b){var s,r,q,p,o,n,m,l,k,j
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
a.ao(p,p,p,p!==((q&255)<<8|r&255)?a.gD():0)
return}a.b0(b[0],0,0)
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
if(o!==((q&255)<<8|m&255)||p!==((l&255)<<8|k&255)||n!==((j&255)<<8|s&255)){a.ao(o,p,n,a.gD())
return}}a.b0(o,p,n)
return
case 3:a.sY(b[0])
return
case 4:a.ao(b[0],0,0,b[1])
return
case 6:a.ao(b[0],b[1],b[2],b[3])
return}throw A.e(A.k("Invalid color type: "+r+"."))}}
A.km.prototype={
$0(){return this.a.lq(this.b)},
$S:5}
A.kk.prototype={
$0(){var s=this.a
return s.eY(s.fU(this.b))},
$S:1}
A.kl.prototype={
$0(){return this.a.lp(this.b,this.c)},
$S:1}
A.iG.prototype={}
A.hY.prototype={
aa(){return"PngFilter."+this.b}}
A.hX.prototype={
aI(a){var s,r,q,p,o,n,m=this,l=null,k=8192,j={}
if(!(a.gb9()&&a.gL()!==B.m))s=a.gaV()<8&&!a.gai()&&a.ga0()>1
else s=!0
if(s)a=a.aS(B.e)
if(m.w==null){s=A.a_(!0,k)
m.w=s
s.a4(A.j([137,80,78,71,13,10,26,10],t.t))
r=A.a_(!0,k)
r.M(a.gK())
r.M(a.gI())
r.n(a.gaV())
if(a.gai())s=3
else if(a.ga0()===1)s=0
else if(a.ga0()===2)s=4
else s=a.ga0()===3?2:6
r.n(s)
r.n(0)
r.n(0)
r.n(0)
s=m.w
s.toString
m.bt(s,"IHDR",J.C(B.d.gu(r.c),0,r.a))
s=a.c
if(s!=null){r=A.a_(!0,k)
r.a4(new A.ai(A.ta(s.a)))
r.n(0)
r.n(0)
r.a4(s.mI())
s=m.w
s.toString
m.bt(s,"iCCP",J.C(B.d.gu(r.c),0,r.a))}if(a.e!=null&&!a.gaZ().gd3(0)){s=m.w
s.toString
q=a.gaZ()
r=A.a_(!1,k)
q.b_(r)
m.bt(s,"eXIf",J.C(B.d.gu(r.c),0,r.a))}if(a.gai()){s=m.a
if(s!=null){s=s.a
s===$&&A.c("palette")
m.hv(s)}else{s=a.a
s=s==null?l:s.gO()
s.toString
m.hv(s)}}if(m.r){r=A.a_(!0,k)
s=m.e
s===$&&A.c("_frames")
r.M(s)
r.M(m.c)
s=m.w
s.toString
m.bt(s,"acTL",J.C(B.d.gu(r.c),0,r.a))}}s=a.d
if(s!=null)for(s=new A.Y(s,s.r,s.e,A.n(s).m("Y<1>"));s.H();){q=s.d
p=a.d.k(0,q)
p.toString
r=new A.hT(!0,new Uint8Array(8192))
r.a4(B.bb.cz(q))
r.n(0)
r.a4(B.bb.cz(p))
q=m.w
q.toString
m.bt(q,"tEXt",J.C(B.d.gu(r.c),0,r.a))}if(m.r){r=A.a_(!0,k)
r.M(m.f)
r.M(a.gK())
r.M(a.gI())
r.M(0)
r.M(0)
r.a6(a.y)
r.a6(1000)
r.n(1)
r.n(0)
s=m.w
s.toString
m.bt(s,"fcTL",J.C(B.d.gu(r.c),0,r.a));++m.f}o=m.f<=1
n=o?0:4
r=new Uint8Array(n+65536)
j.a=n
j.b=0
s=new A.kp(j,m,o,r,n)
q=new A.ko(j,r,s)
p=A.a_(!1,(a.a.gaq()+1)*a.gI())
m.kI(0,a,new A.kn(l,q,p))
p=t.L.a(J.C(B.d.gu(p.c),0,p.a))
q.$1(A.qr(l).i3(p,l,15))
if(j.a>n||j.b===0)s.$0()},
dE(){var s,r=this,q=r.w
if(q==null)return null
r.bt(q,"IEND",A.j([],t.t))
r.f=0
q=r.w
s=J.C(B.d.gu(q.c),0,q.a)
r.w=null
return s},
i2(a,b){var s,r,q,p,o,n,m,l=this
A.c4(a)
if(!b&&a.w===B.j&&A.qe(a)){a=A.qh(a)
b=!0}if(a.ga8().length<=1||b){l.e=1
l.r=!1
l.aI(a)}else{s=a.ga8().length
l.e=s
l.r=s>1
l.c=a.r
if(a.gai()){r=A.nk(a,256,10)
l.a=r
for(s=a.ga8(),q=s.length,p=0;p<s.length;s.length===q||(0,A.K)(s),++p){o=s[p]
if(o!==a)r.hA(o)}}for(s=a.ga8(),q=s.length,p=0;p<s.length;s.length===q||(0,A.K)(s),++p){o=s[p]
n=l.a
if(n!=null){m=n.eF(o)
n=o.e
if(n!=null)m.e=n
l.aI(m)}else l.aI(o)}}s=l.dE()
s.toString
return s},
bJ(a){return this.i2(a,!1)},
hv(a){var s,r,q,p=this
if(a.gL()===B.e&&a.b===3&&a.a===256){s=p.w
s.toString
p.bt(s,"PLTE",J.C(a.gu(a),0,null))}else{s=a.a
r=A.a_(!0,s*3)
for(q=0;q<s;++q){r.n(B.b.h(a.aP(q)))
r.n(B.b.h(a.aN(q)))
r.n(B.b.h(a.aM(q)))}s=p.w
s.toString
p.bt(s,"PLTE",J.C(B.d.gu(r.c),0,r.a))}if(a.b===4){s=a.a
r=A.a_(!0,s)
for(q=0;q<s;++q)r.n(B.b.h(a.aH(q)))
s=p.w
s.toString
p.bt(s,"tRNS",J.C(B.d.gu(r.c),0,r.a))}},
bt(a,b,c){t.L.a(c)
a.M(c.length)
a.a4(new A.ai(b))
a.a4(c)
a.M(A.bf(c,A.bf(new A.ai(b),0)))},
kI(a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a9.gai()?B.lH:B.lI,a0=a9.gu(0),a1=a9.a.gaq(),a2=a9.gai()?1:a9.ga0(),a3=B.a.j(a2*a9.gaV()+7,3),a4=a9.gaV()+7>>>3,a5=new Uint8Array(a1),a6=[a5,new Uint8Array(a1)],a7=a6[1]
a5=a1+1
s=new Uint8Array(a5)
r=a.a
if(0>=a5)return A.a(s,0)
s[0]=r
q=b0.c
p=a4>1
o=J.bt(a0)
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
h[c]=b}else B.d.an(h,0,a1,i)
switch(r){case 0:B.d.an(s,1,a5,h)
break
case 1:A.t8(h,a3,s)
break
case 2:A.t9(h,a7,s)
break
case 3:A.t6(h,a7,a3,s)
break
case 4:A.t7(h,a7,a3,s)
break}q.a4(s);++k
l+=a1
a7=h}}}
A.kp.prototype={
$0(){var s,r,q=this,p=q.b,o=q.d,n=q.a
if(q.c){s=p.w
s.toString
p.bt(s,"IDAT",J.C(B.d.gu(o),0,n.a))}else{s=p.f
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
p.bt(s,"fdAT",J.C(B.d.gu(o),0,n.a))}n.a=q.e;++n.b},
$S:3}
A.ko.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=a.length,r=this.a,q=this.b,p=q.length,o=this.c,n=0;n<s;){m=r.a
l=Math.min(s-n,p-m)
B.d.ar(q,m,m+l,a,n)
n+=l
if((r.a+=l)===p)o.$0()}},
$S:29}
A.bR.prototype={
aa(){return"PnmFormat."+this.b}}
A.i_.prototype={}
A.kq.prototype={
bf(a,b){return A.O(new A.kt(this,a,b),t.H)},
lr(a,b){if(this.aK(a)==null)return null
return this.aw(0)},
aK(a){return A.O(new A.ku(this,a),t._)},
lt(a){var s,r,q,p=this
p.b=A.w(a,!1,null,0)
s=A.p9(p.eb())
if(s===B.aD)return p.b=null
r=new A.i_(B.aD)
r.e=s
p.a=r
r.a=p.dr()
r=p.a
r.toString
r.b=p.dr()
r=p.a
q=r.a
if(q<1||r.b<1)return p.a=p.b=null
A.au(q,r.b,p.c,!1)
return p.a},
aw(a){return A.O(new A.ks(this,a),t.H)},
ls(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=null,a0=b.a
if(a0==null)return a
s=a0.e
r=a0.a
q=a0.b
if(s===B.cy||s===B.b0){p=A.Q(a,a,B.A,0,B.j,q,a,0,1,a,B.e,r,!1)
if(s===B.b0){++b.b.d
o=B.a.j(r+7,3)
b.dV(o*q)
for(n=0;n<q;++n){a0=b.b
m=a0.aC(o)
a0.d=a0.d+(m.c-m.d)
for(l=0;l<r;++l){a0=B.a.aR(J.d(m.a,m.d+(l>>>3)),7-(l&7))
k=p.a
if(k!=null)k.aJ(l,n,1-(a0&1),0,0)}}}else{b.dV(r*q)
for(a0=p.a,a0=a0.gJ(a0);a0.H();){j=a0.gS()
b.hb()
k=b.b
i=k.d
if(i>=k.c)throw A.e(A.k("Truncated PNM data"))
h=k.a
k.d=i+1
j.sq(J.d(h,i)===49?0:1)}}return p}g=b.dr()
if(g<=0||g>65535)return a
a0=s===B.cA
f=a0||s===B.cB
e=s===B.cz||a0?1:3
d=f&&g>255
if(f)++b.b.d
a0=d?2:1
b.dV(r*q*e*a0)
p=A.Q(a,a,b.n2(g),0,B.j,q,a,0,e,a,B.e,r,!1)
c=new A.kr(b,f,d,g,B.a.h(p.gD()))
for(a0=p.a,a0=a0.gJ(a0),k=e===1;a0.H();){j=a0.gS()
if(k)j.sq(c.$0())
else j.b0(c.$0(),c.$0(),c.$0())}return p},
dV(a){var s=this.b
if(s.c-s.d<a)throw A.e(A.k("Truncated PNM data"))},
n2(a){if(a>255)return B.m
if(a>15)return B.e
if(a>3)return B.B
if(a>1)return B.w
return B.A},
dr(){var s=A.tj(this.eb(),null)
return s==null?0:s},
hb(){var s,r,q,p=this.b
for(s=p.c;r=p.d,r<s;){q=J.d(p.a,r)
if(q===35)for(;;){r=p.d
if(!(r<s&&J.d(p.a,r)!==10&&J.d(p.a,p.d)!==13))break;++p.d}else{if(q!==32)r=q>=9&&q<=13
else r=!0
if(r)++p.d
else break}}},
eb(){var s,r,q,p,o
if(this.b==null)return""
this.hb()
s=this.b
s.toString
r=A.j([],t.t)
q=s.c
for(;;){p=s.d
if(!(p<q&&r.length<20))break
o=J.d(s.a,p)
if(o!==32)p=o>=9&&o<=13
else p=!0
if(p||o===35)break
B.c.C(r,o);++s.d}return A.ig(r,0,null)}}
A.kt.prototype={
$0(){return this.a.lr(this.b,this.c)},
$S:1}
A.ku.prototype={
$0(){return this.a.lt(this.b)},
$S:5}
A.ks.prototype={
$0(){return this.a.ls(this.b)},
$S:1}
A.kr.prototype={
$0(){var s,r,q,p,o=this
if(o.b){s=o.a
r=s.b
q=o.c?(r.F()<<8|s.b.F())>>>0:r.F()}else q=o.a.dr()
if(q<0)p=0
else{s=o.d
p=q>s?s:q}s=o.d
r=o.e
return s===r?p:B.a.U(p*r+B.a.j(s,1),s)},
$S:12}
A.i1.prototype={
sn6(a){t.T.a(a)},
siG(a){t.T.a(a)},
snt(a){t.T.a(a)},
snu(a){t.T.a(a)}}
A.i2.prototype={
sbV(a){t.T.a(a)},
sbY(a){t.T.a(a)}}
A.bB.prototype={}
A.i5.prototype={
sbV(a){t.T.a(a)},
sbY(a){t.T.a(a)}}
A.i6.prototype={
sbV(a){t.T.a(a)},
sbY(a){t.T.a(a)}}
A.i9.prototype={
sbV(a){t.T.a(a)},
sbY(a){t.T.a(a)}}
A.ia.prototype={
sbV(a){t.T.a(a)},
sbY(a){t.T.a(a)}}
A.fc.prototype={}
A.i8.prototype={}
A.kv.prototype={
j6(a){var s,r,q,p,o=this
a.p()
a.p()
a.p()
a.p()
s=B.a.T(a.c-a.d,8)
if(s>0){o.e=new Uint16Array(s)
o.f=new Uint16Array(s)
o.r=new Uint16Array(s)
o.w=new Uint16Array(s)
for(r=0;r<s;++r){q=o.e
p=a.p()
q.$flags&2&&A.b(q)
if(!(r<q.length))return A.a(q,r)
q[r]=p
p=o.f
q=a.p()
p.$flags&2&&A.b(p)
if(!(r<p.length))return A.a(p,r)
p[r]=q
q=o.r
p=a.p()
q.$flags&2&&A.b(q)
if(!(r<q.length))return A.a(q,r)
q[r]=p
p=o.w
q=a.p()
p.$flags&2&&A.b(p)
if(!(r<p.length))return A.a(p,r)
p[r]=q}}}}
A.d8.prototype={
ig(a,b,c,d,e,f,g){if(a.c-a.d<2)return
if(e==null)e=a.p()
switch(e){case 0:d.toString
this.lW(a,b,c,d)
break
case 1:if(f==null)f=this.lT(a,c)
d.toString
this.lV(a,b,c,d,f,g)
break
default:throw A.e(A.k("Unsupported compression: "+e))}},
nr(a,b,c,d){return this.ig(a,b,c,d,null,null,0)},
lT(a,b){var s,r,q=new Uint16Array(b)
for(s=0;s<b;++s){r=a.p()
if(!(s<b))return A.a(q,s)
q[s]=r}return q},
lW(a,b,c,d){var s,r=b*c
if(d===16)r*=2
if(r>a.c-a.d){s=new Uint8Array(r)
this.c=s
B.d.ab(s,0,r,255)
return}this.c=a.ae(r).X()},
lV(a,b,c,d,e,f){var s,r,q,p,o,n,m,l=b*c
if(d===16)l*=2
s=new Uint8Array(l)
this.c=s
r=f*c
q=e.length
if(r>=q){B.d.ab(s,0,l,255)
return}for(p=0,o=0;o<c;++o,r=n){n=r+1
if(!(r>=0&&r<q))return A.a(e,r)
m=a.aC(e[r])
a.d=a.d+(m.c-m.d)
s=this.c
s.toString
this.kg(m,s,p)
p+=b}},
kg(a,b,c){var s,r,q,p,o,n,m,l
for(s=a.c,r=b.length;q=a.d,q<s;){p=a.a
a.d=q+1
q=J.d(p,q)
p=$.ay()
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
A.bo.prototype={
aa(){return"PsdColorMode."+this.b}}
A.i3.prototype={
gmF(){var s=this.e
s===$&&A.c("channels")
return s},
j7(a,b){var s,r,q=this
q.as=A.w(a,!0,null,0)
q.lA()
if(q.c!==943870035)return
s=q.as.l()
q.as.ae(s)
s=q.as.l()
q.ax=q.as.ae(s)
s=q.as.l()
q.ay=q.as.ae(s)
r=q.as
q.ch=r.ae(r.c-r.d)},
bW(){var s,r=this
if(r.c===943870035){s=r.as
s===$&&A.c("_input")
s=s==null}else s=!0
if(s)return!1
A.au(r.a,r.b,r.CW,!1)
s=r.e
s===$&&A.c("channels")
if(s<1||s>56)throw A.e(A.k("Invalid number of PSD channels: "+r.gmF()))
r.lR()
r.lS()
r.lU()
r.ch=r.ay=r.ax=r.as=null
return!0},
mR(){if(!this.bW())return null
return this.nv()},
nv(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=null,a2=a0.y
if(a2!=null)return a2
a2=a0.a
a2=A.Q(a1,a1,B.e,0,B.j,a0.b,a1,0,4,a1,B.e,a2,!1)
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
g=h==null?a1:h.R(i,l,a1)
if(g==null)g=new A.F()
f=B.b.h(g.gq())
e=B.b.h(g.gv())
d=B.b.h(g.gB())
c=B.b.h(g.gA())
j.toString
if(j>=0&&j<a0.a&&q&&m<a0.b){h=r.b
h.toString
b=a0.y.a
a=b==null?a1:b.R(h+i,k,a1)
if(a==null)a=new A.F()
a0.jl(B.b.h(a.gq()),B.b.h(a.gv()),B.b.h(a.gB()),B.b.h(a.gA()),f,e,d,c,o,p,a)}++i;++j}++l;++m}}a2=a0.y
a2.toString
return a2},
jl(a,b,c,d,e,f,g,h,i,j,k){var s,r,q,p,o,n=h/255*j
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
case 1935897198:p=A.ny(a,e)
q=A.ny(b,f)
r=A.ny(c,g)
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
case 1870030194:p=A.nw(a,e,d,h)
q=A.nw(b,f,d,h)
r=A.nw(c,g,d,h)
s=h
break
case 1934387572:p=A.nz(a,e)
q=A.nz(b,f)
r=A.nz(c,g)
s=h
break
case 1749838196:p=A.nu(a,e)
q=A.nu(b,f)
r=A.nu(c,g)
s=h
break
case 1984719220:p=A.nA(a,e)
q=A.nA(b,f)
r=A.nA(c,g)
s=h
break
case 1816947060:p=A.nv(a,e)
q=A.nv(b,f)
r=A.nv(c,g)
s=h
break
case 1884055924:p=A.nx(a,e)
q=A.nx(b,f)
r=A.nx(c,g)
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
case 1936553316:p=A.nt(a,e)
q=A.nt(b,f)
r=A.nt(c,g)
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
k.sq(B.b.h(a*o+p*n))
k.sv(B.b.h(b*o+q*n))
k.sB(B.b.h(c*o+r*n))
k.sA(B.b.h(d*o+s*n))},
lA(){var s,r,q=this,p=q.as
p===$&&A.c("_input")
q.c=p.l()
p=q.as.p()
q.d=p
if(p!==1){q.c=0
return}s=q.as.ae(6)
for(r=0;r<6;++r)if(J.d(s.a,s.d+r)!==0){q.c=0
return}q.e=q.as.p()
q.b=q.as.l()
q.a=q.as.l()
q.f=q.as.p()
p=q.as.p()
if(!(p<8))return A.a(B.cn,p)
q.r=B.cn[p]},
lR(){var s,r,q,p,o,n,m=this,l=m.ax
l.d=l.b
for(l=m.z;s=m.ax,s.d<s.c;){r=s.l()
q=m.ax.p()
s=m.ax
p=J.d(s.a,s.d++)
m.ax.aB(p)
if((p&1)===0)++m.ax.d
p=m.ax.l()
s=m.ax
o=s.aC(p)
n=s.d+(o.c-o.d)
s.d=n
if((p&1)===1)s.d=n+1
if(r===943868237)l.i(0,q,new A.i4())}},
lS(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c="channels",b=d.ay
b.d=b.b
s=b.l()
if((s&1)!==0)++s
r=d.ay.ae(s)
b=d.w
B.c.cj(b)
if(s>0){q=r.p()
p=$.ax()
p.$flags&2&&A.b(p)
p[0]=q
q=$.aK()
if(0>=q.length)return A.a(q,0)
o=q[0]
if(o<0)o=-o
for(q=t.N,p=t.mi,n=t.k9,m=t.na,l=0;l<o;++l){k=new A.i7(A.E(q,p),A.j([],n),A.j([],m))
k.j8(r)
B.c.C(b,k)}}q=d.CW
j=new A.bQ(q,"Animation frames")
i=d.f===16?2:1
p=d.a
n=d.b
m=d.e
m===$&&A.c(c)
h=p*n*m*i
for(p=b.length,g=0;g<b.length;b.length===p||(0,A.K)(b),++g){k=b[g]
n=k.e
n===$&&A.c("width")
m=k.f
m===$&&A.c("height")
A.au(n,m,q,!0)
j.eq(0,k.e,k.f)
m=k.e
n=k.f
f=k.as
f===$&&A.c(c)
h+=m*n*f.length*i}if(h>Math.max(128*d.at,16777216))throw A.e(A.k("PSD data is too small for its size"))
for(l=0;l<b.length;++l)b[l].no(r,d)
s=d.ay.l()
e=d.ay.ae(s)
if(s>0){e.p()
e.p()
e.p()
e.p()
e.p()
e.p()
e.F()}},
lU(){var s,r,q,p,o,n,m=this,l="channels",k=m.ch
k.d=k.b
s=k.p()
if(s===1){k=m.b
r=m.e
r===$&&A.c(l)
q=k*r
p=new Uint16Array(q)
for(o=0;o<q;++o)p[o]=m.ch.p()}else p=null
m.x=t.cf.a(A.j([],t.mS))
o=0
for(;;){k=m.e
k===$&&A.c(l)
if(!(o<k))break
k=m.x
r=m.ch
r.toString
n=o===3?-1:o
n=new A.d8(n)
n.ig(r,m.a,m.b,m.f,s,p,o)
B.c.C(k,n);++o}m.y=A.pg(m.r,m.f,m.a,m.b,m.x)},
$iN:1}
A.i4.prototype={}
A.i7.prototype={
j8(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a4.l(),a3=$.V()
a3.$flags&2&&A.b(a3)
a3[0]=a2
a2=$.ae()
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
a1.as=t.cf.a(A.j([],t.mS))
s=a4.p()
for(r=0;r<s;++r){a2=a4.p()
a3=$.ax()
a3.$flags&2&&A.b(a3)
a3[0]=a2
a2=$.aK()
if(0>=a2.length)return A.a(a2,0)
q=a2[0]
a4.l()
B.c.C(a1.as,new A.d8(q))}p=a4.l()
if(p!==943868237)throw A.e(A.k("Invalid PSD layer signature: "+B.a.dK(p,16)))
a1.r=a4.l()
a1.w=a4.F()
a4.F()
a1.y=a4.F()
if(a4.F()!==0)throw A.e(A.k("Invalid PSD layer data"))
o=a4.l()
n=a4.ae(o)
if(o>0){o=n.l()
if(o>0){m=n.ae(o)
a2=m.d
m.l()
m.l()
m.l()
m.l()
m.F()
m.F()
if(m.c-a2===20)m.d+=2
else{m.F()
m.F()
m.l()
m.l()
m.l()
m.l()}}o=n.l()
if(o>0)new A.kv().j6(n.ae(o))
o=n.F()
n.aB(o)
l=4-B.a.a7(o,4)-1
if(l>0)n.d+=l
for(a2=n.c,a3=a1.ay,k=a1.cy,j=t.t,i=t.dM;n.d<a2;){p=n.l()
if(p!==943868237)throw A.e(A.k("PSD invalid signature for layer additional data: "+B.a.dK(p,16)))
h=n.aB(4)
o=n.l()
g=n.aC(o)
f=n.d+(g.c-g.d)
n.d=f
if((o&1)===1)n.d=f+1
a3.i(0,h,A.tn(h,g))
if(h==="lrFX"){e=A.v(i.a(a3.k(0,"lrFX")).b,null,0)
e.p()
d=e.p()
for(c=0;c<d;++c){e.aB(4)
b=e.aB(4)
a=e.l()
if(b==="dsdw"){a0=new A.i2()
B.c.C(k,a0)
a0.a=e.l()
e.l()
e.l()
e.l()
e.l()
a0.sbV(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
e.aB(8)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
a0.sbY(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))}else if(b==="isdw"){a0=new A.i6()
B.c.C(k,a0)
a0.a=e.l()
e.l()
e.l()
e.l()
e.l()
a0.sbV(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
e.aB(8)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
a0.sbY(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))}else if(b==="oglw"){a0=new A.i9()
B.c.C(k,a0)
a0.a=e.l()
e.l()
e.l()
a0.sbV(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
e.aB(8)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
if(a0.a===2)a0.sbY(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))}else if(b==="iglw"){a0=new A.i5()
B.c.C(k,a0)
a0.a=e.l()
e.l()
e.l()
a0.sbV(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
e.aB(8)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
if(a0.a===2){J.d(e.a,e.d++)
a0.sbY(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))}}else if(b==="bevl"){a0=new A.i1()
B.c.C(k,a0)
a0.a=e.l()
e.l()
e.l()
e.l()
e.aB(8)
e.aB(8)
a0.sn6(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
a0.siG(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
if(a0.a===2){a0.snt(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
a0.snu(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))}}else if(b==="sofi"){a0=new A.ia()
B.c.C(k,a0)
a0.a=e.l()
e.aB(4)
a0.sbV(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
J.d(e.a,e.d++)
J.d(e.a,e.d++)
a0.sbY(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))}else e.d+=a}}}}},
no(a,b){var s,r,q,p,o,n=this,m=0
for(;;){s=n.as
s===$&&A.c("channels")
if(!(m<s.length))break
s=s[m]
r=n.e
r===$&&A.c("width")
q=n.f
q===$&&A.c("height")
s.nr(a,r,q,b.f);++m}r=b.r
q=b.f
p=n.e
p===$&&A.c("width")
o=n.f
o===$&&A.c("height")
n.cx=A.pg(r,q,p,o,s)}}
A.dP.prototype={}
A.kw.prototype={
aW(a){var s,r
try{s=A.pf(a,null).c
return s===943870035}catch(r){return!1}},
bf(a,b){return A.O(new A.ky(this,a,b),t.H)},
ly(a,b){var s,r,q,p=this
if(p.aK(a)==null)return null
s=p.a==null?null:1
if(s==null)s=0
if(s===1)return p.aw(0)
for(r=null,q=0;q<s;++q){b=p.aw(q)
if(b==null)continue
if(r==null){b.w=B.bi
r=b}else r.aI(b)}return r},
aK(a){return A.O(new A.kz(this,a),t._)},
lz(a){var s=A.pf(a,this.b)
if(s.c!==943870035)return this.a=null
return this.a=s},
aw(a){return A.O(new A.kx(this,a),t.H)}}
A.ky.prototype={
$0(){return this.a.ly(this.b,this.c)},
$S:1}
A.kz.prototype={
$0(){return this.a.lz(this.b)},
$S:5}
A.kx.prototype={
$0(){var s=this.a.a
return s==null?null:s.mR()},
$S:1}
A.ib.prototype={}
A.b8.prototype={
d0(){return new A.b8(this.a,this.b,this.c)},
eJ(a){var s,r=this
t.j.a(a)
s=a.a
if(s<r.a)r.a=s
s=a.b
if(s<r.b)r.b=s
s=a.c
if(s<r.c)r.c=s},
eI(a){var s,r=this
t.j.a(a)
s=a.a
if(s>r.a)r.a=s
s=a.b
if(s>r.b)r.b=s
s=a.c
if(s>r.c)r.c=s}}
A.T.prototype={
d0(){var s=this
return new A.T(s.a,s.b,s.c,s.d)},
ak(a,b){var s=this
return new A.T(s.a+b.a,s.b+b.b,s.c+b.c,s.d+b.d)},
eP(a,b){var s=this
return new A.T(s.a-b.a,s.b-b.b,s.c-b.c,s.d-b.d)},
i0(a){var s=this
return s.a*a.a+s.b*a.b+s.c*a.c+s.d*a.d},
eJ(a){var s,r=this
t.V.a(a)
s=a.a
if(s<r.a)r.a=s
s=a.b
if(s<r.b)r.b=s
s=a.c
if(s<r.c)r.c=s
s=a.d
if(s<r.d)r.d=s},
eI(a){var s,r=this
t.V.a(a)
s=a.a
if(s>r.a)r.a=s
s=a.b
if(s>r.b)r.b=s
s=a.c
if(s>r.c)r.c=s
s=a.d
if(s>r.d)r.d=s}}
A.dS.prototype={
C(a,b){this.$ti.c.a(b)
this.a.eJ(b)
this.b.eI(b)}}
A.dQ.prototype={$iN:1,
gK(){return this.a},
gI(){return this.b}}
A.dR.prototype={$iN:1,
gI(){return this.f},
gK(){return this.r}}
A.fd.prototype={$iN:1,
gK(){return this.a},
gI(){return this.b}}
A.aa.prototype={
sd_(a){var s=this.a,r=this.b+1
s.$flags&2&&A.b(s)
if(!(r<s.length))return A.a(s,r)
s[r]=a},
bZ(){var s,r=this.e,q=this.d
if(r){s=q>>>9
if(!(s<32))return A.a(B.t,s)
return new A.b8(B.t[s],B.t[q>>>4&31],B.z[q&15])}else return new A.b8(B.z[q>>>7&15],B.z[q>>>3&15],B.aB[q&7])},
c0(){var s,r=this.e,q=this.d
if(r){s=q>>>9
if(!(s<32))return A.a(B.t,s)
return new A.T(B.t[s],B.t[q>>>4&31],B.z[q&15],255)}else return new A.T(B.z[q>>>7&15],B.z[q>>>3&15],B.aB[q&7],B.aB[q>>>11&7])},
c_(){var s,r=this.r,q=this.f
if(r){s=q>>>10
if(!(s<32))return A.a(B.t,s)
return new A.b8(B.t[s],B.t[q>>>5&31],B.t[q&31])}else return new A.b8(B.z[q>>>8&15],B.z[q>>>4&15],B.z[q&15])},
c1(){var s,r=this.r,q=this.f
if(r){s=q>>>10
if(!(s<32))return A.a(B.t,s)
return new A.T(B.t[s],B.t[q>>>5&31],B.t[q&31],255)}else return new A.T(B.z[q>>>8&15],B.z[q>>>4&15],B.z[q&15],B.aB[q>>>12&7])},
aY(){var s=this,r=s.c?1:0,q=s.d,p=s.e?1:0,o=s.f,n=s.r?1:0
return(r|(q&16383)<<1|p<<15|(o&32767)<<16|n<<31)>>>0},
aL(){var s,r=this,q=r.a,p=r.b+1
if(!(p<q.length))return A.a(q,p)
s=q[p]
r.c=(s&1)===1
r.sd_(r.aY())
r.d=s>>>1&16383
r.sd_(r.aY())
r.e=(s>>>15&1)===1
r.sd_(r.aY())
r.f=s>>>16&32767
r.sd_(r.aY())
r.r=(s>>>31&1)===1
r.sd_(r.aY())}}
A.kD.prototype={
aW(a){var s,r
try{s=this.aK(a)
return s!=null}catch(r){return!1}},
aK(a){return A.O(new A.kG(this,a),t._)},
mf(a){var s,r=this,q=a.length,p=q-(q>>>1&1431655765)>>>0
p=(p&858993459)+(p>>>2&858993459)
if((p+(p>>>4)>>>0&252645135)*16843009>>>0>>>24===1){s=r.jU(a)
if(s!=null){r.a=a
return r.b=s}}s=r.kf(a)
if(s!=null){r.a=a
return r.b=s}s=r.kd(a)
if(s!=null){r.a=a
return r.b=s}return null},
kf(a){var s,r,q=A.w(a,!1,null,0)
if(q.c-q.d<52)return null
if(q.l()!==55727696)return null
s=A.j([0,0,0,0],t.t)
r=new A.dR(s)
q.l()
r.b=q.l()
B.c.i(s,0,q.F())
B.c.i(s,1,q.F())
B.c.i(s,2,q.F())
B.c.i(s,3,q.F())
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
kd(a){var s,r,q=A.w(a,!1,null,0)
if(q.l()!==52)return null
s=new A.dQ()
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
jU(a){var s,r,q,p,o,n,m=null,l=a.length,k=A.w(a,!1,m,0)
if(k.l()!==0)return m
s=new A.fd()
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
aw(a){return A.O(new A.kE(this,a),t.H)},
k7(a){var s,r,q=this,p=q.b
if(p==null||q.a==null)return null
A.au(p.gK(),q.b.gI(),q.c,!1)
p=q.b
if(p instanceof A.fd){p=p.a
s=q.b.gI()
r=q.a
r.toString
return q.e2(p,s,r)}else if(p instanceof A.dQ){p=q.a
p.toString
return q.kc(p)}else if(p instanceof A.dR){p=q.a
p.toString
return q.ke(p)}return null},
bf(a,b){return A.O(new A.kF(this,a,b),t.H)},
jO(a,b){if(this.aK(a)==null)return null
return this.aw(0)},
kc(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=a.length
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
switch(s.d&255){case 16:n=A.Q(f,f,B.e,0,B.j,o,f,0,4,f,B.e,p,!1)
for(s=n.a,s=s.gJ(s);s.H();){m=s.gS()
l=J.d(r.a,r.d++)
k=J.d(r.a,r.d++)
m.sq(k&240)
m.sv((k&15)<<4)
m.sB(l&240)
m.sA((l&15)<<4)}return n
case 17:n=A.Q(f,f,B.e,0,B.j,o,f,0,4,f,B.e,p,!1)
for(s=n.a,s=s.gJ(s);s.H();){m=s.gS()
j=r.p()
i=(j&1)!==0?255:0
m.sq(j>>>8&248)
m.sv(j>>>3&248)
m.sB((j&62)<<2)
m.sA(i)}return n
case 18:n=A.Q(f,f,B.e,0,B.j,o,f,0,4,f,B.e,p,!1)
for(s=n.a,s=s.gJ(s);s.H();){m=s.gS()
m.sq(J.d(r.a,r.d++))
m.sv(J.d(r.a,r.d++))
m.sB(J.d(r.a,r.d++))
m.sA(J.d(r.a,r.d++))}return n
case 19:n=A.Q(f,f,B.e,0,B.j,o,f,0,3,f,B.e,p,!1)
for(s=n.a,s=s.gJ(s);s.H();){m=s.gS()
j=r.p()
m.sq(j>>>8&248)
m.sv(j>>>3&252)
m.sB((j&31)<<3)}return n
case 20:n=A.Q(f,f,B.e,0,B.j,o,f,0,3,f,B.e,p,!1)
for(s=n.a,s=s.gJ(s);s.H();){m=s.gS()
j=r.p()
m.sq((j&31)<<3)
m.sv(j>>>2&248)
m.sB(j>>>7&248)}return n
case 21:n=A.Q(f,f,B.e,0,B.j,o,f,0,3,f,B.e,p,!1)
for(s=n.a,s=s.gJ(s);s.H();){m=s.gS()
m.sq(J.d(r.a,r.d++))
m.sv(J.d(r.a,r.d++))
m.sB(J.d(r.a,r.d++))}return n
case 22:n=A.Q(f,f,B.e,0,B.j,o,f,0,1,f,B.e,p,!1)
for(s=n.a,s=s.gJ(s);s.H();)s.gS().sq(J.d(r.a,r.d++))
return n
case 23:n=A.Q(f,f,B.e,0,B.j,o,f,0,4,f,B.e,p,!1)
for(s=n.a,s=s.gJ(s);s.H();){m=s.gS()
i=J.d(r.a,r.d++)
h=J.d(r.a,r.d++)
m.sq(h)
m.sv(h)
m.sB(h)
m.sA(i)}return n
case 24:return f
case 25:return s.y===0?g.fq(p,o,r.X()):g.e2(p,o,r.X())}return f},
ke(a){var s,r=this.b
if(!(r instanceof A.dR))return null
s=A.w(a,!1,null,0)
s.d=(s.d+=52)+r.Q
if(r.c[0]===0)switch(r.b){case 2:return this.fq(r.r,r.f,s.X())
case 3:return this.e2(r.r,r.f,s.X())}return null},
fq(e4,e5,e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=null,d5=A.Q(d4,d4,B.e,0,B.j,e5,d4,0,3,d4,B.e,e4,!1),d6=e4/4|0,d7=d6-1,d8=J.a1(B.d.gu(e6),0,null),d9=new A.aa(d8),e0=new A.aa(J.a1(B.d.gu(e6),0,null)),e1=new A.aa(J.a1(B.d.gu(e6),0,null)),e2=new A.aa(J.a1(B.d.gu(e6),0,null)),e3=new A.aa(J.a1(B.d.gu(e6),0,null))
for(s=d8.length,r=0,q=0;r<d6;++r,q+=4)for(p=0,o=0;p<d6;++p,o+=4){d9.b=A.ad(p,r)<<1>>>0
d9.aL()
n=d9.b
if(!(n<s))return A.a(d8,n)
m=d8[n]
l=d9.c?4:0
for(k=0,j=0;j<4;++j){i=(r+(j<2?-1:0)&d7)>>>0
h=(i+1&d7)>>>0
for(n=j+q,g=0;g<4;++g){f=(p+(g<2?-1:0)&d7)>>>0
e=(f+1&d7)>>>0
e0.b=A.ad(f,i)<<1>>>0
e0.aL()
e1.b=A.ad(e,i)<<1>>>0
e1.aL()
e2.b=A.ad(f,h)<<1>>>0
e2.aL()
e3.b=A.ad(e,h)<<1>>>0
e3.aL()
d=e0.bZ()
if(!(k>=0&&k<16))return A.a(B.h,k)
c=B.h[k][0]
b=d.a
a=d.b
d=d.c
a0=e1.bZ()
a1=B.h[k][1]
a2=a0.a
a3=a0.b
a0=a0.c
a4=e2.bZ()
a5=B.h[k][2]
a6=a4.a
a7=a4.b
a4=a4.c
a8=e3.bZ()
a9=B.h[k][3]
b0=a8.a
b1=a8.b
a8=a8.c
b2=e0.c_()
b3=B.h[k][0]
b4=b2.a
b5=b2.b
b2=b2.c
b6=e1.c_()
b7=B.h[k][1]
b8=b6.a
b9=b6.b
b6=b6.c
c0=e2.c_()
c1=B.h[k][2]
c2=c0.a
c3=c0.b
c0=c0.c
c4=e3.c_()
c5=B.h[k][3]
c6=c4.a
c7=c4.b
c4=c4.c
c8=B.c5[l+m&3]
c9=c8[0]
d0=c8[1]
d1=B.a.j((b*c+a2*a1+a6*a5+b0*a9)*c9+(b4*b3+b8*b7+c2*c1+c6*c5)*d0,7)
d2=B.a.j((a*c+a3*a1+a7*a5+b1*a9)*c9+(b5*b3+b9*b7+c3*c1+c7*c5)*d0,7)
d3=B.a.j((d*c+a0*a1+a4*a5+a8*a9)*c9+(b2*b3+b6*b7+c0*c1+c4*c5)*d0,7)
d0=d5.a
if(d0!=null)d0.aJ(g+o,n,d1,d2,d3)
m=m>>>2;++k}}}return d5},
e2(c0,c1,c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=null,b1=A.Q(b0,b0,B.e,0,B.j,c1,b0,0,4,b0,B.e,c0,!1),b2=c0/4|0,b3=b2-1,b4=J.a1(B.d.gu(c2),0,null),b5=new A.aa(b4),b6=new A.aa(J.a1(B.d.gu(c2),0,null)),b7=new A.aa(J.a1(B.d.gu(c2),0,null)),b8=new A.aa(J.a1(B.d.gu(c2),0,null)),b9=new A.aa(J.a1(B.d.gu(c2),0,null))
for(s=b4.length,r=0,q=0;r<b2;++r,q+=4)for(p=0,o=0;p<b2;++p,o+=4){b5.b=A.ad(p,r)<<1>>>0
b5.aL()
n=b5.b
if(!(n<s))return A.a(b4,n)
m=b4[n]
l=b5.c?4:0
for(k=0,j=0;j<4;++j){i=(r+(j<2?-1:0)&b3)>>>0
h=(i+1&b3)>>>0
for(n=j+q,g=0;g<4;++g){f=(p+(g<2?-1:0)&b3)>>>0
e=(f+1&b3)>>>0
b6.b=A.ad(f,i)<<1>>>0
b6.aL()
b7.b=A.ad(e,i)<<1>>>0
b7.aL()
b8.b=A.ad(f,h)<<1>>>0
b8.aL()
b9.b=A.ad(e,h)<<1>>>0
b9.aL()
d=b6.c0()
if(!(k>=0&&k<16))return A.a(B.h,k)
c=B.h[k][0]
b=d.a
a=d.b
a0=d.c
d=d.d
a1=b7.c0()
a2=B.h[k][1]
a2=new A.T(b*c,a*c,a0*c,d*c).ak(0,new A.T(a1.a*a2,a1.b*a2,a1.c*a2,a1.d*a2))
a1=b8.c0()
c=B.h[k][2]
c=a2.ak(0,new A.T(a1.a*c,a1.b*c,a1.c*c,a1.d*c))
a1=b9.c0()
a2=B.h[k][3]
a3=c.ak(0,new A.T(a1.a*a2,a1.b*a2,a1.c*a2,a1.d*a2))
a2=b6.c1()
a1=B.h[k][0]
c=a2.a
d=a2.b
a0=a2.c
a2=a2.d
a=b7.c1()
b=B.h[k][1]
b=new A.T(c*a1,d*a1,a0*a1,a2*a1).ak(0,new A.T(a.a*b,a.b*b,a.c*b,a.d*b))
a=b8.c1()
a1=B.h[k][2]
a1=b.ak(0,new A.T(a.a*a1,a.b*a1,a.c*a1,a.d*a1))
a=b9.c1()
b=B.h[k][3]
a4=a1.ak(0,new A.T(a.a*b,a.b*b,a.c*b,a.d*b))
a5=B.c5[l+m&3]
b=a3.a
a=a5[0]
a1=a4.a
a2=a5[1]
a6=B.a.j(b*a+a1*a2,7)
a7=B.a.j(a3.b*a+a4.b*a2,7)
a8=B.a.j(a3.c*a+a4.c*a2,7)
a9=B.a.j(a3.d*a5[2]+a4.d*a5[3],7)
a2=b1.a
if(a2!=null)a2.am(g+o,n,a6,a7,a8,a9)
m=m>>>2;++k}}}return b1}}
A.kG.prototype={
$0(){return this.a.mf(this.b)},
$S:5}
A.kE.prototype={
$0(){return this.a.k7(this.b)},
$S:1}
A.kF.prototype={
$0(){return this.a.jO(this.b,this.c)},
$S:1}
A.fe.prototype={
aa(){return"PvrFormat."+this.b}}
A.kH.prototype={
bJ(a){var s,r,q,p,o
A.c4(a)
s=A.a_(!1,8192)
switch(0){case 0:if(a.ga0()===3){r=this.mU(a)
q=B.lO}else{r=this.mV(a)
q=B.lP}break}p=a.gI()
o=a.gK()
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
s.a4(r)
return J.C(B.d.gu(s.c),0,s.a)},
mU(d0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9
if(d0.gK()!==d0.gI())throw A.e(A.k("PVRTC requires a square image."))
s=d0.gK()
if((s&s-1)>>>0!==0)throw A.e(A.k(u.b))
r=B.a.T(d0.gK(),4)
q=r-1
s=B.a.T(d0.gK()*d0.gI(),2)
p=new Uint8Array(s)
s=J.a1(B.d.gu(p),0,null)
o=new A.aa(s)
n=new A.aa(J.a1(B.d.gu(p),0,null))
m=new A.aa(J.a1(B.d.gu(p),0,null))
l=new A.aa(J.a1(B.d.gu(p),0,null))
k=new A.aa(J.a1(B.d.gu(p),0,null))
for(j=s.$flags|0,i=t.j,h=0;h<r;++h)for(g=0;g<r;++g){f=A.to(d0,g,h)
o.b=A.ad(g,h)<<1>>>0
o.aL()
o.c=!1
e=o.aY()
d=o.b+1
j&2&&A.b(s)
if(!(d<s.length))return A.a(s,d)
s[d]=e
e=i.a(f.a)
c=e.a
if(!(c>=0&&c<256))return A.a(B.M,c)
b=B.M[c]
c=e.b
if(!(c>=0&&c<256))return A.a(B.M,c)
a=B.M[c]
e=e.c
if(!(e>=0&&e<256))return A.a(B.K,e)
o.d=(b<<9|a<<4|B.K[e])>>>0
s[d]=o.aY()
o.e=!0
s[d]=o.aY()
e=i.a(f.b)
c=e.a
if(!(c>=0&&c<256))return A.a(B.x,c)
b=B.x[c]
c=e.b
if(!(c>=0&&c<256))return A.a(B.x,c)
a=B.x[c]
e=e.c
if(!(e>=0&&e<256))return A.a(B.x,e)
o.f=(b<<10|a<<5|B.x[e])>>>0
s[d]=o.aY()
o.r=!1
s[d]=o.aY()}for(h=0,a0=0;h<r;++h,a0+=4)for(g=0,a1=0;g<r;++g,a1+=4){for(a2=0,a3=0,a4=0;a4<4;++a4){a5=(h+(a4<2?-1:0)&q)>>>0
a6=(a5+1&q)>>>0
for(i=a0+a4,a7=0;a7<4;++a7){a8=(g+(a7<2?-1:0)&q)>>>0
a9=(a8+1&q)>>>0
n.b=A.ad(a8,a5)<<1>>>0
n.aL()
m.b=A.ad(a9,a5)<<1>>>0
m.aL()
l.b=A.ad(a8,a6)<<1>>>0
l.aL()
k.b=A.ad(a9,a6)<<1>>>0
k.aL()
e=n.bZ()
if(!(a2>=0&&a2<16))return A.a(B.h,a2)
d=B.h[a2][0]
c=e.a
b0=e.b
e=e.c
b1=m.bZ()
b2=B.h[a2][1]
b3=b1.a
b4=b1.b
b1=b1.c
b5=l.bZ()
b6=B.h[a2][2]
b7=b5.a
b8=b5.b
b5=b5.c
b9=k.bZ()
c0=B.h[a2][3]
b7=c*d+b3*b2+b7*b6+b9.a*c0
b8=b0*d+b4*b2+b8*b6+b9.b*c0
c0=e*d+b1*b2+b5*b6+b9.c*c0
b9=n.c_()
b6=B.h[a2][0]
b5=b9.a
b2=b9.b
b9=b9.c
b1=m.c_()
d=B.h[a2][1]
e=b1.a
b4=b1.b
b1=b1.c
b0=l.c_()
b3=B.h[a2][2]
c=b0.a
c1=b0.b
b0=b0.c
c2=k.c_()
c3=B.h[a2][3]
c4=c2.a
c5=c2.b
c2=c2.c
c6=d0.a
c7=c6==null?null:c6.R(a1+a7,i,null)
if(c7==null)c7=new A.F()
e=b5*b6+e*d+c*b3+c4*c3-b7
c5=b2*b6+b4*d+c1*b3+c5*c3-b8
c3=b9*b6+b1*d+b0*b3+c2*c3-c0
c8=((B.b.h(c7.gq())*16-b7)*e+(B.b.h(c7.gv())*16-b8)*c5+(B.b.h(c7.gB())*16-c0)*c3)*16
c9=e*e+c5*c5+c3*c3
if(c8>3*c9)++a3
if(c8>8*c9)++a3
if(c8>13*c9)++a3
a3=(a3>>>2|a3<<30)>>>0;++a2}}o.b=A.ad(g,h)<<1>>>0
o.aL()
i=o.b
j&2&&A.b(s)
if(!(i<s.length))return A.a(s,i)
s[i]=a3}return p},
mV(c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1
if(c2.gK()!==c2.gI())throw A.e(A.k("PVRTC requires a square image."))
s=c2.gK()
if((s&s-1)>>>0!==0)throw A.e(A.k(u.b))
r=B.a.T(c2.gK(),4)
q=r-1
s=B.a.T(c2.gK()*c2.gI(),2)
p=new Uint8Array(s)
s=J.a1(B.d.gu(p),0,null)
o=new A.aa(s)
n=new A.aa(J.a1(B.d.gu(p),0,null))
m=new A.aa(J.a1(B.d.gu(p),0,null))
l=new A.aa(J.a1(B.d.gu(p),0,null))
k=new A.aa(J.a1(B.d.gu(p),0,null))
for(j=t.V,i=s.$flags|0,h=0,g=0;h<r;++h,g+=4)for(f=0,e=0;f<r;++f,e+=4){d=A.tp(c2,e,g)
o.b=A.ad(f,h)<<1>>>0
o.aL()
o.c=!1
c=o.aY()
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
s[b]=o.aY()
o.e=!0
s[b]=o.aY()}else{if(!(a>=0&&a<256))return A.a(B.K,a)
a2=B.K[a]
if(!(a1>=0&&a1<256))return A.a(B.K,a1)
a3=B.K[a1]
if(!(c>=0&&c<256))return A.a(B.az,c)
o.d=(a0<<11|a2<<7|a3<<3|B.az[c])>>>0
s[b]=o.aY()
o.e=!1
s[b]=o.aY()}c=j.a(d.b)
a=c.d
if(!(a>=0&&a<256))return A.a(B.bC,a)
a0=B.bC[a]
a=c.a
a1=c.b
c=c.c
if(a0===7){if(!(a>=0&&a<256))return A.a(B.x,a)
a2=B.x[a]
if(!(a1>=0&&a1<256))return A.a(B.x,a1)
a3=B.x[a1]
if(!(c>=0&&c<256))return A.a(B.x,c)
o.f=(a2<<10|a3<<5|B.x[c])>>>0
s[b]=o.aY()
o.r=!0
s[b]=o.aY()}else{if(!(a>=0&&a<256))return A.a(B.Y,a)
a2=B.Y[a]
if(!(a1>=0&&a1<256))return A.a(B.Y,a1)
a3=B.Y[a1]
if(!(c>=0&&c<256))return A.a(B.Y,c)
o.f=(a0<<12|a2<<8|a3<<4|B.Y[c])>>>0
s[b]=o.aY()
o.r=!1
s[b]=o.aY()}}for(h=0,g=0;h<r;++h,g+=4)for(f=0,e=0;f<r;++f,e+=4){for(a4=0,a5=0,a6=0;a6<4;++a6){a7=(h+(a6<2?-1:0)&q)>>>0
a8=(a7+1&q)>>>0
for(j=g+a6,a9=0;a9<4;++a9){b0=(f+(a9<2?-1:0)&q)>>>0
b1=(b0+1&q)>>>0
n.b=A.ad(b0,a7)<<1>>>0
n.aL()
m.b=A.ad(b1,a7)<<1>>>0
m.aL()
l.b=A.ad(b0,a8)<<1>>>0
l.aL()
k.b=A.ad(b1,a8)<<1>>>0
k.aL()
c=n.c0()
if(!(a4>=0&&a4<16))return A.a(B.h,a4)
b=B.h[a4][0]
a=c.a
a1=c.b
b2=c.c
c=c.d
b3=m.c0()
b4=B.h[a4][1]
b4=new A.T(a*b,a1*b,b2*b,c*b).ak(0,new A.T(b3.a*b4,b3.b*b4,b3.c*b4,b3.d*b4))
b3=l.c0()
b=B.h[a4][2]
b=b4.ak(0,new A.T(b3.a*b,b3.b*b,b3.c*b,b3.d*b))
b3=k.c0()
b4=B.h[a4][3]
b5=b.ak(0,new A.T(b3.a*b4,b3.b*b4,b3.c*b4,b3.d*b4))
b4=n.c1()
b3=B.h[a4][0]
b=b4.a
c=b4.b
b2=b4.c
b4=b4.d
a1=m.c1()
a=B.h[a4][1]
a=new A.T(b*b3,c*b3,b2*b3,b4*b3).ak(0,new A.T(a1.a*a,a1.b*a,a1.c*a,a1.d*a))
a1=l.c1()
b3=B.h[a4][2]
b3=a.ak(0,new A.T(a1.a*b3,a1.b*b3,a1.c*b3,a1.d*b3))
a1=k.c1()
a=B.h[a4][3]
b6=b3.ak(0,new A.T(a1.a*a,a1.b*a,a1.c*a,a1.d*a))
a=c2.a
b7=a==null?null:a.R(e+a9,j,null)
if(b7==null)b7=new A.F()
a2=A.m(b7.gq())
a3=A.m(b7.gv())
b8=A.m(b7.gB())
a0=A.m(b7.gA())
b9=b6.eP(0,b5)
c0=new A.T(a2*16,a3*16,b8*16,a0*16).eP(0,b5).i0(b9)*16
c1=b9.i0(b9)
if(c0>3*c1)++a5
if(c0>8*c1)++a5
if(c0>13*c1)++a5
a5=(a5>>>2|a5<<30)>>>0;++a4}}o.b=A.ad(f,h)<<1>>>0
o.aL()
j=o.b
i&2&&A.b(s)
if(!(j<s.length))return A.a(s,j)
s[j]=a5}return p}}
A.kI.prototype={
$2(a,b){var s=this.a.aO(this.b+a,this.c+b)
return new A.b8(A.m(s.gq()),A.m(s.gv()),A.m(s.gB()))},
$S:30}
A.kJ.prototype={
$2(a,b){var s=this.a.aO(this.b+a,this.c+b)
return new A.T(A.m(s.gq()),A.m(s.gv()),A.m(s.gB()),A.m(s.gA()))},
$S:31}
A.fj.prototype={
bv(a){var s,r,q=this
if(a.c-a.d<18)return
q.a=a.F()
q.b=a.F()
s=a.F()
if(s<12){if(!(s>=0))return A.a(B.c0,s)
r=B.c0[s]}else r=B.aE
q.c=r
a.p()
q.e=a.p()
q.f=a.F()
a.p()
a.p()
q.x=a.p()
q.y=a.p()
q.z=a.F()
r=a.F()
q.Q=r
q.at=r>>>4&3},
i9(){var s=this,r=s.z
if(r!==8&&r!==16&&r!==24&&r!==32)return!1
r=s.c
if(r===B.N||r===B.O){if(s.e>256||s.b!==1)return!1
r=s.f
if(r!==16&&r!==24&&r!==32)return!1}else if(s.b===1)return!1
return!0},
$iN:1}
A.aE.prototype={
aa(){return"TgaImageType."+this.b}}
A.kO.prototype={
bf(a,b){return A.O(new A.kQ(this,a,b),t.H)},
mh(a,b){if(this.aK(a)==null)return null
return this.aw(0)},
aK(a){return A.O(new A.kR(this,a),t._)},
mk(a){var s,r,q,p,o=this
o.a=new A.fj(B.aE)
s=A.w(a,!1,null,0)
o.b=s
r=s.ae(18)
o.a.bv(r)
s=o.a
if(!s.i9()||s.x<1||s.y<1)return null
q=o.b
q.d+=s.a
p=s.c
if(p===B.N||p===B.O)s.as=q.ae(s.e*B.a.j(s.f,3)).X()
s=o.a
s.ax=o.b.d
return s},
aw(a){return A.O(new A.kP(this,a),t.H)},
mi(a){var s,r=this,q=r.a
if(q==null)return null
A.au(q.x,q.y,r.c,!1)
q=r.a.c
if(q===B.cJ)s=r.fp()
else if(q===B.cI||q===B.O)s=r.mj()
else s=q===B.N?r.fp():null
if(s==null)return null
switch(r.a.at){case 1:return A.iX(s)
case 2:return A.nZ(s)
case 3:return A.qb(s)}return s},
fk(a,b){var s,r,q,p,o,n,m,l=this,k=A.w(a,!1,null,0),j=l.a.f
if(j===16){j=l.b
j===$&&A.c("input")
s=j.p()
r=s>>>7&248
q=s>>>2&248
p=(s&31)<<3
o=(s&32768)!==0?0:255
for(n=0;n<l.a.e;++n){b.bE(n,r)
b.bD(n,q)
b.bC(n,p)
b.bB(n,o)}}else{m=j===32
for(n=0;n<l.a.e;++n){p=J.d(k.a,k.d++)
q=J.d(k.a,k.d++)
r=J.d(k.a,k.d++)
o=m?J.d(k.a,k.d++):255
b.bE(n,r)
b.bD(n,q)
b.bC(n,p)
b.bB(n,o)}}},
mj(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c=e.a,b=c.z,a=b===16,a0=a||b===32,a1=c.x,a2=c.y,a3=a0?4:3
c=c.c
s=A.Q(d,d,B.e,0,B.j,a2,d,0,a3,d,B.e,a1,c===B.N||c===B.O)
c=s.a
if((c==null?d:c.gO())!=null){c=e.a.as
c.toString
a1=s.a
a1=a1==null?d:a1.gO()
a1.toString
e.fk(c,a1)}r=s.gK()
q=s.gI()-1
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
if(a1!=null)a1.aQ(p,q,l)
if(j>=r){--q
if(q<0){p=m
break}p=0}else p=j}}else{a1=e.b
if(a){i=a1.p()
l=i>>>7&248
h=i>>>2&248
g=(i&31)<<3
f=(i&32768)!==0?0:255
for(k=0;k<n;++k){j=p+1
a1=s.a
if(a1!=null)a1.am(p,q,l,h,g,f)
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
if(a1!=null)a1.am(p,q,l,h,g,f)
if(j>=r){--q
if(q<0){p=m
break}p=0}else p=j}}}else if(c)for(k=0;k<n;++k){a1=e.b
l=J.d(a1.a,a1.d++)
j=p+1
a1=s.a
if(a1!=null)a1.aQ(p,q,l)
if(j>=r){--q
if(q<0){p=m
break}p=0}else p=j}else if(a)for(k=0;k<n;++k){i=e.b.p()
f=(i&32768)!==0?0:255
j=p+1
a1=s.a
if(a1!=null)a1.am(p,q,i>>>7&248,i>>>2&248,(i&31)<<3,f)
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
if(a1!=null)a1.am(p,q,l,h,g,f)
if(j>=r){--q
if(q<0){p=m
break}p=0}else p=j}if(p>=r){--q
if(q<0)break
p=0}}return s},
fp(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.b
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
m=A.Q(c,c,B.e,0,B.j,o,c,0,n,c,B.e,p,s===B.N||s===B.O)
s=d.a
p=s.c
if(p===B.N||p===B.O){s=s.as
s.toString
p=m.a
p=p==null?c:p.gO()
p.toString
d.fk(s,p)}if(r===8)for(l=m.gI()-1;l>=0;--l){k=0
for(;;){b=m.a
b=b==null?c:b.a
if(!(k<(b==null?0:b)))break
b=d.b
j=J.d(b.a,b.d++)
b=m.a
if(b!=null)b.aQ(k,l,j);++k}}else if(b)for(l=m.gI()-1;l>=0;--l){k=0
for(;;){b=m.a
b=b==null?c:b.a
if(!(k<(b==null?0:b)))break
i=d.b.p()
h=(i&32768)!==0?0:255
b=m.a
if(b!=null)b.am(k,l,i>>>7&248,i>>>2&248,(i&31)<<3,h);++k}}else for(l=m.gI()-1;l>=0;--l){k=0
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
if(b!=null)b.am(k,l,e,f,g,h);++k}}return m}}
A.kQ.prototype={
$0(){return this.a.mh(this.b,this.c)},
$S:1}
A.kR.prototype={
$0(){return this.a.mk(this.b)},
$S:5}
A.kP.prototype={
$0(){return this.a.mi(this.b)},
$S:1}
A.kS.prototype={
bJ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
A.c4(a)
if(a.gL()!==B.e)a=a.aS(B.e)
s=a.a
s=s==null?b:s.gO()
r=s==null?b:s.b
if(r==null)r=a.ga0()
q=r===4||r===2
p=q?4:3
o=a.gK()
n=a.gI()
m=A.a_(!0,18+o*n*p)
l=A.H(18,0,!1,t.p)
B.c.i(l,2,2)
B.c.i(l,12,o&255)
B.c.i(l,13,B.a.j(o,8)&255)
B.c.i(l,14,n&255)
B.c.i(l,15,B.a.j(n,8)&255)
B.c.i(l,16,q?32:24)
m.a4(l)
s=o*p
k=new Uint8Array(s)
if(!a.gai()){j=a.X()
i=a.a.gaq()
for(h=n-1;h>=0;--h){A.tu(j,h*i,r,k,p)
m.a4(k)}}else for(h=n-1,g=b;h>=0;--h){f=a.a
g=f==null?b:f.R(0,h,g)
if(g==null)g=new A.F()
for(e=0,d=0;e<o;++e,g.H()){c=d+1
f=B.b.h(g.gB())
if(!(d<s))return A.a(k,d)
k[d]=f
d=c+1
f=B.b.h(g.gv())
if(!(c<s))return A.a(k,c)
k[c]=f
c=d+1
f=B.b.h(g.gq())
if(!(d<s))return A.a(k,d)
k[d]=f
if(q){d=c+1
f=B.b.h(g.gA())
if(!(c<s))return A.a(k,c)
k[c]=f}else d=c}m.a4(k)}return J.C(B.d.gu(m.c),0,m.a)}}
A.kT.prototype={
aA(a){var s,r,q,p,o,n=this
if(a===0)return 0
if(n.c===0){n.c=8
n.b=n.a.F()}for(s=n.a,r=0;q=n.c,a>q;){p=B.a.W(r,q)
o=n.b
if(!(q>=0&&q<9))return A.a(B.E,q)
r=p+(o&B.E[q])
a-=q
n.c=8
n.b=J.d(s.a,s.d++)}if(a>0){if(q===0){n.c=8
n.b=s.F()}s=B.a.W(r,a)
q=n.b
p=n.c-a
q=B.a.aR(q,p)
if(!(a<9))return A.a(B.E,a)
r=s+(q&B.E[a])
n.c=p}return r}}
A.ii.prototype={
E(a){var s=this,r=s.a,q=$.mY().k(0,r)
if(q!=null)return q.a+": "+s.b.E(0)+" "+s.c
return"<"+r+">: "+s.b.E(0)+" "+s.c},
bg(){var s,r,q,p,o,n,m=this,l=m.e
if(l!=null)return l
l=m.f
s=m.d
l.d=s
r=m.c
q=m.b
p=q!==B.f
if(p){o=q.a
if(!(o<14))return A.a(B.r,o)
o=B.r[o]}else o=0
if(r*o>l.c-s)throw A.e(A.k("Invalid TIFF tag "+m.a+" count: "+r))
if(p){s=q.a
if(!(s<14))return A.a(B.r,s)
s=B.r[s]}else s=0
n=l.ae(r*s)
switch(q.a){case 1:return m.e=new A.bk(new Uint8Array(A.o(n.ae(r).X())))
case 2:return m.e=new A.cK(r===0?"":n.aB(r-1))
case 7:return m.e=new A.bk(new Uint8Array(A.o(n.ae(r).X())))
case 3:return m.e=A.oU(n,r)
case 4:return m.e=A.oP(n,r)
case 5:return m.e=A.oQ(n,r)
case 11:return m.e=A.oV(n,r)
case 12:return m.e=A.oO(n,r)
case 6:return m.e=new A.by(new Int8Array(A.o(J.mZ(B.d.gu(n.X()),0,r))))
case 8:return m.e=A.oT(n,r)
case 9:return m.e=A.oR(n,r)
case 10:return m.e=A.oS(n,r)
case 13:case 0:return null}}}
A.kY.prototype={
mN(a,b,c,d){var s,r,q,p=this
p.r=b
p.x=p.w=0
s=B.a.T(p.a+7,8)
for(r=0,q=0;q<d;++q){p.e_(a,r,c)
r+=s}},
e_(a,b,c){var s,r,q,p,o,n,m,l,k=this
k.d=0
for(s=k.a,r=!0;c<s;){while(r){q=k.c7(10)
if(!(q<1024))return A.a(B.aw,q)
p=B.aw[q]
o=B.a.j(p,1)&15
if(o===12){q=(q<<2&12|k.bh(2))>>>0
if(!(q<16))return A.a(B.L,q)
p=B.L[q]
n=B.a.j(p,1)
c+=B.a.j(p,4)&4095
k.aU(4-(n&7))}else if(o===0)throw A.e(A.k("TIFFFaxDecoder0"))
else if(o===15)throw A.e(A.k("TIFFFaxDecoder1"))
else{c+=B.a.j(p,5)&2047
k.aU(10-o)
if((p&1)===0){B.c.i(k.f,k.d++,c)
r=!1}}}if(c===s){if(k.z===2)if(k.w!==0){s=k.x
s.toString
k.x=s+1
k.w=0}break}while(!r){q=k.bh(4)
if(!(q<16))return A.a(B.an,q)
p=B.an[q]
m=p>>>5&2047
l=!0
if(m===100){q=k.c7(9)
if(!(q<512))return A.a(B.ar,q)
p=B.ar[q]
o=B.a.j(p,1)&15
m=B.a.j(p,5)&2047
if(o===12){k.aU(5)
q=k.bh(4)
if(!(q<16))return A.a(B.L,q)
p=B.L[q]
n=B.a.j(p,1)
m=B.a.j(p,4)&4095
k.bm(a,b,c,m)
c+=m
k.aU(4-(n&7))}else if(o===15)throw A.e(A.k("TIFFFaxDecoder2"))
else{k.bm(a,b,c,m)
c+=m
k.aU(9-o)
if((p&1)===0){B.c.i(k.f,k.d++,c)
r=l}}}else{if(m===200){q=k.bh(2)
if(!(q<4))return A.a(B.am,q)
p=B.am[q]
m=p>>>5&2047
k.bm(a,b,c,m)
c+=m
k.aU(2-(p>>>1&15))
B.c.i(k.f,k.d++,c)}else{k.bm(a,b,c,m)
c+=m
k.aU(4-(p>>>1&15))
B.c.i(k.f,k.d++,c)}r=l}}if(c===s){if(k.z===2)if(k.w!==0){s=k.x
s.toString
k.x=s+1
k.w=0}break}}B.c.i(k.f,k.d++,c)},
mO(a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
a0.r=a2
a0.z=3
a0.x=a0.w=0
s=a0.a
r=B.a.T(s+7,8)
q=A.H(2,null,!1,t.w)
a0.at=a5&1
a0.as=a5>>>2&1
if(a0.fW()!==1)throw A.e(A.k("TIFFFaxDecoder3"))
a0.e_(a1,0,a3)
for(p=r,o=1;o<a4;++o){if(a0.fW()===0){n=a0.e
a0.e=a0.f
a0.f=n
a0.y=0
m=a3
l=-1
k=!0
j=0
for(;;){m.toString
if(!(m<s))break
a0.fE(l,k,q)
i=q[0]
h=q[1]
g=a0.bh(7)
if(!(g<128))return A.a(B.au,g)
g=B.au[g]&255
f=g>>>3&15
e=g&7
if(f===0){if(!k){h.toString
a0.bm(a1,p,m,h-m)}a0.aU(7-e)
m=h
l=m}else if(f===1){a0.aU(7-e)
d=j+1
c=d+1
if(k){m+=a0.di()
B.c.i(a0.f,j,m)
b=a0.dh()
a0.bm(a1,p,m,b)
m+=b
B.c.i(a0.f,d,m)}else{b=a0.dh()
a0.bm(a1,p,m,b)
m+=b
B.c.i(a0.f,j,m)
m+=a0.di()
B.c.i(a0.f,d,m)}j=c
l=m}else{if(f<=8){i.toString
a=i+(f-5)
d=j+1
B.c.i(a0.f,j,a)
k=!k
if(k)a0.bm(a1,p,m,a-m)
a0.aU(7-e)}else throw A.e(A.k("TIFFFaxDecoder4"))
m=a
j=d
l=m}}B.c.i(a0.f,j,m)
a0.d=j+1}else a0.e_(a1,p,a3)
p+=r}},
mT(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
a4.r=a6
a4.z=4
a4.x=a4.w=0
s=a4.a
r=B.a.T(s+7,8)
q=A.H(2,null,!1,t.w)
p=a4.f
a4.d=0
a4.d=1
B.c.i(p,0,s)
B.c.i(p,a4.d++,s)
for(o=0,n=0;n<a8;++n){m=a4.e
a4.e=a4.f
a4.f=m
a4.y=0
l=a7
k=-1
j=!0
i=0
for(;;){l.toString
if(!(l<s))break
a4.fE(k,j,q)
h=q[0]
g=q[1]
f=a4.bh(7)
if(!(f<128))return A.a(B.au,f)
f=B.au[f]&255
e=f>>>3&15
d=f&7
if(e===0){if(!j){g.toString
a4.bm(a5,o,l,g-l)}a4.aU(7-d)
l=g
k=l}else if(e===1){a4.aU(7-d)
c=i+1
b=c+1
if(j){l+=a4.di()
B.c.i(m,i,l)
a=a4.dh()
a4.bm(a5,o,l,a)
l+=a
B.c.i(m,c,l)}else{a=a4.dh()
a4.bm(a5,o,l,a)
l+=a
B.c.i(m,i,l)
l+=a4.di()
B.c.i(m,c,l)}i=b
k=l}else if(e<=8){h.toString
a0=h+(e-5)
c=i+1
B.c.i(m,i,a0)
j=!j
if(j)a4.bm(a5,o,l,a0-l)
a4.aU(7-d)
l=a0
i=c
k=l}else if(e===11){if(a4.bh(3)!==7)throw A.e(A.k("TIFFFaxDecoder5"))
for(a1=0,a2=!1;!a2;j=a3){while(a4.bh(1)!==1)++a1
if(a1>5){a1-=6
if(!j&&a1>0){c=i+1
B.c.i(m,i,l)
i=c}l+=a1
if(a1>0)j=!0
a3=a4.bh(1)===0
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
a4.bm(a5,o,l,1);++l
i=c}}}else throw A.e(A.k("TIFFFaxDecoder5 "+e))}B.c.i(m,i,l)
a4.d=i+1
o+=r}},
di(){var s,r,q,p,o,n,m=this
for(s=0,r=!0;r;){q=m.c7(10)
if(!(q<1024))return A.a(B.aw,q)
p=B.aw[q]
o=B.a.j(p,1)&15
if(o===12){q=(q<<2&12|m.bh(2))>>>0
if(!(q<16))return A.a(B.L,q)
p=B.L[q]
n=B.a.j(p,1)
s+=B.a.j(p,4)&4095
m.aU(4-(n&7))}else if(o===0)throw A.e(A.k("TIFFFaxDecoder0"))
else if(o===15)throw A.e(A.k("TIFFFaxDecoder1"))
else{s+=B.a.j(p,5)&2047
m.aU(10-o)
if((p&1)===0)r=!1}}return s},
dh(){var s,r,q,p,o,n,m,l=this
for(s=0,r=!1;!r;){q=l.bh(4)
if(!(q<16))return A.a(B.an,q)
p=B.an[q]
o=p>>>5&2047
if(o===100){q=l.c7(9)
if(!(q<512))return A.a(B.ar,q)
p=B.ar[q]
n=B.a.j(p,1)&15
m=B.a.j(p,5)
if(n===12){l.aU(5)
q=l.bh(4)
if(!(q<16))return A.a(B.L,q)
p=B.L[q]
m=B.a.j(p,1)
s+=B.a.j(p,4)&4095
l.aU(4-(m&7))}else if(n===15)throw A.e(A.k("TIFFFaxDecoder2"))
else{s+=m&2047
l.aU(9-n)
if((p&1)===0)r=!0}}else{if(o===200){q=l.bh(2)
if(!(q<4))return A.a(B.am,q)
p=B.am[q]
s+=p>>>5&2047
l.aU(2-(p>>>1&15))}else{s+=o
l.aU(4-(p>>>1&15))}r=!0}}return s},
fW(){var s,r,q=this,p="TIFFFaxDecoder8",o=q.as
if(o===0){if(q.c7(12)!==1)throw A.e(A.k("TIFFFaxDecoder6"))}else if(o===1){o=q.w
o.toString
s=8-o
if(q.c7(s)!==0)throw A.e(A.k(p))
if(s<4)if(q.c7(8)!==0)throw A.e(A.k(p))
while(r=q.c7(8),r!==1)if(r!==0)throw A.e(A.k(p))}if(q.at===0)return 1
else return q.bh(1)},
fE(a,b,c){var s,r,q,p,o,n,m=this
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
break}}n=o+1
if(n<r){if(!(n<q))return A.a(s,n)
B.c.i(c,1,s[n])}},
bm(a,b,c,d){var s,r,q,p,o,n=8*b+A.m(c),m=n+d,l=B.a.j(n,3),k=n&7
if(k>0){s=B.a.W(1,7-k)
r=J.d(a.a,a.d+l)
for(;;){if(!(s>0&&n<m))break
r=(r|s)>>>0
s=s>>>1;++n}a.i(0,l,r)}l=B.a.j(n,3)
for(q=m-7;n<q;l=p){p=l+1
J.a0(a.a,a.d+l,255)
n+=8}while(n<m){l=B.a.j(n,3)
q=J.d(a.a,a.d+l)
o=B.a.W(1,7-(n&7))
J.a0(a.a,a.d+l,(q|o)>>>0);++n}},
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
n=B.a1[J.d(e.a,e.d+(q+2))&255]}}}else throw A.e(A.k("TIFFFaxDecoder7"))
e=f.w
e.toString
l=8-e
k=a-l
if(k>8){j=k-8
i=8}else{i=k
j=0}e=f.x
e.toString
e=f.x=e+1
if(!(l>=0&&l<9))return A.a(B.E,l)
h=B.a.W(m&B.E[l],k)
if(!(i>=0))return A.a(B.a_,i)
g=B.a.a3(o&B.a_[i],8-i)
if(j!==0){g=B.a.W(g,j)
if(!(j<9))return A.a(B.a_,j)
g|=B.a.a3(n&B.a_[j],8-j)
f.x=e+1
f.w=j}else if(i===8){f.w=0
f.x=e+1}else f.w=i
return(h|g)>>>0},
bh(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.r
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
o=B.a1[J.d(h.a,h.d+(q+1))&255]}}else throw A.e(A.k("TIFFFaxDecoder7"))
h=i.w
h.toString
m=8-h
l=a-m
k=m-a
if(k>=0){if(!(m>=0&&m<9))return A.a(B.E,m)
j=B.a.a3(n&B.E[m],k)
h+=a
i.w=h
if(h===8){i.w=0
h=i.x
h.toString
i.x=h+1}}else{if(!(m>=0&&m<9))return A.a(B.E,m)
j=B.a.W(n&B.E[m],-k)
if(!(l>=0&&l<9))return A.a(B.a_,l)
j=(j|B.a.a3(o&B.a_[l],8-l))>>>0
h=i.x
h.toString
i.x=h+1
i.w=l}return j},
aU(a){var s,r=this,q=r.w
q.toString
s=q-a
if(s<0){q=r.x
q.toString
r.x=q-1
r.w=8+s}else r.w=s}}
A.ij.prototype={
j9(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=null,a2=A.v(a4,a1,0),a3=a4.p()
for(s=a0.a,r=0;r<a3;++r){q=a4.p()
p=a4.p()
o=a4.l()
if(p>13){a4.d+=4
continue}n=B.bX[p]
if(o*B.r[p]>4)m=a4.l()
else{m=a4.d
a4.d=m+4}l=new A.ii(q,n,o,m,a2)
s.i(0,q,l)
if(q===256){k=l.bg()
k=k==null?a1:k.h(0)
a0.b=k==null?0:k}else if(q===257){k=l.bg()
k=k==null?a1:k.h(0)
a0.c=k==null?0:k}else if(q===262){j=l.bg()
i=j==null?a1:j.h(0)
if(i==null)i=17
if(i<17){if(!(i>=0))return A.a(B.bS,i)
a0.d=B.bS[i]}else a0.d=B.b3}else if(q===259){k=l.bg()
k=k==null?a1:k.h(0)
a0.e=k==null?0:k}else if(q===258){k=l.bg()
k=k==null?a1:k.h(0)
a0.f=k==null?0:k}else if(q===277){k=l.bg()
k=k==null?a1:k.h(0)
a0.r=k==null?0:k}else if(q===317){k=l.bg()
k=k==null?a1:k.h(0)
a0.Q=k==null?0:k}else if(q===339){k=l.bg()
j=k==null?a1:k.h(0)
if(j==null)j=0
if(!(j>=0&&j<4))return A.a(B.bW,j)
a0.x=B.bW[j]}else if(q===320){j=l.bg()
if(j!=null){k=J.qY(B.d.gu(j.bp()))
a0.ok=k
a0.p1=0
k=k.length/3|0
a0.p2=k
a0.p3=k*2}}}k=a0.ok
h=k!=null
if(h&&a0.d===B.b4)a0.r=1
if(a0.b===0||a0.c===0)return
if(h&&a0.f===8){g=k.length
for(h=k.$flags|0,r=0;r<g;++r){f=k[r]
h&2&&A.b(k)
k[r]=f>>>8}}if(a0.d===B.a4)a0.z=!0
a0.w=a0.r
if(s.ad(324)){a0.cx=!0
a0.cy=a0.c8(322)
a0.db=a0.c8(323)
a0.dx=a0.dw(324)
a0.dy=a0.dw(325)}else{a0.cx=!1
a0.cy=a0.cQ(322,a0.b)
if(!s.ad(278))k=a0.db=a0.cQ(323,a0.c)
else{e=a0.c8(278)
if(e===-1){k=a0.c
a0.db=k}else{a0.db=e
k=e}}h=a0.c
if(k>h)a0.db=h
a0.dx=a0.dw(273)
a0.dy=a0.dw(279)}k=a0.b
h=a0.cy
a0.fr=B.a.U(k+h-1,h)
h=a0.c
k=a0.db
a0.fx=B.a.U(h+k-1,k)
a0.go=a0.cQ(266,1)
a0.id=a0.c8(292)
a0.k1=a0.c8(293)
a0.c8(338)
a0.k3=a0.cQ(284,1)
switch(a0.d.a){case 0:case 1:s=a0.f
if(s===1&&a0.r===1)a0.y=B.b2
else if(s===4&&a0.r===1)a0.y=B.lY
else if(B.a.a7(s,8)===0){s=a0.r
if(s===1)a0.y=B.lZ
else if(s===2)a0.y=B.m_
else a0.y=B.aa}break
case 2:if(B.a.a7(a0.f,8)===0){s=a0.r
if(s===3)a0.y=B.cK
else if(s===4)a0.y=B.m1
else a0.y=B.aa}break
case 3:s=!1
if(a0.r===1)if(a0.ok!=null){s=a0.f
s=s===4||s===8||s===16}if(s)a0.y=B.m0
break
case 4:if(a0.f===1&&a0.r===1)a0.y=B.b2
break
case 6:a0.at=a0.as=2
k=s.k(0,530)
d=k==null?a1:k.bg()
if(d!=null&&d.gt(d)>=2){a0.as=d.h(0)
a0.at=d.aj(0,1)}k=s.k(0,532)
c=k==null?a1:k.bg()
if(c!=null&&c.gt(c)>=6)for(k=a0.ax,r=0;r<6;++r)B.c.i(k,r,c.cF(0,r))
s=s.k(0,529)
b=s==null?a1:s.bg()
if(b!=null&&b.gt(b)>=3)for(s=a0.ay,r=0;r<3;++r)B.c.i(s,r,b.cF(0,r))
s=a0.e
if((s===7||s===6)&&a0.f===8&&a0.r===3)a0.y=B.cK
else{s=a0.as
if(s===1||s===2||s===4){k=a0.at
a=k===1||k===2||k===4}else a=!1
if(a0.f===8&&a0.r===3&&a)a0.y=B.cL
else if(s*a0.at===1)a0.y=B.aa}break
case 5:if(B.a.a7(a0.f,8)===0)a0.y=B.aa
s=a0.r
if(s===4)a0.w=3
else if(s===5)a0.w=4
break
default:if(B.a.a7(a0.f,8)===0)a0.y=B.aa
break}},
cC(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=null,a2=a0.x,a3=a2===B.a3,a4=a2===B.i
a2=a0.f
if(a2===1)s=B.A
else if(a2===2)s=B.w
else{if(a2===4)a2=B.B
else if(a3&&a2===16)a2=B.H
else if(a3&&a2===32)a2=B.I
else if(a3&&a2===64)a2=B.Q
else if(a4&&a2===8)a2=B.U
else if(a4&&a2===16)a2=B.V
else if(a4&&a2===32)a2=B.W
else if(a2===16)a2=B.m
else a2=a2===32?B.R:B.e
s=a2}r=a0.ok!=null&&a0.d===B.b4
q=r?3:a0.w
a2=a0.b
p=A.Q(a1,a1,s,0,B.j,a0.c,a1,0,q,a1,s,a2,r)
if(r){a2=p.a
a2=a2==null?a1:a2.gO()
a2.toString
o=a0.ok
n=o.length
m=n/3|0
l=a0.p1
l===$&&A.c("colorMapRed")
k=a0.p2
k===$&&A.c("colorMapGreen")
j=a0.p3
j===$&&A.c("colorMapBlue")
for(i=j,h=k,g=l,f=0;f<m;++f,++g,++h,++i){if(i>=n)break
if(!(g<n))return A.a(o,g)
l=o[g]
if(!(h<n))return A.a(o,h)
a2.b7(f,l,o[h],o[i])}}if(a0.e===6){e=a0.lc(a5)
if(e!=null){d=A.p1(!1,a0.b*a0.c).cC(e)
if(d!=null)a0.fN(d,p,0,0,Math.min(a0.b,d.gK()),Math.min(a0.c,d.gI()))
return p}}if(a0.k3===2&&a0.e===7){a0.kb(a5,p)
return p}c=0
b=0
for(;;){a2=a0.fx
a2===$&&A.c("tilesY")
if(!(c<a2))break
a=0
for(;;){a2=a0.fr
a2===$&&A.c("tilesX")
if(!(a<a2))break
a0.ki(a5,p,a,c);++a;++b}++c}return p},
lc(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=null,a1=a.c8(513),a2=a.c8(514),a3=a.dx,a4=a.dy,a5=a7.a,a6=!0
if(!a.cx)if(a1>0)if(a2>=4)if(a1+a2<=J.aT(a5))if(a3!=null)if(a4!=null){a6=a3.length
a6=a6===0||a4.length<a6}if(a6)return a0
s=a1+a2
a6=J.b0(a5)
if(a6.k(a5,a1)!==255||a6.k(a5,a1+1)!==216)return a0
r=a1+2
q=1
p=1
o=!1
for(;;){if(!(r+4<=s&&a6.k(a5,r)===255))break
n=a6.k(a5,r+1)
if(n===217)break
if(n===218)return new Uint8Array(A.o(a6.bF(a5,a1,s)))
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
if(m+a4[i]<=a6.gt(a5)){if(!(i<a4.length))return A.a(a4,i)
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
b=new A.iz(A.j([],t.h))
b.C(0,a6.bF(a5,a1,r))
m=c!==0
if(m)b.C(0,A.j([255,221,0,4,B.a.j(c,8),c&255],t.t))
for(j=t.t,i=0;i<f;++i){if(i>0&&m)b.C(0,A.j([255,208+(i-1&7)],j))
if(!(i<a3.length))return A.a(a3,i)
g=a3[i]
if(!(i<a4.length))return A.a(a4,i)
b.C(0,a6.bF(a5,g,g+a4[i]))}b.C(0,A.j([255,217],j))
return b.ik()},
ki(b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null,b4=b2.y
if(b4===B.b2){b2.jZ(b5,b6,b7,b8)
return}if(b4===B.cL){b2.kj(b5,b6,b7,b8)
return}b4=b2.fr
b4===$&&A.c("tilesX")
p=b8*b4+b7
b4=b2.dx
if(!(p>=0&&p<b4.length))return A.a(b4,p)
b5.d=b4[p]
b4=b2.cy
o=b7*b4
n=b8*b2.db
m=b2.dy
if(!(p<m.length))return A.a(m,p)
s=m[p]
l=b2.h3(n)
m=b2.f
k=B.a.j(m+7,3)
j=b4*l*b2.r*k
r=null
if(m===8||m===16||m===32||m===64){b4=b2.e
if(b4===1)r=b5
else if(b4===5){r=A.w(new Uint8Array(j),!1,b3,0)
q=A.ni()
try{q.ev(A.v(b5,s,0),r.a)}catch(i){}if(b2.Q===2)for(h=0;h<l;++h){g=b2.r
b4=b2.cy
f=g*(h*b4+1)
e=b4*g
for(;g<e;++g){b4=r
m=J.d(b4.a,b4.d+f)
d=r
c=b2.r
c=J.d(d.a,d.d+(f-c))
J.a0(b4.a,b4.d+f,m+c);++f}}}else if(b4===32773){r=A.w(new Uint8Array(j),!1,b3,0)
b2.e0(A.v(b5,s,0),j,r.a)}else if(b4===32946||b4===8)r=A.w(A.fT(b5.ip(0,0,s),j),!1,b3,0)
else if(b4===6||b4===7){b=b2.fo(b5,s)
if(b!=null)b2.fN(b,b6,o,n,b2.cy,b2.db)
return}else throw A.e(A.k("Unsupported Compression Type: "+b4))
a=A.j([0,0,0],t.t)
for(a0=n,a1=0;a1<b2.db;++a1,++a0)for(a2=o,a3=0;a3<b2.cy;++a3,++a2){b4=r
if(b4.d>=b4.c||a2>=b2.b||a0>=b2.c)break
b4=b2.r
if(b4===1){b4=b2.x
if(b4===B.a3){b4=b2.f
if(b4===32){b4=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.cq()
if(0>=b4.length)return A.a(b4,0)
a4=b4[0]}else if(b4===64)a4=r.dJ()
else if(b4===16){b4=r.p()
m=$.P
m=m!=null?m:A.S()
if(!(b4<m.length))return A.a(m,b4)
a4=m[b4]}else a4=0
if(a2<b2.b&&a0<b2.c){b4=b6.a
if(b4!=null)b4.aQ(a2,a0,a4)}}else{m=b2.f
if(m===8)if(b4===B.i){b4=r
b4=J.d(b4.a,b4.d++)
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aL()
if(0>=b4.length)return A.a(b4,0)
a4=b4[0]}else{b4=r
a4=J.d(b4.a,b4.d++)}else if(m===16)if(b4===B.i){b4=r.p()
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aK()
if(0>=b4.length)return A.a(b4,0)
a4=b4[0]}else a4=r.p()
else if(m===32)if(b4===B.i){b4=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.ae()
if(0>=b4.length)return A.a(b4,0)
a4=b4[0]}else a4=r.l()
else a4=0
if(b2.d===B.a4){b4=b6.a
a5=b4==null?b3:b4.gD()
a4=(a5==null?0:a5)-a4}if(a2<b2.b&&a0<b2.c){b4=b6.a
if(b4!=null)b4.aQ(a2,a0,a4)}}}else if(b4===2){b4=b2.f
if(b4===8){if(b2.x===B.i){b4=r
b4=J.d(b4.a,b4.d++)
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aL()
if(0>=b4.length)return A.a(b4,0)
a6=b4[0]}else{b4=r
a6=J.d(b4.a,b4.d++)}if(b2.x===B.i){b4=r
b4=J.d(b4.a,b4.d++)
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aL()
if(0>=b4.length)return A.a(b4,0)
a7=b4[0]}else{b4=r
a7=J.d(b4.a,b4.d++)}}else if(b4===16){if(b2.x===B.i){b4=r.p()
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aK()
if(0>=b4.length)return A.a(b4,0)
a6=b4[0]}else a6=r.p()
if(b2.x===B.i){b4=r.p()
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aK()
if(0>=b4.length)return A.a(b4,0)
a7=b4[0]}else a7=r.p()}else if(b4===32){if(b2.x===B.i){b4=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.ae()
if(0>=b4.length)return A.a(b4,0)
a6=b4[0]}else a6=r.l()
if(b2.x===B.i){b4=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.ae()
if(0>=b4.length)return A.a(b4,0)
a7=b4[0]}else a7=r.l()}else{a6=0
a7=0}if(a2<b2.b&&a0<b2.c){b4=b6.a
if(b4!=null)b4.am(a2,a0,a6,0,0,a7)}}else if(b4===3){b4=b2.x
if(b4===B.a3){b4=b2.f
if(b4===32){b4=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.cq()
if(0>=b4.length)return A.a(b4,0)
a8=b4[0]
m[0]=r.l()
a9=b4[0]
m[0]=r.l()
b0=b4[0]}else{a9=0
b0=0
if(b4===64)a8=r.dJ()
else if(b4===16){b4=r.p()
m=$.P
m=m!=null?m:A.S()
if(!(b4<m.length))return A.a(m,b4)
a8=m[b4]
b4=r.p()
m=$.P
m=m!=null?m:A.S()
if(!(b4<m.length))return A.a(m,b4)
a9=m[b4]
b4=r.p()
m=$.P
m=m!=null?m:A.S()
if(!(b4<m.length))return A.a(m,b4)
b0=m[b4]}else a8=0}if(a2<b2.b&&a0<b2.c){b4=b6.a
if(b4!=null)b4.aJ(a2,a0,a8,a9,b0)}}else{m=b2.f
if(m===8){if(b4===B.i){b4=r
b4=J.d(b4.a,b4.d++)
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aL()
if(0>=b4.length)return A.a(b4,0)
a8=b4[0]}else{b4=r
a8=J.d(b4.a,b4.d++)}if(b2.x===B.i){b4=r
b4=J.d(b4.a,b4.d++)
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aL()
if(0>=b4.length)return A.a(b4,0)
a9=b4[0]}else{b4=r
a9=J.d(b4.a,b4.d++)}if(b2.x===B.i){b4=r
b4=J.d(b4.a,b4.d++)
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aL()
if(0>=b4.length)return A.a(b4,0)
b0=b4[0]}else{b4=r
b0=J.d(b4.a,b4.d++)}}else if(m===16){if(b4===B.i){b4=r.p()
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aK()
if(0>=b4.length)return A.a(b4,0)
a8=b4[0]}else a8=r.p()
if(b2.x===B.i){b4=r.p()
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aK()
if(0>=b4.length)return A.a(b4,0)
a9=b4[0]}else a9=r.p()
if(b2.x===B.i){b4=r.p()
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aK()
if(0>=b4.length)return A.a(b4,0)
b0=b4[0]}else b0=r.p()}else if(m===32){if(b4===B.i){b4=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.ae()
if(0>=b4.length)return A.a(b4,0)
a8=b4[0]}else a8=r.l()
if(b2.x===B.i){b4=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.ae()
if(0>=b4.length)return A.a(b4,0)
a9=b4[0]}else a9=r.l()
if(b2.x===B.i){b4=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.ae()
if(0>=b4.length)return A.a(b4,0)
b0=b4[0]}else b0=r.l()}else{a8=0
a9=0
b0=0}if(a2<b2.b&&a0<b2.c){b4=b6.a
if(b4!=null)b4.aJ(a2,a0,a8,a9,b0)}}}else if(b4>=4)if(b2.x===B.a3){b4=b2.f
if(b4===32){b4=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.cq()
if(0>=b4.length)return A.a(b4,0)
a8=b4[0]
m[0]=r.l()
a9=b4[0]
m[0]=r.l()
b0=b4[0]
m[0]=r.l()
b1=b4[0]}else{a9=0
b0=0
b1=0
if(b4===64)a8=r.dJ()
else if(b4===16){b4=r.p()
m=$.P
m=m!=null?m:A.S()
if(!(b4<m.length))return A.a(m,b4)
a8=m[b4]
b4=r.p()
m=$.P
m=m!=null?m:A.S()
if(!(b4<m.length))return A.a(m,b4)
a9=m[b4]
b4=r.p()
m=$.P
m=m!=null?m:A.S()
if(!(b4<m.length))return A.a(m,b4)
b0=m[b4]
b4=r.p()
m=$.P
m=m!=null?m:A.S()
if(!(b4<m.length))return A.a(m,b4)
b1=m[b4]}else a8=0}if(a2<b2.b&&a0<b2.c){b4=b6.a
if(b4!=null)b4.am(a2,a0,a8,a9,b0,b1)}}else{b4=b6.a
a7=b4==null?b3:b4.gD()
if(a7==null)a7=0
b4=b2.f
if(b4===8){if(b2.x===B.i){b4=r
b4=J.d(b4.a,b4.d++)
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aL()
if(0>=b4.length)return A.a(b4,0)
a8=b4[0]}else{b4=r
a8=J.d(b4.a,b4.d++)}if(b2.x===B.i){b4=r
b4=J.d(b4.a,b4.d++)
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aL()
if(0>=b4.length)return A.a(b4,0)
a9=b4[0]}else{b4=r
a9=J.d(b4.a,b4.d++)}if(b2.x===B.i){b4=r
b4=J.d(b4.a,b4.d++)
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aL()
if(0>=b4.length)return A.a(b4,0)
b0=b4[0]}else{b4=r
b0=J.d(b4.a,b4.d++)}if(b2.x===B.i){b4=r
b4=J.d(b4.a,b4.d++)
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aL()
if(0>=b4.length)return A.a(b4,0)
b1=b4[0]}else{b4=r
b1=J.d(b4.a,b4.d++)}if(b2.r===5)if(b2.x===B.i){b4=r
b4=J.d(b4.a,b4.d++)
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aL()
if(0>=b4.length)return A.a(b4,0)
a7=b4[0]}else{b4=r
a7=J.d(b4.a,b4.d++)}}else if(b4===16){if(b2.x===B.i){b4=r.p()
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aK()
if(0>=b4.length)return A.a(b4,0)
a8=b4[0]}else a8=r.p()
if(b2.x===B.i){b4=r.p()
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aK()
if(0>=b4.length)return A.a(b4,0)
a9=b4[0]}else a9=r.p()
if(b2.x===B.i){b4=r.p()
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aK()
if(0>=b4.length)return A.a(b4,0)
b0=b4[0]}else b0=r.p()
if(b2.x===B.i){b4=r.p()
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aK()
if(0>=b4.length)return A.a(b4,0)
b1=b4[0]}else b1=r.p()
if(b2.r===5)if(b2.x===B.i){b4=r.p()
m=$.ax()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.aK()
if(0>=b4.length)return A.a(b4,0)
a7=b4[0]}else a7=r.p()}else if(b4===32){if(b2.x===B.i){b4=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.ae()
if(0>=b4.length)return A.a(b4,0)
a8=b4[0]}else a8=r.l()
if(b2.x===B.i){b4=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.ae()
if(0>=b4.length)return A.a(b4,0)
a9=b4[0]}else a9=r.l()
if(b2.x===B.i){b4=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.ae()
if(0>=b4.length)return A.a(b4,0)
b0=b4[0]}else b0=r.l()
if(b2.x===B.i){b4=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.ae()
if(0>=b4.length)return A.a(b4,0)
b1=b4[0]}else b1=r.l()
if(b2.r===5)if(b2.x===B.i){b4=r.l()
m=$.V()
m.$flags&2&&A.b(m)
m[0]=b4
b4=$.ae()
if(0>=b4.length)return A.a(b4,0)
a7=b4[0]}else a7=r.l()}else{a8=0
a9=0
b0=0
b1=0}if(b2.d===B.b5){A.nX(a8,a9,b0,b1,a)
a8=a[0]
a9=a[1]
b0=a[2]
b1=a7}if(a2<b2.b&&a0<b2.c){b4=b6.a
if(b4!=null)b4.am(a2,a0,a8,a9,b0,b1)}}}}else throw A.e(A.k("Unsupported bitsPerSample: "+m))},
fN(a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=Math.min(a4,Math.min(a0.gK(),a1.gK()-a2)),a=Math.min(a5,Math.min(a0.gI(),a1.gI()-a3))
if(b<=0||a<=0)return
s=this.d===B.a4
r=B.a.h(a1.gD())
q=a1.ga0()
p=a0.aO(0,0)
for(o=q===3,n=q===2,m=q===1,l=q>=3,k=0;k<a;++k)for(j=k+a3,i=0;i<b;++i){h=a0.a
if(h!=null)h.R(i,k,p)
g=p.gq()
f=p.gv()
e=p.gB()
if(s){g=r-g
if(l){f=r-f
e=r-e}}if(m){h=a1.a
if(h!=null)h.aQ(i+a2,j,g)}else if(n){h=p.gA()
d=a1.a
if(d!=null)d.am(i+a2,j,g,0,0,h)}else{h=i+a2
if(o){d=a1.a
if(d!=null)d.aJ(h,j,g,f,e)}else{d=p.gA()
c=a1.a
if(c!=null)c.am(h,j,g,f,e,d)}}}},
l8(){var s,r=this,q=null
if(r.e!==7)return q
if(r.k3===2)return B.aP
switch(r.d.a){case 0:case 1:s=r.r
if(s===1)s=B.aP
else s=s===2?B.aQ:q
return s
case 2:s=r.r
if(s===3)s=B.aj
else s=s===4?B.bt:q
return s
case 6:return r.r===3?B.ak:q
case 5:return r.r===4?B.aR:q
default:return q}},
fo(a,b){var s=this,r={},q=a.dM(0,b)
r.a=q
if(s.e===7)r.a=s.l9(q)
return A.O(new A.kZ(r,s,s.e!==6,s.l8()),t.H)},
kb(g0,g1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7=this,f8=f7.dx,f9=f7.dy
if(f8==null||f9==null)throw A.e(A.k("Missing planar JPEG tile offsets"))
s=f7.fr
s===$&&A.c("tilesX")
r=f7.fx
r===$&&A.c("tilesY")
q=s*r
s=f7.d
p=s===B.b5&&f7.r===4
o=s===B.cO&&f7.r===3&&g1.gL()===B.e&&g1.ga0()===3
r=!p
n=!1
if(r)if(g1.gL()===B.e){if(g1.ga0()===f7.r)m=s===B.cN||s===B.cM||s===B.a4
else m=n
n=m}if(r&&!o&&!n)throw A.e(A.k("Unsupported planar JPEG: photometric "+s.b+", "+f7.r+" samples"))
if(o){s=f7.as
s===$&&A.c("chromaSubH")
l=s}else l=1
if(o){s=f7.at
s===$&&A.c("chromaSubV")
k=s}else k=1
if(l===1||l===2||l===4)s=!(k===1||k===2||k===4)
else s=!0
if(s)throw A.e(A.k("Invalid YCbCrSubSampling: "+l+" x "+k))
j=A.j([],t.h)
if(n){s=g1.a
i=J.L(s.gu(s))}else i=null
h=n?g1.ga0():1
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
a2=n?g1.a.gaq():c
a3=n?f:0
for(m=f*q,a4=f===0,a5=0,a6=0;a5<f7.fx;++a5)for(a7=0;a7<f7.fr;++a7,++a6){a8=m+a6
a9=f8.length
if(a8>=a9||a8>=f9.length)throw A.e(A.k("Invalid planar JPEG tile: "+a8))
if(!(a8>=0&&a8<a9))return A.a(f8,a8)
b0=f8[a8]
if(!(a8<f9.length))return A.a(f9,a8)
b1=f9[a8]
g0.d=b0
b2=f7.fo(g0,b1)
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
c0=b2.a.gaq()
c1=b2.ga0()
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
d1=A.j([0,0,0],t.t)
for(s=c8.length,r=c9.length,m=c3.length,a9=d0.length,d2=0;d2<f7.c;++d2){c5=d2*f7.b
for(d3=0;d3<f7.b;++d3,++c5){if(!(c5>=0&&c5<s))return A.a(c8,c5)
b5=c8[c5]
if(!(c5<r))return A.a(c9,c5)
b6=c9[c5]
if(!(c5<m))return A.a(c3,c5)
d4=c3[c5]
if(!(c5<a9))return A.a(d0,c5)
A.nX(b5,b6,d4,d0[c5],d1)
d4=d1[0]
b6=d1[1]
b5=d1[2]
d5=g1.a
if(d5!=null)d5.aJ(d3,d2,d4,b6,b5)}}}else if(o){s=j.length
if(0>=s)return A.a(j,0)
d6=j[0]
if(1>=s)return A.a(j,1)
d7=j[1]
if(2>=s)return A.a(j,2)
d8=j[2]
d9=B.a.U(f7.b+l-1,l)
e0=A.pF(f7.ax,f7.ay)
s=g1.a
e1=J.L(s.gu(s))
e2=g1.a.gaq()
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
f4=B.a.G(B.b.a5(f3+e4*f2),0,255)
e1.$flags&2&&A.b(e1)
f5=e1.length
if(!(c5>=0&&c5<f5))return A.a(e1,c5)
e1[c5]=f4
f4=c5+1
f6=B.a.G(B.b.a5(f3-e5*f1-e6*f2),0,255)
e1.$flags&2&&A.b(e1)
if(!(f4<f5))return A.a(e1,f4)
e1[f4]=f6
f6=c5+2
f4=B.a.G(B.b.a5(f3+e7*f1),0,255)
e1.$flags&2&&A.b(e1)
if(!(f6<f5))return A.a(e1,f6)
e1[f6]=f4}}}},
l9(a){var s,r,q,p,o,n,m,l,k,j,i=this
if(!i.CW){i.CW=!0
s=i.a.k(0,347)
if(s!=null){r=s.bg()
q=r==null?null:r.bp()
if(q!=null)i.ch=A.tv(q)}}p=i.ch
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
B.d.an(k,2,o,p)
B.d.ar(k,o,r,a,n)
if(!m){j=r+1
if(!(r<l))return A.a(k,r)
k[r]=255
if(!(j<l))return A.a(k,j)
k[j]=217}return k},
jZ(a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=null,a4=a2.fr
a4===$&&A.c("tilesX")
r=a8*a4+a7
a4=a2.dx
if(!(r>=0&&r<a4.length))return A.a(a4,r)
a5.d=a4[r]
a4=a2.cy
q=a7*a4
p=a2.db
o=a8*p
n=a2.dy
if(!(r<n.length))return A.a(n,r)
m=n[r]
s=null
n=a2.e
if(n===32773){l=B.a.a7(a4,8)===0?B.a.T(a4,8)*p:(B.a.T(a4,8)+1)*p
s=A.w(new Uint8Array(a4*p),!1,a3,0)
a2.e0(A.v(a5,m,0),l,s.a)}else if(n===5){s=A.w(new Uint8Array(a4*p),!1,a3,0)
A.ni().ev(A.v(a5,m,0),s.a)
if(a2.Q===2)for(k=0;k<a2.c;++k){j=a2.r
i=j*(k*a2.b+1)
for(;j<a2.b*a2.r;++j){a4=s
p=J.d(a4.a,a4.d+i)
n=s
h=a2.r
h=J.d(n.a,n.d+(i-h))
J.a0(a4.a,a4.d+i,p+h);++i}}}else if(n===2){s=A.w(new Uint8Array(a4*p),!1,a3,0)
try{A.nD(a2.go,a4,p).mN(s,a5,0,a2.db)}catch(g){}}else if(n===3){s=A.w(new Uint8Array(a4*p),!1,a3,0)
try{A.nD(a2.go,a4,p).mO(s,a5,0,a2.db,a2.id)}catch(g){}}else if(n===4){s=A.w(new Uint8Array(a4*p),!1,a3,0)
try{A.nD(a2.go,a4,p).mT(s,a5,0,a2.db,a2.k1)}catch(g){}}else if(n===8||n===32946)s=A.w(A.fT(a5.ip(0,0,m),B.a.j(a2.cy+7,3)*a2.db),!1,a3,0)
else if(n===1)s=a5
else throw A.e(A.k("Unsupported Compression Type: "+n))
f=new A.kT(s)
e=a6.gD()
a4=a2.z
d=a4?e:0
c=a4?0:e
for(b=o,a=0;a<a2.db;++a,++b){for(a0=q,a1=0;a1<a2.cy;++a1,++a0){a4=a6.a
p=a4==null
n=p?a3:a4.b
if(b<(n==null?0:n)){a4=p?a3:a4.a
a4=a0>=(a4==null?0:a4)}else a4=!0
if(a4)break
a4=f.aA(1)
p=a6.a
if(a4===0){if(p!=null)p.aJ(a0,b,d,0,0)}else if(p!=null)p.aJ(a0,b,c,0,0)}f.c=0}},
h3(a){var s=this.cx,r=this.db
return s?r:Math.min(r,this.c-a)},
kj(c7,c8,c9,d0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=this,c6=c5.fr
c6===$&&A.c("tilesX")
q=d0*c6+c9
c6=c5.dx
if(!(q>=0&&q<c6.length))return A.a(c6,q)
c7.d=c6[q]
c6=c5.dy
if(!(q<c6.length))return A.a(c6,q)
s=A.v(c7,c6[q],0)
c6=c5.cy
p=c9*c6
o=d0*c5.db
n=c5.as
n===$&&A.c("chromaSubH")
m=c5.at
m===$&&A.c("chromaSubV")
l=B.a.U(c6+n-1,n)
k=B.a.U(c5.h3(o)+m-1,m)
j=n*m+2
i=l*k*j
r=null
c6=c5.e
if(c6===1){c6=s
r=s.dM(0,Math.min(i,c6.c-c6.d))}else if(c6===5){r=new Uint8Array(i)
try{A.ni().ev(s,r)}catch(h){}}else if(c6===32773){r=new Uint8Array(i)
c5.e0(s,i,r)}else if(c6===32946||c6===8)r=A.fT(s.X(),i)
else throw A.e(A.k("Unsupported Compression Type: "+c6))
g=A.pF(c5.ax,c5.ay)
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
a4=J.aT(r)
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
c1=B.a.G(B.b.a5(c0+b1),0,255)
c2=B.a.G(B.b.a5(c0-b2),0,255)
c3=B.a.G(B.b.a5(c0+b3),0,255)
c4=c8.a
if(c4!=null)c4.aJ(b9,b7,c1,c2,c3)}}}},
e0(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g
t.L.a(c)
s=a.c-a.d
r=J.a8(c)
q=Math.min(b,r.gt(c))
p=0
o=0
for(;;){if(!(o<q&&p<s))break
n=p+1
m=J.d(a.a,a.d+p)
l=$.ay()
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
cQ(a,b){var s=this.a
if(!s.ad(a))return b
s=s.k(0,a).bg()
s=s==null?null:s.h(0)
return s==null?0:s},
c8(a){return this.cQ(a,0)},
dw(a){var s,r=this.a
if(!r.ad(a))return null
s=r.k(0,a)
r=s.bg()
r.toString
return A.p3(s.c,r.gbP(r),t.p)}}
A.kZ.prototype={
$0(){var s=this,r=A.jV(),q=s.b
r.a=q.cy*q.db
r.c=s.c
r.d=s.d
return r.hX(s.a.a)},
$S:18}
A.da.prototype={
aa(){return"TiffFormat."+this.b}}
A.me.prototype={}
A.af.prototype={
aa(){return"TiffPhotometricType."+this.b}}
A.bb.prototype={
aa(){return"TiffImageType."+this.b}}
A.ik.prototype={$iN:1}
A.ka.prototype={
ev(a,b){var s,r,q,p,o,n,m,l,k=this,j="_bufferLength"
t.L.a(b)
k.w=b
s=J.aT(b)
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
k.fL()
k.e=k.d=0
n=k.ea()
r=k.y
m=0
for(;;){if(!(n!==257&&k.x<s))break
if(n===256){k.fL()
n=k.ea()
k.at=0
if(n===257)break
J.a0(k.w,k.x++,n)
m=n}else{q=k.as
q.toString
if(n<q){k.fG(n)
q=k.at
q===$&&A.c(j)
l=q-1
for(;l>=0;--l){q=k.w
p=k.x++
if(!(l<4096))return A.a(r,l)
J.a0(q,p,r[l])}q=k.at-1
if(!(q>=0&&q<4096))return A.a(r,q)
k.f0(m,r[q])}else{k.fG(m)
q=k.at
q===$&&A.c(j)
l=q-1
for(;l>=0;--l){q=k.w
p=k.x++
if(!(l<4096))return A.a(r,l)
J.a0(q,p,r[l])}q=k.w
p=k.x++
o=k.at-1
if(!(o>=0&&o<4096))return A.a(r,o)
J.a0(q,p,r[o])
o=k.at-1
if(!(o>=0&&o<4096))return A.a(r,o)
k.f0(m,r[o])}m=n}n=k.ea()}},
f0(a,b){var s,r,q=this,p=q.as
p.toString
if(p>4095)return
s=q.z
s===$&&A.c("_table")
s.$flags&2&&A.b(s)
s[p]=b
s=q.Q
s===$&&A.c("_prefix")
s.$flags&2&&A.b(s)
s[p]=a
r=q.as=p+1
r=q.b?r:r+1
if(r===512)q.a=10
else if(r===1024)q.a=11
else if(r===2048)q.a=12},
fG(a){var s,r,q,p,o,n,m,l=this
l.at=0
s=l.y
l.at=1
r=l.z
r===$&&A.c("_table")
if(!(a<4096))return A.a(r,a)
q=r[a]
s.$flags&2&&A.b(s)
s[0]=q
q=l.Q
q===$&&A.c("_prefix")
p=q[a]
for(o=1;p!==4098;o=n){n=o+1
l.at=n
if(!(p>=0&&p<4096))return A.a(r,p)
m=r[p]
if(!(o<4096))return A.a(s,o)
s[o]=m
p=q[p]}},
ea(){var s,r,q,p,o=this,n=o.c,m=o.r
m===$&&A.c("_dataLength")
if(n>=m)return 257
if(o.b){for(;s=o.e,r=o.a,s<r;n=p){if(n>=m)return 257
r=o.d
q=o.f
q===$&&A.c("_data")
p=n+1
o.c=p
if(!(n>=0&&n<q.length))return A.a(q,n)
o.d=(r|B.a.W(q[n],s))>>>0
o.e=s+8}n=o.d
m=r-9
if(!(m>=0&&m<4))return A.a(B.ao,m)
m=B.ao[m]
o.d=B.a.av(n,r)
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
fL(){var s,r,q=this
q.z=new Uint8Array(4096)
s=new Uint32Array(4096)
q.Q=s
B.p.ab(s,0,4096,4098)
for(s=q.z,r=0;r<256;++r){s.$flags&2&&A.b(s)
s[r]=r}q.a=9
q.as=258}}
A.kU.prototype={
aw(a){return A.O(new A.kV(this,a),t.H)},
mm(a){var s,r,q=this.a
if(q==null)return null
q=q.f
if(!(a<q.length))return A.a(q,a)
s=q[a]
q=this.d
A.au(s.b,s.c,q,!1)
A.au(s.cy,s.db,q,!1)
A.nV(s.b,s.c,s.r,q)
A.nV(s.cy,s.db,s.r,q)
q=this.c
q===$&&A.c("_input")
r=s.cC(q)
return r},
bf(a,b){return A.O(new A.kW(this,a,b),t.H)},
ml(a,b){var s,r,q,p,o,n,m,l,k,j=this,i=null,h=A.w(a,!1,i,0)
j.c=h
h=j.a=j.lM(h)
if(h==null)return i
h=h.f
s=h.length
if(s>1){r=new A.bQ(j.d,"TIFF pages")
for(q=0;q<h.length;h.length===s||(0,A.K)(h),++q){p=h[q]
o=p.b
n=p.c
m=p.r
r.cW(0,o,n,m<=4?1:B.a.T(m+3,4))}}l=j.aw(0)
if(l==null)return i
l.e=A.n3(A.w(a,!1,i,0))
l.w=B.bi
for(k=1;k<s;++k)l.aI(j.aw(k))
return l},
fY(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=A.j([],t.fZ),d=new A.ik(e),c=a.c
if(c-a.d<8)return f
q=a.p()
if(q!==18761&&q!==19789)return f
if(q===19789)a.e=!0
else a.e=!1
p=a.p()
d.d=p
if(p!==42)return f
o=a.l()
n=A.v(a,f,0)
n.d=o
s=n
p=t.p
m=A.nh(p)
l=t.e8
k=t.n
for(;;){if(!(o!==0&&o<c&&e.length<1024&&m.C(0,o)))break
r=null
try{j=new A.ij(A.E(p,l),B.b3,B.b1,B.m2,A.j([0,255,128,255,128,255],k),A.j([0.299,0.587,0.114],k))
j.j9(s)
r=j
i=r
if(!(i.b!==0&&i.c!==0))break}catch(h){break}B.c.C(e,r)
i=e.length
if(i===1){if(0>=i)return A.a(e,0)
g=e[0]
d.a=g.b
if(0>=i)return A.a(e,0)
d.b=g.c}if(b)break
o=s.l()
if(o!==0)s.d=o}return e.length!==0?d:f},
lM(a){return this.fY(a,!1)}}
A.kV.prototype={
$0(){return this.a.mm(this.b)},
$S:1}
A.kW.prototype={
$0(){return this.a.ml(this.b,this.c)},
$S:1}
A.kX.prototype={
bJ(a){var s,r,q,p,o,n,m,l,k,j,i,h
A.c4(a)
s=a.ga8().length
r=s===0?A.j([a],t.g):a.ga8()
for(s=r.length,q=0;q<s;++q){p=r[q].a
o=p==null
n=o?null:p.a
if((n==null?0:n)>=1){p=o?null:p.b
p=(p==null?0:p)<1||o}else p=!0
if(p)A.R(A.k("Cannot encode an empty image"))}s=t.N
p=t.P
o=A.E(s,p)
for(n=t.p,m=t.r,l=t.t,k=0,j=0;j<r.length;++j){i=new A.aD(A.E(n,m),new A.aN(A.E(s,p)))
o.i(0,"ifd"+j,i)
if(!(j<r.length))return A.a(r,j)
k+=this.jg(i,r[j])+8192
if(r.length>1){i.i(0,"SubfileType",2)
i.i(0,"PageNumber",A.j([j,r.length],l))}}h=A.a_(!1,k)
new A.b4(o).b_(h)
return J.C(B.d.gu(h.c),0,h.a)},
jg(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
if(b.e!=null)a.hW(b.gaZ().k(0,"ifd0"))
if(b.gb9())b=b.aS(B.e)
if(b.ga0()!==1)s=b.ga0()===2&&!b.gai()
else s=!0
if(s)r=1
else r=b.gai()?3:2
q=b.ga0()
a.i(0,"ImageWidth",b.gK())
a.i(0,"ImageHeight",b.gI())
a.i(0,"BitsPerSample",b.gaV())
a.i(0,"SampleFormat",this.kS(b).a)
a.i(0,"SamplesPerPixel",b.gai()?1:q)
a.i(0,"Compression",1)
a.i(0,"PhotometricInterpretation",r)
a.i(0,"RowsPerStrip",b.gI())
a.i(0,"PlanarConfiguration",1)
for(p=0;p<21;++p)a.i(0,B.ij[p],null)
if(!b.gai())s=q===2||q===4
else s=!1
if(s)a.i(0,"ExtraSamples",2)
a.i(0,"StripByteCounts",b.gcD(0))
o=b.X()
s=o.length
if(s<=4){n=new Uint8Array(5)
B.d.an(n,0,s,o)
o=n}a.i(0,"StripOffsets",new A.cc(o))
if(b.gai()){s=b.a
m=s==null?null:s.gO()
l=m.a
s=l*3
k=new Uint16Array(s)
for(j=0,i=0;j<3;++j)for(h=0;h<l;++h,i=g){g=i+1
f=B.b.h(m.b3(h,j))
if(!(i>=0&&i<s))return A.a(k,i)
k[i]=f<<8>>>0}a.i(0,"ColorMap",k)}return b.gcD(0)},
kS(a){switch(a.gb8().a){case 0:return B.b1
case 1:return B.i
case 2:return B.a3}}}
A.l2.prototype={
cm(){var s,r=this.a,q=r.bw()
if((q&1)!==0)return!1
if((q>>>1&7)>3)return!1
if((q>>>4&1)===0)return!1
this.f.d=q>>>5
if(r.bw()!==2752925)return!1
s=this.b
s.a=r.p()&16383
s.b=r.p()&16383
return!0},
bW(){var s,r,q,p,o=this,n=null
if(!o.kQ())return n
s=o.b
r=s.a
o.d=A.Q(n,n,B.e,0,B.j,s.b,n,0,4,n,B.e,r,!1)
o.l1()
if(!o.lh())return n
r=s.w
if(r.length!==0){q=A.w(new A.ai(r),!1,n,0)
r=o.d
r.toString
r.e=A.n3(q)}p=s.r
if(p!=null)o.d.c=new A.bI("ICC_PROFILE",B.S,p)
return o.d},
kQ(){var s,r,q,p,o=this
if(!o.cm())return!1
o.fr=A.uf()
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
p=A.pm(s.aC(p))
o.c=p
s.d+=q.d
p.a9(1)
o.c.a9(1)
o.ln(o.x,o.fr)
o.lg()
if(!o.lj(s))return!1
o.ll()
o.c.a9(1)
o.lk()
return!0},
ln(a,b){var s,r,q,p=this,o=p.c
o===$&&A.c("br")
o=o.a9(1)!==0
a.a=o
if(o){a.b=p.c.a9(1)!==0
if(p.c.a9(1)!==0){a.c=p.c.a9(1)!==0
for(o=a.d,s=0;s<4;++s){if(p.c.a9(1)!==0){r=p.c
q=r.a9(7)
r=r.a9(1)===1?-q:q}else r=0
o.$flags&2&&A.b(o)
o[s]=r}for(o=a.e,s=0;s<4;++s){if(p.c.a9(1)!==0){r=p.c
q=r.a9(6)
r=r.a9(1)===1?-q:q}else r=0
o.$flags&2&&A.b(o)
o[s]=r}}if(a.b)for(s=0;s<3;++s){o=b.a
r=p.c.a9(1)!==0?p.c.a9(8):255
o.$flags&2&&A.b(o)
o[s]=r}}else a.b=!1
return!0},
lg(){var s,r,q,p=this,o=p.w,n=p.c
n===$&&A.c("br")
o.a=n.a9(1)!==0
o.b=p.c.a9(6)
o.c=p.c.a9(3)
n=p.c.a9(1)!==0
o.d=n
if(n)if(p.c.a9(1)!==0){for(n=o.e,s=0;s<4;++s)if(p.c.a9(1)!==0){r=p.c
q=r.a9(6)
r=r.a9(1)===1?-q:q
n.$flags&2&&A.b(n)
n[s]=r}for(n=o.f,s=0;s<4;++s)if(p.c.a9(1)!==0){r=p.c
q=r.a9(6)
r=r.a9(1)===1?-q:q
n.$flags&2&&A.b(n)
n[s]=r}}if(o.b===0)n=0
else n=o.a?1:2
p.b1=n
return!0},
lj(a){var s,r,q,p,o,n,m,l=a.c-a.d,k=this.c
k===$&&A.c("br")
k=B.a.P(1,k.a9(2))
this.cy=k
s=k-1
r=s*3
if(l<r)return!1
for(k=this.db,q=0,p=0;p<s;++p,r=n){o=a.dc(3,q)
n=r+((J.d(o.a,o.d)|J.d(o.a,o.d+1)<<8|J.d(o.a,o.d+2)<<16)>>>0)
if(n>l)n=l
m=new A.fm(a.cs(n-r,r))
m.b=254
m.c=0
m.d=-8
B.c.i(k,p,m)
q+=3}B.c.i(k,s,A.pm(a.cs(l-r,a.d-a.b+r)))
return r<l},
ll(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.c
e===$&&A.c("br")
s=e.a9(7)
r=f.c.a9(1)!==0?f.c.cH(4):0
q=f.c.a9(1)!==0?f.c.cH(4):0
p=f.c.a9(1)!==0?f.c.cH(4):0
o=f.c.a9(1)!==0?f.c.cH(4):0
n=f.c.a9(1)!==0?f.c.cH(4):0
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
lk(){var s,r,q,p,o,n,m=this,l=m.fr
for(s=0;s<4;++s)for(r=0;r<8;++r)for(q=0;q<3;++q)for(p=0;p<11;++p){o=m.c
o===$&&A.c("br")
n=o.al(B.km[s][r][q][p])!==0?m.c.a9(8):B.eP[s][r][q][p]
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
o=o.a9(1)!==0
m.fx=o
if(o)m.fy=m.c.a9(8)},
lu(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.b1
f.toString
if(f>0){s=g.w
for(f=s.e,r=s.f,q=g.x,p=q.e,o=0;o<4;++o){if(q.a){n=p[o]
if(!q.c){m=s.b
m.toString
n+=m}}else n=s.b
for(l=0;l<=1;++l){m=g.bL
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
l1(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b,d=e.at
if(d!=null)g.bX=d
d=t.jz
s=J.aj(4,d)
for(r=t.by,q=0;q<4;++q)s[q]=A.j([new A.bW(),new A.bW()],r)
g.bL=t.mL.a(s)
r=g.at
r.toString
s=J.aj(r,t.ij)
for(p=0;p<r;++p){o=new Uint8Array(16)
n=new Uint8Array(8)
s[p]=new A.ft(o,n,new Uint8Array(8))}g.k2=t.f4.a(s)
g.ok=new Uint8Array(832)
r=g.at
r.toString
g.go=new Uint8Array(4*r)
o=g.p4=16*r
n=g.R8=8*r
m=g.b1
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
else{e=B.a.T(g.y-l,16)
g.ay=e
o=B.a.T(g.Q-l,16)
g.ch=o
if(e<0)g.ay=0
if(o<0)g.ch=0}e=B.a.T(g.as+15+l,16)
g.cx=e
o=B.a.T(g.z+15+l,16)
g.CW=o
if(o>r)g.CW=r
o=g.ax
o.toString
if(e>o)g.cx=o
h=r+1
s=J.aj(h,t.f_)
for(p=0;p<h;++p)s[p]=new A.fr()
g.k3=t.jt.a(s)
e=g.at
e.toString
s=J.aj(e,t.h2)
for(p=0;p<e;++p){r=new Int16Array(384)
s[p]=new A.fs(r,new Uint8Array(16))}g.bK=t.as.a(s)
e=g.at
e.toString
s=J.aj(e,t.nC)
for(p=0;p<e;++p)s[p]=new A.bW()
g.k4=d.a(s)
g.lu()
e=$.of()
d=$.og()
r=$.oh()
o=$.oi()
n=$.mU()
m=new Int32Array(16)
A.tD()
g.e=new A.l4(e,d,r,o,n,m)
return!0},
lh(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d="isIntra4x4"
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
k=e.bK
k===$&&A.c("_mbData")
if(!(p<k.length))return A.a(k,p)
i=k[p]
if(r.b){p=e.c
p===$&&A.c("br")
p=p.al(e.fr.a[0])
o=e.c
m=e.fr
e.k1=p===0?o.al(m.a[1]):2+o.al(m.a[2])}p=e.fx
p===$&&A.c("_useSkipProba")
if(p){p=e.c
p===$&&A.c("br")
o=e.fy
o===$&&A.c("_skipP")
h=p.al(o)!==0}else h=!1
e.li()
if(!h)h=e.lm(j,n)
else{l.a=j.a=0
p=i.b
p===$&&A.c(d)
if(!p)l.b=j.b=0
i.f=i.e=0}p=e.b1
p.toString
if(p>0){p=e.bL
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
B.d.ab(s,0,4,0)
e.y1=0
e.m1()
p=e.b1
p.toString
f=!1
if(p>0){p=e.y2
o=e.ch
o===$&&A.c("_tlMbY")
if(p>=o){o=e.cx
o.toString
o=p<=o
f=o}}if(!e.kK(f))return!1
p=++e.y2}return!0},
m1(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="_dsp",b2=a9.y2,b3=a9.ok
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
h=a9.bK
h===$&&A.c("_mbData")
if(!(i<h.length))return A.a(h,i)
g=h[i]
if(i>0){for(f=-1;f<16;++f){h=40+f*32
A.aF(b3,h-4,b3,h+12,4)}for(f=-1;f<8;++f){h=f*32
e=584+h
A.aF(b3,e-4,b3,e+4,4)
h=600+h
A.aF(b3,h-4,b3,h+4,4)}}else{for(f=0;f<16;++f){h=40+f*32-1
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
if(k){A.aF(b3,8,d.a,0,16)
A.aF(b3,552,d.b,0,8)
A.aF(b3,568,d.c,0,8)}else if(i===0){B.d.ab(b3,7,28,127)
B.d.ab(b3,551,560,127)
B.d.ab(b3,567,576,127)}h=g.b
h===$&&A.c("isIntra4x4")
if(h){if(k){h=a9.at
h.toString
if(i>=h-1)B.d.ab(b3,24,28,d.a[15])
else{h=a9.k2
e=i+1
if(!(e<h.length))return A.a(h,e)
A.aF(b3,24,h[e].a,0,4)}}A.aF(b3,152,b3,24,4)
A.aF(b3,280,b3,24,4)
A.aF(b3,408,b3,24,4)
for(h=g.c,a=0;a<16;++a,b=b<<2>>>0){a0=A.v(s,b0,B.ck[a])
e=h[a]
if(!(e<10))return A.a(B.c4,e)
B.c4[e].$1(a0)
b.toString
e=a*16
a9.fs(b,new A.ac(c,e,Math.min(384,384),e,!1),a0)}}else{h=A.po(i,b2,g.c[0])
h.toString
if(!(h<7))return A.a(B.cj,h)
B.cj[h].$1(s)
if(b!==0)for(a=0;a<16;++a,b=b<<2>>>0){a0=A.v(s,b0,B.ck[a])
b.toString
h=a*16
a9.fs(b,new A.ac(c,h,Math.min(384,384),h,!1),a0)}}h=g.f
h===$&&A.c("nonZeroUV")
e=A.po(i,b2,g.d)
e.toString
if(!(e<7))return A.a(B.aY,e)
B.aY[e].$1(r)
B.aY[e].$1(q)
e=Math.min(384,384)
a1=new A.ac(c,256,e,256,!1)
if((h&255)!==0){a2=a9.e
if((h&170)!==0){a2===$&&A.c(b1)
a2.bQ(a1,r)
a2.bQ(A.v(a1,b0,16),A.v(r,b0,4))
a3=A.v(a1,b0,32)
a4=A.v(r,b0,128)
a2.bQ(a3,a4)
a2.bQ(A.v(a3,b0,16),A.v(a4,b0,4))}else{a2===$&&A.c(b1)
a2.iq(a1,r)}}a5=new A.ac(c,320,e,320,!1)
h=h>>>8
if((h&255)!==0){e=a9.e
if((h&170)!==0){e===$&&A.c(b1)
e.bQ(a5,q)
e.bQ(A.v(a5,b0,16),A.v(q,b0,4))
h=A.v(a5,b0,32)
a2=A.v(q,b0,128)
e.bQ(h,a2)
e.bQ(A.v(h,b0,16),A.v(a2,b0,4))}else{e===$&&A.c(b1)
e.iq(a5,q)}}h=a9.ax
h.toString
if(b2<h-1){A.aF(d.a,0,b3,520,16)
A.aF(d.b,0,b3,808,8)
A.aF(d.c,0,b3,824,8)}a6=a9.p1.d+i*16
h=i*8
a7=a9.p2.d+h
a8=a9.p3.d+h
for(f=0;f<16;++f)A.aF(n,a6+f*p,b3,40+f*32,16)
for(f=0;f<8;++f){h=f*o
e=f*32
A.aF(m,a7+h,b3,584+e,8)
A.aF(l,a8+h,b3,600+e,8)}++i}},
fs(a,b,c){var s,r,q,p,o,n,m="_dsp"
switch(a>>>30){case 3:s=this.e
s===$&&A.c(m)
s.nz(b,c,!1)
break
case 2:this.e===$&&A.c(m)
r=J.d(b.a,b.d)+4
q=A.l6(J.d(b.a,b.d+4),35468)
p=A.l6(J.d(b.a,b.d+4),85627)
o=A.l6(J.d(b.a,b.d+1),35468)
n=A.l6(J.d(b.a,b.d+1),85627)
A.l8(c,0,r+p,n,o)
A.l8(c,1,r+q,n,o)
A.l8(c,2,r-q,n,o)
A.l8(c,3,r-p,n,o)
break
case 1:s=this.e
s===$&&A.c(m)
s.d7(b,c)
break
default:break}},
kt(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d="_dsp",c=e.p4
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
if(e.b1===1){if(a>0){s=e.e
s===$&&A.c(d)
s.eL(p,o,c,n+4)}if(r.c){s=e.e
s===$&&A.c(d)
s.iI(p,o,c,n)}if(b>0){s=e.e
s===$&&A.c(d)
s.eM(p,o,c,n+4)}if(r.c){s=e.e
s===$&&A.c(d)
s.iJ(p,o,c,n)}}else{m=r.b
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
q.cv(p,o,1,c,16,l,m,f)
q.cv(k,i,1,s,8,l,m,f)
q.cv(h,g,1,s,8,l,m,f)}if(r.c){q=e.e
q===$&&A.c(d)
q.n4(p,o,c,n,m,f)
q.cu(k,i+4,1,s,8,n,m,f)
q.cu(h,g+4,1,s,8,n,m,f)}if(b>0){q=e.e
q===$&&A.c(d)
l=n+4
q.cv(p,o,c,1,16,l,m,f)
q.cv(k,i,s,1,8,l,m,f)
q.cv(h,g,s,1,8,l,m,f)}if(r.c){q=e.e
q===$&&A.c(d)
q.nC(p,o,c,n,m,f)
c=4*s
q.cu(k,i+c,s,1,8,n,m,f)
q.cu(h,g+c,s,1,8,n,m,f)}}},
kJ(){var s,r=this,q=r.ay
q===$&&A.c("_tlMbX")
s=q
for(;;){q=r.CW
q.toString
if(!(s<q))break
r.kt(s,r.y2);++s}},
kK(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=null,a1=a.b1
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
o=A.v(a1,a0,p)
a1=a.p2
a1===$&&A.c("_cacheU")
n=-q
m=A.v(a1,a0,n)
a1=a.p3
a1===$&&A.c("_cacheV")
l=A.v(a1,a0,n)
k=a.y2
a1=a.cx
a1.toString
j=k*16
i=(k+1)*16
if(a2)a.kJ()
if(k!==0){j-=s
a.to=A.v(o,a0,0)
a.x1=A.v(m,a0,0)
a.x2=A.v(l,a0,0)}else{a.to=A.v(a.p1,a0,0)
a.x1=A.v(a.p2,a0,0)
a.x2=A.v(a.p3,a0,0)}a1=k<a1-1
if(a1)i-=s
h=a.as
if(i>h)i=h
a.xr=null
if(a.bX!=null&&j<i){g=a.xr=a.kk(j,i-j)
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
a.lB(j-f,a.z-b,i-j)}if(a1){a1=a.p1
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
lB(a,b,c){if(b<=0||c<=0)return!1
this.kv(a,b,c)
this.ku(a,b,c)
return!0},
dW(a){var s
if((a&-4194304)>>>0===0)s=B.a.j(a,14)
else s=a<0?0:255
return s},
cb(a,b,c,d,e){var s,r,q,p
t.D.a(d)
s=19077*a
r=this.dW(s+26149*c+-3644112)
d.$flags&2&&A.b(d)
q=d.length
if(!(e>=0&&e<q))return A.a(d,e)
d[e]=r
r=e+1
p=this.dW(s-6419*b-13320*c+2229552)
if(!(r<q))return A.a(d,r)
d[r]=p
p=e+2
s=this.dW(s+33050*b+-4527440)
if(!(p<q))return A.a(d,p)
d[p]=s
s=e+3
if(!(s<q))return A.a(d,s)
d[s]=255},
dC(c2,c3,c4,c5,c6,c7,c8,c9,d0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=null,a6=t.D,a7=a6.a(c2.a),a8=c2.d,a9=a6.a(c4.a),b0=c4.d,b1=a6.a(c5.a),b2=c5.d,b3=a6.a(c6.a),b4=c6.d,b5=a6.a(c7.a),b6=c7.d,b7=a6.a(c8.a),b8=c8.d,b9=c3==null,c0=b9?a5:a6.a(c3.a),c1=b9?a5:c3.d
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
a4.cb(a7[a8],j&255,j>>>16,b7,b8)
i=c0!=null
if(i){j=3*k+n+131074>>>2
if(!(c1>=0&&c1<c0.length))return A.a(c0,c1)
h=c0[c1]
s.toString
a4.cb(h,j&255,j>>>16,s,r)}for(g=1;g<=q;++g,k=d,n=e){h=b0+g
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
a4.cb(a7[a1],j&255,j>>>16,b7,b8+a2)
if(!(f<m))return A.a(a7,f)
a1=h*4
a4.cb(a7[f],a0&255,a0>>>16,b7,b8+a1)
if(i){j=a+k>>>1
a0=b+d>>>1
h=c1+h
f=h-1
a3=c0.length
if(!(f>=0&&f<a3))return A.a(c0,f)
f=c0[f]
s.toString
a4.cb(f,j&255,j>>>16,s,r+a2)
if(!(h>=0&&h<a3))return A.a(c0,h)
a4.cb(c0[h],a0&255,a0>>>16,s,r+a1)}}if((d0&1)===0){j=3*n+k+131074>>>2
b9=a8+d0-1
if(!(b9>=0&&b9<m))return A.a(a7,b9)
a6*=4
a4.cb(a7[b9],j&255,j>>>16,b7,b8+a6)
if(i){j=3*k+n+131074>>>2
b9=c1+d0-1
if(!(b9>=0&&b9<c0.length))return A.a(c0,b9)
b9=c0[b9]
s.toString
a4.cb(b9,j&255,j>>>16,s,r+a6)}}},
ku(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.xr
if(f==null)return
s=t.D.a(f.a)
r=f.d
if(a===0){q=c-1
p=a}else{p=a-1
r-=g.b.a
q=c}f=g.Q
o=g.as
if(f+a+c===o)q=o-f-p
n=g.d.X()
m=g.d.gK()*4
for(f=g.b.a,o=s.length,l=n.$flags|0,k=0;k<q;++k){j=(k+p)*m+3
for(i=0;i<b;++i,j+=4){h=r+i
if(!(h>=0&&h<o))return A.a(s,h)
h=s[h]
l&2&&A.b(n)
if(!(j>=0&&j<n.length))return A.a(n,j)
n[j]=h}r+=f}},
kv(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=J.C(g.d.gu(0),0,null),d=g.b.a,c=A.w(e,!1,f,a*d*4),b=g.to
b===$&&A.c("_y")
s=A.v(b,f,0)
b=g.x1
b===$&&A.c("_u")
r=A.v(b,f,0)
b=g.x2
b===$&&A.c("_v")
q=A.v(b,f,0)
p=a+a1
o=B.a.j(a0+1,1)
n=d*4
d=g.rx
d===$&&A.c("_tmpU")
m=A.v(d,f,0)
d=g.ry
d===$&&A.c("_tmpV")
l=A.v(d,f,0)
if(a===0){g.dC(s,f,r,q,r,q,c,f,a0)
k=a1}else{d=g.RG
d===$&&A.c("_tmpY")
g.dC(d,s,m,l,r,q,A.v(c,f,-n),c,a0)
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
g.dC(A.v(s,f,-i),s,m,l,r,q,A.v(c,f,b),c,a0)}d=s.d
b=g.p4
b.toString
s.d=d+b
if(g.Q+p<g.as){d=g.RG
d===$&&A.c("_tmpY")
d.dH(0,a0,s)
g.rx.dH(0,o,r)
g.ry.dH(0,o,q);--k}else if((p&1)===0)g.dC(s,f,r,q,r,q,A.v(c,f,n),f,a0)
return k},
kk(a,b){var s,r,q,p,o,n,m,l,k,j=this,i="_alphaPlane",h=j.b,g=h.a,f=h.b
if(a<0||b<=0||a+b>f)return null
if(a===0){h=g*f
j.b4=new Uint8Array(h)
s=j.bX
r=new A.lq(s,g,f)
q=s.F()
p=r.d=q&3
r.e=B.a.j(q,2)&3
r.f=B.a.j(q,4)&3
r.r=B.a.j(q,6)&3
if(r.gi8())if(p===0){if(s.c-s.d<h)r.r=1}else if(p===1){o=new A.bZ(B.aF,A.j([],t.J))
o.a=g
o.b=f
h=A.j([],t.nK)
p=A.j([],t.ip)
n=new Uint32Array(2)
m=new A.is(s,n)
n=m.e=J.C(B.p.gu(n),0,null)
l=s.F()
n.$flags&2&&A.b(n)
if(0>=n.length)return A.a(n,0)
n[0]=l
l=s.F()
n.$flags&2&&A.b(n)
if(1>=n.length)return A.a(n,1)
n[1]=l
l=s.F()
n.$flags&2&&A.b(n)
if(2>=n.length)return A.a(n,2)
n[2]=l
l=s.F()
n.$flags&2&&A.b(n)
if(3>=n.length)return A.a(n,3)
n[3]=l
l=s.F()
n.$flags&2&&A.b(n)
if(4>=n.length)return A.a(n,4)
n[4]=l
l=s.F()
n.$flags&2&&A.b(n)
if(5>=n.length)return A.a(n,5)
n[5]=l
l=s.F()
n.$flags&2&&A.b(n)
if(6>=n.length)return A.a(n,6)
n[6]=l
s=s.F()
n.$flags&2&&A.b(n)
if(7>=n.length)return A.a(n,7)
n[7]=s
m.b=!1
p=new A.hE(m,o,h,p)
p.dy=g
p.fr=f
r.x=p
p.cK(g,f,!0)
h=r.x
s=h.ch
p=s.length
if(p===1){if(0>=p)return A.a(s,0)
h=s[0].a===B.cQ&&h.l7()}else h=!1
if(h){r.y=!0
h=r.x
s=h.c
k=s.a*s.b
h.db=0
s=B.a.a7(k,4)
s=new Uint8Array(k+(4-s))
h.cy=s
h.cx=J.a1(B.d.gu(s),0,null)}else{r.y=!1
r.x.f2(g)}}else r.r=1
j.cn=r}h=j.cn
if(h!=null)if(!h.w){s=j.b4
s===$&&A.c(i)
if(!h.mM(a,b,s))return null}h=j.b4
h===$&&A.c(i)
return A.w(h,!1,null,a*g)},
lm(a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.fr.b,a4=a2.dy,a5=a2.k1
a5===$&&A.c("_segment")
if(!(a5<4))return A.a(a4,a5)
s=a4[a5]
a5=a2.bK
a5===$&&A.c("_mbData")
a4=a2.y1
if(!(a4<a5.length))return A.a(a5,a4)
r=a5[a4]
q=A.w(r.a,!1,null,0)
a4=a2.k3
a4===$&&A.c("_mbInfo")
if(0>=a4.length)return A.a(a4,0)
p=a4[0]
q.ni(0,q.c-q.d,0)
a4=r.b
a4===$&&A.c("isIntra4x4")
if(!a4){o=A.w(new Int16Array(16),!1,null,0)
a4=a6.b
a5=p.b
if(1>=a3.length)return A.a(a3,1)
n=a2.e9(a7,a3[1],a4+a5,s.b,0,o)
a6.b=p.b=n>0?1:0
if(n>1)a2.mn(o,q)
else{m=B.a.j(J.d(o.a,o.d)+3,3)
for(l=0;l<256;l+=16)J.a0(q.a,q.d+l,m)}k=a3[0]
j=1}else{if(3>=a3.length)return A.a(a3,3)
k=a3[3]
j=0}i=a6.a&15
h=p.a&15
for(g=0,f=0;f<4;++f){e=h&1
for(d=0,c=0;c<4;++c){n=a2.e9(a7,k,e+(i&1),s.a,j,q)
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
i=B.a.av(a6.a,a5)
h=B.a.av(p.a,a5)
for(d=0,f=0;f<2;++f){e=h&1
for(c=0;c<2;++c){if(2>=a4)return A.a(a3,2)
n=a2.e9(a7,a3[2],e+(i&1),s.c,0,q)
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
mn(a,b){var s,r,q,p,o,n,m,l,k,j,i=new Int32Array(16)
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
J.a0(b.a,b.d+k,p)
p=B.a.j(l+m,3)
J.a0(b.a,b.d+(k+16),p)
p=B.a.j(q-n,3)
J.a0(b.a,b.d+(k+32),p)
p=B.a.j(l-m,3)
J.a0(b.a,b.d+(k+48),p)
k+=64}},
kR(a,b){var s,r,q,p,o,n,m
t.L.a(b)
if(a.al(b[3])===0)s=a.al(b[4])===0?2:3+a.al(b[5])
else if(a.al(b[6])===0)s=a.al(b[7])===0?5+a.al(159):7+2*a.al(165)+a.al(145)
else{r=a.al(b[8])
q=9+r
if(!(q<11))return A.a(b,q)
p=2*r+a.al(b[q])
if(!(p<4))return A.a(B.bE,p)
o=B.bE[p]
n=o.length
for(s=0,m=0;m<n;++m)s+=s+a.al(o[m])
s+=3+B.a.P(8,p)}return s},
e9(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j
t.ac.a(b)
t.L.a(d)
s=b.length
if(!(e<s))return A.a(b,e)
r=b[e].a
if(!(c<r.length))return A.a(r,c)
q=r[c]
for(;e<16;e=p){if(a.al(q[0])===0)return e
while(a.al(q[1])===0){++e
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
if(a.al(q[2])===0){if(1>=r)return A.a(o,1)
q=o[1]
n=1}else{n=this.kR(a,q)
if(2>=r)return A.a(o,2)
q=o[2]}if(!(e>=0&&e<16))return A.a(B.bY,e)
r=B.bY[e]
m=a.b
m===$&&A.c("_range")
l=a.f6(B.a.j(m,1))
m=a.b
if(m>>>0!==m||m>=128)return A.a(B.av,m)
k=B.av[m]
a.b=B.c7[m]
m=a.d
m===$&&A.c("_bits")
a.d=m-k
m=l!==0?-n:n
j=d[e>0?1:0]
J.a0(f.a,f.d+r,m*j)}return 16},
li(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.y1,g=4*h,f=i.go,e=i.id,d=i.bK
d===$&&A.c("_mbData")
if(!(h<d.length))return A.a(d,h)
s=d[h]
h=i.c
h===$&&A.c("br")
h=h.al(145)===0
s.b=h
if(!h){if(i.c.al(156)!==0)r=i.c.al(128)!==0?1:3
else r=i.c.al(163)!==0?2:0
h=s.c
h.$flags&2&&A.b(h)
h[0]=r
f.toString
B.d.ab(f,g,g+4,r)
B.d.ab(e,0,4,r)}else{q=s.c
for(p=0,o=0;o<4;++o,p=j){r=e[o]
for(n=0;n<4;++n){h=g+n
if(!(h<f.length))return A.a(f,h)
d=f[h]
if(!(d<10))return A.a(B.c_,d)
d=B.c_[d]
if(!(r>=0&&r<10))return A.a(d,r)
m=d[r]
l=i.c.al(m[0])
if(!(l<18))return A.a(B.at,l)
k=B.at[l]
while(k>0){d=i.c
if(!(k<9))return A.a(m,k)
d=2*k+d.al(m[k])
if(!(d>=0&&d<18))return A.a(B.at,d)
k=B.at[d]}r=-k
f.$flags&2&&A.b(f)
f[h]=r}j=p+4
f.toString
B.d.ar(q,p,j,f,g)
e.$flags&2&&A.b(e)
if(!(o<4))return A.a(e,o)
e[o]=r}}if(i.c.al(142)===0)h=0
else if(i.c.al(114)===0)h=2
else h=i.c.al(183)!==0?1:3
s.d=h}}
A.fm.prototype={
a9(a){var s,r
for(s=0;r=a-1,a>0;a=r)s=(s|B.a.W(this.al(128),r))>>>0
return s},
cH(a){var s=this.a9(a)
return this.a9(1)===1?-s:s},
al(a){var s,r=this,q=r.b
q===$&&A.c("_range")
s=r.f6(B.a.j(q*a,8))
if(r.b<=126)r.mb()
return s},
f6(a){var s,r,q,p,o,n=this,m="_value",l=n.d
l===$&&A.c("_bits")
if(l<0){s=n.a
r=s.c
q=s.d
if(r-q>=1){p=s.F()
l=n.c
l===$&&A.c(m)
n.c=(p|l<<8)>>>0
l=n.d+8
n.d=l
o=l}else{if(q<r){l=s.F()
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
if(B.a.aR(l,o)>a){s=n.b
s===$&&A.c("_range")
r=a+1
n.b=s-r
n.c=l-B.a.W(r,o)
return 1}else{n.b=a
return 0}},
mb(){var s,r=this,q=r.b
q===$&&A.c("_range")
if(!(q>=0&&q<128))return A.a(B.av,q)
s=B.av[q]
r.b=B.c7[q]
q=r.d
q===$&&A.c("_bits")
r.d=q-s}}
A.l4.prototype={
eM(a,b,c,d){var s,r
t.D.a(a)
for(s=0;s<16;++s){r=b+s
if(this.fR(a,r,c,d))this.dj(a,r,c)}},
eL(a,b,c,d){var s,r
t.D.a(a)
for(s=0;s<16;++s){r=b+s*c
if(this.fR(a,r,1,d))this.dj(a,r,1)}},
iJ(a,b,c,d){var s
t.D.a(a)
for(s=1;s<=3;++s)this.eM(a,b+4*s*c,c,d)},
iI(a,b,c,d){var s
t.D.a(a)
for(s=1;s<=3;++s)this.eL(a,b+4*s,c,d)},
nC(a,b,c,d,e,f){var s
t.D.a(a)
for(s=1;s<=3;++s)this.cu(a,b+4*s*c,c,1,16,d,e,f)},
n4(a,b,c,d,e,f){var s
t.D.a(a)
for(s=1;s<=3;++s)this.cu(a,b+4*s,1,c,16,d,e,f)},
cv(a5,a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
t.D.a(a5)
for(s=3*a7,r=a5.length,q=2*a7,p=a4.c,o=a4.e,n=a5.$flags|0,m=0;m<a9;++m,a6+=a8)if(a4.fS(a5,a6,a7,b0,b1))if(a4.fJ(a5,a6,a7,b2))a4.dj(a5,a6,a7)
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
cu(a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this
t.D.a(a0)
for(s=2*a2,r=a0.length,q=a.d,p=a.e,o=a0.$flags|0,n=0;n<a4;++n,a1+=a3)if(a.fS(a0,a1,a2,a5,a6))if(a.fJ(a0,a1,a2,a7))a.dj(a0,a1,a2)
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
dj(a,b,c){var s,r,q,p,o,n,m,l,k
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
fJ(a,b,c,d){var s,r,q,p,o,n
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
fR(a,b,c,d){var s,r,q,p,o,n,m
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
fS(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g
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
bQ(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=t.m6.a(a.a),d=t.D.a(a0.a),c=this.f,b=a.d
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
nz(a,b,c){this.bQ(a,b)
if(c)this.bQ(A.v(a,null,16),A.v(b,null,4))},
d7(a,b){var s,r,q,p,o,n
for(s=J.d(a.a,a.d)+4+65536,r=0;r<4;++r)for(q=r*32,p=0;p<4;++p){o=p+q
n=J.d(b.a,b.d+o)+(B.a.j(s,3)-8192)
if(!((n&-256)>>>0===0))n=n<0?0:255
J.a0(b.a,b.d+o,n)}},
iq(a,b){var s=this,r=null
if(J.d(a.a,a.d)!==0)s.d7(a,b)
if(J.d(a.a,a.d+16)!==0)s.d7(A.v(a,r,16),A.v(b,r,4))
if(J.d(a.a,a.d+32)!==0)s.d7(A.v(a,r,32),A.v(b,r,128))
if(J.d(a.a,a.d+48)!==0)s.d7(A.v(a,r,48),A.v(b,r,132))}}
A.lb.prototype={}
A.ln.prototype={}
A.lp.prototype={}
A.fl.prototype={}
A.lo.prototype={}
A.l5.prototype={}
A.bW.prototype={}
A.fr.prototype={}
A.iw.prototype={}
A.fs.prototype={}
A.ft.prototype={}
A.fn.prototype={
cm(){var s,r,q,p,o=this,n=o.b
if(n.aA(8)!==47)return!1
s=n.aA(14)+1
r=n.aA(14)+1
q=n.aA(1)
o.dy=s
o.fr=r
p=o.c
p.f=B.aG
p.a=s
p.b=r
p.d=q!==0
if(n.aA(3)!==0)return!1
return!0},
bW(){var s,r,q,p,o,n,m=this,l=null
m.f=0
if(!m.cm())return l
m.cK(m.dy,m.fr,!0)
m.f2(m.dy)
s=m.dy
m.d=A.Q(l,l,B.e,0,B.j,m.fr,l,0,4,l,B.e,s,!1)
s=m.cx
s.toString
r=m.c
q=r.a
p=r.b
if(!m.dZ(s,q,p,p,m.glw()))return l
s=r.w
if(s.length!==0){o=A.w(new A.ai(s),!1,l,0)
s=m.d
s.toString
s.e=A.n3(o)}n=r.r
if(n!=null)m.d.c=new A.bI("ICC_PROFILE",B.S,n)
return m.d},
f2(a){var s,r=this,q=r.c
q=q.a*q.b+a
s=new Uint32Array(q+a*16)
r.cx=s
r.cy=J.C(B.p.gu(s),0,null)
r.db=q
return!0},
m_(a){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=l.b
r=s.aA(2)
q=l.CW
p=B.a.P(1,r)
if((q&p)>>>0!==0)return!1
l.CW=(q|p)>>>0
o=new A.iv(B.cP)
B.c.C(l.ch,o)
if(!(r<4))return A.a(B.cf,r)
q=B.cf[r]
o.a=q
o.b=a[0]
o.c=a[1]
switch(q.a){case 0:case 1:s=s.aA(3)+2
o.e=s
o.d=l.cK(A.cj(o.b,s),A.cj(o.c,o.e),!1)
break
case 3:n=s.aA(8)+1
if(n>16)m=0
else if(n>4)m=1
else{s=n>2?2:3
m=s}B.c.i(a,0,A.cj(o.b,m))
o.e=m
o.d=l.cK(n,1,!1)
l.kz(n,o)
break
case 2:break}return!0},
cK(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(c)for(s=k.b,r=t.t,q=b,p=a;s.aA(1)!==0;){o=A.j([p,q],r)
if(!k.m_(o))throw A.e(A.k("Invalid Transform"))
p=o[0]
q=o[1]}else{q=b
p=a}s=k.b
if(s.aA(1)!==0){n=s.aA(4)
if(!(n>=1&&n<=11))throw A.e(A.k("Invalid Color Cache"))}else n=0
if(!k.lO(p,q,n,c))throw A.e(A.k("Invalid Huffman Codes"))
if(n>0){s=B.a.P(1,n)
k.w=s
k.x=new A.lg(new Uint32Array(s),32-n)}else k.w=0
s=k.c
s.a=p
s.b=q
m=k.z
k.Q=A.cj(p,m)
k.y=m===0?4294967295:B.a.P(1,m)-1
if(c){k.f=0
return null}l=new Uint32Array(p*q)
if(!k.dZ(l,p,q,q,null))throw A.e(A.k("Failed to decode image data."))
k.f=0
return l},
dZ(b6,b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=506832829
t.ec.a(c0)
s=b4.f
r=B.a.U(s,b7)
q=B.a.a7(s,b7)
p=b7*b8
o=b7*b9
if(s>=o){if(c0!=null)c0.$2(b9,!1)
return!0}n=b4.fB(q,r)
m=b4.w
l=280+m
k=m>0?b4.x:null
j=b4.y
for(m=b6.length,i=b4.b,h=c0!=null,g=b6.$flags|0,f=s;f<o;){if((q&j)>>>0===0){e=b4.cM(b4.as,b4.Q,b4.z,q,r)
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
a1=B.a.a3(A.co(a0,b5),b)
a&2&&A.b(d)
if(!(a1<d.length))return A.a(d,a1)
d[a1]=a0;++s}q=c}continue}if(i.a>=32)i.ci()
if(n.e){a2=i.d5()&63
d=n.f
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
a1=B.a.a3(A.co(a0,b5),b)
a&2&&A.b(d)
if(!(a1<d.length))return A.a(d,a1)
d[a1]=a0;++s}q=c}continue}}else a4=n.cp(0,i)
if(a4<256){if(n.b){d=n.c
g&2&&A.b(b6)
if(!(f>=0&&f<m))return A.a(b6,f)
b6[f]=(d|a4<<8)>>>0}else{a5=n.cp(1,i)
if(i.a>=32)i.ci()
a6=A.qo(n.cp(2,i),a4,a5,n.cp(3,i))
g&2&&A.b(b6)
if(!(f>=0&&f<m))return A.a(b6,f)
b6[f]=a6}++f;++q
if(q>=b7){++r
if(h&&r<=b9)c0.$2(r,!0)
if(k!=null)for(d=k.a,b=k.b,a=d.$flags|0;s<f;){if(!(s>=0&&s<m))return A.a(b6,s)
a0=b6[s]
a1=B.a.a3(A.co(a0,b5),b)
a&2&&A.b(d)
if(!(a1<d.length))return A.a(d,a1)
d[a1]=a0;++s}q=c}}else if(a4<280){a7=b4.dn(a4-256)
a8=n.cp(4,i)
if(i.a>=32)i.ci()
a9=b4.fT(b7,b4.dn(a8))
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
if(h&&r<=b9)c0.$2(r,!0)}if((q&j)>>>0!==0){e=b4.cM(b4.as,b4.Q,b4.z,q,r)
d=b4.ax
if(!(e<d.length))return A.a(d,e)
n=d[e]}if(k!=null)for(d=k.a,b=k.b,a=d.$flags|0;s<f;){if(!(s>=0&&s<m))return A.a(b6,s)
a0=b6[s]
a1=B.a.a3(A.co(a0,b5),b)
a&2&&A.b(d)
if(!(a1<d.length))return A.a(d,a1)
d[a1]=a0;++s}}else if(a4<l){b2=a4-280
while(s<f){k.toString
if(!(s>=0&&s<m))return A.a(b6,s)
d=b6[s]
b=k.a
a=B.a.a3(A.co(d,b5),k.b)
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
b3=B.a.a3(A.co(a1,b5),a)
a0&2&&A.b(d)
if(!(b3<b))return A.a(d,b3)
d[b3]=a1;++s}q=c}}else return!1}if(h)c0.$2(r>b9?b9:r,!1)
b4.f=f
return!0},
l7(){var s,r,q,p,o,n,m,l
if(this.w>0)return!1
for(s=this.at,r=this.ax,q=r.length,p=0;p<s;++p){if(!(p<q))return A.a(r,p)
o=r[p].a
n=o.length
if(1>=n)return A.a(o,1)
m=o[1]
l=m.a
m=m.b
if(!(m<l.length))return A.a(l,m)
if(l[m].a>0)return!1
if(2>=n)return A.a(o,2)
m=o[2]
l=m.a
m=m.b
if(!(m<l.length))return A.a(l,m)
if(l[m].a>0)return!1
if(3>=n)return A.a(o,3)
n=o[3]
m=n.a
n=n.b
if(!(n<m.length))return A.a(m,n)
if(m[n].a>0)return!1}return!0},
kC(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(b&&B.a.a7(a,16)!==0)return
s=g.r
r=a-s
q=g.dy
p=q*s
while(r>0){o=r>16?16:r
n=q*o
m=q*s
l=g.db
g.f3(s,o,p)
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
jT(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="_pixels8",d=f.f,c=B.a.U(d,a1),b=B.a.a7(d,a1),a=a1*a2,a0=a1*a3
if(d>=a0){f.dl(c)
return!0}s=f.fB(b,c)
r=f.y
q=f.b
for(;;){if(!(!q.b&&d<a0))break
if((b&r)>>>0===0){p=f.cM(f.as,f.Q,f.z,b,c)
o=f.ax
if(!(p<o.length))return A.a(o,p)
s=o[p]}if(q.a>=32)q.ci()
n=s.cp(0,q)
if(n<256){o=f.cy
o===$&&A.c(e)
o.$flags&2&&A.b(o)
if(!(d>=0&&d<o.length))return A.a(o,d)
o[d]=n;++d;++b
if(b>=a1){++c
if(B.a.a7(c,16)===0)f.dl(c)
b=0}}else if(n<280){m=f.dn(n-256)
l=s.cp(4,q)
if(q.a>=32)q.ci()
k=f.fT(a1,f.dn(l))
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
if(B.a.a7(c,16)===0)f.dl(c)}if(d<a0&&(b&r)>>>0!==0){p=f.cM(f.as,f.Q,f.z,b,c)
o=f.ax
if(!(p<o.length))return A.a(o,p)
s=o[p]}}else return!1}f.dl(c)
f.f=d
return!0},
dl(a){var s,r,q=this,p=q.r,o=a-p,n=q.cy
n===$&&A.c("_pixels8")
s=A.w(n,!1,null,q.c.a*p)
if(o>0){n=q.dx
n.toString
r=A.w(n,!1,null,q.dy*p)
n=q.ch
if(0>=n.length)return A.a(n,0)
n[0].mG(p,p+o,s,r)}q.r=a},
lx(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.c.a,f=h.r
if(b)if(B.a.a7(a,16)!==0)return
s=a-f
if(s<=0){h.r=a
return}h.f3(f,s,g*f)
g=h.cx
g.toString
r=h.d.X()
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
f3(a,b,c){var s,r=this,q=r.ch,p=q.length,o=r.c.a,n=a+b,m=r.db,l=r.cx
l.toString
B.p.ar(l,m,m+o*b,l,c)
for(;s=p-1,p>0;p=s){if(!(s>=0&&s<q.length))return A.a(q,s)
o=q[s]
l=r.cx
l.toString
o.nd(a,n,l,m,l,m)}},
lO(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=1,c=null
if(a1&&e.b.aA(1)!==0){s=2+e.b.aA(3)
r=A.cj(a,s)
q=A.cj(b,s)
p=r*q
o=e.cK(r,q,!1)
if(o==null)return!1
e.z=s
for(n=o.length,m=o.$flags|0,l=d,k=0;k<p;++k){if(!(k<n))return A.a(o,k)
j=o[k]>>>8&65535
m&2&&A.b(o)
o[k]=j
if(j>=l)l=j+1}if(l>1){c=new Int32Array(l)
B.u.ab(c,0,l,-1)
for(d=0,k=0;k<p;++k){if(!(k<n))return A.a(o,k)
i=o[k]
if(!(i<l))return A.a(c,i)
if(c[i]===-1){h=d+1
c[i]=d
d=h}g=c[i]
m&2&&A.b(o)
o[k]=g}}else d=l}else{o=null
l=1}if(e.b.b)return!1
f=e.lP(a0,d,l,c)
if(f==null)return!1
e.as=o
e.at=d
e.ax=f
return!0},
em(a,b,c,d,e,f){var s,r=a.a,q=a.b,p=d
do{p-=c
s=q+(b+p)
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
s.a=e
s.b=f}while(p>0)},
lb(a,b,c){var s=B.a.W(1,b-c)
while(b<15){s-=a[b]
if(s<=0)break;++b
s=s<<1>>>0}return b-c},
fF(a,b){var s=B.a.W(1,b-1)
while((a&s)>>>0!==0)s=s>>>1
return s!==0?((a&s-1)>>>0)+s:a},
hm(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=B.a.P(1,a6),a3=new Int32Array(16),a4=new Int32Array(16)
for(s=a7.length,r=0;r<a8;++r){if(!(r<s))return A.a(a7,r)
q=a7[r]
if(q>15)return 0
if(!(q>=0))return A.a(a3,q)
a3[q]=a3[q]+1}if(a3[0]===a8)return 0
a4[1]=0
for(p=1;p<15;p=o){q=a3[p]
if(q>B.a.P(1,p))return 0
o=p+1
a4[o]=a4[p]+q}for(q=a9!=null,r=0;r<a8;++r){if(!(r<s))return A.a(a7,r)
n=a7[r]
if(n>0)if(q){if(!(n<16))return A.a(a4,n)
m=a4[n]
if(m>=a8)return 0
a4[n]=m+1
a9.$flags&2&&A.b(a9)
if(!(m>=0&&m<a9.length))return A.a(a9,m)
a9[m]=r}else{if(!(n<16))return A.a(a4,n)
a4[n]=a4[n]+1}}if(a4[15]===1){if(q){a5.toString
if(0>=a9.length)return A.a(a9,0)
a1.em(a5,0,1,a2,0,a9[0])}return a2}l=a2-1
for(s=a5==null,k=0,j=1,i=1,r=0,p=1,h=2;p<=a6;++p,h=h<<1>>>0){i=i<<1>>>0
j+=i
if(!(p<16))return A.a(a3,p)
i-=a3[p]
if(i<0)return 0
if(s)continue
for(g=p&255;a3[p]>0;a3[p]=a3[p]-1,r=f){f=r+1
if(!(r>=0&&r<a9.length))return A.a(a9,r)
a1.em(a5,k,h,a2,g,a9[r])
k=a1.fF(k,p)}}for(p=a6+1,s=!s,e=a2,d=0,c=4294967295,h=2;p<=15;++p,h=h<<1>>>0){i=i<<1>>>0
j+=i
i-=a3[p]
if(i<0)return 0
for(g=p-a6&255;a3[p]>0;a3[p]=a3[p]-1){b=(k&l)>>>0
if(b!==c){if(s)d+=e
a=a1.lb(a3,p,a6)
e=B.a.W(1,a)
a2+=e
if(s){q=a5.a
m=a5.b+b
if(!(m>=0&&m<q.length))return A.a(q,m)
m=q[m]
m.a=a+a6&255
m.b=d-b}c=b}if(s){f=r+1
if(!(r>=0&&r<a9.length))return A.a(a9,r)
a0=a9[r]
a1.em(a5,d+B.a.av(k,a6),h,e,g,a0)
r=f}k=a1.fF(k,p)}}if(j!==2*a4[15]-1)return 0
return a2},
hn(a,b,c,d){var s,r,q,p,o,n,m=this.hm(null,b,c,d,null)
if(m===0||a==null)return m
s=a.b
r=s.d
q=s.e
if(r+m>=q){p=new A.ey()
if(m>q)q=m
o=A.n7(q)
p.e=q
p.b=p.a=o
a.b=p
s=p}n=new Uint16Array(d)
this.hm(s.b,b,c,d,n)
return m},
lN(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=new A.hl(new A.ey())
c.eV(128)
if(this.hn(c,7,a,19)===0)return!1
s=this.b
if(s.aA(1)!==0){r=2+s.aA(2+2*s.aA(3))
if(r>b)return!1}else r=b
for(q=8,p=0;p<b;r=o){o=r-1
if(r===0)break
if(s.a>=32)s.ci()
n=c.b.a
n.toString
m=n.a
n=n.b+(s.d5()&127)
if(!(n<m.length))return A.a(m,n)
l=m[n]
s.a=s.a+l.a
k=l.b
if(k<16){j=p+1
a0.$flags&2&&A.b(a0)
if(!(p>=0&&p<a0.length))return A.a(a0,p)
a0[p]=k
if(k!==0)q=k
p=j}else{i=k-16
if(!(i<3))return A.a(B.bA,i)
h=B.bA[i]
g=B.ew[i]
f=s.aA(h)+g
if(p+f>b)return!1
e=k===16?q:0
for(n=a0.$flags|0;d=f-1,f>0;f=d,p=j){j=p+1
n&2&&A.b(a0)
if(!(p>=0&&p<a0.length))return A.a(a0,p)
a0[p]=e}}}return!0},
fZ(a,b,c){var s,r,q,p,o,n,m,l=this.b,k=l.aA(1)
B.u.ab(b,0,a,0)
if(k!==0){s=l.aA(1)
r=l.aA(l.aA(1)===0?1:8)
b.$flags&2&&A.b(b)
q=b.length
if(!(r<q))return A.a(b,r)
b[r]=1
if(s+1===2){r=l.aA(8)
if(!(r<q))return A.a(b,r)
b[r]=1}p=!0}else{o=new Int32Array(19)
n=l.aA(4)+4
for(m=0;m<n;++m){if(!(m<19))return A.a(B.as,m)
s=B.as[m]
q=l.aA(3)
if(!(s<19))return A.a(o,s)
o[s]=q}p=this.lN(o,a,b)}return p&&!l.b?this.hn(c,8,b,a):0},
dd(a,b,c){var s=c.a,r=a.a
c.a=s+r
c.b=(c.b|B.a.P(a.b,b))>>>0
return r},
ju(a){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=a.a,r=s.length,q=a.f,p=q.length,o=0;o<64;++o){if(!(o<p))return A.a(q,o)
n=q[o]
if(0>=r)return A.a(s,0)
m=s[0]
l=m.a
m=m.b+o
if(!(m<l.length))return A.a(l,m)
k=l[m]
m=k.b
if(m>=256){n.a=k.a+256
n.b=m}else{n.b=n.a=0
j=B.a.av(o,i.dd(k,8,n))
if(1>=r)return A.a(s,1)
m=s[1]
l=m.a
m=m.b+j
if(!(m<l.length))return A.a(l,m)
j=B.a.av(j,i.dd(l[m],16,n))
if(2>=r)return A.a(s,2)
m=s[2]
l=m.a
m=m.b+j
if(!(m<l.length))return A.a(l,m)
j=B.a.av(j,i.dd(l[m],0,n))
if(3>=r)return A.a(s,3)
m=s[3]
l=m.a
m=m.b+j
if(!(m<l.length))return A.a(l,m)
B.a.av(j,i.dd(l[m],24,n))}}},
lP(a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=null,a7=a9>0,a8=280+(a7?B.a.P(1,a9):0)
if(!(a9<12))return A.a(B.bJ,a9)
s=B.bJ[a9]
r=b2==null
if(r&&b0!==b1)return a6
q=new Int32Array(a8)
p=J.aj(b0,t.co)
for(o=0;o<b0;++o)p[o]=A.rA()
n=new A.hl(new A.ey())
n.eV(b0*s)
a5.ay=n
for(n=!r,m=0;m<b1;++m){if(n){if(!(m<b2.length))return A.a(b2,m)
l=b2[m]===-1}else l=!1
if(l)for(k=0;k<5;++k){j=B.bL[k]
if(a5.fZ(k===0&&a7?j+B.a.P(1,a9):j,q,a6)===0)return a6}else{if(r)l=m
else{if(!(m<b2.length))return A.a(b2,m)
l=b2[m]}if(!(l>=0&&l<b0))return A.a(p,l)
i=p[l]
h=i.a
for(l=h.length,g=0,f=!0,e=0,k=0;k<5;++k){j=B.bL[k]
if(k===0&&a7)j+=B.a.P(1,a9)
d=a5.fZ(j,q,a5.ay)
c=a5.ay.b.b
c.toString
B.c.i(h,k,c)
if(d===0)return a6
if(f&&B.iX[k]===1){if(!(k<l))return A.a(h,k)
c=h[k]
b=c.a
c=c.b
if(!(c<b.length))return A.a(b,c)
f=b[c].a===0}if(!(k<l))return A.a(h,k)
c=h[k]
b=c.a
c=c.b
if(!(c<b.length))return A.a(b,c)
e+=b[c].a
c=a5.ay.b
c.d+=d
b=c.b
c.b=new A.ex(b.a,b.b+d)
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
a3=a2[b].b
if(2>=l)return A.a(h,2)
b=h[2]
a2=b.a
b=b.b
if(!(b<a2.length))return A.a(a2,b)
a4=a2[b].b
if(3>=l)return A.a(h,3)
l=h[3]
b=l.a
l=l.b
if(!(l<b.length))return A.a(b,l)
l=(b[l].b<<24|a3<<16|a4)>>>0
i.c=l
if(e===0){c=h[0]
b=c.a
c=c.b
if(!(c<b.length))return A.a(b,c)
c=b[c].b<256}if(c){i.d=!0
b=h[0]
a2=b.a
b=b.b
if(!(b<a2.length))return A.a(a2,b)
i.c=(l|a2[b].b<<8)>>>0}l=c}else l=c
l=!l&&g<6
i.e=l
if(l)a5.ju(i)}}return p},
dn(a){var s
if(a<4)return a+1
s=B.a.j(a-2,1)
return B.a.P(2+(a&1),s)+this.b.aA(s)+1},
fT(a,b){var s,r,q
if(b>120)return b-120
else{s=b-1
if(!(s>=0))return A.a(B.bM,s)
r=B.bM[s]
q=(r>>>4)*a+(8-(r&15))
return q>=1?q:1}},
kz(a,b){var s,r,q,p,o,n,m,l,k=B.a.P(1,B.a.av(8,b.e)),j=new Uint32Array(k),i=b.d
i.toString
s=J.C(B.p.gu(i),0,null)
r=J.C(B.p.gu(j),0,null)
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
cM(a,b,c,d,e){var s
if(c===0||a==null)return 0
s=b*B.a.j(e,c)+B.a.j(d,c)
if(!(s<a.length))return A.a(a,s)
return a[s]},
fB(a,b){var s=this,r=s.cM(s.as,s.Q,s.z,a,b),q=s.ax
if(!(r<q.length))return A.a(q,r)
return q[r]}}
A.hE.prototype={
n0(a,b){return this.kC(a,b)}}
A.ld.prototype={}
A.le.prototype={
gt(a){return this.c}}
A.lj.prototype={}
A.ll.prototype={}
A.mu.prototype={
$1(a){A.m(a)
return a>=1&&a<this.a},
$S:33}
A.m1.prototype={
jb(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a,f=1
for(;;){s=B.a.P(1,f)
if(!(s<g&&f<18))break;++f}h.e!==$&&A.z("_shift")
h.e=32-f
r=new Int32Array(s)
B.u.ab(r,0,s,-1)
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
n1(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
if(d<=2)return
s=e.b
r=e.c
q=e.d
q===$&&A.c("_head")
for(p=d-1,o=s.length,n=e.e,m=q.length,l=r.$flags|0,k=q.$flags|0,j=0;j<p;j=h){if(!(j<o))return A.a(s,j)
i=s[j]
h=j+1
if(!(h<o))return A.a(s,h)
g=A.co(s[h],3332679571)
i=A.co(i,1540483478)
n===$&&A.c("_shift")
f=B.a.iH(g+i>>>0,n)
if(!(f<m))return A.a(q,f)
i=q[f]
l&2&&A.b(r)
if(!(j<r.length))return A.a(r,j)
r[j]=i
k&2&&A.b(q)
q[f]=j}l&2&&A.b(r)
if(!(p<r.length))return A.a(r,p)
r[p]=-1}}
A.lh.prototype={
gia(){var s,r=this,q=r.f
if(q===$){s=new A.li(r).$0()
r.f!==$&&A.o9("lengthBits")
r.f=s
q=s}return q},
i_(a,b){var s=A.iV(b,a),r=A.ql(s),q=this.e,p=A.j0(s)
if(!(p>=0&&p<q.length))return A.a(q,p)
return q[p]+r.a}}
A.li.prototype={
$0(){var s,r,q,p,o,n=new Float64Array(4096)
for(s=this.a.a,r=s.length,q=1;q<=4095;++q){p=A.qi(q)
o=A.iZ(q)
if(!(o>=0&&o<r))return A.a(s,o)
o=s[o]
if(!(q<4096))return A.a(n,q)
n[q]=o+p.a}return n},
$S:19}
A.is.prototype={
d5(){var s,r,q,p=this.a
if(p<32){s=this.d
r=B.a.a3(s[0],p)
s=s[1]
if(!(p>=0))return A.a(B.a8,p)
q=r+((s&B.a8[p])>>>0)*(B.a8[32-p]+1)}else{s=this.d
q=p===32?s[1]:B.a.a3(s[1],p-32)}return q},
aA(a){var s,r,q=this
if(!q.b&&a<25){s=q.d5()
if(!(a<33))return A.a(B.a8,a)
r=B.a8[a]
q.a+=a
q.ci()
return(s&r)>>>0}else{q.b=!0
throw A.e(A.k("Not enough data in input."))}},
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
kX(){var s=this.a,r=new Uint8Array(s.length*2)
B.d.an(r,0,this.b,s)
this.a=r},
V(a,b){var s,r,q,p,o,n=this
while(b>0){s=n.d
r=8-s
q=b<r?b:r
p=B.a.W(1,q)
n.c=(n.c|B.a.W((a&p-1)>>>0,s))>>>0
a=B.a.aR(a,q)
b-=q
s+=q
n.d=s
if(s===8){s=n.b
p=n.a
o=p.length
if(s===o){o=new Uint8Array(o*2)
B.d.an(o,0,s,p)
n.a=o
s=o}else s=p
p=n.b++
o=n.c
s.$flags&2&&A.b(s)
if(!(p<s.length))return A.a(s,p)
s[p]=o
n.d=n.c=0}}},
i6(){var s,r,q,p=this
if(p.d>0){if(p.b===p.a.length)p.kX()
s=p.a
r=p.b++
q=p.c
s.$flags&2&&A.b(s)
if(!(r<s.length))return A.a(s,r)
s[r]=q
p.d=p.c=0}},
eE(){var s=this.b,r=this.a
return s===r.length?r:new Uint8Array(A.o(A.im(r,0,s)))}}
A.lg.prototype={}
A.mp.prototype={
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
$S:17}
A.mq.prototype={
$1(a){return B.a.a3(A.co(a,506832829),this.a)},
$S:17}
A.fo.prototype={}
A.lk.prototype={
mY(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a3.gK(),a2=a3.gI()
if(a1<=0||a2<=0||a1>16383||a2>16383)throw A.e(A.k("WebP images must be between 1x1 and 16383x16383, got "+a1+"x"+a2))
s=a1*a2
r=new Uint8Array(s)
q=new Uint8Array(s)
p=new Uint8Array(s)
o=new Uint8Array(s)
n=a3.ga0()===2||a3.ga0()===4
m=a3.ga0()===1
l=a3.gD()
k=l===255?1:255/l
for(j=k===1,i=!1,h=0,g=0;g<a2;++g)for(f=0;f<a1;++f){e=a3.a
d=e==null?null:e.R(f,g,null)
if(d==null)d=new A.F()
c=m?d.gq():d.gv()
b=m?d.gq():d.gB()
if(j){e=B.a.G(B.b.h(c),0,255)
if(!(h>=0&&h<s))return A.a(r,h)
r[h]=e
e=B.a.G(B.b.h(d.gq()),0,255)
if(!(h<s))return A.a(q,h)
q[h]=e
e=B.a.G(B.b.h(b),0,255)
if(!(h<s))return A.a(p,h)
p[h]=e
e=n?B.a.G(B.b.h(d.gA()),0,255):255
if(!(h<s))return A.a(o,h)
o[h]=e}else{e=B.a.G(B.b.a5(c*k),0,255)
if(!(h>=0&&h<s))return A.a(r,h)
r[h]=e
e=B.a.G(B.b.a5(d.gq()*k),0,255)
if(!(h<s))return A.a(q,h)
q[h]=e
e=B.a.G(B.b.a5(b*k),0,255)
if(!(h<s))return A.a(p,h)
p[h]=e
e=n?B.a.G(B.b.a5(d.gA()*k),0,255):255
if(!(h<s))return A.a(o,h)
o[h]=e}if(!(h>=0&&h<s))return A.a(o,h)
if(o[h]!==255)i=!0;++h}j=i?1:0
a=a1-1|a2-1<<14|j<<28
a0=A.a_(!1,8192)
a0.n(47)
a0.n(a&255)
a0.n(a>>>8&255)
a0.n(a>>>16&255)
a0.n(a>>>24&255)
a0.a4(this.mX(q,r,p,o,a1,a2,i))
return J.C(B.d.gu(a0.c),0,a0.a)},
mX(a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=a8+16-1,a=B.a.T(b,16),a0=a9+16-1,a1=B.a.T(a0,16),a2=a8*a9,a3=new Uint32Array(a2)
for(s=a7.length,r=a4.length,q=a5.length,p=a6.length,o=0;o<a2;++o){if(!(o<s))return A.a(a7,o)
n=a7[o]
if(!(o<r))return A.a(a4,o)
m=a4[o]
if(!(o<q))return A.a(a5,o)
l=a5[o]
if(!(o<p))return A.a(a6,o)
a3[o]=(n<<24|m<<16|l<<8|a6[o])>>>0}k=c.jv(a4,a5,a6,a7,a2)
if(k!=null){j=new A.it(new Uint8Array(4096))
c.my(j,k,a4,a5,a6,a7,a8,a9)
j.i6()
return j.eE()}i=A.w9(a3,a8,a9,4)
n=i.a
if(n){c.jj(a4,a5,a6,a2)
for(o=0;o<a2;++o){if(!(o<s))return A.a(a7,o)
m=a7[o]
if(!(o<r))return A.a(a4,o)
l=a4[o]
if(!(o<q))return A.a(a5,o)
h=a5[o]
if(!(o<p))return A.a(a6,o)
a3[o]=(m<<24|l<<16|h<<8|a6[o])>>>0}}if(i.b){g=A.wX(a3,a8,a9,a,a1,16)
A.wc(a3,a4,a5,a6,a7,a8,a9,a,16,g)}else g=null
if(i.c){f=A.wW(a4,a5,a6,a8,a9,4)
if(f!=null)A.wb(a4,a5,a6,a8,a9,4,f)}else f=null
j=new A.it(new Uint8Array(4096))
if(n){j.V(1,1)
j.V(2,2)}if(g!=null){j.V(1,1)
j.V(0,2)
j.V(2,3)
A.xG(j,a,a1,g)}if(f!=null){e=B.a.j(b,4)
d=B.a.j(a0,4)
j.V(1,1)
j.V(1,2)
j.V(2,3)
c.mt(j,e,d,f)}j.V(0,1)
c.cV(j,a4,a5,a6,a7,a8,a2,!0)
j.i6()
return j.eE()},
cV(d8,d9,e0,e1,e2,e3,e4,e5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4="green",d5=A.wl(d9,e0,e1,e2,e4,e3),d6=new Int32Array(e4),d7=new A.lj(e4,d6,new Int32Array(e4))
A.tZ(d5,d7)
A.wN(d5,A.tY(d7,d9,e0,e1,e2,e3),d9,e0,e1,e2,e3,d7)
s=A.wT(d7)
r=s.a
q=s.b
p=s.c
o=s.d
n=s.e
m=p.length
l=new Int32Array(m)
k=new Int32Array(m)
for(d6=o.length,j=0;j<m;++j){l[j]=A.iZ(p[j])
if(!(j<d6))return A.a(o,j)
k[j]=A.j0(A.iV(e3,o[j]))}i=q.length
h=new Int32Array(i)
g=A.wV(d9,e0,e1,e2,r,q,p,o,e3,h)
f=g>0
e=280+(f?B.a.W(1,g):0)
if(f){d8.V(1,1)
d8.V(g,4)}else d8.V(0,1)
d=e5?this.m7(d9,e0,e1,e2,r,q,l,k,n,h,e3,e4,e):null
if(e5)if(d==null)d8.V(0,1)
else{d8.V(1,1)
d8.V(d.a-2,3)
this.mw(d8,d)}f=d==null
c=f?null:d.d.b
if(c==null)c=1
b=r.length
a=new Int32Array(b)
if(!f){a0=d.d.a
a1=d.a
a2=d.b
for(f=a0.length,a3=n.length,a4=0,a5=0,a6=0;a6<b;++a6){if(!(a6<a3))return A.a(n,a6)
a7=n[a6]
while(a8=a7-a4,a8>=e3){a4+=e3;++a5}a8=B.a.a3(a5,a1)*a2+B.a.aR(a8,a1)
if(!(a8<f))return A.a(a0,a8)
a[a6]=a0[a8]}}a9=J.aj(c,t.d)
for(b0=0;b0<c;++b0)a9[b0]=A.fq(e)
for(f=d9.length,a3=e0.length,a8=e1.length,b1=e2.length,b2=0,b3=0,a6=0;a6<b;++a6){b4=a[a6]
if(!(b4>=0&&b4<c))return A.a(a9,b4)
b5=a9[b4]
if(r[a6]!==0){if(!(b2<i))return A.a(h,b2)
b6=h[b2]
b7=b2+1
b8=q[b2]
if(b6>=0)b5.hx(b6)
else{if(!(b8>=0&&b8<f))return A.a(d9,b8)
b4=d9[b8]
if(!(b8<a3))return A.a(e0,b8)
b9=e0[b8]
if(!(b8<a8))return A.a(e1,b8)
c0=e1[b8]
if(!(b8<b1))return A.a(e2,b8)
b5.hB(b4,b9,c0,e2[b8])}b2=b7}else{if(!(b3<m))return A.a(l,b3)
b5.hy(l[b3],k[b3]);++b3}}c1=A.j([],t.bm)
for(b4=t.L,b0=0;b0<c;++b0){b5=a9[b0]
b9=A.e9(b5.b,e,15)
c0=A.e9(b5.c,256,15)
c2=A.e9(b5.d,256,15)
c3=A.e9(b5.e,256,15)
c4=A.e9(b5.f,40,15)
c5=new A.iF(e,b9,c0,c2,c3,c4)
A.fV(d8,e,b9)
A.fV(d8,256,c0)
A.fV(d8,256,c2)
A.fV(d8,256,c3)
A.fV(d8,40,c4)
c5.r=b4.a(A.ea(new Int32Array(A.o(b9)),e))
c5.w=b4.a(A.ea(new Int32Array(A.o(c0)),256))
c5.x=b4.a(A.ea(new Int32Array(A.o(c2)),256))
c5.y=b4.a(A.ea(new Int32Array(A.o(c3)),256))
c5.z=b4.a(A.ea(new Int32Array(A.o(c4)),40))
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
d8.V(b9,c0[c2])}else{b9===$&&A.c(d4)
if(!(b8>=0&&b8<a3))return A.a(e0,b8)
c2=e0[b8]
b4.a(b9)
b4.a(c0)
b9=B.c.k(b9,c2)
if(c2>>>0!==c2||c2>=c0.length)return A.a(c0,c2)
d8.V(b9,c0[c2])
c2=c6.w
c2===$&&A.c("red")
if(!(b8<f))return A.a(d9,b8)
c0=d9[b8]
b4.a(c2)
b9=b4.a(c6.c)
c2=B.c.k(c2,c0)
if(c0>>>0!==c0||c0>=b9.length)return A.a(b9,c0)
d8.V(c2,b9[c0])
c0=c6.x
c0===$&&A.c("blue")
if(!(b8<a8))return A.a(e1,b8)
b9=e1[b8]
b4.a(c0)
c2=b4.a(c6.d)
c0=B.c.k(c0,b9)
if(b9>>>0!==b9||b9>=c2.length)return A.a(c2,b9)
d8.V(c0,c2[b9])
b9=c6.y
b9===$&&A.c("alpha")
if(!(b8<b1))return A.a(e2,b8)
c2=e2[b8]
b4.a(b9)
c0=b4.a(c6.e)
b9=B.c.k(b9,c2)
if(c2>>>0!==c2||c2>=c0.length)return A.a(c0,c2)
d8.V(b9,c0[c2])}b2=b7}else{if(!(b3<m))return A.a(p,b3)
c7=p[b3]
if(!(b3<d6))return A.a(o,b3)
c8=o[b3];++b3
b9=c6.r
b9===$&&A.c(d4)
c0=A.iZ(c7)
b4.a(b9)
c2=b4.a(c6.b)
if(!(c0>=0&&c0<b9.length))return A.a(b9,c0)
b9=b9[c0]
if(!(c0<c2.length))return A.a(c2,c0)
d8.V(b9,c2[c0])
c9=A.qi(c7)
d0=c9.a
if(d0>0)d8.V(c9.b,d0)
d1=A.iV(e3,c8)
b9=c6.z
b9===$&&A.c("dist")
c0=A.j0(d1)
b4.a(b9)
c2=b4.a(c6.f)
if(!(c0>=0&&c0<b9.length))return A.a(b9,c0)
b9=b9[c0]
if(!(c0<c2.length))return A.a(c2,c0)
d8.V(b9,c2[c0])
d2=A.ql(d1)
d3=d2.a
if(d3>0)d8.V(d2.b,d3)}}},
m7(b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=B.a.U(c6,c5)
for(s=b9.length,r=c1.length,q=c2.length,p=c3.length,o=b5.length,n=b6.length,m=b7.length,l=b8.length,k=c4.length,j=c0.length,i=t.d,h=null,g=0;g<3;++g){f=B.eK[g]
e=B.a.P(1,f)
d=B.a.j(c5+e-1,f)
c=B.a.j(b4+e-1,f)
e=d*c
if(e<2||e>2600)continue
b=J.aj(e,i)
for(a=0;a<e;++a)b[a]=A.fq(c7)
for(a0=0,a1=0,a2=0,a3=0,a4=0;a4<s;++a4){if(!(a4<p))return A.a(c3,a4)
a5=c3[a4]
while(a6=a5-a2,a6>=c5){a2+=c5;++a3}a6=B.a.av(a3,f)*d+B.a.j(a6,f)
if(!(a6<e))return A.a(b,a6)
a7=b[a6]
if(b9[a4]!==0){if(!(a0<k))return A.a(c4,a0)
a8=c4[a0]
a9=a0+1
if(!(a0<j))return A.a(c0,a0)
b0=c0[a0]
if(a8>=0)a7.hx(a8)
else{if(!(b0>=0&&b0<o))return A.a(b5,b0)
a6=b5[b0]
if(!(b0<n))return A.a(b6,b0)
b1=b6[b0]
if(!(b0<m))return A.a(b7,b0)
b2=b7[b0]
if(!(b0<l))return A.a(b8,b0)
a7.hB(a6,b1,b2,b8[b0])}a0=a9}else{if(!(a1<r))return A.a(c1,a1)
a6=c1[a1]
if(!(a1<q))return A.a(c2,a1)
a7.hy(a6,c2[a1]);++a1}}b3=A.wk(b)
if(b3!=null)e=h==null||b3.c<h.d.c
else e=!1
if(e)h=new A.m2(f,d,c,b3)}return h},
mw(a,b){var s,r,q,p,o,n=b.b,m=n*b.c,l=new Uint8Array(m),k=new Uint8Array(m),j=new Uint8Array(m),i=new Uint8Array(m)
B.d.ab(i,0,m,255)
for(s=b.d.a,r=s.length,q=0;q<m;++q){if(!(q<r))return A.a(s,q)
p=s[q]
o=B.a.j(p,8)
if(!(q<m))return A.a(l,q)
l[q]=o&255
if(!(q<m))return A.a(k,q)
k[q]=p&255}this.cV(a,l,k,j,i,n,m,!1)},
jv(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=A.nh(t.p)
for(s=d.length,r=a.length,q=b.length,p=c.length,o=0;o<e;++o){if(!(o<s))return A.a(d,o)
n=d[o]
if(!(o<r))return A.a(a,o)
m=a[o]
if(!(o<q))return A.a(b,o)
l=b[o]
if(!(o<p))return A.a(c,o)
if(k.C(0,(n<<24|m<<16|l<<8|c[o])>>>0)&&k.a>256)return null}s=A.u(k,k.$ti.c)
B.c.eN(s)
return new Uint32Array(A.o(s))},
my(b5,b6,b7,b8,b9,c0,c1,c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=b6.length
b5.V(1,1)
b5.V(3,2)
b5.V(b4-1,8)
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
p[k]=i-l&255}this.cV(b5,s,r,q,p,b4,b4,!1)
b5.V(0,1)
e=t.p
d=A.E(e,e)
for(k=0;k<b4;++k)d.i(0,b6[k],k)
if(b4>16)c=0
else if(b4>4)c=1
else{e=b4>2?2:3
c=e}b=A.u_(c1,c)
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
a0[k]=a8}else{a9=B.a.av(8,c)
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
b2=a7+B.a.av(b1,c)
if(!(b2<a))return A.a(a0,b2)
a8=a0[b2]
b3=B.a.P(b3,((b1&a5)>>>0)*a9)
if(!(b2<a))return A.a(a0,b2)
a0[b2]=(a8|b3)>>>0}}this.cV(b5,a1,a0,a1,a1,b,a,!0)},
jj(a,b,c,d){var s,r,q,p,o,n,m,l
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
mt(a,b,c,d){var s,r,q,p,o,n,m,l
t.p8.a(d)
s=b*c
r=new Uint8Array(s)
q=new Uint8Array(s)
p=new Uint8Array(s)
o=new Uint8Array(s)
B.d.ab(o,0,s,255)
for(n=d.length,m=0;m<s;++m){if(!(m<n))return A.a(d,m)
l=d[m]
r[m]=l.c&255
q[m]=l.b&255
p[m]=l.a&255}this.cV(a,r,q,p,o,b,s,!1)}}
A.m2.prototype={}
A.iF.prototype={}
A.mm.prototype={
$0(){var s,r,q=new Float64Array(4096)
for(s=1;s<4096;++s){r=Math.log(s)
if(!(s<4096))return A.a(q,s)
q[s]=r}return q},
$S:19}
A.fp.prototype={
hB(a,b,c,d){var s,r=this,q=r.b
if(!(b>=0&&b<q.length))return A.a(q,b)
s=q[b]
q.$flags&2&&A.b(q)
q[b]=s+1
if(s===0)r.c9(0,b)
q=r.c
if(!(a>=0&&a<256))return A.a(q,a)
s=q[a]
q.$flags&2&&A.b(q)
q[a]=s+1
if(s===0)r.c9(1,a)
q=r.d
if(!(c>=0&&c<256))return A.a(q,c)
s=q[c]
q.$flags&2&&A.b(q)
q[c]=s+1
if(s===0)r.c9(2,c)
q=r.e
if(!(d>=0&&d<256))return A.a(q,d)
s=q[d]
q.$flags&2&&A.b(q)
q[d]=s+1
if(s===0)r.c9(3,d)},
hx(a){var s,r=this.b,q=280+a
if(!(q>=0&&q<r.length))return A.a(r,q)
s=r[q]
r.$flags&2&&A.b(r)
r[q]=s+1
if(s===0)this.c9(0,q)},
hy(a,b){var s,r=this,q=r.b
if(!(a>=0&&a<q.length))return A.a(q,a)
s=q[a]
q.$flags&2&&A.b(q)
q[a]=s+1
if(s===0)r.c9(0,a)
q=r.f
if(!(b>=0&&b<40))return A.a(q,b)
s=q[b]
q.$flags&2&&A.b(q)
q[b]=s+1
if(s===0)r.c9(4,b)},
cY(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
for(s=this.Q,r=this.as,q=0;q<5;++q){p=this.gcJ()[q]
o=a.gcJ()[q]
n=s[q]
m=r[q]
for(l=o.length,k=p.length,j=n.length,i=0;i<m;++i){if(!(i<j))return A.a(n,i)
h=n[i]
if(!(h>=0&&h<l))return A.a(o,h)
if(o[h]===0)a.c9(q,h)
g=o[h]
if(!(h<k))return A.a(p,h)
f=p[h]
o.$flags&2&&A.b(o)
o[h]=g+f}}a.z=!1},
gcl(){var s,r,q,p,o,n,m,l,k=this
k.e3()
for(s=k.y,r=k.w,q=k.x,p=0,o=0;o<5;++o){n=r[o]
m=q[o]
if(m===0)n=0
else{if(m<4096){l=$.fW()
if(!(m>=0&&m<l.length))return A.a(l,m)
l=l[m]}else l=Math.log(m)
l=(n+m*l)/0.6931471805599453
n=l}p+=n+s[o]*4}return p},
ib(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
a4.e3()
a5.e3()
for(s=a4.x,r=a5.x,q=a4.w,p=a4.y,o=a5.Q,n=a5.as,m=0,l=0;l<5;++l){k=a4.gcJ()[l]
j=a5.gcJ()[l]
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
if(a0>0){if(a0<4096){a2=$.fW()
if(!(a0<a2.length))return A.a(a2,a0)
a2=a2[a0]}else a2=Math.log(a0)
i+=a0*a2}else ++h
a3=a0+a1
if(a3<4096){a2=$.fW()
if(!(a3<a2.length))return A.a(a2,a3)
a2=a2[a3]}else a2=Math.log(a3)
i-=a3*a2}e=s[l]+r[l]
if(e===0)e=0
else{if(e<4096){d=$.fW()
if(!(e>=0&&e<d.length))return A.a(d,e)
d=d[e]}else d=Math.log(e)
d=(i+e*d)/0.6931471805599453
e=d}m+=e+h*4}return m},
gcJ(){var s,r=this,q=r.r
if(q===$){s=A.j([r.b,r.c,r.d,r.e,r.f],t.gF)
r.r!==$&&A.o9("_arrays")
r.r=s
q=s}return q},
c9(a,b){var s,r,q,p,o,n=this.Q
if(!(a<5))return A.a(n,a)
s=n[a]
r=this.as
q=r[a]
if(q===s.length){p=q===0?8:q*2
o=new Int32Array(p)
B.u.an(o,0,q,s)
B.c.i(n,a,o)
s=o}s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=b
r.$flags&2&&A.b(r)
r[a]=q+1},
e3(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
if(a0.z)return
for(s=a0.w,r=s.$flags|0,q=a0.x,p=q.$flags|0,o=a0.y,n=o.$flags|0,m=a0.Q,l=a0.as,k=0;k<5;++k){j=a0.gcJ()[k]
i=m[k]
h=l[k]
for(g=i.length,f=j.length,e=0,d=0,c=0;c<h;++c){if(!(c<g))return A.a(i,c)
b=i[c]
if(!(b>=0&&b<f))return A.a(j,b)
a=j[b]
if(a<4096){b=$.fW()
if(!(a<b.length))return A.a(b,a)
b=b[a]}else b=Math.log(a)
e-=a*b
d+=a}r&2&&A.b(s)
s[k]=e
p&2&&A.b(q)
q[k]=d
n&2&&A.b(o)
o[k]=h}a0.z=!0}}
A.lf.prototype={}
A.ms.prototype={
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
$S:36}
A.c_.prototype={}
A.dc.prototype={
aa(){return"VP8LImageTransformType."+this.b}}
A.iv.prototype={
nd(a,b,c,d,e,f){var s,r,q,p,o=this,n=o.b
switch(o.a.a){case 2:o.mA(e,f,(b-a)*n)
break
case 0:o.nl(a,b,c,d,e,f)
if(b!==o.c){s=f-n
B.p.ar(e,s,s+n,c,f+(b-a-1)*n)}break
case 1:o.mH(a,b,c,d,e,f)
break
case 3:if(d===f&&o.e>0){r=b-a
q=r*A.cj(n,o.e)
p=f+r*n-q
B.p.ar(e,p,p+q,c,f)
o.hQ(a,b,c,p,e,f)}else o.hQ(a,b,c,d,e,f)
break}},
mG(a,b,c,d){var s,r,q,p,o,n,m=this.e,l=B.a.av(8,m),k=this.b,j=this.d
if(l<8){s=B.a.P(1,m)-1
r=B.a.P(1,l)-1
for(q=a;q<b;++q)for(p=0,o=0;o<k;++o){if((o&s)>>>0===0){p=J.d(c.a,c.d);++c.d}m=(p&r)>>>0
if(!(m>=0&&m<j.length))return A.a(j,m)
m=j[m]
J.a0(d.a,d.d,m>>>8&255);++d.d
p=B.a.j(p,l)}}else for(q=a;q<b;++q)for(o=0;o<k;++o){n=J.d(c.a,c.d);++c.d
if(!(n>=0&&n<j.length))return A.a(j,n)
m=j[n]
J.a0(d.a,d.d,m>>>8&255);++d.d}},
hQ(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=this.e,i=B.a.av(8,j),h=this.b,g=this.d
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
o=B.a.av(o,i)}}else for(j=c.length,q=e.$flags|0,p=a;p<b;++p)for(n=0;n<h;++n,f=l,d=m){l=f+1
g.toString
m=d+1
if(!(d>=0&&d<j))return A.a(c,d)
k=c[d]>>>8&255
if(!(k<g.length))return A.a(g,k)
k=g[k]
q&2&&A.b(e)
if(!(f>=0&&f<e.length))return A.a(e,f)
e[f]=k}},
mH(a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.b,a1=a.e,a2=B.a.P(1,a1)-1,a3=A.cj(a0,a1),a4=B.a.j(a5,a.e)*a3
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
i=$.ay()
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
e=$.mX()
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
ct(a,b){return(((a&4278255360)>>>0)+((b&4278255360)>>>0)&4278255360|(a&16711935)+(b&16711935)&16711935)>>>0},
nl(b1,b2,b3,b4,b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=4278190080,b0=a8.b
if(b1===0){s=b3.length
if(!(b4<s))return A.a(b3,b4)
r=a8.ct(b3[b4],a9)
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
m=a8.ct(b3[k],m)
k=o+l
r&2&&A.b(b5)
if(!(k<q))return A.a(b5,k)
b5[k]=m}b4+=b0
b6+=b0;++b1}s=a8.e
j=B.a.P(1,s)
i=j-1
h=A.cj(b0,s)
g=B.a.j(b1,a8.e)*h
for(s=b3.length,r=~i,q=b5.length,f=b1;f<b2;){k=b6-b0
if(!(k>=0&&k<q))return A.a(b5,k)
e=b5[k]
if(!(b4<s))return A.a(b3,b4)
k=a8.ct(b3[b4],e)
b5.$flags&2&&A.b(b5)
if(!(b6<q))return A.a(b5,b6)
b5[b6]=k
for(d=g,c=1;c<b0;c=a1,d=b){k=a8.d
b=d+1
if(!(d<k.length))return A.a(k,d)
a=k[d]>>>8&15
a0=$.ue[a]
a1=((c&r)>>>0)+j
if(a1>b0)a1=b0
a2=b4+c
k=b6+c
a3=k-b0
a4=a1-c
if(a===0)for(a5=b5.$flags|0,l=0;l<a4;++l){a6=k+l
a7=a2+l
if(!(a7>=0&&a7<s))return A.a(b3,a7)
a7=a8.ct(b3[a7],a9)
a5&2&&A.b(b5)
if(!(a6>=0&&a6<q))return A.a(b5,a6)
b5[a6]=a7}else if(a===1){a5=k-1
if(!(a5>=0&&a5<q))return A.a(b5,a5)
m=b5[a5]
for(a5=b5.$flags|0,l=0;l<a4;++l){a6=a2+l
if(!(a6>=0&&a6<s))return A.a(b3,a6)
m=a8.ct(b3[a6],m)
a6=k+l
a5&2&&A.b(b5)
if(!(a6>=0&&a6<q))return A.a(b5,a6)
b5[a6]=m}}else for(l=0;l<a4;++l){a5=k+l
a6=a5-1
if(!(a6>=0&&a6<q))return A.a(b5,a6)
e=a0.$3(b5[a6],b5,a3+l)
a6=a2+l
if(!(a6>=0&&a6<s))return A.a(b3,a6)
a6=a8.ct(b3[a6],e)
b5.$flags&2&&A.b(b5)
if(!(a5>=0&&a5<q))return A.a(b5,a5)
b5[a5]=a6}}b4+=b0
b6+=b0;++f
if((f&i)>>>0===0)g+=h}},
mA(a,b,c){var s,r,q,p,o,n
for(s=a.length,r=a.$flags|0,q=0;q<c;++q){p=b+q
if(!(p<s))return A.a(a,p)
o=a[p]
n=o>>>8&255
r&2&&A.b(a)
a[p]=(o&4278255360|(o&16711935)+(n<<16|n)&16711935)>>>0}}}
A.lq.prototype={
gi8(){var s=this,r=s.d
if(r>1||s.e>=4||s.f>1||s.r!==0)return!1
return!0},
mM(a,b,c){var s,r,q,p,o,n,m=this
if(!m.gi8())return!1
s=m.e
if(!(s<4))return A.a(B.cl,s)
r=B.cl[s]
if(m.d===0){s=m.b
q=a*s
p=m.a
B.d.ar(c,q,q+b*s,p.a,p.d-p.b+q)}else{s=a+b
p=m.x
p===$&&A.c("_vp8l")
p.dx=c
o=p.c
if(m.y)s=p.jT(o.a,o.b,s)
else{n=p.cx
n.toString
p=p.dZ(n,o.a,o.b,s,t.kX.a(p.gn_()))
s=p}if(!s)return!1}if(r!=null){s=m.b
r.$6(s,m.c,s,a,b,c)}if(m.f===1)if(!m.ks(c,m.b,m.c,a,b))return!1
if(a+b>=m.c)m.w=!0
return!0},
ks(a,b,c,d,e){if(b<=0||c<=0||d<0||e<0||d+e>c)return!1
return!0}}
A.bY.prototype={
iv(a){var s,r
a.a4(A.ob(this.a))
s=this.b
r=s.length
a.M(r)
a.a4(s)
if((r&1)===1)a.n(0)}}
A.fu.prototype={
ja(a,b){var s=this,r=a.F()
s.w=0
s.f=(r&1)!==0
s.r=(r&2)===0
s.x=a.d-a.b
s.y=b-16}}
A.hF.prototype={}
A.hj.prototype={}
A.hk.prototype={}
A.ex.prototype={
gt(a){return this.a.length-this.b}}
A.ew.prototype={
cp(a,b){var s,r,q,p,o,n=b.d5()&255,m=this.a
if(!(a<m.length))return A.a(m,a)
s=m[a]
r=s.a
q=s.b+n
if(!(q<r.length))return A.a(r,q)
p=r[q].a-8
if(p>0){b.a+=8
o=b.d5()
m=m[a]
s=m.a
r=m.b+n
if(!(r<s.length))return A.a(s,r)
n=n+s[r].b+((o&B.a.W(1,p)-1)>>>0)}else m=s
s=b.a
r=m.a
m=m.b+n
if(!(m>=0&&m<r.length))return A.a(r,m)
m=r[m]
b.a=s+m.a
return m.b}}
A.ey.prototype={}
A.hl.prototype={
eV(a){var s=this.b=this.a,r=A.n7(a)
s.e=a
s.b=s.a=r}}
A.dX.prototype={
aa(){return"WebPFormat."+this.b}}
A.bZ.prototype={$iN:1}
A.eG.prototype={}
A.lr.prototype={
aW(a){var s,r=A.w(t.L.a(a),!1,null,0)
this.c=r
try{r=this.fA(r)
return r}catch(s){return!1}},
aK(a){return A.O(new A.lv(this,t.L.a(a)),t.f7)},
mr(a){var s,r,q,p,o,n,m,l,k,j=this,i=null,h=A.w(t.L.a(a),!1,i,0)
j.c=h
if(!j.fA(h))return i
h=new A.eG(B.aF,A.j([],t.J))
j.a=h
s=j.c
s.toString
if(!j.fC(s,h))return i
h=j.a
switch(h.f.a){case 3:s=j.b
A.au(h.a,h.b,s,!1)
for(h=j.a,r=h.z,q=r.length,p=0;p<r.length;r.length===q||(0,A.K)(r),++p,h=l){o=r[p]
h=o.c
n=o.d
A.au(h,n,s,!1)
m=o.a
l=j.a
k=l.a
if(m+h>k||o.b+n>l.b)throw A.e(A.k("WebP frame "+h+"x"+n+" at "+m+","+o.b+" is outside the "+k+"x"+l.b+" canvas"))}h.as=h.z.length
return h
case 2:s=j.c
s.toString
s.d=h.ay
if(!A.lc(s,h).cm())return i
h=j.a
A.au(h.a,h.b,j.b,!1)
h=j.a
h.as=h.z.length
return h
case 1:s=j.c
s.toString
s.d=h.ay
if(!A.l3(s,h).cm())return i
h=j.a
A.au(h.a,h.b,j.b,!1)
h=j.a
h.as=h.z.length
return h
case 0:throw A.e(A.k("Unknown format for WebP"))}},
aw(a){return A.O(new A.lt(this,a),t.H)},
k8(a){var s,r,q,p=this,o=p.c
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
return p.mq(o.cs(s,r),a,q.d,q.c)}r=s.f
if(r===B.aG)return A.lc(o.cs(s.ch,s.ay),s).bW()
else if(r===B.b7)return A.l3(o.cs(s.ch,s.ay),s).bW()
return null},
bf(a,b){return A.O(new A.lu(this,t.L.a(a),b),t.H)},
mp(a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=null
if(a1.aK(t.L.a(a3))==null)return a2
s=a1.a
r=s.e
if(!r)return a1.aw(0)
new A.bQ(a1.b,"Animation frames").cW(0,s.a,s.b,s.as)
for(s=t.N,r=t.P,q=a2,p=q,o=p,n=0;m=a1.a,n<m.as;++n){m=m.z
if(!(n<m.length))return A.a(m,n)
a4=m[n]
l=a1.aw(n)
if(l==null)continue
m=a4.e
l.y=m
if(o==null||p==null){k=a1.a
j=k.a
k=k.b
i=l.ga0()
h=l.a
h=h==null?a2:h.gL()
if(h==null)h=B.e
g=l.y
f=a1.a
e=f.y
d=f.c
f=f.w
if(f.length===0)f=a2
else{f=new A.ai(f)
c=f.gt(0)
b=f.gt(0)
a=new A.b4(A.E(s,r))
a.bv(new A.ac(f,0,Math.min(c,b),0,!1))
f=a}a0=a1.a.r
o=A.Q(d,f,h,g,B.j,k,a0==null?a2:new A.bI("ICC_PROFILE",B.S,a0),e,i,a2,B.e,j,!1)
p=o}else{p=A.aw(p,!1,!1)
if(q!=null){k=q.f
k===$&&A.c("clearFrame")}else k=!1
if(k){k=q.a
j=q.b
i=q.c
h=q.d
A.qa(p,!1,$.qG(),k,k+i-1,j,j+h-1)}}p.y=m
m=a4.r
m===$&&A.c("blendFrame")
m=m?B.aI:B.ac
A.nY(p,l,m,a2,a2,a4.a,a4.b,a2,a2,a2,a2)
if(p!==o)o.aI(p)
q=a4}return o},
mq(a,b,c,d){var s,r,q=A.j([],t.J),p=new A.eG(B.aF,q)
if(!this.fC(a,p))return null
if(p.e||q.length!==0||p.f===B.cR)throw A.e(A.k("WebP frame holds an animation"))
q=p.f
s=q===B.aG
if(!s&&q!==B.b7)return null
p.as=this.a.as
q=new A.ls(a,p)
if(!(s?A.lc(q.$0(),p).cm():A.l3(q.$0(),p).cm()))return null
r=p.a
if(r!==d||p.b!==c)throw A.e(A.k("WebP frame bitstream size "+r+"x"+p.b+" does not match its frame size "+d+"x"+c))
return s?A.lc(q.$0(),p).bW():A.l3(q.$0(),p).bW()},
fA(a){if(a.aB(4)!=="RIFF")return!1
a.l()
if(a.aB(4)!=="WEBP")return!1
return!0},
fC(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(s=a.c,r=a.b;a.d<s;){q=a.aB(4)
p=a.l()
o=p+1>>>1<<1>>>0
n=a.d
m=n-r
switch(q){case"VP8X":if(!this.kT(a,b))return!1
break
case"VP8 ":b.ay=m
b.ch=p
b.f=B.b7
break
case"VP8L":b.ay=m
b.ch=p
b.f=B.aG
break
case"ALPH":b.toString
n=a.a
l=a.e
k=J.a8(n)
j=k.gt(n)
k=k.gt(n)
n=new A.ac(n,0,Math.min(j,k),0,l)
b.at=n
n.d=a.d
a.d+=o
break
case"ANIM":b.f=B.cR
i=a.l()
n=new Uint8Array(4)
n[0]=i>>>16&255
n[1]=i>>>8&255
n[2]=i&255
n[3]=i>>>24&255
b.c=new A.cx(n)
b.y=a.p()
break
case"ANMF":if(!this.kO(a,b,p))return!1
break
case"ICCP":b.toString
h=a.aC(p)
a.d=n+(h.c-h.d)
b.r=h.X()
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
kT(a,b){var s,r,q,p,o=a.F()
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
kO(a,b,c){var s=new A.hF(a.bw()*2,a.bw()*2,a.bw()+1,a.bw()+1,a.bw())
s.ja(a,c)
if(s.w!==0)return!1
B.c.C(b.z,s)
return!0}}
A.lv.prototype={
$0(){return this.a.mr(this.b)},
$S:37}
A.lt.prototype={
$0(){return this.a.k8(this.b)},
$S:1}
A.lu.prototype={
$0(){return this.a.mp(this.b,this.c)},
$S:1}
A.ls.prototype={
$0(){var s=this.b
return this.a.cs(s.ch,s.ay)},
$S:52}
A.lw.prototype={
bJ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
A.c4(a)
s=a.ga8().length>1
if(s)A.ug(a)
r=A.uh(a)
q=A.uj(a)
p=this.ft(a)
o=p.length>1
if(!s&&r==null&&q==null&&!o)return A.q1(p)
n=q!=null
m=o||A.ui(a)
l=r!=null
k=n?32:0
m=m?16:0
j=l?8:0
i=s?2:0
h=a.gK()
g=a.gI()
f=A.a_(!1,8192)
f.n(k|m|j|i|0)
f.n(0)
f.n(0)
f.n(0)
A.e7(f,h-1)
A.e7(f,g-1)
e=A.j([new A.bY("VP8X",J.C(B.d.gu(f.c),0,f.a))],t.iu)
if(n)B.c.C(e,new A.bY("ICCP",q))
if(s){d=a.f
n=A.lx(d,new A.ly())
m=A.lx(d,new A.lz())
k=A.lx(d,new A.lA())
j=A.lx(d,new A.lB())
i=a.r
f=A.a_(!1,8192)
f.M((j<<24|n<<16|m<<8|k)>>>0)
f.a6(B.a.G(i,0,65535))
B.c.C(e,new A.bY("ANIM",J.C(B.d.gu(f.c),0,f.a)))
for(n=a.ga8(),m=n.length,c=0;c<n.length;n.length===m||(0,A.K)(n),++c){b=n[c]
k=b.a
j=k==null
i=j?null:k.a
if(i==null)i=0
k=j?null:k.b
if(k==null)k=0
j=b.y
B.c.C(e,new A.bY("ANMF",A.wa(!1,!0,j,b===a?p:this.ft(b),k,i,0,0)))}}else B.c.cX(e,p)
if(l)B.c.C(e,new A.bY("EXIF",r))
return A.q1(e)},
ft(a){var s=A.j([new A.bY("VP8L",new A.lk(!0).mY(a))],t.iu)
return s}}
A.ly.prototype={
$1(a){var s=a.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
$S:7}
A.lz.prototype={
$1(a){return a.gv()},
$S:7}
A.lA.prototype={
$1(a){return a.gB()},
$S:7}
A.lB.prototype={
$1(a){return a.gA()},
$S:7}
A.mN.prototype={
$1(a){var s,r,q=this,p=q.a,o=q.b,n=p.aP(a)/o,m=n-q.c,l=q.d,k=l>=3,j=k?p.aN(a)/o:n,i=j-q.e
k=k?p.aM(a)/o:n
s=k-q.f
p=l>=4?p.aH(a)/o:1
r=p-q.r
return m*m+i*i+s*s+r*r},
$S:40}
A.hm.prototype={
aa(){return"IccProfileCompression."+this.b}}
A.bI.prototype={
mI(){var s,r=this
if(r.b===B.aO)return r.c
s=t.L.a(r.c)
s=A.qr(null).i3(s,null,15)
r.c=s
r.b=B.aO
return s},
hZ(){var s,r=this
if(r.b===B.S)return r.c
s=A.fT(r.c,16777216)
r.c=s
r.b=B.S
return s}}
A.hi.prototype={
aa(){return"FrameType."+this.b}}
A.a4.prototype={
ga8(){var s=this.x
return s===$?this.x=A.j([],t.g):s},
j3(a,b,c,d){var s,r,q,p=this,o=a.gL(),n=a.ga0(),m=a.a
p.fj(d,b,o,n,m==null?null:m.gO())
o=a.b
if(o!=null)p.b=A.eM(o,t.N,t.A)
o=a.d
if(o!=null){n=t.N
p.d=A.eM(o,n,n)}B.c.C(p.ga8(),p)
if(!c){s=a.ga8().length
for(o=t.g,r=1;r<s;++r){q=a.x
if(q===$)q=a.x=A.j([],o)
if(!(r<q.length))return A.a(q,r)
p.aI(A.hq(q[r],b,!1,d))}}},
j2(a,b,c){var s,r,q,p,o=this,n=a.b
if(n!=null)o.b=A.eM(n,t.N,t.A)
n=a.d
if(n!=null){s=t.N
o.d=A.eM(n,s,s)}B.c.C(o.ga8(),o)
if(!b&&a.ga8().length>1){r=a.ga8().length
for(n=t.g,q=1;q<r;++q){p=a.x
if(p===$)p=a.x=A.j([],n)
if(!(q<p.length))return A.a(p,q)
o.aI(A.aw(p[q],!1,!1))}}},
aI(a){var s=this
if(a==null)a=A.aw(s,!0,!0)
a.z=s.ga8().length
if(s.ga8().length===0||B.c.gey(s.ga8())!==a)B.c.C(s.ga8(),a)
return a},
fj(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.b.bd(a*d/8)
r=new A.dw($,s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.bd(a/8)
r=new A.dw($,s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.b.bd(a*(d<<1>>>0)/8)
r=new A.dx($,s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.bd(a/4)
r=new A.dx($,s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.b.bd(a*1.5):B.b.bd(a/2)
r=new A.dz($,s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.bd(a/2)
r=new A.dz($,s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:s=a*b
if(e==null)q.a=new A.bM(new Uint8Array(s*d),p,a,b,d)
else q.a=new A.bM(new Uint8Array(s),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.cM(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.cM(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=A.rE(a,b,d)
break
case 6:q.a=new A.eC(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.eA(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.eB(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=A.rC(a,b,d)
break
case 10:q.a=A.rD(a,b,d)
break
case 11:q.a=new A.ez(new Float64Array(a*b*4*d),a,b,d)
break}},
E(a){var s=this
return"Image("+s.gK()+", "+s.gI()+", "+s.gL().b+", "+s.ga0()+")"},
gK(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gI(){var s=this.a
s=s==null?null:s.b
return s==null?0:s},
gL(){var s=this.a
s=s==null?null:s.gL()
return s==null?B.e:s},
gb8(){var s=this.a
s=s==null?null:s.gb8()
return s==null?B.P:s},
gaZ(){var s=this.e
return s==null?this.e=new A.b4(A.E(t.N,t.P)):s},
iD(a,b){var s=this,r=s.b;(r==null?s.b=A.E(t.N,t.A):r).i(0,a,b)
if(s.b.a===0)s.b=null},
gJ(a){var s=this.a
return s.gJ(s)},
gu(a){var s=this.a
s=s==null?null:s.gu(s)
if(s==null)s=B.d.gu(new Uint8Array(0))
return s},
X(){var s=this.a
s=s==null?null:J.L(s.gu(s))
return s==null?J.L(this.gu(0)):s},
gcD(a){var s=this.a
s=s==null?null:J.r0(s.gu(s))
return s==null?0:s},
ga0(){var s=this.a
s=s==null?null:s.gO()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s},
gb9(){var s=this.a
s=s==null?null:s.gb9()
return s===!0},
gai(){var s=this.a
return(s==null?null:s.gO())!=null},
gaV(){var s=this.a
s=s==null?null:s.gaV()
return s==null?0:s},
i7(a,b){return a>=0&&b>=0&&a<this.gK()&&b<this.gI()},
aX(a,b,c,d){var s=this.a
s=s==null?null:s.aX(a,b,c,d)
if(s==null)s=new A.bh(new Uint8Array(0))
return s},
R(a,b,c){var s=this.a
s=s==null?null:s.R(a,b,c)
return s==null?new A.F():s},
aO(a,b){return this.R(a,b,null)},
au(a,b){if(a<0||a>=this.gK()||b<0||b>=this.gI())return new A.F()
return this.R(a,b,null)},
eG(a,b,c){switch(c.a){case 0:return this.au(B.b.h(a),B.b.h(b))
case 1:case 3:return this.iz(a,b)
case 2:return this.iy(a,b)}},
iz(a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=B.b.h(a4),a2=a1-(a4>=0?0:1),a3=a2+1
a1=B.b.h(a5)
s=a1-(a5>=0?0:1)
r=s+1
q=a4-a2
p=a5-s
a1=new A.jO(q,p)
o=a0.au(a2,s)
n=r>=a0.gI()?o:a0.au(a2,r)
m=a3>=a0.gK()?o:a0.au(a3,s)
l=a3>=a0.gK()||r>=a0.gI()?o:a0.au(a3,r)
k=o.gA()
j=m.gA()
i=n.gA()
h=l.gA()
g=a1.$4(k,j,i,h)
if(a0.ga0()===2||a0.ga0()===4)f=k===j&&k===i&&k===h
else f=!0
if(!f&&g>0){k=o.gA()
j=m.gA()
i=n.gA()
h=l.gA()
a1=o.gq()
e=m.gq()
d=n.gq()
c=l.gq()
b=A.fS(a1,e,d,c,k,j,i,h,q,p,g)
a1=o.gv()
e=m.gv()
d=n.gv()
c=l.gv()
a=A.fS(a1,e,d,c,k,j,i,h,q,p,g)
a1=o.gB()
e=m.gB()
d=n.gB()
c=l.gB()
return a0.aX(b,a,A.fS(a1,e,d,c,k,j,i,h,q,p,g),g)}return a0.aX(a1.$4(o.gq(),m.gq(),n.gq(),l.gq()),a1.$4(o.gv(),m.gv(),n.gv(),l.gv()),a1.$4(o.gB(),m.gB(),n.gB(),l.gB()),g)},
iy(f6,f7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0=this,f1=B.b.h(f6),f2=f1-(f6>=0?0:1),f3=f2-1,f4=f2+1,f5=f2+2
f1=B.b.h(f7)
s=f1-(f7>=0?0:1)
r=s-1
q=s+1
p=s+2
o=f6-f2
n=f7-s
f1=new A.jN()
m=f0.au(f2,s)
l=m.gA()
k=f3<0
j=!k
i=!j||r<0?m:f0.au(f3,r)
h=r<0
g=h?m:f0.au(f2,r)
f=h||f4>=f0.gK()?m:f0.au(f4,r)
e=f5>=f0.gK()||h?m:f0.au(f5,r)
d=i.gA()
c=g.gA()
b=f.gA()
a=e.gA()
a0=f1.$5(o,d,c,b,a)
a1=d===l&&c===l&&b===l&&a===l
a2=k?m:f0.au(f3,s)
a3=f4>=f0.gK()?m:f0.au(f4,s)
a4=f5>=f0.gK()?m:f0.au(f5,s)
a5=a2.gA()
a6=a3.gA()
a7=a4.gA()
a8=f1.$5(o,a5,l,a6,a7)
a9=a5===l&&a6===l&&a7===l
b0=!j||q>=f0.gI()?m:f0.au(f3,q)
b1=q>=f0.gI()?m:f0.au(f2,q)
b2=f4>=f0.gK()||q>=f0.gI()?m:f0.au(f4,q)
b3=f5>=f0.gK()||q>=f0.gI()?m:f0.au(f5,q)
b4=b0.gA()
b5=b1.gA()
b6=b2.gA()
b7=b3.gA()
b8=f1.$5(o,b4,b5,b6,b7)
b9=b4===l&&b5===l&&b6===l&&b7===l
c0=!j||p>=f0.gI()?m:f0.au(f3,p)
c1=p>=f0.gI()?m:f0.au(f2,p)
c2=f4>=f0.gK()||p>=f0.gI()?m:f0.au(f4,p)
c3=f5>=f0.gK()||p>=f0.gI()?m:f0.au(f5,p)
c4=c0.gA()
c5=c1.gA()
c6=c2.gA()
c7=c3.gA()
c8=f1.$5(o,c4,c5,c6,c7)
c9=c4===l&&c5===l&&c6===l&&c7===l
d0=f1.$5(n,a0,a8,b8,c8)
d1=f0.gb8()!==B.ah
d2=f0.gD()
d3=f0.gb8()===B.ag?-d2-1:0
if(f0.ga0()===2||f0.ga0()===4)d4=a1&&a9&&b9&&c9
else d4=!0
if(!d4&&d0>0)return f0.ms(A.j([i,g,f,e,a2,m,a3,a4,b0,b1,b2,b3,c0,c1,c2,c3],t.bF),o,n,d0,d1,d3,d2)
d5=f1.$5(o,i.gq(),g.gq(),f.gq(),e.gq())
d6=f1.$5(o,i.gv(),g.gv(),f.gv(),e.gv())
d7=f1.$5(o,i.gB(),g.gB(),f.gB(),e.gB())
d8=f1.$5(o,a2.gq(),m.gq(),a3.gq(),a4.gq())
d9=f1.$5(o,a2.gv(),m.gv(),a3.gv(),a4.gv())
e0=f1.$5(o,a2.gB(),m.gB(),a3.gB(),a4.gB())
e1=f1.$5(o,b0.gq(),b1.gq(),b2.gq(),b3.gq())
e2=f1.$5(o,b0.gv(),b1.gv(),b2.gv(),b3.gv())
e3=f1.$5(o,b0.gB(),b1.gB(),b2.gB(),b3.gB())
e4=f1.$5(o,c0.gq(),c1.gq(),c2.gq(),c3.gq())
e5=f1.$5(o,c0.gv(),c1.gv(),c2.gv(),c3.gv())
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
return f0.aX(f1,k,j,h)}return f0.aX(e7,e8,e9,d0)},
ms(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j
t.ev.a(a)
s=new Float64Array(16)
r=new Float64Array(16)
for(q=0,p=0;p<16;++p){o=a[p].gA()
if(!(p<16))return A.a(s,p)
s[p]=o
if(o!==0)q=(q|B.a.P(1,p))>>>0}n=A.q5(s,b,c)
for(p=0;p<16;++p){m=a[p].gq()
if(!(p<16))return A.a(r,p)
r[p]=m}l=A.na(A.nU(r,s,n,d),r,q)
for(p=0;p<16;++p){m=a[p].gv()
if(!(p<16))return A.a(r,p)
r[p]=m}k=A.na(A.nU(r,s,n,d),r,q)
for(p=0;p<16;++p){m=a[p].gB()
if(!(p<16))return A.a(r,p)
r[p]=m}j=A.na(A.nU(r,s,n,d),r,q)
if(!e)return this.aX(l,k,j,d)
if(d<f)m=f
else m=d>g?g:d
return this.aX(l,k,j,m)},
cr(a,b,c){var s=this.a,r=s==null?null:s.gO()
if(r!=null){s=this.a
if(s!=null)s.aQ(a,b,A.fU(r,c))
return}s=this.a
if(s!=null)s.am(a,b,c.gq(),c.gv(),c.gB(),c.gA())},
iE(a,b,c){var s=this.a
return s==null?null:s.aQ(a,b,c)},
gD(){var s=this.a
s=s==null?null:s.gD()
return s==null?0:s},
be(a,b){var s=this.a
return s==null?null:s.be(0,b)},
cj(a){return this.be(0,null)},
ck(b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null
if(b1==null)b1=a8.gL()
if(b3==null)b3=a8.ga0()
s=b0==null
if(s)b0=B.cs.k(0,b1)
r=!1
if(b1===a8.gL())if(b3===a8.ga0()){if(!b4){q=a8.a
q=(q==null?a9:q.gO())==null}else q=!1
if(!q){if(b4){r=a8.a
r=(r==null?a9:r.gO())!=null}}else r=!0}if(r){p=A.aw(a8,!1,!1)
if(!s)s=p.ga0()===2||p.ga0()===4
else s=!1
if(s)for(s=p.ga8(),r=s.length,o=0;o<s.length;s.length===r||(0,A.K)(s),++o)for(q=s[o].a,q=q.gJ(q);q.H();){n=q.gS()
b0.toString
n.sA(b0)}return p}for(s=a8.ga8(),r=s.length,q=t.N,m=t.p,l=a9,o=0;o<s.length;s.length===r||(0,A.K)(s),++o){k=s[o]
j=k.a
i=j==null
h=i?a9:j.a
if(h==null)h=0
j=i?a9:j.b
if(j==null)j=0
i=k.e
i=i==null?a9:A.dr(i)
g=k.c
if(g==null)g=a9
else{f=g.a
e=g.b
g=g.c
g=new A.bI(f,e,new Uint8Array(g.subarray(0,A.iR(0,a9,g.length))))}f=k.f
f=f==null?a9:new A.bh(new Uint8Array(A.o(f.a)))
e=k.w
d=k.r
p=A.Q(f,i,b1,k.y,e,j,g,d,b3,a9,B.e,h,b4)
j=k.d
p.snw(j!=null?A.eM(j,q,q):a9)
if(l!=null)l.aI(p)
else l=p
j=p.a
c=j==null?a9:j.gO()
j=p.a
j=j==null?a9:j.gO()
b=j==null?a9:j.gL()
if(b==null)b=b1
if(c!=null){a=A.E(m,m)
j=k.a
a0=j==null?a9:j.R(0,0,a9)
if(a0==null)a0=new A.F()
for(j=p.a,j=j.gJ(j),i=c.b>3,a1=0;j.H();){a2=j.gS()
a3=B.b.b5(a0.gaf()*255)
a4=B.b.b5(a0.gag()*255)
a5=B.b.b5(a0.gah()*255)
a6=A.qo(a3,a4,a5,i?B.b.b5(a0.ga1()*255):0)
if(a.ad(a6)){h=a.k(0,a6)
h.toString
a2.sY(h)}else{a.i(0,a6,a1)
a2.sY(a1)
a7=A.aJ(a0,b0,b,b3,a9)
if(i)c.bl(a1,a7.gq(),a7.gv(),a7.gB(),a7.gA())
else c.b7(a1,a7.gq(),a7.gv(),a7.gB());++a1}a0.H()}}else if(!A.rF(k,p,b0))A.oW(k,p,b0)
if(b2)break}l.toString
return l},
aS(a){return this.ck(null,a,!1,null,!1)},
mJ(a,b){return this.ck(null,null,a,b,!1)},
hU(a){return this.ck(null,null,!1,a,!1)},
hV(a,b,c){return this.ck(null,a,b,c,!1)},
mK(a,b,c){return this.ck(null,a,!1,b,c)},
cB(a,b){return this.ck(null,a,!1,null,b)},
cA(a,b){return this.ck(null,a,!1,b,!1)},
mB(a){var s,r,q,p
t.je.a(a)
if(this.d==null){s=t.N
this.d=A.E(s,s)}for(s=new A.Y(a,a.r,a.e,A.n(a).m("Y<1>"));s.H();){r=s.d
q=this.d
q.toString
p=a.k(0,r)
p.toString
q.i(0,r,p)}},
jN(a,b,c){var s,r=65536
switch(b.a){case 0:return null
case 1:return null
case 2:return null
case 3:s=a===B.m?r:256
return new A.aY(new Uint8Array(s*c),s,c)
case 4:s=a===B.m?r:256
return new A.f5(new Uint16Array(s*c),s,c)
case 5:s=a===B.m?r:256
return new A.dL(new Uint32Array(s*c),s,c)
case 6:s=a===B.m?r:256
return new A.f4(new Int8Array(s*c),s,c)
case 7:s=a===B.m?r:256
return new A.f2(new Int16Array(s*c),s,c)
case 8:s=a===B.m?r:256
return new A.f3(new Int32Array(s*c),s,c)
case 9:s=a===B.m?r:256
return new A.f_(new Uint16Array(s*c),s,c)
case 10:s=a===B.m?r:256
return new A.f0(new Float32Array(s*c),s,c)
case 11:s=a===B.m?r:256
return new A.f1(new Float64Array(s*c),s,c)}},
snw(a){this.d=t.lG.a(a)}}
A.jO.prototype={
$4(a,b,c,d){var s=this.b
return a+this.a*(b-a+s*(a+d-c-b))+s*(c-a)},
$S:41}
A.jN.prototype={
$5(a,b,c,d,e){var s=-b,r=a*a
return c+0.5*(a*(s+d)+r*(2*b-5*c+4*d-e)+r*a*(s+3*c-3*d+e))},
$S:42}
A.ao.prototype={
gO(){return null}}
A.du.prototype={
bu(a){var s=this,r=s.d
if(a)r=new Uint16Array(r.length)
else r=new Uint16Array(A.o(r))
return new A.du(r,s.a,s.b,s.c)},
gL(){return B.H},
gb8(){return B.ah},
gu(a){return B.F.gu(this.d)},
gaV(){return 16},
gaq(){return this.a*this.c*2},
gJ(a){return A.nl(this)},
bq(a,b,c,d,e){return A.bn(A.nl(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gD(){return 1},
gb9(){return!0},
aX(a,b,c,d){var s,r
if(d==null){s=new Uint16Array(3)
r=new A.cr(s)
s[0]=A.I(a)
s[1]=A.I(b)
s[2]=A.I(c)
s=r}else{s=new Uint16Array(4)
r=new A.cr(s)
s[0]=A.I(a)
s[1]=A.I(b)
s[2]=A.I(c)
s[3]=A.I(d)
s=r}return s},
R(a,b,c){if(c==null||!(c instanceof A.cX)||c.d!==this)c=A.nl(this)
c.ac(a,b)
return c},
aO(a,b){return this.R(a,b,null)},
aQ(a,b,c){var s,r=this.c,q=b*this.a*r+a*r
r=this.d
s=A.I(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aJ(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=A.I(c)
p.$flags&2&&A.b(p)
s=p.length
if(!(q>=0&&q<s))return A.a(p,q)
p[q]=o
if(r>2){r=q+1
o=A.I(d)
if(!(r<s))return A.a(p,r)
p[r]=o
o=q+2
r=A.I(e)
if(!(o<s))return A.a(p,o)
p[o]=r}},
am(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d,n=A.I(c)
o.$flags&2&&A.b(o)
s=o.length
if(!(p>=0&&p<s))return A.a(o,p)
o[p]=n
if(q===2){q=p+1
n=A.I(f)
if(!(q<s))return A.a(o,q)
o[q]=n}else if(q>2){n=p+1
r=A.I(d)
if(!(n<s))return A.a(o,n)
o[n]=r
r=p+2
n=A.I(e)
if(!(r<s))return A.a(o,r)
o[r]=n
if(q>3){q=p+3
n=A.I(f)
if(!(q<s))return A.a(o,q)
o[q]=n}}},
E(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
be(a,b){}}
A.dv.prototype={
bu(a){var s=this,r=s.d
if(a)r=new Float32Array(r.length)
else r=new Float32Array(A.o(r))
return new A.dv(r,s.a,s.b,s.c)},
gL(){return B.I},
gb8(){return B.ah},
gu(a){return B.a2.gu(this.d)},
gaV(){return 32},
gJ(a){return A.nm(this)},
bq(a,b,c,d,e){return A.bn(A.nm(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gD(){return 1},
gaq(){return this.a*this.c*4},
gb9(){return!0},
aX(a,b,c,d){var s,r
if(d==null){s=new Float32Array(3)
r=new A.cs(s)
s[0]=a
s[1]=b
s[2]=c
s=r}else s=A.rg(a,b,c,d)
return s},
R(a,b,c){if(c==null||!(c instanceof A.cY)||c.d!==this)c=A.nm(this)
c.ac(a,b)
return c},
aO(a,b){return this.R(a,b,null)},
aQ(a,b,c){var s=this.c,r=b*this.a*s+a*s
s=this.d
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=c},
aJ(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d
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
am(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d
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
E(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
be(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
if(b==null){s=i.d
B.a2.ab(s,0,s.length,0)
return}s=i.c
r=t.a
q=s===2?A.j([b.gaf(),b.ga1()],r):A.j([b.gaf(),b.gag(),b.gah(),b.ga1()],r)
p=i.a*i.b*s
for(r=i.d,o=q.length,n=r.$flags|0,m=0;m<p;m+=s)for(l=0;l<s;++l){k=m+l
if(!(l<o))return A.a(q,l)
j=q[l]
n&2&&A.b(r)
if(!(k>=0&&k<r.length))return A.a(r,k)
r[k]=j}}}
A.ez.prototype={
bu(a){var s=this,r=s.d
if(a)r=new Float64Array(r.length)
else r=new Float64Array(A.o(r))
return new A.ez(r,s.a,s.b,s.c)},
gL(){return B.Q},
gb8(){return B.ah},
gu(a){return B.q.gu(this.d)},
gt(a){return this.d.byteLength},
gaV(){return 64},
gJ(a){return A.nn(this)},
bq(a,b,c,d,e){return A.bn(A.nn(this),b,c,d,e)},
gD(){return 1},
gaq(){return this.a*this.c*8},
gb9(){return!0},
aX(a,b,c,d){var s,r
if(d==null){s=new Float64Array(3)
r=new A.ct(s)
s[0]=a
s[1]=b
s[2]=c
s=r}else{s=new Float64Array(4)
r=new A.ct(s)
s[0]=a
s[1]=b
s[2]=c
s[3]=d
s=r}return s},
R(a,b,c){if(c==null||!(c instanceof A.cZ)||c.d!==this)c=A.nn(this)
c.ac(a,b)
return c},
aO(a,b){return this.R(a,b,null)},
aQ(a,b,c){var s=this.c,r=b*this.a*s+a*s
s=this.d
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=c},
aJ(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d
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
am(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d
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
E(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"},
be(a,b){}}
A.eA.prototype={
bu(a){var s=this,r=s.d
if(a)r=new Int16Array(r.length)
else r=new Int16Array(A.o(r))
return new A.eA(r,s.a,s.b,s.c)},
gL(){return B.V},
gb8(){return B.ag},
gu(a){return B.a9.gu(this.d)},
gJ(a){return A.no(this)},
bq(a,b,c,d,e){return A.bn(A.no(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gD(){return 32767},
gb9(){return!0},
gaV(){return 16},
gaq(){return this.a*this.c*2},
aX(a,b,c,d){var s,r,q,p,o,n
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new Int16Array(3)
o=new A.cu(p)
p[0]=s
p[1]=r
p[2]=q
s=o}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new Int16Array(4)
n=new A.cu(o)
o[0]=s
o[1]=r
o[2]=q
o[3]=p
s=n}return s},
R(a,b,c){if(c==null||!(c instanceof A.d_)||c.d!==this)c=A.no(this)
c.ac(a,b)
return c},
aO(a,b){return this.R(a,b,null)},
aQ(a,b,c){var s,r=this.c,q=b*this.a*r+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aJ(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.h(c)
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
am(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d,n=B.b.h(c)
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
E(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"},
be(a,b){}}
A.eB.prototype={
bu(a){var s=this,r=s.d
if(a)r=new Int32Array(r.length)
else r=new Int32Array(A.o(r))
return new A.eB(r,s.a,s.b,s.c)},
gL(){return B.W},
gb8(){return B.ag},
gu(a){return B.u.gu(this.d)},
gaV(){return 32},
gaq(){return this.a*this.c*4},
gJ(a){return A.np(this)},
bq(a,b,c,d,e){return A.bn(A.np(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gD(){return 2147483647},
gb9(){return!0},
aX(a,b,c,d){var s,r,q,p,o,n
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new Int32Array(3)
o=new A.cv(p)
p[0]=s
p[1]=r
p[2]=q
s=o}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new Int32Array(4)
n=new A.cv(o)
o[0]=s
o[1]=r
o[2]=q
o[3]=p
s=n}return s},
R(a,b,c){if(c==null||!(c instanceof A.d0)||c.d!==this)c=A.np(this)
c.ac(a,b)
return c},
aO(a,b){return this.R(a,b,null)},
aQ(a,b,c){var s,r=this.c,q=b*this.a*r+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aJ(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.h(c)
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
am(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d,n=B.b.h(c)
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
E(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"},
be(a,b){}}
A.eC.prototype={
bu(a){var s=this,r=s.d
if(a)r=new Int8Array(r.length)
else r=new Int8Array(A.o(r))
return new A.eC(r,s.a,s.b,s.c)},
gL(){return B.U},
gb8(){return B.ag},
gu(a){return B.aC.gu(this.d)},
gaq(){return this.a*this.c},
gJ(a){return A.nq(this)},
bq(a,b,c,d,e){return A.bn(A.nq(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gD(){return 127},
gb9(){return!0},
gaV(){return 8},
aX(a,b,c,d){var s,r,q,p,o,n
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new Int8Array(3)
o=new A.cw(p)
p[0]=s
p[1]=r
p[2]=q
s=o}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new Int8Array(4)
n=new A.cw(o)
o[0]=s
o[1]=r
o[2]=q
o[3]=p
s=n}return s},
R(a,b,c){if(c==null||!(c instanceof A.d1)||c.d!==this)c=A.nq(this)
c.ac(a,b)
return c},
aO(a,b){return this.R(a,b,null)},
aQ(a,b,c){var s,r=this.c,q=b*(this.a*r)+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aJ(a,b,c,d,e){var s,r=this.c,q=b*(this.a*r)+a*r,p=this.d,o=B.b.h(c)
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
am(a,b,c,d,e,f){var s,r,q=this.c,p=b*(this.a*q)+a*q,o=this.d,n=B.b.h(c)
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
E(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"},
be(a,b){}}
A.dw.prototype={
nH(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.z("data")
this.d=s},
bu(a){var s,r=this,q=r.d
if(a){q===$&&A.c("data")
q=new Uint8Array(q.length)}else{q===$&&A.c("data")
q=new Uint8Array(A.o(q))}s=r.f
s=s==null?null:s.Z()
return new A.dw(q,r.e,s,r.a,r.b,r.c)},
gL(){return B.A},
gb8(){return B.P},
gt(a){var s=this.d
s===$&&A.c("data")
return s.byteLength},
gD(){var s=this.f
s=s==null?null:s.gD()
return s==null?1:s},
gb9(){return!1},
gu(a){var s=this.d
s===$&&A.c("data")
return B.d.gu(s)},
gaV(){return 1},
gJ(a){return A.f6(this)},
bq(a,b,c,d,e){return A.bn(A.f6(this),b,c,d,e)},
aX(a,b,c,d){var s,r,q,p
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new A.cy(3,0)
p.bR(0,s)
p.bR(1,r)
p.bR(2,q)
s=p}else{s=new A.cy(4,0)
s.ao(B.b.h(a),B.b.h(b),B.b.h(c),B.b.h(d))}return s},
R(a,b,c){if(c==null||!(c instanceof A.d2)||c.f!==this)c=A.f6(this)
c.ac(a,b)
return c},
aO(a,b){return this.R(a,b,null)},
aQ(a,b,c){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.f6(r):s).ac(a,b)
r.r.aD(0,c)},
aJ(a,b,c,d,e){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.f6(r):s).ac(a,b)
r.r.b0(c,d,e)},
am(a,b,c,d,e,f){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.f6(r):s).ac(a,b)
r.r.ao(c,d,e,f)},
E(a){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
be(a,b){},
gaq(){return this.e},
gO(){return this.f}}
A.cM.prototype={
bu(a){var s,r=this,q=r.d
if(a)q=new Uint16Array(q.length)
else q=new Uint16Array(A.o(q))
s=r.e
s=s==null?null:s.Z()
return new A.cM(q,s,r.a,r.b,r.c)},
gL(){return B.m},
gb8(){return B.P},
gu(a){return B.F.gu(this.d)},
gaV(){return 16},
gD(){var s=this.e
s=s==null?null:s.gD()
return s==null?65535:s},
gaq(){return this.a*this.c*2},
gJ(a){return A.nr(this)},
bq(a,b,c,d,e){return A.bn(A.nr(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gb9(){return!0},
aX(a,b,c,d){var s,r,q,p,o,n
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new Uint16Array(3)
o=new A.cz(p)
p[0]=s
p[1]=r
p[2]=q
s=o}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new Uint16Array(4)
n=new A.cz(o)
o[0]=s
o[1]=r
o[2]=q
o[3]=p
s=n}return s},
R(a,b,c){if(c==null||!(c instanceof A.d3)||c.d!==this)c=A.nr(this)
c.ac(a,b)
return c},
aO(a,b){return this.R(a,b,null)},
aQ(a,b,c){var s,r=this.c,q=b*this.a*r+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aJ(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.h(c)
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
am(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d,n=B.b.h(c)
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
E(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
be(a,b){},
gO(){return this.e}}
A.dx.prototype={
nI(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.z("data")
this.d=s},
bu(a){var s,r=this,q=r.d
if(a){q===$&&A.c("data")
q=new Uint8Array(q.length)}else{q===$&&A.c("data")
q=new Uint8Array(A.o(q))}s=r.f
s=s==null?null:s.Z()
return new A.dx(q,r.e,s,r.a,r.b,r.c)},
gL(){return B.w},
gb8(){return B.P},
gaV(){return 2},
gu(a){var s=this.d
s===$&&A.c("data")
return B.d.gu(s)},
gJ(a){return A.f7(this)},
bq(a,b,c,d,e){return A.bn(A.f7(this),b,c,d,e)},
gt(a){var s=this.d
s===$&&A.c("data")
return s.byteLength},
gD(){var s=this.f
s=s==null?null:s.gD()
return s==null?3:s},
gb9(){return!1},
aX(a,b,c,d){var s,r,q,p
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new A.cA(3,0)
p.bS(0,s)
p.bS(1,r)
p.bS(2,q)
s=p}else{s=new A.cA(4,0)
s.ao(B.b.h(a),B.b.h(b),B.b.h(c),B.b.h(d))}return s},
R(a,b,c){if(c==null||!(c instanceof A.d4)||c.f!==this)c=A.f7(this)
c.ac(a,b)
return c},
aO(a,b){return this.R(a,b,null)},
aQ(a,b,c){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.f7(r):s).ac(a,b)
r.r.aE(0,c)},
aJ(a,b,c,d,e){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.f7(r):s).ac(a,b)
r.r.b0(c,d,e)},
am(a,b,c,d,e,f){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.f7(r):s).ac(a,b)
r.r.ao(c,d,e,f)},
E(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
be(a,b){},
gaq(){return this.e},
gO(){return this.f}}
A.dy.prototype={
bu(a){var s=this,r=s.d
if(a)r=new Uint32Array(r.length)
else r=new Uint32Array(A.o(r))
return new A.dy(r,s.a,s.b,s.c)},
gL(){return B.R},
gb8(){return B.P},
gu(a){return B.p.gu(this.d)},
gaq(){return this.a*this.c*4},
gaV(){return 32},
gD(){return 4294967295},
gJ(a){return A.ns(this)},
bq(a,b,c,d,e){return A.bn(A.ns(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gb9(){return!0},
aX(a,b,c,d){var s,r,q,p,o,n
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new Uint32Array(3)
o=new A.cB(p)
p[0]=s
p[1]=r
p[2]=q
s=o}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new Uint32Array(4)
n=new A.cB(o)
o[0]=s
o[1]=r
o[2]=q
o[3]=p
s=n}return s},
R(a,b,c){if(c==null||!(c instanceof A.d5)||c.d!==this)c=A.ns(this)
c.ac(a,b)
return c},
aO(a,b){return this.R(a,b,null)},
aQ(a,b,c){var s,r=this.c,q=b*this.a*r+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aJ(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.h(c)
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
am(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d,n=B.b.h(c)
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
E(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"},
be(a,b){}}
A.dz.prototype={
nJ(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.z("data")
this.d=s},
bu(a){var s,r=this,q=r.d
if(a){q===$&&A.c("data")
q=new Uint8Array(q.length)}else{q===$&&A.c("data")
q=new Uint8Array(A.o(q))}s=r.f
s=s==null?null:s.Z()
return new A.dz(q,r.e,s,r.a,r.b,r.c)},
gL(){return B.B},
gb8(){return B.P},
gu(a){var s=this.d
s===$&&A.c("data")
return B.d.gu(s)},
gJ(a){return A.f8(this)},
bq(a,b,c,d,e){return A.bn(A.f8(this),b,c,d,e)},
gt(a){var s=this.d
s===$&&A.c("data")
return s.byteLength},
gD(){var s=this.f
s=s==null?null:s.gD()
return s==null?15:s},
gb9(){return!1},
gaV(){return 4},
aX(a,b,c,d){var s,r,q,p,o
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new A.cC(3,new Uint8Array(2))
p.bT(0,s)
p.bT(1,r)
p.bT(2,q)
s=p}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new A.cC(4,new Uint8Array(2))
o.ao(s,r,q,p)
s=o}return s},
R(a,b,c){if(c==null||!(c instanceof A.d6)||c.e!==this)c=A.f8(this)
c.ac(a,b)
return c},
aO(a,b){return this.R(a,b,null)},
aQ(a,b,c){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.f8(r):s).ac(a,b)
r.r.aF(0,c)},
aJ(a,b,c,d,e){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.f8(r):s).ac(a,b)
r.r.b0(c,d,e)},
am(a,b,c,d,e,f){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.f8(r):s).ac(a,b)
r.r.ao(c,d,e,f)},
E(a){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
be(a,b){},
gaq(){return this.e},
gO(){return this.f}}
A.bM.prototype={
bu(a){var s,r=this,q=r.d
if(a)q=new Uint8Array(q.length)
else q=new Uint8Array(A.o(q))
s=r.e
s=s==null?null:s.Z()
return new A.bM(q,s,r.a,r.b,r.c)},
gL(){return B.e},
gb8(){return B.P},
gu(a){return B.d.gu(this.d)},
gaq(){return this.a*this.c},
gaV(){return 8},
gJ(a){return A.ki(this)},
bq(a,b,c,d,e){return A.bn(A.ki(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gD(){var s=this.e
s=s==null?null:s.gD()
return s==null?255:s},
gb9(){return!1},
aX(a,b,c,d){return d==null?A.rh(B.b.h(B.b.G(a,0,255)),B.b.h(B.b.G(b,0,255)),B.b.h(B.b.G(c,0,255))):A.oE(B.b.h(B.b.G(a,0,255)),B.b.h(B.b.G(b,0,255)),B.b.h(B.b.G(c,0,255)),B.b.h(B.b.G(d,0,255)))},
R(a,b,c){if(c==null||!(c instanceof A.d7)||c.d!==this)c=A.ki(this)
c.ac(a,b)
return c},
aO(a,b){return this.R(a,b,null)},
aQ(a,b,c){var s,r=this.c,q=b*(this.a*r)+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aJ(a,b,c,d,e){var s,r=this.c,q=b*(this.a*r)+a*r,p=this.d,o=B.b.h(c)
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
am(a,b,c,d,e,f){var s,r,q=this.c,p=b*(this.a*q)+a*q,o=this.d,n=B.b.h(c)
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
E(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
be(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=b==null?null:b.aS(B.e),f=h.c
if(f===1){s=g==null?0:B.a.G(A.m(g.gq()),0,255)
f=h.d
B.d.ab(f,0,f.length,s)}else if(f===2){f=g==null
s=f?0:B.a.G(A.m(g.gq()),0,255)
r=f?0:B.a.G(A.m(g.gA()),0,255)
q=J.ou(B.d.gu(h.d),0,null)
B.F.ab(q,0,q.length,(r<<8|s)>>>0)}else if(f===4){f=g==null
s=f?0:B.a.G(A.m(g.gq()),0,255)
p=f?0:B.a.G(A.m(g.gv()),0,255)
o=f?0:B.a.G(A.m(g.gB()),0,255)
r=f?0:B.a.G(A.m(g.gA()),0,255)
n=J.a1(B.d.gu(h.d),0,null)
B.p.ab(n,0,n.length,(r<<24|o<<16|p<<8|s)>>>0)}else{f=g==null
s=f?0:B.a.G(A.m(g.gq()),0,255)
p=f?0:B.a.G(A.m(g.gv()),0,255)
o=f?0:B.a.G(A.m(g.gB()),0,255)
for(m=A.ki(h),f=m.d,l=f.c>0,f=f.d,k=f.$flags|0;m.H();){if(l){j=m.c
i=B.b.h(B.a.G(s,0,255))
k&2&&A.b(f)
if(!(j>=0&&j<f.length))return A.a(f,j)
f[j]=i}m.sv(p)
m.sB(o)}}},
gO(){return this.e}}
A.eH.prototype={
aa(){return"Interpolation."+this.b}}
A.b7.prototype={}
A.f_.prototype={
Z(){return new A.f_(new Uint16Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.F.gu(this.c)},
gL(){return B.H},
gD(){return 1},
a2(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=A.I(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
b7(a,b,c,d){var s,r,q,p,o=this.b
a*=o
s=this.c
r=A.I(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=A.I(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){o=a+2
r=A.I(d)
if(!(o<q))return A.a(s,o)
s[o]=r}}},
bl(a,b,c,d,e){var s,r,q,p,o=this.b
a*=o
s=this.c
r=A.I(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=A.I(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){r=a+2
p=A.I(d)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>3){o=a+3
r=A.I(e)
if(!(o<q))return A.a(s,o)
s[o]=r}}}},
b3(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.P
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aP(a){var s,r
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=$.P
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
return r[s]},
aN(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.P
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
return s[r]},
aM(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.P
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
return s[r]},
aH(a){var s,r=this.b
if(r<4)return 1
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.P
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
return s[r]},
bE(a,b){return this.a2(a,0,b)},
bD(a,b){return this.a2(a,1,b)},
bC(a,b){return this.a2(a,2,b)},
bB(a,b){return this.a2(a,3,b)}}
A.f0.prototype={
Z(){return new A.f0(new Float32Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.a2.gu(this.c)},
gL(){return B.I},
gD(){return 1},
a2(a,b,c){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=c}},
b7(a,b,c,d){var s,r,q,p=this.b
a*=p
s=this.c
s.$flags&2&&A.b(s)
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
s[a]=b
if(p>1){q=a+1
if(!(q<r))return A.a(s,q)
s[q]=c
if(p>2){p=a+2
if(!(p<r))return A.a(s,p)
s[p]=d}}},
bl(a,b,c,d,e){var s,r,q,p=this.b
a*=p
s=this.c
s.$flags&2&&A.b(s)
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
s[a]=b
if(p>1){q=a+1
if(!(q<r))return A.a(s,q)
s[q]=c
if(p>2){q=a+2
if(!(q<r))return A.a(s,q)
s[q]=d
if(p>3){p=a+3
if(!(p<r))return A.a(s,p)
s[p]=e}}}},
b3(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aP(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aN(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aM(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aH(a){var s,r=this.b
if(r<4)return 1
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bE(a,b){return this.a2(a,0,b)},
bD(a,b){return this.a2(a,1,b)},
bC(a,b){return this.a2(a,2,b)},
bB(a,b){return this.a2(a,3,b)}}
A.f1.prototype={
Z(){return new A.f1(new Float64Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.q.gu(this.c)},
gL(){return B.Q},
gD(){return 1},
a2(a,b,c){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=c}},
b7(a,b,c,d){var s,r,q,p=this.b
a*=p
s=this.c
s.$flags&2&&A.b(s)
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
s[a]=b
if(p>1){q=a+1
if(!(q<r))return A.a(s,q)
s[q]=c
if(p>2){p=a+2
if(!(p<r))return A.a(s,p)
s[p]=d}}},
bl(a,b,c,d,e){var s,r,q,p=this.b
a*=p
s=this.c
s.$flags&2&&A.b(s)
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
s[a]=b
if(p>1){q=a+1
if(!(q<r))return A.a(s,q)
s[q]=c
if(p>2){q=a+2
if(!(q<r))return A.a(s,q)
s[q]=d
if(p>3){p=a+3
if(!(p<r))return A.a(s,p)
s[p]=e}}}},
b3(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aP(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aN(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aM(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aH(a){var s,r=this.b
if(r<4)return 1
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bE(a,b){return this.a2(a,0,b)},
bD(a,b){return this.a2(a,1,b)},
bC(a,b){return this.a2(a,2,b)},
bB(a,b){return this.a2(a,3,b)}}
A.f2.prototype={
Z(){return new A.f2(new Int16Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.a9.gu(this.c)},
gL(){return B.V},
gD(){return 32767},
a2(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
b7(a,b,c,d){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){o=a+2
r=B.b.h(d)
if(!(o<q))return A.a(s,o)
s[o]=r}}},
bl(a,b,c,d,e){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){r=a+2
p=B.b.h(d)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>3){o=a+3
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}}}},
b3(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aP(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aN(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aM(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aH(a){var s,r=this.b
if(r<4)return 32767
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bE(a,b){return this.a2(a,0,b)},
bD(a,b){return this.a2(a,1,b)},
bC(a,b){return this.a2(a,2,b)},
bB(a,b){return this.a2(a,3,b)}}
A.f3.prototype={
Z(){return new A.f3(new Int32Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.u.gu(this.c)},
gL(){return B.W},
gD(){return 2147483647},
a2(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
b7(a,b,c,d){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){o=a+2
r=B.b.h(d)
if(!(o<q))return A.a(s,o)
s[o]=r}}},
bl(a,b,c,d,e){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){r=a+2
p=B.b.h(d)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>3){o=a+3
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}}}},
b3(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aP(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aN(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aM(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aH(a){var s,r=this.b
if(r<4)return 2147483647
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bE(a,b){return this.a2(a,0,b)},
bD(a,b){return this.a2(a,1,b)},
bC(a,b){return this.a2(a,2,b)},
bB(a,b){return this.a2(a,3,b)}}
A.f4.prototype={
Z(){return new A.f4(new Int8Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.aC.gu(this.c)},
gL(){return B.U},
gD(){return 127},
a2(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
b7(a,b,c,d){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){o=a+2
r=B.b.h(d)
if(!(o<q))return A.a(s,o)
s[o]=r}}},
bl(a,b,c,d,e){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){r=a+2
p=B.b.h(d)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>3){o=a+3
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}}}},
b3(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aP(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aN(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aM(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aH(a){var s,r=this.b
if(r<4)return 127
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bE(a,b){return this.a2(a,0,b)},
bD(a,b){return this.a2(a,1,b)},
bC(a,b){return this.a2(a,2,b)},
bB(a,b){return this.a2(a,3,b)}}
A.f5.prototype={
Z(){return new A.f5(new Uint16Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.F.gu(this.c)},
gL(){return B.m},
gD(){return 65535},
a2(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
b7(a,b,c,d){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){o=a+2
r=B.b.h(d)
if(!(o<q))return A.a(s,o)
s[o]=r}}},
bl(a,b,c,d,e){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){r=a+2
p=B.b.h(d)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>3){o=a+3
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}}}},
b3(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aP(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aN(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aM(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aH(a){var s,r=this.b
if(r<4)return 65535
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bE(a,b){return this.a2(a,0,b)},
bD(a,b){return this.a2(a,1,b)},
bC(a,b){return this.a2(a,2,b)},
bB(a,b){return this.a2(a,3,b)}}
A.dL.prototype={
Z(){return new A.dL(new Uint32Array(A.o(this.c)),this.a,this.b)},
gu(a){return B.p.gu(this.c)},
gL(){return B.R},
gD(){return 4294967295},
a2(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
b7(a,b,c,d){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){o=a+2
r=B.b.h(d)
if(!(o<q))return A.a(s,o)
s[o]=r}}},
bl(a,b,c,d,e){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){r=a+2
p=B.b.h(d)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>3){o=a+3
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}}}},
b3(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aP(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aN(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aM(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aH(a){var s,r=this.b
if(r<4)return 4294967295
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bE(a,b){return this.a2(a,0,b)},
bD(a,b){return this.a2(a,1,b)},
bC(a,b){return this.a2(a,2,b)},
bB(a,b){return this.a2(a,3,b)}}
A.aY.prototype={
Z(){return A.p6(this)},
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
b7(a,b,c,d){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){o=a+2
r=B.b.h(d)
if(!(o<q))return A.a(s,o)
s[o]=r}}},
bl(a,b,c,d,e){var s,r,q,p,o=this.b
a*=o
s=this.c
r=B.b.h(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=B.b.h(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){r=a+2
p=B.b.h(d)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>3){o=a+3
r=B.b.h(e)
if(!(o<q))return A.a(s,o)
s[o]=r}}}},
b3(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aP(a){var s,r
a*=this.b
s=this.c
r=s.length
if(a>=r)return 0
if(!(a>=0))return A.a(s,a)
return s[a]},
aN(a){var s,r,q=this.b
if(q<2)return 0
a*=q
q=this.c
s=q.length
if(a>=s)return 0
r=a+1
if(!(r>=0&&r<s))return A.a(q,r)
return q[r]},
aM(a){var s,r,q=this.b
if(q<3)return 0
a*=q
q=this.c
s=q.length
if(a>=s)return 0
r=a+2
if(!(r>=0&&r<s))return A.a(q,r)
return q[r]},
aH(a){var s,r,q=this.b
if(q<4)return 255
a*=q
q=this.c
s=q.length
if(a>=s)return 0
r=a+3
if(!(r>=0&&r<s))return A.a(q,r)
return q[r]},
bE(a,b){return this.a2(a,0,b)},
bD(a,b){return this.a2(a,1,b)},
bC(a,b){return this.a2(a,2,b)},
bB(a,b){return this.a2(a,3,b)}}
A.cX.prototype={
Z(){var s=this
return new A.cX(s.a,s.b,s.c,s.d)},
gL(){return B.H},
gt(a){return this.d.c},
gO(){return null},
gD(){return 1},
gbb(){return this.a},
gb6(){return this.b},
ac(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gS(){return this},
H(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
k(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.P
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
i(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.I(c)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gY(){return this.gq()},
sY(a){this.sq(a)},
gq(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.P
r=r!=null?r:A.S()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sq(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.I(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gv(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.P
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.P
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.I(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.I(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gB(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.P
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.P
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sB(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.I(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.I(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.P
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.P
s=s!=null?s:A.S()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sA(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.I(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.I(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gaf(){return this.gq()/1},
saf(a){this.sq(a)},
gag(){return this.gv()/1},
sag(a){this.sv(a)},
gah(){return this.gB()/1},
sah(a){this.sB(a)},
ga1(){return this.gA()/1},
sa1(a){this.sA(a)},
gaz(){return this.d.c===2?this.gq():A.a3(this)},
bc(a){var s=this
if(s.d.c>0){s.sq(a.gq())
s.sv(a.gv())
s.sB(a.gB())
s.sA(a.gA())}},
b0(a,b,c){var s,r,q,p=this,o=p.d,n=o.c
if(n>0){o=o.d
s=p.c
r=A.I(a)
o.$flags&2&&A.b(o)
q=o.length
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=r
if(n>2){n=p.c+1
s=A.I(b)
if(!(n>=0&&n<q))return A.a(o,n)
o[n]=s
s=p.c+2
n=A.I(c)
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=n}}},
ao(a,b,c,d){var s,r,q,p=this,o=p.d,n=o.c
if(n>0){o=o.d
s=p.c
r=A.I(a)
o.$flags&2&&A.b(o)
q=o.length
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=r
if(n===2){n=p.c+1
s=A.I(d)
if(!(n>=0&&n<q))return A.a(o,n)
o[n]=s}else if(n>2){s=p.c+1
r=A.I(b)
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=r
r=p.c+2
s=A.I(c)
if(!(r>=0&&r<q))return A.a(o,r)
o[r]=s
if(n>3){n=p.c+3
s=A.I(d)
if(!(n>=0&&n<q))return A.a(o,n)
o[n]=s}}}},
gJ(a){return new A.X(this)},
a_(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cX){s=A.u(n,A.n(n).m("f.E"))
s=A.p(s)
r=A.u(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=J.a8(b)
r=n.d
q=r.c
if(s.gt(b)!==q)return!1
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
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
aS(a){return A.aJ(this,null,a,null,null)},
$iA:1,
$ix:1,
$it:1}
A.cY.prototype={
Z(){var s=this
return new A.cY(s.a,s.b,s.c,s.d)},
gt(a){return this.d.c},
gO(){return null},
gD(){return 1},
gL(){return B.I},
gbb(){return this.a},
gb6(){return this.b},
ac(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gS(){return this},
H(){var s,r=this,q=r.d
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
gY(){return this.gq()},
sY(a){this.sq(a)},
gq(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sq(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.b(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gv(){var s=this.d,r=s.c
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
sv(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>1){s=s.d
r=this.c+1
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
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
sB(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>2){s=s.d
r=this.c+2
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gA(){var s=this.d,r=s.c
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
sA(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gaf(){return this.gq()/1},
saf(a){this.sq(a)},
gag(){return this.gv()/1},
sag(a){this.sv(a)},
gah(){return this.gB()/1},
sah(a){this.sB(a)},
ga1(){return this.gA()/1},
sa1(a){this.sA(a)},
gaz(){return this.d.c===2?this.gq():A.a3(this)},
bc(a){var s=this
s.sq(a.gq())
s.sv(a.gv())
s.sB(a.gB())
s.sA(a.gA())},
b0(a,b,c){var s,r=this.d,q=r.d,p=this.c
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
ao(a,b,c,d){var s,r,q=this.d,p=q.d,o=this.c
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
gJ(a){return new A.X(this)},
a_(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cY){s=A.u(n,A.n(n).m("f.E"))
s=A.p(s)
r=A.u(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=J.a8(b)
r=n.d
q=r.c
if(s.gt(b)!==q)return!1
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
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
aS(a){return A.aJ(this,null,a,null,null)},
$iA:1,
$ix:1,
$it:1}
A.cZ.prototype={
Z(){var s=this
return new A.cZ(s.a,s.b,s.c,s.d)},
gt(a){return this.d.c},
gO(){return null},
gD(){return 1},
gL(){return B.Q},
gbb(){return this.a},
gb6(){return this.b},
ac(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gS(){return this},
H(){var s,r=this,q=r.d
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
gY(){return this.gq()},
sY(a){this.sq(a)},
gq(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sq(a){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
r.$flags&2&&A.b(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a}},
gv(){var s=this.d,r=s.c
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
sv(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>1){s=s.d
r=this.c+1
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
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
sB(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>2){s=s.d
r=this.c+2
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gA(){var s=this.d,r=s.c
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
sA(a){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}else if(r>3){s=s.d
r=this.c+3
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a}},
gaf(){return this.gq()/1},
saf(a){this.sq(a)},
gag(){return this.gv()/1},
sag(a){this.sv(a)},
gah(){return this.gB()/1},
sah(a){this.sB(a)},
ga1(){return this.gA()/1},
sa1(a){this.sA(a)},
gaz(){return this.d.c===2?this.gq():A.a3(this)},
bc(a){var s=this
s.sq(a.gq())
s.sv(a.gv())
s.sB(a.gB())
s.sA(a.gA())},
b0(a,b,c){var s,r=this.d,q=r.d,p=this.c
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
ao(a,b,c,d){var s,r,q=this.d,p=q.d,o=this.c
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
gJ(a){return new A.X(this)},
a_(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cZ){s=A.u(n,A.n(n).m("f.E"))
s=A.p(s)
r=A.u(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=J.a8(b)
r=n.d
q=r.c
if(s.gt(b)!==q)return!1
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
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
aS(a){return A.aJ(this,null,a,null,null)},
$iA:1,
$ix:1,
$it:1}
A.d_.prototype={
Z(){var s=this
return new A.d_(s.a,s.b,s.c,s.d)},
gt(a){return this.d.c},
gO(){return null},
gD(){return 32767},
gL(){return B.V},
gbb(){return this.a},
gb6(){return this.b},
ac(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gS(){return this},
H(){var s,r=this,q=r.d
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
gY(){return this.gq()},
sY(a){this.sq(a)},
gq(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sq(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gv(){var s=this.d,r=s.c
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
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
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
sB(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s=this.d,r=s.c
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
sA(a){var s,r=this.d,q=r.c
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
gaf(){return this.gq()/32767},
saf(a){this.sq(a*32767)},
gag(){return this.gv()/32767},
sag(a){this.sv(a*32767)},
gah(){return this.gB()/32767},
sah(a){this.sB(a*32767)},
ga1(){return this.gA()/32767},
sa1(a){this.sA(a*32767)},
gaz(){return this.d.c===2?this.gq():A.a3(this)},
bc(a){var s=this
s.sq(a.gq())
s.sv(a.gv())
s.sB(a.gB())
s.sA(a.gA())},
b0(a,b,c){var s,r,q,p=this.d,o=p.c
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
ao(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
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
gJ(a){return new A.X(this)},
a_(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d_){s=A.u(n,A.n(n).m("f.E"))
s=A.p(s)
r=A.u(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=J.a8(b)
r=n.d
q=r.c
if(s.gt(b)!==q)return!1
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
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
aS(a){return A.aJ(this,null,a,null,null)},
$iA:1,
$ix:1,
$it:1}
A.d0.prototype={
Z(){var s=this
return new A.d0(s.a,s.b,s.c,s.d)},
gt(a){return this.d.c},
gO(){return null},
gD(){return 2147483647},
gL(){return B.W},
gbb(){return this.a},
gb6(){return this.b},
ac(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gS(){return this},
H(){var s,r=this,q=r.d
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
gY(){return this.gq()},
sY(a){this.sq(a)},
gq(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sq(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gv(){var s=this.d,r=s.c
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
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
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
sB(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s=this.d,r=s.c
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
sA(a){var s,r=this.d,q=r.c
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
gaf(){return this.gq()/2147483647},
saf(a){this.sq(a*2147483647)},
gag(){return this.gv()/2147483647},
sag(a){this.sv(a*2147483647)},
gah(){return this.gB()/2147483647},
sah(a){this.sB(a*2147483647)},
ga1(){return this.gA()/2147483647},
sa1(a){this.sA(a*2147483647)},
gaz(){return this.d.c===2?this.gq():A.a3(this)},
bc(a){var s=this
s.sq(a.gq())
s.sv(a.gv())
s.sB(a.gB())
s.sA(a.gA())},
b0(a,b,c){var s,r,q,p=this.d,o=p.c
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
ao(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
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
gJ(a){return new A.X(this)},
a_(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d0){s=A.u(n,A.n(n).m("f.E"))
s=A.p(s)
r=A.u(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=J.a8(b)
r=n.d
q=r.c
if(s.gt(b)!==q)return!1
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
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
aS(a){return A.aJ(this,null,a,null,null)},
$iA:1,
$ix:1,
$it:1}
A.d1.prototype={
Z(){var s=this
return new A.d1(s.a,s.b,s.c,s.d)},
gt(a){return this.d.c},
gO(){return null},
gD(){return 127},
gL(){return B.U},
gbb(){return this.a},
gb6(){return this.b},
ac(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gS(){return this},
H(){var s,r=this,q=r.d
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
gY(){return this.gq()},
sY(a){this.sq(a)},
gq(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sq(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gv(){var s=this.d,r=s.c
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
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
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
sB(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s=this.d,r=s.c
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
sA(a){var s,r=this.d,q=r.c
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
gaf(){return this.gq()/127},
saf(a){this.sq(a*127)},
gag(){return this.gv()/127},
sag(a){this.sv(a*127)},
gah(){return this.gB()/127},
sah(a){this.sB(a*127)},
ga1(){return this.gA()/127},
sa1(a){this.sA(a*127)},
gaz(){return this.d.c===2?this.gq():A.a3(this)},
bc(a){var s=this
s.sq(a.gq())
s.sv(a.gv())
s.sB(a.gB())
s.sA(a.gA())},
b0(a,b,c){var s,r,q,p=this.d,o=p.c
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
ao(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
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
gJ(a){return new A.X(this)},
a_(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d1){s=A.u(n,A.n(n).m("f.E"))
s=A.p(s)
r=A.u(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=J.a8(b)
r=n.d
q=r.c
if(s.gt(b)!==q)return!1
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
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
aS(a){return A.aJ(this,null,a,null,null)},
$iA:1,
$ix:1,
$it:1}
A.hV.prototype={
H(){var s=this,r=s.a
if(r.gbb()+1>s.d){r.ac(s.b,r.gb6()+1)
return r.gb6()<=s.e}return r.H()},
gS(){return this.a},
$iA:1}
A.d2.prototype={
Z(){var s=this
return new A.d2(s.a,s.b,s.c,s.d,s.e,s.f)},
gt(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.f.f},
gD(){return this.f.gD()},
gL(){return B.A},
gbb(){return this.a},
gb6(){return this.b},
ac(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.f
r=b*s.e
q.e=r
s=a*s.c
q.c=r+B.a.j(s,3)
q.d=s&7},
gS(){return this},
H(){var s,r=this,q=++r.a,p=r.f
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
ds(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.c("data")
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.a.a3(s[q],p)&1},
bi(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.ds(a):0
else s=r.b3(this.ds(0),a)
return s},
aD(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=7-(this.d+a)
if(r<0){++s
r+=8}q=m.d
q===$&&A.c("data")
if(!(s>=0&&s<q.length))return A.a(q,s)
p=q[s]
o=B.a.G(B.b.h(b),0,1)
if(!(r>=0&&r<8))return A.a(B.bQ,r)
n=B.bQ[r]
q=B.a.W(o,r)
m=m.d
m.$flags&2&&A.b(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(p&n|q)>>>0},
k(a,b){return this.bi(b)},
i(a,b,c){return this.aD(b,c)},
gY(){return this.ds(0)},
sY(a){this.aD(0,a)},
gq(){return this.bi(0)},
sq(a){this.aD(0,a)},
gv(){return this.f.c===2?this.bi(0):this.bi(1)},
sv(a){this.aD(this.f.c===2?0:1,a)},
gB(){return this.f.c===2?this.bi(0):this.bi(2)},
sB(a){this.aD(this.f.c===2?0:2,a)},
gA(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.aH(s.ds(0))
else{q=r.c
if(q===2)r=s.bi(1)
else r=q<4?r.gD():s.bi(3)}return r},
sA(a){this.aD(this.f.c===2?1:3,a)},
gaf(){return this.bi(0)/this.f.gD()},
saf(a){this.aD(0,a*this.f.gD())},
gag(){return this.gv()/this.f.gD()},
sag(a){var s=this.f,r=s.gD()
s=s.c===2?0:1
this.aD(s,a*r)},
gah(){return this.gB()/this.f.gD()},
sah(a){var s=this.f,r=s.gD()
s=s.c===2?0:2
this.aD(s,a*r)},
ga1(){return this.gA()/this.f.gD()},
sa1(a){var s=this.f,r=s.gD()
s=s.c===2?1:3
this.aD(s,a*r)},
gaz(){return this.f.c===2?this.bi(0):A.a3(this)},
bc(a){var s=this,r=s.f,q=r.f
if(q!=null)s.aD(0,A.fU(q,a))
else{s.aD(0,a.gq())
q=a.gv()
r=r.c===2
s.aD(r?0:1,q)
q=a.gB()
s.aD(r?0:2,q)
q=a.gA()
s.aD(r?1:3,q)}},
b0(a,b,c){var s=this,r=s.f.c
if(r>0){s.aD(0,a)
if(r>2){s.aD(1,b)
s.aD(2,c)}}},
ao(a,b,c,d){var s=this,r=s.f.c
if(r>0){s.aD(0,a)
if(r===2)s.aD(1,d)
else if(r>2){s.aD(1,b)
s.aD(2,c)
if(r>3)s.aD(3,d)}}},
gJ(a){return new A.X(this)},
a_(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d2){s=A.u(p,A.n(p).m("f.E"))
s=A.p(s)
r=A.u(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.a8(b)
if(s.gt(b)!==q)return!1
if(p.bi(0)!==s.k(b,0))return!1
if(q>1){if(p.bi(1)!==s.k(b,1))return!1
if(q>2){if(p.bi(2)!==s.k(b,2))return!1
if(q>3)if(p.bi(3)!==s.k(b,3))return!1}}return!0}return!1},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
aS(a){return A.aJ(this,null,a,null,null)},
$iA:1,
$ix:1,
$it:1}
A.d3.prototype={
Z(){var s=this
return new A.d3(s.a,s.b,s.c,s.d)},
gt(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.d.e},
gD(){return this.d.gD()},
gL(){return B.m},
gbb(){return this.a},
gb6(){return this.b},
ac(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gS(){return this},
H(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
by(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.b3(r[s],a)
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
sY(a){this.sq(a)},
gq(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.aP(r[s])
r=s}return r},
sq(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gv(){var s,r=this,q=r.d,p=q.e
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
s=p.aN(q[s])
q=s}return q},
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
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
s=p.aM(q[s])
q=s}return q},
sB(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s,r=this,q=r.d,p=q.e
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
s=p.aH(q[s])
q=s}return q},
sA(a){var s,r=this.d,q=r.c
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
gaf(){return this.gq()/this.d.gD()},
saf(a){this.sq(a*this.d.gD())},
gag(){return this.gv()/this.d.gD()},
sag(a){this.sv(a*this.d.gD())},
gah(){return this.gB()/this.d.gD()},
sah(a){this.sB(a*this.d.gD())},
ga1(){return this.gA()/this.d.gD()},
sa1(a){this.sA(a*this.d.gD())},
gaz(){return this.d.c===2?this.gq():A.a3(this)},
bc(a){var s=this,r=s.d.e
if(r!=null)s.sq(A.fU(r,a))
else{s.sq(a.gq())
s.sv(a.gv())
s.sB(a.gB())
s.sA(a.gA())}},
b0(a,b,c){var s,r,q,p=this.d,o=p.c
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
ao(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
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
gJ(a){return new A.X(this)},
a_(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d3){s=A.u(p,A.n(p).m("f.E"))
s=A.p(s)
r=A.u(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.a8(b)
if(s.gt(b)!==q)return!1
if(p.by(0)!==s.k(b,0))return!1
if(q>1){if(p.by(1)!==s.k(b,1))return!1
if(q>2){if(p.by(2)!==s.k(b,2))return!1
if(q>3)if(p.by(3)!==s.k(b,3))return!1}}return!0}return!1},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
aS(a){return A.aJ(this,null,a,null,null)},
$iA:1,
$ix:1,
$it:1}
A.d4.prototype={
Z(){var s=this
return new A.d4(s.a,s.b,s.c,s.d,s.e,s.f)},
gt(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.f.f},
gD(){return this.f.gD()},
gL(){return B.w},
ghN(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gbb(){return this.a},
gb6(){return this.b},
ac(a,b){var s,r,q,p=this
p.a=a
p.b=b
s=p.ghN()
r=b*p.f.e
p.e=r
q=a*s
p.c=r+B.a.j(q,3)
p.d=q&7},
gS(){return this},
H(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0
s.c=s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.ghN()
s.d=r&7
s.c=s.e+B.a.j(r,3)}r=s.c
q=q.d
q===$&&A.c("data")
return r<q.length},
dt(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.c("data")
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.a3(s[r],q)&3},
bj(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.dt(a):0
else s=r.b3(this.dt(0),a)
return s},
aE(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=6-(this.d+(a<<1>>>0))
if(r<0){++s
r+=8}q=m.d
q===$&&A.c("data")
if(!(s>=0&&s<q.length))return A.a(q,s)
p=q[s]
o=B.a.G(B.b.h(b),0,3)
q=B.a.j(r,1)
if(!(q<4))return A.a(B.bw,q)
n=B.bw[q]
q=B.a.W(o,r)
m=m.d
m.$flags&2&&A.b(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(p&n|q)>>>0},
k(a,b){return this.bj(b)},
i(a,b,c){return this.aE(b,c)},
gY(){return this.dt(0)},
sY(a){this.aE(0,a)},
gq(){return this.bj(0)},
sq(a){this.aE(0,a)},
gv(){return this.f.c===2?this.bj(0):this.bj(1)},
sv(a){this.aE(this.f.c===2?0:1,a)},
gB(){return this.f.c===2?this.bj(0):this.bj(2)},
sB(a){this.aE(this.f.c===2?0:2,a)},
gA(){var s=this,r=s.f,q=r.f
if(q!=null)r=q.aH(s.dt(0))
else{q=r.c
if(q===2)r=s.bj(1)
else r=q<4?r.gD():s.bj(3)}return r},
sA(a){this.aE(this.f.c===2?1:3,a)},
gaf(){return this.bj(0)/this.f.gD()},
saf(a){this.aE(0,a*this.f.gD())},
gag(){return this.gv()/this.f.gD()},
sag(a){var s=this.f,r=s.gD()
s=s.c===2?0:1
this.aE(s,a*r)},
gah(){return this.gB()/this.f.gD()},
sah(a){var s=this.f,r=s.gD()
s=s.c===2?0:2
this.aE(s,a*r)},
ga1(){return this.gA()/this.f.gD()},
sa1(a){var s=this.f,r=s.gD()
s=s.c===2?1:3
this.aE(s,a*r)},
gaz(){return this.f.c===2?this.bj(0):A.a3(this)},
bc(a){var s=this,r=s.f,q=r.f
if(q!=null)s.aE(0,A.fU(q,a))
else{s.aE(0,a.gq())
q=a.gv()
r=r.c===2
s.aE(r?0:1,q)
q=a.gB()
s.aE(r?0:2,q)
q=a.gA()
s.aE(r?1:3,q)}},
b0(a,b,c){var s=this,r=s.f.c
if(r>0){s.aE(0,a)
if(r>2){s.aE(1,b)
s.aE(2,c)}}},
ao(a,b,c,d){var s=this,r=s.f.c
if(r>0){s.aE(0,a)
if(r===2)s.aE(1,d)
else if(r>2){s.aE(1,b)
s.aE(2,c)
if(r>3)s.aE(3,d)}}},
gJ(a){return new A.X(this)},
a_(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d4){s=A.u(p,A.n(p).m("f.E"))
s=A.p(s)
r=A.u(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.a8(b)
if(s.gt(b)!==q)return!1
if(p.bj(0)!==s.k(b,0))return!1
if(q>1){if(p.bj(1)!==s.k(b,1))return!1
if(q>2){if(p.bj(2)!==s.k(b,2))return!1
if(q>3)if(p.bj(3)!==s.k(b,3))return!1}}return!0}return!1},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
aS(a){return A.aJ(this,null,a,null,null)},
$iA:1,
$ix:1,
$it:1}
A.d5.prototype={
Z(){var s=this
return new A.d5(s.a,s.b,s.c,s.d)},
gt(a){return this.d.c},
gO(){return null},
gD(){return 4294967295},
gL(){return B.R},
gbb(){return this.a},
gb6(){return this.b},
ac(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gS(){return this},
H(){var s,r=this,q=r.d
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
gY(){return this.gq()},
sY(a){this.sq(a)},
gq(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
sq(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.h(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gv(){var s=this.d,r=s.c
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
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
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
sB(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.h(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s=this.d,r=s.c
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
sA(a){var s,r=this.d,q=r.c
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
gaf(){return this.gq()/4294967295},
saf(a){this.sq(a*4294967295)},
gag(){return this.gv()/4294967295},
sag(a){this.sv(a*4294967295)},
gah(){return this.gB()/4294967295},
sah(a){this.sB(a*4294967295)},
ga1(){return this.gA()/4294967295},
sa1(a){this.sA(a*4294967295)},
gaz(){return this.d.c===2?this.gq():A.a3(this)},
bc(a){var s=this
s.sq(a.gq())
s.sv(a.gv())
s.sB(a.gB())
s.sA(a.gA())},
b0(a,b,c){var s,r,q,p=this.d,o=p.c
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
ao(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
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
gJ(a){return new A.X(this)},
a_(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d5){s=A.u(n,A.n(n).m("f.E"))
s=A.p(s)
r=A.u(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=J.a8(b)
r=n.d
q=r.c
if(s.gt(b)!==q)return!1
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
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
aS(a){return A.aJ(this,null,a,null,null)},
$iA:1,
$ix:1,
$it:1}
A.d6.prototype={
Z(){var s=this
return new A.d6(s.a,s.b,s.c,s.d,s.e)},
gt(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.e.f},
gD(){return this.e.gD()},
gL(){return B.B},
gbb(){return this.a},
gb6(){return this.b},
ac(a,b){var s,r,q,p=this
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
gS(){return this},
H(){var s,r,q,p=this,o=p.e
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
du(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.c("data")
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.a3(s[r],q)&15},
bk(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.du(a):0
else s=r.b3(this.du(0),a)
return s},
aF(a,b){var s,r,q,p,o,n,m=this.e
if(a>=m.c)return
s=this.c
r=4-(this.d+(a<<2>>>0))
if(r<0){r+=8;++s}q=m.d
q===$&&A.c("data")
if(!(s>=0&&s<q.length))return A.a(q,s)
p=q[s]
o=B.a.G(B.b.h(b),0,15)
n=r===4?15:240
q=B.a.W(o,r)
m=m.d
m.$flags&2&&A.b(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(p&n|q)>>>0},
k(a,b){return this.bk(b)},
i(a,b,c){return this.aF(b,c)},
gY(){return this.du(0)},
sY(a){this.aF(0,a)},
gq(){return this.bk(0)},
sq(a){this.aF(0,a)},
gv(){return this.e.c===2?this.bk(0):this.bk(1)},
sv(a){this.aF(this.e.c===2?0:1,a)},
gB(){return this.e.c===2?this.bk(0):this.bk(2)},
sB(a){this.aF(this.e.c===2?0:2,a)},
gA(){var s=this,r=s.e,q=r.f
if(q!=null)r=q.aH(s.du(0))
else{q=r.c
if(q===2)r=s.bk(1)
else r=q<4?r.gD():s.bk(3)}return r},
sA(a){this.aF(this.e.c===2?1:3,a)},
gaf(){return this.bk(0)/this.e.gD()},
saf(a){this.aF(0,a*this.e.gD())},
gag(){return this.gv()/this.e.gD()},
sag(a){var s=this.e,r=s.gD()
s=s.c===2?0:1
this.aF(s,a*r)},
gah(){return this.gB()/this.e.gD()},
sah(a){var s=this.e,r=s.gD()
s=s.c===2?0:2
this.aF(s,a*r)},
ga1(){return this.gA()/this.e.gD()},
sa1(a){var s=this.e,r=s.gD()
s=s.c===2?1:3
this.aF(s,a*r)},
gaz(){return this.e.c===2?this.bk(0):A.a3(this)},
bc(a){var s=this,r=s.e,q=r.f
if(q!=null)s.aF(0,A.fU(q,a))
else{s.aF(0,a.gq())
q=a.gv()
r=r.c===2
s.aF(r?0:1,q)
q=a.gB()
s.aF(r?0:2,q)
q=a.gA()
s.aF(r?1:3,q)}},
b0(a,b,c){var s=this,r=s.e.c
if(r>0){s.aF(0,a)
if(r>2){s.aF(1,b)
s.aF(2,c)}}},
ao(a,b,c,d){var s=this,r=s.e.c
if(r>0){s.aF(0,a)
if(r===2)s.aF(1,d)
else if(r>2){s.aF(1,b)
s.aF(2,c)
if(r>3)s.aF(3,d)}}},
gJ(a){return new A.X(this)},
a_(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d6){s=A.u(p,A.n(p).m("f.E"))
s=A.p(s)
r=A.u(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){q=p.e.c
s=J.a8(b)
if(s.gt(b)!==q)return!1
if(p.bk(0)!==s.k(b,0))return!1
if(q>1){if(p.bk(1)!==s.k(b,1))return!1
if(q>2){if(p.bk(2)!==s.k(b,2))return!1
if(q>3)if(p.bk(3)!==s.k(b,3))return!1}}return!0}return!1},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
aS(a){return A.aJ(this,null,a,null,null)},
$iA:1,
$ix:1,
$it:1}
A.d7.prototype={
Z(){var s=this
return new A.d7(s.a,s.b,s.c,s.d)},
gt(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.d.e},
gD(){return this.d.gD()},
gL(){return B.e},
gbb(){return this.a},
gb6(){return this.b},
ac(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gS(){return this},
H(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
by(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.b3(r[s],a)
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
r=B.b.h(B.b.G(c,0,255))
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gY(){var s=this.d.d,r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
sY(a){var s=this.d.d,r=this.c,q=B.b.h(B.b.G(a,0,255))
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=q},
gq(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.aP(r[s])
r=s}return r},
sq(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.h(B.b.G(a,0,255))
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gv(){var s,r=this,q=r.d,p=q.e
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
s=p.aN(q[s])
q=s}return q},
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.h(B.b.G(a,0,255))
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=B.b.h(B.b.G(a,0,255))
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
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
s=p.aM(q[s])
q=s}return q},
sB(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=B.b.h(B.b.G(a,0,255))
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=B.b.h(B.b.G(a,0,255))
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gA(){var s,r=this,q=r.d,p=q.e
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
s=p.aH(q[s])
q=s}return q},
sA(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=B.b.h(B.b.G(a,0,255))
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=B.b.h(B.b.G(a,0,255))
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gaf(){return this.gq()/this.d.gD()},
saf(a){this.sq(a*this.d.gD())},
gag(){return this.gv()/this.d.gD()},
sag(a){this.sv(a*this.d.gD())},
gah(){return this.gB()/this.d.gD()},
sah(a){this.sB(a*this.d.gD())},
ga1(){return this.gA()/this.d.gD()},
sa1(a){this.sA(a*this.d.gD())},
gaz(){return this.d.c===2?this.gq():A.a3(this)},
bc(a){var s=this,r=s.d.e
if(r!=null)s.sY(A.fU(r,a))
else{s.sq(a.gq())
s.sv(a.gv())
s.sB(a.gB())
s.sA(a.gA())}},
b0(a,b,c){var s,r,q,p=this.d,o=p.c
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
ao(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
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
gJ(a){return new A.X(this)},
a_(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d7){s=A.u(p,A.n(p).m("f.E"))
s=A.p(s)
r=A.u(b,A.n(b).m("f.E"))
return s===A.p(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.a8(b)
if(s.gt(b)!==q)return!1
if(p.by(0)!==s.k(b,0))return!1
if(q>1){if(p.by(1)!==s.k(b,1))return!1
if(q>2){if(p.by(2)!==s.k(b,2))return!1
if(q>3)if(p.by(3)!==s.k(b,3))return!1}}return!0}return!1},
gN(a){var s=A.u(this,A.n(this).m("f.E"))
return A.p(s)},
aS(a){return A.aJ(this,null,a,null,null)},
$iA:1,
$ix:1,
$it:1}
A.F.prototype={
Z(){return new A.F()},
gbb(){return 0},
gb6(){return 0},
gt(a){return 0},
gD(){return 0},
gL(){return B.e},
gO(){return null},
k(a,b){return 0},
i(a,b,c){},
gY(){return 0},
sY(a){},
gq(){return 0},
sq(a){},
gv(){return 0},
sv(a){},
gB(){return 0},
sB(a){},
gA(){return 0},
sA(a){},
gaf(){return 0},
saf(a){},
gag(){return 0},
sag(a){},
gah(){return 0},
sah(a){},
ga1(){return 0},
sa1(a){},
gaz(){return 0},
bc(a){},
b0(a,b,c){},
ao(a,b,c,d){},
ac(a,b){},
gS(){return this},
H(){return!1},
a_(a,b){if(b==null)return!1
return b instanceof A.F},
gN(a){return 0},
gJ(a){return new A.X(this)},
aS(a){return this},
$iA:1,
$ix:1,
$it:1}
A.m3.prototype={
jc(a,b){var s=this,r="base",q="colStep",p="rowStep",o=a.a.gaq(),n=s.b,m=(a.gK()-1)*n,l=(a.gI()-1)*o,k=s.e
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
iN(a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=b0-1,a3=b0===4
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
A.mv.prototype={
$1(a){return A.q2(t.I.a(a),this.a.a)},
$S:10}
A.jv.prototype={
aa(){return"FlipDirection."+this.b}}
A.mF.prototype={
$1(a){var s
t.I.a(a)
s=this.a
return a.gK()!==s.gK()||a.gI()!==s.gI()},
$S:10}
A.mL.prototype={
$2(a,b){var s=t.I
s.a(a)
s.a(b)
return b.gK()*b.gI()>a.gK()*a.gI()?b:a},
$S:44}
A.iJ.prototype={}
A.mS.prototype={
$1(a){return t.I.a(a).gai()},
$S:10}
A.hr.prototype={
E(a){return"ImageException: "+this.a}}
A.ac.prototype={
gt(a){return this.c-this.d},
i(a,b,c){J.a0(this.a,this.d+b,c)
return c},
cE(a,b,c,d){var s=this.a,r=J.b0(s),q=this.d+a
if(c instanceof A.ac)r.ar(s,q,q+b,c.a,c.d+d)
else r.ar(s,q,q+b,t.L.a(c),d)},
dH(a,b,c){return this.cE(a,b,c,0)},
ni(a,b,c){var s=this.a,r=this.d+a
J.ee(s,r,r+b,c)},
dR(a,b,c){var s=this,r=c!=null?s.b+c:s.d
return A.w(s.a,s.e,a,r+b)},
aC(a){return this.dR(a,0,null)},
dc(a,b){return this.dR(a,b,null)},
cs(a,b){return this.dR(a,0,b)},
F(){return J.d(this.a,this.d++)},
ae(a){var s=this.aC(a)
this.d=this.d+(s.c-s.d)
return s},
aB(a){var s,r,q,p,o,n=this
if(a==null){s=A.j([],t.t)
for(r=n.c;q=n.d,q<r;){p=n.a
n.d=q+1
o=J.d(p,q)
if(o===0)return A.ig(s,0,null)
B.c.C(s,o)}throw A.e(A.k("EOF reached without finding string terminator (length: "+A.y(a)+")"))}return A.ig(n.ae(a).X(),0,null)},
d6(){return this.aB(null)},
ns(){var s,r,q,p,o=this,n=A.j([],t.t)
for(s=o.c;r=o.d,r<s;){q=o.a
o.d=r+1
p=J.d(q,r)
if(p===0){t.L.a(n)
return new A.iO(!0).fi(n,0,null,!0)}B.c.C(n,p)}return B.dd.mL(n,!0)},
p(){var s=this,r=J.d(s.a,s.d++)&255,q=J.d(s.a,s.d++)&255
if(s.e)return r<<8|q
return q<<8|r},
bw(){var s=this,r=J.d(s.a,s.d++)&255,q=J.d(s.a,s.d++)&255,p=J.d(s.a,s.d++)&255
if(s.e)return p|q<<8|r<<16
return r|q<<8|p<<16},
l(){var s=this,r=J.d(s.a,s.d++)&255,q=J.d(s.a,s.d++)&255,p=J.d(s.a,s.d++)&255,o=J.d(s.a,s.d++)&255
if(s.e)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
dJ(){return A.x_(this.eA())},
eA(){var s=this,r=J.d(s.a,s.d++)&255,q=J.d(s.a,s.d++)&255,p=J.d(s.a,s.d++)&255,o=J.d(s.a,s.d++)&255,n=J.d(s.a,s.d++)&255,m=J.d(s.a,s.d++)&255,l=J.d(s.a,s.d++)&255,k=J.d(s.a,s.d++)&255
if(s.e)return(B.a.P(r,56)|B.a.P(q,48)|B.a.P(p,40)|B.a.P(o,32)|n<<24|m<<16|l<<8|k)>>>0
return(B.a.P(k,56)|B.a.P(l,48)|B.a.P(m,40)|B.a.P(n,32)|o<<24|p<<16|q<<8|r)>>>0},
ip(a,b,c){var s,r=this,q=r.a
if(t.D.b(q))return r.dM(b,c)
s=r.b+r.d+b
return J.n0(q,s,c<=0?r.c:s+c)},
dM(a,b){var s,r=this,q=b==null?r.c-r.d-a:b,p=r.a
if(t.D.b(p))return J.C(B.d.gu(p),p.byteOffset+r.d+a,q)
s=r.d+a
s=new Uint8Array(A.o(J.n0(p,s,s+q)))
return s},
X(){return this.dM(0,null)},
dL(){var s=this.a
if(t.D.b(s))return J.a1(B.d.gu(s),s.byteOffset+this.d,null)
return J.a1(B.d.gu(this.X()),0,null)},
su(a,b){this.a=t.L.a(b)}}
A.hR.prototype={
gO(){var s=this.a
s===$&&A.c("palette")
return s},
hA(a){var s,r,q,p,o,n,m,l,k,j,i=this
i.la(a)
i.kL()
i.l6()
i.jL()
B.u.ab(i.ax,0,65536,0)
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
iw(a){var s=B.b.h(a.gq()),r=B.b.h(a.gv())
return this.fM(B.b.h(a.gB()),r,s)},
dN(a,b,c){var s,r=this,q=(a<<16|b<<8|c)>>>0,p=(q^q>>>11)&65535,o=r.ax,n=q+1
if(o[p]===n)return r.ay[p]
s=r.fM(c,b,a)
o.$flags&2&&A.b(o)
o[p]=n
o=r.ay
o.$flags&2&&A.b(o)
o[p]=s
return s},
l4(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.c=Math.max(a,4)
g.f=f-g.d
g.r=f-1
s=B.b.T(f,8)
g.w=s
g.x=s*256
g.Q=new A.dL(new Uint32Array(1024),256,4)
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
jL(){var s,r,q,p,o,n,m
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
r.b7(s,Math.abs(o),Math.abs(n),Math.abs(q))}},
fM(a,b,c){var s,r,q,p,o,n,m,l,k,j=this.at,i=this.as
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
kL(){var s,r,q,p,o,n,m,l=this,k="_palette"
for(s=0,r=0;s<l.c;++s){for(q=0;q<3;++q,++r){p=l.z
p===$&&A.c("_network")
if(!(r>=0&&r<p.length))return A.a(p,r)
o=B.a.G(B.b.h(0.5+p[r]),0,255)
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
l6(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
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
hl(a,b){var s,r,q,p
for(s=this.y,r=a*a,q=0;q<a;++q){s===$&&A.c("_radiusPower")
p=B.b.h(b*((r-q*q)*256/r))
s.$flags&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
la(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6="_network",a7=a5.x
a7===$&&A.c("initBiasRadius")
s=a5.b
r=30+B.a.T(s-1,3)
q=a8.gK()*a8.gI()
p=B.a.U(q,s)
o=Math.max(B.a.T(p,100),1)
if(o===0)o=1
n=B.a.j(a7,8)
if(n<=1)n=0
a5.hl(n,1024)
if(q<1509)m=a5.b=1
else if(B.a.a7(q,499)!==0)m=499
else if(B.a.a7(q,491)!==0)m=491
else m=B.a.a7(q,487)!==0?487:503
l=a8.gK()
k=a8.gI()
for(j=a7,i=1024,h=0,g=0,f=0,e=0,d=null;e<p;){a7=a8.a
d=a7==null?null:a7.R(g,f,d)
if(d==null)d=new A.F()
c=d.gq()
b=d.gv()
a=d.gB()
if(e===0){a7=a5.z
a7===$&&A.c(a6)
s=a5.e
s===$&&A.c("bgColor")
s*=3
a7.$flags&2&&A.b(a7)
a0=a7.length
if(!(s>=0&&s<a0))return A.a(a7,s)
a7[s]=a
a1=s+1
if(!(a1<a0))return A.a(a7,a1)
a7[a1]=b
s+=2
if(!(s<a0))return A.a(a7,s)
a7[s]=c}a2=a5.md(a,b,c)
if(a2<0)a2=a5.jI(a,b,c)
if(a2>=a5.d){a3=i/1024
a4=a2*3
a7=a5.z
a7===$&&A.c(a6)
s=a7.length
if(!(a4>=0&&a4<s))return A.a(a7,a4)
a0=a7[a4]
a7.$flags&2&&A.b(a7)
a7[a4]=a0-a3*(a0-a)
a0=a4+1
if(!(a0<s))return A.a(a7,a0)
a1=a7[a0]
a7[a0]=a1-a3*(a1-b)
a1=a4+2
if(!(a1<s))return A.a(a7,a1)
s=a7[a1]
a7[a1]=s-a3*(s-c)
if(n>0)a5.jh(a3,n,a2,a,b,c)}h+=m
g+=m
while(g>l){g-=l;++f}while(h>=q){h-=q
f-=k}++e
if(B.a.a7(e,o)===0){i-=B.a.U(i,r)
j-=B.a.T(j,30)
n=B.a.j(j,8)
if(n<=1)n=0
a5.hl(n,i)}}},
jh(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="_network",d=a0-b,c=f.d-1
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
jI(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=1e30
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
md(a,b,c){var s,r,q,p,o,n,m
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
A.hT.prototype={
n(a){var s,r=this,q=r.a
if(q===r.c.length)r.fu(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=a&255},
is(a,b){var s,r,q=this
t.L.a(a)
if(b==null)b=J.aT(a)
s=q.a+b
if(s>q.c.length)q.fu(s)
s=q.c
r=q.a
B.d.an(s,r,r+b,a)
q.a+=b},
a4(a){return this.is(a,null)},
a6(a){var s=this
A.m(a)
if(s.b){s.n(B.a.j(a,8)&255)
s.n(a&255)
return}s.n(a&255)
s.n(B.a.j(a,8)&255)},
M(a){var s=this
if(s.b){s.n(B.a.j(a,24)&255)
s.n(B.a.j(a,16)&255)
s.n(B.a.j(a,8)&255)
s.n(a&255)
return}s.n(a&255)
s.n(B.a.j(a,8)&255)
s.n(B.a.j(a,16)&255)
s.n(B.a.j(a,24)&255)},
nE(a){var s,r,q=this,p=new Float32Array(1)
p[0]=a
s=J.C(B.a2.gu(p),0,null)
if(q.b){if(3>=s.length)return A.a(s,3)
q.n(s[3])
q.n(s[2])
q.n(s[1])
q.n(s[0])
return}r=s.length
if(0>=r)return A.a(s,0)
q.n(s[0])
if(1>=r)return A.a(s,1)
q.n(s[1])
if(2>=r)return A.a(s,2)
q.n(s[2])
if(3>=r)return A.a(s,3)
q.n(s[3])},
nF(a){var s,r,q=this,p=new Float64Array(1)
p[0]=a
s=J.C(B.q.gu(p),0,null)
if(q.b){if(7>=s.length)return A.a(s,7)
q.n(s[7])
q.n(s[6])
q.n(s[5])
q.n(s[4])
q.n(s[3])
q.n(s[2])
q.n(s[1])
q.n(s[0])
return}r=s.length
if(0>=r)return A.a(s,0)
q.n(s[0])
if(1>=r)return A.a(s,1)
q.n(s[1])
if(2>=r)return A.a(s,2)
q.n(s[2])
if(3>=r)return A.a(s,3)
q.n(s[3])
if(4>=r)return A.a(s,4)
q.n(s[4])
if(5>=r)return A.a(s,5)
q.n(s[5])
if(6>=r)return A.a(s,6)
q.n(s[6])
if(7>=r)return A.a(s,7)
q.n(s[7])},
fu(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.d.an(q,0,this.a,s)
this.c=q},
gt(a){return this.a}}
A.kK.prototype={
aa(){return"QuantizerType."+this.b}}
A.ic.prototype={
eF(a){var s,r,q=a.gK(),p=A.Q(null,null,B.e,0,B.j,a.gI(),null,0,1,this.gO(),B.e,q,!1)
q=p.a
s=q.gJ(q)
s.H()
p.z=a.z
p.w=a.w
p.y=a.y
for(q=a.a,q=q.gJ(q);q.H();){r=q.gS()
s.gS().i(0,0,this.iw(r))
s.H()}return p}}
A.b9.prototype={
h(a){var s=this.b
return s===0?0:B.a.U(this.a,s)},
im(a){var s=this.b
return s===0?0:this.a/s},
a_(a,b){if(b==null)return!1
return b instanceof A.b9&&this.a===b.a&&this.b===b.b},
gN(a){return A.kh(this.a,this.b,B.G,B.G)},
E(a){return""+this.a+"/"+this.b}}
A.hO.prototype={
aa(){return"Level."+this.b}}
A.k8.prototype={
hC(a){B.c.C(this.c,a)
if(a.d.a<=3)A.tm(a)},
i1(a){return this.hC(new A.eN(a,null,$.oe().$1(null),B.dT))}}
A.k9.prototype={
$1(a){return a},
$S:45}
A.eN.prototype={}
A.hP.prototype={
io(){var s,r=this,q=A.E(t.N,t.z)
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
A.kc.prototype={}
A.lC.prototype={}
A.fv.prototype={
aa(){return"WebWorkerOperations."+this.b}}
A.mR.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=t.n1.a(A.q6(A.bE(a).data))
try{n=j
m=n.k(0,"label")
if(n.ad("name")){l=A.m(n.k(0,"name"))
if(!(l>=0&&l<2))return A.a(B.cm,l)
l=B.cm[l]}else l=null
s=new A.lC(m,l,n.k(0,"data"))
switch(s.b){case B.cS:n=A.eM(t.av.a(s.c),t.N,t.z)
r=A.rS(new A.kc(t.D.a(n.k(0,"bytes")),A.m(n.k(0,"maxDimension")),A.c0(n.k(0,"fileName")),A.pJ(n.k(0,"calcBlurhash"))))
n=A.iP(s.a)
m=r
A.pW(n,m==null?null:m.io())
break
case B.cT:n=J.r5(t.gs.a(s.c),t.p)
n=A.u(n,n.$ti.m("f.E"))
q=A.rR(new Uint8Array(A.o(n)))
n=A.iP(s.a)
q=q
A.pW(n,q==null?null:q.io())
break
default:throw A.e(new A.bC())}}catch(k){p=A.aR(k)
o=A.c6(k)
A.vM(p,o,A.iP(J.d(j,"label")))}},
$S:46}
A.kd.prototype={
ng(a,b){var s,r=A.rT(a)
this.a.k(0,r)
s=B.lx.k(0,r)
if(s!=null)return s
return null}};(function aliases(){var s=J.ce.prototype
s.iO=s.E
s=A.J.prototype
s.eT=s.ar
s=A.cO.prototype
s.eS=s.ae})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_1,q=hunkHelpers._static_0,p=hunkHelpers.installInstanceTearOff,o=hunkHelpers._instance_0u,n=hunkHelpers._instance_1u,m=hunkHelpers._instance_2u,l=hunkHelpers.installStaticTearOff
s(J,"vr","rI",47)
r(A,"wd","ur",11)
r(A,"we","us",11)
r(A,"wf","ut",11)
q(A,"q_","w1",3)
r(A,"wh","vG",49)
p(A.a9.prototype,"gbP",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.bk.prototype,"gbP",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.bL.prototype,"gbP",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.b5.prototype,"gbP",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.bx.prototype,"gbP",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.by.prototype,"gbP",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.bK.prototype,"gbP",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.bJ.prototype,"gbP",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.bz.prototype,"gbP",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.cL.prototype,"gbP",1,0,null,["$1","$0"],["aj","h"],4,0,0)
o(A.hg.prototype,"gkE","kF",1)
n(A.hJ.prototype,"gjV","jW",27)
var k
p(k=A.hL.prototype,"gjX",0,3,null,["$3"],["jY"],6,0,0)
p(k,"gk_",0,3,null,["$3"],["k0"],6,0,0)
p(k,"gk5",0,3,null,["$3"],["k6"],6,0,0)
p(k,"gjP",0,3,null,["$3"],["jQ"],6,0,0)
p(k,"gjR",0,3,null,["$3"],["jS"],6,0,0)
r(A,"x9","tJ",0)
r(A,"x2","tB",0)
r(A,"x0","tz",0)
r(A,"x7","tH",0)
r(A,"x8","tI",0)
r(A,"x6","tG",0)
r(A,"x5","tF",0)
r(A,"x4","tE",0)
r(A,"xb","tL",0)
r(A,"xa","tK",0)
r(A,"x3","tC",0)
r(A,"x1","tA",0)
r(A,"xm","tW",0)
r(A,"xk","tU",0)
r(A,"xc","tM",0)
r(A,"xe","tO",0)
r(A,"xd","tN",0)
r(A,"xf","tP",0)
r(A,"xn","tX",0)
r(A,"xl","tV",0)
r(A,"xg","tQ",0)
r(A,"xh","tR",0)
r(A,"xi","tS",0)
r(A,"xj","tT",0)
m(A.fn.prototype,"glw","lx",13)
m(A.hE.prototype,"gn_","n0",13)
l(A,"oa",3,null,["$3"],["u0"],2,0)
l(A,"xo",3,null,["$3"],["u1"],2,0)
l(A,"xt",3,null,["$3"],["u6"],2,0)
l(A,"xu",3,null,["$3"],["u7"],2,0)
l(A,"xv",3,null,["$3"],["u8"],2,0)
l(A,"xw",3,null,["$3"],["u9"],2,0)
l(A,"xx",3,null,["$3"],["ua"],2,0)
l(A,"xy",3,null,["$3"],["ub"],2,0)
l(A,"xz",3,null,["$3"],["uc"],2,0)
l(A,"xA",3,null,["$3"],["ud"],2,0)
l(A,"xp",3,null,["$3"],["u2"],2,0)
l(A,"xq",3,null,["$3"],["u3"],2,0)
l(A,"xr",3,null,["$3"],["u4"],2,0)
l(A,"xs",3,null,["$3"],["u5"],2,0)
l(A,"wM",2,null,["$1$2","$2"],["qj",function(a,b){return A.qj(a,b,t.q)}],38,0)
l(A,"xC",6,null,["$6"],["uo"],9,0)
l(A,"xD",6,null,["$6"],["up"],9,0)
l(A,"xB",6,null,["$6"],["un"],9,0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.M,null)
q(A.M,[A.ne,J.hv,A.ff,J.eh,A.iz,A.Z,A.J,A.kL,A.f,A.cU,A.eO,A.fx,A.em,A.fy,A.aC,A.bV,A.ck,A.dn,A.dg,A.ci,A.aA,A.l_,A.kg,A.en,A.fL,A.ar,A.k5,A.Y,A.aq,A.eL,A.lM,A.iN,A.bq,A.iE,A.iM,A.m6,A.ix,A.b2,A.iA,A.df,A.ak,A.iy,A.iK,A.lG,A.fC,A.iH,A.fE,A.h7,A.dm,A.iO,A.cD,A.lN,A.hS,A.fg,A.lO,A.bw,A.cf,A.as,A.iL,A.fh,A.hb,A.kf,A.jD,A.ht,A.lF,A.jk,A.bc,A.m_,A.m5,A.jP,A.lE,A.cO,A.eZ,A.j7,A.j8,A.bF,A.X,A.aN,A.iD,A.ha,A.aD,A.a9,A.bQ,A.je,A.b3,A.jj,A.jm,A.N,A.hc,A.bG,A.hd,A.he,A.hf,A.eo,A.fJ,A.eu,A.ev,A.c8,A.ho,A.hp,A.h4,A.c9,A.jZ,A.k_,A.jT,A.cd,A.hJ,A.e0,A.iI,A.hK,A.k0,A.hL,A.lZ,A.kn,A.fa,A.hZ,A.iG,A.bB,A.dP,A.kv,A.d8,A.i3,A.i4,A.i7,A.ib,A.dS,A.dQ,A.dR,A.fd,A.aa,A.fj,A.kT,A.ii,A.kY,A.ij,A.me,A.ik,A.ka,A.l2,A.fm,A.l4,A.lb,A.ln,A.lp,A.fl,A.lo,A.l5,A.bW,A.fr,A.iw,A.fs,A.ft,A.fn,A.ld,A.le,A.lj,A.ll,A.m1,A.lh,A.is,A.it,A.lg,A.fo,A.lk,A.m2,A.iF,A.fp,A.lf,A.c_,A.iv,A.lq,A.bY,A.fu,A.hj,A.hk,A.ex,A.ew,A.ey,A.hl,A.bZ,A.bI,A.b7,A.hV,A.m3,A.j4,A.hr,A.ac,A.ic,A.hT,A.b9,A.k8,A.eN,A.hP,A.kc,A.lC,A.kd])
q(J.hv,[J.hI,J.eI,J.eK,J.dF,J.dG,J.dE,J.cQ])
q(J.eK,[J.ce,J.q,A.cV,A.eU])
q(J.ce,[J.hW,J.db,J.bO])
r(J.hG,A.ff)
r(J.jS,J.q)
q(J.dE,[J.dD,J.eJ])
q(A.Z,[A.dH,A.bC,A.hM,A.ip,A.id,A.iC,A.fY,A.bg,A.fk,A.io,A.dT,A.h5])
r(A.dV,A.J)
r(A.ai,A.dV)
q(A.f,[A.B,A.bP,A.fw,A.de,A.fD,A.cr,A.cs,A.ct,A.cu,A.cv,A.cw,A.cy,A.cz,A.cA,A.cB,A.cC,A.bh,A.ek,A.a4,A.ao,A.cX,A.cY,A.cZ,A.d_,A.d0,A.d1,A.d2,A.d3,A.d4,A.d5,A.d6,A.d7,A.F])
q(A.B,[A.aO,A.cF,A.cT,A.k6,A.cS,A.fB])
q(A.aO,[A.fi,A.bm])
r(A.cE,A.bP)
r(A.e1,A.ck)
r(A.cl,A.e1)
q(A.dn,[A.dp,A.aV])
q(A.ci,[A.el,A.fK])
r(A.et,A.el)
q(A.aA,[A.hu,A.h2,A.h3,A.ih,A.mG,A.mI,A.lJ,A.lI,A.mg,A.lX,A.mK,A.mO,A.mP,A.my,A.mB,A.mC,A.j9,A.js,A.ko,A.mu,A.mp,A.mq,A.ly,A.lz,A.lA,A.lB,A.mN,A.jO,A.jN,A.mv,A.mF,A.mS,A.k9,A.mR])
r(A.dB,A.hu)
r(A.eY,A.bC)
q(A.ih,[A.ie,A.dl])
q(A.ar,[A.bl,A.fA])
r(A.cR,A.bl)
q(A.h3,[A.mH,A.mh,A.mr,A.lY,A.k7,A.kb,A.jJ,A.jK,A.jL,A.kI,A.kJ,A.ms,A.mL])
q(A.eU,[A.hQ,A.al])
q(A.al,[A.fF,A.fH])
r(A.fG,A.fF)
r(A.cg,A.fG)
r(A.fI,A.fH)
r(A.aX,A.fI)
q(A.cg,[A.eP,A.eQ])
q(A.aX,[A.eR,A.eS,A.eT,A.eV,A.eW,A.eX,A.cW])
r(A.e3,A.iC)
q(A.h2,[A.lK,A.lL,A.m7,A.lP,A.lT,A.lS,A.lR,A.lQ,A.lW,A.lV,A.lU,A.lH,A.mn,A.mc,A.mb,A.jc,A.ja,A.jb,A.jr,A.jp,A.jq,A.jt,A.jA,A.jy,A.jz,A.jC,A.jH,A.jG,A.jF,A.jX,A.km,A.kk,A.kl,A.kp,A.kt,A.ku,A.ks,A.kr,A.ky,A.kz,A.kx,A.kG,A.kE,A.kF,A.kQ,A.kR,A.kP,A.kZ,A.kV,A.kW,A.li,A.mm,A.lv,A.lt,A.lu,A.ls])
r(A.fz,A.iA)
r(A.e_,A.fA)
r(A.dh,A.fK)
q(A.h7,[A.m9,A.m8,A.ir])
r(A.h9,A.dm)
q(A.h9,[A.hN,A.iq])
r(A.k3,A.m9)
r(A.k2,A.m8)
q(A.bg,[A.bS,A.hs])
q(A.lN,[A.eD,A.e2,A.dY,A.ei,A.jh,A.av,A.es,A.h_,A.an,A.aM,A.dq,A.am,A.cH,A.cG,A.bj,A.dt,A.bA,A.jU,A.dM,A.f9,A.ch,A.hY,A.bR,A.bo,A.fe,A.aE,A.da,A.af,A.bb,A.dc,A.dX,A.hm,A.hi,A.eH,A.jv,A.kK,A.hO,A.fv])
r(A.mf,A.lF)
r(A.eg,A.bw)
r(A.j5,A.eg)
q(A.cO,[A.cN,A.dA])
q(A.eZ,[A.iB,A.hU])
q(A.bh,[A.ej,A.cx])
r(A.h6,A.ek)
r(A.b4,A.aN)
q(A.a9,[A.bk,A.cK,A.bL,A.b5,A.bx,A.by,A.bK,A.bJ,A.bz,A.cb,A.ca,A.cc,A.cL])
q(A.jj,[A.h0,A.jo,A.hg,A.jx,A.jE,A.jW,A.kj,A.kq,A.kw,A.kD,A.kO,A.kU,A.lr])
r(A.jl,A.h0)
q(A.jm,[A.jd,A.lD,A.ju,A.jB,A.jY,A.hX,A.kH,A.kS,A.kX,A.lw])
q(A.lD,[A.ji,A.jI])
r(A.hw,A.bG)
q(A.hw,[A.eE,A.hy,A.hz,A.hA,A.eF])
r(A.hx,A.eo)
q(A.N,[A.hh,A.i_])
r(A.hB,A.ev)
r(A.hn,A.b3)
q(A.c9,[A.cJ,A.ds])
r(A.hC,A.fa)
r(A.hD,A.hZ)
q(A.bB,[A.i1,A.i2,A.i5,A.i6,A.i9,A.ia])
q(A.dP,[A.fc,A.i8])
q(A.ib,[A.b8,A.T])
r(A.hE,A.fn)
r(A.hF,A.fu)
r(A.eG,A.bZ)
q(A.ao,[A.du,A.dv,A.ez,A.eA,A.eB,A.eC,A.dw,A.cM,A.dx,A.dy,A.dz,A.bM])
q(A.b7,[A.f_,A.f0,A.f1,A.f2,A.f3,A.f4,A.f5,A.dL,A.aY])
r(A.iJ,A.dA)
r(A.hR,A.ic)
s(A.dV,A.bV)
s(A.fF,A.J)
s(A.fG,A.aC)
s(A.fH,A.J)
s(A.fI,A.aC)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{h:"int",D:"double",l:"num",a2:"String",aI:"bool",as:"Null",r:"List",M:"Object",b6:"Map",a5:"JSObject"},mangledNames:{},types:["~(ac)","a4?()","h(h,bD,h)","~()","h([h])","N?()","~(cd,cP,h)","l(x)","~(@)","~(h,h,h,h,h,aZ)","aI(a4)","~(~())","h()","~(h,aI)","M?(M?)","~(a2,aD)","~(h,h,h)","h(h)","a4()","er()","as(@)","@()","as()","bD(h)","as(~())","c8?()","~(l,l,l,l)","~(h)","@(@,a2)","~(aZ)","b8(h,h)","T(h,h)","b3?()","aI(h)","@(@)","@(a2)","h(h,h)","bZ?()","0^(0^,0^)<l>","as(@,ba)","D(h)","l(l,l,l,l)","l(l,l,l,l,l)","~(h,a9)","a4(a4,a4)","ba?(ba?)","as(a5)","h(@,@)","as(M,ba)","D(bF)","~(@,@)","~(M?,M?)","ac()","~(h,@)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.cl&&a.b(c.a)&&b.b(c.b)}}
A.uM(v.typeUniverse,JSON.parse('{"bO":"ce","hW":"ce","db":"ce","xP":"cV","hI":{"aI":[],"U":[]},"eI":{"U":[]},"eK":{"a5":[]},"ce":{"a5":[]},"q":{"r":["1"],"B":["1"],"a5":[],"f":["1"],"ap":["1"]},"hG":{"ff":[]},"jS":{"q":["1"],"r":["1"],"B":["1"],"a5":[],"f":["1"],"ap":["1"]},"eh":{"A":["1"]},"dE":{"D":[],"l":[],"bi":["l"]},"dD":{"D":[],"h":[],"l":[],"bi":["l"],"U":[]},"eJ":{"D":[],"l":[],"bi":["l"],"U":[]},"cQ":{"a2":[],"bi":["a2"],"p7":[],"ap":["@"],"U":[]},"dH":{"Z":[]},"ai":{"J":["h"],"bV":["h"],"r":["h"],"B":["h"],"f":["h"],"J.E":"h","bV.E":"h"},"B":{"f":["1"]},"aO":{"B":["1"],"f":["1"]},"fi":{"aO":["1"],"B":["1"],"f":["1"],"f.E":"1","aO.E":"1"},"cU":{"A":["1"]},"bP":{"f":["2"],"f.E":"2"},"cE":{"bP":["1","2"],"B":["2"],"f":["2"],"f.E":"2"},"eO":{"A":["2"]},"bm":{"aO":["2"],"B":["2"],"f":["2"],"f.E":"2","aO.E":"2"},"fw":{"f":["1"],"f.E":"1"},"fx":{"A":["1"]},"cF":{"B":["1"],"f":["1"],"f.E":"1"},"em":{"A":["1"]},"de":{"f":["1"],"f.E":"1"},"fy":{"A":["1"]},"dV":{"J":["1"],"bV":["1"],"r":["1"],"B":["1"],"f":["1"]},"cl":{"e1":[],"ck":[]},"dn":{"b6":["1","2"]},"dp":{"dn":["1","2"],"b6":["1","2"]},"fD":{"f":["1"],"f.E":"1"},"dg":{"A":["1"]},"aV":{"dn":["1","2"],"b6":["1","2"]},"el":{"ci":["1"],"B":["1"],"f":["1"]},"et":{"el":["1"],"ci":["1"],"B":["1"],"f":["1"]},"hu":{"aA":[],"bH":[]},"dB":{"aA":[],"bH":[]},"eY":{"bC":[],"Z":[]},"hM":{"Z":[]},"ip":{"Z":[]},"fL":{"ba":[]},"aA":{"bH":[]},"h2":{"aA":[],"bH":[]},"h3":{"aA":[],"bH":[]},"ih":{"aA":[],"bH":[]},"ie":{"aA":[],"bH":[]},"dl":{"aA":[],"bH":[]},"id":{"Z":[]},"bl":{"ar":["1","2"],"k4":["1","2"],"b6":["1","2"],"ar.K":"1","ar.V":"2"},"cT":{"B":["1"],"f":["1"],"f.E":"1"},"Y":{"A":["1"]},"k6":{"B":["1"],"f":["1"],"f.E":"1"},"aq":{"A":["1"]},"cS":{"B":["cf<1,2>"],"f":["cf<1,2>"],"f.E":"cf<1,2>"},"eL":{"A":["cf<1,2>"]},"cR":{"bl":["1","2"],"ar":["1","2"],"k4":["1","2"],"b6":["1","2"],"ar.K":"1","ar.V":"2"},"e1":{"ck":[]},"cV":{"a5":[],"h1":[],"U":[]},"eU":{"a5":[],"a6":[]},"iN":{"h1":[]},"hQ":{"jf":[],"a5":[],"a6":[],"U":[]},"al":{"aW":["1"],"a5":[],"a6":[],"ap":["1"]},"cg":{"J":["D"],"al":["D"],"r":["D"],"aW":["D"],"B":["D"],"a5":[],"a6":[],"ap":["D"],"f":["D"],"aC":["D"]},"aX":{"J":["h"],"al":["h"],"r":["h"],"aW":["h"],"B":["h"],"a5":[],"a6":[],"ap":["h"],"f":["h"],"aC":["h"]},"eP":{"cg":[],"jw":[],"J":["D"],"al":["D"],"r":["D"],"aW":["D"],"B":["D"],"a5":[],"a6":[],"ap":["D"],"f":["D"],"aC":["D"],"U":[],"J.E":"D"},"eQ":{"cg":[],"er":[],"J":["D"],"al":["D"],"r":["D"],"aW":["D"],"B":["D"],"a5":[],"a6":[],"ap":["D"],"f":["D"],"aC":["D"],"U":[],"J.E":"D"},"eR":{"aX":[],"cP":[],"J":["h"],"al":["h"],"r":["h"],"aW":["h"],"B":["h"],"a5":[],"a6":[],"ap":["h"],"f":["h"],"aC":["h"],"U":[],"J.E":"h"},"eS":{"aX":[],"jQ":[],"J":["h"],"al":["h"],"r":["h"],"aW":["h"],"B":["h"],"a5":[],"a6":[],"ap":["h"],"f":["h"],"aC":["h"],"U":[],"J.E":"h"},"eT":{"aX":[],"jR":[],"J":["h"],"al":["h"],"r":["h"],"aW":["h"],"B":["h"],"a5":[],"a6":[],"ap":["h"],"f":["h"],"aC":["h"],"U":[],"J.E":"h"},"eV":{"aX":[],"il":[],"J":["h"],"al":["h"],"r":["h"],"aW":["h"],"B":["h"],"a5":[],"a6":[],"ap":["h"],"f":["h"],"aC":["h"],"U":[],"J.E":"h"},"eW":{"aX":[],"bD":[],"J":["h"],"al":["h"],"r":["h"],"aW":["h"],"B":["h"],"a5":[],"a6":[],"ap":["h"],"f":["h"],"aC":["h"],"U":[],"J.E":"h"},"eX":{"aX":[],"l1":[],"J":["h"],"al":["h"],"r":["h"],"aW":["h"],"B":["h"],"a5":[],"a6":[],"ap":["h"],"f":["h"],"aC":["h"],"U":[],"J.E":"h"},"cW":{"aX":[],"aZ":[],"J":["h"],"al":["h"],"r":["h"],"aW":["h"],"B":["h"],"a5":[],"a6":[],"ap":["h"],"f":["h"],"aC":["h"],"U":[],"J.E":"h"},"iC":{"Z":[]},"e3":{"bC":[],"Z":[]},"b2":{"Z":[]},"fz":{"iA":["1"]},"ak":{"cI":["1"]},"fA":{"ar":["1","2"],"b6":["1","2"]},"e_":{"fA":["1","2"],"ar":["1","2"],"b6":["1","2"],"ar.K":"1","ar.V":"2"},"fB":{"B":["1"],"f":["1"],"f.E":"1"},"fC":{"A":["1"]},"dh":{"ci":["1"],"B":["1"],"f":["1"]},"fE":{"A":["1"]},"J":{"r":["1"],"B":["1"],"f":["1"]},"ar":{"b6":["1","2"]},"ci":{"B":["1"],"f":["1"]},"fK":{"ci":["1"],"B":["1"],"f":["1"]},"h9":{"dm":["a2","r<h>"]},"hN":{"dm":["a2","r<h>"]},"iq":{"dm":["a2","r<h>"]},"cD":{"bi":["cD"]},"D":{"l":[],"bi":["l"]},"h":{"l":[],"bi":["l"]},"r":{"B":["1"],"f":["1"]},"l":{"bi":["l"]},"a2":{"bi":["a2"],"p7":[]},"fY":{"Z":[]},"bC":{"Z":[]},"bg":{"Z":[]},"bS":{"Z":[]},"hs":{"bS":[],"Z":[]},"fk":{"Z":[]},"io":{"Z":[]},"dT":{"Z":[]},"h5":{"Z":[]},"hS":{"Z":[]},"fg":{"Z":[]},"iL":{"ba":[]},"ht":{"ra":[]},"cN":{"cO":[]},"iB":{"eZ":[]},"dA":{"cO":[]},"hU":{"eZ":[]},"X":{"A":["l"]},"cr":{"x":[],"f":["l"],"f.E":"l"},"cs":{"x":[],"f":["l"],"f.E":"l"},"ct":{"x":[],"f":["l"],"f.E":"l"},"cu":{"x":[],"f":["l"],"f.E":"l"},"cv":{"x":[],"f":["l"],"f.E":"l"},"cw":{"x":[],"f":["l"],"f.E":"l"},"cy":{"x":[],"f":["l"],"f.E":"l"},"cz":{"x":[],"f":["l"],"f.E":"l"},"cA":{"x":[],"f":["l"],"f.E":"l"},"cB":{"x":[],"f":["l"],"f.E":"l"},"cC":{"x":[],"f":["l"],"f.E":"l"},"bh":{"x":[],"f":["l"],"f.E":"l"},"ej":{"x":[],"f":["l"],"f.E":"l"},"cx":{"x":[],"f":["l"],"f.E":"l"},"ek":{"x":[],"f":["l"],"f.E":"l"},"h6":{"x":[],"f":["l"],"f.E":"l"},"b4":{"aN":[]},"bk":{"a9":[]},"cK":{"a9":[]},"bL":{"a9":[]},"b5":{"a9":[]},"bx":{"a9":[]},"by":{"a9":[]},"bK":{"a9":[]},"bJ":{"a9":[]},"bz":{"a9":[]},"cb":{"a9":[]},"ca":{"a9":[]},"cc":{"a9":[]},"cL":{"a9":[]},"b3":{"N":[]},"eE":{"bG":[]},"hw":{"bG":[]},"hf":{"N":[]},"hx":{"eo":[]},"hy":{"bG":[]},"hz":{"bG":[]},"hA":{"bG":[]},"eF":{"bG":[]},"hh":{"N":[]},"hB":{"ev":[]},"c8":{"N":[]},"ho":{"N":[]},"hn":{"b3":[],"N":[]},"cJ":{"c9":[]},"ds":{"c9":[]},"hC":{"fa":[]},"hZ":{"N":[]},"hD":{"N":[]},"i_":{"N":[]},"i1":{"bB":[]},"i2":{"bB":[]},"i5":{"bB":[]},"i6":{"bB":[]},"i9":{"bB":[]},"ia":{"bB":[]},"fc":{"dP":[]},"i8":{"dP":[]},"i3":{"N":[]},"dQ":{"N":[]},"dR":{"N":[]},"fd":{"N":[]},"fj":{"N":[]},"ik":{"N":[]},"hF":{"fu":[]},"bZ":{"N":[]},"eG":{"bZ":[],"N":[]},"a4":{"f":["t"],"f.E":"t"},"ao":{"f":["t"]},"du":{"ao":[],"f":["t"],"f.E":"t"},"dv":{"ao":[],"f":["t"],"f.E":"t"},"ez":{"ao":[],"f":["t"],"f.E":"t"},"eA":{"ao":[],"f":["t"],"f.E":"t"},"eB":{"ao":[],"f":["t"],"f.E":"t"},"eC":{"ao":[],"f":["t"],"f.E":"t"},"dw":{"ao":[],"f":["t"],"f.E":"t"},"cM":{"ao":[],"f":["t"],"f.E":"t"},"dx":{"ao":[],"f":["t"],"f.E":"t"},"dy":{"ao":[],"f":["t"],"f.E":"t"},"dz":{"ao":[],"f":["t"],"f.E":"t"},"bM":{"ao":[],"f":["t"],"f.E":"t"},"f_":{"b7":[]},"f0":{"b7":[]},"f1":{"b7":[]},"f2":{"b7":[]},"f3":{"b7":[]},"f4":{"b7":[]},"f5":{"b7":[]},"dL":{"b7":[]},"aY":{"b7":[]},"cX":{"t":[],"x":[],"f":["l"],"A":["t"],"f.E":"l"},"cY":{"t":[],"x":[],"f":["l"],"A":["t"],"f.E":"l"},"cZ":{"t":[],"x":[],"f":["l"],"A":["t"],"f.E":"l"},"d_":{"t":[],"x":[],"f":["l"],"A":["t"],"f.E":"l"},"d0":{"t":[],"x":[],"f":["l"],"A":["t"],"f.E":"l"},"d1":{"t":[],"x":[],"f":["l"],"A":["t"],"f.E":"l"},"hV":{"A":["t"]},"d2":{"t":[],"x":[],"f":["l"],"A":["t"],"f.E":"l"},"d3":{"t":[],"x":[],"f":["l"],"A":["t"],"f.E":"l"},"d4":{"t":[],"x":[],"f":["l"],"A":["t"],"f.E":"l"},"d5":{"t":[],"x":[],"f":["l"],"A":["t"],"f.E":"l"},"d6":{"t":[],"x":[],"f":["l"],"A":["t"],"f.E":"l"},"d7":{"t":[],"x":[],"f":["l"],"A":["t"],"f.E":"l"},"F":{"t":[],"x":[],"f":["l"],"A":["t"],"f.E":"l"},"iJ":{"cO":[]},"hR":{"ic":[]},"jf":{"a6":[]},"jR":{"r":["h"],"B":["h"],"a6":[],"f":["h"]},"aZ":{"r":["h"],"B":["h"],"a6":[],"f":["h"]},"l1":{"r":["h"],"B":["h"],"a6":[],"f":["h"]},"cP":{"r":["h"],"B":["h"],"a6":[],"f":["h"]},"il":{"r":["h"],"B":["h"],"a6":[],"f":["h"]},"jQ":{"r":["h"],"B":["h"],"a6":[],"f":["h"]},"bD":{"r":["h"],"B":["h"],"a6":[],"f":["h"]},"jw":{"r":["D"],"B":["D"],"a6":[],"f":["D"]},"er":{"r":["D"],"B":["D"],"a6":[],"f":["D"]},"x":{"f":["l"]},"t":{"x":[],"A":["t"],"f":["l"]}}'))
A.uL(v.typeUniverse,JSON.parse('{"B":1,"dV":1,"al":1,"fK":1,"h7":2,"ib":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",b:"PVRTC requires a power-of-two sized image.",g:"[native implementations worker] Error responding: "}
var t=(function rtii(){var s=A.W
return{u:s("b2"),lo:s("h1"),fW:s("jf"),aO:s("ei"),G:s("x"),O:s("bF"),bP:s("bi<@>"),cq:s("dp<a2,h>"),cs:s("cD"),gt:s("B<@>"),C:s("Z"),iW:s("hc"),oD:s("cH"),ho:s("he"),pk:s("jw"),kI:s("er"),Z:s("bH"),co:s("ew"),a6:s("hj"),lq:s("hk"),lJ:s("ex"),aw:s("hp"),P:s("aD"),r:s("a9"),I:s("a4"),A:s("ao"),Q:s("cM"),nu:s("bM"),m6:s("cP"),bW:s("jQ"),jx:s("jR"),id:s("f<D>"),e7:s("f<@>"),fm:s("f<h>"),an:s("q<h4>"),a_:s("q<hd>"),lv:s("q<eo>"),lM:s("q<ev>"),nK:s("q<ew>"),g:s("q<a4>"),ns:s("q<cd>"),hc:s("q<r<r<r<h>>>>"),o:s("q<r<r<h>>>"),hg:s("q<r<aZ>>"),B:s("q<r<D>>"),S:s("q<r<h>>"),U:s("q<r<l>>"),hf:s("q<M>"),bF:s("q<t>"),fi:s("q<fa>"),mS:s("q<d8>"),na:s("q<bB>"),k9:s("q<i7>"),lf:s("q<b9>"),s:s("q<a2>"),fZ:s("q<ij>"),gF:s("q<bD>"),h:s("q<aZ>"),by:s("q<bW>"),l3:s("q<fo>"),cy:s("q<fp>"),ip:s("q<iv>"),iu:s("q<bY>"),J:s("q<fu>"),cF:s("q<c_>"),n0:s("q<iD>"),bm:s("q<iF>"),kv:s("q<e0>"),n:s("q<D>"),dG:s("q<@>"),t:s("q<h>"),gU:s("q<hK?>"),mD:s("q<bD?>"),a:s("q<l>"),R:s("q<~(ac)>"),iy:s("ap<@>"),v:s("eI"),m:s("a5"),dY:s("bO"),dX:s("aW<@>"),fg:s("cd"),n1:s("k4<@,@>"),ev:s("r<x>"),fh:s("r<bF>"),aL:s("r<a4>"),mL:s("r<r<bW>>"),eP:s("r<r<h>>"),cf:s("r<d8>"),ee:s("r<b9>"),ac:s("r<fl>"),jz:s("r<bW>"),p8:s("r<fo>"),jt:s("r<fr>"),as:s("r<fs>"),f4:s("r<ft>"),bd:s("r<D>"),gs:s("r<@>"),L:s("r<h>"),hQ:s("r<c9?>"),bi:s("r<aZ?>"),a3:s("r<fJ?>"),dW:s("r<h?>"),je:s("b6<a2,a2>"),av:s("b6<@,@>"),dQ:s("cg"),aj:s("aX"),dO:s("al<@>"),hD:s("cW"),b:s("as"),K:s("M"),dS:s("d8"),ok:s("i4"),dM:s("fc"),mi:s("dP"),fF:s("dQ"),nv:s("dS<b8>"),n5:s("dS<T>"),j:s("b8"),V:s("T"),b0:s("bS"),i:s("b9"),lZ:s("xQ"),aK:s("+()"),l:s("ba"),N:s("a2"),e8:s("ii"),aJ:s("U"),do:s("bC"),hM:s("il"),W:s("bD"),nn:s("l1"),D:s("aZ"),cx:s("db"),e5:s("fl"),nC:s("bW"),d:s("fp"),f_:s("fr"),h2:s("fs"),ij:s("ft"),fT:s("fw<h>"),c:s("ak<@>"),mp:s("e_<M?,M?>"),nA:s("fJ"),y:s("aI"),nU:s("aI(M)"),gw:s("aI(h)"),Y:s("D"),z:s("@"),mY:s("@()"),e:s("@(M)"),f:s("@(M,ba)"),p:s("h"),bL:s("b3?"),_:s("N?"),kJ:s("b4?"),gK:s("cI<as>?"),bT:s("c8?"),er:s("c9?"),H:s("a4?"),jH:s("cP?"),mU:s("a5?"),T:s("r<h>?"),iM:s("r<c9?>?"),ja:s("r<aZ?>?"),gy:s("r<h?>?"),lG:s("b6<a2,a2>?"),X:s("M?"),jv:s("a2?"),k:s("aZ?"),nX:s("fm?"),nk:s("iw?"),f7:s("bZ?"),F:s("df<@,@>?"),nF:s("iH?"),fU:s("aI?"),jX:s("D?"),w:s("h?"),jh:s("l?"),bZ:s("~(h)?"),ec:s("~(h,aI)?"),q:s("l"),x:s("~"),M:s("~()"),E:s("~(cd,cP,h)"),kX:s("~(h,aI)"),lD:s("~(h,@)"),jO:s("~(l,l,l,l)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.dM=J.hv.prototype
B.c=J.q.prototype
B.a=J.dD.prototype
B.b=J.dE.prototype
B.n=J.cQ.prototype
B.dP=J.bO.prototype
B.dQ=J.eK.prototype
B.a2=A.eP.prototype
B.q=A.eQ.prototype
B.a9=A.eR.prototype
B.u=A.eS.prototype
B.aC=A.eT.prototype
B.F=A.eV.prototype
B.p=A.eW.prototype
B.d=A.cW.prototype
B.ct=J.hW.prototype
B.b6=J.db.prototype
B.ac=new A.h_(0,"direct")
B.aI=new A.h_(1,"alpha")
B.aJ=new A.am(0,"none")
B.aK=new A.am(1,"rle8")
B.aL=new A.am(2,"rle4")
B.ad=new A.am(3,"bitfields")
B.aM=new A.am(6,"alphaBitfields")
B.T=new A.ei(0,"littleEndian")
B.a5=new A.ei(1,"bigEndian")
B.d4=new A.dB(A.wM(),A.W("dB<D>"))
B.d5=new A.em(A.W("em<0&>"))
B.b8=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.d6=function() {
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
B.db=function(getTagFallback) {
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
B.d7=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.da=function(hooks) {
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
B.d9=function(hooks) {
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
B.d8=function(hooks) {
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

B.ba=new A.hN()
B.bb=new A.k3()
B.dc=new A.hS()
B.G=new A.kL()
B.dd=new A.iq()
B.bc=new A.lE()
B.a6=new A.lG()
B.ae=new A.iG()
B.de=new A.iI()
B.af=new A.iL()
B.bd=new A.jh(4,"luminance")
B.df=new A.h6(4294967295)
B.be=new A.aM(0,"none")
B.aN=new A.aM(1,"floydSteinberg")
B.dm=new A.aM(8,"bayer4x4")
B.dp=new A.dq(0,"raster")
B.dq=new A.dq(1,"serpentine")
B.dr=new A.dq(2,"zigzag")
B.ds=new A.dq(3,"hilbert")
B.dt=new A.cG(0,"red")
B.du=new A.cG(1,"green")
B.dv=new A.cG(2,"blue")
B.dw=new A.cG(3,"alpha")
B.dx=new A.cG(4,"other")
B.bf=new A.cH(1,"half")
B.bg=new A.cH(2,"float")
B.bh=new A.bj(0,"none")
B.dG=new A.jv(2,"both")
B.dH=new A.bw("Invalid Huffman code length",null,null)
B.dI=new A.bw("Incomplete Huffman table",null,null)
B.dJ=new A.bw("Oversubscribed Huffman table",null,null)
B.P=new A.es(0,"uint")
B.ag=new A.es(1,"int")
B.ah=new A.es(2,"float")
B.A=new A.av(0,"uint1")
B.w=new A.av(1,"uint2")
B.I=new A.av(10,"float32")
B.Q=new A.av(11,"float64")
B.B=new A.av(2,"uint4")
B.e=new A.av(3,"uint8")
B.m=new A.av(4,"uint16")
B.R=new A.av(5,"uint32")
B.U=new A.av(6,"int8")
B.V=new A.av(7,"int16")
B.W=new A.av(8,"int32")
B.H=new A.av(9,"float16")
B.bi=new A.hi(1,"page")
B.j=new A.hi(2,"sequence")
B.S=new A.hm(0,"none")
B.aO=new A.hm(1,"deflate")
B.bj=new A.dt(2,"cur")
B.f=new A.an(0,"none")
B.bk=new A.an(1,"byte")
B.bl=new A.an(10,"sRational")
B.bm=new A.an(11,"single")
B.bn=new A.an(12,"double")
B.bo=new A.an(13,"ifd")
B.l=new A.an(2,"ascii")
B.k=new A.an(3,"short")
B.o=new A.an(4,"long")
B.v=new A.an(5,"rational")
B.bp=new A.an(6,"sByte")
B.J=new A.an(7,"undefined")
B.bq=new A.an(8,"sShort")
B.br=new A.an(9,"sLong")
B.ai=new A.eD(0,"gzip")
B.X=new A.eD(1,"zlib")
B.bs=new A.eD(2,"raw")
B.C=new A.eH(0,"nearest")
B.dN=new A.eH(1,"linear")
B.dO=new A.eH(3,"average")
B.my=new A.jU(0,"yuv444")
B.aP=new A.bA(0,"grayscale")
B.aQ=new A.bA(1,"grayscaleAlpha")
B.aj=new A.bA(2,"rgb")
B.ak=new A.bA(3,"yCbCr")
B.bt=new A.bA(4,"rgba")
B.aR=new A.bA(5,"cmyk")
B.dR=new A.bA(6,"adobeCmyk")
B.bu=new A.bA(7,"adobeYcck")
B.dS=new A.k2(!1)
B.dT=new A.hO(1,"error")
B.dU=new A.hO(3,"info")
B.K=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15],t.t)
B.dW=s([0,0,0,0],t.t)
B.al=s([0,2,8],t.t)
B.dX=s([0,4,2,1],t.t)
B.dY=s([0,8,10],t.t)
B.dK=new A.dt(0,"invalid")
B.dL=new A.dt(1,"ico")
B.e_=s([B.dK,B.dL,B.bj],A.W("q<dt>"))
B.e9=s([16711680,65280,255,4278190080],t.t)
B.ee=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],t.t)
B.bw=s([252,243,207,63],t.t)
B.lB=new A.dM(0,"none")
B.cw=new A.dM(1,"background")
B.cx=new A.dM(2,"previous")
B.bx=s([B.lB,B.cw,B.cx],A.W("q<dM>"))
B.am=s([292,260,226,226],t.t)
B.by=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.ek=s([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],t.t)
B.bA=s([2,3,7],t.t)
B.an=s([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],t.t)
B.en=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],t.t)
B.eq=s([3840,240,15,61440],t.t)
B.ew=s([3,3,11],t.t)
B.eK=s([4,5,6],t.t)
B.bC=s([0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7],t.t)
B.aZ=s([128,128,128,128,128,128,128,128,128,128,128],t.t)
B.bF=s([B.aZ,B.aZ,B.aZ],t.S)
B.fl=s([253,136,254,255,228,219,128,128,128,128,128],t.t)
B.hu=s([189,129,242,255,227,213,255,219,128,128,128],t.t)
B.hz=s([106,126,227,252,214,209,255,255,128,128,128],t.t)
B.je=s([B.fl,B.hu,B.hz],t.S)
B.jm=s([1,98,248,255,236,226,255,255,128,128,128],t.t)
B.eC=s([181,133,238,254,221,234,255,154,128,128,128],t.t)
B.eA=s([78,134,202,247,198,180,255,219,128,128,128],t.t)
B.jP=s([B.jm,B.eC,B.eA],t.S)
B.fg=s([1,185,249,255,243,255,128,128,128,128,128],t.t)
B.jj=s([184,150,247,255,236,224,128,128,128,128,128],t.t)
B.kK=s([77,110,216,255,236,230,128,128,128,128,128],t.t)
B.iH=s([B.fg,B.jj,B.kK],t.S)
B.iQ=s([1,101,251,255,241,255,128,128,128,128,128],t.t)
B.fj=s([170,139,241,252,236,209,255,255,128,128,128],t.t)
B.iY=s([37,116,196,243,228,255,255,255,128,128,128],t.t)
B.f2=s([B.iQ,B.fj,B.iY],t.S)
B.hQ=s([1,204,254,255,245,255,128,128,128,128,128],t.t)
B.l2=s([207,160,250,255,238,128,128,128,128,128,128],t.t)
B.l1=s([102,103,231,255,211,171,128,128,128,128,128],t.t)
B.fO=s([B.hQ,B.l2,B.l1],t.S)
B.eU=s([1,152,252,255,240,255,128,128,128,128,128],t.t)
B.la=s([177,135,243,255,234,225,128,128,128,128,128],t.t)
B.iC=s([80,129,211,255,194,224,128,128,128,128,128],t.t)
B.jd=s([B.eU,B.la,B.iC],t.S)
B.bK=s([1,1,255,128,128,128,128,128,128,128,128],t.t)
B.jF=s([246,1,255,128,128,128,128,128,128,128,128],t.t)
B.ih=s([255,128,128,128,128,128,128,128,128,128,128],t.t)
B.ll=s([B.bK,B.jF,B.ih],t.S)
B.fG=s([B.bF,B.je,B.jP,B.iH,B.f2,B.fO,B.jd,B.ll],t.o)
B.kM=s([198,35,237,223,193,187,162,160,145,155,62],t.t)
B.fk=s([131,45,198,221,172,176,220,157,252,221,1],t.t)
B.kL=s([68,47,146,208,149,167,221,162,255,223,128],t.t)
B.i_=s([B.kM,B.fk,B.kL],t.S)
B.jS=s([1,149,241,255,221,224,255,255,128,128,128],t.t)
B.k7=s([184,141,234,253,222,220,255,199,128,128,128],t.t)
B.ic=s([81,99,181,242,176,190,249,202,255,255,128],t.t)
B.kx=s([B.jS,B.k7,B.ic],t.S)
B.kl=s([1,129,232,253,214,197,242,196,255,255,128],t.t)
B.l_=s([99,121,210,250,201,198,255,202,128,128,128],t.t)
B.jf=s([23,91,163,242,170,187,247,210,255,255,128],t.t)
B.im=s([B.kl,B.l_,B.jf],t.S)
B.h5=s([1,200,246,255,234,255,128,128,128,128,128],t.t)
B.ki=s([109,178,241,255,231,245,255,255,128,128,128],t.t)
B.ej=s([44,130,201,253,205,192,255,255,128,128,128],t.t)
B.kB=s([B.h5,B.ki,B.ej],t.S)
B.eN=s([1,132,239,251,219,209,255,165,128,128,128],t.t)
B.e0=s([94,136,225,251,218,190,255,255,128,128,128],t.t)
B.kn=s([22,100,174,245,186,161,255,199,128,128,128],t.t)
B.iO=s([B.eN,B.e0,B.kn],t.S)
B.k6=s([1,182,249,255,232,235,128,128,128,128,128],t.t)
B.j7=s([124,143,241,255,227,234,128,128,128,128,128],t.t)
B.hq=s([35,77,181,251,193,211,255,205,128,128,128],t.t)
B.hB=s([B.k6,B.j7,B.hq],t.S)
B.lm=s([1,157,247,255,236,231,255,255,128,128,128],t.t)
B.fF=s([121,141,235,255,225,227,255,255,128,128,128],t.t)
B.kj=s([45,99,188,251,195,217,255,224,128,128,128],t.t)
B.f1=s([B.lm,B.fF,B.kj],t.S)
B.e1=s([1,1,251,255,213,255,128,128,128,128,128],t.t)
B.ep=s([203,1,248,255,255,128,128,128,128,128,128],t.t)
B.k8=s([137,1,177,255,224,255,128,128,128,128,128],t.t)
B.eV=s([B.e1,B.ep,B.k8],t.S)
B.k_=s([B.i_,B.kx,B.im,B.kB,B.iO,B.hB,B.f1,B.eV],t.o)
B.fT=s([253,9,248,251,207,208,255,192,128,128,128],t.t)
B.jG=s([175,13,224,243,193,185,249,198,255,255,128],t.t)
B.lj=s([73,17,171,221,161,179,236,167,255,234,128],t.t)
B.jv=s([B.fT,B.jG,B.lj],t.S)
B.jX=s([1,95,247,253,212,183,255,255,128,128,128],t.t)
B.iv=s([239,90,244,250,211,209,255,255,128,128,128],t.t)
B.kJ=s([155,77,195,248,188,195,255,255,128,128,128],t.t)
B.k5=s([B.jX,B.iv,B.kJ],t.S)
B.hS=s([1,24,239,251,218,219,255,205,128,128,128],t.t)
B.jI=s([201,51,219,255,196,186,128,128,128,128,128],t.t)
B.iu=s([69,46,190,239,201,218,255,228,128,128,128],t.t)
B.jU=s([B.hS,B.jI,B.iu],t.S)
B.hx=s([1,191,251,255,255,128,128,128,128,128,128],t.t)
B.iW=s([223,165,249,255,213,255,128,128,128,128,128],t.t)
B.jl=s([141,124,248,255,255,128,128,128,128,128,128],t.t)
B.kk=s([B.hx,B.iW,B.jl],t.S)
B.i4=s([1,16,248,255,255,128,128,128,128,128,128],t.t)
B.fD=s([190,36,230,255,236,255,128,128,128,128,128],t.t)
B.fm=s([149,1,255,128,128,128,128,128,128,128,128],t.t)
B.eO=s([B.i4,B.fD,B.fm],t.S)
B.jh=s([1,226,255,128,128,128,128,128,128,128,128],t.t)
B.jy=s([247,192,255,128,128,128,128,128,128,128,128],t.t)
B.kI=s([240,128,255,128,128,128,128,128,128,128,128],t.t)
B.es=s([B.jh,B.jy,B.kI],t.S)
B.kA=s([1,134,252,255,255,128,128,128,128,128,128],t.t)
B.j6=s([213,62,250,255,255,128,128,128,128,128,128],t.t)
B.l7=s([55,93,255,128,128,128,128,128,128,128,128],t.t)
B.jg=s([B.kA,B.j6,B.l7],t.S)
B.fc=s([B.jv,B.k5,B.jU,B.kk,B.eO,B.es,B.jg,B.bF],t.o)
B.j8=s([202,24,213,235,186,191,220,160,240,175,255],t.t)
B.fi=s([126,38,182,232,169,184,228,174,255,187,128],t.t)
B.eR=s([61,46,138,219,151,178,240,170,255,216,128],t.t)
B.k3=s([B.j8,B.fi,B.eR],t.S)
B.iB=s([1,112,230,250,199,191,247,159,255,255,128],t.t)
B.f0=s([166,109,228,252,211,215,255,174,128,128,128],t.t)
B.iS=s([39,77,162,232,172,180,245,178,255,255,128],t.t)
B.k1=s([B.iB,B.f0,B.iS],t.S)
B.iD=s([1,52,220,246,198,199,249,220,255,255,128],t.t)
B.fM=s([124,74,191,243,183,193,250,221,255,255,128],t.t)
B.hp=s([24,71,130,219,154,170,243,182,255,255,128],t.t)
B.k0=s([B.iD,B.fM,B.hp],t.S)
B.hn=s([1,182,225,249,219,240,255,224,128,128,128],t.t)
B.l5=s([149,150,226,252,216,205,255,171,128,128,128],t.t)
B.lr=s([28,108,170,242,183,194,254,223,255,255,128],t.t)
B.kW=s([B.hn,B.l5,B.lr],t.S)
B.ls=s([1,81,230,252,204,203,255,192,128,128,128],t.t)
B.kf=s([123,102,209,247,188,196,255,233,128,128,128],t.t)
B.kG=s([20,95,153,243,164,173,255,203,128,128,128],t.t)
B.kg=s([B.ls,B.kf,B.kG],t.S)
B.i9=s([1,222,248,255,216,213,128,128,128,128,128],t.t)
B.j5=s([168,175,246,252,235,205,255,255,128,128,128],t.t)
B.hs=s([47,116,215,255,211,212,255,255,128,128,128],t.t)
B.fy=s([B.i9,B.j5,B.hs],t.S)
B.i8=s([1,121,236,253,212,214,255,255,128,128,128],t.t)
B.iE=s([141,84,213,252,201,202,255,219,128,128,128],t.t)
B.jt=s([42,80,160,240,162,185,255,205,128,128,128],t.t)
B.hD=s([B.i8,B.iE,B.jt],t.S)
B.le=s([244,1,255,128,128,128,128,128,128,128,128],t.t)
B.dZ=s([238,1,255,128,128,128,128,128,128,128,128],t.t)
B.jA=s([B.bK,B.le,B.dZ],t.S)
B.eh=s([B.k3,B.k1,B.k0,B.kW,B.kg,B.fy,B.hD,B.jA],t.o)
B.eP=s([B.fG,B.k_,B.fc,B.eh],t.hc)
B.ao=s([511,1023,2047,4095],t.t)
B.bD=s([63,207,243,252],t.t)
B.f9=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.ap=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.fn=s([8,16],t.t)
B.fp=s([8,8,4,2],t.t)
B.eb=s([173,148,140],t.t)
B.ec=s([176,155,140,135],t.t)
B.e8=s([180,157,141,134,130],t.t)
B.eo=s([254,254,243,230,196,177,153,140,133,130,129],t.t)
B.bE=s([B.eb,B.ec,B.e8,B.eo],t.S)
B.ft=s([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],t.t)
B.bG=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.n)
B.bH=s([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],t.t)
B.fJ=s([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],t.t)
B.bI=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.aq=s([96,73,55,39,23,13,5,1,255,255,255,255,255,255,255,255,101,78,58,42,26,16,8,2,0,3,9,17,27,43,59,79,102,86,62,46,32,20,10,6,4,7,11,21,33,47,63,87,105,90,70,52,37,28,18,14,12,15,19,29,38,53,71,91,110,99,82,66,48,35,30,24,22,25,31,36,49,67,83,100,115,108,94,76,64,50,44,40,34,41,45,51,65,77,95,109,118,113,103,92,80,68,60,56,54,57,61,69,81,93,104,114,119,116,111,106,97,88,84,74,72,75,85,89,98,107,112,117],t.t)
B.r=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.bJ=s([2954,2956,2958,2962,2970,2986,3018,3082,3212,3468,3980,5004],t.t)
B.bL=s([280,256,256,256,40],t.t)
B.a7=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.ar=s([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],t.t)
B.aV=s([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],t.t)
B.bM=s([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],t.t)
B.aW=s([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],t.t)
B.bN=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.he=s([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],t.t)
B.dy=new A.cH(0,"uint")
B.bO=s([B.dy,B.bf,B.bg],A.W("q<cH>"))
B.aX=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.Y=s([0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15],t.t)
B.hE=s([102,97,114,98,102,101,108,100],t.t)
B.bQ=s([254,253,251,247,239,223,191,127],t.t)
B.hL=s([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],t.t)
B.aY=s([A.xg(),A.x8(),A.xn(),A.xl(),A.xi(),A.xh(),A.xj()],t.R)
B.hM=s([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],t.t)
B.a4=new A.af(0,"whiteIsZero")
B.cM=new A.af(1,"blackIsZero")
B.cN=new A.af(2,"rgb")
B.b4=new A.af(3,"palette")
B.m9=new A.af(4,"transparencyMask")
B.b5=new A.af(5,"cmyk")
B.cO=new A.af(6,"yCbCr")
B.ma=new A.af(7,"reserved7")
B.mb=new A.af(8,"cieLab")
B.mc=new A.af(9,"iccLab")
B.m3=new A.af(10,"ituLab")
B.m4=new A.af(11,"logL")
B.m5=new A.af(12,"logLuv")
B.m6=new A.af(13,"colorFilterArray")
B.m7=new A.af(14,"linearRaw")
B.m8=new A.af(15,"depth")
B.b3=new A.af(16,"unknown")
B.bS=s([B.a4,B.cM,B.cN,B.b4,B.m9,B.b5,B.cO,B.ma,B.mb,B.mc,B.m3,B.m4,B.m5,B.m6,B.m7,B.m8,B.b3],A.W("q<af>"))
B.bU=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.x=s([0,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,30,30,30,30,30,30,30,30,31,31,31,31,31,31,31,31,31],t.t)
B.cu=new A.f9(0,"source")
B.cv=new A.f9(1,"over")
B.bV=s([B.cu,B.cv],A.W("q<f9>"))
B.lX=new A.da(0,"invalid")
B.b1=new A.da(1,"uint")
B.i=new A.da(2,"int")
B.a3=new A.da(3,"float")
B.bW=s([B.lX,B.b1,B.i,B.a3],A.W("q<da>"))
B.as=s([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],t.t)
B.at=s([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],t.t)
B.bX=s([B.f,B.bk,B.l,B.k,B.o,B.v,B.bp,B.J,B.bq,B.br,B.bl,B.bm,B.bn,B.bo],A.W("q<an>"))
B.ij=s(["TileWidth","TileLength","TileOffsets","TileByteCounts","SubfileType","OldSubfileType","PageNumber","ExtraSamples","ColorMap","Predictor","FillOrder","T4Options","T6Options","YCbCrCoefficients","YCbCrSubSampling","YCbCrPositioning","JPEGProc","JPEGInterchangeFormat","JPEGInterchangeFormatLength",330,347],t.hf)
B.bY=s([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],t.t)
B.dz=new A.bj(1,"rle")
B.dA=new A.bj(2,"zips")
B.dB=new A.bj(3,"zip")
B.dC=new A.bj(4,"piz")
B.dD=new A.bj(5,"pxr24")
B.dE=new A.bj(6,"b44")
B.dF=new A.bj(7,"b44a")
B.bZ=s([B.bh,B.dz,B.dA,B.dB,B.dC,B.dD,B.dE,B.dF],A.W("q<bj>"))
B.jp=s([231,120,48,89,115,113,120,152,112],t.t)
B.ei=s([152,179,64,126,170,118,46,70,95],t.t)
B.it=s([175,69,143,80,85,82,72,155,103],t.t)
B.eF=s([56,58,10,171,218,189,17,13,152],t.t)
B.iR=s([114,26,17,163,44,195,21,10,173],t.t)
B.j4=s([121,24,80,195,26,62,44,64,85],t.t)
B.iN=s([144,71,10,38,171,213,144,34,26],t.t)
B.kp=s([170,46,55,19,136,160,33,206,71],t.t)
B.h6=s([63,20,8,114,114,208,12,9,226],t.t)
B.hR=s([81,40,11,96,182,84,29,16,36],t.t)
B.e2=s([B.jp,B.ei,B.it,B.eF,B.iR,B.j4,B.iN,B.kp,B.h6,B.hR],t.S)
B.fC=s([134,183,89,137,98,101,106,165,148],t.t)
B.ka=s([72,187,100,130,157,111,32,75,80],t.t)
B.jb=s([66,102,167,99,74,62,40,234,128],t.t)
B.er=s([41,53,9,178,241,141,26,8,107],t.t)
B.hK=s([74,43,26,146,73,166,49,23,157],t.t)
B.hh=s([65,38,105,160,51,52,31,115,128],t.t)
B.hk=s([104,79,12,27,217,255,87,17,7],t.t)
B.ir=s([87,68,71,44,114,51,15,186,23],t.t)
B.k2=s([47,41,14,110,182,183,21,17,194],t.t)
B.jE=s([66,45,25,102,197,189,23,18,22],t.t)
B.kH=s([B.fC,B.ka,B.jb,B.er,B.hK,B.hh,B.hk,B.ir,B.k2,B.jE],t.S)
B.jo=s([88,88,147,150,42,46,45,196,205],t.t)
B.iT=s([43,97,183,117,85,38,35,179,61],t.t)
B.hr=s([39,53,200,87,26,21,43,232,171],t.t)
B.ig=s([56,34,51,104,114,102,29,93,77],t.t)
B.iI=s([39,28,85,171,58,165,90,98,64],t.t)
B.hb=s([34,22,116,206,23,34,43,166,73],t.t)
B.e3=s([107,54,32,26,51,1,81,43,31],t.t)
B.ks=s([68,25,106,22,64,171,36,225,114],t.t)
B.fB=s([34,19,21,102,132,188,16,76,124],t.t)
B.kR=s([62,18,78,95,85,57,50,48,51],t.t)
B.fQ=s([B.jo,B.iT,B.hr,B.ig,B.iI,B.hb,B.e3,B.ks,B.fB,B.kR],t.S)
B.iF=s([193,101,35,159,215,111,89,46,111],t.t)
B.fb=s([60,148,31,172,219,228,21,18,111],t.t)
B.eL=s([112,113,77,85,179,255,38,120,114],t.t)
B.kN=s([40,42,1,196,245,209,10,25,109],t.t)
B.i6=s([88,43,29,140,166,213,37,43,154],t.t)
B.hd=s([61,63,30,155,67,45,68,1,209],t.t)
B.hy=s([100,80,8,43,154,1,51,26,71],t.t)
B.eu=s([142,78,78,16,255,128,34,197,171],t.t)
B.iA=s([41,40,5,102,211,183,4,1,221],t.t)
B.fY=s([51,50,17,168,209,192,23,25,82],t.t)
B.fP=s([B.iF,B.fb,B.eL,B.kN,B.i6,B.hd,B.hy,B.eu,B.iA,B.fY],t.S)
B.ho=s([138,31,36,171,27,166,38,44,229],t.t)
B.fN=s([67,87,58,169,82,115,26,59,179],t.t)
B.jO=s([63,59,90,180,59,166,93,73,154],t.t)
B.kD=s([40,40,21,116,143,209,34,39,175],t.t)
B.ez=s([47,15,16,183,34,223,49,45,183],t.t)
B.fh=s([46,17,33,183,6,98,15,32,183],t.t)
B.lu=s([57,46,22,24,128,1,54,17,37],t.t)
B.hA=s([65,32,73,115,28,128,23,128,205],t.t)
B.ja=s([40,3,9,115,51,192,18,6,223],t.t)
B.hH=s([87,37,9,115,59,77,64,21,47],t.t)
B.iz=s([B.ho,B.fN,B.jO,B.kD,B.ez,B.fh,B.lu,B.hA,B.ja,B.hH],t.S)
B.ld=s([104,55,44,218,9,54,53,130,226],t.t)
B.f_=s([64,90,70,205,40,41,23,26,57],t.t)
B.jN=s([54,57,112,184,5,41,38,166,213],t.t)
B.hc=s([30,34,26,133,152,116,10,32,134],t.t)
B.jw=s([39,19,53,221,26,114,32,73,255],t.t)
B.fW=s([31,9,65,234,2,15,1,118,73],t.t)
B.iy=s([75,32,12,51,192,255,160,43,51],t.t)
B.hf=s([88,31,35,67,102,85,55,186,85],t.t)
B.hW=s([56,21,23,111,59,205,45,37,192],t.t)
B.hX=s([55,38,70,124,73,102,1,34,98],t.t)
B.lh=s([B.ld,B.f_,B.jN,B.hc,B.jw,B.fW,B.iy,B.hf,B.hW,B.hX],t.S)
B.hV=s([125,98,42,88,104,85,117,175,82],t.t)
B.hj=s([95,84,53,89,128,100,113,101,45],t.t)
B.iZ=s([75,79,123,47,51,128,81,171,1],t.t)
B.eX=s([57,17,5,71,102,57,53,41,49],t.t)
B.jH=s([38,33,13,121,57,73,26,1,85],t.t)
B.l4=s([41,10,67,138,77,110,90,47,114],t.t)
B.iw=s([115,21,2,10,102,255,166,23,6],t.t)
B.fE=s([101,29,16,10,85,128,101,196,26],t.t)
B.hw=s([57,18,10,102,102,213,34,20,43],t.t)
B.i5=s([117,20,15,36,163,128,68,1,26],t.t)
B.iq=s([B.hV,B.hj,B.iZ,B.eX,B.jH,B.l4,B.iw,B.fE,B.hw,B.i5],t.S)
B.hF=s([102,61,71,37,34,53,31,243,192],t.t)
B.l0=s([69,60,71,38,73,119,28,222,37],t.t)
B.hI=s([68,45,128,34,1,47,11,245,171],t.t)
B.e7=s([62,17,19,70,146,85,55,62,70],t.t)
B.lp=s([37,43,37,154,100,163,85,160,1],t.t)
B.kX=s([63,9,92,136,28,64,32,201,85],t.t)
B.kd=s([75,15,9,9,64,255,184,119,16],t.t)
B.fK=s([86,6,28,5,64,255,25,248,1],t.t)
B.jB=s([56,8,17,132,137,255,55,116,128],t.t)
B.eS=s([58,15,20,82,135,57,26,121,40],t.t)
B.iL=s([B.hF,B.l0,B.hI,B.e7,B.lp,B.kX,B.kd,B.fK,B.jB,B.eS],t.S)
B.j2=s([164,50,31,137,154,133,25,35,218],t.t)
B.fI=s([51,103,44,131,131,123,31,6,158],t.t)
B.kU=s([86,40,64,135,148,224,45,183,128],t.t)
B.is=s([22,26,17,131,240,154,14,1,209],t.t)
B.fe=s([45,16,21,91,64,222,7,1,197],t.t)
B.kE=s([56,21,39,155,60,138,23,102,213],t.t)
B.lg=s([83,12,13,54,192,255,68,47,28],t.t)
B.jc=s([85,26,85,85,128,128,32,146,171],t.t)
B.ii=s([18,11,7,63,144,171,4,4,246],t.t)
B.fR=s([35,27,10,146,174,171,12,26,128],t.t)
B.ia=s([B.j2,B.fI,B.kU,B.is,B.fe,B.kE,B.lg,B.jc,B.ii,B.fR],t.S)
B.jZ=s([190,80,35,99,180,80,126,54,45],t.t)
B.ko=s([85,126,47,87,176,51,41,20,32],t.t)
B.jJ=s([101,75,128,139,118,146,116,128,85],t.t)
B.k9=s([56,41,15,176,236,85,37,9,62],t.t)
B.eT=s([71,30,17,119,118,255,17,18,138],t.t)
B.iK=s([101,38,60,138,55,70,43,26,142],t.t)
B.id=s([146,36,19,30,171,255,97,27,20],t.t)
B.jn=s([138,45,61,62,219,1,81,188,64],t.t)
B.kO=s([32,41,20,117,151,142,20,21,163],t.t)
B.kq=s([112,19,12,61,195,128,48,4,24],t.t)
B.jT=s([B.jZ,B.ko,B.jJ,B.k9,B.eT,B.iK,B.id,B.jn,B.kO,B.kq],t.S)
B.c_=s([B.e2,B.kH,B.fQ,B.fP,B.iz,B.lh,B.iq,B.iL,B.ia,B.jT],t.o)
B.aE=new A.aE(0,"none")
B.N=new A.aE(1,"palette")
B.cJ=new A.aE(2,"rgb")
B.lR=new A.aE(3,"gray")
B.lS=new A.aE(4,"reserved4")
B.lT=new A.aE(5,"reserved5")
B.lU=new A.aE(6,"reserved6")
B.lV=new A.aE(7,"reserved7")
B.lW=new A.aE(8,"reserved8")
B.O=new A.aE(9,"paletteRle")
B.cI=new A.aE(10,"rgbRle")
B.lQ=new A.aE(11,"grayRle")
B.c0=s([B.aE,B.N,B.cJ,B.lR,B.lS,B.lT,B.lU,B.lV,B.lW,B.O,B.cI,B.lQ],A.W("q<aE>"))
B.c3=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.iX=s([0,1,1,1,0],t.t)
B.c4=s([A.x0(),A.x7(),A.x9(),A.x2(),A.x5(),A.xb(),A.x4(),A.xa(),A.x1(),A.x3()],t.R)
B.aU=s([8,0,8,0],t.t)
B.eY=s([5,3,5,3],t.t)
B.ex=s([3,5,3,5],t.t)
B.bv=s([0,8,0,8],t.t)
B.bB=s([4,4,4,4],t.t)
B.eJ=s([4,4,0,0],t.t)
B.c5=s([B.aU,B.eY,B.ex,B.bv,B.aU,B.bB,B.eJ,B.bv],t.S)
B.c6=s([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535],t.t)
B.au=s([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],t.t)
B.jk=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.Z=s([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],t.t)
B.c7=s([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],t.t)
B.av=s([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],t.t)
B.L=s([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],t.t)
B.aw=s([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],t.t)
B.jK=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.M=s([0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,30,30,30,30,30,30,30,30,31],t.t)
B.ay=s([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],t.t)
B.lC=new A.ch(0,"none")
B.lD=new A.ch(1,"sub")
B.lE=new A.ch(2,"up")
B.lF=new A.ch(3,"average")
B.lG=new A.ch(4,"paeth")
B.c9=s([B.lC,B.lD,B.lE,B.lF,B.lG],A.W("q<ch>"))
B.D=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.E=s([0,1,3,7,15,31,63,127,255],t.t)
B.ca=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.az=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7],t.t)
B.y=s([255,255,255,255,255,255,255,255,255,255,255],t.t)
B.a0=s([B.y,B.y,B.y],t.S)
B.ie=s([176,246,255,255,255,255,255,255,255,255,255],t.t)
B.l9=s([223,241,252,255,255,255,255,255,255,255,255],t.t)
B.fw=s([249,253,253,255,255,255,255,255,255,255,255],t.t)
B.ix=s([B.ie,B.l9,B.fw],t.S)
B.hT=s([255,244,252,255,255,255,255,255,255,255,255],t.t)
B.hC=s([234,254,254,255,255,255,255,255,255,255,255],t.t)
B.ce=s([253,255,255,255,255,255,255,255,255,255,255],t.t)
B.fH=s([B.hT,B.hC,B.ce],t.S)
B.kT=s([255,246,254,255,255,255,255,255,255,255,255],t.t)
B.jx=s([239,253,254,255,255,255,255,255,255,255,255],t.t)
B.cb=s([254,255,254,255,255,255,255,255,255,255,255],t.t)
B.kb=s([B.kT,B.jx,B.cb],t.S)
B.bR=s([255,248,254,255,255,255,255,255,255,255,255],t.t)
B.h1=s([251,255,254,255,255,255,255,255,255,255,255],t.t)
B.j3=s([B.bR,B.h1,B.y],t.S)
B.aT=s([255,253,254,255,255,255,255,255,255,255,255],t.t)
B.j0=s([251,254,254,255,255,255,255,255,255,255,255],t.t)
B.h9=s([B.aT,B.j0,B.cb],t.S)
B.eD=s([255,254,253,255,254,255,255,255,255,255,255],t.t)
B.hP=s([250,255,254,255,254,255,255,255,255,255,255],t.t)
B.ax=s([254,255,255,255,255,255,255,255,255,255,255],t.t)
B.i7=s([B.eD,B.hP,B.ax],t.S)
B.hv=s([B.a0,B.ix,B.fH,B.kb,B.j3,B.h9,B.i7,B.a0],t.o)
B.eg=s([217,255,255,255,255,255,255,255,255,255,255],t.t)
B.ib=s([225,252,241,253,255,255,254,255,255,255,255],t.t)
B.jM=s([234,250,241,250,253,255,253,254,255,255,255],t.t)
B.kr=s([B.eg,B.ib,B.jM],t.S)
B.b_=s([255,254,255,255,255,255,255,255,255,255,255],t.t)
B.fz=s([223,254,254,255,255,255,255,255,255,255,255],t.t)
B.ff=s([238,253,254,254,255,255,255,255,255,255,255],t.t)
B.ju=s([B.b_,B.fz,B.ff],t.S)
B.hG=s([249,254,255,255,255,255,255,255,255,255,255],t.t)
B.kQ=s([B.bR,B.hG,B.y],t.S)
B.ku=s([255,253,255,255,255,255,255,255,255,255,255],t.t)
B.j_=s([247,254,255,255,255,255,255,255,255,255,255],t.t)
B.iP=s([B.ku,B.j_,B.y],t.S)
B.fa=s([252,255,255,255,255,255,255,255,255,255,255],t.t)
B.et=s([B.aT,B.fa,B.y],t.S)
B.cg=s([255,254,254,255,255,255,255,255,255,255,255],t.t)
B.fd=s([B.cg,B.ce,B.y],t.S)
B.js=s([255,254,253,255,255,255,255,255,255,255,255],t.t)
B.bT=s([250,255,255,255,255,255,255,255,255,255,255],t.t)
B.f8=s([B.js,B.bT,B.ax],t.S)
B.eG=s([B.kr,B.ju,B.kQ,B.iP,B.et,B.fd,B.f8,B.a0],t.o)
B.jV=s([186,251,250,255,255,255,255,255,255,255,255],t.t)
B.fZ=s([234,251,244,254,255,255,255,255,255,255,255],t.t)
B.kc=s([251,251,243,253,254,255,254,255,255,255,255],t.t)
B.h7=s([B.jV,B.fZ,B.kc],t.S)
B.h3=s([236,253,254,255,255,255,255,255,255,255,255],t.t)
B.jq=s([251,253,253,254,254,255,255,255,255,255,255],t.t)
B.hY=s([B.aT,B.h3,B.jq],t.S)
B.jY=s([254,254,254,255,255,255,255,255,255,255,255],t.t)
B.h_=s([B.cg,B.jY,B.y],t.S)
B.kh=s([254,254,255,255,255,255,255,255,255,255,255],t.t)
B.h2=s([B.b_,B.kh,B.ax],t.S)
B.ch=s([B.y,B.ax,B.y],t.S)
B.eE=s([B.h7,B.hY,B.h_,B.h2,B.ch,B.a0,B.a0,B.a0],t.o)
B.hN=s([248,255,255,255,255,255,255,255,255,255,255],t.t)
B.hi=s([250,254,252,254,255,255,255,255,255,255,255],t.t)
B.fX=s([248,254,249,253,255,255,255,255,255,255,255],t.t)
B.i0=s([B.hN,B.hi,B.fX],t.S)
B.eB=s([255,253,253,255,255,255,255,255,255,255,255],t.t)
B.kz=s([246,253,253,255,255,255,255,255,255,255,255],t.t)
B.h8=s([252,254,251,254,254,255,255,255,255,255,255],t.t)
B.ky=s([B.eB,B.kz,B.h8],t.S)
B.ln=s([255,254,252,255,255,255,255,255,255,255,255],t.t)
B.fV=s([248,254,253,255,255,255,255,255,255,255,255],t.t)
B.f7=s([253,255,254,254,255,255,255,255,255,255,255],t.t)
B.j9=s([B.ln,B.fV,B.f7],t.S)
B.lf=s([255,251,254,255,255,255,255,255,255,255,255],t.t)
B.iG=s([245,251,254,255,255,255,255,255,255,255,255],t.t)
B.iJ=s([253,253,254,255,255,255,255,255,255,255,255],t.t)
B.fs=s([B.lf,B.iG,B.iJ],t.S)
B.fu=s([255,251,253,255,255,255,255,255,255,255,255],t.t)
B.hU=s([252,253,254,255,255,255,255,255,255,255,255],t.t)
B.k4=s([B.fu,B.hU,B.b_],t.S)
B.f3=s([255,252,255,255,255,255,255,255,255,255,255],t.t)
B.lc=s([249,255,254,255,255,255,255,255,255,255,255],t.t)
B.hl=s([255,255,254,255,255,255,255,255,255,255,255],t.t)
B.e6=s([B.f3,B.lc,B.hl],t.S)
B.lq=s([255,255,253,255,255,255,255,255,255,255,255],t.t)
B.h0=s([B.lq,B.bT,B.y],t.S)
B.f6=s([B.i0,B.ky,B.j9,B.fs,B.k4,B.e6,B.h0,B.ch],t.o)
B.km=s([B.hv,B.eG,B.eE,B.f6],t.hc)
B.d_=new A.am(4,"jpeg")
B.d0=new A.am(5,"png")
B.d1=new A.am(7,"reserved7")
B.d2=new A.am(8,"reserved8")
B.d3=new A.am(9,"reserved9")
B.cW=new A.am(10,"reserved10")
B.cX=new A.am(11,"cmyk")
B.cY=new A.am(12,"cmykRle8")
B.cZ=new A.am(13,"cmykRle4")
B.aA=s([B.aJ,B.aK,B.aL,B.ad,B.d_,B.d0,B.aM,B.d1,B.d2,B.d3,B.cW,B.cX,B.cY,B.cZ],A.W("q<am>"))
B.a_=s([0,128,192,224,240,248,252,254,255],t.t)
B.cc=s([137,80,78,71,13,10,26,10],t.t)
B.a8=s([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],t.t)
B.cd=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.kC=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.cP=new A.dc(0,"predictor")
B.mr=new A.dc(1,"crossColor")
B.ms=new A.dc(2,"subtractGreen")
B.cQ=new A.dc(3,"colorIndexing")
B.cf=s([B.cP,B.mr,B.ms,B.cQ],A.W("q<dc>"))
B.z=s([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],t.t)
B.ci=s([73,67,67,95,80,82,79,70,73,76,69,0],t.t)
B.cj=s([A.xc(),A.x6(),A.xm(),A.xk(),A.xe(),A.xd(),A.xf()],t.R)
B.ck=s([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],t.t)
B.cl=s([null,A.xC(),A.xD(),A.xB()],A.W("q<~(h,h,h,h,h,aZ)?>"))
B.cS=new A.fv(0,"shrinkImage")
B.cT=new A.fv(1,"calcImageMetadata")
B.cm=s([B.cS,B.cT],A.W("q<fv>"))
B.aB=s([0,36,72,109,145,182,218,255],t.t)
B.t=s([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],t.t)
B.lb=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.lK=new A.bo(0,"bitmap")
B.cC=new A.bo(1,"grayscale")
B.lL=new A.bo(2,"indexed")
B.cD=new A.bo(3,"rgb")
B.cE=new A.bo(4,"cmyk")
B.lM=new A.bo(5,"multiChannel")
B.lN=new A.bo(6,"duoTone")
B.cF=new A.bo(7,"lab")
B.cn=s([B.lK,B.cC,B.lL,B.cD,B.cE,B.lM,B.lN,B.cF],A.W("q<bo>"))
B.co=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.cp=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.em=s([2,6,2,6],t.t)
B.f4=s([6,2,6,2],t.t)
B.el=s([2,2,6,6],t.t)
B.ed=s([1,3,3,9],t.t)
B.eH=s([4,0,12,0],t.t)
B.ev=s([3,1,9,3],t.t)
B.fo=s([8,8,0,0],t.t)
B.eI=s([4,12,0,0],t.t)
B.ea=s([16,0,0,0],t.t)
B.e5=s([12,4,0,0],t.t)
B.f5=s([6,6,2,2],t.t)
B.ey=s([3,9,1,3],t.t)
B.e4=s([12,0,4,0],t.t)
B.fv=s([9,3,3,1],t.t)
B.h=s([B.bB,B.em,B.aU,B.f4,B.el,B.ed,B.eH,B.ev,B.fo,B.eI,B.ea,B.e5,B.f5,B.ey,B.e4,B.fv],t.S)
B.a1=s([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],t.t)
B.lA={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.lv=new A.dp(B.lA,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],t.cq)
B.lz={"0":0,"1":1,"2":2,"3":3,"4":4,"5":5,"6":6,"7":7,"8":8,"9":9,A:10,B:11,C:12,D:13,E:14,F:15,G:16,H:17,I:18,J:19,K:20,L:21,M:22,N:23,O:24,P:25,Q:26,R:27,S:28,T:29,U:30,V:31,W:32,X:33,Y:34,Z:35,a:36,b:37,c:38,d:39,e:40,f:41,g:42,h:43,i:44,j:45,k:46,l:47,m:48,n:49,o:50,p:51,q:52,r:53,s:54,t:55,u:56,v:57,w:58,x:59,y:60,z:61,"#":62,$:63,"%":64,"*":65,"+":66,",":67,"-":68,".":69,":":70,";":71,"=":72,"?":73,"@":74,"[":75,"]":76,"^":77,_:78,"{":79,"|":80,"}":81,"~":82}
B.lw=new A.dp(B.lz,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82],t.cq)
B.lx=new A.aV(["ez","application/andrew-inset","aw","application/applixware","atom","application/atom+xml","atomcat","application/atomcat+xml","atomsvc","application/atomsvc+xml","ccxml","application/ccxml+xml","cdmia","application/cdmi-capability","cdmic","application/cdmi-container","cdmid","application/cdmi-domain","cdmio","application/cdmi-object","cdmiq","application/cdmi-queue","cu","application/cu-seeme","davmount","application/davmount+xml","dcm","application/dicom","dbk","application/docbook+xml","dssc","application/dssc+der","xdssc","application/dssc+xml","ecma","application/ecmascript","emma","application/emma+xml","epub","application/epub+zip","exi","application/exi","pfr","application/font-tdpfr","gml","application/gml+xml","gpx","application/gpx+xml","gxf","application/gxf","stk","application/hyperstudio","ink","application/inkml+xml","inkml","application/inkml+xml","ipfix","application/ipfix","jar","application/java-archive","ser","application/java-serialized-object","class","application/java-vm","json","application/json","jsonml","application/jsonml+json","lostxml","application/lost+xml","hqx","application/mac-binhex40","cpt","application/mac-compactpro","mads","application/mads+xml","webmanifest","application/manifest+json","mrc","application/marc","mrcx","application/marcxml+xml","nb","application/mathematica","ma","application/mathematica","mb","application/mathematica","mathml","application/mathml+xml","mbox","application/mbox","mscml","application/mediaservercontrol+xml","metalink","application/metalink+xml","meta4","application/metalink4+xml","mets","application/mets+xml","mods","application/mods+xml","mp21","application/mp21","m21","application/mp21","mp4s","application/mp4","doc","application/msword","dot","application/msword","mxf","application/mxf","bin","application/octet-stream","bpk","application/octet-stream","deploy","application/octet-stream","dist","application/octet-stream","distz","application/octet-stream","dms","application/octet-stream","dump","application/octet-stream","elc","application/octet-stream","lrf","application/octet-stream","mar","application/octet-stream","pkg","application/octet-stream","so","application/octet-stream","oda","application/oda","opf","application/oebps-package+xml","ogx","application/ogg","omdoc","application/omdoc+xml","onetoc","application/onenote","onepkg","application/onenote","onetmp","application/onenote","onetoc2","application/onenote","oxps","application/oxps","xer","application/patch-ops-error+xml","pdf","application/pdf","pgp","application/pgp-encrypted","asc","application/pgp-signature","sig","application/pgp-signature","prf","application/pics-rules","p10","application/pkcs10","p7m","application/pkcs7-mime","p7c","application/pkcs7-mime","p7s","application/pkcs7-signature","p8","application/pkcs8","ac","application/pkix-attr-cert","cer","application/pkix-cert","crl","application/pkix-crl","pkipath","application/pkix-pkipath","pki","application/pkixcmp","pls","application/pls+xml","ps","application/postscript","ai","application/postscript","eps","application/postscript","cww","application/prs.cww","pskcxml","application/pskc+xml","rdf","application/rdf+xml","rif","application/reginfo+xml","rnc","application/relax-ng-compact-syntax","rl","application/resource-lists+xml","rld","application/resource-lists-diff+xml","rs","application/rls-services+xml","gbr","application/rpki-ghostbusters","mft","application/rpki-manifest","roa","application/rpki-roa","rsd","application/rsd+xml","rss","application/rss+xml","rtf","application/rtf","sbml","application/sbml+xml","scq","application/scvp-cv-request","scs","application/scvp-cv-response","spq","application/scvp-vp-request","spp","application/scvp-vp-response","sdp","application/sdp","setpay","application/set-payment-initiation","setreg","application/set-registration-initiation","shf","application/shf+xml","smil","application/smil+xml","smi","application/smil+xml","rq","application/sparql-query","srx","application/sparql-results+xml","gram","application/srgs","grxml","application/srgs+xml","sru","application/sru+xml","ssdl","application/ssdl+xml","ssml","application/ssml+xml","tei","application/tei+xml","teicorpus","application/tei+xml","tfi","application/thraud+xml","tsd","application/timestamped-data","toml","application/toml","plb","application/vnd.3gpp.pic-bw-large","psb","application/vnd.3gpp.pic-bw-small","pvb","application/vnd.3gpp.pic-bw-var","tcap","application/vnd.3gpp2.tcap","pwn","application/vnd.3m.post-it-notes","aso","application/vnd.accpac.simply.aso","imp","application/vnd.accpac.simply.imp","acu","application/vnd.acucobol","atc","application/vnd.acucorp","acutc","application/vnd.acucorp","air","application/vnd.adobe.air-application-installer-package+zip","fcdt","application/vnd.adobe.formscentral.fcdt","fxp","application/vnd.adobe.fxp","fxpl","application/vnd.adobe.fxp","xdp","application/vnd.adobe.xdp+xml","xfdf","application/vnd.adobe.xfdf","ahead","application/vnd.ahead.space","azf","application/vnd.airzip.filesecure.azf","azs","application/vnd.airzip.filesecure.azs","azw","application/vnd.amazon.ebook","acc","application/vnd.americandynamics.acc","ami","application/vnd.amiga.ami","apk","application/vnd.android.package-archive","cii","application/vnd.anser-web-certificate-issue-initiation","fti","application/vnd.anser-web-funds-transfer-initiation","atx","application/vnd.antix.game-component","mpkg","application/vnd.apple.installer+xml","m3u8","application/vnd.apple.mpegurl","swi","application/vnd.aristanetworks.swi","iota","application/vnd.astraea-software.iota","aep","application/vnd.audiograph","mpm","application/vnd.blueice.multipass","bmi","application/vnd.bmi","rep","application/vnd.businessobjects","cdxml","application/vnd.chemdraw+xml","mmd","application/vnd.chipnuts.karaoke-mmd","cdy","application/vnd.cinderella","cla","application/vnd.claymore","rp9","application/vnd.cloanto.rp9","c4g","application/vnd.clonk.c4group","c4d","application/vnd.clonk.c4group","c4f","application/vnd.clonk.c4group","c4p","application/vnd.clonk.c4group","c4u","application/vnd.clonk.c4group","c11amc","application/vnd.cluetrust.cartomobile-config","c11amz","application/vnd.cluetrust.cartomobile-config-pkg","csp","application/vnd.commonspace","cdbcmsg","application/vnd.contact.cmsg","cmc","application/vnd.cosmocaller","clkx","application/vnd.crick.clicker","clkk","application/vnd.crick.clicker.keyboard","clkp","application/vnd.crick.clicker.palette","clkt","application/vnd.crick.clicker.template","clkw","application/vnd.crick.clicker.wordbank","wbs","application/vnd.criticaltools.wbs+xml","pml","application/vnd.ctc-posml","ppd","application/vnd.cups-ppd","car","application/vnd.curl.car","pcurl","application/vnd.curl.pcurl","rdz","application/vnd.data-vision.rdz","uvf","application/vnd.dece.data","uvd","application/vnd.dece.data","uvvd","application/vnd.dece.data","uvvf","application/vnd.dece.data","uvt","application/vnd.dece.ttml+xml","uvvt","application/vnd.dece.ttml+xml","uvx","application/vnd.dece.unspecified","uvvx","application/vnd.dece.unspecified","uvz","application/vnd.dece.zip","uvvz","application/vnd.dece.zip","fe_launch","application/vnd.denovo.fcselayout-link","dna","application/vnd.dna","mlp","application/vnd.dolby.mlp","dpg","application/vnd.dpgraph","dfac","application/vnd.dreamfactory","kpxx","application/vnd.ds-keypoint","ait","application/vnd.dvb.ait","svc","application/vnd.dvb.service","geo","application/vnd.dynageo","mag","application/vnd.ecowin.chart","nml","application/vnd.enliven","esf","application/vnd.epson.esf","msf","application/vnd.epson.msf","qam","application/vnd.epson.quickanime","slt","application/vnd.epson.salt","ssf","application/vnd.epson.ssf","es3","application/vnd.eszigno3+xml","et3","application/vnd.eszigno3+xml","ez2","application/vnd.ezpix-album","ez3","application/vnd.ezpix-package","fdf","application/vnd.fdf","mseed","application/vnd.fdsn.mseed","seed","application/vnd.fdsn.seed","dataless","application/vnd.fdsn.seed","gph","application/vnd.flographit","ftc","application/vnd.fluxtime.clip","fm","application/vnd.framemaker","book","application/vnd.framemaker","frame","application/vnd.framemaker","maker","application/vnd.framemaker","fnc","application/vnd.frogans.fnc","ltf","application/vnd.frogans.ltf","fsc","application/vnd.fsc.weblaunch","oas","application/vnd.fujitsu.oasys","oa2","application/vnd.fujitsu.oasys2","oa3","application/vnd.fujitsu.oasys3","fg5","application/vnd.fujitsu.oasysgp","bh2","application/vnd.fujitsu.oasysprs","ddd","application/vnd.fujixerox.ddd","xdw","application/vnd.fujixerox.docuworks","xbd","application/vnd.fujixerox.docuworks.binder","fzs","application/vnd.fuzzysheet","txd","application/vnd.genomatix.tuxedo","ggb","application/vnd.geogebra.file","ggs","application/vnd.geogebra.slides","ggt","application/vnd.geogebra.tool","gex","application/vnd.geometry-explorer","gre","application/vnd.geometry-explorer","gxt","application/vnd.geonext","g2w","application/vnd.geoplan","g3w","application/vnd.geospace","gmx","application/vnd.gmx","kml","application/vnd.google-earth.kml+xml","kmz","application/vnd.google-earth.kmz","gqf","application/vnd.grafeq","gqs","application/vnd.grafeq","gac","application/vnd.groove-account","ghf","application/vnd.groove-help","gim","application/vnd.groove-identity-message","grv","application/vnd.groove-injector","gtm","application/vnd.groove-tool-message","tpl","application/vnd.groove-tool-template","vcg","application/vnd.groove-vcard","hal","application/vnd.hal+xml","zmm","application/vnd.handheld-entertainment+xml","hbci","application/vnd.hbci","les","application/vnd.hhe.lesson-player","hpgl","application/vnd.hp-hpgl","hpid","application/vnd.hp-hpid","hps","application/vnd.hp-hps","jlt","application/vnd.hp-jlyt","pcl","application/vnd.hp-pcl","pclxl","application/vnd.hp-pclxl","sfd-hdstx","application/vnd.hydrostatix.sof-data","mpy","application/vnd.ibm.minipay","afp","application/vnd.ibm.modcap","list3820","application/vnd.ibm.modcap","listafp","application/vnd.ibm.modcap","irm","application/vnd.ibm.rights-management","sc","application/vnd.ibm.secure-container","icc","application/vnd.iccprofile","icm","application/vnd.iccprofile","igl","application/vnd.igloader","ivp","application/vnd.immervision-ivp","ivu","application/vnd.immervision-ivu","igm","application/vnd.insors.igm","xpw","application/vnd.intercon.formnet","xpx","application/vnd.intercon.formnet","i2g","application/vnd.intergeo","qbo","application/vnd.intu.qbo","qfx","application/vnd.intu.qfx","rcprofile","application/vnd.ipunplugged.rcprofile","irp","application/vnd.irepository.package+xml","xpr","application/vnd.is-xpr","fcs","application/vnd.isac.fcs","jam","application/vnd.jam","rms","application/vnd.jcp.javame.midlet-rms","jisp","application/vnd.jisp","joda","application/vnd.joost.joda-archive","ktz","application/vnd.kahootz","ktr","application/vnd.kahootz","karbon","application/vnd.kde.karbon","chrt","application/vnd.kde.kchart","kfo","application/vnd.kde.kformula","flw","application/vnd.kde.kivio","kon","application/vnd.kde.kontour","kpr","application/vnd.kde.kpresenter","kpt","application/vnd.kde.kpresenter","ksp","application/vnd.kde.kspread","kwd","application/vnd.kde.kword","kwt","application/vnd.kde.kword","htke","application/vnd.kenameaapp","kia","application/vnd.kidspiration","kne","application/vnd.kinar","knp","application/vnd.kinar","skp","application/vnd.koan","skd","application/vnd.koan","skm","application/vnd.koan","skt","application/vnd.koan","sse","application/vnd.kodak-descriptor","lasxml","application/vnd.las.las+xml","lbd","application/vnd.llamagraphics.life-balance.desktop","lbe","application/vnd.llamagraphics.life-balance.exchange+xml","123","application/vnd.lotus-1-2-3","apr","application/vnd.lotus-approach","pre","application/vnd.lotus-freelance","nsf","application/vnd.lotus-notes","org","application/vnd.lotus-organizer","scm","application/vnd.lotus-screencam","lwp","application/vnd.lotus-wordpro","portpkg","application/vnd.macports.portpkg","mcd","application/vnd.mcd","mc1","application/vnd.medcalcdata","cdkey","application/vnd.mediastation.cdkey","mwf","application/vnd.mfer","mfm","application/vnd.mfmp","flo","application/vnd.micrografx.flo","igx","application/vnd.micrografx.igx","mif","application/vnd.mif","daf","application/vnd.mobius.daf","dis","application/vnd.mobius.dis","mbk","application/vnd.mobius.mbk","mqy","application/vnd.mobius.mqy","msl","application/vnd.mobius.msl","plc","application/vnd.mobius.plc","txf","application/vnd.mobius.txf","mpn","application/vnd.mophun.application","mpc","application/vnd.mophun.certificate","xul","application/vnd.mozilla.xul+xml","cil","application/vnd.ms-artgalry","cab","application/vnd.ms-cab-compressed","xls","application/vnd.ms-excel","xla","application/vnd.ms-excel","xlc","application/vnd.ms-excel","xlm","application/vnd.ms-excel","xlt","application/vnd.ms-excel","xlw","application/vnd.ms-excel","xlam","application/vnd.ms-excel.addin.macroenabled.12","xlsb","application/vnd.ms-excel.sheet.binary.macroenabled.12","xlsm","application/vnd.ms-excel.sheet.macroenabled.12","xltm","application/vnd.ms-excel.template.macroenabled.12","eot","application/vnd.ms-fontobject","chm","application/vnd.ms-htmlhelp","ims","application/vnd.ms-ims","lrm","application/vnd.ms-lrm","thmx","application/vnd.ms-officetheme","cat","application/vnd.ms-pki.seccat","stl","application/vnd.ms-pki.stl","ppt","application/vnd.ms-powerpoint","pot","application/vnd.ms-powerpoint","pps","application/vnd.ms-powerpoint","ppam","application/vnd.ms-powerpoint.addin.macroenabled.12","pptm","application/vnd.ms-powerpoint.presentation.macroenabled.12","sldm","application/vnd.ms-powerpoint.slide.macroenabled.12","ppsm","application/vnd.ms-powerpoint.slideshow.macroenabled.12","potm","application/vnd.ms-powerpoint.template.macroenabled.12","mpp","application/vnd.ms-project","mpt","application/vnd.ms-project","docm","application/vnd.ms-word.document.macroenabled.12","dotm","application/vnd.ms-word.template.macroenabled.12","wps","application/vnd.ms-works","wcm","application/vnd.ms-works","wdb","application/vnd.ms-works","wks","application/vnd.ms-works","wpl","application/vnd.ms-wpl","xps","application/vnd.ms-xpsdocument","mseq","application/vnd.mseq","mus","application/vnd.musician","msty","application/vnd.muvee.style","taglet","application/vnd.mynfc","nlu","application/vnd.neurolanguage.nlu","ntf","application/vnd.nitf","nitf","application/vnd.nitf","nnd","application/vnd.noblenet-directory","nns","application/vnd.noblenet-sealer","nnw","application/vnd.noblenet-web","ngdat","application/vnd.nokia.n-gage.data","n-gage","application/vnd.nokia.n-gage.symbian.install","rpst","application/vnd.nokia.radio-preset","rpss","application/vnd.nokia.radio-presets","edm","application/vnd.novadigm.edm","edx","application/vnd.novadigm.edx","ext","application/vnd.novadigm.ext","odc","application/vnd.oasis.opendocument.chart","otc","application/vnd.oasis.opendocument.chart-template","odb","application/vnd.oasis.opendocument.database","odf","application/vnd.oasis.opendocument.formula","odft","application/vnd.oasis.opendocument.formula-template","odg","application/vnd.oasis.opendocument.graphics","otg","application/vnd.oasis.opendocument.graphics-template","odi","application/vnd.oasis.opendocument.image","oti","application/vnd.oasis.opendocument.image-template","odp","application/vnd.oasis.opendocument.presentation","otp","application/vnd.oasis.opendocument.presentation-template","ods","application/vnd.oasis.opendocument.spreadsheet","ots","application/vnd.oasis.opendocument.spreadsheet-template","odt","application/vnd.oasis.opendocument.text","odm","application/vnd.oasis.opendocument.text-master","ott","application/vnd.oasis.opendocument.text-template","oth","application/vnd.oasis.opendocument.text-web","xo","application/vnd.olpc-sugar","dd2","application/vnd.oma.dd2+xml","oxt","application/vnd.openofficeorg.extension","pptx","application/vnd.openxmlformats-officedocument.presentationml.presentation","sldx","application/vnd.openxmlformats-officedocument.presentationml.slide","ppsx","application/vnd.openxmlformats-officedocument.presentationml.slideshow","potx","application/vnd.openxmlformats-officedocument.presentationml.template","xlsx","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet","xltx","application/vnd.openxmlformats-officedocument.spreadsheetml.template","docx","application/vnd.openxmlformats-officedocument.wordprocessingml.document","dotx","application/vnd.openxmlformats-officedocument.wordprocessingml.template","mgp","application/vnd.osgeo.mapguide.package","dp","application/vnd.osgi.dp","esa","application/vnd.osgi.subsystem","pdb","application/vnd.palm","oprc","application/vnd.palm","pqa","application/vnd.palm","paw","application/vnd.pawaafile","str","application/vnd.pg.format","ei6","application/vnd.pg.osasli","efif","application/vnd.picsel","wg","application/vnd.pmi.widget","plf","application/vnd.pocketlearn","pbd","application/vnd.powerbuilder6","box","application/vnd.previewsystems.box","mgz","application/vnd.proteus.magazine","qps","application/vnd.publishare-delta-tree","ptid","application/vnd.pvi.ptid1","qxd","application/vnd.quark.quarkxpress","qwd","application/vnd.quark.quarkxpress","qwt","application/vnd.quark.quarkxpress","qxb","application/vnd.quark.quarkxpress","qxl","application/vnd.quark.quarkxpress","qxt","application/vnd.quark.quarkxpress","bed","application/vnd.realvnc.bed","mxl","application/vnd.recordare.musicxml","musicxml","application/vnd.recordare.musicxml+xml","cryptonote","application/vnd.rig.cryptonote","cod","application/vnd.rim.cod","rm","application/vnd.rn-realmedia","rmvb","application/vnd.rn-realmedia-vbr","link66","application/vnd.route66.link66+xml","st","application/vnd.sailingtracker.track","see","application/vnd.seemail","sema","application/vnd.sema","semd","application/vnd.semd","semf","application/vnd.semf","ifm","application/vnd.shana.informed.formdata","itp","application/vnd.shana.informed.formtemplate","iif","application/vnd.shana.informed.interchange","ipk","application/vnd.shana.informed.package","twd","application/vnd.simtech-mindmapper","twds","application/vnd.simtech-mindmapper","mmf","application/vnd.smaf","teacher","application/vnd.smart.teacher","sdkm","application/vnd.solent.sdkm+xml","sdkd","application/vnd.solent.sdkm+xml","dxp","application/vnd.spotfire.dxp","sfs","application/vnd.spotfire.sfs","sdc","application/vnd.stardivision.calc","sda","application/vnd.stardivision.draw","sdd","application/vnd.stardivision.impress","smf","application/vnd.stardivision.math","sdw","application/vnd.stardivision.writer","vor","application/vnd.stardivision.writer","sgl","application/vnd.stardivision.writer-global","smzip","application/vnd.stepmania.package","sm","application/vnd.stepmania.stepchart","sxc","application/vnd.sun.xml.calc","stc","application/vnd.sun.xml.calc.template","sxd","application/vnd.sun.xml.draw","std","application/vnd.sun.xml.draw.template","sxi","application/vnd.sun.xml.impress","sti","application/vnd.sun.xml.impress.template","sxm","application/vnd.sun.xml.math","sxw","application/vnd.sun.xml.writer","sxg","application/vnd.sun.xml.writer.global","stw","application/vnd.sun.xml.writer.template","sus","application/vnd.sus-calendar","susp","application/vnd.sus-calendar","svd","application/vnd.svd","sis","application/vnd.symbian.install","sisx","application/vnd.symbian.install","xsm","application/vnd.syncml+xml","bdm","application/vnd.syncml.dm+wbxml","xdm","application/vnd.syncml.dm+xml","tao","application/vnd.tao.intent-module-archive","pcap","application/vnd.tcpdump.pcap","cap","application/vnd.tcpdump.pcap","dmp","application/vnd.tcpdump.pcap","tmo","application/vnd.tmobile-livetv","tpt","application/vnd.trid.tpt","mxs","application/vnd.triscape.mxs","tra","application/vnd.trueapp","ufd","application/vnd.ufdl","ufdl","application/vnd.ufdl","utz","application/vnd.uiq.theme","umj","application/vnd.umajin","unityweb","application/vnd.unity","uoml","application/vnd.uoml+xml","vcx","application/vnd.vcx","vsd","application/vnd.visio","vss","application/vnd.visio","vst","application/vnd.visio","vsw","application/vnd.visio","vis","application/vnd.visionary","vsf","application/vnd.vsf","wbxml","application/vnd.wap.wbxml","wmlc","application/vnd.wap.wmlc","wmlsc","application/vnd.wap.wmlscriptc","wtb","application/vnd.webturbo","nbp","application/vnd.wolfram.player","wpd","application/vnd.wordperfect","wqd","application/vnd.wqd","stf","application/vnd.wt.stf","xar","application/vnd.xara","xfdl","application/vnd.xfdl","hvd","application/vnd.yamaha.hv-dic","hvs","application/vnd.yamaha.hv-script","hvp","application/vnd.yamaha.hv-voice","osf","application/vnd.yamaha.openscoreformat","osfpvg","application/vnd.yamaha.openscoreformat.osfpvg+xml","saf","application/vnd.yamaha.smaf-audio","spf","application/vnd.yamaha.smaf-phrase","cmp","application/vnd.yellowriver-custom-menu","zir","application/vnd.zul","zirz","application/vnd.zul","zaz","application/vnd.zzazz.deck+xml","vxml","application/voicexml+xml","wasm","application/wasm","wgt","application/widget","hlp","application/winhlp","wsdl","application/wsdl+xml","wspolicy","application/wspolicy+xml","7z","application/x-7z-compressed","abw","application/x-abiword","ace","application/x-ace-compressed","dmg","application/x-apple-diskimage","aab","application/x-authorware-bin","u32","application/x-authorware-bin","vox","application/x-authorware-bin","x32","application/x-authorware-bin","aam","application/x-authorware-map","aas","application/x-authorware-seg","bcpio","application/x-bcpio","torrent","application/x-bittorrent","blb","application/x-blorb","blorb","application/x-blorb","bz","application/x-bzip","bz2","application/x-bzip2","boz","application/x-bzip2","cbr","application/x-cbr","cb7","application/x-cbr","cba","application/x-cbr","cbt","application/x-cbr","cbz","application/x-cbr","vcd","application/x-cdlink","cfs","application/x-cfs-compressed","chat","application/x-chat","pgn","application/x-chess-pgn","nsc","application/x-conference","cpio","application/x-cpio","csh","application/x-csh","deb","application/x-debian-package","udeb","application/x-debian-package","dgc","application/x-dgc-compressed","dir","application/x-director","cct","application/x-director","cst","application/x-director","cxt","application/x-director","dcr","application/x-director","dxr","application/x-director","fgd","application/x-director","swa","application/x-director","w3d","application/x-director","wad","application/x-doom","ncx","application/x-dtbncx+xml","dtb","application/x-dtbook+xml","res","application/x-dtbresource+xml","dvi","application/x-dvi","evy","application/x-envoy","eva","application/x-eva","bdf","application/x-font-bdf","gsf","application/x-font-ghostscript","psf","application/x-font-linux-psf","pcf","application/x-font-pcf","snf","application/x-font-snf","pfa","application/x-font-type1","afm","application/x-font-type1","pfb","application/x-font-type1","pfm","application/x-font-type1","arc","application/x-freearc","spl","application/x-futuresplash","gca","application/x-gca-compressed","ulx","application/x-glulx","gnumeric","application/x-gnumeric","gramps","application/x-gramps-xml","gtar","application/x-gtar","hdf","application/x-hdf","install","application/x-install-instructions","iso","application/x-iso9660-image","jnlp","application/x-java-jnlp-file","latex","application/x-latex","lzh","application/x-lzh-compressed","lha","application/x-lzh-compressed","mie","application/x-mie","prc","application/x-mobipocket-ebook","mobi","application/x-mobipocket-ebook","application","application/x-ms-application","lnk","application/x-ms-shortcut","wmd","application/x-ms-wmd","wmz","application/x-ms-wmz","xbap","application/x-ms-xbap","mdb","application/x-msaccess","obd","application/x-msbinder","crd","application/x-mscardfile","clp","application/x-msclip","exe","application/x-msdownload","bat","application/x-msdownload","com","application/x-msdownload","dll","application/x-msdownload","msi","application/x-msdownload","mvb","application/x-msmediaview","m13","application/x-msmediaview","m14","application/x-msmediaview","wmf","application/x-msmetafile","emf","application/x-msmetafile","emz","application/x-msmetafile","mny","application/x-msmoney","pub","application/x-mspublisher","scd","application/x-msschedule","trm","application/x-msterminal","wri","application/x-mswrite","nc","application/x-netcdf","cdf","application/x-netcdf","nzb","application/x-nzb","p12","application/x-pkcs12","pfx","application/x-pkcs12","p7b","application/x-pkcs7-certificates","spc","application/x-pkcs7-certificates","p7r","application/x-pkcs7-certreqresp","rar","application/x-rar-compressed","ris","application/x-research-info-systems","sh","application/x-sh","shar","application/x-shar","swf","application/x-shockwave-flash","xap","application/x-silverlight-app","sql","application/x-sql","sit","application/x-stuffit","sitx","application/x-stuffitx","srt","application/x-subrip","sv4cpio","application/x-sv4cpio","sv4crc","application/x-sv4crc","t3","application/x-t3vm-image","gam","application/x-tads","tar","application/x-tar","tcl","application/x-tcl","tex","application/x-tex","tfm","application/x-tex-tfm","texinfo","application/x-texinfo","texi","application/x-texinfo","obj","application/x-tgif","ustar","application/x-ustar","src","application/x-wais-source","der","application/x-x509-ca-cert","crt","application/x-x509-ca-cert","fig","application/x-xfig","xlf","application/x-xliff+xml","xpi","application/x-xpinstall","xz","application/x-xz","z1","application/x-zmachine","z2","application/x-zmachine","z3","application/x-zmachine","z4","application/x-zmachine","z5","application/x-zmachine","z6","application/x-zmachine","z7","application/x-zmachine","z8","application/x-zmachine","xaml","application/xaml+xml","xdf","application/xcap-diff+xml","xenc","application/xenc+xml","xhtml","application/xhtml+xml","xht","application/xhtml+xml","xml","application/xml","xsl","application/xml","dtd","application/xml-dtd","xop","application/xop+xml","xpl","application/xproc+xml","xslt","application/xslt+xml","xspf","application/xspf+xml","mxml","application/xv+xml","xhvml","application/xv+xml","xvm","application/xv+xml","xvml","application/xv+xml","yang","application/yang","yin","application/yin+xml","zip","application/zip","aac","audio/aac","adp","audio/adpcm","au","audio/basic","snd","audio/basic","mid","audio/midi","kar","audio/midi","midi","audio/midi","rmi","audio/midi","m4a","audio/mp4","mp4a","audio/mp4","mp3","audio/mpeg","m2a","audio/mpeg","m3a","audio/mpeg","mp2","audio/mpeg","mp2a","audio/mpeg","mpga","audio/mpeg","ogg","audio/ogg","oga","audio/ogg","opus","audio/ogg","spx","audio/ogg","s3m","audio/s3m","sil","audio/silk","uva","audio/vnd.dece.audio","uvva","audio/vnd.dece.audio","eol","audio/vnd.digital-winds","dra","audio/vnd.dra","dts","audio/vnd.dts","dtshd","audio/vnd.dts.hd","lvp","audio/vnd.lucent.voice","pya","audio/vnd.ms-playready.media.pya","ecelp4800","audio/vnd.nuera.ecelp4800","ecelp7470","audio/vnd.nuera.ecelp7470","ecelp9600","audio/vnd.nuera.ecelp9600","rip","audio/vnd.rip","weba","audio/webm","aif","audio/x-aiff","aifc","audio/x-aiff","aiff","audio/x-aiff","caf","audio/x-caf","flac","audio/x-flac","mka","audio/x-matroska","m3u","audio/x-mpegurl","wax","audio/x-ms-wax","wma","audio/x-ms-wma","ram","audio/x-pn-realaudio","ra","audio/x-pn-realaudio","rmp","audio/x-pn-realaudio-plugin","wav","audio/x-wav","xm","audio/xm","cdx","chemical/x-cdx","cif","chemical/x-cif","cmdf","chemical/x-cmdf","cml","chemical/x-cml","csml","chemical/x-csml","xyz","chemical/x-xyz","ttc","font/collection","otf","font/otf","ttf","font/ttf","woff","font/woff","woff2","font/woff2","avif","image/avif","bmp","image/bmp","cgm","image/cgm","g3","image/g3fax","gif","image/gif","heic","image/heic","heif","image/heif","ief","image/ief","jpg","image/jpeg","jpe","image/jpeg","jpeg","image/jpeg","jxl","image/jxl","ktx","image/ktx","png","image/png","btif","image/prs.btif","sgi","image/sgi","svg","image/svg+xml","svgz","image/svg+xml","tiff","image/tiff","tif","image/tiff","psd","image/vnd.adobe.photoshop","uvi","image/vnd.dece.graphic","uvg","image/vnd.dece.graphic","uvvg","image/vnd.dece.graphic","uvvi","image/vnd.dece.graphic","djvu","image/vnd.djvu","djv","image/vnd.djvu","sub","image/vnd.dvb.subtitle","dwg","image/vnd.dwg","dxf","image/vnd.dxf","fbs","image/vnd.fastbidsheet","fpx","image/vnd.fpx","fst","image/vnd.fst","mmr","image/vnd.fujixerox.edmics-mmr","rlc","image/vnd.fujixerox.edmics-rlc","mdi","image/vnd.ms-modi","wdp","image/vnd.ms-photo","npx","image/vnd.net-fpx","wbmp","image/vnd.wap.wbmp","xif","image/vnd.xiff","webp","image/webp","3ds","image/x-3ds","ras","image/x-cmu-raster","cmx","image/x-cmx","fh","image/x-freehand","fh4","image/x-freehand","fh5","image/x-freehand","fh7","image/x-freehand","fhc","image/x-freehand","ico","image/x-icon","sid","image/x-mrsid-image","pcx","image/x-pcx","pic","image/x-pict","pct","image/x-pict","pnm","image/x-portable-anymap","pbm","image/x-portable-bitmap","pgm","image/x-portable-graymap","ppm","image/x-portable-pixmap","rgb","image/x-rgb","tga","image/x-tga","xbm","image/x-xbitmap","xpm","image/x-xpixmap","xwd","image/x-xwindowdump","eml","message/rfc822","mime","message/rfc822","gltf","model/gltf+json","glb","model/gltf-binary","igs","model/iges","iges","model/iges","msh","model/mesh","mesh","model/mesh","silo","model/mesh","dae","model/vnd.collada+xml","dwf","model/vnd.dwf","gdl","model/vnd.gdl","gtw","model/vnd.gtw","vtu","model/vnd.vtu","vrml","model/vrml","wrl","model/vrml","x3db","model/x3d+binary","x3dbz","model/x3d+binary","x3dv","model/x3d+vrml","x3dvz","model/x3d+vrml","x3d","model/x3d+xml","x3dz","model/x3d+xml","appcache","text/cache-manifest","ics","text/calendar","ifb","text/calendar","css","text/css","csv","text/csv","html","text/html","htm","text/html","js","text/javascript","mjs","text/javascript","md","text/markdown","markdown","text/markdown","n3","text/n3","txt","text/plain","conf","text/plain","def","text/plain","in","text/plain","list","text/plain","log","text/plain","text","text/plain","dsc","text/prs.lines.tag","rtx","text/richtext","sgml","text/sgml","sgm","text/sgml","tsv","text/tab-separated-values","t","text/troff","man","text/troff","me","text/troff","ms","text/troff","roff","text/troff","tr","text/troff","ttl","text/turtle","uri","text/uri-list","uris","text/uri-list","urls","text/uri-list","vcard","text/vcard","curl","text/vnd.curl","dcurl","text/vnd.curl.dcurl","mcurl","text/vnd.curl.mcurl","scurl","text/vnd.curl.scurl","fly","text/vnd.fly","flx","text/vnd.fmi.flexstor","gv","text/vnd.graphviz","3dml","text/vnd.in3d.3dml","spot","text/vnd.in3d.spot","jad","text/vnd.sun.j2me.app-descriptor","wml","text/vnd.wap.wml","wmls","text/vnd.wap.wmlscript","asm","text/x-asm","s","text/x-asm","c","text/x-c","cc","text/x-c","cpp","text/x-c","cxx","text/x-c","dic","text/x-c","h","text/x-c","hh","text/x-c","dart","text/x-dart","f","text/x-fortran","f77","text/x-fortran","f90","text/x-fortran","for","text/x-fortran","java","text/x-java-source","nfo","text/x-nfo","opml","text/x-opml","pas","text/x-pascal","p","text/x-pascal","etx","text/x-setext","sfv","text/x-sfv","uu","text/x-uuencode","vcs","text/x-vcalendar","vcf","text/x-vcard","3gp","video/3gpp","3g2","video/3gpp2","h261","video/h261","h263","video/h263","h264","video/h264","jpgv","video/jpeg","jpm","video/jpm","jpgm","video/jpm","mj2","video/mj2","mjp2","video/mj2","ts","video/mp2t","m2t","video/mp2t","m2ts","video/mp2t","mts","video/mp2t","mp4","video/mp4","mp4v","video/mp4","mpg4","video/mp4","mpg","video/mpeg","m1v","video/mpeg","m2v","video/mpeg","mpe","video/mpeg","mpeg","video/mpeg","ogv","video/ogg","mov","video/quicktime","qt","video/quicktime","uvh","video/vnd.dece.hd","uvvh","video/vnd.dece.hd","uvm","video/vnd.dece.mobile","uvvm","video/vnd.dece.mobile","uvp","video/vnd.dece.pd","uvvp","video/vnd.dece.pd","uvs","video/vnd.dece.sd","uvvs","video/vnd.dece.sd","uvv","video/vnd.dece.video","uvvv","video/vnd.dece.video","dvb","video/vnd.dvb.file","fvt","video/vnd.fvt","mxu","video/vnd.mpegurl","m4u","video/vnd.mpegurl","pyv","video/vnd.ms-playready.media.pyv","uvu","video/vnd.uvvu.mp4","uvvu","video/vnd.uvvu.mp4","viv","video/vnd.vivo","webm","video/webm","f4v","video/x-f4v","fli","video/x-fli","flv","video/x-flv","m4v","video/x-m4v","mkv","video/x-matroska","mk3d","video/x-matroska","mks","video/x-matroska","mng","video/x-mng","asf","video/x-ms-asf","asx","video/x-ms-asf","vob","video/x-ms-vob","wm","video/x-ms-wm","wmv","video/x-ms-wmv","wmx","video/x-ms-wmx","wvx","video/x-ms-wvx","avi","video/x-msvideo","movie","video/x-sgi-movie","smv","video/x-smv","ice","x-conference/x-cooltalk"],A.W("aV<a2,a2>"))
B.cq=new A.aV([34665,"exif",40965,"interop",34853,"gps"],A.W("aV<h,a2>"))
B.dg=new A.aM(2,"falseFloydSteinberg")
B.dh=new A.aM(3,"jarvisJudiceNinke")
B.di=new A.aM(4,"stucki")
B.dj=new A.aM(5,"burkes")
B.dk=new A.aM(6,"atkinson")
B.aS=s([0,0,0],t.a)
B.iM=s([B.aS,B.aS,B.aS],t.U)
B.iV=s([0.4375,1,0],t.a)
B.iU=s([0.1875,-1,1],t.a)
B.eM=s([0.3125,0,1],t.a)
B.jR=s([0.0625,1,1],t.a)
B.jr=s([B.iV,B.iU,B.eM,B.jR],t.U)
B.ht=s([0.375,1,0],t.a)
B.lo=s([0.375,0,1],t.a)
B.kY=s([0.25,1,1],t.a)
B.fr=s([B.ht,B.lo,B.kY],t.U)
B.dV=s([0.14583333333333334,1,0],t.a)
B.ji=s([0.10416666666666667,2,0],t.a)
B.c1=s([0.0625,-2,1],t.a)
B.jQ=s([0.10416666666666667,-1,1],t.a)
B.kS=s([0.14583333333333334,0,1],t.a)
B.il=s([0.10416666666666667,1,1],t.a)
B.c8=s([0.0625,2,1],t.a)
B.io=s([0.020833333333333332,-2,2],t.a)
B.hm=s([0.0625,-1,2],t.a)
B.kw=s([0.10416666666666667,0,2],t.a)
B.kF=s([0.0625,1,2],t.a)
B.i3=s([0.020833333333333332,2,2],t.a)
B.j1=s([B.dV,B.ji,B.c1,B.jQ,B.kS,B.il,B.c8,B.io,B.hm,B.kw,B.kF,B.i3],t.U)
B.ke=s([0.19047619047619047,1,0],t.a)
B.lk=s([0.09523809523809523,2,0],t.a)
B.eQ=s([0.047619047619047616,-2,1],t.a)
B.hg=s([0.09523809523809523,-1,1],t.a)
B.kV=s([0.19047619047619047,0,1],t.a)
B.i1=s([0.09523809523809523,1,1],t.a)
B.fL=s([0.047619047619047616,2,1],t.a)
B.l6=s([0.023809523809523808,-2,2],t.a)
B.kP=s([0.047619047619047616,-1,2],t.a)
B.lt=s([0.09523809523809523,0,2],t.a)
B.ha=s([0.047619047619047616,1,2],t.a)
B.kt=s([0.023809523809523808,2,2],t.a)
B.h4=s([B.ke,B.lk,B.eQ,B.hg,B.kV,B.i1,B.fL,B.l6,B.kP,B.lt,B.ha,B.kt],t.U)
B.l8=s([0.25,1,0],t.a)
B.bP=s([0.125,2,0],t.a)
B.bz=s([0.125,-1,1],t.a)
B.jL=s([0.25,0,1],t.a)
B.c2=s([0.125,1,1],t.a)
B.l3=s([B.l8,B.bP,B.c1,B.bz,B.jL,B.c2,B.c8],t.U)
B.ik=s([0.125,1,0],t.a)
B.hJ=s([0.125,0,1],t.a)
B.jz=s([0.125,0,2],t.a)
B.fq=s([B.ik,B.bP,B.bz,B.hJ,B.c2,B.jz],t.U)
B.ly=new A.aV([B.be,B.iM,B.aN,B.jr,B.dg,B.fr,B.dh,B.j1,B.di,B.h4,B.dj,B.l3,B.dk,B.fq],A.W("aV<aM,r<r<l>>>"))
B.dl=new A.aM(7,"bayer2x2")
B.dn=new A.aM(9,"bayer8x8")
B.jC=s([0,0.5],t.n)
B.jW=s([0.75,0.25],t.n)
B.fS=s([B.jC,B.jW],t.B)
B.hZ=s([0,0.5,0.125,0.625],t.n)
B.li=s([0.75,0.25,0.875,0.375],t.n)
B.jD=s([0.1875,0.6875,0.0625,0.5625],t.n)
B.i2=s([0.9375,0.4375,0.8125,0.3125],t.n)
B.eW=s([B.hZ,B.li,B.jD,B.i2],t.B)
B.hO=s([0,0.5,0.125,0.625,0.03125,0.53125,0.15625,0.65625],t.n)
B.fA=s([0.75,0.25,0.875,0.375,0.78125,0.28125,0.90625,0.40625],t.n)
B.ef=s([0.1875,0.6875,0.0625,0.5625,0.21875,0.71875,0.09375,0.59375],t.n)
B.fx=s([0.9375,0.4375,0.8125,0.3125,0.96875,0.46875,0.84375,0.34375],t.n)
B.ip=s([0.046875,0.546875,0.171875,0.671875,0.015625,0.515625,0.140625,0.640625],t.n)
B.eZ=s([0.796875,0.296875,0.921875,0.421875,0.765625,0.265625,0.890625,0.390625],t.n)
B.kv=s([0.234375,0.734375,0.109375,0.609375,0.203125,0.703125,0.078125,0.578125],t.n)
B.kZ=s([0.984375,0.484375,0.859375,0.359375,0.953125,0.453125,0.828125,0.328125],t.n)
B.fU=s([B.hO,B.fA,B.ef,B.fx,B.ip,B.eZ,B.kv,B.kZ],t.B)
B.cr=new A.aV([B.dl,B.fS,B.dm,B.eW,B.dn,B.fU],A.W("aV<aM,r<r<D>>>"))
B.cs=new A.aV([B.A,1,B.w,3,B.B,15,B.e,255,B.m,65535,B.R,4294967295,B.U,127,B.V,32767,B.W,2147483647,B.H,1,B.I,1,B.Q,1],A.W("aV<av,h>"))
B.lH=new A.hY(0,"none")
B.lI=new A.hY(4,"paeth")
B.aD=new A.bR(0,"invalid")
B.cy=new A.bR(1,"pbm")
B.cz=new A.bR(2,"pgm2")
B.cA=new A.bR(3,"pgm5")
B.lJ=new A.bR(4,"ppm3")
B.cB=new A.bR(5,"ppm6")
B.b0=new A.bR(6,"pbm4")
B.mz=new A.fe(0,"auto")
B.lO=new A.fe(3,"rgb4")
B.lP=new A.fe(4,"rgba4")
B.mA=new A.kK(1,"neural")
B.cG=new A.cl(0,0)
B.cH=new A.et([B.H,B.I,B.Q],A.W("et<av>"))
B.b2=new A.bb(0,"bilevel")
B.lY=new A.bb(1,"gray4bit")
B.lZ=new A.bb(2,"gray")
B.m_=new A.bb(3,"grayAlpha")
B.m0=new A.bb(4,"palette")
B.cK=new A.bb(5,"rgb")
B.m1=new A.bb(6,"rgba")
B.cL=new A.bb(7,"yCbCrSub")
B.aa=new A.bb(8,"generic")
B.m2=new A.bb(9,"invalid")
B.md=A.bu("h1")
B.me=A.bu("jf")
B.mf=A.bu("jw")
B.mg=A.bu("er")
B.mh=A.bu("cP")
B.mi=A.bu("jQ")
B.mj=A.bu("jR")
B.mk=A.bu("M")
B.ml=A.bu("il")
B.mm=A.bu("bD")
B.mn=A.bu("l1")
B.mo=A.bu("aZ")
B.mp=new A.ir(!1)
B.mq=new A.ir(!0)
B.aF=new A.dX(0,"undefined")
B.b7=new A.dX(1,"lossy")
B.aG=new A.dX(2,"lossless")
B.cR=new A.dX(3,"animated")
B.aH=new A.dY(0,"none")
B.mt=new A.dY(1,"partial")
B.mu=new A.dY(2,"full")
B.ab=new A.dY(3,"finish")
B.cU=new A.e2(0,"header")
B.mv=new A.e2(1,"blocks")
B.mw=new A.e2(2,"trailer")
B.cV=new A.e2(3,"done")
B.mx=new A.mf(null)})();(function staticFields(){$.m0=null
$.b_=A.j([],t.hf)
$.pb=null
$.oB=null
$.oA=null
$.qd=null
$.pZ=null
$.qm=null
$.mA=null
$.mJ=null
$.o1=null
$.m4=A.j([],A.W("q<r<M>?>"))
$.e5=null
$.fQ=null
$.fR=null
$.nS=!1
$.a7=B.a6
$.bv=A.pp("_config")
$.pY=null
$.nP=null
$.pn=!1
$.ue=A.j([A.oa(),A.xo(),A.xt(),A.xu(),A.xv(),A.xw(),A.xx(),A.xy(),A.xz(),A.xA(),A.xp(),A.xq(),A.xr(),A.xs(),A.oa(),A.oa()],A.W("q<h(h,bD,h)>"))
$.P=null
$.oK=A.pp("_eLut")})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal,r=hunkHelpers.lazy
s($,"xI","qs",()=>A.mD("_$dart_dartClosure"))
s($,"xH","od",()=>A.mD("_$dart_dartClosure_dartJSInterop"))
s($,"y9","qH",()=>A.dJ(0))
s($,"yJ","qV",()=>A.j([new J.hG()],A.W("q<ff>")))
s($,"xS","qv",()=>A.bU(A.l0({
toString:function(){return"$receiver$"}})))
s($,"xT","qw",()=>A.bU(A.l0({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"xU","qx",()=>A.bU(A.l0(null)))
s($,"xV","qy",()=>A.bU(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"xY","qB",()=>A.bU(A.l0(void 0)))
s($,"xZ","qC",()=>A.bU(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"xX","qA",()=>A.bU(A.pj(null)))
s($,"xW","qz",()=>A.bU(function(){try{null.$method$}catch(q){return q.message}}()))
s($,"y0","qE",()=>A.bU(A.pj(void 0)))
s($,"y_","qD",()=>A.bU(function(){try{(void 0).$method$}catch(q){return q.message}}()))
s($,"y8","oj",()=>A.uq())
s($,"yp","qQ",()=>A.dJ(4096))
s($,"yn","qO",()=>new A.mc().$0())
s($,"yo","qP",()=>new A.mb().$0())
s($,"yG","j3",()=>A.j_(B.mk))
s($,"yg","om",()=>A.dK(B.ee))
s($,"yf","mV",()=>A.dK(B.aX))
s($,"ye","qK",()=>A.dK(B.en))
s($,"yd","ol",()=>A.dK(B.ca))
s($,"ya","ok",()=>A.dK(B.fJ))
s($,"yh","on",()=>A.dK(B.he))
s($,"yc","qJ",()=>A.ke(B.ek))
s($,"yb","qI",()=>A.ke(B.ft))
s($,"ym","mW",()=>A.ke(B.hL))
s($,"yk","oo",()=>A.ke(B.hM))
s($,"yl","qN",()=>A.nK($.mW(),$.om(),257,286,15))
s($,"yj","qM",()=>A.nK($.oo(),$.mV(),0,30,15))
s($,"yi","qL",()=>A.nK(null,$.qK(),0,19,7))
s($,"xK","qu",()=>A.n8(B.lb,!1))
s($,"xJ","qt",()=>A.n8(B.jK,!1))
s($,"yL","mY",()=>{var q=null,p="ISOSpeed"
return A.ng([11,A.i("ProcessingSoftware",B.l,q),254,A.i("SubfileType",B.o,1),255,A.i("OldSubfileType",B.o,1),256,A.i("ImageWidth",B.o,1),257,A.i("ImageLength",B.o,1),258,A.i("BitsPerSample",B.k,1),259,A.i("Compression",B.k,1),262,A.i("PhotometricInterpretation",B.k,1),263,A.i("Thresholding",B.k,1),264,A.i("CellWidth",B.k,1),265,A.i("CellLength",B.k,1),266,A.i("FillOrder",B.k,1),269,A.i("DocumentName",B.l,q),270,A.i("ImageDescription",B.l,q),271,A.i("Make",B.l,q),272,A.i("Model",B.l,q),273,A.i("StripOffsets",B.o,q),274,A.i("Orientation",B.k,1),277,A.i("SamplesPerPixel",B.k,1),278,A.i("RowsPerStrip",B.o,1),279,A.i("StripByteCounts",B.o,1),280,A.i("MinSampleValue",B.k,1),281,A.i("MaxSampleValue",B.k,1),282,A.i("XResolution",B.v,1),283,A.i("YResolution",B.v,1),284,A.i("PlanarConfiguration",B.k,1),285,A.i("PageName",B.l,q),286,A.i("XPosition",B.v,1),287,A.i("YPosition",B.v,1),290,A.i("GrayResponseUnit",B.k,1),291,A.i("GrayResponseCurve",B.f,q),292,A.i("T4Options",B.f,q),293,A.i("T6Options",B.f,q),296,A.i("ResolutionUnit",B.k,1),297,A.i("PageNumber",B.k,2),300,A.i("ColorResponseUnit",B.f,q),301,A.i("TransferFunction",B.k,768),305,A.i("Software",B.l,q),306,A.i("DateTime",B.l,q),315,A.i("Artist",B.l,q),316,A.i("HostComputer",B.l,q),317,A.i("Predictor",B.k,1),318,A.i("WhitePoint",B.v,2),319,A.i("PrimaryChromaticities",B.v,6),320,A.i("ColorMap",B.k,q),321,A.i("HalftoneHints",B.k,2),322,A.i("TileWidth",B.o,1),323,A.i("TileLength",B.o,1),324,A.i("TileOffsets",B.o,q),325,A.i("TileByteCounts",B.o,q),326,A.i("BadFaxLines",B.f,q),327,A.i("CleanFaxData",B.f,q),328,A.i("ConsecutiveBadFaxLines",B.f,q),332,A.i("InkSet",B.f,q),333,A.i("InkNames",B.f,q),334,A.i("NumberofInks",B.f,q),336,A.i("DotRange",B.f,q),337,A.i("TargetPrinter",B.l,q),338,A.i("ExtraSamples",B.k,q),339,A.i("SampleFormat",B.k,1),340,A.i("SMinSampleValue",B.f,q),341,A.i("SMaxSampleValue",B.f,q),342,A.i("TransferRange",B.f,q),343,A.i("ClipPath",B.f,q),512,A.i("JPEGProc",B.f,q),513,A.i("JPEGInterchangeFormat",B.f,q),514,A.i("JPEGInterchangeFormatLength",B.f,q),529,A.i("YCbCrCoefficients",B.v,3),530,A.i("YCbCrSubSampling",B.k,1),531,A.i("YCbCrPositioning",B.k,1),532,A.i("ReferenceBlackWhite",B.v,6),700,A.i("ApplicationNotes",B.k,1),18246,A.i("Rating",B.k,1),33421,A.i("CFARepeatPatternDim",B.f,q),33422,A.i("CFAPattern",B.f,q),33423,A.i("BatteryLevel",B.f,q),33432,A.i("Copyright",B.l,q),33434,A.i("ExposureTime",B.v,1),33437,A.i("FNumber",B.v,q),33723,A.i("IPTC-NAA",B.o,1),34665,A.i("ExifOffset",B.f,q),34675,A.i("InterColorProfile",B.f,q),34850,A.i("ExposureProgram",B.k,1),34852,A.i("SpectralSensitivity",B.l,q),34853,A.i("GPSOffset",B.f,q),34855,A.i(p,B.o,1),34856,A.i("OECF",B.f,q),34864,A.i("SensitivityType",B.k,1),34866,A.i("RecommendedExposureIndex",B.o,1),34867,A.i(p,B.o,1),36864,A.i("ExifVersion",B.J,q),36867,A.i("DateTimeOriginal",B.l,q),36868,A.i("DateTimeDigitized",B.l,q),36880,A.i("OffsetTime",B.l,q),36881,A.i("OffsetTimeOriginal",B.l,q),36882,A.i("OffsetTimeDigitized",B.l,q),37121,A.i("ComponentsConfiguration",B.J,q),37122,A.i("CompressedBitsPerPixel",B.f,q),37377,A.i("ShutterSpeedValue",B.f,q),37378,A.i("ApertureValue",B.f,q),37379,A.i("BrightnessValue",B.f,q),37380,A.i("ExposureBiasValue",B.f,q),37381,A.i("MaxApertureValue",B.f,q),37382,A.i("SubjectDistance",B.f,q),37383,A.i("MeteringMode",B.f,q),37384,A.i("LightSource",B.f,q),37385,A.i("Flash",B.f,q),37386,A.i("FocalLength",B.f,q),37396,A.i("SubjectArea",B.f,q),37500,A.i("MakerNote",B.J,q),37510,A.i("UserComment",B.J,q),37520,A.i("SubSecTime",B.f,q),37521,A.i("SubSecTimeOriginal",B.f,q),37522,A.i("SubSecTimeDigitized",B.f,q),40091,A.i("XPTitle",B.f,q),40092,A.i("XPComment",B.f,q),40093,A.i("XPAuthor",B.f,q),40094,A.i("XPKeywords",B.f,q),40095,A.i("XPSubject",B.f,q),40960,A.i("FlashPixVersion",B.f,q),40961,A.i("ColorSpace",B.k,1),40962,A.i("ExifImageWidth",B.k,1),40963,A.i("ExifImageLength",B.k,1),40964,A.i("RelatedSoundFile",B.f,q),40965,A.i("InteroperabilityOffset",B.f,q),41483,A.i("FlashEnergy",B.f,q),41484,A.i("SpatialFrequencyResponse",B.f,q),41486,A.i("FocalPlaneXResolution",B.f,q),41487,A.i("FocalPlaneYResolution",B.f,q),41488,A.i("FocalPlaneResolutionUnit",B.f,q),41492,A.i("SubjectLocation",B.f,q),41493,A.i("ExposureIndex",B.f,q),41495,A.i("SensingMethod",B.f,q),41728,A.i("FileSource",B.f,q),41729,A.i("SceneType",B.f,q),41730,A.i("CVAPattern",B.f,q),41985,A.i("CustomRendered",B.f,q),41986,A.i("ExposureMode",B.f,q),41987,A.i("WhiteBalance",B.f,q),41988,A.i("DigitalZoomRatio",B.f,q),41989,A.i("FocalLengthIn35mmFilm",B.f,q),41990,A.i("SceneCaptureType",B.f,q),41991,A.i("GainControl",B.f,q),41992,A.i("Contrast",B.f,q),41993,A.i("Saturation",B.f,q),41994,A.i("Sharpness",B.f,q),41995,A.i("DeviceSettingDescription",B.f,q),41996,A.i("SubjectDistanceRange",B.f,q),42016,A.i("ImageUniqueID",B.f,q),42032,A.i("CameraOwnerName",B.l,q),42033,A.i("BodySerialNumber",B.l,q),42034,A.i("LensSpecification",B.f,q),42035,A.i("LensMake",B.l,q),42036,A.i("LensModel",B.l,q),42037,A.i("LensSerialNumber",B.l,q),42240,A.i("Gamma",B.v,1),50341,A.i("PrintIM",B.f,q),59932,A.i("Padding",B.f,q),59933,A.i("OffsetSchema",B.f,q),65e3,A.i("OwnerName",B.l,q),65001,A.i("SerialNumber",B.l,q)],t.p,A.W("ha"))})
s($,"yI","qU",()=>new A.hb(new WeakMap(),A.W("hb<il>")))
s($,"yE","or",()=>{var q,p=A.dJ(768),o=J.bN(256,t.p)
for(q=0;q<256;++q)o[q]=q
B.d.an(p,256,512,o)
B.d.ab(p,512,768,255)
return p})
s($,"xL","j1",()=>A.dK(A.j([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],t.t)))
r($,"y1","of",()=>A.dJ(511))
r($,"y2","og",()=>A.dJ(511))
r($,"y4","oh",()=>A.p5(2041))
r($,"y5","oi",()=>A.p5(225))
r($,"y3","mU",()=>A.dJ(766))
s($,"yH","fW",()=>new A.mm().$0())
s($,"y6","qF",()=>A.p4(0))
s($,"y7","qG",()=>A.oE(0,0,0,0))
s($,"yB","ay",()=>A.dJ(1))
s($,"yC","aL",()=>A.rG(B.d.gu($.ay()),0,null))
s($,"yu","ax",()=>A.t_(1))
s($,"yv","aK",()=>J.qW(B.F.gu($.ax()),0,null))
s($,"yw","V",()=>A.t1(1))
s($,"yy","ae",()=>J.qX(B.p.gu($.V()),0,null))
s($,"yx","cq",()=>A.rw(B.p.gu($.V())))
s($,"ys","j2",()=>A.p4(1))
s($,"yt","mX",()=>A.pk(B.u.gu($.j2()),0,null))
s($,"yq","op",()=>A.rV(1))
s($,"yr","qR",()=>A.pk(B.a2.gu($.op()),0,null))
s($,"yz","oq",()=>A.tw(1))
s($,"yA","qS",()=>{var q=$.oq()
return A.rx(q.gu(q))})
s($,"xM","mT",()=>new A.k8(A.j([],A.W("q<eN>"))))
r($,"xN","oe",()=>new A.k9())
s($,"yF","qT",()=>{var q=t.N
return new A.kd(A.E(q,q),A.j([],A.W("q<xO>")))})})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.cV,SharedArrayBuffer:A.cV,ArrayBufferView:A.eU,DataView:A.hQ,Float32Array:A.eP,Float64Array:A.eQ,Int16Array:A.eR,Int32Array:A.eS,Int8Array:A.eT,Uint16Array:A.eV,Uint32Array:A.eW,Uint8ClampedArray:A.eX,CanvasPixelArray:A.eX,Uint8Array:A.cW})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.al.$nativeSuperclassTag="ArrayBufferView"
A.fF.$nativeSuperclassTag="ArrayBufferView"
A.fG.$nativeSuperclassTag="ArrayBufferView"
A.cg.$nativeSuperclassTag="ArrayBufferView"
A.fH.$nativeSuperclassTag="ArrayBufferView"
A.fI.$nativeSuperclassTag="ArrayBufferView"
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
var s=A.wK
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
//# sourceMappingURL=native_executor.js.map
