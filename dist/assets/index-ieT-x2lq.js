(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function a(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(n){if(n.ep)return;n.ep=!0;const r=a(n);fetch(n.href,r)}})();const Oe={},Nt="toffipacks-api-session-v1",Ne=Oe,be=String(Ne?.VITE_API_BASE_URL??"").trim().replace(/\/$/,""),k=!!be;class wt extends Error{status;code;constructor(e,a,s="request_error"){super(a),this.status=e,this.code=s}}function st(){localStorage.removeItem(Nt)}function ct(){return!!localStorage.getItem(Nt)}async function P(t,e={}){if(!k)throw new wt(0,"Backend API is not configured.","api_disabled");const a=localStorage.getItem(Nt),s=await fetch(`${be}${t}`,{...e,headers:{Accept:"application/json",...e.body?{"Content-Type":"application/json"}:{},...a?{Authorization:`Bearer ${a}`}:{},...e.headers}}),n=await s.json().catch(()=>({}));if(!s.ok)throw s.status===401&&st(),new wt(s.status,n.error?.message??"Сервер не зміг виконати запит.",n.error?.code);return n}async function de(t,e){const a=await P(t,{method:"POST",body:JSON.stringify(e)});return localStorage.setItem(Nt,a.token),a.account}const _={products:async()=>(await P("/api/products")).products,login:(t,e)=>de("/api/auth/login",{phone:t,password:e}),register:t=>de("/api/auth/register",t),me:async()=>(await P("/api/auth/me")).account,updateMe:async t=>(await P("/api/auth/me",{method:"PATCH",body:JSON.stringify(t)})).account,logout:async()=>{try{await P("/api/auth/logout",{method:"POST"})}finally{st()}},createOrder:async t=>(await P("/api/orders",{method:"POST",body:JSON.stringify(t)})).order,myOrders:async()=>(await P("/api/me/orders")).orders,adminProducts:async()=>(await P("/api/admin/products")).products,createProduct:async t=>(await P("/api/admin/products",{method:"POST",body:JSON.stringify(t)})).product,updateProduct:async(t,e)=>(await P(`/api/admin/products/${encodeURIComponent(t)}`,{method:"PATCH",body:JSON.stringify(e)})).product,deleteProduct:t=>P(`/api/admin/products/${encodeURIComponent(t)}`,{method:"DELETE"}),resetProducts:async()=>(await P("/api/admin/products/reset",{method:"POST"})).products,adminOrders:async()=>(await P("/api/admin/orders")).orders,updateOrder:async(t,e)=>(await P(`/api/admin/orders/${encodeURIComponent(t)}`,{method:"PATCH",body:JSON.stringify(e)})).order,deleteOrder:t=>P(`/api/admin/orders/${encodeURIComponent(t)}`,{method:"DELETE"}),adminClients:async()=>(await P("/api/admin/clients")).clients,updateClient:async(t,e)=>(await P(`/api/admin/clients/${encodeURIComponent(t)}`,{method:"PATCH",body:JSON.stringify(e)})).client,backup:()=>P("/api/admin/backup")},Xt=5e4,le="2026-12-toffipacks",kt=[{id:"box-301",number:"301",article:"294",name:"Самозбірна коробка №301",dimensions:{length:165,width:100,height:30},basePrice:7.4,sourceQuantity:1e3},{id:"box-302",number:"302",article:"233",name:"Самозбірна коробка №302",dimensions:{length:130,width:130,height:50},basePrice:9.2,sourceQuantity:800},{id:"box-303",number:"303",article:"053",name:"Самозбірна коробка №303",dimensions:{length:190,width:150,height:100},basePrice:19.25,sourceQuantity:800},{id:"box-304",number:"304",article:"163",name:"Самозбірна коробка №304",dimensions:{length:230,width:150,height:35},basePrice:12.68,sourceQuantity:800},{id:"box-305",number:"305",article:"114",name:"Самозбірна коробка №305",dimensions:{length:160,width:85,height:110},basePrice:8.8},{id:"box-306",number:"306",article:"269",name:"Самозбірна коробка №306",dimensions:{length:145,width:145,height:40},basePrice:8.8,sourceQuantity:1e3},{id:"box-307",number:"307",article:"277",name:"Самозбірна коробка №307",dimensions:{length:280,width:180,height:100},basePrice:20.48,sourceQuantity:500},{id:"box-308",number:"308",article:"066",name:"Самозбірна коробка №308",dimensions:{length:250,width:180,height:40},basePrice:14.35,sourceQuantity:800},{id:"box-309",number:"309",article:"136",name:"Самозбірна коробка №309",dimensions:{length:210,width:150,height:50},basePrice:14.35,sourceQuantity:900},{id:"box-310",number:"310",article:"067",name:"Самозбірна коробка №310",dimensions:{length:260,width:260,height:50},basePrice:17.2,sourceQuantity:600},{id:"box-311",number:"311",article:"253",name:"Самозбірна коробка №311",dimensions:{length:370,width:170,height:100},basePrice:19.25},{id:"box-101",number:"101",name:"Самозбірна коробка №101",dimensions:{length:178,width:115,height:48},basePrice:6.8,sourceQuantity:800}],Ue=[{question:"Як відбувається доставка?",answer:"Доставляємо по Києву та Київській області. Формат, точну адресу й вартість потрібно уточнити з менеджером під час підтвердження заявки."},{question:"Які строки виготовлення?",answer:"Строк залежить від розміру коробки, тиражу та завантаження виробництва. Менеджер називає точну дату до запуску замовлення."},{question:"Що отримує постійний клієнт?",answer:"Після підтвердження менеджером у кабінеті активується персональна ціна. Вона автоматично відображається в каталозі та кошику."},{question:"Як проходить оплата?",answer:"Форму оплати, рахунок і підсумкову суму менеджер погоджує з вами до початку виготовлення."},{question:"Чи працюєте ви з малим і великим бізнесом?",answer:"Так. Можна почати з невеликої партії або замовити регулярний великий тираж. Ціна за штуку однакова для будь-якого тиражу, а постійним клієнтам менеджер призначає персональну."},{question:"Чи робите коробки під індивідуальний запит?",answer:"Так. Якщо серед готових розмірів немає потрібного, вкажіть габарити й особливості замовлення в коментарі. Менеджер уточнить деталі та підготує розрахунок."}],ve=[{id:"find-size",question:"Як обрати розмір?",answer:"У каталозі вказано внутрішні габарити кожної коробки. Знайдіть потрібний розмір за номером або габаритами, а якщо сумніваєтеся — зателефонуйте нам.",actionLabel:"Перейти до каталогу",actionHref:"#catalog"},{id:"calculate-price",question:"Як дізнатися ціну?",answer:"Ціна за штуку вказана в картці кожної коробки й однакова для будь-якої кількості. Постійним клієнтам менеджер призначає персональну ціну.",actionLabel:"Дивитися ціни",actionHref:"#catalog"},{id:"delivery",question:"Як працює доставка?",answer:"Доставляємо по Києву та Київській області. Формат, адресу й вартість менеджер погоджує під час підтвердження заявки.",actionLabel:"Умови доставки",actionHref:"#delivery"},{id:"lead-time",question:"Які строки виготовлення?",answer:"Строк залежить від розміру, тиражу та завантаження виробництва. Точну дату менеджер назве до запуску замовлення.",actionLabel:"Залишити заявку",actionHref:"#request"},{id:"personal-price",question:"Де побачити мої ціни?",answer:"Увійдіть до кабінету за номером телефону. Якщо менеджер призначив персональні ціни, вони автоматично з’являться в кабінеті, каталозі та кошику.",actionLabel:"Відкрити кабінет",actionHref:"#account"},{id:"custom-size",question:"Немає потрібного розміру?",answer:"Опишіть потрібні габарити, кількість та особливості у коментарі до заявки. Менеджер уточнить деталі й підготує окремий розрахунок.",actionLabel:"Описати запит",actionHref:"#request"}];function q(t){return new Intl.NumberFormat("uk-UA",{style:"currency",currency:"UAH",minimumFractionDigits:Number.isInteger(t)?0:2,maximumFractionDigits:2}).format(t)}function nt(t){return t.basePrice}function dt(t){const e=String(t??"").trim();return e?`Арт. ${e}`:""}function Ut(t,e){return Ht(t,e)??nt(t)}function Ht(t,e){if(!e?.partner)return null;const a=Number(e.productPrices?.[t.id]);return Number.isFinite(a)&&a>0?a:null}function Kt(t){const{length:e,width:a,height:s}=t.dimensions;return e*a*s}const m={accounts:"toffipacks-accounts-v3",orders:"toffipacks-orders-v3",session:"toffipacks-session-v3",cart:"toffipacks-cart-v1",products:"toffipacks-products-v1"},He=["toffipacks-fit-v1","toffipacks-measurements-v1"],O={phoneLabel:"068 818 14 99",phoneHref:"tel:+380688181499",email:"toffipacks26@gmail.com",emailHref:"mailto:toffipacks26@gmail.com",instagram:"https://www.instagram.com/toffipacks/",threads:"https://www.threads.com/@toffipacks"},ye=/^[\p{L}\p{N}._-]+$/u,$e=/^[\p{L}\p{N}._/-]{1,40}$/u,lt=new Date().toISOString(),Be=.9,te=()=>Object.fromEntries(kt.map(t=>[t.id,Math.round(t.basePrice*Be*100)/100])),we=[{id:"account-admin",name:"Адміністратор ToffiPacks",phone:"+380000000001",company:"ToffiPacks",password:"admin123",role:"admin",partner:!1,fixedMarkup:0,productPrices:{},createdAt:lt},{id:"account-partner",name:"Постійний клієнт",phone:"+380671112233",company:"",password:"client123",role:"client",partner:!0,fixedMarkup:0,productPrices:te(),createdAt:lt}],_e=[];function ut(t,e){try{const a=localStorage.getItem(t);return a?JSON.parse(a):e}catch{return e}}function v(t,e){localStorage.setItem(t,JSON.stringify(e))}function Fe(){localStorage.getItem(m.accounts)||v(m.accounts,we),localStorage.getItem(m.orders)||v(m.orders,_e),localStorage.getItem(m.cart)||v(m.cart,[]),localStorage.getItem(m.products)||v(m.products,kt.map(t=>({...t,active:!0,updatedAt:lt})))}Fe();function Re(){const t="toffipacks-price-list-version";if(localStorage.getItem(t)===le)return;const e=new Map(kt.map(n=>[n.id,n])),a=ut(m.products,[]);Array.isArray(a)&&v(m.products,a.map(n=>{const r=n&&e.get(n.id);return r?{...n,basePrice:r.basePrice,article:r.article,updatedAt:lt}:n}));const s=ut(m.accounts,[]);Array.isArray(s)&&v(m.accounts,s.map(n=>n?.id==="account-partner"?{...n,productPrices:te()}:n)),localStorage.setItem(t,le)}Re();He.forEach(t=>localStorage.removeItem(t));k&&(v(m.accounts,[]),v(m.orders,[]),ct()||localStorage.removeItem(m.session));let pt="box-101",Z=500,ee="",Jt="size",et=!1,ue,ae=!1,mt=null,se="",it="all",ne="",Ct="Усі",S="",A="",bt="",w="";const at=new Set;let Zt="",Wt;const Se=document.querySelector("#app");if(!Se)throw new Error("Root element #app was not found.");function H(){return ut(m.accounts,we).map(t=>({...t,productPrices:t.productPrices&&typeof t.productPrices=="object"?t.productPrices:t.partner?te():{}}))}function T(){const t=kt.map(e=>({...e,active:!0,updatedAt:lt}));return ut(m.products,t).filter(e=>e&&typeof e.id=="string"&&typeof e.number=="string"&&Number.isFinite(e.basePrice)&&Number.isFinite(e.dimensions?.length)&&Number.isFinite(e.dimensions?.width)&&Number.isFinite(e.dimensions?.height)).map(e=>({...e,active:e.active!==!1,updatedAt:e.updatedAt||lt}))}function x(){return T().filter(t=>t.active)}function I(t){v(m.products,t)}function U(){return ut(m.orders,_e).map(e=>{if("items"in e&&Array.isArray(e.items))return{...e,statusHistory:Array.isArray(e.statusHistory)&&e.statusHistory.length?e.statusHistory:[{status:e.status,at:e.createdAt}]};const a=e;return{id:a.id,createdAt:a.createdAt,customerName:a.customerName,phone:a.phone,company:a.company,comment:a.comment,items:[{productId:a.productId,productNumber:a.productNumber,dimensions:a.dimensions,quantity:a.quantity,unitPrice:a.unitPrice,total:a.total,priceType:a.priceType}],total:a.total,accountId:a.accountId,status:a.status,statusHistory:[{status:a.status,at:a.createdAt}]}})}function K(){const t=x();return ut(m.cart,[]).filter(e=>t.some(a=>a.id===e.productId)&&e.quantity>0)}function j(){const t=localStorage.getItem(m.session);return H().find(e=>e.id===t)??null}function qt(t){const e={...t},a=H().filter(s=>s.id!==t.id&&s.role!==t.role);return v(m.accounts,[e,...a]),localStorage.setItem(m.session,e.id),e}function je(t,e,a,s){v(m.accounts,[t,...e]),v(m.orders,a),I(s),localStorage.setItem(m.session,t.id)}async function Et(){if(!k||!ct())return null;try{const t=await _.me();if(t.role==="admin"){const[e,a,s]=await Promise.all([_.adminClients(),_.adminOrders(),_.adminProducts()]);je(t,e,a,s)}else{const[e,a]=await Promise.all([_.myOrders(),_.products()]);qt(t),v(m.orders,e),I(a)}return t}catch(t){if(t instanceof wt&&t.status===401)return st(),localStorage.removeItem(m.session),null;throw t}}function Ve(){const t=x();return t.find(e=>e.id===pt)??t[0]}function _t(t){return Number.isFinite(t)?Math.min(Xt,Math.max(1,Math.round(t))):1}function St(t){let e=t.replace(/\D/g,"");return e.length===10&&e.startsWith("0")&&(e=`38${e}`),e.length===12&&e.startsWith("380")?`+${e}`:t.trim()}function tt(t){return St(t).replace(/\D/g,"")}function i(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}function D(t){return`${t.length} × ${t.width} × ${t.height} мм`}function Mt(t){const e=t%100,a=t%10;return e>=11&&e<=14?`${t} позицій`:a===1?`${t} позиція`:a>=2&&a<=4?`${t} позиції`:`${t} позицій`}function Qe(t){const e=t%100,a=t%10;return e>=11&&e<=14?`${t} розмірів`:a===1?`${t} розмір`:a>=2&&a<=4?`${t} розміри`:`${t} розмірів`}function re(t,e){return Ht(e,t)!==null?"Персональна ціна":"Ціна за прайсом"}function ze(t,e){const a=dt(t);return a?`<span class="${e}">${i(a)}</span>`:""}function ie(t,e=!1){const{length:a,width:s,height:n}=t.dimensions,r=170+Math.min(100,a/3),o=58+Math.min(54,n/2.5),u=50+Math.min(44,s/4),c=72,d=e?70:82,l=d-u*.55,h=c+r,f=h+u,b=d+o;return`
    <svg class="box-visual${e?" box-visual--compact":""}" viewBox="0 0 470 270" role="img"
      aria-label="Схема коробки ${i(t.number)}, ${D(t.dimensions)}">
      <g class="box-visual__shape">
        <polygon class="box-visual__top" points="${c},${d} ${c+u},${l} ${f},${l} ${h},${d}" />
        <polygon class="box-visual__side" points="${h},${d} ${f},${l} ${f},${l+o} ${h},${b}" />
        <rect class="box-visual__front" x="${c}" y="${d}" width="${r}" height="${o}" />
        <rect class="box-visual__mark" x="${c+r*.35}" y="${d+o*.32}"
          width="${r*.3}" height="${Math.max(24,o*.34)}" rx="5" />
        <text class="box-visual__number" x="${c+r/2}" y="${d+o*.56}">№${i(t.number)}</text>
      </g>
      <g class="dimension-line dimension-line--length">
        <line x1="${c}" y1="${b+28}" x2="${h}" y2="${b+28}" />
        <line x1="${c}" y1="${b+20}" x2="${c}" y2="${b+36}" />
        <line x1="${h}" y1="${b+20}" x2="${h}" y2="${b+36}" />
        <rect x="${c+r/2-38}" y="${b+12}" width="76" height="32" rx="16" />
        <text x="${c+r/2}" y="${b+33}">${a} мм</text>
      </g>
      <g class="dimension-line dimension-line--height">
        <line x1="${c-26}" y1="${d}" x2="${c-26}" y2="${b}" />
        <line x1="${c-34}" y1="${d}" x2="${c-18}" y2="${d}" />
        <line x1="${c-34}" y1="${b}" x2="${c-18}" y2="${b}" />
        <rect x="2" y="${d+o/2-16}" width="66" height="32" rx="16" />
        <text x="35" y="${d+o/2+5}">${n} мм</text>
      </g>
      <g class="dimension-line dimension-line--width">
        <line x1="${h+8}" y1="${d-8}" x2="${f+8}" y2="${l-8}" />
        <rect x="${f-54}" y="${Math.max(4,l-48)}" width="76" height="32" rx="16" />
        <text x="${f-16}" y="${Math.max(25,l-27)}">${s} мм</text>
      </g>
    </svg>
  `}function ke(){return`
    <div class="support-welcome">
      <div class="support-welcome__visual" aria-hidden="true">
        <span class="support-welcome__orbit"></span>
        <svg viewBox="0 0 100 82">
          <path class="support-package__top" d="m18 31 26-16h38L56 31H18Z" />
          <path class="support-package__front" d="M18 31h38v32H18V31Z" />
          <path class="support-package__side" d="m56 31 26-16v32L56 63V31Z" />
          <path class="support-package__fold" d="m18 31 19 10 19-10M44 15l19 10" />
        </svg>
      </div>
      <div class="support-welcome__copy">
        <span>Швидка підтримка</span>
        <strong>З чим допомогти?</strong>
        <p>Оберіть тему — відповідь з’явиться одразу.</p>
      </div>
    </div>
  `}function Ke(){return`
    <section class="support-widget" id="support-widget" aria-label="Швидка підтримка">
      <div class="support-panel" id="support-panel" role="dialog" aria-modal="false" aria-labelledby="support-title" hidden>
        <header class="support-panel__head">
          <div class="support-agent" aria-hidden="true">
            <span class="support-agent__mark">
              <svg viewBox="0 0 32 32">
                <path d="m5.5 10.5 10.5-6 10.5 6v11L16 27.5l-10.5-6v-11Z" />
                <path d="m5.5 10.5 10.5 6 10.5-6M16 16.5v11M10.8 7.5l10.4 6" />
              </svg>
            </span>
          </div>
          <div>
            <strong id="support-title">Помічник ToffiPacks</strong>
            <span><i aria-hidden="true"></i> Відповідає одразу</span>
          </div>
          <button class="support-panel__close" type="button" data-support-close aria-label="Закрити підтримку">×</button>
        </header>

        <div class="support-panel__body">
          <div class="support-conversation" id="support-conversation" aria-live="polite">
            ${ke()}
          </div>

          <div class="support-questions" aria-label="Готові питання">
            <p>Що вас цікавить?</p>
            <div>
              ${ve.map((t,e)=>`
                    <button type="button" data-support-topic="${i(t.id)}" aria-pressed="false">
                      <span>${String(e+1).padStart(2,"0")}</span>
                      <strong>${i(t.question)}</strong>
                      <i aria-hidden="true">→</i>
                    </button>
                  `).join("")}
            </div>
          </div>
        </div>

        <footer class="support-panel__foot">
          <span>Готові відповіді без очікування</span>
          <a href="#request" data-support-action>Залишити заявку <i aria-hidden="true">→</i></a>
        </footer>
      </div>

      <button
        class="support-trigger"
        id="support-trigger"
        type="button"
        aria-expanded="false"
        aria-controls="support-panel"
        aria-label="Відкрити швидку підтримку"
      >
        <span class="support-trigger__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M6.5 17.5 3 20v-5.2A8 8 0 0 1 2 11c0-4.4 4.5-8 10-8s10 3.6 10 8-4.5 8-10 8c-2 0-3.9-.5-5.5-1.5Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/></svg>
        </span>
        <span class="support-trigger__copy"><strong>Допомога</strong><small>Швидкі відповіді</small></span>
        <i class="support-trigger__status" aria-hidden="true"></i>
      </button>
    </section>
  `}function Je(){return`
    <div class="page-top-sentinel" id="top" aria-hidden="true"></div>
    <header class="site-header">
      <a class="brand" href="#top" aria-label="ToffiPacks — на головну">
        <span class="brand__mark"><img src="./toffipacks-logo.webp" alt="" /></span>
        <span class="brand__copy"><strong>TOFFIPACKS</strong><small>самозбірні коробки</small></span>
      </a>
      <nav class="site-nav" id="site-nav" aria-label="Основна навігація">
        <a href="#catalog">Розміри</a>
        <a href="#about">Про нас</a>
        <a href="#business">Бізнесу</a>
        <a href="#delivery">Доставка</a>
        <a href="#faq">FAQ</a>
        <a href="#contacts">Контакти</a>
      </nav>
      <div class="header-actions">
        <a class="button button--ghost button--small" id="account-button" href="#account">Кабінет</a>
        <a class="button button--primary button--small cart-button" id="cart-button" href="#request">Кошик <span id="cart-count">0</span></a>
        <button class="menu-button" id="menu-button" type="button" aria-expanded="false" aria-controls="site-nav">
          <span></span><span></span><span></span><span class="sr-only">Меню</span>
        </button>
      </div>
    </header>

    <main id="main">
      <section class="hero section">
        <div class="hero__content reveal">
          <p class="eyebrow"><span></span> Розмір → тираж → ціна</p>
          <div class="hero-title-stage">
            <span class="hero-title-stage__corner hero-title-stage__corner--tl" aria-hidden="true"></span>
            <span class="hero-title-stage__corner hero-title-stage__corner--tr" aria-hidden="true"></span>
            <span class="hero-title-stage__corner hero-title-stage__corner--bl" aria-hidden="true"></span>
            <span class="hero-title-stage__corner hero-title-stage__corner--br" aria-hidden="true"></span>
            <svg class="hero-title-stage__drawing" viewBox="0 0 720 238" preserveAspectRatio="none" aria-hidden="true">
              <path d="M18 22H652l50 36v170H18Z" />
              <path class="hero-title-stage__fold" d="M652 22v36h50M652 228v-36l50-36" />
              <path class="hero-title-stage__measure" d="M82 8h510M82 2v12m510-12v12M6 70v110M0 70h12M0 180h12" />
            </svg>
            <h1>Коробки за розміром.<br /><em>Ціна — одразу.</em></h1>
          </div>
          <p class="hero__lead">
            Без категорій «для взуття» чи «для техніки». Оберіть внутрішній розмір,
            вкажіть кількість і додайте до заявки. Постійним клієнтам — персональна ціна.
          </p>
          <div class="hero__actions">
            <a class="button button--primary" href="#catalog">Обрати коробку</a>
            <a class="text-link" href="#contacts">Зв’язатися з нами <span aria-hidden="true">→</span></a>
          </div>
          <dl class="hero__facts">
            <div><dt id="hero-product-count">${x().length}</dt><dd>готових розмірів</dd></div>
            <div><dt>1 ціна</dt><dd>для будь-якого тиражу</dd></div>
            <div><dt>Своя</dt><dd>ціна постійним клієнтам</dd></div>
          </dl>
        </div>

        <div class="hero__visual reveal">
          <div class="logo-stage">
            <div class="logo-stage__orbit" aria-hidden="true"></div>
            <div class="logo-stage__image">
              <img src="./toffipacks-logo.webp" alt="Логотип ToffiPacks із деревом у відбитку лапи" />
            </div>
            <div class="logo-stage__note">
              <span class="technical-label">Коробки за розміром</span>
              <strong>Просто обрати.<br />Легко порахувати.</strong>
            </div>
          </div>
        </div>

      </section>

      <section class="section catalog-section" id="catalog">
        <div class="section-heading reveal">
          <div>
            <p class="eyebrow" id="catalog-ready-label"><span></span> ${x().length} готових розмірів</p>
            <h2>Оберіть розмір,<br />не призначення.</h2>
          </div>
          <p>Порівняйте внутрішні габарити, оберіть кількість і додайте коробку до заявки.</p>
        </div>
        <div class="catalog-toolbar reveal">
          <label class="search-field">
            <span class="sr-only">Пошук</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"></circle><path d="m16 16 4 4"></path></svg>
            <input id="catalog-search" type="search" placeholder="Номер або розмір" autocomplete="off" />
          </label>
          <div class="sort-field">
            <span id="catalog-sort-label">Сортувати</span>
            <div class="catalog-sort" id="catalog-sort" data-value="size">
              <button
                class="catalog-sort__trigger"
                type="button"
                aria-haspopup="listbox"
                aria-expanded="false"
                aria-labelledby="catalog-sort-label catalog-sort-value"
              >
                <span id="catalog-sort-value">Від компактних</span>
                <i aria-hidden="true"></i>
              </button>
              <div class="catalog-sort__menu" role="listbox" aria-labelledby="catalog-sort-label" hidden>
                <button type="button" role="option" data-sort-value="size" aria-selected="true"><span>Від компактних</span><i aria-hidden="true"></i></button>
                <button type="button" role="option" data-sort-value="price" aria-selected="false"><span>За ціною</span><i aria-hidden="true"></i></button>
                <button type="button" role="option" data-sort-value="number" aria-selected="false"><span>За номером</span><i aria-hidden="true"></i></button>
              </div>
            </div>
          </div>
        </div>
        <div class="catalog-meta">
          <p id="catalog-count" aria-live="polite"></p>
        </div>
        <div class="product-grid" id="product-grid" aria-live="polite"></div>
        <div class="catalog-more" id="catalog-more" hidden>
          <button class="button button--ghost" id="catalog-more-button" type="button" aria-expanded="false"></button>
        </div>
      </section>

      <section class="section about-section" id="about">
        <div class="about-layout">
          <div class="about-copy reveal">
            <p class="eyebrow"><span></span> Про ToffiPacks</p>
            <h2>Коробки, які легко<br />підібрати й замовити.</h2>
            <p class="about-copy__lead">
              ToffiPacks виготовляє самозбірні коробки для малого бізнесу, виробництв
              і регулярних великих замовлень. В основі сервісу — точний внутрішній розмір,
              зрозуміла ціна та прямий зв’язок із менеджером.
            </p>
            <div class="about-facts">
              <article>
                <span>01</span>
                <strong>Точний розмір</strong>
                <p>Кожна коробка має чіткі внутрішні габарити, а не умовну категорію товару.</p>
              </article>
              <article>
                <span>02</span>
                <strong>Зрозуміле замовлення</strong>
                <p>Розмір, кількість і кінцева вартість зібрані в одному сценарії.</p>
              </article>
            </div>
          </div>

          <article class="eco-card reveal">
            <div class="eco-card__topline">
              <span class="technical-label">Екологічний підхід</span>
              <span class="eco-card__seal" aria-hidden="true"></span>
            </div>
            <h3>Сертифікована<br />вторинна сировина.</h3>
            <p>
              Використовуємо високоякісний перероблений картон із підтверджувальними
              сертифікатами. Повторне використання сировини зменшує потребу в новому картоні
              та дає матеріалу ще один цикл життя.
            </p>
            <p class="eco-card__note">
              Повторне використання матеріалу допомагає зменшувати кількість відходів без
              зайвих слів і декоративних обіцянок.
            </p>
          </article>
        </div>
      </section>

      <section class="section business-section" id="business">
        <div class="section-heading reveal">
          <div>
            <p class="eyebrow"><span></span> Для бізнесу</p>
            <h2>Від першої партії<br />до великих тиражів.</h2>
          </div>
          <p>Працюємо і з невеликими замовленнями, і з регулярними потребами виробництва. Коробка підлаштовується під задачу, а не навпаки.</p>
        </div>
        <div class="business-grid">
          <article class="business-card reveal">
            <span class="business-card__number">01</span>
            <h3>Малий бізнес</h3>
            <p>Можна почати з невеликої партії, перевірити розмір і поступово збільшувати обсяг замовлення.</p>
          </article>
          <article class="business-card reveal">
            <span class="business-card__number">02</span>
            <h3>Великі тиражі</h3>
            <p>Ціна за штуку однакова для будь-якого тиражу, а постійним клієнтам менеджер призначає персональну.</p>
          </article>
          <article class="business-card business-card--accent reveal">
            <span class="business-card__number">03</span>
            <h3>Під ваш запит</h3>
            <p>Якщо готовий розмір не підходить, залиште потрібні габарити та вимоги — підготуємо коробку під вашу задачу.</p>
            <a class="text-link text-link--light" href="#request">Описати задачу <span>→</span></a>
          </article>
        </div>
      </section>

      <section class="section why-section" id="why">
        <div class="why-heading reveal">
          <p class="eyebrow"><span></span> Чому ToffiPacks</p>
          <h2>Прості умови.<br /><em>Відчутна користь.</em></h2>
          <p>Рішення оцінюємо не гучними словами, а тим, скільки часу, матеріалу й коштів воно заощаджує клієнту.</p>
        </div>
        <div class="why-grid">
          <article class="why-card reveal">
            <span>01</span>
            <h3>Ціна</h3>
            <p>Кінцева вартість за штуку і весь тираж видна ще до заявки.</p>
          </article>
          <article class="why-card reveal">
            <span>02</span>
            <h3>Якість</h3>
            <p>Сертифікована сировина та контроль точності кожного розміру.</p>
          </article>
          <article class="why-card reveal">
            <span>03</span>
            <h3>Доступність</h3>
            <p>Замовлення для малого й великого бізнесу без зайвих кроків.</p>
          </article>
          <article class="why-card why-card--accent reveal">
            <span>04</span>
            <h3>Економія</h3>
            <p>Точний розмір скорочує зайве пакування, а тираж знижує витрати на одиницю.</p>
          </article>
        </div>
      </section>

      <section class="section delivery-section" id="delivery">
        <div class="delivery-layout">
          <div class="delivery-copy reveal">
            <p class="eyebrow eyebrow--light"><span></span> Доставка й оплата</p>
            <h2>Умови відомі<br />до запуску.</h2>
            <p>Менеджер погоджує спосіб доставки, строк і оплату разом із фінальним складом замовлення.</p>
            <a class="button button--gold" href="#request">Залишити заявку</a>
          </div>
          <div class="delivery-list reveal">
            <article>
              <span>01</span>
              <div><h3>Доставка</h3><p>Доставляємо по Києву та Київській області. Формат, адресу й вартість уточнюйте з менеджером.</p></div>
            </article>
            <article>
              <span>02</span>
              <div><h3>Строки</h3><p>Залежать від тиражу та індивідуального розміру. Точну дату називаємо до початку виготовлення.</p></div>
            </article>
            <article>
              <span>03</span>
              <div><h3>Оплата</h3><p>Форму оплати й рахунок погоджуємо разом із підсумковою вартістю до запуску замовлення.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section class="section request-section" id="request">
        <div class="request-copy reveal">
          <p class="eyebrow"><span></span> Кошик</p>
          <h2>Усі потрібні коробки<br />в одному замовленні.</h2>
          <p>
            Додавайте різні розміри, задавайте кількість для кожної позиції
            та одразу бачте загальну вартість.
          </p>
          <div class="cart-summary" id="request-summary" aria-live="polite"></div>
        </div>
        <form class="request-form reveal" id="request-form" novalidate>
          <div class="request-form__head">
            <span class="technical-label">Контактні дані</span>
            <span id="request-account-hint">Гість</span>
          </div>
          <div class="form-grid">
            <label class="field">
              <span>Ім’я *</span>
              <input class="input" name="name" autocomplete="name" required />
            </label>
            <label class="field">
              <span>Телефон *</span>
              <input class="input" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+380..." pattern="[+]?380[0-9]{9}" required />
            </label>
            <label class="field">
              <span>Компанія</span>
              <input class="input" name="company" autocomplete="organization" />
            </label>
          </div>
          <label class="field">
            <span>Коментар</span>
            <textarea class="input textarea" name="comment" rows="4" placeholder="Строк, доставка, особливості замовлення"></textarea>
          </label>
          <label class="checkbox">
            <input name="consent" type="checkbox" required />
            <span>Погоджуюся на обробку введених даних *</span>
          </label>
          <div class="form-status" id="request-status" aria-live="polite"></div>
          <button class="button button--primary button--wide" type="submit">
            Створити заявку
          </button>
        </form>
      </section>

      <section class="section faq-section" id="faq">
        <div class="faq-intro reveal">
          <p class="eyebrow"><span></span> FAQ</p>
          <h2>Коротко про<br />умови замовлення.</h2>
          <p>Доставка, строки, оплата й індивідуальне виготовлення — без прихованих припущень.</p>
        </div>
        <div class="faq-list reveal">
          ${Ue.map((t,e)=>`
                <details${e===0?" open":""}>
                  <summary><span>${i(t.question)}</span><i aria-hidden="true"></i></summary>
                  <p>${i(t.answer)}</p>
                </details>
              `).join("")}
        </div>
      </section>

      <section class="section contacts-section" id="contacts" aria-labelledby="contacts-title">
        <div class="contacts-intro reveal">
          <p class="eyebrow"><span></span> Контакти</p>
          <h2 id="contacts-title">Зв’яжіться<br />з ToffiPacks.</h2>
          <p>Розрахуємо замовлення, підкажемо розмір і погодимо персональну ціну для постійних клієнтів.</p>
        </div>
        <div class="contacts-grid reveal">
          <a class="contact-card" href="${O.phoneHref}">
            <span class="contact-card__label">Телефон</span>
            <strong>${O.phoneLabel}</strong>
            <small>Зателефонувати</small>
          </a>
          <a class="contact-card" href="${O.emailHref}">
            <span class="contact-card__label">Пошта</span>
            <strong>${O.email}</strong>
            <small>Написати листа</small>
          </a>
          <a class="contact-card" href="${O.instagram}" target="_blank" rel="noopener noreferrer">
            <span class="contact-card__label">Instagram</span>
            <strong>@toffipacks</strong>
            <small>Відкрити профіль</small>
          </a>
          <a class="contact-card" href="${O.threads}" target="_blank" rel="noopener noreferrer">
            <span class="contact-card__label">Threads</span>
            <strong>@toffipacks</strong>
            <small>Відкрити профіль</small>
          </a>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-brand">
        <span class="brand__mark brand__mark--large"><img src="./toffipacks-logo.webp" alt="" /></span>
        <div><strong>TOFFIPACKS</strong><p>Самозбірні коробки за точним розміром.</p></div>
      </div>
      <div class="footer-links">
        <a href="#catalog">Розміри</a>
        <a href="#contacts">Контакти</a>
        <a href="#about">Про нас</a>
        <a href="#delivery">Доставка</a>
        <a href="#request">Кошик</a>
        <a href="#account">Кабінет</a>
      </div>
      <div class="footer-meta">
        <address class="footer-contacts">
          <a href="${O.phoneHref}">${O.phoneLabel}</a>
          <a href="${O.emailHref}">${O.email}</a>
          <div class="footer-contacts__social">
            <a href="${O.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="${O.threads}" target="_blank" rel="noopener noreferrer">Threads</a>
          </div>
        </address>
        <p>Самозбірні коробки за точним внутрішнім розміром.</p>
        <span>© 2026 ToffiPacks</span>
      </div>
    </footer>

    ${Ke()}

    <section class="admin-page" id="admin-page" hidden aria-labelledby="admin-title">
      <header class="admin-header">
        <a class="brand" href="#top">
          <span class="brand__mark"><img src="./toffipacks-logo.webp" alt="" /></span>
          <span class="brand__copy"><strong>TOFFIPACKS</strong><small>кабінет менеджера</small></span>
        </a>
        <a class="button button--ghost button--small" href="#top">Повернутися на сайт</a>
      </header>
      <div id="admin-content"></div>
      <dialog class="admin-product-dialog" id="admin-product-dialog" aria-labelledby="admin-product-dialog-title">
        <button class="dialog-close" type="button" data-close-admin-product aria-label="Закрити">×</button>
        <div id="admin-product-editor"></div>
      </dialog>
    </section>

    <section class="account-page" id="account-page" hidden aria-labelledby="account-page-title">
      <header class="admin-header account-header">
        <a class="brand" href="#top">
          <span class="brand__mark"><img src="./toffipacks-logo.webp" alt="" /></span>
          <span class="brand__copy"><strong>TOFFIPACKS</strong><small>особистий кабінет</small></span>
        </a>
        <a class="button button--ghost button--small" href="#top">Повернутися до коробок</a>
      </header>
      <div class="account-page__content" id="account-page-content"></div>
    </section>

    <dialog class="product-dialog" id="product-dialog" aria-labelledby="product-dialog-title">
      <button class="dialog-close" type="button" data-close-dialog aria-label="Закрити">×</button>
      <div id="product-dialog-content"></div>
    </dialog>

    <dialog class="profile-dialog" id="profile-dialog" aria-labelledby="profile-dialog-title">
      <button class="dialog-close" type="button" data-close-profile aria-label="Закрити">×</button>
      <div id="profile-dialog-content"></div>
    </dialog>
  `}Se.innerHTML=Je();function Ze(){const t=document.querySelector("#support-panel"),e=document.querySelector("#support-trigger");!t||!e||!t.hidden||(t.hidden=!1,e.setAttribute("aria-expanded","true"),e.setAttribute("aria-label","Закрити швидку підтримку"),window.requestAnimationFrame(()=>{t.classList.add("is-open"),t.querySelector("[data-support-topic]")?.focus({preventScroll:!0})}))}function At(t=!0){const e=document.querySelector("#support-panel"),a=document.querySelector("#support-trigger");!e||!a||e.hidden||(e.classList.remove("is-open"),a.setAttribute("aria-expanded","false"),a.setAttribute("aria-label","Відкрити швидку підтримку"),window.setTimeout(()=>{e.classList.contains("is-open")||(e.hidden=!0)},240),t&&a.focus({preventScroll:!0}))}function We(t){const e=ve.find(n=>n.id===t),a=document.querySelector("#support-conversation"),s=document.querySelector("#support-panel");!e||!a||!s||(Zt=e.id,window.clearTimeout(Wt),s.classList.add("has-answer","is-thinking"),document.querySelectorAll("[data-support-topic]").forEach(n=>{const r=n.dataset.supportTopic===e.id;n.classList.toggle("is-active",r),n.setAttribute("aria-pressed",String(r))}),a.innerHTML=`
    <div class="support-answer-stage">
      <div class="support-answer-question"><span>${i(e.question)}</span></div>
      <div class="support-message support-message--bot support-message--typing" aria-label="Помічник готує відповідь">
        <i></i><i></i><i></i>
      </div>
    </div>
  `,Wt=window.setTimeout(()=>{Zt===e.id&&(s.classList.remove("is-thinking"),a.innerHTML=`
      <div class="support-answer-stage">
        <div class="support-answer-question"><span>${i(e.question)}</span></div>
        <div class="support-answer-card">
          <span class="support-answer-card__label"><i aria-hidden="true"></i> Відповідь помічника</span>
          <p>${i(e.answer)}</p>
          <a href="${i(e.actionHref)}" data-support-action>${i(e.actionLabel)} <i aria-hidden="true">→</i></a>
        </div>
        <button class="support-answer-back" type="button" data-support-back><span aria-hidden="true">←</span> Обрати інше питання</button>
      </div>
    `)},460))}function Ye(){const t=document.querySelector("#support-panel"),e=document.querySelector("#support-conversation");!t||!e||(window.clearTimeout(Wt),Zt="",t.classList.remove("has-answer","is-thinking"),e.innerHTML=ke(),document.querySelectorAll("[data-support-topic]").forEach(a=>{a.classList.remove("is-active"),a.setAttribute("aria-pressed","false")}),window.setTimeout(()=>document.querySelector("[data-support-topic]")?.focus({preventScroll:!0}),80))}const X=document.querySelector("#product-grid"),Qt=document.querySelector("#catalog-count");function Ge(t){const e=j(),a=Ht(t,e);return`
    <article
      class="product-card${t.id===pt?" is-selected":""}"
      data-product-card="${i(t.id)}"
    >
      <div class="product-card__head">
        <span class="product-card__number">№${i(t.number)}</span>
        ${ze(t.article,"product-card__article")||'<span class="product-card__size-label">внутрішній розмір</span>'}
      </div>
      <div class="product-card__visual">${ie(t,!0)}</div>
      <h3>${D(t.dimensions)}</h3>
      <div class="product-card__prices">
        ${a!==null?`<div class="partner-price"><span>Твоя ціна</span><strong>${q(a)}<small>/шт.</small></strong></div>`:`<div class="product-card__price"><span>Ціна за 1 шт.</span><strong>${q(nt(t))}</strong></div>`}
      </div>
      <span class="button button--card product-card__cta" aria-hidden="true">Детальніше</span>
      <button
        class="product-card__open"
        type="button"
        data-open-product="${i(t.id)}"
        aria-label="Відкрити коробку №${i(t.number)}, ${D(t.dimensions)}"
      ></button>
    </article>
  `}function Xe(t){const e=j(),a=Ut(t,e),s=a*Z;return`
    <div class="product-modal">
      <div class="product-modal__visual">
        <div class="product-modal__labels">
          <span>№${i(t.number)}</span>
        </div>
        <div class="product-modal__drawing">${ie(t,!0)}</div>
        <p>Внутрішній розмір · Д × Ш × В</p>
      </div>
      <div class="product-modal__content">
        <p class="eyebrow"><span></span> Внутрішній розмір</p>
        <h2 id="product-dialog-title">${D(t.dimensions)}</h2>

        <div class="product-modal__rules">
          <div><span>Ціна за прайсом</span><strong>${q(nt(t))} / шт.</strong></div>
          <div><span>${t.article?"Артикул":"Номер"}</span><strong>${i(t.article||`№${t.number}`)}</strong></div>
        </div>

        <div class="quantity-block quantity-block--modal">
          <div class="quantity-block__label">
            <label for="modal-quantity-input">Кількість</label>
            <output id="modal-quantity-output">${Z.toLocaleString("uk-UA")} шт.</output>
          </div>
          <div class="quantity-control">
            <button type="button" data-quantity-step="-100" aria-label="Зменшити кількість на 100">−</button>
            <input id="modal-quantity-input" type="number" min="1" max="${Xt}" value="${Z}" />
            <button type="button" data-quantity-step="100" aria-label="Збільшити кількість на 100">+</button>
          </div>
          <div class="quantity-presets quantity-presets--modal" aria-label="Швидкий вибір кількості">
            ${[100,500,1e3,5e3,1e4,5e4].map(n=>`<button type="button" data-quantity="${n}">${n.toLocaleString("uk-UA")}</button>`).join("")}
          </div>
        </div>

        <div class="product-modal__total" aria-live="polite">
          <div><span id="modal-price-tier">${re(e,t)}</span><strong id="modal-unit-price">${q(a)} / шт.</strong></div>
          <div><span>Весь тираж</span><strong id="modal-total">${q(s)}</strong></div>
        </div>

        <div class="product-modal__actions">
          <button class="button button--primary" type="button" data-product-to-cart>Додати до кошика</button>
        </div>
      </div>
    </div>
  `}function qe(){const t=document.querySelector("#product-dialog");if(!t?.open||!mt)return;const e=x().find(d=>d.id===mt);if(!e)return;const a=j(),s=Ut(e,a),n=t.querySelector("#modal-quantity-input");n&&(n.value=String(Z));const r=t.querySelector("#modal-quantity-output");r&&(r.value=`${Z.toLocaleString("uk-UA")} шт.`);const o=t.querySelector("#modal-price-tier");o&&(o.textContent=re(a,e));const u=t.querySelector("#modal-unit-price");u&&(u.textContent=`${q(s)} / шт.`);const c=t.querySelector("#modal-total");c&&(c.textContent=q(s*Z)),t.querySelectorAll("[data-quantity]").forEach(d=>{d.classList.toggle("is-active",Number(d.dataset.quantity)===Z)})}function zt(t){const e=x().find(n=>n.id===t),a=document.querySelector("#product-dialog"),s=document.querySelector("#product-dialog-content");!e||!a||!s||(mt=e.id,ea(e.id),s.innerHTML=Xe(e),a.classList.remove("is-closing"),typeof a.showModal=="function"?a.showModal():a.setAttribute("open",""),qe())}function It(t){const e=document.querySelector("#product-dialog");if(!e){mt=null;return}const a=()=>{e.classList.remove("is-closing"),e.open&&typeof e.close=="function"?e.close():e.removeAttribute("open"),mt=null};if(!e.open||window.matchMedia("(prefers-reduced-motion: reduce)").matches){a();return}e.classList.contains("is-closing")||(e.classList.add("is-closing"),window.setTimeout(a,230))}function ta(){const t=x(),e=ee.trim().toLocaleLowerCase("uk-UA");return t.filter(s=>{const n=`${s.number} ${s.name} ${D(s.dimensions)}`.toLocaleLowerCase("uk-UA");return!e||n.includes(e)}).sort((s,n)=>Jt==="price"?s.basePrice-n.basePrice:Jt==="number"?s.number.localeCompare(n.number,"uk-UA",{numeric:!0}):Kt(s)-Kt(n))}function pe(t){if(!X)return;const e=new Map;if(X.querySelectorAll("[data-product-card]").forEach(s=>{const n=s.dataset.productCard;n&&e.set(n,s.getBoundingClientRect())}),X.innerHTML=t,X.classList.remove("is-filtering"),ae=!0,window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const a=Array.from(X.querySelectorAll("[data-product-card]"));window.requestAnimationFrame(()=>{a.forEach((s,n)=>{const r=e.get(s.dataset.productCard??""),o=s.getBoundingClientRect();r?s.animate([{transform:`translate(${r.left-o.left}px, ${r.top-o.top}px) scale(0.985)`,opacity:.72},{transform:"translate(0, 0) scale(1)",opacity:1}],{duration:520,delay:n*26,easing:"cubic-bezier(.22,1,.36,1)"}):s.animate([{transform:"translateY(24px) scale(.97)",opacity:0},{transform:"translateY(0) scale(1)",opacity:1}],{duration:460,delay:45+n*42,easing:"cubic-bezier(.22,1,.36,1)"})})})}function C(t=!1){if(!X||!Qt)return;const e=document.querySelector("#catalog-more"),a=document.querySelector("#catalog-more-button");if(t){Qt.textContent="Оновлюємо список…",e&&(e.hidden=!0),ae?X.classList.add("is-filtering"):X.innerHTML=Array.from({length:6},()=>'<div class="product-skeleton" aria-hidden="true"><i></i><i></i><i></i></div>').join("");return}const s=ta();if(Qt.textContent=`${s.length} із ${x().length} розмірів`,!s.length){pe(`
      <div class="empty-state">
        <div class="empty-state__box" aria-hidden="true"></div>
        <h3>Готового розміру немає.</h3>
        <p>Змініть запит або залиште заявку з потрібним розміром.</p>
        <div class="empty-state__actions">
          <a class="button button--primary" href="#request">Описати свій розмір</a>
        </div>
      </div>
    `),e&&(e.hidden=!0);return}const r=window.matchMedia("(max-width: 680px)").matches&&!ee.trim()&&s.length>4,o=r&&!et?s.slice(0,4):s;pe(o.map(Ge).join("")),e&&a&&(e.hidden=!r,a.textContent=et?"Згорнути каталог":`Показати всі ${s.length} розмірів`,a.setAttribute("aria-expanded",String(et)))}function Ae(){window.clearTimeout(ue),C(!0),ue=window.setTimeout(()=>C(!1),ae?150:320)}function B(){W(),qe()}function ea(t){x().some(e=>e.id===t)&&(pt=t,C(!1),B())}function Pt(t){Z=_t(t),B()}function aa(t,e){const a=document.querySelector("#cart-button");if(!t||!a||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const s=t.getBoundingClientRect(),n=a.getBoundingClientRect(),r=document.createElement("div");r.className="cart-flight",r.setAttribute("aria-hidden","true"),r.innerHTML=`<span class="cart-flight__lid"></span><span class="cart-flight__front">№${i(e.number)}</span><span class="cart-flight__side"></span>`,r.style.left=`${s.left+s.width/2-44}px`,r.style.top=`${s.top+s.height/2-28}px`,document.body.append(r);const o=n.left+n.width/2-(s.left+s.width/2),u=n.top+n.height/2-(s.top+s.height/2);r.classList.add("is-closing"),window.setTimeout(()=>{r.animate([{transform:"translate(0, 0) scale(1) rotate(0deg)",opacity:1},{transform:`translate(${o*.28}px, ${u*.2-34}px) scale(.78) rotate(-5deg)`,opacity:1,offset:.34},{transform:`translate(${o}px, ${u}px) scale(.12) rotate(8deg)`,opacity:.25}],{duration:720,easing:"cubic-bezier(.55,.04,.18,1)",fill:"forwards"}).addEventListener("finish",()=>r.remove(),{once:!0})},180)}function sa(t,e,a=null){const s=x().find(u=>u.id===t);if(!s)return;aa(a,s);const n=K(),r=n.find(u=>u.productId===t);r?r.quantity=_t(e):n.push({productId:t,quantity:_t(e)}),v(m.cart,n),W();const o=document.querySelector("#cart-button");o?.classList.remove("is-updated"),o?.offsetWidth,o?.classList.add("is-updated")}function xe(t,e){const a=K(),s=a.find(n=>n.productId===t);s&&(s.quantity=_t(e),v(m.cart,a),W())}function na(t){v(m.cart,K().filter(e=>e.productId!==t)),W()}function ra(t,e){const a=t.reduce((n,r)=>n+r.quantity,0);return`
    <div class="cart-stack-panel">
      <div class="cart-stack" aria-hidden="true">${t.slice(0,6).map((n,r)=>{const o=x().find(d=>d.id===n.productId);if(!o)return"";const u=Math.cbrt(Kt(o)),c=Math.max(128,Math.min(204,116+u*.55));return`
        <span class="cart-stack__box" data-stack-index="${r}" data-stack-width="${Math.round(c)}">
          <span class="cart-stack__lid"></span>
          <span class="cart-stack__front">
            <i>№${i(o.number)}</i>
            <b></b>
          </span>
          <span class="cart-stack__side"></span>
        </span>
      `}).join("")}</div>
      <div class="cart-stack-panel__copy">
        <span class="technical-label">Одне замовлення</span>
        <strong>${Qe(t.length)}</strong>
        <p>Кількість і ціна кожного розміру рахуються окремо.</p>
        <div class="cart-stack-panel__meta">
          <span><small>Загальний тираж</small><b>${a.toLocaleString("uk-UA")} шт.</b></span>
          <span><small>Сума кошика</small><b>${q(e)}</b></span>
        </div>
      </div>
    </div>
  `}function W(){const t=document.querySelector("#request-summary"),e=document.querySelector("#cart-count"),a=document.querySelector('#request-form button[type="submit"]'),s=K(),n=j();if(e&&(e.textContent=String(s.length)),a&&(a.disabled=s.length===0),!t)return;if(!s.length){t.innerHTML=`
      <div class="cart-empty">
        <div class="cart-empty__visual" aria-hidden="true">
          <svg viewBox="0 0 132 92" fill="none">
            <path class="cart-empty__lid" d="M20 34 53 14h58L78 34H20Z" />
            <path class="cart-empty__front" d="M20 34h58v40H20V34Z" />
            <path class="cart-empty__side" d="m78 34 33-20v40L78 74V34Z" />
            <path d="M20 34h58m0 0 33-20M78 34v40M20 74h58l33-20V14H53L20 34v40Z" />
            <path class="cart-empty__fold" d="m20 34 30 12 28-12" />
            <circle cx="110" cy="71" r="15" />
            <path class="cart-empty__plus" d="M110 64v14m-7-7h14" />
          </svg>
        </div>
        <strong>Кошик порожній</strong>
        <p>Оберіть розмір і додайте потрібну кількість коробок.</p>
        <a class="button button--ghost button--small" href="#catalog">Обрати коробки</a>
      </div>
    `;return}let r=0;const o=s.map(u=>{const c=x().find(h=>h.id===u.productId);if(!c)return"";const d=Ut(c,n),l=d*u.quantity;return r+=l,`
        <article class="cart-item">
          <div class="cart-item__index">№${i(c.number)}</div>
          <div class="cart-item__info">
            <strong>${D(c.dimensions)}</strong>
            <span>${dt(c.article)?`${i(dt(c.article))} · `:""}${q(d)} / шт.</span>
          </div>
          <label class="cart-item__quantity">
            <span>Кількість</span>
            <div class="cart-item__quantity-control">
              <button type="button" data-cart-step="-100" data-cart-product="${i(c.id)}" aria-label="Зменшити кількість коробки №${i(c.number)} на 100">−</button>
              <input class="input" type="number" min="1" max="${Xt}" value="${u.quantity}" data-cart-quantity="${i(c.id)}" />
              <button type="button" data-cart-step="100" data-cart-product="${i(c.id)}" aria-label="Збільшити кількість коробки №${i(c.number)} на 100">+</button>
            </div>
          </label>
          <div class="cart-item__total">
            <span>Сума</span>
            <strong>${q(l)}</strong>
          </div>
          <div class="cart-item__actions">
            <button class="cart-item__edit" type="button" data-edit-cart="${i(c.id)}" aria-label="Змінити коробку №${i(c.number)}">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m13.8 3.2 3 3L7.4 15.6l-4 .8.8-4 9.6-9.2Z"/><path d="m11.9 5.1 3 3"/></svg>
            </button>
            <button class="cart-item__remove" type="button" data-remove-cart="${i(c.id)}" aria-label="Прибрати коробку №${i(c.number)} з кошика">×</button>
          </div>
        </article>
      `}).join("");t.innerHTML=`
    ${ra(s,r)}
    <div class="cart-list">${o}</div>
    <div class="cart-summary__total">
      <span>${Mt(s.length)}</span>
      <div><small>Загальна вартість</small><strong>${q(r)}</strong></div>
    </div>
    <div class="cart-summary__actions">
      <a class="cart-continue" href="#catalog">+ Додати ще один розмір</a>
      <button type="button" data-clear-cart>Очистити кошик</button>
    </div>
  `,t.querySelectorAll("[data-stack-index]").forEach(u=>{u.style.setProperty("--stack-index",u.dataset.stackIndex??"0"),u.style.setProperty("--stack-width",`${u.dataset.stackWidth??0}px`)})}function ia(t){const e=U().find(r=>r.id===t);if(!e)return;const a=new Set(x().map(r=>r.id)),s=e.items.filter(r=>a.has(r.productId)).map(r=>({productId:r.productId,quantity:_t(r.quantity)}));if(!s.length)return;const n=K().filter(r=>!s.some(o=>o.productId===r.productId));v(m.cart,[...n,...s]),W(),window.location.hash="request",window.setTimeout(()=>document.querySelector("#request")?.scrollIntoView({behavior:"smooth",block:"start"}),80)}function F(){const t=document.querySelector("#account-button"),e=j();if(!t)return;t.textContent=e?e.name.split(" ")[0]:"Кабінет",t.classList.toggle("is-signed-in",!!e);const a=document.querySelector("#request-account-hint");a&&(a.textContent=e?e.name:"Гість");const s=document.querySelector("#request-form");if(s&&e){const n=(r,o)=>{const u=s.elements.namedItem(r);u instanceof HTMLInputElement&&!u.value&&(u.value=o)};n("name",e.name),n("phone",e.phone),n("company",e.company)}W()}function oa(){const t=j();if(t){const e=U().filter(c=>c.accountId===t.id).slice().reverse(),a=e.filter(c=>c.status!=="Закрита").length,s=e.reduce((c,d)=>c+d.total,0),n=t.name.split(/\s+/).filter(Boolean).slice(0,2).map(c=>c[0]).join("").toLocaleUpperCase("uk-UA"),r=x().flatMap(c=>{const d=Ht(c,t);return d===null?[]:[{product:c,price:d}]}),o=r.length,u=o>0;return`
      <div class="account-dashboard">
        <section class="account-dashboard__hero">
          <div class="account-identity">
            <span class="account-avatar">${i(n||"TP")}</span>
            <div>
              <p class="eyebrow eyebrow--light"><span></span> Особистий кабінет</p>
              <h1 id="account-page-title">${i(t.name)}</h1>
              <p>${i(t.phone)}${t.company?` · ${i(t.company)}`:""}</p>
            </div>
          </div>
          <div class="account-dashboard__hero-actions">
            <span class="account-client-badge">${t.partner?"Постійний клієнт":"Новий клієнт"}</span>
            <button class="account-logout" type="button" id="logout-button">Вийти</button>
          </div>
          <div class="account-price-card${u?" is-partner":""}">
            <span>Ваші ціни</span>
            <strong>${u?"Персональні ціни активні":"Стандартні ціни"}</strong>
            <p>${u?`Окремі ціни застосовано для ${o} розмірів у каталозі та кошику.`:"Усі суми показані одразу в кінцевому вигляді."}</p>
          </div>
        </section>

        <div class="account-kpis">
          <article><span>Усі заявки</span><strong>${e.length}</strong><small>оформлено</small></article>
          <article><span>Активні</span><strong>${a}</strong><small>потребують уваги</small></article>
          <article><span>Сума заявок</span><strong>${q(s)}</strong><small>загальна вартість</small></article>
        </div>

        <section class="account-personal-prices${u?" is-active":""}">
          <div class="account-personal-prices__head">
            <div>
              <p class="eyebrow"><span></span> Ваш персональний прайс</p>
              <h2>${u?"Ціни, доступні тільки вам.":"Персональні ціни ще не налаштовані."}</h2>
            </div>
            <p>${u?"Менеджер задає кінцеву ціну окремо для кожного розміру. Вона автоматично використовується в усіх розрахунках після входу.":"Після узгодження менеджер додасть індивідуальні ціни для потрібних коробок."}</p>
          </div>
          ${u?`<div class="account-personal-prices__grid">
                  ${r.map(({product:c,price:d},l)=>`
                        <button type="button" data-account-price-product="${i(c.id)}">
                          <span class="account-personal-prices__index">${String(l+1).padStart(2,"0")}</span>
                          <span class="account-personal-prices__product"><strong>№${i(c.number)}</strong><small>${D(c.dimensions)}</small></span>
                          <span class="account-personal-prices__value"><strong>${q(d)}</strong><small>за 1 шт.</small></span>
                          <i aria-hidden="true">→</i>
                        </button>
                      `).join("")}
                </div>`:'<a class="button button--ghost" href="#catalog">Переглянути звичайні ціни</a>'}
        </section>

        <div class="account-dashboard__grid">
          <section class="account-orders-panel">
            <div class="account-panel-heading">
              <div><p class="eyebrow"><span></span> Історія</p><h2>Мої заявки</h2></div>
              <a class="text-link" href="#request">Нова заявка <span>→</span></a>
            </div>
            <div class="account-order-list">
              ${e.length?e.map(c=>{const d=c.items.reduce((l,h)=>l+h.quantity,0);return`
                          <article class="account-order">
                            <div class="account-order__main">
                              <span>${i(c.id)}</span>
                              <strong>${Mt(c.items.length)}</strong>
                              <small>${d.toLocaleString("uk-UA")} шт. загалом</small>
                            </div>
                            <div class="account-order__price"><strong>${q(c.total)}</strong><small>загальна сума</small></div>
                            <div class="account-order__meta"><span>${i(c.status)}</span><time datetime="${c.createdAt}">${new Date(c.createdAt).toLocaleDateString("uk-UA")}</time></div>
                            <div class="account-order__items">
                              ${c.items.map(l=>`<span><b>№${i(l.productNumber)}</b>${l.productArticle?` ${i(dt(l.productArticle))}`:""} · ${D(l.dimensions)} · ${l.quantity.toLocaleString("uk-UA")} шт.</span>`).join("")}
                            </div>
                            ${Yt(c)}
                            <button class="account-order__repeat" type="button" data-repeat-order="${i(c.id)}">Повторити замовлення</button>
                          </article>
                        `}).join(""):'<div class="account-empty"><strong>Заявок ще немає.</strong><p>Оберіть розмір, вкажіть кількість і збережіть першу заявку.</p><a class="button button--primary" href="#catalog">До каталогу</a></div>'}
            </div>
          </section>

          <aside class="account-sidebar">
            <article class="account-profile-card">
              <div><p class="technical-label">Профіль</p><button class="text-link" type="button" data-edit-profile>Дані клієнта</button></div>
              <dl>
                <div><dt>Телефон</dt><dd>${i(t.phone)}</dd></div>
                <div><dt>Компанія</dt><dd>${i(t.company||"Не вказано")}</dd></div>
                <div><dt>Статус</dt><dd>${t.partner?"Постійний клієнт":"Новий клієнт"}</dd></div>
              </dl>
              ${t.role==="admin"?'<a class="button button--ghost button--wide" href="#admin">Відкрити адмінку</a>':""}
            </article>
          </aside>
        </div>
      </div>
    `}return`
    <div class="auth-layout">
      <div class="auth-intro">
        <p class="eyebrow"><span></span> Кабінет ToffiPacks</p>
        <h1 id="account-page-title">Увійдіть за номером телефону.</h1>
        <p>Постійним клієнтам менеджер може налаштувати окрему персональну ціну для кожної коробки.</p>
      </div>
      <div class="auth-forms">
        <div class="auth-tabs" role="tablist">
          <button class="is-active" type="button" role="tab" aria-selected="true" data-auth-tab="login">Вхід</button>
          <button type="button" role="tab" aria-selected="false" data-auth-tab="register">Реєстрація</button>
        </div>
        <form id="login-form" class="auth-form" data-auth-panel="login" novalidate>
          <label class="field"><span>Телефон</span><input class="input" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+380..." pattern="[+]?380[0-9]{9}" required /></label>
          <label class="field"><span>Пароль</span><input class="input" name="password" type="password" required /></label>
          <div class="form-status" data-auth-status aria-live="polite"></div>
          <button class="button button--primary button--wide" type="submit">Увійти</button>
        </form>
        <form id="register-form" class="auth-form" data-auth-panel="register" hidden novalidate>
          <div class="form-grid">
            <label class="field"><span>Ім’я *</span><input class="input" name="name" required /></label>
            <label class="field"><span>Телефон *</span><input class="input" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+380..." pattern="[+]?380[0-9]{9}" required /></label>
          </div>
          <label class="field"><span>Компанія</span><input class="input" name="company" /></label>
          <label class="field"><span>Пароль, від 8 символів *</span><input class="input" name="password" type="password" minlength="8" required /></label>
          <div class="form-status" data-auth-status aria-live="polite"></div>
          <button class="button button--primary button--wide" type="submit">Створити акаунт</button>
        </form>
      </div>
    </div>
  `}function R(){const t=document.querySelector("#account-page-content");t&&(t.innerHTML=oa())}function ca(t){return`
    <div class="profile-editor">
      <p class="eyebrow"><span></span> Дані клієнта</p>
      <h2 id="profile-dialog-title">Оновити профіль.</h2>
      <p>Телефон використовується для входу та зв’язку щодо заявки.</p>
      <form id="profile-form" novalidate>
        <label class="field"><span>Ім’я *</span><input class="input" name="name" value="${i(t.name)}" autocomplete="name" required /></label>
        <label class="field"><span>Телефон *</span><input class="input" name="phone" type="tel" inputmode="tel" autocomplete="tel" value="${i(t.phone)}" pattern="[+]?380[0-9]{9}" required /></label>
        <label class="field"><span>Компанія</span><input class="input" name="company" value="${i(t.company)}" autocomplete="organization" /></label>
        <label class="field"><span>Новий пароль</span><input class="input" name="password" type="password" minlength="8" maxlength="200" autocomplete="new-password" placeholder="Залиште порожнім, щоб не змінювати" /></label>
        <label class="field"><span>Поточний пароль</span><input class="input" name="currentPassword" type="password" maxlength="200" autocomplete="current-password" placeholder="Потрібен для зміни телефону або пароля" /></label>
        <div class="form-status" data-profile-status aria-live="polite"></div>
        <div class="profile-editor__actions">
          <button class="button button--ghost" type="button" data-close-profile>Скасувати</button>
          <button class="button button--primary" type="submit">Зберегти дані</button>
        </div>
      </form>
    </div>
  `}function da(){const t=j(),e=document.querySelector("#profile-dialog"),a=document.querySelector("#profile-dialog-content");!t||!e||!a||(a.innerHTML=ca(t),typeof e.showModal=="function"?e.showModal():e.setAttribute("open",""),a.querySelector('input[name="name"]')?.focus())}async function la(t){t.classList.add("was-validated");const e=t.querySelector("[data-profile-status]");if(!t.reportValidity()){e&&(e.className="form-status is-error",e.textContent="Перевірте ім’я, телефон і новий пароль.");return}const a=j();if(!a)return;const s=new FormData(t),n=St(String(s.get("phone")??"")),r=H();if(r.some(l=>l.id!==a.id&&tt(l.phone)===tt(n))){e&&(e.className="form-status is-error",e.textContent="Акаунт із таким номером уже існує.");return}const o=String(s.get("password")??""),u=String(s.get("currentPassword")??""),c=!!o||tt(n)!==tt(a.phone);if(c&&!u){e&&(e.className="form-status is-error",e.textContent="Щоб змінити телефон або пароль, вкажіть поточний пароль.");return}if(!k&&c&&a.password!==u){e&&(e.className="form-status is-error",e.textContent="Поточний пароль невірний.");return}if(k){try{const l=await _.updateMe({name:String(s.get("name")??"").trim(),phone:n,company:String(s.get("company")??"").trim(),...o?{password:o}:{},...c?{currentPassword:u}:{}});qt(l),document.querySelector("#profile-dialog")?.close(),F(),R(),B(),C(!1)}catch(l){e&&(e.className="form-status is-error",e.textContent=E(l,"Не вдалося оновити профіль."))}return}const d=r.map(l=>l.id===a.id?{...l,name:String(s.get("name")??"").trim(),phone:n,company:String(s.get("company")??"").trim(),password:o||l.password}:l);v(m.accounts,d),document.querySelector("#profile-dialog")?.close(),F(),R(),B(),C(!1)}function Dt(t,e,a){const s=t.querySelector("[data-auth-status]");s&&(s.textContent=e,s.className=`form-status is-${a}`)}function E(t,e){return t instanceof wt?t.message:e}function ua(t,e){const a=tt(t),s=H().find(n=>tt(n.phone)===a&&n.password===e);return s?(localStorage.setItem(m.session,s.id),s):null}async function me(t,e=!1){if(t.classList.add("was-validated"),!t.reportValidity())return;const a=new FormData(t);let s=null;if(k)try{const n=await _.login(String(a.get("phone")??""),String(a.get("password")??""));e&&n.role!=="admin"?st():(s=qt(n),await Et())}catch(n){Dt(t,E(n,"Сервер авторизації недоступний."),"error");return}else s=ua(String(a.get("phone")??""),String(a.get("password")??""));if(!s||e&&s.role!=="admin"){Dt(t,e?"Потрібен акаунт менеджера.":"Невірний телефон або пароль.","error");return}F(),B(),C(!1),e?y():(R(),window.location.hash="account")}async function pa(t){if(t.classList.add("was-validated"),!t.reportValidity())return;const e=new FormData(t),a=St(String(e.get("phone")??""));if(k){try{const r=await _.register({name:String(e.get("name")??"").trim(),phone:a,company:String(e.get("company")??"").trim(),password:String(e.get("password")??"")});qt(r),v(m.orders,[]),F(),B(),C(!1),R(),window.location.hash="account"}catch(r){Dt(t,E(r,"Не вдалося створити акаунт."),"error")}return}const s=H();if(s.some(r=>tt(r.phone)===tt(a))){Dt(t,"Акаунт із таким номером уже існує.","error");return}const n={id:`account-${Date.now().toString(36)}`,name:String(e.get("name")??"").trim(),phone:a,company:String(e.get("company")??"").trim(),password:String(e.get("password")??""),role:"client",partner:!1,fixedMarkup:0,productPrices:{},createdAt:new Date().toISOString()};s.push(n),v(m.accounts,s),localStorage.setItem(m.session,n.id),F(),B(),C(!1),R(),window.location.hash="account"}async function ma(t){const e=document.querySelector("#request-status"),a=K();if(!a.length){e&&(e.className="form-status is-error",e.textContent="Додайте хоча б одну коробку до кошика.");return}if(t.classList.add("was-validated"),!t.reportValidity()){e&&(e.className="form-status is-error",e.textContent="Перевірте обов’язкові поля та згоду.");return}const s=new FormData(t),n=j(),r=St(String(s.get("phone")??"")),o=n??H().find(f=>St(f.phone)===r),u=a.flatMap(f=>{const b=x().find(V=>V.id===f.productId);if(!b)return[];const L=Ut(b,n);return[{productId:b.id,productNumber:b.number,productArticle:b.article,dimensions:b.dimensions,quantity:f.quantity,unitPrice:L,total:L*f.quantity,priceType:re(n,b)}]}),c=u.reduce((f,b)=>f+b.total,0);if(k){const f=t.querySelector('button[type="submit"]');f&&(f.disabled=!0,f.dataset.originalText=f.textContent??"",f.textContent="Зберігаємо заявку…");try{const b=await _.createOrder({customerName:String(s.get("name")??"").trim(),phone:r,company:String(s.get("company")??"").trim(),comment:String(s.get("comment")??"").trim(),items:a.map(L=>({productId:L.productId,quantity:L.quantity}))});v(m.orders,[...U().filter(L=>L.id!==b.id),b]),v(m.cart,[]),W(),R(),e&&(e.className="form-status is-success",e.innerHTML=`<strong>Заявку ${i(b.id)} створено.</strong><span>${Mt(b.items.length)} на суму ${q(b.total)}. Менеджер побачить її в адмінці.</span>${Yt(b,!0)}`)}catch(b){e&&(e.className="form-status is-error",e.textContent=E(b,"Не вдалося передати заявку на сервер."))}finally{f&&(f.disabled=!1,f.textContent=f.dataset.originalText||"Надіслати заявку",f.focus())}return}const d=new Date().toISOString(),l={id:`TP-${Date.now().toString(36).toUpperCase()}`,createdAt:d,customerName:String(s.get("name")??"").trim(),phone:r,company:String(s.get("company")??"").trim(),comment:String(s.get("comment")??"").trim(),items:u,total:c,accountId:o?.id,status:"Нова",statusHistory:[{status:"Нова",at:d}]},h=U();h.push(l),v(m.orders,h),v(m.cart,[]),W(),R(),e&&(e.className="form-status is-success",e.innerHTML=`<strong>Заявку ${i(l.id)} створено.</strong><span>${Mt(l.items.length)} на суму ${q(l.total)}. Номер можна повідомити менеджеру.</span>${Yt(l,!0)}`),t.querySelector('button[type="submit"]')?.focus()}const Le=["Нова","У роботі","Уточнення","Підтверджена","Закрита"],fe=["Отримано","Уточнення","Підтверджено","Готово"];function fa(t){return t==="Закрита"?3:t==="Підтверджена"?2:t==="Уточнення"?1:0}function Yt(t,e=!1){const a=fa(t.status);return`
    <div class="order-progress${e?" order-progress--compact":""}" aria-label="Статус заявки: ${i(fe[a])}">
      ${fe.map((s,n)=>`
        <div class="order-progress__step${n<a?" is-complete":""}${n===a?" is-current":""}">
          <span aria-hidden="true">${n<a?'<svg viewBox="0 0 16 16"><path d="m3 8 3 3 7-7" /></svg>':String(n+1).padStart(2,"0")}</span>
          <strong>${s}</strong>
        </div>
      `).join("")}
    </div>
  `}function Ot(t){return t==="Нова"?"is-new":t==="У роботі"?"is-progress":t==="Уточнення"?"is-clarifying":t==="Підтверджена"?"is-confirmed":"is-closed"}function Pe(t){return`
    <div class="order-status-control ${Ot(t.status)}" data-order-status-control>
      <button class="order-status-control__trigger" type="button" data-order-status-trigger aria-haspopup="listbox" aria-expanded="false">
        <span class="order-status-control__dot" aria-hidden="true"></span>
        <span>${i(t.status)}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
      </button>
      <div class="order-status-control__menu" role="listbox" aria-label="Статус заявки ${i(t.id)}" hidden>
        ${Le.map(e=>`
            <button class="${Ot(e)}" type="button" role="option" aria-selected="${e===t.status}" data-order-status-option="${i(e)}" data-order-id="${i(t.id)}">
              <span class="order-status-control__dot" aria-hidden="true"></span>
              <span>${i(e)}</span>
              ${e===t.status?'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8 3 3 7-7" /></svg>':""}
            </button>
          `).join("")}
      </div>
    </div>
  `}function vt(t){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${s}`}function yt(t){const[e,a,s]=t.split("-").map(Number);return new Date(e,Math.max(0,(a||1)-1),s||1,12)}function rt(t){return yt(t).toLocaleDateString("uk-UA",{day:"2-digit",month:"2-digit",year:"numeric"})}function Te(t=!1){const a=vt(new Date),n=yt(bt||S||a),r=new Date(n.getFullYear(),n.getMonth(),1,12);bt=vt(r);const o=(r.getDay()+6)%7,u=new Date(r);u.setDate(r.getDate()-o);const c=Array.from({length:42},(L,V)=>{const Q=new Date(u);Q.setDate(u.getDate()+V);const M=vt(Q),z=Q.getMonth()!==r.getMonth(),G=M===S,gt=M===A,ht=G||gt,xt=!!(S&&A&&M>S&&M<A);return`<button class="${[z?"is-outside":"",xt?"is-in-range":"",G?"is-range-start":"",gt?"is-range-end":"",ht?"is-selected":"",M===a?"is-today":""].filter(Boolean).join(" ")}" type="button" data-calendar-date="${M}" aria-label="${Q.toLocaleDateString("uk-UA",{day:"numeric",month:"long",year:"numeric"})}" aria-pressed="${ht}">${Q.getDate()}</button>`}).join(""),d=S?A&&A!==S?`${rt(S)} — ${rt(A)}`:rt(S):"Усі дати",l=S&&A?Math.round((yt(A).getTime()-yt(S).getTime())/864e5)+1:0,h=S?A?l===1?"Обрано один день":`Обрано ${l} дн.`:"Тепер оберіть кінець":"Оберіть початок",f=S?A?`${rt(S)} — ${rt(A)}`:`Початок: ${rt(S)}`:"Перший клік — початкова дата",b=r.toLocaleDateString("uk-UA",{month:"long",year:"numeric"});return`
    <div class="admin-calendar${t?" is-open":""}" data-admin-calendar>
      <button class="admin-calendar__trigger" type="button" data-calendar-trigger aria-haspopup="dialog" aria-expanded="${t}">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2v3m10-3v3M3 8h14M4 4h12a1 1 0 0 1 1 1v12H3V5a1 1 0 0 1 1-1Z" /></svg>
        <span><small>Період заявок</small><strong>${i(d)}</strong></span>
        <svg class="admin-calendar__chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
      </button>
      <div class="admin-calendar__popover" role="dialog" aria-label="Оберіть період заявок"${t?"":" hidden"}>
        <div class="admin-calendar__head">
          <strong>${i(b)}</strong>
          <div>
            <button type="button" data-calendar-month="-1" aria-label="Попередній місяць"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m10 3-5 5 5 5" /></svg></button>
            <button type="button" data-calendar-month="1" aria-label="Наступний місяць"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg></button>
          </div>
        </div>
        <div class="admin-calendar__range-state${S&&!A?" is-pending":""}" aria-live="polite">
          <span aria-hidden="true">${S&&A?"✓":S?"2":"1"}</span>
          <div><strong>${i(h)}</strong><small>${i(f)}</small></div>
        </div>
        <div class="admin-calendar__weekdays" aria-hidden="true">${["Пн","Вт","Ср","Чт","Пт","Сб","Нд"].map(L=>`<span>${L}</span>`).join("")}</div>
        <div class="admin-calendar__days">${c}</div>
        <div class="admin-calendar__footer">
          <button type="button" data-calendar-clear${S?"":" disabled"}>Очистити</button>
          <small>Дати включно</small>
        </div>
      </div>
    </div>
  `}function ga(){return window.location.hash==="#admin-orders"?"orders":window.location.hash==="#admin-clients"?"clients":window.location.hash==="#admin-products"?"products":"overview"}function ha(t,e,a,s){return[{view:"overview",href:"#admin",label:"Огляд"},{view:"orders",href:"#admin-orders",label:"Замовлення",count:e},{view:"clients",href:"#admin-clients",label:"Клієнти",count:a},{view:"products",href:"#admin-products",label:"Товари",count:s}].map((r,o)=>`
        <a class="admin-nav__link${t===r.view?" is-active":""}" href="${r.href}"${t===r.view?' aria-current="page"':""}>
          <span>${String(o+1).padStart(2,"0")}</span>
          <strong>${r.label}</strong>
          ${r.count===void 0?"":`<b>${r.count}</b>`}
        </a>
      `).join("")}function ba(t,e,a){const s=U(),n=H().filter(u=>u.role==="client"),r=T().length,o=w?`<div class="admin-notice" role="status"><span>Готово</span><p>${i(w)}</p></div>`:"";return w="",`
    <div class="admin-workspace">
      <aside class="admin-sidebar-nav">
        <div class="admin-sidebar-nav__head">
          <span class="technical-label">ToffiPacks / Control</span>
          <h2>Управління</h2>
          <p>Замовлення, клієнти й каталог в одному кабінеті.</p>
        </div>
        <nav class="admin-nav" aria-label="Розділи адмінки">
          ${ha(e,s.length,n.length,r)}
        </nav>
        <div class="admin-sidebar-nav__footer">
          <span>Ви увійшли як</span>
          <strong>${i(t.name)}</strong>
          <small>${i(t.phone)}</small>
          <button class="text-link" id="admin-logout" type="button">Вийти</button>
        </div>
      </aside>
      <main class="admin-main">
        ${o}
        ${a}
      </main>
    </div>
  `}function va(t){const e=`${t.id} ${t.customerName} ${t.phone} ${t.company}`.toLocaleLowerCase("uk-UA");return`
    <article class="order-card" data-admin-order data-status="${i(t.status)}" data-date="${t.createdAt.slice(0,10)}" data-search="${i(e)}">
      <div class="order-card__top">
        <div><span>${i(t.id)}</span><strong>${i(t.customerName)}</strong></div>
        ${Pe(t)}
      </div>
      <div class="order-card__grid">
        <div><span>Контакт</span><a href="tel:${i(t.phone)}">${i(t.phone)}</a><small>Телефон клієнта</small></div>
        <div><span>Позицій</span><strong>${t.items.length}</strong><small>${t.items.reduce((a,s)=>a+s.quantity,0).toLocaleString("uk-UA")} шт. загалом</small></div>
        <div><span>Сума</span><strong>${q(t.total)}</strong><small>кінцева вартість</small></div>
      </div>
      <div class="order-card__items">
        ${t.items.map(a=>`
              <div>
                <span>№${i(a.productNumber)}${a.productArticle?` · ${i(dt(a.productArticle))}`:""}</span>
                <strong>${D(a.dimensions)}</strong>
                <small>${a.quantity.toLocaleString("uk-UA")} шт. · ${q(a.unitPrice)} / шт.</small>
                <b>${q(a.total)}</b>
              </div>
            `).join("")}
      </div>
      ${t.company||t.comment?`<p class="order-card__comment">${i(t.company)}${t.company&&t.comment?" · ":""}${i(t.comment)}</p>`:""}
      <div class="order-status-history" aria-label="Історія статусів">
        <span>Історія</span>
        <div>
          ${(t.statusHistory??[{status:t.status,at:t.createdAt}]).slice().reverse().slice(0,5).map(a=>`<p><strong>${i(a.status)}</strong><time datetime="${i(a.at)}">${new Date(a.at).toLocaleString("uk-UA")}</time></p>`).join("")}
        </div>
      </div>
      <label class="order-card__manager-note">
        <span>Нотатка менеджера</span>
        <textarea data-order-note="${i(t.id)}" rows="2" placeholder="Домовленості після дзвінка, дата або деталі">${i(t.managerNote??"")}</textarea>
      </label>
      <div class="order-card__footer">
        <time datetime="${t.createdAt}">${new Date(t.createdAt).toLocaleString("uk-UA")}</time>
        <button type="button" data-delete-order="${i(t.id)}">
          <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 5h12M7 2h4l1 3H6l1-3Zm-2 3 1 11h6l1-11M8 8v5m3-5v5" /></svg>
          Видалити заявку
        </button>
      </div>
    </article>
  `}function ya(t){const e=`${t.id} ${t.customerName} ${t.phone} ${t.company}`.toLocaleLowerCase("uk-UA"),a=t.items.reduce((s,n)=>s+n.quantity,0);return`
    <article
      class="kanban-card ${Ot(t.status)}"
      draggable="true"
      data-kanban-card
      data-admin-order
      data-order-id="${i(t.id)}"
      data-status="${i(t.status)}"
      data-date="${t.createdAt.slice(0,10)}"
      data-search="${i(e)}"
    >
      <div class="kanban-card__top">
        <span>${i(t.id)}</span>
        <time datetime="${t.createdAt}">${new Date(t.createdAt).toLocaleDateString("uk-UA",{day:"2-digit",month:"short"})}</time>
      </div>
      <div class="kanban-card__client">
        <strong>${i(t.customerName)}</strong>
        <a href="tel:${i(t.phone)}">${i(t.phone)}</a>
        ${t.company?`<small>${i(t.company)}</small>`:""}
      </div>
      <div class="kanban-card__summary">
        <span><b>${t.items.length}</b> поз.</span>
        <span><b>${a.toLocaleString("uk-UA")}</b> шт.</span>
        <strong>${q(t.total)}</strong>
      </div>
      ${Pe(t)}
      <details class="kanban-card__details">
        <summary>Склад і нотатки <span aria-hidden="true">+</span></summary>
        <div class="kanban-card__items">
          ${t.items.map(s=>`<p><span>№${i(s.productNumber)}${s.productArticle?` · ${i(dt(s.productArticle))}`:""} · ${D(s.dimensions)}</span><strong>${s.quantity.toLocaleString("uk-UA")} шт.</strong></p>`).join("")}
        </div>
        ${t.comment?`<p class="kanban-card__comment">${i(t.comment)}</p>`:""}
        <label class="kanban-card__note">
          <span>Нотатка менеджера</span>
          <textarea data-order-note="${i(t.id)}" rows="2" placeholder="Домовленості після дзвінка">${i(t.managerNote??"")}</textarea>
        </label>
        <div class="kanban-card__history">
          ${(t.statusHistory??[{status:t.status,at:t.createdAt}]).slice(-3).reverse().map(s=>`<span><b>${i(s.status)}</b><time datetime="${i(s.at)}">${new Date(s.at).toLocaleString("uk-UA")}</time></span>`).join("")}
        </div>
        <button class="kanban-card__delete" type="button" data-delete-order="${i(t.id)}">Видалити заявку</button>
      </details>
    </article>
  `}function $a(t,e){const a=e.filter(s=>s.status===t);return`
    <section class="kanban-column ${Ot(t)}" data-kanban-column data-kanban-status="${i(t)}">
      <header class="kanban-column__head">
        <span class="kanban-column__dot" aria-hidden="true"></span>
        <strong>${i(t)}</strong>
        <b data-kanban-count>${a.length}</b>
      </header>
      <div class="kanban-column__body">
        ${a.map(ya).join("")}
        <div class="kanban-column__empty"><span aria-hidden="true">+</span><p>Перетягніть заявку сюди</p></div>
      </div>
    </section>
  `}function wa(t,e){const a=t.filter(o=>o.status!=="Закрита").length,s=t.reduce((o,u)=>o+u.total,0),n=x().length,r=t.slice(0,3);return`
    <div class="admin-page-heading admin-page-heading--overview">
      <div><p class="eyebrow"><span></span> Панель керування</p><h1 id="admin-title">Все важливе<br />на одному екрані.</h1></div>
      <p>Швидкий стан каталогу, заявок і клієнтів. Детальна робота винесена в окремі розділи.</p>
    </div>
    <div class="admin-stats admin-stats--large">
      <article><span>Усі заявки</span><strong>${t.length}</strong><small>${a} потребують уваги</small></article>
      <article><span>Оборот заявок</span><strong>${q(s)}</strong><small>сума збережених розрахунків</small></article>
      <article><span>Клієнти</span><strong>${e.length}</strong><small>${e.filter(o=>o.partner).length} постійних</small></article>
      <article><span>Товари на сайті</span><strong>${n}</strong><small>${T().length-n} приховано</small></article>
    </div>
    <section class="admin-quick-grid" aria-label="Швидкі дії">
      <a href="#admin-orders"><span>01</span><h2>Замовлення</h2><p>Змінюйте статус, телефонуйте клієнту й дивіться склад заявки.</p><b>Відкрити →</b></a>
      <a href="#admin-products"><span>02</span><h2>Каталог</h2><p>Додавайте коробки, редагуйте розміри, ціни та видимість.</p><b>Керувати →</b></a>
      <a href="#admin-clients"><span>03</span><h2>Клієнти</h2><p>Активуйте постійного клієнта та його персональні умови.</p><b>Переглянути →</b></a>
    </section>
    <section class="admin-backup-panel">
      <div><span class="technical-label">Локальна копія</span><h2>Резерв даних кабінету</h2><p>Збережіть товари, заявки, клієнтів і локальні налаштування одним JSON-файлом.</p></div>
      <div class="admin-backup-panel__actions">
        <button class="button button--ghost button--small" type="button" data-export-backup>Завантажити копію</button>
        <label class="button button--ghost button--small admin-file-button">Відновити з копії<input type="file" accept=".json,application/json" data-import-backup /></label>
      </div>
    </section>
    <section class="admin-section">
      <div class="admin-section__head"><h2>Останні заявки</h2><a class="text-link" href="#admin-orders">Усі замовлення →</a></div>
      <div class="orders-list">
        ${r.length?r.map(va).join(""):'<div class="admin-empty"><h3>Заявок ще немає.</h3><p>Нові замовлення з сайту з’являться тут.</p></div>'}
      </div>
    </section>
  `}function _a(t){const e=["Усі","Нова","У роботі","Уточнення","Підтверджена","Закрита"];return`
    <div class="admin-page-heading">
      <div><p class="eyebrow"><span></span> Замовлення</p><h1 id="admin-title">Заявки без хаосу.</h1></div>
      <p>Пошук за клієнтом або номером, швидка зміна статусу та повний склад кожного замовлення.</p>
    </div>
    <div class="admin-toolbar">
      <label class="admin-search"><span class="sr-only">Пошук заявок</span><input id="admin-order-search" type="search" value="${i(ne)}" placeholder="Номер, ім’я або телефон" /></label>
      ${Te()}
      <div class="admin-filter-chips" aria-label="Фільтр за статусом">
        ${e.map(a=>`<button class="${Ct===a?"is-active":""}" type="button" data-admin-order-filter="${a}">${a}</button>`).join("")}
      </div>
    </div>
    <div class="admin-results-meta"><strong id="admin-order-count">${t.length}</strong><span>заявок показано</span></div>
    <div class="admin-kanban" id="admin-orders-list" aria-label="Канбан заявок">
      ${t.length?Le.map(a=>$a(a,t)).join(""):'<div class="admin-empty"><h3>Заявок ще немає.</h3><p>Нові замовлення з сайту з’являться тут.</p></div>'}
    </div>
  `}function Sa(t){return`
    <div class="client-prices-panel__head">
      <div>
        <span class="technical-label">Персональний прайс</span>
        <h3>Окрема ціна для кожної коробки</h3>
      </div>
      <p>Вкажіть кінцеву ціну за одну штуку. Це не відсоток і не загальна знижка.</p>
    </div>
    <div class="client-product-prices">
      ${T().map((e,a)=>{const s=Number(t.productPrices?.[e.id]),n=Number.isFinite(s)&&s>0;return`
            <label class="client-product-price${e.active?"":" is-hidden"}">
              <span class="client-product-price__index">${String(a+1).padStart(2,"0")}</span>
              <span class="client-product-price__product">
                <strong>№${i(e.number)} · ${D(e.dimensions)}</strong>
                <small>${e.active?"Доступна на сайті":"Прихована в каталозі"}</small>
              </span>
              <span class="client-product-price__public">
                <small>Ціна за прайсом</small>
                <strong>${q(nt(e))}</strong>
              </span>
              <span class="client-product-price__field">
                <small>Ціна клієнта</small>
                <span>
                  <input
                    class="input"
                    type="number"
                    inputmode="decimal"
                    min="0.01"
                    max="10000"
                    step="0.01"
                    value="${n?s:""}"
                    placeholder="Не задано"
                    data-client-product-price="${i(e.id)}"
                    data-client-id="${i(t.id)}"
                    ${t.partner?"":"disabled"}
                  />
                  <em>грн / шт.</em>
                </span>
              </span>
            </label>
          `}).join("")}
    </div>
  `}function ka(t){if(!at.size){const e=t.find(a=>a.partner)??t[0];e&&at.add(e.id)}return`
    <div class="admin-page-heading">
      <div><p class="eyebrow"><span></span> Клієнти</p><h1 id="admin-title">Контакти й особливі умови.</h1></div>
      <p>Знайдіть клієнта за телефоном, активуйте статус постійного та задайте окрему кінцеву ціну для кожної коробки.</p>
    </div>
    <div class="admin-toolbar admin-toolbar--clients">
      <label class="admin-search"><span class="sr-only">Пошук клієнтів</span><input id="admin-client-search" type="search" placeholder="Ім’я, компанія або телефон" /></label>
    </div>
    <div class="clients-table clients-table--expanded">
      <div class="clients-table__head"><span>Клієнт</span><span>Статус</span><span>Персональні ціни</span></div>
      ${t.length?t.map(e=>{const a=at.has(e.id),s=T().filter(n=>Number(e.productPrices?.[n.id])>0).length;return`
                <article class="client-card" data-admin-client data-search="${i(`${e.name} ${e.company} ${e.phone}`.toLocaleLowerCase("uk-UA"))}">
                  <div class="client-row">
                    <div class="client-row__identity"><strong>${i(e.name)}</strong><span>${i(e.company||"Без компанії")}</span><a href="tel:${i(e.phone)}">${i(e.phone)}</a></div>
                    <label class="partner-toggle"><input type="checkbox" data-partner-toggle="${i(e.id)}"${e.partner?" checked":""} /><span>${e.partner?"Постійний":"Звичайний"}</span></label>
                    <button class="client-prices-toggle${a?" is-open":""}" type="button" data-client-prices-toggle="${i(e.id)}" aria-expanded="${a}" aria-controls="client-prices-${i(e.id)}">
                      <span><strong>${s} із ${T().length}</strong><small>цін налаштовано</small></span>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 9 5 5 5-5" /></svg>
                    </button>
                  </div>
                  <section class="client-prices-panel${a?" is-open":""}" id="client-prices-${i(e.id)}"${a?"":" hidden"}>
                    ${Sa(e)}
                  </section>
                </article>
              `}).join(""):'<div class="admin-empty"><h3>Клієнтів ще немає.</h3></div>'}
    </div>
  `}function oe(){const t=se.trim().toLocaleLowerCase("uk-UA");return T().filter(e=>{const a=!t||`${e.number} ${e.name} ${D(e.dimensions)}`.toLocaleLowerCase("uk-UA").includes(t),s=it==="all"||(it==="active"?e.active:!e.active);return a&&s})}function Ce(){const t=oe();return t.length?t.map(e=>`
        <article class="admin-product-card${e.active?"":" is-hidden"}" data-admin-product="${i(e.id)}">
          <div class="admin-product-card__visual">${ie(e,!1)}</div>
          <div class="admin-product-card__content">
            <div class="admin-product-card__top"><span>№${i(e.number)}</span><b>${e.active?"На сайті":"Приховано"}</b></div>
            <h3>${D(e.dimensions)}</h3>
            <p>${i(e.name)}</p>
            <dl>
              <div><dt>Ціна за 1 шт.</dt><dd>${q(nt(e))}</dd></div>
              <div><dt>Артикул</dt><dd>${i(e.article||"—")}</dd></div>
            </dl>
            <div class="admin-product-card__actions">
              <button class="button button--primary button--small" type="button" data-edit-product="${i(e.id)}">Редагувати</button>
              <button class="button button--ghost button--small" type="button" data-toggle-product="${i(e.id)}">${e.active?"Приховати":"Показати"}</button>
              <button class="admin-danger-link" type="button" data-delete-product="${i(e.id)}">Видалити</button>
            </div>
          </div>
        </article>
      `).join(""):'<div class="admin-empty"><h3>Нічого не знайдено.</h3><p>Змініть пошук або фільтр видимості.</p></div>'}function qa(){return`
    <div class="admin-page-heading admin-page-heading--products">
      <div><p class="eyebrow"><span></span> Товари</p><h1 id="admin-title">Каталог під контролем.</h1></div>
      <div class="admin-page-heading__action"><p>Окрема сторінка для розмірів, цін і видимості коробок.</p><button class="button button--primary" type="button" data-create-product>Додати коробку</button></div>
    </div>
    <div class="admin-toolbar admin-toolbar--products">
      <label class="admin-search"><span class="sr-only">Пошук товарів</span><input id="admin-product-search" type="search" value="${i(se)}" placeholder="Номер або розмір" /></label>
      <div class="admin-filter-chips" aria-label="Фільтр товарів">
        <button class="${it==="all"?"is-active":""}" type="button" data-product-filter="all">Усі</button>
        <button class="${it==="active"?"is-active":""}" type="button" data-product-filter="active">На сайті</button>
        <button class="${it==="hidden"?"is-active":""}" type="button" data-product-filter="hidden">Приховані</button>
      </div>
      <button class="button button--ghost button--small" type="button" data-export-products>Експорт CSV</button>
      <label class="button button--ghost button--small admin-file-button">Імпорт CSV<input type="file" accept=".csv,text/csv" data-import-products /></label>
      <button class="admin-danger-link" type="button" data-reset-products>Відновити початкові</button>
    </div>
    <div class="admin-results-meta"><strong id="admin-product-count">${oe().length}</strong><span>товарів показано</span></div>
    <div class="admin-products-grid" id="admin-product-list">${Ce()}</div>
  `}function y(){const t=document.querySelector("#admin-content");if(!t)return;const e=j();if(!e||e.role!=="admin"){t.innerHTML=`
      <div class="admin-login">
        <p class="eyebrow"><span></span> Для менеджера</p>
        <h1 id="admin-title">Вхід до керування.</h1>
        <p>Замовлення, клієнти та каталог доступні тільки менеджеру.</p>
        <form id="admin-login-form" class="auth-form" novalidate>
          <label class="field"><span>Телефон</span><input class="input" name="phone" type="tel" autocomplete="tel" required /></label>
          <label class="field"><span>Пароль</span><input class="input" name="password" type="password" autocomplete="current-password" required /></label>
          <div class="form-status" data-auth-status aria-live="polite"></div>
          <button class="button button--primary button--wide" type="submit">Увійти</button>
        </form>
      </div>
    `;return}const a=U().slice().reverse(),s=H().filter(o=>o.role==="client"),n=ga();let r=wa(a,s);n==="orders"&&(r=_a(a)),n==="clients"&&(r=ka(s)),n==="products"&&(r=qa()),t.innerHTML=ba(e,n,r),n==="orders"&&$t()}function $t(){const t=ne.trim().toLocaleLowerCase("uk-UA");let e=0;document.querySelectorAll("[data-admin-order]").forEach(s=>{const n=!t||(s.dataset.search??"").includes(t),r=Ct==="Усі"||s.dataset.status===Ct,o=s.dataset.date??"",u=!S||!A&&o===S||!!(A&&o>=S&&o<=A);s.hidden=!(n&&r&&u),s.hidden||(e+=1)}),document.querySelectorAll("[data-kanban-column]").forEach(s=>{const r=Array.from(s.querySelectorAll("[data-admin-order]")).filter(u=>!u.hidden).length,o=s.querySelector("[data-kanban-count]");o&&(o.textContent=String(r)),s.classList.toggle("is-empty-filtered",r===0)});const a=document.querySelector("#admin-order-count");a&&(a.textContent=String(e))}function Tt(t){document.querySelectorAll("[data-order-status-control]").forEach(e=>{e!==t&&(e.classList.remove("is-open"),e.querySelector(".order-status-control__menu")?.setAttribute("hidden",""),e.querySelector("[data-order-status-trigger]")?.setAttribute("aria-expanded","false"))})}function Ee(){const t=document.querySelector("[data-admin-calendar]");t&&(t.classList.remove("is-open"),t.querySelector(".admin-calendar__popover")?.setAttribute("hidden",""),t.querySelector("[data-calendar-trigger]")?.setAttribute("aria-expanded","false"))}function Lt(t,e){const a=document.querySelector("[data-admin-calendar]");a&&(a.outerHTML=Te(t),e&&window.requestAnimationFrame(()=>document.querySelector(`[data-admin-calendar] ${e}`)?.focus()))}async function Me(t,e){const a=U(),s=a.find(r=>r.id===t);if(!s||s.status===e)return;if(k){try{const r=await _.updateOrder(t,{status:e});v(m.orders,a.map(o=>o.id===t?r:o))}catch(r){w=E(r,"Не вдалося змінити статус заявки.")}y();return}const n=s.status;s.status=e,s.statusHistory=[...s.statusHistory??[{status:n,at:s.createdAt}],{status:e,at:new Date().toISOString()}],v(m.orders,a),y()}document.addEventListener("dragstart",t=>{const e=t.target,a=e.closest("[data-kanban-card]");if(!a||e.closest("button, a, input, textarea, summary, details")){a&&t.preventDefault();return}const s=a.dataset.orderId;!s||!t.dataTransfer||(t.dataTransfer.effectAllowed="move",t.dataTransfer.setData("text/plain",s),a.classList.add("is-dragging"),document.querySelector(".admin-kanban")?.classList.add("is-drag-active"))});document.addEventListener("dragend",()=>{document.querySelectorAll(".is-dragging, .is-drag-over").forEach(t=>{t.classList.remove("is-dragging","is-drag-over")}),document.querySelector(".admin-kanban")?.classList.remove("is-drag-active")});document.addEventListener("dragover",t=>{const e=t.target.closest("[data-kanban-status]");e&&(t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect="move"),document.querySelectorAll(".kanban-column.is-drag-over").forEach(a=>{a!==e&&a.classList.remove("is-drag-over")}),e.classList.add("is-drag-over"))});document.addEventListener("dragleave",t=>{const e=t.target.closest("[data-kanban-status]");!e||e.contains(t.relatedTarget)||e.classList.remove("is-drag-over")});document.addEventListener("drop",t=>{const e=t.target.closest("[data-kanban-status]"),a=t.dataTransfer?.getData("text/plain");!e||!a||!e.dataset.kanbanStatus||(t.preventDefault(),e.classList.remove("is-drag-over"),Me(a,e.dataset.kanbanStatus))});function Aa(t){const e=t.trim().toLocaleLowerCase("uk-UA");document.querySelectorAll("[data-admin-client]").forEach(a=>{a.hidden=!!e&&!(a.dataset.search??"").includes(e)})}function xa(){const t=document.querySelector("#admin-product-list");t&&(t.innerHTML=Ce());const e=document.querySelector("#admin-product-count");e&&(e.textContent=String(oe().length))}function N(){const t=x();if(!t.length)return;t.some(s=>s.id===pt)||(pt=t[0].id);const e=document.querySelector("#hero-product-count");e&&(e.textContent=String(t.length));const a=document.querySelector("#catalog-ready-label");a&&(a.innerHTML=`<span></span> ${t.length} готових розмірів`),C(!1),B(),W()}function La(t){const e=!!t,a=t??{id:"",number:"",name:"",dimensions:{length:180,width:120,height:50},basePrice:5,active:!0};return`
    <div class="admin-product-editor">
      <p class="eyebrow"><span></span> ${e?"Редагування товару":"Новий товар"}</p>
      <h2 id="admin-product-dialog-title">${e?`Коробка №${i(a.number)}`:"Додати коробку"}</h2>
      <p>Після збереження товар одразу оновиться в каталозі.</p>
      <form id="admin-product-form" novalidate>
        <input type="hidden" name="productId" value="${i(a.id)}" />
        <div class="admin-editor-grid admin-editor-grid--identity">
          <label class="field"><span>Номер *</span><input class="input" name="number" value="${i(a.number)}" maxlength="20" required /></label>
          <label class="field"><span>Артикул</span><input class="input" name="article" value="${i(a.article??"")}" maxlength="40" placeholder="Напр. 294" /></label>
          <label class="field"><span>Назва</span><input class="input" name="name" value="${i(a.name)}" placeholder="Самозбірна коробка" /></label>
        </div>
        <fieldset class="admin-editor-fieldset">
          <legend>Внутрішній розмір, мм</legend>
          <div class="admin-editor-grid admin-editor-grid--dimensions">
            <label class="field"><span>Довжина *</span><input class="input" name="length" type="number" min="1" max="2000" value="${a.dimensions.length}" required /></label>
            <label class="field"><span>Ширина *</span><input class="input" name="width" type="number" min="1" max="2000" value="${a.dimensions.width}" required /></label>
            <label class="field"><span>Висота *</span><input class="input" name="height" type="number" min="1" max="2000" value="${a.dimensions.height}" required /></label>
          </div>
        </fieldset>
        <div class="admin-editor-grid admin-editor-grid--price">
          <label class="field"><span>Ціна за 1 шт., грн *</span><input class="input" name="basePrice" type="number" min="0.01" max="10000" step="0.01" value="${a.basePrice}" required /></label>
          <div class="admin-editor-price-preview"><span>На сайті</span><strong>${q(nt(a))}</strong><small>для будь-якої кількості</small></div>
        </div>
        <label class="checkbox admin-editor-active"><input name="active" type="checkbox"${a.active?" checked":""} /><span>Показувати товар у каталозі</span></label>
        <div class="form-status" data-product-form-status aria-live="polite"></div>
        <div class="admin-editor-actions">
          <button class="button button--ghost" type="button" data-close-admin-product>Скасувати</button>
          <button class="button button--primary" type="submit">${e?"Зберегти зміни":"Створити товар"}</button>
        </div>
      </form>
    </div>
  `}function ge(t){const e=document.querySelector("#admin-product-dialog"),a=document.querySelector("#admin-product-editor");if(!e||!a)return;const s=t?T().find(n=>n.id===t):void 0;a.innerHTML=La(s),typeof e.showModal=="function"?e.showModal():e.setAttribute("open",""),a.querySelector('input[name="number"]')?.focus()}async function Pa(t){t.classList.add("was-validated");const e=t.querySelector("[data-product-form-status]");if(!t.reportValidity()){e&&(e.className="form-status is-error",e.textContent="Перевірте обов’язкові поля.");return}const a=new FormData(t),s=String(a.get("productId")??""),n=String(a.get("number")??"").trim(),r=T(),o=r.find(f=>f.id===s);if(!ye.test(n)){e&&(e.className="form-status is-error",e.textContent="У номері можна використовувати літери, цифри, крапку, дефіс і підкреслення.");return}const u=String(a.get("article")??"").trim();if(u&&!$e.test(u)){e&&(e.className="form-status is-error",e.textContent="В артикулі можна використовувати до 40 літер, цифр, крапку, дефіс, косу риску та підкреслення.");return}if(r.some(f=>f.number.toLocaleLowerCase("uk-UA")===n.toLocaleLowerCase("uk-UA")&&f.id!==s)){e&&(e.className="form-status is-error",e.textContent="Товар із таким номером уже існує.");return}const c=a.get("active")==="on";if(o?.active&&!c&&x().length<=1){e&&(e.className="form-status is-error",e.textContent="У каталозі має залишитися хоча б один активний товар.");return}const d=o?.id??`box-${n.toLocaleLowerCase("uk-UA").replace(/[^a-zа-яіїєґ0-9]+/giu,"-")}-${Date.now().toString(36)}`,l={...o,id:d,number:n,name:String(a.get("name")??"").trim()||`Самозбірна коробка №${n}`,article:String(a.get("article")??"").trim(),dimensions:{length:Number(a.get("length")),width:Number(a.get("width")),height:Number(a.get("height"))},basePrice:Number(a.get("basePrice")),active:c,updatedAt:new Date().toISOString()};if(k){try{const f=o?await _.updateProduct(o.id,l):await _.createProduct({number:l.number,name:l.name,article:l.article,dimensions:l.dimensions,basePrice:l.basePrice,sourceQuantity:l.sourceQuantity,active:l.active}),b=o?r.map(L=>L.id===o.id?f:L):[...r,f];I(b),N(),document.querySelector("#admin-product-dialog")?.close(),w=o?`Товар №${n} оновлено.`:`Товар №${n} додано до каталогу.`,y()}catch(f){e&&(e.className="form-status is-error",e.textContent=E(f,"Не вдалося зберегти товар на сервері."))}return}const h=o?r.map(f=>f.id===o.id?l:f):[...r,l];I(h),N(),document.querySelector("#admin-product-dialog")?.close(),w=o?`Товар №${n} оновлено.`:`Товар №${n} додано до каталогу.`,y()}function he(t,e){const a=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),s=URL.createObjectURL(a),n=document.createElement("a");n.href=s,n.download=t,n.click(),window.setTimeout(()=>URL.revokeObjectURL(s),0)}function Ta(t,e,a){const s=new Blob([e],{type:a}),n=URL.createObjectURL(s),r=document.createElement("a");r.href=n,r.download=t,r.click(),window.setTimeout(()=>URL.revokeObjectURL(n),0)}function Ca(t){let e=String(t);return typeof t=="string"&&/^[=+\-@\t\r]/.test(e)&&(e=`'${e}`),/[;"\n\r]/.test(e)?`"${e.replaceAll('"','""')}"`:e}function Ea(){const t=["number","article","name","length","width","height","basePrice","active"],e=T().map(a=>[a.number,a.article??"",a.name,a.dimensions.length,a.dimensions.width,a.dimensions.height,a.basePrice,a.active].map(Ca).join(";"));return`\uFEFF${[t.join(";"),...e].join(`\r
`)}`}function Ma(){return{version:1,createdAt:new Date().toISOString(),accounts:H(),orders:U(),products:T(),cart:K()}}function Ia(t){if(!t||typeof t!="object")return!1;const e=t;if(e.version!==1||!Array.isArray(e.accounts)||!Array.isArray(e.orders)||!Array.isArray(e.products))return!1;const a=e.accounts.every(r=>r&&typeof r.id=="string"&&typeof r.phone=="string"&&(r.role==="admin"||r.role==="client")),s=e.products.every(r=>r&&typeof r.id=="string"&&typeof r.number=="string"&&Number.isFinite(r.basePrice)&&[r.dimensions?.length,r.dimensions?.width,r.dimensions?.height].every(o=>Number.isFinite(o)&&Number(o)>0)),n=e.orders.every(r=>r&&typeof r.id=="string"&&typeof r.phone=="string"&&Array.isArray(r.items)&&Number.isFinite(r.total));return a&&s&&n&&e.accounts.some(r=>r.role==="admin")}async function Da(t){const e=t.files?.[0];if(e){if(k){w="Серверну копію можна завантажити, а відновлення виконується тільки на сервері адміністратором інфраструктури.",t.value="",y();return}try{const a=JSON.parse(await e.text());if(!Ia(a))throw new Error("Файл не є коректною резервною копією ToffiPacks.");if(!window.confirm("Відновити локальні дані з цієї копії? Поточні заявки, клієнти й товари буде замінено."))return;v(m.accounts,a.accounts),v(m.orders,a.orders),v(m.products,a.products),v(m.cart,Array.isArray(a.cart)?a.cart:[]),H().some(s=>s.id===localStorage.getItem(m.session))||localStorage.removeItem(m.session),N(),F(),R(),w=`Резервну копію від ${new Date(a.createdAt).toLocaleString("uk-UA")} відновлено.`,y()}catch(a){w=a instanceof Error?a.message:"Не вдалося відновити резервну копію.",y()}finally{t.value=""}}}function Oa(t){const e=[];let a=[],s="",n=!1;for(let r=0;r<t.length;r+=1){const o=t[r];o==='"'?n&&t[r+1]==='"'?(s+='"',r+=1):n=!n:o===";"&&!n?(a.push(s.trim()),s=""):(o===`
`||o==="\r")&&!n?(o==="\r"&&t[r+1]===`
`&&(r+=1),a.push(s.trim()),a.some(Boolean)&&e.push(a),a=[],s=""):s+=o}return a.push(s.trim()),a.some(Boolean)&&e.push(a),e}function Na(t){const e=Oa(t.replace(/^\uFEFF/,"")),a=e.shift()?.map(d=>d.trim())??[],s=["number","name","length","width","height","basePrice","active"];if(!s.every(d=>a.includes(d)))throw new Error(`Потрібні колонки: ${s.join(", ")}`);const n=Object.fromEntries(a.map((d,l)=>[d,l])),r=T(),o=new Map(r.map(d=>[d.number.toLocaleLowerCase("uk-UA"),d])),u=e.map(d=>{const l=z=>d[n[z]]?.trim()??"",h=l("number"),f=z=>Number(l(z).replace(",",".")),b={length:f("length"),width:f("width"),height:f("height")},L=f("basePrice"),V="article"in n?l("article").replace(/^'/,""):void 0;if(!ye.test(h)||V!==void 0&&V!==""&&!$e.test(V)||!Object.values(b).every(z=>Number.isFinite(z)&&z>0)||!Number.isFinite(L)||L<=0)throw new Error(`Некоректні дані для коробки ${h||"без номера"}.`);const Q=o.get(h.toLocaleLowerCase("uk-UA")),M=l("active").toLocaleLowerCase("uk-UA");return{...Q,id:Q?.id??`box-${h.toLocaleLowerCase("uk-UA").replace(/[^a-zа-яіїєґ0-9]+/giu,"-")}-${Date.now().toString(36)}`,number:h,name:l("name")||Q?.name||`Самозбірна коробка №${h}`,article:V??Q?.article,dimensions:b,basePrice:L,active:!["false","0","ні","no"].includes(M),updatedAt:new Date().toISOString()}}),c=new Set(u.map(d=>d.number.toLocaleLowerCase("uk-UA")));return[...r.filter(d=>!c.has(d.number.toLocaleLowerCase("uk-UA"))),...u]}async function Ua(t){const e=t.files?.[0];if(e)try{const a=Na(await e.text());if(!window.confirm(`Імпортувати ${a.length} товарів? Позиції з однаковими номерами буде оновлено.`))return;if(k){const s=await _.adminProducts();for(const n of a){const r=s.find(o=>o.id===n.id||o.number.toLocaleLowerCase("uk-UA")===n.number.toLocaleLowerCase("uk-UA"));r?await _.updateProduct(r.id,n):await _.createProduct({number:n.number,name:n.name,article:n.article,dimensions:n.dimensions,basePrice:n.basePrice,sourceQuantity:n.sourceQuantity,active:n.active})}I(await _.adminProducts()),N(),w="CSV імпортовано на сервер. Каталог оновлено.",y();return}I(a),N(),w="CSV імпортовано. Каталог оновлено.",y()}catch(a){w=a instanceof Error?a.message:"Не вдалося прочитати CSV.",y()}finally{t.value=""}}function Bt(){const t=document.querySelector("#admin-page"),e=document.querySelector("#account-page"),a=document.querySelector("#main"),s=document.querySelector(".site-header"),n=document.querySelector(".site-footer"),r=document.querySelector("#support-widget"),o=document.querySelector(".demo-strip"),u=["#admin","#admin-orders","#admin-clients","#admin-products"].includes(window.location.hash),c=window.location.hash==="#account";t&&(t.hidden=!u),e&&(e.hidden=!c),a&&(a.hidden=u||c),s&&(s.hidden=u||c),n&&(n.hidden=u||c),r&&(r.hidden=u),o&&(o.hidden=u||c),document.body.classList.toggle("is-admin",u),document.body.classList.toggle("is-account",c),u?(At(!1),y(),k&&ct()&&Et().then(()=>y()).catch(d=>{w=E(d,"Не вдалося оновити дані адмінки."),y()}),window.scrollTo({top:0})):c&&(R(),k&&ct()&&Et().then(()=>{F(),R()}).catch(()=>{}),window.scrollTo({top:0}))}function Ha(){const t=document.querySelectorAll(".reveal");if(!("IntersectionObserver"in window)){t.forEach(a=>a.classList.add("is-visible"));return}const e=new IntersectionObserver(a=>{a.forEach(s=>{s.isIntersecting&&(s.target.classList.add("is-visible"),e.unobserve(s.target))})},{threshold:.12});t.forEach(a=>e.observe(a))}document.querySelector("#menu-button")?.addEventListener("click",t=>{const e=t.currentTarget,a=document.querySelector("#site-nav"),s=e.getAttribute("aria-expanded")!=="true";e.setAttribute("aria-expanded",String(s)),a?.classList.toggle("is-open",s)});document.querySelector("#support-trigger")?.addEventListener("click",()=>{document.querySelector("#support-panel")?.hidden?Ze():At()});document.querySelector("[data-support-close]")?.addEventListener("click",()=>{At()});document.querySelectorAll(".site-nav a").forEach(t=>{t.addEventListener("click",()=>{document.querySelector("#site-nav")?.classList.remove("is-open"),document.querySelector("#menu-button")?.setAttribute("aria-expanded","false")})});document.querySelector('.site-header .brand[href="#top"]')?.addEventListener("click",t=>{t.preventDefault(),window.location.hash!=="#top"&&(window.history.pushState(null,"","#top"),Bt()),window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});document.querySelector("#catalog-search")?.addEventListener("input",t=>{ee=t.currentTarget.value,et=!1,Ae()});const Y=document.querySelector("#catalog-sort"),ot=Y?.querySelector(".catalog-sort__trigger"),ft=Y?.querySelector(".catalog-sort__menu"),J=Array.from(Y?.querySelectorAll("[data-sort-value]")??[]);function Ft(t=!1){!ot||!ft||(ot.setAttribute("aria-expanded","false"),ft.hidden=!0,Y?.classList.remove("is-open"),t&&ot.focus())}function Ie(){!ot||!ft||(ot.setAttribute("aria-expanded","true"),ft.hidden=!1,Y?.classList.add("is-open"))}function Ba(t){const e=J.find(s=>s.dataset.sortValue===t),a=document.querySelector("#catalog-sort-value");!e||!Y||!a||(Jt=t,Y.dataset.value=t,a.textContent=e.querySelector("span")?.textContent??e.textContent,J.forEach(s=>{s.setAttribute("aria-selected",String(s===e))}),Ft(!0),Ae())}ot?.addEventListener("click",()=>{ft?.hidden?Ie():Ft()});J.forEach(t=>{t.addEventListener("click",()=>{Ba(t.dataset.sortValue)})});Y?.addEventListener("keydown",t=>{const e=J.indexOf(document.activeElement),a=J.findIndex(n=>n.getAttribute("aria-selected")==="true");if(t.key==="Escape"){t.preventDefault(),Ft(!0);return}if(t.key!=="ArrowDown"&&t.key!=="ArrowUp"&&t.key!=="Home"&&t.key!=="End")return;t.preventDefault(),ft?.hidden&&Ie();let s=e>=0?e:a;t.key==="Home"&&(s=0),t.key==="End"&&(s=J.length-1),t.key==="ArrowDown"&&(s=(s+1)%J.length),t.key==="ArrowUp"&&(s=(s-1+J.length)%J.length),J[s]?.focus()});document.addEventListener("click",t=>{Y?.contains(t.target)||Ft()});document.querySelector("#catalog-more-button")?.addEventListener("click",()=>{et=!et,C(!1),et||document.querySelector("#catalog")?.scrollIntoView({behavior:"smooth",block:"start"})});window.addEventListener("resize",()=>C(!1));document.querySelector("#request-form")?.addEventListener("submit",t=>{t.preventDefault(),ma(t.currentTarget)});document.addEventListener("click",t=>{const e=t.target,a=e.closest("[data-support-topic]");if(a?.dataset.supportTopic){We(a.dataset.supportTopic);return}if(e.closest("[data-support-back]")){Ye();return}if(e.closest("[data-support-action]")){At(!1);return}e.closest("[data-order-status-control]")||Tt(),e.closest("[data-admin-calendar]")||Ee();const s=e.closest("[data-order-status-trigger]");if(s){const p=s.closest("[data-order-status-control]"),g=p?.querySelector(".order-status-control__menu");if(!p||!g)return;const $=g.hidden;Tt(p),g.hidden=!$,p.classList.toggle("is-open",$),s.setAttribute("aria-expanded",String($));return}const n=e.closest("[data-order-status-option]");if(n?.dataset.orderId&&n.dataset.orderStatusOption){Me(n.dataset.orderId,n.dataset.orderStatusOption);return}const r=e.closest("[data-calendar-trigger]");if(r){const p=r.closest("[data-admin-calendar]"),g=p?.querySelector(".admin-calendar__popover");if(!p||!g)return;const $=g.hidden;Tt(),g.hidden=!$,p.classList.toggle("is-open",$),r.setAttribute("aria-expanded",String($));return}const o=e.closest("[data-calendar-month]");if(o?.dataset.calendarMonth){const p=yt(bt||vt(new Date));p.setMonth(p.getMonth()+Number(o.dataset.calendarMonth),1),bt=vt(p),Lt(!0,`[data-calendar-month="${o.dataset.calendarMonth}"]`);return}const u=e.closest("[data-calendar-date]");if(u?.dataset.calendarDate){const p=u.dataset.calendarDate;bt=p,!S||A?(S=p,A="",Lt(!0,`[data-calendar-date="${p}"]`)):(A=p,A<S&&([S,A]=[A,S]),Lt(!1)),$t();return}if(e.closest("[data-calendar-clear]")){S="",A="",Lt(!1),$t();return}const c=e.closest("[data-open-product]");if(c?.dataset.openProduct){zt(c.dataset.openProduct);return}const d=e.closest("[data-quantity]");if(d?.dataset.quantity){Pt(Number(d.dataset.quantity));return}const l=e.closest("[data-quantity-step]");if(l?.dataset.quantityStep){Pt(Z+Number(l.dataset.quantityStep));return}const h=e.closest("[data-product-to-cart]");if(h){sa(mt??pt,Z,h),It();return}const f=e.closest("[data-cart-step]");if(f?.dataset.cartProduct&&f.dataset.cartStep){const p=K().find(g=>g.productId===f.dataset.cartProduct);p&&xe(p.productId,p.quantity+Number(f.dataset.cartStep));return}const b=e.closest("[data-edit-cart]");if(b?.dataset.editCart){const p=K().find(g=>g.productId===b.dataset.editCart);p&&(Pt(p.quantity),zt(p.productId));return}if(e.closest("[data-clear-cart]")){window.confirm("Очистити всі позиції кошика?")&&(v(m.cart,[]),W());return}const L=e.closest("[data-repeat-order]");if(L?.dataset.repeatOrder){ia(L.dataset.repeatOrder);return}const V=e.closest("[data-remove-cart]");if(V?.dataset.removeCart){na(V.dataset.removeCart);return}if(e.closest("[data-close-dialog]")){It();return}if(e.closest("[data-edit-profile]")){da();return}if(e.closest("[data-close-profile]")){document.querySelector("#profile-dialog")?.close();return}const M=e.closest("[data-auth-tab]");if(M?.dataset.authTab){const p=M.closest(".auth-forms");p?.querySelectorAll("[data-auth-tab]").forEach(g=>{const $=g.dataset.authTab===M.dataset.authTab;g.classList.toggle("is-active",$),g.setAttribute("aria-selected",String($))}),p?.querySelectorAll("[data-auth-panel]").forEach(g=>{g.hidden=g.dataset.authPanel!==M.dataset.authTab});return}if(e.closest("#logout-button")){k&&_.logout().catch(()=>st()),localStorage.removeItem(m.session),F(),B(),C(!1),R();return}const z=e.closest("[data-account-price-product]");if(z?.dataset.accountPriceProduct){const p=x().find(g=>g.id===z.dataset.accountPriceProduct);p&&(window.location.hash="catalog",zt(p.id));return}const G=e.closest("[data-client-prices-toggle]");if(G?.dataset.clientPricesToggle){const p=G.dataset.clientPricesToggle,g=document.getElementById(`client-prices-${p}`),$=!G.classList.contains("is-open");G.classList.toggle("is-open",$),G.setAttribute("aria-expanded",String($)),$?(at.add(p),g&&(g.hidden=!1,window.requestAnimationFrame(()=>g.classList.add("is-open")))):(at.delete(p),g?.classList.remove("is-open"),window.setTimeout(()=>{g&&!g.classList.contains("is-open")&&(g.hidden=!0)},220));return}if(e.closest("[data-create-product]")){ge();return}const gt=e.closest("[data-edit-product]");if(gt?.dataset.editProduct){ge(gt.dataset.editProduct);return}if(e.closest("[data-close-admin-product]")){document.querySelector("#admin-product-dialog")?.close();return}const ht=e.closest("[data-toggle-product]");if(ht?.dataset.toggleProduct){const p=T(),g=p.find($=>$.id===ht.dataset.toggleProduct);if(g){if(k){_.updateProduct(g.id,{active:!g.active}).then($=>{I(p.map(ce=>ce.id===g.id?$:ce)),N(),w=$.active?`Товар №${$.number} повернуто на сайт.`:`Товар №${$.number} приховано.`,y()}).catch($=>{w=E($,"Не вдалося змінити видимість товару."),y()});return}g.active&&x().length<=1?w="У каталозі має залишитися хоча б один активний товар.":(g.active=!g.active,g.updatedAt=new Date().toISOString(),I(p),N(),w=g.active?`Товар №${g.number} повернуто на сайт.`:`Товар №${g.number} приховано.`),y()}return}const xt=e.closest("[data-delete-product]");if(xt?.dataset.deleteProduct){const p=T(),g=p.find($=>$.id===xt.dataset.deleteProduct);if(!g)return;if(g.active&&x().length<=1){w="Не можна видалити останній активний товар.",y();return}if(window.confirm(`Видалити коробку №${g.number}? Цю дію не можна скасувати.`)){if(k){_.deleteProduct(g.id).then(()=>{I(p.filter($=>$.id!==g.id)),v(m.cart,K().filter($=>$.productId!==g.id)),N(),w=`Товар №${g.number} видалено.`,y()}).catch($=>{w=E($,"Не вдалося видалити товар."),y()});return}I(p.filter($=>$.id!==g.id)),v(m.cart,K().filter($=>$.productId!==g.id)),N(),w=`Товар №${g.number} видалено.`,y()}return}const Rt=e.closest("[data-delete-order]");if(Rt?.dataset.deleteOrder){const p=U().find(g=>g.id===Rt.dataset.deleteOrder);if(!p)return;if(window.confirm(`Видалити заявку ${p.id} від ${p.customerName}? Цю дію не можна скасувати.`)){if(k){_.deleteOrder(p.id).then(()=>{v(m.orders,U().filter(g=>g.id!==p.id)),w=`Заявку ${p.id} видалено.`,y()}).catch(g=>{w=E(g,"Не вдалося видалити заявку."),y()});return}v(m.orders,U().filter(g=>g.id!==p.id)),w=`Заявку ${p.id} видалено.`,y()}return}const jt=e.closest("[data-product-filter]");if(jt?.dataset.productFilter){it=jt.dataset.productFilter,y();return}const Vt=e.closest("[data-admin-order-filter]");if(Vt?.dataset.adminOrderFilter){Ct=Vt.dataset.adminOrderFilter,document.querySelectorAll("[data-admin-order-filter]").forEach(p=>{p.classList.toggle("is-active",p===Vt)}),$t();return}if(e.closest("[data-export-backup]")){if(k){_.backup().then(p=>{he(`toffipacks-server-backup-${new Date().toISOString().slice(0,10)}.json`,p)}).catch(p=>{w=E(p,"Не вдалося завантажити серверну копію."),y()});return}he(`toffipacks-backup-${new Date().toISOString().slice(0,10)}.json`,Ma());return}if(e.closest("[data-export-products]")){Ta(`toffipacks-products-${new Date().toISOString().slice(0,10)}.csv`,Ea(),"text/csv;charset=utf-8");return}if(e.closest("[data-reset-products]")){if(window.confirm("Відновити початковий каталог? Усі ручні зміни товарів буде втрачено.")){if(k){_.resetProducts().then(p=>{I(p),N(),w="Початковий каталог відновлено.",y()}).catch(p=>{w=E(p,"Не вдалося відновити каталог."),y()});return}I(kt.map(p=>({...p,active:!0,updatedAt:new Date().toISOString()}))),N(),w="Початковий каталог відновлено.",y()}return}if(e.closest("#admin-logout")){k&&_.logout().catch(()=>st()),localStorage.removeItem(m.session),F(),B(),C(!1),window.location.hash="admin",y();return}});document.addEventListener("keydown",t=>{const e=t.target,a=document.querySelector("#support-panel");if(t.key==="Escape"&&a&&!a.hidden){t.preventDefault(),At();return}const s=e.closest("[data-support-topic]");if(s&&["ArrowDown","ArrowUp","Home","End"].includes(t.key)){t.preventDefault();const d=Array.from(document.querySelectorAll("[data-support-topic]")),l=d.indexOf(s);let h=l;t.key==="ArrowDown"&&(h=(l+1)%d.length),t.key==="ArrowUp"&&(h=(l-1+d.length)%d.length),t.key==="Home"&&(h=0),t.key==="End"&&(h=d.length-1),d[h]?.focus();return}const n=e.closest("[data-order-status-trigger]");if(n&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault();const d=n.closest("[data-order-status-control]");d?.querySelector(".order-status-control__menu")?.hidden&&n.click();const h=Array.from(d?.querySelectorAll("[data-order-status-option]")??[]),f=Math.max(0,h.findIndex(b=>b.getAttribute("aria-selected")==="true"));h[t.key==="ArrowUp"?Math.max(0,f-1):f]?.focus();return}const r=e.closest("[data-order-status-option]");if(r){const d=r.closest("[data-order-status-control]"),l=Array.from(d?.querySelectorAll("[data-order-status-option]")??[]),h=l.indexOf(r);if(t.key==="Escape"){t.preventDefault(),Tt(),d?.querySelector("[data-order-status-trigger]")?.focus();return}if(!["ArrowDown","ArrowUp","Home","End"].includes(t.key))return;t.preventDefault();let f=h;t.key==="ArrowDown"&&(f=(h+1)%l.length),t.key==="ArrowUp"&&(f=(h-1+l.length)%l.length),t.key==="Home"&&(f=0),t.key==="End"&&(f=l.length-1),l[f]?.focus();return}const o=e.closest("[data-admin-calendar]");if(o&&t.key==="Escape"){t.preventDefault(),Ee(),o.querySelector("[data-calendar-trigger]")?.focus();return}const u=e.closest("[data-calendar-trigger]");if(u&&t.key==="ArrowDown"){t.preventDefault(),o?.querySelector(".admin-calendar__popover")?.hidden&&u.click(),(o?.querySelector("[data-calendar-date].is-selected")??o?.querySelector("[data-calendar-date].is-today")??o?.querySelector("[data-calendar-date]:not(.is-outside)"))?.focus();return}const c=e.closest("[data-calendar-date]");if(c&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)){t.preventDefault();const d=Array.from(o?.querySelectorAll("[data-calendar-date]")??[]),l=d.indexOf(c),h=t.key==="ArrowLeft"?-1:t.key==="ArrowRight"?1:t.key==="ArrowUp"?-7:7;d[l+h]?.focus()}});document.addEventListener("input",t=>{const e=t.target;if(e instanceof HTMLInputElement&&e.id==="modal-quantity-input"){Pt(Number(e.value));return}if(e instanceof HTMLInputElement&&e.id==="admin-product-search"){se=e.value,xa();return}if(e instanceof HTMLInputElement&&e.id==="admin-order-search"){ne=e.value,$t();return}if(e instanceof HTMLInputElement&&e.id==="admin-client-search"){Aa(e.value);return}if(e instanceof HTMLInputElement&&e.name==="basePrice"&&e.closest("#admin-product-form")){const a=Number(e.value)||0,s={...Ve(),basePrice:a},n=e.closest("form")?.querySelector(".admin-editor-price-preview strong");n&&(n.textContent=q(nt(s)))}});document.addEventListener("submit",t=>{const e=t.target;e instanceof HTMLFormElement&&(e.id==="login-form"?(t.preventDefault(),me(e)):e.id==="register-form"?(t.preventDefault(),pa(e)):e.id==="admin-login-form"?(t.preventDefault(),me(e,!0)):e.id==="admin-product-form"?(t.preventDefault(),Pa(e)):e.id==="profile-form"&&(t.preventDefault(),la(e)))});document.addEventListener("change",t=>{const e=t.target;if(e instanceof HTMLInputElement&&e.matches("[data-import-products]")){Ua(e);return}if(e instanceof HTMLInputElement&&e.matches("[data-import-backup]")){Da(e);return}if(e instanceof HTMLTextAreaElement&&e.dataset.orderNote){const a=U(),s=a.find(n=>n.id===e.dataset.orderNote);s&&(s.managerNote=e.value.trim(),v(m.orders,a),k&&_.updateOrder(s.id,{managerNote:s.managerNote}).then(n=>{v(m.orders,a.map(r=>r.id===n.id?n:r))}).catch(n=>{w=E(n,"Не вдалося зберегти нотатку менеджера."),y()}));return}if(e instanceof HTMLInputElement||e instanceof HTMLSelectElement){if(e instanceof HTMLInputElement&&e.dataset.cartQuantity){xe(e.dataset.cartQuantity,Number(e.value));return}if(e instanceof HTMLInputElement&&e.dataset.partnerToggle){const a=H(),s=a.find(n=>n.id===e.dataset.partnerToggle);if(s){if(s.partner=e.checked,s.partner&&at.add(s.id),v(m.accounts,a),k){_.updateClient(s.id,{partner:s.partner,productPrices:s.productPrices}).then(n=>{v(m.accounts,a.map(r=>r.id===n.id?n:r)),y()}).catch(n=>{w=E(n,"Не вдалося змінити статус клієнта."),y()});return}y()}return}if(e instanceof HTMLInputElement&&e.dataset.clientProductPrice&&e.dataset.clientId){const a=H(),s=a.find(n=>n.id===e.dataset.clientId);if(s){const n=e.value.trim(),r=Number(n);if(n&&(!Number.isFinite(r)||r<.01||r>1e4)){e.setCustomValidity("Вкажіть кінцеву ціну від 0,01 до 10 000 грн."),e.reportValidity();return}e.setCustomValidity(""),s.productPrices={...s.productPrices??{}},n?s.productPrices[e.dataset.clientProductPrice]=Math.round(r*100)/100:delete s.productPrices[e.dataset.clientProductPrice],at.add(s.id),v(m.accounts,a);const o=T().filter(d=>Number(s.productPrices?.[d.id])>0).length,u=document.querySelector(`[data-client-prices-toggle="${CSS.escape(s.id)}"] strong`);u&&(u.textContent=`${o} із ${T().length}`);const c=e.closest(".client-product-price");if(c?.classList.remove("is-saved"),c&&(c.offsetWidth,c.classList.add("is-saved"),window.setTimeout(()=>c.classList.remove("is-saved"),900)),k){_.updateClient(s.id,{productPrices:s.productPrices}).then(d=>{v(m.accounts,a.map(l=>l.id===d.id?d:l))}).catch(d=>{w=E(d,"Не вдалося зберегти персональну ціну."),y()});return}}}}});document.querySelector("#product-dialog")?.addEventListener("click",t=>{t.target===t.currentTarget&&It()});document.querySelector("#product-dialog")?.addEventListener("cancel",t=>{t.preventDefault(),It()});document.querySelector("#admin-product-dialog")?.addEventListener("click",t=>{t.target===t.currentTarget&&t.currentTarget.close()});document.querySelector("#profile-dialog")?.addEventListener("click",t=>{t.target===t.currentTarget&&t.currentTarget.close()});window.addEventListener("hashchange",Bt);async function Fa(){if(k){document.body.dataset.backend="loading";try{I(await _.products()),ct()&&await Et(),document.body.dataset.backend="online",N(),F(),Bt()}catch(t){document.body.dataset.backend="offline",console.error("ToffiPacks backend is unavailable:",t),window.location.hash.startsWith("#admin")&&(w="Сервер тимчасово недоступний. Дані не змінено.",y())}}}function Gt(){F(),C(!1),B(),R()}async function De(){if(!(!k||!ct()||j()?.role!=="client"))try{qt(await _.me()),Gt()}catch(t){t instanceof wt&&t.status===401&&(st(),localStorage.removeItem(m.session),Gt())}}window.addEventListener("storage",t=>{t.key===m.accounts&&j()?.role==="client"&&Gt()});window.addEventListener("focus",()=>{De()});window.setInterval(()=>{document.visibilityState==="visible"&&De()},2e4);C(!0);window.setTimeout(()=>C(!1),460);B();F();Bt();Ha();Fa();"serviceWorker"in navigator&&window.location.protocol==="https:"&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
