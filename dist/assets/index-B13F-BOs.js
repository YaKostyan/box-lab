(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=a(s);fetch(s.href,r)}})();const Oe={},Dt="toffipacks-api-session-v1",De=Oe,he=String(De?.VITE_API_BASE_URL??"").trim().replace(/\/$/,""),k=!!he;class vt extends Error{status;code;constructor(e,a,n="request_error"){super(a),this.status=e,this.code=n}}function st(){localStorage.removeItem(Dt)}function ct(){return!!localStorage.getItem(Dt)}async function P(t,e={}){if(!k)throw new vt(0,"Backend API is not configured.","api_disabled");const a=localStorage.getItem(Dt),n=await fetch(`${he}${t}`,{...e,headers:{Accept:"application/json",...e.body?{"Content-Type":"application/json"}:{},...a?{Authorization:`Bearer ${a}`}:{},...e.headers}}),s=await n.json().catch(()=>({}));if(!n.ok)throw n.status===401&&st(),new vt(n.status,s.error?.message??"Сервер не зміг виконати запит.",s.error?.code);return s}async function de(t,e){const a=await P(t,{method:"POST",body:JSON.stringify(e)});return localStorage.setItem(Dt,a.token),a.account}const S={products:async()=>(await P("/api/products")).products,login:(t,e)=>de("/api/auth/login",{phone:t,password:e}),register:t=>de("/api/auth/register",t),me:async()=>(await P("/api/auth/me")).account,updateMe:async t=>(await P("/api/auth/me",{method:"PATCH",body:JSON.stringify(t)})).account,logout:async()=>{try{await P("/api/auth/logout",{method:"POST"})}finally{st()}},createOrder:async t=>(await P("/api/orders",{method:"POST",body:JSON.stringify(t)})).order,myOrders:async()=>(await P("/api/me/orders")).orders,adminProducts:async()=>(await P("/api/admin/products")).products,createProduct:async t=>(await P("/api/admin/products",{method:"POST",body:JSON.stringify(t)})).product,updateProduct:async(t,e)=>(await P(`/api/admin/products/${encodeURIComponent(t)}`,{method:"PATCH",body:JSON.stringify(e)})).product,deleteProduct:t=>P(`/api/admin/products/${encodeURIComponent(t)}`,{method:"DELETE"}),resetProducts:async()=>(await P("/api/admin/products/reset",{method:"POST"})).products,adminOrders:async()=>(await P("/api/admin/orders")).orders,updateOrder:async(t,e)=>(await P(`/api/admin/orders/${encodeURIComponent(t)}`,{method:"PATCH",body:JSON.stringify(e)})).order,deleteOrder:t=>P(`/api/admin/orders/${encodeURIComponent(t)}`,{method:"DELETE"}),adminClients:async()=>(await P("/api/admin/clients")).clients,updateClient:async(t,e)=>(await P(`/api/admin/clients/${encodeURIComponent(t)}`,{method:"PATCH",body:JSON.stringify(e)})).client,backup:()=>P("/api/admin/backup")},te=5e4,et=1e3,Ne=2,Ue=1,yt=.5,Nt=[{id:"box-301",number:"301",name:"Самозбірна коробка №301",dimensions:{length:165,width:100,height:30},basePrice:5,sourceQuantity:1e3},{id:"box-302",number:"302",name:"Самозбірна коробка №302",dimensions:{length:130,width:130,height:50},basePrice:7,sourceQuantity:800},{id:"box-303",number:"303",name:"Самозбірна коробка №303",dimensions:{length:190,width:150,height:100},basePrice:17,sourceQuantity:800},{id:"box-304",number:"304",name:"Самозбірна коробка №304",dimensions:{length:230,width:150,height:35},basePrice:11,sourceQuantity:800},{id:"box-305",number:"305",name:"Самозбірна коробка №305",dimensions:{length:160,width:85,height:110},basePrice:6.5},{id:"box-306",number:"306",name:"Самозбірна коробка №306",dimensions:{length:145,width:145,height:40},basePrice:6.5,sourceQuantity:1e3},{id:"box-307",number:"307",name:"Самозбірна коробка №307",dimensions:{length:280,width:180,height:100},basePrice:18,sourceQuantity:500},{id:"box-308",number:"308",name:"Самозбірна коробка №308",dimensions:{length:250,width:180,height:40},basePrice:12,sourceQuantity:800},{id:"box-309",number:"309",name:"Самозбірна коробка №309",dimensions:{length:210,width:150,height:50},basePrice:11,sourceQuantity:900},{id:"box-310",number:"310",name:"Самозбірна коробка №310",dimensions:{length:260,width:260,height:50},basePrice:15,sourceQuantity:600},{id:"box-311",number:"311",name:"Самозбірна коробка №311",dimensions:{length:370,width:170,height:100},basePrice:17},{id:"box-101",number:"101",name:"Самозбірна коробка №101",dimensions:{length:178,width:115,height:48},basePrice:4,sourceQuantity:800}],He=[{question:"Як відбувається доставка?",answer:"Доставляємо по Києву та Київській області. Формат, точну адресу й вартість потрібно уточнити з менеджером під час підтвердження заявки."},{question:"Які строки виготовлення?",answer:"Строк залежить від розміру коробки, тиражу та завантаження виробництва. Менеджер називає точну дату до запуску замовлення."},{question:"Що отримує постійний клієнт?",answer:"Після підтвердження менеджером у кабінеті активується персональна ціна. Вона автоматично відображається в каталозі та кошику."},{question:"Як проходить оплата?",answer:"Форму оплати, рахунок і підсумкову суму менеджер погоджує з вами до початку виготовлення."},{question:"Чи працюєте ви з малим і великим бізнесом?",answer:"Так. Можна почати з невеликої партії або замовити регулярний великий тираж. Від 1 000 штук діє оптова ціна, а постійним клієнтам менеджер призначає персональну."},{question:"Чи робите коробки під індивідуальний запит?",answer:"Так. Якщо серед готових розмірів немає потрібного, вкажіть габарити й особливості замовлення в коментарі. Менеджер уточнить деталі та підготує розрахунок."}],be=[{id:"find-size",question:"Як обрати розмір?",answer:"У каталозі вказано внутрішні габарити кожної коробки. Знайдіть потрібний розмір за номером або габаритами, а якщо сумніваєтеся — зателефонуйте нам.",actionLabel:"Перейти до каталогу",actionHref:"#catalog"},{id:"calculate-price",question:"Як дізнатися ціну?",answer:"Ціна за штуку вказана в картці кожної коробки: окремо до 999 штук і від 1 000 штук. Постійним клієнтам менеджер призначає персональну ціну.",actionLabel:"Дивитися ціни",actionHref:"#catalog"},{id:"delivery",question:"Як працює доставка?",answer:"Доставляємо по Києву та Київській області. Формат, адресу й вартість менеджер погоджує під час підтвердження заявки.",actionLabel:"Умови доставки",actionHref:"#delivery"},{id:"lead-time",question:"Які строки виготовлення?",answer:"Строк залежить від розміру, тиражу та завантаження виробництва. Точну дату менеджер назве до запуску замовлення.",actionLabel:"Залишити заявку",actionHref:"#request"},{id:"personal-price",question:"Де побачити мої ціни?",answer:"Увійдіть до кабінету за номером телефону. Якщо менеджер призначив персональні ціни, вони автоматично з’являться в кабінеті, каталозі та кошику.",actionLabel:"Відкрити кабінет",actionHref:"#account"},{id:"custom-size",question:"Немає потрібного розміру?",answer:"Опишіть потрібні габарити, кількість та особливості у коментарі до заявки. Менеджер уточнить деталі й підготує окремий розрахунок.",actionLabel:"Описати запит",actionHref:"#request"}];function _(t){return new Intl.NumberFormat("uk-UA",{style:"currency",currency:"UAH",minimumFractionDigits:Number.isInteger(t)?0:2,maximumFractionDigits:2}).format(t)}function D(t,e){return t.basePrice+(e>=et?Ue:Ne)}function Ut(t,e,a){const n=Ht(t,a);return n!==null?n:D(t,e)}function Ht(t,e){if(!e?.partner)return null;const a=Number(e.productPrices?.[t.id]);return Number.isFinite(a)&&a>0?a:null}function Jt(t){const{length:e,width:a,height:n}=t.dimensions;return e*a*n}const m={accounts:"toffipacks-accounts-v3",orders:"toffipacks-orders-v3",session:"toffipacks-session-v3",cart:"toffipacks-cart-v1",products:"toffipacks-products-v1"},Fe=["toffipacks-fit-v1","toffipacks-measurements-v1"],U={phoneLabel:"068 818 14 99",phoneHref:"tel:+380688181499",email:"toffipacks26@gmail.com",emailHref:"mailto:toffipacks26@gmail.com",instagram:"https://www.instagram.com/toffipacks/",threads:"https://www.threads.com/@toffipacks"},ve=/^[\p{L}\p{N}._-]+$/u,$t=new Date().toISOString(),ye=()=>Object.fromEntries(Nt.map(t=>[t.id,Math.round((t.basePrice+yt)*100)/100])),$e=[{id:"account-admin",name:"Адміністратор ToffiPacks",phone:"+380000000001",company:"ToffiPacks",password:"admin123",role:"admin",partner:!1,fixedMarkup:yt,productPrices:{},createdAt:$t},{id:"account-partner",name:"Постійний клієнт",phone:"+380671112233",company:"",password:"client123",role:"client",partner:!0,fixedMarkup:yt,productPrices:ye(),createdAt:$t}],we=[];function Ft(t,e){try{const a=localStorage.getItem(t);return a?JSON.parse(a):e}catch{return e}}function v(t,e){localStorage.setItem(t,JSON.stringify(e))}function Be(){localStorage.getItem(m.accounts)||v(m.accounts,$e),localStorage.getItem(m.orders)||v(m.orders,we),localStorage.getItem(m.cart)||v(m.cart,[]),localStorage.getItem(m.products)||v(m.products,Nt.map(t=>({...t,active:!0,updatedAt:$t})))}Be();Fe.forEach(t=>localStorage.removeItem(t));k&&(v(m.accounts,[]),v(m.orders,[]),ct()||localStorage.removeItem(m.session));let dt="box-101",I=500,ee="",Wt="size",at=!1,le,ae=!1,lt=null,ne="",it="all",se="",Tt="Усі",q="",A="",ft="",w="";const nt=new Set;let Zt="",Yt;const _e=document.querySelector("#app");if(!_e)throw new Error("Root element #app was not found.");function B(){return Ft(m.accounts,$e).map(t=>({...t,productPrices:t.productPrices&&typeof t.productPrices=="object"?t.productPrices:t.partner?ye():{}}))}function C(){const t=Nt.map(e=>({...e,active:!0,updatedAt:$t}));return Ft(m.products,t).filter(e=>e&&typeof e.id=="string"&&typeof e.number=="string"&&Number.isFinite(e.basePrice)&&Number.isFinite(e.dimensions?.length)&&Number.isFinite(e.dimensions?.width)&&Number.isFinite(e.dimensions?.height)).map(e=>({...e,active:e.active!==!1,updatedAt:e.updatedAt||$t}))}function x(){return C().filter(t=>t.active)}function O(t){v(m.products,t)}function F(){return Ft(m.orders,we).map(e=>{if("items"in e&&Array.isArray(e.items))return{...e,statusHistory:Array.isArray(e.statusHistory)&&e.statusHistory.length?e.statusHistory:[{status:e.status,at:e.createdAt}]};const a=e;return{id:a.id,createdAt:a.createdAt,customerName:a.customerName,phone:a.phone,company:a.company,comment:a.comment,items:[{productId:a.productId,productNumber:a.productNumber,dimensions:a.dimensions,quantity:a.quantity,unitPrice:a.unitPrice,total:a.total,priceType:a.priceType}],total:a.total,accountId:a.accountId,status:a.status,statusHistory:[{status:a.status,at:a.createdAt}]}})}function z(){const t=x();return Ft(m.cart,[]).filter(e=>t.some(a=>a.id===e.productId)&&e.quantity>0)}function Q(){const t=localStorage.getItem(m.session);return B().find(e=>e.id===t)??null}function St(t){const e={...t},a=B().filter(n=>n.id!==t.id&&n.role!==t.role);return v(m.accounts,[e,...a]),localStorage.setItem(m.session,e.id),e}function Re(t,e,a,n){v(m.accounts,[t,...e]),v(m.orders,a),O(n),localStorage.setItem(m.session,t.id)}async function Ct(){if(!k||!ct())return null;try{const t=await S.me();if(t.role==="admin"){const[e,a,n]=await Promise.all([S.adminClients(),S.adminOrders(),S.adminProducts()]);Re(t,e,a,n)}else{const[e,a]=await Promise.all([S.myOrders(),S.products()]);St(t),v(m.orders,e),O(a)}return t}catch(t){if(t instanceof vt&&t.status===401)return st(),localStorage.removeItem(m.session),null;throw t}}function je(){const t=x();return t.find(e=>e.id===dt)??t[0]}function wt(t){return Number.isFinite(t)?Math.min(te,Math.max(1,Math.round(t))):1}function _t(t){let e=t.replace(/\D/g,"");return e.length===10&&e.startsWith("0")&&(e=`38${e}`),e.length===12&&e.startsWith("380")?`+${e}`:t.trim()}function tt(t){return _t(t).replace(/\D/g,"")}function o(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}function N(t){return`${t.length} × ${t.width} × ${t.height} мм`}function Et(t){const e=t%100,a=t%10;return e>=11&&e<=14?`${t} позицій`:a===1?`${t} позиція`:a>=2&&a<=4?`${t} позиції`:`${t} позицій`}function Ve(t){const e=t%100,a=t%10;return e>=11&&e<=14?`${t} розмірів`:a===1?`${t} розмір`:a>=2&&a<=4?`${t} розміри`:`${t} розмірів`}function re(t,e,a){return Ht(a,e)!==null?"Персональна ціна":t>=et?"Оптова ціна":"Роздрібна ціна"}function ie(t,e=!1){const{length:a,width:n,height:s}=t.dimensions,r=170+Math.min(100,a/3),i=58+Math.min(54,s/2.5),l=50+Math.min(44,n/4),c=72,d=e?70:82,u=d-l*.55,g=c+r,h=g+l,b=d+i;return`
    <svg class="box-visual${e?" box-visual--compact":""}" viewBox="0 0 470 270" role="img"
      aria-label="Схема коробки ${o(t.number)}, ${N(t.dimensions)}">
      <g class="box-visual__shape">
        <polygon class="box-visual__top" points="${c},${d} ${c+l},${u} ${h},${u} ${g},${d}" />
        <polygon class="box-visual__side" points="${g},${d} ${h},${u} ${h},${u+i} ${g},${b}" />
        <rect class="box-visual__front" x="${c}" y="${d}" width="${r}" height="${i}" />
        <rect class="box-visual__mark" x="${c+r*.35}" y="${d+i*.32}"
          width="${r*.3}" height="${Math.max(24,i*.34)}" rx="5" />
        <text class="box-visual__number" x="${c+r/2}" y="${d+i*.56}">№${o(t.number)}</text>
      </g>
      <g class="dimension-line dimension-line--length">
        <line x1="${c}" y1="${b+28}" x2="${g}" y2="${b+28}" />
        <line x1="${c}" y1="${b+20}" x2="${c}" y2="${b+36}" />
        <line x1="${g}" y1="${b+20}" x2="${g}" y2="${b+36}" />
        <rect x="${c+r/2-38}" y="${b+12}" width="76" height="32" rx="16" />
        <text x="${c+r/2}" y="${b+33}">${a} мм</text>
      </g>
      <g class="dimension-line dimension-line--height">
        <line x1="${c-26}" y1="${d}" x2="${c-26}" y2="${b}" />
        <line x1="${c-34}" y1="${d}" x2="${c-18}" y2="${d}" />
        <line x1="${c-34}" y1="${b}" x2="${c-18}" y2="${b}" />
        <rect x="2" y="${d+i/2-16}" width="66" height="32" rx="16" />
        <text x="35" y="${d+i/2+5}">${s} мм</text>
      </g>
      <g class="dimension-line dimension-line--width">
        <line x1="${g+8}" y1="${d-8}" x2="${h+8}" y2="${u-8}" />
        <rect x="${h-54}" y="${Math.max(4,u-48)}" width="76" height="32" rx="16" />
        <text x="${h-16}" y="${Math.max(25,u-27)}">${n} мм</text>
      </g>
    </svg>
  `}function Se(){return`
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
  `}function Qe(){return`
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
            ${Se()}
          </div>

          <div class="support-questions" aria-label="Готові питання">
            <p>Що вас цікавить?</p>
            <div>
              ${be.map((t,e)=>`
                    <button type="button" data-support-topic="${o(t.id)}" aria-pressed="false">
                      <span>${String(e+1).padStart(2,"0")}</span>
                      <strong>${o(t.question)}</strong>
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
  `}function ze(){return`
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
            <div><dt>Опт</dt><dd>від 1 000 штук</dd></div>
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
            <p>Від 1 000 штук діє оптова ціна, а постійним клієнтам менеджер призначає персональну.</p>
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
          ${He.map((t,e)=>`
                <details${e===0?" open":""}>
                  <summary><span>${o(t.question)}</span><i aria-hidden="true"></i></summary>
                  <p>${o(t.answer)}</p>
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
          <a class="contact-card" href="${U.phoneHref}">
            <span class="contact-card__label">Телефон</span>
            <strong>${U.phoneLabel}</strong>
            <small>Зателефонувати</small>
          </a>
          <a class="contact-card" href="${U.emailHref}">
            <span class="contact-card__label">Пошта</span>
            <strong>${U.email}</strong>
            <small>Написати листа</small>
          </a>
          <a class="contact-card" href="${U.instagram}" target="_blank" rel="noopener noreferrer">
            <span class="contact-card__label">Instagram</span>
            <strong>@toffipacks</strong>
            <small>Відкрити профіль</small>
          </a>
          <a class="contact-card" href="${U.threads}" target="_blank" rel="noopener noreferrer">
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
          <a href="${U.phoneHref}">${U.phoneLabel}</a>
          <a href="${U.emailHref}">${U.email}</a>
          <div class="footer-contacts__social">
            <a href="${U.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="${U.threads}" target="_blank" rel="noopener noreferrer">Threads</a>
          </div>
        </address>
        <p>Самозбірні коробки за точним внутрішнім розміром.</p>
        <span>© 2026 ToffiPacks</span>
      </div>
    </footer>

    ${Qe()}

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
  `}_e.innerHTML=ze();function Ke(){const t=document.querySelector("#support-panel"),e=document.querySelector("#support-trigger");!t||!e||!t.hidden||(t.hidden=!1,e.setAttribute("aria-expanded","true"),e.setAttribute("aria-label","Закрити швидку підтримку"),window.requestAnimationFrame(()=>{t.classList.add("is-open"),t.querySelector("[data-support-topic]")?.focus({preventScroll:!0})}))}function qt(t=!0){const e=document.querySelector("#support-panel"),a=document.querySelector("#support-trigger");!e||!a||e.hidden||(e.classList.remove("is-open"),a.setAttribute("aria-expanded","false"),a.setAttribute("aria-label","Відкрити швидку підтримку"),window.setTimeout(()=>{e.classList.contains("is-open")||(e.hidden=!0)},240),t&&a.focus({preventScroll:!0}))}function Je(t){const e=be.find(s=>s.id===t),a=document.querySelector("#support-conversation"),n=document.querySelector("#support-panel");!e||!a||!n||(Zt=e.id,window.clearTimeout(Yt),n.classList.add("has-answer","is-thinking"),document.querySelectorAll("[data-support-topic]").forEach(s=>{const r=s.dataset.supportTopic===e.id;s.classList.toggle("is-active",r),s.setAttribute("aria-pressed",String(r))}),a.innerHTML=`
    <div class="support-answer-stage">
      <div class="support-answer-question"><span>${o(e.question)}</span></div>
      <div class="support-message support-message--bot support-message--typing" aria-label="Помічник готує відповідь">
        <i></i><i></i><i></i>
      </div>
    </div>
  `,Yt=window.setTimeout(()=>{Zt===e.id&&(n.classList.remove("is-thinking"),a.innerHTML=`
      <div class="support-answer-stage">
        <div class="support-answer-question"><span>${o(e.question)}</span></div>
        <div class="support-answer-card">
          <span class="support-answer-card__label"><i aria-hidden="true"></i> Відповідь помічника</span>
          <p>${o(e.answer)}</p>
          <a href="${o(e.actionHref)}" data-support-action>${o(e.actionLabel)} <i aria-hidden="true">→</i></a>
        </div>
        <button class="support-answer-back" type="button" data-support-back><span aria-hidden="true">←</span> Обрати інше питання</button>
      </div>
    `)},460))}function We(){const t=document.querySelector("#support-panel"),e=document.querySelector("#support-conversation");!t||!e||(window.clearTimeout(Yt),Zt="",t.classList.remove("has-answer","is-thinking"),e.innerHTML=Se(),document.querySelectorAll("[data-support-topic]").forEach(a=>{a.classList.remove("is-active"),a.setAttribute("aria-pressed","false")}),window.setTimeout(()=>document.querySelector("[data-support-topic]")?.focus({preventScroll:!0}),80))}const X=document.querySelector("#product-grid"),zt=document.querySelector("#catalog-count");function Ze(t){const e=Q(),a=D(t,1),n=D(t,et),s=Ht(t,e);return`
    <article
      class="product-card${t.id===dt?" is-selected":""}"
      data-product-card="${o(t.id)}"
    >
      <div class="product-card__head">
        <span class="product-card__number">№${o(t.number)}</span>
        <span class="product-card__size-label">внутрішній розмір</span>
      </div>
      <div class="product-card__visual">${ie(t,!0)}</div>
      <h3>${N(t.dimensions)}</h3>
      <div class="product-card__prices">
        ${s!==null?`<div class="partner-price"><span>Твоя ціна</span><strong>${_(s)}<small>/шт.</small></strong></div>`:`
              <div><span>1–999 шт.</span><strong>${_(a)}</strong></div>
              <div><span>від 1000 шт.</span><strong>${_(n)}</strong></div>
            `}
      </div>
      <span class="button button--card product-card__cta" aria-hidden="true">Детальніше</span>
      <button
        class="product-card__open"
        type="button"
        data-open-product="${o(t.id)}"
        aria-label="Відкрити коробку №${o(t.number)}, ${N(t.dimensions)}"
      ></button>
    </article>
  `}function Ye(t){const e=Q(),a=Ut(t,I,e),n=a*I;return`
    <div class="product-modal">
      <div class="product-modal__visual">
        <div class="product-modal__labels">
          <span>№${o(t.number)}</span>
        </div>
        <div class="product-modal__drawing">${ie(t,!0)}</div>
        <p>Внутрішній розмір · Д × Ш × В</p>
      </div>
      <div class="product-modal__content">
        <p class="eyebrow"><span></span> Внутрішній розмір</p>
        <h2 id="product-dialog-title">${N(t.dimensions)}</h2>

        <div class="product-modal__rules">
          <div><span>1–999 шт.</span><strong>${_(D(t,1))} / шт.</strong></div>
          <div><span>від 1 000 шт.</span><strong>${_(D(t,et))} / шт.</strong></div>
        </div>

        <div class="quantity-block quantity-block--modal">
          <div class="quantity-block__label">
            <label for="modal-quantity-input">Кількість</label>
            <output id="modal-quantity-output">${I.toLocaleString("uk-UA")} шт.</output>
          </div>
          <div class="quantity-control">
            <button type="button" data-quantity-step="-100" aria-label="Зменшити кількість на 100">−</button>
            <input id="modal-quantity-input" type="number" min="1" max="${te}" value="${I}" />
            <button type="button" data-quantity-step="100" aria-label="Збільшити кількість на 100">+</button>
          </div>
          <div class="quantity-presets quantity-presets--modal" aria-label="Швидкий вибір кількості">
            ${[100,500,1e3,5e3,1e4,5e4].map(s=>`<button type="button" data-quantity="${s}">${s.toLocaleString("uk-UA")}</button>`).join("")}
          </div>
        </div>

        <div class="product-modal__total" aria-live="polite">
          <div><span id="modal-price-tier">${re(I,e,t)}</span><strong id="modal-unit-price">${_(a)} / шт.</strong></div>
          <div><span>Весь тираж</span><strong id="modal-total">${_(n)}</strong></div>
        </div>

        <div class="product-modal__actions">
          <button class="button button--primary" type="button" data-product-to-cart>Додати до кошика</button>
        </div>
      </div>
    </div>
  `}function qe(){const t=document.querySelector("#product-dialog");if(!t?.open||!lt)return;const e=x().find(d=>d.id===lt);if(!e)return;const a=Q(),n=Ut(e,I,a),s=t.querySelector("#modal-quantity-input");s&&(s.value=String(I));const r=t.querySelector("#modal-quantity-output");r&&(r.value=`${I.toLocaleString("uk-UA")} шт.`);const i=t.querySelector("#modal-price-tier");i&&(i.textContent=re(I,a,e));const l=t.querySelector("#modal-unit-price");l&&(l.textContent=`${_(n)} / шт.`);const c=t.querySelector("#modal-total");c&&(c.textContent=_(n*I)),t.querySelectorAll("[data-quantity]").forEach(d=>{d.classList.toggle("is-active",Number(d.dataset.quantity)===I)})}function Kt(t){const e=x().find(s=>s.id===t),a=document.querySelector("#product-dialog"),n=document.querySelector("#product-dialog-content");!e||!a||!n||(lt=e.id,Xe(e.id),n.innerHTML=Ye(e),a.classList.remove("is-closing"),typeof a.showModal=="function"?a.showModal():a.setAttribute("open",""),qe())}function Mt(t){const e=document.querySelector("#product-dialog");if(!e){lt=null;return}const a=()=>{e.classList.remove("is-closing"),e.open&&typeof e.close=="function"?e.close():e.removeAttribute("open"),lt=null};if(!e.open||window.matchMedia("(prefers-reduced-motion: reduce)").matches){a();return}e.classList.contains("is-closing")||(e.classList.add("is-closing"),window.setTimeout(a,230))}function Ge(){const t=x(),e=ee.trim().toLocaleLowerCase("uk-UA");return t.filter(n=>{const s=`${n.number} ${n.name} ${N(n.dimensions)}`.toLocaleLowerCase("uk-UA");return!e||s.includes(e)}).sort((n,s)=>Wt==="price"?n.basePrice-s.basePrice:Wt==="number"?n.number.localeCompare(s.number,"uk-UA",{numeric:!0}):Jt(n)-Jt(s))}function ue(t){if(!X)return;const e=new Map;if(X.querySelectorAll("[data-product-card]").forEach(n=>{const s=n.dataset.productCard;s&&e.set(s,n.getBoundingClientRect())}),X.innerHTML=t,X.classList.remove("is-filtering"),ae=!0,window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const a=Array.from(X.querySelectorAll("[data-product-card]"));window.requestAnimationFrame(()=>{a.forEach((n,s)=>{const r=e.get(n.dataset.productCard??""),i=n.getBoundingClientRect();r?n.animate([{transform:`translate(${r.left-i.left}px, ${r.top-i.top}px) scale(0.985)`,opacity:.72},{transform:"translate(0, 0) scale(1)",opacity:1}],{duration:520,delay:s*26,easing:"cubic-bezier(.22,1,.36,1)"}):n.animate([{transform:"translateY(24px) scale(.97)",opacity:0},{transform:"translateY(0) scale(1)",opacity:1}],{duration:460,delay:45+s*42,easing:"cubic-bezier(.22,1,.36,1)"})})})}function E(t=!1){if(!X||!zt)return;const e=document.querySelector("#catalog-more"),a=document.querySelector("#catalog-more-button");if(t){zt.textContent="Оновлюємо список…",e&&(e.hidden=!0),ae?X.classList.add("is-filtering"):X.innerHTML=Array.from({length:6},()=>'<div class="product-skeleton" aria-hidden="true"><i></i><i></i><i></i></div>').join("");return}const n=Ge();if(zt.textContent=`${n.length} із ${x().length} розмірів`,!n.length){ue(`
      <div class="empty-state">
        <div class="empty-state__box" aria-hidden="true"></div>
        <h3>Готового розміру немає.</h3>
        <p>Змініть запит або залиште заявку з потрібним розміром.</p>
        <div class="empty-state__actions">
          <a class="button button--primary" href="#request">Описати свій розмір</a>
        </div>
      </div>
    `),e&&(e.hidden=!0);return}const r=window.matchMedia("(max-width: 680px)").matches&&!ee.trim()&&n.length>4,i=r&&!at?n.slice(0,4):n;ue(i.map(Ze).join("")),e&&a&&(e.hidden=!r,a.textContent=at?"Згорнути каталог":`Показати всі ${n.length} розмірів`,a.setAttribute("aria-expanded",String(at)))}function ke(){window.clearTimeout(le),E(!0),le=window.setTimeout(()=>E(!1),ae?150:320)}function R(){W(),qe()}function Xe(t){x().some(e=>e.id===t)&&(dt=t,E(!1),R())}function Lt(t){I=wt(t),R()}function ta(t,e){const a=document.querySelector("#cart-button");if(!t||!a||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const n=t.getBoundingClientRect(),s=a.getBoundingClientRect(),r=document.createElement("div");r.className="cart-flight",r.setAttribute("aria-hidden","true"),r.innerHTML=`<span class="cart-flight__lid"></span><span class="cart-flight__front">№${o(e.number)}</span><span class="cart-flight__side"></span>`,r.style.left=`${n.left+n.width/2-44}px`,r.style.top=`${n.top+n.height/2-28}px`,document.body.append(r);const i=s.left+s.width/2-(n.left+n.width/2),l=s.top+s.height/2-(n.top+n.height/2);r.classList.add("is-closing"),window.setTimeout(()=>{r.animate([{transform:"translate(0, 0) scale(1) rotate(0deg)",opacity:1},{transform:`translate(${i*.28}px, ${l*.2-34}px) scale(.78) rotate(-5deg)`,opacity:1,offset:.34},{transform:`translate(${i}px, ${l}px) scale(.12) rotate(8deg)`,opacity:.25}],{duration:720,easing:"cubic-bezier(.55,.04,.18,1)",fill:"forwards"}).addEventListener("finish",()=>r.remove(),{once:!0})},180)}function ea(t,e,a=null){const n=x().find(l=>l.id===t);if(!n)return;ta(a,n);const s=z(),r=s.find(l=>l.productId===t);r?r.quantity=wt(e):s.push({productId:t,quantity:wt(e)}),v(m.cart,s),W();const i=document.querySelector("#cart-button");i?.classList.remove("is-updated"),i?.offsetWidth,i?.classList.add("is-updated")}function Ae(t,e){const a=z(),n=a.find(s=>s.productId===t);n&&(n.quantity=wt(e),v(m.cart,a),W())}function aa(t){v(m.cart,z().filter(e=>e.productId!==t)),W()}function na(t,e){const a=t.reduce((s,r)=>s+r.quantity,0);return`
    <div class="cart-stack-panel">
      <div class="cart-stack" aria-hidden="true">${t.slice(0,6).map((s,r)=>{const i=x().find(d=>d.id===s.productId);if(!i)return"";const l=Math.cbrt(Jt(i)),c=Math.max(128,Math.min(204,116+l*.55));return`
        <span class="cart-stack__box" data-stack-index="${r}" data-stack-width="${Math.round(c)}">
          <span class="cart-stack__lid"></span>
          <span class="cart-stack__front">
            <i>№${o(i.number)}</i>
            <b></b>
          </span>
          <span class="cart-stack__side"></span>
        </span>
      `}).join("")}</div>
      <div class="cart-stack-panel__copy">
        <span class="technical-label">Одне замовлення</span>
        <strong>${Ve(t.length)}</strong>
        <p>Кількість і ціна кожного розміру рахуються окремо.</p>
        <div class="cart-stack-panel__meta">
          <span><small>Загальний тираж</small><b>${a.toLocaleString("uk-UA")} шт.</b></span>
          <span><small>Сума кошика</small><b>${_(e)}</b></span>
        </div>
      </div>
    </div>
  `}function W(){const t=document.querySelector("#request-summary"),e=document.querySelector("#cart-count"),a=document.querySelector('#request-form button[type="submit"]'),n=z(),s=Q();if(e&&(e.textContent=String(n.length)),a&&(a.disabled=n.length===0),!t)return;if(!n.length){t.innerHTML=`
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
    `;return}let r=0;const i=n.map(l=>{const c=x().find(g=>g.id===l.productId);if(!c)return"";const d=Ut(c,l.quantity,s),u=d*l.quantity;return r+=u,`
        <article class="cart-item">
          <div class="cart-item__index">№${o(c.number)}</div>
          <div class="cart-item__info">
            <strong>${N(c.dimensions)}</strong>
            <span>${_(d)} / шт.</span>
          </div>
          <label class="cart-item__quantity">
            <span>Кількість</span>
            <div class="cart-item__quantity-control">
              <button type="button" data-cart-step="-100" data-cart-product="${o(c.id)}" aria-label="Зменшити кількість коробки №${o(c.number)} на 100">−</button>
              <input class="input" type="number" min="1" max="${te}" value="${l.quantity}" data-cart-quantity="${o(c.id)}" />
              <button type="button" data-cart-step="100" data-cart-product="${o(c.id)}" aria-label="Збільшити кількість коробки №${o(c.number)} на 100">+</button>
            </div>
          </label>
          <div class="cart-item__total">
            <span>Сума</span>
            <strong>${_(u)}</strong>
          </div>
          <div class="cart-item__actions">
            <button class="cart-item__edit" type="button" data-edit-cart="${o(c.id)}" aria-label="Змінити коробку №${o(c.number)}">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m13.8 3.2 3 3L7.4 15.6l-4 .8.8-4 9.6-9.2Z"/><path d="m11.9 5.1 3 3"/></svg>
            </button>
            <button class="cart-item__remove" type="button" data-remove-cart="${o(c.id)}" aria-label="Прибрати коробку №${o(c.number)} з кошика">×</button>
          </div>
        </article>
      `}).join("");t.innerHTML=`
    ${na(n,r)}
    <div class="cart-list">${i}</div>
    <div class="cart-summary__total">
      <span>${Et(n.length)}</span>
      <div><small>Загальна вартість</small><strong>${_(r)}</strong></div>
    </div>
    <div class="cart-summary__actions">
      <a class="cart-continue" href="#catalog">+ Додати ще один розмір</a>
      <button type="button" data-clear-cart>Очистити кошик</button>
    </div>
  `,t.querySelectorAll("[data-stack-index]").forEach(l=>{l.style.setProperty("--stack-index",l.dataset.stackIndex??"0"),l.style.setProperty("--stack-width",`${l.dataset.stackWidth??0}px`)})}function sa(t){const e=F().find(r=>r.id===t);if(!e)return;const a=new Set(x().map(r=>r.id)),n=e.items.filter(r=>a.has(r.productId)).map(r=>({productId:r.productId,quantity:wt(r.quantity)}));if(!n.length)return;const s=z().filter(r=>!n.some(i=>i.productId===r.productId));v(m.cart,[...s,...n]),W(),window.location.hash="request",window.setTimeout(()=>document.querySelector("#request")?.scrollIntoView({behavior:"smooth",block:"start"}),80)}function j(){const t=document.querySelector("#account-button"),e=Q();if(!t)return;t.textContent=e?e.name.split(" ")[0]:"Кабінет",t.classList.toggle("is-signed-in",!!e);const a=document.querySelector("#request-account-hint");a&&(a.textContent=e?e.name:"Гість");const n=document.querySelector("#request-form");if(n&&e){const s=(r,i)=>{const l=n.elements.namedItem(r);l instanceof HTMLInputElement&&!l.value&&(l.value=i)};s("name",e.name),s("phone",e.phone),s("company",e.company)}W()}function ra(){const t=Q();if(t){const e=F().filter(c=>c.accountId===t.id).slice().reverse(),a=e.filter(c=>c.status!=="Закрита").length,n=e.reduce((c,d)=>c+d.total,0),s=t.name.split(/\s+/).filter(Boolean).slice(0,2).map(c=>c[0]).join("").toLocaleUpperCase("uk-UA"),r=x().flatMap(c=>{const d=Ht(c,t);return d===null?[]:[{product:c,price:d}]}),i=r.length,l=i>0;return`
      <div class="account-dashboard">
        <section class="account-dashboard__hero">
          <div class="account-identity">
            <span class="account-avatar">${o(s||"TP")}</span>
            <div>
              <p class="eyebrow eyebrow--light"><span></span> Особистий кабінет</p>
              <h1 id="account-page-title">${o(t.name)}</h1>
              <p>${o(t.phone)}${t.company?` · ${o(t.company)}`:""}</p>
            </div>
          </div>
          <div class="account-dashboard__hero-actions">
            <span class="account-client-badge">${t.partner?"Постійний клієнт":"Новий клієнт"}</span>
            <button class="account-logout" type="button" id="logout-button">Вийти</button>
          </div>
          <div class="account-price-card${l?" is-partner":""}">
            <span>Ваші ціни</span>
            <strong>${l?"Персональні ціни активні":"Стандартні ціни"}</strong>
            <p>${l?`Окремі ціни застосовано для ${i} розмірів у каталозі та кошику.`:"Усі суми показані одразу в кінцевому вигляді."}</p>
          </div>
        </section>

        <div class="account-kpis">
          <article><span>Усі заявки</span><strong>${e.length}</strong><small>оформлено</small></article>
          <article><span>Активні</span><strong>${a}</strong><small>потребують уваги</small></article>
          <article><span>Сума заявок</span><strong>${_(n)}</strong><small>загальна вартість</small></article>
        </div>

        <section class="account-personal-prices${l?" is-active":""}">
          <div class="account-personal-prices__head">
            <div>
              <p class="eyebrow"><span></span> Ваш персональний прайс</p>
              <h2>${l?"Ціни, доступні тільки вам.":"Персональні ціни ще не налаштовані."}</h2>
            </div>
            <p>${l?"Менеджер задає кінцеву ціну окремо для кожного розміру. Вона автоматично використовується в усіх розрахунках після входу.":"Після узгодження менеджер додасть індивідуальні ціни для потрібних коробок."}</p>
          </div>
          ${l?`<div class="account-personal-prices__grid">
                  ${r.map(({product:c,price:d},u)=>`
                        <button type="button" data-account-price-product="${o(c.id)}">
                          <span class="account-personal-prices__index">${String(u+1).padStart(2,"0")}</span>
                          <span class="account-personal-prices__product"><strong>№${o(c.number)}</strong><small>${N(c.dimensions)}</small></span>
                          <span class="account-personal-prices__value"><strong>${_(d)}</strong><small>за 1 шт.</small></span>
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
              ${e.length?e.map(c=>{const d=c.items.reduce((u,g)=>u+g.quantity,0);return`
                          <article class="account-order">
                            <div class="account-order__main">
                              <span>${o(c.id)}</span>
                              <strong>${Et(c.items.length)}</strong>
                              <small>${d.toLocaleString("uk-UA")} шт. загалом</small>
                            </div>
                            <div class="account-order__price"><strong>${_(c.total)}</strong><small>загальна сума</small></div>
                            <div class="account-order__meta"><span>${o(c.status)}</span><time datetime="${c.createdAt}">${new Date(c.createdAt).toLocaleDateString("uk-UA")}</time></div>
                            <div class="account-order__items">
                              ${c.items.map(u=>`<span><b>№${o(u.productNumber)}</b> ${N(u.dimensions)} · ${u.quantity.toLocaleString("uk-UA")} шт.</span>`).join("")}
                            </div>
                            ${Gt(c)}
                            <button class="account-order__repeat" type="button" data-repeat-order="${o(c.id)}">Повторити замовлення</button>
                          </article>
                        `}).join(""):'<div class="account-empty"><strong>Заявок ще немає.</strong><p>Оберіть розмір, вкажіть кількість і збережіть першу заявку.</p><a class="button button--primary" href="#catalog">До каталогу</a></div>'}
            </div>
          </section>

          <aside class="account-sidebar">
            <article class="account-profile-card">
              <div><p class="technical-label">Профіль</p><button class="text-link" type="button" data-edit-profile>Дані клієнта</button></div>
              <dl>
                <div><dt>Телефон</dt><dd>${o(t.phone)}</dd></div>
                <div><dt>Компанія</dt><dd>${o(t.company||"Не вказано")}</dd></div>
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
  `}function V(){const t=document.querySelector("#account-page-content");t&&(t.innerHTML=ra())}function ia(t){return`
    <div class="profile-editor">
      <p class="eyebrow"><span></span> Дані клієнта</p>
      <h2 id="profile-dialog-title">Оновити профіль.</h2>
      <p>Телефон використовується для входу та зв’язку щодо заявки.</p>
      <form id="profile-form" novalidate>
        <label class="field"><span>Ім’я *</span><input class="input" name="name" value="${o(t.name)}" autocomplete="name" required /></label>
        <label class="field"><span>Телефон *</span><input class="input" name="phone" type="tel" inputmode="tel" autocomplete="tel" value="${o(t.phone)}" pattern="[+]?380[0-9]{9}" required /></label>
        <label class="field"><span>Компанія</span><input class="input" name="company" value="${o(t.company)}" autocomplete="organization" /></label>
        <label class="field"><span>Новий пароль</span><input class="input" name="password" type="password" minlength="8" maxlength="200" autocomplete="new-password" placeholder="Залиште порожнім, щоб не змінювати" /></label>
        <label class="field"><span>Поточний пароль</span><input class="input" name="currentPassword" type="password" maxlength="200" autocomplete="current-password" placeholder="Потрібен для зміни телефону або пароля" /></label>
        <div class="form-status" data-profile-status aria-live="polite"></div>
        <div class="profile-editor__actions">
          <button class="button button--ghost" type="button" data-close-profile>Скасувати</button>
          <button class="button button--primary" type="submit">Зберегти дані</button>
        </div>
      </form>
    </div>
  `}function oa(){const t=Q(),e=document.querySelector("#profile-dialog"),a=document.querySelector("#profile-dialog-content");!t||!e||!a||(a.innerHTML=ia(t),typeof e.showModal=="function"?e.showModal():e.setAttribute("open",""),a.querySelector('input[name="name"]')?.focus())}async function ca(t){t.classList.add("was-validated");const e=t.querySelector("[data-profile-status]");if(!t.reportValidity()){e&&(e.className="form-status is-error",e.textContent="Перевірте ім’я, телефон і новий пароль.");return}const a=Q();if(!a)return;const n=new FormData(t),s=_t(String(n.get("phone")??"")),r=B();if(r.some(u=>u.id!==a.id&&tt(u.phone)===tt(s))){e&&(e.className="form-status is-error",e.textContent="Акаунт із таким номером уже існує.");return}const i=String(n.get("password")??""),l=String(n.get("currentPassword")??""),c=!!i||tt(s)!==tt(a.phone);if(c&&!l){e&&(e.className="form-status is-error",e.textContent="Щоб змінити телефон або пароль, вкажіть поточний пароль.");return}if(!k&&c&&a.password!==l){e&&(e.className="form-status is-error",e.textContent="Поточний пароль невірний.");return}if(k){try{const u=await S.updateMe({name:String(n.get("name")??"").trim(),phone:s,company:String(n.get("company")??"").trim(),...i?{password:i}:{},...c?{currentPassword:l}:{}});St(u),document.querySelector("#profile-dialog")?.close(),j(),V(),R(),E(!1)}catch(u){e&&(e.className="form-status is-error",e.textContent=M(u,"Не вдалося оновити профіль."))}return}const d=r.map(u=>u.id===a.id?{...u,name:String(n.get("name")??"").trim(),phone:s,company:String(n.get("company")??"").trim(),password:i||u.password}:u);v(m.accounts,d),document.querySelector("#profile-dialog")?.close(),j(),V(),R(),E(!1)}function It(t,e,a){const n=t.querySelector("[data-auth-status]");n&&(n.textContent=e,n.className=`form-status is-${a}`)}function M(t,e){return t instanceof vt?t.message:e}function da(t,e){const a=tt(t),n=B().find(s=>tt(s.phone)===a&&s.password===e);return n?(localStorage.setItem(m.session,n.id),n):null}async function pe(t,e=!1){if(t.classList.add("was-validated"),!t.reportValidity())return;const a=new FormData(t);let n=null;if(k)try{const s=await S.login(String(a.get("phone")??""),String(a.get("password")??""));e&&s.role!=="admin"?st():(n=St(s),await Ct())}catch(s){It(t,M(s,"Сервер авторизації недоступний."),"error");return}else n=da(String(a.get("phone")??""),String(a.get("password")??""));if(!n||e&&n.role!=="admin"){It(t,e?"Потрібен акаунт менеджера.":"Невірний телефон або пароль.","error");return}j(),R(),E(!1),e?y():(V(),window.location.hash="account")}async function la(t){if(t.classList.add("was-validated"),!t.reportValidity())return;const e=new FormData(t),a=_t(String(e.get("phone")??""));if(k){try{const r=await S.register({name:String(e.get("name")??"").trim(),phone:a,company:String(e.get("company")??"").trim(),password:String(e.get("password")??"")});St(r),v(m.orders,[]),j(),R(),E(!1),V(),window.location.hash="account"}catch(r){It(t,M(r,"Не вдалося створити акаунт."),"error")}return}const n=B();if(n.some(r=>tt(r.phone)===tt(a))){It(t,"Акаунт із таким номером уже існує.","error");return}const s={id:`account-${Date.now().toString(36)}`,name:String(e.get("name")??"").trim(),phone:a,company:String(e.get("company")??"").trim(),password:String(e.get("password")??""),role:"client",partner:!1,fixedMarkup:yt,productPrices:{},createdAt:new Date().toISOString()};n.push(s),v(m.accounts,n),localStorage.setItem(m.session,s.id),j(),R(),E(!1),V(),window.location.hash="account"}async function ua(t){const e=document.querySelector("#request-status"),a=z();if(!a.length){e&&(e.className="form-status is-error",e.textContent="Додайте хоча б одну коробку до кошика.");return}if(t.classList.add("was-validated"),!t.reportValidity()){e&&(e.className="form-status is-error",e.textContent="Перевірте обов’язкові поля та згоду.");return}const n=new FormData(t),s=Q(),r=_t(String(n.get("phone")??"")),i=s??B().find(h=>_t(h.phone)===r),l=a.flatMap(h=>{const b=x().find(K=>K.id===h.productId);if(!b)return[];const T=Ut(b,h.quantity,s);return[{productId:b.id,productNumber:b.number,dimensions:b.dimensions,quantity:h.quantity,unitPrice:T,total:T*h.quantity,priceType:re(h.quantity,s,b)}]}),c=l.reduce((h,b)=>h+b.total,0);if(k){const h=t.querySelector('button[type="submit"]');h&&(h.disabled=!0,h.dataset.originalText=h.textContent??"",h.textContent="Зберігаємо заявку…");try{const b=await S.createOrder({customerName:String(n.get("name")??"").trim(),phone:r,company:String(n.get("company")??"").trim(),comment:String(n.get("comment")??"").trim(),items:a.map(T=>({productId:T.productId,quantity:T.quantity}))});v(m.orders,[...F().filter(T=>T.id!==b.id),b]),v(m.cart,[]),W(),V(),e&&(e.className="form-status is-success",e.innerHTML=`<strong>Заявку ${o(b.id)} створено.</strong><span>${Et(b.items.length)} на суму ${_(b.total)}. Менеджер побачить її в адмінці.</span>${Gt(b,!0)}`)}catch(b){e&&(e.className="form-status is-error",e.textContent=M(b,"Не вдалося передати заявку на сервер."))}finally{h&&(h.disabled=!1,h.textContent=h.dataset.originalText||"Надіслати заявку",h.focus())}return}const d=new Date().toISOString(),u={id:`TP-${Date.now().toString(36).toUpperCase()}`,createdAt:d,customerName:String(n.get("name")??"").trim(),phone:r,company:String(n.get("company")??"").trim(),comment:String(n.get("comment")??"").trim(),items:l,total:c,accountId:i?.id,status:"Нова",statusHistory:[{status:"Нова",at:d}]},g=F();g.push(u),v(m.orders,g),v(m.cart,[]),W(),V(),e&&(e.className="form-status is-success",e.innerHTML=`<strong>Заявку ${o(u.id)} створено.</strong><span>${Et(u.items.length)} на суму ${_(u.total)}. Номер можна повідомити менеджеру.</span>${Gt(u,!0)}`),t.querySelector('button[type="submit"]')?.focus()}const xe=["Нова","У роботі","Уточнення","Підтверджена","Закрита"],me=["Отримано","Уточнення","Підтверджено","Готово"];function pa(t){return t==="Закрита"?3:t==="Підтверджена"?2:t==="Уточнення"?1:0}function Gt(t,e=!1){const a=pa(t.status);return`
    <div class="order-progress${e?" order-progress--compact":""}" aria-label="Статус заявки: ${o(me[a])}">
      ${me.map((n,s)=>`
        <div class="order-progress__step${s<a?" is-complete":""}${s===a?" is-current":""}">
          <span aria-hidden="true">${s<a?'<svg viewBox="0 0 16 16"><path d="m3 8 3 3 7-7" /></svg>':String(s+1).padStart(2,"0")}</span>
          <strong>${n}</strong>
        </div>
      `).join("")}
    </div>
  `}function Ot(t){return t==="Нова"?"is-new":t==="У роботі"?"is-progress":t==="Уточнення"?"is-clarifying":t==="Підтверджена"?"is-confirmed":"is-closed"}function Le(t){return`
    <div class="order-status-control ${Ot(t.status)}" data-order-status-control>
      <button class="order-status-control__trigger" type="button" data-order-status-trigger aria-haspopup="listbox" aria-expanded="false">
        <span class="order-status-control__dot" aria-hidden="true"></span>
        <span>${o(t.status)}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
      </button>
      <div class="order-status-control__menu" role="listbox" aria-label="Статус заявки ${o(t.id)}" hidden>
        ${xe.map(e=>`
            <button class="${Ot(e)}" type="button" role="option" aria-selected="${e===t.status}" data-order-status-option="${o(e)}" data-order-id="${o(t.id)}">
              <span class="order-status-control__dot" aria-hidden="true"></span>
              <span>${o(e)}</span>
              ${e===t.status?'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8 3 3 7-7" /></svg>':""}
            </button>
          `).join("")}
      </div>
    </div>
  `}function gt(t){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),n=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${n}`}function ht(t){const[e,a,n]=t.split("-").map(Number);return new Date(e,Math.max(0,(a||1)-1),n||1,12)}function rt(t){return ht(t).toLocaleDateString("uk-UA",{day:"2-digit",month:"2-digit",year:"numeric"})}function Pe(t=!1){const a=gt(new Date),s=ht(ft||q||a),r=new Date(s.getFullYear(),s.getMonth(),1,12);ft=gt(r);const i=(r.getDay()+6)%7,l=new Date(r);l.setDate(r.getDate()-i);const c=Array.from({length:42},(T,K)=>{const Y=new Date(l);Y.setDate(l.getDate()+K);const L=gt(Y),kt=Y.getMonth()!==r.getMonth(),G=L===q,pt=L===A,mt=G||pt,At=!!(q&&A&&L>q&&L<A);return`<button class="${[kt?"is-outside":"",At?"is-in-range":"",G?"is-range-start":"",pt?"is-range-end":"",mt?"is-selected":"",L===a?"is-today":""].filter(Boolean).join(" ")}" type="button" data-calendar-date="${L}" aria-label="${Y.toLocaleDateString("uk-UA",{day:"numeric",month:"long",year:"numeric"})}" aria-pressed="${mt}">${Y.getDate()}</button>`}).join(""),d=q?A&&A!==q?`${rt(q)} — ${rt(A)}`:rt(q):"Усі дати",u=q&&A?Math.round((ht(A).getTime()-ht(q).getTime())/864e5)+1:0,g=q?A?u===1?"Обрано один день":`Обрано ${u} дн.`:"Тепер оберіть кінець":"Оберіть початок",h=q?A?`${rt(q)} — ${rt(A)}`:`Початок: ${rt(q)}`:"Перший клік — початкова дата",b=r.toLocaleDateString("uk-UA",{month:"long",year:"numeric"});return`
    <div class="admin-calendar${t?" is-open":""}" data-admin-calendar>
      <button class="admin-calendar__trigger" type="button" data-calendar-trigger aria-haspopup="dialog" aria-expanded="${t}">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2v3m10-3v3M3 8h14M4 4h12a1 1 0 0 1 1 1v12H3V5a1 1 0 0 1 1-1Z" /></svg>
        <span><small>Період заявок</small><strong>${o(d)}</strong></span>
        <svg class="admin-calendar__chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
      </button>
      <div class="admin-calendar__popover" role="dialog" aria-label="Оберіть період заявок"${t?"":" hidden"}>
        <div class="admin-calendar__head">
          <strong>${o(b)}</strong>
          <div>
            <button type="button" data-calendar-month="-1" aria-label="Попередній місяць"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m10 3-5 5 5 5" /></svg></button>
            <button type="button" data-calendar-month="1" aria-label="Наступний місяць"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg></button>
          </div>
        </div>
        <div class="admin-calendar__range-state${q&&!A?" is-pending":""}" aria-live="polite">
          <span aria-hidden="true">${q&&A?"✓":q?"2":"1"}</span>
          <div><strong>${o(g)}</strong><small>${o(h)}</small></div>
        </div>
        <div class="admin-calendar__weekdays" aria-hidden="true">${["Пн","Вт","Ср","Чт","Пт","Сб","Нд"].map(T=>`<span>${T}</span>`).join("")}</div>
        <div class="admin-calendar__days">${c}</div>
        <div class="admin-calendar__footer">
          <button type="button" data-calendar-clear${q?"":" disabled"}>Очистити</button>
          <small>Дати включно</small>
        </div>
      </div>
    </div>
  `}function ma(){return window.location.hash==="#admin-orders"?"orders":window.location.hash==="#admin-clients"?"clients":window.location.hash==="#admin-products"?"products":"overview"}function fa(t,e,a,n){return[{view:"overview",href:"#admin",label:"Огляд"},{view:"orders",href:"#admin-orders",label:"Замовлення",count:e},{view:"clients",href:"#admin-clients",label:"Клієнти",count:a},{view:"products",href:"#admin-products",label:"Товари",count:n}].map((r,i)=>`
        <a class="admin-nav__link${t===r.view?" is-active":""}" href="${r.href}"${t===r.view?' aria-current="page"':""}>
          <span>${String(i+1).padStart(2,"0")}</span>
          <strong>${r.label}</strong>
          ${r.count===void 0?"":`<b>${r.count}</b>`}
        </a>
      `).join("")}function ga(t,e,a){const n=F(),s=B().filter(l=>l.role==="client"),r=C().length,i=w?`<div class="admin-notice" role="status"><span>Готово</span><p>${o(w)}</p></div>`:"";return w="",`
    <div class="admin-workspace">
      <aside class="admin-sidebar-nav">
        <div class="admin-sidebar-nav__head">
          <span class="technical-label">ToffiPacks / Control</span>
          <h2>Управління</h2>
          <p>Замовлення, клієнти й каталог в одному кабінеті.</p>
        </div>
        <nav class="admin-nav" aria-label="Розділи адмінки">
          ${fa(e,n.length,s.length,r)}
        </nav>
        <div class="admin-sidebar-nav__footer">
          <span>Ви увійшли як</span>
          <strong>${o(t.name)}</strong>
          <small>${o(t.phone)}</small>
          <button class="text-link" id="admin-logout" type="button">Вийти</button>
        </div>
      </aside>
      <main class="admin-main">
        ${i}
        ${a}
      </main>
    </div>
  `}function ha(t){const e=`${t.id} ${t.customerName} ${t.phone} ${t.company}`.toLocaleLowerCase("uk-UA");return`
    <article class="order-card" data-admin-order data-status="${o(t.status)}" data-date="${t.createdAt.slice(0,10)}" data-search="${o(e)}">
      <div class="order-card__top">
        <div><span>${o(t.id)}</span><strong>${o(t.customerName)}</strong></div>
        ${Le(t)}
      </div>
      <div class="order-card__grid">
        <div><span>Контакт</span><a href="tel:${o(t.phone)}">${o(t.phone)}</a><small>Телефон клієнта</small></div>
        <div><span>Позицій</span><strong>${t.items.length}</strong><small>${t.items.reduce((a,n)=>a+n.quantity,0).toLocaleString("uk-UA")} шт. загалом</small></div>
        <div><span>Сума</span><strong>${_(t.total)}</strong><small>кінцева вартість</small></div>
      </div>
      <div class="order-card__items">
        ${t.items.map(a=>`
              <div>
                <span>№${o(a.productNumber)}</span>
                <strong>${N(a.dimensions)}</strong>
                <small>${a.quantity.toLocaleString("uk-UA")} шт. · ${_(a.unitPrice)} / шт.</small>
                <b>${_(a.total)}</b>
              </div>
            `).join("")}
      </div>
      ${t.company||t.comment?`<p class="order-card__comment">${o(t.company)}${t.company&&t.comment?" · ":""}${o(t.comment)}</p>`:""}
      <div class="order-status-history" aria-label="Історія статусів">
        <span>Історія</span>
        <div>
          ${(t.statusHistory??[{status:t.status,at:t.createdAt}]).slice().reverse().slice(0,5).map(a=>`<p><strong>${o(a.status)}</strong><time datetime="${o(a.at)}">${new Date(a.at).toLocaleString("uk-UA")}</time></p>`).join("")}
        </div>
      </div>
      <label class="order-card__manager-note">
        <span>Нотатка менеджера</span>
        <textarea data-order-note="${o(t.id)}" rows="2" placeholder="Домовленості після дзвінка, дата або деталі">${o(t.managerNote??"")}</textarea>
      </label>
      <div class="order-card__footer">
        <time datetime="${t.createdAt}">${new Date(t.createdAt).toLocaleString("uk-UA")}</time>
        <button type="button" data-delete-order="${o(t.id)}">
          <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 5h12M7 2h4l1 3H6l1-3Zm-2 3 1 11h6l1-11M8 8v5m3-5v5" /></svg>
          Видалити заявку
        </button>
      </div>
    </article>
  `}function ba(t){const e=`${t.id} ${t.customerName} ${t.phone} ${t.company}`.toLocaleLowerCase("uk-UA"),a=t.items.reduce((n,s)=>n+s.quantity,0);return`
    <article
      class="kanban-card ${Ot(t.status)}"
      draggable="true"
      data-kanban-card
      data-admin-order
      data-order-id="${o(t.id)}"
      data-status="${o(t.status)}"
      data-date="${t.createdAt.slice(0,10)}"
      data-search="${o(e)}"
    >
      <div class="kanban-card__top">
        <span>${o(t.id)}</span>
        <time datetime="${t.createdAt}">${new Date(t.createdAt).toLocaleDateString("uk-UA",{day:"2-digit",month:"short"})}</time>
      </div>
      <div class="kanban-card__client">
        <strong>${o(t.customerName)}</strong>
        <a href="tel:${o(t.phone)}">${o(t.phone)}</a>
        ${t.company?`<small>${o(t.company)}</small>`:""}
      </div>
      <div class="kanban-card__summary">
        <span><b>${t.items.length}</b> поз.</span>
        <span><b>${a.toLocaleString("uk-UA")}</b> шт.</span>
        <strong>${_(t.total)}</strong>
      </div>
      ${Le(t)}
      <details class="kanban-card__details">
        <summary>Склад і нотатки <span aria-hidden="true">+</span></summary>
        <div class="kanban-card__items">
          ${t.items.map(n=>`<p><span>№${o(n.productNumber)} · ${N(n.dimensions)}</span><strong>${n.quantity.toLocaleString("uk-UA")} шт.</strong></p>`).join("")}
        </div>
        ${t.comment?`<p class="kanban-card__comment">${o(t.comment)}</p>`:""}
        <label class="kanban-card__note">
          <span>Нотатка менеджера</span>
          <textarea data-order-note="${o(t.id)}" rows="2" placeholder="Домовленості після дзвінка">${o(t.managerNote??"")}</textarea>
        </label>
        <div class="kanban-card__history">
          ${(t.statusHistory??[{status:t.status,at:t.createdAt}]).slice(-3).reverse().map(n=>`<span><b>${o(n.status)}</b><time datetime="${o(n.at)}">${new Date(n.at).toLocaleString("uk-UA")}</time></span>`).join("")}
        </div>
        <button class="kanban-card__delete" type="button" data-delete-order="${o(t.id)}">Видалити заявку</button>
      </details>
    </article>
  `}function va(t,e){const a=e.filter(n=>n.status===t);return`
    <section class="kanban-column ${Ot(t)}" data-kanban-column data-kanban-status="${o(t)}">
      <header class="kanban-column__head">
        <span class="kanban-column__dot" aria-hidden="true"></span>
        <strong>${o(t)}</strong>
        <b data-kanban-count>${a.length}</b>
      </header>
      <div class="kanban-column__body">
        ${a.map(ba).join("")}
        <div class="kanban-column__empty"><span aria-hidden="true">+</span><p>Перетягніть заявку сюди</p></div>
      </div>
    </section>
  `}function ya(t,e){const a=t.filter(i=>i.status!=="Закрита").length,n=t.reduce((i,l)=>i+l.total,0),s=x().length,r=t.slice(0,3);return`
    <div class="admin-page-heading admin-page-heading--overview">
      <div><p class="eyebrow"><span></span> Панель керування</p><h1 id="admin-title">Все важливе<br />на одному екрані.</h1></div>
      <p>Швидкий стан каталогу, заявок і клієнтів. Детальна робота винесена в окремі розділи.</p>
    </div>
    <div class="admin-stats admin-stats--large">
      <article><span>Усі заявки</span><strong>${t.length}</strong><small>${a} потребують уваги</small></article>
      <article><span>Оборот заявок</span><strong>${_(n)}</strong><small>сума збережених розрахунків</small></article>
      <article><span>Клієнти</span><strong>${e.length}</strong><small>${e.filter(i=>i.partner).length} постійних</small></article>
      <article><span>Товари на сайті</span><strong>${s}</strong><small>${C().length-s} приховано</small></article>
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
        ${r.length?r.map(ha).join(""):'<div class="admin-empty"><h3>Заявок ще немає.</h3><p>Нові замовлення з сайту з’являться тут.</p></div>'}
      </div>
    </section>
  `}function $a(t){const e=["Усі","Нова","У роботі","Уточнення","Підтверджена","Закрита"];return`
    <div class="admin-page-heading">
      <div><p class="eyebrow"><span></span> Замовлення</p><h1 id="admin-title">Заявки без хаосу.</h1></div>
      <p>Пошук за клієнтом або номером, швидка зміна статусу та повний склад кожного замовлення.</p>
    </div>
    <div class="admin-toolbar">
      <label class="admin-search"><span class="sr-only">Пошук заявок</span><input id="admin-order-search" type="search" value="${o(se)}" placeholder="Номер, ім’я або телефон" /></label>
      ${Pe()}
      <div class="admin-filter-chips" aria-label="Фільтр за статусом">
        ${e.map(a=>`<button class="${Tt===a?"is-active":""}" type="button" data-admin-order-filter="${a}">${a}</button>`).join("")}
      </div>
    </div>
    <div class="admin-results-meta"><strong id="admin-order-count">${t.length}</strong><span>заявок показано</span></div>
    <div class="admin-kanban" id="admin-orders-list" aria-label="Канбан заявок">
      ${t.length?xe.map(a=>va(a,t)).join(""):'<div class="admin-empty"><h3>Заявок ще немає.</h3><p>Нові замовлення з сайту з’являться тут.</p></div>'}
    </div>
  `}function wa(t){return`
    <div class="client-prices-panel__head">
      <div>
        <span class="technical-label">Персональний прайс</span>
        <h3>Окрема ціна для кожної коробки</h3>
      </div>
      <p>Вкажіть кінцеву ціну за одну штуку. Це не відсоток і не загальна знижка.</p>
    </div>
    <div class="client-product-prices">
      ${C().map((e,a)=>{const n=Number(t.productPrices?.[e.id]),s=Number.isFinite(n)&&n>0;return`
            <label class="client-product-price${e.active?"":" is-hidden"}">
              <span class="client-product-price__index">${String(a+1).padStart(2,"0")}</span>
              <span class="client-product-price__product">
                <strong>№${o(e.number)} · ${N(e.dimensions)}</strong>
                <small>${e.active?"Доступна на сайті":"Прихована в каталозі"}</small>
              </span>
              <span class="client-product-price__public">
                <small>Звичайна / оптова</small>
                <strong>${_(D(e,1))} / ${_(D(e,et))}</strong>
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
                    value="${s?n:""}"
                    placeholder="Не задано"
                    data-client-product-price="${o(e.id)}"
                    data-client-id="${o(t.id)}"
                    ${t.partner?"":"disabled"}
                  />
                  <em>грн / шт.</em>
                </span>
              </span>
            </label>
          `}).join("")}
    </div>
  `}function _a(t){if(!nt.size){const e=t.find(a=>a.partner)??t[0];e&&nt.add(e.id)}return`
    <div class="admin-page-heading">
      <div><p class="eyebrow"><span></span> Клієнти</p><h1 id="admin-title">Контакти й особливі умови.</h1></div>
      <p>Знайдіть клієнта за телефоном, активуйте статус постійного та задайте окрему кінцеву ціну для кожної коробки.</p>
    </div>
    <div class="admin-toolbar admin-toolbar--clients">
      <label class="admin-search"><span class="sr-only">Пошук клієнтів</span><input id="admin-client-search" type="search" placeholder="Ім’я, компанія або телефон" /></label>
    </div>
    <div class="clients-table clients-table--expanded">
      <div class="clients-table__head"><span>Клієнт</span><span>Статус</span><span>Персональні ціни</span></div>
      ${t.length?t.map(e=>{const a=nt.has(e.id),n=C().filter(s=>Number(e.productPrices?.[s.id])>0).length;return`
                <article class="client-card" data-admin-client data-search="${o(`${e.name} ${e.company} ${e.phone}`.toLocaleLowerCase("uk-UA"))}">
                  <div class="client-row">
                    <div class="client-row__identity"><strong>${o(e.name)}</strong><span>${o(e.company||"Без компанії")}</span><a href="tel:${o(e.phone)}">${o(e.phone)}</a></div>
                    <label class="partner-toggle"><input type="checkbox" data-partner-toggle="${o(e.id)}"${e.partner?" checked":""} /><span>${e.partner?"Постійний":"Звичайний"}</span></label>
                    <button class="client-prices-toggle${a?" is-open":""}" type="button" data-client-prices-toggle="${o(e.id)}" aria-expanded="${a}" aria-controls="client-prices-${o(e.id)}">
                      <span><strong>${n} із ${C().length}</strong><small>цін налаштовано</small></span>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 9 5 5 5-5" /></svg>
                    </button>
                  </div>
                  <section class="client-prices-panel${a?" is-open":""}" id="client-prices-${o(e.id)}"${a?"":" hidden"}>
                    ${wa(e)}
                  </section>
                </article>
              `}).join(""):'<div class="admin-empty"><h3>Клієнтів ще немає.</h3></div>'}
    </div>
  `}function oe(){const t=ne.trim().toLocaleLowerCase("uk-UA");return C().filter(e=>{const a=!t||`${e.number} ${e.name} ${N(e.dimensions)}`.toLocaleLowerCase("uk-UA").includes(t),n=it==="all"||(it==="active"?e.active:!e.active);return a&&n})}function Te(){const t=oe();return t.length?t.map(e=>`
        <article class="admin-product-card${e.active?"":" is-hidden"}" data-admin-product="${o(e.id)}">
          <div class="admin-product-card__visual">${ie(e,!1)}</div>
          <div class="admin-product-card__content">
            <div class="admin-product-card__top"><span>№${o(e.number)}</span><b>${e.active?"На сайті":"Приховано"}</b></div>
            <h3>${N(e.dimensions)}</h3>
            <p>${o(e.name)}</p>
            <dl>
              <div><dt>1–999 шт.</dt><dd>${_(D(e,1))}</dd></div>
              <div><dt>від 1000 шт.</dt><dd>${_(D(e,et))}</dd></div>
            </dl>
            <div class="admin-product-card__actions">
              <button class="button button--primary button--small" type="button" data-edit-product="${o(e.id)}">Редагувати</button>
              <button class="button button--ghost button--small" type="button" data-toggle-product="${o(e.id)}">${e.active?"Приховати":"Показати"}</button>
              <button class="admin-danger-link" type="button" data-delete-product="${o(e.id)}">Видалити</button>
            </div>
          </div>
        </article>
      `).join(""):'<div class="admin-empty"><h3>Нічого не знайдено.</h3><p>Змініть пошук або фільтр видимості.</p></div>'}function Sa(){return`
    <div class="admin-page-heading admin-page-heading--products">
      <div><p class="eyebrow"><span></span> Товари</p><h1 id="admin-title">Каталог під контролем.</h1></div>
      <div class="admin-page-heading__action"><p>Окрема сторінка для розмірів, цін і видимості коробок.</p><button class="button button--primary" type="button" data-create-product>Додати коробку</button></div>
    </div>
    <div class="admin-toolbar admin-toolbar--products">
      <label class="admin-search"><span class="sr-only">Пошук товарів</span><input id="admin-product-search" type="search" value="${o(ne)}" placeholder="Номер або розмір" /></label>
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
    <div class="admin-products-grid" id="admin-product-list">${Te()}</div>
  `}function y(){const t=document.querySelector("#admin-content");if(!t)return;const e=Q();if(!e||e.role!=="admin"){t.innerHTML=`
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
    `;return}const a=F().slice().reverse(),n=B().filter(i=>i.role==="client"),s=ma();let r=ya(a,n);s==="orders"&&(r=$a(a)),s==="clients"&&(r=_a(n)),s==="products"&&(r=Sa()),t.innerHTML=ga(e,s,r),s==="orders"&&bt()}function bt(){const t=se.trim().toLocaleLowerCase("uk-UA");let e=0;document.querySelectorAll("[data-admin-order]").forEach(n=>{const s=!t||(n.dataset.search??"").includes(t),r=Tt==="Усі"||n.dataset.status===Tt,i=n.dataset.date??"",l=!q||!A&&i===q||!!(A&&i>=q&&i<=A);n.hidden=!(s&&r&&l),n.hidden||(e+=1)}),document.querySelectorAll("[data-kanban-column]").forEach(n=>{const r=Array.from(n.querySelectorAll("[data-admin-order]")).filter(l=>!l.hidden).length,i=n.querySelector("[data-kanban-count]");i&&(i.textContent=String(r)),n.classList.toggle("is-empty-filtered",r===0)});const a=document.querySelector("#admin-order-count");a&&(a.textContent=String(e))}function Pt(t){document.querySelectorAll("[data-order-status-control]").forEach(e=>{e!==t&&(e.classList.remove("is-open"),e.querySelector(".order-status-control__menu")?.setAttribute("hidden",""),e.querySelector("[data-order-status-trigger]")?.setAttribute("aria-expanded","false"))})}function Ce(){const t=document.querySelector("[data-admin-calendar]");t&&(t.classList.remove("is-open"),t.querySelector(".admin-calendar__popover")?.setAttribute("hidden",""),t.querySelector("[data-calendar-trigger]")?.setAttribute("aria-expanded","false"))}function xt(t,e){const a=document.querySelector("[data-admin-calendar]");a&&(a.outerHTML=Pe(t),e&&window.requestAnimationFrame(()=>document.querySelector(`[data-admin-calendar] ${e}`)?.focus()))}async function Ee(t,e){const a=F(),n=a.find(r=>r.id===t);if(!n||n.status===e)return;if(k){try{const r=await S.updateOrder(t,{status:e});v(m.orders,a.map(i=>i.id===t?r:i))}catch(r){w=M(r,"Не вдалося змінити статус заявки.")}y();return}const s=n.status;n.status=e,n.statusHistory=[...n.statusHistory??[{status:s,at:n.createdAt}],{status:e,at:new Date().toISOString()}],v(m.orders,a),y()}document.addEventListener("dragstart",t=>{const e=t.target,a=e.closest("[data-kanban-card]");if(!a||e.closest("button, a, input, textarea, summary, details")){a&&t.preventDefault();return}const n=a.dataset.orderId;!n||!t.dataTransfer||(t.dataTransfer.effectAllowed="move",t.dataTransfer.setData("text/plain",n),a.classList.add("is-dragging"),document.querySelector(".admin-kanban")?.classList.add("is-drag-active"))});document.addEventListener("dragend",()=>{document.querySelectorAll(".is-dragging, .is-drag-over").forEach(t=>{t.classList.remove("is-dragging","is-drag-over")}),document.querySelector(".admin-kanban")?.classList.remove("is-drag-active")});document.addEventListener("dragover",t=>{const e=t.target.closest("[data-kanban-status]");e&&(t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect="move"),document.querySelectorAll(".kanban-column.is-drag-over").forEach(a=>{a!==e&&a.classList.remove("is-drag-over")}),e.classList.add("is-drag-over"))});document.addEventListener("dragleave",t=>{const e=t.target.closest("[data-kanban-status]");!e||e.contains(t.relatedTarget)||e.classList.remove("is-drag-over")});document.addEventListener("drop",t=>{const e=t.target.closest("[data-kanban-status]"),a=t.dataTransfer?.getData("text/plain");!e||!a||!e.dataset.kanbanStatus||(t.preventDefault(),e.classList.remove("is-drag-over"),Ee(a,e.dataset.kanbanStatus))});function qa(t){const e=t.trim().toLocaleLowerCase("uk-UA");document.querySelectorAll("[data-admin-client]").forEach(a=>{a.hidden=!!e&&!(a.dataset.search??"").includes(e)})}function ka(){const t=document.querySelector("#admin-product-list");t&&(t.innerHTML=Te());const e=document.querySelector("#admin-product-count");e&&(e.textContent=String(oe().length))}function H(){const t=x();if(!t.length)return;t.some(n=>n.id===dt)||(dt=t[0].id);const e=document.querySelector("#hero-product-count");e&&(e.textContent=String(t.length));const a=document.querySelector("#catalog-ready-label");a&&(a.innerHTML=`<span></span> ${t.length} готових розмірів`),E(!1),R(),W()}function Aa(t){const e=!!t,a=t??{id:"",number:"",name:"",dimensions:{length:180,width:120,height:50},basePrice:5,active:!0};return`
    <div class="admin-product-editor">
      <p class="eyebrow"><span></span> ${e?"Редагування товару":"Новий товар"}</p>
      <h2 id="admin-product-dialog-title">${e?`Коробка №${o(a.number)}`:"Додати коробку"}</h2>
      <p>Після збереження товар одразу оновиться в каталозі.</p>
      <form id="admin-product-form" novalidate>
        <input type="hidden" name="productId" value="${o(a.id)}" />
        <div class="admin-editor-grid admin-editor-grid--identity">
          <label class="field"><span>Номер *</span><input class="input" name="number" value="${o(a.number)}" maxlength="20" required /></label>
          <label class="field"><span>Назва</span><input class="input" name="name" value="${o(a.name)}" placeholder="Самозбірна коробка" /></label>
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
          <label class="field"><span>Базова ціна, грн *</span><input class="input" name="basePrice" type="number" min="0.01" max="10000" step="0.01" value="${a.basePrice}" required /></label>
          <div class="admin-editor-price-preview"><span>На сайті зараз</span><strong>${_(D(a,1))}</strong><small>опт: ${_(D(a,et))}</small></div>
        </div>
        <label class="checkbox admin-editor-active"><input name="active" type="checkbox"${a.active?" checked":""} /><span>Показувати товар у каталозі</span></label>
        <div class="form-status" data-product-form-status aria-live="polite"></div>
        <div class="admin-editor-actions">
          <button class="button button--ghost" type="button" data-close-admin-product>Скасувати</button>
          <button class="button button--primary" type="submit">${e?"Зберегти зміни":"Створити товар"}</button>
        </div>
      </form>
    </div>
  `}function fe(t){const e=document.querySelector("#admin-product-dialog"),a=document.querySelector("#admin-product-editor");if(!e||!a)return;const n=t?C().find(s=>s.id===t):void 0;a.innerHTML=Aa(n),typeof e.showModal=="function"?e.showModal():e.setAttribute("open",""),a.querySelector('input[name="number"]')?.focus()}async function xa(t){t.classList.add("was-validated");const e=t.querySelector("[data-product-form-status]");if(!t.reportValidity()){e&&(e.className="form-status is-error",e.textContent="Перевірте обов’язкові поля.");return}const a=new FormData(t),n=String(a.get("productId")??""),s=String(a.get("number")??"").trim(),r=C(),i=r.find(g=>g.id===n);if(!ve.test(s)){e&&(e.className="form-status is-error",e.textContent="У номері можна використовувати літери, цифри, крапку, дефіс і підкреслення.");return}if(r.some(g=>g.number.toLocaleLowerCase("uk-UA")===s.toLocaleLowerCase("uk-UA")&&g.id!==n)){e&&(e.className="form-status is-error",e.textContent="Товар із таким номером уже існує.");return}const l=a.get("active")==="on";if(i?.active&&!l&&x().length<=1){e&&(e.className="form-status is-error",e.textContent="У каталозі має залишитися хоча б один активний товар.");return}const c=i?.id??`box-${s.toLocaleLowerCase("uk-UA").replace(/[^a-zа-яіїєґ0-9]+/giu,"-")}-${Date.now().toString(36)}`,d={...i,id:c,number:s,name:String(a.get("name")??"").trim()||`Самозбірна коробка №${s}`,dimensions:{length:Number(a.get("length")),width:Number(a.get("width")),height:Number(a.get("height"))},basePrice:Number(a.get("basePrice")),active:l,updatedAt:new Date().toISOString()};if(k){try{const g=i?await S.updateProduct(i.id,d):await S.createProduct({number:d.number,name:d.name,dimensions:d.dimensions,basePrice:d.basePrice,sourceQuantity:d.sourceQuantity,active:d.active}),h=i?r.map(b=>b.id===i.id?g:b):[...r,g];O(h),H(),document.querySelector("#admin-product-dialog")?.close(),w=i?`Товар №${s} оновлено.`:`Товар №${s} додано до каталогу.`,y()}catch(g){e&&(e.className="form-status is-error",e.textContent=M(g,"Не вдалося зберегти товар на сервері."))}return}const u=i?r.map(g=>g.id===i.id?d:g):[...r,d];O(u),H(),document.querySelector("#admin-product-dialog")?.close(),w=i?`Товар №${s} оновлено.`:`Товар №${s} додано до каталогу.`,y()}function ge(t,e){const a=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),n=URL.createObjectURL(a),s=document.createElement("a");s.href=n,s.download=t,s.click(),window.setTimeout(()=>URL.revokeObjectURL(n),0)}function La(t,e,a){const n=new Blob([e],{type:a}),s=URL.createObjectURL(n),r=document.createElement("a");r.href=s,r.download=t,r.click(),window.setTimeout(()=>URL.revokeObjectURL(s),0)}function Pa(t){const e=String(t);return/[;"\n\r]/.test(e)?`"${e.replaceAll('"','""')}"`:e}function Ta(){const t=["number","name","length","width","height","basePrice","active"],e=C().map(a=>[a.number,a.name,a.dimensions.length,a.dimensions.width,a.dimensions.height,a.basePrice,a.active].map(Pa).join(";"));return`\uFEFF${[t.join(";"),...e].join(`\r
`)}`}function Ca(){return{version:1,createdAt:new Date().toISOString(),accounts:B(),orders:F(),products:C(),cart:z()}}function Ea(t){if(!t||typeof t!="object")return!1;const e=t;if(e.version!==1||!Array.isArray(e.accounts)||!Array.isArray(e.orders)||!Array.isArray(e.products))return!1;const a=e.accounts.every(r=>r&&typeof r.id=="string"&&typeof r.phone=="string"&&(r.role==="admin"||r.role==="client")),n=e.products.every(r=>r&&typeof r.id=="string"&&typeof r.number=="string"&&Number.isFinite(r.basePrice)&&[r.dimensions?.length,r.dimensions?.width,r.dimensions?.height].every(i=>Number.isFinite(i)&&Number(i)>0)),s=e.orders.every(r=>r&&typeof r.id=="string"&&typeof r.phone=="string"&&Array.isArray(r.items)&&Number.isFinite(r.total));return a&&n&&s&&e.accounts.some(r=>r.role==="admin")}async function Ma(t){const e=t.files?.[0];if(e){if(k){w="Серверну копію можна завантажити, а відновлення виконується тільки на сервері адміністратором інфраструктури.",t.value="",y();return}try{const a=JSON.parse(await e.text());if(!Ea(a))throw new Error("Файл не є коректною резервною копією ToffiPacks.");if(!window.confirm("Відновити локальні дані з цієї копії? Поточні заявки, клієнти й товари буде замінено."))return;v(m.accounts,a.accounts),v(m.orders,a.orders),v(m.products,a.products),v(m.cart,Array.isArray(a.cart)?a.cart:[]),B().some(n=>n.id===localStorage.getItem(m.session))||localStorage.removeItem(m.session),H(),j(),V(),w=`Резервну копію від ${new Date(a.createdAt).toLocaleString("uk-UA")} відновлено.`,y()}catch(a){w=a instanceof Error?a.message:"Не вдалося відновити резервну копію.",y()}finally{t.value=""}}}function Ia(t){const e=[];let a=[],n="",s=!1;for(let r=0;r<t.length;r+=1){const i=t[r];i==='"'?s&&t[r+1]==='"'?(n+='"',r+=1):s=!s:i===";"&&!s?(a.push(n.trim()),n=""):(i===`
`||i==="\r")&&!s?(i==="\r"&&t[r+1]===`
`&&(r+=1),a.push(n.trim()),a.some(Boolean)&&e.push(a),a=[],n=""):n+=i}return a.push(n.trim()),a.some(Boolean)&&e.push(a),e}function Oa(t){const e=Ia(t.replace(/^\uFEFF/,"")),a=e.shift()?.map(d=>d.trim())??[],n=["number","name","length","width","height","basePrice","active"];if(!n.every(d=>a.includes(d)))throw new Error(`Потрібні колонки: ${n.join(", ")}`);const s=Object.fromEntries(a.map((d,u)=>[d,u])),r=C(),i=new Map(r.map(d=>[d.number.toLocaleLowerCase("uk-UA"),d])),l=e.map(d=>{const u=L=>d[s[L]]?.trim()??"",g=u("number"),h=L=>Number(u(L).replace(",",".")),b={length:h("length"),width:h("width"),height:h("height")},T=h("basePrice");if(!ve.test(g)||!Object.values(b).every(L=>Number.isFinite(L)&&L>0)||!Number.isFinite(T)||T<=0)throw new Error(`Некоректні дані для коробки ${g||"без номера"}.`);const K=i.get(g.toLocaleLowerCase("uk-UA")),Y=u("active").toLocaleLowerCase("uk-UA");return{...K,id:K?.id??`box-${g.toLocaleLowerCase("uk-UA").replace(/[^a-zа-яіїєґ0-9]+/giu,"-")}-${Date.now().toString(36)}`,number:g,name:u("name")||K?.name||`Самозбірна коробка №${g}`,dimensions:b,basePrice:T,active:!["false","0","ні","no"].includes(Y),updatedAt:new Date().toISOString()}}),c=new Set(l.map(d=>d.number.toLocaleLowerCase("uk-UA")));return[...r.filter(d=>!c.has(d.number.toLocaleLowerCase("uk-UA"))),...l]}async function Da(t){const e=t.files?.[0];if(e)try{const a=Oa(await e.text());if(!window.confirm(`Імпортувати ${a.length} товарів? Позиції з однаковими номерами буде оновлено.`))return;if(k){const n=await S.adminProducts();for(const s of a){const r=n.find(i=>i.id===s.id||i.number.toLocaleLowerCase("uk-UA")===s.number.toLocaleLowerCase("uk-UA"));r?await S.updateProduct(r.id,s):await S.createProduct({number:s.number,name:s.name,dimensions:s.dimensions,basePrice:s.basePrice,sourceQuantity:s.sourceQuantity,active:s.active})}O(await S.adminProducts()),H(),w="CSV імпортовано на сервер. Каталог оновлено.",y();return}O(a),H(),w="CSV імпортовано. Каталог оновлено.",y()}catch(a){w=a instanceof Error?a.message:"Не вдалося прочитати CSV.",y()}finally{t.value=""}}function Bt(){const t=document.querySelector("#admin-page"),e=document.querySelector("#account-page"),a=document.querySelector("#main"),n=document.querySelector(".site-header"),s=document.querySelector(".site-footer"),r=document.querySelector("#support-widget"),i=document.querySelector(".demo-strip"),l=["#admin","#admin-orders","#admin-clients","#admin-products"].includes(window.location.hash),c=window.location.hash==="#account";t&&(t.hidden=!l),e&&(e.hidden=!c),a&&(a.hidden=l||c),n&&(n.hidden=l||c),s&&(s.hidden=l||c),r&&(r.hidden=l),i&&(i.hidden=l||c),document.body.classList.toggle("is-admin",l),document.body.classList.toggle("is-account",c),l?(qt(!1),y(),k&&ct()&&Ct().then(()=>y()).catch(d=>{w=M(d,"Не вдалося оновити дані адмінки."),y()}),window.scrollTo({top:0})):c&&(V(),k&&ct()&&Ct().then(()=>{j(),V()}).catch(()=>{}),window.scrollTo({top:0}))}function Na(){const t=document.querySelectorAll(".reveal");if(!("IntersectionObserver"in window)){t.forEach(a=>a.classList.add("is-visible"));return}const e=new IntersectionObserver(a=>{a.forEach(n=>{n.isIntersecting&&(n.target.classList.add("is-visible"),e.unobserve(n.target))})},{threshold:.12});t.forEach(a=>e.observe(a))}document.querySelector("#menu-button")?.addEventListener("click",t=>{const e=t.currentTarget,a=document.querySelector("#site-nav"),n=e.getAttribute("aria-expanded")!=="true";e.setAttribute("aria-expanded",String(n)),a?.classList.toggle("is-open",n)});document.querySelector("#support-trigger")?.addEventListener("click",()=>{document.querySelector("#support-panel")?.hidden?Ke():qt()});document.querySelector("[data-support-close]")?.addEventListener("click",()=>{qt()});document.querySelectorAll(".site-nav a").forEach(t=>{t.addEventListener("click",()=>{document.querySelector("#site-nav")?.classList.remove("is-open"),document.querySelector("#menu-button")?.setAttribute("aria-expanded","false")})});document.querySelector('.site-header .brand[href="#top"]')?.addEventListener("click",t=>{t.preventDefault(),window.location.hash!=="#top"&&(window.history.pushState(null,"","#top"),Bt()),window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});document.querySelector("#catalog-search")?.addEventListener("input",t=>{ee=t.currentTarget.value,at=!1,ke()});const Z=document.querySelector("#catalog-sort"),ot=Z?.querySelector(".catalog-sort__trigger"),ut=Z?.querySelector(".catalog-sort__menu"),J=Array.from(Z?.querySelectorAll("[data-sort-value]")??[]);function Rt(t=!1){!ot||!ut||(ot.setAttribute("aria-expanded","false"),ut.hidden=!0,Z?.classList.remove("is-open"),t&&ot.focus())}function Me(){!ot||!ut||(ot.setAttribute("aria-expanded","true"),ut.hidden=!1,Z?.classList.add("is-open"))}function Ua(t){const e=J.find(n=>n.dataset.sortValue===t),a=document.querySelector("#catalog-sort-value");!e||!Z||!a||(Wt=t,Z.dataset.value=t,a.textContent=e.querySelector("span")?.textContent??e.textContent,J.forEach(n=>{n.setAttribute("aria-selected",String(n===e))}),Rt(!0),ke())}ot?.addEventListener("click",()=>{ut?.hidden?Me():Rt()});J.forEach(t=>{t.addEventListener("click",()=>{Ua(t.dataset.sortValue)})});Z?.addEventListener("keydown",t=>{const e=J.indexOf(document.activeElement),a=J.findIndex(s=>s.getAttribute("aria-selected")==="true");if(t.key==="Escape"){t.preventDefault(),Rt(!0);return}if(t.key!=="ArrowDown"&&t.key!=="ArrowUp"&&t.key!=="Home"&&t.key!=="End")return;t.preventDefault(),ut?.hidden&&Me();let n=e>=0?e:a;t.key==="Home"&&(n=0),t.key==="End"&&(n=J.length-1),t.key==="ArrowDown"&&(n=(n+1)%J.length),t.key==="ArrowUp"&&(n=(n-1+J.length)%J.length),J[n]?.focus()});document.addEventListener("click",t=>{Z?.contains(t.target)||Rt()});document.querySelector("#catalog-more-button")?.addEventListener("click",()=>{at=!at,E(!1),at||document.querySelector("#catalog")?.scrollIntoView({behavior:"smooth",block:"start"})});window.addEventListener("resize",()=>E(!1));document.querySelector("#request-form")?.addEventListener("submit",t=>{t.preventDefault(),ua(t.currentTarget)});document.addEventListener("click",t=>{const e=t.target,a=e.closest("[data-support-topic]");if(a?.dataset.supportTopic){Je(a.dataset.supportTopic);return}if(e.closest("[data-support-back]")){We();return}if(e.closest("[data-support-action]")){qt(!1);return}e.closest("[data-order-status-control]")||Pt(),e.closest("[data-admin-calendar]")||Ce();const n=e.closest("[data-order-status-trigger]");if(n){const p=n.closest("[data-order-status-control]"),f=p?.querySelector(".order-status-control__menu");if(!p||!f)return;const $=f.hidden;Pt(p),f.hidden=!$,p.classList.toggle("is-open",$),n.setAttribute("aria-expanded",String($));return}const s=e.closest("[data-order-status-option]");if(s?.dataset.orderId&&s.dataset.orderStatusOption){Ee(s.dataset.orderId,s.dataset.orderStatusOption);return}const r=e.closest("[data-calendar-trigger]");if(r){const p=r.closest("[data-admin-calendar]"),f=p?.querySelector(".admin-calendar__popover");if(!p||!f)return;const $=f.hidden;Pt(),f.hidden=!$,p.classList.toggle("is-open",$),r.setAttribute("aria-expanded",String($));return}const i=e.closest("[data-calendar-month]");if(i?.dataset.calendarMonth){const p=ht(ft||gt(new Date));p.setMonth(p.getMonth()+Number(i.dataset.calendarMonth),1),ft=gt(p),xt(!0,`[data-calendar-month="${i.dataset.calendarMonth}"]`);return}const l=e.closest("[data-calendar-date]");if(l?.dataset.calendarDate){const p=l.dataset.calendarDate;ft=p,!q||A?(q=p,A="",xt(!0,`[data-calendar-date="${p}"]`)):(A=p,A<q&&([q,A]=[A,q]),xt(!1)),bt();return}if(e.closest("[data-calendar-clear]")){q="",A="",xt(!1),bt();return}const c=e.closest("[data-open-product]");if(c?.dataset.openProduct){Kt(c.dataset.openProduct);return}const d=e.closest("[data-quantity]");if(d?.dataset.quantity){Lt(Number(d.dataset.quantity));return}const u=e.closest("[data-quantity-step]");if(u?.dataset.quantityStep){Lt(I+Number(u.dataset.quantityStep));return}const g=e.closest("[data-product-to-cart]");if(g){ea(lt??dt,I,g),Mt();return}const h=e.closest("[data-cart-step]");if(h?.dataset.cartProduct&&h.dataset.cartStep){const p=z().find(f=>f.productId===h.dataset.cartProduct);p&&Ae(p.productId,p.quantity+Number(h.dataset.cartStep));return}const b=e.closest("[data-edit-cart]");if(b?.dataset.editCart){const p=z().find(f=>f.productId===b.dataset.editCart);p&&(Lt(p.quantity),Kt(p.productId));return}if(e.closest("[data-clear-cart]")){window.confirm("Очистити всі позиції кошика?")&&(v(m.cart,[]),W());return}const T=e.closest("[data-repeat-order]");if(T?.dataset.repeatOrder){sa(T.dataset.repeatOrder);return}const K=e.closest("[data-remove-cart]");if(K?.dataset.removeCart){aa(K.dataset.removeCart);return}if(e.closest("[data-close-dialog]")){Mt();return}if(e.closest("[data-edit-profile]")){oa();return}if(e.closest("[data-close-profile]")){document.querySelector("#profile-dialog")?.close();return}const L=e.closest("[data-auth-tab]");if(L?.dataset.authTab){const p=L.closest(".auth-forms");p?.querySelectorAll("[data-auth-tab]").forEach(f=>{const $=f.dataset.authTab===L.dataset.authTab;f.classList.toggle("is-active",$),f.setAttribute("aria-selected",String($))}),p?.querySelectorAll("[data-auth-panel]").forEach(f=>{f.hidden=f.dataset.authPanel!==L.dataset.authTab});return}if(e.closest("#logout-button")){k&&S.logout().catch(()=>st()),localStorage.removeItem(m.session),j(),R(),E(!1),V();return}const kt=e.closest("[data-account-price-product]");if(kt?.dataset.accountPriceProduct){const p=x().find(f=>f.id===kt.dataset.accountPriceProduct);p&&(window.location.hash="catalog",Kt(p.id));return}const G=e.closest("[data-client-prices-toggle]");if(G?.dataset.clientPricesToggle){const p=G.dataset.clientPricesToggle,f=document.getElementById(`client-prices-${p}`),$=!G.classList.contains("is-open");G.classList.toggle("is-open",$),G.setAttribute("aria-expanded",String($)),$?(nt.add(p),f&&(f.hidden=!1,window.requestAnimationFrame(()=>f.classList.add("is-open")))):(nt.delete(p),f?.classList.remove("is-open"),window.setTimeout(()=>{f&&!f.classList.contains("is-open")&&(f.hidden=!0)},220));return}if(e.closest("[data-create-product]")){fe();return}const pt=e.closest("[data-edit-product]");if(pt?.dataset.editProduct){fe(pt.dataset.editProduct);return}if(e.closest("[data-close-admin-product]")){document.querySelector("#admin-product-dialog")?.close();return}const mt=e.closest("[data-toggle-product]");if(mt?.dataset.toggleProduct){const p=C(),f=p.find($=>$.id===mt.dataset.toggleProduct);if(f){if(k){S.updateProduct(f.id,{active:!f.active}).then($=>{O(p.map(ce=>ce.id===f.id?$:ce)),H(),w=$.active?`Товар №${$.number} повернуто на сайт.`:`Товар №${$.number} приховано.`,y()}).catch($=>{w=M($,"Не вдалося змінити видимість товару."),y()});return}f.active&&x().length<=1?w="У каталозі має залишитися хоча б один активний товар.":(f.active=!f.active,f.updatedAt=new Date().toISOString(),O(p),H(),w=f.active?`Товар №${f.number} повернуто на сайт.`:`Товар №${f.number} приховано.`),y()}return}const At=e.closest("[data-delete-product]");if(At?.dataset.deleteProduct){const p=C(),f=p.find($=>$.id===At.dataset.deleteProduct);if(!f)return;if(f.active&&x().length<=1){w="Не можна видалити останній активний товар.",y();return}if(window.confirm(`Видалити коробку №${f.number}? Цю дію не можна скасувати.`)){if(k){S.deleteProduct(f.id).then(()=>{O(p.filter($=>$.id!==f.id)),v(m.cart,z().filter($=>$.productId!==f.id)),H(),w=`Товар №${f.number} видалено.`,y()}).catch($=>{w=M($,"Не вдалося видалити товар."),y()});return}O(p.filter($=>$.id!==f.id)),v(m.cart,z().filter($=>$.productId!==f.id)),H(),w=`Товар №${f.number} видалено.`,y()}return}const jt=e.closest("[data-delete-order]");if(jt?.dataset.deleteOrder){const p=F().find(f=>f.id===jt.dataset.deleteOrder);if(!p)return;if(window.confirm(`Видалити заявку ${p.id} від ${p.customerName}? Цю дію не можна скасувати.`)){if(k){S.deleteOrder(p.id).then(()=>{v(m.orders,F().filter(f=>f.id!==p.id)),w=`Заявку ${p.id} видалено.`,y()}).catch(f=>{w=M(f,"Не вдалося видалити заявку."),y()});return}v(m.orders,F().filter(f=>f.id!==p.id)),w=`Заявку ${p.id} видалено.`,y()}return}const Vt=e.closest("[data-product-filter]");if(Vt?.dataset.productFilter){it=Vt.dataset.productFilter,y();return}const Qt=e.closest("[data-admin-order-filter]");if(Qt?.dataset.adminOrderFilter){Tt=Qt.dataset.adminOrderFilter,document.querySelectorAll("[data-admin-order-filter]").forEach(p=>{p.classList.toggle("is-active",p===Qt)}),bt();return}if(e.closest("[data-export-backup]")){if(k){S.backup().then(p=>{ge(`toffipacks-server-backup-${new Date().toISOString().slice(0,10)}.json`,p)}).catch(p=>{w=M(p,"Не вдалося завантажити серверну копію."),y()});return}ge(`toffipacks-backup-${new Date().toISOString().slice(0,10)}.json`,Ca());return}if(e.closest("[data-export-products]")){La(`toffipacks-products-${new Date().toISOString().slice(0,10)}.csv`,Ta(),"text/csv;charset=utf-8");return}if(e.closest("[data-reset-products]")){if(window.confirm("Відновити початковий каталог? Усі ручні зміни товарів буде втрачено.")){if(k){S.resetProducts().then(p=>{O(p),H(),w="Початковий каталог відновлено.",y()}).catch(p=>{w=M(p,"Не вдалося відновити каталог."),y()});return}O(Nt.map(p=>({...p,active:!0,updatedAt:new Date().toISOString()}))),H(),w="Початковий каталог відновлено.",y()}return}if(e.closest("#admin-logout")){k&&S.logout().catch(()=>st()),localStorage.removeItem(m.session),j(),R(),E(!1),window.location.hash="admin",y();return}});document.addEventListener("keydown",t=>{const e=t.target,a=document.querySelector("#support-panel");if(t.key==="Escape"&&a&&!a.hidden){t.preventDefault(),qt();return}const n=e.closest("[data-support-topic]");if(n&&["ArrowDown","ArrowUp","Home","End"].includes(t.key)){t.preventDefault();const d=Array.from(document.querySelectorAll("[data-support-topic]")),u=d.indexOf(n);let g=u;t.key==="ArrowDown"&&(g=(u+1)%d.length),t.key==="ArrowUp"&&(g=(u-1+d.length)%d.length),t.key==="Home"&&(g=0),t.key==="End"&&(g=d.length-1),d[g]?.focus();return}const s=e.closest("[data-order-status-trigger]");if(s&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault();const d=s.closest("[data-order-status-control]");d?.querySelector(".order-status-control__menu")?.hidden&&s.click();const g=Array.from(d?.querySelectorAll("[data-order-status-option]")??[]),h=Math.max(0,g.findIndex(b=>b.getAttribute("aria-selected")==="true"));g[t.key==="ArrowUp"?Math.max(0,h-1):h]?.focus();return}const r=e.closest("[data-order-status-option]");if(r){const d=r.closest("[data-order-status-control]"),u=Array.from(d?.querySelectorAll("[data-order-status-option]")??[]),g=u.indexOf(r);if(t.key==="Escape"){t.preventDefault(),Pt(),d?.querySelector("[data-order-status-trigger]")?.focus();return}if(!["ArrowDown","ArrowUp","Home","End"].includes(t.key))return;t.preventDefault();let h=g;t.key==="ArrowDown"&&(h=(g+1)%u.length),t.key==="ArrowUp"&&(h=(g-1+u.length)%u.length),t.key==="Home"&&(h=0),t.key==="End"&&(h=u.length-1),u[h]?.focus();return}const i=e.closest("[data-admin-calendar]");if(i&&t.key==="Escape"){t.preventDefault(),Ce(),i.querySelector("[data-calendar-trigger]")?.focus();return}const l=e.closest("[data-calendar-trigger]");if(l&&t.key==="ArrowDown"){t.preventDefault(),i?.querySelector(".admin-calendar__popover")?.hidden&&l.click(),(i?.querySelector("[data-calendar-date].is-selected")??i?.querySelector("[data-calendar-date].is-today")??i?.querySelector("[data-calendar-date]:not(.is-outside)"))?.focus();return}const c=e.closest("[data-calendar-date]");if(c&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)){t.preventDefault();const d=Array.from(i?.querySelectorAll("[data-calendar-date]")??[]),u=d.indexOf(c),g=t.key==="ArrowLeft"?-1:t.key==="ArrowRight"?1:t.key==="ArrowUp"?-7:7;d[u+g]?.focus()}});document.addEventListener("input",t=>{const e=t.target;if(e instanceof HTMLInputElement&&e.id==="modal-quantity-input"){Lt(Number(e.value));return}if(e instanceof HTMLInputElement&&e.id==="admin-product-search"){ne=e.value,ka();return}if(e instanceof HTMLInputElement&&e.id==="admin-order-search"){se=e.value,bt();return}if(e instanceof HTMLInputElement&&e.id==="admin-client-search"){qa(e.value);return}if(e instanceof HTMLInputElement&&e.name==="basePrice"&&e.closest("#admin-product-form")){const a=Number(e.value)||0,n={...je(),basePrice:a},s=e.closest("form")?.querySelector(".admin-editor-price-preview"),r=s?.querySelector("strong"),i=s?.querySelector("small");r&&(r.textContent=_(D(n,1))),i&&(i.textContent=`опт: ${_(D(n,et))}`)}});document.addEventListener("submit",t=>{const e=t.target;e instanceof HTMLFormElement&&(e.id==="login-form"?(t.preventDefault(),pe(e)):e.id==="register-form"?(t.preventDefault(),la(e)):e.id==="admin-login-form"?(t.preventDefault(),pe(e,!0)):e.id==="admin-product-form"?(t.preventDefault(),xa(e)):e.id==="profile-form"&&(t.preventDefault(),ca(e)))});document.addEventListener("change",t=>{const e=t.target;if(e instanceof HTMLInputElement&&e.matches("[data-import-products]")){Da(e);return}if(e instanceof HTMLInputElement&&e.matches("[data-import-backup]")){Ma(e);return}if(e instanceof HTMLTextAreaElement&&e.dataset.orderNote){const a=F(),n=a.find(s=>s.id===e.dataset.orderNote);n&&(n.managerNote=e.value.trim(),v(m.orders,a),k&&S.updateOrder(n.id,{managerNote:n.managerNote}).then(s=>{v(m.orders,a.map(r=>r.id===s.id?s:r))}).catch(s=>{w=M(s,"Не вдалося зберегти нотатку менеджера."),y()}));return}if(e instanceof HTMLInputElement||e instanceof HTMLSelectElement){if(e instanceof HTMLInputElement&&e.dataset.cartQuantity){Ae(e.dataset.cartQuantity,Number(e.value));return}if(e instanceof HTMLInputElement&&e.dataset.partnerToggle){const a=B(),n=a.find(s=>s.id===e.dataset.partnerToggle);if(n){if(n.partner=e.checked,n.partner&&!Object.keys(n.productPrices??{}).length&&(n.productPrices=Object.fromEntries(C().map(s=>[s.id,Math.round((s.basePrice+yt)*100)/100]))),n.partner&&nt.add(n.id),v(m.accounts,a),k){S.updateClient(n.id,{partner:n.partner,productPrices:n.productPrices}).then(s=>{v(m.accounts,a.map(r=>r.id===s.id?s:r)),y()}).catch(s=>{w=M(s,"Не вдалося змінити статус клієнта."),y()});return}y()}return}if(e instanceof HTMLInputElement&&e.dataset.clientProductPrice&&e.dataset.clientId){const a=B(),n=a.find(s=>s.id===e.dataset.clientId);if(n){const s=e.value.trim(),r=Number(s);if(s&&(!Number.isFinite(r)||r<.01||r>1e4)){e.setCustomValidity("Вкажіть кінцеву ціну від 0,01 до 10 000 грн."),e.reportValidity();return}e.setCustomValidity(""),n.productPrices={...n.productPrices??{}},s?n.productPrices[e.dataset.clientProductPrice]=Math.round(r*100)/100:delete n.productPrices[e.dataset.clientProductPrice],nt.add(n.id),v(m.accounts,a);const i=C().filter(d=>Number(n.productPrices?.[d.id])>0).length,l=document.querySelector(`[data-client-prices-toggle="${CSS.escape(n.id)}"] strong`);l&&(l.textContent=`${i} із ${C().length}`);const c=e.closest(".client-product-price");if(c?.classList.remove("is-saved"),c&&(c.offsetWidth,c.classList.add("is-saved"),window.setTimeout(()=>c.classList.remove("is-saved"),900)),k){S.updateClient(n.id,{productPrices:n.productPrices}).then(d=>{v(m.accounts,a.map(u=>u.id===d.id?d:u))}).catch(d=>{w=M(d,"Не вдалося зберегти персональну ціну."),y()});return}}}}});document.querySelector("#product-dialog")?.addEventListener("click",t=>{t.target===t.currentTarget&&Mt()});document.querySelector("#product-dialog")?.addEventListener("cancel",t=>{t.preventDefault(),Mt()});document.querySelector("#admin-product-dialog")?.addEventListener("click",t=>{t.target===t.currentTarget&&t.currentTarget.close()});document.querySelector("#profile-dialog")?.addEventListener("click",t=>{t.target===t.currentTarget&&t.currentTarget.close()});window.addEventListener("hashchange",Bt);async function Ha(){if(k){document.body.dataset.backend="loading";try{O(await S.products()),ct()&&await Ct(),document.body.dataset.backend="online",H(),j(),Bt()}catch(t){document.body.dataset.backend="offline",console.error("ToffiPacks backend is unavailable:",t),window.location.hash.startsWith("#admin")&&(w="Сервер тимчасово недоступний. Дані не змінено.",y())}}}function Xt(){j(),E(!1),R(),V()}async function Ie(){if(!(!k||!ct()||Q()?.role!=="client"))try{St(await S.me()),Xt()}catch(t){t instanceof vt&&t.status===401&&(st(),localStorage.removeItem(m.session),Xt())}}window.addEventListener("storage",t=>{t.key===m.accounts&&Q()?.role==="client"&&Xt()});window.addEventListener("focus",()=>{Ie()});window.setInterval(()=>{document.visibilityState==="visible"&&Ie()},2e4);E(!0);window.setTimeout(()=>E(!1),460);R();j();Bt();Na();Ha();"serviceWorker"in navigator&&window.location.protocol==="https:"&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
