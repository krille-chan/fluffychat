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
if(a[b]!==s){A.nM(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.j(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.nD(b)
return new s(c,this)}:function(){if(s===null)s=A.nD(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.nD(a).prototype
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
nK(a,b,c,d){return{i:a,p:b,e:c,x:d}},
ms(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.nG==null){A.we()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.e(A.oZ("Return interceptor for "+A.y(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.lQ
if(o==null)o=$.lQ=A.mr(n)
p=q[o]}if(p!=null)return p
p=A.wk(a)
if(p!=null)return p
if(typeof a=="function")return B.dE
s=Object.getPrototypeOf(a)
if(s==null)return B.ck
if(s===Object.prototype)return B.ck
if(typeof q=="function"){o=$.lQ
if(o==null)o=$.lQ=A.mr(n)
Object.defineProperty(q,o,{value:B.aZ,enumerable:false,writable:true,configurable:true})
return B.aZ}return B.aZ},
oC(a,b){if(a<0||a>4294967295)throw A.e(A.at(a,0,4294967295,"length",null))
return J.oD(new Array(a),b)},
ag(a,b){if(a<0||a>4294967295)throw A.e(A.at(a,0,4294967295,"length",null))
return J.oD(new Array(a),b)},
hE(a,b){if(a<0)throw A.e(A.aR("Length must be a non-negative integer: "+a,null))
return A.j(new Array(a),b.m("q<0>"))},
bM(a,b){if(a<0)throw A.e(A.aR("Length must be a non-negative integer: "+a,null))
return A.j(new Array(a),b.m("q<0>"))},
oD(a,b){var s=A.j(a,b.m("q<0>"))
s.$flags=1
return s},
rk(a,b){var s=t.bP
return J.qC(s.a(a),s.a(b))},
oE(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
rl(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.oE(r))break;++b}return b},
rm(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.oE(q))break}return b},
dj(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dD.prototype
return J.eK.prototype}if(typeof a=="string")return J.cO.prototype
if(a==null)return J.eJ.prototype
if(typeof a=="boolean")return J.hF.prototype
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bN.prototype
if(typeof a=="symbol")return J.dG.prototype
if(typeof a=="bigint")return J.dF.prototype
return a}if(a instanceof A.K)return a
return J.ms(a)},
af(a){if(typeof a=="string")return J.cO.prototype
if(a==null)return a
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bN.prototype
if(typeof a=="symbol")return J.dG.prototype
if(typeof a=="bigint")return J.dF.prototype
return a}if(a instanceof A.K)return a
return J.ms(a)},
aY(a){if(a==null)return a
if(Array.isArray(a))return J.q.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bN.prototype
if(typeof a=="symbol")return J.dG.prototype
if(typeof a=="bigint")return J.dF.prototype
return a}if(a instanceof A.K)return a
return J.ms(a)},
w9(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dD.prototype
return J.eK.prototype}if(a==null)return a
if(!(a instanceof A.K))return J.d9.prototype
return a},
wa(a){if(typeof a=="number")return J.dE.prototype
if(typeof a=="string")return J.cO.prototype
if(a==null)return a
if(!(a instanceof A.K))return J.d9.prototype
return a},
bs(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bN.prototype
if(typeof a=="symbol")return J.dG.prototype
if(typeof a=="bigint")return J.dF.prototype
return a}if(a instanceof A.K)return a
return J.ms(a)},
co(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.dj(a).Z(a,b)},
d(a,b){if(typeof b==="number")if(Array.isArray(a)||A.wj(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.aY(a).k(a,b)},
a_(a,b,c){return J.aY(a).i(a,b,c)},
o3(a,b,c){return J.bs(a).hu(a,b,c)},
o4(a,b,c){return J.bs(a).hv(a,b,c)},
qz(a,b,c){return J.bs(a).hw(a,b,c)},
qA(a,b,c){return J.bs(a).hx(a,b,c)},
mJ(a,b,c){return J.bs(a).hy(a,b,c)},
qB(a){return J.bs(a).hz(a)},
o5(a,b,c){return J.bs(a).dB(a,b,c)},
a2(a,b,c){return J.bs(a).hA(a,b,c)},
M(a){return J.bs(a).hB(a)},
C(a,b,c){return J.bs(a).cX(a,b,c)},
qC(a,b){return J.wa(a).bT(a,b)},
o6(a,b){return J.aY(a).bB(a,b)},
ed(a,b,c,d){return J.aY(a).a9(a,b,c,d)},
aP(a){return J.dj(a).gM(a)},
fX(a){return J.aY(a).gI(a)},
be(a){return J.af(a).gt(a)},
qD(a){return J.bs(a).gcD(a)},
qE(a){return J.dj(a).gaZ(a)},
mK(a){if(typeof a==="number")return a>0?1:a<0?-1:a
return J.w9(a).geH(a)},
qF(a,b,c){return J.aY(a).cp(a,b,c)},
qG(a,b){return J.aY(a).cd(a,b)},
mL(a,b,c){return J.aY(a).ce(a,b,c)},
qH(a,b){return J.aY(a).i6(a,b)},
ee(a){return J.dj(a).D(a)},
qI(a,b){return J.aY(a).ic(a,b)},
hs:function hs(){},
hF:function hF(){},
eJ:function eJ(){},
eL:function eL(){},
c9:function c9(){},
hT:function hT(){},
d9:function d9(){},
bN:function bN(){},
dF:function dF(){},
dG:function dG(){},
q:function q(a){this.$ti=a},
hD:function hD(){},
jJ:function jJ(a){this.$ti=a},
eg:function eg(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
dE:function dE(){},
dD:function dD(){},
eK:function eK(){},
cO:function cO(){}},A={mW:function mW(){},
rp(a){return new A.dH("Field '"+a+"' has been assigned during initialization.")},
jS(a){return new A.dH("Field '"+a+"' has not been initialized.")},
rq(a){return new A.dH("Field '"+a+"' has already been initialized.")},
bR(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
kD(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
iN(a,b,c){return a},
nH(a){var s,r
for(s=$.aX.length,r=0;r<s;++r)if(a===$.aX[r])return!0
return!1},
dU(a,b,c,d){A.d7(b,"start")
if(c!=null){A.d7(c,"end")
if(b>c)A.a1(A.at(b,0,c,"start",null))}return new A.fl(a,b,c,d.m("fl<0>"))},
rw(a,b,c,d){if(t.gt.b(a))return new A.cC(a,b,c.m("@<0>").am(d).m("cC<1,2>"))
return new A.bO(a,b,c.m("@<0>").am(d).m("bO<1,2>"))},
dC(){return new A.dT("No element")},
oB(){return new A.dT("Too few elements")},
lA:function lA(a){this.a=0
this.b=a},
dH:function dH(a){this.a=a},
ai:function ai(a){this.a=a},
kB:function kB(){},
B:function B(){},
aw:function aw(){},
fl:function fl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
cS:function cS(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bO:function bO(a,b,c){this.a=a
this.b=b
this.$ti=c},
cC:function cC(a,b,c){this.a=a
this.b=b
this.$ti=c},
eQ:function eQ(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
bl:function bl(a,b,c){this.a=a
this.b=b
this.$ti=c},
dc:function dc(a,b,c){this.a=a
this.b=b
this.$ti=c},
fz:function fz(a,b,c){this.a=a
this.b=b
this.$ti=c},
cD:function cD(a){this.$ti=a},
el:function el(a){this.$ti=a},
dd:function dd(a,b){this.a=a
this.$ti=b},
fA:function fA(a,b){this.a=a
this.$ti=b},
aB:function aB(){},
bT:function bT(){},
dV:function dV(){},
qV(){throw A.e(A.bq("Cannot modify constant Set"))},
q3(a){var s=A.q2(a)
if(s!=null)return s
return"minified:"+a},
wj(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.dX.b(a)},
y(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.ee(a)
return s},
fd(a){var s,r=$.oP
if(r==null)r=$.oP=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
t_(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.a(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
hX(a){var s,r,q,p
if(a instanceof A.K)return A.aF(A.aZ(a),null)
s=J.dj(a)
if(s===B.dB||s===B.dF||t.cx.b(a)){r=B.b1(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aF(A.aZ(a),null)},
oQ(a){var s,r,q
if(a==null||typeof a=="number"||A.m7(a))return J.ee(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aA)return a.D(0)
if(a instanceof A.ch)return a.ha(!0)
s=$.qy()
for(r=0;r<1;++r){q=s[r].nd(a)
if(q!=null)return q}return"Instance of '"+A.hX(a)+"'"},
oO(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
t0(a){var s,r,q,p=A.j([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.L)(a),++r){q=a[r]
if(!A.iM(q))throw A.e(A.c0(q))
if(q<=65535)B.c.C(p,q)
else if(q<=1114111){B.c.C(p,55296+(B.a.j(q-65536,10)&1023))
B.c.C(p,56320+(q&1023))}else throw A.e(A.c0(q))}return A.oO(p)},
oR(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.iM(q))throw A.e(A.c0(q))
if(q<0)throw A.e(A.c0(q))
if(q>65535)return A.t0(a)}return A.oO(a)},
t1(a,b,c){var s,r,q,p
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
rZ(a){var s=A.dN(a).getUTCFullYear()+0
return s},
rX(a){var s=A.dN(a).getUTCMonth()+1
return s},
rT(a){var s=A.dN(a).getUTCDate()+0
return s},
rU(a){var s=A.dN(a).getUTCHours()+0
return s},
rW(a){var s=A.dN(a).getUTCMinutes()+0
return s},
rY(a){var s=A.dN(a).getUTCSeconds()+0
return s},
rV(a){var s=A.dN(a).getUTCMilliseconds()+0
return s},
rS(a){var s=a.$thrownJsError
if(s==null)return null
return A.c2(s)},
oS(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a9(a,s)
a.$thrownJsError=s
s.stack=b.D(0)}},
iQ(a){throw A.e(A.c0(a))},
a(a,b){if(a==null)J.be(a)
throw A.e(A.mm(a,b))},
mm(a,b){var s,r="index"
if(!A.iM(b))return new A.bf(!0,b,r,null)
s=A.n(J.be(a))
if(b<0||b>=s)return A.jE(b,s,a,null,r)
return A.ni(b,r)},
w_(a,b,c){if(a<0||a>c)return A.at(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.at(b,a,c,"end",null)
return new A.bf(!0,b,"end",null)},
c0(a){return new A.bf(!0,a,null,null)},
e(a){return A.a9(a,new Error())},
a9(a,b){var s
if(a==null)a=new A.bA()
b.dartException=a
s=A.wA
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
wA(){return J.ee(this.dartException)},
a1(a,b){throw A.a9(a,b==null?new Error():b)},
b(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.a1(A.uP(a,b,c),s)},
uP(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.fn("'"+s+"': Cannot "+o+" "+l+k+n)},
L(a){throw A.e(A.aJ(a))},
bS(a){var s,r,q,p,o,n
a=A.wt(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.j([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.kP(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
kQ(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
oX(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
mY(a,b){var s=b==null,r=s?null:b.method
return new A.hJ(a,r,s?null:b.receiver)},
aO(a){var s
if(a==null)return new A.k6(a)
if(a instanceof A.em){s=a.a
return A.cm(a,s==null?A.iJ(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.cm(a,a.dartException)
return A.vH(a)},
cm(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
vH(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.a.j(r,16)&8191)===10)switch(q){case 438:return A.cm(a,A.mY(A.y(s)+" (Error "+q+")",null))
case 445:case 5007:A.y(s)
return A.cm(a,new A.f_())}}if(a instanceof TypeError){p=$.q8()
o=$.q9()
n=$.qa()
m=$.qb()
l=$.qe()
k=$.qf()
j=$.qd()
$.qc()
i=$.qh()
h=$.qg()
g=p.bL(s)
if(g!=null)return A.cm(a,A.mY(A.bD(s),g))
else{g=o.bL(s)
if(g!=null){g.method="call"
return A.cm(a,A.mY(A.bD(s),g))}else if(n.bL(s)!=null||m.bL(s)!=null||l.bL(s)!=null||k.bL(s)!=null||j.bL(s)!=null||m.bL(s)!=null||i.bL(s)!=null||h.bL(s)!=null){A.bD(s)
return A.cm(a,new A.f_())}}return A.cm(a,new A.ii(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.fi()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.cm(a,new A.bf(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.fi()
return a},
c2(a){var s
if(a instanceof A.em)return a.b
if(a==null)return new A.fO(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.fO(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
iT(a){if(a==null)return J.aP(a)
if(typeof a=="object")return A.fd(a)
return J.aP(a)},
vW(a){if(typeof a=="number")return B.b.gM(a)
if(a instanceof A.iF)return A.fd(a)
if(a instanceof A.ch)return a.gM(a)
return A.iT(a)},
pM(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
v5(a,b,c,d,e,f){t.Z.a(a)
switch(A.n(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.lD("Unsupported number of arguments for wrapped closure"))},
ea(a,b){var s=a.$identity
if(!!s)return s
s=A.vX(a,b)
a.$identity=s
return s},
vX(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.v5)},
qS(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.ia().constructor.prototype):Object.create(new A.dl(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.oe(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.qO(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.oe(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
qO(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.qL)}throw A.e("Error in functionType of tearoff")},
qP(a,b,c,d){var s=A.od
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
oe(a,b,c,d){if(c)return A.qR(a,b,d)
return A.qP(b.length,d,a,b)},
qQ(a,b,c,d){var s=A.od,r=A.qM
switch(b?-1:a){case 0:throw A.e(new A.i9("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
qR(a,b,c){var s,r
if($.ob==null)$.ob=A.oa("interceptor")
if($.oc==null)$.oc=A.oa("receiver")
s=b.length
r=A.qQ(s,c,a,b)
return r},
nD(a){return A.qS(a)},
qL(a,b){return A.fS(v.typeUniverse,A.aZ(a.a),b)},
od(a){return a.a},
qM(a){return a.b},
oa(a){var s,r,q,p=new A.dl("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.e(A.aR("Field name "+a+" not found.",null))},
mr(a){return v.getIsolateTag(a)},
yl(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
wk(a){var s,r,q,p,o,n=A.bD($.pR.$1(a)),m=$.mn[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.mw[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.pn($.pC.$2(a,n))
if(q!=null){m=$.mn[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.mw[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.my(s)
$.mn[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.mw[n]=s
return s}if(p==="-"){o=A.my(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.pY(a,s)
if(p==="*")throw A.e(A.oZ(n))
if(v.leafTags[n]===true){o=A.my(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.pY(a,s)},
pY(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.nK(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
my(a){return J.nK(a,!1,null,!!a.$iaU)},
wm(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.my(s)
else return J.nK(s,c,null,null)},
we(){if(!0===$.nG)return
$.nG=!0
A.wf()},
wf(){var s,r,q,p,o,n,m,l
$.mn=Object.create(null)
$.mw=Object.create(null)
A.wd()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.q_.$1(o)
if(n!=null){m=A.wm(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
wd(){var s,r,q,p,o,n,m=B.cV()
m=A.e7(B.cW,A.e7(B.cX,A.e7(B.b2,A.e7(B.b2,A.e7(B.cY,A.e7(B.cZ,A.e7(B.d_(B.b1),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.pR=new A.mt(p)
$.pC=new A.mu(o)
$.q_=new A.mv(n)},
e7(a,b){return a(b)||b},
vZ(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
wt(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
di:function di(a,b){this.a=a
this.b=b},
dn:function dn(){},
dp:function dp(a,b,c){this.a=a
this.b=b
this.$ti=c},
fF:function fF(a,b){this.a=a
this.$ti=b},
df:function df(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aS:function aS(a,b){this.a=a
this.$ti=b},
ek:function ek(){},
et:function et(a,b){this.a=a
this.$ti=b},
hr:function hr(){},
dB:function dB(a,b){this.a=a
this.$ti=b},
fh:function fh(){},
kP:function kP(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
f_:function f_(){},
hJ:function hJ(a,b,c){this.a=a
this.b=b
this.c=c},
ii:function ii(a){this.a=a},
k6:function k6(a){this.a=a},
em:function em(a,b){this.a=a
this.b=b},
fO:function fO(a){this.a=a
this.b=null},
aA:function aA(){},
h2:function h2(){},
h3:function h3(){},
ib:function ib(){},
ia:function ia(){},
dl:function dl(a,b){this.a=a
this.b=b},
i9:function i9(a){this.a=a},
bk:function bk(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
jW:function jW(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
cR:function cR(a,b){this.a=a
this.$ti=b},
Y:function Y(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
jX:function jX(a,b){this.a=a
this.$ti=b},
aq:function aq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cQ:function cQ(a,b){this.a=a
this.$ti=b},
eM:function eM(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cP:function cP(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
mt:function mt(a){this.a=a},
mu:function mu(a){this.a=a},
mv:function mv(a){this.a=a},
ch:function ch(){},
e1:function e1(){},
c(a){throw A.a9(A.jS(a),new Error())},
A(a){throw A.a9(A.rq(a),new Error())},
nM(a){throw A.a9(A.rp(a),new Error())},
p2(a){var s=new A.lB(a)
return s.b=s},
lB:function lB(a){this.a=a
this.b=null},
aE(a,b,c){},
p(a){var s,r,q
if(t.iy.b(a))return a
s=J.af(a)
r=A.J(s.gt(a),null,!1,t.z)
for(q=0;q<s.gt(a);++q)B.c.i(r,q,s.k(a,q))
return r},
rA(a,b,c){A.aE(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
rB(a){return new Float32Array(a)},
rC(a,b,c){A.aE(a,b,c)
c=B.a.T(a.byteLength-b,4)
return new Float32Array(a,b,c)},
rD(a,b,c){A.aE(a,b,c)
c=B.a.T(a.byteLength-b,2)
return new Int16Array(a,b,c)},
oJ(a){return new Int32Array(a)},
rE(a,b,c){A.aE(a,b,c)
c=B.a.T(a.byteLength-b,4)
return new Int32Array(a,b,c)},
oK(a){return new Int8Array(a)},
rF(a,b,c){A.aE(a,b,c)
return c==null?new Int8Array(a,b):new Int8Array(a,b,c)},
rG(a){return new Uint16Array(a)},
k4(a){return new Uint16Array(A.p(a))},
rH(a,b,c){A.aE(a,b,c)
c=B.a.T(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
rI(a){return new Uint32Array(a)},
rJ(a,b,c){A.aE(a,b,c)
if(c==null)c=B.a.T(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
dJ(a){return new Uint8Array(a)},
dK(a){return new Uint8Array(A.p(a))},
rK(a,b,c){A.aE(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
c_(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.mm(b,a))},
iK(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.e(A.w_(a,b,c))
if(b==null)return c
return b},
cT:function cT(){},
eW:function eW(){},
iG:function iG(a){this.a=a},
hN:function hN(){},
aj:function aj(){},
cb:function cb(){},
aV:function aV(){},
eR:function eR(){},
eS:function eS(){},
eT:function eT(){},
eU:function eU(){},
eV:function eV(){},
eX:function eX(){},
eY:function eY(){},
eZ:function eZ(){},
cU:function cU(){},
fI:function fI(){},
fJ:function fJ(){},
fK:function fK(){},
fL:function fL(){},
nj(a,b){var s=b.c
return s==null?b.c=A.fQ(a,"cG",[b.x]):s},
oV(a){var s=a.w
if(s===6||s===7)return A.oV(a.x)
return s===11||s===12},
t8(a){return a.as},
T(a){return A.m_(v.typeUniverse,a,!1)},
wh(a,b){var s,r,q,p,o
if(a==null)return null
s=b.y
r=a.Q
if(r==null)r=a.Q=new Map()
q=b.as
p=r.get(q)
if(p!=null)return p
o=A.cj(v.typeUniverse,a.x,s,0)
r.set(q,o)
return o},
cj(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cj(a1,s,a3,a4)
if(r===s)return a2
return A.pc(a1,r,!0)
case 7:s=a2.x
r=A.cj(a1,s,a3,a4)
if(r===s)return a2
return A.pb(a1,r,!0)
case 8:q=a2.y
p=A.e5(a1,q,a3,a4)
if(p===q)return a2
return A.fQ(a1,a2.x,p)
case 9:o=a2.x
n=A.cj(a1,o,a3,a4)
m=a2.y
l=A.e5(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.nt(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.e5(a1,j,a3,a4)
if(i===j)return a2
return A.pd(a1,k,i)
case 11:h=a2.x
g=A.cj(a1,h,a3,a4)
f=a2.y
e=A.vD(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.pa(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.e5(a1,d,a3,a4)
o=a2.x
n=A.cj(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.nu(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.e(A.fZ("Attempted to substitute unexpected RTI kind "+a0))}},
e5(a,b,c,d){var s,r,q,p,o=b.length,n=A.m2(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cj(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
vE(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.m2(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cj(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
vD(a,b,c,d){var s,r=b.a,q=A.e5(a,r,c,d),p=b.b,o=A.e5(a,p,c,d),n=b.c,m=A.vE(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.ix()
s.a=q
s.b=o
s.c=m
return s},
j(a,b){a[v.arrayRti]=b
return a},
mg(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.wc(s)
return a.$S()}return null},
wg(a,b){var s
if(A.oV(b))if(a instanceof A.aA){s=A.mg(a)
if(s!=null)return s}return A.aZ(a)},
aZ(a){if(a instanceof A.K)return A.m(a)
if(Array.isArray(a))return A.ak(a)
return A.nz(J.dj(a))},
ak(a){var s=a[v.arrayRti],r=t.dG
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
m(a){var s=a.$ti
return s!=null?s:A.nz(a)},
nz(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.v1(a,s)},
v1(a,b){var s=a instanceof A.aA?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.ut(v.typeUniverse,s.name)
b.$ccache=r
return r},
wc(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.m_(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
wb(a){return A.c1(A.m(a))},
nF(a){var s=A.mg(a)
return A.c1(s==null?A.aZ(a):s)},
nB(a){var s
if(a instanceof A.ch)return A.w3(a.$r,a.fu())
s=a instanceof A.aA?A.mg(a):null
if(s!=null)return s
if(t.aJ.b(a))return J.qE(a).a
if(Array.isArray(a))return A.ak(a)
return A.aZ(a)},
c1(a){var s=a.r
return s==null?a.r=new A.iF(a):s},
w3(a,b){var s,r,q=b,p=q.length
if(p===0)return t.aK
if(0>=p)return A.a(q,0)
s=A.fS(v.typeUniverse,A.nB(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.pf(v.typeUniverse,s,A.nB(q[r]))}return A.fS(v.typeUniverse,s,a)},
bt(a){return A.c1(A.m_(v.typeUniverse,a,!1))},
v0(a){var s=this
s.b=A.vB(s)
return s.b(a)},
vB(a){var s,r,q,p,o
if(a===t.K)return A.vb
if(A.dk(a))return A.vf
s=a.w
if(s===6)return A.uX
if(s===1)return A.pt
if(s===7)return A.v6
r=A.vA(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.dk)){a.f="$i"+q
if(q==="r")return A.v9
if(a===t.m)return A.v8
return A.ve}}else if(s===10){p=A.vZ(a.x,a.y)
o=p==null?A.pt:p
return o==null?A.iJ(o):o}return A.uV},
vA(a){if(a.w===8){if(a===t.p)return A.iM
if(a===t.V||a===t.q)return A.va
if(a===t.N)return A.vd
if(a===t.y)return A.m7}return null},
v_(a){var s=this,r=A.uU
if(A.dk(s))r=A.uD
else if(s===t.K)r=A.iJ
else if(A.ec(s)){r=A.uW
if(s===t.I)r=A.uB
else if(s===t.jv)r=A.pn
else if(s===t.fU)r=A.uz
else if(s===t.jh)r=A.pm
else if(s===t.jX)r=A.uA
else if(s===t.mU)r=A.uC}else if(s===t.p)r=A.n
else if(s===t.N)r=A.bD
else if(s===t.y)r=A.pl
else if(s===t.q)r=A.nv
else if(s===t.V)r=A.iI
else if(s===t.m)r=A.bC
s.a=r
return s.a(a)},
uV(a){var s=this
if(a==null)return A.ec(s)
return A.pT(v.typeUniverse,A.wg(a,s),s)},
uX(a){if(a==null)return!0
return this.x.b(a)},
ve(a){var s,r=this
if(a==null)return A.ec(r)
s=r.f
if(a instanceof A.K)return!!a[s]
return!!J.dj(a)[s]},
v9(a){var s,r=this
if(a==null)return A.ec(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.K)return!!a[s]
return!!J.dj(a)[s]},
v8(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.K)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
ps(a){if(typeof a=="object"){if(a instanceof A.K)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
uU(a){var s=this
if(a==null){if(A.ec(s))return a}else if(s.b(a))return a
throw A.a9(A.pp(a,s),new Error())},
uW(a){var s=this
if(a==null||s.b(a))return a
throw A.a9(A.pp(a,s),new Error())},
pp(a,b){return new A.e3("TypeError: "+A.p3(a,A.aF(b,null)))},
vT(a,b,c,d){if(A.pT(v.typeUniverse,a,b))return a
throw A.a9(A.ul("The type argument '"+A.aF(a,null)+"' is not a subtype of the type variable bound '"+A.aF(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
p3(a,b){return A.je(a)+": type '"+A.aF(A.nB(a),null)+"' is not a subtype of type '"+b+"'"},
ul(a){return new A.e3("TypeError: "+a)},
bb(a,b){return new A.e3("TypeError: "+A.p3(a,b))},
v6(a){var s=this
return s.x.b(a)||A.nj(v.typeUniverse,s).b(a)},
vb(a){return a!=null},
iJ(a){if(a!=null)return a
throw A.a9(A.bb(a,"Object"),new Error())},
vf(a){return!0},
uD(a){return a},
pt(a){return!1},
m7(a){return!0===a||!1===a},
pl(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a9(A.bb(a,"bool"),new Error())},
uz(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a9(A.bb(a,"bool?"),new Error())},
iI(a){if(typeof a=="number")return a
throw A.a9(A.bb(a,"double"),new Error())},
uA(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a9(A.bb(a,"double?"),new Error())},
iM(a){return typeof a=="number"&&Math.floor(a)===a},
n(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a9(A.bb(a,"int"),new Error())},
uB(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a9(A.bb(a,"int?"),new Error())},
va(a){return typeof a=="number"},
nv(a){if(typeof a=="number")return a
throw A.a9(A.bb(a,"num"),new Error())},
pm(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a9(A.bb(a,"num?"),new Error())},
vd(a){return typeof a=="string"},
bD(a){if(typeof a=="string")return a
throw A.a9(A.bb(a,"String"),new Error())},
pn(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a9(A.bb(a,"String?"),new Error())},
bC(a){if(A.ps(a))return a
throw A.a9(A.bb(a,"JSObject"),new Error())},
uC(a){if(a==null)return a
if(A.ps(a))return a
throw A.a9(A.bb(a,"JSObject?"),new Error())},
pw(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aF(a[q],b)
return s},
vm(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.pw(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aF(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
pq(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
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
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aF(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aF(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aF(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aF(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aF(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aF(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aF(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aF(a.x,b)+">"
if(l===8){p=A.vG(a.x)
o=a.y
return o.length>0?p+("<"+A.pw(o,b)+">"):p}if(l===10)return A.vm(a,b)
if(l===11)return A.pq(a,b,null)
if(l===12)return A.pq(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
vG(a){var s=A.q2(a)
if(s!=null)return s
return"minified:"+a},
uu(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
ut(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.m_(a,b,!1)
else if(typeof m=="number"){s=m
r=A.fR(a,5,"#")
q=A.m2(s)
for(p=0;p<s;++p)q[p]=r
o=A.fQ(a,b,q)
n[b]=o
return o}else return m},
us(a,b){return A.ph(a.tR,b)},
ur(a,b){return A.ph(a.eT,b)},
m_(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.pe(a,null,b,!1)
r.set(b,s)
return s},
fS(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.pe(a,b,c,!0)
q.set(c,r)
return r},
pf(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.nt(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
pe(a,b,c,d){return A.ui(A.uc(a,b,c,d))},
ci(a,b){b.a=A.v_
b.b=A.v0
return b},
fR(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.bp(null,null)
s.w=b
s.as=c
r=A.ci(a,s)
a.eC.set(c,r)
return r},
pc(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.up(a,b,r,c)
a.eC.set(r,s)
return s},
up(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.dk(b))if(!(b===t.b||b===t.v))if(s!==6)r=s===7&&A.ec(b.x)
if(r)return b
else if(s===1)return t.b}q=new A.bp(null,null)
q.w=6
q.x=b
q.as=c
return A.ci(a,q)},
pb(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.un(a,b,r,c)
a.eC.set(r,s)
return s},
un(a,b,c,d){var s,r
if(d){s=b.w
if(A.dk(b)||b===t.K)return b
else if(s===1)return A.fQ(a,"cG",[b])
else if(b===t.b||b===t.v)return t.gK}r=new A.bp(null,null)
r.w=7
r.x=b
r.as=c
return A.ci(a,r)},
uq(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.bp(null,null)
s.w=13
s.x=b
s.as=q
r=A.ci(a,s)
a.eC.set(q,r)
return r},
fP(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
um(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
fQ(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.fP(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.bp(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.ci(a,r)
a.eC.set(p,q)
return q},
nt(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.fP(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.bp(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.ci(a,o)
a.eC.set(q,n)
return n},
pd(a,b,c){var s,r,q="+"+(b+"("+A.fP(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.bp(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.ci(a,s)
a.eC.set(q,r)
return r},
pa(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.fP(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.fP(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.um(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.bp(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.ci(a,p)
a.eC.set(r,o)
return o},
nu(a,b,c,d){var s,r=b.as+("<"+A.fP(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.uo(a,b,c,r,d)
a.eC.set(r,s)
return s},
uo(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.m2(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cj(a,b,r,0)
m=A.e5(a,c,r,0)
return A.nu(a,n,m,c!==m)}}l=new A.bp(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.ci(a,l)},
uc(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
ui(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.ue(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.p7(a,r,l,k,!1)
else if(q===46)r=A.p7(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.dh(a.u,a.e,k.pop()))
break
case 94:k.push(A.uq(a.u,k.pop()))
break
case 35:k.push(A.fR(a.u,5,"#"))
break
case 64:k.push(A.fR(a.u,2,"@"))
break
case 126:k.push(A.fR(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.ug(a,k)
break
case 38:A.uf(a,k)
break
case 63:p=a.u
k.push(A.pc(p,A.dh(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.pb(p,A.dh(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.ud(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.p8(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.uj(a.u,a.e,o)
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
return A.dh(a.u,a.e,m)},
ue(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
p7(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.uu(s,o.x)[p]
if(n==null)A.a1('No "'+p+'" in "'+A.t8(o)+'"')
d.push(A.fS(s,o,n))}else d.push(p)
return m},
ug(a,b){var s,r=a.u,q=A.p6(a,b),p=b.pop()
if(typeof p=="string")b.push(A.fQ(r,p,q))
else{s=A.dh(r,a.e,p)
switch(s.w){case 11:b.push(A.nu(r,s,q,a.n))
break
default:b.push(A.nt(r,s,q))
break}}},
ud(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.p6(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.dh(p,a.e,o)
q=new A.ix()
q.a=s
q.b=n
q.c=m
b.push(A.pa(p,r,q))
return
case-4:b.push(A.pd(p,b.pop(),s))
return
default:throw A.e(A.fZ("Unexpected state under `()`: "+A.y(o)))}},
uf(a,b){var s=b.pop()
if(0===s){b.push(A.fR(a.u,1,"0&"))
return}if(1===s){b.push(A.fR(a.u,4,"1&"))
return}throw A.e(A.fZ("Unexpected extended operation "+A.y(s)))},
p6(a,b){var s=b.splice(a.p)
A.p8(a.u,a.e,s)
a.p=b.pop()
return s},
dh(a,b,c){if(typeof c=="string")return A.fQ(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.uh(a,b,c)}else return c},
p8(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.dh(a,b,c[s])},
uj(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.dh(a,b,c[s])},
uh(a,b,c){var s,r,q=b.w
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
throw A.e(A.fZ("Bad index "+c+" for "+b.D(0)))},
pT(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.ae(a,b,null,c,null)
r.set(c,s)}return s},
ae(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.dk(d))return!0
s=b.w
if(s===4)return!0
if(A.dk(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.ae(a,c[b.x],c,d,e))return!0
q=d.w
p=t.b
if(b===p||b===t.v){if(q===7)return A.ae(a,b,c,d.x,e)
return d===p||d===t.v||q===6}if(d===t.K){if(s===7)return A.ae(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.ae(a,b.x,c,d,e))return!1
return A.ae(a,A.nj(a,b),c,d,e)}if(s===6)return A.ae(a,p,c,d,e)&&A.ae(a,b.x,c,d,e)
if(q===7){if(A.ae(a,b,c,d.x,e))return!0
return A.ae(a,b,c,A.nj(a,d),e)}if(q===6)return A.ae(a,b,c,p,e)||A.ae(a,b,c,d.x,e)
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
if(!A.ae(a,j,c,i,e)||!A.ae(a,i,e,j,c))return!1}return A.pr(a,b.x,c,d.x,e)}if(q===11){if(b===t.dY)return!0
if(p)return!1
return A.pr(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.v7(a,b,c,d,e)}if(o&&q===10)return A.vc(a,b,c,d,e)
return!1},
pr(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.ae(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.ae(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.ae(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.ae(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.ae(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
v7(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.fS(a,b,r[o])
return A.pk(a,p,null,c,d.y,e)}return A.pk(a,b.y,null,c,d.y,e)},
pk(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.ae(a,b[s],d,e[s],f))return!1
return!0},
vc(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.ae(a,r[s],c,q[s],e))return!1
return!0},
ec(a){var s=a.w,r=!0
if(!(a===t.b||a===t.v))if(!A.dk(a))if(s!==6)r=s===7&&A.ec(a.x)
return r},
dk(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
ph(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
m2(a){return a>0?new Array(a):v.typeUniverse.sEA},
bp:function bp(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
ix:function ix(){this.c=this.b=this.a=null},
iF:function iF(a){this.a=a},
iv:function iv(){},
e3:function e3(a){this.a=a},
u6(){var s,r,q
if(self.scheduleImmediate!=null)return A.vO()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.ea(new A.lx(s),1)).observe(r,{childList:true})
return new A.lw(s,r,q)}else if(self.setImmediate!=null)return A.vP()
return A.vQ()},
u7(a){self.scheduleImmediate(A.ea(new A.ly(t.M.a(a)),0))},
u8(a){self.setImmediate(A.ea(new A.lz(t.M.a(a)),0))},
u9(a){t.M.a(a)
A.uk(0,a)},
uk(a,b){var s=new A.lW()
s.j1(a,b)
return s},
vi(a){return new A.ir(new A.ah($.a6,a.m("ah<0>")),a.m("ir<0>"))},
uG(a,b){a.$2(0,null)
b.b=!0
return b.a},
ye(a,b){A.uH(a,b)},
uF(a,b){b.eq(a)},
uE(a,b){b.er(A.aO(a),A.c2(a))},
uH(a,b){var s,r,q=new A.m4(b),p=new A.m5(b)
if(a instanceof A.ah)a.h9(q,p,t.z)
else{s=t.z
if(a instanceof A.ah)a.i7(q,p,s)
else{r=new A.ah($.a6,t.c)
r.a=8
r.c=a
r.h9(q,p,s)}}},
vJ(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.a6
return r.fW(r,t.lD.a(new A.me(s)),t.w,t.p,t.z)},
iZ(a){var s
if(t.C.b(a)){s=a.gcI()
if(s!=null)return s}return B.af},
v2(a,b){var s=$.a6
if(s===B.a5)return null
s.kf(s,a,b)
return null},
v3(a,b){if($.a6!==B.a5)A.v2(a,b)
if(b==null)if(t.C.b(a)){b=a.gcI()
if(b==null){A.oS(a,B.af)
b=B.af}}else b=B.af
else if(t.C.b(a))A.oS(a,b)
return new A.b_(a,b)},
nn(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.c;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.t9()
b.dR(new A.b_(new A.bf(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.fQ(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.du()
b.de(n.a)
A.dZ(b,p)
return}b.a^=2
o=b.b
o.cS(o,new A.lH(n,b))},
dZ(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.u,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.fF(d,m.a,m.b)}return}q.a=b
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
h=$.a6
if(h!==i)$.a6=i
else h=null
d=d.c
if((d&15)===8)new A.lL(q,e,n).$0()
else if(o){if((d&1)!==0)new A.lK(q,j).$0()}else if((d&2)!==0)new A.lJ(e,q).$0()
if(h!=null)$.a6=h
d=q.c
if(d instanceof A.ah){p=q.a.$ti
p=p.m("cG<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.dv(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.nn(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.dv(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
vn(a,b){var s=t.Y
if(s.b(a))return b.fW(b,s.a(a),t.z,t.K,t.l)
s=t.W
if(s.b(a))return b.fX(b,s.a(a),t.z,t.K)
throw A.e(A.mN(a,"onError",u.c))},
vk(){var s,r
for(s=$.e4;s!=null;s=$.e4){$.fU=null
r=s.b
$.e4=r
if(r==null)$.fT=null
s.a.$0()}},
vC(){$.nA=!0
try{A.vk()}finally{$.fU=null
$.nA=!1
if($.e4!=null)$.nV().$1(A.pD())}},
px(a){var s=new A.is(a),r=$.fT
if(r==null){$.e4=$.fT=s
if(!$.nA)$.nV().$1(A.pD())}else $.fT=r.b=s},
vz(a){var s,r,q,p=$.e4
if(p==null){A.px(a)
$.fU=$.fT
return}s=new A.is(a)
r=$.fU
if(r==null){s.b=p
$.e4=$.fU=s}else{q=r.b
s.b=q
$.fU=r.b=s
if(q==null)$.fT=s}},
xs(a,b){A.iN(a,"stream",t.K)
return new A.iD(b.m("iD<0>"))},
vu(a,b){A.vz(new A.ma(a,b))},
vv(a,b){if(B.a5!==a)b=a.mc(b,t.w)
A.px(b)},
lx:function lx(a){this.a=a},
lw:function lw(a,b,c){this.a=a
this.b=b
this.c=c},
ly:function ly(a){this.a=a},
lz:function lz(a){this.a=a},
lW:function lW(){},
lX:function lX(a,b){this.a=a
this.b=b},
ir:function ir(a,b){this.a=a
this.b=!1
this.$ti=b},
m4:function m4(a){this.a=a},
m5:function m5(a){this.a=a},
me:function me(a){this.a=a},
b_:function b_(a,b){this.a=a
this.b=b},
it:function it(){},
fB:function fB(a,b){this.a=a
this.$ti=b},
de:function de(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
ah:function ah(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
lE:function lE(a,b){this.a=a
this.b=b},
lI:function lI(a,b){this.a=a
this.b=b},
lH:function lH(a,b){this.a=a
this.b=b},
lG:function lG(a,b){this.a=a
this.b=b},
lF:function lF(a,b){this.a=a
this.b=b},
lL:function lL(a,b,c){this.a=a
this.b=b
this.c=c},
lM:function lM(a,b){this.a=a
this.b=b},
lN:function lN(a){this.a=a},
lK:function lK(a,b){this.a=a
this.b=b},
lJ:function lJ(a,b){this.a=a
this.b=b},
is:function is(a){this.a=a
this.b=null},
iD:function iD(a){this.$ti=a},
lu:function lu(){},
lv:function lv(a,b,c){this.a=a
this.b=b
this.c=c},
ma:function ma(a,b){this.a=a
this.b=b},
p4(a,b){var s=a[b]
return s===a?null:s},
np(a,b,c){if(c==null)a[b]=a
else a[b]=c},
no(){var s=Object.create(null)
A.np(s,"<non-identifier-key>",s)
delete s["<non-identifier-key>"]
return s},
rr(a,b){return new A.bk(a.m("@<0>").am(b).m("bk<1,2>"))},
mZ(a,b,c){return b.m("@<0>").am(c).m("jV<1,2>").a(A.pM(a,new A.bk(b.m("@<0>").am(c).m("bk<1,2>"))))},
I(a,b){return new A.bk(a.m("@<0>").am(b).m("bk<1,2>"))},
rs(a){return new A.dg(a.m("dg<0>"))},
n_(a){return new A.dg(a.m("dg<0>"))},
nr(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
eN(a,b,c){var s=A.rr(b,c)
a.bK(0,new A.jY(s,b,c))
return s},
rt(a,b){var s=A.rs(b)
s.ck(0,a)
return s},
n0(a){var s,r
if(A.nH(a))return"{...}"
s=new A.fj("")
try{r={}
B.c.C($.aX,a)
s.a+="{"
r.a=!0
a.bK(0,new A.k1(r,s))
s.a+="}"}finally{if(0>=$.aX.length)return A.a($.aX,-1)
$.aX.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
ru(a){return 8},
rv(a){var s
a=(a<<1>>>0)-1
for(;;a=s){s=(a&a-1)>>>0
if(s===0)return a}},
fC:function fC(){},
e_:function e_(a){var _=this
_.a=0
_.e=_.d=_.c=_.b=null
_.$ti=a},
fD:function fD(a,b){this.a=a
this.$ti=b},
fE:function fE(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
dg:function dg(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
iA:function iA(a){this.a=a
this.b=null},
fG:function fG(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
jY:function jY(a,b,c){this.a=a
this.b=b
this.c=c},
H:function H(){},
ar:function ar(){},
k1:function k1(a,b){this.a=a
this.b=b},
eO:function eO(a,b){var _=this
_.a=a
_.d=_.c=_.b=0
_.$ti=b},
fH:function fH(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.$ti=e},
cf:function cf(){},
fN:function fN(){},
uw(a,b,c){var s,r,q,p,o=c-b
if(o<=4096)s=$.qt()
else s=new Uint8Array(o)
for(r=0;r<o;++r){q=b+r
if(!(q<a.length))return A.a(a,q)
p=a[q]
if((p&255)!==p)p=255
s[r]=p}return s},
uv(a,b,c,d){var s=a?$.qs():$.qr()
if(s==null)return null
if(0===c&&d===b.length)return A.pg(s,b)
return A.pg(s,b.subarray(c,d))},
pg(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
ux(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
m1:function m1(){},
m0:function m0(){},
lZ:function lZ(){},
lY:function lY(){},
dm:function dm(){},
h7:function h7(){},
h9:function h9(){},
hK:function hK(){},
jU:function jU(){},
jT:function jT(a){this.a=a},
ij:function ij(){},
ik:function ik(a){this.a=a},
iH:function iH(a){this.a=a
this.b=16
this.c=0},
wi(a){var s=A.t_(a,null)
if(s!=null)return s
throw A.e(A.mR(a,null,null))},
qY(a,b){a=A.a9(a,new Error())
if(a==null)a=A.iJ(a)
a.stack=b.D(0)
throw a},
J(a,b,c,d){var s,r=c?J.hE(a,d):J.oC(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
dI(a,b,c){var s,r,q=A.j([],c.m("q<0>"))
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.L)(a),++r)B.c.C(q,c.a(a[r]))
if(b)return q
q.$flags=1
return q},
t(a,b){var s,r
if(Array.isArray(a))return A.j(a.slice(0),b.m("q<0>"))
s=A.j([],b.m("q<0>"))
for(r=J.fX(a);r.E();)B.c.C(s,r.gR())
return s},
oH(a,b,c){var s,r=J.hE(a,c)
for(s=0;s<a;++s)B.c.i(r,s,b.$1(s))
return r},
fk(a,b,c){var s,r,q,p,o
A.d7(b,"start")
s=c==null
r=!s
if(r){q=c-b
if(q<0)throw A.e(A.at(c,b,null,"end",null))
if(q===0)return""}if(Array.isArray(a)){p=a
o=p.length
if(s)c=o
return A.oR(b>0||c<o?p.slice(b,c):p)}if(t.hD.b(a))return A.ta(a,b,c)
if(r)a=J.qH(a,c)
if(b>0)a=J.qG(a,b)
s=A.t(a,t.p)
return A.oR(s)},
ta(a,b,c){var s=a.length
if(b>=s)return""
return A.t1(a,b,c==null||c>s?s:c)},
oW(a,b,c){var s=J.fX(b)
if(!s.E())return a
if(c.length===0){do a+=A.y(s.gR())
while(s.E())}else{a+=A.y(s.gR())
while(s.E())a=a+c+A.y(s.gR())}return a},
t9(){return A.c2(new Error())},
qW(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
oh(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
h8(a){if(a>=10)return""+a
return"0"+a},
je(a){if(typeof a=="number"||A.m7(a)||a==null)return J.ee(a)
if(typeof a=="string")return JSON.stringify(a)
return A.oQ(a)},
qZ(a,b){A.iN(a,"error",t.K)
A.iN(b,"stackTrace",t.l)
A.qY(a,b)},
fZ(a){return new A.fY(a)},
aR(a,b){return new A.bf(!1,null,b,a)},
mN(a,b,c){return new A.bf(!0,a,b,c)},
t7(a){var s=null
return new A.bQ(s,s,!1,s,s,a)},
ni(a,b){return new A.bQ(null,null,!0,a,b,"Value not in range")},
at(a,b,c,d,e){return new A.bQ(b,c,!0,a,d,"Invalid value")},
bo(a,b,c){if(0>a||a>c)throw A.e(A.at(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.at(b,a,c,"end",null))
return b}return c},
d7(a,b){if(a<0)throw A.e(A.at(a,0,null,b,null))
return a},
jE(a,b,c,d,e){return new A.hq(b,!0,a,e,"Index out of range")},
rh(a,b,c){if(0>a||a>=b)throw A.e(A.jE(a,b,c,null,"index"))
return a},
bq(a){return new A.fn(a)},
oZ(a){return new A.ih(a)},
kC(a){return new A.dT(a)},
aJ(a){return new A.h5(a)},
mR(a,b,c){return new A.bv(a,b,c)},
rj(a,b,c){var s,r
if(A.nH(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.j([],t.s)
B.c.C($.aX,a)
try{A.vg(a,s)}finally{if(0>=$.aX.length)return A.a($.aX,-1)
$.aX.pop()}r=A.oW(b,t.e7.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
jI(a,b,c){var s,r
if(A.nH(a))return b+"..."+c
s=new A.fj(b)
B.c.C($.aX,a)
try{r=s
r.a=A.oW(r.a,a,", ")}finally{if(0>=$.aX.length)return A.a($.aX,-1)
$.aX.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
vg(a,b){var s,r,q,p,o,n,m,l=a.gI(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.E())return
s=A.y(l.gR())
B.c.C(b,s)
k+=s.length+2;++j}if(!l.E()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gR();++j
if(!l.E()){if(j<=4){B.c.C(b,A.y(p))
return}r=A.y(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gR();++j
for(;l.E();p=o,o=n){n=l.gR();++j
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
k7(a,b,c,d){var s
if(B.G===c){s=J.aP(a)
b=J.aP(b)
return A.kD(A.bR(A.bR($.iX(),s),b))}if(B.G===d){s=J.aP(a)
b=J.aP(b)
c=J.aP(c)
return A.kD(A.bR(A.bR(A.bR($.iX(),s),b),c))}s=J.aP(a)
b=J.aP(b)
c=J.aP(c)
d=J.aP(d)
d=A.kD(A.bR(A.bR(A.bR(A.bR($.iX(),s),b),c),d))
return d},
o(a){var s,r,q=$.iX()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.L)(a),++r)q=A.bR(q,J.aP(a[r]))
return A.kD(q)},
cB:function cB(a,b,c){this.a=a
this.b=b
this.c=c},
lC:function lC(){},
Z:function Z(){},
fY:function fY(a){this.a=a},
bA:function bA(){},
bf:function bf(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bQ:function bQ(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
hq:function hq(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
fn:function fn(a){this.a=a},
ih:function ih(a){this.a=a},
dT:function dT(a){this.a=a},
h5:function h5(a){this.a=a},
hP:function hP(){},
fi:function fi(){},
lD:function lD(a){this.a=a},
bv:function bv(a,b,c){this.a=a
this.b=b
this.c=c},
f:function f(){},
ca:function ca(a,b,c){this.a=a
this.b=b
this.$ti=c},
as:function as(){},
K:function K(){},
iE:function iE(){},
fj:function fj(a){this.a=a},
hb:function hb(a,b){this.a=a
this.$ti=b},
k5:function k5(a){this.a=a},
uM(a,b,c){t.Z.a(a)
if(A.n(c)>=1)return a.$1(b)
return a.$0()},
pv(a){return a==null||A.m7(a)||typeof a=="number"||typeof a=="string"||t.jx.b(a)||t.D.b(a)||t.nn.b(a)||t.m6.b(a)||t.hM.b(a)||t.k.b(a)||t.Q.b(a)||t.pk.b(a)||t.kI.b(a)||t.lo.b(a)||t.fW.b(a)},
nI(a){if(A.pv(a))return a
return new A.mx(new A.e_(t.mp)).$1(a)},
wr(a,b){var s=new A.ah($.a6,b.m("ah<0>")),r=new A.fB(s,b.m("fB<0>"))
a.then(A.ea(new A.mz(r,b),1),A.ea(new A.mA(r),1))
return s},
pu(a){return a==null||typeof a==="boolean"||typeof a==="number"||typeof a==="string"||a instanceof Int8Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int16Array||a instanceof Uint16Array||a instanceof Int32Array||a instanceof Uint32Array||a instanceof Float32Array||a instanceof Float64Array||a instanceof ArrayBuffer||a instanceof DataView},
pJ(a){if(A.pu(a))return a
return new A.ml(new A.e_(t.mp)).$1(a)},
mx:function mx(a){this.a=a},
mz:function mz(a,b){this.a=a
this.b=b},
mA:function mA(a){this.a=a},
ml:function ml(a){this.a=a},
mT(a,b){var s=new A.js()
s.iJ(a,b)
return s},
js:function js(){this.a=$
this.b=0
this.c=2147483647},
eE:function eE(a,b){this.a=a
this.b=b},
eD:function eD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.r=_.f=_.e=0
_.w=d
_.x=null
_.y=0},
e2:function e2(a,b){this.a=a
this.b=b},
lt:function lt(){},
m3:function m3(){},
qX(a,b,c,d,e){var s=A.nq(),r=A.nq(),q=A.nq(),p=new Uint16Array(16),o=new Uint32Array(573),n=new Uint8Array(573)
s=new A.jb(a,d,s,r,q,p,o,n)
s.kF(c,b,e)
s.k5(B.ab)
return s},
oi(a,b,c,d){var s,r=b*2,q=a.length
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
nq(){return new A.lP()},
ua(a,b,c){var s,r,q,p,o,n,m,l=new Uint16Array(16)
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
n=A.ub(n,m)
a.$flags&2&&A.b(a)
if(!(o<q))return A.a(a,o)
a[o]=n}},
ub(a,b){var s,r=0
do{s=A.aN(a,1)
r=(r|a&1)<<1>>>0
if(--b,b>0){a=s
continue}else break}while(!0)
return A.aN(r,1)},
p5(a){var s,r
if(a<256){s=$.nW()
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]}else{s=$.nW()
r=256+A.aN(a,7)
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}return s},
ns(a,b,c,d,e){return new A.lV(a,b,c,d,e)},
aN(a,b){if(a>=0)return B.a.aK(a,b)
else return B.a.aK(a,b)+B.a.P(2,(~b>>>0)+65536&65535)},
dY:function dY(a,b){this.a=a
this.b=b},
jb:function jb(a,b,c,d,e,f,g,h){var _=this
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
_.bm=_.b2=_.bW=_.co=_.bJ=_.aY=_.bI=_.y2=_.y1=_.xr=$},
ba:function ba(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
lP:function lP(){this.c=this.b=this.a=$},
lV:function lV(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
jF:function jF(a,b){var _=this
_.a=a
_.b=null
_.c=b
_.f=!1
_.w=_.r=0},
aQ(a){return new A.ef(a,null,null)},
mM(a){return new A.iY(a,null,null)},
ef:function ef(a,b,c){this.a=a
this.b=b
this.c=c},
iY:function iY(a,b,c){this.a=a
this.b=b
this.c=c},
eh:function eh(a,b){this.a=a
this.b=b},
oy(a){return new A.cL(new A.iu(a,0,new Uint8Array(65536),B.U),0,null,B.U)},
oz(a,b,c){return new A.cL(a.b,a.c+b,c,a.a)},
cL:function cL(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=0
_.a=d},
iu:function iu(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.r=_.f=_.e=0
_.w=!1
_.a=d},
mV(a,b,c,d){var s=new A.dA(b)
s.eU(a,b,c,d)
return s},
dA:function dA(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
cM:function cM(){},
rL(a,b){var s=b==null?32768:b
return new A.hR(new Uint8Array(s),a)},
hR:function hR(a,b){this.b=0
this.c=a
this.a=b},
f0:function f0(){},
o7(a,b,c){var s,r,q,p,o,n,m
if(b<1||b>9||c<1||c>9)throw A.e(new A.j0("BlurHash components must be between 1 and 9."))
s=a.aI(B.e)
r=J.bM(c,t.fh)
for(q=t.O,p=0;p<c;++p)r[p]=A.J(b,new A.bE(0,0,0),!1,q)
for(o=0;o<c;++o)for(q=o===0,n=0;n<b;++n){m=n===0&&q?1:2
if(!(o<r.length))return A.a(r,o)
B.c.i(r[o],n,A.vl(s,n,o,m))}q=A.uR(r)
if(0>=r.length)return A.a(r,0)
return new A.j_(q)},
uR(a){var s,r,q,p,o,n,m,l=a.length
if(0>=l)return A.a(a,0)
s=a[0].length
r=A.J(s*l,new A.bE(0,0,0),!1,t.O)
for(q=0,p=0;p<l;++p)for(o=0;o<s;++o,q=n){n=q+1
if(!(p<a.length))return A.a(a,p)
m=a[p]
if(!(o<m.length))return A.a(m,o)
B.c.i(r,q,m[o])}return A.uS(r,s,l)},
uS(a,b,c){var s,r,q,p,o,n,m,l,k=B.c.ghS(a),j=A.dU(a,1,null,A.ak(a).c).n9(0),i=A.iP(b-1+(c-1)*9,1)
if(j.length!==0){s=A.ak(j)
r=Math.max(0,Math.min(82,B.b.b3(new A.bl(j,s.m("D(1)").a(A.vR()),s.m("bl<1,D>")).n5(0,B.cT)*166-0.5)))
q=(r+1)/166
i+=A.iP(r,1)}else{i+=A.iP(0,1)
q=1}i+=A.iP((A.nJ(k.a)<<16>>>0)+(A.nJ(k.b)<<8>>>0)+A.nJ(k.c),4)
for(s=j.length,p=0;p<j.length;j.length===s||(0,A.L)(j),++p,i=l){o=j[p]
n=o.a/q
m=o.b/q
l=o.c/q
l=i+A.iP(B.b.b3(Math.max(0,Math.min(18,Math.pow(Math.abs(n),0.5)*J.mK(n)*9+9.5)))*19*19+B.b.b3(Math.max(0,Math.min(18,Math.pow(Math.abs(m),0.5)*J.mK(m)*9+9.5)))*19+B.b.b3(Math.max(0,Math.min(18,Math.pow(Math.abs(l),0.5)*J.mK(l)*9+9.5))),2)}return i.charCodeAt(0)==0?i:i},
vj(a){t.O.a(a)
return Math.max(Math.abs(a.a),Math.max(Math.abs(a.b),Math.abs(a.c)))},
vl(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=null,i=0,h=0,g=0
if(a.gae()>=3)for(s=a.a,s=s.gI(s),r=3.141592653589793*c,q=3.141592653589793*b;s.E();){p=s.gR()
o=p.gb7()
n=a.a
n=n==null?j:n.a
if(n==null)n=0
n=Math.cos(q*o/n)
o=p.gb4()
m=a.a
m=m==null?j:m.b
if(m==null)m=0
l=d*n*Math.cos(r*o/m)
i+=l*A.mB(A.n(p.gu()))
h+=l*A.mB(A.n(p.gA()))
g+=l*A.mB(A.n(p.gB()))}else for(s=a.a,s=s.gI(s),r=3.141592653589793*c,q=3.141592653589793*b;s.E();){p=s.gR()
o=p.gb7()
n=a.a
n=n==null?j:n.a
if(n==null)n=0
n=Math.cos(q*o/n)
o=p.gb4()
m=a.a
m=m==null?j:m.b
if(m==null)m=0
m=d*n*Math.cos(r*o/m)*A.mB(A.n(p.gu()))
i+=m
h+=m
g+=m}k=1/(a.gN()*a.gJ())
return new A.bE(i*k,h*k,g*k)},
j_:function j_(a){this.a=a},
j0:function j0(a){this.a=a},
mB(a){var s=a/255
if(s<=0.04045)return s/12.92
return Math.pow((s+0.055)/1.055,2.4)},
nJ(a){var s=B.b.G(a,0,1)
if(s<=0.0031308)return B.b.h(s*12.92*255+0.5)
return B.b.h((1.055*Math.pow(s,0.4166666666666667)-0.055)*255+0.5)},
bE:function bE(a,b,c){this.a=a
this.b=b
this.c=c},
j8:function j8(a,b){this.a=a
this.b=b},
W:function W(a){this.a=-1
this.b=a},
cp:function cp(a){this.a=a},
qT(a,b,c,d){var s=new Float32Array(4)
s[0]=a
s[1]=b
s[2]=c
s[3]=d
return new A.cq(s)},
cq:function cq(a){this.a=a},
cr:function cr(a){this.a=a},
cs:function cs(a){this.a=a},
ct:function ct(a){this.a=a},
cu:function cu(a){this.a=a},
cw:function cw(a,b){this.a=a
this.b=b},
cx:function cx(a){this.a=a},
cy:function cy(a,b){this.a=a
this.b=b},
cz:function cz(a){this.a=a},
cA:function cA(a,b){this.a=a
this.b=b},
qU(a,b,c){var s=new A.ei(new Uint8Array(3))
s.iD(a,b,c)
return s},
of(a,b,c,d){var s=new A.cv(new Uint8Array(4))
s.iE(a,b,c,d)
return s},
bg:function bg(a){this.a=a},
ei:function ei(a){this.a=a},
cv:function cv(a){this.a=a},
ej:function ej(a){this.a=a},
h6:function h6(a){this.a=a},
eb(a,b,c){var s
if(b===c)return a
switch(b.a){case 0:if(a===0)s=0
else{s=B.cj.k(0,c)
s.toString}return s
case 1:switch(c.a){case 0:return a===0?0:1
case 1:return a
case 2:return a*5
case 3:return a*75
case 4:return a*21845
case 5:return a*1431655765
case 6:return a*42
case 7:return a*10922
case 8:return a*715827882
case 9:case 10:case 11:return a/3}break
case 2:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.j(A.n(a),1)
case 2:return a
case 3:return a*17
case 4:return a*4369
case 5:return a*286331153
case 6:return a*8
case 7:return a*2184
case 8:return a*143165576
case 9:case 10:case 11:return a/3}break
case 3:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.j(A.n(a),6)
case 2:return B.a.j(A.n(a),4)
case 3:return a
case 4:return a*257
case 5:return a*16843009
case 6:return B.a.j(A.n(a),1)
case 7:return a*128
case 8:return a*8421504
case 9:case 10:case 11:return a/255}break
case 4:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.j(A.n(a),14)
case 2:return B.a.j(A.n(a),12)
case 3:return B.a.j(A.n(a),8)
case 4:return a
case 5:return A.n(a)<<8>>>0
case 6:return B.a.j(A.n(a),9)
case 7:return B.a.j(A.n(a),1)
case 8:return a*524296
case 9:case 10:case 11:return a/65535}break
case 5:switch(c.a){case 0:return a===0?0:1
case 1:return B.a.j(A.n(a),30)
case 2:return B.a.j(A.n(a),28)
case 3:return B.a.j(A.n(a),24)
case 4:return B.a.j(A.n(a),16)
case 5:return a
case 6:return B.a.j(A.n(a),25)
case 7:return B.a.j(A.n(a),17)
case 8:return B.a.j(A.n(a),1)
case 9:case 10:case 11:return a/4294967295}break
case 6:switch(c.a){case 0:return a===0?0:1
case 1:return a<=0?0:B.a.j(A.n(a),5)
case 2:return a<=0?0:B.a.j(A.n(a),3)
case 3:return a<=0?0:A.n(a)<<1>>>0
case 4:return a<=0?0:A.n(a)*516
case 5:return a<=0?0:A.n(a)*33818640
case 6:return a
case 7:return a*258
case 8:return a*16909320
case 9:case 10:case 11:return a/127}break
case 7:switch(c.a){case 0:return a===0?0:1
case 1:return a<=0?0:B.a.j(A.n(a),15)
case 2:return a<=0?0:B.a.j(A.n(a),11)
case 3:return a<=0?0:B.a.j(A.n(a),7)
case 4:return a<=0?0:A.n(a)<<1>>>0
case 5:return a<=0?0:A.n(a)*131076
case 6:return B.a.j(A.n(a),8)
case 7:return a
case 8:return A.n(a)*65538
case 9:case 10:case 11:return a/32767}break
case 8:switch(c.a){case 0:return a===0?0:1
case 1:return a<=0?0:B.a.j(A.n(a),29)
case 2:return a<=0?0:B.a.j(A.n(a),27)
case 3:return a<=0?0:B.a.j(A.n(a),23)
case 4:return a<=0?0:B.a.j(A.n(a),16)
case 5:return a<=0?0:A.n(a)<<1>>>0
case 6:return B.a.j(A.n(a),24)
case 7:return B.a.j(A.n(a),16)
case 8:return a
case 9:case 10:case 11:return a/2147483647}break
case 9:case 10:case 11:switch(c.a){case 0:return a===0?0:1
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
en(a){var s,r=new A.bF(A.I(t.N,t.P))
r.iK(a)
s=a.b
if(s!=null)r.b=new Uint8Array(A.p(s))
return r},
mO(a){var s=new A.bF(A.I(t.N,t.P))
s.bC(a)
return s},
bF:function bF(a){this.b=null
this.c=0
this.a=a},
iw:function iw(a,b){this.a=a
this.b=b},
i(a,b,c){return new A.ha(a,b)},
ha:function ha(a,b){this.a=a
this.b=b},
b1:function b1(a){this.a=a},
jy:function jy(a){this.a=a},
oo(a){var s=new A.aT(A.I(t.p,t.r),new A.b1(A.I(t.N,t.P)))
s.hJ(a)
return s},
aT:function aT(a,b){this.a=a
this.b=b},
jz:function jz(a){this.a=a},
jA:function jA(a){this.a=a},
rd(a){var s=new Uint16Array(1)
s[0]=a
return new A.bL(s)},
ov(a,b){var s=new A.bL(new Uint16Array(b))
s.iP(a,b)
return s},
jB(a){var s=new Uint32Array(1)
s[0]=a
return new A.b2(s)},
oq(a,b){var s=new A.b2(new Uint32Array(b))
s.iM(a,b)
return s},
or(a,b){var s,r=J.bM(b,t.i)
for(s=0;s<b;++s)r[s]=new A.b6(a.l(),a.l())
return new A.bw(r)},
ou(a,b){var s=new A.bK(new Int16Array(b))
s.iO(a,b)
return s},
os(a,b){var s=new A.bJ(new Int32Array(b))
s.iN(a,b)
return s},
ot(a,b){var s,r,q,p,o=J.bM(b,t.i)
for(s=0;s<b;++s){r=a.l()
q=$.U()
q.$flags&2&&A.b(q)
q[0]=r
r=$.ab()
if(0>=r.length)return A.a(r,0)
p=r[0]
q[0]=a.l()
o[s]=new A.b6(p,r[0])}return new A.by(o)},
ow(a,b){var s=new A.c6(new Float32Array(b))
s.iQ(a,b)
return s},
op(a,b){var s=new A.c5(new Float64Array(b))
s.iL(a,b)
return s},
am:function am(a,b){this.a=a
this.b=b},
a7:function a7(){},
bj:function bj(a){this.a=a},
cI:function cI(a){this.a=a},
bL:function bL(a){this.a=a},
b2:function b2(a){this.a=a},
bw:function bw(a){this.a=a},
bx:function bx(a){this.a=a},
bK:function bK(a){this.a=a},
bJ:function bJ(a){this.a=a},
by:function by(a){this.a=a},
c6:function c6(a){this.a=a},
c5:function c5(a){this.a=a},
c7:function c7(a){this.a=a},
cJ:function cJ(a){this.a=a},
pL(c7,c8,c9,d0,d1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6=null
if(c7.gaz())c7=c7.dC(c7.gae())
if(c8===B.b7)return c9.eC(c7)
if(B.ci.ab(c8))return A.w0(c7,c9,c8,d1)
s=B.lh.k(0,c8)
s.toString
r=c7.gJ()
q=c7.gN()
p=c9.gO()
o=A.V(c6,c6,B.e,0,B.j,r,c6,0,1,p,B.e,q,!1)
n=!1
if(c7.gL()===B.e)if(!c7.gaz()){m=c7.gae()>=3
n=m}l=c7.gae()
k=n?new Uint8Array(A.p(c7.X())):c6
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
a5=new Float64Array(A.p(m))
m=t.t
h=A.j([],m)
for(a4=0;a4<a3;++a4)h.push(B.b.h(s[a4][1]))
a6=new Int32Array(A.p(h))
h=A.j([],m)
for(a4=0;a4<a3;++a4)h.push(B.b.h(s[a4][2]))
a7=new A.mo(k,q,l,c9,j,i,a3,a6,new Int32Array(A.p(h)),r,a5)
a8=new A.mp(n?c7:A.aL(c7,!1,!1),c9,o,p,s,q,r)
a9=n?a7:a8
if(d0===B.de){b0=q+r-1
for(b1=q-1,b2=0;b2<b0;++b2){b3=b2<r?0:b2-r+1
b4=b2<q?b2:b1
if((b2&1)===0)for(b5=b3;b5<=b4;++b5)a9.$3(b5,b2-b5,1)
else for(b5=b4;b5>=b3;--b5)a9.$3(b5,b2-b5,1)}return o}if(d0===B.df){b6=Math.max(q,r)
for(b7=1;b7<b6;)b7=b7<<1>>>0
b8=A.j([0,0],m)
b9=b7*b7
for(b2=0;b2<b9;++b2){A.uZ(b7,b2,b8)
s=b8[0]
if(s<q&&b8[1]<r)a9.$3(s,b8[1],1)}return o}c0=d0===B.dd
c1=c0?-1:1
for(c2=q-1,c3=0;c3<r;++c3){if(c0)c1*=-1
s=c1===1
c4=s?0:c2
c5=s?q:0
for(b5=c4;b5!==c5;b5+=c1)a9.$3(b5,c3,c1)}return o},
w0(a,b,c,d){var s,r,q,p,o,n,m,l,k=null,j=B.ci.k(0,c),i=j.length,h=a.gJ(),g=a.gN(),f=A.V(k,k,B.e,0,B.j,h,k,0,1,b.gO(),B.e,g,!1)
for(s=0;s<h;++s){r=j[B.a.a6(s,i)]
for(q=r.length,p=0;p<g;++p){o=a.a
n=o==null?k:o.S(p,s,k)
if(n==null)n=new A.E()
o=B.a.a6(p,i)
if(!(o<q))return A.a(r,o)
m=(r[o]-0.5)*255*d
l=b.dK(B.b.aw(B.b.G(n.k(0,0)+m,0,255)),B.b.aw(B.b.G(n.k(0,1)+m,0,255)),B.b.aw(B.b.G(n.k(0,2)+m,0,255)))
o=f.a
if(o!=null)o.aP(p,s,l)}}return f},
uZ(a,b,c){var s,r,q,p,o,n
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
aK:function aK(a,b){this.a=a
this.b=b},
dq:function dq(a,b){this.a=a
this.b=b},
mo:function mo(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
mp:function mp(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
ax(a,b,c,d){var s
if(d)s=a<0||b<0
else s=a<1||b<1
if(s)throw A.e(A.k("Invalid image dimensions "+a+"x"+b))
if(c>0&&b!==0&&a>B.a.a3(c,b))throw A.e(A.k("Image dimensions "+a+"x"+b+" exceed the maximum of "+c+" pixels"))},
wp(a){return a<=4?1:B.a.T(a+3,4)},
nC(a,b,c,d){var s=A.wp(c),r=!1
if(d>0)if(s>1)if(a>0)if(b>0)if(!(b!==0&&a>B.a.a3(d,b)))r=s!==0&&a*b>B.a.a3(d,s)
else r=!0
if(r)throw A.e(A.k("Image of "+a+"x"+b+" with "+c+" samples a pixel exceeds the maximum of "+d+" pixels"))},
bP:function bP(a,b){this.a=a
this.b=b
this.c=0},
o8(a){var s,r,q=new A.j6()
if(!A.o9(a))A.a1(A.k("Not a bitmap file."))
a.d+=2
s=a.l()
r=$.U()
r.$flags&2&&A.b(r)
r[0]=s
s=$.ab()
if(0>=s.length)return A.a(s,0)
a.d+=4
r[0]=a.l()
q.b=s[0]
return q},
o9(a){if(a.c-a.d<2)return!1
return A.w(a,null,0).p()===19778},
qK(a,b){var s,r,q,p,o=b==null?A.o8(a):b,n=a.d,m=a.l(),l=a.l(),k=$.U()
k.$flags&2&&A.b(k)
k[0]=l
l=$.ab()
if(0>=l.length)return A.a(l,0)
s=l[0]
k[0]=a.l()
l=l[0]
r=a.p()
q=a.p()
p=a.l()
if(p>=14)A.a1(A.k("Unsupported BMP compression type: "+p))
if(!(p<14))return A.a(B.av,p)
p=B.av[p]
a.l()
k[0]=a.l()
k[0]=a.l()
k=a.l()
a.l()
n=new A.b0(o,s,l,m,r,q,p,k,n)
n.eS(a,b)
return n},
al:function al(a,b){this.a=a
this.b=b},
j6:function j6(){this.b=$},
b0:function b0(a,b,c,d,e,f,g,h,i){var _=this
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
qJ(a,b){return new A.h0(a,b==null?268435456:b)},
h0:function h0(a,b){var _=this
_.a=$
_.b=null
_.c=a
_.d=b},
j4:function j4(a,b){this.a=a
this.b=b},
j2:function j2(a,b){this.a=a
this.b=b},
j1:function j1(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
j3:function j3(a,b,c){this.a=a
this.b=b
this.c=c},
jc:function jc(a,b){var _=this
_.a=$
_.b=null
_.c=a
_.d=b},
j5:function j5(){},
j9:function j9(){},
N:function N(){},
ja:function ja(){},
jd:function jd(){},
hc:function hc(){},
eF:function eF(a,b,c,d){var _=this
_.r=a
_.w=b
_.x=c
_.b=_.a=0
_.c=d},
cF:function cF(a,b){this.a=a
this.b=b},
cE:function cE(a,b){this.a=a
this.b=b},
hd:function hd(){var _=this
_.w=_.r=_.f=_.d=_.c=_.b=_.a=$},
oj(a,b,c,d){var s,r
switch(a.a){case 1:return new A.hx(c,b)
case 2:return new A.eG(c,d==null?1:d,b)
case 3:return new A.eG(c,d==null?16:d,b)
case 4:s=d==null?32:d
r=new A.hv(c,s,b)
r.iT(b,c,s)
return r
case 5:return new A.hw(c,d==null?16:d,b)
case 6:return new A.eF(c,d==null?32:d,!1,b)
case 7:return new A.eF(c,d==null?32:d,!0,b)
default:throw A.e(A.k("Invalid compression type: "+a.D(0)))}},
bi:function bi(a,b){this.a=a
this.b=b},
bG:function bG(){},
ht:function ht(){},
r2(a,b,c,d){var s,r,q,p,o,n,m,l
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
n=A.J(65537,0,!1,t.p)
m=J.ag(16384,t.ho)
for(l=0;l<16384;++l)m[l]=new A.he()
A.r3(a,b-20,r,q,n)
if(p>8*(b-(a.d-s)))throw A.e(A.k("Error in header for Huffman-encoded data (invalid number of bits)."))
A.r_(n,r,q,m)
A.r1(n,m,a,p,q,d,c)},
r1(a,b,c,d,e,f,g){var s,r,q,p,o,n,m,l,k,j="Error in Huffman-encoded data (invalid code).",i=A.j([0,0],t.t),h=c.d+B.a.T(d+7,8)
for(s=b.length,r=0;c.d<h;){A.mP(i,c)
while(q=i[1],q>=14){p=B.a.aK(i[0],q-14)&16383
if(!(p<s))return A.a(b,p)
o=b[p]
p=o.a
if(p!==0){B.c.i(i,1,q-p)
r=A.mQ(o.b,e,i,c,g,r,f)}else{if(o.c==null)throw A.e(A.k(j))
for(n=0;n<o.b;++n){q=o.c
if(!(n<q.length))return A.a(q,n)
q=q[n]
if(!(q<65537))return A.a(a,q)
m=a[q]&63
for(;;){q=i[1]
if(!(q<m&&c.d<h))break
A.mP(i,c)}if(q>=m){p=o.c
if(!(n<p.length))return A.a(p,n)
p=p[n]
if(!(p<65537))return A.a(a,p)
q-=m
if(a[p]>>>6===(B.a.aK(i[0],q)&B.a.P(1,m)-1)>>>0){B.c.i(i,1,q)
q=o.c
if(!(n<q.length))return A.a(q,n)
l=A.mQ(q[n],e,i,c,g,r,f)
r=l
break}}}if(n===o.b)throw A.e(A.k(j))}}}k=8-d&7
B.c.i(i,0,B.a.j(i[0],k))
B.c.i(i,1,i[1]-k)
while(q=i[1],q>0){p=B.a.V(i[0],14-q)&16383
if(!(p<s))return A.a(b,p)
o=b[p]
p=o.a
if(p!==0){B.c.i(i,1,q-p)
r=A.mQ(o.b,e,i,c,g,r,f)}else throw A.e(A.k(j))}if(r!==f)throw A.e(A.k("Error in Huffman-encoded data (decoded data are shorter than expected)."))},
mQ(a,b,c,d,e,f,g){var s,r,q,p,o,n,m="Error in Huffman-encoded data (decoded data are longer than expected)."
if(a===b){if(c[1]<8)A.mP(c,d)
B.c.i(c,1,c[1]-8)
s=B.a.aK(c[0],c[1])&255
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
r_(a,b,c,d){var s,r,q,p,o,n,m,l,k="Error in Huffman-encoded data (invalid code table entry)."
for(s=d.length,r=t.t;b<=c;++b){if(!(b<65537))return A.a(a,b)
q=a[b]
p=q>>>6
o=q&63
if(B.a.a7(p,o)!==0)throw A.e(A.k(k))
if(o>14){q=B.a.a1(p,o-14)
if(!(q<s))return A.a(d,q)
n=d[q]
if(n.a!==0)throw A.e(A.k(k));++n.b
q=n.c
if(q==null){q=A.j([],r)
n.smU(q)}B.c.C(q,b)}else if(o!==0){q=14-o
m=B.a.V(p,q)
if(!(m<s))return A.a(d,m)
for(l=B.a.V(1,q);l>0;--l,++m){if(!(m<s))return A.a(d,m)
n=d[m]
if(n.a!==0||n.c!=null)throw A.e(A.k(k))
n.a=o
n.b=b}}}},
r3(a,b,c,d,e){var s,r,q,p,o,n="Error in Huffman-encoded data (unexpected end of code table data).",m="Error in Huffman-encoded data (code table is longer than expected).",l=a.d,k=A.j([0,0],t.t)
for(s=d+1;c<=d;++c){if(a.d-l>b)throw A.e(A.k(n))
r=A.ok(6,k,a)
B.c.i(e,c,r)
if(r===63){if(a.d-l>b)throw A.e(A.k(n))
q=A.ok(8,k,a)+6
if(c+q>s)throw A.e(A.k(m))
for(;p=q-1,q!==0;q=p,c=o){o=c+1
B.c.i(e,c,0)}--c}else if(r>=59){q=r-59+2
if(c+q>s)throw A.e(A.k(m))
for(;p=q-1,q!==0;q=p,c=o){o=c+1
B.c.i(e,c,0)}--c}}A.r0(e)},
r0(a){var s,r,q,p,o,n=A.J(59,0,!1,t.p)
for(s=0;s<65537;++s){r=a[s]
if(!(r<59))return A.a(n,r)
B.c.i(n,r,n[r]+1)}for(q=0,s=58;s>0;--s,q=p){p=q+n[s]>>>1
B.c.i(n,s,q)}for(s=0;s<65537;++s){o=a[s]
if(o>0){if(!(o<59))return A.a(n,o)
r=n[o]
B.c.i(n,o,r+1)
B.c.i(a,s,(o|r<<6)>>>0)}}},
mP(a,b){B.c.i(a,0,(a[0]<<8|b.F())>>>0)
B.c.i(a,1,a[1]+8>>>0)},
ok(a,b,c){var s
while(s=b[1],s<a){B.c.i(b,0,(b[0]<<8|J.d(c.a,c.d++))>>>0)
B.c.i(b,1,b[1]+8>>>0)}B.c.i(b,1,s-a)
return(B.a.aK(b[0],b[1])&B.a.P(1,a)-1)>>>0},
he:function he(){this.b=this.a=0
this.c=null},
r4(a){var s
if(a.length<8)return!1
s=A.v(a,!1,null,0)
if(s.l()!==20000630)return!1
if(s.F()!==2)return!1
if((s.bu()&4294967289)>>>0!==0)return!1
return!0},
hf:function hf(a){var _=this
_.b=_.a=0
_.c=a
_.d=null
_.e=$},
oA(a,b,c,d){var s=new A.hu(a,A.j([],t.a_),A.I(t.N,t.iW),B.ba,b)
s.iH(a,b,c,d)
return s},
eo:function eo(){},
jj:function jj(a,b){this.a=a
this.b=b},
hu:function hu(a,b,c,d,e){var _=this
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
hv:function hv(a,b,c){var _=this
_.r=null
_.w=a
_.x=b
_.y=$
_.z=null
_.b=_.a=0
_.c=c},
fM:function fM(){var _=this
_.f=_.e=_.d=_.c=_.b=_.a=$},
hw:function hw(a,b,c){var _=this
_.r=a
_.w=b
_.x=null
_.b=_.a=0
_.c=c},
hx:function hx(a,b){var _=this
_.r=null
_.w=a
_.b=_.a=0
_.c=b},
eG:function eG(a,b,c){var _=this
_.w=a
_.x=b
_.y=null
_.b=_.a=0
_.c=c},
jf:function jf(a){this.a=null
this.b=a},
ji:function ji(a,b){this.a=a
this.b=b},
jg:function jg(a,b){this.a=a
this.b=b},
jh:function jh(a,b,c){this.a=a
this.b=b
this.c=c},
om(a){var s=new Uint8Array(a*3)
return new A.eu(A.rb(a),a,null,new A.aW(s,a,3))},
ra(a){return new A.eu(a.a,a.b,a.c,A.oL(a.d))},
rb(a){var s
for(s=1;s<=8;++s)if(B.a.P(1,s)>=a)return s
return 0},
eu:function eu(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ev:function ev(){},
hy:function hy(){var _=this
_.e=_.d=_.c=_.b=_.a=$
_.f=null
_.r=80
_.w=0
_.y=$},
c3:function c3(a){var _=this
_.b=_.a=0
_.e=_.c=null
_.r=a},
jm:function jm(a){var _=this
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
jp:function jp(a,b){this.a=a
this.b=b},
jn:function jn(a,b){this.a=a
this.b=b},
jo:function jo(a,b,c){this.a=a
this.b=b
this.c=c},
jq:function jq(){var _=this
_.b=0
_.as=_.Q=_.z=null
_.ax=_.at=$
_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=0
_.fx=!1
_.fy=$
_.go=0
_.id=null},
jr:function jr(a,b){this.a=a
this.b=b},
on(a){var s,r,q,p
if(a.p()!==0)return null
s=a.p()
if(s>=3)return null
if(B.dN[s]===B.bc)return null
r=a.p()
q=J.bM(r,t.aw)
for(p=0;p<r;++p){J.d(a.a,a.d++)
J.d(a.a,a.d++)
J.d(a.a,a.d++);++a.d
a.p()
a.p()
q[p]=new A.hn(a.l(),a.l())}return new A.hm(r,q)},
ds:function ds(a,b){this.a=a
this.b=b},
hm:function hm(a,b){this.d=a
this.e=b},
hn:function hn(a,b){this.d=a
this.e=b},
hl:function hl(a,b,c,d,e,f,g,h,i){var _=this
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
jt:function jt(a){this.b=this.a=null
this.c=a},
jw:function jw(a,b){this.a=a
this.b=b},
jv:function jv(a,b,c){this.a=a
this.b=b
this.c=c},
ju:function ju(a,b){this.a=a
this.b=b},
ls:function ls(){},
jx:function jx(){},
og(a,b,c,d,e){var s,r
if(a===b)s=0
else s=a===1&&b===4?2:1
if(c===d)r=0
else r=c===1&&d===4?2:1
return new A.h4(e,s,r)},
h4:function h4(a,b,c){this.e=a
this.f=b
this.r=c},
pS(a){var s=$.qx(),r=s.a,q=r.get(a)
if(q==null){q=A.uJ(a)
s.$ti.m("1?").a(q)
r.set(a,q)
s=q}else s=q
return s},
uJ(a){var s,r,q,p,o,n=new Uint16Array(512)
for(s=0;s<512;++s)for(r=a,q=1;q<=9;++q){p=r[B.a.a1(s,9-q)&1]
if(p instanceof A.dr){o=p.a
if(!(s<512))return A.a(n,s)
n[s]=(q<<8|o)>>>0
break}if(!(p instanceof A.cH))break
r=p.a}return n},
c4:function c4(){},
cH:function cH(a){this.a=a},
dr:function dr(a){this.a=a},
xf(a,b){var s,r,q,p=b.length,o=B.a.T(p+65519-1,65519)
if(o>255)throw A.e(A.k("ICC profile is too large for a JPEG"))
for(s=0;s<o;){r=s*65519
q=Math.min(r+65519,p)
a.n(255)
a.n(226)
a.a4(16+q-r)
a.a2(B.c9);++s
a.n(s)
a.n(o)
a.a2(A.nl(b,r,q))}},
jP:function jP(a){this.a=a
this.b=0
this.c=!0},
oG(a){var s,r=a.f.e
r.toString
s=a.b
s=new A.jQ(a,B.a.a3(r+s-1,s),a.gdM())
s.iU(a)
return s},
pQ(a){var s,r=A.oG(a)
r.ih(0,a.gdM())
s=r.d
s===$&&A.c("image")
return s},
jQ:function jQ(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.w=_.r=_.f=_.e=_.d=$},
jK:function jK(){this.d=null},
c8:function c8(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.x=_.w=_.r=_.f=_.e=$
_.y=!1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=$},
mX(){var s,r,q,p,o=A.J(4,null,!1,t.jH),n=A.j([],t.gU),m=t.iM,l=J.hE(0,m)
m=J.hE(0,m)
s=A.j([],t.an)
r=A.j([],t.hg)
q=new Uint8Array(64)
p=new Int32Array(64)
return new A.hG(new A.bF(A.I(t.N,t.P)),o,n,l,m,s,new A.jP(A.I(t.p,t.D)),r,q,p,new Int16Array(0))},
rn(a,b,c,d,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=B.a.a3(8,b),e=f*f
for(s=e>>>1,r=c.length,q=0;q<b;++q){p=d+q
if(!(p<r))return A.a(c,p)
p=c[p]
p.toString
for(o=p.$flags|0,n=q*f,m=0;m<b;++m){for(l=m*f,k=0,j=0;j<f;++j){i=(n+j)*8+l
for(h=0;h<f;++h){g=i+h
if(!(g<64))return A.a(a,g)
k+=a[g]}}l=a0+m
g=B.a.a3(k+s,e)
o&2&&A.b(p)
if(!(l<p.length))return A.a(p,l)
p[l]=g}}},
hG:function hG(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.a=0
_.b=1
_.d=_.c=$
_.x=_.r=_.f=_.e=null
_.y=a
_.z=b
_.Q=c
_.as=d
_.at=e
_.ax=f
_.ay=!1
_.ch=0
_.cx=_.CW=!1
_.cy=null
_.db=g
_.dx=h
_.dy=i
_.fr=j
_.fx=k},
e0:function e0(a){this.a=a
this.b=0},
iB:function iB(){},
hH:function hH(a,b){var _=this
_.e=_.d=_.c=_.b=null
_.r=_.f=0
_.x=_.w=$
_.y=a
_.z=b},
jR:function jR(){this.r=this.f=$},
hI:function hI(a,b,c,d,e,f,g,h,i){var _=this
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
oF(a){var s=a==null?268435456:a
return new A.jM(s)},
jM:function jM(a){this.a=a},
jN:function jN(a,b,c){this.a=a
this.b=b
this.c=c},
ro(a,b){return a>0?a:a+B.a.V(1,b)-1},
jL:function jL(a,b){this.a=a
this.b=b},
jO:function jO(a,b,c,d,e,f,g){var _=this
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
lO:function lO(a,b){this.a=a
this.b=b},
kd:function kd(a,b,c){this.a=a
this.b=b
this.c=c},
dM:function dM(a,b){this.a=a
this.b=b},
fb:function fb(a,b){this.a=a
this.b=b},
fc:function fc(){},
hz:function hz(a,b,c,d,e,f,g,h,i){var _=this
_.y=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
cc:function cc(a,b){this.a=a
this.b=b},
hW:function hW(){},
hA:function hA(a,b,c){var _=this
_.c=_.b=_.a=0
_.d=-1
_.r=_.f=0
_.z=_.x=_.w=null
_.Q=""
_.at=null
_.ax=a
_.CW=1
_.cy=b
_.db=c},
oN(a){var s=t.N,r=A.j([],t.fi),q=A.j([],t.t),p=a==null?268435456:a
return new A.k9(new A.hA(A.I(s,s),r,q),p)},
k9:function k9(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=0
_.e=$
_.f=0},
kc:function kc(a,b){this.a=a
this.b=b},
ka:function ka(a,b){this.a=a
this.b=b},
kb:function kb(a,b,c){this.a=a
this.b=b
this.c=c},
iz:function iz(){},
rM(){return new A.hU()},
rR(a){var s,r,q,p,o=new A.ai(a),n=!1
if(o.gt(0)!==0)if(a.length<=79){if(o.gt(0)===0)A.a1(A.dC())
if(o.k(0,0)!==32){if(o.gt(0)===0)A.a1(A.dC())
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
rP(a,b,c){var s,r,q,p=a.length,o=c.$flags|0,n=1,m=0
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
rQ(a,b,c){var s,r,q,p,o,n,m,l=a.length
for(s=b.length,r=c.$flags|0,q=1,p=0;p<l;++p,q=o){o=q+1
n=a[p]
if(!(p<s))return A.a(b,p)
m=b[p]
r&2&&A.b(c)
if(!(q<c.length))return A.a(c,q)
c[q]=n-m}},
rN(a,b,c,d){var s,r,q,p,o=a.length,n=b.length,m=d.$flags|0,l=1,k=0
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
rO(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=a.length,i=b.length,h=d.$flags|0,g=1,f=0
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
hV:function hV(a,b){this.a=a
this.b=b},
hU:function hU(){var _=this
_.a=null
_.c=0
_.e=$
_.f=0
_.r=!1
_.w=null},
kf:function kf(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
ke:function ke(a,b,c){this.a=a
this.b=b
this.c=c},
cd:function cd(a,b){this.a=a
this.b=b},
ce:function ce(a){this.b=this.a=0
this.e=a},
kg:function kg(a,b){var _=this
_.b=_.a=null
_.c=a
_.d=b},
kj:function kj(a,b,c){this.a=a
this.b=b
this.c=c},
kk:function kk(a,b){this.a=a
this.b=b},
ki:function ki(a,b){this.a=a
this.b=b},
kh:function kh(){},
hY:function hY(){this.a=null},
hZ:function hZ(){this.a=null},
bz:function bz(){},
i1:function i1(){this.a=null},
i2:function i2(){this.a=null},
i5:function i5(){this.a=null},
i6:function i6(){this.a=null},
fe:function fe(a){this.b=a},
i4:function i4(){},
kl:function kl(){var _=this
_.w=_.r=_.f=_.e=$},
d6:function d6(a){this.a=a
this.c=null},
oT(a,b){var s=A.j([],t.k9),r=b==null?268435456:b
r=new A.i_(s,A.I(t.p,t.ok),a.length,r)
r.iW(a,b)
return r},
nd(a,b,c,d){var s=a/255,r=b/255,q=c/255,p=d/255,o=r*(1-q),n=s*(1-p)
return B.b.h(B.b.G((2*s<q?2*r*s+o+n:p*q-2*(q-s)*(p-r)+o+n)*255,0,255))},
kq(a,b){if(b===0)return 0
return B.a.h(B.a.G(B.b.h(255*(1-(1-a/255)/(b/255))),0,255))},
ks(a,b){return B.a.h(B.a.G(a+b-255,0,255))},
nf(a,b){return B.a.h(B.a.G(255-(255-b)*(255-a),0,255))},
kr(a,b){if(b===255)return 255
return B.b.h(B.b.G(a/255/(1-b/255)*255,0,255))},
ng(a,b){var s=a/255,r=b/255,q=1-r
return B.b.aw(255*(q*r*s+r*(1-q*(1-s))))},
nb(a,b){var s=b/255,r=a/255
if(r<0.5)return B.b.aw(510*s*r)
else return B.b.aw(255*(1-2*(1-s)*(1-r)))},
nh(a,b){if(b<128)return A.kq(a,2*b)
else return A.kr(a,2*(b-128))},
nc(a,b){var s
if(b<128)return A.ks(a,2*b)
else{s=2*(b-128)
return s+a>255?255:a+s}},
ne(a,b){return b<128?Math.min(a,2*b):Math.max(a,2*(b-128))},
na(a,b){return B.b.aw(b+a-2*b*a/255)},
aM(a,b,c){var s,r,q
if(a==null)s=0
else{s=a.length
if(c===1){if(!(b>=0&&b<s))return A.a(a,b)
s=a[b]}else{if(!(b>=0&&b<s))return A.a(a,b)
r=a[b]
q=b+1
if(!(q<s))return A.a(a,q)
q=(r<<8|a[q])>>>8
s=q}}return s},
oU(b7,b8,b9,c0,c1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6=A.I(t.p,t.dS)
for(s=c1.length,r=0;q=c1.length,r<q;c1.length===s||(0,A.L)(c1),++r){p=c1[r]
b6.i(0,p.a,p)}if(b8===8)o=1
else o=b8===16?2:-1
n=A.V(b5,b5,B.e,0,B.j,c0,b5,0,q,b5,B.e,b9,!1)
if(o===-1)throw A.e(A.k("PSD: unsupported bit depth: "+A.y(b8)))
m=b6.k(0,0)
l=b6.k(0,1)
k=b6.k(0,2)
j=b6.k(0,-1)
i=A.j([0,0,0],t.t)
h=-o
for(s=n.a,s=s.gI(s),g=q>=5,f=q===4,e=q>=2,q=q>=4;s.E();){d=s.gR()
h+=o
switch(b7){case B.ct:d.su(A.aM(m.c,h,o))
d.sA(A.aM(l.c,h,o))
d.sB(A.aM(k.c,h,o))
d.sv(q?A.aM(j.c,h,o):255)
if(d.gv()!==0){d.su((d.gu()+d.gv()-255)*255/d.gv())
d.sA((d.gA()+d.gv()-255)*255/d.gv())
d.sB((d.gB()+d.gv()-255)*255/d.gv())}break
case B.cv:c=A.aM(m.c,h,o)
b=A.aM(l.c,h,o)
a=A.aM(k.c,h,o)
a0=q?A.aM(j.c,h,o):255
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
b0=[B.b.aw(B.b.G(a7*255,0,255)),B.b.aw(B.b.G(a8*255,0,255)),B.b.aw(B.b.G(a9*255,0,255))]
c=b0.length
if(0>=c)return A.a(b0,0)
d.su(b0[0])
if(1>=c)return A.a(b0,1)
d.sA(b0[1])
if(2>=c)return A.a(b0,2)
d.sB(b0[2])
d.sv(a0)
break
case B.cs:b1=A.aM(m.c,h,o)
a0=e?A.aM(j.c,h,o):255
d.su(b1)
d.sA(b1)
d.sB(b1)
d.sv(a0)
break
case B.cu:b2=A.aM(m.c,h,o)
b3=A.aM(l.c,h,o)
a1=A.aM(k.c,h,o)
b4=A.aM(b6.k(0,f?-1:3).c,h,o)
a0=g?A.aM(j.c,h,o):255
A.pH(255-b2,255-b3,255-a1,255-b4,i)
d.su(i[0])
d.sA(i[1])
d.sB(i[2])
d.sv(a0)
break
default:throw A.e(A.k("Unhandled color mode: "+A.y(b7)))}}return n},
bn:function bn(a,b){this.a=a
this.b=b},
i_:function i_(a,b,c,d){var _=this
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
i0:function i0(){},
i3:function i3(a,b,c){var _=this
_.b=_.a=null
_.f=_.e=_.d=_.c=$
_.r=null
_.as=_.y=_.w=$
_.ay=a
_.ch=b
_.cx=null
_.cy=c},
t3(a,b){var s
switch(a){case"lsct":s=b.c-b.d
b.l()
if(s>=12){if(b.av(4)!=="8BIM")A.a1(A.k("Invalid key in layer additional data"))
b.av(4)}if(s>=16)b.l()
return new A.i4()
default:return new A.fe(b)}},
dP:function dP(){},
km:function km(a){this.a=null
this.b=a},
ko:function ko(a,b,c){this.a=a
this.b=b
this.c=c},
kp:function kp(a,b){this.a=a
this.b=b},
kn:function kn(a,b){this.a=a
this.b=b},
i7:function i7(){},
b5:function b5(a,b,c){this.a=a
this.b=b
this.c=c},
R:function R(a,b,c,d){var _=this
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
ff:function ff(){this.y=this.b=this.a=0},
aa(a,b){var s,r=a>>>8
if(!(r<256))return A.a(B.Z,r)
r=B.Z[r]
s=b>>>8
if(!(s<256))return A.a(B.Z,s)
return(r<<17|B.Z[s]<<16|B.Z[a&255]<<1|B.Z[b&255])>>>0},
a8:function a8(a){var _=this
_.a=a
_.b=0
_.c=!1
_.d=0
_.e=!1
_.f=0
_.r=!1},
kt:function kt(a){this.b=this.a=null
this.c=a},
kw:function kw(a,b){this.a=a
this.b=b},
ku:function ku(a,b){this.a=a
this.b=b},
kv:function kv(a,b,c){this.a=a
this.b=b
this.c=c},
t4(a,b,c){var s=new A.ky(a,b,c),r=s.$2(0,0),q=s.$2(0,0),p=new A.dS(r.d0(),q.d0(),t.nv)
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
t5(a,b,c){var s=new A.kz(a,b,c),r=s.$2(0,0),q=s.$2(0,0),p=new A.dS(r.d0(),q.d0(),t.n5)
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
fg:function fg(a,b){this.a=a
this.b=b},
kx:function kx(){},
ky:function ky(a,b,c){this.a=a
this.b=b
this.c=c},
kz:function kz(a,b,c){this.a=a
this.b=b
this.c=c},
fm:function fm(a){var _=this
_.b=_.a=0
_.c=a
_.Q=_.z=_.y=_.x=_.f=_.e=0
_.as=null
_.ax=0},
aC:function aC(a,b){this.a=a
this.b=b},
kE:function kE(a){this.a=null
this.b=$
this.c=a},
kG:function kG(a,b,c){this.a=a
this.b=b
this.c=c},
kH:function kH(a,b){this.a=a
this.b=b},
kF:function kF(a,b){this.a=a
this.b=b},
tb(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i=d.length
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
kI:function kI(){},
kJ:function kJ(a){this.a=a
this.c=this.b=0},
ic:function ic(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=null
_.f=e},
nk(a,b,c){var s=new A.kO(b,a),r=t.I
s.e=A.J(b,null,!1,r)
s.f=A.J(b,null,!1,r)
return s},
kO:function kO(a,b){var _=this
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
id:function id(a,b,c,d){var _=this
_.a=a
_.c=_.b=0
_.d=b
_.w=_.r=_.f=_.e=1
_.x=c
_.y=d
_.z=!1
_.Q=1
_.at=_.as=$
_.ch=_.ay=0
_.cx=_.CW=null
_.db=_.cy=$
_.dy=1
_.fx=_.fr=0
_.id=null
_.k3=_.k2=_.k1=$},
d8:function d8(a,b){this.a=a
this.b=b},
ad:function ad(a,b){this.a=a
this.b=b},
b8:function b8(a,b){this.a=a
this.b=b},
ie:function ie(a){var _=this
_.b=_.a=0
_.d=null
_.f=a},
oI(){return new A.k0(new Uint8Array(4096))},
k0:function k0(a){var _=this
_.a=9
_.d=_.c=_.b=0
_.w=_.r=_.f=_.e=$
_.x=a
_.z=_.y=$
_.Q=null
_.as=$},
kK:function kK(a){this.a=null
this.c=$
this.d=a},
kL:function kL(a,b){this.a=a
this.b=b},
kM:function kM(a,b,c){this.a=a
this.b=b
this.c=c},
kN:function kN(){},
kT(a,b){var s=new Int32Array(4),r=new Int32Array(4),q=new Int8Array(4),p=new Int8Array(4),o=A.J(8,null,!1,t.nX),n=A.J(4,null,!1,t.nk)
return new A.kS(a,b,new A.l0(),new A.lc(),new A.kV(s,r),new A.le(q,p),o,n,new Uint8Array(4))},
aD(a,b,c,d,e){var s,r,q,p,o
for(s=c.length,r=a.$flags|0,q=0;q<e;++q){p=b+q
o=d+q
if(!(o>=0&&o<s))return A.a(c,o)
o=c[o]
r&2&&A.b(a)
if(!(p>=0&&p<a.length))return A.a(a,p)
a[p]=o}},
p1(a,b,c){if(c===0)if(a===0)return b===0?6:5
else return b===0?4:0
return c},
kS:function kS(a,b,c,d,e,f,g,h,i){var _=this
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
_.aY=null
_.bJ=$
_.bW=_.co=null
_.b2=$},
p_(a){var s=new A.fp(a)
s.b=254
s.c=0
s.d=-8
return s},
fp:function fp(a){var _=this
_.a=a
_.d=_.c=_.b=$
_.e=!1},
F(a,b,c){return B.a.b6(B.a.j(a+2*b+c+2,2),32)},
tp(a){var s,r=A.j([A.F(J.d(a.a,a.d+-33),J.d(a.a,a.d+-32),J.d(a.a,a.d+-31)),A.F(J.d(a.a,a.d+-32),J.d(a.a,a.d+-31),J.d(a.a,a.d+-30)),A.F(J.d(a.a,a.d+-31),J.d(a.a,a.d+-30),J.d(a.a,a.d+-29)),A.F(J.d(a.a,a.d+-30),J.d(a.a,a.d+-29),J.d(a.a,a.d+-28))],t.t)
for(s=0;s<4;++s)a.dF(s*32,4,r)},
th(a){var s=J.d(a.a,a.d+-33),r=J.d(a.a,a.d+-1),q=J.d(a.a,a.d+31),p=J.d(a.a,a.d+63),o=J.d(a.a,a.d+95),n=A.w(a,null,0),m=n.dJ(),l=A.F(s,r,q)
m.$flags&2&&A.b(m)
if(0>=m.length)return A.a(m,0)
m[0]=16843009*l
n.d+=32
l=n.dJ()
m=A.F(r,q,p)
l.$flags&2&&A.b(l)
if(0>=l.length)return A.a(l,0)
l[0]=16843009*m
n.d+=32
m=n.dJ()
l=A.F(q,p,o)
m.$flags&2&&A.b(m)
if(0>=m.length)return A.a(m,0)
m[0]=16843009*l
n.d+=32
l=n.dJ()
m=A.F(p,o,o)
l.$flags&2&&A.b(l)
if(0>=l.length)return A.a(l,0)
l[0]=16843009*m},
tf(a){var s,r,q,p
for(s=4,r=0;r<4;++r)s+=J.d(a.a,a.d+(r-32))+J.d(a.a,a.d+(-1+r*32))
s=B.a.j(s,3)
for(r=0;r<4;++r){q=a.a
p=a.d+r*32
J.ed(q,p,p+4,s)}},
nm(a,b){var s,r,q,p,o,n,m=255-J.d(a.a,a.d+-33)
for(s=0,r=0;r<b;++r){q=m+J.d(a.a,a.d+(s-1))
for(p=0;p<b;++p){o=$.mE()
n=q+J.d(a.a,a.d+(-32+p))
if(!(n>=0&&n<766))return A.a(o,n)
n=o[n]
J.a_(a.a,a.d+(s+p),n)}s+=32}},
tn(a){A.nm(a,4)},
to(a){A.nm(a,8)},
tm(a){A.nm(a,16)},
tl(a){var s,r=J.d(a.a,a.d+-1),q=J.d(a.a,a.d+31),p=J.d(a.a,a.d+63),o=J.d(a.a,a.d+95),n=J.d(a.a,a.d+-33),m=J.d(a.a,a.d+-32),l=J.d(a.a,a.d+-31),k=J.d(a.a,a.d+-30),j=J.d(a.a,a.d+-29)
a.i(0,96,A.F(q,p,o))
s=A.F(r,q,p)
a.i(0,97,s)
a.i(0,64,s)
s=A.F(n,r,q)
a.i(0,98,s)
a.i(0,65,s)
a.i(0,32,s)
s=A.F(m,n,r)
a.i(0,99,s)
a.i(0,66,s)
a.i(0,33,s)
a.i(0,0,s)
s=A.F(l,m,n)
a.i(0,67,s)
a.i(0,34,s)
a.i(0,1,s)
s=A.F(k,l,m)
a.i(0,35,s)
a.i(0,2,s)
a.i(0,3,A.F(j,k,l))},
tk(a){var s,r=J.d(a.a,a.d+-32),q=J.d(a.a,a.d+-31),p=J.d(a.a,a.d+-30),o=J.d(a.a,a.d+-29),n=J.d(a.a,a.d+-28),m=J.d(a.a,a.d+-27),l=J.d(a.a,a.d+-26),k=J.d(a.a,a.d+-25)
a.i(0,0,A.F(r,q,p))
s=A.F(q,p,o)
a.i(0,32,s)
a.i(0,1,s)
s=A.F(p,o,n)
a.i(0,64,s)
a.i(0,33,s)
a.i(0,2,s)
s=A.F(o,n,m)
a.i(0,96,s)
a.i(0,65,s)
a.i(0,34,s)
a.i(0,3,s)
s=A.F(n,m,l)
a.i(0,97,s)
a.i(0,66,s)
a.i(0,35,s)
s=A.F(m,l,k)
a.i(0,98,s)
a.i(0,67,s)
a.i(0,99,A.F(l,k,k))},
tr(a){var s=J.d(a.a,a.d+-1),r=J.d(a.a,a.d+31),q=J.d(a.a,a.d+63),p=J.d(a.a,a.d+-33),o=J.d(a.a,a.d+-32),n=J.d(a.a,a.d+-31),m=J.d(a.a,a.d+-30),l=J.d(a.a,a.d+-29),k=B.a.b6(B.a.j(p+o+1,1),32)
a.i(0,65,k)
a.i(0,0,k)
k=B.a.b6(B.a.j(o+n+1,1),32)
a.i(0,66,k)
a.i(0,1,k)
k=B.a.b6(B.a.j(n+m+1,1),32)
a.i(0,67,k)
a.i(0,2,k)
a.i(0,3,B.a.b6(B.a.j(m+l+1,1),32))
a.i(0,96,A.F(q,r,s))
a.i(0,64,A.F(r,s,p))
k=A.F(s,p,o)
a.i(0,97,k)
a.i(0,32,k)
k=A.F(p,o,n)
a.i(0,98,k)
a.i(0,33,k)
k=A.F(o,n,m)
a.i(0,99,k)
a.i(0,34,k)
a.i(0,35,A.F(n,m,l))},
tq(a){var s,r=J.d(a.a,a.d+-32),q=J.d(a.a,a.d+-31),p=J.d(a.a,a.d+-30),o=J.d(a.a,a.d+-29),n=J.d(a.a,a.d+-28),m=J.d(a.a,a.d+-27),l=J.d(a.a,a.d+-26),k=J.d(a.a,a.d+-25)
a.i(0,0,B.a.b6(B.a.j(r+q+1,1),32))
s=B.a.b6(B.a.j(q+p+1,1),32)
a.i(0,64,s)
a.i(0,1,s)
s=B.a.b6(B.a.j(p+o+1,1),32)
a.i(0,65,s)
a.i(0,2,s)
s=B.a.b6(B.a.j(o+n+1,1),32)
a.i(0,66,s)
a.i(0,3,s)
a.i(0,32,A.F(r,q,p))
s=A.F(q,p,o)
a.i(0,96,s)
a.i(0,33,s)
s=A.F(p,o,n)
a.i(0,97,s)
a.i(0,34,s)
s=A.F(o,n,m)
a.i(0,98,s)
a.i(0,35,s)
a.i(0,67,A.F(n,m,l))
a.i(0,99,A.F(m,l,k))},
ti(a){var s,r=J.d(a.a,a.d+-1),q=J.d(a.a,a.d+31),p=J.d(a.a,a.d+63),o=J.d(a.a,a.d+95)
a.i(0,0,B.a.b6(B.a.j(r+q+1,1),32))
s=B.a.b6(B.a.j(q+p+1,1),32)
a.i(0,32,s)
a.i(0,2,s)
s=B.a.b6(B.a.j(p+o+1,1),32)
a.i(0,64,s)
a.i(0,34,s)
a.i(0,1,A.F(r,q,p))
s=A.F(q,p,o)
a.i(0,33,s)
a.i(0,3,s)
s=A.F(p,o,o)
a.i(0,65,s)
a.i(0,35,s)
a.i(0,99,o)
a.i(0,98,o)
a.i(0,97,o)
a.i(0,96,o)
a.i(0,66,o)
a.i(0,67,o)},
tg(a){var s=J.d(a.a,a.d+-1),r=J.d(a.a,a.d+31),q=J.d(a.a,a.d+63),p=J.d(a.a,a.d+95),o=J.d(a.a,a.d+-33),n=J.d(a.a,a.d+-32),m=J.d(a.a,a.d+-31),l=J.d(a.a,a.d+-30),k=B.a.b6(B.a.j(s+o+1,1),32)
a.i(0,34,k)
a.i(0,0,k)
k=B.a.b6(B.a.j(r+s+1,1),32)
a.i(0,66,k)
a.i(0,32,k)
k=B.a.b6(B.a.j(q+r+1,1),32)
a.i(0,98,k)
a.i(0,64,k)
a.i(0,96,B.a.b6(B.a.j(p+q+1,1),32))
a.i(0,3,A.F(n,m,l))
a.i(0,2,A.F(o,n,m))
k=A.F(s,o,n)
a.i(0,35,k)
a.i(0,1,k)
k=A.F(r,s,o)
a.i(0,67,k)
a.i(0,33,k)
k=A.F(q,r,s)
a.i(0,99,k)
a.i(0,65,k)
a.i(0,97,A.F(p,q,r))},
tC(a){var s
for(s=0;s<16;++s)a.cE(s*32,16,a,-32)},
tA(a){var s,r,q,p,o
for(s=0,r=16;r>0;--r){q=J.d(a.a,a.d+(s-1))
p=a.a
o=a.d+s
J.ed(p,o,o+16,q)
s+=32}},
kZ(a,b){var s,r,q
for(s=0;s<16;++s){r=b.a
q=b.d+s*32
J.ed(r,q,q+16,a)}},
ts(a){var s,r
for(s=16,r=0;r<16;++r)s+=J.d(a.a,a.d+(-1+r*32))+J.d(a.a,a.d+(r-32))
A.kZ(B.a.j(s,5),a)},
tu(a){var s,r
for(s=8,r=0;r<16;++r)s+=J.d(a.a,a.d+(-1+r*32))
A.kZ(B.a.j(s,4),a)},
tt(a){var s,r
for(s=8,r=0;r<16;++r)s+=J.d(a.a,a.d+(r-32))
A.kZ(B.a.j(s,4),a)},
tv(a){A.kZ(128,a)},
tD(a){var s
for(s=0;s<8;++s)a.cE(s*32,8,a,-32)},
tB(a){var s,r,q,p,o
for(s=0,r=0;r<8;++r){q=J.d(a.a,a.d+(s-1))
p=a.a
o=a.d+s
J.ed(p,o,o+8,q)
s+=32}},
l_(a,b){var s,r,q
for(s=0;s<8;++s){r=b.a
q=b.d+s*32
J.ed(r,q,q+8,a)}},
tw(a){var s,r
for(s=8,r=0;r<8;++r)s+=J.d(a.a,a.d+(r-32))+J.d(a.a,a.d+(-1+r*32))
A.l_(B.a.j(s,4),a)},
tx(a){var s,r
for(s=4,r=0;r<8;++r)s+=J.d(a.a,a.d+(r-32))
A.l_(B.a.j(s,3),a)},
ty(a){var s,r
for(s=4,r=0;r<8;++r)s+=J.d(a.a,a.d+(-1+r*32))
A.l_(B.a.j(s,3),a)},
tz(a){A.l_(128,a)},
kW(a,b){return B.a.j(a*b+1073741824,16)-16384},
kX(a,b,c,d,e){var s=b+c+d*32
a.i(0,s,A.te(J.d(a.a,a.d+s)+(B.a.j(e+65536,3)-8192)))},
kY(a,b,c,d,e){A.kX(a,0,0,b,c+d)
A.kX(a,0,1,b,c+e)
A.kX(a,0,2,b,c-e)
A.kX(a,0,3,b,c-d)},
tj(){var s,r,q,p
if(!$.p0){for(s=-255;s<=255;++s){r=$.nR()
q=255+s
p=s<0?-s:s
r.$flags&2&&A.b(r)
r[q]=p
p=$.nS()
r=B.a.j(r[q],1)
p.$flags&2&&A.b(p)
p[q]=r}for(s=-1020;s<=1020;++s){r=$.nT()
if(s<-128)q=-128
else q=s>127?127:s
r.$flags&2&&A.b(r)
r[1020+s]=q}for(s=-112;s<=112;++s){r=$.nU()
if(s<-16)q=-16
else q=s>15?15:s
r.$flags&2&&A.b(r)
r[112+s]=q}for(s=-255;s<=510;++s){r=$.mE()
if(s<0)q=0
else q=s>255?255:s
r.$flags&2&&A.b(r)
r[255+s]=q}$.p0=!0}},
te(a){var s
if((a&-256)>>>0===0)s=a
else s=a<0?0:255
return s},
kU:function kU(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
td(){var s,r=J.ag(3,t.D)
for(s=0;s<3;++s)r[s]=new Uint8Array(11)
return new A.fo(r)},
tW(){var s,r,q,p,o=new Uint8Array(3),n=J.ag(4,t.ac)
for(s=t.e5,r=0;r<4;++r){q=J.ag(8,s)
for(p=0;p<8;++p)q[p]=A.td()
n[r]=q}B.d.a9(o,0,3,255)
return new A.ld(o,n)},
l0:function l0(){this.d=$},
lc:function lc(){},
le:function le(a,b){var _=this
_.b=_.a=!1
_.c=!0
_.d=a
_.e=b},
fo:function fo(a){this.a=a},
ld:function ld(a,b){this.a=a
this.b=b},
kV:function kV(a,b){var _=this
_.a=$
_.b=null
_.d=_.c=$
_.e=a
_.f=b},
bU:function bU(){var _=this
_.b=_.a=0
_.c=!1
_.d=0},
fu:function fu(){this.b=this.a=0},
iq:function iq(a,b,c){this.a=a
this.b=b
this.c=c},
fv:function fv(a,b){var _=this
_.a=a
_.b=$
_.c=b
_.e=_.d=null
_.f=$},
fw:function fw(a,b,c){this.a=a
this.b=b
this.c=c},
l1(a,b){var s,r=A.j([],t.nK),q=A.j([],t.ip),p=new Uint32Array(2),o=new A.il(a,p)
p=o.e=J.C(B.o.gq(p),0,null)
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
return new A.fq(o,b,r,q)},
cg(a,b){return B.a.j(a+B.a.P(1,b)-1,b)},
fq:function fq(a,b,c,d){var _=this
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
hB:function hB(a,b,c,d){var _=this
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
vK(d4,d5,d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=J.ag(12,t.Q)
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
for(c2=0;c2<12;++c2){f=A.uI(d3[c2])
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
c5=A.pA(d5,d7)*A.pA(d6,d7)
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
break}++c2}return new A.l2(c9,c7,c7&&!d2)},
pA(a,b){return B.a.j(a+B.a.P(1,b)-1,b)},
uI(a){var s,r,q,p,o,n,m,l,k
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
l2:function l2(a,b,c){this.a=a
this.b=b
this.c=c},
vV(b5,b6,b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
if(b5.length<b9||b6.length<b9||b7.length<b9||b8.length<b9)throw A.e(A.aR("computeMatches needs "+b9+" of every plane",null))
s=new Uint32Array(b9)
r=new Int32Array(b9)
q=new A.lR(b9,s,r)
q.j_(b5,b6,b7,b8,b9)
q.mC()
p=new Uint32Array(b9)
o=t.fT
o=A.rt(new A.dc(A.j([1,2,c0-1,c0,c0+1],t.t),t.gw.a(new A.mh(b9)),o),o.m("f.E"))
o=A.t(o,A.m(o).c)
B.c.eK(o)
n=new Int32Array(A.p(o))
m=n.length
if(m>5)throw A.e(A.kC("the near-neighbor walk has five slots, not "+m))
l=new Int32Array(5)
B.u.a9(l,0,5,b9)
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
b2=b3}e=b2-1}return new A.la(p,n)},
wu(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a2.a,a0=a2.b,a1=a2.c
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
e=c}++g}return new A.l3(n,m,k,j,i)},
tE(a,a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i=new Float64Array(280),h=new Float64Array(256),g=new Float64Array(256),f=new Float64Array(256),e=new Float64Array(40),d=a.a,c=a.b,b=a.c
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
B.q.i(f,k,B.q.k(f,k)+1);++m}else{k=A.iS(l)
if(!(k>=0&&k<280))return A.a(i,k)
j=i[k]
if(!(k<280))return A.a(i,k)
i[k]=j+1
if(!(m<s))return A.a(b,m)
j=A.iU(A.iO(a4,b[m]))
if(!(j>=0&&j<40))return A.a(e,j)
k=e[j]
if(!(j<40))return A.a(e,j)
e[j]=k+1
m+=l}}return new A.l6(A.io(i),A.io(h),A.io(g),A.io(f),A.io(e))},
io(a){var s,r,q,p,o,n,m,l
for(s=a.length,r=0,q=0;q<s;++q)r+=a[q]
if(r===0){p=new Float64Array(s)
B.q.a9(p,0,s,8)
return p}o=new Float64Array(s)
for(p=r+1,n=0;n<s;++n){m=a[n]
l=Math.log((m>0?m:1)/p)
if(!(n<s))return A.a(o,n)
o[n]=-(l/0.6931471805599453)}return o},
l3:function l3(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
l8:function l8(a,b,c){this.a=a
this.b=b
this.c=c},
la:function la(a,b){this.a=a
this.b=b},
mh:function mh(a){this.a=a},
lR:function lR(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.e=_.d=$},
l6:function l6(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=$},
l7:function l7(a){this.a=a},
il:function il(a,b){var _=this
_.a=0
_.b=!0
_.c=a
_.d=b
_.e=$},
im:function im(a){var _=this
_.a=a
_.d=_.c=_.b=0},
l5:function l5(a,b){this.a=a
this.b=b},
ww(a,b,c,d,e,f,g,h,i,j){var s,r,q,p,o,n,m,l
for(s=j.length,r=0,q=1/0,p=null,o=0;o<3;++o){n=B.dL[o]
m=new Int32Array(s)
if(n>0)A.vI(a,b,c,d,e,f,g,n,m)
else B.u.a9(m,0,s,-1)
l=A.uT(a,b,c,d,e,f,g,h,i,n,m)
if(l<q){p=m
q=l
r=n}}p.toString
B.u.dN(j,0,p)
return r},
vI(a,a0,a1,a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=B.a.V(1,a6),e=new Uint32Array(f),d=new Uint8Array(f),c=new A.mc(a2,a,a0,a1),b=new A.md(32-a6)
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
uT(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=280+(b3>0?B.a.V(1,b3):0),b=t.p,a=A.J(c,0,!1,b),a0=A.J(256,0,!1,b),a1=A.J(256,0,!1,b),a2=A.J(256,0,!1,b),a3=A.J(40,0,!1,b)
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
e=A.iS(b0[j])
if(!(e>=0&&e<c))return A.a(a,e)
B.c.i(a,e,a[e]+1)
if(!(j<r))return A.a(b1,j)
e=A.iU(A.iO(b2,b1[j]))
if(!(e>=0&&e<40))return A.a(a3,e)
B.c.i(a3,e,a3[e]+1);++j}d=A.iL(a)+A.iL(a0)+A.iL(a1)+A.iL(a2)+A.iL(a3)
for(c=[a,a0,a1,a2,a3],b=c.length,i=0;i<b;++i)for(s=B.c.gI(c[i]);s.E();)if(s.gR()>0)d+=4
return d},
iL(a){var s,r,q,p,o
for(s=a.length,r=0,q=0;q<s;++q)r+=a[q]
if(r===0)return 0
for(p=0,q=0;q<s;++q){o=a[q]
if(o>0)p-=o*(Math.log(o/r)/0.6931471805599453)}return p},
mc:function mc(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
md:function md(a){this.a=a},
ny(a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
for(s=a2.length,r=a1.length,q=0,p=0,o=0;o<a3;++o){if(!(o<r))return A.a(a1,o)
n=a1[o]
n=n<128?n:n-256
if(!(o<s))return A.a(a2,o)
m=a2[o]
q+=n*(m<128?m:m-256)
p+=n*n}if(p===0)return 0
l=B.a.G(B.b.aw(32*q/p),-128,127)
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
i=g}B.u.a9(a6,0,i,0)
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
wx(c1,c2,c3,c4,c5,c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7=B.a.P(1,c6),a8=B.a.j(c4+a7-1,c6),a9=B.a.j(c5+a7-1,c6),b0=A.j([],t.l3),b1=new Uint32Array(512),b2=new Uint32Array(512),b3=a7*a7,b4=new Uint8Array(b3),b5=new Uint8Array(b3),b6=new Uint8Array(b3),b7=new Uint8Array(b3),b8=new Int32Array(6),b9=new Int32Array(6),c0=new Int32Array(6)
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
B.d.i(b6,h,c3[e]);++h}}d=A.ny(b4,b5,h,b8,b9,c0)
c=A.ny(b4,b6,h,b8,b9,c0)
for(b=c-256,a=c<128,a0=0;a0<h;++a0){if(!(a0<b3))return A.a(b6,a0)
a1=b6[a0]
a2=b4[a0]
a3=a?c:b
a2=B.a.j(a3*(a2<128?a2:a2-256),5)
if(!(a0<b3))return A.a(b7,a0)
b7[a0]=a1-a2&255}a4=A.ny(b5,b7,h,b8,b9,c0)
B.c.C(b0,new A.fr(d,c,a4))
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
b2[a3]=a5+1}}return A.m6(b1,256,0)+A.m6(b1,256,256)-A.m6(b2,256,0)-A.m6(b2,256,256)>a8*a9*24?b0:null},
m6(a,b,c){var s,r,q,p,o
for(s=0,r=0;r<b;++r){q=c+r
if(!(q<512))return A.a(a,q)
s+=a[q]}if(s===0)return 0
for(p=0,r=0;r<b;++r){q=c+r
if(!(q<512))return A.a(a,q)
o=a[q]
if(o>0)p-=o*(Math.log(o/s)/0.6931471805599453)}return p},
vM(a,b,c,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.a.j(a0+B.a.P(1,a2)-1,a2)
for(s=c.$flags|0,r=a.$flags|0,q=c.length,p=b.length,o=a3.length,n=a.length,m=0;m<a1;++m)for(l=m*a0,k=0;k<a0;++k){j=l+k
i=B.a.a7(m,a2)*d+B.a.a7(k,a2)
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
fr:function fr(a,b,c){this.a=a
this.b=b
this.c=c},
tG(a,b){return B.a.aK(a+B.a.V(1,b)-1,b)},
tF(a,b){var s,r,q,p,o,n,m,l,k=b.a,j=b.b,i=b.c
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
l9:function l9(a){this.a=a},
lS:function lS(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iy:function iy(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.z=_.y=_.x=_.w=_.r=$},
ft(a){var s=new Float64Array(5),r=new Int32Array(5),q=new Int32Array(5),p=A.J(5,$.qi(),!1,t.k),o=new Int32Array(5),n=new Uint32Array(a),m=new Uint32Array(256),l=new Uint32Array(256),k=new Uint32Array(256)
return new A.fs(a,n,m,l,k,new Uint32Array(40),s,r,q,p,o)},
vU(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=null,a6=a7.length
if(a6<2)return a5
s=t.cy
r=A.j([],s)
q=new Int32Array(a6)
for(p=0;p<a6;++p){o=a7[p]
if(o.gcm()===0){q[p]=0
if(r.length===0){n=A.ft(o.a)
o.cW(n)
B.c.C(r,n)}continue}for(m=-1,l=1/0,k=0;j=r.length,k<j;++k){j=r[k].hZ(o)
if(!(k<r.length))return A.a(r,k)
i=j-r[k].gcm()-o.gcm()
if(i<l){l=i
m=k}}if(m>=0)h=l>160&&j<16
else h=!0
if(h){q[p]=j
n=A.ft(o.a)
o.cW(n)
B.c.C(r,n)}else{q[p]=m
if(!(m>=0&&m<j))return A.a(r,m)
o.cW(r[m])}}if(r.length<2)return a5
g=B.c.ghS(a7).a
f=r.length
e=J.ag(f,t.d)
for(d=0;d<f;++d)e[d]=A.ft(g)
for(p=0;p<a6;++p){o=a7[p]
if(o.gcm()===0)q[p]=p>0?q[p-1]:0
else{for(c=0,l=1/0,k=0;k<r.length;++k){j=r[k].hZ(o)
if(!(k<r.length))return A.a(r,k)
i=j-r[k].gcm()
if(i<l){l=i
c=k}}q[p]=c}j=q[p]
if(!(j>=0&&j<f))return A.a(e,j)
o.cW(e[j])}j=r.length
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
q[p]=a[s]}B.c.cl(r)
B.c.ck(r,a0)
a1=A.ft(g)
for(d=0;d<a6;++d)a7[d].cW(a1)
for(s=r.length,a2=0,d=0;j=r.length,d<j;r.length===s||(0,A.L)(r),++d)a2+=r[d].gcm()
a3=new Uint32Array(j)
for(d=0;d<a6;++d){k=q[d]
if(!(k>=0&&k<j))return A.a(a3,k)
a3[k]=a3[k]+1}for(a4=0,d=0;d<j;++d){n=a3[d]
if(n>0)a4-=n*(Math.log(n/a6)/0.6931471805599453)}a2+=a4+160
return a2<a1.gcm()?new A.l4(q,r.length,a2):a5},
m9:function m9(){},
fs:function fs(a,b,c,d,e,f,g,h,i,j,k){var _=this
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
l4:function l4(a,b,c){this.a=a
this.b=b
this.c=c},
iS(a){var s,r
if(a<=4)return 255+a
s=a-1
r=A.m8(s)
return 256+2*r+(B.a.aK(s,r-1)&1)},
pU(a){var s,r
if(a<=4)return B.cw
s=a-1
r=A.m8(s)-1
return new A.di(r,s-B.a.V(2+(B.a.aK(s,r)&1),r))},
iO(a,b){var s,r=B.a.a3(b,a),q=b-r*a
if(q<=8&&r<8){s=r*16+8-q
if(!(s>=0&&s<128))return A.a(B.al,s)
return B.al[s]+1}else if(q>a-8&&r<7){s=(r+1)*16+8+a-q
if(!(s>=0&&s<128))return A.a(B.al,s)
return B.al[s]+1}return b+120},
iU(a){var s,r=a-1
if(r<4)return r
s=A.m8(r)
return 2*s+(B.a.aK(r,s-1)&1)},
pZ(a){var s,r=a-1
if(r<4)return B.cw
s=A.m8(r)-1
return new A.di(s,r-B.a.V(2+(B.a.aK(r,s)&1),s))},
m8(a){var s
for(s=0;a>1;){a=B.a.j(a,1);++s}return s},
e8(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=t.p,a2=A.J(a6,0,!1,a1),a3=t.t,a4=A.j([],a3)
for(s=0;s<a6;++s){if(!(s<a5.length))return A.a(a5,s)
if(a5[s]>0)B.c.C(a4,s)}r=a4.length
if(r===0){B.c.i(a2,0,1)
return a2}if(r===1){if(0>=r)return A.a(a4,0)
B.c.i(a2,a4[0],1)
return a2}q=2*r
p=A.J(q,0,!1,a1)
o=A.J(q,-1,!1,a1)
n=A.J(q,-1,!1,a1)
for(m=1;;m*=2){for(s=0;l=a4.length,s<l;++s){a1=a4[s]
if(!(a1<a5.length))return A.a(a5,a1)
B.c.i(p,s,a5[a1])
if(!(s<q))return A.a(p,s)
if(p[s]<m)B.c.i(p,s,m)}a1=A.j(new Array(l),a3)
for(s=0;s<l;++s)a1[s]=s
B.c.eL(a1,new A.mf(p))
for(r=A.ak(a1).c,k=a1.$flags|0;a1.length>1;l=h){j=B.c.i4(a1,0)
i=B.c.i4(a1,0)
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
if(f>g)A.a1(A.ni(f,null))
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
if(s<=2)s=s===0||B.c.gew(e)<=255
else s=!1
if(s){a.U(1,1)
s=e.length
if(s===0){a.U(0,1)
a.U(0,1)
a.U(0,1)
return}a.U(s-1,1)
if(0>=e.length)return A.a(e,0)
q=e[0]
if(q<=1){a.U(0,1)
a.U(q,1)}else{a.U(1,1)
a.U(q,8)}s=e.length
if(s===2){if(1>=s)return A.a(e,1)
a.U(e[1],8)}else B.c.i(c,q,0)
return}p=A.uK(c,b)
o=A.J(19,0,!1,t.p)
for(s=p.length,n=0;n<p.length;p.length===s||(0,A.L)(p),++n){m=p[n].a
if(!(m>=0&&m<19))return A.a(o,m)
B.c.i(o,m,o[m]+1)}l=A.e8(o,19,7)
k=A.e9(new Int32Array(A.p(l)),19)
s=l.length
r=18
for(;;){if(!(r>=4)){j=4
break}m=B.an[r]
if(!(m<s))return A.a(l,m)
if(l[m]!==0){j=r+1
break}--r}a.U(0,1)
a.U(j-4,4)
for(r=0;r<j;++r){m=B.an[r]
if(!(m<s))return A.a(l,m)
a.U(l[m],3)}a.U(0,1)
for(m=p.length,i=k.length,n=0;n<p.length;p.length===m||(0,A.L)(p),++n){h=p[n]
g=h.a
if(!(g>=0&&g<i))return A.a(k,g)
f=k[g]
if(!(g<s))return A.a(l,g)
a.U(f,l[g])
g=h.b
if(g>0)a.U(h.c,g)}s=e.length
if(s===1){if(0>=s)return A.a(e,0)
B.c.i(c,e[0],0)}},
uK(a,b){var s,r,q,p,o,n,m,l,k,j=A.j([],t.cF)
for(s=a.length,r=0;r<b;){if(!(r>=0&&r<s))return A.a(a,r)
q=a[r]
if(q===0){p=0
for(;;){o=r+p
if(o<b){if(!(o<s))return A.a(a,o)
n=a[o]===0}else n=!1
if(!n)break;++p}for(m=p;m>0;)if(m>=11){l=B.a.G(m,11,138)
B.c.C(j,new A.bY(18,7,l-11))
m-=l}else if(m>=3){l=B.a.G(m,3,10)
B.c.C(j,new A.bY(17,3,l-3))
m-=l}else{B.c.C(j,new A.bY(0,0,0));--m}r=o}else{B.c.C(j,new A.bY(q,0,0));++r
for(;;){if(r<b){if(!(r>=0&&r<s))return A.a(a,r)
n=a[r]===q}else n=!1
if(!n)break
p=0
for(;;){o=r+p
if(o<b){if(!(o>=0&&o<s))return A.a(a,o)
n=a[o]===q&&p<6}else n=!1
if(!n)break;++p}if(p>=3)B.c.C(j,new A.bY(16,2,p-3))
else for(k=0;k<p;++k)B.c.C(j,new A.bY(q,0,0))
r=o}}}return j},
e9(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=t.p,g=A.J(b,0,!1,h)
for(s=a.length,r=0,q=0;q<b;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if(p>r)r=p}if(r===0)return g
o=r+1
n=A.J(o,0,!1,h)
for(q=0;q<b;++q){if(!(q<s))return A.a(a,q)
m=a[q]
if(m>0){if(!(m<o))return A.a(n,m)
B.c.i(n,m,n[m]+1)}}B.c.i(n,0,0)
l=A.J(o,0,!1,h)
for(k=0,j=1;j<=r;++j){h=j-1
if(!(h<o))return A.a(n,h)
k=k+n[h]<<1>>>0
B.c.i(l,j,k)}for(q=0;q<b;++q){if(!(q<s))return A.a(a,q)
i=a[q]
if(i>0){if(!(i<o))return A.a(l,i)
B.c.i(g,q,A.vt(l[i],i))
B.c.i(l,i,l[i]+1)}}return g},
vt(a,b){var s,r
for(s=0,r=0;r<b;++r){s=(s<<1|a&1)>>>0
a=a>>>1}return s},
mf:function mf(a){this.a=a},
bY:function bY(a,b,c){this.a=a
this.b=b
this.c=c},
bV(a,b){return((a^b)>>>1&2139062143)+((a&b)>>>0)},
db(a){if(a<0)return 0
if(a>255)return 255
return a},
lb(a,b,c){return Math.abs(b-c)-Math.abs(a-c)},
tH(a,b,c){return 4278190080},
tI(a,b,c){return a},
tN(a,b,c){if(!(c>=0&&c<b.length))return A.a(b,c)
return b[c]},
tO(a,b,c){var s=c+1
if(!(s>=0&&s<b.length))return A.a(b,s)
return b[s]},
tP(a,b,c){var s=c-1
if(!(s>=0&&s<b.length))return A.a(b,s)
return b[s]},
tQ(a,b,c){var s,r,q=b.length
if(!(c>=0&&c<q))return A.a(b,c)
s=b[c]
r=c+1
if(!(r<q))return A.a(b,r)
return A.bV(A.bV(a,b[r]),s)},
tR(a,b,c){var s=c-1
if(!(s>=0&&s<b.length))return A.a(b,s)
return A.bV(a,b[s])},
tS(a,b,c){if(!(c>=0&&c<b.length))return A.a(b,c)
return A.bV(a,b[c])},
tT(a,b,c){var s=c-1,r=b.length
if(!(s>=0&&s<r))return A.a(b,s)
s=b[s]
if(!(c>=0&&c<r))return A.a(b,c)
return A.bV(s,b[c])},
tU(a,b,c){var s,r,q=b.length
if(!(c>=0&&c<q))return A.a(b,c)
s=b[c]
r=c+1
if(!(r<q))return A.a(b,r)
return A.bV(s,b[r])},
tJ(a,b,c){var s,r,q=c-1,p=b.length
if(!(q>=0&&q<p))return A.a(b,q)
q=b[q]
if(!(c>=0&&c<p))return A.a(b,c)
s=b[c]
r=c+1
if(!(r<p))return A.a(b,r)
r=b[r]
return A.bV(A.bV(a,q),A.bV(s,r))},
tK(a,b,c){var s,r,q=b.length
if(!(c>=0&&c<q))return A.a(b,c)
s=b[c]
r=c-1
if(!(r>=0&&r<q))return A.a(b,r)
r=b[r]
return A.lb(s>>>24,a>>>24,r>>>24)+A.lb(s>>>16&255,a>>>16&255,r>>>16&255)+A.lb(s>>>8&255,a>>>8&255,r>>>8&255)+A.lb(s&255,a&255,r&255)<=0?s:a},
tL(a,b,c){var s,r,q=b.length
if(!(c>=0&&c<q))return A.a(b,c)
s=b[c]
r=c-1
if(!(r>=0&&r<q))return A.a(b,r)
r=b[r]
return(A.db((a>>>24)+(s>>>24)-(r>>>24))<<24|A.db((a>>>16&255)+(s>>>16&255)-(r>>>16&255))<<16|A.db((a>>>8&255)+(s>>>8&255)-(r>>>8&255))<<8|A.db((a&255)+(s&255)-(r&255)))>>>0},
tM(a,b,c){var s,r,q,p,o,n=b.length
if(!(c>=0&&c<n))return A.a(b,c)
s=b[c]
r=c-1
if(!(r>=0&&r<n))return A.a(b,r)
r=b[r]
q=A.bV(a,s)
s=q>>>24
n=q>>>16&255
p=q>>>8&255
o=q>>>0&255
return(A.db(s+B.a.T(s-(r>>>24),2))<<24|A.db(n+B.a.T(n-(r>>>16&255),2))<<16|A.db(p+B.a.T(p-(r>>>8&255),2))<<8|A.db(o+B.a.T(o-(r&255),2)))>>>0},
da:function da(a,b){this.a=a
this.b=b},
ip:function ip(a){var _=this
_.a=a
_.c=_.b=0
_.d=null
_.e=0},
lf:function lf(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.f=_.e=_.d=0
_.r=1
_.w=!1
_.x=$
_.y=!1},
nO(a){var s,r=a.length,q=new Uint8Array(r)
for(s=0;s<r;++s){if(!(s<r))return A.a(q,s)
q[s]=a.charCodeAt(s)}return q},
vL(a,b,c,d,e,f,g,h){var s,r,q=A.a0(!1,8192)
A.e6(q,g>>>1)
A.e6(q,h>>>1)
A.e6(q,f-1)
A.e6(q,e-1)
A.e6(q,B.a.G(c,0,16777215))
q.n(3)
for(s=d.length,r=0;r<d.length;d.length===s||(0,A.L)(d),++r)d[r].ij(q)
return J.C(B.d.gq(q.c),0,q.a)},
pF(a){var s,r,q,p,o,n
for(s=a.length,r=4,q=0;q<s;++q){p=a[q].b.length
o=(p&1)===1?1:0
r+=8+p+o}n=A.a0(!1,8192)
n.a2(A.nO("RIFF"))
n.K(r)
n.a2(A.nO("WEBP"))
for(s=a.length,q=0;q<a.length;a.length===s||(0,A.L)(a),++q)a[q].ij(n)
return J.C(B.d.gq(n.c),0,n.a)},
e6(a,b){a.n(b&255)
a.n(B.a.j(b,8)&255)
a.n(B.a.j(b,16)&255)},
bW:function bW(a,b){this.a=a
this.b=b},
fx:function fx(){},
hC:function hC(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.r=_.f=$
_.w=1
_.y=_.x=$},
mS(a){var s,r=J.bM(a,t.a6)
for(s=0;s<a;++s)r[s]=new A.hh()
return new A.ex(r,0)},
rc(){var s,r,q=J.ag(5,t.lJ)
for(s=0;s<5;++s)q[s]=A.mS(0)
r=J.ag(64,t.lq)
for(s=0;s<64;++s)r[s]=new A.hi()
return new A.ew(q,r)},
hh:function hh(){this.b=this.a=0},
hi:function hi(){this.b=this.a=0},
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
hj:function hj(a){this.a=a
this.b=null},
dX:function dX(a,b){this.a=a
this.b=b},
bX:function bX(a,b){var _=this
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
eH:function eH(a,b){var _=this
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
lg:function lg(a){this.a=null
this.b=a
this.c=null},
lk:function lk(a,b){this.a=a
this.b=b},
li:function li(a,b){this.a=a
this.b=b},
lj:function lj(a,b,c){this.a=a
this.b=b
this.c=c},
lh:function lh(a,b){this.a=a
this.b=b},
tX(a){var s,r,q,p,o,n,m,l,k,j=null,i=t.g,h=0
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
if(p)throw A.e(A.k("WebP animation frames must fit the "+a.gN()+"x"+a.gJ()+" canvas, but frame "+h+" is "+q.gN()+"x"+q.gJ()+"."));++h}},
lm(a,b){var s
if(a==null)return 0
s=b.$1(a)
return B.a.G(B.b.aw(s),0,255)},
u_(a){var s=a.c
if(s==null)return null
return s.b===B.S?s.c:A.mU(s).hL()},
tZ(a){var s,r,q,p,o,n
for(s=a.gai(),r=s.length,q=0;q<s.length;s.length===r||(0,A.L)(s),++q){p=s[q]
if(!(p.gae()===2||p.gae()===4))continue
for(o=p.a,o=o.gI(o);o.E();){n=o.gR()
if(n.gv()!==n.gH())return!0}}return!1},
tY(a){var s
if(a.gbh().gd3(0))return null
s=A.a0(!1,8192)
a.gbh().b_(s)
return J.C(B.d.gq(s.c),0,s.a)},
ll:function ll(){},
ln:function ln(){},
lo:function lo(){},
lp:function lp(){},
lq:function lq(){},
mU(a){return new A.bI(a.a,a.b,B.d.iz(a.c,0))},
hk:function hk(a,b){this.a=a
this.b=b},
bI:function bI(a,b,c){this.a=a
this.b=b
this.c=c},
V(a,b,c,d,e,f,g,h,i,j,k,l,m){var s,r=null,q=new A.an(r,r,r,a,h,e,d,0)
B.c.C(q.gai(),q)
if(l<0||f<0)A.a1(A.aR("Invalid image dimensions "+l+"x"+f,r))
q.c=g
if(b!=null)q.e=A.en(b)
s=!1
if(j==null)if(m)s=q.gL()===B.A||q.gL()===B.w||q.gL()===B.B||q.gL()===B.e||q.gL()===B.n
q.fg(l,f,c,i,s?q.jx(c,k,i):j)
return q},
ho(a,b,c,d){var s,r,q,p,o=null,n=a.e
n=n==null?o:A.en(n)
s=a.c
s=s==null?o:A.mU(s)
r=a.w
q=a.r
p=a.f
p=p==null?o:new A.bg(new Uint8Array(A.p(p.a)))
r=new A.an(o,s,n,p,q,r,a.y,a.z)
r.iS(a,b,c,d)
return r},
aL(a,b,c){var s,r,q,p,o,n=null,m=a.a
m=m==null?n:m.br(c)
s=a.e
s=s==null?n:A.en(s)
r=a.c
r=r==null?n:A.mU(r)
q=a.w
p=a.r
o=a.f
o=o==null?n:new A.bg(new Uint8Array(A.p(o.a)))
q=new A.an(m,r,s,o,p,q,a.y,a.z)
q.iR(a,b,c)
return q},
hg:function hg(a,b){this.a=a
this.b=b},
an:function an(a,b,c,d,e,f,g,h){var _=this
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
jD:function jD(a,b){this.a=a
this.b=b},
jC:function jC(){},
ao:function ao(){},
re(a,b,c){return new A.dt(new Uint16Array(a*b*c),a,b,c)},
dt:function dt(a,b,c,d){var _=this
_.d=a
_.a=b
_.b=c
_.c=d},
rf(a,b,c){return new A.du(new Float32Array(a*b*c),a,b,c)},
du:function du(a,b,c,d){var _=this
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
dv:function dv(a,b,c,d,e,f){var _=this
_.d=a
_.e=b
_.f=c
_.r=null
_.a=d
_.b=e
_.c=f},
cK:function cK(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
dw:function dw(a,b,c,d,e,f){var _=this
_.d=a
_.e=b
_.f=c
_.r=null
_.a=d
_.b=e
_.c=f},
rg(a,b,c){return new A.dx(new Uint32Array(a*b*c),a,b,c)},
dx:function dx(a,b,c,d){var _=this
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
ox(a,b,c){return new A.dz(new Uint8Array(a*b*c),null,a,b,c)},
dz:function dz(a,b,c,d,e){var _=this
_.d=a
_.e=b
_.a=c
_.b=d
_.c=e},
eI:function eI(a,b){this.a=a
this.b=b},
b4:function b4(){},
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
f6:function f6(a,b,c){this.c=a
this.a=b
this.b=c},
f7:function f7(a,b,c){this.c=a
this.a=b
this.b=c},
dL:function dL(a,b,c){this.c=a
this.a=b
this.b=c},
oL(a){return new A.aW(new Uint8Array(A.p(a.c)),a.a,a.b)},
aW:function aW(a,b,c){this.c=a
this.a=b
this.b=c},
n2(a){return new A.cV(-1,0,-a.c,a)},
cV:function cV(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n3(a){return new A.cW(-1,0,-a.c,a)},
cW:function cW(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n4(a){return new A.cX(-1,0,-a.c,a)},
cX:function cX(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n5(a){return new A.cY(-1,0,-a.c,a)},
cY:function cY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n6(a){return new A.cZ(-1,0,-a.c,a)},
cZ:function cZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
n7(a){return new A.d_(-1,0,-a.c,a)},
d_:function d_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
bm(a,b,c,d,e){a.aa(b-1,c)
return new A.hS(a,b,b+d-1,c+e-1)},
hS:function hS(a,b,c,d){var _=this
_.a=a
_.b=b
_.d=c
_.e=d},
f8(a){return new A.d0(-1,0,0,-1,0,a)},
d0:function d0(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
n8(a){return new A.d1(-1,0,-a.c,a)},
d1:function d1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
f9(a){return new A.d2(-1,0,0,-2,0,a)},
d2:function d2(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
n9(a){return new A.d3(-1,0,-a.c,a)},
d3:function d3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fa(a){return new A.d4(-1,0,0,-(a.c<<2>>>0),a)},
d4:function d4(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
k8(a){return new A.d5(-1,0,-a.c,a)},
d5:function d5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
E:function E(){},
pG(a,b){var s
if(b===B.C)s=A.bc(a)>0
else s=a.gL()===B.e&&!a.gaz()
return s},
pX(a,b){return b>=5&&b<=8?a.gJ():a.gN()},
pW(a,b){return b>=5&&b<=8?a.gN():a.gJ()},
wv(a,b,c,d,e,f,g,h,i,j,k,l){var s,r,q,p,o
if(!A.pG(a,c))return!1
s=a.X()
r=A.bc(a)
q=new A.lT(s,r,A.pX(a,l),A.pW(a,l))
q.j0(a,l)
p=b.X()
o=b.a.gaA()
if(c===B.C){if(A.bc(b)!==r)return!1
A.vs(q,p,o,d,e,f,g,j,k)
return!0}if(b.gL()!==B.e||b.a.c!==a.a.c)return!1
switch(c.a){case 1:A.vr(q,p,o,d,e,f,g,h,i)
return!0
case 3:A.vp(q,p,o,d,e,f,g,h,i)
return!0
case 2:A.vq(q,p,o,d,e,f,g,h,i)
return!0
case 0:return!1}},
vs(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a.b,d=a.a,c=new Int32Array(a3)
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
vr(a,b,a0,a1,a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h=a.b,g=a.c-1,f=a.d-1,e=new Int32Array(a3),d=new Int32Array(a3),c=new Float64Array(a3)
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
A.vh(p,j+l*i,j+k*i,b,(a2+n)*a0+o,h,a3,e,d,c,m-l)}},
vh(a,b,a0,a1,a2,a3,a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
for(s=a.length,r=a5.length,q=a6.length,p=a7.length,o=0;o<a4;++o){if(!(o<r))return A.a(a5,o)
n=a5[o]
m=b+n
if(!(o<q))return A.a(a6,o)
l=a6[o]
k=b+l
j=a0+n
i=a0+l
if(!(o<p))return A.a(a7,o)
h=a7[o]
for(g=0;g<a3;++g,a2=c){n=m+g
if(!(n>=0&&n<s))return A.a(a,n)
f=a[n]
e=B.d.k(a,k+g)
n=j+g
if(!(n>=0&&n<s))return A.a(a,n)
d=a[n]
c=a2+1
n=B.b.h(f+h*(e-f+a8*(f+B.d.k(a,i+g)-d-e))+a8*(d-f))
a1.$flags&2&&A.b(a1)
if(!(a2>=0&&a2<a1.length))return A.a(a1,a2)
a1[a2]=n}}},
vp(a5,a6,a7,a8,a9,b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a5.b,a3=new Int32Array(b0),a4=new Int32Array(b0)
for(s=0;s<b0;s=q){r=B.b.h(s*b2)
q=s+1
p=B.b.h(q*b2)
if(p===r)++p
if(!(s<b0))return A.a(a3,s)
a3[s]=r
if(!(s<b0))return A.a(a4,s)
a4[s]=p}o=new Int32Array(a2)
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
A.vF(n,c+d*b+r*a,e,a,a2,o)}a0=1/(g*e)
for(e=a6.$flags|0,f=0;f<a2;++f,h=a1){a1=h+1
c=B.b.h(o[f]*a0)
e&2&&A.b(a6)
if(!(h>=0&&h<a6.length))return A.a(a6,h)
a6[h]=c}}}},
vF(a,b,c,d,e,f){var s,r,q,p,o,n,m
for(s=f.length,r=a.length,q=f.$flags|0,p=0;p<c;++p,b+=d)for(o=0;o<e;++o){if(!(o<s))return A.a(f,o)
n=f[o]
m=b+o
if(!(m>=0&&m<r))return A.a(a,m)
m=a[m]
q&2&&A.b(f)
f[o]=n+m}},
vq(c0,c1,c2,c3,c4,c5,c6,c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=c0.b,b5=c0.a,b6=c5*4,b7=new Int32Array(b6),b8=new Uint8Array(b6),b9=new Float64Array(c5)
for(s=c0.f,r=c0.c,q=0;q<c5;++q){p=q*c7
o=B.b.h(p)
if(!(q<c5))return A.a(b9,q)
b9[q]=p-o
for(n=q*4,m=0;m<4;++m){l=o+m-1
k=n+m
s===$&&A.c("colStep")
if(!(k<b6))return A.a(b7,k)
b7[k]=l*s
j=l<0||l>=r?0:1
if(!(k<b6))return A.a(b8,k)
b8[k]=j}}i=new Int32Array(4)
h=new Uint8Array(4)
g=new Int32Array(16)
f=new Float64Array(4)
for(s=c1.$flags|0,r=b5.length,n=c3*b4,k=c0.e,j=c0.r,e=c0.d,d=0;d<c6;++d){c=d*c8
b=B.b.h(c)
a=c-b
for(m=0;m<4;++m){a0=b+m-1
k===$&&A.c("base")
j===$&&A.c("rowStep")
if(!(m<4))return A.a(i,m)
i[m]=k+a0*j
a1=a0<0||a0>=e?0:1
if(!(m<4))return A.a(h,m)
h[m]=a1}a2=(c4+d)*c2+n
for(q=0;q<c5;++q){a1=i[1]
a3=q*4
a4=a3+1
if(!(a4<b6))return A.a(b7,a4)
a5=a1+b7[a4]
for(a6=0;a6<4;++a6)for(a1=a6*4,m=0;m<4;++m){a4=a1+m
if(h[a6]!==0){a7=a3+m
if(!(a7<b6))return A.a(b8,a7)
a7=b8[a7]===0}else a7=!0
if(a7)a7=a5
else{a7=i[a6]
a8=a3+m
if(!(a8<b6))return A.a(b7,a8)
a8=a7+b7[a8]
a7=a8}if(!(a4<16))return A.a(g,a4)
g[a4]=a7}a9=b9[q]
for(b0=0;b0<b4;++b0,a2=b3){for(a6=0;a6<4;++a6){b1=a6*4
if(!(b1<16))return A.a(g,b1)
a1=g[b1]+b0
if(!(a1>=0&&a1<r))return A.a(b5,a1)
a1=b5[a1]
a3=b1+1
if(!(a3<16))return A.a(g,a3)
a3=g[a3]+b0
if(!(a3>=0&&a3<r))return A.a(b5,a3)
a3=b5[a3]
a4=b1+2
if(!(a4<16))return A.a(g,a4)
a4=g[a4]+b0
if(!(a4>=0&&a4<r))return A.a(b5,a4)
a4=b5[a4]
a7=b1+3
if(!(a7<16))return A.a(g,a7)
a7=g[a7]+b0
if(!(a7>=0&&a7<r))return A.a(b5,a7)
a7=A.po(a9,a1,a3,a4,b5[a7])
if(!(a6<4))return A.a(f,a6)
f[a6]=a7}b2=A.po(a,f[0],f[1],f[2],f[3])
b3=a2+1
if(b2<0)a1=0
else a1=b2>255?255:B.b.h(b2)
s&2&&A.b(c1)
if(!(a2>=0&&a2<c1.length))return A.a(c1,a2)
c1[a2]=a1}}}},
po(a,b,c,d,e){var s=-b,r=a*a
return c+0.5*(a*(s+d)+r*(2*b-5*c+4*d-e)+r*a*(s+3*c-3*d+e))},
lT:function lT(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.r=_.f=_.e=$},
vY(f0,f1,f2,f3,f4,f5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7=null,e8="ifd0",e9={}
e9.a=f3
s=f5==null
if(s&&f2==null)throw A.e(A.k("Invalid size"))
if(f0.gaz())e9.a=B.C
r=1
if(f0.gbh().k(0,e8).a.ab(274)&&f0.gbh().k(0,e8).gbY()!==1){q=f0.gbh().k(0,e8).gbY()
q.toString
if(q>=2&&q<=8&&B.c.mz(f0.gai(),new A.mi(e9)))r=q
else f0=A.pE(f0)}p=A.pX(f0,r)
o=A.pW(f0,r)
if(f2==null||f2<=0){f5.toString
f2=B.b.aw(f5*(o/p))}if(s||f5<=0)f5=B.b.aw(f2*(p/o))
if(f5===p&&f2===o)return r===1?A.aL(f0,!1,!1):A.pE(f0)
n=new Int32Array(f5)
for(m=0;m<f5;++m){s=B.a.a3(m*p,f5)
if(!(m<f5))return A.a(n,m)
n[m]=s}l=new Int32Array(f2)
for(k=0;k<f2;++k){s=B.a.a3(k*o,f2)
if(!(k<f2))return A.a(l,k)
l[k]=s}j=f0.gai().length
for(s=r>=5,q=t.g,i=r<=8,h=e7,g=0;g<j;++g){f=f0.x
if(f===$)f=f0.x=A.j([],q)
if(!(g<f.length))return A.a(f,g)
e=f[g]
d=A.ho(e,f2,!0,f5)
c=h==null
if(!c)h.aX(d)
if(c)h=d
c=s&&i
b=e.a
if(c){c=b==null?e7:b.a
if(c==null)c=0}else{c=b==null?e7:b.b
if(c==null)c=0}a=c/f2
if(s&&i){c=b==null?e7:b.b
if(c==null)c=0}else{c=b==null?e7:b.a
if(c==null)c=0}a0=c/f5
if(A.wv(e,d,e9.a,0,0,f5,f2,a0,a,n,l,r))continue
c=e9.a
if(c===B.dD){a1=e.ao(0,0)
for(k=0;k<f2;k=a3){a2=B.b.h(k*a)
a3=k+1
a4=B.b.h(a3*a)
if(a4===a2)++a4
for(m=0;m<f5;m=a6){a5=B.b.h(m*a0)
a6=m+1
a7=B.b.h(a6*a0)
if(a7===a5)++a7
for(a8=a2,a9=0,b0=0,b1=0,b2=0,b3=0;a8<a4;++a8)for(b4=a5;b4<a7;++b4,++b3){c=e.a
if(c!=null)c.S(b4,a8,a1)
a9+=a1.gu()
b0+=a1.gA()
b1+=a1.gB()
b2+=a1.gv()}b5=1/b3
c=d.a
if(c!=null)c.aB(m,k,a9*b5,b0*b5,b1*b5,b2*b5)}}}else if(c===B.C){c=e.a
if((c==null?e7:c.gO())!=null)for(k=0;k<f2;++k){if(!(k<f2))return A.a(l,k)
b6=l[k]
for(m=0;m<f5;++m){if(!(m<f5))return A.a(n,m)
c=n[m]
b=e.a
c=b==null?e7:B.b.h(b.aV(c,b6).gW())
if(c==null)c=0
b=d.a
if(b!=null)b.aP(m,k,c)}}else{a1=e.ao(0,0)
for(k=0;k<f2;++k){if(!(k<f2))return A.a(l,k)
a8=l[k]
for(m=0;m<f5;++m){if(!(m<f5))return A.a(n,m)
c=n[m]
b=e.a
if(b!=null)b.S(c,a8,a1)
c=a1.gu()
b=a1.gA()
b7=a1.gB()
b8=a1.gv()
b9=d.a
if(b9!=null)b9.aB(m,k,c,b,b7,b8)}}}}else if(c===B.dC){c0=e.ao(0,0)
c1=e.ao(0,0)
c2=e.ao(0,0)
c3=e.ao(0,0)
c=e.a
b=c==null
b7=b?e7:c.a
c4=(b7==null?0:b7)-1
c=b?e7:c.b
c5=(c==null?0:c)-1
for(k=0;k<f2;++k){c6=k*a
c7=B.b.h(c6)
c8=c6-c7
c9=B.a.G(c7+1,0,c5)
for(m=0;m<f5;++m){d0=m*a0
d1=B.b.h(d0)
d2=d0-d1
d3=B.a.G(d1+1,0,c4)
c=e.a
if(c!=null)c.S(d1,c7,c0)
c=e.a
if(c!=null)c.S(d1,c9,c1)
c=e.a
if(c!=null)c.S(d3,c7,c2)
c=e.a
if(c!=null)c.S(d3,c9,c3)
c=c0.gu()
b=c2.gu()
b7=c1.gu()
b8=c3.gu()
b9=c0.gA()
d4=c2.gA()
d5=c1.gA()
d6=c3.gA()
d7=c0.gB()
d8=c2.gB()
d9=c1.gB()
e0=c3.gB()
e1=c0.gv()
e2=c2.gv()
e3=c1.gv()
e4=c3.gv()
e5=d.a
if(e5!=null)e5.aB(m,k,c+d2*(b-c+c8*(c+b8-b7-b))+c8*(b7-c),b9+d2*(d4-b9+c8*(b9+d6-d5-d4))+c8*(d5-b9),d7+d2*(d8-d7+c8*(d7+e0-d9-d8))+c8*(d9-d7),e1+d2*(e2-e1+c8*(e1+e4-e3-e2))+c8*(e3-e1))}}}else for(k=0;k<f2;++k){e6=k*a
for(m=0;m<f5;++m)d.cc(m,k,e.eD(m*a0,e6,e9.a))}}if(r!==1)h.gbh().k(0,e8).sbY(e7)
h.toString
return h},
mi:function mi(a){this.a=a},
w6(a,b){switch(b.a){case 0:A.mq(a)
break
case 1:A.pO(a)
break
case 2:A.w7(a)
break}return a},
pO(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=null,a2=a3.gai().length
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
if(!n){j=J.M(o.gq(o))
if(j==null){o=p.a
o=o==null?a1:o.gq(o)
if(o==null)o=B.d.gq(new Uint8Array(0))
j=J.M(o)}i=p.a.gaA()
h=new Uint8Array(i)
for(g=l-1,f=0;f<k;++f,--g){e=f*i
d=g*i
B.d.ac(h,0,i,j,e)
B.d.ac(j,e,e+i,j,d)
B.d.ap(j,d,d+i,h)}continue}o=a3.a
if((o==null?a1:o.gO())!=null)for(g=l-1,f=0;f<k;++f,--g)for(c=0;c<m;++c){o=p.a
b=o==null?a1:o.S(c,f,a1)
if(b==null)b=new A.E()
o=p.a
a=o==null?a1:o.S(c,g,a1)
if(a==null)a=new A.E()
a0=b.gW()
b.sW(a.gW())
a.sW(a0)}else for(g=l-1,f=0;f<k;++f,--g)for(c=0;c<m;++c){o=p.a
b=o==null?a1:o.S(c,f,a1)
if(b==null)b=new A.E()
o=p.a
a=o==null?a1:o.S(c,g,a1)
if(a==null)a=new A.E()
a0=b.gu()
b.su(a.gu())
a.su(a0)
a0=b.gA()
b.sA(a.gA())
a.sA(a0)
a0=b.gB()
b.sB(a.gB())
a.sB(a0)
a0=b.gv()
b.sv(a.gv())
a.sv(a0)}}return a3},
mq(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=null,a1=a2.gai().length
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
j=A.bc(p)
if(j>0){o=p.a
i=o==null?a0:J.M(o.gq(o))
if(i==null){o=p.a
o=o==null?a0:o.gq(o)
if(o==null)o=B.d.gq(new Uint8Array(0))
i=J.M(o)}h=p.a.gaA()
for(g=0;g<l;++g)A.q0(i,g*h,m,j)
continue}o=a2.a
if((o==null?a0:o.gO())!=null)for(f=m-1,g=0;g<l;++g)for(e=f,d=0;d<k;++d,--e){o=p.a
c=o==null?a0:o.S(d,g,a0)
if(c==null)c=new A.E()
o=p.a
b=o==null?a0:o.S(e,g,a0)
if(b==null)b=new A.E()
a=c.gW()
c.sW(b.gW())
b.sW(a)}else for(f=m-1,g=0;g<l;++g)for(e=f,d=0;d<k;++d,--e){o=p.a
c=o==null?a0:o.S(d,g,a0)
if(c==null)c=new A.E()
o=p.a
b=o==null?a0:o.S(e,g,a0)
if(b==null)b=new A.E()
a=c.gu()
c.su(b.gu())
b.su(a)
a=c.gA()
c.sA(b.gA())
b.sA(a)
a=c.gB()
c.sB(b.gB())
b.sB(a)
a=c.gv()
c.sv(b.gv())
b.sv(a)}}return a2},
w7(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0=a1.gai().length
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
k=A.bc(p)
if(k>0){o=p.a
o=o==null?a:J.M(o.gq(o))
if(o==null){o=p.a
o=o==null?a:o.gq(o)
if(o==null)o=B.d.gq(new Uint8Array(0))
o=J.M(o)}A.q0(o,0,m*l,k)
continue}o=p.a
if((o==null?a:o.gO())!=null)for(j=l-1,i=m-1,h=0;h<=j;++h,--j){g=h===j?B.a.T(m,2):m
for(f=i,e=0;e<g;++e,--f){o=p.a
d=o==null?a:o.S(e,h,a)
if(d==null)d=new A.E()
o=p.a
c=o==null?a:o.S(f,j,a)
if(c==null)c=new A.E()
b=d.gW()
d.sW(c.gW())
c.sW(b)}}else for(j=l-1,i=m-1,h=0;h<=j;++h,--j){g=h===j?B.a.T(m,2):m
for(f=i,e=0;e<g;++e,--f){o=p.a
d=o==null?a:o.S(e,h,a)
if(d==null)d=new A.E()
o=p.a
c=o==null?a:o.S(f,j,a)
if(c==null)c=new A.E()
b=d.gu()
d.su(c.gu())
c.su(b)
b=d.gA()
d.sA(c.gA())
c.sA(b)
b=d.gB()
d.sB(c.gB())
c.sB(b)
b=d.gv()
d.sv(c.gv())
c.sv(b)}}}return a1},
jk:function jk(a,b){this.a=a
this.b=b},
iR(a,b){var s,r,q,p=A.p9(a),o=A.oy(new A.eD(p,B.T,!0,B.b0))
try{s=o.ad(b).X()
if(J.be(s)===b)o.ad(1).X()
return s}catch(q){p=A.aO(q)
if(p instanceof A.bv){r=p
p=A.k("Invalid compressed data: "+r.a)
throw A.e(p)}else throw q}finally{o.hF()}},
p9(a){var s=new A.iC(B.U)
s.eU(a,B.U,null,null)
return s},
iC:function iC(a){var _=this
_.b=null
_.c=0
_.d=$
_.a=a},
k(a){return new A.hp(a)},
hp:function hp(a){this.a=a},
v(a,b,c,d){var s=J.af(a),r=s.gt(a)
s=c==null?s.gt(a):d+c
return new A.ac(a,d,Math.min(r,s),d,b)},
w(a,b,c){var s=a.a,r=a.d,q=J.be(s),p=b==null?a.c:a.d+c+b
return new A.ac(s,a.b,Math.min(q,p),r+c,a.e)},
ac:function ac(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
n1(a,b,c){var s=new Int32Array(256),r=new Int32Array(0),q=new Int32Array(65536)
s=new A.hO(c,s,r,q,new Uint16Array(65536))
s.kJ(b)
s.hr(a)
return s},
hO:function hO(a,b,c,d,e){var _=this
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
a0(a,b){return new A.hQ(a,new Uint8Array(b))},
hQ:function hQ(a,b){this.a=0
this.b=a
this.c=b},
kA:function kA(a,b){this.a=a
this.b=b},
i8:function i8(){},
b6:function b6(a,b){this.a=a
this.b=b},
hL:function hL(a,b){this.a=a
this.b=b},
jZ:function jZ(a){this.c=a},
k_:function k_(){},
eP:function eP(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
rx(a){var s=null,r=A.pK(a)
if(r==null)return s
return new A.hM(a,r.gN(),r.gJ(),A.o7(r,4,3).a,s,s,s)},
ry(a){var s,r,q,p,o,n,m=null,l=A.pK(a.a),k=l.gJ()>l.gN()?a.b:m,j=A.vY(l,m,k,B.C,m,l.gN()>=l.gJ()?a.b:m)
k=a.c
s=A.w2(k,j)
if(s==null)return m
r=new Uint8Array(A.p(s))
q=j.gN()
p=j.gJ()
o=l.gJ()
n=l.gN()
k=$.qw().mQ(k,m)
return new A.hM(r,q,p,a.d?A.o7(j,4,3).a:m,k,o,n)},
hM:function hM(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
k2:function k2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lr:function lr(a,b,c){this.a=a
this.b=b
this.c=c},
fy:function fy(a,b){this.a=a
this.b=b},
nL(){var s=0,r=A.vi(t.w),q,p,o
var $async$nL=A.vJ(function(a,b){if(a===1)return A.uE(b,r)
for(;;)switch(s){case 0:$.mD().ht(new A.eP("[native implementations worker]: Starting...",null,$.nQ().$1(null),B.dI))
q=A.bC(v.G.self)
p=new A.mC()
if(typeof p=="function")A.a1(A.aR("Attempting to rewrap a JS function.",null))
o=function(c,d){return function(e){return c(d,e,arguments.length)}}(A.uM,p)
o[$.nP()]=p
q.onmessage=o
return A.uF(null,r)}})
return A.uG($async$nL,r)},
pz(a,b){var s,r,q
try{A.bC(v.G.self).postMessage(A.nI(A.mZ(["label",a,"data",b],t.N,t.z)))}catch(q){s=A.aO(q)
r=A.c2(q)
$.mD().hO(u.g+A.y(s)+", "+A.y(r))}},
vo(a,b,c){var s,r,q,p
a=a
if(a!=null)try{s=A.nI(a)
if(s!=null)a=s}catch(p){a=J.ee(a)}try{A.bC(v.G.self).postMessage(A.nI(A.mZ(["label","stacktrace","origin",c,"error",a,"stacktrace",b.D(0)],t.N,t.X)))}catch(p){r=A.aO(p)
q=A.c2(p)
$.mD().hO(u.g+A.y(r)+", "+A.y(q))}},
mC:function mC(){},
rz(a){var s=B.m.mP(a,".")
if(s<0||s+1>=a.length)return a
return B.m.eP(a,s+1).toLowerCase()},
k3:function k3(a,b){this.a=a
this.b=b},
tc(a){throw A.e(A.bq("Uint64List not supported on the web."))},
ri(a,b,c){return J.mJ(a,b,c)},
nl(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bo(b,c,B.a.a3(a.byteLength,s))
return J.C(B.d.gq(a),a.byteOffset+b*s,(c-b)*s)},
oY(a,b,c){return J.a2(a,b,c)},
r8(a){return J.o4(a,0,null)},
r9(a){return a.nn(0,0,null)},
q2(a){return v.mangledGlobalNames[a]},
pV(a,b,c){A.vT(c,t.q,"T","max")
return Math.max(c.a(a),c.a(b))},
vS(a){var s,r=a.c
try{if(A.uY(a,r)){s=A.mM("Invalid gzip header checksum")
throw A.e(s)}}finally{a.c=A.n(r)}},
uY(a,b){var s,r,q,p,o,n,m,l,k
if(a.gt(0)<10)return!1
if(a.F()!==31||a.F()!==139||a.F()!==8)return!1
s=a.F()
if((s&2)===0)return!1
a.cd(0,6)
if((s&4)!==0){if(a.gt(0)<2)return!1
r=(a.F()|a.F()<<8)>>>0
if(a.gt(0)<r)return!1
a.cd(0,r)}for(q=0;q<2;++q)if((s&B.f8[q])!==0)for(;;){p=a.c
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
l=A.bd(a.eQ(k<8192?k:8192).X(),l)
m-=k}return(l&65535)!==(p|o<<8)>>>0},
pI(a,b){var s,r,q,p,o=a.gdG()
try{s=a.gt(a)
p=s
if(typeof p!=="number")return p.iq()
if(p<=0)return
p=s
if(typeof p!=="number")return p.dL()
p=p<65536?s:65536
r=new Uint8Array(p)
while(!a.geu()){q=a.i0(r,0,J.be(r))
p=q
if(typeof p!=="number")return p.iq()
if(p<=0)break
b.d8(r,q)}}finally{a.dO(o)}},
w8(a){var s=A.pP(a.ad(a.gt(0)).X(),1)
return s},
pP(a,b){var s=A.uy(a,b)
return s},
uy(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=b&65535,e=b>>>16,d=a.length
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
e+=f}f=B.a.a6(f,65521)
e=B.a.a6(e,65521)}return(e<<16|f)>>>0},
bd(a,b){var s,r,q,p
if(t.D.b(a)&&a.length>=32)return A.uO(a,b)
s=J.af(a)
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
uL(a){var s,r,q,p,o,n,m,l=new Uint32Array(8192)
for(s=0;s<256;++s){r=a[s]
if(!(s<8192))return A.a(l,s)
l[s]=r}for(q=1;q<32;++q)for(r=(q-1)*256,p=q*256,s=0;s<256;++s){o=r+s
if(!(o>=0&&o<8192))return A.a(l,o)
n=l[o]
o=p+s
m=l[n&255]
if(!(o<8192))return A.a(l,o)
l[o]=(n>>>8^m)>>>0}return l},
uO(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7=$.pB
if(c7==null)c7=$.pB=A.uL(B.D)
s=c8.length
r=J.o3(B.d.gq(c8),c8.byteOffset,s)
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
iP(a,b){var s,r,q,p=B.lf.gcb()
p=A.t(p,A.m(p).m("f.E"))
for(s=1,r="";s<=b;++s,r=q){q=B.b.h(B.b.a6(a/Math.pow(83,b-s),83))
if(q>=0&&q<p.length){if(!(q>=0&&q<p.length))return A.a(p,q)
q=p[q]}else q=null
q=r+A.y(q)}return r.charCodeAt(0)==0?r:r},
nE(a,b,c,d,e,f,g,h,i,j,k){var s,r,q,p,o,n,m,l
if(j==null)j=0
if(k==null)k=0
if(i==null)i=b.gN()
if(h==null)h=b.gJ()
if(e==null)e=a.gN()<b.gN()?a.gN():b.gN()
if(d==null)d=a.gJ()<b.gJ()?a.gJ():b.gJ()
s=c===B.ac
if(!s&&a.gaz())a=a.dC(a.gae())
r=h/d
q=i/e
p=t.p
o=J.ag(d,p)
for(n=0;n<d;++n)o[n]=k+B.b.h(n*r)
m=J.ag(e,p)
for(l=0;l<e;++l)m[l]=j+B.b.h(l*q)
if(s)A.uQ(b,a,f,g,e,d,m,o,null,B.b6)
else A.uN(b,a,f,g,e,d,m,o,c,!1,null,B.b6)
return a},
uQ(a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=a6.gN(),a3=a6.gJ(),a4=A.bc(a5)
if(a4>0&&A.bc(a6)===a4&&a5.gL()===a6.gL()&&a5.gaz()===a6.gaz()&&a7>=0&&a8>=0){s=a5.X()
r=a6.X()
q=a5.a.gaA()
p=a6.a.gaA()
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
if(a==null)a=new A.E()
a6.cc(a1,a0,a)}},
uN(a,b,c,d,e,f,g,h,i,j,a0,a1){var s,r,q,p,o,n,m,l,k
for(s=g.length,r=h.length,q=null,p=0;p<f;++p)for(o=d+p,n=0;n<e;++n){if(!(n<s))return A.a(g,n)
m=g[n]
if(!(p<r))return A.a(h,p)
l=h[p]
k=a.a
q=k==null?null:k.S(m,l,q)
if(q==null)q=new A.E()
A.w1(b,c+n,o,q,i,!1,a0,a1)}},
w1(a8,a9,b0,b1,b2,b3,b4,b5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7
if(!a8.hV(a9,b0))return a8
if(b2===B.ac||a8.gaz())if(a8.hV(a9,b0)){a8.aV(a9,b0).b9(b1)
return a8}s=b1.gaf()
r=b1.gag()
q=b1.gah()
p=b1.gt(b1)<4?1:b1.ga_()
if(p===0)return a8
o=a8.aV(a9,b0)
n=o.gaf()
m=o.gag()
l=o.gah()
k=o.ga_()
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
o.sa_(a6)
return a8},
pN(a,b,c,d,e,f,g){var s,r=B.b.G(Math.min(d,e),0,a.gN()-1),q=B.b.G(Math.min(f,g),0,a.gJ()-1),p=B.b.G(Math.max(d,e),0,a.gN()-1),o=B.b.G(Math.max(f,g),0,a.gJ()-1),n=a.a.bo(0,r,q,p-r+1,o-q+1)
for(s=n.a;n.E();)s.b9(c)
return a},
ck(a){if(a.gN()<1||a.gJ()<1||a.a==null)throw A.e(A.k("Cannot encode an empty image"))},
P(a,b){var s,r,q
try{r=a.$0()
return r}catch(q){s=A.aO(q)
if(s instanceof A.hp)throw q
throw A.e(A.k("Invalid image data: "+A.y(s)))}},
r5(a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=b2<16384,a5=a8>b0?b0:a8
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
ep(a,b,c){var s,r,q,p,o=$.ay()
o.$flags&2&&A.b(o)
o[0]=a
s=$.aH()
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
w5(a){var s,r,q,p,o,n,m=a.toLowerCase()
if(B.m.bs(m,".jpg")||B.m.bs(m,".jpeg")){s=new Uint8Array(64)
r=new Uint8Array(64)
q=new Float32Array(64)
p=new Float32Array(64)
o=new Int32Array(64)
n=new Int32Array(64)
s=new A.jO(s,r,q,p,o,n,new Int32Array(2048))
s.e=s.df(B.cg,B.ak)
s.f=s.df(B.bL,B.ak)
s.r=s.df(B.bo,B.bz)
s.w=s.df(B.bE,B.bV)
s.kI()
s.iu(100)
return s}if(B.m.bs(m,".png"))return A.rM()
if(B.m.bs(m,".tga"))return new A.kI()
if(B.m.bs(m,".gif"))return new A.jq()
if(B.m.bs(m,".tif")||B.m.bs(m,".tiff"))return new A.kN()
if(B.m.bs(m,".bmp"))return new A.j5()
if(B.m.bs(m,".ico"))return new A.jx()
if(B.m.bs(m,".cur"))return new A.j9()
if(B.m.bs(m,".pvr"))return new A.kx()
if(B.m.bs(m,".webp"))return new A.ll()
return null},
w4(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=268435456,e=A.oF(g)
if(e.aS(a))return e
s=A.oN(g)
if(s.aS(a))return s
r=new A.jm(f)
if(r.aS(a))return r
q=new A.lg(f)
if(q.aS(a))return q
p=new A.kK(f)
if(p.fT(A.v(a,!1,g,0),!0)!=null)return p
o=new A.km(f)
if(o.aS(a))return o
if(A.r4(a))return new A.jf(f)
n=A.qJ(!1,g)
if(n.aS(a))return n
m=A.J(A.ru(g),g,!1,t.jv)
l=new A.kg(new A.eO(m,t.p8),f)
if(l.aS(a))return l
k=new A.kE(f)
j=A.v(a,!1,g,0)
m=k.a=new A.fm(B.ay)
m.bC(j)
if(m.hX())return k
i=new A.jt(f)
if(i.aS(a))return i
h=new A.kt(f)
if(h.aS(a))return h
return g},
pK(a){var s=A.w4(a)
return s==null?null:s.bg(a,null)},
w2(a,b){var s=A.w5(a)
if(s==null)return null
return s.bV(b)},
ws(b3,b4,b5,b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
if($.nx==null){s=new Uint8Array(768)
for(r=0;r<256;++r){q=256+r
if(!(q<768))return A.a(s,q)
s[q]=r}for(r=256;r<512;++r){q=256+r
if(!(q<768))return A.a(s,q)
s[q]=255}$.nx=s}for(q=b4.length,p=b7.$flags|0,r=0;r<64;++r){o=b5+r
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
b7[a9]=l-b}for(q=$.nx,p=b6.$flags|0,r=0;r<64;++r){q.toString
o=B.a.j(b7[r]+8,4)
o=384+((o&2147483647)-((o&2147483648)>>>0))
if(!(o>=0&&o<768))return A.a(q,o)
o=q[o]
p&2&&A.b(b6)
if(!(r<64))return A.a(b6,r)
b6[r]=o}},
cl(a,b){return(a&65535)*b+((a>>>16)*b&65535)*65536>>>0},
wo(d1,d2,d3,d4,d5,d6,d7,d8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5=d8.a,c6=d8.b,c7=d8.c,c8=d1.b,c9=c8.length,d0=c9<=5
for(s=0;s<c9;++s){r=c8[s]
d0=d0&&r>=1&&r<c5}q=d3.length
if(q<c5||d4.length<c5||d5.length<c5||d6.length<c5||d1.a.length!==c5||d2.ghY().length<=4095||!d0)throw A.e(A.aR("optimalCover needs "+c5+" of every array",null))
p=c5+1
o=new Float64Array(p)
B.q.a9(o,1,p,1/0)
n=new Uint16Array(p)
m=new Uint8Array(p)
l=d2.ghY()
k=d1.a
j=new Float64Array(c9)
for(s=0;s<c9;++s){i=d2.hM(c8[s],d7)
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
b7=a7+d2.hM(b5>>>12,d7)}else{s=b4-1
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
bZ(a,b){return((a^b)>>>1&2139062143)+((a&b)>>>0)},
pi(a,b,c){var s,r,q,p,o=(a>>>24)+(b>>>24)-(c>>>24)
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
pj(a,b,c){var s,r,q,p,o=A.bZ(a,b),n=o>>>24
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
mb(a,b,c){return Math.abs(b-c)-Math.abs(a-c)},
py(a,b,c){return A.mb(a>>>24,b>>>24,c>>>24)+A.mb(a>>>16&255,b>>>16&255,c>>>16&255)+A.mb(a>>>8&255,b>>>8&255,c>>>8&255)+A.mb(a&255,b&255,c&255)<=0?a:b},
wq(a,b,c,d,e){switch(a){case 0:return 4278190080
case 1:return b
case 2:return c
case 3:return e
case 4:return d
case 5:return A.bZ(A.bZ(b,e),c)
case 6:return A.bZ(b,d)
case 7:return A.bZ(b,c)
case 8:return A.bZ(d,c)
case 9:return A.bZ(c,e)
case 10:return A.bZ(A.bZ(b,d),A.bZ(c,e))
case 11:return A.py(c,b,d)
case 12:return A.pi(b,c,d)
default:return A.pj(b,c,d)}},
wy(b5,b6,b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=A.J(b8*b9,11,!1,t.p),b3=new Int32Array(14),b4=new Uint32Array(14)
for(s=b5.length,r=0;r<b9;++r)for(q=r*b8,p=r*c0,o=p+c0,n=0;n<b8;++n){m=n*c0
l=B.a.G(m+c0,0,b6)
k=B.a.G(o,0,b7)
B.u.a9(b3,0,14,0)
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
b4[11]=A.py(a,c,a0)
b4[12]=A.pi(c,a,a0)
b4[13]=A.pj(c,a,a0)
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
vN(a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=B.a.gep(a9)-1
for(s=a1.length,r=b0.length,q=a5.$flags|0,p=a2.$flags|0,o=a3.$flags|0,n=a4.$flags|0,m=0;m<a7;++m){l=m*a6
k=B.a.a1(m,a0)*a8
for(j=m===0,i=0;i<a6;++i){h=l+i
if(j)if(i===0)g=4278190080
else{f=h-1
if(!(f>=0&&f<s))return A.a(a1,f)
g=a1[f]}else{f=h-a6
if(i===0){if(!(f>=0&&f<s))return A.a(a1,f)
g=a1[f]}else{e=k+B.a.a1(i,a0)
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
g=A.wq(e,d,c,b,a1[f])}}if(!(h>=0&&h<s))return A.a(a1,h)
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
xg(a,b,c,d){var s,r,q,p,o,n,m,l,k,j=b*c,i=A.J(280,0,!1,t.p)
for(s=d.length,r=0;r<s;++r){q=d[r]
if(!(q<280))return A.a(i,q)
B.c.i(i,q,i[q]+1)}p=A.e8(i,280,15)
o=A.e9(new Int32Array(A.p(p)),280)
a.U(0,1)
A.fV(a,280,p)
a.U(1,1)
a.U(0,1)
a.U(0,1)
a.U(0,1)
a.U(1,1)
a.U(0,1)
a.U(0,1)
a.U(0,1)
a.U(1,1)
a.U(0,1)
a.U(1,1)
a.U(255,8)
a.U(1,1)
a.U(0,1)
a.U(0,1)
a.U(0,1)
for(n=o.length,m=p.length,l=0;l<j;++l){if(!(l<s))return A.a(d,l)
q=d[l]
if(!(q<n))return A.a(o,q)
k=o[q]
if(!(q<m))return A.a(p,q)
a.U(k,p[q])}},
u4(a,b,c,d,e,f){A.u1(f,a,b,c,d,e,!0,f)},
u5(a,b,c,d,e,f){A.u2(f,a,b,c,d,e,!0,f)},
u3(a,b,c,d,e,f){A.u0(f,a,b,c,d,e,!0,f)},
dW(a,b,c,d,e){var s,r,q
if(e)for(s=0;s<d;++s){r=J.d(a.a,a.d+s)
q=J.d(b.a,b.d+s)
J.a_(c.a,c.d+s,r+q)}else for(s=0;s<d;++s){r=J.d(a.a,a.d+s)
q=J.d(b.a,b.d+s)
J.a_(c.a,c.d+s,r-q)}},
u1(a,b,c,d,e,f,g,h){var s,r,q=null,p=e*d,o=e+f,n=A.v(a,!1,q,p),m=A.v(h,!1,q,p),l=A.w(g?m:n,q,0)
if(e===0){m.i(0,0,J.d(n.a,n.d))
A.dW(A.w(n,q,1),l,A.w(m,q,1),b-1,g)
l.d+=d
n.d+=d
m.d+=d
e=1}for(s=-d,r=b-1;e<o;){A.dW(n,A.w(l,q,s),m,1,g)
A.dW(A.w(n,q,1),l,A.w(m,q,1),r,g);++e
l.d+=d
n.d+=d
m.d+=d}},
u2(a,b,c,d,e,f,g,h){var s=null,r=e*d,q=e+f,p=A.v(a,!1,s,r),o=A.v(h,!1,s,r),n=A.w(g?o:p,s,0)
if(e===0){o.i(0,0,J.d(p.a,p.d))
A.dW(A.w(p,s,1),n,A.w(o,s,1),b-1,g)
p.d+=d
o.d+=d
e=1}else n.d-=d
while(e<q){A.dW(p,n,o,b,g);++e
n.d+=d
p.d+=d
o.d+=d}},
u0(a,b,c,d,e,f,g,a0){var s,r,q,p,o,n,m=null,l=e*d,k=e+f,j=A.v(a,!1,m,l),i=A.v(a0,!1,m,l),h=A.w(g?i:j,m,0)
if(e===0){i.i(0,0,J.d(j.a,j.d))
A.dW(A.w(j,m,1),h,A.w(i,m,1),b-1,g)
h.d+=d
j.d+=d
i.d+=d
e=1}for(s=-d;e<k;){A.dW(j,A.w(h,m,s),i,1,g)
for(r=1;r<b;++r){q=r-d
p=J.d(h.a,h.d+(r-1))+J.d(h.a,h.d+q)-J.d(h.a,h.d+(q-1))
if((p&4294967040)>>>0===0)o=p
else o=p<0?0:255
q=J.d(j.a,j.d+r)
n=g?o:-o
J.a_(i.a,i.d+r,q+n)}++e
h.d+=d
j.d+=d
i.d+=d}},
bc(a){var s,r,q=a.a
if(q==null)return 0
s=a.gaO()*q.c
if((s&7)!==0)return 0
r=B.a.j(s,3)
return q.gaA()===a.gN()*r?r:0},
wz(a,b,c,d){var s,r,q,p,o,n,m
for(s=a.length,r=a.$flags|0,q=0;q<d;++q){p=b+q
if(!(p>=0&&p<s))return A.a(a,p)
o=a[p]
n=c+q
if(!(n>=0&&n<s))return A.a(a,n)
m=a[n]
r&2&&A.b(a)
a[p]=m
a[n]=o}},
q0(a,b,c,d){var s,r
for(s=b+(c-1)*d,r=b;r<s;r+=d,s-=d)A.wz(a,r,s,d)},
pE(a){var s,r="ifd0"
if(!a.gbh().k(0,r).a.ab(274)||a.gbh().k(0,r).gbY()===1)return A.aL(a,!1,!1)
switch(a.gbh().k(0,r).gbY()){case 2:s=A.mq(A.aL(a,!1,!1))
break
case 3:s=A.w6(A.aL(a,!1,!1),B.du)
break
case 4:s=A.pO(A.aL(a,!1,!1))
break
case 5:s=A.mq(A.mj(a,90,B.C))
break
case 6:s=A.mj(a,90,B.C)
break
case 7:s=A.mq(A.mj(a,-90,B.C))
break
case 8:s=A.mj(a,-90,B.C)
break
default:s=A.aL(a,!1,!1)
break}s.e=A.en(a.gbh())
s.gbh().k(0,r).sbY(null)
return s},
mj(b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0=B.a.a6(b2,360)
if(b1.gaz())b3=B.C
if(B.a.a6(b0,90)===0)switch(B.a.T(b0,90)){case 1:return A.vy(b1)
case 2:return A.vw(b1)
case 3:return A.vx(b1)
default:return A.aL(b1,!1,!1)}s=b0*3.141592653589793/180
r=Math.cos(s)
q=Math.sin(s)
p=b1.gN()
o=b1.gN()
n=b1.gJ()
m=b1.gJ()
l=0.5*b1.gN()
k=0.5*b1.gJ()
n=Math.abs(p*r)+Math.abs(n*q)
j=0.5*n
m=Math.abs(o*q)+Math.abs(m*r)
i=0.5*m
h=b1.gai().length
for(p=t.g,g=b1.f,f=a9,e=0;e<h;++e){d=b1.x
if(d===$)d=b1.x=A.j([],p)
if(!(e<d.length))return A.a(d,e)
c=d[e]
o=f==null
b=o?a9:f.dA()
if(b==null){a=B.b.h(n)
b=A.ho(b1,B.b.h(m),!0,a)}if(o)f=b
a0=c.f
if(a0==null)a0=g
if(a0!=null){o=b.a
if(o!=null)o.bb(0,a0)}for(o=b.a,o=o.gI(o);o.E();){a1=o.gR()
a2=a1.gb7()
a3=a1.gb4()
a=a2-j
a4=a3-i
a5=l+a*r+a4*q
a6=k-a*q+a4*r
a=!1
if(a5>=0)if(a6>=0){a4=c.a
a7=a4==null
a8=a7?a9:a4.a
if(a5<(a8==null?0:a8)){a=a7?a9:a4.b
a=a6<(a==null?0:a)}}if(a)b.cc(a2,a3,c.eD(a5,a6,b3))}}f.toString
return f},
vy(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.gai(),r=s.length,q=b,p=0;p<s.length;s.length===r||(0,A.L)(s),++p){o=s[p]
n=q==null
m=n?b:q.dA()
if(m==null){l=o.a
k=l==null
j=k?b:l.b
if(j==null)j=0
l=k?b:l.a
m=A.ho(o,l==null?0:l,!0,j)}if(n)q=m
n=o.a
n=n==null?b:n.b
i=(n==null?0:n)-1
h=A.bc(o)
if(h>0&&A.bc(m)===h){n=o.a
l=n==null
k=l?b:n.a
g=-(k==null?0:k)*h
f=l?b:J.M(n.gq(n))
if(f==null){n=o.a
n=n==null?b:n.gq(n)
if(n==null)n=B.d.gq(new Uint8Array(0))
f=J.M(n)}n=m.a
e=n==null?b:J.M(n.gq(n))
if(e==null){n=m.a
n=n==null?b:n.gq(n)
if(n==null)n=B.d.gq(new Uint8Array(0))
e=J.M(n)}d=0
for(;;){n=m.a
l=n==null
k=l?b:n.b
if(!(d<(k==null?0:k)))break
k=o.a
k=k==null?b:k.a
if(k==null)k=0
j=l?b:n.a
if(j==null)j=0
n=l?b:n.a
if(n==null)n=0
A.nw(f,(i*k+d)*h,g,e,d*j*h,n,h);++d}continue}d=0
for(;;){n=m.a
n=n==null?b:n.b
if(!(d<(n==null?0:n)))break
c=0
for(;;){n=m.a
n=n==null?b:n.a
if(!(c<(n==null?0:n)))break
n=o.a
n=n==null?b:n.S(d,i-c,b)
m.cc(c,d,n==null?new A.E():n);++c}++d}}q.toString
return q},
vw(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=null
for(s=a.gai(),r=s.length,q=c,p=0;p<s.length;s.length===r||(0,A.L)(s),++p){o=s[p]
n=o.a
m=n==null
l=m?c:n.a
k=(l==null?0:l)-1
n=m?c:n.b
j=(n==null?0:n)-1
n=q==null
i=n?c:q.dA()
if(i==null)i=A.aL(o,!0,!0)
if(n)q=i
h=A.bc(o)
if(h>0&&A.bc(i)===h){n=o.a
m=n==null
l=m?c:n.a
if(l==null)l=0
g=m?c:n.b
f=l*(g==null?0:g)
n=m?c:J.M(n.gq(n))
if(n==null){n=o.a
n=n==null?c:n.gq(n)
if(n==null)n=B.d.gq(new Uint8Array(0))
n=J.M(n)}m=i.a
m=m==null?c:J.M(m.gq(m))
if(m==null){m=i.a
m=m==null?c:m.gq(m)
if(m==null)m=B.d.gq(new Uint8Array(0))
m=J.M(m)}A.nw(n,(f-1)*h,-h,m,0,f,h)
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
i.cc(d,e,m==null?new A.E():m);++d}++e}}q.toString
return q},
vx(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
for(s=a.gai(),r=s.length,q=b,p=0;p<s.length;s.length===r||(0,A.L)(s),++p){o=s[p]
n=a.a
n=n==null?b:n.a
m=(n==null?0:n)-1
n=q==null
l=n?b:q.dA()
if(l==null){k=o.a
j=k==null
i=j?b:k.b
if(i==null)i=0
k=j?b:k.a
l=A.ho(o,k==null?0:k,!0,i)}if(n)q=l
h=A.bc(o)
n=!1
if(h>0)if(A.bc(l)===h){n=o.a
n=n==null?b:n.a
if(n==null)n=0
k=a.a
k=k==null?b:k.a
n=n===(k==null?0:k)}if(n){n=o.a
k=n==null
j=k?b:n.a
g=(j==null?0:j)*h
f=k?b:J.M(n.gq(n))
if(f==null){n=o.a
n=n==null?b:n.gq(n)
if(n==null)n=B.d.gq(new Uint8Array(0))
f=J.M(n)}n=l.a
e=n==null?b:J.M(n.gq(n))
if(e==null){n=l.a
n=n==null?b:n.gq(n)
if(n==null)n=B.d.gq(new Uint8Array(0))
e=J.M(n)}d=0
for(;;){n=l.a
k=n==null
j=k?b:n.b
if(!(d<(j==null?0:j)))break
j=k?b:n.a
if(j==null)j=0
n=k?b:n.a
if(n==null)n=0
A.nw(f,(m-d)*h,g,e,d*j*h,n,h);++d}continue}d=0
for(;;){n=l.a
n=n==null?b:n.b
if(!(d<(n==null?0:n)))break
n=m-d
c=0
for(;;){k=l.a
k=k==null?b:k.a
if(!(c<(k==null?0:k)))break
k=o.a
k=k==null?b:k.S(n,c,b)
l.cc(c,d,k==null?new A.E():k);++c}++d}}q.toString
return q},
nw(a,b,c,d,e,f,g){var s,r,q,p,o,n
for(s=a.length,r=d.$flags|0,q=0;q<f;++q,b+=c)for(p=0;p<g;++p,e=o){o=e+1
n=b+p
if(!(n>=0&&n<s))return A.a(a,n)
n=a[n]
r&2&&A.b(d)
if(!(e>=0&&e<d.length))return A.a(d,e)
d[e]=n}},
mk(a){var s
a=(a&-a)>>>0
s=a!==0?31:32
if((a&65535)!==0)s-=16
if((a&16711935)!==0)s-=8
if((a&252645135)!==0)s-=4
if((a&858993459)!==0)s-=2
return(a&1431655765)!==0?s-1:s},
wB(a){var s
$.o1().i(0,0,a)
s=$.qv()
if(0>=s.length)return A.a(s,0)
return s[0]},
q1(a,b,c,d){return(B.a.G(a,0,255)|B.a.G(b,0,255)<<8|B.a.G(c,0,255)<<16|B.a.G(d,0,255)<<24)>>>0},
br(a,b,c){var s,r,q,p,o,n=b.gt(b),m=b.gL(),l=a.gO(),k=l==null?null:l.gL()
if(k==null)k=a.gL()
s=a.gt(a)
if(n===1){r=a.gt(a)>2?a.gar():a.k(0,0)
b.i(0,0,A.eb(!B.cx.bH(0,k)?B.b.b3(r):r,k,m))}else if(n===2){r=s>2?a.gar():a.k(0,0)
b.i(0,0,A.eb(!B.cx.bH(0,k)?B.b.b3(r):r,k,m))
b.i(0,1,A.eb(s===2?a.k(0,1):a.gv(),k,m))}else if(n<=s)for(q=0;q<n;++q)b.i(0,q,A.eb(a.k(0,q),k,m))
else if(s===2){p=A.eb(a.k(0,0),k,m)
if(n===3){b.i(0,0,p)
b.i(0,1,p)
b.i(0,2,p)}else{c=A.eb(a.k(0,1),k,m)
b.i(0,0,p)
b.i(0,1,p)
b.i(0,2,p)
b.i(0,3,c)}}else{for(q=0;q<s;++q)b.i(0,q,A.eb(a.k(0,q),k,m))
o=s===1?b.k(0,0):0
for(q=s;q<n;++q)b.i(0,q,q===3?c:o)}return b},
aG(a,b,c,d,e){var s,r,q=a.gO(),p=q==null?null:q.gL()
if(p==null)p=a.gL()
q=e==null
s=q?null:e.gL()
c=s==null?c:s
if(c==null)c=a.gL()
s=q?null:e.gt(e)
d=s==null?d:s
if(d==null)d=a.gt(a)
if(b==null)b=0
if(c===p&&d===a.gt(a)){if(q)return a.Y()
e.b9(a)
return e}switch(c.a){case 3:if(q)r=new A.bg(new Uint8Array(d))
else r=e
return A.br(a,r,b)
case 0:return A.br(a,q?new A.cw(d,0):e,b)
case 1:return A.br(a,q?new A.cy(d,0):e,b)
case 2:if(q){q=d<3?1:2
r=new A.cA(d,new Uint8Array(q))}else r=e
return A.br(a,r,b)
case 4:if(q)r=new A.cx(new Uint16Array(d))
else r=e
return A.br(a,r,b)
case 5:if(q)r=new A.cz(new Uint32Array(d))
else r=e
return A.br(a,r,b)
case 6:if(q)r=new A.cu(new Int8Array(d))
else r=e
return A.br(a,r,b)
case 7:if(q)r=new A.cs(new Int16Array(d))
else r=e
return A.br(a,r,b)
case 8:if(q)r=new A.ct(new Int32Array(d))
else r=e
return A.br(a,r,b)
case 9:if(q)r=new A.cp(new Uint16Array(d))
else r=e
return A.br(a,r,b)
case 10:if(q)r=new A.cq(new Float32Array(d))
else r=e
return A.br(a,r,b)
case 11:if(q)r=new A.cr(new Float64Array(d))
else r=e
return A.br(a,r,b)}},
a3(a){return 0.299*a.gu()+0.587*a.gA()+0.114*a.gB()},
pH(a,b,c,d,e){var s=1-d/255
B.c.i(e,0,B.b.aw(255*(1-a/255)*s))
B.c.i(e,1,B.b.aw(255*(1-b/255)*s))
B.c.i(e,2,B.b.aw(255*(1-c/255)*s))},
G(a){var s,r,q,p=$.o0()
p.$flags&2&&A.b(p)
p[0]=a
p=$.qu()
if(0>=p.length)return A.a(p,0)
s=p[0]
if(a===0)return s>>>16
if($.O==null)A.Q()
r=s>>>23&511
p=$.ol.cQ()
if(!(r<p.length))return A.a(p,r)
r=p[r]
if(r!==0){q=s&8388607
return r+(q+4095+(q>>>13&1)>>>13)}return A.r6(s)},
r6(a){var s,r,q=a>>>16&32768,p=(a>>>23&255)-112,o=a&8388607
if(p<=0){if(p<-10)return q
o|=8388608
s=14-p
return(q|B.a.aK(o+(B.a.V(1,s-1)-1)+(B.a.a1(o,s)&1),s))>>>0}else if(p===143)if(o===0)return q|31744
else{o=o>>>13
r=o===0?1:0
return q|o|r|31744}else{o=o+4095+(o>>>13&1)
if((o&8388608)!==0){++p
o=0}if(p>30)return q|31744
return(q|p<<10|o>>>13)>>>0}},
Q(){var s,r,q,p,o,n=$.O
if(n!=null)return n
s=new Uint32Array(65536)
$.O=J.o4(B.o.gq(s),0,null)
n=new Uint16Array(512)
$.ol.b=n
for(r=0;r<256;++r){q=(r&255)-112
if(q<=0||q>=30){n[r]=0
p=(r|256)>>>0
if(!(p<512))return A.a(n,p)
n[p]=0}else{p=q<<10>>>0
n[r]=p
o=(r|256)>>>0
if(!(o<512))return A.a(n,o)
n[o]=(p|32768)>>>0}}for(r=0;r<65536;++r)s[r]=A.r7(r)
n=$.O
n.toString
return n},
r7(a){var s,r=a>>>15&1,q=a>>>10&31,p=a&1023
if(q===0)if(p===0)return r<<31>>>0
else{while((p&1024)===0){p=p<<1;--q}++q
p&=4294966271}else if(q===31){s=r<<31
if(p===0)return(s|2139095040)>>>0
else return(s|p<<13|2139095040)>>>0}return(r<<31|q+112<<23|p<<13)>>>0},
t2(a){var s="[Matrix] "+a.a,r=a.c
if(r!=null)s+="\n"+r.D(0)
switch(a.d.a){case 0:A.bC(v.G.console).error("!!!CRITICAL!!! "+s)
break
case 1:A.bC(v.G.console).error(s)
break
case 2:A.bC(v.G.console).warn(s)
break
case 3:A.bC(v.G.console).info(s)
break
case 4:A.bC(v.G.console).debug(s)
break
case 5:A.bC(v.G.console).log(s)
break}},
wl(){return A.nL()}},B={}
var w=[A,J,B]
var $={}
A.mW.prototype={}
J.hs.prototype={
Z(a,b){return a===b},
gM(a){return A.fd(a)},
D(a){return"Instance of '"+A.hX(a)+"'"},
gaZ(a){return A.c1(A.nz(this))}}
J.hF.prototype={
D(a){return String(a)},
gM(a){return a?519018:218159},
gaZ(a){return A.c1(t.y)},
$iS:1,
$iau:1}
J.eJ.prototype={
Z(a,b){return null==b},
D(a){return"null"},
gM(a){return 0},
$iS:1}
J.eL.prototype={$ia4:1}
J.c9.prototype={
gM(a){return 0},
D(a){return String(a)}}
J.hT.prototype={}
J.d9.prototype={}
J.bN.prototype={
D(a){var s=a[$.q4()]
if(s==null)s=a[$.nP()]
if(s==null)return this.iC(a)
return"JavaScript function for "+J.ee(s)},
$ibH:1}
J.dF.prototype={
gM(a){return 0},
D(a){return String(a)}}
J.dG.prototype={
gM(a){return 0},
D(a){return String(a)}}
J.q.prototype={
C(a,b){A.ak(a).c.a(b)
a.$flags&1&&A.b(a,29)
a.push(b)},
i4(a,b){var s
a.$flags&1&&A.b(a,"removeAt",1)
s=a.length
if(b>=s)throw A.e(A.ni(b,null))
return a.splice(b,1)[0]},
ck(a,b){var s
A.ak(a).m("f<1>").a(b)
a.$flags&1&&A.b(a,"addAll",2)
if(Array.isArray(b)){this.j3(a,b)
return}for(s=J.fX(b);s.E();)a.push(s.gR())},
j3(a,b){var s,r
t.dG.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.e(A.aJ(a))
for(r=0;r<s;++r)a.push(b[r])},
cl(a){a.$flags&1&&A.b(a,"clear","clear")
a.length=0},
cp(a,b,c){var s=A.ak(a)
return new A.bl(a,s.am(c).m("1(2)").a(b),s.m("@<1>").am(c).m("bl<1,2>"))},
mO(a,b){var s,r=A.J(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.i(r,s,A.y(a[s]))
return r.join(b)},
i6(a,b){return A.dU(a,0,A.iN(b,"count",t.p),A.ak(a).c)},
cd(a,b){return A.dU(a,b,null,A.ak(a).c)},
bB(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
ce(a,b,c){if(b<0||b>a.length)throw A.e(A.at(b,0,a.length,"start",null))
if(c==null)c=a.length
else if(c<b||c>a.length)throw A.e(A.at(c,b,a.length,"end",null))
if(b===c)return A.j([],A.ak(a))
return A.j(a.slice(b,c),A.ak(a))},
ghS(a){if(a.length>0)return a[0]
throw A.e(A.dC())},
gew(a){var s=a.length
if(s>0)return a[s-1]
throw A.e(A.dC())},
ac(a,b,c,d,e){var s,r,q,p
A.ak(a).m("f<1>").a(d)
a.$flags&2&&A.b(a,5)
A.bo(b,c,a.length)
s=c-b
if(s===0)return
A.d7(e,"skipCount")
r=d
q=J.af(r)
if(e+s>q.gt(r))throw A.e(A.oB())
if(e<b)for(p=s-1;p>=0;--p)a[b+p]=q.k(r,e+p)
else for(p=0;p<s;++p)a[b+p]=q.k(r,e+p)},
a9(a,b,c,d){var s,r,q=A.ak(a)
q.m("1?").a(d)
a.$flags&2&&A.b(a,"fillRange")
A.bo(b,c,a.length)
s=d==null?q.c.a(d):d
for(r=b;r<c;++r)a[r]=s},
mz(a,b){var s,r
A.ak(a).m("au(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.e(A.aJ(a))}return!0},
eL(a,b){var s,r,q,p,o,n=A.ak(a)
n.m("h(1,1)?").a(b)
a.$flags&2&&A.b(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.v4()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.ip()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.ea(b,2))
if(p>0)this.lH(a,p)},
eK(a){return this.eL(a,null)},
lH(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
bH(a,b){var s
for(s=0;s<a.length;++s)if(J.co(a[s],b))return!0
return!1},
D(a){return A.jI(a,"[","]")},
gI(a){return new J.eg(a,a.length,A.ak(a).m("eg<1>"))},
gM(a){return A.fd(a)},
gt(a){return a.length},
st(a,b){a.$flags&1&&A.b(a,"set length","change the length of")
if(b<0)throw A.e(A.at(b,0,null,"newLength",null))
if(b>a.length)A.ak(a).c.a(null)
a.length=b},
k(a,b){if(!(b>=0&&b<a.length))throw A.e(A.mm(a,b))
return a[b]},
i(a,b,c){A.ak(a).c.a(c)
a.$flags&2&&A.b(a)
if(!(b>=0&&b<a.length))throw A.e(A.mm(a,b))
a[b]=c},
ic(a,b){return new A.dd(a,b.m("dd<0>"))},
$iap:1,
$iB:1,
$if:1,
$ir:1}
J.hD.prototype={
nd(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.hX(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.jJ.prototype={}
J.eg.prototype={
gR(){var s=this.d
return s==null?this.$ti.c.a(s):s},
E(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.L(q)
throw A.e(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iz:1}
J.dE.prototype={
bT(a,b){var s
A.nv(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gev(b)
if(this.gev(a)===s)return 0
if(this.gev(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gev(a){return a===0?1/a<0:a<0},
geH(a){var s
if(a>0)s=1
else s=a<0?-1:a
return s},
h(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.e(A.bq(""+a+".toInt()"))},
bl(a){var s,r
if(a>=0){if(a<=2147483647){s=a|0
return a===s?s:s+1}}else if(a>=-2147483648)return a|0
r=Math.ceil(a)
if(isFinite(r))return r
throw A.e(A.bq(""+a+".ceil()"))},
b3(a){var s,r
if(a>=0){if(a<=2147483647)return a|0}else if(a>=-2147483648){s=a|0
return a===s?s:s-1}r=Math.floor(a)
if(isFinite(r))return r
throw A.e(A.bq(""+a+".floor()"))},
aw(a){if(a>0){if(a!==1/0)return Math.round(a)}else if(a>-1/0)return 0-Math.round(0-a)
throw A.e(A.bq(""+a+".round()"))},
G(a,b,c){if(this.bT(b,c)>0)throw A.e(A.c0(b))
if(this.bT(a,b)<0)return b
if(this.bT(a,c)>0)return c
return a},
dI(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.e(A.at(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.a(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.a1(A.bq("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.a(p,1)
s=p[1]
if(3>=r)return A.a(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.m.eE("0",o)},
D(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gM(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
a6(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
a3(a,b){A.nv(b)
if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.h8(a,b)},
T(a,b){return(a|0)===a?a/b|0:this.h8(a,b)},
h8(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.e(A.bq("Result of truncating division is "+A.y(s)+": "+A.y(a)+" ~/ "+b))},
V(a,b){if(b<0)throw A.e(A.c0(b))
return b>31?0:a<<b>>>0},
P(a,b){return b>31?0:a<<b>>>0},
aK(a,b){var s
if(b<0)throw A.e(A.c0(b))
if(a>0)s=this.a7(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
j(a,b){var s
if(a>0)s=this.a7(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
a1(a,b){if(0>b)throw A.e(A.c0(b))
return this.a7(a,b)},
a7(a,b){return b>31?0:a>>>b},
iw(a,b){if(b<0)throw A.e(A.c0(b))
return this.lO(a,b)},
lO(a,b){if(b>31)return 0
return a>>>b},
gaZ(a){return A.c1(t.q)},
$ibh:1,
$iD:1,
$il:1}
J.dD.prototype={
geH(a){var s
if(a>0)s=1
else s=a<0?-1:a
return s},
b6(a,b){var s=this.V(1,b-1)
return((a&s-1)>>>0)-((a&s)>>>0)},
gep(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.T(q,4294967296)
s+=32}return s-Math.clz32(q)},
gaZ(a){return A.c1(t.p)},
$iS:1,
$ih:1}
J.eK.prototype={
gaZ(a){return A.c1(t.V)},
$iS:1}
J.cO.prototype={
bs(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.eP(a,r-s)},
eM(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
iB(a,b,c){return a.substring(b,A.bo(b,c,a.length))},
eP(a,b){return this.iB(a,b,null)},
ib(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.rl(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.rm(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
eE(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.e(B.d0)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
mP(a,b){var s=a.length,r=b.length
if(s+r>s)s-=r
return a.lastIndexOf(b,s)},
bT(a,b){var s
A.bD(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
D(a){return a},
gM(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gaZ(a){return A.c1(t.N)},
gt(a){return a.length},
$iap:1,
$iS:1,
$ibh:1,
$ioM:1,
$iX:1}
A.lA.prototype={
C(a,b){t.L.a(b)
B.c.C(this.b,b)
this.a=this.a+b.length},
n7(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.qk()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.c.cl(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.L)(s),++o,p=m){n=s[o]
m=p+n.length
B.d.ap(q,p,m,n)}l.a=0
B.c.cl(s)
return q},
gt(a){return this.a}}
A.dH.prototype={
D(a){return"LateInitializationError: "+this.a}}
A.ai.prototype={
gt(a){return this.a.length},
k(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.kB.prototype={}
A.B.prototype={}
A.aw.prototype={
gI(a){var s=this
return new A.cS(s,s.gt(s),A.m(s).m("cS<aw.E>"))},
cp(a,b,c){var s=A.m(this)
return new A.bl(this,s.am(c).m("1(aw.E)").a(b),s.m("@<aw.E>").am(c).m("bl<1,2>"))},
n5(a,b){var s,r,q,p=this
A.m(p).m("aw.E(aw.E,aw.E)").a(b)
s=p.gt(p)
if(s===0)throw A.e(A.dC())
r=p.bB(0,0)
for(q=1;q<s;++q){r=b.$2(r,p.bB(0,q))
if(s!==p.gt(p))throw A.e(A.aJ(p))}return r}}
A.fl.prototype={
gke(){var s=J.be(this.a),r=this.c
if(r==null||r>s)return s
return r},
glS(){var s=J.be(this.a),r=this.b
if(r>s)return s
return r},
gt(a){var s,r=J.be(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
bB(a,b){var s=this,r=s.glS()+b
if(b<0||r>=s.gke())throw A.e(A.jE(b,s.gt(0),s,null,"index"))
return J.o6(s.a,r)},
cd(a,b){var s,r,q=this
A.d7(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.cD(q.$ti.m("cD<1>"))
return A.dU(q.a,s,r,q.$ti.c)},
na(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.af(n),l=m.gt(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.hE(0,n):J.oC(0,n)}r=A.J(s,m.bB(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.c.i(r,q,m.bB(n,o+q))
if(m.gt(n)<l)throw A.e(A.aJ(p))}return r},
n9(a){return this.na(0,!0)}}
A.cS.prototype={
gR(){var s=this.d
return s==null?this.$ti.c.a(s):s},
E(){var s,r=this,q=r.a,p=J.af(q),o=p.gt(q)
if(r.b!==o)throw A.e(A.aJ(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.bB(q,s);++r.c
return!0},
$iz:1}
A.bO.prototype={
gI(a){var s=this.a
return new A.eQ(s.gI(s),this.b,A.m(this).m("eQ<1,2>"))},
gt(a){var s=this.a
return s.gt(s)}}
A.cC.prototype={$iB:1}
A.eQ.prototype={
E(){var s=this,r=s.b
if(r.E()){s.a=s.c.$1(r.gR())
return!0}s.a=null
return!1},
gR(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iz:1}
A.bl.prototype={
gt(a){return J.be(this.a)},
bB(a,b){return this.b.$1(J.o6(this.a,b))}}
A.dc.prototype={
gI(a){return new A.fz(J.fX(this.a),this.b,this.$ti.m("fz<1>"))},
cp(a,b,c){var s=this.$ti
return new A.bO(this,s.am(c).m("1(2)").a(b),s.m("@<1>").am(c).m("bO<1,2>"))}}
A.fz.prototype={
E(){var s,r
for(s=this.a,r=this.b;s.E();)if(r.$1(s.gR()))return!0
return!1},
gR(){return this.a.gR()},
$iz:1}
A.cD.prototype={
gI(a){return B.cU},
gt(a){return 0},
cp(a,b,c){this.$ti.am(c).m("1(2)").a(b)
return new A.cD(c.m("cD<0>"))}}
A.el.prototype={
E(){return!1},
gR(){throw A.e(A.dC())},
$iz:1}
A.dd.prototype={
gI(a){return new A.fA(J.fX(this.a),this.$ti.m("fA<1>"))}}
A.fA.prototype={
E(){var s,r
for(s=this.a,r=this.$ti.c;s.E();)if(r.b(s.gR()))return!0
return!1},
gR(){return this.$ti.c.a(this.a.gR())},
$iz:1}
A.aB.prototype={}
A.bT.prototype={
i(a,b,c){A.m(this).m("bT.E").a(c)
throw A.e(A.bq("Cannot modify an unmodifiable list"))},
ac(a,b,c,d,e){A.m(this).m("f<bT.E>").a(d)
throw A.e(A.bq("Cannot modify an unmodifiable list"))},
ap(a,b,c,d){return this.ac(0,b,c,d,0)},
a9(a,b,c,d){A.m(this).m("bT.E?").a(d)
throw A.e(A.bq("Cannot modify an unmodifiable list"))}}
A.dV.prototype={}
A.di.prototype={$r:"+(1,2)",$s:1}
A.dn.prototype={
D(a){return A.n0(this)},
$ib3:1}
A.dp.prototype={
gt(a){return this.b.length},
gfK(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
ab(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
k(a,b){if(!this.ab(b))return null
return this.b[this.a[b]]},
bK(a,b){var s,r,q,p
this.$ti.m("~(1,2)").a(b)
s=this.gfK()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gcb(){return new A.fF(this.gfK(),this.$ti.m("fF<1>"))}}
A.fF.prototype={
gt(a){return this.a.length},
gI(a){var s=this.a
return new A.df(s,s.length,this.$ti.m("df<1>"))}}
A.df.prototype={
gR(){var s=this.d
return s==null?this.$ti.c.a(s):s},
E(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iz:1}
A.aS.prototype={
cf(){var s=this,r=s.$map
if(r==null){r=new A.cP(s.$ti.m("cP<1,2>"))
A.pM(s.a,r)
s.$map=r}return r},
ab(a){return this.cf().ab(a)},
k(a,b){return this.cf().k(0,b)},
bK(a,b){this.$ti.m("~(1,2)").a(b)
this.cf().bK(0,b)},
gcb(){var s=this.cf()
return new A.cR(s,A.m(s).m("cR<1>"))},
gt(a){return this.cf().a}}
A.ek.prototype={
C(a,b){A.m(this).c.a(b)
A.qV()}}
A.et.prototype={
gt(a){return this.a.length},
gI(a){var s=this.a
return new A.df(s,s.length,this.$ti.m("df<1>"))},
cf(){var s,r,q,p,o=this,n=o.$map
if(n==null){n=new A.cP(o.$ti.m("cP<1,1>"))
for(s=o.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.L)(s),++q){p=s[q]
n.i(0,p,p)}o.$map=n}return n},
bH(a,b){return this.cf().ab(b)}}
A.hr.prototype={
Z(a,b){if(b==null)return!1
return b instanceof A.dB&&this.a.Z(0,b.a)&&A.nF(this)===A.nF(b)},
gM(a){return A.k7(this.a,A.nF(this),B.G,B.G)},
D(a){var s=B.c.mO([A.c1(this.$ti.c)],", ")
return this.a.D(0)+" with "+("<"+s+">")}}
A.dB.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.wh(A.mg(this.a),this.$ti)}}
A.fh.prototype={}
A.kP.prototype={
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
A.f_.prototype={
D(a){return"Null check operator used on a null value"}}
A.hJ.prototype={
D(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.ii.prototype={
D(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.k6.prototype={
D(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.em.prototype={}
A.fO.prototype={
D(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ib7:1}
A.aA.prototype={
D(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.q3(r==null?"unknown":r)+"'"},
$ibH:1,
gni(){return this},
$C:"$1",
$R:1,
$D:null}
A.h2.prototype={$C:"$0",$R:0}
A.h3.prototype={$C:"$2",$R:2}
A.ib.prototype={}
A.ia.prototype={
D(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.q3(s)+"'"}}
A.dl.prototype={
Z(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.dl))return!1
return this.$_target===b.$_target&&this.a===b.a},
gM(a){return(A.iT(this.a)^A.fd(this.$_target))>>>0},
D(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.hX(this.a)+"'")}}
A.i9.prototype={
D(a){return"RuntimeError: "+this.a}}
A.bk.prototype={
gt(a){return this.a},
gcb(){return new A.cR(this,A.m(this).m("cR<1>"))},
ab(a){var s,r
if(typeof a=="string"){s=this.b
if(s==null)return!1
return s[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){r=this.c
if(r==null)return!1
return r[a]!=null}else return this.mJ(a)},
mJ(a){var s=this.d
if(s==null)return!1
return this.d2(this.ft(s,a),a)>=0},
k(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.mK(b)},
mK(a){var s,r,q=this.d
if(q==null)return null
s=this.ft(q,a)
r=this.d2(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.m(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.eW(s==null?q.b=q.e9():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.eW(r==null?q.c=q.e9():r,b,c)}else q.mM(b,c)},
mM(a,b){var s,r,q,p,o=this,n=A.m(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.e9()
r=o.dE(a)
q=s[r]
if(q==null)s[r]=[o.ea(a,b)]
else{p=o.d2(q,a)
if(p>=0)q[p].b=b
else q.push(o.ea(a,b))}},
cF(a,b){var s=this
if(typeof b=="string")return s.fY(s.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return s.fY(s.c,b)
else return s.mL(b)},
mL(a){var s,r,q,p,o=this,n=o.d
if(n==null)return null
s=o.dE(a)
r=n[s]
q=o.d2(r,a)
if(q<0)return null
p=r.splice(q,1)[0]
o.hd(p)
if(r.length===0)delete n[s]
return p.b},
bK(a,b){var s,r,q=this
A.m(q).m("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.e(A.aJ(q))
s=s.c}},
eW(a,b,c){var s,r=A.m(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.ea(b,c)
else s.b=c},
fY(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.hd(s)
delete a[b]
return s.b},
fM(){this.r=this.r+1&1073741823},
ea(a,b){var s=this,r=A.m(s),q=new A.jW(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.fM()
return q},
hd(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.fM()},
dE(a){return J.aP(a)&1073741823},
ft(a,b){return a[this.dE(b)]},
d2(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.co(a[r].a,b))return r
return-1},
D(a){return A.n0(this)},
e9(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$ijV:1}
A.jW.prototype={}
A.cR.prototype={
gt(a){return this.a.a},
gI(a){var s=this.a
return new A.Y(s,s.r,s.e,this.$ti.m("Y<1>"))}}
A.Y.prototype={
gR(){return this.d},
E(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.aJ(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iz:1}
A.jX.prototype={
gt(a){return this.a.a},
gI(a){var s=this.a
return new A.aq(s,s.r,s.e,this.$ti.m("aq<1>"))}}
A.aq.prototype={
gR(){return this.d},
E(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.aJ(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iz:1}
A.cQ.prototype={
gt(a){return this.a.a},
gI(a){var s=this.a
return new A.eM(s,s.r,s.e,this.$ti.m("eM<1,2>"))}}
A.eM.prototype={
gR(){var s=this.d
s.toString
return s},
E(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.aJ(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.ca(s.a,s.b,r.$ti.m("ca<1,2>"))
r.c=s.c
return!0}},
$iz:1}
A.cP.prototype={
dE(a){return A.vW(a)&1073741823},
d2(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.co(a[r].a,b))return r
return-1}}
A.mt.prototype={
$1(a){return this.a(a)},
$S:47}
A.mu.prototype={
$2(a,b){return this.a(a,b)},
$S:33}
A.mv.prototype={
$1(a){return this.a(A.bD(a))},
$S:35}
A.ch.prototype={
D(a){return this.ha(!1)},
ha(a){var s,r,q,p,o,n=this.kl(),m=this.fu(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.oQ(o):l+A.y(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
kl(){var s,r=this.$s
while($.lU.length<=r)B.c.C($.lU,null)
s=$.lU[r]
if(s==null){s=this.jq()
B.c.i($.lU,r,s)}return s},
jq(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.bM(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.c.i(j,q,r[s])}}j=A.dI(j,!1,k)
j.$flags=3
return j}}
A.e1.prototype={
fu(){return[this.a,this.b]},
Z(a,b){if(b==null)return!1
return b instanceof A.e1&&this.$s===b.$s&&J.co(this.a,b.a)&&J.co(this.b,b.b)},
gM(a){return A.k7(this.$s,this.a,this.b,B.G)}}
A.lB.prototype={
cQ(){var s=this.b
if(s===this)throw A.e(A.jS(this.a))
return s}}
A.cT.prototype={
gcD(a){return a.byteLength},
gaZ(a){return B.m_},
cX(a,b,c){A.aE(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
hB(a){return this.cX(a,0,null)},
hy(a,b,c){A.aE(a,b,c)
return c==null?new Int8Array(a,b):new Int8Array(a,b,c)},
dB(a,b,c){A.aE(a,b,c)
c=B.a.T(a.byteLength-b,2)
return new Uint16Array(a,b,c)},
hz(a){return this.dB(a,0,null)},
hw(a,b,c){A.aE(a,b,c)
c=B.a.T(a.byteLength-b,2)
return new Int16Array(a,b,c)},
hA(a,b,c){A.aE(a,b,c)
if(c==null)c=B.a.T(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
hx(a,b,c){A.aE(a,b,c)
c=B.a.T(a.byteLength-b,4)
return new Int32Array(a,b,c)},
hv(a,b,c){A.aE(a,b,c)
c=B.a.T(a.byteLength-b,4)
return new Float32Array(a,b,c)},
hu(a,b,c){A.aE(a,b,c)
return c==null?new DataView(a,b):new DataView(a,b,c)},
$iS:1,
$icT:1,
$ih1:1}
A.eW.prototype={
gq(a){if(((a.$flags|0)&2)!==0)return new A.iG(a.buffer)
else return a.buffer},
kK(a,b,c,d){var s=A.at(b,0,c,d,null)
throw A.e(s)},
f8(a,b,c,d){if(b>>>0!==b||b>c)this.kK(a,b,c,d)},
$ia5:1}
A.iG.prototype={
gcD(a){return this.a.byteLength},
cX(a,b,c){var s=A.rK(this.a,b,c)
s.$flags=3
return s},
hB(a){return this.cX(0,0,null)},
hy(a,b,c){var s=A.rF(this.a,b,c)
s.$flags=3
return s},
dB(a,b,c){var s=A.rH(this.a,b,c)
s.$flags=3
return s},
hz(a){return this.dB(0,0,null)},
hw(a,b,c){var s=A.rD(this.a,b,c)
s.$flags=3
return s},
hA(a,b,c){var s=A.rJ(this.a,b,c)
s.$flags=3
return s},
hx(a,b,c){var s=A.rE(this.a,b,c)
s.$flags=3
return s},
hv(a,b,c){var s=A.rC(this.a,b,c)
s.$flags=3
return s},
hu(a,b,c){var s=A.rA(this.a,b,c)
s.$flags=3
return s},
$ih1:1}
A.hN.prototype={
gaZ(a){return B.m0},
$iS:1,
$ij7:1}
A.aj.prototype={
gt(a){return a.length},
h3(a,b,c,d,e){var s,r,q
t.dO.a(d)
s=a.length
this.f8(a,b,s,"start")
this.f8(a,c,s,"end")
if(b>c)throw A.e(A.at(b,0,c,null,null))
r=c-b
if(e<0)throw A.e(A.aR(e,null))
q=d.length
if(q-e<r)throw A.e(A.kC("Not enough elements"))
if(e!==0||q!==r)d=d.subarray(e,e+r)
a.set(d,b)},
$iap:1,
$iaU:1}
A.cb.prototype={
k(a,b){A.c_(b,a,a.length)
return a[b]},
i(a,b,c){A.iI(c)
a.$flags&2&&A.b(a)
A.c_(b,a,a.length)
a[b]=c},
ac(a,b,c,d,e){t.id.a(d)
a.$flags&2&&A.b(a,5)
if(t.dQ.b(d)){this.h3(a,b,c,d,e)
return}this.eR(a,b,c,d,e)},
ap(a,b,c,d){return this.ac(a,b,c,d,0)},
$iB:1,
$if:1,
$ir:1}
A.aV.prototype={
i(a,b,c){A.n(c)
a.$flags&2&&A.b(a)
A.c_(b,a,a.length)
a[b]=c},
ac(a,b,c,d,e){t.fm.a(d)
a.$flags&2&&A.b(a,5)
if(t.aj.b(d)){this.h3(a,b,c,d,e)
return}this.eR(a,b,c,d,e)},
ap(a,b,c,d){return this.ac(a,b,c,d,0)},
$iB:1,
$if:1,
$ir:1}
A.eR.prototype={
gaZ(a){return B.m1},
$iS:1,
$ijl:1}
A.eS.prototype={
gaZ(a){return B.m2},
$iS:1,
$ier:1}
A.eT.prototype={
gaZ(a){return B.m3},
k(a,b){A.c_(b,a,a.length)
return a[b]},
ce(a,b,c){return new Int16Array(a.subarray(b,A.iK(b,c,a.length)))},
$iS:1,
$icN:1}
A.eU.prototype={
gaZ(a){return B.m4},
k(a,b){A.c_(b,a,a.length)
return a[b]},
$iS:1,
$ijG:1}
A.eV.prototype={
gaZ(a){return B.m5},
k(a,b){A.c_(b,a,a.length)
return a[b]},
$iS:1,
$ijH:1}
A.eX.prototype={
gaZ(a){return B.m7},
k(a,b){A.c_(b,a,a.length)
return a[b]},
$iS:1,
$iig:1}
A.eY.prototype={
gaZ(a){return B.m8},
k(a,b){A.c_(b,a,a.length)
return a[b]},
$iS:1,
$ibB:1}
A.eZ.prototype={
gaZ(a){return B.m9},
gt(a){return a.length},
k(a,b){A.c_(b,a,a.length)
return a[b]},
$iS:1,
$ikR:1}
A.cU.prototype={
gaZ(a){return B.ma},
gt(a){return a.length},
k(a,b){A.c_(b,a,a.length)
return a[b]},
ce(a,b,c){return new Uint8Array(a.subarray(b,A.iK(b,c,a.length)))},
iz(a,b){return this.ce(a,b,null)},
$iS:1,
$icU:1,
$ib9:1}
A.fI.prototype={}
A.fJ.prototype={}
A.fK.prototype={}
A.fL.prototype={}
A.bp.prototype={
m(a){return A.fS(v.typeUniverse,this,a)},
am(a){return A.pf(v.typeUniverse,this,a)}}
A.ix.prototype={}
A.iF.prototype={
D(a){return A.aF(this.a,null)}}
A.iv.prototype={
D(a){return this.a}}
A.e3.prototype={$ibA:1}
A.lx.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:11}
A.lw.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:34}
A.ly.prototype={
$0(){this.a.$0()},
$S:12}
A.lz.prototype={
$0(){this.a.$0()},
$S:12}
A.lW.prototype={
j1(a,b){if(self.setTimeout!=null)self.setTimeout(A.ea(new A.lX(this,b),0),a)
else throw A.e(A.bq("`setTimeout()` not found."))}}
A.lX.prototype={
$0(){this.b.$0()},
$S:3}
A.ir.prototype={
eq(a){var s,r=this,q=r.$ti
q.m("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.f1(a)
else{s=r.a
if(q.m("cG<1>").b(a))s.f7(a)
else s.fc(a)}},
er(a,b){var s
if(b==null)b=A.iZ(a)
s=this.a
if(this.b)s.dW(new A.b_(a,b))
else s.dR(new A.b_(a,b))}}
A.m4.prototype={
$1(a){return this.a.$2(0,a)},
$S:8}
A.m5.prototype={
$2(a,b){this.a.$2(1,new A.em(a,t.l.a(b)))},
$S:20}
A.me.prototype={
$2(a,b){this.a(A.n(a),b)},
$S:40}
A.b_.prototype={
D(a){return A.y(this.a)},
$iZ:1,
gcI(){return this.b}}
A.it.prototype={
er(a,b){var s=this.a
if((s.a&30)!==0)throw A.e(A.kC("Future already completed"))
s.dR(A.v3(a,b))},
hI(a){return this.er(a,null)}}
A.fB.prototype={
eq(a){var s,r=this.$ti
r.m("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.e(A.kC("Future already completed"))
s.f1(r.m("1/").a(a))}}
A.de.prototype={
mR(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.en(s,t.nU.a(this.d),a.a,t.y,t.K)},
mF(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Y.b(q))p=l.lJ(l,q,m,a.b,o,n,t.l)
else p=l.en(l,t.W.a(q),m,o,n)
try{o=r.$ti.m("2/").a(p)
return o}catch(s){if(t.do.b(A.aO(s))){if((r.c&1)!==0)throw A.e(A.aR("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.e(A.aR("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.ah.prototype={
i7(a,b,c){var s,r,q,p=this.$ti
p.am(c).m("1/(2)").a(a)
s=$.a6
if(s===B.a5){if(b!=null&&!t.Y.b(b)&&!t.W.b(b))throw A.e(A.mN(b,"onError",u.c))}else{r=p.c
a=s.fX(s,c.m("@<0/>").am(r).m("1(2)").a(a),c.m("0/"),r)
if(b!=null)b=A.vn(b,s)}q=new A.ah(s,c.m("ah<0>"))
r=b==null?1:3
this.dQ(new A.de(q,r,a,b,p.m("@<1>").am(c).m("de<1,2>")))
return q},
h9(a,b,c){var s,r=this.$ti
r.am(c).m("1/(2)").a(a)
s=new A.ah($.a6,c.m("ah<0>"))
this.dQ(new A.de(s,19,a,b,r.m("@<1>").am(c).m("de<1,2>")))
return s},
lM(a){this.a=this.a&1|16
this.c=a},
de(a){this.a=a.a&30|this.a&1
this.c=a.c},
dQ(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.c.a(r.c)
if((s.a&24)===0){s.dQ(a)
return}r.de(s)}q=r.b
q.cS(q,new A.lE(r,a))}},
fQ(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.c.a(m.c)
if((n.a&24)===0){n.fQ(a)
return}m.de(n)}l.a=m.dv(a)
s=m.b
s.cS(s,new A.lI(l,m))}},
du(){var s=t.F.a(this.c)
this.c=null
return this.dv(s)},
dv(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
fc(a){var s,r=this
r.$ti.c.a(a)
s=r.du()
r.a=8
r.c=a
A.dZ(r,s)},
jo(a){var s=this.du()
this.de(a)
A.dZ(this,s)},
dW(a){var s=this.du()
this.lM(a)
A.dZ(this,s)},
f1(a){var s=this.$ti
s.m("1/").a(a)
if(s.m("cG<1>").b(a)){this.f7(a)
return}this.j7(a)},
j7(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.cS(s,new A.lG(r,a))},
f7(a){A.nn(this.$ti.m("cG<1>").a(a),this,!1)
return},
dR(a){var s
this.a^=2
s=this.b
s.cS(s,new A.lF(this,a))},
$icG:1}
A.lE.prototype={
$0(){A.dZ(this.a,this.b)},
$S:3}
A.lI.prototype={
$0(){A.dZ(this.b,this.a.a)},
$S:3}
A.lH.prototype={
$0(){A.nn(this.a.a,this.b,!0)},
$S:3}
A.lG.prototype={
$0(){this.a.fc(this.b)},
$S:3}
A.lF.prototype={
$0(){this.a.dW(this.b)},
$S:3}
A.lL.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.fZ(p,t.mY.a(q.d),t.z)}catch(o){s=A.aO(o)
r=A.c2(o)
if(k.c&&t.u.a(k.b.a.c).a===s){q=k.a
q.c=t.u.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.iZ(q)
n=k.a
n.c=new A.b_(q,p)
q=n}q.b=!0
return}if(j instanceof A.ah&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.u.a(j.c)
q.b=!0}return}if(j instanceof A.ah){m=k.b.a
l=new A.ah(m.b,m.$ti)
j.i7(new A.lM(l,m),new A.lN(l),t.w)
q=k.a
q.c=l
q.b=!1}},
$S:3}
A.lM.prototype={
$1(a){this.a.jo(this.b)},
$S:11}
A.lN.prototype={
$2(a,b){A.iJ(a)
t.l.a(b)
this.a.dW(new A.b_(a,b))},
$S:22}
A.lK.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.en(l,o.m("2/(1)").a(p.d),m,o.m("2/"),n)}catch(k){s=A.aO(k)
r=A.c2(k)
q=s
p=r
if(p==null)p=A.iZ(q)
o=this.a
o.c=new A.b_(q,p)
o.b=!0}},
$S:3}
A.lJ.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.u.a(l.a.a.c)
p=l.b
if(p.a.mR(s)&&p.a.e!=null){p.c=p.a.mF(s)
p.b=!1}}catch(o){r=A.aO(o)
q=A.c2(o)
p=t.u.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.iZ(p)
m=l.b
m.c=new A.b_(p,n)
p=m}p.b=!0}},
$S:3}
A.is.prototype={}
A.iD.prototype={}
A.lu.prototype={
mc(a,b){return new A.lv(this,this.lG(this,b.m("0()").a(a),b),b)},
fF(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.vu(b,c)
return}r=s.geA()
q=r.gnm()
p=$.a6
try{$.a6=q
s.mD(r,r.geb(),a,b,c)
$.a6=p}catch(m){o=A.aO(m)
n=A.c2(m)
$.a6=p
l=b===o?c:n
q.fF(r,o,l)}},
fZ(a,b,c){var s,r,q
c.m("0()").a(b)
r=$.a6
if(r===a)return b.$0()
s=r
$.a6=a
try{r=b.$0()
return r}finally{$.a6=s}q=null.geA()
return null.no(q,q.geb(),a,b)},
en(a,b,c,d,e){var s,r,q
d.m("@<0>").am(e).m("1(2)").a(b)
e.a(c)
r=$.a6
if(r===a)return b.$1(c)
s=r
$.a6=a
try{r=b.$1(c)
return r}finally{$.a6=s}q=null.geA()
return null.mD(q,q.geb(),a,b,c)},
lJ(a,b,c,d,e,f,g){var s,r,q
e.m("@<0>").am(f).am(g).m("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.a6
if(r===a)return b.$2(c,d)
s=r
$.a6=a
try{r=b.$2(c,d)
return r}finally{$.a6=s}q=null.geA()
return null.np(q,q.geb(),a,b,c,d)},
lG(a,b,c){c.m("0()").a(b)
return b},
fX(a,b,c,d){c.m("@<0>").am(d).m("1(2)").a(b)
return b},
fW(a,b,c,d,e){c.m("@<0>").am(d).am(e).m("1(2,3)").a(b)
return b},
kf(a,b,c){return null},
cS(a,b){A.vv(a,t.M.a(b))
return}}
A.lv.prototype={
$0(){var s=this.a
return s.fZ(s,this.b,this.c)},
$S(){return this.c.m("0()")}}
A.ma.prototype={
$0(){A.qZ(this.a,this.b)},
$S:3}
A.fC.prototype={
gt(a){return this.a},
gcb(){return new A.fD(this,this.$ti.m("fD<1>"))},
ab(a){var s,r
if(typeof a=="string"&&a!=="__proto__"){s=this.b
return s==null?!1:s[a]!=null}else if(typeof a=="number"&&(a&1073741823)===a){r=this.c
return r==null?!1:r[a]!=null}else return this.js(a)},
js(a){var s=this.d
if(s==null)return!1
return this.cL(this.fb(s,a),a)>=0},
k(a,b){var s,r,q
if(typeof b=="string"&&b!=="__proto__"){s=this.b
r=s==null?null:A.p4(s,b)
return r}else if(typeof b=="number"&&(b&1073741823)===b){q=this.c
r=q==null?null:A.p4(q,b)
return r}else return this.kr(b)},
kr(a){var s,r,q=this.d
if(q==null)return null
s=this.fb(q,a)
r=this.cL(s,a)
return r<0?null:s[r+1]},
i(a,b,c){var s,r,q,p,o,n,m=this,l=m.$ti
l.c.a(b)
l.y[1].a(c)
if(typeof b=="string"&&b!=="__proto__"){s=m.b
m.fa(s==null?m.b=A.no():s,b,c)}else if(typeof b=="number"&&(b&1073741823)===b){r=m.c
m.fa(r==null?m.c=A.no():r,b,c)}else{q=m.d
if(q==null)q=m.d=A.no()
p=A.iT(b)&1073741823
o=q[p]
if(o==null){A.np(q,p,[b,c]);++m.a
m.e=null}else{n=m.cL(o,b)
if(n>=0)o[n+1]=c
else{o.push(b,c);++m.a
m.e=null}}}},
bK(a,b){var s,r,q,p,o,n,m=this,l=m.$ti
l.m("~(1,2)").a(b)
s=m.fe()
for(r=s.length,q=l.c,l=l.y[1],p=0;p<r;++p){o=s[p]
q.a(o)
n=m.k(0,o)
b.$2(o,n==null?l.a(n):n)
if(s!==m.e)throw A.e(A.aJ(m))}},
fe(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.e
if(h!=null)return h
h=A.J(i.a,null,!1,t.z)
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
fa(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
if(a[b]==null){++this.a
this.e=null}A.np(a,b,c)},
fb(a,b){return a[A.iT(b)&1073741823]}}
A.e_.prototype={
cL(a,b){var s,r,q
if(a==null)return-1
s=a.length
for(r=0;r<s;r+=2){q=a[r]
if(q==null?b==null:q===b)return r}return-1}}
A.fD.prototype={
gt(a){return this.a.a},
gI(a){var s=this.a
return new A.fE(s,s.fe(),this.$ti.m("fE<1>"))}}
A.fE.prototype={
gR(){var s=this.d
return s==null?this.$ti.c.a(s):s},
E(){var s=this,r=s.b,q=s.c,p=s.a
if(r!==p.e)throw A.e(A.aJ(p))
else if(q>=r.length){s.d=null
return!1}else{s.d=r[q]
s.c=q+1
return!0}},
$iz:1}
A.dg.prototype={
gI(a){var s=this,r=new A.fG(s,s.r,A.m(s).m("fG<1>"))
r.c=s.e
return r},
gt(a){return this.a},
C(a,b){var s,r,q=this
A.m(q).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.f9(s==null?q.b=A.nr():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.f9(r==null?q.c=A.nr():r,b)}else return q.j2(b)},
j2(a){var s,r,q,p=this
A.m(p).c.a(a)
s=p.d
if(s==null)s=p.d=A.nr()
r=p.jr(a)
q=s[r]
if(q==null)s[r]=[p.dV(a)]
else{if(p.cL(q,a)>=0)return!1
q.push(p.dV(a))}return!0},
f9(a,b){A.m(this).c.a(b)
if(t.nF.a(a[b])!=null)return!1
a[b]=this.dV(b)
return!0},
dV(a){var s=this,r=new A.iA(A.m(s).c.a(a))
if(s.e==null)s.e=s.f=r
else s.f=s.f.b=r;++s.a
s.r=s.r+1&1073741823
return r},
jr(a){return J.aP(a)&1073741823},
cL(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.co(a[r].a,b))return r
return-1}}
A.iA.prototype={}
A.fG.prototype={
gR(){var s=this.d
return s==null?this.$ti.c.a(s):s},
E(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.e(A.aJ(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.m("1?").a(r.a)
s.c=r.b
return!0}},
$iz:1}
A.jY.prototype={
$2(a,b){this.a.i(0,this.b.a(a),this.c.a(b))},
$S:24}
A.H.prototype={
gI(a){return new A.cS(a,this.gt(a),A.aZ(a).m("cS<H.E>"))},
bB(a,b){return this.k(a,b)},
bH(a,b){var s,r=this.gt(a)
for(s=0;s<r;++s){if(this.k(a,s)===b)return!0
if(r!==this.gt(a))throw A.e(A.aJ(a))}return!1},
ic(a,b){return new A.dd(a,b.m("dd<0>"))},
cp(a,b,c){var s=A.aZ(a)
return new A.bl(a,s.am(c).m("1(H.E)").a(b),s.m("@<H.E>").am(c).m("bl<1,2>"))},
cd(a,b){return A.dU(a,b,null,A.aZ(a).m("H.E"))},
i6(a,b){return A.dU(a,0,A.iN(b,"count",t.p),A.aZ(a).m("H.E"))},
ce(a,b,c){var s,r=this.gt(a)
if(c==null)c=r
A.bo(b,c,r)
A.bo(b,c,this.gt(a))
s=A.aZ(a).m("H.E")
s=A.t(A.dU(a,b,c,s),s)
return s},
a9(a,b,c,d){var s,r,q=A.aZ(a)
q.m("H.E?").a(d)
s=d==null?q.m("H.E").a(d):d
A.bo(b,c,this.gt(a))
for(r=b;r<c;++r)this.i(a,r,s)},
ac(a,b,c,d,e){var s,r,q
A.aZ(a).m("f<H.E>").a(d)
A.bo(b,c,this.gt(a))
s=c-b
if(s===0)return
A.d7(e,"skipCount")
r=J.af(d)
if(e+s>r.gt(d))throw A.e(A.oB())
if(e<b)for(q=s-1;q>=0;--q)this.i(a,b+q,r.k(d,e+q))
else for(q=0;q<s;++q)this.i(a,b+q,r.k(d,e+q))},
ap(a,b,c,d){return this.ac(a,b,c,d,0)},
dN(a,b,c){A.aZ(a).m("f<H.E>").a(c)
this.ap(a,b,b+c.length,c)},
D(a){return A.jI(a,"[","]")},
$iB:1,
$if:1,
$ir:1}
A.ar.prototype={
bK(a,b){var s,r,q,p=A.m(this)
p.m("~(ar.K,ar.V)").a(b)
for(s=this.gcb(),s=s.gI(s),p=p.m("ar.V");s.E();){r=s.gR()
q=this.k(0,r)
b.$2(r,q==null?p.a(q):q)}},
gt(a){var s=this.gcb()
return s.gt(s)},
D(a){return A.n0(this)},
$ib3:1}
A.k1.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.y(a)
r.a=(r.a+=s)+": "
s=A.y(b)
r.a+=s},
$S:28}
A.eO.prototype={
gI(a){var s=this
return new A.fH(s,s.c,s.d,s.b,s.$ti.m("fH<1>"))},
gd3(a){return this.b===this.c},
gt(a){return(this.c-this.b&this.a.length-1)>>>0},
bB(a,b){var s,r,q,p=this
A.rh(b,p.gt(0),p)
s=p.a
r=s.length
q=(p.b+b&r-1)>>>0
if(!(q>=0&&q<r))return A.a(s,q)
q=s[q]
return q==null?p.$ti.c.a(q):q},
ck(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.$ti
j.m("f<1>").a(b)
s=b.length
r=k.gt(0)
q=r+s
p=k.a
o=p.length
if(q>=o){n=A.J(A.rv(q+(q>>>1)),null,!1,j.m("1?"))
k.c=k.m8(n)
k.a=n
k.b=0
B.c.ac(n,r,q,b,0)
k.c+=s}else{j=k.c
m=o-j
if(s<m){B.c.ac(p,j,j+s,b,0)
k.c+=s}else{l=s-m
B.c.ac(p,j,j+m,b,0)
B.c.ac(k.a,0,l,b,m)
k.c=l}}++k.d},
D(a){return A.jI(this,"{","}")},
i5(){var s,r,q=this,p=q.b
if(p===q.c)throw A.e(A.dC());++q.d
s=q.a
if(!(p<s.length))return A.a(s,p)
r=s[p]
if(r==null)r=q.$ti.c.a(r)
B.c.i(s,p,null)
q.b=(q.b+1&q.a.length-1)>>>0
return r},
m8(a){var s,r,q,p,o,n=this
n.$ti.m("r<1?>").a(a)
s=n.b
r=n.c
q=n.a
if(s<=r){p=r-s
B.c.ac(a,0,p,q,s)
return p}else{o=q.length-s
B.c.ac(a,0,o,q,s)
B.c.ac(a,o,o+n.c,n.a,0)
return n.c+o}},
$it6:1}
A.fH.prototype={
gR(){var s=this.e
return s==null?this.$ti.c.a(s):s},
E(){var s,r,q=this,p=q.a
if(q.c!==p.d)A.a1(A.aJ(p))
s=q.d
if(s===q.b){q.e=null
return!1}p=p.a
r=p.length
if(!(s<r))return A.a(p,s)
q.e=p[s]
q.d=(s+1&r-1)>>>0
return!0},
$iz:1}
A.cf.prototype={
ck(a,b){var s
A.m(this).m("f<1>").a(b)
for(s=b.gI(b);s.E();)this.C(0,s.gR())},
cp(a,b,c){var s=A.m(this)
return new A.cC(this,s.am(c).m("1(2)").a(b),s.m("@<1>").am(c).m("cC<1,2>"))},
D(a){return A.jI(this,"{","}")},
$iB:1,
$if:1}
A.fN.prototype={}
A.m1.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:14}
A.m0.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:14}
A.lZ.prototype={
cA(a){var s,r,q=a.length,p=A.bo(0,null,q),o=new Uint8Array(p)
for(s=0;s<p;++s){if(!(s<q))return A.a(a,s)
r=a.charCodeAt(s)
if((r&4294967040)!==0)throw A.e(A.mN(a,"string","Contains invalid characters."))
if(!(s<p))return A.a(o,s)
o[s]=r}return o}}
A.lY.prototype={
cA(a){var s,r,q,p
t.L.a(a)
s=a.length
r=A.bo(0,null,s)
for(q=0;q<r;++q){if(!(q<s))return A.a(a,q)
p=a[q]
if((p&4294967040)!==0){if(!this.a)throw A.e(A.mR("Invalid value in input: "+p,null,null))
return this.ju(a,0,r)}}return A.fk(a,0,r)},
ju(a,b,c){var s,r,q,p
t.L.a(a)
for(s=a.length,r=b,q="";r<c;++r){if(!(r<s))return A.a(a,r)
p=a[r]
q+=A.dO((p&4294967040)!==0?65533:p)}return q.charCodeAt(0)==0?q:q}}
A.dm.prototype={}
A.h7.prototype={}
A.h9.prototype={}
A.hK.prototype={
cC(a){var s
t.L.a(a)
s=B.dG.cA(a)
return s}}
A.jU.prototype={}
A.jT.prototype={}
A.ij.prototype={
mk(a,b){t.L.a(a)
return(b===!0?B.mc:B.mb).cA(a)}}
A.ik.prototype={
cA(a){return new A.iH(this.a).ff(t.L.a(a),0,null,!0)}}
A.iH.prototype={
ff(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.bo(b,c,a.length)
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.uw(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.uv(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.dZ(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.ux(o)
l.b=0
throw A.e(A.mR(m,a,p+l.c))}return n},
dZ(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.a.T(b+c,2)
r=q.dZ(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.dZ(a,s,c,d)}return q.mp(a,b,c,d)},
mp(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.fj(""),d=b+1,c=a.length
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
e.a+=p}else{p=A.fk(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.dO(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.cB.prototype={
Z(a,b){var s
if(b==null)return!1
s=!1
if(b instanceof A.cB)if(this.a===b.a)s=this.b===b.b
return s},
gM(a){return A.k7(this.a,this.b,B.G,B.G)},
bT(a,b){var s
t.cs.a(b)
s=B.a.bT(this.a,b.a)
if(s!==0)return s
return B.a.bT(this.b,b.b)},
D(a){var s=this,r=A.qW(A.rZ(s)),q=A.h8(A.rX(s)),p=A.h8(A.rT(s)),o=A.h8(A.rU(s)),n=A.h8(A.rW(s)),m=A.h8(A.rY(s)),l=A.oh(A.rV(s)),k=s.b,j=k===0?"":A.oh(k)
return r+"-"+q+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"},
$ibh:1}
A.lC.prototype={
D(a){return this.a8()}}
A.Z.prototype={
gcI(){return A.rS(this)}}
A.fY.prototype={
D(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.je(s)
return"Assertion failed"}}
A.bA.prototype={}
A.bf.prototype={
ge2(){return"Invalid argument"+(!this.a?"(s)":"")},
ge1(){return""},
D(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.y(p),n=s.ge2()+q+o
if(!s.a)return n
return n+s.ge1()+": "+A.je(s.ges())},
ges(){return this.b}}
A.bQ.prototype={
ges(){return A.pm(this.b)},
ge2(){return"RangeError"},
ge1(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.y(q):""
else if(q==null)s=": Not greater than or equal to "+A.y(r)
else if(q>r)s=": Not in inclusive range "+A.y(r)+".."+A.y(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.y(r)
return s}}
A.hq.prototype={
ges(){return A.n(this.b)},
ge2(){return"RangeError"},
ge1(){if(A.n(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
$ibQ:1,
gt(a){return this.f}}
A.fn.prototype={
D(a){return"Unsupported operation: "+this.a}}
A.ih.prototype={
D(a){return"UnimplementedError: "+this.a}}
A.dT.prototype={
D(a){return"Bad state: "+this.a}}
A.h5.prototype={
D(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.je(s)+"."}}
A.hP.prototype={
D(a){return"Out of Memory"},
gcI(){return null},
$iZ:1}
A.fi.prototype={
D(a){return"Stack Overflow"},
gcI(){return null},
$iZ:1}
A.lD.prototype={
D(a){return"Exception: "+this.a}}
A.bv.prototype={
D(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.c
return q!=null?r+(" (at offset "+A.y(q)+")"):r}}
A.f.prototype={
cp(a,b,c){var s=A.m(this)
return A.rw(this,s.am(c).m("1(f.E)").a(b),s.m("f.E"),c)},
gt(a){var s,r=this.gI(this)
for(s=0;r.E();)++s
return s},
bB(a,b){var s,r
A.d7(b,"index")
s=this.gI(this)
for(r=b;s.E();){if(r===0)return s.gR();--r}throw A.e(A.jE(b,b-r,this,null,"index"))},
D(a){return A.rj(this,"(",")")}}
A.ca.prototype={
D(a){return"MapEntry("+A.y(this.a)+": "+A.y(this.b)+")"}}
A.as.prototype={
gM(a){return A.K.prototype.gM.call(this,0)},
D(a){return"null"}}
A.K.prototype={$iK:1,
Z(a,b){return this===b},
gM(a){return A.fd(this)},
D(a){return"Instance of '"+A.hX(this)+"'"},
gaZ(a){return A.wb(this)},
toString(){return this.D(this)}}
A.iE.prototype={
D(a){return""},
$ib7:1}
A.fj.prototype={
gt(a){return this.a.length},
D(a){var s=this.a
return s.charCodeAt(0)==0?s:s}}
A.hb.prototype={
D(a){return"Expando:null"}}
A.k5.prototype={
D(a){return"Promise was rejected with a value of `"+(this.a?"undefined":"null")+"`."}}
A.mx.prototype={
$1(a){var s,r,q,p
if(A.pv(a))return a
s=this.a
if(s.ab(a))return s.k(0,a)
if(t.av.b(a)){r={}
s.i(0,a,r)
for(s=a.gcb(),s=s.gI(s);s.E();){q=s.gR()
r[q]=this.$1(a.k(0,q))}return r}else if(t.e7.b(a)){p=[]
s.i(0,a,p)
B.c.ck(p,J.qF(a,this,t.z))
return p}else return a},
$S:15}
A.mz.prototype={
$1(a){return this.a.eq(this.b.m("0/?").a(a))},
$S:8}
A.mA.prototype={
$1(a){if(a==null)return this.a.hI(new A.k5(a===undefined))
return this.a.hI(a)},
$S:8}
A.ml.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j,i,h
if(A.pu(a))return a
s=this.a
a.toString
if(s.ab(a))return s.k(0,a)
if(a instanceof Date){r=a.getTime()
if(r<-864e13||r>864e13)A.a1(A.at(r,-864e13,864e13,"millisecondsSinceEpoch",null))
return new A.cB(r,0,!0)}if(a instanceof RegExp)throw A.e(A.aR("structured clone of RegExp",null))
if(a instanceof Promise)return A.wr(a,t.X)
q=Object.getPrototypeOf(a)
if(q===Object.prototype||q===null){p=t.X
o=A.I(p,p)
s.i(0,a,o)
n=Object.keys(a)
m=[]
for(s=J.aY(n),p=s.gI(n);p.E();)m.push(A.pJ(p.gR()))
for(l=0;l<s.gt(n);++l){k=s.k(n,l)
if(!(l<m.length))return A.a(m,l)
j=m[l]
if(k!=null)o.i(0,j,this.$1(a[k]))}return o}if(a instanceof Array){i=a
o=[]
s.i(0,a,o)
h=A.n(a.length)
for(s=J.aY(i),l=0;l<h;++l)o.push(this.$1(s.k(i,l)))
return o}return a},
$S:15}
A.js.prototype={
iJ(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a1.length
for(s=0;s<a0;++s){r=a1[s]
if(r>a.b)a.b=r
if(r<a.c)a.c=r}r=a.b
if(r>15)throw A.e(B.dv)
q=r+1
p=new Uint16Array(q)
for(o=0;o<a0;++o){n=a1[o]
if(n!==0){if(!(n>=0&&n<q))return A.a(p,n)
m=p[n]
if(!(n<q))return A.a(p,n)
p[n]=m+1}}for(l=1,k=1;k<=r;++k){l=(l<<1>>>0)-p[k]
if(l<0)throw A.e(B.dx)}if(l>0)q=r>(a2?0:1)
else q=!1
if(q)throw A.e(B.dw)
j=B.a.V(1,r)
r=a.a=new Uint32Array(j)
for(q=a.b,m=a1.length,i=1,h=0,g=2;i<=q;){for(f=i<<16,s=0;s<a0;++s){if(!(s<m))return A.a(a1,s)
if(a1[s]===i){for(e=h,d=0,c=0;c<i;++c){d=(d<<1|e&1)>>>0
e=e>>>1}for(b=(f|s)>>>0,c=d;c<j;c+=g){if(!(c>=0&&c<j))return A.a(r,c)
r[c]=b}++h}}++i
h=h<<1>>>0
g=g<<1>>>0}}}
A.eE.prototype={
a8(){return"InflateFormat."+this.b}}
A.eD.prototype={
gmH(){var s,r=this.x
if(r==null)return 32768
s=r.e+r.f-this.y
return s>32768?s:32768},
mo(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="Truncated zlib stream"
switch(h.w.a){case 0:s=h.a
r=s.c
q=s.d
q===$&&A.c("_length")
if(r>=q){if(h.e===0&&h.b!==B.dA)throw A.e(A.aQ("Empty input is not a "+h.b.b+" stream"))
h.w=B.cH
return!1}if(h.b===B.ag){if(h.c)A.vS(s)
if(!h.lo()){if(h.e!==0)throw A.e(A.aQ("Data after the last gzip member"))
s.c=r
h.b=B.T}}if(h.b===B.T){if(s.gt(0)<2)A.a1(A.aQ(g))
p=s.F()
o=s.F()
if((p&15)!==8)A.a1(A.aQ("Only deflate compression is supported"))
if(B.a.a6(p*256+o,31)!==0)A.a1(A.aQ("Invalid zlib header"))
if((o&32)!==0)A.a1(A.aQ("zlib preset dictionaries are not supported"))}h.f=a.e+a.f
h.r=h.b===B.T?1:0
h.d=new A.jF(s,a)
h.w=B.mh
return!0
case 1:n=a.e+a.f
s=h.c
if(s){h.x=a
h.y=n}if(!h.d.mI())h.w=B.mi
h.x=null
if(s&&a.e+a.f>n){m=a.aD(n)
s=h.b
if(s===B.ag)h.r=A.bd(m,h.r)
else if(s===B.T)h.r=A.pP(m,h.r)}return!0
case 2:s=h.b
if(s===B.ag){s=h.a
if(s.gt(0)<8)throw A.e(A.aQ("Truncated gzip stream"))
l=s.l()
k=s.l()
if(B.a.a6(a.e+a.f-h.f,4294967296)!==k)throw A.e(A.aQ("gzip member length does not match"))
if(h.c&&l!==h.r)throw A.e(A.mM("Invalid gzip checksum"))}else if(s===B.T){s=h.a
if(s.gt(0)<4)throw A.e(A.aQ(g))
for(j=0,i=0;i<4;++i){r=s.b
r.toString
q=s.c++
if(!(q>=0&&q<r.length))return A.a(r,q)
j=(j<<8|r[q])>>>0}if(h.c&&j!==h.r)throw A.e(A.mM("Invalid zlib checksum"))}++h.e
s=h.b===B.ag
h.w=s?B.b0:B.cH
return s
case 3:return!1}},
lo(){var s,r,q=this.a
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
q.cd(0,r)}if((s&8)!==0&&!this.h5())return!1
if((s&16)!==0&&!this.h5())return!1
if((s&2)!==0){if(q.gt(0)<2)return!1
q.p()}return!0},
h5(){var s,r,q=this.a
for(;;){s=q.c
r=q.d
r===$&&A.c("_length")
if(!(s<r))break
r=q.b
r.toString
q.c=s+1
if(!(s>=0&&s<r.length))return A.a(r,s)
if(r[s]===0)return!0}return!1},
$iqN:1}
A.e2.prototype={
a8(){return"_State."+this.b}}
A.lt.prototype={}
A.m3.prototype={
hQ(a,b,c){var s,r
t.L.a(a)
s=a.length
r=A.rL(B.a4,s<32768?s+64:null)
this.mw(A.mV(a,B.U,null,null),r,b,!1,c)
return J.C(B.d.gq(r.c),r.c.byteOffset,r.b)},
mw(a,b,c,d,e){var s=b.a
b.a=B.a4
try{this.m9(a,b,c,e)}finally{b.sme(s)}},
m9(a,b,c,d){var s,r,q,p,o,n,m,l,k,j
if(d===8)s=9
else s=d==null?15:d
r=(s-8<<4|8)>>>0
b.n(r)
q=r*256
for(p=0;o=(p|0)>>>0,B.a.a6(q+o,31)!==0;)++p
b.n(o)
n=a.c
m=A.w8(a)
a.c=n
o=d==null?15:d
l=a.gt(0)
A.qX(a,l,6,b,o)
o=m&255
l=m>>>24&255
k=m>>>16&255
j=m>>>8&255
if(b.a===B.a4){b.n(l)
b.n(k)
b.n(j)
b.n(o)}else{b.n(o)
b.n(j)
b.n(k)
b.n(l)}}}
A.dY.prototype={
a8(){return"_DeflateFlushMode."+this.b}}
A.jb.prototype={
kF(a,b,c){var s,r,q,p,o,n,m=this
if(c===8)c=9
s=!0
if(c>=9)if(c<=15)s=a>9
if(s)throw A.e(A.aR("Invalid Deflate parameters",null))
r=m.kt(a)
if(r==null)return!1
$.bu.b=r
m.p1=new Uint16Array(1146)
m.p2=new Uint16Array(122)
m.p3=new Uint16Array(78)
if(b!=null&&b>=0){s=b+262
q=9
for(;;){if(!(q<c&&B.a.P(1,q)<=s))break;++q}s=b+2
p=10
for(;;){if(!(p<14&&B.a.P(1,p)<s))break;++p}o=p
c=q}else o=14
m.as=c
s=m.Q=B.a.P(1,c)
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
s.c=$.qq()
s=m.R8
s.a=m.p2
s.c=$.qp()
s=m.RG
s.a=m.p3
s.c=$.qo()
m.bm=m.b2=0
m.bW=8
m.fH()
m.ay=2*m.Q
m.k2=m.fr=m.id=0
m.fx=m.k3=2
m.cx=m.go=0
return!0},
k5(a){var s,r,q,p,o=this,n=o.x
n===$&&A.c("_pending")
if(n!==0)o.e5()
n=o.a
s=n.c
n=n.d
n===$&&A.c("_length")
r=!0
if(s>=n){n=o.k2
n===$&&A.c("_lookAhead")
if(n===0)n=a!==B.aB&&o.c!==666
else n=r}else n=r
if(n){switch($.bu.cQ().e){case 0:q=o.k8(a)
break
case 1:q=o.k6(a)
break
case 2:q=o.k7(a)
break
default:q=-1
break}n=q===2
if(n||q===3)o.c=666
if(q===0||n)return 0
if(q===1){if(a===B.mf){o.aM(2,3)
n=$.mG()
o.cz(256,n)
o.hC()
s=o.bW
s===$&&A.c("_lastEOBLen")
r=o.bm
r===$&&A.c("_numValidBits")
if(1+s+10-r<9){o.aM(2,3)
o.cz(256,n)
o.hC()}o.bW=7}else{o.hb(0,0,!1)
if(a===B.mg){n=o.cy
n===$&&A.c("_hashSize")
s=o.CW
p=0
for(;p<n;++p){s===$&&A.c("_head")
s.$flags&2&&A.b(s)
if(!(p<s.length))return A.a(s,p)
s[p]=0}}}o.e5()}}if(a!==B.ab)return 0
return 1},
fH(){var s=this,r=s.p1
r===$&&A.c("_dynamicLengthTree")
B.F.a9(r,0,572,0)
r=s.p2
r===$&&A.c("_dynamicDistTree")
B.F.a9(r,0,60,0)
r=s.p3
r===$&&A.c("_bitLengthTree")
B.F.a9(r,0,38,0)
r=s.p1
r.$flags&2&&A.b(r)
r[512]=1
s.y2=s.co=s.aY=s.bJ=0},
eg(a,b){var s,r,q,p,o,n,m=this.ry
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
o=A.oi(a,o,m[r],p)}else o=!1
if(o)++r
if(!(r>=0&&r<573))return A.a(m,r)
if(A.oi(a,s,m[r],p))break
o=m[r]
q&2&&A.b(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=o
n=r<<1>>>0
b=r
r=n}q&2&&A.b(m)
if(!(b>=0&&b<573))return A.a(m,b)
m[b]=s},
h0(a,b){var s,r,q,p,o,n,m,l,k,j,i,h="_bitLengthTree",g=a.length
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
jd(){var s,r,q=this,p=q.p1
p===$&&A.c("_dynamicLengthTree")
s=q.p4.b
s===$&&A.c("maxCode")
q.h0(p,s)
s=q.p2
s===$&&A.c("_dynamicDistTree")
p=q.R8.b
p===$&&A.c("maxCode")
q.h0(s,p)
q.RG.dS(q)
for(r=18;r>=3;--r){p=q.p3
p===$&&A.c("_bitLengthTree")
s=$.nX()
if(!(r<s.length))return A.a(s,r)
s=s[r]*2+1
if(!(s<78))return A.a(p,s)
if(p[s]!==0)break}p=q.aY
p===$&&A.c("_optimalLen")
q.aY=p+(3*(r+1)+5+5+4)
return r},
lL(a,b,c){var s,r,q,p,o=this
o.aM(a-257,5)
s=b-1
o.aM(s,5)
o.aM(c-4,4)
for(r=0;r<c;++r){q=o.p3
q===$&&A.c("_bitLengthTree")
p=$.nX()
if(!(r<p.length))return A.a(p,r)
p=p[r]*2+1
if(!(p<78))return A.a(q,p)
o.aM(q[p],3)}q=o.p1
q===$&&A.c("_dynamicLengthTree")
o.h1(q,a-1)
q=o.p2
q===$&&A.c("_dynamicDistTree")
o.h1(q,s)},
h1(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="_bitLengthTree",e=a.length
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
g.aM(h&65535,i[j]&65535)}while(--n,n!==0)}else if(s!==0){if(s!==o){m=g.p3
m===$&&A.c(f)
j=s*2
if(!(j<78))return A.a(m,j)
i=m[j];++j
if(!(j<78))return A.a(m,j)
g.aM(i&65535,m[j]&65535);--n}m=g.p3
m===$&&A.c(f)
g.aM(m[32]&65535,m[33]&65535)
g.aM(n-3,2)}else{m=g.p3
if(n<=10){m===$&&A.c(f)
g.aM(m[34]&65535,m[35]&65535)
g.aM(n-3,3)}else{m===$&&A.c(f)
g.aM(m[36]&65535,m[37]&65535)
g.aM(n-11,7)}}}if(l===0){q=k
r=138}else if(s===l){q=k
r=6}else{r=7
q=4}o=s
n=0}},
lg(a,b,c){var s,r,q=this
if(c===0)return
s=q.f
s===$&&A.c("_pendingBuffer")
r=q.x
r===$&&A.c("_pending")
B.d.ac(s,r,r+c,a,b)
q.x=q.x+c},
bp(a){var s,r=this.f
r===$&&A.c("_pendingBuffer")
s=this.x
s===$&&A.c("_pending")
this.x=s+1
r.$flags&2&&A.b(r)
if(!(s>=0&&s<r.length))return A.a(r,s)
r[s]=a},
cz(a,b){var s,r=a*2,q=b.length
if(!(r<q))return A.a(b,r)
s=b[r];++r
if(!(r<q))return A.a(b,r)
this.aM(s&65535,b[r]&65535)},
aM(a,b){var s,r=this,q="_bitBuffer",p=r.bm
p===$&&A.c("_numValidBits")
s=r.b2
if(p>16-b){s===$&&A.c(q)
p=r.b2=(s|B.a.V(a,p)&65535)>>>0
r.bp(p)
r.bp(A.aN(p,8))
r.b2=A.aN(a,16-r.bm)
r.bm=r.bm+(b-16)}else{s===$&&A.c(q)
r.b2=(s|B.a.V(a,p)&65535)>>>0
r.bm=p+b}},
cT(a,b){var s,r,q,p,o,n=this,m="_dynamicLengthTree",l="_matches",k="_dynamicDistTree",j=n.f
j===$&&A.c("_pendingBuffer")
s=n.bI
s===$&&A.c("_dbuf")
r=n.y2
r===$&&A.c("_lastLit")
r=s+r*2
s=A.aN(a,8)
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
j[s]=r+1}else{j=n.co
j===$&&A.c(l)
n.co=j+1
j=n.p1
j===$&&A.c(m)
s=$.nZ()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=(s[b]+256+1)*2
if(!(s<1146))return A.a(j,s)
r=j[s]
j.$flags&2&&A.b(j)
j[s]=r+1
r=n.p2
r===$&&A.c(k)
s=A.p5(a-1)*2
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
r=$.mF()
if(!(o<r.length))return A.a(r,o)
p+=q*(5+r[o])}p=A.aN(p,3)
r=n.co
r===$&&A.c(l)
q=n.y2
if(r<q/2&&p<(j-s)/2)return!0
j=q}s=n.y1
s===$&&A.c("_litBufferSize")
return j===s-1},
fd(a,b){var s,r,q,p,o,n,m,l,k=this,j=k.y2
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
if(o===0)k.cz(n,a)
else{j=$.nZ()
if(!(n<j.length))return A.a(j,n)
m=j[n]
k.cz(m+256+1,a)
j=$.nY()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.qm()
if(!(m<j.length))return A.a(j,m)
k.aM(n-j[m],l)}--o
m=A.p5(o)
k.cz(m,b)
j=$.mF()
if(!(m<j.length))return A.a(j,m)
l=j[m]
if(l!==0){j=$.ql()
if(!(m<j.length))return A.a(j,m)
k.aM(o-j[m],l)}}}while(s<k.y2)}k.cz(256,a)
if(513>=a.length)return A.a(a,513)
k.bW=a[513]},
ir(){var s,r,q,p,o,n="_dynamicLengthTree"
for(s=this.p1,r=0,q=0;r<7;){s===$&&A.c(n)
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}for(o=0;r<128;){s===$&&A.c(n)
p=r*2
if(!(p<1146))return A.a(s,p)
o+=s[p];++r}while(r<256){s===$&&A.c(n)
p=r*2
if(!(p<1146))return A.a(s,p)
q+=s[p];++r}this.y=q>A.aN(o,2)?0:1},
hC(){var s=this,r="_bitBuffer",q=s.bm
q===$&&A.c("_numValidBits")
if(q===16){q=s.b2
q===$&&A.c(r)
s.bp(q)
s.bp(A.aN(q,8))
s.bm=s.b2=0}else if(q>=8){q=s.b2
q===$&&A.c(r)
s.bp(q)
s.b2=A.aN(s.b2,8)
s.bm=s.bm-8}},
f2(){var s=this,r="_bitBuffer",q=s.bm
q===$&&A.c("_numValidBits")
if(q>8){q=s.b2
q===$&&A.c(r)
s.bp(q)
s.bp(A.aN(q,8))}else if(q>0){q=s.b2
q===$&&A.c(r)
s.bp(q)}s.bm=s.b2=0},
c4(a){var s,r,q,p,o,n=this,m=n.fr
m===$&&A.c("_blockStart")
if(m>=0)s=m
else s=-1
r=n.id
r===$&&A.c("_strStart")
m=r-m
r=n.k4
r===$&&A.c("_level")
if(r>0){if(n.y===2)n.ir()
n.p4.dS(n)
n.R8.dS(n)
q=n.jd()
r=n.aY
r===$&&A.c("_optimalLen")
p=A.aN(r+3+7,3)
r=n.bJ
r===$&&A.c("_staticLen")
o=A.aN(r+3+7,3)
if(o<=p)p=o}else{o=m+5
p=o
q=0}if(m+4<=p&&s!==-1)n.hb(s,m,a)
else if(o===p){n.aM(2+(a?1:0),3)
n.fd($.mG(),$.o_())}else{n.aM(4+(a?1:0),3)
m=n.p4.b
m===$&&A.c("maxCode")
s=n.R8.b
s===$&&A.c("maxCode")
n.lL(m+1,s+1,q+1)
s=n.p1
s===$&&A.c("_dynamicLengthTree")
m=n.p2
m===$&&A.c("_dynamicDistTree")
n.fd(s,m)}n.fH()
if(a)n.f2()
n.fr=n.id
n.e5()},
k8(a){var s,r,q,p,o,n=this,m=n.r
m===$&&A.c("_pendingBufferSize")
s=m-5
s=65535>s?s:65535
for(m=a===B.aB;;){r=n.k2
r===$&&A.c("_lookAhead")
if(r<=1){n.e4()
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
hb(a,b,c){var s,r=this
r.aM(c?1:0,3)
r.f2()
r.bW=8
r.bp(b)
r.bp(A.aN(b,8))
s=(~b>>>0)+65536&65535
r.bp(s)
r.bp(A.aN(s,8))
s=r.ax
s===$&&A.c("_window")
r.lg(s,a,b)},
e4(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="_windowSize",f=h.a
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
B.d.ac(r,0,s,r,s)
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
l=h.lj(s,h.id+h.k2,p)
s=h.k2=h.k2+l
if(s>=3){r=h.ax
q=h.id
n=r.length
if(q>>>0!==q||q>=n)return A.a(r,q)
j=r[q]&255
h.cx=j
i=h.dy
i===$&&A.c("_hashShift")
i=B.a.V(j,i);++q
if(!(q<n))return A.a(r,q)
q=r[q]
r=h.dx
r===$&&A.c("_hashMask")
h.cx=((i^q&255)&r)>>>0}}while(s<262&&!(f.c>=f.d))},
k6(a){var s,r,q,p,o,n,m,l,k,j,i,h=this,g="_insertHash",f="_hashShift",e="_window",d="_strStart",c="_hashMask",b="_windowMask"
for(s=a===B.aB,r=$.bu.a,q=0;;){p=h.k2
p===$&&A.c("_lookAhead")
if(p<262){h.e4()
p=h.k2
if(p<262&&s)return 0
if(p===0)break}if(p>=3){p=h.cx
p===$&&A.c(g)
o=h.dy
o===$&&A.c(f)
o=B.a.V(p,o)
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
if(p!==2)h.fx=h.fL(q)}p=h.fx
p===$&&A.c("_matchLength")
o=h.id
if(p>=3){o===$&&A.c(d)
j=h.cT(o-h.k1,p-3)
p=h.k2
o=h.fx
p-=o
h.k2=p
n=$.bu.b
if(n===$.bu)A.a1(A.jS(r))
if(o<=n.b&&p>=3){p=h.fx=o-1
do{o=h.id=h.id+1
n=h.cx
n===$&&A.c(g)
m=h.dy
m===$&&A.c(f)
m=B.a.V(n,m)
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
l=B.a.V(m,l);++p
if(!(p<n))return A.a(o,p)
p=o[p]
o=h.dx
o===$&&A.c(c)
h.cx=((l^p&255)&o)>>>0}}else{p=h.ax
p===$&&A.c(e)
o===$&&A.c(d)
if(!(o>=0&&o<p.length))return A.a(p,o)
j=h.cT(0,p[o]&255)
h.k2=h.k2-1
h.id=h.id+1}if(j)h.c4(!1)}s=a===B.ab
h.c4(s)
return s?3:1},
k7(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="_insertHash",e="_hashShift",d="_window",c="_strStart",b="_hashMask",a="_windowMask",a0="_matchAvailable"
for(s=a1===B.aB,r=$.bu.a,q=0;;){p=g.k2
p===$&&A.c("_lookAhead")
if(p<262){g.e4()
p=g.k2
if(p<262&&s)return 0
if(p===0)break}if(p>=3){p=g.cx
p===$&&A.c(f)
o=g.dy
o===$&&A.c(e)
o=B.a.V(p,o)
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
if(q!==0){n=$.bu.b
if(n===$.bu)A.a1(A.jS(r))
if(p<n.b){p=g.id
p===$&&A.c(c)
o=g.Q
o===$&&A.c("_windowSize")
o=(p-q&65535)<=o-262
p=o}else p=o}else p=o
o=2
if(p){p=g.ok
p===$&&A.c("_strategy")
if(p!==2){p=g.fL(q)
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
i=g.cT(p-1-g.fy,o-3)
o=g.k2
p=g.k3
g.k2=o-(p-1)
p=g.k3=p-2
do{o=g.id=g.id+1
if(o<=j){n=g.cx
n===$&&A.c(f)
m=g.dy
m===$&&A.c(e)
m=B.a.V(n,m)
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
if(g.cT(0,p[o]&255))g.c4(!1)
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
g.cT(0,s[r]&255)
g.go=0}s=a1===B.ab
g.c4(s)
return s?3:1},
fL(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=$.bu.cQ().d,a0=b.id
a0===$&&A.c("_strStart")
s=b.k3
s===$&&A.c("_prevLength")
r=b.Q
r===$&&A.c("_windowSize")
r-=262
q=a0>r?a0-r:0
p=$.bu.cQ().c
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
if(b.k3>=$.bu.cQ().a)a=a>>>2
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
lj(a,b,c){var s,r,q,p,o,n,m=this
if(c!==0){s=m.a
r=s.c
s=s.d
s===$&&A.c("_length")
s=r>=s}else s=!0
if(s)return 0
q=m.a.ad(c)
p=q.gt(q)
if(p===0)return 0
o=q.X()
n=o.length
if(p>n)p=n
B.d.ap(a,b,b+p,o)
m.e+=p
m.d=A.bd(o,m.d)
return p},
e5(){var s,r=this,q=r.x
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
kt(a){switch(a){case 0:return new A.ba(0,0,0,0,0)
case 1:return new A.ba(4,4,8,4,1)
case 2:return new A.ba(4,5,16,8,1)
case 3:return new A.ba(4,6,32,32,1)
case 4:return new A.ba(4,4,16,16,2)
case 5:return new A.ba(8,16,32,32,2)
case 6:return new A.ba(8,16,128,128,2)
case 7:return new A.ba(8,32,128,256,2)
case 8:return new A.ba(32,128,258,1024,2)
case 9:return new A.ba(32,258,258,4096,2)}return null}}
A.ba.prototype={}
A.lP.prototype={
kq(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3="_optimalLen",a4=a2.a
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
e=a5.aY
e===$&&A.c(a3)
a5.aY=e+a*(m+b)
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
if(j!==m){e=a5.aY
e===$&&A.c(a3)
if(!(n>=0&&n<i))return A.a(a4,n)
a5.aY=e+(m-j)*a4[n]
a4.$flags&2&&A.b(a4)
a4[k]=m}--f}}},
dS(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.a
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
f=a1.aY
f===$&&A.c("_optimalLen")
a1.aY=f-1
if(i){f=a1.bJ
f===$&&A.c("_staticLen");++h
if(!(h<r.length))return A.a(r,h)
a1.bJ=f-r[h]}}a.b=j
for(k=B.a.T(h,2);k>=1;--k)a1.eg(a0,k)
g=q
do{k=p[1]
i=a1.to--
if(!(i>=0&&i<573))return A.a(p,i)
i=p[i]
o&2&&A.b(p)
p[1]=i
a1.eg(a0,1)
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
a1.eg(a0,1)
if(a1.to>=2){g=b
continue}else break}while(!0)
s=--a1.x1
o=p[1]
if(!(s>=0&&s<573))return A.a(p,s)
p[s]=o
a.kq(a1)
A.ua(a0,j,a1.rx)}}
A.lV.prototype={}
A.jF.prototype={
mI(){var s,r="Invalid deflate data",q=null
try{q=this.kS()}catch(s){if(t.b0.b(A.aO(s)))throw A.e(A.aQ(r))
else throw s}if(!q&&!this.f)throw A.e(A.aQ(r))
return q},
gc6(){var s=this.a
if(s==null)return s
s.d===$&&A.c("_length")
return s},
kS(){var s,r,q,p=this,o=p.gc6()
if(o!=null){s=o.c
r=o.d
r===$&&A.c("_length")
r=s>=r
s=r}else s=!0
if(s)return!1
q=p.bq(3)
s=(q&1)===0
switch(B.a.j(q,1)){case 0:if(p.l1()===-1)return!1
break
case 1:if(p.fj($.q6(),$.q5())===-1)return!1
break
case 2:if(p.kT()===-1)return!1
break
default:return!1}if(!s)p.f=!0
return s},
bq(a){var s,r,q,p,o=this
if(a===0)return 0
while(s=o.w,s<a){s=o.gc6()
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
s=o.r
r=o.w
o.r=(s|B.a.V(q,r))>>>0
o.w=r+8}r=o.r
p=B.a.P(1,a)
o.r=B.a.a7(r,a)
o.w=s-a
return(r&p-1)>>>0},
ei(a){var s,r,q,p,o,n,m=this,l=a.a
l===$&&A.c("table")
s=a.b
while(m.w<s){r=m.gc6()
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
r=m.r
q=m.w
m.r=(r|B.a.V(p,q))>>>0
m.w=q+8}r=m.r
q=(r&B.a.V(1,s)-1)>>>0
if(!(q<l.length))return A.a(l,q)
o=l[q]
n=o>>>16
if(n===0||n>m.w)return-1
m.r=B.a.a7(r,n)
m.w-=n
return o&65535},
l1(){var s,r,q=this
q.w=q.r=0
s=q.bq(16)
if(s!==(q.bq(16)^65535)>>>0)return-1
if(s>q.gc6().gt(0))return-1
r=q.gc6()
r.toString
q.c.ii(r.eQ(s<8192?s:8192))
return 0},
kT(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.bq(5)
if(f===-1)return-1
f+=257
if(f>286)return-1
s=g.bq(5)
if(s===-1)return-1;++s
if(s>32)return-1
r=g.bq(4)
if(r===-1)return-1
r+=4
if(r>19)return-1
q=new Uint8Array(19)
for(p=0;p<r;++p){o=g.bq(3)
if(o===-1)return-1
n=B.c1[p]
if(!(n<19))return A.a(q,n)
q[n]=o}m=g.h7(q,!0)
if(m==null)return-1
n=f+s
l=new Uint8Array(n)
k=J.C(B.d.gq(l),0,f)
j=J.C(B.d.gq(l),f,s)
if(g.kE(n,m,l)===-1)return-1
i=g.h6(k)
n=i==null
h=n?null:g.h6(j)
if(n||h==null)return-1
return g.fj(i,h)},
h7(a,b){var s,r
t.L.a(a)
try{s=A.mT(a,b)
return s}catch(r){if(A.aO(r) instanceof A.bv)return null
else throw r}},
h6(a){return this.h7(a,!1)},
fj(a,b){var s,r,q,p,o,n,m,l,k,j=this
for(s=j.c;;){r=j.ei(a)
if(r<0||r>285)return-1
if(r===256)break
if(r<256){s.n(r&255)
continue}q=r-257
if(!(q>=0&&q<31))return A.a(B.cf,q)
p=j.bq(B.cf[q])
if(p<0)return-1
if(!(q<29))return A.a(B.c4,q)
o=B.c4[q]
n=j.ei(b)
if(n<0||n>29)return-1
if(!(n>=0&&n<30))return A.a(B.aO,n)
m=j.bq(B.aO[n])
if(m<0)return-1
l=B.kl[n]+m
if(l<1||l>s.gt(s))return-1
s.ie(l,o+p)}while(s=j.w,s>=8){j.w=s-8
s=j.gc6()
o=s.c
if(1>=o)s.c=0
else{k=s.d
k===$&&A.c("_length")
if(1<=o-k)s.c=k
else s.c=o-1}}return 0},
kE(a,b,c){var s,r,q,p,o,n,m,l,k=this
for(s=0,r=0;r<a;){q=k.ei(b)
if(q===-1)return-1
p=0
switch(q){case 16:if(r===0)return-1
o=k.bq(2)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.b(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=s}break
case 17:o=k.bq(3)
if(o===-1)return-1
o+=3
if(r+o>a)return-1
for(n=c.$flags|0;m=o-1,o>0;o=m,r=l){l=r+1
n&2&&A.b(c)
if(!(r>=0&&r<c.length))return A.a(c,r)
c[r]=0}s=p
break
case 18:o=k.bq(7)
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
A.ef.prototype={}
A.iY.prototype={}
A.eh.prototype={
a8(){return"ByteOrder."+this.b}}
A.cL.prototype={
gdG(){return this.e},
dO(a){return this.e=a},
gt(a){var s=this,r=s.d
if(r!=null)return Math.max(0,r-s.e)
return s.b.i3(s.c+s.e)},
geu(){var s,r,q=this,p=q.d
if(p!=null&&q.e>=p)return!0
s=q.b
r=q.c+q.e
s.dj(r,1)
return r>=s.e+s.f},
hF(){if(this.c===0&&this.d==null){var s=this.b
s.d=new Uint8Array(0)
s.e=s.e+s.f
s.f=0
s.w=!0}},
eO(a,b){var s,r
if(b==null)b=this.e
s=this.d
if(s!=null){r=Math.max(0,s-b)
a=a==null?r:Math.min(a,r)}return A.oz(this,b,a)},
F(){var s,r=this
if(r.geu())return 0
s=r.b.md(r.c+r.e);++r.e
return s},
ad(a){var s,r,q=this,p=q.d
if(p!=null)a=Math.max(0,Math.min(a,p-q.e))
s=q.e
r=A.oz(q,s,a)
q.e=s+a
return r},
i0(a,b,c){var s,r,q,p=this
if(c<=0)return 0
s=p.d
if(s!=null)c=Math.max(0,Math.min(c,s-p.e))
r=p.b.ex(p.c+p.e,c)
q=r.length
B.d.ap(a,b,b+q,r)
p.e+=q
return q},
X(){var s,r,q=this,p=q.d
if(p!=null){s=q.e
return q.b.ex(q.c+s,Math.max(0,p-s))}s=q.b
r=q.c+q.e
return s.ex(r,s.i3(r))}}
A.iu.prototype={
gt(a){return this.e+this.f},
dj(a,b){var s,r=this,q=r.e
if(a<q)throw A.e(A.aQ("Position "+a+" of the decoded data has already been read past, only the last "+r.f+" bytes from "+q+" are still held"))
r.r=a
q=r.b
s=a+b
for(;;){if(!(!r.w&&r.e+r.f<s))break
if(!q.mo(r))r.w=!0}},
md(a){var s,r,q=this
q.dj(a,1)
s=q.e
if(a>=s+q.f)return 0
r=q.d
s=a-s
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
ex(a,b){var s,r,q=this
q.dj(a,b)
s=q.e
r=Math.max(0,Math.min(b,s+q.f-a))
if(r===0)return new Uint8Array(0)
s=a-s
return B.d.ce(q.d,s,s+r)},
i3(a){this.dj(a,1125899906842624)
return Math.max(0,this.e+this.f-a)},
el(a){var s,r,q,p,o=this,n=o.f,m=o.d
if(n+a<=m.length)return
s=o.e
r=Math.max(s,Math.min(o.r-o.c,s+n-o.b.gmH()))-s
if(r>0){B.d.ac(m,0,n-r,m,r)
n=o.f-=r
o.e+=r}m=n+a
s=o.d
q=s.length
if(m>q){m=Math.max(q*2,m)
p=new Uint8Array(m)
B.d.ap(p,0,n,s)
o.d=p}},
n(a){var s,r,q=this
if(q.f===q.d.length)q.el(1)
s=q.d
r=q.f++
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
d8(a,b){var s,r,q=this
t.L.a(a)
if(b==null)b=a.length
q.el(b)
s=q.d
r=q.f
B.d.ap(s,r,r+b,a)
q.f+=b},
a2(a){return this.d8(a,null)},
ii(a){if(a instanceof A.cL){this.a2(a.X())
return}A.pI(a,this)},
ie(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
i.el(b)
s=i.f
r=s-a
if(r<0)throw A.e(A.aQ("Back reference before the start of the data"))
q=s+b
if(a>=b){p=i.d
B.d.ac(p,s,q,p,r)}else for(p=i.d,o=p.length,n=p.$flags|0,m=r;s<q;s=l,m=k){l=s+1
k=m+1
if(!(m<o))return A.a(p,m)
j=p[m]
n&2&&A.b(p)
if(!(s>=0&&s<o))return A.a(p,s)
p[s]=j}i.f+=b},
iA(a,b){var s,r=this
if(a<0)a=r.e+r.f+a
if(b==null)b=r.e+r.f
else if(b<0)b=r.e+r.f+b
s=r.e
if(a<s)throw A.e(A.aQ("Position "+a+" of the decoded data is no longer held"))
return B.d.ce(r.d,a-s,b-s)},
aD(a){return this.iA(a,null)}}
A.dA.prototype={
eU(a,b,c,d){var s,r,q,p
if(d==null)d=0
A.d7(d,"offset")
if(d<0)d=0
else{s=a.length
if(d>s)d=s}r=a.length-d
if(c==null)c=r
if(c<0||c>r)c=r
q=t.D.b(a)?a:new Uint8Array(A.p(a))
p=J.C(B.d.gq(q),q.byteOffset+d,c)
this.b=p
this.d=p.length},
gdG(){return this.c},
gt(a){var s=this.b
return s==null?0:s.length-this.c},
geu(){var s=this.c,r=this.d
r===$&&A.c("_length")
return s>=r},
dO(a){this.c=a},
cd(a,b){var s,r=this,q=r.d
q===$&&A.c("_length")
s=r.c
if(b>=q-s)r.c=q
else if(b<=-s)r.c=0
else r.c=s+b},
eO(a,b){var s,r=this,q=r.b
if(q==null)return A.mV(A.j([],t.t),B.U,null,null)
if(b==null)b=r.c
if(a==null){s=r.d
s===$&&A.c("_length")
a=s-b}return A.mV(q,r.a,a,b)},
F(){var s,r=this.b
r.toString
s=this.c++
if(!(s>=0&&s<r.length))return A.a(r,s)
return r[s]},
i0(a,b,c){var s,r,q,p=this.b
if(p==null)return 0
s=p.length
r=this.c
q=s-r
q=c>q?q:c
if(q<=0)return 0
B.d.ac(a,b,b+q,p,r)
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
return J.C(B.d.gq(n),o.b.byteOffset+o.c,s)}}
A.cM.prototype={
p(){var s=this.F(),r=this.F()
if(this.a===B.a4)return(s<<8|r)>>>0
return(r<<8|s)>>>0},
l(){var s=this,r=s.F(),q=s.F(),p=s.F(),o=s.F()
if(s.a===B.a4)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
ad(a){var s=this,r=s.eO(a,s.gdG())
s.dO(s.gdG()+r.gt(r))
return r}}
A.hR.prototype={
n(a){var s,r,q=this
if(q.b===q.c.length)q.kR()
s=q.c
r=q.b++
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=a},
d8(a,b){var s,r,q,p,o=this
t.L.a(a)
if(b==null)b=a.length
while(s=o.b,r=s+b,q=o.c,p=q.length,r>p)o.dq(r-p)
B.d.ap(q,s,r,a)
o.b+=b},
a2(a){return this.d8(a,null)},
ii(a){var s,r,q,p,o,n=this
if(a instanceof A.dA){s=a.gt(0)
while(r=n.b,q=r+s,p=n.c,o=p.length,q>o)n.dq(q-o)
o=a.b
if(o!=null)B.d.ac(p,r,q,o,a.c)
n.b+=s
return}if(a instanceof A.cL){n.a2(a.X())
return}r=n.b+a.gt(a)
q=n.c
if(r>q.length){r=new Uint8Array(r)
B.d.ap(r,0,n.b,q)
n.c=r}A.pI(a,n)},
ie(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
while(s=i.b,r=s+b,q=i.c,p=q.length,r>p)i.dq(r-p)
o=s-a
if(a>=b)B.d.ac(q,s,r,q,o)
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
B.d.ap(s,0,this.b,r)
this.c=s},
kR(){return this.dq(null)},
gt(a){return this.b}}
A.f0.prototype={
sme(a){this.a=t.aO.a(a)}}
A.j_.prototype={}
A.j0.prototype={
D(a){return"Exception: "+this.a}}
A.bE.prototype={
D(a){return"ColorTriplet("+A.y(this.a)+", "+A.y(this.b)+", "+A.y(this.c)+")"}}
A.j8.prototype={
a8(){return"Channel."+this.b}}
A.W.prototype={
E(){var s=this.b
return++this.a<s.gt(s)},
gR(){return this.b.k(0,this.a)},
$iz:1}
A.cp.prototype={
Y(){return new A.cp(new Uint16Array(A.p(this.a)))},
gL(){return B.H},
gt(a){return this.a.length},
gO(){return null},
k(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]
r=$.O
r=r!=null?r:A.Q()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
i(a,b,c){var s,r=this.a,q=r.length
if(b<q){s=A.G(c)
r.$flags&2&&A.b(r)
if(!(b>=0))return A.a(r,b)
r[b]=s}},
gW(){return this.gu()},
gu(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]
r=$.O
r=r!=null?r:A.Q()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gA(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.O
r=r!=null?r:A.Q()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>1){s=s[1]
r=$.O
r=r!=null?r:A.Q()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gB(){var s=this.a,r=s.length
if(r===2){if(0>=r)return A.a(s,0)
s=s[0]
r=$.O
r=r!=null?r:A.Q()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>2){s=s[2]
r=$.O
r=r!=null?r:A.Q()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
gv(){var s=this.a,r=s.length
if(r===2){if(1>=r)return A.a(s,1)
s=s[1]
r=$.O
r=r!=null?r:A.Q()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else if(r>3){s=s[3]
r=$.O
r=r!=null?r:A.Q()
if(!(s<r.length))return A.a(r,s)
s=r[s]}else s=0
return s},
ga_(){return this.gv()/1},
gar(){return this.a.length===2?this.gu():A.a3(this)},
gI(a){return new A.W(this)},
Z(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gM(b)
r=A.t(this,A.m(this).m("f.E"))
s=s===A.o(r)}return s},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
$ix:1}
A.cq.prototype={
Y(){return new A.cq(new Float32Array(A.p(this.a)))},
gL(){return B.I},
gt(a){return this.a.length},
gO(){return null},
k(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
i(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.b(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gW(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gu(){var s=this.a,r=s.length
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
gaf(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s/1},
gag(){return this.gA()/1},
gah(){return this.gB()/1},
ga_(){return this.gv()/1},
gar(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gI(a){return new A.W(this)},
Z(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gM(b)
r=A.t(this,A.m(this).m("f.E"))
s=s===A.o(r)}return s},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
aI(a){return A.aG(this,null,a,null,null)},
$ix:1}
A.cr.prototype={
Y(){return new A.cr(new Float64Array(A.p(this.a)))},
gL(){return B.Q},
gt(a){return this.a.length},
gO(){return null},
k(a,b){var s=this.a,r=s.length
if(b<r){if(!(b>=0))return A.a(s,b)
s=s[b]}else s=0
return s},
i(a,b,c){var s=this.a,r=s.length
if(b<r){s.$flags&2&&A.b(s)
if(!(b>=0))return A.a(s,b)
s[b]=c}},
gW(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gu(){var s=this.a,r=s.length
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
ga_(){return this.gv()/1},
gar(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gI(a){return new A.W(this)},
Z(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gM(b)
r=A.t(this,A.m(this).m("f.E"))
s=s===A.o(r)}return s},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
$ix:1}
A.cs.prototype={
Y(){return new A.cs(new Int16Array(A.p(this.a)))},
gL(){return B.W},
gt(a){return this.a.length},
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
gW(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gu(){var s=this.a,r=s.length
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
ga_(){return this.gv()/32767},
gar(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gI(a){return new A.W(this)},
Z(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gM(b)
r=A.t(this,A.m(this).m("f.E"))
s=s===A.o(r)}return s},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
$ix:1}
A.ct.prototype={
Y(){return new A.ct(new Int32Array(A.p(this.a)))},
gL(){return B.X},
gt(a){return this.a.length},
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
gW(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gu(){var s=this.a,r=s.length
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
ga_(){return this.gv()/2147483647},
gar(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gI(a){return new A.W(this)},
Z(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gM(b)
r=A.t(this,A.m(this).m("f.E"))
s=s===A.o(r)}return s},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
$ix:1}
A.cu.prototype={
Y(){return new A.cu(new Int8Array(A.p(this.a)))},
gL(){return B.V},
gt(a){return this.a.length},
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
gW(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gu(){var s=this.a,r=s.length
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
ga_(){return this.gv()/127},
gar(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gI(a){return new A.W(this)},
Z(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gM(b)
r=A.t(this,A.m(this).m("f.E"))
s=s===A.o(r)}return s},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
$ix:1}
A.cw.prototype={
Y(){var s=this.b
s===$&&A.c("data")
return new A.cw(this.a,s)},
gL(){return B.A},
gO(){return null},
c2(a){var s
if(a<this.a){s=this.b
s===$&&A.c("data")
s=B.a.a1(s,7-a)&1}else s=0
return s},
bO(a,b){var s
if(a>=this.a)return
a=7-a
s=this.b
s===$&&A.c("data")
this.b=b!==0?(s|B.a.V(1,a))>>>0:(s&~(B.a.V(1,a)&255))>>>0},
k(a,b){return this.c2(b)},
i(a,b,c){return this.bO(b,c)},
gW(){return this.c2(0)},
gu(){return this.c2(0)},
gA(){return this.c2(this.a===2?0:1)},
gB(){return this.c2(this.a===2?0:2)},
gv(){return this.c2(this.a===2?1:3)},
ga_(){return this.c2(this.a===2?1:3)/1},
gar(){return this.a===2?this.c2(0):A.a3(this)},
aq(a,b,c,d){var s,r=this
r.bO(0,a)
s=r.a
if(s===2)r.bO(1,d)
else if(s>2){r.bO(1,b)
r.bO(2,c)
r.bO(3,d)}},
gI(a){return new A.W(this)},
Z(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a){s=b.gM(b)
r=A.t(this,A.m(this).m("f.E"))
s=s===A.o(r)}return s},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
$ix:1,
gt(a){return this.a}}
A.cx.prototype={
Y(){return new A.cx(new Uint16Array(A.p(this.a)))},
gL(){return B.n},
gt(a){return this.a.length},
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
gW(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gu(){var s=this.a,r=s.length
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
ga_(){return this.gv()/65535},
gar(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gI(a){return new A.W(this)},
Z(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gM(b)
r=A.t(this,A.m(this).m("f.E"))
s=s===A.o(r)}return s},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
$ix:1}
A.cy.prototype={
Y(){var s=this.b
s===$&&A.c("data")
return new A.cy(this.a,s)},
gL(){return B.w},
gO(){return null},
c3(a){var s
if(a<this.a){s=this.b
s===$&&A.c("data")
s=B.a.a1(s,6-(a<<1>>>0))&3}else s=0
return s},
bP(a,b){var s,r,q
if(a>=this.a)return
if(!(a>=0&&a<4))return A.a(B.bu,a)
s=B.bu[a]
r=B.b.h(b)
q=this.b
q===$&&A.c("data")
this.b=(q&s|B.a.V(r&3,6-(a<<1>>>0)))>>>0},
k(a,b){return this.c3(b)},
i(a,b,c){return this.bP(b,c)},
gW(){return this.c3(0)},
gu(){return this.c3(0)},
gA(){return this.c3(this.a===2?0:1)},
gB(){return this.c3(this.a===2?0:2)},
gv(){return this.c3(this.a===2?1:3)},
ga_(){return this.c3(this.a===2?1:3)/3},
gar(){return this.a===2?this.c3(0):A.a3(this)},
aq(a,b,c,d){var s,r=this
r.bP(0,a)
s=r.a
if(s===2)r.bP(1,d)
else if(s>2){r.bP(1,b)
r.bP(2,c)
r.bP(3,d)}},
gI(a){return new A.W(this)},
Z(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a){s=b.gM(b)
r=A.t(this,A.m(this).m("f.E"))
s=s===A.o(r)}return s},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
$ix:1,
gt(a){return this.a}}
A.cz.prototype={
Y(){return new A.cz(new Uint32Array(A.p(this.a)))},
gL(){return B.R},
gt(a){return this.a.length},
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
gW(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gu(){var s=this.a,r=s.length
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
ga_(){return this.gv()/4294967295},
gar(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gI(a){return new A.W(this)},
Z(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gM(b)
r=A.t(this,A.m(this).m("f.E"))
s=s===A.o(r)}return s},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
$ix:1}
A.cA.prototype={
Y(){return new A.cA(this.a,new Uint8Array(A.p(this.b)))},
gL(){return B.B},
gO(){return null},
c5(a){var s,r
if(a<0||a>=this.a)s=0
else{s=this.b
r=s.length
if(a<2){if(0>=r)return A.a(s,0)
s=B.a.a1(s[0],4-(a<<2>>>0))&15}else{if(1>=r)return A.a(s,1)
s=B.a.a1(s[1],4-((a&1)<<2))&15}}return s},
bQ(a,b){var s,r,q,p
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
i(a,b,c){return this.bQ(b,c)},
gW(){return this.c5(0)},
gu(){return this.c5(0)},
gA(){return this.c5(this.a===2?0:1)},
gB(){return this.c5(this.a===2?0:2)},
gv(){return this.c5(this.a===2?1:3)},
ga_(){return this.c5(this.a===2?1:3)/15},
gar(){return this.a===2?this.c5(0):A.a3(this)},
aq(a,b,c,d){var s,r=this
r.bQ(0,a)
s=r.a
if(s===2)r.bQ(1,d)
else if(s>2){r.bQ(1,b)
r.bQ(2,c)
r.bQ(3,d)}},
gI(a){return new A.W(this)},
Z(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a){s=b.gM(b)
r=A.t(this,A.m(this).m("f.E"))
s=s===A.o(r)}return s},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
$ix:1,
gt(a){return this.a}}
A.bg.prototype={
iD(a,b,c){var s,r=this.a
r.$flags&2&&A.b(r)
s=r.length
if(0>=s)return A.a(r,0)
r[0]=a
if(1>=s)return A.a(r,1)
r[1]=b
if(2>=s)return A.a(r,2)
r[2]=c},
iE(a,b,c,d){var s,r=this.a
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
Y(){return new A.bg(new Uint8Array(A.p(this.a)))},
gL(){return B.e},
gt(a){return this.a.length},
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
gW(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
gu(){var s=this.a,r=s.length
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
gaf(){var s=this.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s/255},
gag(){return this.gA()/255},
gah(){return this.gB()/255},
ga_(){return this.gv()/255},
gar(){var s=this.a,r=s.length
if(r===2)if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
else s=A.a3(this)
return s},
gI(a){return new A.W(this)},
Z(a,b){var s,r
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===this.a.length){s=b.gM(b)
r=A.t(this,A.m(this).m("f.E"))
s=s===A.o(r)}return s},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
aI(a){return A.aG(this,null,a,null,null)},
$ix:1}
A.ei.prototype={}
A.cv.prototype={}
A.ej.prototype={
Y(){return new A.ej(this.a)},
gL(){return B.e},
gt(a){return 4},
gO(){return null},
k(a,b){var s
if(b>=0&&b<4){s=b<<3>>>0
s=B.a.a7((this.a&B.a.P(255,s))>>>0,s)}else s=0
return s},
i(a,b,c){},
gW(){return this.k(0,0)},
gu(){return this.k(0,0)},
gA(){return this.k(0,1)},
gB(){return this.k(0,2)},
gv(){return this.k(0,3)},
ga_(){return this.gv()/255},
gar(){return A.a3(this)},
gI(a){return new A.W(this)},
Z(a,b){var s,r,q=this
if(b==null)return!1
s=!1
if(t.G.b(b))if(b.gt(b)===q.gt(q)){s=b.gM(b)
r=A.t(q,A.m(q).m("f.E"))
s=s===A.o(r)}return s},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
$ix:1}
A.h6.prototype={
gv(){return 255},
ga_(){return 1},
gt(a){return 3}}
A.av.prototype={
a8(){return"Format."+this.b}}
A.es.prototype={
a8(){return"FormatType."+this.b}}
A.h_.prototype={
a8(){return"BlendMode."+this.b}}
A.bF.prototype={
d9(a){var s=$.mI()
if(!s.ab(a))return"<unknown>"
return s.k(0,a).a},
D(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(s=e.a,r=new A.Y(s,s.r,s.e,A.m(s).m("Y<1>")),q=t.p,p=t.r,o=t.N,n=t.P,m="";r.E();){l=r.d
m+=l+"\n"
k=s.k(0,l)
for(l=k.a,l=new A.Y(l,l.r,l.e,A.m(l).m("Y<1>"));l.E();){j=l.d
i=k.k(0,j)
m=i==null?m+("\t"+e.d9(j)+"\n"):m+("\t"+e.d9(j)+": "+i.D(0)+"\n")}for(l=k.b.a,j=new A.Y(l,l.r,l.e,A.m(l).m("Y<1>"));j.E();){h=j.d
m+=h+"\n"
if(!l.ab(h))l.i(0,h,new A.aT(A.I(q,p),new A.b1(A.I(o,n))))
g=l.k(0,h)
for(h=g.a,h=new A.Y(h,h.r,h.e,A.m(h).m("Y<1>"));h.E();){f=h.d
i=g.k(0,f)
m=i==null?m+("\t"+e.d9(f)+"\n"):m+("\t"+e.d9(f)+": "+i.D(0)+"\n")}}}return m.charCodeAt(0)==0?m:m},
b_(a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6="exif",a7="interop",a8=a9.b
a9.b=!0
a9.a4(19789)
a9.a4(42)
a9.K(8)
s=a5.a
if(s.k(0,"ifd0")==null)s.i(0,"ifd0",new A.aT(A.I(t.p,t.r),new A.b1(A.I(t.N,t.P))))
r=s.k(0,"ifd1")
q=a5.b
p=q!=null&&q.length!==0&&r!=null
if(p){r.i(0,513,A.jB(0))
r.i(0,514,A.jB(q.length))}else if(r!=null){o=r.a
o.cF(0,513)
o.cF(0,514)}n=A.j(["ifd0"],t.s)
for(o=new A.Y(s,s.r,s.e,A.m(s).m("Y<1>"));o.E();){m=o.d
if(m!=="ifd0")B.c.C(n,m)}o=t.N
m=t.p
l=A.I(o,m)
for(k=n.length,j=t.r,i=t.P,h=8,g=0;g<n.length;n.length===k||(0,A.L)(n),++g){f=n[g]
e=s.k(0,f)
e.toString
l.i(0,f,h)
d=e.b.a
if(d.ab(a6)){c=new Uint32Array(1)
c[0]=0
e.i(0,34665,new A.b2(c))}else e.a.cF(0,34665)
if(d.ab(a7)){c=new Uint32Array(1)
c[0]=0
e.i(0,40965,new A.b2(c))}else e.a.cF(0,40965)
if(d.ab("gps")){c=new Uint32Array(1)
c[0]=0
e.i(0,34853,new A.b2(c))}else e.a.cF(0,34853)
e=e.a
h+=2+12*e.a+4
for(e=new A.aq(e,e.r,e.e,A.m(e).m("aq<2>"));e.E();){c=e.d
b=c.gaC().a
if(!(b<14))return A.a(B.r,b)
a=B.r[b]*c.gt(c)
if(a>4)h+=a}for(e=new A.Y(d,d.r,d.e,A.m(d).m("Y<1>"));e.E();){c=e.d
if(!d.ab(c))d.i(0,c,new A.aT(A.I(m,j),new A.b1(A.I(o,i))))
b=d.k(0,c)
b.toString
l.i(0,c,h)
b=b.a
a0=2+12*b.a
for(c=new A.aq(b,b.r,b.e,A.m(b).m("aq<2>"));c.E();){b=c.d
a1=b.gaC().a
if(!(a1<14))return A.a(B.r,a1)
a=B.r[a1]*b.gt(b)
if(a>4)a0+=a}h+=a0}}if(p)r.k(0,513).by(h)
a2=n.length
for(k=a2-1,a3=0;a3<a2;++a3){if(!(a3<n.length))return A.a(n,a3)
f=n[a3]
a4=s.k(0,f)
e=a4.b.a
if(e.ab(a6)){d=a4.k(0,34665)
d.toString
c=l.k(0,a6)
c.toString
d.by(c)}if(e.ab(a7)){d=a4.k(0,40965)
d.toString
c=l.k(0,a7)
c.toString
d.by(c)}if(e.ab("gps")){d=a4.k(0,34853)
d.toString
c=l.k(0,"gps")
c.toString
d.by(c)}d=l.k(0,f)
d.toString
a5.hi(a9,a4,d+2+12*a4.a.a+4)
if(a3===k)a9.K(0)
else{d=a3+1
if(!(d<n.length))return A.a(n,d)
d=l.k(0,n[d])
d.toString
a9.K(d)}a5.hj(a9,a4)
for(d=new A.Y(e,e.r,e.e,A.m(e).m("Y<1>"));d.E();){c=d.d
if(!e.ab(c))e.i(0,c,new A.aT(A.I(m,j),new A.b1(A.I(o,i))))
b=e.k(0,c)
b.toString
c=l.k(0,c)
c.toString
a5.hi(a9,b,c+2+12*b.a.a)
a5.hj(a9,b)}}if(p)a9.a2(q)
a9.b=a8},
hi(a,b,c){var s,r,q,p,o,n,m=b.a
a.a4(m.a)
for(m=new A.Y(m,m.r,m.e,A.m(m).m("Y<1>"));m.E();){s=m.d
r=b.k(0,s)
r.toString
q=s===273
p=q&&r.gaC()===B.J?B.p:r.gaC()
o=q&&r.gaC()===B.J?1:r.gt(r)
a.a4(s)
a.a4(p.a)
a.K(o)
s=r.gaC().a
if(!(s<14))return A.a(B.r,s)
n=B.r[s]*r.gt(r)
if(n<=4){r.b_(a)
while(n<4){a.n(0);++n}}else{a.K(c)
c+=n}}return c},
hj(a,b){var s,r,q
for(s=b.a,s=new A.aq(s,s.r,s.e,A.m(s).m("aq<2>"));s.E();){r=s.d
q=r.gaC().a
if(!(q<14))return A.a(B.r,q)
if(B.r[q]*r.gt(r)>4)r.b_(a)}},
bC(c6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=this,c4="Length must be a non-negative integer: ",c5=c6.e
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
a3=A.n_(a2)
a4=c3.a
a5=t.n0
a6=c6.c
a7=t.r
a8=t.N
a9=t.P
for(;;){b0=r
if(typeof b0!=="number")return b0.ip()
if(b0>0){b0=q
if(typeof b0!=="number")return b0.dL()
b0=b0<64&&a3.C(0,r)}else b0=!1
if(!b0)break
try{b0=s
b1=r
if(typeof b0!=="number")return b0.ak()
if(typeof b1!=="number")return A.iQ(b1)
b1=b0+b1
c6.d=b1
if(a6-b1<2)break
p=new A.aT(A.I(a2,a7),new A.b1(A.I(a8,a9)))
o=c6.p()
b0=o
if(typeof b0!=="number")return b0.eE()
if(b0*12>a6-c6.d)break
n=o
b0=n
if(b0<0)A.a1(A.aR(c4+A.y(b0),null))
m=A.j(new Array(b0),a5)
l=0
for(;;){b0=l
b1=n
if(typeof b0!=="number")return b0.dL()
if(typeof b1!=="number")return A.iQ(b1)
if(!(b0<b1))break
J.a_(m,l,c3.fS(c6,s))
b0=l
if(typeof b0!=="number")return b0.ak()
l=b0+1}k=m
for(b0=k,b1=b0.length,b2=0;b2<b0.length;b0.length===b1||(0,A.L)(b0),++b2){j=b0[b2]
if(j.b!=null){b3=j.a
b4=j.b
b4.toString
J.a_(p,b3,b4)}}a4.i(0,"ifd"+A.y(q),p)
b0=q
if(typeof b0!=="number")return b0.ak()
q=b0+1
r=c6.l()}catch(b5){break}}for(b0=new A.aq(a4,a4.r,a4.e,A.m(a4).m("aq<2>"));b0.E();){i=b0.d
for(b1=B.ch.gcb(),b1=b1.gI(b1);b1.E();){h=b1.gR()
b3=A.n(h)
if(i.a.ab(b3))try{g=J.d(i,h).h(0)
b3=s
b4=g
if(typeof b3!=="number")return b3.ak()
if(typeof b4!=="number")return A.iQ(b4)
c6.d=b3+b4
f=new A.aT(A.I(a2,a7),new A.b1(A.I(a8,a9)))
e=c6.p()
d=e
b4=d
if(b4<0)A.a1(A.aR(c4+A.y(b4),null))
c=A.j(new Array(b4),a5)
b=0
for(;;){b3=b
b4=d
if(typeof b3!=="number")return b3.dL()
if(typeof b4!=="number")return A.iQ(b4)
if(!(b3<b4))break
J.a_(c,b,c3.fS(c6,s))
b3=b
if(typeof b3!=="number")return b3.ak()
b=b3+1}a=c
for(b3=a,b4=b3.length,b2=0;b2<b3.length;b3.length===b4||(0,A.L)(b3),++b2){a0=b3[b2]
if(a0.b!=null){b6=a0.a
b7=a0.b
b7.toString
J.a_(f,b6,b7)}}b3=i.b
b4=B.ch.k(0,h)
b4.toString
b3.a.i(0,b4,a9.a(f))}catch(b5){continue}}}c3.b=null
b8=a4.k(0,"ifd1")
if(b8!=null){a2=b8.a
a2=a2.ab(513)&&a2.ab(514)}else a2=!1
if(a2){b9=b8.k(0,513).h(0)
c0=b8.k(0,514).h(0)
a2=s
if(typeof a2!=="number")return a2.ak()
c1=a2+b9
if(c0>0){a2=s
if(typeof a2!=="number")return A.iQ(a2)
a2=c1>=a2&&c1+c0<=a6}else a2=!1
if(a2){c2=c6.d
c6.d=c1
c3.b=c6.ad(c0).X()
c6.d=c2}}c6.e=c5
return!1},
fS(a,b){var s,r,q,p,o,n,m,l=a.p(),k=a.p(),j=a.l(),i=new A.iw(l,null)
if(k>=14)return i
s=B.bO[k]
r=j*B.r[k]
if(this.c+r>16777216)return i
q=a.d
if((r>4?a.d=a.l()+b:q)+r>a.c)return i
p=a.ad(r)
this.c+=r
switch(s.a){case 0:break
case 6:i.b=new A.bx(new Int8Array(A.p(J.mJ(B.d.gq(p.X()),0,j))))
break
case 1:i.b=new A.bj(new Uint8Array(A.p(p.ad(j).X())))
break
case 7:i.b=new A.c7(new Uint8Array(A.p(p.ad(j).X())))
break
case 2:i.b=new A.cI(j===0?"":p.av(j-1))
break
case 3:i.b=A.ov(p,j)
break
case 4:i.b=A.oq(p,j)
break
case 5:i.b=A.or(p,j)
break
case 10:i.b=A.ot(p,j)
break
case 8:i.b=A.ou(p,j)
break
case 9:i.b=A.os(p,j)
break
case 11:i.b=A.ow(p,j)
break
case 12:i.b=A.op(p,j)
break
case 13:if(j===1){o=new A.cJ(0)
n=p.l()
m=$.U()
m.$flags&2&&A.b(m)
m[0]=n
n=$.ab()
if(0>=n.length)return A.a(n,0)
o.a=n[0]
i.b=o}break}a.d=q+4
return i}}
A.iw.prototype={}
A.ha.prototype={}
A.b1.prototype={
iK(a){a.a.bK(0,new A.jy(this))},
gd3(a){var s,r=this.a
if(r.a===0)return!0
for(r=new A.aq(r,r.r,r.e,A.m(r).m("aq<2>"));r.E();){s=r.d
if(!(s.a.a===0&&s.b.gd3(0)))return!1}return!0},
k(a,b){var s=this.a
if(!s.ab(b))s.i(0,b,new A.aT(A.I(t.p,t.r),new A.b1(A.I(t.N,t.P))))
s=s.k(0,b)
s.toString
return s}}
A.jy.prototype={
$2(a,b){var s
A.bD(a)
s=A.oo(t.P.a(b))
this.a.a.i(0,a,s)
return s},
$S:16}
A.aT.prototype={
hJ(a){a.a.bK(0,new A.jz(this))
a.b.a.bK(0,new A.jA(this))},
k(a,b){var s=this.a.k(0,b)
return s},
i(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(typeof b=="string")b=B.le.k(0,b)
if(!A.iM(b))return
if(c instanceof A.a7)k.a.i(0,b,c)
else{s=$.mI().k(0,b)
if(s!=null)switch(s.b.a){case 1:if(t.L.b(c))k.a.i(0,b,new A.bj(new Uint8Array(A.p(new Uint8Array(A.p(c))))))
else if(typeof c=="number"){r=B.a.h(c)
q=new Uint8Array(1)
q[0]=r
k.a.i(0,b,new A.bj(q))}break
case 2:break
case 3:if(t.L.b(c))k.a.i(0,b,new A.bL(new Uint16Array(A.p(new Uint16Array(A.p(c))))))
else if(typeof c=="number")k.a.i(0,b,A.rd(B.a.h(c)))
break
case 4:if(t.L.b(c))k.a.i(0,b,new A.b2(new Uint32Array(A.p(new Uint32Array(A.p(c))))))
else if(typeof c=="number")k.a.i(0,b,A.jB(B.a.h(c)))
break
case 5:if(t.ee.b(c))k.a.i(0,b,new A.bw(A.dI(c,!0,t.i)))
else if(t.L.b(c)&&c.length===2){r=c.length
if(0>=r)return A.a(c,0)
q=c[0]
if(1>=r)return A.a(c,1)
k.a.i(0,b,new A.bw(A.j([new A.b6(q,c[1])],t.lf)))}else if(t.f.b(c)){p=c.length
r=t.i
o=J.bM(p,r)
for(n=0;n<p;++n){q=c[n]
m=q.length
if(0>=m)return A.a(q,0)
l=q[0]
if(1>=m)return A.a(q,1)
o[n]=new A.b6(l,q[1])}k.a.i(0,b,new A.bw(A.dI(o,!0,r)))}break
case 6:if(t.L.b(c))k.a.i(0,b,new A.bx(new Int8Array(A.p(new Int8Array(A.p(c))))))
else if(typeof c=="number"){r=B.a.h(c)
q=new Int8Array(1)
q[0]=r
k.a.i(0,b,new A.bx(q))}break
case 7:if(t.L.b(c))k.a.i(0,b,new A.c7(new Uint8Array(A.p(new Uint8Array(A.p(c))))))
break
case 8:if(t.L.b(c))k.a.i(0,b,new A.bK(new Int16Array(A.p(new Int16Array(A.p(c))))))
else if(typeof c=="number"){r=B.a.h(c)
q=new Int16Array(1)
q[0]=r
k.a.i(0,b,new A.bK(q))}break
case 9:if(t.L.b(c))k.a.i(0,b,new A.bJ(new Int32Array(A.p(new Int32Array(A.p(c))))))
else if(typeof c=="number"){r=B.a.h(c)
q=new Int32Array(1)
q[0]=r
k.a.i(0,b,new A.bJ(q))}break
case 10:if(t.ee.b(c))k.a.i(0,b,new A.by(A.dI(c,!0,t.i)))
else if(t.L.b(c)&&c.length===2){r=c.length
if(0>=r)return A.a(c,0)
q=c[0]
if(1>=r)return A.a(c,1)
k.a.i(0,b,new A.by(A.j([new A.b6(q,c[1])],t.lf)))}else if(t.f.b(c)){p=c.length
r=t.i
o=J.bM(p,r)
for(n=0;n<p;++n){q=c[n]
m=q.length
if(0>=m)return A.a(q,0)
l=q[0]
if(1>=m)return A.a(q,1)
o[n]=new A.b6(l,q[1])}k.a.i(0,b,new A.by(A.dI(o,!0,r)))}break
case 11:if(t.bd.b(c))k.a.i(0,b,new A.c6(new Float32Array(A.p(new Float32Array(A.p(c))))))
else if(typeof c=="number"){r=new Float32Array(1)
r[0]=c
k.a.i(0,b,new A.c6(r))}break
case 12:if(t.bd.b(c))k.a.i(0,b,new A.c5(new Float64Array(A.p(new Float64Array(A.p(c))))))
else if(typeof c=="number"){r=new Float64Array(1)
r[0]=c
k.a.i(0,b,new A.c5(r))}break
case 13:if(typeof c=="number")k.a.i(0,b,new A.cJ(B.a.h(c)))
break
case 0:break}}},
gbY(){var s=this.a.k(0,274)
return s==null?null:s.h(0)},
sbY(a){this.a.cF(0,274)}}
A.jz.prototype={
$2(a,b){var s
A.n(a)
s=t.r.a(b).Y()
this.a.a.i(0,a,s)
return s},
$S:36}
A.jA.prototype={
$2(a,b){var s
A.bD(a)
s=A.oo(t.P.a(b))
this.a.b.a.i(0,a,s)
return s},
$S:16}
A.am.prototype={
a8(){return"IfdValueType."+this.b}}
A.a7.prototype={
aj(a,b){A.n(b)
return 0},
h(a){return this.aj(0,0)},
bv(){return new Uint8Array(0)},
D(a){return""},
Z(a,b){var s=this
if(b==null)return!1
return b instanceof A.a7&&s.gaC()===b.gaC()&&s.gt(s)===b.gt(b)&&s.gM(s)===b.gM(b)},
gM(a){return 0},
by(a){}}
A.bj.prototype={
Y(){return new A.bj(new Uint8Array(A.p(this.a)))},
gaC(){return B.bd},
gt(a){return this.a.length},
Z(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bj){s=this.a
r=b.a
s=s.length===r.length&&A.o(s)===A.o(r)}else s=!1
return s},
gM(a){return A.o(this.a)},
aj(a,b){var s
A.n(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.aj(0,0)},
by(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bv(){return this.a},
b_(a){a.a2(this.a)},
D(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.cI.prototype={
Y(){return new A.cI(this.a)},
gaC(){return B.l},
gt(a){return this.a.length+1},
Z(a,b){var s,r
if(b==null)return!1
if(b instanceof A.cI){s=this.a
r=b.a
s=s.length+1===r.length+1&&B.m.gM(s)===B.m.gM(r)}else s=!1
return s},
gM(a){return B.m.gM(this.a)},
bv(){return new Uint8Array(A.p(new A.ai(this.a)))},
b_(a){a.a2(new A.ai(this.a))
a.n(0)},
D(a){return this.a}}
A.bL.prototype={
iP(a,b){var s,r,q,p
for(s=this.a,r=s.$flags|0,q=0;q<b;++q){p=a.p()
r&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
Y(){return new A.bL(new Uint16Array(A.p(this.a)))},
gaC(){return B.k},
gt(a){return this.a.length},
Z(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bL){s=this.a
r=b.a
s=s.length===r.length&&A.o(s)===A.o(r)}else s=!1
return s},
gM(a){return A.o(this.a)},
aj(a,b){var s
A.n(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.aj(0,0)},
by(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bv(){return J.M(B.F.gq(this.a))},
b_(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.a4(r[s])},
D(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.b2.prototype={
iM(a,b){var s,r,q,p
for(s=this.a,r=s.$flags|0,q=0;q<b;++q){p=a.l()
r&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
Y(){return new A.b2(new Uint32Array(A.p(this.a)))},
gaC(){return B.p},
gt(a){return this.a.length},
Z(a,b){var s,r
if(b==null)return!1
if(b instanceof A.b2){s=this.a
r=b.a
s=s.length===r.length&&A.o(s)===A.o(r)}else s=!1
return s},
gM(a){return A.o(this.a)},
aj(a,b){var s
A.n(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.aj(0,0)},
by(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bv(){return J.M(B.o.gq(this.a))},
b_(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.K(r[s])},
D(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.bw.prototype={
Y(){return new A.bw(A.dI(this.a,!0,t.i))},
gaC(){return B.v},
gt(a){return this.a.length},
aj(a,b){var s
A.n(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b].h(0)},
h(a){return this.aj(0,0)},
Z(a,b){var s,r,q
if(b==null)return!1
if(b instanceof A.bw){s=this.a
r=s.length
q=b.a
s=r===q.length&&A.o(s)===A.o(q)}else s=!1
return s},
gM(a){return A.o(this.a)},
b_(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.L)(s),++q){p=s[q]
a.K(p.a)
a.K(p.b)}},
D(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=s[0].D(0)}else s=A.y(s)
return s}}
A.bx.prototype={
Y(){return new A.bx(new Int8Array(A.p(this.a)))},
gaC(){return B.bi},
gt(a){return this.a.length},
Z(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bx){s=this.a
r=b.a
s=s.length===r.length&&A.o(s)===A.o(r)}else s=!1
return s},
gM(a){return A.o(this.a)},
aj(a,b){var s
A.n(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.aj(0,0)},
by(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bv(){return J.M(B.ax.gq(this.a))},
b_(a){a.a2(J.C(B.ax.gq(this.a),0,null))},
D(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.bK.prototype={
iO(a,b){var s,r,q,p,o
for(s=this.a,r=s.$flags|0,q=0;q<b;++q){p=a.p()
o=$.ay()
o.$flags&2&&A.b(o)
o[0]=p
p=$.aH()
if(0>=p.length)return A.a(p,0)
p=p[0]
r&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
Y(){return new A.bK(new Int16Array(A.p(this.a)))},
gaC(){return B.bj},
gt(a){return this.a.length},
Z(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bK){s=this.a
r=b.a
s=s.length===r.length&&A.o(s)===A.o(r)}else s=!1
return s},
gM(a){return A.o(this.a)},
aj(a,b){var s
A.n(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.aj(0,0)},
by(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bv(){return J.M(B.a8.gq(this.a))},
b_(a){var s,r,q,p=new Int16Array(1),o=J.o5(B.a8.gq(p),0,null),n=this.a,m=n.length
for(s=o.length,r=0;r<m;++r){q=n[r]
if(0>=1)return A.a(p,0)
p[0]=q
if(0>=s)return A.a(o,0)
a.a4(o[0])}},
D(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.bJ.prototype={
iN(a,b){var s,r,q,p,o
for(s=this.a,r=s.$flags|0,q=0;q<b;++q){p=a.l()
o=$.U()
o.$flags&2&&A.b(o)
o[0]=p
p=$.ab()
if(0>=p.length)return A.a(p,0)
p=p[0]
r&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
Y(){return new A.bJ(new Int32Array(A.p(this.a)))},
gaC(){return B.bk},
gt(a){return this.a.length},
Z(a,b){var s,r
if(b==null)return!1
if(b instanceof A.bJ){s=this.a
r=b.a
s=s.length===r.length&&A.o(s)===A.o(r)}else s=!1
return s},
gM(a){return A.o(this.a)},
aj(a,b){var s
A.n(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b]},
h(a){return this.aj(0,0)},
by(a){var s=this.a
s.$flags&2&&A.b(s)
if(0>=s.length)return A.a(s,0)
s[0]=a},
bv(){return J.M(B.u.gq(this.a))},
b_(a){var s,r,q,p=this.a,o=p.length
for(s=0;s<o;++s){r=p[s]
q=$.iW()
q.$flags&2&&A.b(q)
q[0]=r
r=$.mH()
if(0>=r.length)return A.a(r,0)
a.K(r[0])}},
D(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=""+s[0]}else s=A.y(s)
return s}}
A.by.prototype={
Y(){return new A.by(A.dI(this.a,!0,t.i))},
gaC(){return B.be},
gt(a){return this.a.length},
Z(a,b){var s,r,q
if(b==null)return!1
if(b instanceof A.by){s=this.a
r=s.length
q=b.a
s=r===q.length&&A.o(s)===A.o(q)}else s=!1
return s},
gM(a){return A.o(this.a)},
aj(a,b){var s
A.n(b)
s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s[b].h(0)},
h(a){return this.aj(0,0)},
b_(a){var s,r,q,p,o,n
for(s=this.a,r=s.length,q=0;q<s.length;s.length===r||(0,A.L)(s),++q){p=s[q]
o=$.iW()
o.$flags&2&&A.b(o)
o[0]=p.a
n=$.mH()
if(0>=n.length)return A.a(n,0)
a.K(n[0])
o[0]=p.b
a.K(n[0])}},
D(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=s[0].D(0)}else s=A.y(s)
return s}}
A.c6.prototype={
iQ(a,b){var s,r,q,p,o
for(s=this.a,r=s.$flags|0,q=0;q<b;++q){p=a.l()
o=$.U()
o.$flags&2&&A.b(o)
o[0]=p
p=$.cn()
if(0>=p.length)return A.a(p,0)
p=p[0]
r&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
Y(){return new A.c6(new Float32Array(A.p(this.a)))},
gaC(){return B.bf},
gt(a){return this.a.length},
Z(a,b){var s,r
if(b==null)return!1
if(b instanceof A.c6){s=this.a
r=b.a
s=s.length===r.length&&A.o(s)===A.o(r)}else s=!1
return s},
gM(a){return A.o(this.a)},
bv(){return J.M(B.a2.gq(this.a))},
b_(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.ng(r[s])},
D(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=A.y(s[0])}else s=A.y(s)
return s}}
A.c5.prototype={
iL(a,b){var s,r
for(s=this.a,r=0;r<b;++r)B.q.i(s,r,a.dH())},
Y(){return new A.c5(new Float64Array(A.p(this.a)))},
gaC(){return B.bg},
gt(a){return this.a.length},
Z(a,b){var s,r
if(b==null)return!1
if(b instanceof A.c5){s=this.a
r=b.a
s=s.length===r.length&&A.o(s)===A.o(r)}else s=!1
return s},
gM(a){return A.o(this.a)},
bv(){return J.M(B.q.gq(this.a))},
b_(a){var s,r=this.a,q=r.length
for(s=0;s<q;++s)a.nh(r[s])},
D(a){var s=this.a,r=s.length
if(r===1){if(0>=r)return A.a(s,0)
s=A.y(s[0])}else s=A.y(s)
return s}}
A.c7.prototype={
Y(){return new A.c7(new Uint8Array(A.p(this.a)))},
gaC(){return B.J},
gt(a){return this.a.length},
bv(){return this.a},
Z(a,b){var s,r
if(b==null)return!1
if(b instanceof A.c7){s=this.a
r=b.a
s=s.length===r.length&&A.o(s)===A.o(r)}else s=!1
return s},
gM(a){return A.o(this.a)},
b_(a){a.a2(this.a)},
D(a){return"<data>"}}
A.cJ.prototype={
Y(){return A.jB(this.a)},
gaC(){return B.bh},
gt(a){return 1},
Z(a,b){var s
if(b==null)return!1
s=!1
if(b instanceof A.cJ)s=this.a===b.a
return s},
gM(a){return this.a},
aj(a,b){if(A.n(b)!==0)throw A.e(A.t7("Ifd tags must have exactly one entry (the offset)"))
return this.a},
h(a){return this.aj(0,0)},
by(a){this.a=a},
bv(){var s=this.a
return new Uint8Array(A.p(A.j([B.a.j(s,24),B.a.j(s,16),B.a.j(s,8),s],t.t)))},
b_(a){a.K(this.a)},
D(a){return"Ifd@"+this.a}}
A.aK.prototype={
a8(){return"DitherKernel."+this.b}}
A.dq.prototype={
a8(){return"DitherScanOrder."+this.b}}
A.mo.prototype={
$3(b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=a5.a,a7=a5.b,a8=b3*a7+b2,a9=a5.c,b0=a8*a9,b1=a6.length
if(!(b0>=0&&b0<b1))return A.a(a6,b0)
s=a6[b0]
r=b0+1
if(!(r<b1))return A.a(a6,r)
q=a6[r]
r=b0+2
if(!(r<b1))return A.a(a6,r)
p=a6[r]
o=a5.d.dK(s,q,p)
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
$S:13}
A.mp.prototype={
$3(a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=b.a,a0=a.aV(a5,a6),a1=B.b.h(a0.k(0,0)),a2=B.b.h(a0.k(0,1)),a3=B.b.h(a0.k(0,2)),a4=b.b.dK(a1,a2,a3)
b.c.it(a5,a6,a4)
s=b.d
r=a1-s.b0(a4,0)
q=a2-s.b0(a4,1)
p=a3-s.b0(a4,2)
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
if(c==null)c=new A.E()
c.su(c.gu()+r*d)
c.sA(c.gA()+q*d)
c.sB(c.gB()+p*d)}}},
$S:13}
A.bP.prototype={
cV(a,b,c,d){var s,r,q,p,o=this
if(b<=0||c<=0||d<=0)return
s=o.a
if(s<=0)return
r=o.c
q=s-r
if(!(c!==0&&b>B.a.a3(q,c)))p=d!==0&&b*c>B.a.a3(q,d)
else p=!0
if(p)throw A.e(A.k(o.b+" exceed the maximum of "+s+" pixels"))
o.c=r+b*c*d},
eo(a,b,c){return this.cV(0,b,c,1)}}
A.al.prototype={
a8(){return"BmpCompression."+this.b}}
A.j6.prototype={}
A.b0.prototype={
eS(a,b){var s,r,q,p,o,n,m,l=this,k=l.d,j=k<=40
if(j){s=l.r
s=s===B.ad||s===B.aE}else s=!0
if(s){s=l.as=a.l()
r=A.mk(s)
l.CW=r
q=B.a.a1(s,r)
s=q>0
l.cx=s?255/q:0
r=l.at=a.l()
p=A.mk(r)
l.cy=p
o=B.a.a1(r,p)
l.db=s?255/o:0
r=l.ax=a.l()
p=A.mk(r)
l.dx=p
n=B.a.a1(r,p)
l.dy=s?255/n:0
if(!j||l.r===B.aE){j=l.ay=a.l()
s=A.mk(j)
l.fr=s
m=B.a.a1(j,s)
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
if(l.f<=8)l.n_(a)},
gd1(){var s=this.d
if(s!==40)if(s===124){s=this.ay
s===$&&A.c("alphaMask")
s=s===0}else s=!1
else s=!0
return s},
gJ(){return Math.abs(this.c)},
n_(a){var s,r,q,p,o,n=this,m=n.z
if(m===0)m=B.a.P(1,n.f)
if(m>B.a.T(a.c-a.d,4))throw A.e(A.k("BMP palette of "+m+" colors is larger than the file"))
n.ch=new A.aW(new Uint8Array(m*3),m,3)
for(s=0;s<m;++s){r=J.d(a.a,a.d++)
q=J.d(a.a,a.d++)
p=J.d(a.a,a.d++)
o=J.d(a.a,a.d++)
n.ch.bj(s,p,q,r,o)}},
ms(a2,a3){var s,r,q,p,o,n,m,l,k,j=this,i="_redShift",h="_redScale",g="greenMask",f="_greenShift",e="_greenScale",d="blueMask",c="_blueShift",b="_blueScale",a="alphaMask",a0="_alphaShift",a1="_alphaScale"
t.jO.a(a3)
if(j.ch!=null){s=j.f
if(s===1){r=a2.F()
for(q=7;q>=0;--q)a3.$4(B.a.aK(r,q)&1,0,0,0)
return}else if(s===2){r=a2.F()
for(q=6;q>=0;q-=2)a3.$4(B.a.aK(r,q)&2,0,0,0)}else if(s===4){r=a2.F()
a3.$4(B.a.j(r,4)&15,0,0,0)
a3.$4(r&15,0,0,0)
return}else if(s===8){a3.$4(a2.F(),0,0,0)
return}}s=j.r
if(s===B.ad&&j.f===32){p=a2.l()
s=j.as
s===$&&A.c("redMask")
o=j.CW
o===$&&A.c(i)
o=B.a.a1((p&s)>>>0,o)
s=j.cx
s===$&&A.c(h)
n=B.b.h(o*s)
s=j.at
s===$&&A.c(g)
o=j.cy
o===$&&A.c(f)
o=B.a.a1((p&s)>>>0,o)
s=j.db
s===$&&A.c(e)
m=B.b.h(o*s)
s=j.ax
s===$&&A.c(d)
o=j.dx
o===$&&A.c(c)
o=B.a.a1((p&s)>>>0,o)
s=j.dy
s===$&&A.c(b)
l=B.b.h(o*s)
if(j.gd1())k=255
else{s=j.ay
s===$&&A.c(a)
o=j.fr
o===$&&A.c(a0)
o=B.a.a1((p&s)>>>0,o)
s=j.fx
s===$&&A.c(a1)
k=B.b.h(o*s)}return a3.$4(n,m,l,k)}else{o=j.f
if(o===32&&s===B.aD){l=a2.F()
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
o=B.a.a1((p&s)>>>0,o)
s=j.cx
s===$&&A.c(h)
n=B.b.h(o*s)
s=j.at
s===$&&A.c(g)
o=j.cy
o===$&&A.c(f)
o=B.a.a1((p&s)>>>0,o)
s=j.db
s===$&&A.c(e)
m=B.b.h(o*s)
s=j.ax
s===$&&A.c(d)
o=j.dx
o===$&&A.c(c)
o=B.a.a1((p&s)>>>0,o)
s=j.dy
s===$&&A.c(b)
l=B.b.h(o*s)
if(j.gd1())k=255
else{s=j.ay
s===$&&A.c(a)
o=j.fr
o===$&&A.c(a0)
o=B.a.a1((p&s)>>>0,o)
s=j.fx
s===$&&A.c(a1)
k=B.b.h(o*s)}return a3.$4(n,m,l,k)}else throw A.e(A.k("Unsupported bitsPerPixel ("+o+") or compression ("+s.D(0)+")."))}},
$iN:1}
A.h0.prototype={
aS(a){var s,r
if(!A.o9(A.v(a,!1,null,0))||a.length<18)return!1
s=A.v(a,!1,null,0)
s.d+=14
r=s.l()
return r>=12&&r<=124},
aL(a){return A.P(new A.j4(this,a),t.bL)},
jb(a){var s
if(!this.aS(a))return null
s=A.v(a,!1,null,0)
this.a=s
return this.b=A.qK(s,null)},
an(a){return A.P(new A.j2(this,a),t.mo)},
ja(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=null,a0=b.b
if(a0==null)return new A.an(a,a,a,a,0,B.j,0,0)
s=b.a
s===$&&A.c("_input")
r=a0.a.b
r===$&&A.c("imageOffset")
s.d=r
r=a0.b
A.ax(r,a0.gJ(),b.d,!1)
q=a0.f
p=B.a.T(r*q+31,32)*4
s=a0.gJ()
o=b.a
if(p*s>o.c-o.d)throw A.e(A.k("Truncated BMP data"))
s=b.c
if(s)n=4
else if(q===1||q===4||q===8)n=1
else{o=q===32?4:3
n=o}if(s)m=B.e
else if(q===1)m=B.A
else{if(q===2)o=B.w
else if(q===4)o=B.B
else o=B.e
m=o}l=s?a:a0.ch
k=A.V(a,a,m,0,B.j,a0.gJ(),a,0,n,l,B.e,r,!1)
for(j=k.gJ()-1,s=a0.c,r=1/s<0,o=s<0,s=s===0;j>=0;--j){i={}
if(!(s?r:o))h=j
else{g=k.a
g=g==null?a:g.b
h=(g==null?0:g)-1-j}g=b.a
f=g.aD(p)
g.d=g.d+(f.c-f.d)
g=k.a
e=g==null
d=e?a:g.a
if(d==null)d=0
i.a=0
c=e?a:g.S(0,h,a)
if(c==null)c=new A.E()
while(i.a<d)a0.ms(f,new A.j1(i,b,d,a0,c))}return k},
bg(a,b){return A.P(new A.j3(this,a,b),t.H)},
j9(a,b){var s=this.aL(a)
if(s==null||s.b<1||s.gJ()<1)return null
return this.an(0)}}
A.j4.prototype={
$0(){return this.a.jb(this.b)},
$S:49}
A.j2.prototype={
$0(){return this.a.ja(this.b)},
$S:50}
A.j1.prototype={
$4(a,b,c,d){var s,r,q=this,p=q.a
if(p.a<q.c){s=q.b.c&&q.d.ch!=null
r=q.e
if(s){s=q.d
r.aq(s.ch.aW(a),s.ch.aU(a),s.ch.aT(a),s.ch.b1(a))}else r.aq(a,b,c,d)
r.E();++p.a}},
$S:21}
A.j3.prototype={
$0(){return this.a.j9(this.b,this.c)},
$S:1}
A.jc.prototype={}
A.j5.prototype={
bV(d0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=null
A.ck(d0)
s=d0.gae()
r=d0.a
q=r==null?c9:r.gO()
p=d0.gL()
r=p===B.A
if(r&&s===1&&q==null){q=new A.aW(new Uint8Array(6),2,3)
q.ba(0,0,0,0)
q.ba(1,255,255,255)}else if(r&&s===2){d0=d0.mj(B.w,1,!0)
r=d0.a
q=r==null?c9:r.gO()}else if(r&&s===3&&q==null){d0=d0.cB(B.B,!0)
r=d0.a
q=r==null?c9:r.gO()}else if(r&&s===4)d0=d0.cZ(B.e,4)
else{r=p===B.w
if(r&&s===1&&q==null){d0=d0.cB(B.w,!0)
r=d0.a
q=r==null?c9:r.gO()}else if(r&&s===2){d0=d0.cB(B.e,!0)
r=d0.a
q=r==null?c9:r.gO()}else if(r&&s===3&&q==null){d0=d0.cB(B.e,!0)
r=d0.a
q=r==null?c9:r.gO()}else if(r&&s===4){d0=d0.cB(B.e,!0)
r=d0.a
q=r==null?c9:r.gO()}else{r=p===B.B
if(r&&s===1&&q==null){d0=d0.cB(B.e,!0)
r=d0.a
q=r==null?c9:r.gO()}else if(r&&s===2)d0=d0.cZ(B.e,3)
else if(r&&s===3&&q==null)d0=d0.cZ(B.e,3)
else if(r&&s===4)d0=d0.cZ(B.e,4)
else{r=p===B.e
if(!(r&&s===1&&q==null))if(r&&s===2)d0=d0.cZ(B.e,4)
else if(d0.gb5())d0=d0.aI(B.e)
else if(d0.gaz()&&d0.gae()===4)d0=d0.dC(4)}}}r=d0.gaO()
o=d0.a
n=r*o.c
if(n===12)n=16
r=n>8
m=r?B.ad:B.aD
o=o.gaA()
l=o
if(l==null)l=0
k=B.a.T(d0.gN()*n+31,32)*4
j=k-l
i=j>0?A.J(j,255,!1,t.p):c9
h=n>=1&&n<=8?B.a.V(1,n):0
g=k*d0.gJ()
f=r?124:40
e=f+14
d=h*4
c=e+d
b=c-c
a=g+e+d+b
a0=A.a0(!1,a)
a0.a4(19778)
a0.K(a)
a0.K(0)
a0.K(c)
a0.K(f)
a0.K(d0.gN())
a0.K(d0.gJ())
a0.a4(1)
a0.a4(n)
a0.K(m.a)
a0.K(g)
a0.K(11811)
a0.K(11811)
o=n===8
a0.K(o?255:0)
a0.K(o?255:0)
if(r){r=n===16
a1=r?15:255
a2=r?240:65280
a3=r?3840:16711680
a4=r?61440:4278190080
a0.K(a3)
a0.K(a2)
a0.K(a1)
a0.K(a4)
a0.K(1934772034)
a0.K(0)
a0.K(0)
a0.K(0)
a0.K(0)
a0.K(0)
a0.K(0)
a0.K(0)
a0.K(0)
a0.K(0)
a0.K(0)
a0.K(0)
a0.K(0)
a0.K(2)
a0.K(0)
a0.K(0)
a0.K(0)}r=n===1
a5=!r
if(!a5||n===2||n===4||o)if(q!=null){a6=q.a
if(a6>h)a6=h
for(a7=0;a7<a6;++a7){a0.n(B.b.h(q.aT(a7)))
a0.n(B.b.h(q.aU(a7)))
a0.n(B.b.h(q.aW(a7)))
a0.n(0)}for(;a7<h;++a7){a0.n(0)
a0.n(0)
a0.n(0)
a0.n(0)}}else if(r){a0.n(0)
a0.n(0)
a0.n(0)
a0.n(0)
a0.n(255)
a0.n(255)
a0.n(255)
a0.n(0)}else if(n===2)for(a7=0;a7<4;++a7){a8=a7*85
a0.n(a8)
a0.n(a8)
a0.n(a8)
a0.n(0)}else if(n===4)for(a7=0;a7<16;++a7){a8=a7*17
a0.n(a8)
a0.n(a8)
a0.n(a8)
a0.n(0)}else if(o)for(a7=0;a7<256;++a7){a0.n(a7)
a0.n(a7)
a0.n(a7)
a0.n(0)}for(a9=b;b0=a9-1,a9>0;a9=b0)a0.n(0)
if(!a5||n===2||n===4||o){b1=d0.gcD(0)-l
b2=d0.gJ()
for(o=i!=null,a5=n===4,b3=n===2,b4=0;b4<b2;++b4){b5=d0.a
b5=b5==null?c9:b5.gq(b5)
if(b5==null)b5=B.d.gq(new Uint8Array(0))
b6=J.C(b5,b1,l)
if(r)a0.a2(b6)
else if(b3){a6=b6.length
for(b7=0;b7<a6;++b7){b8=b6[b7]
a0.n((b8&15)<<4|b8>>>4)}}else if(a5){a6=b6.length
for(b7=0;b7<a6;++b7){b8=b6[b7]
a0.n(b8>>>4<<4|b8&15)}}else a0.a2(b6)
if(o)a0.a2(i)
b1-=l}return J.C(B.d.gq(a0.c),0,a0.a)}b9=d0.gae()===4
b2=d0.gJ()
c0=d0.gN()
if(n===16)for(b4=b2-1,r=i!=null,c1=c9;b4>=0;--b4){o=d0.a
c1=o==null?c9:o.S(0,b4,c1)
if(c1==null)c1=new A.E()
for(c2=0;c2<c0;++c2){a0.n((B.b.h(c1.gA())<<4|B.b.h(c1.gB()))>>>0)
a0.n((B.b.h(c1.gv())<<4|B.b.h(c1.gu()))>>>0)
c1.E()}if(r)a0.a2(i)}else{r=c0*(b9?4:3)
c3=new Uint8Array(r)
if(d0.gL()===B.e&&!d0.gaz()){c4=d0.X()
c5=d0.a.gaA()
s=d0.gae()
for(b4=b2-1,o=i!=null,a5=c4.length;b4>=0;--b4){for(c6=b4*c5,c7=0;c7<r;c6+=s){c8=c7+1
b3=c6+2
if(!(b3>=0&&b3<a5))return A.a(c4,b3)
b3=c4[b3]
if(!(c7<r))return A.a(c3,c7)
c3[c7]=b3
c7=c8+1
b3=c6+1
if(!(b3>=0&&b3<a5))return A.a(c4,b3)
b3=c4[b3]
if(!(c8<r))return A.a(c3,c8)
c3[c8]=b3
c8=c7+1
if(!(c6>=0&&c6<a5))return A.a(c4,c6)
b3=c4[c6]
if(!(c7<r))return A.a(c3,c7)
c3[c7]=b3
if(b9){c7=c8+1
b3=c6+3
if(!(b3<a5))return A.a(c4,b3)
b3=c4[b3]
if(!(c8<r))return A.a(c3,c8)
c3[c8]=b3}else c7=c8}a0.a2(c3)
if(o)a0.a2(i)}}else for(b4=b2-1,o=i!=null,c1=c9;b4>=0;--b4){a5=d0.a
c1=a5==null?c9:a5.S(0,b4,c1)
if(c1==null)c1=new A.E()
for(c2=0,c7=0;c2<c0;++c2){c8=c7+1
a5=A.n(c1.gB())
if(!(c7<r))return A.a(c3,c7)
c3[c7]=a5
c7=c8+1
a5=A.n(c1.gA())
if(!(c8<r))return A.a(c3,c8)
c3[c8]=a5
c8=c7+1
a5=A.n(c1.gu())
if(!(c7<r))return A.a(c3,c7)
c3[c7]=a5
if(b9){c7=c8+1
a5=A.n(c1.gv())
if(!(c8<r))return A.a(c3,c8)
c3[c8]=a5}else c7=c8
c1.E()}a0.a2(c3)
if(o)a0.a2(i)}}return J.C(B.d.gq(a0.c),0,a0.a)}}
A.j9.prototype={
hH(a){return 0},
hE(a){return 0},
gaC(){return 2}}
A.N.prototype={}
A.ja.prototype={}
A.jd.prototype={}
A.hc.prototype={}
A.eF.prototype={
d4(){return this.w},
bw(a,b,c,d,e){throw A.e(A.k("B44 compression not yet supported."))},
cG(a,b,c){return this.bw(a,b,c,null,null)},
D(a){return A.y(this.r)+" "+this.x}}
A.cF.prototype={
a8(){return"ExrChannelType."+this.b}}
A.cE.prototype={
a8(){return"ExrChannelName."+this.b}}
A.hd.prototype={
iF(a){var s=this,r=a.d6()
s.a=r
if(r.length===0)return
r=a.l()
if(!(r<3))return A.a(B.bF,r)
s.c=B.bF[r]
a.F()
a.d+=3
s.f=a.l()
s.r=a.l()
r=s.a
if(r==="R"){s.w=!0
s.b=B.dg}else if(r==="G"){s.w=!0
s.b=B.dh}else if(r==="B"){s.w=!0
s.b=B.di}else if(r==="A"){s.w=!0
s.b=B.dj}else{s.w=!1
s.b=B.dk}switch(s.c.a){case 0:s.d=4
break
case 1:s.d=2
break
case 2:s.d=4
break}}}
A.bi.prototype={
a8(){return"ExrCompressorType."+this.b}}
A.bG.prototype={
bw(a,b,c,d,e){throw A.e(A.k("Unsupported compression type"))},
cG(a,b,c){return this.bw(a,b,c,null,null)}}
A.ht.prototype={}
A.he.prototype={
smU(a){this.c=t.T.a(a)}}
A.hf.prototype={
iG(a,b){var s,r,q,p,o,n=this,m=A.v(a,!1,null,0)
if(m.l()!==20000630)throw A.e(A.k("File is not an OpenEXR image file."))
s=n.d=m.F()
if(s!==2)throw A.e(A.k("Cannot read version "+s+" image files."))
s=n.e=m.bu()
if((s&4294967289)>>>0!==0)throw A.e(A.k("The file format version number's flag field contains unrecognized flags."))
r=new A.bP(b,"Animation frames")
if((s&16)===0){q=n.c
p=A.oA(q.length,(s&2)!==0,m,b)
if(p.w>0)B.c.C(q,p)}else for(s=n.c;;){p=A.oA(s.length,(n.e&2)!==0,m,b)
q=p.w
if(q<=0)break
r.eo(0,q,p.x)
B.c.C(s,p)}s=n.c
q=s.length
if(q===0)throw A.e(A.k("Error reading image header"))
for(o=0;o<s.length;s.length===q||(0,A.L)(s),++o)s[o].mZ(m)
n.lu(m)},
lu(a){var s,r,q,p,o=this
for(s=o.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.L)(s),++q){p=s[q]
o.a=Math.max(o.a,p.w)
o.b=Math.max(o.b,p.x)
if(p.db)o.lD(p,a)
else o.lC(p,a)}},
lD(b6,b7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5=this.e
b5===$&&A.c("flags")
s=(b5&16)!==0
b5=b6.b
b5.toString
r=b6.CW
q=b6.ay
p=A.w(b7,b4,0)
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
c=p.aD(p.l())
p.d=p.d+(c.c-c.d)
g=b6.dy
g.toString
b=d*g
a=b6.dx
a.toString
g=r.bw(c,e*a,b,a,g)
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
b0=$.O
b0=b0!=null?b0:A.Q()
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
b2=g==null?b4:g.S(a8,b,b4)
if(b2==null)b2=new A.E()
g=a7.b
g===$&&A.c("nameType")
b2.i(0,g.a,b1)}else{g=a7.a
g===$&&A.c("name")
b0=b5.b
b3=b0!=null?b0.k(0,g):b4
if(b3!=null)b3.aQ(a8,b,b1,0,0)}}}++a5;++b}++f;++h}++i}++j;++l}++m}},
lC(a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6=null,a7=this.e
a7===$&&A.c("flags")
s=(a7&16)!==0
a7=a8.b
a7.toString
r=a8.CW
q=a8.ay
if(0>=q.length)return A.a(q,0)
p=q[0]
o=a8.cx
n=A.w(a9,a6,0)
for(q=p.length,m=a8.c,l=r!=null,k=0,j=0;j<q;++j){n.d=p[j]
if(s)if(n.l()!==3.141592653589793)throw A.e(A.k("Invalid Image Data"))
i=n.l()
h=$.U()
h.$flags&2&&A.b(h)
h[0]=i
i=$.ab()
if(0>=i.length)return A.a(i,0)
h[0]=n.l()
g=n.aD(i[0])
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
h=$.O
h=h!=null?h:A.Q()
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
a4=i==null?a6:i.S(a2,k,a6)
if(a4==null)a4=new A.E()
i=a0.b
i===$&&A.c("nameType")
a4.i(0,i.a,a3)}else{i=a0.a
i===$&&A.c("name")
h=a7.b
a5=h!=null?h.k(0,i):a6
if(a5!=null)a5.aQ(a2,k,a3,0,0)}}}++c;++k}}},
$iN:1}
A.eo.prototype={
iH(b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=null,b4="dataType",b5="dataWindow",b6=A.I(t.N,t.oD)
for(s=b2.e,r=t.t,q=t.L,p=b2.c,o=B.H;;){n=b9.d6()
if(n.length===0)break
b9.d6()
m=b9.aD(b9.l())
b9.d=b9.d+(m.c-m.d)
s.i(0,n,new A.hc())
switch(n){case"channels":for(;;){l=new A.hd()
l.iF(m)
k=l.a
k===$&&A.c("name")
if(k.length===0)break
j=l.w
j===$&&A.c("isColorChannel")
if(j){++b2.d
k=l.c
k===$&&A.c(b4)
if(k===B.b8)o=B.H
else o=k===B.b9?B.I:B.R}else{j=l.c
j===$&&A.c(b4)
b6.i(0,k,j)}B.c.C(p,l)}break
case"chromaticities":k=new Float32Array(8)
b2.at=k
j=m.l()
i=$.U()
i.$flags&2&&A.b(i)
i[0]=j
j=$.cn()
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
if(!(k>=0&&k<8))return A.a(B.bQ,k)
b2.ax=B.bQ[k]
break
case"dataWindow":k=m.l()
j=$.U()
j.$flags&2&&A.b(j)
j[0]=k
k=$.ab()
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
j=$.U()
j.$flags&2&&A.b(j)
j[0]=k
k=$.ab()
if(0>=k.length)return A.a(k,0)
j[0]=m.l()
j[0]=m.l()
j[0]=m.l()
break
case"lineOrder":break
case"pixelAspectRatio":k=m.l()
j=$.U()
j.$flags&2&&A.b(j)
j[0]=k
k=$.cn()
if(0>=k.length)return A.a(k,0)
break
case"screenWindowCenter":k=m.l()
j=$.U()
j.$flags&2&&A.b(j)
j[0]=k
k=$.cn()
if(0>=k.length)return A.a(k,0)
j[0]=m.l()
break
case"screenWindowWidth":k=m.l()
j=$.U()
j.$flags&2&&A.b(j)
j[0]=k
k=$.cn()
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
A.ax(s,b2.x,c0,!1)
A.nC(b2.w,b2.x,p.length,c0)
s=b2.w
b2.b=A.V(b3,b3,o,0,B.j,b2.x,b3,0,b2.d,b3,B.e,s,!1)
for(s=new A.cQ(b6,b6.$ti.m("cQ<1,2>")).gI(0);s.E();){d=s.d
switch(d.b.a){case 1:r=b2.w
q=b2.x
r=new A.dt(new Uint16Array(r*q),r,q,1)
break
case 2:r=b2.w
q=b2.x
r=new A.du(new Float32Array(r*q),r,q,1)
break
case 0:r=b2.w
q=b2.x
r=new A.dx(new Uint32Array(r*q),r,q,1)
break
default:r=b3}q=b2.b
q.toString
q.is(d.a,r)}if(b2.db){c={}
b=b2.dx
if(b==null)b=0
a=b2.dy
if(a==null)a=0
if(b<1||a<1)throw A.e(A.k("Invalid EXR tile size"))
A.ax(b,a,c0,!1)
s=b2.r
s===$&&A.c(b5)
b2.id=b2.ji(s[0],s[2],s[1],s[3])
s=b2.r
b2.k1=b2.jj(s[0],s[2],s[1],s[3])
if(b2.fr!==2)b2.k1=1
s=b2.id
s.toString
r=b2.r
b2.fy=b2.f6(s,r[0],r[2],b2.dx,b2.fx)
r=b2.k1
r.toString
s=b2.r
b2.go=b2.f6(r,s[1],s[3],b2.dy,b2.fx)
s=b2.jh()
b2.k2=s
r=b2.dx
r.toString
r=s*r
b2.k3=r
b2.CW=A.oj(b2.ax,b2,r,b2.dy)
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
b2.ay=A.oH(s*r,new A.jj(c,b2),t.Q)}else{s=b2.x
b2.ch=new Uint32Array(s+1)
s=t.p
a3=A.I(s,s)
for(s=p.length,a4=0;a4<p.length;p.length===s||(0,A.L)(p),++a4){a5=p[a4]
r=a5.d
r===$&&A.c("dataSize")
q=b2.w
k=a5.f
k===$&&A.c("xSampling")
a6=B.a.a3(r*q,k)
k=a5.r
k===$&&A.c("ySampling")
q=a3.k(0,k)
a3.i(0,k,(q==null?0:q)+a6)}for(s=new A.cQ(a3,a3.$ti.m("cQ<1,2>")).gI(0);s.E();){r=s.d
a7=r.a
a6=r.b
r=b2.r
r===$&&A.c(b5)
a8=B.a.a6(-r[1],a7)
r=b2.x
q=b2.ch
p=q.length
k=q.$flags|0
for(;a8<r;a8+=a7){if(!(a8>=0&&a8<p))return A.a(q,a8)
j=q[a8]
k&2&&A.b(q)
q[a8]=j+a6}}for(s=b2.x,r=b2.ch,q=r.length,a9=0,a8=0;a8<s;++a8){if(!(a8<q))return A.a(r,a8)
a9=Math.max(a9,r[a8])}s=A.oj(b2.ax,b2,a9,b3)
b2.CW=s
s=b2.cx=s.d4()
r=b2.ch
q=r.length
p=new Uint32Array(q)
b2.cy=p
for(--q,b0=0,b1=0;b1<=q;++b1){if(B.a.a6(b1,s)===0)b0=0
p[b1]=b0
b0+=r[b1]}s=B.a.a3(b2.x+s,s)
b2.ay=A.j([new Uint32Array(s-1)],t.mD)}},
ji(a,b,c,d){var s,r,q,p,o=this
switch(o.fr){case 0:s=1
break
case 1:r=Math.max(b-a+1,d-c+1)
q=o.fx
A.n(r)
s=(q===0?o.dl(r):o.dd(r))+1
break
case 2:p=b-a+1
s=(o.fx===0?o.dl(p):o.dd(p))+1
break
default:throw A.e(A.k("Unknown LevelMode format."))}return s},
jj(a,b,c,d){var s,r,q,p,o=this
switch(o.fr){case 0:s=1
break
case 1:r=Math.max(b-a+1,d-c+1)
q=o.fx
A.n(r)
s=(q===0?o.dl(r):o.dd(r))+1
break
case 2:p=d-c+1
s=(o.fx===0?o.dl(p):o.dd(p))+1
break
default:throw A.e(A.k("Unknown LevelMode format."))}return s},
dl(a){var s
for(s=0;a>1;){++s
a=B.a.j(a,1)}return s},
dd(a){var s,r
for(s=0,r=0;a>1;){if((a&1)!==0)r=1;++s
a=B.a.j(a,1)}return s+r},
jh(){var s,r,q,p,o
for(s=this.c,r=s.length,q=0,p=0;p<r;++p){o=s[p].d
o===$&&A.c("dataSize")
q+=o}return q},
f6(a,b,c,d,e){var s,r,q,p,o,n,m=J.ag(a,t.p)
for(s=e===1,r=c-b+1,q=0;q<a;++q){p=B.a.P(1,q)
o=B.a.a3(r,p)
if(s&&o*p<r)++o
n=Math.max(o,1)
d.toString
m[q]=B.a.a3(n+d-1,d)}return m}}
A.jj.prototype={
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
A.hu.prototype={
mZ(a){var s,r,q,p,o,n=this
if(n.db)for(s=0;s<n.ay.length;++s){r=0
for(;;){q=n.ay
if(!(s<q.length))return A.a(q,s)
q=q[s]
if(!(r<q.length))break
p=a.ey()
q.$flags&2&&A.b(q)
q[r]=p;++r}}else{q=n.ay
if(0>=q.length)return A.a(q,0)
o=q[0].length
for(s=0;s<o;++s){q=n.ay
if(0>=q.length)return A.a(q,0)
q=q[0]
p=a.ey()
q.$flags&2&&A.b(q)
if(!(s<q.length))return A.a(q,s)
q[s]=p}}}}
A.hv.prototype={
iT(a,b,c){var s,r,q,p=this,o=a.c.length,n=J.ag(o,t.nA)
for(s=0;s<o;++s)n[s]=new A.fM()
p.y=t.a3.a(n)
r=p.w
r.toString
q=B.a.T(r*p.x,2)
p.z=new Uint16Array(q)},
d4(){return this.x},
bw(a7,a8,a9,b0,b1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6="_channelData"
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
i=B.a.a3(a8,q)
h=B.a.a3(s,q)
q=i*q<a8?0:1
q=h-i+q
j.c=q
p=k.r
p===$&&A.c("ySampling")
i=B.a.a3(a9,p)
h=B.a.a3(r,p)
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
if(f<=e){c=a7.ad(e-f+1)
b=c.c-c.d
for(a=f,l=0;l<b;++l,a=a0){a0=a+1
q=J.d(c.a,c.d+l)
if(!(a<8192))return A.a(d,a)
d[a]=q}}a1=new Uint16Array(65536)
a2=a5.lI(d,a1)
A.r2(a7,a7.l(),a5.z,m)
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
A.r5(p,g+a,a3,q,a4,a3*q,a2);++a}}q=a5.z
q.toString
a5.j5(a1,q,m)
q=a5.r
if(q==null){q=a5.w
q.toString
q=a5.r=A.a0(!1,q*a5.x+73728)}q.a=0
for(;a9<=r;++a9)for(l=0;l<n;++l){q=a5.y
q===$&&A.c(a6)
if(!(l<q.length))return A.a(q,l)
j=q[l]
q=j.e
q===$&&A.c("ys")
if(B.a.a6(a9,q)!==0)continue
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
q.a4(p[g])}}q=a5.r
return J.C(B.d.gq(q.c),0,q.a)},
cG(a,b,c){return this.bw(a,b,c,null,null)},
j5(a,b,c){var s,r,q,p=t.L
p.a(a)
p.a(b)
for(p=b.length,s=b.$flags|0,r=0;r<c;++r){if(!(r<p))return A.a(b,r)
q=b[r]
if(!(q>=0&&q<65536))return A.a(a,q)
q=a[q]
s&2&&A.b(b)
b[r]=q}},
lI(a,b){var s,r,q,p,o,n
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
A.fM.prototype={}
A.hw.prototype={
d4(){return this.w},
bw(a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a4.X(),a3=a1.r
a3.toString
a3=a1.w*a3
s=A.iR(a2,a3)
a2=a1.x;(a2==null?a1.x=A.a0(!1,a3):a2).a=0
r=A.j([0,0,0,0],t.t)
q=new Uint32Array(1)
p=J.C(B.o.gq(q),0,null)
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
if(B.a.a6(a6,g)!==0)continue
g=h.f
g===$&&A.c("xSampling")
f=B.a.a3(a5,g)
e=B.a.a3(o,g)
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
return J.C(B.d.gq(a2.c),0,a2.a)},
cG(a,b,c){return this.bw(a,b,c,null,null)}}
A.hx.prototype={
d4(){return 1},
bw(a0,a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=a0.c,a=A.a0(!1,(b-a0.d)*2)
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
p=$.az()
p.$flags&2&&A.b(p)
p[0]=q
q=$.aI()
if(0>=q.length)return A.a(q,0)
o=q[0]
if(o<0){n=-o
for(;m=n-1,n>0;n=m)a.n(J.d(a0.a,a0.d++))}else for(n=o;m=n-1,n>=0;n=m)a.n(J.d(a0.a,a0.d++))}l=J.C(B.d.gq(a.c),0,a.a)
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
cG(a,b,c){return this.bw(a,b,c,null,null)},
D(a){return A.y(this.w)}}
A.eG.prototype={
d4(){return this.x},
bw(a,b,c,d,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=a.X(),e=g.w
if(e==null)e=0
s=A.iR(f,e*g.x)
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
cG(a,b,c){return this.bw(a,b,c,null,null)},
D(a){return A.y(this.w)}}
A.jf.prototype={
aL(a){return A.P(new A.ji(this,a),t._)},
an(a){return A.P(new A.jg(this,a),t.H)},
ki(a){var s=this.a
if(s==null)return null
s=s.c
if(!(a<s.length))return A.a(s,a)
return s[a].b},
bg(a,b){return A.P(new A.jh(this,a,b),t.H)},
kh(a,b){if(this.aL(a)==null)return null
return this.an(0)}}
A.ji.prototype={
$0(){var s=this.a,r=new A.hf(A.j([],t.lv))
r.iG(this.b,s.b)
return s.a=r},
$S:5}
A.jg.prototype={
$0(){return this.a.ki(this.b)},
$S:1}
A.jh.prototype={
$0(){return this.a.kh(this.b,this.c)},
$S:1}
A.eu.prototype={
il(){var s,r,q,p,o,n,m,l=this
if(l.c==null)return l.d
s=l.d
r=s.a
q=new A.aW(new Uint8Array(r*4),r,4)
for(p=0;p<r;++p){o=s.aW(p)
n=s.aU(p)
m=s.aT(p)
q.bj(p,o,n,m,p===l.c?0:255)}return q}}
A.ev.prototype={
iI(a){var s,r,q,p,o,n,m=this
m.a=a.p()
m.b=a.p()
m.c=a.p()
m.d=a.p()
s=a.F()
m.e=(s&64)!==0
if((s&128)!==0){m.f=A.om(B.a.P(1,(s&7)+1))
for(r=0;q=m.f,r<q.b;++r){p=J.d(a.a,a.d++)
o=J.d(a.a,a.d++)
n=J.d(a.a,a.d++)
q.d.ba(r,p,o,n)}}m.y=a.d-a.b}}
A.hy.prototype={}
A.c3.prototype={$iN:1}
A.jm.prototype={
aS(a){var s,r
this.r=A.v(a,!1,null,0)
this.a=new A.c3(A.j([],t.lM))
try{s=this.fE()
return s}catch(r){return!1}},
aL(a){return A.P(new A.jp(this,a),t.bT)},
kA(a){var s,r,q,p,o,n,m,l,k,j,i=this
i.r=A.v(a,!1,null,0)
i.a=new A.c3(A.j([],t.lM))
if(!i.fE())return null
p=i.a
A.ax(p.a,p.b,i.b,!0)
try{while(p=i.r,o=p.d,o<p.c){n=p.a
p.d=o+1
s=J.d(n,o)
switch(s){case 44:r=i.h4()
if(r==null){p=i.a
return p}p=r
p.r=i.f
p.w=i.d
if(i.c!==0){if(r.f==null&&i.a.e!=null){p=i.a.e
o=p.a
n=p.b
m=p.c
p=p.d
r.f=new A.eu(o,n,m,new A.aW(new Uint8Array(A.p(p.c)),p.a,p.b))}if(r.f!=null)r.f.c=i.e}B.c.C(i.a.r,r)
break
case 33:p=i.r
q=J.d(p.a,p.d++)
if(J.co(q,255)){p=i.r
if(p.av(J.d(p.a,p.d++))==="NETSCAPE2.0"){l=J.d(p.a,p.d++)
k=J.d(p.a,p.d++)
if(l===3&&k===1)i.w=p.p()}else i.dw()}else if(J.co(q,249)){p=i.r
p.toString
i.lp(p)}else i.dw()
break
case 59:p=i.a
return p
default:break}}}catch(j){}return i.a},
lp(a){var s,r,q,p=this
a.F()
s=a.F()
p.f=a.p()
p.e=a.F()
a.F()
p.d=B.a.j(s,2)&7
p.c=s&1
r=a.da(1,0)
if(J.d(r.a,r.d)===44){++a.d
q=p.h4()
if(q==null)return
q.r=p.f
q.w=p.d
if(p.c!==0){r=q.f
if(r==null&&p.a.e!=null){r=p.a.e
r.toString
r=q.f=A.ra(r)}if(r!=null)r.c=p.e}B.c.C(p.a.r,q)}},
an(a){return A.P(new A.jn(this,a),t.H)},
kz(a){var s,r,q,p=this,o=p.r
if(o==null||p.a==null)return null
s=p.a.r
r=s.length
if(a>=r)return null
q=s[a]
s=q.y
s===$&&A.c("_inputPosition")
o.d=s
return p.jQ(q)},
bg(a,b){return A.P(new A.jo(this,a,b),t.H)},
ky(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.aL(a)==null)return f
s=g.a
r=s.r.length
if(r===1)return g.an(0)
new A.bP(g.b,"Animation frames").cV(0,s.a,s.b,r)
for(q=f,p=q,o=p,n=o,m=0;s=g.a.r,m<s.length;++m,p=b,o=j){b=s[m]
l=g.an(m)
if(l==null){if(n==null)return f
break}s=g.a
r=s.a
s=s.b
k=l.a
j=A.V(f,f,B.e,0,B.j,s,f,0,1,k==null?f:k.gO(),B.e,r,!1)
s=j.a
s=s==null?f:s.gO()
s.toString
i=g.jm(s)
s=p==null
if(s)h=f
else h=p.w===3?q:o
if(h==null){r=j.a
a=r==null?f:J.M(r.gq(r))
if(a==null){r=j.a
r=r==null?f:r.gq(r)
if(r==null)r=B.d.gq(new Uint8Array(0))
a=J.M(r)}B.d.a9(a,0,a.length,i)}else g.jv(h,j,i)
if(!s&&p.w===2)g.jn(j,p,i)
q=b.w===3?A.aL(j,!1,!1):f
s=b.a
s===$&&A.c("x")
r=b.b
r===$&&A.c("y")
g.jp(l,j,s,r)
j.y=b.r*10
if(n==null){j.r=g.w
n=j}else n.aX(j)}return n},
jm(a){var s,r,q,p,o,n=a.a
for(s=0;s<n;++s)if(a.b1(s)===0)return s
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
return this.fs(a,r.aW(p),r.aU(p),r.aT(p))},
fs(a,b,c,d){var s,r,q,p,o,n,m,l=a.a
for(s=0,r=-1,q=0;q<l;++q){if(a.b1(q)===0)continue
p=b-a.aW(q)
o=c-a.aU(q)
n=d-a.aT(q)
m=p*p+o*o+n*n
if(m===0)return q
if(r===-1||m<r){r=m
s=q}}return s},
jv(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=a.X(),f=b.X(),e=a.a
e=e==null?null:e.gO()
e.toString
s=b.a
s=s==null?null:s.gO()
s.toString
r=new Uint8Array(256)
q=e.a
q=q<256?q:256
for(p=s.a,o=!0,n=0;n<q;++n){m=e.aW(n)
l=e.aU(n)
k=e.aT(n)
j=e.b1(n)
if(n<p&&s.aW(n)===m&&s.aU(n)===l&&s.aT(n)===k&&s.b1(n)===j){if(!(n<256))return A.a(r,n)
r[n]=n
continue}i=j===0?c:this.fs(s,m,l,k)
if(!(n<256))return A.a(r,n)
r[n]=i
o=!1}if(o)B.d.ap(f,0,f.length,g)
else for(h=f.length,e=g.length,s=f.$flags|0,n=0;n<h;++n){if(!(n<e))return A.a(g,n)
p=g[n]
if(!(p<256))return A.a(r,p)
p=r[p]
s&2&&A.b(f)
f[n]=p}},
jn(a,b,c){var s,r,q,p,o,n=a.X(),m=a.gN(),l=b.a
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
p=p<a.gJ()?p:a.gJ()
for(o=l;o<p;++o){l=o*m
B.d.a9(n,l+s,l+q,c)}},
h4(){var s,r=this.r
if(r.d>=r.c)return null
s=new A.hy()
s.iI(r);++this.r.d
this.dw()
return s},
jQ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
if(f.x==null){f.x=new Uint8Array(256)
f.y=new Uint8Array(4095)
f.z=new Uint8Array(4096)
f.Q=new Uint32Array(4096)}s=f.as=f.r.F()
r=B.a.V(1,s)
f.fr=r;++r
f.dy=r
f.dx=r+1;++s
f.db=s
f.cy=B.a.V(1,s)
f.ch=0
f.cx=4098
f.ax=f.ay=0
s=f.x
s.toString
s.$flags&2&&A.b(s)
s[0]=0
s=f.Q
s.toString
B.o.a9(s,0,4096,4098)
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
o=a.f
if(!(o!=null)){q=p.e
q.toString
o=q}f.at=s*r
n=A.V(e,e,B.e,0,B.j,r,e,0,1,o.il(),B.e,s,!1)
m=new Uint8Array(s)
q=a.e
q===$&&A.c("interlaced")
if(q){q=a.b
q===$&&A.c("y")
for(r=q+r,l=0,k=0;l<4;++l)for(j=q+B.dK[l];j<r;j+=B.fa[l],++k){if(!f.fA(m))return n
p=n.a
i=p==null
h=i?e:p.a
g=j*(h==null?0:h)
p=i?e:J.M(p.gq(p))
if(p==null){p=n.a
p=p==null?e:p.gq(p)
if(p==null)p=B.d.gq(new Uint8Array(0))
p=J.M(p)}B.d.ap(p,g,g+s,m)}}else for(j=0;j<r;++j){if(!f.fA(m))return n
q=n.a
p=q==null
i=p?e:q.a
g=j*(i==null?0:i)
q=p?e:J.M(q.gq(q))
if(q==null){q=n.a
q=q==null?e:q.gq(q)
if(q==null)q=B.d.gq(new Uint8Array(0))
q=J.M(q)}B.d.ap(q,g,g+s,m)}return n},
jp(a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a2.a,a=b==null?null:b.gO(),a0=a.a,a1=J.bM(a0,t.y)
for(s=0;s<a0;++s)a1[s]=a.b1(s)!==0
r=a2.X()
q=a3.X()
p=a2.gN()
o=a3.gN()
n=a3.gJ()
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
fE(){var s,r,q,p,o,n=this,m=n.r.av(6)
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
s.c=new A.bg(new Uint8Array(A.p(A.j([n.r.F()],t.t))));++n.r.d
if((r&128)!==0){s=n.a
s.toString
s.e=A.om(B.a.P(1,(r&7)+1))
for(q=0;q<n.a.e.b;++q){s=n.r
p=J.d(s.a,s.d++)
s=n.r
o=J.d(s.a,s.d++)
s=n.r
r=J.d(s.a,s.d++)
n.a.e.d.ba(q,p,o,r)}}n.a.toString
return!0},
fA(a){var s=this,r=s.at
r.toString
s.at=r-a.length
if(!s.k0(a))return!1
if(s.at===0)s.dw()
return!0},
dw(){var s,r,q,p=this.r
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
k0(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="_stack",e="_suffix",d=g.ch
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
r=p}}for(d=a.$flags|0;r<s;){n=g.CW=g.k_()
if(n==null)return!1
q=g.dy
if(n===q)return!1
o=g.fr
if(n===o){for(o=g.Q,m=0;m<=4095;++m){o.toString
o.$flags&2&&A.b(o)
o[m]=4098}g.dx=q+1
q=g.as+1
g.db=q
g.cy=B.a.V(1,q)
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
o=g.e8(q,n,o)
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
q=g.e8(o,q,i)
j.$flags&2&&A.b(j)
j[l]=q}else{j===$&&A.c(e)
k.toString
q=g.e8(o,k,i)
j.$flags&2&&A.b(j)
j[l]=q}}q=g.CW
q.toString
g.cx=q}}return!0},
k_(){var s,r,q,p,o=this
if(o.db>12)return null
while(s=o.ay,r=o.db,s<r){s=o.jc()
s.toString
r=o.ax
q=o.ay
o.ax=(r|B.a.V(s,q))>>>0
o.ay=q+8}q=o.ax
if(!(r>=0&&r<13))return A.a(B.by,r)
p=B.by[r]
o.ax=B.a.a7(q,r)
o.ay=s-r
s=o.dx
if(s<4097){++s
o.dx=s
s=s>o.cy&&r<12}else s=!1
if(s){o.cy=o.cy<<1>>>0
o.db=r+1}return q&p},
e8(a,b,c){var s,r,q=0
for(;;){if(b>c){s=q+1
r=q<=4095
q=s}else r=!1
if(!r)break
if(b>4095)return 4098
a.toString
if(!(b>=0))return A.a(a,b)
b=a[b]}return b},
jc(){var s,r,q=this,p=q.x,o=p[0],n=p.$flags|0
if(o===0){o=q.r.F()
n&2&&A.b(p)
p[0]=o
p=q.x
o=p[0]
if(o===0)return null
B.d.ap(p,1,1+o,q.r.ad(o).X())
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
A.jp.prototype={
$0(){return this.a.kA(this.b)},
$S:25}
A.jn.prototype={
$0(){return this.a.kz(this.b)},
$S:1}
A.jo.prototype={
$0(){return this.a.ky(this.b,this.c)},
$S:1}
A.jq.prototype={
gh_(){return B.dc},
hq(a,b){var s,r,q,p=this
if(p.id==null){p.id=A.a0(!1,8192)
if(!a.gaz()){s=A.n1(a,256,10)
p.as=s
p.z=A.pL(a,B.aF,s,p.gh_(),1)}else p.z=a
p.Q=b
p.at=a.gN()
p.ax=a.gJ()
return}if(p.ay===0){s=p.at
s===$&&A.c("_width")
r=p.ax
r===$&&A.c("_height")
p.hl(s,r)
p.hg()}s=p.z
s.toString
p.hk(s)
s=p.z
s.toString
r=p.at
r===$&&A.c("_width")
q=p.ax
q===$&&A.c("_height")
p.eX(s,r,q);++p.ay
if(!a.gaz()){s=A.n1(a,256,10)
p.as=s
p.z=A.pL(a,B.aF,s,p.gh_(),1)}else p.z=a
p.Q=b},
aX(a){return this.hq(a,null)},
dD(){var s,r,q,p,o=this
if(o.id==null)return null
if(o.ay===0){s=o.at
s===$&&A.c("_width")
r=o.ax
r===$&&A.c("_height")
o.hl(s,r)
o.hg()}s=o.z
s.toString
o.hk(s)
s=o.z
s.toString
r=o.at
r===$&&A.c("_width")
q=o.ax
q===$&&A.c("_height")
o.eX(s,r,q)
o.id.n(59)
o.as=o.z=null
o.ay=0
q=o.id
p=J.C(B.d.gq(q.c),0,q.a)
o.id=null
return p},
bV(a){var s,r,q,p,o=this
A.ck(a)
s=a.gai().length
if(s<=1){o.aX(a)
s=o.dD()
s.toString
return s}o.b=a.r
for(s=a.gai(),r=s.length,q=0;q<s.length;s.length===r||(0,A.L)(s),++q){p=s[q]
o.hq(p,B.a.T(p.y,10))}s=o.dD()
s.toString
return s},
eX(a,b,c){var s,r,q,p,o,n,m,l,k,j
if(!a.gaz())throw A.e(A.k("GIF can only encode palette images."))
s=a.a
r=s==null?null:s.gO()
q=r.a
p=this.id
p.n(44)
p.a4(0)
p.a4(0)
p.a4(b)
p.a4(c)
o=J.C(r.gq(r),0,null)
p.n(135)
n=r.b
if(n===3)p.a2(o)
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
p.n(0)}this.kd(a,b,c)},
kd(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d={}
e.go=e.CW=e.ch=0
e.fy=new Uint8Array(256)
e.id.n(8)
s=new Int32Array(5003)
r=new Int32Array(5003)
q=a.a
p=q.gI(q)
p.E()
e.cx=e.cy=9
e.dx=511
e.dy=256
e.db=257
e.fx=!1
e.fr=258
d.a=!1
o=new A.jr(d,p)
n=o.$0()
for(m=0,l=5003;l<65536;l*=2)++m
m=8-m
for(k=0;k<5003;++k)s[k]=-1
e.cO(e.dy)
for(j=!0;j;){i=o.$0()
for(j=!1;i!==-1;){h=(i<<12>>>0)+n
k=(B.a.V(i,m)^n)>>>0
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
if(!(p>=0&&p<17))return A.a(B.bY,p)
q&=B.bY[p]
r.ch=q
if(p>0){q=(q|B.a.P(a,p))>>>0
r.ch=q}else{r.ch=a
q=a}p+=r.cx
r.CW=p
while(p>=8){r.eZ(q&255)
q=B.a.j(r.ch,8)
r.ch=q
p=r.CW-=8}if(r.fr>r.dx||r.fx)if(r.fx){s=r.cy
r.cx=s
r.dx=B.a.P(1,s)-1
r.fx=!1}else{s=++r.cx
if(s===12)r.dx=4096
else r.dx=B.a.P(1,s)-1}if(a===r.db){while(p>0){r.eZ(q&255)
q=B.a.j(r.ch,8)
r.ch=q
p=r.CW-=8}r.hh()}},
hh(){var s,r=this,q=r.go
if(q>0){r.id.n(q)
q=r.id
q.toString
s=r.fy
s===$&&A.c("_block")
q.ig(s,r.go)
r.go=0}},
eZ(a){var s,r,q=this,p=q.fy
p===$&&A.c("_block")
s=q.go
r=s+1
q.go=r
p.$flags&2&&A.b(p)
if(!(s<256))return A.a(p,s)
p[s]=a
if(r>=254)q.hh()},
hg(){var s,r=this
r.id.n(33)
r.id.n(255)
r.id.n(11)
r.id.a2(new A.ai("NETSCAPE2.0"))
s=r.id
s.toString
s.a2(A.j([3,1],t.t))
r.id.a4(r.b)
r.id.n(0)},
hk(a){var s,r,q,p,o,n,m,l,k,j,i,h=this
h.id.n(33)
h.id.n(249)
h.id.n(4)
s=a.a
r=s==null?null:s.gO()
q=r.b
p=q-1
o=0
n=0
if(q===4||q===2){m=J.C(r.gq(r),0,null)
l=r.a
for(s=m.length,k=p,j=o;j<l;++j,k+=q){if(!(k>=0&&k<s))return A.a(m,k)
if(m[k]===0){o=j
n=1
break}}}h.id.n(n|8)
s=h.id
s.toString
i=h.Q
s.a4(i==null?80:i)
h.id.n(o)
h.id.n(0)},
hl(a,b){var s=this
s.id.a2(new A.ai("GIF89a"))
s.id.a4(a)
s.id.a4(b)
s.id.n(0)
s.id.n(0)
s.id.n(0)}}
A.jr.prototype={
$0(){var s,r,q=this.a
if(q.a)return-1
s=this.b
r=A.n(s.gR().gW())
if(!s.E())q.a=!0
return r},
$S:26}
A.ds.prototype={
a8(){return"IcoType."+this.b}}
A.hm.prototype={$iN:1}
A.hn.prototype={}
A.hl.prototype={
gJ(){return B.a.T(A.b0.prototype.gJ.call(this),2)},
gd1(){return!(this.d===40&&this.f===32)&&A.b0.prototype.gd1.call(this)}}
A.jt.prototype={
aS(a){var s,r=this,q=A.v(a,!1,null,0)
r.a=q
try{r.b=A.on(q)}catch(s){r.b=null}return r.b!=null},
aL(a){return A.P(new A.jw(this,a),t._)},
bg(a,b){return A.P(new A.jv(this,a,b),t.H)},
kC(a,b){var s,r,q,p,o,n,m=this,l=null
if(m.aL(a)==null)return l
s=m.b.e.length
if(s===1)return m.an(0)
r=new A.bP(m.c,"Animation frames")
for(q=l,p=0;p<m.b.e.length;++p){b=m.an(p)
if(b==null)continue
s=b.a
o=s==null
n=o?l:s.a
if(n==null)n=0
s=o?l:s.b
r.eo(0,n,s==null?0:s)
if(q==null){b.w=B.j
q=b}else q.aX(b)}return q},
an(a){return A.P(new A.ju(this,a),t.H)},
kD(b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=a9.a
if(b1!=null){s=a9.b
s=s==null||b2>=s.d}else s=!0
if(s)return b0
s=a9.b.e
if(!(b2<s.length))return A.a(s,b2)
r=s[b2]
s=b1.a
b1=b1.b+r.e
q=r.d
p=J.mL(s,b1,b1+q)
b1=a9.c
o=A.oN(b1)
t.D.a(p)
if(o.aS(p))return o.bg(p,0)
n=A.a0(!1,14)
n.a4(19778)
n.K(q)
n.K(0)
n.K(0)
s=A.v(p,!1,b0,0)
q=A.o8(A.v(J.C(B.d.gq(n.c),0,n.a),!1,b0,0))
m=s.d
l=s.l()
k=s.l()
j=$.U()
j.$flags&2&&A.b(j)
j[0]=k
k=$.ab()
if(0>=k.length)return A.a(k,0)
i=k[0]
j[0]=s.l()
k=k[0]
h=s.p()
g=s.p()
f=s.l()
if(f>=14)A.a1(A.k("Unsupported BMP compression type: "+f))
if(!(f<14))return A.a(B.av,f)
f=B.av[f]
s.l()
j[0]=s.l()
j[0]=s.l()
j=s.l()
s.l()
e=new A.hl(q,i,k,l,h,g,f,j,m)
e.eS(s,q)
if(l!==40&&h!==1)return b0
d=j===0&&g<=8?40+4*B.a.P(1,g):40+4*j
q.b=d
n.a-=4
n.K(d)
c=A.v(p,!1,b0,0)
b=new A.jc(!0,b1)
b.a=c
b.b=e
a=b.an(0)
if(g>=32)return a
a0=32-B.a.a6(i,32)
a1=B.a.T(a0===32?i:i+a0,8)
for(b1=k<0,s=k===0,k=1/k<0,a2=0;a2<B.a.T(A.b0.prototype.gJ.call(e),2);++a2){if(!(s?k:b1))a3=a2
else{q=a.a
q=q==null?b0:q.b
a3=(q==null?0:q)-1-a2}a4=c.aD(a1)
c.d=c.d+(a4.c-a4.d)
q=a.a
a5=q==null?b0:q.S(0,a3,b0)
if(a5==null)a5=new A.E()
for(a6=0;a6<i;){a7=J.d(a4.a,a4.d++)
a8=7
for(;;){if(!(a8>-1&&a6<i))break
if((a7&B.a.V(1,a8))>>>0!==0)a5.sv(0)
a5.E();++a6;--a8}}}return a}}
A.jw.prototype={
$0(){var s=this.a,r=A.v(this.b,!1,null,0)
s.a=r
return s.b=A.on(r)},
$S:5}
A.jv.prototype={
$0(){return this.a.kC(this.b,this.c)},
$S:1}
A.ju.prototype={
$0(){return this.a.kD(this.b)},
$S:1}
A.ls.prototype={
bV(a){var s
A.ck(a)
s=a.gai().length
if(s>1)return this.hR(a.gai())
else return this.hR(A.j([a],t.g))},
hR(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=null
t.aL.a(a)
s=a.length
r=A.a0(!1,8192)
r.a4(0)
r.a4(this.gaC())
r.a4(s)
q=6+s*16
p=A.j([A.j([],t.t)],t.S)
for(o=a.length,n=0,m=0;m<a.length;a.length===o||(0,A.L)(a),++m){l=a[m]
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
r.a4(this.hH(n))
r.a4(this.hE(n))
h=new A.hU().hP(l,!0)
k=h.length
r.K(k)
r.K(q)
q+=k;++n
B.c.C(p,h)}for(o=p.length,m=0;m<p.length;p.length===o||(0,A.L)(p),++m)r.a2(p[m])
return J.C(B.d.gq(r.c),0,r.a)}}
A.jx.prototype={
hH(a){return 0},
hE(a){return 32},
gaC(){return 1}}
A.h4.prototype={}
A.c4.prototype={}
A.cH.prototype={}
A.dr.prototype={}
A.jP.prototype={
bC(a){var s,r,q,p,o,n,m
if(a.c-a.d<14)return
for(s=0;s<12;++s){r=B.c9[s]
if(J.d(a.a,a.d++)!==r)return}q=a.X()
p=q.length
o=!1
if(p>=4)if(q[0]===0){n=q.BYTES_PER_ELEMENT
m=A.bo(0,null,B.a.a3(q.byteLength,n))
o=J.o3(B.d.gq(q),q.byteOffset+0*n,m*n).getUint32(0,!1)===p}if(o)this.eV(1,1,q)
else{if(0>=p)return A.a(q,0)
o=q[0]
if(1>=p)return A.a(q,1)
this.eV(o,q[1],A.nl(q,2,null))}},
gmX(){var s,r,q,p,o=this
if(o.c){s=o.a.a
s=s===0||s!==o.b}else s=!0
if(s)return null
r=new A.lA(A.j([],t.h))
for(s=o.a,q=1;q<=o.b;++q){p=s.k(0,q)
p.toString
r.C(0,p)}return r.n7()},
eV(a,b,c){var s=this,r=s.b
if(r===0)r=s.b=b
if(a===0||a>b||b!==r||s.a.ab(a)){s.c=!1
return}s.a.i(0,a,c)}}
A.jQ.prototype={
iU(a){var s,r,q,p,o,n,m,l=this,k=null,j="ifd0",i="_start",h="_xStep",g="_yStep",f=l.a,e=f.y
if(e.k(0,j).a.ab(274)){s=e.k(0,j).gbY()
s.toString
r=s}else r=0
q=r>=5&&r<=8
p=q?l.c:l.b
s=A.V(k,k,B.e,0,B.j,q?l.b:l.c,k,0,3,k,B.e,p,!1)
s.e=A.en(e)
s.gbh().k(0,j).sbY(k)
s.c=f.x
l.d!==$&&A.A("image")
l.d=s
f=s.a
f=J.M(f.gq(f))
l.e!==$&&A.A("_data")
l.e=f
o=s.a.gaA()
n=l.b-1
m=l.c-1
f=l.f
switch(r){case 2:f!==$&&A.A(i)
l.f=n*3
l.r!==$&&A.A(h)
l.r=-3
l.w!==$&&A.A(g)
l.w=o
break
case 3:f!==$&&A.A(i)
l.f=m*o+n*3
l.r!==$&&A.A(h)
l.r=-3
l.w!==$&&A.A(g)
l.w=-o
break
case 4:f!==$&&A.A(i)
l.f=m*o
l.r!==$&&A.A(h)
l.r=3
l.w!==$&&A.A(g)
l.w=-o
break
case 5:f!==$&&A.A(i)
l.f=0
l.r!==$&&A.A(h)
l.r=o
l.w!==$&&A.A(g)
l.w=3
break
case 6:f!==$&&A.A(i)
l.f=m*3
l.r!==$&&A.A(h)
l.r=o
l.w!==$&&A.A(g)
l.w=-3
break
case 7:f!==$&&A.A(i)
l.f=n*o+m*3
l.r!==$&&A.A(h)
l.r=-o
l.w!==$&&A.A(g)
l.w=-3
break
case 8:f!==$&&A.A(i)
l.f=n*o
l.r!==$&&A.A(h)
l.r=-o
l.w!==$&&A.A(g)
l.w=3
break
default:f!==$&&A.A(i)
l.f=0
l.r!==$&&A.A(h)
l.r=3
l.w!==$&&A.A(g)
l.w=o
break}},
ih(d7,d8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0="_start",d1="_yStep",d2="_data",d3="_xStep",d4=c9.a,d5=d4.ax,d6=d5.length
switch(d6){case 1:if(0>=d6)return A.a(d5,0)
s=d5[0]
r=s.f
q=s.r
d4=c9.f
d4===$&&A.c(d0)
d6=c9.w
d6===$&&A.c(d1)
p=d4+d7*d6
for(d4=c9.b,o=c9.r,n=c9.e,m=s.e,l=m.length,k=d7;k<d8;++k,p+=d6){j=B.a.j(k,q)
if(!(j<l))return A.a(m,j)
i=m[j]
j=i.length
h=p
g=0
while(g<d4){f=B.a.a7(g,r)
if(!(f<j))return A.a(i,f)
e=i[f]
n===$&&A.c(d2)
n.$flags&2&&A.b(n)
f=n.length
if(!(h>=0&&h<f))return A.a(n,h)
n[h]=e
d=h+1
if(!(d<f))return A.a(n,d)
n[d]=e
d=h+2
if(!(d<f))return A.a(n,d)
n[d]=e;++g
o===$&&A.c(d3)
h+=o}}break
case 3:d4=d4.e
c=d4==null||d4.d===1
if(0>=d6)return A.a(d5,0)
s=d5[0]
if(1>=d6)return A.a(d5,1)
b=d5[1]
if(2>=d6)return A.a(d5,2)
a=d5[2]
r=s.f
q=s.r
a0=b.f
a1=b.r
a2=a.f
a3=a.r
a4=$.o2()
d4=c9.f
d4===$&&A.c(d0)
d6=c9.w
d6===$&&A.c(d1)
p=d4+d7*d6
for(d4=c9.b,o=c9.r,n=c9.e,m=s.e,l=m.length,j=b.e,f=j.length,d=a.e,a5=d.length,k=d7;k<d8;++k,p+=d6){a6=B.a.j(k,q)
if(!(a6<l))return A.a(m,a6)
a6=m[a6]
a6.toString
a7=B.a.j(k,a1)
if(!(a7<f))return A.a(j,a7)
a7=j[a7]
a7.toString
a8=B.a.j(k,a3)
if(!(a8<a5))return A.a(d,a8)
a8=d[a8]
a8.toString
if(c){a9=a6.length
b0=a7.length
b1=a8.length
h=p
g=0
while(g<d4){b2=B.a.a7(g,r)
if(!(b2<a9))return A.a(a6,b2)
e=(a6[b2]<<8>>>0)+65536
b2=B.a.a7(g,a0)
if(!(b2<b0))return A.a(a7,b2)
b3=a7[b2]-128
b2=B.a.a7(g,a2)
if(!(b2<b1))return A.a(a8,b2)
b4=a8[b2]-128
n===$&&A.c(d2)
b2=B.a.j(e+359*b4,8)
if(!(b2<768))return A.a(a4,b2)
b2=a4[b2]
n.$flags&2&&A.b(n)
b5=n.length
if(!(h>=0&&h<b5))return A.a(n,h)
n[h]=b2
b2=h+1
b6=B.a.j(e-88*b3-183*b4,8)
if(!(b6<768))return A.a(a4,b6)
b6=a4[b6]
if(!(b2<b5))return A.a(n,b2)
n[b2]=b6
b6=h+2
b2=B.a.j(e+454*b3,8)
if(!(b2<768))return A.a(a4,b2)
b2=a4[b2]
if(!(b6<b5))return A.a(n,b6)
n[b6]=b2;++g
o===$&&A.c(d3)
h+=o}}else{a9=a6.length
b0=a7.length
b1=a8.length
h=p
g=0
while(g<d4){n===$&&A.c(d2)
b2=B.a.a7(g,r)
if(!(b2<a9))return A.a(a6,b2)
b2=a6[b2]
n.$flags&2&&A.b(n)
b5=n.length
if(!(h>=0&&h<b5))return A.a(n,h)
n[h]=b2
b2=h+1
b6=B.a.a7(g,a0)
if(!(b6<b0))return A.a(a7,b6)
b6=a7[b6]
if(!(b2<b5))return A.a(n,b2)
n[b2]=b6
b6=h+2
b2=B.a.a7(g,a2)
if(!(b2<b1))return A.a(a8,b2)
b2=a8[b2]
if(!(b6<b5))return A.a(n,b6)
n[b6]=b2;++g
o===$&&A.c(d3)
h+=o}}}break
case 4:d4=d4.e
if(d4==null)throw A.e(A.k("Unsupported color mode (4 components)"))
d4=d4.d===0
if(0>=d6)return A.a(d5,0)
s=d5[0]
if(1>=d6)return A.a(d5,1)
b=d5[1]
if(2>=d6)return A.a(d5,2)
a=d5[2]
if(3>=d6)return A.a(d5,3)
b7=d5[3]
r=s.f
q=s.r
a0=b.f
a1=b.r
a2=a.f
a3=a.r
b8=b7.f
b9=b7.r
a4=$.o2()
d6=c9.f
d6===$&&A.c(d0)
o=c9.w
o===$&&A.c(d1)
p=d6+d7*o
for(d6=c9.b,n=c9.r,m=c9.e,l=s.e,j=l.length,f=b.e,d=f.length,a5=a.e,a6=a5.length,a7=b7.e,a8=a7.length,k=d7;k<d8;++k,p+=o){a9=B.a.j(k,q)
if(!(a9<j))return A.a(l,a9)
a9=l[a9]
a9.toString
b0=B.a.j(k,a1)
if(!(b0<d))return A.a(f,b0)
b0=f[b0]
b0.toString
b1=B.a.j(k,a3)
if(!(b1<a6))return A.a(a5,b1)
b1=a5[b1]
b1.toString
b2=B.a.j(k,b9)
if(!(b2<a8))return A.a(a7,b2)
c0=a7[b2]
b2=a9.length
b5=b0.length
b6=b1.length
c1=c0.length
h=p
g=0
while(g<d6){c2=B.a.a7(g,b8)
if(!(c2<c1))return A.a(c0,c2)
c3=c0[c2]
if(d4){c2=B.a.a7(g,r)
if(!(c2<b2))return A.a(a9,c2)
c4=a9[c2]
c2=B.a.a7(g,a0)
if(!(c2<b5))return A.a(b0,c2)
c5=b0[c2]
c2=B.a.a7(g,a2)
if(!(c2<b6))return A.a(b1,c2)
e=b1[c2]}else{c2=B.a.a7(g,r)
if(!(c2<b2))return A.a(a9,c2)
c6=(a9[c2]<<8>>>0)+65536
c2=B.a.a7(g,a0)
if(!(c2<b5))return A.a(b0,c2)
b3=b0[c2]-128
c2=B.a.a7(g,a2)
if(!(c2<b6))return A.a(b1,c2)
b4=b1[c2]-128
c2=B.a.j(c6+359*b4,8)
if(!(c2<768))return A.a(a4,c2)
c4=255-a4[c2]
c2=B.a.j(c6-88*b3-183*b4,8)
if(!(c2<768))return A.a(a4,c2)
c5=255-a4[c2]
c2=B.a.j(c6+454*b3,8)
if(!(c2<768))return A.a(a4,c2)
e=255-a4[c2]}m===$&&A.c(d2)
c2=B.a.j(c4*c3,8)
m.$flags&2&&A.b(m)
c7=m.length
if(!(h>=0&&h<c7))return A.a(m,h)
m[h]=c2
c2=h+1
c8=B.a.j(c5*c3,8)
if(!(c2<c7))return A.a(m,c2)
m[c2]=c8
c8=h+2
c2=B.a.j(e*c3,8)
if(!(c8<c7))return A.a(m,c8)
m[c8]=c2;++g
n===$&&A.c(d3)
h+=n}}break
default:throw A.e(A.k("Unsupported color mode"))}}}
A.jK.prototype={}
A.c8.prototype={}
A.hG.prototype={
nf(a){var s,r,q,p,o,n=this,m=A.v(t.L.a(a),!0,null,0)
n.c=m
s=m.da(2,0)
if(J.d(s.a,s.d)!==255||J.d(s.a,s.d+1)!==216)return!1
if(n.cg()!==216)return!1
r=n.cg()
q=!1
p=!1
for(;;){if(r!==217){m=n.c
m=m.d<m.c}else m=!1
if(!m)break
o=n.c.p()
if(o<2)break
m=n.c
m.d=m.d+(o-2)
switch(r){case 192:case 193:case 194:q=!0
break
case 218:if(q)return!0
p=!0
break}r=n.cg()}return q&&p},
bC(a){var s,r,q,p,o,n,m=this
m.c=A.v(t.L.a(a),!0,null,0)
m.lh()
if(m.Q.length!==1)throw A.e(A.k("Only single frame JPEGs supported"))
s=m.f
s.toString
if(m.cy!=null)return
if(!m.ay){m.ay=!0
s.mW(m.b===8)}for(r=s.z,q=s.y,p=m.ax,o=0;o<r.length;++o){n=q.k(0,r[o])
B.c.C(p,A.og(n.a,s.f,n.b,s.r,m.je(s,n)))}},
gdM(){var s,r=this.f.d
r.toString
s=this.b
return B.a.a3(r+s-1,s)},
lh(){var s,r,q,p,o,n,m,l=this
l.ch=0
if(l.cg()!==216)throw A.e(A.k("Start Of Image marker not found."))
s=l.cg()
for(;;){if(s!==217){r=l.c
r===$&&A.c("input")
r=r.d<r.c}else r=!1
if(!r)break
A:{if(s>=208&&s<=215||s===1){s=l.cg()
break A}r=l.c
r===$&&A.c("input")
q=r.p()
if(q<2)A.a1(A.k("Invalid Block"))
r=l.c
p=r.aD(q-2)
o=r.d=r.d+(p.c-p.d)
switch(s){case 224:case 225:case 226:case 227:case 228:case 229:case 230:case 231:case 232:case 233:case 234:case 235:case 236:case 237:case 238:case 239:case 254:l.li(s,p)
break
case 219:l.ll(p)
break
case 192:case 193:case 194:l.ln(s,p)
break
case 195:case 197:case 198:case 199:case 200:case 201:case 202:case 203:case 205:case 206:case 207:throw A.e(A.k("Unhandled frame type "+B.a.dI(s,16)))
case 196:l.lk(p)
break
case 221:l.r=p.p()
break
case 218:l.lB(p)
break
case 255:if(J.d(r.a,o)!==255)--l.c.d
break
default:n=!1
if(J.d(r.a,o+-3)===255){r=l.c
if(J.d(r.a,r.d+-2)>=192){r=l.c
r=J.d(r.a,r.d+-2)<=254}else r=n}else r=n
if(r){l.c.d-=3
break}if(s!==0)throw A.e(A.k("Unknown JPEG marker "+B.a.dI(s,16)))
break}s=l.cg()}}m=l.db.gmX()
if(m!=null)l.x=new A.bI("ICC_PROFILE",B.S,m)},
cg(){var s,r=this,q=r.c
q===$&&A.c("input")
if(q.d>=q.c)return 0
do{do{s=r.c.F()
if(s!==255){q=r.c
q=q.d<q.c}else q=!1}while(q)
q=r.c
if(q.d>=q.c)return s
do{s=r.c.F()
if(s===255){q=r.c
q=q.d<q.c}else q=!1}while(q)
if(s===0){q=r.c
q=q.d<q.c}else q=!1}while(q)
return s},
lm(a){if(a.l()!==1165519206)return
if(a.p()!==0)return
this.y.bC(a)},
li(a,b){var s,r,q,p,o,n=this,m=b
if(n.cy!=null)s=a===225||a===238
else s=!1
if(s)n.cx=!0
if(a===224){s=m
r=!1
if(J.d(s.a,s.d)===74){s=m
if(J.d(s.a,s.d+1)===70){s=m
if(J.d(s.a,s.d+2)===73){s=m
if(J.d(s.a,s.d+3)===70){s=m
s=J.d(s.a,s.d+4)===0}else s=r}else s=r}else s=r}else s=r
if(s){s=new A.jR()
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
n.d=s
m.da(14+3*r*q,14)}}else if(a===225)n.lm(m)
else if(a===226)n.db.bC(m)
else if(a===238){s=m
r=!1
if(J.d(s.a,s.d)===65){s=m
if(J.d(s.a,s.d+1)===100){s=m
if(J.d(s.a,s.d+2)===111){s=m
if(J.d(s.a,s.d+3)===98){s=m
if(J.d(s.a,s.d+4)===101){s=m
s=J.d(s.a,s.d+5)===0}else s=r}else s=r}else s=r}else s=r}else s=r
if(s){p=new A.jK()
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
n.e=p}}else if(a===254)try{m.n2()}catch(o){}},
ll(a){var s,r,q,p,o,n,m,l,k
for(s=a.c,r=this.z;q=a.d,p=q<s,p;){p=a.a
a.d=q+1
o=J.d(p,q)
n=B.a.j(o,4)
o&=15
if(o>=4)throw A.e(A.k("Invalid number of quantization tables"))
if(r[o]==null)B.c.i(r,o,new Int16Array(64))
m=r[o]
for(q=n!==0,l=0;l<64;++l){k=q?a.p():J.d(a.a,a.d++)
m.toString
p=$.iV()
if(!(l<p.length))return A.a(p,l)
p=p[l]
m.$flags&2&&A.b(m)
if(!(p<64))return A.a(m,p)
m[p]=k}}if(p)throw A.e(A.k("Bad length for DQT block"))},
ln(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
if(i.f!=null)throw A.e(A.k("Duplicate JPG frame data found."))
s=A.I(t.p,t.fg)
r=A.j([],t.t)
q=new A.hH(s,r)
q.b=a===194
q.c=b.F()
q.d=b.p()
q.e=b.p()
p=b.F()
for(o=i.z,n=0;n<p;++n){m=J.d(b.a,b.d++)
l=J.d(b.a,b.d++)
k=B.a.j(l,4)
j=J.d(b.a,b.d++)
B.c.C(r,m)
s.i(0,m,new A.c8(k&15,l&15,o,j))}i.lZ(q)
i.f=q
B.c.C(i.Q,q)},
lZ(a){var s,r,q,p=a.e
p.toString
s=a.d
s.toString
if(p===0||s===0)throw A.e(A.k("Invalid JPEG dimensions "+p+"x"+s))
r=this.a
if(r>0&&p*s>r)throw A.e(A.k("JPEG dimensions "+p+"x"+s+" exceed the maximum of "+r+" pixels"))
p=a.y
s=p.a
if(s===0||s>4)throw A.e(A.k("Unsupported number of JPEG components: "+s))
for(p=new A.aq(p,p.r,p.e,A.m(p).m("aq<2>"));p.E();){s=p.d
r=s.a
q=!0
if(r>=1)if(r<=4){s=s.b
s=s<1||s>4}else s=q
else s=q
if(s)throw A.e(A.k("Invalid JPEG sampling factor"))}},
lk(a){var s,r,q,p,o,n,m,l,k,j,i,h
for(s=a.c,r=this.at,q=this.as;p=a.d,p<s;){o=a.a
a.d=p+1
n=J.d(o,p)
m=new Uint8Array(16)
for(l=0,k=0;k<16;++k){p=J.d(a.a,a.d++)
if(!(k<16))return A.a(m,k)
m[k]=p
l+=m[k]}j=a.aD(l)
a.d=a.d+(j.c-j.d)
i=j.X()
if((n&16)!==0){n-=16
h=q}else h=r
if(h.length<=n)B.c.st(h,n+1)
B.c.i(h,n,this.kO(m,i))}},
lB(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
if(++a0.ch>100)throw A.e(A.k("Too many JPEG scans"))
s=a1.F()
if(s<1||s>4)throw A.e(A.k("Invalid SOS block"))
r=a0.f
q=r.y
if(q.a===4&&a0.e==null)throw A.e(A.k("Unsupported color mode (4 components)"))
p=A.j([],t.ns)
for(o=a0.as,n=a0.at,m=t.hQ,l=0;l<s;++l){k=J.d(a1.a,a1.d++)
j=J.d(a1.a,a1.d++)
if(!q.ab(k))throw A.e(A.k("Invalid Component in SOS block"))
i=q.k(0,k)
i.toString
h=B.a.j(j,4)&15
g=j&15
f=n.length
if(h<f){if(!(h<f))return A.a(n,h)
f=n[h]
f.toString
i.Q=m.a(f)
i.at=A.pS(f)}f=o.length
if(g<f){if(!(g<f))return A.a(o,g)
f=o[g]
f.toString
i.as=m.a(f)
i.ax=A.pS(f)}B.c.C(p,i)}e=a1.F()
d=a1.F()
c=a1.F()
o=B.a.j(c,4)
n=r.b
n.toString
if(n&&a0.b===8&&e>0)return
if(a0.cy!=null)throw A.e(B.d2)
b=!1
if(!a0.ay){a0.ay=!0
n=r.z
if(0>=n.length)return A.a(n,0)
n=q.k(0,n[0])
n.toString
if(a0.CW){m=r.b
m.toString
if(!m){m=p.length
if(m===q.a)if(m<=1)q=n.a===1&&n.b===1
else q=!0
else q=b
b=q}}r.i_(b,a0.b===8)
if(b)a0.lQ(r)}q=a0.c
q===$&&A.c("input")
n=a0.r
a=new A.hI(q,r,p,n,e,d,o&15,c&15,new Int16Array(64))
q=r.w
q===$&&A.c("mcusPerLine")
a.f=q
a.r=r.b
if(b)a.smT(a0.gjF())
a.bU()},
kO(a,b){var s,r,q,p,o,n,m,l,k=A.j([],t.kv),j=16
for(;;){if(!(j>0&&a[j-1]===0))break;--j}s=t.er
B.c.C(k,new A.e0(A.J(2,null,!1,s)))
if(0>=k.length)return A.a(k,0)
r=k[0]
for(q=b.length,p=0,o=0;o<j;){for(n=0;n<a[o];++n){if(0>=k.length)return A.a(k,-1)
r=k.pop()
m=r.b
if(!(p>=0&&p<q))return A.a(b,p)
B.c.i(r.a,m,new A.dr(b[p]))
while(m=r.b,m>0){if(0>=k.length)return A.a(k,-1)
r=k.pop()}r.b=m+1
B.c.C(k,r)
for(;k.length<=o;r=l){m=A.J(2,null,!1,s)
l=new A.e0(m)
B.c.C(k,l)
B.c.i(r.a,r.b,new A.cH(m))}++p}++o
if(o<j){m=A.J(2,null,!1,s)
l=new A.e0(m)
B.c.C(k,l)
B.c.i(r.a,r.b,new A.cH(m))
r=l}}if(0>=k.length)return A.a(k,0)
return k[0].a},
je(a,b){var s,r,q,p,o,n,m,l,k=b.e
k===$&&A.c("blocksPerLine")
s=b.f
s===$&&A.c("blocksPerColumn")
r=B.a.a3(8,this.b)
q=k*r
p=new Int32Array(64)
o=new Uint8Array(64)
n=A.J(s*r,null,!1,t.nh)
for(m=0;m<s;++m){for(k=m*r,l=0;l<r;++l)B.c.i(n,k+l,new Uint8Array(q))
this.f4(b,m,n,k,o,p)}b.x=new Int16Array(0)
return n},
f4(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
t.bi.a(a0)
s=B.a.a3(8,this.b)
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
f=128+B.b.b3((B.b.b3((5793*B.b.b3((5793*(g*o[0])+512)/1024)+8192)/16384)+8)/16)
if(f<0)e=0
else e=f>255?255:f
j.$flags&2&&A.b(j)
if(!(k<j.length))return A.a(j,k)
j[k]=e
break A}A.ws(o,r,h,a2,a3)
d=k*s
if(p)for(j=d+8,c=0;c<8;++c){e=a1+c
if(!(e<m))return A.a(a0,e)
e=a0[e]
if(e!=null)B.d.ac(e,d,j,a2,c<<3>>>0)}else A.rn(a2,s,a0,a1,d)}++k}},
mr(a){var s,r,q,p=this
t.L.a(a)
p.CW=!0
try{p.bC(a)}catch(s){if(A.aO(s) instanceof A.iB)return p.fi(a)
else throw s}r=p.cy
if(r==null)return A.pQ(p)
if(p.cx)return p.fi(a)
q=r.d
q===$&&A.c("image")
q.c=p.x
return q},
fi(a){var s
t.L.a(a)
s=A.mX()
s.a=this.a
s.b=this.b
s.bC(a)
return A.pQ(s)},
lQ(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=B.a.a3(8,c.b),a=c.dx
B.c.cl(a)
for(s=a0.z,r=s.length,q=t.h,p=a0.y,o=c.ax,n=t.nh,m=0;m<s.length;s.length===r||(0,A.L)(s),++m){l=p.k(0,s[m])
k=l.a
j=a0.f
i=l.b
h=a0.r
g=l.f
g===$&&A.c("blocksPerColumn")
B.c.C(o,A.og(k,j,i,h,A.J(g*b,null,!1,n)))
f=i*b
e=A.j(new Array(f),q)
for(k=l.e,d=0;d<f;++d){k===$&&A.c("blocksPerLine")
e[d]=new Uint8Array(k*b)}B.c.C(a,e)}c.cy=A.oG(c)},
jG(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=a5.f
a6.toString
s=B.a.a3(8,a5.b)
for(r=a6.z,q=a5.dy,p=a5.fr,o=a6.y,n=a5.ax,m=a5.dx,l=0;l<r.length;++l){k=o.k(0,r[l])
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
B.c.i(j,d+b,i[a])}a5.f4(k,f,j,d,q,p)}k=k.x
k===$&&A.c("coefficients")
h=a5.fx
g=k.length
if(h.length<g)h=a5.fx=new Int16Array(g)
B.a8.ap(k,0,g,h)}a0=a6.r*s
a1=a7*a0
a2=Math.min(a1+a0,a5.gdM())
if(a1<a2)a5.cy.ih(a1,a2)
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
A.iB.prototype={}
A.hH.prototype={
i_(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
for(s=i.y,r=A.m(s).m("Y<1>"),q=new A.Y(s,s.r,s.e,r);q.E();){p=s.k(0,q.d)
i.f=Math.max(i.f,p.a)
i.r=Math.max(i.r,p.b)}q=i.e
q.toString
i.w=B.b.bl(q/8/i.f)
q=i.d
q.toString
i.x=B.b.bl(q/8/i.r)
for(r=new A.Y(s,s.r,s.e,r);r.E();){q=s.k(0,r.d)
q.toString
o=i.e
o.toString
n=q.a
m=B.b.bl(B.b.bl(o/8)*n/i.f)
o=i.d
o.toString
l=q.b
k=B.b.bl(B.b.bl(o/8)*l/i.r)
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
mW(a){return this.i_(!1,a)}}
A.jR.prototype={}
A.hI.prototype={
bU(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0="blocksPerLine",a1="blocksPerColumn",a2="mcusPerLine",a3="mcusPerColumn",a4=a.y,a5=a4.length,a6=a.r
a6.toString
if(a6)if(a.Q===0)s=a.at===0?a.gjK():a.gjM()
else s=a.at===0?a.gjz():a.gjB()
else s=a.gjH()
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
j=B.a.a3(o,k)
i=B.a.a6(o,k)
k=m.z
k=k>0?B.a.a6(j,k):j
h=m.r
h===$&&A.c("blocksPerLineForMcu")
a.fk(m,s,k*h+i);++o
if(a.ay!=null&&B.a.a6(o,m.e)===0)a.em(B.a.a3(o,m.e));++l}}else{l=0
for(;;){k=a.z
k.toString
if(!(l<k))break
for(n=0;n<a5;++n){if(!(n<a4.length))return A.a(a4,n)
m=a4[n]
g=m.a
f=m.b
for(e=0;e<f;++e)for(d=0;d<g;++d)a.jR(m,s,o,e,d)}++o
if(a.ay!=null){k=a.f
k===$&&A.c(a2)
k=B.a.a6(o,k)===0}else k=!1
if(k){k=a.f
k===$&&A.c(a2)
a.em(B.a.a3(o,k))}++l}}a.cx=a.CW=0
k=a.cy=!1
if(o>=p)break
c=J.d(r.a,r.d)
b=J.d(r.a,r.d+1)
if(c===255)if(b>=208?b<=215:k)r.d+=2
else break}if(a.ay!=null){if(a6){if(0>=a4.length)return A.a(a4,0)
a4=a4[0].f
a4===$&&A.c(a1)}else{a4=a.b.x
a4===$&&A.c(a3)}a.em(a4)}},
em(a){var s,r
while(s=this.ch,s<a){r=this.ay
r.toString
this.ch=s+1
r.$1(s)}},
e3(){var s,r,q=this,p=q.a,o=p.c
for(;;){if(!(q.cx<=24&&!q.cy))break
s=p.d
if(s>=o){q.cy=!0
break}r=J.d(p.a,s)
if(r===255){s=p.d
if(o-s<2||J.d(p.a,s+1)!==0){q.cy=!0
break}p.d+=2}else ++p.d
q.CW=(q.CW<<8|r)>>>0
q.cx+=8}},
cv(){var s=this,r=s.cx
if(r===0){s.e3()
r=s.cx
if(r===0)return null}--r
s.cx=r
return B.a.a1(s.CW,r)&1},
cN(a,b){var s,r,q,p,o,n,m=this
t.hQ.a(a)
if(m.cx<9)m.e3()
s=m.cx
if(s>=9){r=B.a.a1(m.CW,s-9)&511
if(!(r<b.length))return A.a(b,r)
q=b[r]
if(q!==0){m.cx=s-(q>>>8)
return q&255}}for(p=a;;){o=m.cv()
if(o==null)return null
if(o>>>0!==o||o>=2)return A.a(p,o)
n=p[o]
if(n instanceof A.dr)return n.a
if(!(n instanceof A.cH))return null
p=n.a}},
ej(a){var s=this,r=s.cx
if(r<a){s.e3()
r=s.cx
if(r<a){s.cx=0
return null}}r-=a
s.cx=r
return(B.a.a1(s.CW,r)&B.a.P(1,a)-1)>>>0},
cR(a){var s
if(a==null)return 0
if(a===1)return this.cv()===1?1:-1
s=this.ej(a)
if(s==null)return 0
if(s>=B.a.V(1,a-1))return s
return s+B.a.P(-1,a)+1},
jI(a,b,c){var s,r,q,p,o,n,m,l,k=this,j=a.Q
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
j=$.iV()
if(!(p>=0&&p<j.length))return A.a(j,p)
j=c+j[p]
b.$flags&2&&A.b(b)
if(!(j<s))return A.a(b,j)
b[j]=m;++p}},
jL(a,b,c){var s,r,q,p=a.Q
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
jN(a,b,c){var s,r
if(!(c<b.length))return A.a(b,c)
s=b[c]
r=this.cv()
r.toString
r=B.a.P(r,this.ax)
b.$flags&2&&A.b(b)
b[c]=(s|r)>>>0},
jA(a,b,c){var s,r,q,p,o,n,m,l=this,k=l.db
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
if(o===0){if(n<15){k=l.ej(n)
k.toString
l.db=k+B.a.P(1,n)-1
break}s+=16
continue}s+=n
q=$.iV()
if(!(s>=0&&s<q.length))return A.a(q,s)
q=c+q[s]
p=l.cR(o)
m=B.a.P(1,k)
b.$flags&2&&A.b(b)
if(!(q<b.length))return A.a(b,q)
b[q]=p*m;++s}},
jC(a,b,c){var s,r,q,p,o,n,m,l,k=this,j=k.Q,i=k.as
A:for(s=b.length,r=k.ax,q=0;j<=i;){p=$.iV()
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
if(l===0)if(q<15){p=k.ej(q)
p.toString
k.db=p+B.a.P(1,q)
k.dx=4}else{k.dx=1
q=16}else{if(l!==1)throw A.e(A.k("invalid ACn encoding"))
k.dy=k.cR(l)
k.dx=q!==0?2:3}continue A
case 1:case 2:if(!(o<s))return A.a(b,o)
n=b[o]
if(n!==0){p=k.cv()
p.toString
p=B.a.P(p,r)
b.$flags&2&&A.b(b)
b[o]=n+p}else{--q
if(q===0)k.dx=p===2?3:0}break
case 3:if(!(o<s))return A.a(b,o)
p=b[o]
if(p!==0){n=k.cv()
n.toString
n=B.a.P(n,r)
b.$flags&2&&A.b(b)
b[o]=p+n}else{p=k.dy
p===$&&A.c("successiveACNextValue")
p=B.a.P(p,r)
b.$flags&2&&A.b(b)
b[o]=p
k.dx=0}break
case 4:if(!(o<s))return A.a(b,o)
p=b[o]
if(p!==0){n=k.cv()
n.toString
n=B.a.P(n,r)
b.$flags&2&&A.b(b)
b[o]=p+n}break}++j}if(k.dx===4)if(--k.db===0)k.dx=0},
jR(a,b,c,d,e){var s,r,q,p,o="blocksPerLineForMcu"
t.E.a(b)
s=this.f
s===$&&A.c("mcusPerLine")
r=B.a.a3(c,s)*a.b+d
q=B.a.a6(c,s)*a.a+e
s=a.w
s===$&&A.c("blocksPerColumnForMcu")
if(r<s){s=a.r
s===$&&A.c(o)
s=q>=s}else s=!0
if(s)return
s=a.z
s=s>0?B.a.a6(r,s):r
p=a.r
p===$&&A.c(o)
this.fk(a,b,s*p+q)},
fk(a,b,c){var s,r,q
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
smT(a){this.ay=t.bZ.a(a)}}
A.jM.prototype={
aS(a){var s,r=a.length,q=!0
if(r>=2){if(0>=r)return A.a(a,0)
if(a[0]===255){if(1>=r)return A.a(a,1)
r=a[1]!==216}else r=q}else r=q
if(r)return!1
try{r=A.mX().nf(a)
return r}catch(s){return!1}},
bg(a,b){return A.P(new A.jN(this,a,b),t.H)},
cC(a){return this.bg(a,null)}}
A.jN.prototype={
$0(){var s=A.mX()
s.a=this.a.a
s.b=1
return s.mr(this.b)},
$S:1}
A.jL.prototype={
a8(){return"JpegChroma."+this.b}}
A.jO.prototype={
iu(a){a=B.a.h(B.a.G(a,1,100))
if(this.Q===a)return
this.kH(a<50?B.b.b3(5000/a):B.a.b3(200-a*2))
this.Q=a},
bV(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
A.ck(a)
s=A.a0(!0,8192)
b.c9(s,216)
b.c9(s,224)
s.a4(16)
s.n(74)
s.n(70)
s.n(73)
s.n(70)
s.n(0)
s.n(1)
s.n(1)
s.n(0)
s.a4(1)
s.a4(1)
s.n(0)
s.n(0)
b.m6(s,a.gbh())
r=a.c
if(r!=null)A.xf(s,r.hL())
b.m4(s)
r=a.gN()
q=a.gJ()
b.c9(s,192)
s.a4(17)
s.n(8)
s.a4(q)
s.a4(r)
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
b.m3(s)
b.c9(s,218)
s.a4(12)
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
p=a.gN()
o=a.gJ()
n=a.f
if(n==null)n=B.d3
m=new Float32Array(64)
l=new Float32Array(64)
k=new Float32Array(64)
for(r=b.c,q=b.d,j=0,i=0,h=0,g=0;g<o;g+=8)for(f=0;f<p;f+=8){b.jk(a,f,g,p,o,m,l,k,n)
e=b.e
e===$&&A.c("_ydcHuffman")
d=b.r
d===$&&A.c("_yacHuffman")
j=b.eh(s,m,r,j,e,d)
d=b.f
d===$&&A.c("_uvdcHuffman")
e=b.w
e===$&&A.c("_uvacHuffman")
i=b.eh(s,l,q,i,d,e)
h=b.eh(s,k,q,h,b.f,b.w)}c=8-b.at
b.bR(s,B.a.V(1,c)-1,c)
b.c9(s,217)
return J.C(B.d.gq(s.c),0,s.a)},
jk(a,b,c,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a.gL()===B.e&&!a.gaz()&&a.gae()>=3){s=a.a
this.jl(J.M(s.gq(s)),a.a.gaA(),a.gae(),b,c,a0,a1,a2,a3,a4,a5)
return}for(s=this.z,r=c+1,q=null,p=0;p<64;++p){o=p>>>3
n=c+o
m=b+(p&7)
if(n>=a1)n-=r+o-a1
if(m>=a0)m-=m-a0+1
l=a.a
q=l==null?null:l.S(m,n,q)
if(q==null)q=new A.E()
k=q.gL()!==B.e?q.aI(B.e):q
j=B.b.h(k.gu())
i=B.b.h(k.gA())
h=B.b.h(k.gB())
if(k.gt(k)>3){g=k.ga_()
f=1-g
j=B.a.G(B.b.aw(j*g+a5.gu()*f),0,255)
i=B.a.G(B.b.aw(i*g+a5.gA()*f),0,255)
h=B.a.G(B.b.aw(h*g+a5.gB()*f),0,255)}if(!(j>=0&&j<2048))return A.a(s,j)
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
jl(a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this.z,a1=b4.gu(),a2=b4.gA(),a3=b4.gB()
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
h=B.a.G(B.b.aw(h*d+a1*c),0,255)
f=B.a.G(B.b.aw(f*d+a2*c),0,255)
e=B.a.G(B.b.aw(e*d+a3*c),0,255)}if(!(h>=0&&h<2048))return A.a(a0,h)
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
c9(a,b){a.n(255)
a.n(b&255)},
kH(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
for(s=b.a,r=s.$flags|0,q=0;q<64;++q){p=B.b.b3((B.j3[q]*a+50)/100)
if(p<1)p=1
else if(p>255)p=255
o=B.a6[q]
r&2&&A.b(s)
if(!(o<64))return A.a(s,o)
s[o]=p}for(r=b.b,o=r.$flags|0,n=0;n<64;++n){m=B.b.b3((B.eV[n]*a+50)/100)
if(m<1)m=1
else if(m>255)m=255
l=B.a6[n]
o&2&&A.b(r)
if(!(l<64))return A.a(r,l)
r[l]=m}for(o=b.c,l=o.$flags|0,k=b.d,j=k.$flags|0,i=0,h=0;h<8;++h)for(g=0;g<8;++g){if(!(i>=0&&i<64))return A.a(B.a6,i)
f=B.a6[i]
if(!(f<64))return A.a(s,f)
e=s[f]
d=B.bx[h]
c=B.bx[g]
l&2&&A.b(o)
o[i]=1/(e*d*c*8)
f=r[f]
j&2&&A.b(k)
k[i]=1/(f*d*c*8);++i}},
df(a,b){var s,r,q,p,o,n,m,l=t.L
l.a(a)
l.a(b)
l=new Int32Array(256)
s=new Uint8Array(256)
for(r=b.length,q=0,p=0,o=1;o<=16;++o){for(n=1;n<=a[o];++n){if(!(p>=0&&p<r))return A.a(b,p)
m=b[p]
if(!(m<256))return A.a(l,m)
l[m]=q
s[m]=o;++p;++q}q*=2}return new A.lO(l,s)},
kI(){var s,r,q
for(s=this.z,r=s.$flags|0,q=0;q<256;++q){r&2&&A.b(s)
s[q]=19595*q
s[q+256]=38470*q
s[q+512]=7471*q+32768
s[q+768]=-11059*q
s[q+1024]=-21709*q
s[q+1280]=32768*q+8421375
s[q+1536]=-27439*q
s[q+1792]=-5329*q}},
kk(d6,d7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5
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
m6(a,b){var s,r
if(b.gd3(0))return
s=A.a0(!1,8192)
b.b_(s)
r=J.C(B.d.gq(s.c),0,s.a)
this.c9(a,225)
a.a4(r.length+8)
a.K(1165519206)
a.a4(0)
a.a2(r)},
m4(a){var s,r,q
this.c9(a,219)
a.a4(132)
a.n(0)
for(s=this.a,r=0;r<64;++r)a.n(s[r])
a.n(1)
for(s=this.b,q=0;q<64;++q)a.n(s[q])},
m3(a){var s,r,q,p,o,n,m,l
this.c9(a,196)
a.a4(418)
a.n(0)
for(s=0;s<16;){++s
a.n(B.cg[s])}for(r=0;r<=11;++r)a.n(B.ak[r])
a.n(16)
for(q=0;q<16;){++q
a.n(B.bo[q])}for(p=0;p<=161;++p)a.n(B.bz[p])
a.n(1)
for(o=0;o<16;){++o
a.n(B.bL[o])}for(n=0;n<=11;++n)a.n(B.ak[n])
a.n(17)
for(m=0;m<16;){++m
a.n(B.bE[m])}for(l=0;l<=161;++l)a.n(B.bV[l])},
eh(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.kk(b,a0),c=e.y
for(s=c.$flags|0,r=0;r<64;++r){q=B.a6[r]
p=d[r]
s&2&&A.b(c)
if(!(q<64))return A.a(c,q)
c[q]=p}s=c[0]
o=s-a1
if(o===0)e.bR(a,a2.a[0],a2.b[0])
else{n=B.a.gep(o<0?-o:o)
q=a2.a
if(!(n>=0&&n<256))return A.a(q,n)
e.bR(a,q[n],a2.b[n])
e.bR(a,A.ro(o,n),n)}m=63
for(;;){if(!(m>0&&c[m]===0))break;--m}if(m===0){e.bR(a,a3.a[0],a3.b[0])
return s}for(q=a3.a,p=a3.b,l=1;l<=m;){k=l
for(;;){if(!(k>=0&&k<64))return A.a(c,k)
if(!(c[k]===0&&k<=m))break;++k}j=k-l
if(j>=16){i=B.a.j(j,4)
for(h=1;h<=i;++h)e.bR(a,q[240],p[240])
j&=15}g=c[k]
n=B.a.gep(g<0?-g:g)
f=(j<<4>>>0)+n
if(!(f>=0&&f<256))return A.a(q,f)
e.bR(a,q[f],p[f])
e.bR(a,g>0?g:g+B.a.V(1,n)-1,n)
l=k+1}if(m!==63)e.bR(a,q[0],p[0])
return s},
bR(a,b,c){var s,r,q=this
q.as=(B.a.V(q.as,c)|b)>>>0
q.at+=c
while(s=q.at,s>=8){s-=8
q.at=s
r=B.a.a1(q.as,s)&255
a.n(r)
if(r===255)a.n(0)}q.as=(q.as&B.a.V(1,s)-1)>>>0}}
A.lO.prototype={
gt(a){return this.b}}
A.kd.prototype={}
A.dM.prototype={
a8(){return"PngDisposeMode."+this.b}}
A.fb.prototype={
a8(){return"PngBlendMode."+this.b}}
A.fc.prototype={}
A.hz.prototype={}
A.cc.prototype={
a8(){return"PngFilterType."+this.b}}
A.hW.prototype={
sN(a){this.a=A.n(a)},
sJ(a){this.b=A.n(a)},
sO(a){this.w=t.gy.a(a)},
snc(a){this.x=t.T.a(a)},
$iN:1}
A.hA.prototype={}
A.k9.prototype={
aS(a){var s
if(a.length<8)return!1
for(s=0;s<8;++s)if(a[s]!==B.c3[s])return!1
return!0},
aL(a){return A.P(new A.kc(this,a),t._)},
l4(b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=A.v(b8,!0,b6,0)
b5.e=b7
s=b7.ad(8)
for(r=0;r<8;++r)if(J.d(s.a,s.d+r)!==B.c3[r])return b6
for(b7=b5.a,q=b7.cy,p=t.t,o=b7.db,n=t.L,m=b5.b,l=b7.ax;;){k=b5.e
j=k.d-k.b
i=k.l()
h=b5.e.av(4)
switch(h){case"tEXt":k=b5.e
g=k.aD(i)
k.d=k.d+(g.c-g.d)
f=g.X()
e=f.length
for(r=0;r<e;++r)if(f[r]===0){k=r+1
l.i(0,B.b3.cC(new Uint8Array(f.subarray(0,A.iK(0,r,e)))),B.b3.cC(new Uint8Array(f.subarray(k,A.iK(k,b6,e)))))
break}b5.e.d+=4
break
case"pHYs":k=b5.e
g=k.aD(i)
k.d=k.d+(g.c-g.d)
d=A.w(g,b6,0)
d.l()
d.l()
J.d(d.a,d.d++)
b5.e.d+=4
break
case"IHDR":k=b5.e
g=k.aD(i)
k.d=k.d+(g.c-g.d)
c=A.w(g,b6,0)
b=c.X()
b7.a=c.l()
k=c.l()
b7.b=k
A.ax(b7.a,k,m,!1)
b7.c=J.d(c.a,c.d++)
b7.d=J.d(c.a,c.d++)
J.d(c.a,c.d++)
b7.f=J.d(c.a,c.d++)
b7.r=J.d(c.a,c.d++)
k=b7.d
if(!(k===0||k===2||k===3||k===4||k===6))return b6
if(b7.f!==0)return b6
switch(k){case 0:if(!B.c.bH(A.j([1,2,4,8,16],p),b7.c))return b6
break
case 2:if(!B.c.bH(A.j([8,16],p),b7.c))return b6
break
case 3:if(!B.c.bH(A.j([1,2,4,8],p),b7.c))return b6
break
case 4:if(!B.c.bH(A.j([8,16],p),b7.c))return b6
break
case 6:if(!B.c.bH(A.j([8,16],p),b7.c))return b6
break}if(b5.e.l()!==A.bd(n.a(b),A.bd(new A.ai(h),0)))throw A.e(A.k("Invalid "+h+" checksum"))
break
case"PLTE":k=b5.e
g=k.aD(i)
k.d=k.d+(g.c-g.d)
b7.sO(g.X())
if(b5.e.l()!==A.bd(n.a(n.a(b7.w)),A.bd(new A.ai(h),0)))throw A.e(A.k("Invalid "+h+" checksum"))
break
case"tRNS":k=b5.e
g=k.aD(i)
k.d=k.d+(g.c-g.d)
b7.snc(g.X())
a=b5.e.l()
k=b7.x
k.toString
if(a!==A.bd(n.a(k),A.bd(new A.ai(h),0)))throw A.e(A.k("Invalid "+h+" checksum"))
break
case"IEND":b5.e.d+=4
break
case"gAMA":if(i!==4)throw A.e(A.k("Invalid gAMA chunk"))
b5.e.l()
b5.e.d+=4
break
case"IDAT":B.c.C(o,j)
k=b5.e
k.d=(k.d+=i)+4
break
case"acTL":b7.CW=b5.e.l()
b5.e.l()
b5.e.d+=4
break
case"fcTL":b5.e.l()
a0=b5.e.l()
a1=b5.e.l()
a2=b5.e.l()
a3=b5.e.l()
a4=b5.e.p()
a5=b5.e.p()
k=b5.e
a6=J.d(k.a,k.d++)
k=b5.e
a7=J.d(k.a,k.d++)
k=b7.a
if(a2+a0>k||a3+a1>b7.b)throw A.e(A.k("APNG frame "+a0+"x"+a1+" at "+a2+","+a3+" is outside the "+k+"x"+b7.b+" canvas"))
if(!(a6>=0&&a6<3))return A.a(B.bn,a6)
k=B.bn[a6]
if(!(a7>=0&&a7<2))return A.a(B.bM,a7)
a8=B.bM[a7]
B.c.C(q,new A.hz(A.j([],p),a0,a1,a2,a3,a4,a5,k,a8))
b5.e.d+=4
break
case"fdAT":b5.e.l()
B.c.C(B.c.gew(q).y,j)
k=b5.e
k.d=(k.d+=i-4)+4
break
case"bKGD":k=b7.d
if(k===3){k=b5.e
a9=J.d(k.a,k.d++);--i
b0=a9*3
k=b7.w
a8=k.length
if(!(b0>=0&&b0<a8))return A.a(k,b0)
b1=k[b0]
b2=b0+1
if(!(b2<a8))return A.a(k,b2)
b3=k[b2]
b2=b0+2
if(!(b2<a8))return A.a(k,b2)
b4=k[b2]
k=b7.x
if(k!=null){k=B.d.bH(k,a9)?0:255
a8=new Uint8Array(4)
a8[0]=b1
a8[1]=b3
a8[2]=b4
a8[3]=k
b7.z=new A.cv(a8)}else{k=new Uint8Array(3)
k[0]=b1
k[1]=b3
k[2]=b4
b7.z=new A.ei(k)}}else if(k===0||k===4){b5.e.p()
i-=2}else if(k===2||k===6){k=b5.e
k.p()
k.p()
k.p()
i-=24}if(i>0)b5.e.d+=i
b5.e.d+=4
break
case"iCCP":b7.Q=b5.e.d6()
k=b5.e
J.d(k.a,k.d++)
k=b7.Q
a8=b5.e
g=a8.aD(i-(k.length+2))
a8.d=a8.d+(g.c-g.d)
b7.at=g.X()
b5.e.d+=4
break
case"cICP":k=b5.e
a8=k.d
if(i===4){b2=k.a
k.d=a8+1
J.d(b2,a8)
a8=b5.e
J.d(a8.a,a8.d++)
a8=b5.e
J.d(a8.a,a8.d++)
a8=b5.e
J.d(a8.a,a8.d++)}else k.d=a8+i
b5.e.d+=4
break
default:k=b5.e
k.d=(k.d+=i)+4
break}if(h==="IEND")break
k=b5.e
if(k.d>=k.c)return b6}return b7},
an(a){return A.P(new A.ka(this,a),t.H)},
l3(c4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=null,b9=b7.a,c0=b9.a,c1=b9.b,c2=b9.cy,c3=c2.length
if(c3===0||c4===0){m=A.j([],t.h)
c2=b9.db
l=c2.length
for(c3=t.L,k=0,j=0;j<l;++j){i=b7.e
i===$&&A.c("_input")
if(!(j<c2.length))return A.a(c2,j)
i.d=c2[j]
h=i.l()
g=b7.e.av(4)
i=b7.e
f=i.aD(h)
i.d=i.d+(f.c-f.d)
e=f.X()
k+=e.length
B.c.C(m,e)
if(b7.e.l()!==A.bd(c3.a(e),A.bd(new A.ai(g),0)))throw A.e(A.k("Invalid "+g+" checksum"))}d=new Uint8Array(k)
for(c2=m.length,c=0,b=0;b<m.length;m.length===c2||(0,A.L)(m),++b){e=m[b]
B.d.dN(d,c,e)
c+=e.length}}else{if(c4>=c3)throw A.e(A.k("Invalid Frame Number: "+c4))
if(!(c4<c3))return A.a(c2,c4)
a=c2[c4]
c0=a.b
c1=a.c
A.ax(c0,c1,b7.b,!1)
m=A.j([],t.h)
for(c2=a.y,k=0,j=0;j<c2.length;++j){c3=b7.e
c3===$&&A.c("_input")
c3.d=c2[j]
h=c3.l()
c3=b7.e
c3.av(4)
c3.d+=4
c3=b7.e
f=c3.aD(h-4)
c3.d=c3.d+(f.c-f.d)
e=f.X()
k+=e.length
B.c.C(m,e)}d=new Uint8Array(k)
for(c2=m.length,c=0,b=0;b<m.length;m.length===c2||(0,A.L)(m),++b){e=m[b]
B.d.dN(d,c,e)
c+=e.length}}c2=b9.d
a0=1
if(!(c2===3))if(!(c2===0)){if(c2===4)c2=2
else c2=c2===6?4:3
a0=c2}c2=A.p9(d)
s=A.oy(new A.eD(c2,B.T,!0,B.b0))
b7.d=b7.c=0
a1=b8
if(b9.d===3){c2=b9.w
if(c2!=null){c3=c2.length
a2=c3/3|0
a3=b9.x
i=a3!=null
a4=i?a3.length:0
a5=i?4:3
a1=new A.aW(new Uint8Array(a2*a5),a2,a5)
for(i=a5===4,j=0,a6=0;j<a2;++j,a6+=3){if(i&&j<a4){if(!(j<a3.length))return A.a(a3,j)
a7=a3[j]}else a7=255
if(!(a6<c3))return A.a(c2,a6)
a8=c2[a6]
a9=a6+1
if(!(a9<c3))return A.a(c2,a9)
a9=c2[a9]
b0=a6+2
if(!(b0<c3))return A.a(c2,b0)
a1.bj(j,a8,a9,c2[b0],a7)}}}if(b9.d===0&&b9.x!=null&&a1==null&&b9.c<=8){a3=b9.x
b1=a3.length
c2=b9.c
a2=B.a.V(1,c2)
c3=a2*4
i=new Uint8Array(c3)
a1=new A.aW(i,a2,4)
if(c2===1)b2=255
else if(c2===2)b2=85
else{c2=c2===4?17:1
b2=c2}for(j=0;j<a2;++j){b3=j*b2
a1.bj(j,b3,b3,b3,255)}for(j=0;j<b1;j+=2){c2=a3[j]
a8=j+1
if(!(a8<b1))return A.a(a3,a8)
b4=(c2&255)<<8|a3[a8]&255
if(b4<a2){c2=b4*4+3
if(!(c2<c3))return A.a(i,c2)
i[c2]=0}}}c2=b9.c
if(c2===1)b5=B.A
else if(c2===2)b5=B.w
else{if(c2===4)c3=B.B
else c3=c2===16?B.n:B.e
b5=c3}c3=b9.d
if(c3===0&&b9.x!=null&&c2>8)a0=4
r=A.V(b8,b8,b5,0,B.j,c1,b8,0,c3===2&&b9.x!=null?4:a0,a1,B.e,c0,!1)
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
b7.ci(s,r,0,0,8,8,c2,B.b.j(c3+7,3))
c3=o
if(typeof c3!=="number")return c3.ak()
c3=B.b.j(c3+3,3)
c2=n
if(typeof c2!=="number")return c2.ak()
b7.ci(s,r,4,0,8,8,c3,B.b.j(c2+7,3))
c2=o
if(typeof c2!=="number")return c2.ak()
c2=B.b.j(c2+3,2)
c3=n
if(typeof c3!=="number")return c3.ak()
b7.ci(s,r,0,4,4,8,c2,B.b.j(c3+3,3))
c3=o
if(typeof c3!=="number")return c3.ak()
c3=B.b.j(c3+1,2)
c2=n
if(typeof c2!=="number")return c2.ak()
b7.ci(s,r,2,0,4,4,c3,B.b.j(c2+3,2))
c2=o
if(typeof c2!=="number")return c2.ak()
c2=B.b.j(c2+1,1)
c3=n
if(typeof c3!=="number")return c3.ak()
b7.ci(s,r,0,2,2,4,c2,B.b.j(c3+1,2))
c3=o
if(typeof c3!=="number")return c3.aK()
c3=B.b.j(c3,1)
c2=n
if(typeof c2!=="number")return c2.ak()
b7.ci(s,r,1,0,2,2,c3,B.b.j(c2+1,1))
c2=n
if(typeof c2!=="number")return c2.aK()
b7.ci(s,r,0,1,1,2,o,B.b.j(c2,1))}else b7.l9(s,r)
s.ad(1).X()}catch(b6){c2=A.aO(b6)
if(c2 instanceof A.ef)return b8
else if(c2 instanceof A.bv)return b8
else if(c2 instanceof A.iz)return b8
else throw b6}finally{s.hF()
b9.sN(q)
b9.sJ(p)}c2=b9.at
if(c2!=null)r.c=new A.bI(b9.Q,B.aI,c2)
b9=b9.ax
if(b9.a!==0)r.mb(b9)
return r},
bg(a,b){return A.P(new A.kb(this,t.D.a(a),b),t.H)},
l2(a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=null
if(a.aL(a1)==null)return a0
s=a.a
r=s.cy
q=r.length
if(q===0||a2!=null)return a.an(a2==null?0:a2)
p=Math.min(s.CW,q)
new A.bP(a.b,"Animation frames").cV(0,s.a,s.b,p)
for(q=t.g,o=a0,n=o,m=0;m<p;++m){if(!(m<r.length))return A.a(r,m)
a2=r[m]
l=a.an(m)
if(l==null)continue
if(n==null||o==null){n=l.dC(l.gae())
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
i=i===(h==null?0:h)&&a2.d===0&&a2.e===0&&a2.x===B.cl}else i=!1
if(i){k=a2.f
l.y=B.b.h((k===0||a2.r===0?0:k/a2.r)*1000)
n.aX(l)
o=l
continue}c=n.x
if(c===$)c=n.x=A.j([],q)
if(!(k<c.length))return A.a(c,k)
o=A.aL(c[k],!1,!1)
b=j.w
if(b===B.cn){k=j.d
i=j.e
h=s.z
if(h==null){h=new Uint8Array(4)
g=new A.cv(h)
h[0]=0
h[1]=0
h[2]=0
h[3]=0
h=g}A.pN(o,!1,h,k,k+j.b-1,i,i+j.c-1)}else if(b===B.co&&m>1){k=m-2
c=n.x
if(c===$)c=n.x=A.j([],q)
if(!(k>=0&&k<c.length))return A.a(c,k)
i=j.d
h=j.e
g=j.b
f=j.c
o=A.nE(o,c[k],B.aC,f,g,i,h,f,g,i,h)}k=a2.f
o.y=B.b.h((k===0||a2.r===0?0:k/a2.r)*1000)
k=a2.x===B.cm?B.aC:B.ac
o=A.nE(o,l,k,a0,a0,a2.d,a2.e,a0,a0,a0,a0)
n.aX(o)}return n},
gef(){var s=this.a.d
if(s===4)s=2
else if(s===2)s=3
else s=s===6?4:1
return s},
ci(a,b,a0,a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
if(a4===0||a5===0)return
s=c.gef()
r=c.a.c
q=s*r
p=B.a.j(q+7,3)
o=B.a.T(q*a4+7,8)
n=r===8||r===16
m=A.j([0,0,0,0],t.t)
for(l=a1,k=null,j=null,i=0;i<a5;++i,l+=a3,++c.f,j=g){s=a.F()
h=s<5?B.c0[s]:A.a1(B.ae)
g=a.ad(o).X()
s=g.length
if(s!==o)throw A.e(B.ae)
c.hc(h,p,g,j)
if(n){c.hn(g,b,l,a0,a2,a4)
continue}c.d=c.c=0
f=new A.ac(g,0,Math.min(s,s),0,!0)
for(e=a0,d=0;d<a4;++d,e+=a2){c.fV(f,m)
s=b.a
k=s==null?null:s.S(e,l,k)
if(k==null)k=new A.E()
c.h2(k,m)}}},
l9(a,a0){var s,r,q,p,o,n,m,l=this,k=l.gef(),j=l.a,i=j.c,h=k*i,g=j.a,f=j.b,e=B.a.T(g*h+7,8),d=B.a.j(h+7,3),c=i===8||i===16,b=A.j([0,0,0,0],t.t)
k=a0.a
s=k.gI(k)
s.E()
for(r=null,q=0;q<f;++q,r=o){k=a.F()
p=k<5?B.c0[k]:A.a1(B.ae)
o=a.ad(e).X()
k=o.length
if(k!==e)throw A.e(B.ae)
l.hc(p,d,o,r)
if(c){l.hn(o,a0,q,0,1,g)
continue}l.d=l.c=0
n=new A.ac(o,0,Math.min(k,k),0,!0)
for(m=0;m<g;++m){l.fV(n,b)
l.h2(s.gR(),b)
s.E()}}},
hn(a2,a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this.gef(),b=a3.a,a=b.c,a0=this.a,a1=a0.x
if(a0.c===8){s=J.M(b.gq(b))
r=a4*a3.a.gaA()+a5*a
q=a6*a
if(a===c){if(a6===1){B.d.ap(s,r,r+a7*c,a2)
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
s[k]=d}return}s=t.iI.a(b).d
r=(a4*a3.gN()+a5)*a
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
hc(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=c.length,f=b<g?b:g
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
bz(a,b){var s,r,q,p,o,n=this
if(b===0)return 0
if(b===8)return a.F()
if(b===16)return a.p()
for(s=a.c;r=n.d,r<b;){r=a.d
if(r>=s)throw A.e(A.k("Invalid PNG data."))
q=a.a
a.d=r+1
p=J.d(q,r)
r=n.d
n.c=B.a.V(p,r)
n.d=r+8}if(b===1)o=1
else if(b===2)o=3
else{if(b===4)s=15
else s=0
o=s}s=r-b
r=B.a.a1(n.c,s)
n.d=s
return r&o},
fV(a,b){var s,r,q=this
t.L.a(b)
s=q.a
r=s.d
switch(r){case 0:B.c.i(b,0,q.bz(a,s.c))
return
case 2:B.c.i(b,0,q.bz(a,s.c))
B.c.i(b,1,q.bz(a,s.c))
B.c.i(b,2,q.bz(a,s.c))
return
case 3:B.c.i(b,0,q.bz(a,s.c))
return
case 4:B.c.i(b,0,q.bz(a,s.c))
B.c.i(b,1,q.bz(a,s.c))
return
case 6:B.c.i(b,0,q.bz(a,s.c))
B.c.i(b,1,q.bz(a,s.c))
B.c.i(b,2,q.bz(a,s.c))
B.c.i(b,3,q.bz(a,s.c))
return}throw A.e(A.k("Invalid color type: "+r+"."))},
h2(a,b){var s,r,q,p,o,n,m,l,k,j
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
a.aq(p,p,p,p!==((q&255)<<8|r&255)?a.gH():0)
return}a.aJ(b[0],0,0)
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
if(o!==((q&255)<<8|m&255)||p!==((l&255)<<8|k&255)||n!==((j&255)<<8|s&255)){a.aq(o,p,n,a.gH())
return}}a.aJ(o,p,n)
return
case 3:a.sW(b[0])
return
case 4:a.aq(b[0],0,0,b[1])
return
case 6:a.aq(b[0],b[1],b[2],b[3])
return}throw A.e(A.k("Invalid color type: "+r+"."))}}
A.kc.prototype={
$0(){return this.a.l4(this.b)},
$S:5}
A.ka.prototype={
$0(){return this.a.l3(this.b)},
$S:1}
A.kb.prototype={
$0(){return this.a.l2(this.b,this.c)},
$S:1}
A.iz.prototype={}
A.hV.prototype={
a8(){return"PngFilter."+this.b}}
A.hU.prototype={
aX(a){var s,r,q,p,o,n,m=this,l=8192,k={}
if(!(a.gb5()&&a.gL()!==B.n))s=a.gaO()<8&&!a.gaz()&&a.gae()>1
else s=!0
if(s)a=a.aI(B.e)
if(m.w==null){s=A.a0(!0,l)
m.w=s
s.a2(A.j([137,80,78,71,13,10,26,10],t.t))
r=A.a0(!0,l)
r.K(a.gN())
r.K(a.gJ())
r.n(a.gaO())
if(a.gaz())s=3
else if(a.gae()===1)s=0
else if(a.gae()===2)s=4
else s=a.gae()===3?2:6
r.n(s)
r.n(0)
r.n(0)
r.n(0)
s=m.w
s.toString
m.bA(s,"IHDR",J.C(B.d.gq(r.c),0,r.a))
s=a.c
if(s!=null){r=A.a0(!0,l)
r.a2(new A.ai(A.rR(s.a)))
r.n(0)
r.n(0)
r.a2(s.mi())
s=m.w
s.toString
m.bA(s,"iCCP",J.C(B.d.gq(r.c),0,r.a))}if(a.gaz()){s=m.a
if(s!=null){s=s.a
s===$&&A.c("palette")
m.hm(s)}else{s=a.a
s=s==null?null:s.gO()
s.toString
m.hm(s)}}if(m.r){r=A.a0(!0,l)
s=m.e
s===$&&A.c("_frames")
r.K(s)
r.K(m.c)
s=m.w
s.toString
m.bA(s,"acTL",J.C(B.d.gq(r.c),0,r.a))}}s=a.d
if(s!=null)for(s=new A.Y(s,s.r,s.e,A.m(s).m("Y<1>"));s.E();){q=s.d
p=a.d.k(0,q)
p.toString
r=new A.hQ(!0,new Uint8Array(8192))
r.a2(B.b4.cA(q))
r.n(0)
r.a2(B.b4.cA(p))
q=m.w
q.toString
m.bA(q,"tEXt",J.C(B.d.gq(r.c),0,r.a))}if(m.r){r=A.a0(!0,l)
r.K(m.f)
r.K(a.gN())
r.K(a.gJ())
r.K(0)
r.K(0)
r.a4(a.y)
r.a4(1000)
r.n(1)
r.n(0)
s=m.w
s.toString
m.bA(s,"fcTL",J.C(B.d.gq(r.c),0,r.a));++m.f}o=m.f<=1
n=o?0:4
r=new Uint8Array(n+65536)
k.a=n
k.b=0
s=new A.kf(k,m,o,r,n)
q=new A.ke(k,r,s)
p=A.a0(!1,(a.a.gaA()+1)*a.gJ())
m.km(0,a,new A.kd(null,q,p))
q.$1(B.b5.hQ(t.L.a(J.C(B.d.gq(p.c),0,p.a)),null,15))
if(k.a>n||k.b===0)s.$0()},
dD(){var s,r=this,q=r.w
if(q==null)return null
r.bA(q,"IEND",A.j([],t.t))
r.f=0
q=r.w
s=J.C(B.d.gq(q.c),0,q.a)
r.w=null
return s},
hP(a,b){var s,r,q,p,o,n,m=this
A.ck(a)
if(a.gai().length<=1||b){m.e=1
m.r=!1
m.aX(a)}else{s=a.gai().length
m.e=s
m.r=s>1
m.c=a.r
if(a.gaz()){r=A.n1(a,256,10)
m.a=r
for(s=a.gai(),q=s.length,p=0;p<s.length;s.length===q||(0,A.L)(s),++p){o=s[p]
if(o!==a)r.hr(o)}}for(s=a.gai(),q=s.length,p=0;p<s.length;s.length===q||(0,A.L)(s),++p){o=s[p]
n=m.a
if(n!=null)m.aX(n.eC(o))
else m.aX(o)}}s=m.dD()
s.toString
return s},
bV(a){return this.hP(a,!1)},
hm(a){var s,r,q,p=this
if(a.gL()===B.e&&a.b===3&&a.a===256){s=p.w
s.toString
p.bA(s,"PLTE",J.C(a.gq(a),0,null))}else{s=a.a
r=A.a0(!0,s*3)
for(q=0;q<s;++q){r.n(B.b.h(a.aW(q)))
r.n(B.b.h(a.aU(q)))
r.n(B.b.h(a.aT(q)))}s=p.w
s.toString
p.bA(s,"PLTE",J.C(B.d.gq(r.c),0,r.a))}if(a.b===4){s=a.a
r=A.a0(!0,s)
for(q=0;q<s;++q)r.n(B.b.h(a.b1(q)))
s=p.w
s.toString
p.bA(s,"tRNS",J.C(B.d.gq(r.c),0,r.a))}},
bA(a,b,c){t.L.a(c)
a.K(c.length)
a.a2(new A.ai(b))
a.a2(c)
a.K(A.bd(c,A.bd(new A.ai(b),0)))},
km(a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a9.gaz()?B.lq:B.lr,a0=a9.gq(0),a1=a9.a.gaA(),a2=a9.gaz()?1:a9.gae(),a3=B.a.j(a2*a9.gaO()+7,3),a4=a9.gaO()+7>>>3,a5=new Uint8Array(a1),a6=[a5,new Uint8Array(a1)],a7=a6[1]
a5=a1+1
s=new Uint8Array(a5)
r=a.a
if(0>=a5)return A.a(s,0)
s[0]=r
q=b0.c
p=a4>1
o=J.bs(a0)
n=a6.length
m=a4-1
l=0
k=0
for(;;){j=a9.a
j=j==null?null:j.b
if(!(k<(j==null?0:j)))break
i=o.cX(a0,l,a1)
j=k&1
if(!(j<n))return A.a(a6,j)
h=a6[j]
if(p)for(j=i.length,g=h.$flags|0,f=0;f<a1;f+=a4)for(e=m,d=0;d<a4;++d,--e){c=f+d
b=f+e
if(!(b>=0&&b<j))return A.a(i,b)
b=i[b]
g&2&&A.b(h)
if(!(c<h.length))return A.a(h,c)
h[c]=b}else B.d.ap(h,0,a1,i)
switch(r){case 0:B.d.ap(s,1,a5,h)
break
case 1:A.rP(h,a3,s)
break
case 2:A.rQ(h,a7,s)
break
case 3:A.rN(h,a7,a3,s)
break
case 4:A.rO(h,a7,a3,s)
break}q.a2(s);++k
l+=a1
a7=h}}}
A.kf.prototype={
$0(){var s,r,q=this,p=q.b,o=q.d,n=q.a
if(q.c){s=p.w
s.toString
p.bA(s,"IDAT",J.C(B.d.gq(o),0,n.a))}else{s=p.f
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
p.bA(s,"fdAT",J.C(B.d.gq(o),0,n.a))}n.a=q.e;++n.b},
$S:3}
A.ke.prototype={
$1(a){var s,r,q,p,o,n,m,l
for(s=a.length,r=this.a,q=this.b,p=q.length,o=this.c,n=0;n<s;){m=r.a
l=Math.min(s-n,p-m)
B.d.ac(q,m,m+l,a,n)
n+=l
if((r.a+=l)===p)o.$0()}},
$S:29}
A.cd.prototype={
a8(){return"PnmFormat."+this.b}}
A.ce.prototype={}
A.kg.prototype={
aS(a){var s
this.b=A.v(a,!1,null,0)
s=this.dn()
if(s==="P1"||s==="P2"||s==="P5"||s==="P3"||s==="P6")return!0
return!1},
bg(a,b){return A.P(new A.kj(this,a,b),t.H)},
l5(a,b){if(this.aL(a)==null)return null
return this.an(0)},
aL(a){return A.P(new A.kk(this,a),t._)},
l7(a){var s,r,q,p=this
p.b=A.v(a,!1,null,0)
s=p.dn()
if(s==="P1"){r=p.a=new A.ce(B.a9)
r.e=B.cp}else if(s==="P2"){r=p.a=new A.ce(B.a9)
r.e=B.cq}else if(s==="P5"){r=p.a=new A.ce(B.a9)
r.e=B.aS}else if(s==="P3"){r=p.a=new A.ce(B.a9)
r.e=B.cr}else if(s==="P6"){r=p.a=new A.ce(B.a9)
r.e=B.aT}else return p.b=null
r.a=p.cP()
r=p.a
r.toString
r.b=p.cP()
r=p.a
q=r.a
if(q<1||r.b<1)return p.a=p.b=null
A.ax(q,r.b,p.d,!1)
return p.a},
an(a){return A.P(new A.ki(this,a),t.H)},
l6(a){var s,r,q,p,o,n=this,m=null,l=n.a
if(l==null)return m
s=l.e
if(s===B.cp){n.dT(1)
s=l.a
r=A.V(m,m,B.A,0,B.j,l.b,m,0,1,m,B.e,s,!1)
for(l=r.a,l=l.gI(l);l.E();){q=l.gR()
if(n.dn()==="1")q.aJ(1,1,1)
else q.aJ(0,0,0)}return r}else if(s===B.cq||s===B.aS){p=n.cP()
if(p===0)return m
n.dT(1)
l=n.a
s=l.a
l=l.b
r=A.V(m,m,n.hU(p),0,B.j,l,m,0,1,m,B.e,s,!1)
for(l=r.a,l=l.gI(l);l.E();){q=l.gR()
o=n.dt(n.a.e,p)
q.aJ(o,o,o)}return r}else if(s===B.cr||s===B.aT){p=n.cP()
if(p===0)return m
n.dT(3)
l=n.a
s=l.a
l=l.b
r=A.V(m,m,n.hU(p),0,B.j,l,m,0,3,m,B.e,s,!1)
for(l=r.a,l=l.gI(l);l.E();)l.gR().aJ(n.dt(n.a.e,p),n.dt(n.a.e,p),n.dt(n.a.e,p))
return r}return m},
dT(a){var s,r=this.a,q=r.a
r=r.b
s=this.b
if(s.c-s.d+this.c.gt(0)<q*r*a)throw A.e(A.k("Truncated PNM data"))},
hU(a){if(a>255)return B.n
if(a>15)return B.e
if(a>3)return B.B
if(a>1)return B.w
return B.A},
dt(a,b){if(a===B.aS||a===B.aT)return this.b.F()
return this.cP()},
cP(){var s,r,q=this.dn()
if(J.be(q)===0)return 0
try{s=A.wi(q)
return s}catch(r){return 0}},
dn(){var s,r,q,p,o=this.b
if(o==null)return""
s=this.c
if(!s.gd3(0))return s.i5()
r=B.m.ib(o.n1())
if(r.length===0)return""
while(B.m.eM(r,"#"))r=B.m.ib(this.b.i2(70))
o=t.no
q=A.t(new A.dc(A.j(r.split(" "),t.s),t.gS.a(new A.kh()),o),o.m("f.E"))
for(o=q.length,p=0;p<o;++p)if(B.m.eM(q[p],"#")){B.c.st(q,p)
break}s.ck(0,q)
if(s.b===s.c)return""
return s.i5()}}
A.kj.prototype={
$0(){return this.a.l5(this.b,this.c)},
$S:1}
A.kk.prototype={
$0(){return this.a.l7(this.b)},
$S:5}
A.ki.prototype={
$0(){return this.a.l6(this.b)},
$S:1}
A.kh.prototype={
$1(a){return A.bD(a)!==""},
$S:30}
A.hY.prototype={
smG(a){t.T.a(a)},
siv(a){t.T.a(a)},
sn3(a){t.T.a(a)},
sn4(a){t.T.a(a)}}
A.hZ.prototype={
sbS(a){t.T.a(a)},
sbX(a){t.T.a(a)}}
A.bz.prototype={}
A.i1.prototype={
sbS(a){t.T.a(a)},
sbX(a){t.T.a(a)}}
A.i2.prototype={
sbS(a){t.T.a(a)},
sbX(a){t.T.a(a)}}
A.i5.prototype={
sbS(a){t.T.a(a)},
sbX(a){t.T.a(a)}}
A.i6.prototype={
sbS(a){t.T.a(a)},
sbX(a){t.T.a(a)}}
A.fe.prototype={}
A.i4.prototype={}
A.kl.prototype={
iV(a){var s,r,q,p,o=this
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
A.d6.prototype={
i1(a,b,c,d,e,f,g){if(a.c-a.d<2)return
if(e==null)e=a.p()
switch(e){case 0:d.toString
this.lA(a,b,c,d)
break
case 1:if(f==null)f=this.lx(a,c)
d.toString
this.lz(a,b,c,d,f,g)
break
default:throw A.e(A.k("Unsupported compression: "+e))}},
n0(a,b,c,d){return this.i1(a,b,c,d,null,null,0)},
lx(a,b){var s,r,q=new Uint16Array(b)
for(s=0;s<b;++s){r=a.p()
if(!(s<b))return A.a(q,s)
q[s]=r}return q},
lA(a,b,c,d){var s,r=b*c
if(d===16)r*=2
if(r>a.c-a.d){s=new Uint8Array(r)
this.c=s
B.d.a9(s,0,r,255)
return}this.c=a.ad(r).X()},
lz(a,b,c,d,e,f){var s,r,q,p,o,n,m,l=b*c
if(d===16)l*=2
s=new Uint8Array(l)
this.c=s
r=f*c
q=e.length
if(r>=q){B.d.a9(s,0,l,255)
return}for(p=0,o=0;o<c;++o,r=n){n=r+1
if(!(r>=0&&r<q))return A.a(e,r)
m=a.aD(e[r])
a.d=a.d+(m.c-m.d)
s=this.c
s.toString
this.jW(m,s,p)
p+=b}},
jW(a,b,c){var s,r,q,p,o,n,m,l
for(s=a.c,r=b.length;q=a.d,q<s;){p=a.a
a.d=q+1
q=J.d(p,q)
p=$.az()
p.$flags&2&&A.b(p)
p[0]=q
q=$.aI()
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
A.bn.prototype={
a8(){return"PsdColorMode."+this.b}}
A.i_.prototype={
gmf(){var s=this.e
s===$&&A.c("channels")
return s},
iW(a,b){var s,r,q=this
q.as=A.v(a,!0,null,0)
q.le()
if(q.c!==943870035)return
s=q.as.l()
q.as.ad(s)
s=q.as.l()
q.ax=q.as.ad(s)
s=q.as.l()
q.ay=q.as.ad(s)
r=q.as
q.ch=r.ad(r.c-r.d)},
bU(){var s,r=this
if(r.c===943870035){s=r.as
s===$&&A.c("_input")
s=s==null}else s=!0
if(s)return!1
A.ax(r.a,r.b,r.CW,!1)
s=r.e
s===$&&A.c("channels")
if(s<1||s>56)throw A.e(A.k("Invalid number of PSD channels: "+r.gmf()))
r.lv()
r.lw()
r.ly()
r.ch=r.ay=r.ax=r.as=null
return!0},
mq(){if(!this.bU())return null
return this.n6()},
n6(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this,a1=null,a2=a0.y
if(a2!=null)return a2
a2=a0.a
a2=A.V(a1,a1,B.e,0,B.j,a0.b,a1,0,4,a1,B.e,a2,!1)
a0.y=a2
a2.cl(0)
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
if(g==null)g=new A.E()
f=B.b.h(g.gu())
e=B.b.h(g.gA())
d=B.b.h(g.gB())
c=B.b.h(g.gv())
j.toString
if(j>=0&&j<a0.a&&q&&m<a0.b){h=r.b
h.toString
b=a0.y.a
a=b==null?a1:b.S(h+i,k,a1)
if(a==null)a=new A.E()
a0.j8(B.b.h(a.gu()),B.b.h(a.gA()),B.b.h(a.gB()),B.b.h(a.gv()),f,e,d,c,o,p,a)}++i;++j}++l;++m}}a2=a0.y
a2.toString
return a2},
j8(a,b,c,d,e,f,g,h,i,j,k){var s,r,q,p,o,n=h/255*j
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
case 1768188278:p=A.kq(a,e)
q=A.kq(b,f)
r=A.kq(c,g)
s=h
break
case 1818391150:p=A.ks(a,e)
q=A.ks(b,f)
r=A.ks(c,g)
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
case 1935897198:p=A.nf(a,e)
q=A.nf(b,f)
r=A.nf(c,g)
s=h
break
case 1684633120:p=A.kr(a,e)
q=A.kr(b,f)
r=A.kr(c,g)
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
case 1870030194:p=A.nd(a,e,d,h)
q=A.nd(b,f,d,h)
r=A.nd(c,g,d,h)
s=h
break
case 1934387572:p=A.ng(a,e)
q=A.ng(b,f)
r=A.ng(c,g)
s=h
break
case 1749838196:p=A.nb(a,e)
q=A.nb(b,f)
r=A.nb(c,g)
s=h
break
case 1984719220:p=A.nh(a,e)
q=A.nh(b,f)
r=A.nh(c,g)
s=h
break
case 1816947060:p=A.nc(a,e)
q=A.nc(b,f)
r=A.nc(c,g)
s=h
break
case 1884055924:p=A.ne(a,e)
q=A.ne(b,f)
r=A.ne(c,g)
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
case 1936553316:p=A.na(a,e)
q=A.na(b,f)
r=A.na(c,g)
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
k.su(B.b.h(a*o+p*n))
k.sA(B.b.h(b*o+q*n))
k.sB(B.b.h(c*o+r*n))
k.sv(B.b.h(d*o+s*n))},
le(){var s,r,q=this,p=q.as
p===$&&A.c("_input")
q.c=p.l()
p=q.as.p()
q.d=p
if(p!==1){q.c=0
return}s=q.as.ad(6)
for(r=0;r<6;++r)if(J.d(s.a,s.d+r)!==0){q.c=0
return}q.e=q.as.p()
q.b=q.as.l()
q.a=q.as.l()
q.f=q.as.p()
p=q.as.p()
if(!(p<8))return A.a(B.ce,p)
q.r=B.ce[p]},
lv(){var s,r,q,p,o,n,m=this,l=m.ax
l.d=l.b
for(l=m.z;s=m.ax,s.d<s.c;){r=s.l()
q=m.ax.p()
s=m.ax
p=J.d(s.a,s.d++)
m.ax.av(p)
if((p&1)===0)++m.ax.d
p=m.ax.l()
s=m.ax
o=s.aD(p)
n=s.d+(o.c-o.d)
s.d=n
if((p&1)===1)s.d=n+1
if(r===943868237)l.i(0,q,new A.i0())}},
lw(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c="channels",b=d.ay
b.d=b.b
s=b.l()
if((s&1)!==0)++s
r=d.ay.ad(s)
b=d.w
B.c.cl(b)
if(s>0){q=r.p()
p=$.ay()
p.$flags&2&&A.b(p)
p[0]=q
q=$.aH()
if(0>=q.length)return A.a(q,0)
o=q[0]
if(o<0)o=-o
for(q=t.N,p=t.mi,n=t.k9,m=t.na,l=0;l<o;++l){k=new A.i3(A.I(q,p),A.j([],n),A.j([],m))
k.iX(r)
B.c.C(b,k)}}q=d.CW
j=new A.bP(q,"Animation frames")
i=d.f===16?2:1
p=d.a
n=d.b
m=d.e
m===$&&A.c(c)
h=p*n*m*i
for(p=b.length,g=0;g<b.length;b.length===p||(0,A.L)(b),++g){k=b[g]
n=k.e
n===$&&A.c("width")
m=k.f
m===$&&A.c("height")
A.ax(n,m,q,!0)
j.eo(0,k.e,k.f)
m=k.e
n=k.f
f=k.as
f===$&&A.c(c)
h+=m*n*f.length*i}if(h>Math.max(128*d.at,16777216))throw A.e(A.k("PSD data is too small for its size"))
for(l=0;l<b.length;++l)b[l].mY(r,d)
s=d.ay.l()
e=d.ay.ad(s)
if(s>0){e.p()
e.p()
e.p()
e.p()
e.p()
e.p()
e.F()}},
ly(){var s,r,q,p,o,n,m=this,l="channels",k=m.ch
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
n=new A.d6(n)
n.i1(r,m.a,m.b,m.f,s,p,o)
B.c.C(k,n);++o}m.y=A.oU(m.r,m.f,m.a,m.b,m.x)},
$iN:1}
A.i0.prototype={}
A.i3.prototype={
iX(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=a4.l(),a3=$.U()
a3.$flags&2&&A.b(a3)
a3[0]=a2
a2=$.ab()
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
a3=$.ay()
a3.$flags&2&&A.b(a3)
a3[0]=a2
a2=$.aH()
if(0>=a2.length)return A.a(a2,0)
q=a2[0]
a4.l()
B.c.C(a1.as,new A.d6(q))}p=a4.l()
if(p!==943868237)throw A.e(A.k("Invalid PSD layer signature: "+B.a.dI(p,16)))
a1.r=a4.l()
a1.w=a4.F()
a4.F()
a1.y=a4.F()
if(a4.F()!==0)throw A.e(A.k("Invalid PSD layer data"))
o=a4.l()
n=a4.ad(o)
if(o>0){o=n.l()
if(o>0){m=n.ad(o)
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
if(o>0)new A.kl().iV(n.ad(o))
o=n.F()
n.av(o)
l=4-B.a.a6(o,4)-1
if(l>0)n.d+=l
for(a2=n.c,a3=a1.ay,k=a1.cy,j=t.t,i=t.dM;n.d<a2;){p=n.l()
if(p!==943868237)throw A.e(A.k("PSD invalid signature for layer additional data: "+B.a.dI(p,16)))
h=n.av(4)
o=n.l()
g=n.aD(o)
f=n.d+(g.c-g.d)
n.d=f
if((o&1)===1)n.d=f+1
a3.i(0,h,A.t3(h,g))
if(h==="lrFX"){e=A.w(i.a(a3.k(0,"lrFX")).b,null,0)
e.p()
d=e.p()
for(c=0;c<d;++c){e.av(4)
b=e.av(4)
a=e.l()
if(b==="dsdw"){a0=new A.hZ()
B.c.C(k,a0)
a0.a=e.l()
e.l()
e.l()
e.l()
e.l()
a0.sbS(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
e.av(8)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
a0.sbX(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))}else if(b==="isdw"){a0=new A.i2()
B.c.C(k,a0)
a0.a=e.l()
e.l()
e.l()
e.l()
e.l()
a0.sbS(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
e.av(8)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
a0.sbX(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))}else if(b==="oglw"){a0=new A.i5()
B.c.C(k,a0)
a0.a=e.l()
e.l()
e.l()
a0.sbS(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
e.av(8)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
if(a0.a===2)a0.sbX(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))}else if(b==="iglw"){a0=new A.i1()
B.c.C(k,a0)
a0.a=e.l()
e.l()
e.l()
a0.sbS(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
e.av(8)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
if(a0.a===2){J.d(e.a,e.d++)
a0.sbX(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))}}else if(b==="bevl"){a0=new A.hY()
B.c.C(k,a0)
a0.a=e.l()
e.l()
e.l()
e.l()
e.av(8)
e.av(8)
a0.smG(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
a0.siv(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
J.d(e.a,e.d++)
if(a0.a===2){a0.sn3(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
a0.sn4(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))}}else if(b==="sofi"){a0=new A.i6()
B.c.C(k,a0)
a0.a=e.l()
e.av(4)
a0.sbS(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))
J.d(e.a,e.d++)
J.d(e.a,e.d++)
a0.sbX(A.j([e.p(),e.p(),e.p(),e.p(),e.p()],j))}else e.d+=a}}}}},
mY(a,b){var s,r,q,p,o,n=this,m=0
for(;;){s=n.as
s===$&&A.c("channels")
if(!(m<s.length))break
s=s[m]
r=n.e
r===$&&A.c("width")
q=n.f
q===$&&A.c("height")
s.n0(a,r,q,b.f);++m}r=b.r
q=b.f
p=n.e
p===$&&A.c("width")
o=n.f
o===$&&A.c("height")
n.cx=A.oU(r,q,p,o,s)}}
A.dP.prototype={}
A.km.prototype={
aS(a){var s,r
try{s=A.oT(a,null).c
return s===943870035}catch(r){return!1}},
bg(a,b){return A.P(new A.ko(this,a,b),t.H)},
lc(a,b){var s,r,q,p=this
if(p.aL(a)==null)return null
s=p.a==null?null:1
if(s==null)s=0
if(s===1)return p.an(0)
for(r=null,q=0;q<s;++q){b=p.an(q)
if(b==null)continue
if(r==null){b.w=B.bb
r=b}else r.aX(b)}return r},
aL(a){return A.P(new A.kp(this,a),t._)},
ld(a){var s=A.oT(a,this.b)
if(s.c!==943870035)return this.a=null
return this.a=s},
an(a){return A.P(new A.kn(this,a),t.H)}}
A.ko.prototype={
$0(){return this.a.lc(this.b,this.c)},
$S:1}
A.kp.prototype={
$0(){return this.a.ld(this.b)},
$S:5}
A.kn.prototype={
$0(){var s=this.a.a
return s==null?null:s.mq()},
$S:1}
A.i7.prototype={}
A.b5.prototype={
d0(){return new A.b5(this.a,this.b,this.c)},
eG(a){var s,r=this
t.j.a(a)
s=a.a
if(s<r.a)r.a=s
s=a.b
if(s<r.b)r.b=s
s=a.c
if(s<r.c)r.c=s},
eF(a){var s,r=this
t.j.a(a)
s=a.a
if(s>r.a)r.a=s
s=a.b
if(s>r.b)r.b=s
s=a.c
if(s>r.c)r.c=s}}
A.R.prototype={
d0(){var s=this
return new A.R(s.a,s.b,s.c,s.d)},
ak(a,b){var s=this
return new A.R(s.a+b.a,s.b+b.b,s.c+b.c,s.d+b.d)},
eN(a,b){var s=this
return new A.R(s.a-b.a,s.b-b.b,s.c-b.c,s.d-b.d)},
hN(a){var s=this
return s.a*a.a+s.b*a.b+s.c*a.c+s.d*a.d},
eG(a){var s,r=this
t.R.a(a)
s=a.a
if(s<r.a)r.a=s
s=a.b
if(s<r.b)r.b=s
s=a.c
if(s<r.c)r.c=s
s=a.d
if(s<r.d)r.d=s},
eF(a){var s,r=this
t.R.a(a)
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
this.a.eG(b)
this.b.eF(b)}}
A.dQ.prototype={$iN:1,
gN(){return this.a},
gJ(){return this.b}}
A.dR.prototype={$iN:1,
gJ(){return this.f},
gN(){return this.r}}
A.ff.prototype={$iN:1,
gN(){return this.a},
gJ(){return this.b}}
A.a8.prototype={
scY(a){var s=this.a,r=this.b+1
s.$flags&2&&A.b(s)
if(!(r<s.length))return A.a(s,r)
s[r]=a},
bZ(){var s,r=this.e,q=this.d
if(r){s=q>>>9
if(!(s<32))return A.a(B.t,s)
return new A.b5(B.t[s],B.t[q>>>4&31],B.z[q&15])}else return new A.b5(B.z[q>>>7&15],B.z[q>>>3&15],B.aw[q&7])},
c0(){var s,r=this.e,q=this.d
if(r){s=q>>>9
if(!(s<32))return A.a(B.t,s)
return new A.R(B.t[s],B.t[q>>>4&31],B.z[q&15],255)}else return new A.R(B.z[q>>>7&15],B.z[q>>>3&15],B.aw[q&7],B.aw[q>>>11&7])},
c_(){var s,r=this.r,q=this.f
if(r){s=q>>>10
if(!(s<32))return A.a(B.t,s)
return new A.b5(B.t[s],B.t[q>>>5&31],B.t[q&31])}else return new A.b5(B.z[q>>>8&15],B.z[q>>>4&15],B.z[q&15])},
c1(){var s,r=this.r,q=this.f
if(r){s=q>>>10
if(!(s<32))return A.a(B.t,s)
return new A.R(B.t[s],B.t[q>>>5&31],B.t[q&31],255)}else return new A.R(B.z[q>>>8&15],B.z[q>>>4&15],B.z[q&15],B.aw[q>>>12&7])},
aR(){var s=this,r=s.c?1:0,q=s.d,p=s.e?1:0,o=s.f,n=s.r?1:0
return(r|(q&16383)<<1|p<<15|(o&32767)<<16|n<<31)>>>0},
aH(){var s,r=this,q=r.a,p=r.b+1
if(!(p<q.length))return A.a(q,p)
s=q[p]
r.c=(s&1)===1
r.scY(r.aR())
r.d=s>>>1&16383
r.scY(r.aR())
r.e=(s>>>15&1)===1
r.scY(r.aR())
r.f=s>>>16&32767
r.scY(r.aR())
r.r=(s>>>31&1)===1
r.scY(r.aR())}}
A.kt.prototype={
aS(a){var s,r
try{s=this.aL(a)
return s!=null}catch(r){return!1}},
aL(a){return A.P(new A.kw(this,a),t._)},
lR(a){var s,r=this,q=a.length,p=q-(q>>>1&1431655765)>>>0
p=(p&858993459)+(p>>>2&858993459)
if((p+(p>>>4)>>>0&252645135)*16843009>>>0>>>24===1){s=r.jE(a)
if(s!=null){r.a=a
return r.b=s}}s=r.jV(a)
if(s!=null){r.a=a
return r.b=s}s=r.jT(a)
if(s!=null){r.a=a
return r.b=s}return null},
jV(a){var s,r,q=A.v(a,!1,null,0)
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
jT(a){var s,r,q=A.v(a,!1,null,0)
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
jE(a){var s,r,q,p,o,n,m=null,l=a.length,k=A.v(a,!1,m,0)
if(k.l()!==0)return m
s=new A.ff()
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
an(a){return A.P(new A.ku(this,a),t.H)},
jO(a){var s,r,q=this,p=q.b
if(p==null||q.a==null)return null
A.ax(p.gN(),q.b.gJ(),q.c,!1)
p=q.b
if(p instanceof A.ff){p=p.a
s=q.b.gJ()
r=q.a
r.toString
return q.e_(p,s,r)}else if(p instanceof A.dQ){p=q.a
p.toString
return q.jS(p)}else if(p instanceof A.dR){p=q.a
p.toString
return q.jU(p)}return null},
bg(a,b){return A.P(new A.kv(this,a,b),t.H)},
jy(a,b){if(this.aL(a)==null)return null
return this.an(0)},
jS(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=a.length
if(e<52||g.b==null)return f
s=g.b
s.toString
t.fF.a(s)
r=A.v(a,!1,f,0)
r.d+=52
q=s.Q
if(q<1)q=(s.d&4096)!==0?6:1
if(q!==1)return f
p=s.a
o=s.b
if(p*o*s.f/8>e-52)return f
switch(s.d&255){case 16:n=A.V(f,f,B.e,0,B.j,o,f,0,4,f,B.e,p,!1)
for(s=n.a,s=s.gI(s);s.E();){m=s.gR()
l=J.d(r.a,r.d++)
k=J.d(r.a,r.d++)
m.su(k&240)
m.sA((k&15)<<4)
m.sB(l&240)
m.sv((l&15)<<4)}return n
case 17:n=A.V(f,f,B.e,0,B.j,o,f,0,4,f,B.e,p,!1)
for(s=n.a,s=s.gI(s);s.E();){m=s.gR()
j=r.p()
i=(j&1)!==0?255:0
m.su(j>>>8&248)
m.sA(j>>>3&248)
m.sB((j&62)<<2)
m.sv(i)}return n
case 18:n=A.V(f,f,B.e,0,B.j,o,f,0,4,f,B.e,p,!1)
for(s=n.a,s=s.gI(s);s.E();){m=s.gR()
m.su(J.d(r.a,r.d++))
m.sA(J.d(r.a,r.d++))
m.sB(J.d(r.a,r.d++))
m.sv(J.d(r.a,r.d++))}return n
case 19:n=A.V(f,f,B.e,0,B.j,o,f,0,3,f,B.e,p,!1)
for(s=n.a,s=s.gI(s);s.E();){m=s.gR()
j=r.p()
m.su(j>>>8&248)
m.sA(j>>>3&252)
m.sB((j&31)<<3)}return n
case 20:n=A.V(f,f,B.e,0,B.j,o,f,0,3,f,B.e,p,!1)
for(s=n.a,s=s.gI(s);s.E();){m=s.gR()
j=r.p()
m.su((j&31)<<3)
m.sA(j>>>2&248)
m.sB(j>>>7&248)}return n
case 21:n=A.V(f,f,B.e,0,B.j,o,f,0,3,f,B.e,p,!1)
for(s=n.a,s=s.gI(s);s.E();){m=s.gR()
m.su(J.d(r.a,r.d++))
m.sA(J.d(r.a,r.d++))
m.sB(J.d(r.a,r.d++))}return n
case 22:n=A.V(f,f,B.e,0,B.j,o,f,0,1,f,B.e,p,!1)
for(s=n.a,s=s.gI(s);s.E();)s.gR().su(J.d(r.a,r.d++))
return n
case 23:n=A.V(f,f,B.e,0,B.j,o,f,0,4,f,B.e,p,!1)
for(s=n.a,s=s.gI(s);s.E();){m=s.gR()
i=J.d(r.a,r.d++)
h=J.d(r.a,r.d++)
m.su(h)
m.sA(h)
m.sB(h)
m.sv(i)}return n
case 24:return f
case 25:return s.y===0?g.fn(p,o,r.X()):g.e_(p,o,r.X())}return f},
jU(a){var s,r=this.b
if(!(r instanceof A.dR))return null
s=A.v(a,!1,null,0)
s.d=(s.d+=52)+r.Q
if(r.c[0]===0)switch(r.b){case 2:return this.fn(r.r,r.f,s.X())
case 3:return this.e_(r.r,r.f,s.X())}return null},
fn(e4,e5,e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=null,d5=A.V(d4,d4,B.e,0,B.j,e5,d4,0,3,d4,B.e,e4,!1),d6=e4/4|0,d7=d6-1,d8=J.a2(B.d.gq(e6),0,null),d9=new A.a8(d8),e0=new A.a8(J.a2(B.d.gq(e6),0,null)),e1=new A.a8(J.a2(B.d.gq(e6),0,null)),e2=new A.a8(J.a2(B.d.gq(e6),0,null)),e3=new A.a8(J.a2(B.d.gq(e6),0,null))
for(s=d8.length,r=0,q=0;r<d6;++r,q+=4)for(p=0,o=0;p<d6;++p,o+=4){d9.b=A.aa(p,r)<<1>>>0
d9.aH()
n=d9.b
if(!(n<s))return A.a(d8,n)
m=d8[n]
l=d9.c?4:0
for(k=0,j=0;j<4;++j){i=(r+(j<2?-1:0)&d7)>>>0
h=(i+1&d7)>>>0
for(n=j+q,g=0;g<4;++g){f=(p+(g<2?-1:0)&d7)>>>0
e=(f+1&d7)>>>0
e0.b=A.aa(f,i)<<1>>>0
e0.aH()
e1.b=A.aa(e,i)<<1>>>0
e1.aH()
e2.b=A.aa(f,h)<<1>>>0
e2.aH()
e3.b=A.aa(e,h)<<1>>>0
e3.aH()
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
c8=B.bX[l+m&3]
c9=c8[0]
d0=c8[1]
d1=B.a.j((b*c+a2*a1+a6*a5+b0*a9)*c9+(b4*b3+b8*b7+c2*c1+c6*c5)*d0,7)
d2=B.a.j((a*c+a3*a1+a7*a5+b1*a9)*c9+(b5*b3+b9*b7+c3*c1+c7*c5)*d0,7)
d3=B.a.j((d*c+a0*a1+a4*a5+a8*a9)*c9+(b2*b3+b6*b7+c0*c1+c4*c5)*d0,7)
d0=d5.a
if(d0!=null)d0.aQ(g+o,n,d1,d2,d3)
m=m>>>2;++k}}}return d5},
e_(c0,c1,c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=null,b1=A.V(b0,b0,B.e,0,B.j,c1,b0,0,4,b0,B.e,c0,!1),b2=c0/4|0,b3=b2-1,b4=J.a2(B.d.gq(c2),0,null),b5=new A.a8(b4),b6=new A.a8(J.a2(B.d.gq(c2),0,null)),b7=new A.a8(J.a2(B.d.gq(c2),0,null)),b8=new A.a8(J.a2(B.d.gq(c2),0,null)),b9=new A.a8(J.a2(B.d.gq(c2),0,null))
for(s=b4.length,r=0,q=0;r<b2;++r,q+=4)for(p=0,o=0;p<b2;++p,o+=4){b5.b=A.aa(p,r)<<1>>>0
b5.aH()
n=b5.b
if(!(n<s))return A.a(b4,n)
m=b4[n]
l=b5.c?4:0
for(k=0,j=0;j<4;++j){i=(r+(j<2?-1:0)&b3)>>>0
h=(i+1&b3)>>>0
for(n=j+q,g=0;g<4;++g){f=(p+(g<2?-1:0)&b3)>>>0
e=(f+1&b3)>>>0
b6.b=A.aa(f,i)<<1>>>0
b6.aH()
b7.b=A.aa(e,i)<<1>>>0
b7.aH()
b8.b=A.aa(f,h)<<1>>>0
b8.aH()
b9.b=A.aa(e,h)<<1>>>0
b9.aH()
d=b6.c0()
if(!(k>=0&&k<16))return A.a(B.h,k)
c=B.h[k][0]
b=d.a
a=d.b
a0=d.c
d=d.d
a1=b7.c0()
a2=B.h[k][1]
a2=new A.R(b*c,a*c,a0*c,d*c).ak(0,new A.R(a1.a*a2,a1.b*a2,a1.c*a2,a1.d*a2))
a1=b8.c0()
c=B.h[k][2]
c=a2.ak(0,new A.R(a1.a*c,a1.b*c,a1.c*c,a1.d*c))
a1=b9.c0()
a2=B.h[k][3]
a3=c.ak(0,new A.R(a1.a*a2,a1.b*a2,a1.c*a2,a1.d*a2))
a2=b6.c1()
a1=B.h[k][0]
c=a2.a
d=a2.b
a0=a2.c
a2=a2.d
a=b7.c1()
b=B.h[k][1]
b=new A.R(c*a1,d*a1,a0*a1,a2*a1).ak(0,new A.R(a.a*b,a.b*b,a.c*b,a.d*b))
a=b8.c1()
a1=B.h[k][2]
a1=b.ak(0,new A.R(a.a*a1,a.b*a1,a.c*a1,a.d*a1))
a=b9.c1()
b=B.h[k][3]
a4=a1.ak(0,new A.R(a.a*b,a.b*b,a.c*b,a.d*b))
a5=B.bX[l+m&3]
b=a3.a
a=a5[0]
a1=a4.a
a2=a5[1]
a6=B.a.j(b*a+a1*a2,7)
a7=B.a.j(a3.b*a+a4.b*a2,7)
a8=B.a.j(a3.c*a+a4.c*a2,7)
a9=B.a.j(a3.d*a5[2]+a4.d*a5[3],7)
a2=b1.a
if(a2!=null)a2.aB(g+o,n,a6,a7,a8,a9)
m=m>>>2;++k}}}return b1}}
A.kw.prototype={
$0(){return this.a.lR(this.b)},
$S:5}
A.ku.prototype={
$0(){return this.a.jO(this.b)},
$S:1}
A.kv.prototype={
$0(){return this.a.jy(this.b,this.c)},
$S:1}
A.fg.prototype={
a8(){return"PvrFormat."+this.b}}
A.kx.prototype={
bV(a){var s,r,q,p,o
A.ck(a)
s=A.a0(!1,8192)
switch(0){case 0:if(a.gae()===3){r=this.mu(a)
q=B.lw}else{r=this.mv(a)
q=B.lx}break}p=a.gJ()
o=a.gN()
s.K(55727696)
s.K(0)
s.K(q.a-1)
s.K(0)
s.K(0)
s.K(0)
s.K(p)
s.K(o)
s.K(1)
s.K(1)
s.K(1)
s.K(1)
s.K(0)
s.a2(r)
return J.C(B.d.gq(s.c),0,s.a)},
mu(d0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9
if(d0.gN()!==d0.gJ())throw A.e(A.k("PVRTC requires a square image."))
s=d0.gN()
if((s&s-1)>>>0!==0)throw A.e(A.k(u.b))
r=B.a.T(d0.gN(),4)
q=r-1
s=B.a.T(d0.gN()*d0.gJ(),2)
p=new Uint8Array(s)
s=J.a2(B.d.gq(p),0,null)
o=new A.a8(s)
n=new A.a8(J.a2(B.d.gq(p),0,null))
m=new A.a8(J.a2(B.d.gq(p),0,null))
l=new A.a8(J.a2(B.d.gq(p),0,null))
k=new A.a8(J.a2(B.d.gq(p),0,null))
for(j=s.$flags|0,i=t.j,h=0;h<r;++h)for(g=0;g<r;++g){f=A.t4(d0,g,h)
o.b=A.aa(g,h)<<1>>>0
o.aH()
o.c=!1
e=o.aR()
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
s[d]=o.aR()
o.e=!0
s[d]=o.aR()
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
s[d]=o.aR()
o.r=!1
s[d]=o.aR()}for(h=0,a0=0;h<r;++h,a0+=4)for(g=0,a1=0;g<r;++g,a1+=4){for(a2=0,a3=0,a4=0;a4<4;++a4){a5=(h+(a4<2?-1:0)&q)>>>0
a6=(a5+1&q)>>>0
for(i=a0+a4,a7=0;a7<4;++a7){a8=(g+(a7<2?-1:0)&q)>>>0
a9=(a8+1&q)>>>0
n.b=A.aa(a8,a5)<<1>>>0
n.aH()
m.b=A.aa(a9,a5)<<1>>>0
m.aH()
l.b=A.aa(a8,a6)<<1>>>0
l.aH()
k.b=A.aa(a9,a6)<<1>>>0
k.aH()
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
c7=c6==null?null:c6.S(a1+a7,i,null)
if(c7==null)c7=new A.E()
e=b5*b6+e*d+c*b3+c4*c3-b7
c5=b2*b6+b4*d+c1*b3+c5*c3-b8
c3=b9*b6+b1*d+b0*b3+c2*c3-c0
c8=((B.b.h(c7.gu())*16-b7)*e+(B.b.h(c7.gA())*16-b8)*c5+(B.b.h(c7.gB())*16-c0)*c3)*16
c9=e*e+c5*c5+c3*c3
if(c8>3*c9)++a3
if(c8>8*c9)++a3
if(c8>13*c9)++a3
a3=(a3>>>2|a3<<30)>>>0;++a2}}o.b=A.aa(g,h)<<1>>>0
o.aH()
i=o.b
j&2&&A.b(s)
if(!(i<s.length))return A.a(s,i)
s[i]=a3}return p},
mv(c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1
if(c2.gN()!==c2.gJ())throw A.e(A.k("PVRTC requires a square image."))
s=c2.gN()
if((s&s-1)>>>0!==0)throw A.e(A.k(u.b))
r=B.a.T(c2.gN(),4)
q=r-1
s=B.a.T(c2.gN()*c2.gJ(),2)
p=new Uint8Array(s)
s=J.a2(B.d.gq(p),0,null)
o=new A.a8(s)
n=new A.a8(J.a2(B.d.gq(p),0,null))
m=new A.a8(J.a2(B.d.gq(p),0,null))
l=new A.a8(J.a2(B.d.gq(p),0,null))
k=new A.a8(J.a2(B.d.gq(p),0,null))
for(j=t.R,i=s.$flags|0,h=0,g=0;h<r;++h,g+=4)for(f=0,e=0;f<r;++f,e+=4){d=A.t5(c2,e,g)
o.b=A.aa(f,h)<<1>>>0
o.aH()
o.c=!1
c=o.aR()
b=o.b+1
i&2&&A.b(s)
if(!(b<s.length))return A.a(s,b)
s[b]=c
c=j.a(d.a)
a=c.d
if(!(a>=0&&a<256))return A.a(B.au,a)
a0=B.au[a]
a=c.a
a1=c.b
c=c.c
if(a0===7){if(!(a>=0&&a<256))return A.a(B.M,a)
a2=B.M[a]
if(!(a1>=0&&a1<256))return A.a(B.M,a1)
a3=B.M[a1]
if(!(c>=0&&c<256))return A.a(B.K,c)
o.d=(a2<<9|a3<<4|B.K[c])>>>0
s[b]=o.aR()
o.e=!0
s[b]=o.aR()}else{if(!(a>=0&&a<256))return A.a(B.K,a)
a2=B.K[a]
if(!(a1>=0&&a1<256))return A.a(B.K,a1)
a3=B.K[a1]
if(!(c>=0&&c<256))return A.a(B.au,c)
o.d=(a0<<11|a2<<7|a3<<3|B.au[c])>>>0
s[b]=o.aR()
o.e=!1
s[b]=o.aR()}c=j.a(d.b)
a=c.d
if(!(a>=0&&a<256))return A.a(B.bs,a)
a0=B.bs[a]
a=c.a
a1=c.b
c=c.c
if(a0===7){if(!(a>=0&&a<256))return A.a(B.x,a)
a2=B.x[a]
if(!(a1>=0&&a1<256))return A.a(B.x,a1)
a3=B.x[a1]
if(!(c>=0&&c<256))return A.a(B.x,c)
o.f=(a2<<10|a3<<5|B.x[c])>>>0
s[b]=o.aR()
o.r=!0
s[b]=o.aR()}else{if(!(a>=0&&a<256))return A.a(B.Y,a)
a2=B.Y[a]
if(!(a1>=0&&a1<256))return A.a(B.Y,a1)
a3=B.Y[a1]
if(!(c>=0&&c<256))return A.a(B.Y,c)
o.f=(a0<<12|a2<<8|a3<<4|B.Y[c])>>>0
s[b]=o.aR()
o.r=!1
s[b]=o.aR()}}for(h=0,g=0;h<r;++h,g+=4)for(f=0,e=0;f<r;++f,e+=4){for(a4=0,a5=0,a6=0;a6<4;++a6){a7=(h+(a6<2?-1:0)&q)>>>0
a8=(a7+1&q)>>>0
for(j=g+a6,a9=0;a9<4;++a9){b0=(f+(a9<2?-1:0)&q)>>>0
b1=(b0+1&q)>>>0
n.b=A.aa(b0,a7)<<1>>>0
n.aH()
m.b=A.aa(b1,a7)<<1>>>0
m.aH()
l.b=A.aa(b0,a8)<<1>>>0
l.aH()
k.b=A.aa(b1,a8)<<1>>>0
k.aH()
c=n.c0()
if(!(a4>=0&&a4<16))return A.a(B.h,a4)
b=B.h[a4][0]
a=c.a
a1=c.b
b2=c.c
c=c.d
b3=m.c0()
b4=B.h[a4][1]
b4=new A.R(a*b,a1*b,b2*b,c*b).ak(0,new A.R(b3.a*b4,b3.b*b4,b3.c*b4,b3.d*b4))
b3=l.c0()
b=B.h[a4][2]
b=b4.ak(0,new A.R(b3.a*b,b3.b*b,b3.c*b,b3.d*b))
b3=k.c0()
b4=B.h[a4][3]
b5=b.ak(0,new A.R(b3.a*b4,b3.b*b4,b3.c*b4,b3.d*b4))
b4=n.c1()
b3=B.h[a4][0]
b=b4.a
c=b4.b
b2=b4.c
b4=b4.d
a1=m.c1()
a=B.h[a4][1]
a=new A.R(b*b3,c*b3,b2*b3,b4*b3).ak(0,new A.R(a1.a*a,a1.b*a,a1.c*a,a1.d*a))
a1=l.c1()
b3=B.h[a4][2]
b3=a.ak(0,new A.R(a1.a*b3,a1.b*b3,a1.c*b3,a1.d*b3))
a1=k.c1()
a=B.h[a4][3]
b6=b3.ak(0,new A.R(a1.a*a,a1.b*a,a1.c*a,a1.d*a))
a=c2.a
b7=a==null?null:a.S(e+a9,j,null)
if(b7==null)b7=new A.E()
a2=A.n(b7.gu())
a3=A.n(b7.gA())
b8=A.n(b7.gB())
a0=A.n(b7.gv())
b9=b6.eN(0,b5)
c0=new A.R(a2*16,a3*16,b8*16,a0*16).eN(0,b5).hN(b9)*16
c1=b9.hN(b9)
if(c0>3*c1)++a5
if(c0>8*c1)++a5
if(c0>13*c1)++a5
a5=(a5>>>2|a5<<30)>>>0;++a4}}o.b=A.aa(f,h)<<1>>>0
o.aH()
j=o.b
i&2&&A.b(s)
if(!(j<s.length))return A.a(s,j)
s[j]=a5}return p}}
A.ky.prototype={
$2(a,b){var s=this.a.aV(this.b+a,this.c+b)
return new A.b5(A.n(s.gu()),A.n(s.gA()),A.n(s.gB()))},
$S:31}
A.kz.prototype={
$2(a,b){var s=this.a.aV(this.b+a,this.c+b)
return new A.R(A.n(s.gu()),A.n(s.gA()),A.n(s.gB()),A.n(s.gv()))},
$S:32}
A.fm.prototype={
bC(a){var s,r,q=this
if(a.c-a.d<18)return
q.a=a.F()
q.b=a.F()
s=a.F()
if(s<12){if(!(s>=0))return A.a(B.bS,s)
r=B.bS[s]}else r=B.ay
q.c=r
a.p()
q.e=a.p()
q.f=a.F()
a.p()
a.p()
q.x=a.p()
q.y=a.p()
q.z=a.F()
q.Q=a.F()},
hX(){var s=this,r=s.z
if(r!==8&&r!==16&&r!==24&&r!==32)return!1
r=s.c
if(r===B.N||r===B.O){if(s.e>256||s.b!==1)return!1
r=s.f
if(r!==16&&r!==24&&r!==32)return!1}else if(s.b===1)return!1
return!0},
$iN:1}
A.aC.prototype={
a8(){return"TgaImageType."+this.b}}
A.kE.prototype={
bg(a,b){return A.P(new A.kG(this,a,b),t.H)},
lT(a,b){if(this.aL(a)==null)return null
return this.an(0)},
aL(a){return A.P(new A.kH(this,a),t._)},
lV(a){var s,r,q,p,o=this
o.a=new A.fm(B.ay)
s=A.v(a,!1,null,0)
o.b=s
r=s.ad(18)
o.a.bC(r)
s=o.a
if(!s.hX()||s.x<1||s.y<1)return null
q=o.b
q.d+=s.a
p=s.c
if(p===B.N||p===B.O)s.as=q.ad(s.e*B.a.j(s.f,3)).X()
s=o.a
s.ax=o.b.d
return s},
an(a){return A.P(new A.kF(this,a),t.H)},
lU(a){var s=this,r=s.a
if(r==null)return null
A.ax(r.x,r.y,s.c,!1)
r=s.a.c
if(r===B.cz)return s.fm()
else if(r===B.cy||r===B.O)return s.jX()
else if(r===B.N)return s.fm()
return null},
fh(a,b){var s,r,q,p,o,n,m,l=this,k=A.v(a,!1,null,0),j=l.a.f
if(j===16){j=l.b
j===$&&A.c("input")
s=j.p()
r=s>>>7&248
q=s>>>2&248
p=(s&31)<<3
o=(s&32768)!==0?0:255
for(n=0;n<l.a.e;++n){b.bG(n,r)
b.bF(n,q)
b.bE(n,p)
b.bD(n,o)}}else{m=j===32
for(n=0;n<l.a.e;++n){p=J.d(k.a,k.d++)
q=J.d(k.a,k.d++)
r=J.d(k.a,k.d++)
o=m?J.d(k.a,k.d++):255
b.bG(n,r)
b.bF(n,q)
b.bE(n,p)
b.bD(n,o)}}},
jX(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c=e.a,b=c.z,a=b===16,a0=a||b===32,a1=c.x,a2=c.y,a3=a0?4:3
c=c.c
s=A.V(d,d,B.e,0,B.j,a2,d,0,a3,d,B.e,a1,c===B.N||c===B.O)
c=s.a
if((c==null?d:c.gO())!=null){c=e.a.as
c.toString
a1=s.a
a1=a1==null?d:a1.gO()
a1.toString
e.fh(c,a1)}r=s.gN()
q=s.gJ()-1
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
if(a1!=null)a1.aP(p,q,l)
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
if(a1!=null)a1.aB(p,q,l,h,g,f)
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
if(a1!=null)a1.aB(p,q,l,h,g,f)
if(j>=r){--q
if(q<0){p=m
break}p=0}else p=j}}}else if(c)for(k=0;k<n;++k){a1=e.b
l=J.d(a1.a,a1.d++)
j=p+1
a1=s.a
if(a1!=null)a1.aP(p,q,l)
if(j>=r){--q
if(q<0){p=m
break}p=0}else p=j}else if(a)for(k=0;k<n;++k){i=e.b.p()
f=(i&32768)!==0?0:255
j=p+1
a1=s.a
if(a1!=null)a1.aB(p,q,i>>>7&248,i>>>2&248,(i&31)<<3,f)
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
if(a1!=null)a1.aB(p,q,l,h,g,f)
if(j>=r){--q
if(q<0){p=m
break}p=0}else p=j}if(p>=r){--q
if(q<0)break
p=0}}return s},
fm(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=d.b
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
m=A.V(c,c,B.e,0,B.j,o,c,0,n,c,B.e,p,s===B.N||s===B.O)
s=d.a
p=s.c
if(p===B.N||p===B.O){s=s.as
s.toString
p=m.a
p=p==null?c:p.gO()
p.toString
d.fh(s,p)}if(r===8)for(l=m.gJ()-1;l>=0;--l){k=0
for(;;){b=m.a
b=b==null?c:b.a
if(!(k<(b==null?0:b)))break
b=d.b
j=J.d(b.a,b.d++)
b=m.a
if(b!=null)b.aP(k,l,j);++k}}else if(b)for(l=m.gJ()-1;l>=0;--l){k=0
for(;;){b=m.a
b=b==null?c:b.a
if(!(k<(b==null?0:b)))break
i=d.b.p()
h=(i&32768)!==0?0:255
b=m.a
if(b!=null)b.aB(k,l,i>>>7&248,i>>>2&248,(i&31)<<3,h);++k}}else for(l=m.gJ()-1;l>=0;--l){k=0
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
if(b!=null)b.aB(k,l,e,f,g,h);++k}}return m}}
A.kG.prototype={
$0(){return this.a.lT(this.b,this.c)},
$S:1}
A.kH.prototype={
$0(){return this.a.lV(this.b)},
$S:5}
A.kF.prototype={
$0(){return this.a.lU(this.b)},
$S:1}
A.kI.prototype={
bV(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=null
A.ck(a)
if(a.gL()!==B.e)a=a.aI(B.e)
s=a.a
s=s==null?b:s.gO()
r=s==null?b:s.b
if(r==null)r=a.gae()
q=r===4||r===2
p=q?4:3
o=a.gN()
n=a.gJ()
m=A.a0(!0,18+o*n*p)
l=A.J(18,0,!1,t.p)
B.c.i(l,2,2)
B.c.i(l,12,o&255)
B.c.i(l,13,B.a.j(o,8)&255)
B.c.i(l,14,n&255)
B.c.i(l,15,B.a.j(n,8)&255)
B.c.i(l,16,q?32:24)
m.a2(l)
s=o*p
k=new Uint8Array(s)
if(!a.gaz()){j=a.X()
i=a.a.gaA()
for(h=n-1;h>=0;--h){A.tb(j,h*i,r,k,p)
m.a2(k)}}else for(h=n-1,g=b;h>=0;--h){f=a.a
g=f==null?b:f.S(0,h,g)
if(g==null)g=new A.E()
for(e=0,d=0;e<o;++e,g.E()){c=d+1
f=B.b.h(g.gB())
if(!(d<s))return A.a(k,d)
k[d]=f
d=c+1
f=B.b.h(g.gA())
if(!(c<s))return A.a(k,c)
k[c]=f
c=d+1
f=B.b.h(g.gu())
if(!(d<s))return A.a(k,d)
k[d]=f
if(q){d=c+1
f=B.b.h(g.gv())
if(!(c<s))return A.a(k,c)
k[c]=f}else d=c}m.a2(k)}return J.C(B.d.gq(m.c),0,m.a)}}
A.kJ.prototype={
au(a){var s,r,q,p,o,n=this
if(a===0)return 0
if(n.c===0){n.c=8
n.b=n.a.F()}for(s=n.a,r=0;q=n.c,a>q;){p=B.a.V(r,q)
o=n.b
if(!(q>=0&&q<9))return A.a(B.E,q)
r=p+(o&B.E[q])
a-=q
n.c=8
n.b=J.d(s.a,s.d++)}if(a>0){if(q===0){n.c=8
n.b=s.F()}s=B.a.V(r,a)
q=n.b
p=n.c-a
q=B.a.aK(q,p)
if(!(a<9))return A.a(B.E,a)
r=s+(q&B.E[a])
n.c=p}return r}}
A.ic.prototype={
D(a){var s=this,r=s.a,q=$.mI().k(0,r)
if(q!=null)return q.a+": "+s.b.D(0)+" "+s.c
return"<"+r+">: "+s.b.D(0)+" "+s.c},
bt(){var s,r,q,p,o,n,m=this,l=m.e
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
n=l.ad(r*s)
switch(q.a){case 1:return m.e=new A.bj(new Uint8Array(A.p(n.ad(r).X())))
case 2:return m.e=new A.cI(r===0?"":n.av(r-1))
case 7:return m.e=new A.bj(new Uint8Array(A.p(n.ad(r).X())))
case 3:return m.e=A.ov(n,r)
case 4:return m.e=A.oq(n,r)
case 5:return m.e=A.or(n,r)
case 11:return m.e=A.ow(n,r)
case 12:return m.e=A.op(n,r)
case 6:return m.e=new A.bx(new Int8Array(A.p(J.mJ(B.d.gq(n.X()),0,r))))
case 8:return m.e=A.ou(n,r)
case 9:return m.e=A.os(n,r)
case 10:return m.e=A.ot(n,r)
case 13:case 0:return null}}}
A.kO.prototype={
mm(a,b,c,d){var s,r,q,p=this
p.r=b
p.x=p.w=0
s=B.a.T(p.a+7,8)
for(r=0,q=0;q<d;++q){p.dY(a,r,c)
r+=s}},
dY(a,b,c){var s,r,q,p,o,n,m,l,k=this
k.d=0
for(s=k.a,r=!0;c<s;){while(r){q=k.c7(10)
if(!(q<1024))return A.a(B.ar,q)
p=B.ar[q]
o=B.a.j(p,1)&15
if(o===12){q=(q<<2&12|k.bc(2))>>>0
if(!(q<16))return A.a(B.L,q)
p=B.L[q]
n=B.a.j(p,1)
c+=B.a.j(p,4)&4095
k.aN(4-(n&7))}else if(o===0)throw A.e(A.k("TIFFFaxDecoder0"))
else if(o===15)throw A.e(A.k("TIFFFaxDecoder1"))
else{c+=B.a.j(p,5)&2047
k.aN(10-o)
if((p&1)===0){B.c.i(k.f,k.d++,c)
r=!1}}}if(c===s){if(k.z===2)if(k.w!==0){s=k.x
s.toString
k.x=s+1
k.w=0}break}while(!r){q=k.bc(4)
if(!(q<16))return A.a(B.aj,q)
p=B.aj[q]
m=p>>>5&2047
l=!0
if(m===100){q=k.c7(9)
if(!(q<512))return A.a(B.am,q)
p=B.am[q]
o=B.a.j(p,1)&15
m=B.a.j(p,5)&2047
if(o===12){k.aN(5)
q=k.bc(4)
if(!(q<16))return A.a(B.L,q)
p=B.L[q]
n=B.a.j(p,1)
m=B.a.j(p,4)&4095
k.bk(a,b,c,m)
c+=m
k.aN(4-(n&7))}else if(o===15)throw A.e(A.k("TIFFFaxDecoder2"))
else{k.bk(a,b,c,m)
c+=m
k.aN(9-o)
if((p&1)===0){B.c.i(k.f,k.d++,c)
r=l}}}else{if(m===200){q=k.bc(2)
if(!(q<4))return A.a(B.ai,q)
p=B.ai[q]
m=p>>>5&2047
k.bk(a,b,c,m)
c+=m
k.aN(2-(p>>>1&15))
B.c.i(k.f,k.d++,c)}else{k.bk(a,b,c,m)
c+=m
k.aN(4-(p>>>1&15))
B.c.i(k.f,k.d++,c)}r=l}}if(c===s){if(k.z===2)if(k.w!==0){s=k.x
s.toString
k.x=s+1
k.w=0}break}}B.c.i(k.f,k.d++,c)},
mn(a1,a2,a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
a0.r=a2
a0.z=3
a0.x=a0.w=0
s=a0.a
r=B.a.T(s+7,8)
q=A.J(2,null,!1,t.I)
a0.at=a5&1
a0.as=a5>>>2&1
if(a0.fR()!==1)throw A.e(A.k("TIFFFaxDecoder3"))
a0.dY(a1,0,a3)
for(p=r,o=1;o<a4;++o){if(a0.fR()===0){n=a0.e
a0.e=a0.f
a0.f=n
a0.y=0
m=a3
l=-1
k=!0
j=0
for(;;){m.toString
if(!(m<s))break
a0.fB(l,k,q)
i=q[0]
h=q[1]
g=a0.bc(7)
if(!(g<128))return A.a(B.ap,g)
g=B.ap[g]&255
f=g>>>3&15
e=g&7
if(f===0){if(!k){h.toString
a0.bk(a1,p,m,h-m)}a0.aN(7-e)
m=h
l=m}else if(f===1){a0.aN(7-e)
d=j+1
c=d+1
if(k){m+=a0.dh()
B.c.i(a0.f,j,m)
b=a0.dg()
a0.bk(a1,p,m,b)
m+=b
B.c.i(a0.f,d,m)}else{b=a0.dg()
a0.bk(a1,p,m,b)
m+=b
B.c.i(a0.f,j,m)
m+=a0.dh()
B.c.i(a0.f,d,m)}j=c
l=m}else{if(f<=8){i.toString
a=i+(f-5)
d=j+1
B.c.i(a0.f,j,a)
k=!k
if(k)a0.bk(a1,p,m,a-m)
a0.aN(7-e)}else throw A.e(A.k("TIFFFaxDecoder4"))
m=a
j=d
l=m}}B.c.i(a0.f,j,m)
a0.d=j+1}else a0.dY(a1,p,a3)
p+=r}},
mt(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
a4.r=a6
a4.z=4
a4.x=a4.w=0
s=a4.a
r=B.a.T(s+7,8)
q=A.J(2,null,!1,t.I)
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
a4.fB(k,j,q)
h=q[0]
g=q[1]
f=a4.bc(7)
if(!(f<128))return A.a(B.ap,f)
f=B.ap[f]&255
e=f>>>3&15
d=f&7
if(e===0){if(!j){g.toString
a4.bk(a5,o,l,g-l)}a4.aN(7-d)
l=g
k=l}else if(e===1){a4.aN(7-d)
c=i+1
b=c+1
if(j){l+=a4.dh()
B.c.i(m,i,l)
a=a4.dg()
a4.bk(a5,o,l,a)
l+=a
B.c.i(m,c,l)}else{a=a4.dg()
a4.bk(a5,o,l,a)
l+=a
B.c.i(m,i,l)
l+=a4.dh()
B.c.i(m,c,l)}i=b
k=l}else if(e<=8){h.toString
a0=h+(e-5)
c=i+1
B.c.i(m,i,a0)
j=!j
if(j)a4.bk(a5,o,l,a0-l)
a4.aN(7-d)
l=a0
i=c
k=l}else if(e===11){if(a4.bc(3)!==7)throw A.e(A.k("TIFFFaxDecoder5"))
for(a1=0,a2=!1;!a2;j=a3){while(a4.bc(1)!==1)++a1
if(a1>5){a1-=6
if(!j&&a1>0){c=i+1
B.c.i(m,i,l)
i=c}l+=a1
if(a1>0)j=!0
a3=a4.bc(1)===0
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
a4.bk(a5,o,l,1);++l
i=c}}}else throw A.e(A.k("TIFFFaxDecoder5 "+e))}B.c.i(m,i,l)
a4.d=i+1
o+=r}},
dh(){var s,r,q,p,o,n,m=this
for(s=0,r=!0;r;){q=m.c7(10)
if(!(q<1024))return A.a(B.ar,q)
p=B.ar[q]
o=B.a.j(p,1)&15
if(o===12){q=(q<<2&12|m.bc(2))>>>0
if(!(q<16))return A.a(B.L,q)
p=B.L[q]
n=B.a.j(p,1)
s+=B.a.j(p,4)&4095
m.aN(4-(n&7))}else if(o===0)throw A.e(A.k("TIFFFaxDecoder0"))
else if(o===15)throw A.e(A.k("TIFFFaxDecoder1"))
else{s+=B.a.j(p,5)&2047
m.aN(10-o)
if((p&1)===0)r=!1}}return s},
dg(){var s,r,q,p,o,n,m,l=this
for(s=0,r=!1;!r;){q=l.bc(4)
if(!(q<16))return A.a(B.aj,q)
p=B.aj[q]
o=p>>>5&2047
if(o===100){q=l.c7(9)
if(!(q<512))return A.a(B.am,q)
p=B.am[q]
n=B.a.j(p,1)&15
m=B.a.j(p,5)
if(n===12){l.aN(5)
q=l.bc(4)
if(!(q<16))return A.a(B.L,q)
p=B.L[q]
m=B.a.j(p,1)
s+=B.a.j(p,4)&4095
l.aN(4-(m&7))}else if(n===15)throw A.e(A.k("TIFFFaxDecoder2"))
else{s+=m&2047
l.aN(9-n)
if((p&1)===0)r=!0}}else{if(o===200){q=l.bc(2)
if(!(q<4))return A.a(B.ai,q)
p=B.ai[q]
s+=p>>>5&2047
l.aN(2-(p>>>1&15))}else{s+=o
l.aN(4-(p>>>1&15))}r=!0}}return s},
fR(){var s,r,q=this,p="TIFFFaxDecoder8",o=q.as
if(o===0){if(q.c7(12)!==1)throw A.e(A.k("TIFFFaxDecoder6"))}else if(o===1){o=q.w
o.toString
s=8-o
if(q.c7(s)!==0)throw A.e(A.k(p))
if(s<4)if(q.c7(8)!==0)throw A.e(A.k(p))
while(r=q.c7(8),r!==1)if(r!==0)throw A.e(A.k(p))}if(q.at===0)return 1
else return q.bc(1)},
fB(a,b,c){var s,r,q,p,o,n,m=this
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
bk(a,b,c,d){var s,r,q,p,o,n=8*b+A.n(c),m=n+d,l=B.a.j(n,3),k=n&7
if(k>0){s=B.a.V(1,7-k)
r=J.d(a.a,a.d+l)
for(;;){if(!(s>0&&n<m))break
r=(r|s)>>>0
s=s>>>1;++n}a.i(0,l,r)}l=B.a.j(n,3)
for(q=m-7;n<q;l=p){p=l+1
J.a_(a.a,a.d+l,255)
n+=8}while(n<m){l=B.a.j(n,3)
q=J.d(a.a,a.d+l)
o=B.a.V(1,7-(n&7))
J.a_(a.a,a.d+l,(q|o)>>>0);++n}},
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
h=B.a.V(m&B.E[l],k)
if(!(i>=0))return A.a(B.a_,i)
g=B.a.a1(o&B.a_[i],8-i)
if(j!==0){g=B.a.V(g,j)
if(!(j<9))return A.a(B.a_,j)
g|=B.a.a1(n&B.a_[j],8-j)
f.x=e+1
f.w=j}else if(i===8){f.w=0
f.x=e+1}else f.w=i
return(h|g)>>>0},
bc(a){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.r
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
j=B.a.a1(n&B.E[m],k)
h+=a
i.w=h
if(h===8){i.w=0
h=i.x
h.toString
i.x=h+1}}else{if(!(m>=0&&m<9))return A.a(B.E,m)
j=B.a.V(n&B.E[m],-k)
if(!(l>=0&&l<9))return A.a(B.a_,l)
j=(j|B.a.a1(o&B.a_[l],8-l))>>>0
h=i.x
h.toString
i.x=h+1
i.w=l}return j},
aN(a){var s,r=this,q=r.w
q.toString
s=q-a
if(s<0){q=r.x
q.toString
r.x=q-1
r.w=8+s}else r.w=s}}
A.id.prototype={
iY(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b=A.w(a0,c,0),a=a0.p()
for(s=d.a,r=0;r<a;++r){q=a0.p()
p=a0.p()
o=a0.l()
if(p>13){a0.d+=4
continue}n=B.bO[p]
if(o*B.r[p]>4)m=a0.l()
else{m=a0.d
a0.d=m+4}l=new A.ic(q,n,o,m,b)
s.i(0,q,l)
if(q===256){k=l.bt()
k=k==null?c:k.h(0)
d.b=k==null?0:k}else if(q===257){k=l.bt()
k=k==null?c:k.h(0)
d.c=k==null?0:k}else if(q===262){j=l.bt()
i=j==null?c:j.h(0)
if(i==null)i=17
if(i<17){if(!(i>=0))return A.a(B.bJ,i)
d.d=B.bJ[i]}else d.d=B.aX}else if(q===259){k=l.bt()
k=k==null?c:k.h(0)
d.e=k==null?0:k}else if(q===258){k=l.bt()
k=k==null?c:k.h(0)
d.f=k==null?0:k}else if(q===277){k=l.bt()
k=k==null?c:k.h(0)
d.r=k==null?0:k}else if(q===317){k=l.bt()
k=k==null?c:k.h(0)
d.Q=k==null?0:k}else if(q===339){k=l.bt()
j=k==null?c:k.h(0)
if(j==null)j=0
if(!(j>=0&&j<4))return A.a(B.bN,j)
d.x=B.bN[j]}else if(q===320){j=l.bt()
if(j!=null){k=J.qB(B.d.gq(j.bv()))
d.id=k
d.k1=0
k=k.length/3|0
d.k2=k
d.k3=k*2}}}k=d.id
h=k!=null
if(h&&d.d===B.aY)d.r=1
if(d.b===0||d.c===0)return
if(h&&d.f===8){g=k.length
for(h=k.$flags|0,r=0;r<g;++r){f=k[r]
h&2&&A.b(k)
k[r]=f>>>8}}if(d.d===B.aW)d.z=!0
d.w=d.r
if(s.ab(324)){d.ay=d.cw(322)
d.ch=d.cw(323)
d.CW=d.ds(324)
d.cx=d.ds(325)}else{d.ay=d.dr(322,d.b)
if(!s.ab(278))k=d.ch=d.dr(323,d.c)
else{e=d.cw(278)
if(e===-1){k=d.c
d.ch=k}else{d.ch=e
k=e}}h=d.c
if(k>h)d.ch=h
d.CW=d.ds(273)
d.cx=d.ds(279)}k=d.b
h=d.ay
d.cy=B.a.a3(k+h-1,h)
h=d.c
k=d.ch
d.db=B.a.a3(h+k-1,k)
d.dy=d.dr(266,1)
d.fr=d.cw(292)
d.fx=d.cw(293)
d.cw(338)
switch(d.d.a){case 0:case 1:s=d.f
if(s===1&&d.r===1)d.y=B.aV
else if(s===4&&d.r===1)d.y=B.lG
else if(B.a.a6(s,8)===0){s=d.r
if(s===1)d.y=B.lH
else if(s===2)d.y=B.lI
else d.y=B.aa}break
case 2:if(B.a.a6(d.f,8)===0){s=d.r
if(s===3)d.y=B.cA
else if(s===4)d.y=B.lK
else d.y=B.aa}break
case 3:s=!1
if(d.r===1)if(d.id!=null){s=d.f
s=s===4||s===8||s===16}if(s)d.y=B.lJ
break
case 4:if(d.f===1&&d.r===1)d.y=B.aV
break
case 6:if(d.e===7&&d.f===8&&d.r===3)d.y=B.cA
else{if(s.ab(530)){j=s.k(0,530).bt()
d.as=j.h(0)
s=d.at=j.aj(0,1)}else s=d.at=d.as=2
k=d.as
k===$&&A.c("chromaSubH")
if(k*s===1)d.y=B.aa
else if(d.f===8&&d.r===3)d.y=B.lL}break
case 5:if(B.a.a6(d.f,8)===0)d.y=B.aa
s=d.r
if(s===4)d.w=3
else if(s===5)d.w=4
break
default:if(B.a.a6(d.f,8)===0)d.y=B.aa
break}},
cC(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=null,a0=b.x,a1=a0===B.a3,a2=a0===B.i
a0=b.f
if(a0===1)s=B.A
else if(a0===2)s=B.w
else{if(a0===4)a0=B.B
else if(a1&&a0===16)a0=B.H
else if(a1&&a0===32)a0=B.I
else if(a1&&a0===64)a0=B.Q
else if(a2&&a0===8)a0=B.V
else if(a2&&a0===16)a0=B.W
else if(a2&&a0===32)a0=B.X
else if(a0===16)a0=B.n
else a0=a0===32?B.R:B.e
s=a0}r=b.id!=null&&b.d===B.aY
q=r?3:b.w
a0=b.b
p=A.V(a,a,s,0,B.j,b.c,a,0,q,a,s,a0,r)
if(r){a0=p.a
a0=a0==null?a:a0.gO()
a0.toString
o=b.id
n=o.length
m=n/3|0
l=b.k1
l===$&&A.c("colorMapRed")
k=b.k2
k===$&&A.c("colorMapGreen")
j=b.k3
j===$&&A.c("colorMapBlue")
for(i=j,h=k,g=l,f=0;f<m;++f,++g,++h,++i){if(i>=n)break
if(!(g<n))return A.a(o,g)
l=o[g]
if(!(h<n))return A.a(o,h)
a0.ba(f,l,o[h],o[i])}}e=0
d=0
for(;;){a0=b.db
a0===$&&A.c("tilesY")
if(!(e<a0))break
c=0
for(;;){a0=b.cy
a0===$&&A.c("tilesX")
if(!(c<a0))break
b.jY(a3,p,c,e);++c;++d}++e}return p},
jY(b5,b6,b7,b8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this,b4=null
if(b3.y===B.aV){b3.jJ(b5,b6,b7,b8)
return}p=b3.cy
p===$&&A.c("tilesX")
o=b8*p+b7
p=b3.CW
if(!(o>=0&&o<p.length))return A.a(p,o)
b5.d=p[o]
p=b3.ay
n=b7*p
m=b3.ch
l=b8*m
k=b3.cx
if(!(o<k.length))return A.a(k,o)
s=k[o]
j=p*m*b3.r
p=b3.f
m=p===16
if(m)j*=2
else if(p===32)j*=4
r=null
if(p===8||m||p===32||p===64){p=b3.e
if(p===1)r=b5
else if(p===5){r=A.v(new Uint8Array(j),!1,b4,0)
q=A.oI()
try{q.hK(A.w(b5,s,0),r.a)}catch(i){}if(b3.Q===2)for(h=0;h<b3.ch;++h){g=b3.r
p=b3.ay
f=g*(h*p+1)
e=p*g
for(;g<e;++g){p=r
m=J.d(p.a,p.d+f)
k=r
d=b3.r
d=J.d(k.a,k.d+(f-d))
J.a_(p.a,p.d+f,m+d);++f}}}else if(p===32773){r=A.v(new Uint8Array(j),!1,b4,0)
b3.fl(b5,j,r.a)}else if(p===32946||p===8){c=b5.ez(0,0,s)
p=b3.f
b=p<8?1:B.a.j(p+7,3)
r=A.v(A.iR(c,b3.ay*b3.ch*b3.r*b),!1,b4,0)}else if(p===6||p===7){c=b5.ez(0,0,s)
a=A.oF(b3.ay*b3.ch).cC(t.D.a(c))
if(a!=null)b3.kN(a,b6,n,l,b3.ay,b3.ch)
return}else throw A.e(A.k("Unsupported Compression Type: "+p))
a0=A.j([0,0,0],t.t)
for(a1=l,a2=0;a2<b3.ch;++a2,++a1)for(a3=n,a4=0;a4<b3.ay;++a4,++a3){p=r
if(p.d>=p.c||a3>=b3.b||a1>=b3.c)break
p=b3.r
if(p===1){p=b3.x
if(p===B.a3){p=b3.f
if(p===32){p=r.l()
m=$.U()
m.$flags&2&&A.b(m)
m[0]=p
p=$.cn()
if(0>=p.length)return A.a(p,0)
a5=p[0]}else if(p===64)a5=r.dH()
else if(p===16){p=r.p()
m=$.O
m=m!=null?m:A.Q()
if(!(p<m.length))return A.a(m,p)
a5=m[p]}else a5=0
if(a3<b3.b&&a1<b3.c){p=b6.a
if(p!=null)p.aP(a3,a1,a5)}}else{m=b3.f
if(m===8)if(p===B.i){p=r
p=J.d(p.a,p.d++)
m=$.az()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aI()
if(0>=p.length)return A.a(p,0)
a5=p[0]}else{p=r
a5=J.d(p.a,p.d++)}else if(m===16)if(p===B.i){p=r.p()
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aH()
if(0>=p.length)return A.a(p,0)
a5=p[0]}else a5=r.p()
else if(m===32)if(p===B.i){p=r.l()
m=$.U()
m.$flags&2&&A.b(m)
m[0]=p
p=$.ab()
if(0>=p.length)return A.a(p,0)
a5=p[0]}else a5=r.l()
else a5=0
if(b3.d===B.aW){p=b6.a
a6=p==null?b4:p.gH()
a5=(a6==null?0:a6)-a5}if(a3<b3.b&&a1<b3.c){p=b6.a
if(p!=null)p.aP(a3,a1,a5)}}}else if(p===2){p=b3.f
if(p===8){if(b3.x===B.i){p=r
p=J.d(p.a,p.d++)
m=$.az()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aI()
if(0>=p.length)return A.a(p,0)
a7=p[0]}else{p=r
a7=J.d(p.a,p.d++)}if(b3.x===B.i){p=r
p=J.d(p.a,p.d++)
m=$.az()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aI()
if(0>=p.length)return A.a(p,0)
a8=p[0]}else{p=r
a8=J.d(p.a,p.d++)}}else if(p===16){if(b3.x===B.i){p=r.p()
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aH()
if(0>=p.length)return A.a(p,0)
a7=p[0]}else a7=r.p()
if(b3.x===B.i){p=r.p()
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aH()
if(0>=p.length)return A.a(p,0)
a8=p[0]}else a8=r.p()}else if(p===32){if(b3.x===B.i){p=r.l()
m=$.U()
m.$flags&2&&A.b(m)
m[0]=p
p=$.ab()
if(0>=p.length)return A.a(p,0)
a7=p[0]}else a7=r.l()
if(b3.x===B.i){p=r.l()
m=$.U()
m.$flags&2&&A.b(m)
m[0]=p
p=$.ab()
if(0>=p.length)return A.a(p,0)
a8=p[0]}else a8=r.l()}else{a7=0
a8=0}if(a3<b3.b&&a1<b3.c){p=b6.a
if(p!=null)p.aB(a3,a1,a7,0,0,a8)}}else if(p===3){p=b3.x
if(p===B.a3){p=b3.f
if(p===32){p=r.l()
m=$.U()
m.$flags&2&&A.b(m)
m[0]=p
p=$.cn()
if(0>=p.length)return A.a(p,0)
a9=p[0]
m[0]=r.l()
b0=p[0]
m[0]=r.l()
b1=p[0]}else{b0=0
b1=0
if(p===64)a9=r.dH()
else if(p===16){p=r.p()
m=$.O
m=m!=null?m:A.Q()
if(!(p<m.length))return A.a(m,p)
a9=m[p]
p=r.p()
m=$.O
m=m!=null?m:A.Q()
if(!(p<m.length))return A.a(m,p)
b0=m[p]
p=r.p()
m=$.O
m=m!=null?m:A.Q()
if(!(p<m.length))return A.a(m,p)
b1=m[p]}else a9=0}if(a3<b3.b&&a1<b3.c){p=b6.a
if(p!=null)p.aQ(a3,a1,a9,b0,b1)}}else{m=b3.f
if(m===8){if(p===B.i){p=r
p=J.d(p.a,p.d++)
m=$.az()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aI()
if(0>=p.length)return A.a(p,0)
a9=p[0]}else{p=r
a9=J.d(p.a,p.d++)}if(b3.x===B.i){p=r
p=J.d(p.a,p.d++)
m=$.az()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aI()
if(0>=p.length)return A.a(p,0)
b0=p[0]}else{p=r
b0=J.d(p.a,p.d++)}if(b3.x===B.i){p=r
p=J.d(p.a,p.d++)
m=$.az()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aI()
if(0>=p.length)return A.a(p,0)
b1=p[0]}else{p=r
b1=J.d(p.a,p.d++)}}else if(m===16){if(p===B.i){p=r.p()
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aH()
if(0>=p.length)return A.a(p,0)
a9=p[0]}else a9=r.p()
if(b3.x===B.i){p=r.p()
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aH()
if(0>=p.length)return A.a(p,0)
b0=p[0]}else b0=r.p()
if(b3.x===B.i){p=r.p()
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aH()
if(0>=p.length)return A.a(p,0)
b1=p[0]}else b1=r.p()}else if(m===32){if(p===B.i){p=r.l()
m=$.U()
m.$flags&2&&A.b(m)
m[0]=p
p=$.ab()
if(0>=p.length)return A.a(p,0)
a9=p[0]}else a9=r.l()
if(b3.x===B.i){p=r.l()
m=$.U()
m.$flags&2&&A.b(m)
m[0]=p
p=$.ab()
if(0>=p.length)return A.a(p,0)
b0=p[0]}else b0=r.l()
if(b3.x===B.i){p=r.l()
m=$.U()
m.$flags&2&&A.b(m)
m[0]=p
p=$.ab()
if(0>=p.length)return A.a(p,0)
b1=p[0]}else b1=r.l()}else{a9=0
b0=0
b1=0}if(a3<b3.b&&a1<b3.c){p=b6.a
if(p!=null)p.aQ(a3,a1,a9,b0,b1)}}}else if(p>=4)if(b3.x===B.a3){p=b3.f
if(p===32){p=r.l()
m=$.U()
m.$flags&2&&A.b(m)
m[0]=p
p=$.cn()
if(0>=p.length)return A.a(p,0)
a9=p[0]
m[0]=r.l()
b0=p[0]
m[0]=r.l()
b1=p[0]
m[0]=r.l()
b2=p[0]}else{b0=0
b1=0
b2=0
if(p===64)a9=r.dH()
else if(p===16){p=r.p()
m=$.O
m=m!=null?m:A.Q()
if(!(p<m.length))return A.a(m,p)
a9=m[p]
p=r.p()
m=$.O
m=m!=null?m:A.Q()
if(!(p<m.length))return A.a(m,p)
b0=m[p]
p=r.p()
m=$.O
m=m!=null?m:A.Q()
if(!(p<m.length))return A.a(m,p)
b1=m[p]
p=r.p()
m=$.O
m=m!=null?m:A.Q()
if(!(p<m.length))return A.a(m,p)
b2=m[p]}else a9=0}if(a3<b3.b&&a1<b3.c){p=b6.a
if(p!=null)p.aB(a3,a1,a9,b0,b1,b2)}}else{p=b6.a
a8=p==null?b4:p.gH()
if(a8==null)a8=0
p=b3.f
if(p===8){if(b3.x===B.i){p=r
p=J.d(p.a,p.d++)
m=$.az()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aI()
if(0>=p.length)return A.a(p,0)
a9=p[0]}else{p=r
a9=J.d(p.a,p.d++)}if(b3.x===B.i){p=r
p=J.d(p.a,p.d++)
m=$.az()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aI()
if(0>=p.length)return A.a(p,0)
b0=p[0]}else{p=r
b0=J.d(p.a,p.d++)}if(b3.x===B.i){p=r
p=J.d(p.a,p.d++)
m=$.az()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aI()
if(0>=p.length)return A.a(p,0)
b1=p[0]}else{p=r
b1=J.d(p.a,p.d++)}if(b3.x===B.i){p=r
p=J.d(p.a,p.d++)
m=$.az()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aI()
if(0>=p.length)return A.a(p,0)
b2=p[0]}else{p=r
b2=J.d(p.a,p.d++)}if(b3.r===5)if(b3.x===B.i){p=r
p=J.d(p.a,p.d++)
m=$.az()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aI()
if(0>=p.length)return A.a(p,0)
a8=p[0]}else{p=r
a8=J.d(p.a,p.d++)}}else if(p===16){if(b3.x===B.i){p=r.p()
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aH()
if(0>=p.length)return A.a(p,0)
a9=p[0]}else a9=r.p()
if(b3.x===B.i){p=r.p()
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aH()
if(0>=p.length)return A.a(p,0)
b0=p[0]}else b0=r.p()
if(b3.x===B.i){p=r.p()
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aH()
if(0>=p.length)return A.a(p,0)
b1=p[0]}else b1=r.p()
if(b3.x===B.i){p=r.p()
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aH()
if(0>=p.length)return A.a(p,0)
b2=p[0]}else b2=r.p()
if(b3.r===5)if(b3.x===B.i){p=r.p()
m=$.ay()
m.$flags&2&&A.b(m)
m[0]=p
p=$.aH()
if(0>=p.length)return A.a(p,0)
a8=p[0]}else a8=r.p()}else if(p===32){if(b3.x===B.i){p=r.l()
m=$.U()
m.$flags&2&&A.b(m)
m[0]=p
p=$.ab()
if(0>=p.length)return A.a(p,0)
a9=p[0]}else a9=r.l()
if(b3.x===B.i){p=r.l()
m=$.U()
m.$flags&2&&A.b(m)
m[0]=p
p=$.ab()
if(0>=p.length)return A.a(p,0)
b0=p[0]}else b0=r.l()
if(b3.x===B.i){p=r.l()
m=$.U()
m.$flags&2&&A.b(m)
m[0]=p
p=$.ab()
if(0>=p.length)return A.a(p,0)
b1=p[0]}else b1=r.l()
if(b3.x===B.i){p=r.l()
m=$.U()
m.$flags&2&&A.b(m)
m[0]=p
p=$.ab()
if(0>=p.length)return A.a(p,0)
b2=p[0]}else b2=r.l()
if(b3.r===5)if(b3.x===B.i){p=r.l()
m=$.U()
m.$flags&2&&A.b(m)
m[0]=p
p=$.ab()
if(0>=p.length)return A.a(p,0)
a8=p[0]}else a8=r.l()}else{a9=0
b0=0
b1=0
b2=0}if(b3.d===B.cB){A.pH(a9,b0,b1,b2,a0)
a9=a0[0]
b0=a0[1]
b1=a0[2]
b2=a8}if(a3<b3.b&&a1<b3.c){p=b6.a
if(p!=null)p.aB(a3,a1,a9,b0,b1,b2)}}}}else throw A.e(A.k("Unsupported bitsPerSample: "+p))},
kN(a,b,c,d,e,f){var s,r,q,p
for(s=0;s<f;++s)for(r=s+d,q=0;q<e;++q){p=a.a
p=p==null?null:p.S(q,s,null)
if(p==null)p=new A.E()
b.cc(q+c,r,p)}},
jJ(a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=null,a4=a2.cy
a4===$&&A.c("tilesX")
r=a8*a4+a7
a4=a2.CW
if(!(r>=0&&r<a4.length))return A.a(a4,r)
a5.d=a4[r]
a4=a2.ay
q=a7*a4
p=a2.ch
o=a8*p
n=a2.cx
if(!(r<n.length))return A.a(n,r)
m=n[r]
s=null
n=a2.e
if(n===32773){l=B.a.a6(a4,8)===0?B.a.T(a4,8)*p:(B.a.T(a4,8)+1)*p
s=A.v(new Uint8Array(a4*p),!1,a3,0)
a2.fl(a5,l,s.a)}else if(n===5){s=A.v(new Uint8Array(a4*p),!1,a3,0)
A.oI().hK(A.w(a5,m,0),s.a)
if(a2.Q===2)for(k=0;k<a2.c;++k){j=a2.r
i=j*(k*a2.b+1)
for(;j<a2.b*a2.r;++j){a4=s
p=J.d(a4.a,a4.d+i)
n=s
h=a2.r
h=J.d(n.a,n.d+(i-h))
J.a_(a4.a,a4.d+i,p+h);++i}}}else if(n===2){s=A.v(new Uint8Array(a4*p),!1,a3,0)
try{A.nk(a2.dy,a4,p).mm(s,a5,0,a2.ch)}catch(g){}}else if(n===3){s=A.v(new Uint8Array(a4*p),!1,a3,0)
try{A.nk(a2.dy,a4,p).mn(s,a5,0,a2.ch,a2.fr)}catch(g){}}else if(n===4){s=A.v(new Uint8Array(a4*p),!1,a3,0)
try{A.nk(a2.dy,a4,p).mt(s,a5,0,a2.ch,a2.fx)}catch(g){}}else if(n===8||n===32946)s=A.v(A.iR(a5.ez(0,0,m),B.a.j(a2.ay+7,3)*a2.ch),!1,a3,0)
else if(n===1)s=a5
else throw A.e(A.k("Unsupported Compression Type: "+n))
f=new A.kJ(s)
e=a6.gH()
a4=a2.z
d=a4?e:0
c=a4?0:e
for(b=o,a=0;a<a2.ch;++a,++b){for(a0=q,a1=0;a1<a2.ay;++a1,++a0){a4=a6.a
p=a4==null
n=p?a3:a4.b
if(b<(n==null?0:n)){a4=p?a3:a4.a
a4=a0>=(a4==null?0:a4)}else a4=!0
if(a4)break
a4=f.au(1)
p=a6.a
if(a4===0){if(p!=null)p.aQ(a0,b,d,0,0)}else if(p!=null)p.aQ(a0,b,c,0,0)}f.c=0}},
fl(a,b,c){var s,r,q,p,o,n,m,l,k,j
t.L.a(c)
for(s=J.aY(c),r=0,q=0;q<b;){p=r+1
o=J.d(a.a,a.d+r)
n=$.az()
n.$flags&2&&A.b(n)
n[0]=o
o=$.aI()
if(0>=o.length)return A.a(o,0)
m=o[0]
if(m>=0&&m<=127)for(o=m+1,r=p,l=0;l<o;++l,q=k,r=p){k=q+1
p=r+1
s.i(c,q,J.d(a.a,a.d+r))}else{o=m<=-1&&m>=-127
r=p+1
if(o){j=J.d(a.a,a.d+p)
for(o=-m+1,l=0;l<o;++l,q=k){k=q+1
s.i(c,q,j)}}}}},
dr(a,b){var s=this.a
if(!s.ab(a))return b
s=s.k(0,a).bt()
s=s==null?null:s.h(0)
return s==null?0:s},
cw(a){return this.dr(a,0)},
ds(a){var s,r=this.a
if(!r.ab(a))return null
s=r.k(0,a)
r=s.bt()
r.toString
return A.oH(s.c,r.gbM(r),t.p)}}
A.d8.prototype={
a8(){return"TiffFormat."+this.b}}
A.ad.prototype={
a8(){return"TiffPhotometricType."+this.b}}
A.b8.prototype={
a8(){return"TiffImageType."+this.b}}
A.ie.prototype={$iN:1}
A.k0.prototype={
hK(a,b){var s,r,q,p,o,n,m,l,k=this,j="_bufferLength"
t.L.a(b)
k.r=b
s=J.be(b)
k.w=0
r=t.D.a(a.a)
k.e=r
q=k.f=r.length
k.b=a.d
if(0>=q)return A.a(r,0)
if(r[0]===0){if(1>=q)return A.a(r,1)
r=r[1]===1}else r=!1
if(r)throw A.e(A.k("Invalid LZW Data"))
k.fI()
k.d=k.c=0
p=k.e7()
r=k.x
o=0
for(;;){if(!(p!==257&&k.w<s))break
if(p===256){k.fI()
p=k.e7()
k.as=0
if(p===257)break
J.a_(k.r,k.w++,p)
o=p}else{q=k.Q
q.toString
if(p<q){k.fD(p)
q=k.as
q===$&&A.c(j)
n=q-1
for(;n>=0;--n){q=k.r
m=k.w++
if(!(n<4096))return A.a(r,n)
J.a_(q,m,r[n])}q=k.as-1
if(!(q>=0&&q<4096))return A.a(r,q)
k.eY(o,r[q])}else{k.fD(o)
q=k.as
q===$&&A.c(j)
n=q-1
for(;n>=0;--n){q=k.r
m=k.w++
if(!(n<4096))return A.a(r,n)
J.a_(q,m,r[n])}q=k.r
m=k.w++
l=k.as-1
if(!(l>=0&&l<4096))return A.a(r,l)
J.a_(q,m,r[l])
l=k.as-1
if(!(l>=0&&l<4096))return A.a(r,l)
k.eY(o,r[l])}o=p}p=k.e7()}},
eY(a,b){var s,r=this,q=r.y
q===$&&A.c("_table")
s=r.Q
s.toString
q.$flags&2&&A.b(q)
if(!(s<4096))return A.a(q,s)
q[s]=b
q=r.z
q===$&&A.c("_prefix")
q.$flags&2&&A.b(q)
q[s]=a
s=r.Q=s+1
if(s===511)r.a=10
else if(s===1023)r.a=11
else if(s===2047)r.a=12},
fD(a){var s,r,q,p,o,n,m,l=this
l.as=0
s=l.x
l.as=1
r=l.y
r===$&&A.c("_table")
if(!(a<4096))return A.a(r,a)
q=r[a]
s.$flags&2&&A.b(s)
s[0]=q
q=l.z
q===$&&A.c("_prefix")
p=q[a]
for(o=1;p!==4098;o=n){n=o+1
l.as=n
if(!(p>=0&&p<4096))return A.a(r,p)
m=r[p]
if(!(o<4096))return A.a(s,o)
s[o]=m
p=q[p]}},
e7(){var s,r,q,p,o=this,n=o.b,m=o.f
m===$&&A.c("_dataLength")
if(n>=m)return 257
for(;s=o.d,r=o.a,s<r;n=p){if(n>=m)return 257
r=o.c
q=o.e
q===$&&A.c("_data")
p=n+1
o.b=p
if(!(n>=0&&n<q.length))return A.a(q,n)
o.c=(r<<8>>>0)+q[n]>>>0
o.d=s+8}n=s-r
o.d=n
n=B.a.a1(o.c,n)
r-=9
if(!(r>=0&&r<4))return A.a(B.bt,r)
return n&B.bt[r]},
fI(){var s,r,q=this
q.y=new Uint8Array(4096)
s=new Uint32Array(4096)
q.z=s
B.o.a9(s,0,4096,4098)
for(s=q.y,r=0;r<256;++r){s.$flags&2&&A.b(s)
s[r]=r}q.a=9
q.Q=258}}
A.kK.prototype={
an(a){return A.P(new A.kL(this,a),t.H)},
lX(a){var s,r,q=this.a
if(q==null)return null
q=q.f
if(!(a<q.length))return A.a(q,a)
s=q[a]
q=this.d
A.ax(s.b,s.c,q,!1)
A.ax(s.ay,s.ch,q,!1)
A.nC(s.b,s.c,s.r,q)
A.nC(s.ay,s.ch,s.r,q)
q=this.c
q===$&&A.c("_input")
r=s.cC(q)
return r},
bg(a,b){return A.P(new A.kM(this,a,b),t.H)},
lW(a,b){var s,r,q,p,o,n,m,l,k,j=this,i=null,h=A.v(a,!1,i,0)
j.c=h
h=j.a=j.lq(h)
if(h==null)return i
h=h.f
s=h.length
if(s>1){r=new A.bP(j.d,"TIFF pages")
for(q=0;q<h.length;h.length===s||(0,A.L)(h),++q){p=h[q]
o=p.b
n=p.c
m=p.r
r.cV(0,o,n,m<=4?1:B.a.T(m+3,4))}}l=j.an(0)
if(l==null)return i
l.e=A.mO(A.v(a,!1,i,0))
l.w=B.bb
for(k=1;k<s;++k)l.aX(j.an(k))
return l},
fT(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=A.j([],t.fZ),e=new A.ie(f),d=a.c
if(d-a.d<8)return g
q=a.p()
if(q!==18761&&q!==19789)return g
if(q===19789)a.e=!0
else a.e=!1
p=a.p()
e.d=p
if(p!==42)return g
o=a.l()
n=A.w(a,g,0)
n.d=o
s=n
p=t.p
m=A.n_(p)
l=t.e8
for(;;){if(!(o!==0&&o<d&&f.length<1024&&m.C(0,o)))break
r=null
try{k=new A.id(A.I(p,l),B.aX,B.aU,B.lM)
k.iY(s)
r=k
j=r
if(!(j.b!==0&&j.c!==0))break}catch(i){break}B.c.C(f,r)
j=f.length
if(j===1){if(0>=j)return A.a(f,0)
h=f[0]
e.a=h.b
if(0>=j)return A.a(f,0)
e.b=h.c}if(b)break
o=s.l()
if(o!==0)s.d=o}return f.length!==0?e:g},
lq(a){return this.fT(a,!1)}}
A.kL.prototype={
$0(){return this.a.lX(this.b)},
$S:1}
A.kM.prototype={
$0(){return this.a.lW(this.b,this.c)},
$S:1}
A.kN.prototype={
bV(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e="ifd0"
A.ck(a)
s=new A.bF(A.I(t.N,t.P))
if(a.e!=null)s.k(0,e).hJ(a.gbh().k(0,e))
if(a.gb5())a=a.aI(B.e)
if(a.gae()===1)r=1
else r=a.gaz()?3:2
q=a.gae()
p=s.k(0,e)
p.i(0,"ImageWidth",a.gN())
p.i(0,"ImageHeight",a.gJ())
p.i(0,"BitsPerSample",a.gaO())
p.i(0,"SampleFormat",this.kw(a).a)
p.i(0,"SamplesPerPixel",a.gaz()?1:q)
p.i(0,"Compression",1)
p.i(0,"PhotometricInterpretation",r)
p.i(0,"RowsPerStrip",a.gJ())
p.i(0,"PlanarConfiguration",1)
p.i(0,"TileWidth",a.gN())
p.i(0,"TileLength",a.gJ())
p.i(0,"StripByteCounts",a.gcD(0))
p.i(0,"StripOffsets",new A.c7(a.X()))
if(a.gaz()){o=a.a
n=o==null?null:o.gO()
m=n.a
o=m*3
l=new Uint16Array(o)
for(k=0,j=0;k<3;++k)for(i=0;i<m;++i,j=h){h=j+1
g=B.b.h(n.b0(i,k))
if(!(j>=0&&j<o))return A.a(l,j)
l[j]=g<<8>>>0}p.i(0,"ColorMap",l)}f=A.a0(!1,a.gcD(0)+8192)
s.b_(f)
return J.C(B.d.gq(f.c),0,f.a)},
kw(a){switch(a.gbi().a){case 0:return B.aU
case 1:return B.i
case 2:return B.a3}}}
A.kS.prototype={
cn(){var s,r=this.a,q=r.bu()
if((q&1)!==0)return!1
if((q>>>1&7)>3)return!1
if((q>>>4&1)===0)return!1
this.f.d=q>>>5
if(r.bu()!==2752925)return!1
s=this.b
s.a=r.p()&16383
s.b=r.p()&16383
return!0},
bU(){var s,r,q,p,o=this,n=null
if(!o.ku())return n
s=o.b
r=s.a
o.d=A.V(n,n,B.e,0,B.j,s.b,n,0,4,n,B.e,r,!1)
o.kG()
if(!o.kV())return n
r=s.w
if(r.length!==0){q=A.v(new A.ai(r),!1,n,0)
r=o.d
r.toString
r.e=A.mO(q)}p=s.r
if(p!=null)o.d.c=new A.bI("ICC_PROFILE",B.S,p)
return o.d},
ku(){var s,r,q,p,o=this
if(!o.cn())return!1
o.fr=A.tW()
for(s=o.dy,r=0;r<4;++r){q=new Int32Array(2)
p=new Int32Array(2)
B.c.i(s,r,new A.iq(q,p,new Int32Array(2)))}o.y=o.Q=0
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
p=A.p_(s.aD(p))
o.c=p
s.d+=q.d
p.a5(1)
o.c.a5(1)
o.l0(o.x,o.fr)
o.kU()
if(!o.kX(s))return!1
o.kZ()
o.c.a5(1)
o.kY()
return!0},
l0(a,b){var s,r,q,p=this,o=p.c
o===$&&A.c("br")
o=o.a5(1)!==0
a.a=o
if(o){a.b=p.c.a5(1)!==0
if(p.c.a5(1)!==0){a.c=p.c.a5(1)!==0
for(o=a.d,s=0;s<4;++s){if(p.c.a5(1)!==0){r=p.c
q=r.a5(7)
r=r.a5(1)===1?-q:q}else r=0
o.$flags&2&&A.b(o)
o[s]=r}for(o=a.e,s=0;s<4;++s){if(p.c.a5(1)!==0){r=p.c
q=r.a5(6)
r=r.a5(1)===1?-q:q}else r=0
o.$flags&2&&A.b(o)
o[s]=r}}if(a.b)for(s=0;s<3;++s){o=b.a
r=p.c.a5(1)!==0?p.c.a5(8):255
o.$flags&2&&A.b(o)
o[s]=r}}else a.b=!1
return!0},
kU(){var s,r,q,p=this,o=p.w,n=p.c
n===$&&A.c("br")
o.a=n.a5(1)!==0
o.b=p.c.a5(6)
o.c=p.c.a5(3)
n=p.c.a5(1)!==0
o.d=n
if(n)if(p.c.a5(1)!==0){for(n=o.e,s=0;s<4;++s)if(p.c.a5(1)!==0){r=p.c
q=r.a5(6)
r=r.a5(1)===1?-q:q
n.$flags&2&&A.b(n)
n[s]=r}for(n=o.f,s=0;s<4;++s)if(p.c.a5(1)!==0){r=p.c
q=r.a5(6)
r=r.a5(1)===1?-q:q
n.$flags&2&&A.b(n)
n[s]=r}}if(o.b===0)n=0
else n=o.a?1:2
p.aY=n
return!0},
kX(a){var s,r,q,p,o,n,m,l=a.c-a.d,k=this.c
k===$&&A.c("br")
k=B.a.P(1,k.a5(2))
this.cy=k
s=k-1
r=s*3
if(l<r)return!1
for(k=this.db,q=0,p=0;p<s;++p,r=n){o=a.da(3,q)
n=r+((J.d(o.a,o.d)|J.d(o.a,o.d+1)<<8|J.d(o.a,o.d+2)<<16)>>>0)
if(n>l)n=l
m=new A.fp(a.cr(n-r,r))
m.b=254
m.c=0
m.d=-8
B.c.i(k,p,m)
q+=3}B.c.i(k,s,A.p_(a.cr(l-r,a.d-a.b+r)))
return r<l},
kZ(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.c
e===$&&A.c("br")
s=e.a5(7)
r=f.c.a5(1)!==0?f.c.cH(4):0
q=f.c.a5(1)!==0?f.c.cH(4):0
p=f.c.a5(1)!==0?f.c.cH(4):0
o=f.c.a5(1)!==0?f.c.cH(4):0
n=f.c.a5(1)!==0?f.c.cH(4):0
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
g=B.aM[g]
i.$flags&2&&A.b(i)
i[0]=g
if(j<0)g=0
else g=j>127?127:j
i[1]=B.aN[g]
g=h.b
i=j+q
if(i<0)i=0
else if(i>127)i=127
i=B.aM[i]
g.$flags&2&&A.b(g)
g[0]=i*2
i=j+p
if(i<0)i=0
else if(i>127)i=127
g[1]=B.aN[i]*101581>>>16
if(g[1]<8)g[1]=8
i=h.c
g=j+o
if(g<0)g=0
else if(g>117)g=117
g=B.aM[g]
i.$flags&2&&A.b(i)
i[0]=g
g=j+n
if(g<0)g=0
else if(g>127)g=127
i[1]=B.aN[g]}},
kY(){var s,r,q,p,o,n,m=this,l=m.fr
for(s=0;s<4;++s)for(r=0;r<8;++r)for(q=0;q<3;++q)for(p=0;p<11;++p){o=m.c
o===$&&A.c("br")
n=o.al(B.k5[s][r][q][p])!==0?m.c.a5(8):B.eA[s][r][q][p]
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
o=o.a5(1)!==0
m.fx=o
if(o)m.fy=m.c.a5(8)},
l8(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.aY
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
kG(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b,d=e.at
if(d!=null)g.bW=d
d=t.jz
s=J.ag(4,d)
for(r=t.by,q=0;q<4;++q)s[q]=A.j([new A.bU(),new A.bU()],r)
g.bJ=t.mL.a(s)
r=g.at
r.toString
s=J.ag(r,t.ij)
for(p=0;p<r;++p){o=new Uint8Array(16)
n=new Uint8Array(8)
s[p]=new A.fw(o,n,new Uint8Array(8))}g.k2=t.f4.a(s)
g.ok=new Uint8Array(832)
r=g.at
r.toString
g.go=new Uint8Array(4*r)
o=g.p4=16*r
n=g.R8=8*r
m=g.aY
m.toString
if(!(m<3))return A.a(B.ah,m)
l=B.ah[m]
k=l*o
j=(l/2|0)*n
g.p1=A.v(new Uint8Array(16*o+k),!1,f,k)
o=8*n+j
g.p2=A.v(new Uint8Array(o),!1,f,j)
g.p3=A.v(new Uint8Array(o),!1,f,j)
e=e.a
g.RG=A.v(new Uint8Array(e),!1,f,0)
i=e+1>>>1
g.rx=A.v(new Uint8Array(i),!1,f,0)
g.ry=A.v(new Uint8Array(i),!1,f,0)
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
s=J.ag(h,t.f_)
for(p=0;p<h;++p)s[p]=new A.fu()
g.k3=t.jt.a(s)
e=g.at
e.toString
s=J.ag(e,t.h2)
for(p=0;p<e;++p){r=new Int16Array(384)
s[p]=new A.fv(r,new Uint8Array(16))}g.bI=t.as.a(s)
e=g.at
e.toString
s=J.ag(e,t.nC)
for(p=0;p<e;++p)s[p]=new A.bU()
g.k4=d.a(s)
g.l8()
e=$.nR()
d=$.nS()
r=$.nT()
o=$.nU()
n=$.mE()
m=new Int32Array(16)
A.tj()
g.e=new A.kU(e,d,r,o,n,m)
return!0},
kV(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d="isIntra4x4"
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
e.kW()
if(!h)h=e.l_(j,n)
else{l.a=j.a=0
p=i.b
p===$&&A.c(d)
if(!p)l.b=j.b=0
i.f=i.e=0}p=e.aY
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
B.d.a9(s,0,4,0)
e.y1=0
e.lF()
p=e.aY
p.toString
f=!1
if(p>0){p=e.y2
o=e.ch
o===$&&A.c("_tlMbY")
if(p>=o){o=e.cx
o.toString
o=p<=o
f=o}}if(!e.ko(f))return!1
p=++e.y2}return!0},
lF(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="_dsp",b2=a9.y2,b3=a9.ok
b3===$&&A.c("_yuvBlock")
s=A.v(b3,!1,b0,40)
r=A.v(b3,!1,b0,584)
q=A.v(b3,!1,b0,600)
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
A.aD(b3,h-4,b3,h+12,4)}for(f=-1;f<8;++f){h=f*32
e=584+h
A.aD(b3,e-4,b3,e+4,4)
h=600+h
A.aD(b3,h-4,b3,h+4,4)}}else{for(f=0;f<16;++f){h=40+f*32-1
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
if(k){A.aD(b3,8,d.a,0,16)
A.aD(b3,552,d.b,0,8)
A.aD(b3,568,d.c,0,8)}else if(i===0){B.d.a9(b3,7,28,127)
B.d.a9(b3,551,560,127)
B.d.a9(b3,567,576,127)}h=g.b
h===$&&A.c("isIntra4x4")
if(h){if(k){h=a9.at
h.toString
if(i>=h-1)B.d.a9(b3,24,28,d.a[15])
else{h=a9.k2
e=i+1
if(!(e<h.length))return A.a(h,e)
A.aD(b3,24,h[e].a,0,4)}}A.aD(b3,152,b3,24,4)
A.aD(b3,280,b3,24,4)
A.aD(b3,408,b3,24,4)
for(h=g.c,a=0;a<16;++a,b=b<<2>>>0){a0=A.w(s,b0,B.cb[a])
e=h[a]
if(!(e<10))return A.a(B.bW,e)
B.bW[e].$1(a0)
b.toString
e=a*16
a9.fo(b,new A.ac(c,e,Math.min(384,384),e,!1),a0)}}else{h=A.p1(i,b2,g.c[0])
h.toString
if(!(h<7))return A.a(B.ca,h)
B.ca[h].$1(s)
if(b!==0)for(a=0;a<16;++a,b=b<<2>>>0){a0=A.w(s,b0,B.cb[a])
b.toString
h=a*16
a9.fo(b,new A.ac(c,h,Math.min(384,384),h,!1),a0)}}h=g.f
h===$&&A.c("nonZeroUV")
e=A.p1(i,b2,g.d)
e.toString
if(!(e<7))return A.a(B.aP,e)
B.aP[e].$1(r)
B.aP[e].$1(q)
e=Math.min(384,384)
a1=new A.ac(c,256,e,256,!1)
if((h&255)!==0){a2=a9.e
if((h&170)!==0){a2===$&&A.c(b1)
a2.bN(a1,r)
a2.bN(A.w(a1,b0,16),A.w(r,b0,4))
a3=A.w(a1,b0,32)
a4=A.w(r,b0,128)
a2.bN(a3,a4)
a2.bN(A.w(a3,b0,16),A.w(a4,b0,4))}else{a2===$&&A.c(b1)
a2.ia(a1,r)}}a5=new A.ac(c,320,e,320,!1)
h=h>>>8
if((h&255)!==0){e=a9.e
if((h&170)!==0){e===$&&A.c(b1)
e.bN(a5,q)
e.bN(A.w(a5,b0,16),A.w(q,b0,4))
h=A.w(a5,b0,32)
a2=A.w(q,b0,128)
e.bN(h,a2)
e.bN(A.w(h,b0,16),A.w(a2,b0,4))}else{e===$&&A.c(b1)
e.ia(a5,q)}}h=a9.ax
h.toString
if(b2<h-1){A.aD(d.a,0,b3,520,16)
A.aD(d.b,0,b3,808,8)
A.aD(d.c,0,b3,824,8)}a6=a9.p1.d+i*16
h=i*8
a7=a9.p2.d+h
a8=a9.p3.d+h
for(f=0;f<16;++f)A.aD(n,a6+f*p,b3,40+f*32,16)
for(f=0;f<8;++f){h=f*o
e=f*32
A.aD(m,a7+h,b3,584+e,8)
A.aD(l,a8+h,b3,600+e,8)}++i}},
fo(a,b,c){var s,r,q,p,o,n,m="_dsp"
switch(a>>>30){case 3:s=this.e
s===$&&A.c(m)
s.nb(b,c,!1)
break
case 2:this.e===$&&A.c(m)
r=J.d(b.a,b.d)+4
q=A.kW(J.d(b.a,b.d+4),35468)
p=A.kW(J.d(b.a,b.d+4),85627)
o=A.kW(J.d(b.a,b.d+1),35468)
n=A.kW(J.d(b.a,b.d+1),85627)
A.kY(c,0,r+p,n,o)
A.kY(c,1,r+q,n,o)
A.kY(c,2,r-q,n,o)
A.kY(c,3,r-p,n,o)
break
case 1:s=this.e
s===$&&A.c(m)
s.d7(b,c)
break
default:break}},
ka(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d="_dsp",c=e.p4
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
if(e.aY===1){if(a>0){s=e.e
s===$&&A.c(d)
s.eI(p,o,c,n+4)}if(r.c){s=e.e
s===$&&A.c(d)
s.ix(p,o,c,n)}if(b>0){s=e.e
s===$&&A.c(d)
s.eJ(p,o,c,n+4)}if(r.c){s=e.e
s===$&&A.c(d)
s.iy(p,o,c,n)}}else{m=r.b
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
q.mE(p,o,c,n,m,f)
q.ct(k,i+4,1,s,8,n,m,f)
q.ct(h,g+4,1,s,8,n,m,f)}if(b>0){q=e.e
q===$&&A.c(d)
l=n+4
q.cu(p,o,c,1,16,l,m,f)
q.cu(k,i,s,1,8,l,m,f)
q.cu(h,g,s,1,8,l,m,f)}if(r.c){q=e.e
q===$&&A.c(d)
q.ne(p,o,c,n,m,f)
c=4*s
q.ct(k,i+c,s,1,8,n,m,f)
q.ct(h,g+c,s,1,8,n,m,f)}}},
kn(){var s,r=this,q=r.ay
q===$&&A.c("_tlMbX")
s=q
for(;;){q=r.CW
q.toString
if(!(s<q))break
r.ka(s,r.y2);++s}},
ko(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=null,a1=a.aY
a1.toString
if(!(a1<3))return A.a(B.ah,a1)
s=B.ah[a1]
a1=a.p4
a1.toString
r=s*a1
a1=a.R8
a1.toString
q=(s/2|0)*a1
a1=a.p1
a1===$&&A.c("_cacheY")
p=-r
o=A.w(a1,a0,p)
a1=a.p2
a1===$&&A.c("_cacheU")
n=-q
m=A.w(a1,a0,n)
a1=a.p3
a1===$&&A.c("_cacheV")
l=A.w(a1,a0,n)
k=a.y2
a1=a.cx
a1.toString
j=k*16
i=(k+1)*16
if(a2)a.kn()
if(k!==0){j-=s
a.to=A.w(o,a0,0)
a.x1=A.w(m,a0,0)
a.x2=A.w(l,a0,0)}else{a.to=A.w(a.p1,a0,0)
a.x1=A.w(a.p2,a0,0)
a.x2=A.w(a.p3,a0,0)}a1=k<a1-1
if(a1)i-=s
h=a.as
if(i>h)i=h
a.xr=null
if(a.bW!=null&&j<i){g=a.xr=a.jZ(j,i-j)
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
a.lf(j-f,a.z-b,i-j)}if(a1){a1=a.p1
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
lf(a,b,c){if(b<=0||c<=0)return!1
this.kc(a,b,c)
this.kb(a,b,c)
return!0},
dU(a){var s
if((a&-4194304)>>>0===0)s=B.a.j(a,14)
else s=a<0?0:255
return s},
ca(a,b,c,d,e){var s,r,q,p
t.D.a(d)
s=19077*a
r=this.dU(s+26149*c+-3644112)
d.$flags&2&&A.b(d)
q=d.length
if(!(e>=0&&e<q))return A.a(d,e)
d[e]=r
r=e+1
p=this.dU(s-6419*b-13320*c+2229552)
if(!(r<q))return A.a(d,r)
d[r]=p
p=e+2
s=this.dU(s+33050*b+-4527440)
if(!(p<q))return A.a(d,p)
d[p]=s
s=e+3
if(!(s<q))return A.a(d,s)
d[s]=255},
dz(c2,c3,c4,c5,c6,c7,c8,c9,d0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5=null,a6=t.D,a7=a6.a(c2.a),a8=c2.d,a9=a6.a(c4.a),b0=c4.d,b1=a6.a(c5.a),b2=c5.d,b3=a6.a(c6.a),b4=c6.d,b5=a6.a(c7.a),b6=c7.d,b7=a6.a(c8.a),b8=c8.d,b9=c3==null,c0=b9?a5:a6.a(c3.a),c1=b9?a5:c3.d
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
kb(a,b,c){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.xr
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
m=g.d.gN()*4
for(f=g.b.a,o=s.length,l=n.$flags|0,k=0;k<q;++k){j=(k+p)*m+3
for(i=0;i<b;++i,j+=4){h=r+i
if(!(h>=0&&h<o))return A.a(s,h)
h=s[h]
l&2&&A.b(n)
if(!(j>=0&&j<n.length))return A.a(n,j)
n[j]=h}r+=f}},
kc(a,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=J.C(g.d.gq(0),0,null),d=g.b.a,c=A.v(e,!1,f,a*d*4),b=g.to
b===$&&A.c("_y")
s=A.w(b,f,0)
b=g.x1
b===$&&A.c("_u")
r=A.w(b,f,0)
b=g.x2
b===$&&A.c("_v")
q=A.w(b,f,0)
p=a+a1
o=B.a.j(a0+1,1)
n=d*4
d=g.rx
d===$&&A.c("_tmpU")
m=A.w(d,f,0)
d=g.ry
d===$&&A.c("_tmpV")
l=A.w(d,f,0)
if(a===0){g.dz(s,f,r,q,r,q,c,f,a0)
k=a1}else{d=g.RG
d===$&&A.c("_tmpY")
g.dz(d,s,m,l,r,q,A.w(c,f,-n),c,a0)
k=a1+1}m.sq(0,r.a)
l.sq(0,q.a)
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
g.dz(A.w(s,f,-i),s,m,l,r,q,A.w(c,f,b),c,a0)}d=s.d
b=g.p4
b.toString
s.d=d+b
if(g.Q+p<g.as){d=g.RG
d===$&&A.c("_tmpY")
d.dF(0,a0,s)
g.rx.dF(0,o,r)
g.ry.dF(0,o,q);--k}else if((p&1)===0)g.dz(s,f,r,q,r,q,A.w(c,f,n),f,a0)
return k},
jZ(a,b){var s,r,q,p,o,n,m,l,k,j=this,i="_alphaPlane",h=j.b,g=h.a,f=h.b
if(a<0||b<=0||a+b>f)return null
if(a===0){h=g*f
j.b2=new Uint8Array(h)
s=j.bW
r=new A.lf(s,g,f)
q=s.F()
p=r.d=q&3
r.e=B.a.j(q,2)&3
r.f=B.a.j(q,4)&3
r.r=B.a.j(q,6)&3
if(r.ghW())if(p===0){if(s.c-s.d<h)r.r=1}else if(p===1){o=new A.bX(B.az,A.j([],t.J))
o.a=g
o.b=f
h=A.j([],t.nK)
p=A.j([],t.ip)
n=new Uint32Array(2)
m=new A.il(s,n)
n=m.e=J.C(B.o.gq(n),0,null)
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
p=new A.hB(m,o,h,p)
p.dy=g
p.fr=f
r.x=p
p.cK(g,f,!0)
h=r.x
s=h.ch
p=s.length
if(p===1){if(0>=p)return A.a(s,0)
h=s[0].a===B.cD&&h.kM()}else h=!1
if(h){r.y=!0
h=r.x
s=h.c
k=s.a*s.b
h.db=0
s=B.a.a6(k,4)
s=new Uint8Array(k+(4-s))
h.cy=s
h.cx=J.a2(B.d.gq(s),0,null)}else{r.y=!1
r.x.f_(g)}}else r.r=1
j.co=r}h=j.co
if(h!=null)if(!h.w){s=j.b2
s===$&&A.c(i)
if(!h.ml(a,b,s))return null}h=j.b2
h===$&&A.c(i)
return A.v(h,!1,null,a*g)},
l_(a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this,a3=a2.fr.b,a4=a2.dy,a5=a2.k1
a5===$&&A.c("_segment")
if(!(a5<4))return A.a(a4,a5)
s=a4[a5]
a5=a2.bI
a5===$&&A.c("_mbData")
a4=a2.y1
if(!(a4<a5.length))return A.a(a5,a4)
r=a5[a4]
q=A.v(r.a,!1,null,0)
a4=a2.k3
a4===$&&A.c("_mbInfo")
if(0>=a4.length)return A.a(a4,0)
p=a4[0]
q.mS(0,q.c-q.d,0)
a4=r.b
a4===$&&A.c("isIntra4x4")
if(!a4){o=A.v(new Int16Array(16),!1,null,0)
a4=a6.b
a5=p.b
if(1>=a3.length)return A.a(a3,1)
n=a2.e6(a7,a3[1],a4+a5,s.b,0,o)
a6.b=p.b=n>0?1:0
if(n>1)a2.lY(o,q)
else{m=B.a.j(J.d(o.a,o.d)+3,3)
for(l=0;l<256;l+=16)J.a_(q.a,q.d+l,m)}k=a3[0]
j=1}else{if(3>=a3.length)return A.a(a3,3)
k=a3[3]
j=0}i=a6.a&15
h=p.a&15
for(g=0,f=0;f<4;++f){e=h&1
for(d=0,c=0;c<4;++c){n=a2.e6(a7,k,e+(i&1),s.a,j,q)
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
i=B.a.a7(a6.a,a5)
h=B.a.a7(p.a,a5)
for(d=0,f=0;f<2;++f){e=h&1
for(c=0;c<2;++c){if(2>=a4)return A.a(a3,2)
n=a2.e6(a7,a3[2],e+(i&1),s.c,0,q)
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
lY(a,b){var s,r,q,p,o,n,m,l,k,j,i=new Int32Array(16)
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
J.a_(b.a,b.d+k,p)
p=B.a.j(l+m,3)
J.a_(b.a,b.d+(k+16),p)
p=B.a.j(q-n,3)
J.a_(b.a,b.d+(k+32),p)
p=B.a.j(l-m,3)
J.a_(b.a,b.d+(k+48),p)
k+=64}},
kv(a,b){var s,r,q,p,o,n,m
t.L.a(b)
if(a.al(b[3])===0)s=a.al(b[4])===0?2:3+a.al(b[5])
else if(a.al(b[6])===0)s=a.al(b[7])===0?5+a.al(159):7+2*a.al(165)+a.al(145)
else{r=a.al(b[8])
q=9+r
if(!(q<11))return A.a(b,q)
p=2*r+a.al(b[q])
if(!(p<4))return A.a(B.bv,p)
o=B.bv[p]
n=o.length
for(s=0,m=0;m<n;++m)s+=s+a.al(o[m])
s+=3+B.a.P(8,p)}return s},
e6(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j
t.ac.a(b)
t.L.a(d)
s=b.length
if(!(e<s))return A.a(b,e)
r=b[e].a
if(!(c<r.length))return A.a(r,c)
q=r[c]
for(;e<16;e=p){if(a.al(q[0])===0)return e
while(a.al(q[1])===0){++e
if(!(e>=0&&e<17))return A.a(B.at,e)
r=B.at[e]
if(!(r<s))return A.a(b,r)
r=b[r].a
if(0>=r.length)return A.a(r,0)
q=r[0]
if(e===16)return 16}p=e+1
if(!(p>=0&&p<17))return A.a(B.at,p)
r=B.at[p]
if(!(r<s))return A.a(b,r)
o=b[r].a
r=o.length
if(a.al(q[2])===0){if(1>=r)return A.a(o,1)
q=o[1]
n=1}else{n=this.kv(a,q)
if(2>=r)return A.a(o,2)
q=o[2]}if(!(e>=0&&e<16))return A.a(B.bP,e)
r=B.bP[e]
m=a.b
m===$&&A.c("_range")
l=a.f3(B.a.j(m,1))
m=a.b
if(m>>>0!==m||m>=128)return A.a(B.aq,m)
k=B.aq[m]
a.b=B.bZ[m]
m=a.d
m===$&&A.c("_bits")
a.d=m-k
m=l!==0?-n:n
j=d[e>0?1:0]
J.a_(f.a,f.d+r,m*j)}return 16},
kW(){var s,r,q,p,o,n,m,l,k,j,i=this,h=i.y1,g=4*h,f=i.go,e=i.id,d=i.bI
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
B.d.a9(f,g,g+4,r)
B.d.a9(e,0,4,r)}else{q=s.c
for(p=0,o=0;o<4;++o,p=j){r=e[o]
for(n=0;n<4;++n){h=g+n
if(!(h<f.length))return A.a(f,h)
d=f[h]
if(!(d<10))return A.a(B.bR,d)
d=B.bR[d]
if(!(r>=0&&r<10))return A.a(d,r)
m=d[r]
l=i.c.al(m[0])
if(!(l<18))return A.a(B.ao,l)
k=B.ao[l]
while(k>0){d=i.c
if(!(k<9))return A.a(m,k)
d=2*k+d.al(m[k])
if(!(d>=0&&d<18))return A.a(B.ao,d)
k=B.ao[d]}r=-k
f.$flags&2&&A.b(f)
f[h]=r}j=p+4
f.toString
B.d.ac(q,p,j,f,g)
e.$flags&2&&A.b(e)
if(!(o<4))return A.a(e,o)
e[o]=r}}if(i.c.al(142)===0)h=0
else if(i.c.al(114)===0)h=2
else h=i.c.al(183)!==0?1:3
s.d=h}}
A.fp.prototype={
a5(a){var s,r
for(s=0;r=a-1,a>0;a=r)s=(s|B.a.V(this.al(128),r))>>>0
return s},
cH(a){var s=this.a5(a)
return this.a5(1)===1?-s:s},
al(a){var s,r=this,q=r.b
q===$&&A.c("_range")
s=r.f3(B.a.j(q*a,8))
if(r.b<=126)r.lN()
return s},
f3(a){var s,r,q,p,o,n=this,m="_value",l=n.d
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
if(B.a.aK(l,o)>a){s=n.b
s===$&&A.c("_range")
r=a+1
n.b=s-r
n.c=l-B.a.V(r,o)
return 1}else{n.b=a
return 0}},
lN(){var s,r=this,q=r.b
q===$&&A.c("_range")
if(!(q>=0&&q<128))return A.a(B.aq,q)
s=B.aq[q]
r.b=B.bZ[q]
q=r.d
q===$&&A.c("_bits")
r.d=q-s}}
A.kU.prototype={
eJ(a,b,c,d){var s,r
t.D.a(a)
for(s=0;s<16;++s){r=b+s
if(this.fN(a,r,c,d))this.di(a,r,c)}},
eI(a,b,c,d){var s,r
t.D.a(a)
for(s=0;s<16;++s){r=b+s*c
if(this.fN(a,r,1,d))this.di(a,r,1)}},
iy(a,b,c,d){var s
t.D.a(a)
for(s=1;s<=3;++s)this.eJ(a,b+4*s*c,c,d)},
ix(a,b,c,d){var s
t.D.a(a)
for(s=1;s<=3;++s)this.eI(a,b+4*s,c,d)},
ne(a,b,c,d,e,f){var s
t.D.a(a)
for(s=1;s<=3;++s)this.ct(a,b+4*s*c,c,1,16,d,e,f)},
mE(a,b,c,d,e,f){var s
t.D.a(a)
for(s=1;s<=3;++s)this.ct(a,b+4*s,1,c,16,d,e,f)},
cu(a5,a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
t.D.a(a5)
for(s=3*a7,r=a5.length,q=2*a7,p=a4.c,o=a4.e,n=a5.$flags|0,m=0;m<a9;++m,a6+=a8)if(a4.fO(a5,a6,a7,b0,b1))if(a4.fG(a5,a6,a7,b2))a4.di(a5,a6,a7)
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
for(s=2*a2,r=a0.length,q=a.d,p=a.e,o=a0.$flags|0,n=0;n<a4;++n,a1+=a3)if(a.fO(a0,a1,a2,a5,a6))if(a.fG(a0,a1,a2,a7))a.di(a0,a1,a2)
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
di(a,b,c){var s,r,q,p,o,n,m,l,k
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
fG(a,b,c,d){var s,r,q,p,o,n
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
fN(a,b,c,d){var s,r,q,p,o,n,m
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
fO(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g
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
bN(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=t.m6.a(a.a),d=t.D.a(a0.a),c=this.f,b=a.d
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
nb(a,b,c){this.bN(a,b)
if(c)this.bN(A.w(a,null,16),A.w(b,null,4))},
d7(a,b){var s,r,q,p,o,n
for(s=J.d(a.a,a.d)+4+65536,r=0;r<4;++r)for(q=r*32,p=0;p<4;++p){o=p+q
n=J.d(b.a,b.d+o)+(B.a.j(s,3)-8192)
if(!((n&-256)>>>0===0))n=n<0?0:255
J.a_(b.a,b.d+o,n)}},
ia(a,b){var s=this,r=null
if(J.d(a.a,a.d)!==0)s.d7(a,b)
if(J.d(a.a,a.d+16)!==0)s.d7(A.w(a,r,16),A.w(b,r,4))
if(J.d(a.a,a.d+32)!==0)s.d7(A.w(a,r,32),A.w(b,r,128))
if(J.d(a.a,a.d+48)!==0)s.d7(A.w(a,r,48),A.w(b,r,132))}}
A.l0.prototype={}
A.lc.prototype={}
A.le.prototype={}
A.fo.prototype={}
A.ld.prototype={}
A.kV.prototype={}
A.bU.prototype={}
A.fu.prototype={}
A.iq.prototype={}
A.fv.prototype={}
A.fw.prototype={}
A.fq.prototype={
cn(){var s,r,q,p,o=this,n=o.b
if(n.au(8)!==47)return!1
s=n.au(14)+1
r=n.au(14)+1
q=n.au(1)
o.dy=s
o.fr=r
p=o.c
p.f=B.aA
p.a=s
p.b=r
p.d=q!==0
if(n.au(3)!==0)return!1
return!0},
bU(){var s,r,q,p,o,n,m=this,l=null
m.f=0
if(!m.cn())return l
m.cK(m.dy,m.fr,!0)
m.f_(m.dy)
s=m.dy
m.d=A.V(l,l,B.e,0,B.j,m.fr,l,0,4,l,B.e,s,!1)
s=m.cx
s.toString
r=m.c
q=r.a
p=r.b
if(!m.dX(s,q,p,p,m.gla()))return l
s=r.w
if(s.length!==0){o=A.v(new A.ai(s),!1,l,0)
s=m.d
s.toString
s.e=A.mO(o)}n=r.r
if(n!=null)m.d.c=new A.bI("ICC_PROFILE",B.S,n)
return m.d},
f_(a){var s,r=this,q=r.c
q=q.a*q.b+a
s=new Uint32Array(q+a*16)
r.cx=s
r.cy=J.C(B.o.gq(s),0,null)
r.db=q
return!0},
lE(a){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=l.b
r=s.au(2)
q=l.CW
p=B.a.P(1,r)
if((q&p)>>>0!==0)return!1
l.CW=(q|p)>>>0
o=new A.ip(B.cC)
B.c.C(l.ch,o)
if(!(r<4))return A.a(B.c6,r)
q=B.c6[r]
o.a=q
o.b=a[0]
o.c=a[1]
switch(q.a){case 0:case 1:s=s.au(3)+2
o.e=s
o.d=l.cK(A.cg(o.b,s),A.cg(o.c,o.e),!1)
break
case 3:n=s.au(8)+1
if(n>16)m=0
else if(n>4)m=1
else{s=n>2?2:3
m=s}B.c.i(a,0,A.cg(o.b,m))
o.e=m
o.d=l.cK(n,1,!1)
l.kg(n,o)
break
case 2:break}return!0},
cK(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(c)for(s=k.b,r=t.t,q=b,p=a;s.au(1)!==0;){o=A.j([p,q],r)
if(!k.lE(o))throw A.e(A.k("Invalid Transform"))
p=o[0]
q=o[1]}else{q=b
p=a}s=k.b
if(s.au(1)!==0){n=s.au(4)
if(!(n>=1&&n<=11))throw A.e(A.k("Invalid Color Cache"))}else n=0
if(!k.ls(p,q,n,c))throw A.e(A.k("Invalid Huffman Codes"))
if(n>0){s=B.a.P(1,n)
k.w=s
k.x=new A.l5(new Uint32Array(s),32-n)}else k.w=0
s=k.c
s.a=p
s.b=q
m=k.z
k.Q=A.cg(p,m)
k.y=m===0?4294967295:B.a.P(1,m)-1
if(c){k.f=0
return null}l=new Uint32Array(p*q)
if(!k.dX(l,p,q,q,null))throw A.e(A.k("Failed to decode image data."))
k.f=0
return l},
dX(b6,b7,b8,b9,c0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=506832829
t.ec.a(c0)
s=b4.f
r=B.a.a3(s,b7)
q=B.a.a6(s,b7)
p=b7*b8
o=b7*b9
if(s>=o){if(c0!=null)c0.$2(b9,!1)
return!0}n=b4.fw(q,r)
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
a1=B.a.a1(A.cl(a0,b5),b)
a&2&&A.b(d)
if(!(a1<d.length))return A.a(d,a1)
d[a1]=a0;++s}q=c}continue}if(i.a>=32)i.cj()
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
a1=B.a.a1(A.cl(a0,b5),b)
a&2&&A.b(d)
if(!(a1<d.length))return A.a(d,a1)
d[a1]=a0;++s}q=c}continue}}else a4=n.cq(0,i)
if(a4<256){if(n.b){d=n.c
g&2&&A.b(b6)
if(!(f>=0&&f<m))return A.a(b6,f)
b6[f]=(d|a4<<8)>>>0}else{a5=n.cq(1,i)
if(i.a>=32)i.cj()
a6=A.q1(n.cq(2,i),a4,a5,n.cq(3,i))
g&2&&A.b(b6)
if(!(f>=0&&f<m))return A.a(b6,f)
b6[f]=a6}++f;++q
if(q>=b7){++r
if(h&&r<=b9)c0.$2(r,!0)
if(k!=null)for(d=k.a,b=k.b,a=d.$flags|0;s<f;){if(!(s>=0&&s<m))return A.a(b6,s)
a0=b6[s]
a1=B.a.a1(A.cl(a0,b5),b)
a&2&&A.b(d)
if(!(a1<d.length))return A.a(d,a1)
d[a1]=a0;++s}q=c}}else if(a4<280){a7=b4.dm(a4-256)
a8=n.cq(4,i)
if(i.a>=32)i.cj()
a9=b4.fP(b7,b4.dm(a8))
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
a1=B.a.a1(A.cl(a0,b5),b)
a&2&&A.b(d)
if(!(a1<d.length))return A.a(d,a1)
d[a1]=a0;++s}}else if(a4<l){b2=a4-280
while(s<f){k.toString
if(!(s>=0&&s<m))return A.a(b6,s)
d=b6[s]
b=k.a
a=B.a.a1(A.cl(d,b5),k.b)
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
b3=B.a.a1(A.cl(a1,b5),a)
a0&2&&A.b(d)
if(!(b3<b))return A.a(d,b3)
d[b3]=a1;++s}q=c}}else return!1}if(h)c0.$2(r>b9?b9:r,!1)
b4.f=f
return!0},
kM(){var s,r,q,p,o,n,m,l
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
kj(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(b&&B.a.a6(a,16)!==0)return
s=g.r
r=a-s
q=g.dy
p=q*s
while(r>0){o=r>16?16:r
n=q*o
m=q*s
l=g.db
g.f0(s,o,p)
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
jD(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="_pixels8",d=f.f,c=B.a.a3(d,a1),b=B.a.a6(d,a1),a=a1*a2,a0=a1*a3
if(d>=a0){f.dk(c)
return!0}s=f.fw(b,c)
r=f.y
q=f.b
for(;;){if(!(!q.b&&d<a0))break
if((b&r)>>>0===0){p=f.cM(f.as,f.Q,f.z,b,c)
o=f.ax
if(!(p<o.length))return A.a(o,p)
s=o[p]}if(q.a>=32)q.cj()
n=s.cq(0,q)
if(n<256){o=f.cy
o===$&&A.c(e)
o.$flags&2&&A.b(o)
if(!(d>=0&&d<o.length))return A.a(o,d)
o[d]=n;++d;++b
if(b>=a1){++c
if(B.a.a6(c,16)===0)f.dk(c)
b=0}}else if(n<280){m=f.dm(n-256)
l=s.cq(4,q)
if(q.a>=32)q.cj()
k=f.fP(a1,f.dm(l))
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
if(B.a.a6(c,16)===0)f.dk(c)}if(d<a0&&(b&r)>>>0!==0){p=f.cM(f.as,f.Q,f.z,b,c)
o=f.ax
if(!(p<o.length))return A.a(o,p)
s=o[p]}}else return!1}f.dk(c)
f.f=d
return!0},
dk(a){var s,r,q=this,p=q.r,o=a-p,n=q.cy
n===$&&A.c("_pixels8")
s=A.v(n,!1,null,q.c.a*p)
if(o>0){n=q.dx
n.toString
r=A.v(n,!1,null,q.dy*p)
n=q.ch
if(0>=n.length)return A.a(n,0)
n[0].mg(p,p+o,s,r)}q.r=a},
lb(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.c.a,f=h.r
if(b)if(B.a.a6(a,16)!==0)return
s=a-f
if(s<=0){h.r=a
return}h.f0(f,s,g*f)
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
f0(a,b,c){var s,r=this,q=r.ch,p=q.length,o=r.c.a,n=a+b,m=r.db,l=r.cx
l.toString
B.o.ac(l,m,m+o*b,l,c)
for(;s=p-1,p>0;p=s){if(!(s>=0&&s<q.length))return A.a(q,s)
o=q[s]
l=r.cx
l.toString
o.mN(a,n,l,m,l,m)}},
ls(a,b,a0,a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=1,c=null
if(a1&&e.b.au(1)!==0){s=2+e.b.au(3)
r=A.cg(a,s)
q=A.cg(b,s)
p=r*q
o=e.cK(r,q,!1)
if(o==null)return!1
e.z=s
for(n=o.length,m=o.$flags|0,l=d,k=0;k<p;++k){if(!(k<n))return A.a(o,k)
j=o[k]>>>8&65535
m&2&&A.b(o)
o[k]=j
if(j>=l)l=j+1}if(l>1){c=new Int32Array(l)
B.u.a9(c,0,l,-1)
for(d=0,k=0;k<p;++k){if(!(k<n))return A.a(o,k)
i=o[k]
if(!(i<l))return A.a(c,i)
if(c[i]===-1){h=d+1
c[i]=d
d=h}g=c[i]
m&2&&A.b(o)
o[k]=g}}else d=l}else{o=null
l=1}if(e.b.b)return!1
f=e.lt(a0,d,l,c)
if(f==null)return!1
e.as=o
e.at=d
e.ax=f
return!0},
ek(a,b,c,d,e,f){var s,r=a.a,q=a.b,p=d
do{p-=c
s=q+(b+p)
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
s.a=e
s.b=f}while(p>0)},
kQ(a,b,c){var s=B.a.V(1,b-c)
while(b<15){s-=a[b]
if(s<=0)break;++b
s=s<<1>>>0}return b-c},
fC(a,b){var s=B.a.V(1,b-1)
while((a&s)>>>0!==0)s=s>>>1
return s!==0?((a&s-1)>>>0)+s:a},
f5(a5,a6,a7,a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=B.a.P(1,a6),a3=new Int32Array(16),a4=new Int32Array(16)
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
a1.ek(a5,0,1,a2,0,a9[0])}return a2}l=a2-1
for(s=a5==null,k=0,j=1,i=1,r=0,p=1,h=2;p<=a6;++p,h=h<<1>>>0){i=i<<1>>>0
j+=i
if(!(p<16))return A.a(a3,p)
i-=a3[p]
if(i<0)return 0
if(s)continue
for(g=p&255;a3[p]>0;a3[p]=a3[p]-1,r=f){f=r+1
if(!(r>=0&&r<a9.length))return A.a(a9,r)
a1.ek(a5,k,h,a2,g,a9[r])
k=a1.fC(k,p)}}for(p=a6+1,s=!s,e=a2,d=0,c=4294967295,h=2;p<=15;++p,h=h<<1>>>0){i=i<<1>>>0
j+=i
i-=a3[p]
if(i<0)return 0
for(g=p-a6&255;a3[p]>0;a3[p]=a3[p]-1){b=(k&l)>>>0
if(b!==c){if(s)d+=e
a=a1.kQ(a3,p,a6)
e=B.a.V(1,a)
a2+=e
if(s){q=a5.a
m=a5.b+b
if(!(m>=0&&m<q.length))return A.a(q,m)
m=q[m]
m.a=a+a6&255
m.b=d-b}c=b}if(s){f=r+1
if(!(r>=0&&r<a9.length))return A.a(a9,r)
a0=a9[r]
a1.ek(a5,d+B.a.a7(k,a6),h,e,g,a0)
r=f}k=a1.fC(k,p)}}if(j!==2*a4[15]-1)return 0
return a2},
hf(a,b,c,d){var s,r,q,p,o,n,m=this.f5(null,b,c,d,null)
if(m===0||a==null)return m
s=a.b
r=s.d
q=s.e
if(r+m>=q){p=new A.ey()
if(m>q)q=m
o=A.mS(q)
p.e=q
p.b=p.a=o
a.b=p
s=p}n=new Uint16Array(d)
this.f5(s.b,b,c,d,n)
return m},
lr(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=new A.hj(new A.ey())
c.eT(128)
if(this.hf(c,7,a,19)===0)return!1
s=this.b
if(s.au(1)!==0){r=2+s.au(2+2*s.au(3))
if(r>b)return!1}else r=b
for(q=8,p=0;p<b;r=o){o=r-1
if(r===0)break
if(s.a>=32)s.cj()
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
if(!(i<3))return A.a(B.bq,i)
h=B.bq[i]
g=B.eh[i]
f=s.au(h)+g
if(p+f>b)return!1
e=k===16?q:0
for(n=a0.$flags|0;d=f-1,f>0;f=d,p=j){j=p+1
n&2&&A.b(a0)
if(!(p>=0&&p<a0.length))return A.a(a0,p)
a0[p]=e}}}return!0},
fU(a,b,c){var s,r,q,p,o,n,m,l=this.b,k=l.au(1)
B.u.a9(b,0,a,0)
if(k!==0){s=l.au(1)
r=l.au(l.au(1)===0?1:8)
b.$flags&2&&A.b(b)
q=b.length
if(!(r<q))return A.a(b,r)
b[r]=1
if(s+1===2){r=l.au(8)
if(!(r<q))return A.a(b,r)
b[r]=1}p=!0}else{o=new Int32Array(19)
n=l.au(4)+4
for(m=0;m<n;++m){if(!(m<19))return A.a(B.an,m)
s=B.an[m]
q=l.au(3)
if(!(s<19))return A.a(o,s)
o[s]=q}p=this.lr(o,a,b)}return p&&!l.b?this.hf(c,8,b,a):0},
dc(a,b,c){var s=c.a,r=a.a
c.a=s+r
c.b=(c.b|B.a.P(a.b,b))>>>0
return r},
jf(a){var s,r,q,p,o,n,m,l,k,j,i=this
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
j=B.a.a7(o,i.dc(k,8,n))
if(1>=r)return A.a(s,1)
m=s[1]
l=m.a
m=m.b+j
if(!(m<l.length))return A.a(l,m)
j=B.a.a7(j,i.dc(l[m],16,n))
if(2>=r)return A.a(s,2)
m=s[2]
l=m.a
m=m.b+j
if(!(m<l.length))return A.a(l,m)
j=B.a.a7(j,i.dc(l[m],0,n))
if(3>=r)return A.a(s,3)
m=s[3]
l=m.a
m=m.b+j
if(!(m<l.length))return A.a(l,m)
B.a.a7(j,i.dc(l[m],24,n))}}},
lt(a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=null,a7=a9>0,a8=280+(a7?B.a.P(1,a9):0)
if(!(a9<12))return A.a(B.bA,a9)
s=B.bA[a9]
r=b2==null
if(r&&b0!==b1)return a6
q=new Int32Array(a8)
p=J.ag(b0,t.co)
for(o=0;o<b0;++o)p[o]=A.rc()
n=new A.hj(new A.ey())
n.eT(b0*s)
a5.ay=n
for(n=!r,m=0;m<b1;++m){if(n){if(!(m<b2.length))return A.a(b2,m)
l=b2[m]===-1}else l=!1
if(l)for(k=0;k<5;++k){j=B.bC[k]
if(a5.fU(k===0&&a7?j+B.a.P(1,a9):j,q,a6)===0)return a6}else{if(r)l=m
else{if(!(m<b2.length))return A.a(b2,m)
l=b2[m]}if(!(l>=0&&l<b0))return A.a(p,l)
i=p[l]
h=i.a
for(l=h.length,g=0,f=!0,e=0,k=0;k<5;++k){j=B.bC[k]
if(k===0&&a7)j+=B.a.P(1,a9)
d=a5.fU(j,q,a5.ay)
c=a5.ay.b.b
c.toString
B.c.i(h,k,c)
if(d===0)return a6
if(f&&B.iG[k]===1){if(!(k<l))return A.a(h,k)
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
if(l)a5.jf(i)}}return p},
dm(a){var s
if(a<4)return a+1
s=B.a.j(a-2,1)
return B.a.P(2+(a&1),s)+this.b.au(s)+1},
fP(a,b){var s,r,q
if(b>120)return b-120
else{s=b-1
if(!(s>=0))return A.a(B.bD,s)
r=B.bD[s]
q=(r>>>4)*a+(8-(r&15))
return q>=1?q:1}},
kg(a,b){var s,r,q,p,o,n,m,l,k=B.a.P(1,B.a.a7(8,b.e)),j=new Uint32Array(k),i=b.d
i.toString
s=J.C(B.o.gq(i),0,null)
r=J.C(B.o.gq(j),0,null)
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
fw(a,b){var s=this,r=s.cM(s.as,s.Q,s.z,a,b),q=s.ax
if(!(r<q.length))return A.a(q,r)
return q[r]}}
A.hB.prototype={
mB(a,b){return this.kj(a,b)}}
A.l2.prototype={}
A.l3.prototype={
gt(a){return this.c}}
A.l8.prototype={}
A.la.prototype={}
A.mh.prototype={
$1(a){A.n(a)
return a>=1&&a<this.a},
$S:52}
A.lR.prototype={
j_(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a,f=1
for(;;){s=B.a.P(1,f)
if(!(s<g&&f<18))break;++f}h.e!==$&&A.A("_shift")
h.e=32-f
r=new Int32Array(s)
B.u.a9(r,0,s,-1)
h.d!==$&&A.A("_head")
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
mC(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
if(d<=2)return
s=e.b
r=e.c
q=e.d
q===$&&A.c("_head")
for(p=d-1,o=s.length,n=e.e,m=q.length,l=r.$flags|0,k=q.$flags|0,j=0;j<p;j=h){if(!(j<o))return A.a(s,j)
i=s[j]
h=j+1
if(!(h<o))return A.a(s,h)
g=A.cl(s[h],3332679571)
i=A.cl(i,1540483478)
n===$&&A.c("_shift")
f=B.a.iw(g+i>>>0,n)
if(!(f<m))return A.a(q,f)
i=q[f]
l&2&&A.b(r)
if(!(j<r.length))return A.a(r,j)
r[j]=i
k&2&&A.b(q)
q[f]=j}l&2&&A.b(r)
if(!(p<r.length))return A.a(r,p)
r[p]=-1}}
A.l6.prototype={
ghY(){var s,r=this,q=r.f
if(q===$){s=new A.l7(r).$0()
r.f!==$&&A.nM("lengthBits")
r.f=s
q=s}return q},
hM(a,b){var s=A.iO(b,a),r=A.pZ(s),q=this.e,p=A.iU(s)
if(!(p>=0&&p<q.length))return A.a(q,p)
return q[p]+r.a}}
A.l7.prototype={
$0(){var s,r,q,p,o,n=new Float64Array(4096)
for(s=this.a.a,r=s.length,q=1;q<=4095;++q){p=A.pU(q)
o=A.iS(q)
if(!(o>=0&&o<r))return A.a(s,o)
o=s[o]
if(!(q<4096))return A.a(n,q)
n[q]=o+p.a}return n},
$S:18}
A.il.prototype={
d5(){var s,r,q,p=this.a
if(p<32){s=this.d
r=B.a.a1(s[0],p)
s=s[1]
if(!(p>=0))return A.a(B.a7,p)
q=r+((s&B.a7[p])>>>0)*(B.a7[32-p]+1)}else{s=this.d
q=p===32?s[1]:B.a.a1(s[1],p-32)}return q},
au(a){var s,r,q=this
if(!q.b&&a<25){s=q.d5()
if(!(a<33))return A.a(B.a7,a)
r=B.a7[a]
q.a+=a
q.cj()
return(s&r)>>>0}else{q.b=!0
throw A.e(A.k("Not enough data in input."))}},
cj(){var s,r,q,p=this,o=p.c,n=p.d,m=n.$flags|0,l=o.c
for(;;){if(!(p.a>=8&&o.d<l))break
s=J.d(o.a,o.d++)
r=n[0]
q=n[1]
m&2&&A.b(n)
n[0]=(r>>>8)+(q&255)*16777216
n[1]=q>>>8
n[1]=(n[1]|s*16777216)>>>0
p.a-=8}}}
A.im.prototype={
kB(){var s=this.a,r=new Uint8Array(s.length*2)
B.d.ap(r,0,this.b,s)
this.a=r},
U(a,b){var s,r,q,p,o,n=this
while(b>0){s=n.d
r=8-s
q=b<r?b:r
p=B.a.V(1,q)
n.c=(n.c|B.a.V((a&p-1)>>>0,s))>>>0
a=B.a.aK(a,q)
b-=q
s+=q
n.d=s
if(s===8){s=n.b
p=n.a
o=p.length
if(s===o){o=new Uint8Array(o*2)
B.d.ap(o,0,s,p)
n.a=o
s=o}else s=p
p=n.b++
o=n.c
s.$flags&2&&A.b(s)
if(!(p<s.length))return A.a(s,p)
s[p]=o
n.d=n.c=0}}},
hT(){var s,r,q,p=this
if(p.d>0){if(p.b===p.a.length)p.kB()
s=p.a
r=p.b++
q=p.c
s.$flags&2&&A.b(s)
if(!(r<s.length))return A.a(s,r)
s[r]=q
p.d=p.c=0}},
eB(){var s=this.b,r=this.a
return s===r.length?r:new Uint8Array(A.p(A.nl(r,0,s)))}}
A.l5.prototype={}
A.mc.prototype={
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
$S:19}
A.md.prototype={
$1(a){return B.a.a1(A.cl(a,506832829),this.a)},
$S:19}
A.fr.prototype={}
A.l9.prototype={
my(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=a3.gN(),a2=a3.gJ()
if(a1<=0||a2<=0||a1>16383||a2>16383)throw A.e(A.k("WebP images must be between 1x1 and 16383x16383, got "+a1+"x"+a2))
s=a1*a2
r=new Uint8Array(s)
q=new Uint8Array(s)
p=new Uint8Array(s)
o=new Uint8Array(s)
n=a3.gae()===2||a3.gae()===4
m=a3.gae()===1
l=a3.gH()
k=l===255?1:255/l
for(j=k===1,i=!1,h=0,g=0;g<a2;++g)for(f=0;f<a1;++f){e=a3.a
d=e==null?null:e.S(f,g,null)
if(d==null)d=new A.E()
c=m?d.gu():d.gA()
b=m?d.gu():d.gB()
if(j){e=B.a.G(B.b.h(c),0,255)
if(!(h>=0&&h<s))return A.a(r,h)
r[h]=e
e=B.a.G(B.b.h(d.gu()),0,255)
if(!(h<s))return A.a(q,h)
q[h]=e
e=B.a.G(B.b.h(b),0,255)
if(!(h<s))return A.a(p,h)
p[h]=e
e=n?B.a.G(B.b.h(d.gv()),0,255):255
if(!(h<s))return A.a(o,h)
o[h]=e}else{e=B.a.G(B.b.aw(c*k),0,255)
if(!(h>=0&&h<s))return A.a(r,h)
r[h]=e
e=B.a.G(B.b.aw(d.gu()*k),0,255)
if(!(h<s))return A.a(q,h)
q[h]=e
e=B.a.G(B.b.aw(b*k),0,255)
if(!(h<s))return A.a(p,h)
p[h]=e
e=n?B.a.G(B.b.aw(d.gv()*k),0,255):255
if(!(h<s))return A.a(o,h)
o[h]=e}if(!(h>=0&&h<s))return A.a(o,h)
if(o[h]!==255)i=!0;++h}j=i?1:0
a=a1-1|a2-1<<14|j<<28
a0=A.a0(!1,8192)
a0.n(47)
a0.n(a&255)
a0.n(a>>>8&255)
a0.n(a>>>16&255)
a0.n(a>>>24&255)
a0.a2(this.mx(q,r,p,o,a1,a2,i))
return J.C(B.d.gq(a0.c),0,a0.a)},
mx(a4,a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=a8+16-1,a=B.a.T(b,16),a0=a9+16-1,a1=B.a.T(a0,16),a2=a8*a9,a3=new Uint32Array(a2)
for(s=a7.length,r=a4.length,q=a5.length,p=a6.length,o=0;o<a2;++o){if(!(o<s))return A.a(a7,o)
n=a7[o]
if(!(o<r))return A.a(a4,o)
m=a4[o]
if(!(o<q))return A.a(a5,o)
l=a5[o]
if(!(o<p))return A.a(a6,o)
a3[o]=(n<<24|m<<16|l<<8|a6[o])>>>0}k=c.jg(a4,a5,a6,a7,a2)
if(k!=null){j=new A.im(new Uint8Array(4096))
c.m7(j,k,a4,a5,a6,a7,a8,a9)
j.hT()
return j.eB()}i=A.vK(a3,a8,a9,4)
n=i.a
if(n){c.j6(a4,a5,a6,a2)
for(o=0;o<a2;++o){if(!(o<s))return A.a(a7,o)
m=a7[o]
if(!(o<r))return A.a(a4,o)
l=a4[o]
if(!(o<q))return A.a(a5,o)
h=a5[o]
if(!(o<p))return A.a(a6,o)
a3[o]=(m<<24|l<<16|h<<8|a6[o])>>>0}}if(i.b){g=A.wy(a3,a8,a9,a,a1,16)
A.vN(a3,a4,a5,a6,a7,a8,a9,a,16,g)}else g=null
if(i.c){f=A.wx(a4,a5,a6,a8,a9,4)
if(f!=null)A.vM(a4,a5,a6,a8,a9,4,f)}else f=null
j=new A.im(new Uint8Array(4096))
if(n){j.U(1,1)
j.U(2,2)}if(g!=null){j.U(1,1)
j.U(0,2)
j.U(2,3)
A.xg(j,a,a1,g)}if(f!=null){e=B.a.j(b,4)
d=B.a.j(a0,4)
j.U(1,1)
j.U(1,2)
j.U(2,3)
c.m2(j,e,d,f)}j.U(0,1)
c.cU(j,a4,a5,a6,a7,a8,a2,!0)
j.hT()
return j.eB()},
cU(d8,d9,e0,e1,e2,e3,e4,e5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4="green",d5=A.vV(d9,e0,e1,e2,e4,e3),d6=new Int32Array(e4),d7=new A.l8(e4,d6,new Int32Array(e4))
A.tF(d5,d7)
A.wo(d5,A.tE(d7,d9,e0,e1,e2,e3),d9,e0,e1,e2,e3,d7)
s=A.wu(d7)
r=s.a
q=s.b
p=s.c
o=s.d
n=s.e
m=p.length
l=new Int32Array(m)
k=new Int32Array(m)
for(d6=o.length,j=0;j<m;++j){l[j]=A.iS(p[j])
if(!(j<d6))return A.a(o,j)
k[j]=A.iU(A.iO(e3,o[j]))}i=q.length
h=new Int32Array(i)
g=A.ww(d9,e0,e1,e2,r,q,p,o,e3,h)
f=g>0
e=280+(f?B.a.V(1,g):0)
if(f){d8.U(1,1)
d8.U(g,4)}else d8.U(0,1)
d=e5?this.lK(d9,e0,e1,e2,r,q,l,k,n,h,e3,e4,e):null
if(e5)if(d==null)d8.U(0,1)
else{d8.U(1,1)
d8.U(d.a-2,3)
this.m5(d8,d)}f=d==null
c=f?null:d.d.b
if(c==null)c=1
b=r.length
a=new Int32Array(b)
if(!f){a0=d.d.a
a1=d.a
a2=d.b
for(f=a0.length,a3=n.length,a4=0,a5=0,a6=0;a6<b;++a6){if(!(a6<a3))return A.a(n,a6)
a7=n[a6]
while(a8=a7-a4,a8>=e3){a4+=e3;++a5}a8=B.a.a1(a5,a1)*a2+B.a.aK(a8,a1)
if(!(a8<f))return A.a(a0,a8)
a[a6]=a0[a8]}}a9=J.ag(c,t.d)
for(b0=0;b0<c;++b0)a9[b0]=A.ft(e)
for(f=d9.length,a3=e0.length,a8=e1.length,b1=e2.length,b2=0,b3=0,a6=0;a6<b;++a6){b4=a[a6]
if(!(b4>=0&&b4<c))return A.a(a9,b4)
b5=a9[b4]
if(r[a6]!==0){if(!(b2<i))return A.a(h,b2)
b6=h[b2]
b7=b2+1
b8=q[b2]
if(b6>=0)b5.ho(b6)
else{if(!(b8>=0&&b8<f))return A.a(d9,b8)
b4=d9[b8]
if(!(b8<a3))return A.a(e0,b8)
b9=e0[b8]
if(!(b8<a8))return A.a(e1,b8)
c0=e1[b8]
if(!(b8<b1))return A.a(e2,b8)
b5.hs(b4,b9,c0,e2[b8])}b2=b7}else{if(!(b3<m))return A.a(l,b3)
b5.hp(l[b3],k[b3]);++b3}}c1=A.j([],t.bm)
for(b4=t.L,b0=0;b0<c;++b0){b5=a9[b0]
b9=A.e8(b5.b,e,15)
c0=A.e8(b5.c,256,15)
c2=A.e8(b5.d,256,15)
c3=A.e8(b5.e,256,15)
c4=A.e8(b5.f,40,15)
c5=new A.iy(e,b9,c0,c2,c3,c4)
A.fV(d8,e,b9)
A.fV(d8,256,c0)
A.fV(d8,256,c2)
A.fV(d8,256,c3)
A.fV(d8,40,c4)
c5.r=b4.a(A.e9(new Int32Array(A.p(b9)),e))
c5.w=b4.a(A.e9(new Int32Array(A.p(c0)),256))
c5.x=b4.a(A.e9(new Int32Array(A.p(c2)),256))
c5.y=b4.a(A.e9(new Int32Array(A.p(c3)),256))
c5.z=b4.a(A.e9(new Int32Array(A.p(c4)),40))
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
d8.U(b9,c0[c2])}else{b9===$&&A.c(d4)
if(!(b8>=0&&b8<a3))return A.a(e0,b8)
c2=e0[b8]
b4.a(b9)
b4.a(c0)
b9=B.c.k(b9,c2)
if(c2>>>0!==c2||c2>=c0.length)return A.a(c0,c2)
d8.U(b9,c0[c2])
c2=c6.w
c2===$&&A.c("red")
if(!(b8<f))return A.a(d9,b8)
c0=d9[b8]
b4.a(c2)
b9=b4.a(c6.c)
c2=B.c.k(c2,c0)
if(c0>>>0!==c0||c0>=b9.length)return A.a(b9,c0)
d8.U(c2,b9[c0])
c0=c6.x
c0===$&&A.c("blue")
if(!(b8<a8))return A.a(e1,b8)
b9=e1[b8]
b4.a(c0)
c2=b4.a(c6.d)
c0=B.c.k(c0,b9)
if(b9>>>0!==b9||b9>=c2.length)return A.a(c2,b9)
d8.U(c0,c2[b9])
b9=c6.y
b9===$&&A.c("alpha")
if(!(b8<b1))return A.a(e2,b8)
c2=e2[b8]
b4.a(b9)
c0=b4.a(c6.e)
b9=B.c.k(b9,c2)
if(c2>>>0!==c2||c2>=c0.length)return A.a(c0,c2)
d8.U(b9,c0[c2])}b2=b7}else{if(!(b3<m))return A.a(p,b3)
c7=p[b3]
if(!(b3<d6))return A.a(o,b3)
c8=o[b3];++b3
b9=c6.r
b9===$&&A.c(d4)
c0=A.iS(c7)
b4.a(b9)
c2=b4.a(c6.b)
if(!(c0>=0&&c0<b9.length))return A.a(b9,c0)
b9=b9[c0]
if(!(c0<c2.length))return A.a(c2,c0)
d8.U(b9,c2[c0])
c9=A.pU(c7)
d0=c9.a
if(d0>0)d8.U(c9.b,d0)
d1=A.iO(e3,c8)
b9=c6.z
b9===$&&A.c("dist")
c0=A.iU(d1)
b4.a(b9)
c2=b4.a(c6.f)
if(!(c0>=0&&c0<b9.length))return A.a(b9,c0)
b9=b9[c0]
if(!(c0<c2.length))return A.a(c2,c0)
d8.U(b9,c2[c0])
d2=A.pZ(d1)
d3=d2.a
if(d3>0)d8.U(d2.b,d3)}}},
lK(b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=B.a.a3(c6,c5)
for(s=b9.length,r=c1.length,q=c2.length,p=c3.length,o=b5.length,n=b6.length,m=b7.length,l=b8.length,k=c4.length,j=c0.length,i=t.d,h=null,g=0;g<3;++g){f=B.ev[g]
e=B.a.P(1,f)
d=B.a.j(c5+e-1,f)
c=B.a.j(b4+e-1,f)
e=d*c
if(e<2||e>2600)continue
b=J.ag(e,i)
for(a=0;a<e;++a)b[a]=A.ft(c7)
for(a0=0,a1=0,a2=0,a3=0,a4=0;a4<s;++a4){if(!(a4<p))return A.a(c3,a4)
a5=c3[a4]
while(a6=a5-a2,a6>=c5){a2+=c5;++a3}a6=B.a.a7(a3,f)*d+B.a.j(a6,f)
if(!(a6<e))return A.a(b,a6)
a7=b[a6]
if(b9[a4]!==0){if(!(a0<k))return A.a(c4,a0)
a8=c4[a0]
a9=a0+1
if(!(a0<j))return A.a(c0,a0)
b0=c0[a0]
if(a8>=0)a7.ho(a8)
else{if(!(b0>=0&&b0<o))return A.a(b5,b0)
a6=b5[b0]
if(!(b0<n))return A.a(b6,b0)
b1=b6[b0]
if(!(b0<m))return A.a(b7,b0)
b2=b7[b0]
if(!(b0<l))return A.a(b8,b0)
a7.hs(a6,b1,b2,b8[b0])}a0=a9}else{if(!(a1<r))return A.a(c1,a1)
a6=c1[a1]
if(!(a1<q))return A.a(c2,a1)
a7.hp(a6,c2[a1]);++a1}}b3=A.vU(b)
if(b3!=null)e=h==null||b3.c<h.d.c
else e=!1
if(e)h=new A.lS(f,d,c,b3)}return h},
m5(a,b){var s,r,q,p,o,n=b.b,m=n*b.c,l=new Uint8Array(m),k=new Uint8Array(m),j=new Uint8Array(m),i=new Uint8Array(m)
B.d.a9(i,0,m,255)
for(s=b.d.a,r=s.length,q=0;q<m;++q){if(!(q<r))return A.a(s,q)
p=s[q]
o=B.a.j(p,8)
if(!(q<m))return A.a(l,q)
l[q]=o&255
if(!(q<m))return A.a(k,q)
k[q]=p&255}this.cU(a,l,k,j,i,n,m,!1)},
jg(a,b,c,d,e){var s,r,q,p,o,n,m,l,k=A.n_(t.p)
for(s=d.length,r=a.length,q=b.length,p=c.length,o=0;o<e;++o){if(!(o<s))return A.a(d,o)
n=d[o]
if(!(o<r))return A.a(a,o)
m=a[o]
if(!(o<q))return A.a(b,o)
l=b[o]
if(!(o<p))return A.a(c,o)
if(k.C(0,(n<<24|m<<16|l<<8|c[o])>>>0)&&k.a>256)return null}s=A.t(k,k.$ti.c)
B.c.eK(s)
return new Uint32Array(A.p(s))},
m7(b5,b6,b7,b8,b9,c0,c1,c2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=b6.length
b5.U(1,1)
b5.U(3,2)
b5.U(b4-1,8)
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
p[k]=i-l&255}this.cU(b5,s,r,q,p,b4,b4,!1)
b5.U(0,1)
e=t.p
d=A.I(e,e)
for(k=0;k<b4;++k)d.i(0,b6[k],k)
if(b4>16)c=0
else if(b4>4)c=1
else{e=b4>2?2:3
c=e}b=A.tG(c1,c)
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
a0[k]=a8}else{a9=B.a.a7(8,c)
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
b2=a7+B.a.a7(b1,c)
if(!(b2<a))return A.a(a0,b2)
a8=a0[b2]
b3=B.a.P(b3,((b1&a5)>>>0)*a9)
if(!(b2<a))return A.a(a0,b2)
a0[b2]=(a8|b3)>>>0}}this.cU(b5,a1,a0,a1,a1,b,a,!0)},
j6(a,b,c,d){var s,r,q,p,o,n,m,l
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
m2(a,b,c,d){var s,r,q,p,o,n,m,l
t.o6.a(d)
s=b*c
r=new Uint8Array(s)
q=new Uint8Array(s)
p=new Uint8Array(s)
o=new Uint8Array(s)
B.d.a9(o,0,s,255)
for(n=d.length,m=0;m<s;++m){if(!(m<n))return A.a(d,m)
l=d[m]
r[m]=l.c&255
q[m]=l.b&255
p[m]=l.a&255}this.cU(a,r,q,p,o,b,s,!1)}}
A.lS.prototype={}
A.iy.prototype={}
A.m9.prototype={
$0(){var s,r,q=new Float64Array(4096)
for(s=1;s<4096;++s){r=Math.log(s)
if(!(s<4096))return A.a(q,s)
q[s]=r}return q},
$S:18}
A.fs.prototype={
hs(a,b,c,d){var s,r=this,q=r.b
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
ho(a){var s,r=this.b,q=280+a
if(!(q>=0&&q<r.length))return A.a(r,q)
s=r[q]
r.$flags&2&&A.b(r)
r[q]=s+1
if(s===0)this.c8(0,q)},
hp(a,b){var s,r=this,q=r.b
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
cW(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
for(s=this.Q,r=this.as,q=0;q<5;++q){p=this.gcJ()[q]
o=a.gcJ()[q]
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
gcm(){var s,r,q,p,o,n,m,l,k=this
k.e0()
for(s=k.y,r=k.w,q=k.x,p=0,o=0;o<5;++o){n=r[o]
m=q[o]
if(m===0)n=0
else{if(m<4096){l=$.fW()
if(!(m>=0&&m<l.length))return A.a(l,m)
l=l[m]}else l=Math.log(m)
l=(n+m*l)/0.6931471805599453
n=l}p+=n+s[o]*4}return p},
hZ(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
a4.e0()
a5.e0()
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
r.r!==$&&A.nM("_arrays")
r.r=s
q=s}return q},
c8(a,b){var s,r,q,p,o,n=this.Q
if(!(a<5))return A.a(n,a)
s=n[a]
r=this.as
q=r[a]
if(q===s.length){p=q===0?8:q*2
o=new Int32Array(p)
B.u.ap(o,0,q,s)
B.c.i(n,a,o)
s=o}s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=b
r.$flags&2&&A.b(r)
r[a]=q+1},
e0(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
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
A.l4.prototype={}
A.mf.prototype={
$2(a,b){var s,r,q
A.n(a)
A.n(b)
s=this.a
r=s.length
if(!(a>=0&&a<r))return A.a(s,a)
q=s[a]
if(!(b>=0&&b<r))return A.a(s,b)
return B.a.bT(q,s[b])},
$S:37}
A.bY.prototype={}
A.da.prototype={
a8(){return"VP8LImageTransformType."+this.b}}
A.ip.prototype={
mN(a,b,c,d,e,f){var s,r,q,p,o=this,n=o.b
switch(o.a.a){case 2:o.ma(e,f,(b-a)*n)
break
case 0:o.mV(a,b,c,d,e,f)
if(b!==o.c){s=f-n
B.o.ac(e,s,s+n,c,f+(b-a-1)*n)}break
case 1:o.mh(a,b,c,d,e,f)
break
case 3:if(d===f&&o.e>0){r=b-a
q=r*A.cg(n,o.e)
p=f+r*n-q
B.o.ac(e,p,p+q,c,f)
o.hG(a,b,c,p,e,f)}else o.hG(a,b,c,d,e,f)
break}},
mg(a,b,c,d){var s,r,q,p,o,n,m=this.e,l=B.a.a7(8,m),k=this.b,j=this.d
if(l<8){s=B.a.P(1,m)-1
r=B.a.P(1,l)-1
for(q=a;q<b;++q)for(p=0,o=0;o<k;++o){if((o&s)>>>0===0){p=J.d(c.a,c.d);++c.d}m=(p&r)>>>0
if(!(m>=0&&m<j.length))return A.a(j,m)
m=j[m]
J.a_(d.a,d.d,m>>>8&255);++d.d
p=B.a.j(p,l)}}else for(q=a;q<b;++q)for(o=0;o<k;++o){n=J.d(c.a,c.d);++c.d
if(!(n>=0&&n<j.length))return A.a(j,n)
m=j[n]
J.a_(d.a,d.d,m>>>8&255);++d.d}},
hG(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=this.e,i=B.a.a7(8,j),h=this.b,g=this.d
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
o=B.a.a7(o,i)}}else for(j=c.length,q=e.$flags|0,p=a;p<b;++p)for(n=0;n<h;++n,f=l,d=m){l=f+1
g.toString
m=d+1
if(!(d>=0&&d<j))return A.a(c,d)
k=c[d]>>>8&255
if(!(k<g.length))return A.a(g,k)
k=g[k]
q&2&&A.b(e)
if(!(f>=0&&f<e.length))return A.a(e,f)
e[f]=k}},
mh(a5,a6,a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=a.b,a1=a.e,a2=B.a.P(1,a1)-1,a3=A.cg(a0,a1),a4=B.a.j(a5,a.e)*a3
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
i=$.az()
i.$flags&2&&A.b(i)
i[0]=j
j=$.aI()
if(0>=j.length)return A.a(j,0)
h=j[0]
i[0]=k
g=j[0]
f=$.iW()
f.$flags&2&&A.b(f)
f[0]=h*g
e=$.mH()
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
mV(b1,b2,b3,b4,b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=4278190080,b0=a8.b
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
h=A.cg(b0,s)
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
a0=$.tV[a]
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
ma(a,b,c){var s,r,q,p,o,n
for(s=a.length,r=a.$flags|0,q=0;q<c;++q){p=b+q
if(!(p<s))return A.a(a,p)
o=a[p]
n=o>>>8&255
r&2&&A.b(a)
a[p]=(o&4278255360|(o&16711935)+(n<<16|n)&16711935)>>>0}}}
A.lf.prototype={
ghW(){var s=this,r=s.d
if(r>1||s.e>=4||s.f>1||s.r!==0)return!1
return!0},
ml(a,b,c){var s,r,q,p,o,n,m=this
if(!m.ghW())return!1
s=m.e
if(!(s<4))return A.a(B.cc,s)
r=B.cc[s]
if(m.d===0){s=m.b
q=a*s
p=m.a
B.d.ac(c,q,q+b*s,p.a,p.d-p.b+q)}else{s=a+b
p=m.x
p===$&&A.c("_vp8l")
p.dx=c
o=p.c
if(m.y)s=p.jD(o.a,o.b,s)
else{n=p.cx
n.toString
p=p.dX(n,o.a,o.b,s,t.kX.a(p.gmA()))
s=p}if(!s)return!1}if(r!=null){s=m.b
r.$6(s,m.c,s,a,b,c)}if(m.f===1)if(!m.k9(c,m.b,m.c,a,b))return!1
if(a+b>=m.c)m.w=!0
return!0},
k9(a,b,c,d,e){if(b<=0||c<=0||d<0||e<0||d+e>c)return!1
return!0}}
A.bW.prototype={
ij(a){var s,r
a.a2(A.nO(this.a))
s=this.b
r=s.length
a.K(r)
a.a2(s)
if((r&1)===1)a.n(0)}}
A.fx.prototype={
iZ(a,b){var s=this,r=a.F()
s.w=0
s.f=(r&1)!==0
s.r=(r&2)===0
s.x=a.d-a.b
s.y=b-16}}
A.hC.prototype={}
A.hh.prototype={}
A.hi.prototype={}
A.ex.prototype={
gt(a){return this.a.length-this.b}}
A.ew.prototype={
cq(a,b){var s,r,q,p,o,n=b.d5()&255,m=this.a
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
n=n+s[r].b+((o&B.a.V(1,p)-1)>>>0)}else m=s
s=b.a
r=m.a
m=m.b+n
if(!(m>=0&&m<r.length))return A.a(r,m)
m=r[m]
b.a=s+m.a
return m.b}}
A.ey.prototype={}
A.hj.prototype={
eT(a){var s=this.b=this.a,r=A.mS(a)
s.e=a
s.b=s.a=r}}
A.dX.prototype={
a8(){return"WebPFormat."+this.b}}
A.bX.prototype={$iN:1}
A.eH.prototype={}
A.lg.prototype={
aS(a){var s,r=A.v(t.L.a(a),!1,null,0)
this.c=r
try{r=this.fv(r)
return r}catch(s){return!1}},
aL(a){return A.P(new A.lk(this,t.L.a(a)),t.f7)},
m1(a){var s,r,q,p,o,n,m,l,k,j=this,i=null,h=A.v(t.L.a(a),!1,i,0)
j.c=h
if(!j.fv(h))return i
h=new A.eH(B.az,A.j([],t.J))
j.a=h
s=j.c
s.toString
if(!j.fz(s,h))return i
h=j.a
switch(h.f.a){case 3:s=j.b
A.ax(h.a,h.b,s,!1)
for(h=j.a,r=h.z,q=r.length,p=0;p<r.length;r.length===q||(0,A.L)(r),++p,h=l){o=r[p]
h=o.c
n=o.d
A.ax(h,n,s,!1)
m=o.a
l=j.a
k=l.a
if(m+h>k||o.b+n>l.b)throw A.e(A.k("WebP frame "+h+"x"+n+" at "+m+","+o.b+" is outside the "+k+"x"+l.b+" canvas"))}h.as=h.z.length
return h
case 2:s=j.c
s.toString
s.d=h.ay
if(!A.l1(s,h).cn())return i
h=j.a
A.ax(h.a,h.b,j.b,!1)
h=j.a
h.as=h.z.length
return h
case 1:s=j.c
s.toString
s.d=h.ay
if(!A.kT(s,h).cn())return i
h=j.a
A.ax(h.a,h.b,j.b,!1)
h=j.a
h.as=h.z.length
return h
case 0:throw A.e(A.k("Unknown format for WebP"))}},
an(a){return A.P(new A.li(this,a),t.H)},
jP(a){var s,r,q,p=this,o=p.c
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
return p.m0(o.cr(s,r),a,q.d,q.c)}r=s.f
if(r===B.aA)return A.l1(o.cr(s.ch,s.ay),s).bU()
else if(r===B.b_)return A.kT(o.cr(s.ch,s.ay),s).bU()
return null},
bg(a,b){return A.P(new A.lj(this,t.L.a(a),b),t.H)},
m_(a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=this,a2=null
if(a1.aL(t.L.a(a3))==null)return a2
s=a1.a
r=s.e
if(!r)return a1.an(0)
new A.bP(a1.b,"Animation frames").cV(0,s.a,s.b,s.as)
for(s=t.N,r=t.P,q=a2,p=q,o=p,n=0;m=a1.a,n<m.as;++n){m=m.z
if(!(n<m.length))return A.a(m,n)
a4=m[n]
l=a1.an(n)
if(l==null)continue
m=a4.e
l.y=m
if(o==null||p==null){k=a1.a
j=k.a
k=k.b
i=l.gae()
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
a=new A.bF(A.I(s,r))
a.bC(new A.ac(f,0,Math.min(c,b),0,!1))
f=a}a0=a1.a.r
o=A.V(d,f,h,g,B.j,k,a0==null?a2:new A.bI("ICC_PROFILE",B.S,a0),e,i,a2,B.e,j,!1)
p=o}else{p=A.aL(p,!1,!1)
if(q!=null){k=q.f
k===$&&A.c("clearFrame")}else k=!1
if(k){k=q.a
j=q.b
i=q.c
h=q.d
A.pN(p,!1,$.qj(),k,k+i-1,j,j+h-1)}}p.y=m
m=a4.r
m===$&&A.c("blendFrame")
m=m?B.aC:B.ac
A.nE(p,l,m,a2,a2,a4.a,a4.b,a2,a2,a2,a2)
if(p!==o)o.aX(p)
q=a4}return o},
m0(a,b,c,d){var s,r,q=A.j([],t.J),p=new A.eH(B.az,q)
if(!this.fz(a,p))return null
if(p.e||q.length!==0||p.f===B.cE)throw A.e(A.k("WebP frame holds an animation"))
q=p.f
s=q===B.aA
if(!s&&q!==B.b_)return null
p.as=this.a.as
q=new A.lh(a,p)
if(!(s?A.l1(q.$0(),p).cn():A.kT(q.$0(),p).cn()))return null
r=p.a
if(r!==d||p.b!==c)throw A.e(A.k("WebP frame bitstream size "+r+"x"+p.b+" does not match its frame size "+d+"x"+c))
return s?A.l1(q.$0(),p).bU():A.kT(q.$0(),p).bU()},
fv(a){if(a.av(4)!=="RIFF")return!1
a.l()
if(a.av(4)!=="WEBP")return!1
return!0},
fz(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(s=a.c,r=a.b;a.d<s;){q=a.av(4)
p=a.l()
o=p+1>>>1<<1>>>0
n=a.d
m=n-r
switch(q){case"VP8X":if(!this.kx(a,b))return!1
break
case"VP8 ":b.ay=m
b.ch=p
b.f=B.b_
break
case"VP8L":b.ay=m
b.ch=p
b.f=B.aA
break
case"ALPH":b.toString
n=a.a
l=a.e
k=J.af(n)
j=k.gt(n)
k=k.gt(n)
n=new A.ac(n,0,Math.min(j,k),0,l)
b.at=n
n.d=a.d
a.d+=o
break
case"ANIM":b.f=B.cE
i=a.l()
n=new Uint8Array(4)
n[0]=i>>>16&255
n[1]=i>>>8&255
n[2]=i&255
n[3]=i>>>24&255
b.c=new A.cv(n)
b.y=a.p()
break
case"ANMF":if(!this.ks(a,b,p))return!1
break
case"ICCP":b.toString
h=a.aD(p)
a.d=n+(h.c-h.d)
b.r=h.X()
break
case"EXIF":b.toString
b.w=a.av(p)
break
case"XMP ":b.toString
a.av(p)
break
default:a.d=n+o
break}n=a.d
g=o-(n-r-m)
if(g>0)a.d=n+g}if(!b.d)b.d=b.at!=null
return b.f!==B.az},
kx(a,b){var s,r,q,p,o=a.F()
if((o&192)!==0)return!1
s=B.a.j(o,4)
r=B.a.j(o,1)
if((o&1)!==0)return!1
if(a.bu()!==0)return!1
q=a.bu()
p=a.bu()
b.a=q+1
b.b=p+1
b.e=(r&1)!==0
b.d=(s&1)!==0
return!0},
ks(a,b,c){var s=new A.hC(a.bu()*2,a.bu()*2,a.bu()+1,a.bu()+1,a.bu())
s.iZ(a,c)
if(s.w!==0)return!1
B.c.C(b.z,s)
return!0}}
A.lk.prototype={
$0(){return this.a.m1(this.b)},
$S:38}
A.li.prototype={
$0(){return this.a.jP(this.b)},
$S:1}
A.lj.prototype={
$0(){return this.a.m_(this.b,this.c)},
$S:1}
A.lh.prototype={
$0(){var s=this.b
return this.a.cr(s.ch,s.ay)},
$S:39}
A.ll.prototype={
bV(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
A.ck(a)
s=a.gai().length>1
if(s)A.tX(a)
r=A.tY(a)
q=A.u_(a)
p=this.fp(a)
o=p.length>1
if(!s&&r==null&&q==null&&!o)return A.pF(p)
n=q!=null
m=o||A.tZ(a)
l=r!=null
k=n?32:0
m=m?16:0
j=l?8:0
i=s?2:0
h=a.gN()
g=a.gJ()
f=A.a0(!1,8192)
f.n(k|m|j|i|0)
f.n(0)
f.n(0)
f.n(0)
A.e6(f,h-1)
A.e6(f,g-1)
e=A.j([new A.bW("VP8X",J.C(B.d.gq(f.c),0,f.a))],t.iu)
if(n)B.c.C(e,new A.bW("ICCP",q))
if(s){d=a.f
n=A.lm(d,new A.ln())
m=A.lm(d,new A.lo())
k=A.lm(d,new A.lp())
j=A.lm(d,new A.lq())
i=a.r
f=A.a0(!1,8192)
f.K((j<<24|n<<16|m<<8|k)>>>0)
f.a4(B.a.G(i,0,65535))
B.c.C(e,new A.bW("ANIM",J.C(B.d.gq(f.c),0,f.a)))
for(n=a.gai(),m=n.length,c=0;c<n.length;n.length===m||(0,A.L)(n),++c){b=n[c]
k=b.a
j=k==null
i=j?null:k.a
if(i==null)i=0
k=j?null:k.b
if(k==null)k=0
j=b.y
B.c.C(e,new A.bW("ANMF",A.vL(!1,!0,j,b===a?p:this.fp(b),k,i,0,0)))}}else B.c.ck(e,p)
if(l)B.c.C(e,new A.bW("EXIF",r))
return A.pF(e)},
fp(a){var s=A.j([new A.bW("VP8L",new A.l9(!0).my(a))],t.iu)
return s}}
A.ln.prototype={
$1(a){var s=a.a,r=s.length
if(r!==0){if(0>=r)return A.a(s,0)
s=s[0]}else s=0
return s},
$S:7}
A.lo.prototype={
$1(a){return a.gA()},
$S:7}
A.lp.prototype={
$1(a){return a.gB()},
$S:7}
A.lq.prototype={
$1(a){return a.gv()},
$S:7}
A.hk.prototype={
a8(){return"IccProfileCompression."+this.b}}
A.bI.prototype={
mi(){var s,r=this
if(r.b===B.aI)return r.c
s=B.b5.hQ(t.L.a(r.c),null,15)
r.c=s
r.b=B.aI
return s},
hL(){var s,r=this
if(r.b===B.S)return r.c
s=A.iR(r.c,16777216)
r.c=s
r.b=B.S
return s}}
A.hg.prototype={
a8(){return"FrameType."+this.b}}
A.an.prototype={
gai(){var s=this.x
return s===$?this.x=A.j([],t.g):s},
iS(a,b,c,d){var s,r,q,p=this,o=a.gL(),n=a.gae(),m=a.a
p.fg(d,b,o,n,m==null?null:m.gO())
o=a.b
if(o!=null)p.b=A.eN(o,t.N,t.x)
o=a.d
if(o!=null){n=t.N
p.d=A.eN(o,n,n)}B.c.C(p.gai(),p)
if(!c){s=a.gai().length
for(o=t.g,r=1;r<s;++r){q=a.x
if(q===$)q=a.x=A.j([],o)
if(!(r<q.length))return A.a(q,r)
p.aX(A.ho(q[r],b,!1,d))}}},
iR(a,b,c){var s,r,q,p,o=this,n=a.b
if(n!=null)o.b=A.eN(n,t.N,t.x)
n=a.d
if(n!=null){s=t.N
o.d=A.eN(n,s,s)}B.c.C(o.gai(),o)
if(!b&&a.gai().length>1){r=a.gai().length
for(n=t.g,q=1;q<r;++q){p=a.x
if(p===$)p=a.x=A.j([],n)
if(!(q<p.length))return A.a(p,q)
o.aX(A.aL(p[q],!1,!1))}}},
aX(a){var s=this
if(a==null)a=A.aL(s,!0,!0)
a.z=s.gai().length
if(s.gai().length===0||B.c.gew(s.gai())!==a)B.c.C(s.gai(),a)
return a},
dA(){return this.aX(null)},
fg(a,b,c,d,e){var s,r,q=this,p=null
switch(c.a){case 0:if(e==null){s=B.b.bl(a*d/8)
r=new A.dv($,s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.bl(a/8)
r=new A.dv($,s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 1:if(e==null){s=B.b.bl(a*(d<<1>>>0)/8)
r=new A.dw($,s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.bl(a/4)
r=new A.dw($,s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 2:if(e==null){if(d===2)s=a
else if(d===4)s=a*2
else s=d===3?B.b.bl(a*1.5):B.b.bl(a/2)
r=new A.dy($,s,p,a,b,d)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}else{s=B.b.bl(a/2)
r=new A.dy($,s,e,a,b,1)
s=Math.max(s*b,1)
r.d=new Uint8Array(s)
q.a=r}break
case 3:if(e==null)q.a=A.ox(a,b,d)
else q.a=new A.dz(new Uint8Array(a*b),e,a,b,1)
break
case 4:s=a*b
if(e==null)q.a=new A.cK(new Uint16Array(s*d),p,a,b,d)
else q.a=new A.cK(new Uint16Array(s),e,a,b,1)
break
case 5:q.a=A.rg(a,b,d)
break
case 6:q.a=new A.eC(new Int8Array(a*b*d),a,b,d)
break
case 7:q.a=new A.eA(new Int16Array(a*b*d),a,b,d)
break
case 8:q.a=new A.eB(new Int32Array(a*b*d),a,b,d)
break
case 9:q.a=A.re(a,b,d)
break
case 10:q.a=A.rf(a,b,d)
break
case 11:q.a=new A.ez(new Float64Array(a*b*4*d),a,b,d)
break}},
D(a){var s=this
return"Image("+s.gN()+", "+s.gJ()+", "+s.gL().b+", "+s.gae()+")"},
gN(){var s=this.a
s=s==null?null:s.a
return s==null?0:s},
gJ(){var s=this.a
s=s==null?null:s.b
return s==null?0:s},
gL(){var s=this.a
s=s==null?null:s.gL()
return s==null?B.e:s},
gbi(){var s=this.a
s=s==null?null:s.gbi()
return s==null?B.P:s},
gbh(){var s=this.e
return s==null?this.e=new A.bF(A.I(t.N,t.P)):s},
is(a,b){var s=this,r=s.b;(r==null?s.b=A.I(t.N,t.x):r).i(0,a,b)
if(s.b.a===0)s.b=null},
gI(a){var s=this.a
return s.gI(s)},
gq(a){var s=this.a
s=s==null?null:s.gq(s)
if(s==null)s=B.d.gq(new Uint8Array(0))
return s},
X(){var s=this.a
s=s==null?null:J.M(s.gq(s))
return s==null?J.M(this.gq(0)):s},
gcD(a){var s=this.a
s=s==null?null:J.qD(s.gq(s))
return s==null?0:s},
gae(){var s=this.a
s=s==null?null:s.gO()
s=s==null?null:s.b
if(s==null){s=this.a
s=s==null?null:s.c}return s==null?0:s},
gb5(){var s=this.a
s=s==null?null:s.gb5()
return s===!0},
gaz(){var s=this.a
return(s==null?null:s.gO())!=null},
gaO(){var s=this.a
s=s==null?null:s.gaO()
return s==null?0:s},
hV(a,b){return a>=0&&b>=0&&a<this.gN()&&b<this.gJ()},
b8(a,b,c,d){var s=this.a
s=s==null?null:s.b8(a,b,c,d)
if(s==null)s=new A.bg(new Uint8Array(0))
return s},
S(a,b,c){var s=this.a
s=s==null?null:s.S(a,b,c)
return s==null?new A.E():s},
aV(a,b){return this.S(a,b,null)},
ao(a,b){if(a<0||a>=this.gN()||b<0||b>=this.gJ())return new A.E()
return this.S(a,b,null)},
eD(a,b,c){switch(c.a){case 0:return this.ao(B.b.h(a),B.b.h(b))
case 1:case 3:return this.io(a,b)
case 2:return this.im(a,b)}},
io(a,b){var s,r,q,p,o,n,m=this,l=B.b.h(a),k=l-(a>=0?0:1),j=k+1
l=B.b.h(b)
s=l-(b>=0?0:1)
r=s+1
l=new A.jD(a-k,b-s)
q=m.ao(k,s)
p=r>=m.gJ()?q:m.ao(k,r)
o=j>=m.gN()?q:m.ao(j,s)
n=j>=m.gN()||r>=m.gJ()?q:m.ao(j,r)
return m.b8(l.$4(q.gu(),o.gu(),p.gu(),n.gu()),l.$4(q.gA(),o.gA(),p.gA(),n.gA()),l.$4(q.gB(),o.gB(),p.gB(),n.gB()),l.$4(q.gv(),o.gv(),p.gv(),n.gv()))},
im(c8,c9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=this,c3=B.b.h(c8),c4=c3-(c8>=0?0:1),c5=c4-1,c6=c4+1,c7=c4+2
c3=B.b.h(c9)
s=c3-(c9>=0?0:1)
r=s-1
q=s+1
p=s+2
o=c8-c4
n=c9-s
c3=new A.jC()
m=c2.ao(c4,s)
l=c5<0
k=!l
j=!k||r<0?m:c2.ao(c5,r)
i=r<0
h=i?m:c2.ao(c4,r)
g=i||c6>=c2.gN()?m:c2.ao(c6,r)
f=c7>=c2.gN()||i?m:c2.ao(c7,r)
e=c3.$5(o,j.gu(),h.gu(),g.gu(),f.gu())
d=c3.$5(o,j.gA(),h.gA(),g.gA(),f.gA())
c=c3.$5(o,j.gB(),h.gB(),g.gB(),f.gB())
b=c3.$5(o,j.gv(),h.gv(),g.gv(),f.gv())
a=l?m:c2.ao(c5,s)
a0=c6>=c2.gN()?m:c2.ao(c6,s)
a1=c7>=c2.gN()?m:c2.ao(c7,s)
a2=c3.$5(o,a.gu(),m.gu(),a0.gu(),a1.gu())
a3=c3.$5(o,a.gA(),m.gA(),a0.gA(),a1.gA())
a4=c3.$5(o,a.gB(),m.gB(),a0.gB(),a1.gB())
a5=c3.$5(o,a.gv(),m.gv(),a0.gv(),a1.gv())
a6=!k||q>=c2.gJ()?m:c2.ao(c5,q)
a7=q>=c2.gJ()?m:c2.ao(c4,q)
a8=c6>=c2.gN()||q>=c2.gJ()?m:c2.ao(c6,q)
a9=c7>=c2.gN()||q>=c2.gJ()?m:c2.ao(c7,q)
b0=c3.$5(o,a6.gu(),a7.gu(),a8.gu(),a9.gu())
b1=c3.$5(o,a6.gA(),a7.gA(),a8.gA(),a9.gA())
b2=c3.$5(o,a6.gB(),a7.gB(),a8.gB(),a9.gB())
b3=c3.$5(o,a6.gv(),a7.gv(),a8.gv(),a9.gv())
b4=!k||p>=c2.gJ()?m:c2.ao(c5,p)
b5=p>=c2.gJ()?m:c2.ao(c4,p)
b6=c6>=c2.gN()||p>=c2.gJ()?m:c2.ao(c6,p)
b7=c7>=c2.gN()||p>=c2.gJ()?m:c2.ao(c7,p)
b8=c3.$5(o,b4.gu(),b5.gu(),b6.gu(),b7.gu())
b9=c3.$5(o,b4.gA(),b5.gA(),b6.gA(),b7.gA())
c0=c3.$5(o,b4.gB(),b5.gB(),b6.gB(),b7.gB())
c1=c3.$5(o,b4.gv(),b5.gv(),b6.gv(),b7.gv())
return c2.b8(c3.$5(n,e,a2,b0,b8),c3.$5(n,d,a3,b1,b9),c3.$5(n,c,a4,b2,c0),c3.$5(n,b,a5,b3,c1))},
cc(a,b,c){var s
if(t.mK.b(c))if(c.gbn().gO()!=null)if(this.gaz()){s=this.a
if(s!=null)s.aQ(a,b,c.gW(),0,0)
return}s=this.a
if(s!=null)s.aB(a,b,c.gu(),c.gA(),c.gB(),c.gv())},
it(a,b,c){var s=this.a
return s==null?null:s.aP(a,b,c)},
gH(){var s=this.a
s=s==null?null:s.gH()
return s==null?0:s},
bb(a,b){var s=this.a
return s==null?null:s.bb(0,b)},
cl(a){return this.bb(0,null)},
d_(b1,b2,b3,b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null
if(b2==null)b2=a9.gL()
if(b3==null)b3=a9.gae()
s=b1==null
if(s)b1=B.cj.k(0,b2)
r=!1
if(b2===a9.gL())if(b3===a9.gae()){if(!b4){q=a9.a
q=(q==null?b0:q.gO())==null}else q=!1
if(!q){if(b4){r=a9.a
r=(r==null?b0:r.gO())!=null}}else r=!0}if(r){p=A.aL(a9,!1,!1)
if(!s)s=p.gae()===2||p.gae()===4
else s=!1
if(s)for(s=p.gai(),r=s.length,o=0;o<s.length;s.length===r||(0,A.L)(s),++o)for(q=s[o].a,q=q.gI(q);q.E();){n=q.gR()
b1.toString
n.sv(b1)}return p}for(s=a9.gai(),r=s.length,q=t.N,m=t.p,l=b0,o=0;o<s.length;s.length===r||(0,A.L)(s),++o,l=c){k=s[o]
j=k.a
i=j==null
h=i?b0:j.a
if(h==null)h=0
j=i?b0:j.b
if(j==null)j=0
i=k.e
i=i==null?b0:A.en(i)
g=k.c
if(g==null)g=b0
else{f=g.a
e=g.b
g=g.c
g=new A.bI(f,e,new Uint8Array(g.subarray(0,A.iK(0,b0,g.length))))}f=k.f
f=f==null?b0:new A.bg(new Uint8Array(A.p(f.a)))
e=k.w
d=k.r
p=A.V(f,i,b2,k.y,e,j,g,d,b3,b0,B.e,h,b4)
j=k.d
p.sn8(j!=null?A.eN(j,q,q):b0)
if(l!=null){l.aX(p)
c=l}else c=p
j=p.a
b=j==null?b0:j.gO()
j=p.a
j=j==null?b0:j.gO()
a=j==null?b0:j.gL()
if(a==null)a=b2
j=k.a
if(b!=null){a0=A.I(m,m)
a1=j==null?b0:j.S(0,0,b0)
if(a1==null)a1=new A.E()
for(j=p.a,j=j.gI(j),i=b.b>3,a2=0;j.E();){a3=j.gR()
a4=B.b.b3(a1.gaf()*255)
a5=B.b.b3(a1.gag()*255)
a6=B.b.b3(a1.gah()*255)
a7=A.q1(a4,a5,a6,i?B.b.b3(a1.ga_()*255):0)
if(a0.ab(a7)){h=a0.k(0,a7)
h.toString
a3.sW(h)}else{a0.i(0,a7,a2)
a3.sW(a2)
a8=A.aG(a1,b1,a,b3,b0)
if(i)b.bj(a2,a8.gu(),a8.gA(),a8.gB(),a8.gv())
else b.ba(a2,a8.gu(),a8.gA(),a8.gB());++a2}a1.E()}}else{a1=j==null?b0:j.S(0,0,b0)
if(a1==null)a1=new A.E()
for(j=p.a,j=j.gI(j);j.E();){A.aG(a1,b1,b0,b0,j.gR())
a1.E()}}}l.toString
return l},
aI(a){return this.d_(null,a,null,!1)},
dC(a){return this.d_(null,null,a,!1)},
mj(a,b,c){return this.d_(null,a,b,c)},
cB(a,b){return this.d_(null,a,null,b)},
cZ(a,b){return this.d_(null,a,b,!1)},
mb(a){var s,r,q,p
t.je.a(a)
if(this.d==null){s=t.N
this.d=A.I(s,s)}for(s=new A.Y(a,a.r,a.e,A.m(a).m("Y<1>"));s.E();){r=s.d
q=this.d
q.toString
p=a.k(0,r)
p.toString
q.i(0,r,p)}},
jx(a,b,c){var s,r=65536
switch(b.a){case 0:return null
case 1:return null
case 2:return null
case 3:s=a===B.n?r:256
return new A.aW(new Uint8Array(s*c),s,c)
case 4:s=a===B.n?r:256
return new A.f7(new Uint16Array(s*c),s,c)
case 5:s=a===B.n?r:256
return new A.dL(new Uint32Array(s*c),s,c)
case 6:s=a===B.n?r:256
return new A.f6(new Int8Array(s*c),s,c)
case 7:s=a===B.n?r:256
return new A.f4(new Int16Array(s*c),s,c)
case 8:s=a===B.n?r:256
return new A.f5(new Int32Array(s*c),s,c)
case 9:s=a===B.n?r:256
return new A.f1(new Uint16Array(s*c),s,c)
case 10:s=a===B.n?r:256
return new A.f2(new Float32Array(s*c),s,c)
case 11:s=a===B.n?r:256
return new A.f3(new Float64Array(s*c),s,c)}},
sn8(a){this.d=t.lG.a(a)}}
A.jD.prototype={
$4(a,b,c,d){var s=this.b
return a+this.a*(b-a+s*(a+d-c-b))+s*(c-a)},
$S:41}
A.jC.prototype={
$5(a,b,c,d,e){var s=-b,r=a*a
return c+0.5*(a*(s+d)+r*(2*b-5*c+4*d-e)+r*a*(s+3*c-3*d+e))},
$S:42}
A.ao.prototype={
gO(){return null}}
A.dt.prototype={
br(a){var s=this,r=s.d
if(a)r=new Uint16Array(r.length)
else r=new Uint16Array(A.p(r))
return new A.dt(r,s.a,s.b,s.c)},
gL(){return B.H},
gbi(){return B.aH},
gq(a){return B.F.gq(this.d)},
gaO(){return 16},
gaA(){return this.a*this.c*2},
gI(a){return A.n2(this)},
bo(a,b,c,d,e){return A.bm(A.n2(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gH(){return 1},
gb5(){return!0},
b8(a,b,c,d){var s,r
if(d==null){s=new Uint16Array(3)
r=new A.cp(s)
s[0]=A.G(a)
s[1]=A.G(b)
s[2]=A.G(c)
s=r}else{s=new Uint16Array(4)
r=new A.cp(s)
s[0]=A.G(a)
s[1]=A.G(b)
s[2]=A.G(c)
s[3]=A.G(d)
s=r}return s},
S(a,b,c){if(c==null||!(c instanceof A.cV)||c.d!==this)c=A.n2(this)
c.aa(a,b)
return c},
aV(a,b){return this.S(a,b,null)},
aP(a,b,c){var s,r=this.c,q=b*this.a*r+a*r
r=this.d
s=A.G(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aQ(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=A.G(c)
p.$flags&2&&A.b(p)
s=p.length
if(!(q>=0&&q<s))return A.a(p,q)
p[q]=o
if(r>2){r=q+1
o=A.G(d)
if(!(r<s))return A.a(p,r)
p[r]=o
o=q+2
r=A.G(e)
if(!(o<s))return A.a(p,o)
p[o]=r}},
aB(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d,n=A.G(c)
o.$flags&2&&A.b(o)
s=o.length
if(!(p>=0&&p<s))return A.a(o,p)
o[p]=n
if(q===2){q=p+1
n=A.G(f)
if(!(q<s))return A.a(o,q)
o[q]=n}else if(q>2){n=p+1
r=A.G(d)
if(!(n<s))return A.a(o,n)
o[n]=r
r=p+2
n=A.G(e)
if(!(r<s))return A.a(o,r)
o[r]=n
if(q>3){q=p+3
n=A.G(f)
if(!(q<s))return A.a(o,q)
o[q]=n}}},
D(a){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"},
bb(a,b){}}
A.du.prototype={
br(a){var s=this,r=s.d
if(a)r=new Float32Array(r.length)
else r=new Float32Array(A.p(r))
return new A.du(r,s.a,s.b,s.c)},
gL(){return B.I},
gbi(){return B.aH},
gq(a){return B.a2.gq(this.d)},
gaO(){return 32},
gI(a){return A.n3(this)},
bo(a,b,c,d,e){return A.bm(A.n3(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gH(){return 1},
gaA(){return this.a*this.c*4},
gb5(){return!0},
b8(a,b,c,d){var s,r
if(d==null){s=new Float32Array(3)
r=new A.cq(s)
s[0]=a
s[1]=b
s[2]=c
s=r}else s=A.qT(a,b,c,d)
return s},
S(a,b,c){if(c==null||!(c instanceof A.cW)||c.d!==this)c=A.n3(this)
c.aa(a,b)
return c},
aV(a,b){return this.S(a,b,null)},
aP(a,b,c){var s=this.c,r=b*this.a*s+a*s
s=this.d
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=c},
aQ(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d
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
aB(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d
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
D(a){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"},
bb(a,b){var s,r,q,p,o,n,m,l,k,j,i=this
if(b==null){s=i.d
B.a2.a9(s,0,s.length,0)
return}s=i.c
r=t.a
q=s===2?A.j([b.gaf(),b.ga_()],r):A.j([b.gaf(),b.gag(),b.gah(),b.ga_()],r)
p=i.a*i.b*s
for(r=i.d,o=q.length,n=r.$flags|0,m=0;m<p;m+=s)for(l=0;l<s;++l){k=m+l
if(!(l<o))return A.a(q,l)
j=q[l]
n&2&&A.b(r)
if(!(k>=0&&k<r.length))return A.a(r,k)
r[k]=j}}}
A.ez.prototype={
br(a){var s=this,r=s.d
if(a)r=new Float64Array(r.length)
else r=new Float64Array(A.p(r))
return new A.ez(r,s.a,s.b,s.c)},
gL(){return B.Q},
gbi(){return B.aH},
gq(a){return B.q.gq(this.d)},
gt(a){return this.d.byteLength},
gaO(){return 64},
gI(a){return A.n4(this)},
bo(a,b,c,d,e){return A.bm(A.n4(this),b,c,d,e)},
gH(){return 1},
gaA(){return this.a*this.c*8},
gb5(){return!0},
b8(a,b,c,d){var s,r
if(d==null){s=new Float64Array(3)
r=new A.cr(s)
s[0]=a
s[1]=b
s[2]=c
s=r}else{s=new Float64Array(4)
r=new A.cr(s)
s[0]=a
s[1]=b
s[2]=c
s[3]=d
s=r}return s},
S(a,b,c){if(c==null||!(c instanceof A.cX)||c.d!==this)c=A.n4(this)
c.aa(a,b)
return c},
aV(a,b){return this.S(a,b,null)},
aP(a,b,c){var s=this.c,r=b*this.a*s+a*s
s=this.d
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=c},
aQ(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d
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
aB(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d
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
D(a){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"},
bb(a,b){}}
A.eA.prototype={
br(a){var s=this,r=s.d
if(a)r=new Int16Array(r.length)
else r=new Int16Array(A.p(r))
return new A.eA(r,s.a,s.b,s.c)},
gL(){return B.W},
gbi(){return B.aG},
gq(a){return B.a8.gq(this.d)},
gI(a){return A.n5(this)},
bo(a,b,c,d,e){return A.bm(A.n5(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gH(){return 32767},
gb5(){return!0},
gaO(){return 16},
gaA(){return this.a*this.c*2},
b8(a,b,c,d){var s,r,q,p,o,n
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new Int16Array(3)
o=new A.cs(p)
p[0]=s
p[1]=r
p[2]=q
s=o}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new Int16Array(4)
n=new A.cs(o)
o[0]=s
o[1]=r
o[2]=q
o[3]=p
s=n}return s},
S(a,b,c){if(c==null||!(c instanceof A.cY)||c.d!==this)c=A.n5(this)
c.aa(a,b)
return c},
aV(a,b){return this.S(a,b,null)},
aP(a,b,c){var s,r=this.c,q=b*this.a*r+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aQ(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.h(c)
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
aB(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d,n=B.b.h(c)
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
D(a){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"},
bb(a,b){}}
A.eB.prototype={
br(a){var s=this,r=s.d
if(a)r=new Int32Array(r.length)
else r=new Int32Array(A.p(r))
return new A.eB(r,s.a,s.b,s.c)},
gL(){return B.X},
gbi(){return B.aG},
gq(a){return B.u.gq(this.d)},
gaO(){return 32},
gaA(){return this.a*this.c*4},
gI(a){return A.n6(this)},
bo(a,b,c,d,e){return A.bm(A.n6(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gH(){return 2147483647},
gb5(){return!0},
b8(a,b,c,d){var s,r,q,p,o,n
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new Int32Array(3)
o=new A.ct(p)
p[0]=s
p[1]=r
p[2]=q
s=o}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new Int32Array(4)
n=new A.ct(o)
o[0]=s
o[1]=r
o[2]=q
o[3]=p
s=n}return s},
S(a,b,c){if(c==null||!(c instanceof A.cZ)||c.d!==this)c=A.n6(this)
c.aa(a,b)
return c},
aV(a,b){return this.S(a,b,null)},
aP(a,b,c){var s,r=this.c,q=b*this.a*r+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aQ(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.h(c)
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
aB(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d,n=B.b.h(c)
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
D(a){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"},
bb(a,b){}}
A.eC.prototype={
br(a){var s=this,r=s.d
if(a)r=new Int8Array(r.length)
else r=new Int8Array(A.p(r))
return new A.eC(r,s.a,s.b,s.c)},
gL(){return B.V},
gbi(){return B.aG},
gq(a){return B.ax.gq(this.d)},
gaA(){return this.a*this.c},
gI(a){return A.n7(this)},
bo(a,b,c,d,e){return A.bm(A.n7(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gH(){return 127},
gb5(){return!0},
gaO(){return 8},
b8(a,b,c,d){var s,r,q,p,o,n
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new Int8Array(3)
o=new A.cu(p)
p[0]=s
p[1]=r
p[2]=q
s=o}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new Int8Array(4)
n=new A.cu(o)
o[0]=s
o[1]=r
o[2]=q
o[3]=p
s=n}return s},
S(a,b,c){if(c==null||!(c instanceof A.d_)||c.d!==this)c=A.n7(this)
c.aa(a,b)
return c},
aV(a,b){return this.S(a,b,null)},
aP(a,b,c){var s,r=this.c,q=b*(this.a*r)+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aQ(a,b,c,d,e){var s,r=this.c,q=b*(this.a*r)+a*r,p=this.d,o=B.b.h(c)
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
aB(a,b,c,d,e,f){var s,r,q=this.c,p=b*(this.a*q)+a*q,o=this.d,n=B.b.h(c)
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
D(a){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"},
bb(a,b){}}
A.dv.prototype={
nj(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.A("data")
this.d=s},
br(a){var s,r=this,q=r.d
if(a){q===$&&A.c("data")
q=new Uint8Array(q.length)}else{q===$&&A.c("data")
q=new Uint8Array(A.p(q))}s=r.f
s=s==null?null:s.Y()
return new A.dv(q,r.e,s,r.a,r.b,r.c)},
gL(){return B.A},
gbi(){return B.P},
gt(a){var s=this.d
s===$&&A.c("data")
return s.byteLength},
gH(){var s=this.f
s=s==null?null:s.gH()
return s==null?1:s},
gb5(){return!1},
gq(a){var s=this.d
s===$&&A.c("data")
return B.d.gq(s)},
gaO(){return 1},
gI(a){return A.f8(this)},
bo(a,b,c,d,e){return A.bm(A.f8(this),b,c,d,e)},
b8(a,b,c,d){var s,r,q,p
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new A.cw(3,0)
p.bO(0,s)
p.bO(1,r)
p.bO(2,q)
s=p}else{s=new A.cw(4,0)
s.aq(B.b.h(a),B.b.h(b),B.b.h(c),B.b.h(d))}return s},
S(a,b,c){if(c==null||!(c instanceof A.d0)||c.f!==this)c=A.f8(this)
c.aa(a,b)
return c},
aV(a,b){return this.S(a,b,null)},
aP(a,b,c){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.f8(r):s).aa(a,b)
r.r.aE(0,c)},
aQ(a,b,c,d,e){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.f8(r):s).aa(a,b)
r.r.aJ(c,d,e)},
aB(a,b,c,d,e,f){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.f8(r):s).aa(a,b)
r.r.aq(c,d,e,f)},
D(a){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
bb(a,b){},
gaA(){return this.e},
gO(){return this.f}}
A.cK.prototype={
br(a){var s,r=this,q=r.d
if(a)q=new Uint16Array(q.length)
else q=new Uint16Array(A.p(q))
s=r.e
s=s==null?null:s.Y()
return new A.cK(q,s,r.a,r.b,r.c)},
gL(){return B.n},
gbi(){return B.P},
gq(a){return B.F.gq(this.d)},
gaO(){return 16},
gH(){var s=this.e
s=s==null?null:s.gH()
return s==null?65535:s},
gaA(){return this.a*this.c*2},
gI(a){return A.n8(this)},
bo(a,b,c,d,e){return A.bm(A.n8(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gb5(){return!0},
b8(a,b,c,d){var s,r,q,p,o,n
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new Uint16Array(3)
o=new A.cx(p)
p[0]=s
p[1]=r
p[2]=q
s=o}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new Uint16Array(4)
n=new A.cx(o)
o[0]=s
o[1]=r
o[2]=q
o[3]=p
s=n}return s},
S(a,b,c){if(c==null||!(c instanceof A.d1)||c.d!==this)c=A.n8(this)
c.aa(a,b)
return c},
aV(a,b){return this.S(a,b,null)},
aP(a,b,c){var s,r=this.c,q=b*this.a*r+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aQ(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.h(c)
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
aB(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d,n=B.b.h(c)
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
D(a){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
bb(a,b){},
gO(){return this.e}}
A.dw.prototype={
nk(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.A("data")
this.d=s},
br(a){var s,r=this,q=r.d
if(a){q===$&&A.c("data")
q=new Uint8Array(q.length)}else{q===$&&A.c("data")
q=new Uint8Array(A.p(q))}s=r.f
s=s==null?null:s.Y()
return new A.dw(q,r.e,s,r.a,r.b,r.c)},
gL(){return B.w},
gbi(){return B.P},
gaO(){return 2},
gq(a){var s=this.d
s===$&&A.c("data")
return B.d.gq(s)},
gI(a){return A.f9(this)},
bo(a,b,c,d,e){return A.bm(A.f9(this),b,c,d,e)},
gt(a){var s=this.d
s===$&&A.c("data")
return s.byteLength},
gH(){var s=this.f
s=s==null?null:s.gH()
return s==null?3:s},
gb5(){return!1},
b8(a,b,c,d){var s,r,q,p
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new A.cy(3,0)
p.bP(0,s)
p.bP(1,r)
p.bP(2,q)
s=p}else{s=new A.cy(4,0)
s.aq(B.b.h(a),B.b.h(b),B.b.h(c),B.b.h(d))}return s},
S(a,b,c){if(c==null||!(c instanceof A.d2)||c.f!==this)c=A.f9(this)
c.aa(a,b)
return c},
aV(a,b){return this.S(a,b,null)},
aP(a,b,c){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.f9(r):s).aa(a,b)
r.r.aF(0,c)},
aQ(a,b,c,d,e){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.f9(r):s).aa(a,b)
r.r.aJ(c,d,e)},
aB(a,b,c,d,e,f){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.f9(r):s).aa(a,b)
r.r.aq(c,d,e,f)},
D(a){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
bb(a,b){},
gaA(){return this.e},
gO(){return this.f}}
A.dx.prototype={
br(a){var s=this,r=s.d
if(a)r=new Uint32Array(r.length)
else r=new Uint32Array(A.p(r))
return new A.dx(r,s.a,s.b,s.c)},
gL(){return B.R},
gbi(){return B.P},
gq(a){return B.o.gq(this.d)},
gaA(){return this.a*this.c*4},
gaO(){return 32},
gH(){return 4294967295},
gI(a){return A.n9(this)},
bo(a,b,c,d,e){return A.bm(A.n9(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gb5(){return!0},
b8(a,b,c,d){var s,r,q,p,o,n
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new Uint32Array(3)
o=new A.cz(p)
p[0]=s
p[1]=r
p[2]=q
s=o}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new Uint32Array(4)
n=new A.cz(o)
o[0]=s
o[1]=r
o[2]=q
o[3]=p
s=n}return s},
S(a,b,c){if(c==null||!(c instanceof A.d3)||c.d!==this)c=A.n9(this)
c.aa(a,b)
return c},
aV(a,b){return this.S(a,b,null)},
aP(a,b,c){var s,r=this.c,q=b*this.a*r+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aQ(a,b,c,d,e){var s,r=this.c,q=b*this.a*r+a*r,p=this.d,o=B.b.h(c)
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
aB(a,b,c,d,e,f){var s,r,q=this.c,p=b*this.a*q+a*q,o=this.d,n=B.b.h(c)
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
D(a){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"},
bb(a,b){}}
A.dy.prototype={
nl(a,b,c){var s=Math.max(this.e*b,1)
s=new Uint8Array(s)
this.d!==$&&A.A("data")
this.d=s},
br(a){var s,r=this,q=r.d
if(a){q===$&&A.c("data")
q=new Uint8Array(q.length)}else{q===$&&A.c("data")
q=new Uint8Array(A.p(q))}s=r.f
s=s==null?null:s.Y()
return new A.dy(q,r.e,s,r.a,r.b,r.c)},
gL(){return B.B},
gbi(){return B.P},
gq(a){var s=this.d
s===$&&A.c("data")
return B.d.gq(s)},
gI(a){return A.fa(this)},
bo(a,b,c,d,e){return A.bm(A.fa(this),b,c,d,e)},
gt(a){var s=this.d
s===$&&A.c("data")
return s.byteLength},
gH(){var s=this.f
s=s==null?null:s.gH()
return s==null?15:s},
gb5(){return!1},
gaO(){return 4},
b8(a,b,c,d){var s,r,q,p,o
if(d==null){s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=new A.cA(3,new Uint8Array(2))
p.bQ(0,s)
p.bQ(1,r)
p.bQ(2,q)
s=p}else{s=B.b.h(a)
r=B.b.h(b)
q=B.b.h(c)
p=B.b.h(d)
o=new A.cA(4,new Uint8Array(2))
o.aq(s,r,q,p)
s=o}return s},
S(a,b,c){if(c==null||!(c instanceof A.d4)||c.e!==this)c=A.fa(this)
c.aa(a,b)
return c},
aV(a,b){return this.S(a,b,null)},
aP(a,b,c){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.fa(r):s).aa(a,b)
r.r.aG(0,c)},
aQ(a,b,c,d,e){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.fa(r):s).aa(a,b)
r.r.aJ(c,d,e)},
aB(a,b,c,d,e,f){var s,r=this
if(r.c<1)return
s=r.r;(s==null?r.r=A.fa(r):s).aa(a,b)
r.r.aq(c,d,e,f)},
D(a){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
bb(a,b){},
gaA(){return this.e},
gO(){return this.f}}
A.dz.prototype={
br(a){var s,r=this,q=r.d
if(a)q=new Uint8Array(q.length)
else q=new Uint8Array(A.p(q))
s=r.e
s=s==null?null:s.Y()
return new A.dz(q,s,r.a,r.b,r.c)},
gL(){return B.e},
gbi(){return B.P},
gq(a){return B.d.gq(this.d)},
gaA(){return this.a*this.c},
gaO(){return 8},
gI(a){return A.k8(this)},
bo(a,b,c,d,e){return A.bm(A.k8(this),b,c,d,e)},
gt(a){return this.d.byteLength},
gH(){var s=this.e
s=s==null?null:s.gH()
return s==null?255:s},
gb5(){return!1},
b8(a,b,c,d){return d==null?A.qU(B.b.h(B.b.G(a,0,255)),B.b.h(B.b.G(b,0,255)),B.b.h(B.b.G(c,0,255))):A.of(B.b.h(B.b.G(a,0,255)),B.b.h(B.b.G(b,0,255)),B.b.h(B.b.G(c,0,255)),B.b.h(B.b.G(d,0,255)))},
S(a,b,c){if(c==null||!(c instanceof A.d5)||c.d!==this)c=A.k8(this)
c.aa(a,b)
return c},
aV(a,b){return this.S(a,b,null)},
aP(a,b,c){var s,r=this.c,q=b*(this.a*r)+a*r
r=this.d
s=B.b.h(c)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s},
aQ(a,b,c,d,e){var s,r=this.c,q=b*(this.a*r)+a*r,p=this.d,o=B.b.h(c)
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
aB(a,b,c,d,e,f){var s,r,q=this.c,p=b*(this.a*q)+a*q,o=this.d,n=B.b.h(c)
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
D(a){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
bb(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=b==null?null:b.aI(B.e),f=h.c
if(f===1){s=g==null?0:B.a.G(A.n(g.gu()),0,255)
f=h.d
B.d.a9(f,0,f.length,s)}else if(f===2){f=g==null
s=f?0:B.a.G(A.n(g.gu()),0,255)
r=f?0:B.a.G(A.n(g.gv()),0,255)
q=J.o5(B.d.gq(h.d),0,null)
B.F.a9(q,0,q.length,(r<<8|s)>>>0)}else if(f===4){f=g==null
s=f?0:B.a.G(A.n(g.gu()),0,255)
p=f?0:B.a.G(A.n(g.gA()),0,255)
o=f?0:B.a.G(A.n(g.gB()),0,255)
r=f?0:B.a.G(A.n(g.gv()),0,255)
n=J.a2(B.d.gq(h.d),0,null)
B.o.a9(n,0,n.length,(r<<24|o<<16|p<<8|s)>>>0)}else{f=g==null
s=f?0:B.a.G(A.n(g.gu()),0,255)
p=f?0:B.a.G(A.n(g.gA()),0,255)
o=f?0:B.a.G(A.n(g.gB()),0,255)
for(m=A.k8(h),f=m.d,l=f.c>0,f=f.d,k=f.$flags|0;m.E();){if(l){j=m.c
i=B.b.h(B.a.G(s,0,255))
k&2&&A.b(f)
if(!(j>=0&&j<f.length))return A.a(f,j)
f[j]=i}m.sA(p)
m.sB(o)}}},
gO(){return this.e}}
A.eI.prototype={
a8(){return"Interpolation."+this.b}}
A.b4.prototype={}
A.f1.prototype={
Y(){return new A.f1(new Uint16Array(A.p(this.c)),this.a,this.b)},
gq(a){return B.F.gq(this.c)},
gL(){return B.H},
gH(){return 1},
a0(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=A.G(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
ba(a,b,c,d){var s,r,q,p,o=this.b
a*=o
s=this.c
r=A.G(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=A.G(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){o=a+2
r=A.G(d)
if(!(o<q))return A.a(s,o)
s[o]=r}}},
bj(a,b,c,d,e){var s,r,q,p,o=this.b
a*=o
s=this.c
r=A.G(b)
s.$flags&2&&A.b(s)
q=s.length
if(!(a>=0&&a<q))return A.a(s,a)
s[a]=r
if(o>1){r=a+1
p=A.G(c)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>2){r=a+2
p=A.G(d)
if(!(r<q))return A.a(s,r)
s[r]=p
if(o>3){o=a+3
r=A.G(e)
if(!(o<q))return A.a(s,o)
s[o]=r}}}},
b0(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.O
s=s!=null?s:A.Q()
if(!(r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aW(a){var s,r
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
s=s[a]
r=$.O
r=r!=null?r:A.Q()
if(!(s<r.length))return A.a(r,s)
return r[s]},
aU(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.O
s=s!=null?s:A.Q()
if(!(r<s.length))return A.a(s,r)
return s[r]},
aT(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.O
s=s!=null?s:A.Q()
if(!(r<s.length))return A.a(s,r)
return s[r]},
b1(a){var s,r=this.b
if(r<4)return 0
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.O
s=s!=null?s:A.Q()
if(!(r<s.length))return A.a(s,r)
return s[r]},
bG(a,b){return this.a0(a,0,b)},
bF(a,b){return this.a0(a,1,b)},
bE(a,b){return this.a0(a,2,b)},
bD(a,b){return this.a0(a,3,b)}}
A.f2.prototype={
Y(){return new A.f2(new Float32Array(A.p(this.c)),this.a,this.b)},
gq(a){return B.a2.gq(this.c)},
gL(){return B.I},
gH(){return 1},
a0(a,b,c){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=c}},
ba(a,b,c,d){var s,r,q,p=this.b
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
bj(a,b,c,d,e){var s,r,q,p=this.b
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
b0(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aW(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aU(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aT(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
b1(a){var s,r=this.b
if(r<4)return 0
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bG(a,b){return this.a0(a,0,b)},
bF(a,b){return this.a0(a,1,b)},
bE(a,b){return this.a0(a,2,b)},
bD(a,b){return this.a0(a,3,b)}}
A.f3.prototype={
Y(){return new A.f3(new Float64Array(A.p(this.c)),this.a,this.b)},
gq(a){return B.q.gq(this.c)},
gL(){return B.Q},
gH(){return 1},
a0(a,b,c){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=c}},
ba(a,b,c,d){var s,r,q,p=this.b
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
bj(a,b,c,d,e){var s,r,q,p=this.b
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
b0(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aW(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aU(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aT(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
b1(a){var s,r=this.b
if(r<4)return 0
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bG(a,b){return this.a0(a,0,b)},
bF(a,b){return this.a0(a,1,b)},
bE(a,b){return this.a0(a,2,b)},
bD(a,b){return this.a0(a,3,b)}}
A.f4.prototype={
Y(){return new A.f4(new Int16Array(A.p(this.c)),this.a,this.b)},
gq(a){return B.a8.gq(this.c)},
gL(){return B.W},
gH(){return 32767},
a0(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
ba(a,b,c,d){var s,r,q,p,o=this.b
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
bj(a,b,c,d,e){var s,r,q,p,o=this.b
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
b0(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aW(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aU(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aT(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
b1(a){var s,r=this.b
if(r<4)return 0
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bG(a,b){return this.a0(a,0,b)},
bF(a,b){return this.a0(a,1,b)},
bE(a,b){return this.a0(a,2,b)},
bD(a,b){return this.a0(a,3,b)}}
A.f5.prototype={
Y(){return new A.f5(new Int32Array(A.p(this.c)),this.a,this.b)},
gq(a){return B.u.gq(this.c)},
gL(){return B.X},
gH(){return 2147483647},
a0(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
ba(a,b,c,d){var s,r,q,p,o=this.b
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
bj(a,b,c,d,e){var s,r,q,p,o=this.b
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
b0(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aW(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aU(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aT(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
b1(a){var s,r=this.b
if(r<4)return 0
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bG(a,b){return this.a0(a,0,b)},
bF(a,b){return this.a0(a,1,b)},
bE(a,b){return this.a0(a,2,b)},
bD(a,b){return this.a0(a,3,b)}}
A.f6.prototype={
Y(){return new A.f6(new Int8Array(A.p(this.c)),this.a,this.b)},
gq(a){return B.ax.gq(this.c)},
gL(){return B.V},
gH(){return 127},
a0(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
ba(a,b,c,d){var s,r,q,p,o=this.b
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
bj(a,b,c,d,e){var s,r,q,p,o=this.b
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
b0(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aW(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aU(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aT(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
b1(a){var s,r=this.b
if(r<4)return 0
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bG(a,b){return this.a0(a,0,b)},
bF(a,b){return this.a0(a,1,b)},
bE(a,b){return this.a0(a,2,b)},
bD(a,b){return this.a0(a,3,b)}}
A.f7.prototype={
Y(){return new A.f7(new Uint16Array(A.p(this.c)),this.a,this.b)},
gq(a){return B.F.gq(this.c)},
gL(){return B.n},
gH(){return 65535},
a0(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
ba(a,b,c,d){var s,r,q,p,o=this.b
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
bj(a,b,c,d,e){var s,r,q,p,o=this.b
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
b0(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aW(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aU(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aT(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
b1(a){var s,r=this.b
if(r<4)return 0
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bG(a,b){return this.a0(a,0,b)},
bF(a,b){return this.a0(a,1,b)},
bE(a,b){return this.a0(a,2,b)},
bD(a,b){return this.a0(a,3,b)}}
A.dL.prototype={
Y(){return new A.dL(new Uint32Array(A.p(this.c)),this.a,this.b)},
gq(a){return B.o.gq(this.c)},
gL(){return B.R},
gH(){return 4294967295},
a0(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
ba(a,b,c,d){var s,r,q,p,o=this.b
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
bj(a,b,c,d,e){var s,r,q,p,o=this.b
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
b0(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aW(a){var s
a*=this.b
s=this.c
if(!(a>=0&&a<s.length))return A.a(s,a)
return s[a]},
aU(a){var s,r=this.b
if(r<2)return 0
s=this.c
r=a*r+1
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
aT(a){var s,r=this.b
if(r<3)return 0
s=this.c
r=a*r+2
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
b1(a){var s,r=this.b
if(r<4)return 0
s=this.c
r=a*r+3
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
bG(a,b){return this.a0(a,0,b)},
bF(a,b){return this.a0(a,1,b)},
bE(a,b){return this.a0(a,2,b)},
bD(a,b){return this.a0(a,3,b)}}
A.aW.prototype={
Y(){return A.oL(this)},
gq(a){return B.d.gq(this.c)},
gL(){return B.e},
gH(){return 255},
a0(a,b,c){var s,r,q=this.b
if(b<q){s=this.c
q=a*q+b
r=B.a.h(c)
s.$flags&2&&A.b(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=r}},
ba(a,b,c,d){var s,r,q,p,o=this.b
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
bj(a,b,c,d,e){var s,r,q,p,o=this.b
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
b0(a,b){var s,r=this.b
if(b<r){s=this.c
r=a*r+b
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]}else r=0
return r},
aW(a){var s,r
a*=this.b
s=this.c
r=s.length
if(a>=r)return 0
if(!(a>=0))return A.a(s,a)
return s[a]},
aU(a){var s,r,q=this.b
if(q<2)return 0
a*=q
q=this.c
s=q.length
if(a>=s)return 0
r=a+1
if(!(r>=0&&r<s))return A.a(q,r)
return q[r]},
aT(a){var s,r,q=this.b
if(q<3)return 0
a*=q
q=this.c
s=q.length
if(a>=s)return 0
r=a+2
if(!(r>=0&&r<s))return A.a(q,r)
return q[r]},
b1(a){var s,r,q=this.b
if(q<4)return 255
a*=q
q=this.c
s=q.length
if(a>=s)return 0
r=a+3
if(!(r>=0&&r<s))return A.a(q,r)
return q[r]},
bG(a,b){return this.a0(a,0,b)},
bF(a,b){return this.a0(a,1,b)},
bE(a,b){return this.a0(a,2,b)},
bD(a,b){return this.a0(a,3,b)}}
A.cV.prototype={
Y(){var s=this
return new A.cV(s.a,s.b,s.c,s.d)},
gL(){return B.H},
gt(a){return this.d.c},
gO(){return null},
gH(){return 1},
gb7(){return this.a},
gb4(){return this.b},
aa(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
E(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c+q.c
r.c=s
return s<q.d.length},
k(a,b){var s,r=this.d
if(b<r.c){r=r.d
s=this.c+b
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.O
r=r!=null?r:A.Q()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
i(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=A.G(c)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gW(){return this.gu()},
sW(a){this.su(a)},
gu(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=$.O
r=r!=null?r:A.Q()
if(!(s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
su(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=A.G(a)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gA(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.O
s=s!=null?s:A.Q()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>1){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.O
s=s!=null?s:A.Q()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sA(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.G(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>1){r=r.d
q=this.c+1
s=A.G(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gB(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.O
s=s!=null?s:A.Q()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>2){s=s.d
r=this.c+2
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.O
s=s!=null?s:A.Q()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=0
return s},
sB(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c
s=A.G(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>2){r=r.d
q=this.c+2
s=A.G(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gv(){var s=this.d,r=s.c
if(r===2){s=s.d
r=this.c+1
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.O
s=s!=null?s:A.Q()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else if(r>3){s=s.d
r=this.c+3
if(!(r>=0&&r<s.length))return A.a(s,r)
r=s[r]
s=$.O
s=s!=null?s:A.Q()
if(!(r<s.length))return A.a(s,r)
r=s[r]
s=r}else s=1
return s},
sv(a){var s,r=this.d,q=r.c
if(q===2){r=r.d
q=this.c+1
s=A.G(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}else if(q>3){r=r.d
q=this.c+3
s=A.G(a)
r.$flags&2&&A.b(r)
if(!(q>=0&&q<r.length))return A.a(r,q)
r[q]=s}},
gaf(){return this.gu()/1},
saf(a){this.su(a)},
gag(){return this.gA()/1},
sag(a){this.sA(a)},
gah(){return this.gB()/1},
sah(a){this.sB(a)},
ga_(){return this.gv()/1},
sa_(a){this.sv(a)},
gar(){return this.d.c===2?this.gu():A.a3(this)},
b9(a){var s=this
if(s.d.c>0){s.su(a.gu())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())}},
aJ(a,b,c){var s,r,q,p=this,o=p.d,n=o.c
if(n>0){o=o.d
s=p.c
r=A.G(a)
o.$flags&2&&A.b(o)
q=o.length
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=r
if(n>2){n=p.c+1
s=A.G(b)
if(!(n>=0&&n<q))return A.a(o,n)
o[n]=s
s=p.c+2
n=A.G(c)
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=n}}},
aq(a,b,c,d){var s,r,q,p=this,o=p.d,n=o.c
if(n>0){o=o.d
s=p.c
r=A.G(a)
o.$flags&2&&A.b(o)
q=o.length
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=r
if(n===2){n=p.c+1
s=A.G(d)
if(!(n>=0&&n<q))return A.a(o,n)
o[n]=s}else if(n>2){s=p.c+1
r=A.G(b)
if(!(s>=0&&s<q))return A.a(o,s)
o[s]=r
r=p.c+2
s=A.G(c)
if(!(r>=0&&r<q))return A.a(o,r)
o[r]=s
if(n>3){n=p.c+3
s=A.G(d)
if(!(n>=0&&n<q))return A.a(o,n)
o[n]=s}}}},
gI(a){return new A.W(this)},
Z(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cV){s=A.t(n,A.m(n).m("f.E"))
s=A.o(s)
r=A.t(b,A.m(b).m("f.E"))
return s===A.o(r)}if(t.L.b(b)){s=J.af(b)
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
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
aI(a){return A.aG(this,null,a,null,null)},
$iz:1,
$ix:1,
$iu:1,
gbn(){return this.d}}
A.cW.prototype={
Y(){var s=this
return new A.cW(s.a,s.b,s.c,s.d)},
gt(a){return this.d.c},
gO(){return null},
gH(){return 1},
gL(){return B.I},
gb7(){return this.a},
gb4(){return this.b},
aa(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
E(){var s,r=this,q=r.d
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
gW(){return this.gu()},
sW(a){this.su(a)},
gu(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
su(a){var s,r=this.d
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
sA(a){var s=this.d,r=s.c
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
gaf(){return this.gu()/1},
saf(a){this.su(a)},
gag(){return this.gA()/1},
sag(a){this.sA(a)},
gah(){return this.gB()/1},
sah(a){this.sB(a)},
ga_(){return this.gv()/1},
sa_(a){this.sv(a)},
gar(){return this.d.c===2?this.gu():A.a3(this)},
b9(a){var s=this
s.su(a.gu())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())},
aJ(a,b,c){var s,r=this.d,q=r.d,p=this.c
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
aq(a,b,c,d){var s,r,q=this.d,p=q.d,o=this.c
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
gI(a){return new A.W(this)},
Z(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cW){s=A.t(n,A.m(n).m("f.E"))
s=A.o(s)
r=A.t(b,A.m(b).m("f.E"))
return s===A.o(r)}if(t.L.b(b)){s=J.af(b)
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
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
aI(a){return A.aG(this,null,a,null,null)},
$iz:1,
$ix:1,
$iu:1,
gbn(){return this.d}}
A.cX.prototype={
Y(){var s=this
return new A.cX(s.a,s.b,s.c,s.d)},
gt(a){return this.d.c},
gO(){return null},
gH(){return 1},
gL(){return B.Q},
gb7(){return this.a},
gb4(){return this.b},
aa(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
E(){var s,r=this,q=r.d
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
gW(){return this.gu()},
sW(a){this.su(a)},
gu(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
su(a){var s,r=this.d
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
sA(a){var s=this.d,r=s.c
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
gaf(){return this.gu()/1},
saf(a){this.su(a)},
gag(){return this.gA()/1},
sag(a){this.sA(a)},
gah(){return this.gB()/1},
sah(a){this.sB(a)},
ga_(){return this.gv()/1},
sa_(a){this.sv(a)},
gar(){return this.d.c===2?this.gu():A.a3(this)},
b9(a){var s=this
s.su(a.gu())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())},
aJ(a,b,c){var s,r=this.d,q=r.d,p=this.c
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
aq(a,b,c,d){var s,r,q=this.d,p=q.d,o=this.c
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
gI(a){return new A.W(this)},
Z(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cX){s=A.t(n,A.m(n).m("f.E"))
s=A.o(s)
r=A.t(b,A.m(b).m("f.E"))
return s===A.o(r)}if(t.L.b(b)){s=J.af(b)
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
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
aI(a){return A.aG(this,null,a,null,null)},
$iz:1,
$ix:1,
$iu:1,
gbn(){return this.d}}
A.cY.prototype={
Y(){var s=this
return new A.cY(s.a,s.b,s.c,s.d)},
gt(a){return this.d.c},
gO(){return null},
gH(){return 32767},
gL(){return B.W},
gb7(){return this.a},
gb4(){return this.b},
aa(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
E(){var s,r=this,q=r.d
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
gW(){return this.gu()},
sW(a){this.su(a)},
gu(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
su(a){var s,r,q=this.d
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
sA(a){var s,r=this.d,q=r.c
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
gaf(){return this.gu()/32767},
saf(a){this.su(a*32767)},
gag(){return this.gA()/32767},
sag(a){this.sA(a*32767)},
gah(){return this.gB()/32767},
sah(a){this.sB(a*32767)},
ga_(){return this.gv()/32767},
sa_(a){this.sv(a*32767)},
gar(){return this.d.c===2?this.gu():A.a3(this)},
b9(a){var s=this
s.su(a.gu())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())},
aJ(a,b,c){var s,r,q,p=this.d,o=p.c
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
aq(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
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
gI(a){return new A.W(this)},
Z(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cY){s=A.t(n,A.m(n).m("f.E"))
s=A.o(s)
r=A.t(b,A.m(b).m("f.E"))
return s===A.o(r)}if(t.L.b(b)){s=J.af(b)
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
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
aI(a){return A.aG(this,null,a,null,null)},
$iz:1,
$ix:1,
$iu:1,
gbn(){return this.d}}
A.cZ.prototype={
Y(){var s=this
return new A.cZ(s.a,s.b,s.c,s.d)},
gt(a){return this.d.c},
gO(){return null},
gH(){return 2147483647},
gL(){return B.X},
gb7(){return this.a},
gb4(){return this.b},
aa(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
E(){var s,r=this,q=r.d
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
gW(){return this.gu()},
sW(a){this.su(a)},
gu(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
su(a){var s,r,q=this.d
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
sA(a){var s,r=this.d,q=r.c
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
gaf(){return this.gu()/2147483647},
saf(a){this.su(a*2147483647)},
gag(){return this.gA()/2147483647},
sag(a){this.sA(a*2147483647)},
gah(){return this.gB()/2147483647},
sah(a){this.sB(a*2147483647)},
ga_(){return this.gv()/2147483647},
sa_(a){this.sv(a*2147483647)},
gar(){return this.d.c===2?this.gu():A.a3(this)},
b9(a){var s=this
s.su(a.gu())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())},
aJ(a,b,c){var s,r,q,p=this.d,o=p.c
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
aq(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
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
gI(a){return new A.W(this)},
Z(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.cZ){s=A.t(n,A.m(n).m("f.E"))
s=A.o(s)
r=A.t(b,A.m(b).m("f.E"))
return s===A.o(r)}if(t.L.b(b)){s=J.af(b)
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
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
aI(a){return A.aG(this,null,a,null,null)},
$iz:1,
$ix:1,
$iu:1,
gbn(){return this.d}}
A.d_.prototype={
Y(){var s=this
return new A.d_(s.a,s.b,s.c,s.d)},
gt(a){return this.d.c},
gO(){return null},
gH(){return 127},
gL(){return B.V},
gb7(){return this.a},
gb4(){return this.b},
aa(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
E(){var s,r=this,q=r.d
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
gW(){return this.gu()},
sW(a){this.su(a)},
gu(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
su(a){var s,r,q=this.d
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
sA(a){var s,r=this.d,q=r.c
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
gaf(){return this.gu()/127},
saf(a){this.su(a*127)},
gag(){return this.gA()/127},
sag(a){this.sA(a*127)},
gah(){return this.gB()/127},
sah(a){this.sB(a*127)},
ga_(){return this.gv()/127},
sa_(a){this.sv(a*127)},
gar(){return this.d.c===2?this.gu():A.a3(this)},
b9(a){var s=this
s.su(a.gu())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())},
aJ(a,b,c){var s,r,q,p=this.d,o=p.c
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
aq(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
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
gI(a){return new A.W(this)},
Z(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d_){s=A.t(n,A.m(n).m("f.E"))
s=A.o(s)
r=A.t(b,A.m(b).m("f.E"))
return s===A.o(r)}if(t.L.b(b)){s=J.af(b)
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
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
aI(a){return A.aG(this,null,a,null,null)},
$iz:1,
$ix:1,
$iu:1,
gbn(){return this.d}}
A.hS.prototype={
E(){var s=this,r=s.a
if(r.gb7()+1>s.d){r.aa(s.b,r.gb4()+1)
return r.gb4()<=s.e}return r.E()},
gR(){return this.a},
$iz:1}
A.d0.prototype={
Y(){var s=this
return new A.d0(s.a,s.b,s.c,s.d,s.e,s.f)},
gt(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.f.f},
gH(){return this.f.gH()},
gL(){return B.A},
gb7(){return this.a},
gb4(){return this.b},
aa(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.f
r=b*s.e
q.e=r
s=a*s.c
q.c=r+B.a.j(s,3)
q.d=s&7},
gR(){return this},
E(){var s,r=this,q=++r.a,p=r.f
if(q===p.a){r.a=0
q=++r.b
r.d=0;++r.c
r.e=r.e+p.e
return q<p.b}s=p.c
if(p.f!=null||s===1){if(++r.d>7){r.d=0;++r.c}}else{q*=s
r.d=q&7
r.c=r.e+B.a.j(q,3)}q=r.c
p=p.d
p===$&&A.c("data")
return q<p.byteLength},
ec(a){var s,r,q=this.c,p=7-(this.d+a)
if(p<0){p+=8;++q}s=this.f.d
s===$&&A.c("data")
r=s.length
if(q>=r)return 0
if(!(q>=0))return A.a(s,q)
return B.a.a1(s[q],p)&1},
bd(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.ec(a):0
else s=r.b0(this.ec(0),a)
return s},
aE(a,b){var s,r,q,p,o,n,m=this.f
if(a>=m.c)return
s=this.c
r=7-(this.d+a)
if(r<0){++s
r+=8}q=m.d
q===$&&A.c("data")
if(!(s>=0&&s<q.length))return A.a(q,s)
p=q[s]
o=B.a.G(B.b.h(b),0,1)
if(!(r>=0&&r<8))return A.a(B.bH,r)
n=B.bH[r]
q=B.a.V(o,r)
m=m.d
m.$flags&2&&A.b(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(p&n|q)>>>0},
k(a,b){return this.bd(b)},
i(a,b,c){return this.aE(b,c)},
gW(){return this.ec(0)},
sW(a){this.aE(0,a)},
gu(){return this.bd(0)},
su(a){this.aE(0,a)},
gA(){return this.f.c===2?this.bd(0):this.bd(1)},
sA(a){this.aE(this.f.c===2?0:1,a)},
gB(){return this.f.c===2?this.bd(0):this.bd(2)},
sB(a){this.aE(this.f.c===2?0:2,a)},
gv(){var s=this.f,r=s.f==null
if(r&&s.c===2)s=this.bd(1)
else s=r&&s.c<4?s.gH():this.bd(3)
return s},
sv(a){this.aE(this.f.c===2?1:3,a)},
gaf(){return this.bd(0)/this.f.gH()},
saf(a){this.aE(0,a*this.f.gH())},
gag(){return this.gA()/this.f.gH()},
sag(a){var s=this.f,r=s.gH()
s=s.c===2?0:1
this.aE(s,a*r)},
gah(){return this.gB()/this.f.gH()},
sah(a){var s=this.f,r=s.gH()
s=s.c===2?0:2
this.aE(s,a*r)},
ga_(){return this.gv()/this.f.gH()},
sa_(a){var s=this.f,r=s.gH()
s=s.c===2?1:3
this.aE(s,a*r)},
gar(){return this.f.c===2?this.bd(0):A.a3(this)},
b9(a){var s,r,q=this
q.aE(0,a.gu())
s=a.gA()
r=q.f.c===2
q.aE(r?0:1,s)
s=a.gB()
q.aE(r?0:2,s)
s=a.gv()
q.aE(r?1:3,s)},
aJ(a,b,c){var s=this,r=s.f.c
if(r>0){s.aE(0,a)
if(r>2){s.aE(1,b)
s.aE(2,c)}}},
aq(a,b,c,d){var s=this,r=s.f.c
if(r>0){s.aE(0,a)
if(r===2)s.aE(1,d)
else if(r>2){s.aE(1,b)
s.aE(2,c)
if(r>3)s.aE(3,d)}}},
gI(a){return new A.W(this)},
Z(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d0){s=A.t(p,A.m(p).m("f.E"))
s=A.o(s)
r=A.t(b,A.m(b).m("f.E"))
return s===A.o(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.af(b)
if(s.gt(b)!==q)return!1
if(p.bd(0)!==s.k(b,0))return!1
if(q>1){if(p.bd(1)!==s.k(b,1))return!1
if(q>2){if(p.bd(2)!==s.k(b,2))return!1
if(q>3)if(p.bd(3)!==s.k(b,3))return!1}}return!0}return!1},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
aI(a){return A.aG(this,null,a,null,null)},
$iz:1,
$ix:1,
$iu:1,
gbn(){return this.f}}
A.d1.prototype={
Y(){var s=this
return new A.d1(s.a,s.b,s.c,s.d)},
gt(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.d.e},
gH(){return this.d.gH()},
gL(){return B.n},
gb7(){return this.a},
gb4(){return this.b},
aa(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
E(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
bx(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.b0(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
k(a,b){return this.bx(b)},
i(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.h(c)
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gW(){return this.gu()},
sW(a){this.su(a)},
gu(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.aW(r[s])
r=s}return r},
su(a){var s,r,q=this.d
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
s=p.aU(q[s])
q=s}return q},
sA(a){var s,r=this.d,q=r.c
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
s=p.aT(q[s])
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
q=p}else q=q.gH()}else{q=q.d
s=r.c
if(!(s>=0&&s<q.length))return A.a(q,s)
s=p.b1(q[s])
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
gaf(){return this.gu()/this.d.gH()},
saf(a){this.su(a*this.d.gH())},
gag(){return this.gA()/this.d.gH()},
sag(a){this.sA(a*this.d.gH())},
gah(){return this.gB()/this.d.gH()},
sah(a){this.sB(a*this.d.gH())},
ga_(){return this.gv()/this.d.gH()},
sa_(a){this.sv(a*this.d.gH())},
gar(){return this.d.c===2?this.gu():A.a3(this)},
b9(a){var s=this
s.su(a.gu())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())},
aJ(a,b,c){var s,r,q,p=this.d,o=p.c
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
aq(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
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
gI(a){return new A.W(this)},
Z(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d1){s=A.t(p,A.m(p).m("f.E"))
s=A.o(s)
r=A.t(b,A.m(b).m("f.E"))
return s===A.o(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.af(b)
if(s.gt(b)!==q)return!1
if(p.bx(0)!==s.k(b,0))return!1
if(q>1){if(p.bx(1)!==s.k(b,1))return!1
if(q>2){if(p.bx(2)!==s.k(b,2))return!1
if(q>3)if(p.bx(3)!==s.k(b,3))return!1}}return!0}return!1},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
aI(a){return A.aG(this,null,a,null,null)},
$iz:1,
$ix:1,
$iu:1,
gbn(){return this.d}}
A.d2.prototype={
Y(){var s=this
return new A.d2(s.a,s.b,s.c,s.d,s.e,s.f)},
gt(a){var s=this.f,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.f.f},
gH(){return this.f.gH()},
gL(){return B.w},
ghD(){var s=this.f
return s.f!=null?2:s.c<<1>>>0},
gb7(){return this.a},
gb4(){return this.b},
aa(a,b){var s,r,q,p=this
p.a=a
p.b=b
s=p.ghD()
r=b*p.f.e
p.e=r
q=a*s
p.c=r+B.a.j(q,3)
p.d=q&7},
gR(){return this},
E(){var s=this,r=++s.a,q=s.f
if(r===q.a){s.a=0
r=++s.b
s.d=0;++s.c
s.e=s.e+q.e
return r<q.b}if(q.f!=null||q.c===1){if((s.d+=2)>7){s.d=0;++s.c}}else{r*=s.ghD()
s.d=r&7
s.c=s.e+B.a.j(r,3)}r=s.c
q=q.d
q===$&&A.c("data")
return r<q.length},
ed(a){var s,r=this.c,q=6-(this.d+(a<<1>>>0))
if(q<0){q+=8;++r}s=this.f.d
s===$&&A.c("data")
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.a1(s[r],q)&3},
be(a){var s=this.f,r=s.f
if(r==null)s=s.c>a?this.ed(a):0
else s=r.b0(this.ed(0),a)
return s},
aF(a,b){var s,r,q,p,o,n,m=this.f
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
if(!(q<4))return A.a(B.bm,q)
n=B.bm[q]
q=B.a.V(o,r)
m=m.d
m.$flags&2&&A.b(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(p&n|q)>>>0},
k(a,b){return this.be(b)},
i(a,b,c){return this.aF(b,c)},
gW(){return this.ed(0)},
sW(a){this.aF(0,a)},
gu(){return this.be(0)},
su(a){this.aF(0,a)},
gA(){return this.f.c===2?this.be(0):this.be(1)},
sA(a){this.aF(this.f.c===2?0:1,a)},
gB(){return this.f.c===2?this.be(0):this.be(2)},
sB(a){this.aF(this.f.c===2?0:2,a)},
gv(){var s=this.f,r=s.f==null
if(r&&s.c===2)s=this.be(1)
else s=r&&s.c<4?s.gH():this.be(3)
return s},
sv(a){this.aF(this.f.c===2?1:3,a)},
gaf(){return this.be(0)/this.f.gH()},
saf(a){this.aF(0,a*this.f.gH())},
gag(){return this.gA()/this.f.gH()},
sag(a){var s=this.f,r=s.gH()
s=s.c===2?0:1
this.aF(s,a*r)},
gah(){return this.gB()/this.f.gH()},
sah(a){var s=this.f,r=s.gH()
s=s.c===2?0:2
this.aF(s,a*r)},
ga_(){return this.gv()/this.f.gH()},
sa_(a){var s=this.f,r=s.gH()
s=s.c===2?1:3
this.aF(s,a*r)},
gar(){return this.f.c===2?this.be(0):A.a3(this)},
b9(a){var s,r,q=this
q.aF(0,a.gu())
s=a.gA()
r=q.f.c===2
q.aF(r?0:1,s)
s=a.gB()
q.aF(r?0:2,s)
s=a.gv()
q.aF(r?1:3,s)},
aJ(a,b,c){var s=this,r=s.f.c
if(r>0){s.aF(0,a)
if(r>2){s.aF(1,b)
s.aF(2,c)}}},
aq(a,b,c,d){var s=this,r=s.f.c
if(r>0){s.aF(0,a)
if(r===2)s.aF(1,d)
else if(r>2){s.aF(1,b)
s.aF(2,c)
if(r>3)s.aF(3,d)}}},
gI(a){return new A.W(this)},
Z(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d2){s=A.t(p,A.m(p).m("f.E"))
s=A.o(s)
r=A.t(b,A.m(b).m("f.E"))
return s===A.o(r)}if(t.L.b(b)){s=p.f
r=s.f
q=r!=null?r.b:s.c
s=J.af(b)
if(s.gt(b)!==q)return!1
if(p.be(0)!==s.k(b,0))return!1
if(q>1){if(p.be(1)!==s.k(b,1))return!1
if(q>2){if(p.be(2)!==s.k(b,2))return!1
if(q>3)if(p.be(3)!==s.k(b,3))return!1}}return!0}return!1},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
aI(a){return A.aG(this,null,a,null,null)},
$iz:1,
$ix:1,
$iu:1,
gbn(){return this.f}}
A.d3.prototype={
Y(){var s=this
return new A.d3(s.a,s.b,s.c,s.d)},
gt(a){return this.d.c},
gO(){return null},
gH(){return 4294967295},
gL(){return B.R},
gb7(){return this.a},
gb4(){return this.b},
aa(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
E(){var s,r=this,q=r.d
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
gW(){return this.gu()},
sW(a){this.su(a)},
gu(){var s,r=this.d
if(r.c>0){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=r[s]
r=s}else r=0
return r},
su(a){var s,r,q=this.d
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
sA(a){var s,r=this.d,q=r.c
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
gaf(){return this.gu()/4294967295},
saf(a){this.su(a*4294967295)},
gag(){return this.gA()/4294967295},
sag(a){this.sA(a*4294967295)},
gah(){return this.gB()/4294967295},
sah(a){this.sB(a*4294967295)},
ga_(){return this.gv()/4294967295},
sa_(a){this.sv(a*4294967295)},
gar(){return this.d.c===2?this.gu():A.a3(this)},
b9(a){var s=this
s.su(a.gu())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())},
aJ(a,b,c){var s,r,q,p=this.d,o=p.c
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
aq(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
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
gI(a){return new A.W(this)},
Z(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(b instanceof A.d3){s=A.t(n,A.m(n).m("f.E"))
s=A.o(s)
r=A.t(b,A.m(b).m("f.E"))
return s===A.o(r)}if(t.L.b(b)){s=J.af(b)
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
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
aI(a){return A.aG(this,null,a,null,null)},
$iz:1,
$ix:1,
$iu:1,
gbn(){return this.d}}
A.d4.prototype={
Y(){var s=this
return new A.d4(s.a,s.b,s.c,s.d,s.e)},
gt(a){var s=this.e,r=s.f
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.e.f},
gH(){return this.e.gH()},
gL(){return B.B},
gb7(){return this.a},
gb4(){return this.b},
aa(a,b){var s,r,q,p=this
p.a=a
p.b=b
s=p.e
r=s.c*4
q=s.e
if(r===4)s=b*q+B.a.j(a,1)
else if(r===8)s=b*s.a+a
else{s=b*q
s=r===16?s+(a<<1>>>0):s+B.a.j(a*r,3)}p.c=s
s=a*r
p.d=r>7?s&4:s&7},
gR(){return this},
E(){var s,r,q,p=this,o=p.e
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
ee(a){var s,r=this.c,q=4-(this.d+(a<<2>>>0))
if(q<0){q+=8;++r}s=this.e.d
s===$&&A.c("data")
if(!(r>=0&&r<s.length))return A.a(s,r)
return B.a.a1(s[r],q)&15},
bf(a){var s=this.e,r=s.f
if(r==null)s=s.c>a?this.ee(a):0
else s=r.b0(this.ee(0),a)
return s},
aG(a,b){var s,r,q,p,o,n,m=this.e
if(a>=m.c)return
s=this.c
r=4-(this.d+(a<<2>>>0))
if(r<0){r+=8;++s}q=m.d
q===$&&A.c("data")
if(!(s>=0&&s<q.length))return A.a(q,s)
p=q[s]
o=B.a.G(B.b.h(b),0,15)
n=r===4?15:240
q=B.a.V(o,r)
m=m.d
m.$flags&2&&A.b(m)
if(!(s<m.length))return A.a(m,s)
m[s]=(p&n|q)>>>0},
k(a,b){return this.bf(b)},
i(a,b,c){return this.aG(b,c)},
gW(){return this.ee(0)},
sW(a){this.aG(0,a)},
gu(){return this.bf(0)},
su(a){this.aG(0,a)},
gA(){return this.e.c===2?this.bf(0):this.bf(1)},
sA(a){this.aG(this.e.c===2?0:1,a)},
gB(){return this.e.c===2?this.bf(0):this.bf(2)},
sB(a){this.aG(this.e.c===2?0:2,a)},
gv(){var s=this.e,r=s.f==null
if(r&&s.c===2)s=this.bf(1)
else s=r&&s.c<4?s.gH():this.bf(3)
return s},
sv(a){this.aG(this.e.c===2?1:3,a)},
gaf(){return this.bf(0)/this.e.gH()},
saf(a){this.aG(0,a*this.e.gH())},
gag(){return this.gA()/this.e.gH()},
sag(a){var s=this.e,r=s.gH()
s=s.c===2?0:1
this.aG(s,a*r)},
gah(){return this.gB()/this.e.gH()},
sah(a){var s=this.e,r=s.gH()
s=s.c===2?0:2
this.aG(s,a*r)},
ga_(){return this.gv()/this.e.gH()},
sa_(a){var s=this.e,r=s.gH()
s=s.c===2?1:3
this.aG(s,a*r)},
gar(){return this.e.c===2?this.bf(0):A.a3(this)},
b9(a){var s,r,q=this
q.aG(0,a.gu())
s=a.gA()
r=q.e.c===2
q.aG(r?0:1,s)
s=a.gB()
q.aG(r?0:2,s)
s=a.gv()
q.aG(r?1:3,s)},
aJ(a,b,c){var s=this,r=s.e.c
if(r>0){s.aG(0,a)
if(r>2){s.aG(1,b)
s.aG(2,c)}}},
aq(a,b,c,d){var s=this,r=s.e.c
if(r>0){s.aG(0,a)
if(r===2)s.aG(1,d)
else if(r>2){s.aG(1,b)
s.aG(2,c)
if(r>3)s.aG(3,d)}}},
gI(a){return new A.W(this)},
Z(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d4){s=A.t(p,A.m(p).m("f.E"))
s=A.o(s)
r=A.t(b,A.m(b).m("f.E"))
return s===A.o(r)}if(t.L.b(b)){q=p.e.c
s=J.af(b)
if(s.gt(b)!==q)return!1
if(p.bf(0)!==s.k(b,0))return!1
if(q>1){if(p.bf(1)!==s.k(b,1))return!1
if(q>2){if(p.bf(2)!==s.k(b,2))return!1
if(q>3)if(p.bf(3)!==s.k(b,3))return!1}}return!0}return!1},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
aI(a){return A.aG(this,null,a,null,null)},
$iz:1,
$ix:1,
$iu:1,
gbn(){return this.e}}
A.d5.prototype={
Y(){var s=this
return new A.d5(s.a,s.b,s.c,s.d)},
gt(a){var s=this.d,r=s.e
r=r==null?null:r.b
return r==null?s.c:r},
gO(){return this.d.e},
gH(){return this.d.gH()},
gL(){return B.e},
gb7(){return this.a},
gb4(){return this.b},
aa(a,b){var s,r,q=this
q.a=a
q.b=b
s=q.d
r=s.c
q.c=b*s.a*r+a*r},
gR(){return this},
E(){var s,r=this,q=r.d
if(++r.a===q.a){r.a=0
if(++r.b===q.b)return!1}s=r.c
s+=q.e==null?q.c:1
r.c=s
return s<q.d.length},
bx(a){var s,r=this.d,q=r.e
if(q!=null){r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.b0(r[s],a)
r=s}else if(a<r.c){r=r.d
q=this.c+a
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
return r},
k(a,b){return this.bx(b)},
i(a,b,c){var s,r,q=this.d
if(b<q.c){q=q.d
s=this.c+b
r=B.b.h(B.b.G(c,0,255))
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=r}},
gW(){var s=this.d.d,r=this.c
if(!(r>=0&&r<s.length))return A.a(s,r)
return s[r]},
sW(a){var s=this.d.d,r=this.c,q=B.b.h(B.b.G(a,0,255))
s.$flags&2&&A.b(s)
if(!(r>=0&&r<s.length))return A.a(s,r)
s[r]=q},
gu(){var s,r=this.d,q=r.e
if(q==null)if(r.c>0){r=r.d
q=this.c
if(!(q>=0&&q<r.length))return A.a(r,q)
q=r[q]
r=q}else r=0
else{r=r.d
s=this.c
if(!(s>=0&&s<r.length))return A.a(r,s)
s=q.aW(r[s])
r=s}return r},
su(a){var s,r,q=this.d
if(q.c>0){q=q.d
s=this.c
r=B.b.h(B.b.G(a,0,255))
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
s=p.aU(q[s])
q=s}return q},
sA(a){var s,r=this.d,q=r.c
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
s=p.aT(q[s])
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
s=p.b1(q[s])
q=s}return q},
sv(a){var s,r=this.d,q=r.c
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
gaf(){return this.gu()/this.d.gH()},
saf(a){this.su(a*this.d.gH())},
gag(){return this.gA()/this.d.gH()},
sag(a){this.sA(a*this.d.gH())},
gah(){return this.gB()/this.d.gH()},
sah(a){this.sB(a*this.d.gH())},
ga_(){return this.gv()/this.d.gH()},
sa_(a){this.sv(a*this.d.gH())},
gar(){return this.d.c===2?this.gu():A.a3(this)},
b9(a){var s=this
if(s.d.e!=null)s.sW(a.gW())
else{s.su(a.gu())
s.sA(a.gA())
s.sB(a.gB())
s.sv(a.gv())}},
aJ(a,b,c){var s,r,q,p=this.d,o=p.c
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
aq(a,b,c,d){var s,r,q,p,o=this.d,n=o.c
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
gI(a){return new A.W(this)},
Z(a,b){var s,r,q,p=this
if(b==null)return!1
if(b instanceof A.d5){s=A.t(p,A.m(p).m("f.E"))
s=A.o(s)
r=A.t(b,A.m(b).m("f.E"))
return s===A.o(r)}if(t.L.b(b)){s=p.d
r=s.e
q=r!=null?r.b:s.c
s=J.af(b)
if(s.gt(b)!==q)return!1
if(p.bx(0)!==s.k(b,0))return!1
if(q>1){if(p.bx(1)!==s.k(b,1))return!1
if(q>2){if(p.bx(2)!==s.k(b,2))return!1
if(q>3)if(p.bx(3)!==s.k(b,3))return!1}}return!0}return!1},
gM(a){var s=A.t(this,A.m(this).m("f.E"))
return A.o(s)},
aI(a){return A.aG(this,null,a,null,null)},
$iz:1,
$ix:1,
$iu:1,
gbn(){return this.d}}
A.E.prototype={
Y(){return new A.E()},
gbn(){return $.q7()},
gb7(){return 0},
gb4(){return 0},
gt(a){return 0},
gH(){return 0},
gL(){return B.e},
gO(){return null},
k(a,b){return 0},
i(a,b,c){},
gW(){return 0},
sW(a){},
gu(){return 0},
su(a){},
gA(){return 0},
sA(a){},
gB(){return 0},
sB(a){},
gv(){return 0},
sv(a){},
gaf(){return 0},
saf(a){},
gag(){return 0},
sag(a){},
gah(){return 0},
sah(a){},
ga_(){return 0},
sa_(a){},
gar(){return 0},
b9(a){},
aJ(a,b,c){},
aq(a,b,c,d){},
aa(a,b){},
gR(){return this},
E(){return!1},
Z(a,b){if(b==null)return!1
return b instanceof A.E},
gM(a){return 0},
gI(a){return new A.W(this)},
aI(a){return this},
$iz:1,
$ix:1,
$iu:1}
A.lT.prototype={
j0(a,b){var s=this,r="base",q="colStep",p="rowStep",o=a.a.gaA(),n=s.b,m=(a.gN()-1)*n,l=(a.gJ()-1)*o,k=s.e
switch(b){case 2:k!==$&&A.A(r)
s.e=m
s.f!==$&&A.A(q)
s.f=-n
s.r!==$&&A.A(p)
s.r=o
break
case 3:k!==$&&A.A(r)
s.e=l+m
s.f!==$&&A.A(q)
s.f=-n
s.r!==$&&A.A(p)
s.r=-o
break
case 4:k!==$&&A.A(r)
s.e=l
s.f!==$&&A.A(q)
s.f=n
s.r!==$&&A.A(p)
s.r=-o
break
case 5:k!==$&&A.A(r)
s.e=0
s.f!==$&&A.A(q)
s.f=o
s.r!==$&&A.A(p)
s.r=n
break
case 6:k!==$&&A.A(r)
s.e=l
s.f!==$&&A.A(q)
s.f=-o
s.r!==$&&A.A(p)
s.r=n
break
case 7:k!==$&&A.A(r)
s.e=l+m
s.f!==$&&A.A(q)
s.f=-o
s.r!==$&&A.A(p)
s.r=-n
break
case 8:k!==$&&A.A(r)
s.e=m
s.f!==$&&A.A(q)
s.f=o
s.r!==$&&A.A(p)
s.r=-n
break
default:k!==$&&A.A(r)
s.e=0
s.f!==$&&A.A(q)
s.f=n
s.r!==$&&A.A(p)
s.r=o
break}}}
A.mi.prototype={
$1(a){return A.pG(t.mo.a(a),this.a.a)},
$S:43}
A.jk.prototype={
a8(){return"FlipDirection."+this.b}}
A.iC.prototype={}
A.hp.prototype={
D(a){return"ImageException: "+this.a}}
A.ac.prototype={
gt(a){return this.c-this.d},
i(a,b,c){J.a_(this.a,this.d+b,c)
return c},
cE(a,b,c,d){var s=this.a,r=J.aY(s),q=this.d+a
if(c instanceof A.ac)r.ac(s,q,q+b,c.a,c.d+d)
else r.ac(s,q,q+b,t.L.a(c),d)},
dF(a,b,c){return this.cE(a,b,c,0)},
mS(a,b,c){var s=this.a,r=this.d+a
J.ed(s,r,r+b,c)},
dP(a,b,c){var s=this,r=c!=null?s.b+c:s.d
return A.v(s.a,s.e,a,r+b)},
aD(a){return this.dP(a,0,null)},
cr(a,b){return this.dP(a,0,b)},
da(a,b){return this.dP(a,b,null)},
F(){return J.d(this.a,this.d++)},
ad(a){var s=this.aD(a)
this.d=this.d+(s.c-s.d)
return s},
av(a){var s,r,q,p,o,n=this
if(a==null){s=A.j([],t.t)
for(r=n.c;q=n.d,q<r;){p=n.a
n.d=q+1
o=J.d(p,q)
if(o===0)return A.fk(s,0,null)
B.c.C(s,o)}throw A.e(A.k("EOF reached without finding string terminator (length: "+A.y(a)+")"))}return A.fk(n.ad(a).X(),0,null)},
d6(){return this.av(null)},
i2(a){var s,r,q,p,o=this,n=A.j([],t.t)
for(s=o.c;r=o.d,r<s;){q=o.a
o.d=r+1
p=J.d(q,r)
B.c.C(n,p)
if(p===10||n.length>=a)return A.fk(n,0,null)}return A.fk(n,0,null)},
n1(){return this.i2(256)},
n2(){var s,r,q,p,o=this,n=A.j([],t.t)
for(s=o.c;r=o.d,r<s;){q=o.a
o.d=r+1
p=J.d(q,r)
if(p===0){t.L.a(n)
return new A.iH(!0).ff(n,0,null,!0)}B.c.C(n,p)}return B.d1.mk(n,!0)},
p(){var s=this,r=J.d(s.a,s.d++)&255,q=J.d(s.a,s.d++)&255
if(s.e)return r<<8|q
return q<<8|r},
bu(){var s=this,r=J.d(s.a,s.d++)&255,q=J.d(s.a,s.d++)&255,p=J.d(s.a,s.d++)&255
if(s.e)return p|q<<8|r<<16
return r|q<<8|p<<16},
l(){var s=this,r=J.d(s.a,s.d++)&255,q=J.d(s.a,s.d++)&255,p=J.d(s.a,s.d++)&255,o=J.d(s.a,s.d++)&255
if(s.e)return(r<<24|q<<16|p<<8|o)>>>0
return(o<<24|p<<16|q<<8|r)>>>0},
dH(){return A.wB(this.ey())},
ey(){var s=this,r=J.d(s.a,s.d++)&255,q=J.d(s.a,s.d++)&255,p=J.d(s.a,s.d++)&255,o=J.d(s.a,s.d++)&255,n=J.d(s.a,s.d++)&255,m=J.d(s.a,s.d++)&255,l=J.d(s.a,s.d++)&255,k=J.d(s.a,s.d++)&255
if(s.e)return(B.a.P(r,56)|B.a.P(q,48)|B.a.P(p,40)|B.a.P(o,32)|n<<24|m<<16|l<<8|k)>>>0
return(B.a.P(k,56)|B.a.P(l,48)|B.a.P(m,40)|B.a.P(n,32)|o<<24|p<<16|q<<8|r)>>>0},
ez(a,b,c){var s,r=this,q=r.a
if(t.D.b(q))return r.i9(b,c)
s=r.b+r.d+b
return J.mL(q,s,c<=0?r.c:s+c)},
i9(a,b){var s,r=this,q=b==null?r.c-r.d-a:b,p=r.a
if(t.D.b(p))return J.C(B.d.gq(p),p.byteOffset+r.d+a,q)
s=r.d+a
s=new Uint8Array(A.p(J.mL(p,s,s+q)))
return s},
X(){return this.i9(0,null)},
dJ(){var s=this.a
if(t.D.b(s))return J.a2(B.d.gq(s),s.byteOffset+this.d,null)
return J.a2(B.d.gq(this.X()),0,null)},
sq(a,b){this.a=t.L.a(b)}}
A.hO.prototype={
gO(){var s=this.a
s===$&&A.c("palette")
return s},
hr(a){var s,r,q,p,o,n,m,l,k,j,i=this
i.kP(a)
i.kp()
i.kL()
i.jw()
B.u.a9(i.ax,0,65536,0)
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
ik(a){var s=B.b.h(a.gu()),r=B.b.h(a.gA())
return this.fJ(B.b.h(a.gB()),r,s)},
dK(a,b,c){var s,r=this,q=(a<<16|b<<8|c)>>>0,p=(q^q>>>11)&65535,o=r.ax,n=q+1
if(o[p]===n)return r.ay[p]
s=r.fJ(c,b,a)
o.$flags&2&&A.b(o)
o[p]=n
o=r.ay
o.$flags&2&&A.b(o)
o[p]=s
return s},
kJ(a){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.c=Math.max(a,4)
g.f=f-g.d
g.r=f-1
s=B.b.T(f,8)
g.w=s
g.x=s*256
g.Q=new A.dL(new Uint32Array(1024),256,4)
g.a=new A.aW(new Uint8Array(768),256,3)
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
jw(){var s,r,q,p,o,n,m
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
r.ba(s,Math.abs(o),Math.abs(n),Math.abs(q))}},
fJ(a,b,c){var s,r,q,p,o,n,m,l,k,j=this.at,i=this.as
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
kp(){var s,r,q,p,o,n,m,l=this,k="_palette"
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
kL(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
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
he(a,b){var s,r,q,p
for(s=this.y,r=a*a,q=0;q<a;++q){s===$&&A.c("_radiusPower")
p=B.b.h(b*((r-q*q)*256/r))
s.$flags&2&&A.b(s)
if(!(q<s.length))return A.a(s,q)
s[q]=p}},
kP(a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6="_network",a7=a5.x
a7===$&&A.c("initBiasRadius")
s=a5.b
r=30+B.a.T(s-1,3)
q=a8.gN()*a8.gJ()
p=B.a.a3(q,s)
o=Math.max(B.a.T(p,100),1)
if(o===0)o=1
n=B.a.j(a7,8)
if(n<=1)n=0
a5.he(n,1024)
if(q<1509)m=a5.b=1
else if(B.a.a6(q,499)!==0)m=499
else if(B.a.a6(q,491)!==0)m=491
else m=B.a.a6(q,487)!==0?487:503
l=a8.gN()
k=a8.gJ()
for(j=a7,i=1024,h=0,g=0,f=0,e=0,d=null;e<p;){a7=a8.a
d=a7==null?null:a7.S(g,f,d)
if(d==null)d=new A.E()
c=d.gu()
b=d.gA()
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
a7[s]=c}a2=a5.lP(a,b,c)
if(a2<0)a2=a5.jt(a,b,c)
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
if(n>0)a5.j4(a3,n,a2,a,b,c)}h+=m
g+=m
while(g>l){g-=l;++f}while(h>=q){h-=q
f-=k}++e
if(B.a.a6(e,o)===0){i-=B.a.a3(i,r)
j-=B.a.T(j,30)
n=B.a.j(j,8)
if(n<=1)n=0
a5.he(n,i)}}},
j4(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="_network",d=a0-b,c=f.d-1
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
jt(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=1e30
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
lP(a,b,c){var s,r,q,p,o,n,m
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
A.hQ.prototype={
n(a){var s,r=this,q=r.a
if(q===r.c.length)r.fq(q+1)
q=r.c
s=r.a++
q.$flags&2&&A.b(q)
if(!(s>=0&&s<q.length))return A.a(q,s)
q[s]=a&255},
ig(a,b){var s,r,q=this
t.L.a(a)
if(b==null)b=J.be(a)
s=q.a+b
if(s>q.c.length)q.fq(s)
s=q.c
r=q.a
B.d.ap(s,r,r+b,a)
q.a+=b},
a2(a){return this.ig(a,null)},
a4(a){var s=this
A.n(a)
if(s.b){s.n(B.a.j(a,8)&255)
s.n(a&255)
return}s.n(a&255)
s.n(B.a.j(a,8)&255)},
K(a){var s=this
if(s.b){s.n(B.a.j(a,24)&255)
s.n(B.a.j(a,16)&255)
s.n(B.a.j(a,8)&255)
s.n(a&255)
return}s.n(a&255)
s.n(B.a.j(a,8)&255)
s.n(B.a.j(a,16)&255)
s.n(B.a.j(a,24)&255)},
ng(a){var s,r,q=this,p=new Float32Array(1)
p[0]=a
s=J.C(B.a2.gq(p),0,null)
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
nh(a){var s,r,q=this,p=new Float64Array(1)
p[0]=a
s=J.C(B.q.gq(p),0,null)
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
fq(a){var s=this.c,r=Math.max(s.length*3,a+8192),q=new Uint8Array(r)
B.d.ap(q,0,this.a,s)
this.c=q},
gt(a){return this.a}}
A.kA.prototype={
a8(){return"QuantizerType."+this.b}}
A.i8.prototype={
eC(a){var s,r,q=a.gN(),p=A.V(null,null,B.e,0,B.j,a.gJ(),null,0,1,this.gO(),B.e,q,!1)
q=p.a
s=q.gI(q)
s.E()
p.z=a.z
p.w=a.w
p.y=a.y
for(q=a.a,q=q.gI(q);q.E();){r=q.gR()
s.gR().i(0,0,this.ik(r))
s.E()}return p}}
A.b6.prototype={
h(a){var s=this.b
return s===0?0:B.a.a3(this.a,s)},
Z(a,b){if(b==null)return!1
return b instanceof A.b6&&this.a===b.a&&this.b===b.b},
gM(a){return A.k7(this.a,this.b,B.G,B.G)},
D(a){return""+this.a+"/"+this.b}}
A.hL.prototype={
a8(){return"Level."+this.b}}
A.jZ.prototype={
ht(a){B.c.C(this.c,a)
if(a.d.a<=3)A.t2(a)},
hO(a){return this.ht(new A.eP(a,null,$.nQ().$1(null),B.dH))}}
A.k_.prototype={
$1(a){return a},
$S:44}
A.eP.prototype={}
A.hM.prototype={
i8(){var s,r=this,q=A.I(t.N,t.z)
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
A.k2.prototype={}
A.lr.prototype={}
A.fy.prototype={
a8(){return"WebWorkerOperations."+this.b}}
A.mC.prototype={
$1(a){var s,r,q,p,o,n,m,l,k,j=t.n1.a(A.pJ(A.bC(a).data))
try{n=j
m=n.k(0,"label")
if(n.ab("name")){l=A.n(n.k(0,"name"))
if(!(l>=0&&l<2))return A.a(B.cd,l)
l=B.cd[l]}else l=null
s=new A.lr(m,l,n.k(0,"data"))
switch(s.b){case B.cF:n=A.eN(t.av.a(s.c),t.N,t.z)
r=A.ry(new A.k2(t.D.a(n.k(0,"bytes")),A.n(n.k(0,"maxDimension")),A.bD(n.k(0,"fileName")),A.pl(n.k(0,"calcBlurhash"))))
n=A.iI(s.a)
m=r
A.pz(n,m==null?null:m.i8())
break
case B.cG:n=J.qI(t.gs.a(s.c),t.p)
n=A.t(n,n.$ti.m("f.E"))
q=A.rx(new Uint8Array(A.p(n)))
n=A.iI(s.a)
q=q
A.pz(n,q==null?null:q.i8())
break
default:throw A.e(new A.bA())}}catch(k){p=A.aO(k)
o=A.c2(k)
A.vo(p,o,A.iI(J.d(j,"label")))}},
$S:45}
A.k3.prototype={
mQ(a,b){var s,r=A.rz(a)
this.a.k(0,r)
s=B.lg.k(0,r)
if(s!=null)return s
return null}};(function aliases(){var s=J.c9.prototype
s.iC=s.D
s=A.H.prototype
s.eR=s.ac
s=A.cM.prototype
s.eQ=s.ad})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_1,q=hunkHelpers._static_0,p=hunkHelpers.installInstanceTearOff,o=hunkHelpers._instance_1u,n=hunkHelpers._instance_2u,m=hunkHelpers.installStaticTearOff
s(J,"v4","rk",46)
r(A,"vO","u7",10)
r(A,"vP","u8",10)
r(A,"vQ","u9",10)
q(A,"pD","vC",3)
r(A,"vR","vj",48)
p(A.a7.prototype,"gbM",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.bj.prototype,"gbM",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.bL.prototype,"gbM",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.b2.prototype,"gbM",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.bw.prototype,"gbM",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.bx.prototype,"gbM",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.bK.prototype,"gbM",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.bJ.prototype,"gbM",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.by.prototype,"gbM",1,0,null,["$1","$0"],["aj","h"],4,0,0)
p(A.cJ.prototype,"gbM",1,0,null,["$1","$0"],["aj","h"],4,0,0)
o(A.hG.prototype,"gjF","jG",27)
var l
p(l=A.hI.prototype,"gjH",0,3,null,["$3"],["jI"],6,0,0)
p(l,"gjK",0,3,null,["$3"],["jL"],6,0,0)
p(l,"gjM",0,3,null,["$3"],["jN"],6,0,0)
p(l,"gjz",0,3,null,["$3"],["jA"],6,0,0)
p(l,"gjB",0,3,null,["$3"],["jC"],6,0,0)
r(A,"wL","tp",0)
r(A,"wE","th",0)
r(A,"wC","tf",0)
r(A,"wJ","tn",0)
r(A,"wK","to",0)
r(A,"wI","tm",0)
r(A,"wH","tl",0)
r(A,"wG","tk",0)
r(A,"wN","tr",0)
r(A,"wM","tq",0)
r(A,"wF","ti",0)
r(A,"wD","tg",0)
r(A,"wY","tC",0)
r(A,"wW","tA",0)
r(A,"wO","ts",0)
r(A,"wQ","tu",0)
r(A,"wP","tt",0)
r(A,"wR","tv",0)
r(A,"wZ","tD",0)
r(A,"wX","tB",0)
r(A,"wS","tw",0)
r(A,"wT","tx",0)
r(A,"wU","ty",0)
r(A,"wV","tz",0)
n(A.fq.prototype,"gla","lb",17)
n(A.hB.prototype,"gmA","mB",17)
m(A,"nN",3,null,["$3"],["tH"],2,0)
m(A,"x_",3,null,["$3"],["tI"],2,0)
m(A,"x4",3,null,["$3"],["tN"],2,0)
m(A,"x5",3,null,["$3"],["tO"],2,0)
m(A,"x6",3,null,["$3"],["tP"],2,0)
m(A,"x7",3,null,["$3"],["tQ"],2,0)
m(A,"x8",3,null,["$3"],["tR"],2,0)
m(A,"x9",3,null,["$3"],["tS"],2,0)
m(A,"xa",3,null,["$3"],["tT"],2,0)
m(A,"xb",3,null,["$3"],["tU"],2,0)
m(A,"x0",3,null,["$3"],["tJ"],2,0)
m(A,"x1",3,null,["$3"],["tK"],2,0)
m(A,"x2",3,null,["$3"],["tL"],2,0)
m(A,"x3",3,null,["$3"],["tM"],2,0)
m(A,"wn",2,null,["$1$2","$2"],["pV",function(a,b){return A.pV(a,b,t.q)}],51,0)
m(A,"xd",6,null,["$6"],["u4"],9,0)
m(A,"xe",6,null,["$6"],["u5"],9,0)
m(A,"xc",6,null,["$6"],["u3"],9,0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.K,null)
q(A.K,[A.mW,J.hs,A.fh,J.eg,A.lA,A.Z,A.H,A.kB,A.f,A.cS,A.eQ,A.fz,A.el,A.fA,A.aB,A.bT,A.ch,A.dn,A.df,A.cf,A.aA,A.kP,A.k6,A.em,A.fO,A.ar,A.jW,A.Y,A.aq,A.eM,A.lB,A.iG,A.bp,A.ix,A.iF,A.lW,A.ir,A.b_,A.it,A.de,A.ah,A.is,A.iD,A.lu,A.fE,A.iA,A.fG,A.fH,A.h7,A.dm,A.iH,A.cB,A.lC,A.hP,A.fi,A.lD,A.bv,A.ca,A.as,A.iE,A.fj,A.hb,A.k5,A.js,A.eD,A.lt,A.jb,A.ba,A.lP,A.lV,A.jF,A.cM,A.f0,A.j_,A.j0,A.bE,A.W,A.b1,A.iw,A.ha,A.aT,A.a7,A.bP,A.j6,A.b0,A.ja,A.jd,A.N,A.hc,A.bG,A.hd,A.he,A.hf,A.eo,A.fM,A.eu,A.ev,A.c3,A.hm,A.hn,A.h4,A.c4,A.jP,A.jQ,A.jK,A.c8,A.hG,A.e0,A.iB,A.hH,A.jR,A.hI,A.lO,A.kd,A.fc,A.hW,A.iz,A.bz,A.dP,A.kl,A.d6,A.i_,A.i0,A.i3,A.i7,A.dS,A.dQ,A.dR,A.ff,A.a8,A.fm,A.kJ,A.ic,A.kO,A.id,A.ie,A.k0,A.kS,A.fp,A.kU,A.l0,A.lc,A.le,A.fo,A.ld,A.kV,A.bU,A.fu,A.iq,A.fv,A.fw,A.fq,A.l2,A.l3,A.l8,A.la,A.lR,A.l6,A.il,A.im,A.l5,A.fr,A.l9,A.lS,A.iy,A.fs,A.l4,A.bY,A.ip,A.lf,A.bW,A.fx,A.hh,A.hi,A.ex,A.ew,A.ey,A.hj,A.bX,A.bI,A.b4,A.hS,A.lT,A.hp,A.ac,A.i8,A.hQ,A.b6,A.jZ,A.eP,A.hM,A.k2,A.lr,A.k3])
q(J.hs,[J.hF,J.eJ,J.eL,J.dF,J.dG,J.dE,J.cO])
q(J.eL,[J.c9,J.q,A.cT,A.eW])
q(J.c9,[J.hT,J.d9,J.bN])
r(J.hD,A.fh)
r(J.jJ,J.q)
q(J.dE,[J.dD,J.eK])
q(A.Z,[A.dH,A.bA,A.hJ,A.ii,A.i9,A.iv,A.fY,A.bf,A.fn,A.ih,A.dT,A.h5])
r(A.dV,A.H)
r(A.ai,A.dV)
q(A.f,[A.B,A.bO,A.dc,A.dd,A.fF,A.cp,A.cq,A.cr,A.cs,A.ct,A.cu,A.cw,A.cx,A.cy,A.cz,A.cA,A.bg,A.ej,A.an,A.ao,A.cV,A.cW,A.cX,A.cY,A.cZ,A.d_,A.d0,A.d1,A.d2,A.d3,A.d4,A.d5,A.E])
q(A.B,[A.aw,A.cD,A.cR,A.jX,A.cQ,A.fD])
q(A.aw,[A.fl,A.bl,A.eO])
r(A.cC,A.bO)
r(A.e1,A.ch)
r(A.di,A.e1)
q(A.dn,[A.dp,A.aS])
q(A.cf,[A.ek,A.fN])
r(A.et,A.ek)
q(A.aA,[A.hr,A.h2,A.h3,A.ib,A.mt,A.mv,A.lx,A.lw,A.m4,A.lM,A.mx,A.mz,A.mA,A.ml,A.mo,A.mp,A.j1,A.jj,A.ke,A.kh,A.mh,A.mc,A.md,A.ln,A.lo,A.lp,A.lq,A.jD,A.jC,A.mi,A.k_,A.mC])
r(A.dB,A.hr)
r(A.f_,A.bA)
q(A.ib,[A.ia,A.dl])
q(A.ar,[A.bk,A.fC])
r(A.cP,A.bk)
q(A.h3,[A.mu,A.m5,A.me,A.lN,A.jY,A.k1,A.jy,A.jz,A.jA,A.ky,A.kz,A.mf])
q(A.eW,[A.hN,A.aj])
q(A.aj,[A.fI,A.fK])
r(A.fJ,A.fI)
r(A.cb,A.fJ)
r(A.fL,A.fK)
r(A.aV,A.fL)
q(A.cb,[A.eR,A.eS])
q(A.aV,[A.eT,A.eU,A.eV,A.eX,A.eY,A.eZ,A.cU])
r(A.e3,A.iv)
q(A.h2,[A.ly,A.lz,A.lX,A.lE,A.lI,A.lH,A.lG,A.lF,A.lL,A.lK,A.lJ,A.lv,A.ma,A.m1,A.m0,A.j4,A.j2,A.j3,A.ji,A.jg,A.jh,A.jp,A.jn,A.jo,A.jr,A.jw,A.jv,A.ju,A.jN,A.kc,A.ka,A.kb,A.kf,A.kj,A.kk,A.ki,A.ko,A.kp,A.kn,A.kw,A.ku,A.kv,A.kG,A.kH,A.kF,A.kL,A.kM,A.l7,A.m9,A.lk,A.li,A.lj,A.lh])
r(A.fB,A.it)
r(A.e_,A.fC)
r(A.dg,A.fN)
q(A.h7,[A.lZ,A.lY,A.ik])
r(A.h9,A.dm)
q(A.h9,[A.hK,A.ij])
r(A.jU,A.lZ)
r(A.jT,A.lY)
q(A.bf,[A.bQ,A.hq])
q(A.lC,[A.eE,A.e2,A.dY,A.eh,A.j8,A.av,A.es,A.h_,A.am,A.aK,A.dq,A.al,A.cF,A.cE,A.bi,A.ds,A.jL,A.dM,A.fb,A.cc,A.hV,A.cd,A.bn,A.fg,A.aC,A.d8,A.ad,A.b8,A.da,A.dX,A.hk,A.hg,A.eI,A.jk,A.kA,A.hL,A.fy])
r(A.m3,A.lt)
r(A.ef,A.bv)
r(A.iY,A.ef)
q(A.cM,[A.cL,A.dA])
q(A.f0,[A.iu,A.hR])
q(A.bg,[A.ei,A.cv])
r(A.h6,A.ej)
r(A.bF,A.b1)
q(A.a7,[A.bj,A.cI,A.bL,A.b2,A.bw,A.bx,A.bK,A.bJ,A.by,A.c6,A.c5,A.c7,A.cJ])
q(A.ja,[A.h0,A.jf,A.jm,A.jt,A.jM,A.k9,A.kg,A.km,A.kt,A.kE,A.kK,A.lg])
r(A.jc,A.h0)
q(A.jd,[A.j5,A.ls,A.jq,A.jO,A.hU,A.kx,A.kI,A.kN,A.ll])
q(A.ls,[A.j9,A.jx])
r(A.ht,A.bG)
q(A.ht,[A.eF,A.hv,A.hw,A.hx,A.eG])
r(A.hu,A.eo)
r(A.hy,A.ev)
r(A.hl,A.b0)
q(A.c4,[A.cH,A.dr])
r(A.hz,A.fc)
r(A.hA,A.hW)
r(A.ce,A.N)
q(A.bz,[A.hY,A.hZ,A.i1,A.i2,A.i5,A.i6])
q(A.dP,[A.fe,A.i4])
q(A.i7,[A.b5,A.R])
r(A.hB,A.fq)
r(A.hC,A.fx)
r(A.eH,A.bX)
q(A.ao,[A.dt,A.du,A.ez,A.eA,A.eB,A.eC,A.dv,A.cK,A.dw,A.dx,A.dy,A.dz])
q(A.b4,[A.f1,A.f2,A.f3,A.f4,A.f5,A.f6,A.f7,A.dL,A.aW])
r(A.iC,A.dA)
r(A.hO,A.i8)
s(A.dV,A.bT)
s(A.fI,A.H)
s(A.fJ,A.aB)
s(A.fK,A.H)
s(A.fL,A.aB)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{h:"int",D:"double",l:"num",X:"String",au:"bool",as:"Null",r:"List",K:"Object",b3:"Map",a4:"JSObject"},mangledNames:{},types:["~(ac)","an?()","h(h,bB,h)","~()","h([h])","N?()","~(c8,cN,h)","l(x)","~(@)","~(h,h,h,h,h,b9)","~(~())","as(@)","as()","~(h,h,h)","@()","K?(K?)","~(X,aT)","~(h,au)","er()","h(h)","as(@,b7)","~(l,l,l,l)","as(K,b7)","bB(h)","~(@,@)","c3?()","h()","~(h)","~(K?,K?)","~(b9)","au(X)","b5(h,h)","R(h,h)","@(@,X)","as(~())","@(X)","~(h,a7)","h(h,h)","bX?()","ac()","~(h,@)","l(l,l,l,l)","l(l,l,l,l,l)","au(an)","b7?(b7?)","as(a4)","h(@,@)","@(@)","D(bE)","b0?()","an()","0^(0^,0^)<l>","au(h)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.di&&a.b(c.a)&&b.b(c.b)}}
A.us(v.typeUniverse,JSON.parse('{"bN":"c9","hT":"c9","d9":"c9","xp":"cT","hF":{"au":[],"S":[]},"eJ":{"S":[]},"eL":{"a4":[]},"c9":{"a4":[]},"q":{"r":["1"],"B":["1"],"a4":[],"f":["1"],"ap":["1"]},"hD":{"fh":[]},"jJ":{"q":["1"],"r":["1"],"B":["1"],"a4":[],"f":["1"],"ap":["1"]},"eg":{"z":["1"]},"dE":{"D":[],"l":[],"bh":["l"]},"dD":{"D":[],"h":[],"l":[],"bh":["l"],"S":[]},"eK":{"D":[],"l":[],"bh":["l"],"S":[]},"cO":{"X":[],"bh":["X"],"oM":[],"ap":["@"],"S":[]},"dH":{"Z":[]},"ai":{"H":["h"],"bT":["h"],"r":["h"],"B":["h"],"f":["h"],"H.E":"h","bT.E":"h"},"B":{"f":["1"]},"aw":{"B":["1"],"f":["1"]},"fl":{"aw":["1"],"B":["1"],"f":["1"],"f.E":"1","aw.E":"1"},"cS":{"z":["1"]},"bO":{"f":["2"],"f.E":"2"},"cC":{"bO":["1","2"],"B":["2"],"f":["2"],"f.E":"2"},"eQ":{"z":["2"]},"bl":{"aw":["2"],"B":["2"],"f":["2"],"f.E":"2","aw.E":"2"},"dc":{"f":["1"],"f.E":"1"},"fz":{"z":["1"]},"cD":{"B":["1"],"f":["1"],"f.E":"1"},"el":{"z":["1"]},"dd":{"f":["1"],"f.E":"1"},"fA":{"z":["1"]},"dV":{"H":["1"],"bT":["1"],"r":["1"],"B":["1"],"f":["1"]},"di":{"e1":[],"ch":[]},"dn":{"b3":["1","2"]},"dp":{"dn":["1","2"],"b3":["1","2"]},"fF":{"f":["1"],"f.E":"1"},"df":{"z":["1"]},"aS":{"dn":["1","2"],"b3":["1","2"]},"ek":{"cf":["1"],"B":["1"],"f":["1"]},"et":{"ek":["1"],"cf":["1"],"B":["1"],"f":["1"]},"hr":{"aA":[],"bH":[]},"dB":{"aA":[],"bH":[]},"f_":{"bA":[],"Z":[]},"hJ":{"Z":[]},"ii":{"Z":[]},"fO":{"b7":[]},"aA":{"bH":[]},"h2":{"aA":[],"bH":[]},"h3":{"aA":[],"bH":[]},"ib":{"aA":[],"bH":[]},"ia":{"aA":[],"bH":[]},"dl":{"aA":[],"bH":[]},"i9":{"Z":[]},"bk":{"ar":["1","2"],"jV":["1","2"],"b3":["1","2"],"ar.K":"1","ar.V":"2"},"cR":{"B":["1"],"f":["1"],"f.E":"1"},"Y":{"z":["1"]},"jX":{"B":["1"],"f":["1"],"f.E":"1"},"aq":{"z":["1"]},"cQ":{"B":["ca<1,2>"],"f":["ca<1,2>"],"f.E":"ca<1,2>"},"eM":{"z":["ca<1,2>"]},"cP":{"bk":["1","2"],"ar":["1","2"],"jV":["1","2"],"b3":["1","2"],"ar.K":"1","ar.V":"2"},"e1":{"ch":[]},"cT":{"a4":[],"h1":[],"S":[]},"eW":{"a4":[],"a5":[]},"iG":{"h1":[]},"hN":{"j7":[],"a4":[],"a5":[],"S":[]},"aj":{"aU":["1"],"a4":[],"a5":[],"ap":["1"]},"cb":{"H":["D"],"aj":["D"],"r":["D"],"aU":["D"],"B":["D"],"a4":[],"a5":[],"ap":["D"],"f":["D"],"aB":["D"]},"aV":{"H":["h"],"aj":["h"],"r":["h"],"aU":["h"],"B":["h"],"a4":[],"a5":[],"ap":["h"],"f":["h"],"aB":["h"]},"eR":{"cb":[],"jl":[],"H":["D"],"aj":["D"],"r":["D"],"aU":["D"],"B":["D"],"a4":[],"a5":[],"ap":["D"],"f":["D"],"aB":["D"],"S":[],"H.E":"D"},"eS":{"cb":[],"er":[],"H":["D"],"aj":["D"],"r":["D"],"aU":["D"],"B":["D"],"a4":[],"a5":[],"ap":["D"],"f":["D"],"aB":["D"],"S":[],"H.E":"D"},"eT":{"aV":[],"cN":[],"H":["h"],"aj":["h"],"r":["h"],"aU":["h"],"B":["h"],"a4":[],"a5":[],"ap":["h"],"f":["h"],"aB":["h"],"S":[],"H.E":"h"},"eU":{"aV":[],"jG":[],"H":["h"],"aj":["h"],"r":["h"],"aU":["h"],"B":["h"],"a4":[],"a5":[],"ap":["h"],"f":["h"],"aB":["h"],"S":[],"H.E":"h"},"eV":{"aV":[],"jH":[],"H":["h"],"aj":["h"],"r":["h"],"aU":["h"],"B":["h"],"a4":[],"a5":[],"ap":["h"],"f":["h"],"aB":["h"],"S":[],"H.E":"h"},"eX":{"aV":[],"ig":[],"H":["h"],"aj":["h"],"r":["h"],"aU":["h"],"B":["h"],"a4":[],"a5":[],"ap":["h"],"f":["h"],"aB":["h"],"S":[],"H.E":"h"},"eY":{"aV":[],"bB":[],"H":["h"],"aj":["h"],"r":["h"],"aU":["h"],"B":["h"],"a4":[],"a5":[],"ap":["h"],"f":["h"],"aB":["h"],"S":[],"H.E":"h"},"eZ":{"aV":[],"kR":[],"H":["h"],"aj":["h"],"r":["h"],"aU":["h"],"B":["h"],"a4":[],"a5":[],"ap":["h"],"f":["h"],"aB":["h"],"S":[],"H.E":"h"},"cU":{"aV":[],"b9":[],"H":["h"],"aj":["h"],"r":["h"],"aU":["h"],"B":["h"],"a4":[],"a5":[],"ap":["h"],"f":["h"],"aB":["h"],"S":[],"H.E":"h"},"iv":{"Z":[]},"e3":{"bA":[],"Z":[]},"b_":{"Z":[]},"fB":{"it":["1"]},"ah":{"cG":["1"]},"fC":{"ar":["1","2"],"b3":["1","2"]},"e_":{"fC":["1","2"],"ar":["1","2"],"b3":["1","2"],"ar.K":"1","ar.V":"2"},"fD":{"B":["1"],"f":["1"],"f.E":"1"},"fE":{"z":["1"]},"dg":{"cf":["1"],"B":["1"],"f":["1"]},"fG":{"z":["1"]},"H":{"r":["1"],"B":["1"],"f":["1"]},"ar":{"b3":["1","2"]},"eO":{"t6":["1"],"aw":["1"],"B":["1"],"f":["1"],"f.E":"1","aw.E":"1"},"fH":{"z":["1"]},"cf":{"B":["1"],"f":["1"]},"fN":{"cf":["1"],"B":["1"],"f":["1"]},"h9":{"dm":["X","r<h>"]},"hK":{"dm":["X","r<h>"]},"ij":{"dm":["X","r<h>"]},"cB":{"bh":["cB"]},"D":{"l":[],"bh":["l"]},"h":{"l":[],"bh":["l"]},"r":{"B":["1"],"f":["1"]},"l":{"bh":["l"]},"X":{"bh":["X"],"oM":[]},"fY":{"Z":[]},"bA":{"Z":[]},"bf":{"Z":[]},"bQ":{"Z":[]},"hq":{"bQ":[],"Z":[]},"fn":{"Z":[]},"ih":{"Z":[]},"dT":{"Z":[]},"h5":{"Z":[]},"hP":{"Z":[]},"fi":{"Z":[]},"iE":{"b7":[]},"eD":{"qN":[]},"cL":{"cM":[]},"iu":{"f0":[]},"dA":{"cM":[]},"hR":{"f0":[]},"W":{"z":["l"]},"cp":{"x":[],"f":["l"],"f.E":"l"},"cq":{"x":[],"f":["l"],"f.E":"l"},"cr":{"x":[],"f":["l"],"f.E":"l"},"cs":{"x":[],"f":["l"],"f.E":"l"},"ct":{"x":[],"f":["l"],"f.E":"l"},"cu":{"x":[],"f":["l"],"f.E":"l"},"cw":{"x":[],"f":["l"],"f.E":"l"},"cx":{"x":[],"f":["l"],"f.E":"l"},"cy":{"x":[],"f":["l"],"f.E":"l"},"cz":{"x":[],"f":["l"],"f.E":"l"},"cA":{"x":[],"f":["l"],"f.E":"l"},"bg":{"x":[],"f":["l"],"f.E":"l"},"ei":{"x":[],"f":["l"],"f.E":"l"},"cv":{"x":[],"f":["l"],"f.E":"l"},"ej":{"x":[],"f":["l"],"f.E":"l"},"h6":{"x":[],"f":["l"],"f.E":"l"},"bF":{"b1":[]},"bj":{"a7":[]},"cI":{"a7":[]},"bL":{"a7":[]},"b2":{"a7":[]},"bw":{"a7":[]},"bx":{"a7":[]},"bK":{"a7":[]},"bJ":{"a7":[]},"by":{"a7":[]},"c6":{"a7":[]},"c5":{"a7":[]},"c7":{"a7":[]},"cJ":{"a7":[]},"b0":{"N":[]},"eF":{"bG":[]},"ht":{"bG":[]},"hf":{"N":[]},"hu":{"eo":[]},"hv":{"bG":[]},"hw":{"bG":[]},"hx":{"bG":[]},"eG":{"bG":[]},"hy":{"ev":[]},"c3":{"N":[]},"hm":{"N":[]},"hl":{"b0":[],"N":[]},"cH":{"c4":[]},"dr":{"c4":[]},"hz":{"fc":[]},"hW":{"N":[]},"hA":{"N":[]},"ce":{"N":[]},"hY":{"bz":[]},"hZ":{"bz":[]},"i1":{"bz":[]},"i2":{"bz":[]},"i5":{"bz":[]},"i6":{"bz":[]},"fe":{"dP":[]},"i4":{"dP":[]},"i_":{"N":[]},"dQ":{"N":[]},"dR":{"N":[]},"ff":{"N":[]},"fm":{"N":[]},"ie":{"N":[]},"hC":{"fx":[]},"bX":{"N":[]},"eH":{"bX":[],"N":[]},"an":{"f":["u"],"f.E":"u"},"ao":{"f":["u"]},"dt":{"ao":[],"f":["u"],"f.E":"u"},"du":{"ao":[],"f":["u"],"f.E":"u"},"ez":{"ao":[],"f":["u"],"f.E":"u"},"eA":{"ao":[],"f":["u"],"f.E":"u"},"eB":{"ao":[],"f":["u"],"f.E":"u"},"eC":{"ao":[],"f":["u"],"f.E":"u"},"dv":{"ao":[],"f":["u"],"f.E":"u"},"cK":{"ao":[],"f":["u"],"f.E":"u"},"dw":{"ao":[],"f":["u"],"f.E":"u"},"dx":{"ao":[],"f":["u"],"f.E":"u"},"dy":{"ao":[],"f":["u"],"f.E":"u"},"dz":{"ao":[],"f":["u"],"f.E":"u"},"f1":{"b4":[]},"f2":{"b4":[]},"f3":{"b4":[]},"f4":{"b4":[]},"f5":{"b4":[]},"f6":{"b4":[]},"f7":{"b4":[]},"dL":{"b4":[]},"aW":{"b4":[]},"cV":{"u":[],"x":[],"f":["l"],"z":["u"],"f.E":"l"},"cW":{"u":[],"x":[],"f":["l"],"z":["u"],"f.E":"l"},"cX":{"u":[],"x":[],"f":["l"],"z":["u"],"f.E":"l"},"cY":{"u":[],"x":[],"f":["l"],"z":["u"],"f.E":"l"},"cZ":{"u":[],"x":[],"f":["l"],"z":["u"],"f.E":"l"},"d_":{"u":[],"x":[],"f":["l"],"z":["u"],"f.E":"l"},"hS":{"z":["u"]},"d0":{"u":[],"x":[],"f":["l"],"z":["u"],"f.E":"l"},"d1":{"u":[],"x":[],"f":["l"],"z":["u"],"f.E":"l"},"d2":{"u":[],"x":[],"f":["l"],"z":["u"],"f.E":"l"},"d3":{"u":[],"x":[],"f":["l"],"z":["u"],"f.E":"l"},"d4":{"u":[],"x":[],"f":["l"],"z":["u"],"f.E":"l"},"d5":{"u":[],"x":[],"f":["l"],"z":["u"],"f.E":"l"},"E":{"u":[],"x":[],"f":["l"],"z":["u"],"f.E":"l"},"iC":{"cM":[]},"hO":{"i8":[]},"j7":{"a5":[]},"jH":{"r":["h"],"B":["h"],"a5":[],"f":["h"]},"b9":{"r":["h"],"B":["h"],"a5":[],"f":["h"]},"kR":{"r":["h"],"B":["h"],"a5":[],"f":["h"]},"cN":{"r":["h"],"B":["h"],"a5":[],"f":["h"]},"ig":{"r":["h"],"B":["h"],"a5":[],"f":["h"]},"jG":{"r":["h"],"B":["h"],"a5":[],"f":["h"]},"bB":{"r":["h"],"B":["h"],"a5":[],"f":["h"]},"jl":{"r":["D"],"B":["D"],"a5":[],"f":["D"]},"er":{"r":["D"],"B":["D"],"a5":[],"f":["D"]},"x":{"f":["l"]},"u":{"x":[],"z":["u"],"f":["l"]}}'))
A.ur(v.typeUniverse,JSON.parse('{"B":1,"dV":1,"aj":1,"fN":1,"h7":2,"i7":1}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",b:"PVRTC requires a power-of-two sized image.",g:"[native implementations worker] Error responding: "}
var t=(function rtii(){var s=A.T
return{u:s("b_"),lo:s("h1"),fW:s("j7"),aO:s("eh"),G:s("x"),O:s("bE"),bP:s("bh<@>"),e:s("dp<X,h>"),cs:s("cB"),gt:s("B<@>"),C:s("Z"),iW:s("hc"),oD:s("cF"),ho:s("he"),pk:s("jl"),kI:s("er"),Z:s("bH"),co:s("ew"),a6:s("hh"),lq:s("hi"),lJ:s("ex"),aw:s("hn"),P:s("aT"),r:s("a7"),mo:s("an"),x:s("ao"),iI:s("cK"),m6:s("cN"),k:s("jG"),jx:s("jH"),id:s("f<D>"),e7:s("f<@>"),fm:s("f<h>"),an:s("q<h4>"),a_:s("q<hd>"),lv:s("q<eo>"),lM:s("q<ev>"),nK:s("q<ew>"),g:s("q<an>"),ns:s("q<c8>"),hc:s("q<r<r<r<h>>>>"),o:s("q<r<r<h>>>"),hg:s("q<r<b9>>"),A:s("q<r<D>>"),S:s("q<r<h>>"),U:s("q<r<l>>"),fi:s("q<fc>"),mS:s("q<d6>"),na:s("q<bz>"),k9:s("q<i3>"),lf:s("q<b6>"),s:s("q<X>"),fZ:s("q<id>"),gF:s("q<bB>"),h:s("q<b9>"),by:s("q<bU>"),l3:s("q<fr>"),cy:s("q<fs>"),ip:s("q<ip>"),iu:s("q<bW>"),J:s("q<fx>"),cF:s("q<bY>"),n0:s("q<iw>"),bm:s("q<iy>"),kv:s("q<e0>"),n:s("q<D>"),dG:s("q<@>"),t:s("q<h>"),gU:s("q<hH?>"),mD:s("q<bB?>"),a:s("q<l>"),B:s("q<~(ac)>"),iy:s("ap<@>"),v:s("eJ"),m:s("a4"),dY:s("bN"),dX:s("aU<@>"),fg:s("c8"),n1:s("jV<@,@>"),p8:s("eO<X>"),fh:s("r<bE>"),aL:s("r<an>"),mL:s("r<r<bU>>"),f:s("r<r<h>>"),cf:s("r<d6>"),ee:s("r<b6>"),ac:s("r<fo>"),jz:s("r<bU>"),o6:s("r<fr>"),jt:s("r<fu>"),as:s("r<fv>"),f4:s("r<fw>"),bd:s("r<D>"),gs:s("r<@>"),L:s("r<h>"),hQ:s("r<c4?>"),bi:s("r<b9?>"),a3:s("r<fM?>"),dW:s("r<h?>"),je:s("b3<X,X>"),av:s("b3<@,@>"),dQ:s("cb"),aj:s("aV"),dO:s("aj<@>"),hD:s("cU"),b:s("as"),K:s("K"),mK:s("u"),dS:s("d6"),ok:s("i0"),dM:s("fe"),mi:s("dP"),fF:s("dQ"),nv:s("dS<b5>"),n5:s("dS<R>"),j:s("b5"),R:s("R"),b0:s("bQ"),i:s("b6"),lZ:s("xr"),aK:s("+()"),l:s("b7"),N:s("X"),e8:s("ic"),aJ:s("S"),do:s("bA"),hM:s("ig"),Q:s("bB"),nn:s("kR"),D:s("b9"),cx:s("d9"),e5:s("fo"),nC:s("bU"),d:s("fs"),f_:s("fu"),h2:s("fv"),ij:s("fw"),no:s("dc<X>"),fT:s("dc<h>"),c:s("ah<@>"),mp:s("e_<K?,K?>"),nA:s("fM"),y:s("au"),nU:s("au(K)"),gS:s("au(X)"),gw:s("au(h)"),V:s("D"),z:s("@"),mY:s("@()"),W:s("@(K)"),Y:s("@(K,b7)"),p:s("h"),bL:s("b0?"),_:s("N?"),gK:s("cG<as>?"),bT:s("c3?"),er:s("c4?"),H:s("an?"),jH:s("cN?"),mU:s("a4?"),T:s("r<h>?"),iM:s("r<c4?>?"),gy:s("r<h?>?"),lG:s("b3<X,X>?"),X:s("K?"),jv:s("X?"),nh:s("b9?"),nX:s("fp?"),nk:s("iq?"),f7:s("bX?"),F:s("de<@,@>?"),nF:s("iA?"),fU:s("au?"),jX:s("D?"),I:s("h?"),jh:s("l?"),bZ:s("~(h)?"),ec:s("~(h,au)?"),q:s("l"),w:s("~"),M:s("~()"),E:s("~(c8,cN,h)"),kX:s("~(h,au)"),lD:s("~(h,@)"),jO:s("~(l,l,l,l)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.dB=J.hs.prototype
B.c=J.q.prototype
B.a=J.dD.prototype
B.b=J.dE.prototype
B.m=J.cO.prototype
B.dE=J.bN.prototype
B.dF=J.eL.prototype
B.a2=A.eR.prototype
B.q=A.eS.prototype
B.a8=A.eT.prototype
B.u=A.eU.prototype
B.ax=A.eV.prototype
B.F=A.eX.prototype
B.o=A.eY.prototype
B.d=A.cU.prototype
B.ck=J.hT.prototype
B.aZ=J.d9.prototype
B.ac=new A.h_(0,"direct")
B.aC=new A.h_(1,"alpha")
B.aD=new A.al(0,"none")
B.ad=new A.al(3,"bitfields")
B.aE=new A.al(6,"alphaBitfields")
B.U=new A.eh(0,"littleEndian")
B.a4=new A.eh(1,"bigEndian")
B.cT=new A.dB(A.wn(),A.T("dB<D>"))
B.cU=new A.el(A.T("el<0&>"))
B.b1=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.cV=function() {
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
B.d_=function(getTagFallback) {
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
B.cW=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.cZ=function(hooks) {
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
B.cY=function(hooks) {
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
B.cX=function(hooks) {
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
B.b2=function(hooks) { return hooks; }

B.b3=new A.hK()
B.b4=new A.jU()
B.d0=new A.hP()
B.G=new A.kB()
B.d1=new A.ij()
B.a5=new A.lu()
B.ae=new A.iz()
B.d2=new A.iB()
B.af=new A.iE()
B.b5=new A.m3()
B.b6=new A.j8(4,"luminance")
B.d3=new A.h6(4294967295)
B.b7=new A.aK(0,"none")
B.aF=new A.aK(1,"floydSteinberg")
B.da=new A.aK(8,"bayer4x4")
B.dc=new A.dq(0,"raster")
B.dd=new A.dq(1,"serpentine")
B.de=new A.dq(2,"zigzag")
B.df=new A.dq(3,"hilbert")
B.dg=new A.cE(0,"red")
B.dh=new A.cE(1,"green")
B.di=new A.cE(2,"blue")
B.dj=new A.cE(3,"alpha")
B.dk=new A.cE(4,"other")
B.b8=new A.cF(1,"half")
B.b9=new A.cF(2,"float")
B.ba=new A.bi(0,"none")
B.du=new A.jk(2,"both")
B.dv=new A.bv("Invalid Huffman code length",null,null)
B.dw=new A.bv("Incomplete Huffman table",null,null)
B.dx=new A.bv("Oversubscribed Huffman table",null,null)
B.P=new A.es(0,"uint")
B.aG=new A.es(1,"int")
B.aH=new A.es(2,"float")
B.A=new A.av(0,"uint1")
B.w=new A.av(1,"uint2")
B.I=new A.av(10,"float32")
B.Q=new A.av(11,"float64")
B.B=new A.av(2,"uint4")
B.e=new A.av(3,"uint8")
B.n=new A.av(4,"uint16")
B.R=new A.av(5,"uint32")
B.V=new A.av(6,"int8")
B.W=new A.av(7,"int16")
B.X=new A.av(8,"int32")
B.H=new A.av(9,"float16")
B.bb=new A.hg(1,"page")
B.j=new A.hg(2,"sequence")
B.S=new A.hk(0,"none")
B.aI=new A.hk(1,"deflate")
B.bc=new A.ds(2,"cur")
B.f=new A.am(0,"none")
B.bd=new A.am(1,"byte")
B.be=new A.am(10,"sRational")
B.bf=new A.am(11,"single")
B.bg=new A.am(12,"double")
B.bh=new A.am(13,"ifd")
B.l=new A.am(2,"ascii")
B.k=new A.am(3,"short")
B.p=new A.am(4,"long")
B.v=new A.am(5,"rational")
B.bi=new A.am(6,"sByte")
B.J=new A.am(7,"undefined")
B.bj=new A.am(8,"sShort")
B.bk=new A.am(9,"sLong")
B.ag=new A.eE(0,"gzip")
B.T=new A.eE(1,"zlib")
B.dA=new A.eE(2,"raw")
B.C=new A.eI(0,"nearest")
B.dC=new A.eI(1,"linear")
B.dD=new A.eI(3,"average")
B.mj=new A.jL(0,"yuv444")
B.dG=new A.jT(!1)
B.dH=new A.hL(1,"error")
B.dI=new A.hL(3,"info")
B.K=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15],t.t)
B.ah=s([0,2,8],t.t)
B.dK=s([0,4,2,1],t.t)
B.dL=s([0,8,10],t.t)
B.dy=new A.ds(0,"invalid")
B.dz=new A.ds(1,"ico")
B.dN=s([B.dy,B.dz,B.bc],A.T("q<ds>"))
B.e0=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],t.t)
B.bm=s([252,243,207,63],t.t)
B.lk=new A.dM(0,"none")
B.cn=new A.dM(1,"background")
B.co=new A.dM(2,"previous")
B.bn=s([B.lk,B.cn,B.co],A.T("q<dM>"))
B.ai=s([292,260,226,226],t.t)
B.bo=s([0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],t.t)
B.e6=s([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],t.t)
B.bq=s([2,3,7],t.t)
B.aj=s([3226,6412,200,168,38,38,134,134,100,100,100,100,68,68,68,68],t.t)
B.e9=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],t.t)
B.eh=s([3,3,11],t.t)
B.ev=s([4,5,6],t.t)
B.bs=s([0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7],t.t)
B.aQ=s([128,128,128,128,128,128,128,128,128,128,128],t.t)
B.bw=s([B.aQ,B.aQ,B.aQ],t.S)
B.f6=s([253,136,254,255,228,219,128,128,128,128,128],t.t)
B.hf=s([189,129,242,255,227,213,255,219,128,128,128],t.t)
B.hk=s([106,126,227,252,214,209,255,255,128,128,128],t.t)
B.iY=s([B.f6,B.hf,B.hk],t.S)
B.j5=s([1,98,248,255,236,226,255,255,128,128,128],t.t)
B.en=s([181,133,238,254,221,234,255,154,128,128,128],t.t)
B.el=s([78,134,202,247,198,180,255,219,128,128,128],t.t)
B.jy=s([B.j5,B.en,B.el],t.S)
B.f1=s([1,185,249,255,243,255,128,128,128,128,128],t.t)
B.j2=s([184,150,247,255,236,224,128,128,128,128,128],t.t)
B.kt=s([77,110,216,255,236,230,128,128,128,128,128],t.t)
B.iq=s([B.f1,B.j2,B.kt],t.S)
B.iz=s([1,101,251,255,241,255,128,128,128,128,128],t.t)
B.f4=s([170,139,241,252,236,209,255,255,128,128,128],t.t)
B.iH=s([37,116,196,243,228,255,255,255,128,128,128],t.t)
B.eO=s([B.iz,B.f4,B.iH],t.S)
B.hA=s([1,204,254,255,245,255,128,128,128,128,128],t.t)
B.kM=s([207,160,250,255,238,128,128,128,128,128,128],t.t)
B.kL=s([102,103,231,255,211,171,128,128,128,128,128],t.t)
B.fz=s([B.hA,B.kM,B.kL],t.S)
B.eF=s([1,152,252,255,240,255,128,128,128,128,128],t.t)
B.kU=s([177,135,243,255,234,225,128,128,128,128,128],t.t)
B.ik=s([80,129,211,255,194,224,128,128,128,128,128],t.t)
B.iX=s([B.eF,B.kU,B.ik],t.S)
B.bB=s([1,1,255,128,128,128,128,128,128,128,128],t.t)
B.jo=s([246,1,255,128,128,128,128,128,128,128,128],t.t)
B.i0=s([255,128,128,128,128,128,128,128,128,128,128],t.t)
B.l4=s([B.bB,B.jo,B.i0],t.S)
B.fr=s([B.bw,B.iY,B.jy,B.iq,B.eO,B.fz,B.iX,B.l4],t.o)
B.kv=s([198,35,237,223,193,187,162,160,145,155,62],t.t)
B.f5=s([131,45,198,221,172,176,220,157,252,221,1],t.t)
B.ku=s([68,47,146,208,149,167,221,162,255,223,128],t.t)
B.hK=s([B.kv,B.f5,B.ku],t.S)
B.jB=s([1,149,241,255,221,224,255,255,128,128,128],t.t)
B.jR=s([184,141,234,253,222,220,255,199,128,128,128],t.t)
B.hX=s([81,99,181,242,176,190,249,202,255,255,128],t.t)
B.kg=s([B.jB,B.jR,B.hX],t.S)
B.k4=s([1,129,232,253,214,197,242,196,255,255,128],t.t)
B.kJ=s([99,121,210,250,201,198,255,202,128,128,128],t.t)
B.iZ=s([23,91,163,242,170,187,247,210,255,255,128],t.t)
B.i4=s([B.k4,B.kJ,B.iZ],t.S)
B.fR=s([1,200,246,255,234,255,128,128,128,128,128],t.t)
B.k1=s([109,178,241,255,231,245,255,255,128,128,128],t.t)
B.e5=s([44,130,201,253,205,192,255,255,128,128,128],t.t)
B.kk=s([B.fR,B.k1,B.e5],t.S)
B.ey=s([1,132,239,251,219,209,255,165,128,128,128],t.t)
B.dO=s([94,136,225,251,218,190,255,255,128,128,128],t.t)
B.k6=s([22,100,174,245,186,161,255,199,128,128,128],t.t)
B.ix=s([B.ey,B.dO,B.k6],t.S)
B.jQ=s([1,182,249,255,232,235,128,128,128,128,128],t.t)
B.iR=s([124,143,241,255,227,234,128,128,128,128,128],t.t)
B.hb=s([35,77,181,251,193,211,255,205,128,128,128],t.t)
B.hm=s([B.jQ,B.iR,B.hb],t.S)
B.l5=s([1,157,247,255,236,231,255,255,128,128,128],t.t)
B.fq=s([121,141,235,255,225,227,255,255,128,128,128],t.t)
B.k2=s([45,99,188,251,195,217,255,224,128,128,128],t.t)
B.eN=s([B.l5,B.fq,B.k2],t.S)
B.dP=s([1,1,251,255,213,255,128,128,128,128,128],t.t)
B.eb=s([203,1,248,255,255,128,128,128,128,128,128],t.t)
B.jS=s([137,1,177,255,224,255,128,128,128,128,128],t.t)
B.eG=s([B.dP,B.eb,B.jS],t.S)
B.jJ=s([B.hK,B.kg,B.i4,B.kk,B.ix,B.hm,B.eN,B.eG],t.o)
B.fE=s([253,9,248,251,207,208,255,192,128,128,128],t.t)
B.jp=s([175,13,224,243,193,185,249,198,255,255,128],t.t)
B.l2=s([73,17,171,221,161,179,236,167,255,234,128],t.t)
B.je=s([B.fE,B.jp,B.l2],t.S)
B.jG=s([1,95,247,253,212,183,255,255,128,128,128],t.t)
B.ic=s([239,90,244,250,211,209,255,255,128,128,128],t.t)
B.ks=s([155,77,195,248,188,195,255,255,128,128,128],t.t)
B.jP=s([B.jG,B.ic,B.ks],t.S)
B.hC=s([1,24,239,251,218,219,255,205,128,128,128],t.t)
B.jr=s([201,51,219,255,196,186,128,128,128,128,128],t.t)
B.ib=s([69,46,190,239,201,218,255,228,128,128,128],t.t)
B.jD=s([B.hC,B.jr,B.ib],t.S)
B.hi=s([1,191,251,255,255,128,128,128,128,128,128],t.t)
B.iF=s([223,165,249,255,213,255,128,128,128,128,128],t.t)
B.j4=s([141,124,248,255,255,128,128,128,128,128,128],t.t)
B.k3=s([B.hi,B.iF,B.j4],t.S)
B.hP=s([1,16,248,255,255,128,128,128,128,128,128],t.t)
B.fo=s([190,36,230,255,236,255,128,128,128,128,128],t.t)
B.f7=s([149,1,255,128,128,128,128,128,128,128,128],t.t)
B.ez=s([B.hP,B.fo,B.f7],t.S)
B.j0=s([1,226,255,128,128,128,128,128,128,128,128],t.t)
B.jh=s([247,192,255,128,128,128,128,128,128,128,128],t.t)
B.kr=s([240,128,255,128,128,128,128,128,128,128,128],t.t)
B.ed=s([B.j0,B.jh,B.kr],t.S)
B.kj=s([1,134,252,255,255,128,128,128,128,128,128],t.t)
B.iQ=s([213,62,250,255,255,128,128,128,128,128,128],t.t)
B.kR=s([55,93,255,128,128,128,128,128,128,128,128],t.t)
B.j_=s([B.kj,B.iQ,B.kR],t.S)
B.eY=s([B.je,B.jP,B.jD,B.k3,B.ez,B.ed,B.j_,B.bw],t.o)
B.iS=s([202,24,213,235,186,191,220,160,240,175,255],t.t)
B.f3=s([126,38,182,232,169,184,228,174,255,187,128],t.t)
B.eC=s([61,46,138,219,151,178,240,170,255,216,128],t.t)
B.jN=s([B.iS,B.f3,B.eC],t.S)
B.ij=s([1,112,230,250,199,191,247,159,255,255,128],t.t)
B.eM=s([166,109,228,252,211,215,255,174,128,128,128],t.t)
B.iB=s([39,77,162,232,172,180,245,178,255,255,128],t.t)
B.jL=s([B.ij,B.eM,B.iB],t.S)
B.il=s([1,52,220,246,198,199,249,220,255,255,128],t.t)
B.fx=s([124,74,191,243,183,193,250,221,255,255,128],t.t)
B.ha=s([24,71,130,219,154,170,243,182,255,255,128],t.t)
B.jK=s([B.il,B.fx,B.ha],t.S)
B.h8=s([1,182,225,249,219,240,255,224,128,128,128],t.t)
B.kP=s([149,150,226,252,216,205,255,171,128,128,128],t.t)
B.la=s([28,108,170,242,183,194,254,223,255,255,128],t.t)
B.kF=s([B.h8,B.kP,B.la],t.S)
B.lb=s([1,81,230,252,204,203,255,192,128,128,128],t.t)
B.jZ=s([123,102,209,247,188,196,255,233,128,128,128],t.t)
B.kp=s([20,95,153,243,164,173,255,203,128,128,128],t.t)
B.k_=s([B.lb,B.jZ,B.kp],t.S)
B.hU=s([1,222,248,255,216,213,128,128,128,128,128],t.t)
B.iP=s([168,175,246,252,235,205,255,255,128,128,128],t.t)
B.hd=s([47,116,215,255,211,212,255,255,128,128,128],t.t)
B.fj=s([B.hU,B.iP,B.hd],t.S)
B.hT=s([1,121,236,253,212,214,255,255,128,128,128],t.t)
B.im=s([141,84,213,252,201,202,255,219,128,128,128],t.t)
B.jc=s([42,80,160,240,162,185,255,205,128,128,128],t.t)
B.ho=s([B.hT,B.im,B.jc],t.S)
B.kY=s([244,1,255,128,128,128,128,128,128,128,128],t.t)
B.dM=s([238,1,255,128,128,128,128,128,128,128,128],t.t)
B.jj=s([B.bB,B.kY,B.dM],t.S)
B.e3=s([B.jN,B.jL,B.jK,B.kF,B.k_,B.fj,B.ho,B.jj],t.o)
B.eA=s([B.fr,B.jJ,B.eY,B.e3],t.hc)
B.bt=s([511,1023,2047,4095],t.t)
B.bu=s([63,207,243,252],t.t)
B.eV=s([17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],t.t)
B.ak=s([0,1,2,3,4,5,6,7,8,9,10,11],t.t)
B.f8=s([8,16],t.t)
B.fa=s([8,8,4,2],t.t)
B.dY=s([173,148,140],t.t)
B.dZ=s([176,155,140,135],t.t)
B.dW=s([180,157,141,134,130],t.t)
B.ea=s([254,254,243,230,196,177,153,140,133,130,129],t.t)
B.bv=s([B.dY,B.dZ,B.dW,B.ea],t.S)
B.fe=s([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],t.t)
B.bx=s([1,1.387039845,1.306562965,1.175875602,1,0.785694958,0.5411961,0.275899379],t.n)
B.by=s([0,1,3,7,15,31,63,127,255,511,1023,2047,4095],t.t)
B.fu=s([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],t.t)
B.bz=s([1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],t.t)
B.al=s([96,73,55,39,23,13,5,1,255,255,255,255,255,255,255,255,101,78,58,42,26,16,8,2,0,3,9,17,27,43,59,79,102,86,62,46,32,20,10,6,4,7,11,21,33,47,63,87,105,90,70,52,37,28,18,14,12,15,19,29,38,53,71,91,110,99,82,66,48,35,30,24,22,25,31,36,49,67,83,100,115,108,94,76,64,50,44,40,34,41,45,51,65,77,95,109,118,113,103,92,80,68,60,56,54,57,61,69,81,93,104,114,119,116,111,106,97,88,84,74,72,75,85,89,98,107,112,117],t.t)
B.r=s([0,1,1,2,4,8,1,1,2,4,8,4,8,4],t.t)
B.bA=s([2954,2956,2958,2962,2970,2986,3018,3082,3212,3468,3980,5004],t.t)
B.bC=s([280,256,256,256,40],t.t)
B.a6=s([0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],t.t)
B.am=s([62,62,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,3225,588,588,588,588,588,588,588,588,1680,1680,20499,22547,24595,26643,1776,1776,1808,1808,-24557,-22509,-20461,-18413,1904,1904,1936,1936,-16365,-14317,782,782,782,782,814,814,814,814,-12269,-10221,10257,10257,12305,12305,14353,14353,16403,18451,1712,1712,1744,1744,28691,30739,-32749,-30701,-28653,-26605,2061,2061,2061,2061,2061,2061,2061,2061,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,424,750,750,750,750,1616,1616,1648,1648,1424,1424,1456,1456,1488,1488,1520,1520,1840,1840,1872,1872,1968,1968,8209,8209,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,1552,1552,1584,1584,2000,2000,2032,2032,976,976,1008,1008,1040,1040,1072,1072,1296,1296,1328,1328,718,718,718,718,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,456,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,326,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,358,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,490,4113,4113,6161,6161,848,848,880,880,912,912,944,944,622,622,622,622,654,654,654,654,1104,1104,1136,1136,1168,1168,1200,1200,1232,1232,1264,1264,686,686,686,686,1360,1360,1392,1392,12,12,12,12,12,12,12,12,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390,390],t.t)
B.aM=s([4,5,6,7,8,9,10,10,11,12,13,14,15,16,17,17,18,19,20,20,21,21,22,22,23,23,24,25,25,26,27,28,29,30,31,32,33,34,35,36,37,37,38,39,40,41,42,43,44,45,46,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,76,77,78,79,80,81,82,83,84,85,86,87,88,89,91,93,95,96,98,100,101,102,104,106,108,110,112,114,116,118,122,124,126,128,130,132,134,136,138,140,143,145,148,151,154,157],t.t)
B.bD=s([24,7,23,25,40,6,39,41,22,26,38,42,56,5,55,57,21,27,54,58,37,43,72,4,71,73,20,28,53,59,70,74,36,44,88,69,75,52,60,3,87,89,19,29,86,90,35,45,68,76,85,91,51,61,104,2,103,105,18,30,102,106,34,46,84,92,67,77,101,107,50,62,120,1,119,121,83,93,17,31,100,108,66,78,118,122,33,47,117,123,49,63,99,109,82,94,0,116,124,65,79,16,32,98,110,48,115,125,81,95,64,114,126,97,111,80,113,127,96,112],t.t)
B.aN=s([4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,119,122,125,128,131,134,137,140,143,146,149,152,155,158,161,164,167,170,173,177,181,185,189,193,197,201,205,209,213,217,221,225,229,234,239,245,249,254,259,264,269,274,279,284],t.t)
B.bE=s([0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],t.t)
B.h_=s([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],t.t)
B.dl=new A.cF(0,"uint")
B.bF=s([B.dl,B.b8,B.b9],A.T("q<cF>"))
B.aO=s([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],t.t)
B.Y=s([0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15],t.t)
B.bH=s([254,253,251,247,239,223,191,127],t.t)
B.hv=s([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],t.t)
B.aP=s([A.wS(),A.wK(),A.wZ(),A.wX(),A.wU(),A.wT(),A.wV()],t.B)
B.hw=s([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],t.t)
B.aW=new A.ad(0,"whiteIsZero")
B.lN=new A.ad(1,"blackIsZero")
B.lU=new A.ad(2,"rgb")
B.aY=new A.ad(3,"palette")
B.lV=new A.ad(4,"transparencyMask")
B.cB=new A.ad(5,"cmyk")
B.lW=new A.ad(6,"yCbCr")
B.lX=new A.ad(7,"reserved7")
B.lY=new A.ad(8,"cieLab")
B.lZ=new A.ad(9,"iccLab")
B.lO=new A.ad(10,"ituLab")
B.lP=new A.ad(11,"logL")
B.lQ=new A.ad(12,"logLuv")
B.lR=new A.ad(13,"colorFilterArray")
B.lS=new A.ad(14,"linearRaw")
B.lT=new A.ad(15,"depth")
B.aX=new A.ad(16,"unknown")
B.bJ=s([B.aW,B.lN,B.lU,B.aY,B.lV,B.cB,B.lW,B.lX,B.lY,B.lZ,B.lO,B.lP,B.lQ,B.lR,B.lS,B.lT,B.aX],A.T("q<ad>"))
B.bL=s([0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],t.t)
B.x=s([0,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,30,30,30,30,30,30,30,30,31,31,31,31,31,31,31,31,31],t.t)
B.cl=new A.fb(0,"source")
B.cm=new A.fb(1,"over")
B.bM=s([B.cl,B.cm],A.T("q<fb>"))
B.lF=new A.d8(0,"invalid")
B.aU=new A.d8(1,"uint")
B.i=new A.d8(2,"int")
B.a3=new A.d8(3,"float")
B.bN=s([B.lF,B.aU,B.i,B.a3],A.T("q<d8>"))
B.an=s([17,18,0,1,2,3,4,5,16,6,7,8,9,10,11,12,13,14,15],t.t)
B.ao=s([-0.0,1,-1,2,-2,3,4,6,-3,5,-4,-5,-6,7,-7,8,-8,-9],t.t)
B.bO=s([B.f,B.bd,B.l,B.k,B.p,B.v,B.bi,B.J,B.bj,B.bk,B.be,B.bf,B.bg,B.bh],A.T("q<am>"))
B.bP=s([0,1,4,8,5,2,3,6,9,12,13,10,7,11,14,15],t.t)
B.dm=new A.bi(1,"rle")
B.dn=new A.bi(2,"zips")
B.dp=new A.bi(3,"zip")
B.dq=new A.bi(4,"piz")
B.dr=new A.bi(5,"pxr24")
B.ds=new A.bi(6,"b44")
B.dt=new A.bi(7,"b44a")
B.bQ=s([B.ba,B.dm,B.dn,B.dp,B.dq,B.dr,B.ds,B.dt],A.T("q<bi>"))
B.j8=s([231,120,48,89,115,113,120,152,112],t.t)
B.e4=s([152,179,64,126,170,118,46,70,95],t.t)
B.ia=s([175,69,143,80,85,82,72,155,103],t.t)
B.eq=s([56,58,10,171,218,189,17,13,152],t.t)
B.iA=s([114,26,17,163,44,195,21,10,173],t.t)
B.iO=s([121,24,80,195,26,62,44,64,85],t.t)
B.iw=s([144,71,10,38,171,213,144,34,26],t.t)
B.k8=s([170,46,55,19,136,160,33,206,71],t.t)
B.fS=s([63,20,8,114,114,208,12,9,226],t.t)
B.hB=s([81,40,11,96,182,84,29,16,36],t.t)
B.dQ=s([B.j8,B.e4,B.ia,B.eq,B.iA,B.iO,B.iw,B.k8,B.fS,B.hB],t.S)
B.fn=s([134,183,89,137,98,101,106,165,148],t.t)
B.jU=s([72,187,100,130,157,111,32,75,80],t.t)
B.iV=s([66,102,167,99,74,62,40,234,128],t.t)
B.ec=s([41,53,9,178,241,141,26,8,107],t.t)
B.hu=s([74,43,26,146,73,166,49,23,157],t.t)
B.h2=s([65,38,105,160,51,52,31,115,128],t.t)
B.h5=s([104,79,12,27,217,255,87,17,7],t.t)
B.i8=s([87,68,71,44,114,51,15,186,23],t.t)
B.jM=s([47,41,14,110,182,183,21,17,194],t.t)
B.jn=s([66,45,25,102,197,189,23,18,22],t.t)
B.kq=s([B.fn,B.jU,B.iV,B.ec,B.hu,B.h2,B.h5,B.i8,B.jM,B.jn],t.S)
B.j7=s([88,88,147,150,42,46,45,196,205],t.t)
B.iC=s([43,97,183,117,85,38,35,179,61],t.t)
B.hc=s([39,53,200,87,26,21,43,232,171],t.t)
B.i_=s([56,34,51,104,114,102,29,93,77],t.t)
B.ir=s([39,28,85,171,58,165,90,98,64],t.t)
B.fX=s([34,22,116,206,23,34,43,166,73],t.t)
B.dR=s([107,54,32,26,51,1,81,43,31],t.t)
B.kb=s([68,25,106,22,64,171,36,225,114],t.t)
B.fm=s([34,19,21,102,132,188,16,76,124],t.t)
B.kA=s([62,18,78,95,85,57,50,48,51],t.t)
B.fB=s([B.j7,B.iC,B.hc,B.i_,B.ir,B.fX,B.dR,B.kb,B.fm,B.kA],t.S)
B.io=s([193,101,35,159,215,111,89,46,111],t.t)
B.eX=s([60,148,31,172,219,228,21,18,111],t.t)
B.ew=s([112,113,77,85,179,255,38,120,114],t.t)
B.kw=s([40,42,1,196,245,209,10,25,109],t.t)
B.hR=s([88,43,29,140,166,213,37,43,154],t.t)
B.fZ=s([61,63,30,155,67,45,68,1,209],t.t)
B.hj=s([100,80,8,43,154,1,51,26,71],t.t)
B.ef=s([142,78,78,16,255,128,34,197,171],t.t)
B.ii=s([41,40,5,102,211,183,4,1,221],t.t)
B.fJ=s([51,50,17,168,209,192,23,25,82],t.t)
B.fA=s([B.io,B.eX,B.ew,B.kw,B.hR,B.fZ,B.hj,B.ef,B.ii,B.fJ],t.S)
B.h9=s([138,31,36,171,27,166,38,44,229],t.t)
B.fy=s([67,87,58,169,82,115,26,59,179],t.t)
B.jx=s([63,59,90,180,59,166,93,73,154],t.t)
B.km=s([40,40,21,116,143,209,34,39,175],t.t)
B.ek=s([47,15,16,183,34,223,49,45,183],t.t)
B.f2=s([46,17,33,183,6,98,15,32,183],t.t)
B.ld=s([57,46,22,24,128,1,54,17,37],t.t)
B.hl=s([65,32,73,115,28,128,23,128,205],t.t)
B.iU=s([40,3,9,115,51,192,18,6,223],t.t)
B.hr=s([87,37,9,115,59,77,64,21,47],t.t)
B.ih=s([B.h9,B.fy,B.jx,B.km,B.ek,B.f2,B.ld,B.hl,B.iU,B.hr],t.S)
B.kX=s([104,55,44,218,9,54,53,130,226],t.t)
B.eL=s([64,90,70,205,40,41,23,26,57],t.t)
B.jw=s([54,57,112,184,5,41,38,166,213],t.t)
B.fY=s([30,34,26,133,152,116,10,32,134],t.t)
B.jf=s([39,19,53,221,26,114,32,73,255],t.t)
B.fH=s([31,9,65,234,2,15,1,118,73],t.t)
B.ig=s([75,32,12,51,192,255,160,43,51],t.t)
B.h0=s([88,31,35,67,102,85,55,186,85],t.t)
B.hG=s([56,21,23,111,59,205,45,37,192],t.t)
B.hH=s([55,38,70,124,73,102,1,34,98],t.t)
B.l0=s([B.kX,B.eL,B.jw,B.fY,B.jf,B.fH,B.ig,B.h0,B.hG,B.hH],t.S)
B.hF=s([125,98,42,88,104,85,117,175,82],t.t)
B.h4=s([95,84,53,89,128,100,113,101,45],t.t)
B.iI=s([75,79,123,47,51,128,81,171,1],t.t)
B.eI=s([57,17,5,71,102,57,53,41,49],t.t)
B.jq=s([38,33,13,121,57,73,26,1,85],t.t)
B.kO=s([41,10,67,138,77,110,90,47,114],t.t)
B.id=s([115,21,2,10,102,255,166,23,6],t.t)
B.fp=s([101,29,16,10,85,128,101,196,26],t.t)
B.hh=s([57,18,10,102,102,213,34,20,43],t.t)
B.hQ=s([117,20,15,36,163,128,68,1,26],t.t)
B.i7=s([B.hF,B.h4,B.iI,B.eI,B.jq,B.kO,B.id,B.fp,B.hh,B.hQ],t.S)
B.hp=s([102,61,71,37,34,53,31,243,192],t.t)
B.kK=s([69,60,71,38,73,119,28,222,37],t.t)
B.hs=s([68,45,128,34,1,47,11,245,171],t.t)
B.dV=s([62,17,19,70,146,85,55,62,70],t.t)
B.l8=s([37,43,37,154,100,163,85,160,1],t.t)
B.kG=s([63,9,92,136,28,64,32,201,85],t.t)
B.jX=s([75,15,9,9,64,255,184,119,16],t.t)
B.fv=s([86,6,28,5,64,255,25,248,1],t.t)
B.jk=s([56,8,17,132,137,255,55,116,128],t.t)
B.eD=s([58,15,20,82,135,57,26,121,40],t.t)
B.iu=s([B.hp,B.kK,B.hs,B.dV,B.l8,B.kG,B.jX,B.fv,B.jk,B.eD],t.S)
B.iM=s([164,50,31,137,154,133,25,35,218],t.t)
B.ft=s([51,103,44,131,131,123,31,6,158],t.t)
B.kD=s([86,40,64,135,148,224,45,183,128],t.t)
B.i9=s([22,26,17,131,240,154,14,1,209],t.t)
B.f_=s([45,16,21,91,64,222,7,1,197],t.t)
B.kn=s([56,21,39,155,60,138,23,102,213],t.t)
B.l_=s([83,12,13,54,192,255,68,47,28],t.t)
B.iW=s([85,26,85,85,128,128,32,146,171],t.t)
B.i1=s([18,11,7,63,144,171,4,4,246],t.t)
B.fC=s([35,27,10,146,174,171,12,26,128],t.t)
B.hV=s([B.iM,B.ft,B.kD,B.i9,B.f_,B.kn,B.l_,B.iW,B.i1,B.fC],t.S)
B.jI=s([190,80,35,99,180,80,126,54,45],t.t)
B.k7=s([85,126,47,87,176,51,41,20,32],t.t)
B.js=s([101,75,128,139,118,146,116,128,85],t.t)
B.jT=s([56,41,15,176,236,85,37,9,62],t.t)
B.eE=s([71,30,17,119,118,255,17,18,138],t.t)
B.it=s([101,38,60,138,55,70,43,26,142],t.t)
B.hY=s([146,36,19,30,171,255,97,27,20],t.t)
B.j6=s([138,45,61,62,219,1,81,188,64],t.t)
B.kx=s([32,41,20,117,151,142,20,21,163],t.t)
B.k9=s([112,19,12,61,195,128,48,4,24],t.t)
B.jC=s([B.jI,B.k7,B.js,B.jT,B.eE,B.it,B.hY,B.j6,B.kx,B.k9],t.S)
B.bR=s([B.dQ,B.kq,B.fB,B.fA,B.ih,B.l0,B.i7,B.iu,B.hV,B.jC],t.o)
B.ay=new A.aC(0,"none")
B.N=new A.aC(1,"palette")
B.cz=new A.aC(2,"rgb")
B.lz=new A.aC(3,"gray")
B.lA=new A.aC(4,"reserved4")
B.lB=new A.aC(5,"reserved5")
B.lC=new A.aC(6,"reserved6")
B.lD=new A.aC(7,"reserved7")
B.lE=new A.aC(8,"reserved8")
B.O=new A.aC(9,"paletteRle")
B.cy=new A.aC(10,"rgbRle")
B.ly=new A.aC(11,"grayRle")
B.bS=s([B.ay,B.N,B.cz,B.lz,B.lA,B.lB,B.lC,B.lD,B.lE,B.O,B.cy,B.ly],A.T("q<aC>"))
B.bV=s([0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250],t.t)
B.iG=s([0,1,1,1,0],t.t)
B.bW=s([A.wC(),A.wJ(),A.wL(),A.wE(),A.wH(),A.wN(),A.wG(),A.wM(),A.wD(),A.wF()],t.B)
B.aL=s([8,0,8,0],t.t)
B.eJ=s([5,3,5,3],t.t)
B.ei=s([3,5,3,5],t.t)
B.bl=s([0,8,0,8],t.t)
B.br=s([4,4,4,4],t.t)
B.eu=s([4,4,0,0],t.t)
B.bX=s([B.aL,B.eJ,B.ei,B.bl,B.aL,B.br,B.eu,B.bl],t.S)
B.bY=s([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535],t.t)
B.ap=s([80,88,23,71,30,30,62,62,4,4,4,4,4,4,4,4,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,51,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41],t.t)
B.j3=s([16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],t.t)
B.Z=s([0,1,4,5,16,17,20,21,64,65,68,69,80,81,84,85,256,257,260,261,272,273,276,277,320,321,324,325,336,337,340,341,1024,1025,1028,1029,1040,1041,1044,1045,1088,1089,1092,1093,1104,1105,1108,1109,1280,1281,1284,1285,1296,1297,1300,1301,1344,1345,1348,1349,1360,1361,1364,1365,4096,4097,4100,4101,4112,4113,4116,4117,4160,4161,4164,4165,4176,4177,4180,4181,4352,4353,4356,4357,4368,4369,4372,4373,4416,4417,4420,4421,4432,4433,4436,4437,5120,5121,5124,5125,5136,5137,5140,5141,5184,5185,5188,5189,5200,5201,5204,5205,5376,5377,5380,5381,5392,5393,5396,5397,5440,5441,5444,5445,5456,5457,5460,5461,16384,16385,16388,16389,16400,16401,16404,16405,16448,16449,16452,16453,16464,16465,16468,16469,16640,16641,16644,16645,16656,16657,16660,16661,16704,16705,16708,16709,16720,16721,16724,16725,17408,17409,17412,17413,17424,17425,17428,17429,17472,17473,17476,17477,17488,17489,17492,17493,17664,17665,17668,17669,17680,17681,17684,17685,17728,17729,17732,17733,17744,17745,17748,17749,20480,20481,20484,20485,20496,20497,20500,20501,20544,20545,20548,20549,20560,20561,20564,20565,20736,20737,20740,20741,20752,20753,20756,20757,20800,20801,20804,20805,20816,20817,20820,20821,21504,21505,21508,21509,21520,21521,21524,21525,21568,21569,21572,21573,21584,21585,21588,21589,21760,21761,21764,21765,21776,21777,21780,21781,21824,21825,21828,21829,21840,21841,21844,21845],t.t)
B.bZ=s([127,127,191,127,159,191,223,127,143,159,175,191,207,223,239,127,135,143,151,159,167,175,183,191,199,207,215,223,231,239,247,127,131,135,139,143,147,151,155,159,163,167,171,175,179,183,187,191,195,199,203,207,211,215,219,223,227,231,235,239,243,247,251,127,129,131,133,135,137,139,141,143,145,147,149,151,153,155,157,159,161,163,165,167,169,171,173,175,177,179,181,183,185,187,189,191,193,195,197,199,201,203,205,207,209,211,213,215,217,219,221,223,225,227,229,231,233,235,237,239,241,243,245,247,249,251,253,127],t.t)
B.aq=s([7,6,6,5,5,5,5,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],t.t)
B.L=s([28679,28679,31752,-32759,-31735,-30711,-29687,-28663,29703,29703,30727,30727,-27639,-26615,-25591,-24567],t.t)
B.ar=s([6430,6400,6400,6400,3225,3225,3225,3225,944,944,944,944,976,976,976,976,1456,1456,1456,1456,1488,1488,1488,1488,718,718,718,718,718,718,718,718,750,750,750,750,750,750,750,750,1520,1520,1520,1520,1552,1552,1552,1552,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,428,654,654,654,654,654,654,654,654,1072,1072,1072,1072,1104,1104,1104,1104,1136,1136,1136,1136,1168,1168,1168,1168,1200,1200,1200,1200,1232,1232,1232,1232,622,622,622,622,622,622,622,622,1008,1008,1008,1008,1040,1040,1040,1040,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,44,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,396,1712,1712,1712,1712,1744,1744,1744,1744,846,846,846,846,846,846,846,846,1264,1264,1264,1264,1296,1296,1296,1296,1328,1328,1328,1328,1360,1360,1360,1360,1392,1392,1392,1392,1424,1424,1424,1424,686,686,686,686,686,686,686,686,910,910,910,910,910,910,910,910,1968,1968,1968,1968,2000,2000,2000,2000,2032,2032,2032,2032,16,16,16,16,10257,10257,10257,10257,12305,12305,12305,12305,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,330,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,362,878,878,878,878,878,878,878,878,1904,1904,1904,1904,1936,1936,1936,1936,-18413,-18413,-16365,-16365,-14317,-14317,-10221,-10221,590,590,590,590,590,590,590,590,782,782,782,782,782,782,782,782,1584,1584,1584,1584,1616,1616,1616,1616,1648,1648,1648,1648,1680,1680,1680,1680,814,814,814,814,814,814,814,814,1776,1776,1776,1776,1808,1808,1808,1808,1840,1840,1840,1840,1872,1872,1872,1872,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,6157,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,-12275,14353,14353,14353,14353,16401,16401,16401,16401,22547,22547,24595,24595,20497,20497,20497,20497,18449,18449,18449,18449,26643,26643,28691,28691,30739,30739,-32749,-32749,-30701,-30701,-28653,-28653,-26605,-26605,-24557,-24557,-22509,-22509,-20461,-20461,8207,8207,8207,8207,8207,8207,8207,8207,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,72,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,104,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,4107,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,266,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,298,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,524,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,136,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,168,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,460,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,492,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,2059,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232,232],t.t)
B.jt=s([5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],t.t)
B.M=s([0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,30,30,30,30,30,30,30,30,31],t.t)
B.at=s([0,1,2,3,6,4,5,6,6,6,6,6,6,6,6,7,0],t.t)
B.ll=new A.cc(0,"none")
B.lm=new A.cc(1,"sub")
B.ln=new A.cc(2,"up")
B.lo=new A.cc(3,"average")
B.lp=new A.cc(4,"paeth")
B.c0=s([B.ll,B.lm,B.ln,B.lo,B.lp],A.T("q<cc>"))
B.D=s([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],t.t)
B.E=s([0,1,3,7,15,31,63,127,255],t.t)
B.c1=s([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],t.t)
B.au=s([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7],t.t)
B.y=s([255,255,255,255,255,255,255,255,255,255,255],t.t)
B.a0=s([B.y,B.y,B.y],t.S)
B.hZ=s([176,246,255,255,255,255,255,255,255,255,255],t.t)
B.kT=s([223,241,252,255,255,255,255,255,255,255,255],t.t)
B.fh=s([249,253,253,255,255,255,255,255,255,255,255],t.t)
B.ie=s([B.hZ,B.kT,B.fh],t.S)
B.hD=s([255,244,252,255,255,255,255,255,255,255,255],t.t)
B.hn=s([234,254,254,255,255,255,255,255,255,255,255],t.t)
B.c5=s([253,255,255,255,255,255,255,255,255,255,255],t.t)
B.fs=s([B.hD,B.hn,B.c5],t.S)
B.kC=s([255,246,254,255,255,255,255,255,255,255,255],t.t)
B.jg=s([239,253,254,255,255,255,255,255,255,255,255],t.t)
B.c2=s([254,255,254,255,255,255,255,255,255,255,255],t.t)
B.jV=s([B.kC,B.jg,B.c2],t.S)
B.bI=s([255,248,254,255,255,255,255,255,255,255,255],t.t)
B.fN=s([251,255,254,255,255,255,255,255,255,255,255],t.t)
B.iN=s([B.bI,B.fN,B.y],t.S)
B.aK=s([255,253,254,255,255,255,255,255,255,255,255],t.t)
B.iK=s([251,254,254,255,255,255,255,255,255,255,255],t.t)
B.fV=s([B.aK,B.iK,B.c2],t.S)
B.eo=s([255,254,253,255,254,255,255,255,255,255,255],t.t)
B.hz=s([250,255,254,255,254,255,255,255,255,255,255],t.t)
B.as=s([254,255,255,255,255,255,255,255,255,255,255],t.t)
B.hS=s([B.eo,B.hz,B.as],t.S)
B.hg=s([B.a0,B.ie,B.fs,B.jV,B.iN,B.fV,B.hS,B.a0],t.o)
B.e2=s([217,255,255,255,255,255,255,255,255,255,255],t.t)
B.hW=s([225,252,241,253,255,255,254,255,255,255,255],t.t)
B.jv=s([234,250,241,250,253,255,253,254,255,255,255],t.t)
B.ka=s([B.e2,B.hW,B.jv],t.S)
B.aR=s([255,254,255,255,255,255,255,255,255,255,255],t.t)
B.fk=s([223,254,254,255,255,255,255,255,255,255,255],t.t)
B.f0=s([238,253,254,254,255,255,255,255,255,255,255],t.t)
B.jd=s([B.aR,B.fk,B.f0],t.S)
B.hq=s([249,254,255,255,255,255,255,255,255,255,255],t.t)
B.kz=s([B.bI,B.hq,B.y],t.S)
B.kd=s([255,253,255,255,255,255,255,255,255,255,255],t.t)
B.iJ=s([247,254,255,255,255,255,255,255,255,255,255],t.t)
B.iy=s([B.kd,B.iJ,B.y],t.S)
B.eW=s([252,255,255,255,255,255,255,255,255,255,255],t.t)
B.ee=s([B.aK,B.eW,B.y],t.S)
B.c7=s([255,254,254,255,255,255,255,255,255,255,255],t.t)
B.eZ=s([B.c7,B.c5,B.y],t.S)
B.jb=s([255,254,253,255,255,255,255,255,255,255,255],t.t)
B.bK=s([250,255,255,255,255,255,255,255,255,255,255],t.t)
B.eU=s([B.jb,B.bK,B.as],t.S)
B.er=s([B.ka,B.jd,B.kz,B.iy,B.ee,B.eZ,B.eU,B.a0],t.o)
B.jE=s([186,251,250,255,255,255,255,255,255,255,255],t.t)
B.fK=s([234,251,244,254,255,255,255,255,255,255,255],t.t)
B.jW=s([251,251,243,253,254,255,254,255,255,255,255],t.t)
B.fT=s([B.jE,B.fK,B.jW],t.S)
B.fP=s([236,253,254,255,255,255,255,255,255,255,255],t.t)
B.j9=s([251,253,253,254,254,255,255,255,255,255,255],t.t)
B.hI=s([B.aK,B.fP,B.j9],t.S)
B.jH=s([254,254,254,255,255,255,255,255,255,255,255],t.t)
B.fL=s([B.c7,B.jH,B.y],t.S)
B.k0=s([254,254,255,255,255,255,255,255,255,255,255],t.t)
B.fO=s([B.aR,B.k0,B.as],t.S)
B.c8=s([B.y,B.as,B.y],t.S)
B.ep=s([B.fT,B.hI,B.fL,B.fO,B.c8,B.a0,B.a0,B.a0],t.o)
B.hx=s([248,255,255,255,255,255,255,255,255,255,255],t.t)
B.h3=s([250,254,252,254,255,255,255,255,255,255,255],t.t)
B.fI=s([248,254,249,253,255,255,255,255,255,255,255],t.t)
B.hL=s([B.hx,B.h3,B.fI],t.S)
B.em=s([255,253,253,255,255,255,255,255,255,255,255],t.t)
B.ki=s([246,253,253,255,255,255,255,255,255,255,255],t.t)
B.fU=s([252,254,251,254,254,255,255,255,255,255,255],t.t)
B.kh=s([B.em,B.ki,B.fU],t.S)
B.l6=s([255,254,252,255,255,255,255,255,255,255,255],t.t)
B.fG=s([248,254,253,255,255,255,255,255,255,255,255],t.t)
B.eT=s([253,255,254,254,255,255,255,255,255,255,255],t.t)
B.iT=s([B.l6,B.fG,B.eT],t.S)
B.kZ=s([255,251,254,255,255,255,255,255,255,255,255],t.t)
B.ip=s([245,251,254,255,255,255,255,255,255,255,255],t.t)
B.is=s([253,253,254,255,255,255,255,255,255,255,255],t.t)
B.fd=s([B.kZ,B.ip,B.is],t.S)
B.ff=s([255,251,253,255,255,255,255,255,255,255,255],t.t)
B.hE=s([252,253,254,255,255,255,255,255,255,255,255],t.t)
B.jO=s([B.ff,B.hE,B.aR],t.S)
B.eP=s([255,252,255,255,255,255,255,255,255,255,255],t.t)
B.kW=s([249,255,254,255,255,255,255,255,255,255,255],t.t)
B.h6=s([255,255,254,255,255,255,255,255,255,255,255],t.t)
B.dU=s([B.eP,B.kW,B.h6],t.S)
B.l9=s([255,255,253,255,255,255,255,255,255,255,255],t.t)
B.fM=s([B.l9,B.bK,B.y],t.S)
B.eS=s([B.hL,B.kh,B.iT,B.fd,B.jO,B.dU,B.fM,B.c8],t.o)
B.k5=s([B.hg,B.er,B.ep,B.eS],t.hc)
B.cI=new A.al(1,"rle8")
B.cN=new A.al(2,"rle4")
B.cO=new A.al(4,"jpeg")
B.cP=new A.al(5,"png")
B.cQ=new A.al(7,"reserved7")
B.cR=new A.al(8,"reserved8")
B.cS=new A.al(9,"reserved9")
B.cJ=new A.al(10,"reserved10")
B.cK=new A.al(11,"cmyk")
B.cL=new A.al(12,"cmykRle8")
B.cM=new A.al(13,"cmykRle4")
B.av=s([B.aD,B.cI,B.cN,B.ad,B.cO,B.cP,B.aE,B.cQ,B.cR,B.cS,B.cJ,B.cK,B.cL,B.cM],A.T("q<al>"))
B.a_=s([0,128,192,224,240,248,252,254,255],t.t)
B.c3=s([137,80,78,71,13,10,26,10],t.t)
B.a7=s([0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535,131071,262143,524287,1048575,2097151,4194303,8388607,16777215,33554431,67108863,134217727,268435455,536870911,1073741823,2147483647,4294967295],t.t)
B.c4=s([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],t.t)
B.kl=s([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],t.t)
B.cC=new A.da(0,"predictor")
B.md=new A.da(1,"crossColor")
B.me=new A.da(2,"subtractGreen")
B.cD=new A.da(3,"colorIndexing")
B.c6=s([B.cC,B.md,B.me,B.cD],A.T("q<da>"))
B.z=s([0,17,34,51,68,85,102,119,136,153,170,187,204,221,238,255],t.t)
B.c9=s([73,67,67,95,80,82,79,70,73,76,69,0],t.t)
B.ca=s([A.wO(),A.wI(),A.wY(),A.wW(),A.wQ(),A.wP(),A.wR()],t.B)
B.cb=s([0,4,8,12,128,132,136,140,256,260,264,268,384,388,392,396],t.t)
B.cc=s([null,A.xd(),A.xe(),A.xc()],A.T("q<~(h,h,h,h,h,b9)?>"))
B.cF=new A.fy(0,"shrinkImage")
B.cG=new A.fy(1,"calcImageMetadata")
B.cd=s([B.cF,B.cG],A.T("q<fy>"))
B.aw=s([0,36,72,109,145,182,218,255],t.t)
B.t=s([0,8,16,24,32,41,49,57,65,74,82,90,98,106,115,123,131,139,148,156,164,172,180,189,197,205,213,222,230,238,246,255],t.t)
B.kV=s([8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8],t.t)
B.ls=new A.bn(0,"bitmap")
B.cs=new A.bn(1,"grayscale")
B.lt=new A.bn(2,"indexed")
B.ct=new A.bn(3,"rgb")
B.cu=new A.bn(4,"cmyk")
B.lu=new A.bn(5,"multiChannel")
B.lv=new A.bn(6,"duoTone")
B.cv=new A.bn(7,"lab")
B.ce=s([B.ls,B.cs,B.lt,B.ct,B.cu,B.lu,B.lv,B.cv],A.T("q<bn>"))
B.cf=s([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0],t.t)
B.cg=s([0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],t.t)
B.e8=s([2,6,2,6],t.t)
B.eQ=s([6,2,6,2],t.t)
B.e7=s([2,2,6,6],t.t)
B.e_=s([1,3,3,9],t.t)
B.es=s([4,0,12,0],t.t)
B.eg=s([3,1,9,3],t.t)
B.f9=s([8,8,0,0],t.t)
B.et=s([4,12,0,0],t.t)
B.dX=s([16,0,0,0],t.t)
B.dT=s([12,4,0,0],t.t)
B.eR=s([6,6,2,2],t.t)
B.ej=s([3,9,1,3],t.t)
B.dS=s([12,0,4,0],t.t)
B.fg=s([9,3,3,1],t.t)
B.h=s([B.br,B.e8,B.aL,B.eQ,B.e7,B.e_,B.es,B.eg,B.f9,B.et,B.dX,B.dT,B.eR,B.ej,B.dS,B.fg],t.S)
B.a1=s([0,-128,64,-64,32,-96,96,-32,16,-112,80,-48,48,-80,112,-16,8,-120,72,-56,40,-88,104,-24,24,-104,88,-40,56,-72,120,-8,4,-124,68,-60,36,-92,100,-28,20,-108,84,-44,52,-76,116,-12,12,-116,76,-52,44,-84,108,-20,28,-100,92,-36,60,-68,124,-4,2,-126,66,-62,34,-94,98,-30,18,-110,82,-46,50,-78,114,-14,10,-118,74,-54,42,-86,106,-22,26,-102,90,-38,58,-70,122,-6,6,-122,70,-58,38,-90,102,-26,22,-106,86,-42,54,-74,118,-10,14,-114,78,-50,46,-82,110,-18,30,-98,94,-34,62,-66,126,-2,1,-127,65,-63,33,-95,97,-31,17,-111,81,-47,49,-79,113,-15,9,-119,73,-55,41,-87,105,-23,25,-103,89,-39,57,-71,121,-7,5,-123,69,-59,37,-91,101,-27,21,-107,85,-43,53,-75,117,-11,13,-115,77,-51,45,-83,109,-19,29,-99,93,-35,61,-67,125,-3,3,-125,67,-61,35,-93,99,-29,19,-109,83,-45,51,-77,115,-13,11,-117,75,-53,43,-85,107,-21,27,-101,91,-37,59,-69,123,-5,7,-121,71,-57,39,-89,103,-25,23,-105,87,-41,55,-73,119,-9,15,-113,79,-49,47,-81,111,-17,31,-97,95,-33,63,-65,127,-1],t.t)
B.lj={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
B.le=new A.dp(B.lj,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],t.e)
B.li={"0":0,"1":1,"2":2,"3":3,"4":4,"5":5,"6":6,"7":7,"8":8,"9":9,A:10,B:11,C:12,D:13,E:14,F:15,G:16,H:17,I:18,J:19,K:20,L:21,M:22,N:23,O:24,P:25,Q:26,R:27,S:28,T:29,U:30,V:31,W:32,X:33,Y:34,Z:35,a:36,b:37,c:38,d:39,e:40,f:41,g:42,h:43,i:44,j:45,k:46,l:47,m:48,n:49,o:50,p:51,q:52,r:53,s:54,t:55,u:56,v:57,w:58,x:59,y:60,z:61,"#":62,$:63,"%":64,"*":65,"+":66,",":67,"-":68,".":69,":":70,";":71,"=":72,"?":73,"@":74,"[":75,"]":76,"^":77,_:78,"{":79,"|":80,"}":81,"~":82}
B.lf=new A.dp(B.li,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82],t.e)
B.lg=new A.aS(["ez","application/andrew-inset","aw","application/applixware","atom","application/atom+xml","atomcat","application/atomcat+xml","atomsvc","application/atomsvc+xml","ccxml","application/ccxml+xml","cdmia","application/cdmi-capability","cdmic","application/cdmi-container","cdmid","application/cdmi-domain","cdmio","application/cdmi-object","cdmiq","application/cdmi-queue","cu","application/cu-seeme","davmount","application/davmount+xml","dcm","application/dicom","dbk","application/docbook+xml","dssc","application/dssc+der","xdssc","application/dssc+xml","ecma","application/ecmascript","emma","application/emma+xml","epub","application/epub+zip","exi","application/exi","pfr","application/font-tdpfr","gml","application/gml+xml","gpx","application/gpx+xml","gxf","application/gxf","stk","application/hyperstudio","ink","application/inkml+xml","inkml","application/inkml+xml","ipfix","application/ipfix","jar","application/java-archive","ser","application/java-serialized-object","class","application/java-vm","json","application/json","jsonml","application/jsonml+json","lostxml","application/lost+xml","hqx","application/mac-binhex40","cpt","application/mac-compactpro","mads","application/mads+xml","webmanifest","application/manifest+json","mrc","application/marc","mrcx","application/marcxml+xml","nb","application/mathematica","ma","application/mathematica","mb","application/mathematica","mathml","application/mathml+xml","mbox","application/mbox","mscml","application/mediaservercontrol+xml","metalink","application/metalink+xml","meta4","application/metalink4+xml","mets","application/mets+xml","mods","application/mods+xml","mp21","application/mp21","m21","application/mp21","mp4s","application/mp4","doc","application/msword","dot","application/msword","mxf","application/mxf","bin","application/octet-stream","bpk","application/octet-stream","deploy","application/octet-stream","dist","application/octet-stream","distz","application/octet-stream","dms","application/octet-stream","dump","application/octet-stream","elc","application/octet-stream","lrf","application/octet-stream","mar","application/octet-stream","pkg","application/octet-stream","so","application/octet-stream","oda","application/oda","opf","application/oebps-package+xml","ogx","application/ogg","omdoc","application/omdoc+xml","onetoc","application/onenote","onepkg","application/onenote","onetmp","application/onenote","onetoc2","application/onenote","oxps","application/oxps","xer","application/patch-ops-error+xml","pdf","application/pdf","pgp","application/pgp-encrypted","asc","application/pgp-signature","sig","application/pgp-signature","prf","application/pics-rules","p10","application/pkcs10","p7m","application/pkcs7-mime","p7c","application/pkcs7-mime","p7s","application/pkcs7-signature","p8","application/pkcs8","ac","application/pkix-attr-cert","cer","application/pkix-cert","crl","application/pkix-crl","pkipath","application/pkix-pkipath","pki","application/pkixcmp","pls","application/pls+xml","ps","application/postscript","ai","application/postscript","eps","application/postscript","cww","application/prs.cww","pskcxml","application/pskc+xml","rdf","application/rdf+xml","rif","application/reginfo+xml","rnc","application/relax-ng-compact-syntax","rl","application/resource-lists+xml","rld","application/resource-lists-diff+xml","rs","application/rls-services+xml","gbr","application/rpki-ghostbusters","mft","application/rpki-manifest","roa","application/rpki-roa","rsd","application/rsd+xml","rss","application/rss+xml","rtf","application/rtf","sbml","application/sbml+xml","scq","application/scvp-cv-request","scs","application/scvp-cv-response","spq","application/scvp-vp-request","spp","application/scvp-vp-response","sdp","application/sdp","setpay","application/set-payment-initiation","setreg","application/set-registration-initiation","shf","application/shf+xml","smil","application/smil+xml","smi","application/smil+xml","rq","application/sparql-query","srx","application/sparql-results+xml","gram","application/srgs","grxml","application/srgs+xml","sru","application/sru+xml","ssdl","application/ssdl+xml","ssml","application/ssml+xml","tei","application/tei+xml","teicorpus","application/tei+xml","tfi","application/thraud+xml","tsd","application/timestamped-data","toml","application/toml","plb","application/vnd.3gpp.pic-bw-large","psb","application/vnd.3gpp.pic-bw-small","pvb","application/vnd.3gpp.pic-bw-var","tcap","application/vnd.3gpp2.tcap","pwn","application/vnd.3m.post-it-notes","aso","application/vnd.accpac.simply.aso","imp","application/vnd.accpac.simply.imp","acu","application/vnd.acucobol","atc","application/vnd.acucorp","acutc","application/vnd.acucorp","air","application/vnd.adobe.air-application-installer-package+zip","fcdt","application/vnd.adobe.formscentral.fcdt","fxp","application/vnd.adobe.fxp","fxpl","application/vnd.adobe.fxp","xdp","application/vnd.adobe.xdp+xml","xfdf","application/vnd.adobe.xfdf","ahead","application/vnd.ahead.space","azf","application/vnd.airzip.filesecure.azf","azs","application/vnd.airzip.filesecure.azs","azw","application/vnd.amazon.ebook","acc","application/vnd.americandynamics.acc","ami","application/vnd.amiga.ami","apk","application/vnd.android.package-archive","cii","application/vnd.anser-web-certificate-issue-initiation","fti","application/vnd.anser-web-funds-transfer-initiation","atx","application/vnd.antix.game-component","mpkg","application/vnd.apple.installer+xml","m3u8","application/vnd.apple.mpegurl","swi","application/vnd.aristanetworks.swi","iota","application/vnd.astraea-software.iota","aep","application/vnd.audiograph","mpm","application/vnd.blueice.multipass","bmi","application/vnd.bmi","rep","application/vnd.businessobjects","cdxml","application/vnd.chemdraw+xml","mmd","application/vnd.chipnuts.karaoke-mmd","cdy","application/vnd.cinderella","cla","application/vnd.claymore","rp9","application/vnd.cloanto.rp9","c4g","application/vnd.clonk.c4group","c4d","application/vnd.clonk.c4group","c4f","application/vnd.clonk.c4group","c4p","application/vnd.clonk.c4group","c4u","application/vnd.clonk.c4group","c11amc","application/vnd.cluetrust.cartomobile-config","c11amz","application/vnd.cluetrust.cartomobile-config-pkg","csp","application/vnd.commonspace","cdbcmsg","application/vnd.contact.cmsg","cmc","application/vnd.cosmocaller","clkx","application/vnd.crick.clicker","clkk","application/vnd.crick.clicker.keyboard","clkp","application/vnd.crick.clicker.palette","clkt","application/vnd.crick.clicker.template","clkw","application/vnd.crick.clicker.wordbank","wbs","application/vnd.criticaltools.wbs+xml","pml","application/vnd.ctc-posml","ppd","application/vnd.cups-ppd","car","application/vnd.curl.car","pcurl","application/vnd.curl.pcurl","rdz","application/vnd.data-vision.rdz","uvf","application/vnd.dece.data","uvd","application/vnd.dece.data","uvvd","application/vnd.dece.data","uvvf","application/vnd.dece.data","uvt","application/vnd.dece.ttml+xml","uvvt","application/vnd.dece.ttml+xml","uvx","application/vnd.dece.unspecified","uvvx","application/vnd.dece.unspecified","uvz","application/vnd.dece.zip","uvvz","application/vnd.dece.zip","fe_launch","application/vnd.denovo.fcselayout-link","dna","application/vnd.dna","mlp","application/vnd.dolby.mlp","dpg","application/vnd.dpgraph","dfac","application/vnd.dreamfactory","kpxx","application/vnd.ds-keypoint","ait","application/vnd.dvb.ait","svc","application/vnd.dvb.service","geo","application/vnd.dynageo","mag","application/vnd.ecowin.chart","nml","application/vnd.enliven","esf","application/vnd.epson.esf","msf","application/vnd.epson.msf","qam","application/vnd.epson.quickanime","slt","application/vnd.epson.salt","ssf","application/vnd.epson.ssf","es3","application/vnd.eszigno3+xml","et3","application/vnd.eszigno3+xml","ez2","application/vnd.ezpix-album","ez3","application/vnd.ezpix-package","fdf","application/vnd.fdf","mseed","application/vnd.fdsn.mseed","seed","application/vnd.fdsn.seed","dataless","application/vnd.fdsn.seed","gph","application/vnd.flographit","ftc","application/vnd.fluxtime.clip","fm","application/vnd.framemaker","book","application/vnd.framemaker","frame","application/vnd.framemaker","maker","application/vnd.framemaker","fnc","application/vnd.frogans.fnc","ltf","application/vnd.frogans.ltf","fsc","application/vnd.fsc.weblaunch","oas","application/vnd.fujitsu.oasys","oa2","application/vnd.fujitsu.oasys2","oa3","application/vnd.fujitsu.oasys3","fg5","application/vnd.fujitsu.oasysgp","bh2","application/vnd.fujitsu.oasysprs","ddd","application/vnd.fujixerox.ddd","xdw","application/vnd.fujixerox.docuworks","xbd","application/vnd.fujixerox.docuworks.binder","fzs","application/vnd.fuzzysheet","txd","application/vnd.genomatix.tuxedo","ggb","application/vnd.geogebra.file","ggs","application/vnd.geogebra.slides","ggt","application/vnd.geogebra.tool","gex","application/vnd.geometry-explorer","gre","application/vnd.geometry-explorer","gxt","application/vnd.geonext","g2w","application/vnd.geoplan","g3w","application/vnd.geospace","gmx","application/vnd.gmx","kml","application/vnd.google-earth.kml+xml","kmz","application/vnd.google-earth.kmz","gqf","application/vnd.grafeq","gqs","application/vnd.grafeq","gac","application/vnd.groove-account","ghf","application/vnd.groove-help","gim","application/vnd.groove-identity-message","grv","application/vnd.groove-injector","gtm","application/vnd.groove-tool-message","tpl","application/vnd.groove-tool-template","vcg","application/vnd.groove-vcard","hal","application/vnd.hal+xml","zmm","application/vnd.handheld-entertainment+xml","hbci","application/vnd.hbci","les","application/vnd.hhe.lesson-player","hpgl","application/vnd.hp-hpgl","hpid","application/vnd.hp-hpid","hps","application/vnd.hp-hps","jlt","application/vnd.hp-jlyt","pcl","application/vnd.hp-pcl","pclxl","application/vnd.hp-pclxl","sfd-hdstx","application/vnd.hydrostatix.sof-data","mpy","application/vnd.ibm.minipay","afp","application/vnd.ibm.modcap","list3820","application/vnd.ibm.modcap","listafp","application/vnd.ibm.modcap","irm","application/vnd.ibm.rights-management","sc","application/vnd.ibm.secure-container","icc","application/vnd.iccprofile","icm","application/vnd.iccprofile","igl","application/vnd.igloader","ivp","application/vnd.immervision-ivp","ivu","application/vnd.immervision-ivu","igm","application/vnd.insors.igm","xpw","application/vnd.intercon.formnet","xpx","application/vnd.intercon.formnet","i2g","application/vnd.intergeo","qbo","application/vnd.intu.qbo","qfx","application/vnd.intu.qfx","rcprofile","application/vnd.ipunplugged.rcprofile","irp","application/vnd.irepository.package+xml","xpr","application/vnd.is-xpr","fcs","application/vnd.isac.fcs","jam","application/vnd.jam","rms","application/vnd.jcp.javame.midlet-rms","jisp","application/vnd.jisp","joda","application/vnd.joost.joda-archive","ktz","application/vnd.kahootz","ktr","application/vnd.kahootz","karbon","application/vnd.kde.karbon","chrt","application/vnd.kde.kchart","kfo","application/vnd.kde.kformula","flw","application/vnd.kde.kivio","kon","application/vnd.kde.kontour","kpr","application/vnd.kde.kpresenter","kpt","application/vnd.kde.kpresenter","ksp","application/vnd.kde.kspread","kwd","application/vnd.kde.kword","kwt","application/vnd.kde.kword","htke","application/vnd.kenameaapp","kia","application/vnd.kidspiration","kne","application/vnd.kinar","knp","application/vnd.kinar","skp","application/vnd.koan","skd","application/vnd.koan","skm","application/vnd.koan","skt","application/vnd.koan","sse","application/vnd.kodak-descriptor","lasxml","application/vnd.las.las+xml","lbd","application/vnd.llamagraphics.life-balance.desktop","lbe","application/vnd.llamagraphics.life-balance.exchange+xml","123","application/vnd.lotus-1-2-3","apr","application/vnd.lotus-approach","pre","application/vnd.lotus-freelance","nsf","application/vnd.lotus-notes","org","application/vnd.lotus-organizer","scm","application/vnd.lotus-screencam","lwp","application/vnd.lotus-wordpro","portpkg","application/vnd.macports.portpkg","mcd","application/vnd.mcd","mc1","application/vnd.medcalcdata","cdkey","application/vnd.mediastation.cdkey","mwf","application/vnd.mfer","mfm","application/vnd.mfmp","flo","application/vnd.micrografx.flo","igx","application/vnd.micrografx.igx","mif","application/vnd.mif","daf","application/vnd.mobius.daf","dis","application/vnd.mobius.dis","mbk","application/vnd.mobius.mbk","mqy","application/vnd.mobius.mqy","msl","application/vnd.mobius.msl","plc","application/vnd.mobius.plc","txf","application/vnd.mobius.txf","mpn","application/vnd.mophun.application","mpc","application/vnd.mophun.certificate","xul","application/vnd.mozilla.xul+xml","cil","application/vnd.ms-artgalry","cab","application/vnd.ms-cab-compressed","xls","application/vnd.ms-excel","xla","application/vnd.ms-excel","xlc","application/vnd.ms-excel","xlm","application/vnd.ms-excel","xlt","application/vnd.ms-excel","xlw","application/vnd.ms-excel","xlam","application/vnd.ms-excel.addin.macroenabled.12","xlsb","application/vnd.ms-excel.sheet.binary.macroenabled.12","xlsm","application/vnd.ms-excel.sheet.macroenabled.12","xltm","application/vnd.ms-excel.template.macroenabled.12","eot","application/vnd.ms-fontobject","chm","application/vnd.ms-htmlhelp","ims","application/vnd.ms-ims","lrm","application/vnd.ms-lrm","thmx","application/vnd.ms-officetheme","cat","application/vnd.ms-pki.seccat","stl","application/vnd.ms-pki.stl","ppt","application/vnd.ms-powerpoint","pot","application/vnd.ms-powerpoint","pps","application/vnd.ms-powerpoint","ppam","application/vnd.ms-powerpoint.addin.macroenabled.12","pptm","application/vnd.ms-powerpoint.presentation.macroenabled.12","sldm","application/vnd.ms-powerpoint.slide.macroenabled.12","ppsm","application/vnd.ms-powerpoint.slideshow.macroenabled.12","potm","application/vnd.ms-powerpoint.template.macroenabled.12","mpp","application/vnd.ms-project","mpt","application/vnd.ms-project","docm","application/vnd.ms-word.document.macroenabled.12","dotm","application/vnd.ms-word.template.macroenabled.12","wps","application/vnd.ms-works","wcm","application/vnd.ms-works","wdb","application/vnd.ms-works","wks","application/vnd.ms-works","wpl","application/vnd.ms-wpl","xps","application/vnd.ms-xpsdocument","mseq","application/vnd.mseq","mus","application/vnd.musician","msty","application/vnd.muvee.style","taglet","application/vnd.mynfc","nlu","application/vnd.neurolanguage.nlu","ntf","application/vnd.nitf","nitf","application/vnd.nitf","nnd","application/vnd.noblenet-directory","nns","application/vnd.noblenet-sealer","nnw","application/vnd.noblenet-web","ngdat","application/vnd.nokia.n-gage.data","n-gage","application/vnd.nokia.n-gage.symbian.install","rpst","application/vnd.nokia.radio-preset","rpss","application/vnd.nokia.radio-presets","edm","application/vnd.novadigm.edm","edx","application/vnd.novadigm.edx","ext","application/vnd.novadigm.ext","odc","application/vnd.oasis.opendocument.chart","otc","application/vnd.oasis.opendocument.chart-template","odb","application/vnd.oasis.opendocument.database","odf","application/vnd.oasis.opendocument.formula","odft","application/vnd.oasis.opendocument.formula-template","odg","application/vnd.oasis.opendocument.graphics","otg","application/vnd.oasis.opendocument.graphics-template","odi","application/vnd.oasis.opendocument.image","oti","application/vnd.oasis.opendocument.image-template","odp","application/vnd.oasis.opendocument.presentation","otp","application/vnd.oasis.opendocument.presentation-template","ods","application/vnd.oasis.opendocument.spreadsheet","ots","application/vnd.oasis.opendocument.spreadsheet-template","odt","application/vnd.oasis.opendocument.text","odm","application/vnd.oasis.opendocument.text-master","ott","application/vnd.oasis.opendocument.text-template","oth","application/vnd.oasis.opendocument.text-web","xo","application/vnd.olpc-sugar","dd2","application/vnd.oma.dd2+xml","oxt","application/vnd.openofficeorg.extension","pptx","application/vnd.openxmlformats-officedocument.presentationml.presentation","sldx","application/vnd.openxmlformats-officedocument.presentationml.slide","ppsx","application/vnd.openxmlformats-officedocument.presentationml.slideshow","potx","application/vnd.openxmlformats-officedocument.presentationml.template","xlsx","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet","xltx","application/vnd.openxmlformats-officedocument.spreadsheetml.template","docx","application/vnd.openxmlformats-officedocument.wordprocessingml.document","dotx","application/vnd.openxmlformats-officedocument.wordprocessingml.template","mgp","application/vnd.osgeo.mapguide.package","dp","application/vnd.osgi.dp","esa","application/vnd.osgi.subsystem","pdb","application/vnd.palm","oprc","application/vnd.palm","pqa","application/vnd.palm","paw","application/vnd.pawaafile","str","application/vnd.pg.format","ei6","application/vnd.pg.osasli","efif","application/vnd.picsel","wg","application/vnd.pmi.widget","plf","application/vnd.pocketlearn","pbd","application/vnd.powerbuilder6","box","application/vnd.previewsystems.box","mgz","application/vnd.proteus.magazine","qps","application/vnd.publishare-delta-tree","ptid","application/vnd.pvi.ptid1","qxd","application/vnd.quark.quarkxpress","qwd","application/vnd.quark.quarkxpress","qwt","application/vnd.quark.quarkxpress","qxb","application/vnd.quark.quarkxpress","qxl","application/vnd.quark.quarkxpress","qxt","application/vnd.quark.quarkxpress","bed","application/vnd.realvnc.bed","mxl","application/vnd.recordare.musicxml","musicxml","application/vnd.recordare.musicxml+xml","cryptonote","application/vnd.rig.cryptonote","cod","application/vnd.rim.cod","rm","application/vnd.rn-realmedia","rmvb","application/vnd.rn-realmedia-vbr","link66","application/vnd.route66.link66+xml","st","application/vnd.sailingtracker.track","see","application/vnd.seemail","sema","application/vnd.sema","semd","application/vnd.semd","semf","application/vnd.semf","ifm","application/vnd.shana.informed.formdata","itp","application/vnd.shana.informed.formtemplate","iif","application/vnd.shana.informed.interchange","ipk","application/vnd.shana.informed.package","twd","application/vnd.simtech-mindmapper","twds","application/vnd.simtech-mindmapper","mmf","application/vnd.smaf","teacher","application/vnd.smart.teacher","sdkm","application/vnd.solent.sdkm+xml","sdkd","application/vnd.solent.sdkm+xml","dxp","application/vnd.spotfire.dxp","sfs","application/vnd.spotfire.sfs","sdc","application/vnd.stardivision.calc","sda","application/vnd.stardivision.draw","sdd","application/vnd.stardivision.impress","smf","application/vnd.stardivision.math","sdw","application/vnd.stardivision.writer","vor","application/vnd.stardivision.writer","sgl","application/vnd.stardivision.writer-global","smzip","application/vnd.stepmania.package","sm","application/vnd.stepmania.stepchart","sxc","application/vnd.sun.xml.calc","stc","application/vnd.sun.xml.calc.template","sxd","application/vnd.sun.xml.draw","std","application/vnd.sun.xml.draw.template","sxi","application/vnd.sun.xml.impress","sti","application/vnd.sun.xml.impress.template","sxm","application/vnd.sun.xml.math","sxw","application/vnd.sun.xml.writer","sxg","application/vnd.sun.xml.writer.global","stw","application/vnd.sun.xml.writer.template","sus","application/vnd.sus-calendar","susp","application/vnd.sus-calendar","svd","application/vnd.svd","sis","application/vnd.symbian.install","sisx","application/vnd.symbian.install","xsm","application/vnd.syncml+xml","bdm","application/vnd.syncml.dm+wbxml","xdm","application/vnd.syncml.dm+xml","tao","application/vnd.tao.intent-module-archive","pcap","application/vnd.tcpdump.pcap","cap","application/vnd.tcpdump.pcap","dmp","application/vnd.tcpdump.pcap","tmo","application/vnd.tmobile-livetv","tpt","application/vnd.trid.tpt","mxs","application/vnd.triscape.mxs","tra","application/vnd.trueapp","ufd","application/vnd.ufdl","ufdl","application/vnd.ufdl","utz","application/vnd.uiq.theme","umj","application/vnd.umajin","unityweb","application/vnd.unity","uoml","application/vnd.uoml+xml","vcx","application/vnd.vcx","vsd","application/vnd.visio","vss","application/vnd.visio","vst","application/vnd.visio","vsw","application/vnd.visio","vis","application/vnd.visionary","vsf","application/vnd.vsf","wbxml","application/vnd.wap.wbxml","wmlc","application/vnd.wap.wmlc","wmlsc","application/vnd.wap.wmlscriptc","wtb","application/vnd.webturbo","nbp","application/vnd.wolfram.player","wpd","application/vnd.wordperfect","wqd","application/vnd.wqd","stf","application/vnd.wt.stf","xar","application/vnd.xara","xfdl","application/vnd.xfdl","hvd","application/vnd.yamaha.hv-dic","hvs","application/vnd.yamaha.hv-script","hvp","application/vnd.yamaha.hv-voice","osf","application/vnd.yamaha.openscoreformat","osfpvg","application/vnd.yamaha.openscoreformat.osfpvg+xml","saf","application/vnd.yamaha.smaf-audio","spf","application/vnd.yamaha.smaf-phrase","cmp","application/vnd.yellowriver-custom-menu","zir","application/vnd.zul","zirz","application/vnd.zul","zaz","application/vnd.zzazz.deck+xml","vxml","application/voicexml+xml","wasm","application/wasm","wgt","application/widget","hlp","application/winhlp","wsdl","application/wsdl+xml","wspolicy","application/wspolicy+xml","7z","application/x-7z-compressed","abw","application/x-abiword","ace","application/x-ace-compressed","dmg","application/x-apple-diskimage","aab","application/x-authorware-bin","u32","application/x-authorware-bin","vox","application/x-authorware-bin","x32","application/x-authorware-bin","aam","application/x-authorware-map","aas","application/x-authorware-seg","bcpio","application/x-bcpio","torrent","application/x-bittorrent","blb","application/x-blorb","blorb","application/x-blorb","bz","application/x-bzip","bz2","application/x-bzip2","boz","application/x-bzip2","cbr","application/x-cbr","cb7","application/x-cbr","cba","application/x-cbr","cbt","application/x-cbr","cbz","application/x-cbr","vcd","application/x-cdlink","cfs","application/x-cfs-compressed","chat","application/x-chat","pgn","application/x-chess-pgn","nsc","application/x-conference","cpio","application/x-cpio","csh","application/x-csh","deb","application/x-debian-package","udeb","application/x-debian-package","dgc","application/x-dgc-compressed","dir","application/x-director","cct","application/x-director","cst","application/x-director","cxt","application/x-director","dcr","application/x-director","dxr","application/x-director","fgd","application/x-director","swa","application/x-director","w3d","application/x-director","wad","application/x-doom","ncx","application/x-dtbncx+xml","dtb","application/x-dtbook+xml","res","application/x-dtbresource+xml","dvi","application/x-dvi","evy","application/x-envoy","eva","application/x-eva","bdf","application/x-font-bdf","gsf","application/x-font-ghostscript","psf","application/x-font-linux-psf","pcf","application/x-font-pcf","snf","application/x-font-snf","pfa","application/x-font-type1","afm","application/x-font-type1","pfb","application/x-font-type1","pfm","application/x-font-type1","arc","application/x-freearc","spl","application/x-futuresplash","gca","application/x-gca-compressed","ulx","application/x-glulx","gnumeric","application/x-gnumeric","gramps","application/x-gramps-xml","gtar","application/x-gtar","hdf","application/x-hdf","install","application/x-install-instructions","iso","application/x-iso9660-image","jnlp","application/x-java-jnlp-file","latex","application/x-latex","lzh","application/x-lzh-compressed","lha","application/x-lzh-compressed","mie","application/x-mie","prc","application/x-mobipocket-ebook","mobi","application/x-mobipocket-ebook","application","application/x-ms-application","lnk","application/x-ms-shortcut","wmd","application/x-ms-wmd","wmz","application/x-ms-wmz","xbap","application/x-ms-xbap","mdb","application/x-msaccess","obd","application/x-msbinder","crd","application/x-mscardfile","clp","application/x-msclip","exe","application/x-msdownload","bat","application/x-msdownload","com","application/x-msdownload","dll","application/x-msdownload","msi","application/x-msdownload","mvb","application/x-msmediaview","m13","application/x-msmediaview","m14","application/x-msmediaview","wmf","application/x-msmetafile","emf","application/x-msmetafile","emz","application/x-msmetafile","mny","application/x-msmoney","pub","application/x-mspublisher","scd","application/x-msschedule","trm","application/x-msterminal","wri","application/x-mswrite","nc","application/x-netcdf","cdf","application/x-netcdf","nzb","application/x-nzb","p12","application/x-pkcs12","pfx","application/x-pkcs12","p7b","application/x-pkcs7-certificates","spc","application/x-pkcs7-certificates","p7r","application/x-pkcs7-certreqresp","rar","application/x-rar-compressed","ris","application/x-research-info-systems","sh","application/x-sh","shar","application/x-shar","swf","application/x-shockwave-flash","xap","application/x-silverlight-app","sql","application/x-sql","sit","application/x-stuffit","sitx","application/x-stuffitx","srt","application/x-subrip","sv4cpio","application/x-sv4cpio","sv4crc","application/x-sv4crc","t3","application/x-t3vm-image","gam","application/x-tads","tar","application/x-tar","tcl","application/x-tcl","tex","application/x-tex","tfm","application/x-tex-tfm","texinfo","application/x-texinfo","texi","application/x-texinfo","obj","application/x-tgif","ustar","application/x-ustar","src","application/x-wais-source","der","application/x-x509-ca-cert","crt","application/x-x509-ca-cert","fig","application/x-xfig","xlf","application/x-xliff+xml","xpi","application/x-xpinstall","xz","application/x-xz","z1","application/x-zmachine","z2","application/x-zmachine","z3","application/x-zmachine","z4","application/x-zmachine","z5","application/x-zmachine","z6","application/x-zmachine","z7","application/x-zmachine","z8","application/x-zmachine","xaml","application/xaml+xml","xdf","application/xcap-diff+xml","xenc","application/xenc+xml","xhtml","application/xhtml+xml","xht","application/xhtml+xml","xml","application/xml","xsl","application/xml","dtd","application/xml-dtd","xop","application/xop+xml","xpl","application/xproc+xml","xslt","application/xslt+xml","xspf","application/xspf+xml","mxml","application/xv+xml","xhvml","application/xv+xml","xvm","application/xv+xml","xvml","application/xv+xml","yang","application/yang","yin","application/yin+xml","zip","application/zip","aac","audio/aac","adp","audio/adpcm","au","audio/basic","snd","audio/basic","mid","audio/midi","kar","audio/midi","midi","audio/midi","rmi","audio/midi","m4a","audio/mp4","mp4a","audio/mp4","mp3","audio/mpeg","m2a","audio/mpeg","m3a","audio/mpeg","mp2","audio/mpeg","mp2a","audio/mpeg","mpga","audio/mpeg","ogg","audio/ogg","oga","audio/ogg","opus","audio/ogg","spx","audio/ogg","s3m","audio/s3m","sil","audio/silk","uva","audio/vnd.dece.audio","uvva","audio/vnd.dece.audio","eol","audio/vnd.digital-winds","dra","audio/vnd.dra","dts","audio/vnd.dts","dtshd","audio/vnd.dts.hd","lvp","audio/vnd.lucent.voice","pya","audio/vnd.ms-playready.media.pya","ecelp4800","audio/vnd.nuera.ecelp4800","ecelp7470","audio/vnd.nuera.ecelp7470","ecelp9600","audio/vnd.nuera.ecelp9600","rip","audio/vnd.rip","weba","audio/webm","aif","audio/x-aiff","aifc","audio/x-aiff","aiff","audio/x-aiff","caf","audio/x-caf","flac","audio/x-flac","mka","audio/x-matroska","m3u","audio/x-mpegurl","wax","audio/x-ms-wax","wma","audio/x-ms-wma","ram","audio/x-pn-realaudio","ra","audio/x-pn-realaudio","rmp","audio/x-pn-realaudio-plugin","wav","audio/x-wav","xm","audio/xm","cdx","chemical/x-cdx","cif","chemical/x-cif","cmdf","chemical/x-cmdf","cml","chemical/x-cml","csml","chemical/x-csml","xyz","chemical/x-xyz","ttc","font/collection","otf","font/otf","ttf","font/ttf","woff","font/woff","woff2","font/woff2","avif","image/avif","bmp","image/bmp","cgm","image/cgm","g3","image/g3fax","gif","image/gif","heic","image/heic","heif","image/heif","ief","image/ief","jpg","image/jpeg","jpe","image/jpeg","jpeg","image/jpeg","jxl","image/jxl","ktx","image/ktx","png","image/png","btif","image/prs.btif","sgi","image/sgi","svg","image/svg+xml","svgz","image/svg+xml","tiff","image/tiff","tif","image/tiff","psd","image/vnd.adobe.photoshop","uvi","image/vnd.dece.graphic","uvg","image/vnd.dece.graphic","uvvg","image/vnd.dece.graphic","uvvi","image/vnd.dece.graphic","djvu","image/vnd.djvu","djv","image/vnd.djvu","sub","image/vnd.dvb.subtitle","dwg","image/vnd.dwg","dxf","image/vnd.dxf","fbs","image/vnd.fastbidsheet","fpx","image/vnd.fpx","fst","image/vnd.fst","mmr","image/vnd.fujixerox.edmics-mmr","rlc","image/vnd.fujixerox.edmics-rlc","mdi","image/vnd.ms-modi","wdp","image/vnd.ms-photo","npx","image/vnd.net-fpx","wbmp","image/vnd.wap.wbmp","xif","image/vnd.xiff","webp","image/webp","3ds","image/x-3ds","ras","image/x-cmu-raster","cmx","image/x-cmx","fh","image/x-freehand","fh4","image/x-freehand","fh5","image/x-freehand","fh7","image/x-freehand","fhc","image/x-freehand","ico","image/x-icon","sid","image/x-mrsid-image","pcx","image/x-pcx","pic","image/x-pict","pct","image/x-pict","pnm","image/x-portable-anymap","pbm","image/x-portable-bitmap","pgm","image/x-portable-graymap","ppm","image/x-portable-pixmap","rgb","image/x-rgb","tga","image/x-tga","xbm","image/x-xbitmap","xpm","image/x-xpixmap","xwd","image/x-xwindowdump","eml","message/rfc822","mime","message/rfc822","gltf","model/gltf+json","glb","model/gltf-binary","igs","model/iges","iges","model/iges","msh","model/mesh","mesh","model/mesh","silo","model/mesh","dae","model/vnd.collada+xml","dwf","model/vnd.dwf","gdl","model/vnd.gdl","gtw","model/vnd.gtw","vtu","model/vnd.vtu","vrml","model/vrml","wrl","model/vrml","x3db","model/x3d+binary","x3dbz","model/x3d+binary","x3dv","model/x3d+vrml","x3dvz","model/x3d+vrml","x3d","model/x3d+xml","x3dz","model/x3d+xml","appcache","text/cache-manifest","ics","text/calendar","ifb","text/calendar","css","text/css","csv","text/csv","html","text/html","htm","text/html","js","text/javascript","mjs","text/javascript","md","text/markdown","markdown","text/markdown","n3","text/n3","txt","text/plain","conf","text/plain","def","text/plain","in","text/plain","list","text/plain","log","text/plain","text","text/plain","dsc","text/prs.lines.tag","rtx","text/richtext","sgml","text/sgml","sgm","text/sgml","tsv","text/tab-separated-values","t","text/troff","man","text/troff","me","text/troff","ms","text/troff","roff","text/troff","tr","text/troff","ttl","text/turtle","uri","text/uri-list","uris","text/uri-list","urls","text/uri-list","vcard","text/vcard","curl","text/vnd.curl","dcurl","text/vnd.curl.dcurl","mcurl","text/vnd.curl.mcurl","scurl","text/vnd.curl.scurl","fly","text/vnd.fly","flx","text/vnd.fmi.flexstor","gv","text/vnd.graphviz","3dml","text/vnd.in3d.3dml","spot","text/vnd.in3d.spot","jad","text/vnd.sun.j2me.app-descriptor","wml","text/vnd.wap.wml","wmls","text/vnd.wap.wmlscript","asm","text/x-asm","s","text/x-asm","c","text/x-c","cc","text/x-c","cpp","text/x-c","cxx","text/x-c","dic","text/x-c","h","text/x-c","hh","text/x-c","dart","text/x-dart","f","text/x-fortran","f77","text/x-fortran","f90","text/x-fortran","for","text/x-fortran","java","text/x-java-source","nfo","text/x-nfo","opml","text/x-opml","pas","text/x-pascal","p","text/x-pascal","etx","text/x-setext","sfv","text/x-sfv","uu","text/x-uuencode","vcs","text/x-vcalendar","vcf","text/x-vcard","3gp","video/3gpp","3g2","video/3gpp2","h261","video/h261","h263","video/h263","h264","video/h264","jpgv","video/jpeg","jpm","video/jpm","jpgm","video/jpm","mj2","video/mj2","mjp2","video/mj2","ts","video/mp2t","m2t","video/mp2t","m2ts","video/mp2t","mts","video/mp2t","mp4","video/mp4","mp4v","video/mp4","mpg4","video/mp4","mpg","video/mpeg","m1v","video/mpeg","m2v","video/mpeg","mpe","video/mpeg","mpeg","video/mpeg","ogv","video/ogg","mov","video/quicktime","qt","video/quicktime","uvh","video/vnd.dece.hd","uvvh","video/vnd.dece.hd","uvm","video/vnd.dece.mobile","uvvm","video/vnd.dece.mobile","uvp","video/vnd.dece.pd","uvvp","video/vnd.dece.pd","uvs","video/vnd.dece.sd","uvvs","video/vnd.dece.sd","uvv","video/vnd.dece.video","uvvv","video/vnd.dece.video","dvb","video/vnd.dvb.file","fvt","video/vnd.fvt","mxu","video/vnd.mpegurl","m4u","video/vnd.mpegurl","pyv","video/vnd.ms-playready.media.pyv","uvu","video/vnd.uvvu.mp4","uvvu","video/vnd.uvvu.mp4","viv","video/vnd.vivo","webm","video/webm","f4v","video/x-f4v","fli","video/x-fli","flv","video/x-flv","m4v","video/x-m4v","mkv","video/x-matroska","mk3d","video/x-matroska","mks","video/x-matroska","mng","video/x-mng","asf","video/x-ms-asf","asx","video/x-ms-asf","vob","video/x-ms-vob","wm","video/x-ms-wm","wmv","video/x-ms-wmv","wmx","video/x-ms-wmx","wvx","video/x-ms-wvx","avi","video/x-msvideo","movie","video/x-sgi-movie","smv","video/x-smv","ice","x-conference/x-cooltalk"],A.T("aS<X,X>"))
B.ch=new A.aS([34665,"exif",40965,"interop",34853,"gps"],A.T("aS<h,X>"))
B.d4=new A.aK(2,"falseFloydSteinberg")
B.d5=new A.aK(3,"jarvisJudiceNinke")
B.d6=new A.aK(4,"stucki")
B.d7=new A.aK(5,"burkes")
B.d8=new A.aK(6,"atkinson")
B.aJ=s([0,0,0],t.a)
B.iv=s([B.aJ,B.aJ,B.aJ],t.U)
B.iE=s([0.4375,1,0],t.a)
B.iD=s([0.1875,-1,1],t.a)
B.ex=s([0.3125,0,1],t.a)
B.jA=s([0.0625,1,1],t.a)
B.ja=s([B.iE,B.iD,B.ex,B.jA],t.U)
B.he=s([0.375,1,0],t.a)
B.l7=s([0.375,0,1],t.a)
B.kH=s([0.25,1,1],t.a)
B.fc=s([B.he,B.l7,B.kH],t.U)
B.dJ=s([0.14583333333333334,1,0],t.a)
B.j1=s([0.10416666666666667,2,0],t.a)
B.bT=s([0.0625,-2,1],t.a)
B.jz=s([0.10416666666666667,-1,1],t.a)
B.kB=s([0.14583333333333334,0,1],t.a)
B.i3=s([0.10416666666666667,1,1],t.a)
B.c_=s([0.0625,2,1],t.a)
B.i5=s([0.020833333333333332,-2,2],t.a)
B.h7=s([0.0625,-1,2],t.a)
B.kf=s([0.10416666666666667,0,2],t.a)
B.ko=s([0.0625,1,2],t.a)
B.hO=s([0.020833333333333332,2,2],t.a)
B.iL=s([B.dJ,B.j1,B.bT,B.jz,B.kB,B.i3,B.c_,B.i5,B.h7,B.kf,B.ko,B.hO],t.U)
B.jY=s([0.19047619047619047,1,0],t.a)
B.l3=s([0.09523809523809523,2,0],t.a)
B.eB=s([0.047619047619047616,-2,1],t.a)
B.h1=s([0.09523809523809523,-1,1],t.a)
B.kE=s([0.19047619047619047,0,1],t.a)
B.hM=s([0.09523809523809523,1,1],t.a)
B.fw=s([0.047619047619047616,2,1],t.a)
B.kQ=s([0.023809523809523808,-2,2],t.a)
B.ky=s([0.047619047619047616,-1,2],t.a)
B.lc=s([0.09523809523809523,0,2],t.a)
B.fW=s([0.047619047619047616,1,2],t.a)
B.kc=s([0.023809523809523808,2,2],t.a)
B.fQ=s([B.jY,B.l3,B.eB,B.h1,B.kE,B.hM,B.fw,B.kQ,B.ky,B.lc,B.fW,B.kc],t.U)
B.kS=s([0.25,1,0],t.a)
B.bG=s([0.125,2,0],t.a)
B.bp=s([0.125,-1,1],t.a)
B.ju=s([0.25,0,1],t.a)
B.bU=s([0.125,1,1],t.a)
B.kN=s([B.kS,B.bG,B.bT,B.bp,B.ju,B.bU,B.c_],t.U)
B.i2=s([0.125,1,0],t.a)
B.ht=s([0.125,0,1],t.a)
B.ji=s([0.125,0,2],t.a)
B.fb=s([B.i2,B.bG,B.bp,B.ht,B.bU,B.ji],t.U)
B.lh=new A.aS([B.b7,B.iv,B.aF,B.ja,B.d4,B.fc,B.d5,B.iL,B.d6,B.fQ,B.d7,B.kN,B.d8,B.fb],A.T("aS<aK,r<r<l>>>"))
B.d9=new A.aK(7,"bayer2x2")
B.db=new A.aK(9,"bayer8x8")
B.jl=s([0,0.5],t.n)
B.jF=s([0.75,0.25],t.n)
B.fD=s([B.jl,B.jF],t.A)
B.hJ=s([0,0.5,0.125,0.625],t.n)
B.l1=s([0.75,0.25,0.875,0.375],t.n)
B.jm=s([0.1875,0.6875,0.0625,0.5625],t.n)
B.hN=s([0.9375,0.4375,0.8125,0.3125],t.n)
B.eH=s([B.hJ,B.l1,B.jm,B.hN],t.A)
B.hy=s([0,0.5,0.125,0.625,0.03125,0.53125,0.15625,0.65625],t.n)
B.fl=s([0.75,0.25,0.875,0.375,0.78125,0.28125,0.90625,0.40625],t.n)
B.e1=s([0.1875,0.6875,0.0625,0.5625,0.21875,0.71875,0.09375,0.59375],t.n)
B.fi=s([0.9375,0.4375,0.8125,0.3125,0.96875,0.46875,0.84375,0.34375],t.n)
B.i6=s([0.046875,0.546875,0.171875,0.671875,0.015625,0.515625,0.140625,0.640625],t.n)
B.eK=s([0.796875,0.296875,0.921875,0.421875,0.765625,0.265625,0.890625,0.390625],t.n)
B.ke=s([0.234375,0.734375,0.109375,0.609375,0.203125,0.703125,0.078125,0.578125],t.n)
B.kI=s([0.984375,0.484375,0.859375,0.359375,0.953125,0.453125,0.828125,0.328125],t.n)
B.fF=s([B.hy,B.fl,B.e1,B.fi,B.i6,B.eK,B.ke,B.kI],t.A)
B.ci=new A.aS([B.d9,B.fD,B.da,B.eH,B.db,B.fF],A.T("aS<aK,r<r<D>>>"))
B.cj=new A.aS([B.A,1,B.w,3,B.B,15,B.e,255,B.n,65535,B.R,4294967295,B.V,127,B.W,32767,B.X,2147483647,B.H,1,B.I,1,B.Q,1],A.T("aS<av,h>"))
B.lq=new A.hV(0,"none")
B.lr=new A.hV(4,"paeth")
B.a9=new A.cd(0,"invalid")
B.cp=new A.cd(1,"pbm")
B.cq=new A.cd(2,"pgm2")
B.aS=new A.cd(3,"pgm5")
B.cr=new A.cd(4,"ppm3")
B.aT=new A.cd(5,"ppm6")
B.mk=new A.fg(0,"auto")
B.lw=new A.fg(3,"rgb4")
B.lx=new A.fg(4,"rgba4")
B.ml=new A.kA(1,"neural")
B.cw=new A.di(0,0)
B.cx=new A.et([B.H,B.I,B.Q],A.T("et<av>"))
B.aV=new A.b8(0,"bilevel")
B.lG=new A.b8(1,"gray4bit")
B.lH=new A.b8(2,"gray")
B.lI=new A.b8(3,"grayAlpha")
B.lJ=new A.b8(4,"palette")
B.cA=new A.b8(5,"rgb")
B.lK=new A.b8(6,"rgba")
B.lL=new A.b8(7,"yCbCrSub")
B.aa=new A.b8(8,"generic")
B.lM=new A.b8(9,"invalid")
B.m_=A.bt("h1")
B.m0=A.bt("j7")
B.m1=A.bt("jl")
B.m2=A.bt("er")
B.m3=A.bt("cN")
B.m4=A.bt("jG")
B.m5=A.bt("jH")
B.m6=A.bt("K")
B.m7=A.bt("ig")
B.m8=A.bt("bB")
B.m9=A.bt("kR")
B.ma=A.bt("b9")
B.mb=new A.ik(!1)
B.mc=new A.ik(!0)
B.az=new A.dX(0,"undefined")
B.b_=new A.dX(1,"lossy")
B.aA=new A.dX(2,"lossless")
B.cE=new A.dX(3,"animated")
B.aB=new A.dY(0,"none")
B.mf=new A.dY(1,"partial")
B.mg=new A.dY(2,"full")
B.ab=new A.dY(3,"finish")
B.b0=new A.e2(0,"header")
B.mh=new A.e2(1,"blocks")
B.mi=new A.e2(2,"trailer")
B.cH=new A.e2(3,"done")})();(function staticFields(){$.lQ=null
$.aX=A.j([],A.T("q<K>"))
$.oP=null
$.oc=null
$.ob=null
$.pR=null
$.pC=null
$.q_=null
$.mn=null
$.mw=null
$.nG=null
$.lU=A.j([],A.T("q<r<K>?>"))
$.e4=null
$.fT=null
$.fU=null
$.nA=!1
$.a6=B.a5
$.bu=A.p2("_config")
$.pB=null
$.nx=null
$.p0=!1
$.tV=A.j([A.nN(),A.x_(),A.x4(),A.x5(),A.x6(),A.x7(),A.x8(),A.x9(),A.xa(),A.xb(),A.x0(),A.x1(),A.x2(),A.x3(),A.nN(),A.nN()],A.T("q<h(h,bB,h)>"))
$.O=null
$.ol=A.p2("_eLut")})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal,r=hunkHelpers.lazy
s($,"xi","q4",()=>A.mr("_$dart_dartClosure"))
s($,"xh","nP",()=>A.mr("_$dart_dartClosure_dartJSInterop"))
s($,"xL","qk",()=>A.dJ(0))
s($,"yk","qy",()=>A.j([new J.hD()],A.T("q<fh>")))
s($,"xt","q8",()=>A.bS(A.kQ({
toString:function(){return"$receiver$"}})))
s($,"xu","q9",()=>A.bS(A.kQ({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"xv","qa",()=>A.bS(A.kQ(null)))
s($,"xw","qb",()=>A.bS(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"xz","qe",()=>A.bS(A.kQ(void 0)))
s($,"xA","qf",()=>A.bS(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(q){return q.message}}()))
s($,"xy","qd",()=>A.bS(A.oX(null)))
s($,"xx","qc",()=>A.bS(function(){try{null.$method$}catch(q){return q.message}}()))
s($,"xC","qh",()=>A.bS(A.oX(void 0)))
s($,"xB","qg",()=>A.bS(function(){try{(void 0).$method$}catch(q){return q.message}}()))
s($,"xK","nV",()=>A.u6())
s($,"y0","qt",()=>A.dJ(4096))
s($,"xZ","qr",()=>new A.m1().$0())
s($,"y_","qs",()=>new A.m0().$0())
s($,"yh","iX",()=>A.iT(B.m6))
s($,"xS","nY",()=>A.dK(B.e0))
s($,"xR","mF",()=>A.dK(B.aO))
s($,"xQ","qn",()=>A.dK(B.e9))
s($,"xP","nX",()=>A.dK(B.c1))
s($,"xM","nW",()=>A.dK(B.fu))
s($,"xT","nZ",()=>A.dK(B.h_))
s($,"xO","qm",()=>A.k4(B.e6))
s($,"xN","ql",()=>A.k4(B.fe))
s($,"xY","mG",()=>A.k4(B.hv))
s($,"xW","o_",()=>A.k4(B.hw))
s($,"xX","qq",()=>A.ns($.mG(),$.nY(),257,286,15))
s($,"xV","qp",()=>A.ns($.o_(),$.mF(),0,30,15))
s($,"xU","qo",()=>A.ns(null,$.qn(),0,19,7))
s($,"xk","q6",()=>A.mT(B.kV,!1))
s($,"xj","q5",()=>A.mT(B.jt,!1))
s($,"ym","mI",()=>{var q=null,p="ISOSpeed"
return A.mZ([11,A.i("ProcessingSoftware",B.l,q),254,A.i("SubfileType",B.p,1),255,A.i("OldSubfileType",B.p,1),256,A.i("ImageWidth",B.p,1),257,A.i("ImageLength",B.p,1),258,A.i("BitsPerSample",B.k,1),259,A.i("Compression",B.k,1),262,A.i("PhotometricInterpretation",B.k,1),263,A.i("Thresholding",B.k,1),264,A.i("CellWidth",B.k,1),265,A.i("CellLength",B.k,1),266,A.i("FillOrder",B.k,1),269,A.i("DocumentName",B.l,q),270,A.i("ImageDescription",B.l,q),271,A.i("Make",B.l,q),272,A.i("Model",B.l,q),273,A.i("StripOffsets",B.p,q),274,A.i("Orientation",B.k,1),277,A.i("SamplesPerPixel",B.k,1),278,A.i("RowsPerStrip",B.p,1),279,A.i("StripByteCounts",B.p,1),280,A.i("MinSampleValue",B.k,1),281,A.i("MaxSampleValue",B.k,1),282,A.i("XResolution",B.v,1),283,A.i("YResolution",B.v,1),284,A.i("PlanarConfiguration",B.k,1),285,A.i("PageName",B.l,q),286,A.i("XPosition",B.v,1),287,A.i("YPosition",B.v,1),290,A.i("GrayResponseUnit",B.k,1),291,A.i("GrayResponseCurve",B.f,q),292,A.i("T4Options",B.f,q),293,A.i("T6Options",B.f,q),296,A.i("ResolutionUnit",B.k,1),297,A.i("PageNumber",B.k,2),300,A.i("ColorResponseUnit",B.f,q),301,A.i("TransferFunction",B.k,768),305,A.i("Software",B.l,q),306,A.i("DateTime",B.l,q),315,A.i("Artist",B.l,q),316,A.i("HostComputer",B.l,q),317,A.i("Predictor",B.k,1),318,A.i("WhitePoint",B.v,2),319,A.i("PrimaryChromaticities",B.v,6),320,A.i("ColorMap",B.k,q),321,A.i("HalftoneHints",B.k,2),322,A.i("TileWidth",B.p,1),323,A.i("TileLength",B.p,1),324,A.i("TileOffsets",B.p,q),325,A.i("TileByteCounts",B.f,q),326,A.i("BadFaxLines",B.f,q),327,A.i("CleanFaxData",B.f,q),328,A.i("ConsecutiveBadFaxLines",B.f,q),332,A.i("InkSet",B.f,q),333,A.i("InkNames",B.f,q),334,A.i("NumberofInks",B.f,q),336,A.i("DotRange",B.f,q),337,A.i("TargetPrinter",B.l,q),338,A.i("ExtraSamples",B.f,q),339,A.i("SampleFormat",B.k,1),340,A.i("SMinSampleValue",B.f,q),341,A.i("SMaxSampleValue",B.f,q),342,A.i("TransferRange",B.f,q),343,A.i("ClipPath",B.f,q),512,A.i("JPEGProc",B.f,q),513,A.i("JPEGInterchangeFormat",B.f,q),514,A.i("JPEGInterchangeFormatLength",B.f,q),529,A.i("YCbCrCoefficients",B.v,3),530,A.i("YCbCrSubSampling",B.k,1),531,A.i("YCbCrPositioning",B.k,1),532,A.i("ReferenceBlackWhite",B.v,6),700,A.i("ApplicationNotes",B.k,1),18246,A.i("Rating",B.k,1),33421,A.i("CFARepeatPatternDim",B.f,q),33422,A.i("CFAPattern",B.f,q),33423,A.i("BatteryLevel",B.f,q),33432,A.i("Copyright",B.l,q),33434,A.i("ExposureTime",B.v,1),33437,A.i("FNumber",B.v,q),33723,A.i("IPTC-NAA",B.p,1),34665,A.i("ExifOffset",B.f,q),34675,A.i("InterColorProfile",B.f,q),34850,A.i("ExposureProgram",B.k,1),34852,A.i("SpectralSensitivity",B.l,q),34853,A.i("GPSOffset",B.f,q),34855,A.i(p,B.p,1),34856,A.i("OECF",B.f,q),34864,A.i("SensitivityType",B.k,1),34866,A.i("RecommendedExposureIndex",B.p,1),34867,A.i(p,B.p,1),36864,A.i("ExifVersion",B.J,q),36867,A.i("DateTimeOriginal",B.l,q),36868,A.i("DateTimeDigitized",B.l,q),36880,A.i("OffsetTime",B.l,q),36881,A.i("OffsetTimeOriginal",B.l,q),36882,A.i("OffsetTimeDigitized",B.l,q),37121,A.i("ComponentsConfiguration",B.J,q),37122,A.i("CompressedBitsPerPixel",B.f,q),37377,A.i("ShutterSpeedValue",B.f,q),37378,A.i("ApertureValue",B.f,q),37379,A.i("BrightnessValue",B.f,q),37380,A.i("ExposureBiasValue",B.f,q),37381,A.i("MaxApertureValue",B.f,q),37382,A.i("SubjectDistance",B.f,q),37383,A.i("MeteringMode",B.f,q),37384,A.i("LightSource",B.f,q),37385,A.i("Flash",B.f,q),37386,A.i("FocalLength",B.f,q),37396,A.i("SubjectArea",B.f,q),37500,A.i("MakerNote",B.J,q),37510,A.i("UserComment",B.J,q),37520,A.i("SubSecTime",B.f,q),37521,A.i("SubSecTimeOriginal",B.f,q),37522,A.i("SubSecTimeDigitized",B.f,q),40091,A.i("XPTitle",B.f,q),40092,A.i("XPComment",B.f,q),40093,A.i("XPAuthor",B.f,q),40094,A.i("XPKeywords",B.f,q),40095,A.i("XPSubject",B.f,q),40960,A.i("FlashPixVersion",B.f,q),40961,A.i("ColorSpace",B.k,1),40962,A.i("ExifImageWidth",B.k,1),40963,A.i("ExifImageLength",B.k,1),40964,A.i("RelatedSoundFile",B.f,q),40965,A.i("InteroperabilityOffset",B.f,q),41483,A.i("FlashEnergy",B.f,q),41484,A.i("SpatialFrequencyResponse",B.f,q),41486,A.i("FocalPlaneXResolution",B.f,q),41487,A.i("FocalPlaneYResolution",B.f,q),41488,A.i("FocalPlaneResolutionUnit",B.f,q),41492,A.i("SubjectLocation",B.f,q),41493,A.i("ExposureIndex",B.f,q),41495,A.i("SensingMethod",B.f,q),41728,A.i("FileSource",B.f,q),41729,A.i("SceneType",B.f,q),41730,A.i("CVAPattern",B.f,q),41985,A.i("CustomRendered",B.f,q),41986,A.i("ExposureMode",B.f,q),41987,A.i("WhiteBalance",B.f,q),41988,A.i("DigitalZoomRatio",B.f,q),41989,A.i("FocalLengthIn35mmFilm",B.f,q),41990,A.i("SceneCaptureType",B.f,q),41991,A.i("GainControl",B.f,q),41992,A.i("Contrast",B.f,q),41993,A.i("Saturation",B.f,q),41994,A.i("Sharpness",B.f,q),41995,A.i("DeviceSettingDescription",B.f,q),41996,A.i("SubjectDistanceRange",B.f,q),42016,A.i("ImageUniqueID",B.f,q),42032,A.i("CameraOwnerName",B.l,q),42033,A.i("BodySerialNumber",B.l,q),42034,A.i("LensSpecification",B.f,q),42035,A.i("LensMake",B.l,q),42036,A.i("LensModel",B.l,q),42037,A.i("LensSerialNumber",B.l,q),42240,A.i("Gamma",B.v,1),50341,A.i("PrintIM",B.f,q),59932,A.i("Padding",B.f,q),59933,A.i("OffsetSchema",B.f,q),65e3,A.i("OwnerName",B.l,q),65001,A.i("SerialNumber",B.l,q)],t.p,A.T("ha"))})
s($,"yj","qx",()=>new A.hb(new WeakMap(),A.T("hb<ig>")))
s($,"yf","o2",()=>{var q,p=A.dJ(768),o=J.bM(256,t.p)
for(q=0;q<256;++q)o[q]=q
B.d.ap(p,256,512,o)
B.d.a9(p,512,768,255)
return p})
s($,"xl","iV",()=>A.dK(A.j([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63],t.t)))
r($,"xD","nR",()=>A.dJ(511))
r($,"xE","nS",()=>A.dJ(511))
r($,"xG","nT",()=>A.oK(2041))
r($,"xH","nU",()=>A.oK(225))
r($,"xF","mE",()=>A.dJ(766))
s($,"yi","fW",()=>new A.m9().$0())
s($,"xI","qi",()=>A.oJ(0))
s($,"xJ","qj",()=>A.of(0,0,0,0))
s($,"xq","q7",()=>A.ox(0,0,0))
s($,"yc","az",()=>A.dJ(1))
s($,"yd","aI",()=>A.ri(B.d.gq($.az()),0,null))
s($,"y5","ay",()=>A.rG(1))
s($,"y6","aH",()=>J.qz(B.F.gq($.ay()),0,null))
s($,"y7","U",()=>A.rI(1))
s($,"y9","ab",()=>J.qA(B.o.gq($.U()),0,null))
s($,"y8","cn",()=>A.r8(B.o.gq($.U())))
s($,"y3","iW",()=>A.oJ(1))
s($,"y4","mH",()=>A.oY(B.u.gq($.iW()),0,null))
s($,"y1","o0",()=>A.rB(1))
s($,"y2","qu",()=>A.oY(B.a2.gq($.o0()),0,null))
s($,"ya","o1",()=>A.tc(1))
s($,"yb","qv",()=>{var q=$.o1()
return A.r9(q.gq(q))})
s($,"xm","mD",()=>new A.jZ(A.j([],A.T("q<eP>"))))
r($,"xn","nQ",()=>new A.k_())
s($,"yg","qw",()=>{var q=t.N
return new A.k3(A.I(q,q),A.j([],A.T("q<xo>")))})})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.cT,SharedArrayBuffer:A.cT,ArrayBufferView:A.eW,DataView:A.hN,Float32Array:A.eR,Float64Array:A.eS,Int16Array:A.eT,Int32Array:A.eU,Int8Array:A.eV,Uint16Array:A.eX,Uint32Array:A.eY,Uint8ClampedArray:A.eZ,CanvasPixelArray:A.eZ,Uint8Array:A.cU})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.aj.$nativeSuperclassTag="ArrayBufferView"
A.fI.$nativeSuperclassTag="ArrayBufferView"
A.fJ.$nativeSuperclassTag="ArrayBufferView"
A.cb.$nativeSuperclassTag="ArrayBufferView"
A.fK.$nativeSuperclassTag="ArrayBufferView"
A.fL.$nativeSuperclassTag="ArrayBufferView"
A.aV.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.wl
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
//# sourceMappingURL=native_executor.js.map
