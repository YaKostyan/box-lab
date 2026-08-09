(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function a(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(s){if(s.ep)return;s.ep=!0;const i=a(s);fetch(s.href,i)}})();const da={},Zt="toffipacks-api-session-v1",la=da,Ne=String(la?.VITE_API_BASE_URL??"").trim().replace(/\/$/,""),A=!!Ne;class Ct extends Error{status;code;constructor(e,a,n="request_error"){super(a),this.status=e,this.code=n}}function ct(){localStorage.removeItem(Zt)}function bt(){return!!localStorage.getItem(Zt)}async function D(t,e={}){if(!A)throw new Ct(0,"Backend API is not configured.","api_disabled");const a=localStorage.getItem(Zt),n=await fetch(`${Ne}${t}`,{...e,headers:{Accept:"application/json",...e.body?{"Content-Type":"application/json"}:{},...a?{Authorization:`Bearer ${a}`}:{},...e.headers}}),s=await n.json().catch(()=>({}));if(!n.ok)throw n.status===401&&ct(),new Ct(n.status,s.error?.message??"Сервер не зміг виконати запит.",s.error?.code);return s}async function Se(t,e){const a=await D(t,{method:"POST",body:JSON.stringify(e)});return localStorage.setItem(Zt,a.token),a.account}const k={products:async()=>(await D("/api/products")).products,login:(t,e)=>Se("/api/auth/login",{phone:t,password:e}),register:t=>Se("/api/auth/register",t),me:async()=>(await D("/api/auth/me")).account,updateMe:async t=>(await D("/api/auth/me",{method:"PATCH",body:JSON.stringify(t)})).account,logout:async()=>{try{await D("/api/auth/logout",{method:"POST"})}finally{ct()}},createOrder:async t=>(await D("/api/orders",{method:"POST",body:JSON.stringify(t)})).order,myOrders:async()=>(await D("/api/me/orders")).orders,adminProducts:async()=>(await D("/api/admin/products")).products,createProduct:async t=>(await D("/api/admin/products",{method:"POST",body:JSON.stringify(t)})).product,updateProduct:async(t,e)=>(await D(`/api/admin/products/${encodeURIComponent(t)}`,{method:"PATCH",body:JSON.stringify(e)})).product,deleteProduct:t=>D(`/api/admin/products/${encodeURIComponent(t)}`,{method:"DELETE"}),resetProducts:async()=>(await D("/api/admin/products/reset",{method:"POST"})).products,adminOrders:async()=>(await D("/api/admin/orders")).orders,updateOrder:async(t,e)=>(await D(`/api/admin/orders/${encodeURIComponent(t)}`,{method:"PATCH",body:JSON.stringify(e)})).order,deleteOrder:t=>D(`/api/admin/orders/${encodeURIComponent(t)}`,{method:"DELETE"}),adminClients:async()=>(await D("/api/admin/clients")).clients,updateClient:async(t,e)=>(await D(`/api/admin/clients/${encodeURIComponent(t)}`,{method:"PATCH",body:JSON.stringify(e)})).client,backup:()=>D("/api/admin/backup")},Et=5e4,K=1e3,ua=2,pa=1,It=.5,Yt=[{id:"box-301",number:"301",name:"Самозбірна коробка №301",dimensions:{length:165,width:100,height:30},basePrice:5,sourceQuantity:1e3},{id:"box-302",number:"302",name:"Самозбірна коробка №302",dimensions:{length:130,width:130,height:50},basePrice:7,sourceQuantity:800},{id:"box-303",number:"303",name:"Самозбірна коробка №303",dimensions:{length:190,width:150,height:100},basePrice:17,sourceQuantity:800},{id:"box-304",number:"304",name:"Самозбірна коробка №304",dimensions:{length:230,width:150,height:35},basePrice:11,sourceQuantity:800},{id:"box-305",number:"305",name:"Самозбірна коробка №305",dimensions:{length:160,width:85,height:110},basePrice:6.5},{id:"box-306",number:"306",name:"Самозбірна коробка №306",dimensions:{length:145,width:145,height:40},basePrice:6.5,sourceQuantity:1e3},{id:"box-307",number:"307",name:"Самозбірна коробка №307",dimensions:{length:280,width:180,height:100},basePrice:18,sourceQuantity:500},{id:"box-308",number:"308",name:"Самозбірна коробка №308",dimensions:{length:250,width:180,height:40},basePrice:12,sourceQuantity:800},{id:"box-309",number:"309",name:"Самозбірна коробка №309",dimensions:{length:210,width:150,height:50},basePrice:11,sourceQuantity:900},{id:"box-310",number:"310",name:"Самозбірна коробка №310",dimensions:{length:260,width:260,height:50},basePrice:15,sourceQuantity:600},{id:"box-311",number:"311",name:"Самозбірна коробка №311",dimensions:{length:370,width:170,height:100},basePrice:17},{id:"box-101",number:"101",name:"Самозбірна коробка №101",dimensions:{length:178,width:115,height:48},basePrice:4,sourceQuantity:800}],ma=[{question:"Як відбувається доставка?",answer:"Доставляємо по Києву та Київській області. Формат, точну адресу й вартість потрібно уточнити з менеджером під час підтвердження заявки."},{question:"Які строки виготовлення?",answer:"Строк залежить від розміру коробки, тиражу та завантаження виробництва. Менеджер називає точну дату до запуску замовлення."},{question:"Що отримує постійний клієнт?",answer:"Після підтвердження менеджером у кабінеті активується персональна ціна. Вона автоматично відображається в каталозі, калькуляторі та кошику."},{question:"Як проходить оплата?",answer:"Форму оплати, рахунок і підсумкову суму менеджер погоджує з вами до початку виготовлення."},{question:"Чи працюєте ви з малим і великим бізнесом?",answer:"Так. Можна почати з невеликої партії або замовити регулярний великий тираж. Калькулятор рахує до 50 000 коробок, більший обсяг прораховує менеджер."},{question:"Чи робите коробки під індивідуальний запит?",answer:"Так. Якщо серед готових розмірів немає потрібного, вкажіть габарити й особливості замовлення в коментарі. Менеджер уточнить деталі та підготує розрахунок."}],Oe=[{id:"find-size",question:"Як підібрати розмір?",answer:"Введіть довжину, ширину та висоту предмета. Сайт порівняє всі три сторони й покаже найкомпактніші коробки, у які він поміститься.",actionLabel:"Підібрати коробку",actionHref:"#fit"},{id:"calculate-price",question:"Як дізнатися ціну?",answer:"Оберіть коробку та вкажіть кількість від 1 до 50 000 штук. Калькулятор одразу покаже ціну за одиницю та за весь тираж.",actionLabel:"Розрахувати ціну",actionHref:"#calculator"},{id:"delivery",question:"Як працює доставка?",answer:"Доставляємо по Києву та Київській області. Формат, адресу й вартість менеджер погоджує під час підтвердження заявки.",actionLabel:"Умови доставки",actionHref:"#delivery"},{id:"lead-time",question:"Які строки виготовлення?",answer:"Строк залежить від розміру, тиражу та завантаження виробництва. Точну дату менеджер назве до запуску замовлення.",actionLabel:"Залишити заявку",actionHref:"#request"},{id:"personal-price",question:"Де побачити мої ціни?",answer:"Увійдіть до кабінету за номером телефону. Якщо менеджер призначив персональні ціни, вони автоматично з’являться в кабінеті, каталозі, калькуляторі та кошику.",actionLabel:"Відкрити кабінет",actionHref:"#account"},{id:"custom-size",question:"Немає потрібного розміру?",answer:"Опишіть потрібні габарити, кількість та особливості у коментарі до заявки. Менеджер уточнить деталі й підготує окремий розрахунок.",actionLabel:"Описати запит",actionHref:"#request"}];function y(t){return new Intl.NumberFormat("uk-UA",{style:"currency",currency:"UAH",minimumFractionDigits:Number.isInteger(t)?0:2,maximumFractionDigits:2}).format(t)}function N(t,e){return t.basePrice+(e>=K?pa:ua)}function wt(t,e,a){const n=dt(t,a);return n!==null?n:N(t,e)}function dt(t,e){if(!e?.partner)return null;const a=Number(e.productPrices?.[t.id]);return Number.isFinite(a)&&a>0?a:null}function Dt(t){const{length:e,width:a,height:n}=t.dimensions;return e*a*n}function Xt(t,e,a=0){const n=[t.length,t.width,t.height].sort((d,c)=>c-d),s=[e.length,e.width,e.height].sort((d,c)=>c-d),i=n.map((d,c)=>(s[c]-d)/2),r=i.map(d=>Math.max(0,a-d));return{fits:r.every(d=>d===0),clearancesPerSide:i,deficitsPerSide:r}}const g={accounts:"toffipacks-accounts-v3",orders:"toffipacks-orders-v3",session:"toffipacks-session-v3",cart:"toffipacks-cart-v1",products:"toffipacks-products-v1",fit:"toffipacks-fit-v1",measurements:"toffipacks-measurements-v1"},Ue=/^[\p{L}\p{N}._-]+$/u,Nt=new Date().toISOString(),He=()=>Object.fromEntries(Yt.map(t=>[t.id,Math.round((t.basePrice+It)*100)/100])),Fe=[{id:"account-admin",name:"Адміністратор ToffiPacks",phone:"+380000000001",company:"ToffiPacks",password:"admin123",role:"admin",partner:!1,fixedMarkup:It,productPrices:{},createdAt:Nt},{id:"account-partner",name:"Постійний клієнт",phone:"+380671112233",company:"",password:"client123",role:"client",partner:!0,fixedMarkup:It,productPrices:He(),createdAt:Nt}],Be=[];function _t(t,e){try{const a=localStorage.getItem(t);return a?JSON.parse(a):e}catch{return e}}function v(t,e){localStorage.setItem(t,JSON.stringify(e))}function fa(){localStorage.getItem(g.accounts)||v(g.accounts,Fe),localStorage.getItem(g.orders)||v(g.orders,Be),localStorage.getItem(g.cart)||v(g.cart,[]),localStorage.getItem(g.products)||v(g.products,Yt.map(t=>({...t,active:!0,updatedAt:Nt})))}fa();A&&(v(g.accounts,[]),v(g.orders,[]),bt()||localStorage.removeItem(g.session));const je=_t(g.fit,null),xt=je?.dimensions,ga=xt&&[xt.length,xt.width,xt.height].every(t=>Number.isFinite(t)&&t>0),ie=je?.margin;let et="box-101",_=500,Ht="",oe="size",G=!1,x=ga?xt:null,C=ie===5||ie===10?ie:0,qe,me=!1,ke,xe,vt=null,fe="",mt="all",ge="",zt="Усі",L="",T="",Lt="",q="";const ot=new Set;let ce="",de;const Re=document.querySelector("#app");if(!Re)throw new Error("Root element #app was not found.");function J(){return _t(g.accounts,Fe).map(t=>({...t,productPrices:t.productPrices&&typeof t.productPrices=="object"?t.productPrices:t.partner?He():{}}))}function O(){const t=Yt.map(e=>({...e,active:!0,updatedAt:Nt}));return _t(g.products,t).filter(e=>e&&typeof e.id=="string"&&typeof e.number=="string"&&Number.isFinite(e.basePrice)&&Number.isFinite(e.dimensions?.length)&&Number.isFinite(e.dimensions?.width)&&Number.isFinite(e.dimensions?.height)).map(e=>({...e,active:e.active!==!1,updatedAt:e.updatedAt||Nt}))}function M(){return O().filter(t=>t.active)}function j(t){v(g.products,t)}function W(){return _t(g.orders,Be).map(e=>{if("items"in e&&Array.isArray(e.items))return{...e,statusHistory:Array.isArray(e.statusHistory)&&e.statusHistory.length?e.statusHistory:[{status:e.status,at:e.createdAt}]};const a=e;return{id:a.id,createdAt:a.createdAt,customerName:a.customerName,phone:a.phone,company:a.company,comment:a.comment,items:[{productId:a.productId,productNumber:a.productNumber,dimensions:a.dimensions,quantity:a.quantity,unitPrice:a.unitPrice,total:a.total,priceType:a.priceType}],total:a.total,accountId:a.accountId,status:a.status,statusHistory:[{status:a.status,at:a.createdAt}]}})}function Y(){const t=M();return _t(g.cart,[]).filter(e=>t.some(a=>a.id===e.productId)&&e.quantity>0)}function z(){const t=localStorage.getItem(g.session);return J().find(e=>e.id===t)??null}function Ft(t){const e={...t},a=J().filter(n=>n.id!==t.id&&n.role!==t.role);return v(g.accounts,[e,...a]),localStorage.setItem(g.session,e.id),e}function ha(t,e,a,n){v(g.accounts,[t,...e]),v(g.orders,a),j(n),localStorage.setItem(g.session,t.id)}async function Qt(){if(!A||!bt())return null;try{const t=await k.me();if(t.role==="admin"){const[e,a,n]=await Promise.all([k.adminClients(),k.adminOrders(),k.adminProducts()]);ha(t,e,a,n)}else{const[e,a]=await Promise.all([k.myOrders(),k.products()]);Ft(t),v(g.orders,e),j(a)}return t}catch(t){if(t instanceof Ct&&t.status===401)return ct(),localStorage.removeItem(g.session),null;throw t}}function St(){const t=M();return t.find(e=>e.id===et)??t[0]}function Ot(t){return Number.isFinite(t)?Math.min(Et,Math.max(1,Math.round(t))):1}function st(){return _t(g.measurements,[]).filter(t=>t&&typeof t.id=="string"&&[t.dimensions?.length,t.dimensions?.width,t.dimensions?.height].every(e=>Number.isFinite(e)&&Number(e)>0)&&[0,5,10].includes(t.margin))}function lt(t){return t===0?"без додаткового запасу":`+${t} мм з кожного боку`}function Ve(){const t=st();return t.length?`
    <div class="saved-measurements__head"><span>Збережені розміри</span><button type="button" data-clear-measurements>Очистити</button></div>
    <div class="saved-measurements__list">
      ${t.map(e=>`
            <button type="button" data-saved-measurement="${o(e.id)}">
              <strong>${P(e.dimensions)}</strong>
              <span>${lt(e.margin)}</span>
            </button>
          `).join("")}
    </div>
  `:""}function ze(){const t=document.querySelector("#saved-measurements");t&&(t.innerHTML=Ve(),t.hidden=!t.innerHTML)}function Qe(t,e){const a=`${t.length}-${t.width}-${t.height}-${e}`,n=st().filter(i=>`${i.dimensions.length}-${i.dimensions.width}-${i.dimensions.height}-${i.margin}`!==a),s={id:`size-${a}`,dimensions:t,margin:e,createdAt:new Date().toISOString()};v(g.measurements,[s,...n].slice(0,5)),v(g.fit,{dimensions:t,margin:e}),ze()}function ba(t,e=!0){x={...t.dimensions},C=t.margin,v(g.fit,{dimensions:x,margin:C});const a=document.querySelector("#fit-form");if(a){a.elements.namedItem("length")?.setAttribute("value",String(x.length)),a.elements.namedItem("width")?.setAttribute("value",String(x.width)),a.elements.namedItem("height")?.setAttribute("value",String(x.height));const s=r=>{const d=a.elements.namedItem(r);d instanceof HTMLInputElement&&(d.value=String(x?.[r]??""))};s("length"),s("width"),s("height");const i=a.querySelector(`input[name="fitMargin"][value="${C}"]`);i&&(i.checked=!0)}const n=document.querySelector("#fit-message");n&&(n.textContent=`Розміри застосовано · ${lt(C)}.`,n.className="form-message is-success"),G=!1,kt(),e&&window.setTimeout(()=>document.querySelector("#catalog")?.scrollIntoView({behavior:"smooth"}),180)}function Ut(t){let e=t.replace(/\D/g,"");return e.length===10&&e.startsWith("0")&&(e=`38${e}`),e.length===12&&e.startsWith("380")?`+${e}`:t.trim()}function yt(t){return Ut(t).replace(/\D/g,"")}function o(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}function P(t){return`${t.length} × ${t.width} × ${t.height} мм`}function Kt(t){const e=t%100,a=t%10;return e>=11&&e<=14?`${t} позицій`:a===1?`${t} позиція`:a>=2&&a<=4?`${t} позиції`:`${t} позицій`}function va(t){const e=t%100,a=t%10;return e>=11&&e<=14?`${t} розмірів`:a===1?`${t} розмір`:a>=2&&a<=4?`${t} розміри`:`${t} розмірів`}function Gt(t,e,a){return dt(a,e)!==null?"Персональна ціна":t>=K?"Оптова ціна":"Роздрібна ціна"}function qt(t,e=!1){const{length:a,width:n,height:s}=t.dimensions,i=170+Math.min(100,a/3),r=58+Math.min(54,s/2.5),d=50+Math.min(44,n/4),c=72,l=e?70:82,f=l-d*.55,u=c+i,p=u+d,h=l+r;return`
    <svg class="box-visual${e?" box-visual--compact":""}" viewBox="0 0 470 270" role="img"
      aria-label="Схема коробки ${o(t.number)}, ${P(t.dimensions)}">
      <g class="box-visual__shape">
        <polygon class="box-visual__top" points="${c},${l} ${c+d},${f} ${p},${f} ${u},${l}" />
        <polygon class="box-visual__side" points="${u},${l} ${p},${f} ${p},${f+r} ${u},${h}" />
        <rect class="box-visual__front" x="${c}" y="${l}" width="${i}" height="${r}" />
        <rect class="box-visual__mark" x="${c+i*.35}" y="${l+r*.32}"
          width="${i*.3}" height="${Math.max(24,r*.34)}" rx="5" />
        <text class="box-visual__number" x="${c+i/2}" y="${l+r*.56}">№${o(t.number)}</text>
      </g>
      <g class="dimension-line dimension-line--length">
        <line x1="${c}" y1="${h+28}" x2="${u}" y2="${h+28}" />
        <line x1="${c}" y1="${h+20}" x2="${c}" y2="${h+36}" />
        <line x1="${u}" y1="${h+20}" x2="${u}" y2="${h+36}" />
        <rect x="${c+i/2-38}" y="${h+12}" width="76" height="32" rx="16" />
        <text x="${c+i/2}" y="${h+33}">${a} мм</text>
      </g>
      <g class="dimension-line dimension-line--height">
        <line x1="${c-26}" y1="${l}" x2="${c-26}" y2="${h}" />
        <line x1="${c-34}" y1="${l}" x2="${c-18}" y2="${l}" />
        <line x1="${c-34}" y1="${h}" x2="${c-18}" y2="${h}" />
        <rect x="2" y="${l+r/2-16}" width="66" height="32" rx="16" />
        <text x="35" y="${l+r/2+5}">${s} мм</text>
      </g>
      <g class="dimension-line dimension-line--width">
        <line x1="${u+8}" y1="${l-8}" x2="${p+8}" y2="${f-8}" />
        <rect x="${p-54}" y="${Math.max(4,f-48)}" width="76" height="32" rx="16" />
        <text x="${p-16}" y="${Math.max(25,f-27)}">${n} мм</text>
      </g>
    </svg>
  `}function Ke(){return M().slice().sort((t,e)=>t.number.localeCompare(e.number,"uk-UA",{numeric:!0})).map(t=>`<button class="product-picker__option" type="button" role="option" data-product-picker-value="${o(t.id)}" aria-selected="${t.id===et}">
          <span class="product-picker__number">№${o(t.number)}</span>
          <span class="product-picker__dimensions">${P(t.dimensions)}</span>
          <i aria-hidden="true"></i>
        </button>`).join("")}function Le(t,e=!1){const a=St();return`
    <div class="product-picker${e?" product-picker--large":""}" id="${t}" data-product-picker data-value="${o(a.id)}">
      <button
        class="product-picker__trigger"
        type="button"
        data-product-picker-trigger
        aria-haspopup="listbox"
        aria-expanded="false"
        aria-controls="${t}-menu"
        aria-labelledby="${t}-label ${t}-value"
      >
        <span class="product-picker__value" id="${t}-value"><b>№${o(a.number)}</b><span>${P(a.dimensions)}</span></span>
        <i class="product-picker__chevron" aria-hidden="true"></i>
      </button>
      <div class="product-picker__menu" id="${t}-menu" role="listbox" aria-labelledby="${t}-label" hidden>
        ${Ke()}
      </div>
    </div>
  `}function We(){return`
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
  `}function ya(){return`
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
            ${We()}
          </div>

          <div class="support-questions" aria-label="Готові питання">
            <p>Що вас цікавить?</p>
            <div>
              ${Oe.map((t,e)=>`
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
  `}function $a(){const t=St();return`
    <div class="page-top-sentinel" id="top" aria-hidden="true"></div>
    <header class="site-header">
      <a class="brand" href="#top" aria-label="ToffiPacks — на головну">
        <span class="brand__mark"><img src="./toffipacks-logo.webp" alt="" /></span>
        <span class="brand__copy"><strong>TOFFIPACKS</strong><small>самозбірні коробки</small></span>
      </a>
      <nav class="site-nav" id="site-nav" aria-label="Основна навігація">
        <a href="#catalog">Розміри</a>
        <a href="#calculator">Калькулятор</a>
        <a href="#about">Про нас</a>
        <a href="#business">Бізнесу</a>
        <a href="#delivery">Доставка</a>
        <a href="#faq">FAQ</a>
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
            вкажіть кількість — калькулятор порахує весь тираж до 50&nbsp;000 штук.
          </p>
          <div class="hero__actions">
            <a class="button button--primary" href="#calculator">Розрахувати вартість</a>
            <a class="text-link" href="#catalog">Дивитися всі розміри <span aria-hidden="true">→</span></a>
          </div>
          <dl class="hero__facts">
            <div><dt id="hero-product-count">${M().length}</dt><dd>готових розмірів</dd></div>
            <div><dt>1–50 000</dt><dd>діапазон калькулятора</dd></div>
            <div><dt>Одразу</dt><dd>кінцева вартість</dd></div>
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

        <div class="hero-calculator reveal" aria-label="Швидкий розрахунок">
          <div class="hero-calculator__head">
            <span class="technical-label">Швидкий розрахунок</span>
            <span class="price-rule">Кінцева ціна за весь тираж</span>
          </div>
          <div class="field">
            <span id="hero-product-picker-label">Коробка</span>
            ${Le("hero-product-picker")}
          </div>
          <label class="field">
            <span>Кількість</span>
            <input class="input" id="hero-quantity-input" type="number" min="1" max="${Et}" value="${_}" />
          </label>
          <div class="hero-calculator__result">
            <span id="hero-price-label">Роздрібна ціна</span>
            <strong id="hero-total">${y(N(t,_)*_)}</strong>
            <small id="hero-unit">${y(N(t,_))} / шт.</small>
          </div>
          <a class="button button--secondary" href="#calculator">Детальний розрахунок</a>
        </div>
      </section>

      <section class="section fit-section" id="fit">
        <div class="section-heading reveal">
          <div>
            <p class="eyebrow"><span></span> Підбір за габаритами</p>
            <h2>Введіть розмір предмета.</h2>
          </div>
          <p>Можна повертати предмет усередині коробки. Ми покажемо найкомпактніші варіанти, у які він входить.</p>
        </div>
        <div class="fit-panel reveal">
          <form class="fit-form" id="fit-form" novalidate>
            <div class="dimension-inputs">
              <label class="field">
                <span>Довжина, мм</span>
                <input class="input" name="length" type="number" min="1" max="2000" value="${x?.length??170}" required />
              </label>
              <span class="dimension-sign" aria-hidden="true">×</span>
              <label class="field">
                <span>Ширина, мм</span>
                <input class="input" name="width" type="number" min="1" max="2000" value="${x?.width??110}" required />
              </label>
              <span class="dimension-sign" aria-hidden="true">×</span>
              <label class="field">
                <span>Висота, мм</span>
                <input class="input" name="height" type="number" min="1" max="2000" value="${x?.height??45}" required />
              </label>
            </div>
            <fieldset class="fit-margin">
              <legend>Запас навколо предмета</legend>
              <div class="fit-margin__options">
                ${[0,5,10].map(e=>`
                      <label>
                        <input type="radio" name="fitMargin" value="${e}"${C===e?" checked":""} />
                        <span>${e===0?"Точно":`+${e} мм / бік`}</span>
                      </label>
                    `).join("")}
              </div>
              <p>Запас додається з обох боків кожної сторони предмета.</p>
            </fieldset>
            <button class="button button--primary" type="submit">Знайти коробку</button>
            <p class="form-message" id="fit-message" aria-live="polite"></p>
            <div class="saved-measurements" id="saved-measurements"${st().length?"":" hidden"}>${Ve()}</div>
          </form>
          <div class="fit-panel__drawing">
            <div class="fold-lab" id="fold-lab">
              <div class="fold-lab__head">
                <span class="technical-label">Розгортка → коробка</span>
                <strong id="fold-lab-size">${P(x??{length:170,width:110,height:45})}</strong>
              </div>
              <div class="fold-stage" aria-hidden="true">
                <div class="fold-box" id="fold-box">
                  <span class="fold-box__panel fold-box__panel--base"><i>ваш предмет</i></span>
                  <span class="fold-box__panel fold-box__panel--top">
                    <span class="fold-box__panel fold-box__panel--lid"></span>
                  </span>
                  <span class="fold-box__panel fold-box__panel--right"></span>
                  <span class="fold-box__panel fold-box__panel--bottom"></span>
                  <span class="fold-box__panel fold-box__panel--left"></span>
                </div>
              </div>
              <div class="fold-lab__state">
                <span aria-hidden="true"></span>
                <p id="fold-lab-state">Змініть будь-який розмір — розгортка плавно складеться.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section catalog-section" id="catalog">
        <div class="section-heading reveal">
          <div>
            <p class="eyebrow" id="catalog-ready-label"><span></span> ${M().length} готових розмірів</p>
            <h2>Оберіть розмір,<br />не призначення.</h2>
          </div>
          <p>Порівняйте внутрішні габарити та одразу порахуйте потрібну кількість.</p>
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
          <button class="button button--ghost button--small" id="reset-catalog" type="button">Скинути підбір</button>
        </div>
        <div class="catalog-meta">
          <p id="catalog-count" aria-live="polite"></p>
        </div>
        <div class="product-grid" id="product-grid" aria-live="polite"></div>
        <div class="catalog-more" id="catalog-more" hidden>
          <button class="button button--ghost" id="catalog-more-button" type="button" aria-expanded="false"></button>
        </div>
      </section>

      <section class="section calculator-section" id="calculator">
        <div class="calculator-shell reveal">
          <div class="calculator-copy">
            <p class="eyebrow eyebrow--light"><span></span> Калькулятор тиражу</p>
            <h2>Від однієї коробки<br />до 50 тисяч.</h2>
            <p>
              Вкажіть кількість і відразу побачите кінцеву ціну за одну коробку
              та загальну вартість тиражу.
            </p>
            <div class="price-logic">
              <div><span>1–999 шт.</span><strong>роздрібна ціна</strong></div>
              <div><span>1 000–50 000 шт.</span><strong>оптова ціна</strong></div>
              <div><span>Постійним клієнтам</span><strong>персональна ціна</strong></div>
            </div>
          </div>

          <div class="calculator-card">
            <div class="calculator-card__top">
              <span class="technical-label">Розрахунок</span>
              <span class="account-price-badge" id="account-price-badge">Публічна ціна</span>
            </div>
            <div class="field">
              <span id="calculator-product-picker-label">Розмір коробки</span>
              ${Le("calculator-product-picker",!0)}
            </div>
            <div class="calculator-preview" id="calculator-preview">${qt(t,!0)}</div>
            <div class="quantity-block">
              <div class="quantity-block__label">
                <label for="quantity-input">Кількість</label>
                <output id="quantity-output">${_.toLocaleString("uk-UA")} шт.</output>
              </div>
              <div class="quantity-control">
                <button type="button" data-quantity-step="-100" aria-label="Зменшити кількість на 100">−</button>
                <input id="quantity-input" type="number" min="1" max="${Et}" value="${_}" />
                <button type="button" data-quantity-step="100" aria-label="Збільшити кількість на 100">+</button>
              </div>
              <div class="quantity-guide" aria-label="Правила ціни">
                <span><b>1–999</b><small>роздрібна ціна</small></span>
                <i aria-hidden="true"></i>
                <span><b>від 1 000</b><small>оптова ціна</small></span>
              </div>
              <div class="quantity-presets" aria-label="Швидкий вибір кількості">
                ${[100,500,1e3,5e3,1e4,5e4].map(e=>`<button type="button" data-quantity="${e}">${e.toLocaleString("uk-UA")}</button>`).join("")}
              </div>
            </div>
            <div class="calculation-result" aria-live="polite">
              <div>
                <span id="calculator-tier">Роздрібна ціна</span>
                <strong id="calculator-unit-price">${y(N(t,_))}<small>/ шт.</small></strong>
              </div>
              <div class="calculation-result__total">
                <span>Весь тираж</span>
                <strong id="calculator-total">${y(N(t,_)*_)}</strong>
              </div>
            </div>
            <div class="threshold-note" id="threshold-note"></div>
            <button class="button button--gold button--wide" type="button" data-add-selected-to-cart>Додати до кошика</button>
          </div>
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
                <strong>Точний підбір</strong>
                <p>Обираєте коробку за трьома габаритами, а не за умовною категорією товару.</p>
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
            <p>Калькулятор одразу рахує замовлення до 50 000 штук. Більший тираж менеджер прорахує окремо.</p>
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
          ${ma.map((e,a)=>`
                <details${a===0?" open":""}>
                  <summary><span>${o(e.question)}</span><i aria-hidden="true"></i></summary>
                  <p>${o(e.answer)}</p>
                </details>
              `).join("")}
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
        <a href="#calculator">Ціни</a>
        <a href="#about">Про нас</a>
        <a href="#delivery">Доставка</a>
        <a href="#request">Кошик</a>
        <a href="#account">Кабінет</a>
      </div>
      <div class="footer-meta">
        <p>Самозбірні коробки за точним внутрішнім розміром.</p>
        <span>© 2026 ToffiPacks</span>
      </div>
    </footer>

    ${ya()}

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
  `}Re.innerHTML=$a();function wa(){const t=document.querySelector("#support-panel"),e=document.querySelector("#support-trigger");!t||!e||!t.hidden||(t.hidden=!1,e.setAttribute("aria-expanded","true"),e.setAttribute("aria-label","Закрити швидку підтримку"),window.requestAnimationFrame(()=>{t.classList.add("is-open"),t.querySelector("[data-support-topic]")?.focus({preventScroll:!0})}))}function Bt(t=!0){const e=document.querySelector("#support-panel"),a=document.querySelector("#support-trigger");!e||!a||e.hidden||(e.classList.remove("is-open"),a.setAttribute("aria-expanded","false"),a.setAttribute("aria-label","Відкрити швидку підтримку"),window.setTimeout(()=>{e.classList.contains("is-open")||(e.hidden=!0)},240),t&&a.focus({preventScroll:!0}))}function _a(t){const e=Oe.find(s=>s.id===t),a=document.querySelector("#support-conversation"),n=document.querySelector("#support-panel");!e||!a||!n||(ce=e.id,window.clearTimeout(de),n.classList.add("has-answer","is-thinking"),document.querySelectorAll("[data-support-topic]").forEach(s=>{const i=s.dataset.supportTopic===e.id;s.classList.toggle("is-active",i),s.setAttribute("aria-pressed",String(i))}),a.innerHTML=`
    <div class="support-answer-stage">
      <div class="support-answer-question"><span>${o(e.question)}</span></div>
      <div class="support-message support-message--bot support-message--typing" aria-label="Помічник готує відповідь">
        <i></i><i></i><i></i>
      </div>
    </div>
  `,de=window.setTimeout(()=>{ce===e.id&&(n.classList.remove("is-thinking"),a.innerHTML=`
      <div class="support-answer-stage">
        <div class="support-answer-question"><span>${o(e.question)}</span></div>
        <div class="support-answer-card">
          <span class="support-answer-card__label"><i aria-hidden="true"></i> Відповідь помічника</span>
          <p>${o(e.answer)}</p>
          <a href="${o(e.actionHref)}" data-support-action>${o(e.actionLabel)} <i aria-hidden="true">→</i></a>
        </div>
        <button class="support-answer-back" type="button" data-support-back><span aria-hidden="true">←</span> Обрати інше питання</button>
      </div>
    `)},460))}function Sa(){const t=document.querySelector("#support-panel"),e=document.querySelector("#support-conversation");!t||!e||(window.clearTimeout(de),ce="",t.classList.remove("has-answer","is-thinking"),e.innerHTML=We(),document.querySelectorAll("[data-support-topic]").forEach(a=>{a.classList.remove("is-active"),a.setAttribute("aria-pressed","false")}),window.setTimeout(()=>document.querySelector("[data-support-topic]")?.focus({preventScroll:!0}),80))}const nt=document.querySelector("#product-grid"),re=document.querySelector("#catalog-count");function le(t){return new Intl.NumberFormat("uk-UA",{maximumFractionDigits:1}).format(Math.max(0,t))}function qa(t){if(!x)return"";const e=Xt(x,t.dimensions,C);if(e.fits){const n=Math.min(...e.clearancesPerSide);return`<div class="product-card__fit"><strong>Підходить</strong><span>мін. ${le(n)} мм на бік</span></div>`}const a=Math.max(...e.deficitsPerSide)*2;return`<div class="product-card__fit is-near"><strong>Найближчий розмір</strong><span>бракує до ${le(a)} мм</span></div>`}function ka(t){if(!x)return"";const e=Xt(x,t.dimensions,C);if(e.fits)return`<div class="product-modal__fit is-fit"><strong>Коробка підходить</strong><span>${lt(C)} враховано у підборі.</span></div>`;const a=Math.max(...e.deficitsPerSide)*2;return`<div class="product-modal__fit is-warning" role="status"><strong>Цей розмір замалий</strong><span>Бракує до ${le(a)} мм для обраного запасу. Додайте лише після ручної перевірки.</span></div>`}function Ae(t){const e=z(),a=N(t,1),n=N(t,K),s=dt(t,e);return`
    <article
      class="product-card${t.id===et?" is-selected":""}"
      data-product-card="${o(t.id)}"
    >
      <div class="product-card__head">
        <span class="product-card__number">№${o(t.number)}</span>
        <span class="product-card__size-label">внутрішній розмір</span>
      </div>
      <div class="product-card__visual">${qt(t,!0)}</div>
      <h3>${P(t.dimensions)}</h3>
      ${qa(t)}
      <div class="product-card__prices">
        ${s!==null?`<div class="partner-price"><span>Твоя ціна</span><strong>${y(s)}<small>/шт.</small></strong></div>`:`
              <div><span>1–999 шт.</span><strong>${y(a)}</strong></div>
              <div><span>від 1000 шт.</span><strong>${y(n)}</strong></div>
            `}
      </div>
      <span class="button button--card product-card__cta" aria-hidden="true">Детальніше</span>
      <button
        class="product-card__open"
        type="button"
        data-open-product="${o(t.id)}"
        aria-label="Відкрити коробку №${o(t.number)}, ${P(t.dimensions)}"
      ></button>
    </article>
  `}function xa(t){const e=z(),a=wt(t,_,e),n=a*_;return`
    <div class="product-modal">
      <div class="product-modal__visual">
        <div class="product-modal__labels">
          <span>№${o(t.number)}</span>
        </div>
        <div class="product-modal__drawing">${qt(t,!0)}</div>
        <p>Внутрішній розмір · Д × Ш × В</p>
      </div>
      <div class="product-modal__content">
        <p class="eyebrow"><span></span> Внутрішній розмір</p>
        <h2 id="product-dialog-title">${P(t.dimensions)}</h2>
        ${ka(t)}

        <div class="product-modal__rules">
          <div><span>1–999 шт.</span><strong>${y(N(t,1))} / шт.</strong></div>
          <div><span>від 1 000 шт.</span><strong>${y(N(t,K))} / шт.</strong></div>
        </div>

        <div class="quantity-block quantity-block--modal">
          <div class="quantity-block__label">
            <label for="modal-quantity-input">Кількість</label>
            <output id="modal-quantity-output">${_.toLocaleString("uk-UA")} шт.</output>
          </div>
          <div class="quantity-control">
            <button type="button" data-quantity-step="-100" aria-label="Зменшити кількість на 100">−</button>
            <input id="modal-quantity-input" type="number" min="1" max="${Et}" value="${_}" />
            <button type="button" data-quantity-step="100" aria-label="Збільшити кількість на 100">+</button>
          </div>
          <div class="quantity-presets quantity-presets--modal" aria-label="Швидкий вибір кількості">
            ${[100,500,1e3,5e3,1e4,5e4].map(s=>`<button type="button" data-quantity="${s}">${s.toLocaleString("uk-UA")}</button>`).join("")}
          </div>
        </div>

        <div class="product-modal__total" aria-live="polite">
          <div><span id="modal-price-tier">${Gt(_,e,t)}</span><strong id="modal-unit-price">${y(a)} / шт.</strong></div>
          <div><span>Весь тираж</span><strong id="modal-total">${y(n)}</strong></div>
        </div>

        <div class="product-modal__actions">
          <button class="button button--primary" type="button" data-product-to-cart>Додати до кошика</button>
          <button class="button button--ghost" type="button" data-product-to-calculator>Відкрити калькулятор</button>
        </div>
      </div>
    </div>
  `}function Je(){const t=document.querySelector("#product-dialog");if(!t?.open||!vt)return;const e=M().find(l=>l.id===vt);if(!e)return;const a=z(),n=wt(e,_,a),s=t.querySelector("#modal-quantity-input");s&&(s.value=String(_));const i=t.querySelector("#modal-quantity-output");i&&(i.value=`${_.toLocaleString("uk-UA")} шт.`);const r=t.querySelector("#modal-price-tier");r&&(r.textContent=Gt(_,a,e));const d=t.querySelector("#modal-unit-price");d&&(d.textContent=`${y(n)} / шт.`);const c=t.querySelector("#modal-total");c&&(c.textContent=y(n*_)),t.querySelectorAll("[data-quantity]").forEach(l=>{l.classList.toggle("is-active",Number(l.dataset.quantity)===_)})}function Pe(t){const e=M().find(s=>s.id===t),a=document.querySelector("#product-dialog"),n=document.querySelector("#product-dialog-content");!e||!a||!n||(vt=e.id,Ge(e.id),n.innerHTML=xa(e),a.classList.remove("is-closing"),typeof a.showModal=="function"?a.showModal():a.setAttribute("open",""),Je())}function At(t){const e=document.querySelector("#product-dialog");if(!e){vt=null,t?.();return}const a=()=>{e.classList.remove("is-closing"),e.open&&typeof e.close=="function"?e.close():e.removeAttribute("open"),vt=null,t?.()};if(!e.open||window.matchMedia("(prefers-reduced-motion: reduce)").matches){a();return}e.classList.contains("is-closing")||(e.classList.add("is-closing"),window.setTimeout(a,230))}function La(){const t=M(),e=Ht.trim().toLocaleLowerCase("uk-UA");return t.filter(n=>{const s=`${n.number} ${n.name} ${P(n.dimensions)}`.toLocaleLowerCase("uk-UA"),i=!e||s.includes(e),r=!x||Xt(x,n.dimensions,C).fits;return i&&r}).sort((n,s)=>oe==="price"?n.basePrice-s.basePrice:oe==="number"?n.number.localeCompare(s.number,"uk-UA",{numeric:!0}):Dt(n)-Dt(s))}function Aa(){if(!x)return[];const t=Ht.trim().toLocaleLowerCase("uk-UA");return M().filter(e=>{const a=`${e.number} ${e.name} ${P(e.dimensions)}`.toLocaleLowerCase("uk-UA");return!t||a.includes(t)}).map(e=>{const n=Xt(x,e.dimensions,C).deficitsPerSide.reduce((s,i)=>s+i,0);return{product:e,deficit:n}}).sort((e,a)=>e.deficit-a.deficit||Dt(e.product)-Dt(a.product)).slice(0,3).map(({product:e})=>e)}function Te(t){if(!nt)return;const e=new Map;if(nt.querySelectorAll("[data-product-card]").forEach(n=>{const s=n.dataset.productCard;s&&e.set(s,n.getBoundingClientRect())}),nt.innerHTML=t,nt.classList.remove("is-filtering"),me=!0,window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const a=Array.from(nt.querySelectorAll("[data-product-card]"));window.requestAnimationFrame(()=>{a.forEach((n,s)=>{const i=e.get(n.dataset.productCard??""),r=n.getBoundingClientRect();i?n.animate([{transform:`translate(${i.left-r.left}px, ${i.top-r.top}px) scale(0.985)`,opacity:.72},{transform:"translate(0, 0) scale(1)",opacity:1}],{duration:520,delay:s*26,easing:"cubic-bezier(.22,1,.36,1)"}):n.animate([{transform:"translateY(24px) scale(.97)",opacity:0},{transform:"translateY(0) scale(1)",opacity:1}],{duration:460,delay:45+s*42,easing:"cubic-bezier(.22,1,.36,1)"})})})}function U(t=!1){if(!nt||!re)return;const e=document.querySelector("#catalog-more"),a=document.querySelector("#catalog-more-button");if(t){re.textContent="Оновлюємо список…",e&&(e.hidden=!0),me?nt.classList.add("is-filtering"):nt.innerHTML=Array.from({length:6},()=>'<div class="product-skeleton" aria-hidden="true"><i></i><i></i><i></i></div>').join("");return}const n=La(),s=x?` · предмет ${P(x)} · ${lt(C)}`:"";if(re.textContent=`${n.length} із ${M().length} розмірів${s}`,!n.length){const c=Aa();Te(`
      <div class="empty-state${c.length?" empty-state--nearest":""}">
        <div class="empty-state__box" aria-hidden="true"></div>
        <h3>Готового розміру немає.</h3>
        <p>${C?`Із запасом ${lt(C)} точного варіанта немає. Найближчі коробки нижче замалі — це позначено окремо.`:"Змініть габарити предмета або залиште заявку з потрібним розміром."}</p>
        <div class="empty-state__actions">
          ${C?'<button class="button button--ghost" type="button" data-use-tight-fit>Показати без запасу</button>':""}
          <a class="button button--primary" href="#request">Описати свій розмір</a>
        </div>
        ${c.length?`<div class="nearest-results"><div class="nearest-results__head"><strong>Найближчі готові розміри</strong><span>Вони не відповідають обраному запасу</span></div><div class="nearest-results__grid">${c.map(Ae).join("")}</div></div>`:""}
      </div>
    `),e&&(e.hidden=!0);return}const r=window.matchMedia("(max-width: 680px)").matches&&!Ht.trim()&&!x&&n.length>4,d=r&&!G?n.slice(0,4):n;Te(d.map(Ae).join("")),e&&a&&(e.hidden=!r,a.textContent=G?"Згорнути каталог":`Показати всі ${n.length} розмірів`,a.setAttribute("aria-expanded",String(G)))}function kt(){window.clearTimeout(qe),U(!0),qe=window.setTimeout(()=>U(!1),me?150:320)}function Ze(t=!1){const e=St();document.querySelectorAll("[data-product-picker]").forEach(a=>{a.dataset.value=e.id;const n=a.querySelector(".product-picker__value b"),s=a.querySelector(".product-picker__value span");n&&(n.textContent=`№${e.number}`),s&&(s.textContent=P(e.dimensions));const i=a.querySelector(".product-picker__menu");i&&t&&(i.innerHTML=Ke()),a.querySelectorAll("[data-product-picker-value]").forEach(r=>{r.setAttribute("aria-selected",String(r.dataset.productPickerValue===e.id))})})}function ft(t,e=!1){const a=t.querySelector("[data-product-picker-trigger]"),n=t.querySelector(".product-picker__menu");t.classList.remove("is-open"),a?.setAttribute("aria-expanded","false"),window.setTimeout(()=>{n&&!t.classList.contains("is-open")&&(n.hidden=!0)},190),e&&a?.focus()}function Ye(t){document.querySelectorAll("[data-product-picker].is-open").forEach(e=>{e!==t&&ft(e)})}function Xe(t,e=!1){Ye(t);const a=t.querySelector("[data-product-picker-trigger]"),n=t.querySelector(".product-picker__menu");!a||!n||(n.hidden=!1,a.setAttribute("aria-expanded","true"),window.requestAnimationFrame(()=>{t.classList.add("is-open");const s=t.querySelector('[data-product-picker-value][aria-selected="true"]');s?.scrollIntoView({block:"nearest"}),e&&s?.focus()}))}function Pa(t){t.classList.contains("is-open")?ft(t):Xe(t)}function R(){const t=St(),e=z(),a=wt(t,_,e),n=a*_,s=Gt(_,e,t),i=dt(t,e)!==null,r=i?"Твоя ціна":s;Ze(),document.querySelectorAll("#quantity-input, #hero-quantity-input, #modal-quantity-input").forEach(I=>{I.value=String(_)});const d=document.querySelector("#quantity-output");d&&(d.value=`${_.toLocaleString("uk-UA")} шт.`);const c=document.querySelector("#calculator-preview");c&&(c.classList.remove("is-changing"),c.offsetWidth,c.classList.add("is-changing"),c.innerHTML=qt(t,!0));const l=document.querySelector("#calculator-tier");l&&(l.textContent=r);const f=document.querySelector("#calculator-unit-price");f&&(f.innerHTML=`${y(a)}<small>/ шт.</small>`);const u=document.querySelector("#calculator-total");u&&(u.textContent=y(n));const p=document.querySelector("#hero-price-label");p&&(p.textContent=r);const h=document.querySelector("#hero-total");h&&(h.textContent=y(n));const $=document.querySelector("#hero-unit");$&&($.textContent=`${y(a)} / шт.`);const H=document.querySelector("#account-price-badge");H&&(H.textContent=i?"Твоя ціна":"Публічна ціна",H.classList.toggle("is-partner",i));const F=`${t.id}:${i?"personal":"public"}`;[document.querySelector(".calculation-result"),document.querySelector(".hero-calculator__result")].filter(I=>!!I).forEach(I=>{I.classList.toggle("is-personal-price",i),I.dataset.priceSignature!==F&&(I.dataset.priceSignature=F,!(!i||window.matchMedia("(prefers-reduced-motion: reduce)").matches)&&(I.classList.remove("is-price-revealing"),I.offsetWidth,I.classList.add("is-price-revealing")))});const E=document.querySelector("#threshold-note");if(E)if(dt(t,e)!==null)E.innerHTML=`<strong>Ваша персональна ціна:</strong> ${y(a)} за одиницю незалежно від тиражу.`;else if(_<K){const I=K-_,it=N(t,K)*K;E.innerHTML=`Ще <strong>${I.toLocaleString("uk-UA")} шт.</strong> до оптового тарифу. 1000 шт. коштуватимуть ${y(it)}.`}else E.innerHTML=`<strong>Оптовий тариф активний.</strong> Економія проти роздрібної ціни — ${y(_)} на всьому тиражі.`;document.querySelectorAll("[data-quantity]").forEach(I=>{I.classList.toggle("is-active",Number(I.dataset.quantity)===_)}),tt(),Je()}function Ge(t,e=!1){M().some(a=>a.id===t)&&(et=t,U(!1),R(),e&&document.querySelector("#calculator")?.scrollIntoView({behavior:"smooth",block:"start"}))}function gt(t){_=Ot(t),R()}function he(t=!1){const e=document.querySelector("#fit-form"),a=document.querySelector("#fold-box"),n=document.querySelector("#fold-lab-size"),s=document.querySelector("#fold-lab-state");if(!e||!a||!n||!s)return;const i=new FormData(e),r={length:Math.max(1,Number(i.get("length"))||1),width:Math.max(1,Number(i.get("width"))||1),height:Math.max(1,Number(i.get("height"))||1)},c=178/Math.max(r.length,r.width,r.height),l=Math.max(112,Math.min(190,r.length*c)),f=Math.max(68,Math.min(122,r.width*c)),u=Math.max(34,Math.min(78,r.height*c));a.style.setProperty("--fold-length",`${l}px`),a.style.setProperty("--fold-width",`${f}px`),a.style.setProperty("--fold-height",`${u}px`),n.textContent=P(r);const p=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(window.clearTimeout(ke),window.clearTimeout(xe),t){if(!a.classList.contains("is-folding-pending")){const h=a.classList.contains("is-folded");a.dataset.refold=h?"true":"false",a.classList.add("is-folding-pending"),a.classList.remove("is-folded","is-fold-complete")}s.textContent="Розгортку оновлено. Готуємо складання…",ke=window.setTimeout(()=>{a.classList.remove("is-folding-pending"),a.classList.add("is-folded"),s.textContent=`Складаємо коробку під ${P(r)}.`,xe=window.setTimeout(()=>{a.classList.add("is-fold-complete"),a.removeAttribute("data-refold"),s.textContent=`Готово · внутрішній розмір ${P(r)}.`,a.dispatchEvent(new Event("foldcomplete"))},p?0:2080)},p?0:a.dataset.refold==="true"?940:620)}else a.classList.remove("is-folded","is-folding-pending","is-fold-complete"),a.removeAttribute("data-refold"),s.textContent="Змініть будь-який розмір — розгортка плавно складеться."}function Ta(t,e){const a=document.querySelector("#cart-button");if(!t||!a||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const n=t.getBoundingClientRect(),s=a.getBoundingClientRect(),i=document.createElement("div");i.className="cart-flight",i.setAttribute("aria-hidden","true"),i.innerHTML=`<span class="cart-flight__lid"></span><span class="cart-flight__front">№${o(e.number)}</span><span class="cart-flight__side"></span>`,i.style.left=`${n.left+n.width/2-44}px`,i.style.top=`${n.top+n.height/2-28}px`,document.body.append(i);const r=s.left+s.width/2-(n.left+n.width/2),d=s.top+s.height/2-(n.top+n.height/2);i.classList.add("is-closing"),window.setTimeout(()=>{i.animate([{transform:"translate(0, 0) scale(1) rotate(0deg)",opacity:1},{transform:`translate(${r*.28}px, ${d*.2-34}px) scale(.78) rotate(-5deg)`,opacity:1,offset:.34},{transform:`translate(${r}px, ${d}px) scale(.12) rotate(8deg)`,opacity:.25}],{duration:720,easing:"cubic-bezier(.55,.04,.18,1)",fill:"forwards"}).addEventListener("finish",()=>i.remove(),{once:!0})},180)}function Me(t,e,a=null){const n=M().find(d=>d.id===t);if(!n)return;Ta(a,n);const s=Y(),i=s.find(d=>d.productId===t);i?i.quantity=Ot(e):s.push({productId:t,quantity:Ot(e)}),v(g.cart,s),tt();const r=document.querySelector("#cart-button");r?.classList.remove("is-updated"),r?.offsetWidth,r?.classList.add("is-updated")}function ta(t,e){const a=Y(),n=a.find(s=>s.productId===t);n&&(n.quantity=Ot(e),v(g.cart,a),tt())}function Ma(t){v(g.cart,Y().filter(e=>e.productId!==t)),tt()}function Ca(t,e){const a=t.reduce((s,i)=>s+i.quantity,0);return`
    <div class="cart-stack-panel">
      <div class="cart-stack" aria-hidden="true">${t.slice(0,6).map((s,i)=>{const r=M().find(l=>l.id===s.productId);if(!r)return"";const d=Math.cbrt(Dt(r)),c=Math.max(128,Math.min(204,116+d*.55));return`
        <span class="cart-stack__box" style="--stack-index:${i};--stack-width:${Math.round(c)}px">
          <span class="cart-stack__lid"></span>
          <span class="cart-stack__front">
            <i>№${o(r.number)}</i>
            <b></b>
          </span>
          <span class="cart-stack__side"></span>
        </span>
      `}).join("")}</div>
      <div class="cart-stack-panel__copy">
        <span class="technical-label">Одне замовлення</span>
        <strong>${va(t.length)}</strong>
        <p>Кількість і ціна кожного розміру рахуються окремо.</p>
        <div class="cart-stack-panel__meta">
          <span><small>Загальний тираж</small><b>${a.toLocaleString("uk-UA")} шт.</b></span>
          <span><small>Сума кошика</small><b>${y(e)}</b></span>
        </div>
      </div>
    </div>
  `}function tt(){const t=document.querySelector("#request-summary"),e=document.querySelector("#cart-count"),a=document.querySelector('#request-form button[type="submit"]'),n=Y(),s=z();if(e&&(e.textContent=String(n.length)),a&&(a.disabled=n.length===0),!t)return;if(!n.length){t.innerHTML=`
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
    `;return}let i=0;const r=n.map(d=>{const c=M().find(u=>u.id===d.productId);if(!c)return"";const l=wt(c,d.quantity,s),f=l*d.quantity;return i+=f,`
        <article class="cart-item">
          <div class="cart-item__index">№${o(c.number)}</div>
          <div class="cart-item__info">
            <strong>${P(c.dimensions)}</strong>
            <span>${y(l)} / шт.</span>
          </div>
          <label class="cart-item__quantity">
            <span>Кількість</span>
            <div class="cart-item__quantity-control">
              <button type="button" data-cart-step="-100" data-cart-product="${o(c.id)}" aria-label="Зменшити кількість коробки №${o(c.number)} на 100">−</button>
              <input class="input" type="number" min="1" max="${Et}" value="${d.quantity}" data-cart-quantity="${o(c.id)}" />
              <button type="button" data-cart-step="100" data-cart-product="${o(c.id)}" aria-label="Збільшити кількість коробки №${o(c.number)} на 100">+</button>
            </div>
          </label>
          <div class="cart-item__total">
            <span>Сума</span>
            <strong>${y(f)}</strong>
          </div>
          <div class="cart-item__actions">
            <button class="cart-item__edit" type="button" data-edit-cart="${o(c.id)}" aria-label="Змінити коробку №${o(c.number)}">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m13.8 3.2 3 3L7.4 15.6l-4 .8.8-4 9.6-9.2Z"/><path d="m11.9 5.1 3 3"/></svg>
            </button>
            <button class="cart-item__remove" type="button" data-remove-cart="${o(c.id)}" aria-label="Прибрати коробку №${o(c.number)} з кошика">×</button>
          </div>
        </article>
      `}).join("");t.innerHTML=`
    ${Ca(n,i)}
    <div class="cart-list">${r}</div>
    <div class="cart-summary__total">
      <span>${Kt(n.length)}</span>
      <div><small>Загальна вартість</small><strong>${y(i)}</strong></div>
    </div>
    <div class="cart-summary__actions">
      <a class="cart-continue" href="#catalog">+ Додати ще один розмір</a>
      <button type="button" data-clear-cart>Очистити кошик</button>
    </div>
  `}function Ea(t){const e=W().find(i=>i.id===t);if(!e)return;const a=new Set(M().map(i=>i.id)),n=e.items.filter(i=>a.has(i.productId)).map(i=>({productId:i.productId,quantity:Ot(i.quantity)}));if(!n.length)return;const s=Y().filter(i=>!n.some(r=>r.productId===i.productId));v(g.cart,[...s,...n]),tt(),window.location.hash="request",window.setTimeout(()=>document.querySelector("#request")?.scrollIntoView({behavior:"smooth",block:"start"}),80)}function Z(){const t=document.querySelector("#account-button"),e=z();if(!t)return;t.textContent=e?e.name.split(" ")[0]:"Кабінет",t.classList.toggle("is-signed-in",!!e);const a=document.querySelector("#request-account-hint");a&&(a.textContent=e?e.name:"Гість");const n=document.querySelector("#request-form");if(n&&e){const s=(i,r)=>{const d=n.elements.namedItem(i);d instanceof HTMLInputElement&&!d.value&&(d.value=r)};s("name",e.name),s("phone",e.phone),s("company",e.company)}tt()}function Ia(){const t=z();if(t){const e=W().filter(f=>f.accountId===t.id).slice().reverse(),a=e.filter(f=>f.status!=="Закрита").length,n=e.reduce((f,u)=>f+u.total,0),s=t.name.split(/\s+/).filter(Boolean).slice(0,2).map(f=>f[0]).join("").toLocaleUpperCase("uk-UA"),i=St(),r=wt(i,_,t),d=M().flatMap(f=>{const u=dt(f,t);return u===null?[]:[{product:f,price:u}]}),c=d.length,l=c>0;return`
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
            <p>${l?`Окремі ціни застосовано для ${c} розмірів у каталозі, калькуляторі та кошику.`:"Усі суми показані одразу в кінцевому вигляді."}</p>
          </div>
        </section>

        <div class="account-kpis">
          <article><span>Усі заявки</span><strong>${e.length}</strong><small>оформлено</small></article>
          <article><span>Активні</span><strong>${a}</strong><small>потребують уваги</small></article>
          <article><span>Сума заявок</span><strong>${y(n)}</strong><small>загальна вартість</small></article>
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
                  ${d.map(({product:f,price:u},p)=>`
                        <button type="button" data-account-price-product="${o(f.id)}">
                          <span class="account-personal-prices__index">${String(p+1).padStart(2,"0")}</span>
                          <span class="account-personal-prices__product"><strong>№${o(f.number)}</strong><small>${P(f.dimensions)}</small></span>
                          <span class="account-personal-prices__value"><strong>${y(u)}</strong><small>за 1 шт.</small></span>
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
              ${e.length?e.map(f=>{const u=f.items.reduce((p,h)=>p+h.quantity,0);return`
                          <article class="account-order">
                            <div class="account-order__main">
                              <span>${o(f.id)}</span>
                              <strong>${Kt(f.items.length)}</strong>
                              <small>${u.toLocaleString("uk-UA")} шт. загалом</small>
                            </div>
                            <div class="account-order__price"><strong>${y(f.total)}</strong><small>загальна сума</small></div>
                            <div class="account-order__meta"><span>${o(f.status)}</span><time datetime="${f.createdAt}">${new Date(f.createdAt).toLocaleDateString("uk-UA")}</time></div>
                            <div class="account-order__items">
                              ${f.items.map(p=>`<span><b>№${o(p.productNumber)}</b> ${P(p.dimensions)} · ${p.quantity.toLocaleString("uk-UA")} шт.</span>`).join("")}
                            </div>
                            ${ue(f)}
                            <button class="account-order__repeat" type="button" data-repeat-order="${o(f.id)}">Повторити замовлення</button>
                          </article>
                        `}).join(""):'<div class="account-empty"><strong>Заявок ще немає.</strong><p>Оберіть розмір, порахуйте тираж і збережіть першу заявку.</p><a class="button button--primary" href="#catalog">До каталогу</a></div>'}
            </div>
          </section>

          <aside class="account-sidebar">
            <article class="account-quick-order">
              <p class="technical-label">Швидкий розрахунок</p>
              <div class="account-quick-order__box">${qt(i,!1)}</div>
              <span>Коробка №${o(i.number)}</span>
              <h3>${P(i.dimensions)}</h3>
              <div><span>${_.toLocaleString("uk-UA")} шт. · ${dt(i,t)!==null?"ваша ціна":"ціна на сайті"}</span><strong>${y(r*_)}</strong></div>
              <button class="button button--gold button--wide" type="button" data-add-selected-to-cart>Додати до кошика</button>
            </article>
            <article class="account-profile-card">
              <div><p class="technical-label">Профіль</p><button class="text-link" type="button" data-edit-profile>Дані клієнта</button></div>
              <dl>
                <div><dt>Телефон</dt><dd>${o(t.phone)}</dd></div>
                <div><dt>Компанія</dt><dd>${o(t.company||"Не вказано")}</dd></div>
                <div><dt>Статус</dt><dd>${t.partner?"Постійний клієнт":"Новий клієнт"}</dd></div>
              </dl>
              ${t.role==="admin"?'<a class="button button--ghost button--wide" href="#admin">Відкрити адмінку</a>':""}
            </article>
            ${st().length?`<article class="account-measurements"><div><p class="technical-label">Збережені розміри</p><span>${st().length} останніх</span></div><div class="account-measurements__list">${st().map(f=>`<button type="button" data-saved-measurement="${o(f.id)}"><strong>${P(f.dimensions)}</strong><span>${lt(f.margin)}</span></button>`).join("")}</div></article>`:""}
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
  `}function V(){const t=document.querySelector("#account-page-content");t&&(t.innerHTML=Ia())}function Da(t){return`
    <div class="profile-editor">
      <p class="eyebrow"><span></span> Дані клієнта</p>
      <h2 id="profile-dialog-title">Оновити профіль.</h2>
      <p>Телефон використовується для входу та зв’язку щодо заявки.</p>
      <form id="profile-form" novalidate>
        <label class="field"><span>Ім’я *</span><input class="input" name="name" value="${o(t.name)}" autocomplete="name" required /></label>
        <label class="field"><span>Телефон *</span><input class="input" name="phone" type="tel" inputmode="tel" autocomplete="tel" value="${o(t.phone)}" pattern="[+]?380[0-9]{9}" required /></label>
        <label class="field"><span>Компанія</span><input class="input" name="company" value="${o(t.company)}" autocomplete="organization" /></label>
        <label class="field"><span>Новий пароль</span><input class="input" name="password" type="password" minlength="8" autocomplete="new-password" placeholder="Залиште порожнім, щоб не змінювати" /></label>
        <div class="form-status" data-profile-status aria-live="polite"></div>
        <div class="profile-editor__actions">
          <button class="button button--ghost" type="button" data-close-profile>Скасувати</button>
          <button class="button button--primary" type="submit">Зберегти дані</button>
        </div>
      </form>
    </div>
  `}function Na(){const t=z(),e=document.querySelector("#profile-dialog"),a=document.querySelector("#profile-dialog-content");!t||!e||!a||(a.innerHTML=Da(t),typeof e.showModal=="function"?e.showModal():e.setAttribute("open",""),a.querySelector('input[name="name"]')?.focus())}async function Oa(t){t.classList.add("was-validated");const e=t.querySelector("[data-profile-status]");if(!t.reportValidity()){e&&(e.className="form-status is-error",e.textContent="Перевірте ім’я, телефон і новий пароль.");return}const a=z();if(!a)return;const n=new FormData(t),s=Ut(String(n.get("phone")??"")),i=J();if(i.some(c=>c.id!==a.id&&yt(c.phone)===yt(s))){e&&(e.className="form-status is-error",e.textContent="Акаунт із таким номером уже існує.");return}const r=String(n.get("password")??"");if(A){try{const c=await k.updateMe({name:String(n.get("name")??"").trim(),phone:s,company:String(n.get("company")??"").trim(),...r?{password:r}:{}});Ft(c),document.querySelector("#profile-dialog")?.close(),Z(),V(),R(),U(!1)}catch(c){e&&(e.className="form-status is-error",e.textContent=B(c,"Не вдалося оновити профіль."))}return}const d=i.map(c=>c.id===a.id?{...c,name:String(n.get("name")??"").trim(),phone:s,company:String(n.get("company")??"").trim(),password:r||c.password}:c);v(g.accounts,d),document.querySelector("#profile-dialog")?.close(),Z(),V(),R(),U(!1)}function Wt(t,e,a){const n=t.querySelector("[data-auth-status]");n&&(n.textContent=e,n.className=`form-status is-${a}`)}function B(t,e){return t instanceof Ct?t.message:e}function Ua(t,e){const a=yt(t),n=J().find(s=>yt(s.phone)===a&&s.password===e);return n?(localStorage.setItem(g.session,n.id),n):null}async function Ce(t,e=!1){if(t.classList.add("was-validated"),!t.reportValidity())return;const a=new FormData(t);let n=null;if(A)try{const s=await k.login(String(a.get("phone")??""),String(a.get("password")??""));e&&s.role!=="admin"?ct():(n=Ft(s),await Qt())}catch(s){Wt(t,B(s,"Сервер авторизації недоступний."),"error");return}else n=Ua(String(a.get("phone")??""),String(a.get("password")??""));if(!n||e&&n.role!=="admin"){Wt(t,e?"Потрібен акаунт менеджера.":"Невірний телефон або пароль.","error");return}Z(),R(),U(!1),e?w():(V(),window.location.hash="account")}async function Ha(t){if(t.classList.add("was-validated"),!t.reportValidity())return;const e=new FormData(t),a=Ut(String(e.get("phone")??""));if(A){try{const i=await k.register({name:String(e.get("name")??"").trim(),phone:a,company:String(e.get("company")??"").trim(),password:String(e.get("password")??"")});Ft(i),v(g.orders,[]),Z(),R(),U(!1),V(),window.location.hash="account"}catch(i){Wt(t,B(i,"Не вдалося створити акаунт."),"error")}return}const n=J();if(n.some(i=>yt(i.phone)===yt(a))){Wt(t,"Акаунт із таким номером уже існує.","error");return}const s={id:`account-${Date.now().toString(36)}`,name:String(e.get("name")??"").trim(),phone:a,company:String(e.get("company")??"").trim(),password:String(e.get("password")??""),role:"client",partner:!1,fixedMarkup:It,productPrices:{},createdAt:new Date().toISOString()};n.push(s),v(g.accounts,n),localStorage.setItem(g.session,s.id),Z(),R(),U(!1),V(),window.location.hash="account"}async function Fa(t){const e=document.querySelector("#request-status"),a=Y();if(!a.length){e&&(e.className="form-status is-error",e.textContent="Додайте хоча б одну коробку до кошика.");return}if(t.classList.add("was-validated"),!t.reportValidity()){e&&(e.className="form-status is-error",e.textContent="Перевірте обов’язкові поля та згоду.");return}const n=new FormData(t),s=z(),i=Ut(String(n.get("phone")??"")),r=s??J().find(p=>Ut(p.phone)===i),d=a.flatMap(p=>{const h=M().find(H=>H.id===p.productId);if(!h)return[];const $=wt(h,p.quantity,s);return[{productId:h.id,productNumber:h.number,dimensions:h.dimensions,quantity:p.quantity,unitPrice:$,total:$*p.quantity,priceType:Gt(p.quantity,s,h)}]}),c=d.reduce((p,h)=>p+h.total,0);if(A){const p=t.querySelector('button[type="submit"]');p&&(p.disabled=!0,p.dataset.originalText=p.textContent??"",p.textContent="Зберігаємо заявку…");try{const h=await k.createOrder({customerName:String(n.get("name")??"").trim(),phone:i,company:String(n.get("company")??"").trim(),comment:String(n.get("comment")??"").trim(),items:a.map($=>({productId:$.productId,quantity:$.quantity}))});v(g.orders,[...W().filter($=>$.id!==h.id),h]),v(g.cart,[]),tt(),V(),e&&(e.className="form-status is-success",e.innerHTML=`<strong>Заявку ${o(h.id)} створено.</strong><span>${Kt(h.items.length)} на суму ${y(h.total)}. Менеджер побачить її в адмінці.</span>${ue(h,!0)}`)}catch(h){e&&(e.className="form-status is-error",e.textContent=B(h,"Не вдалося передати заявку на сервер."))}finally{p&&(p.disabled=!1,p.textContent=p.dataset.originalText||"Надіслати заявку",p.focus())}return}const l=new Date().toISOString(),f={id:`TP-${Date.now().toString(36).toUpperCase()}`,createdAt:l,customerName:String(n.get("name")??"").trim(),phone:i,company:String(n.get("company")??"").trim(),comment:String(n.get("comment")??"").trim(),items:d,total:c,accountId:r?.id,status:"Нова",statusHistory:[{status:"Нова",at:l}]},u=W();u.push(f),v(g.orders,u),v(g.cart,[]),tt(),V(),e&&(e.className="form-status is-success",e.innerHTML=`<strong>Заявку ${o(f.id)} створено.</strong><span>${Kt(f.items.length)} на суму ${y(f.total)}. Номер можна повідомити менеджеру.</span>${ue(f,!0)}`),t.querySelector('button[type="submit"]')?.focus()}const ea=["Нова","У роботі","Уточнення","Підтверджена","Закрита"],Ee=["Отримано","Уточнення","Підтверджено","Готово"];function Ba(t){return t==="Закрита"?3:t==="Підтверджена"?2:t==="Уточнення"?1:0}function ue(t,e=!1){const a=Ba(t.status);return`
    <div class="order-progress${e?" order-progress--compact":""}" aria-label="Статус заявки: ${o(Ee[a])}">
      ${Ee.map((n,s)=>`
        <div class="order-progress__step${s<a?" is-complete":""}${s===a?" is-current":""}">
          <span aria-hidden="true">${s<a?'<svg viewBox="0 0 16 16"><path d="m3 8 3 3 7-7" /></svg>':String(s+1).padStart(2,"0")}</span>
          <strong>${n}</strong>
        </div>
      `).join("")}
    </div>
  `}function Jt(t){return t==="Нова"?"is-new":t==="У роботі"?"is-progress":t==="Уточнення"?"is-clarifying":t==="Підтверджена"?"is-confirmed":"is-closed"}function aa(t){return`
    <div class="order-status-control ${Jt(t.status)}" data-order-status-control>
      <button class="order-status-control__trigger" type="button" data-order-status-trigger aria-haspopup="listbox" aria-expanded="false">
        <span class="order-status-control__dot" aria-hidden="true"></span>
        <span>${o(t.status)}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
      </button>
      <div class="order-status-control__menu" role="listbox" aria-label="Статус заявки ${o(t.id)}" hidden>
        ${ea.map(e=>`
            <button class="${Jt(e)}" type="button" role="option" aria-selected="${e===t.status}" data-order-status-option="${o(e)}" data-order-id="${o(t.id)}">
              <span class="order-status-control__dot" aria-hidden="true"></span>
              <span>${o(e)}</span>
              ${e===t.status?'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8 3 3 7-7" /></svg>':""}
            </button>
          `).join("")}
      </div>
    </div>
  `}function Pt(t){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),n=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${n}`}function Tt(t){const[e,a,n]=t.split("-").map(Number);return new Date(e,Math.max(0,(a||1)-1),n||1,12)}function pt(t){return Tt(t).toLocaleDateString("uk-UA",{day:"2-digit",month:"2-digit",year:"numeric"})}function na(t=!1){const a=Pt(new Date),s=Tt(Lt||L||a),i=new Date(s.getFullYear(),s.getMonth(),1,12);Lt=Pt(i);const r=(i.getDay()+6)%7,d=new Date(i);d.setDate(i.getDate()-r);const c=Array.from({length:42},($,H)=>{const F=new Date(d);F.setDate(d.getDate()+H);const E=Pt(F),I=F.getMonth()!==i.getMonth(),it=E===L,ae=E===T,rt=it||ae,jt=!!(L&&T&&E>L&&E<T);return`<button class="${[I?"is-outside":"",jt?"is-in-range":"",it?"is-range-start":"",ae?"is-range-end":"",rt?"is-selected":"",E===a?"is-today":""].filter(Boolean).join(" ")}" type="button" data-calendar-date="${E}" aria-label="${F.toLocaleDateString("uk-UA",{day:"numeric",month:"long",year:"numeric"})}" aria-pressed="${rt}">${F.getDate()}</button>`}).join(""),l=L?T&&T!==L?`${pt(L)} — ${pt(T)}`:pt(L):"Усі дати",f=L&&T?Math.round((Tt(T).getTime()-Tt(L).getTime())/864e5)+1:0,u=L?T?f===1?"Обрано один день":`Обрано ${f} дн.`:"Тепер оберіть кінець":"Оберіть початок",p=L?T?`${pt(L)} — ${pt(T)}`:`Початок: ${pt(L)}`:"Перший клік — початкова дата",h=i.toLocaleDateString("uk-UA",{month:"long",year:"numeric"});return`
    <div class="admin-calendar${t?" is-open":""}" data-admin-calendar>
      <button class="admin-calendar__trigger" type="button" data-calendar-trigger aria-haspopup="dialog" aria-expanded="${t}">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2v3m10-3v3M3 8h14M4 4h12a1 1 0 0 1 1 1v12H3V5a1 1 0 0 1 1-1Z" /></svg>
        <span><small>Період заявок</small><strong>${o(l)}</strong></span>
        <svg class="admin-calendar__chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
      </button>
      <div class="admin-calendar__popover" role="dialog" aria-label="Оберіть період заявок"${t?"":" hidden"}>
        <div class="admin-calendar__head">
          <strong>${o(h)}</strong>
          <div>
            <button type="button" data-calendar-month="-1" aria-label="Попередній місяць"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m10 3-5 5 5 5" /></svg></button>
            <button type="button" data-calendar-month="1" aria-label="Наступний місяць"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg></button>
          </div>
        </div>
        <div class="admin-calendar__range-state${L&&!T?" is-pending":""}" aria-live="polite">
          <span aria-hidden="true">${L&&T?"✓":L?"2":"1"}</span>
          <div><strong>${o(u)}</strong><small>${o(p)}</small></div>
        </div>
        <div class="admin-calendar__weekdays" aria-hidden="true">${["Пн","Вт","Ср","Чт","Пт","Сб","Нд"].map($=>`<span>${$}</span>`).join("")}</div>
        <div class="admin-calendar__days">${c}</div>
        <div class="admin-calendar__footer">
          <button type="button" data-calendar-clear${L?"":" disabled"}>Очистити</button>
          <small>Дати включно</small>
        </div>
      </div>
    </div>
  `}function ja(){return window.location.hash==="#admin-orders"?"orders":window.location.hash==="#admin-clients"?"clients":window.location.hash==="#admin-products"?"products":"overview"}function Ra(t,e,a,n){return[{view:"overview",href:"#admin",label:"Огляд"},{view:"orders",href:"#admin-orders",label:"Замовлення",count:e},{view:"clients",href:"#admin-clients",label:"Клієнти",count:a},{view:"products",href:"#admin-products",label:"Товари",count:n}].map((i,r)=>`
        <a class="admin-nav__link${t===i.view?" is-active":""}" href="${i.href}"${t===i.view?' aria-current="page"':""}>
          <span>${String(r+1).padStart(2,"0")}</span>
          <strong>${i.label}</strong>
          ${i.count===void 0?"":`<b>${i.count}</b>`}
        </a>
      `).join("")}function Va(t,e,a){const n=W(),s=J().filter(d=>d.role==="client"),i=O().length,r=q?`<div class="admin-notice" role="status"><span>Готово</span><p>${o(q)}</p></div>`:"";return q="",`
    <div class="admin-workspace">
      <aside class="admin-sidebar-nav">
        <div class="admin-sidebar-nav__head">
          <span class="technical-label">ToffiPacks / Control</span>
          <h2>Управління</h2>
          <p>Замовлення, клієнти й каталог в одному кабінеті.</p>
        </div>
        <nav class="admin-nav" aria-label="Розділи адмінки">
          ${Ra(e,n.length,s.length,i)}
        </nav>
        <div class="admin-sidebar-nav__footer">
          <span>Ви увійшли як</span>
          <strong>${o(t.name)}</strong>
          <small>${o(t.phone)}</small>
          <button class="text-link" id="admin-logout" type="button">Вийти</button>
        </div>
      </aside>
      <main class="admin-main">
        ${r}
        ${a}
      </main>
    </div>
  `}function za(t){const e=`${t.id} ${t.customerName} ${t.phone} ${t.company}`.toLocaleLowerCase("uk-UA");return`
    <article class="order-card" data-admin-order data-status="${o(t.status)}" data-date="${t.createdAt.slice(0,10)}" data-search="${o(e)}">
      <div class="order-card__top">
        <div><span>${o(t.id)}</span><strong>${o(t.customerName)}</strong></div>
        ${aa(t)}
      </div>
      <div class="order-card__grid">
        <div><span>Контакт</span><a href="tel:${o(t.phone)}">${o(t.phone)}</a><small>Телефон клієнта</small></div>
        <div><span>Позицій</span><strong>${t.items.length}</strong><small>${t.items.reduce((a,n)=>a+n.quantity,0).toLocaleString("uk-UA")} шт. загалом</small></div>
        <div><span>Сума</span><strong>${y(t.total)}</strong><small>кінцева вартість</small></div>
      </div>
      <div class="order-card__items">
        ${t.items.map(a=>`
              <div>
                <span>№${o(a.productNumber)}</span>
                <strong>${P(a.dimensions)}</strong>
                <small>${a.quantity.toLocaleString("uk-UA")} шт. · ${y(a.unitPrice)} / шт.</small>
                <b>${y(a.total)}</b>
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
  `}function Qa(t){const e=`${t.id} ${t.customerName} ${t.phone} ${t.company}`.toLocaleLowerCase("uk-UA"),a=t.items.reduce((n,s)=>n+s.quantity,0);return`
    <article
      class="kanban-card ${Jt(t.status)}"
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
        <strong>${y(t.total)}</strong>
      </div>
      ${aa(t)}
      <details class="kanban-card__details">
        <summary>Склад і нотатки <span aria-hidden="true">+</span></summary>
        <div class="kanban-card__items">
          ${t.items.map(n=>`<p><span>№${o(n.productNumber)} · ${P(n.dimensions)}</span><strong>${n.quantity.toLocaleString("uk-UA")} шт.</strong></p>`).join("")}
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
  `}function Ka(t,e){const a=e.filter(n=>n.status===t);return`
    <section class="kanban-column ${Jt(t)}" data-kanban-column data-kanban-status="${o(t)}">
      <header class="kanban-column__head">
        <span class="kanban-column__dot" aria-hidden="true"></span>
        <strong>${o(t)}</strong>
        <b data-kanban-count>${a.length}</b>
      </header>
      <div class="kanban-column__body">
        ${a.map(Qa).join("")}
        <div class="kanban-column__empty"><span aria-hidden="true">+</span><p>Перетягніть заявку сюди</p></div>
      </div>
    </section>
  `}function Wa(t,e){const a=t.filter(r=>r.status!=="Закрита").length,n=t.reduce((r,d)=>r+d.total,0),s=M().length,i=t.slice(0,3);return`
    <div class="admin-page-heading admin-page-heading--overview">
      <div><p class="eyebrow"><span></span> Панель керування</p><h1 id="admin-title">Все важливе<br />на одному екрані.</h1></div>
      <p>Швидкий стан каталогу, заявок і клієнтів. Детальна робота винесена в окремі розділи.</p>
    </div>
    <div class="admin-stats admin-stats--large">
      <article><span>Усі заявки</span><strong>${t.length}</strong><small>${a} потребують уваги</small></article>
      <article><span>Оборот заявок</span><strong>${y(n)}</strong><small>сума збережених розрахунків</small></article>
      <article><span>Клієнти</span><strong>${e.length}</strong><small>${e.filter(r=>r.partner).length} постійних</small></article>
      <article><span>Товари на сайті</span><strong>${s}</strong><small>${O().length-s} приховано</small></article>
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
        ${i.length?i.map(za).join(""):'<div class="admin-empty"><h3>Заявок ще немає.</h3><p>Нові замовлення з сайту з’являться тут.</p></div>'}
      </div>
    </section>
  `}function Ja(t){const e=["Усі","Нова","У роботі","Уточнення","Підтверджена","Закрита"];return`
    <div class="admin-page-heading">
      <div><p class="eyebrow"><span></span> Замовлення</p><h1 id="admin-title">Заявки без хаосу.</h1></div>
      <p>Пошук за клієнтом або номером, швидка зміна статусу та повний склад кожного замовлення.</p>
    </div>
    <div class="admin-toolbar">
      <label class="admin-search"><span class="sr-only">Пошук заявок</span><input id="admin-order-search" type="search" value="${o(ge)}" placeholder="Номер, ім’я або телефон" /></label>
      ${na()}
      <div class="admin-filter-chips" aria-label="Фільтр за статусом">
        ${e.map(a=>`<button class="${zt===a?"is-active":""}" type="button" data-admin-order-filter="${a}">${a}</button>`).join("")}
      </div>
    </div>
    <div class="admin-results-meta"><strong id="admin-order-count">${t.length}</strong><span>заявок показано</span></div>
    <div class="admin-kanban" id="admin-orders-list" aria-label="Канбан заявок">
      ${t.length?ea.map(a=>Ka(a,t)).join(""):'<div class="admin-empty"><h3>Заявок ще немає.</h3><p>Нові замовлення з сайту з’являться тут.</p></div>'}
    </div>
  `}function Za(t){return`
    <div class="client-prices-panel__head">
      <div>
        <span class="technical-label">Персональний прайс</span>
        <h3>Окрема ціна для кожної коробки</h3>
      </div>
      <p>Вкажіть кінцеву ціну за одну штуку. Це не відсоток і не загальна знижка.</p>
    </div>
    <div class="client-product-prices">
      ${O().map((e,a)=>{const n=Number(t.productPrices?.[e.id]),s=Number.isFinite(n)&&n>0;return`
            <label class="client-product-price${e.active?"":" is-hidden"}">
              <span class="client-product-price__index">${String(a+1).padStart(2,"0")}</span>
              <span class="client-product-price__product">
                <strong>№${o(e.number)} · ${P(e.dimensions)}</strong>
                <small>${e.active?"Доступна на сайті":"Прихована в каталозі"}</small>
              </span>
              <span class="client-product-price__public">
                <small>Звичайна / оптова</small>
                <strong>${y(N(e,1))} / ${y(N(e,K))}</strong>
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
  `}function Ya(t){if(!ot.size){const e=t.find(a=>a.partner)??t[0];e&&ot.add(e.id)}return`
    <div class="admin-page-heading">
      <div><p class="eyebrow"><span></span> Клієнти</p><h1 id="admin-title">Контакти й особливі умови.</h1></div>
      <p>Знайдіть клієнта за телефоном, активуйте статус постійного та задайте окрему кінцеву ціну для кожної коробки.</p>
    </div>
    <div class="admin-toolbar admin-toolbar--clients">
      <label class="admin-search"><span class="sr-only">Пошук клієнтів</span><input id="admin-client-search" type="search" placeholder="Ім’я, компанія або телефон" /></label>
    </div>
    <div class="clients-table clients-table--expanded">
      <div class="clients-table__head"><span>Клієнт</span><span>Статус</span><span>Персональні ціни</span></div>
      ${t.length?t.map(e=>{const a=ot.has(e.id),n=O().filter(s=>Number(e.productPrices?.[s.id])>0).length;return`
                <article class="client-card" data-admin-client data-search="${o(`${e.name} ${e.company} ${e.phone}`.toLocaleLowerCase("uk-UA"))}">
                  <div class="client-row">
                    <div class="client-row__identity"><strong>${o(e.name)}</strong><span>${o(e.company||"Без компанії")}</span><a href="tel:${o(e.phone)}">${o(e.phone)}</a></div>
                    <label class="partner-toggle"><input type="checkbox" data-partner-toggle="${e.id}"${e.partner?" checked":""} /><span>${e.partner?"Постійний":"Звичайний"}</span></label>
                    <button class="client-prices-toggle${a?" is-open":""}" type="button" data-client-prices-toggle="${o(e.id)}" aria-expanded="${a}" aria-controls="client-prices-${o(e.id)}">
                      <span><strong>${n} із ${O().length}</strong><small>цін налаштовано</small></span>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 9 5 5 5-5" /></svg>
                    </button>
                  </div>
                  <section class="client-prices-panel${a?" is-open":""}" id="client-prices-${o(e.id)}"${a?"":" hidden"}>
                    ${Za(e)}
                  </section>
                </article>
              `}).join(""):'<div class="admin-empty"><h3>Клієнтів ще немає.</h3></div>'}
    </div>
  `}function be(){const t=fe.trim().toLocaleLowerCase("uk-UA");return O().filter(e=>{const a=!t||`${e.number} ${e.name} ${P(e.dimensions)}`.toLocaleLowerCase("uk-UA").includes(t),n=mt==="all"||(mt==="active"?e.active:!e.active);return a&&n})}function sa(){const t=be();return t.length?t.map(e=>`
        <article class="admin-product-card${e.active?"":" is-hidden"}" data-admin-product="${e.id}">
          <div class="admin-product-card__visual">${qt(e,!1)}</div>
          <div class="admin-product-card__content">
            <div class="admin-product-card__top"><span>№${o(e.number)}</span><b>${e.active?"На сайті":"Приховано"}</b></div>
            <h3>${P(e.dimensions)}</h3>
            <p>${o(e.name)}</p>
            <dl>
              <div><dt>1–999 шт.</dt><dd>${y(N(e,1))}</dd></div>
              <div><dt>від 1000 шт.</dt><dd>${y(N(e,K))}</dd></div>
            </dl>
            <div class="admin-product-card__actions">
              <button class="button button--primary button--small" type="button" data-edit-product="${e.id}">Редагувати</button>
              <button class="button button--ghost button--small" type="button" data-toggle-product="${e.id}">${e.active?"Приховати":"Показати"}</button>
              <button class="admin-danger-link" type="button" data-delete-product="${e.id}">Видалити</button>
            </div>
          </div>
        </article>
      `).join(""):'<div class="admin-empty"><h3>Нічого не знайдено.</h3><p>Змініть пошук або фільтр видимості.</p></div>'}function Xa(){return`
    <div class="admin-page-heading admin-page-heading--products">
      <div><p class="eyebrow"><span></span> Товари</p><h1 id="admin-title">Каталог під контролем.</h1></div>
      <div class="admin-page-heading__action"><p>Окрема сторінка для розмірів, цін і видимості коробок.</p><button class="button button--primary" type="button" data-create-product>Додати коробку</button></div>
    </div>
    <div class="admin-toolbar admin-toolbar--products">
      <label class="admin-search"><span class="sr-only">Пошук товарів</span><input id="admin-product-search" type="search" value="${o(fe)}" placeholder="Номер або розмір" /></label>
      <div class="admin-filter-chips" aria-label="Фільтр товарів">
        <button class="${mt==="all"?"is-active":""}" type="button" data-product-filter="all">Усі</button>
        <button class="${mt==="active"?"is-active":""}" type="button" data-product-filter="active">На сайті</button>
        <button class="${mt==="hidden"?"is-active":""}" type="button" data-product-filter="hidden">Приховані</button>
      </div>
      <button class="button button--ghost button--small" type="button" data-export-products>Експорт CSV</button>
      <label class="button button--ghost button--small admin-file-button">Імпорт CSV<input type="file" accept=".csv,text/csv" data-import-products /></label>
      <button class="admin-danger-link" type="button" data-reset-products>Відновити початкові</button>
    </div>
    <div class="admin-results-meta"><strong id="admin-product-count">${be().length}</strong><span>товарів показано</span></div>
    <div class="admin-products-grid" id="admin-product-list">${sa()}</div>
  `}function w(){const t=document.querySelector("#admin-content");if(!t)return;const e=z();if(!e||e.role!=="admin"){t.innerHTML=`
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
    `;return}const a=W().slice().reverse(),n=J().filter(r=>r.role==="client"),s=ja();let i=Wa(a,n);s==="orders"&&(i=Ja(a)),s==="clients"&&(i=Ya(n)),s==="products"&&(i=Xa()),t.innerHTML=Va(e,s,i),s==="orders"&&Mt()}function Mt(){const t=ge.trim().toLocaleLowerCase("uk-UA");let e=0;document.querySelectorAll("[data-admin-order]").forEach(n=>{const s=!t||(n.dataset.search??"").includes(t),i=zt==="Усі"||n.dataset.status===zt,r=n.dataset.date??"",d=!L||!T&&r===L||!!(T&&r>=L&&r<=T);n.hidden=!(s&&i&&d),n.hidden||(e+=1)}),document.querySelectorAll("[data-kanban-column]").forEach(n=>{const i=Array.from(n.querySelectorAll("[data-admin-order]")).filter(d=>!d.hidden).length,r=n.querySelector("[data-kanban-count]");r&&(r.textContent=String(i)),n.classList.toggle("is-empty-filtered",i===0)});const a=document.querySelector("#admin-order-count");a&&(a.textContent=String(e))}function Vt(t){document.querySelectorAll("[data-order-status-control]").forEach(e=>{e!==t&&(e.classList.remove("is-open"),e.querySelector(".order-status-control__menu")?.setAttribute("hidden",""),e.querySelector("[data-order-status-trigger]")?.setAttribute("aria-expanded","false"))})}function ia(){const t=document.querySelector("[data-admin-calendar]");t&&(t.classList.remove("is-open"),t.querySelector(".admin-calendar__popover")?.setAttribute("hidden",""),t.querySelector("[data-calendar-trigger]")?.setAttribute("aria-expanded","false"))}function Rt(t,e){const a=document.querySelector("[data-admin-calendar]");a&&(a.outerHTML=na(t),e&&window.requestAnimationFrame(()=>document.querySelector(`[data-admin-calendar] ${e}`)?.focus()))}async function ra(t,e){const a=W(),n=a.find(i=>i.id===t);if(!n||n.status===e)return;if(A){try{const i=await k.updateOrder(t,{status:e});v(g.orders,a.map(r=>r.id===t?i:r))}catch(i){q=B(i,"Не вдалося змінити статус заявки.")}w();return}const s=n.status;n.status=e,n.statusHistory=[...n.statusHistory??[{status:s,at:n.createdAt}],{status:e,at:new Date().toISOString()}],v(g.orders,a),w()}document.addEventListener("dragstart",t=>{const e=t.target,a=e.closest("[data-kanban-card]");if(!a||e.closest("button, a, input, textarea, summary, details")){a&&t.preventDefault();return}const n=a.dataset.orderId;!n||!t.dataTransfer||(t.dataTransfer.effectAllowed="move",t.dataTransfer.setData("text/plain",n),a.classList.add("is-dragging"),document.querySelector(".admin-kanban")?.classList.add("is-drag-active"))});document.addEventListener("dragend",()=>{document.querySelectorAll(".is-dragging, .is-drag-over").forEach(t=>{t.classList.remove("is-dragging","is-drag-over")}),document.querySelector(".admin-kanban")?.classList.remove("is-drag-active")});document.addEventListener("dragover",t=>{const e=t.target.closest("[data-kanban-status]");e&&(t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect="move"),document.querySelectorAll(".kanban-column.is-drag-over").forEach(a=>{a!==e&&a.classList.remove("is-drag-over")}),e.classList.add("is-drag-over"))});document.addEventListener("dragleave",t=>{const e=t.target.closest("[data-kanban-status]");!e||e.contains(t.relatedTarget)||e.classList.remove("is-drag-over")});document.addEventListener("drop",t=>{const e=t.target.closest("[data-kanban-status]"),a=t.dataTransfer?.getData("text/plain");!e||!a||!e.dataset.kanbanStatus||(t.preventDefault(),e.classList.remove("is-drag-over"),ra(a,e.dataset.kanbanStatus))});function Ga(t){const e=t.trim().toLocaleLowerCase("uk-UA");document.querySelectorAll("[data-admin-client]").forEach(a=>{a.hidden=!!e&&!(a.dataset.search??"").includes(e)})}function tn(){const t=document.querySelector("#admin-product-list");t&&(t.innerHTML=sa());const e=document.querySelector("#admin-product-count");e&&(e.textContent=String(be().length))}function Q(){const t=M();if(!t.length)return;t.some(n=>n.id===et)||(et=t[0].id),Ze(!0);const e=document.querySelector("#hero-product-count");e&&(e.textContent=String(t.length));const a=document.querySelector("#catalog-ready-label");a&&(a.innerHTML=`<span></span> ${t.length} готових розмірів`),U(!1),R(),tt()}function en(t){const e=!!t,a=t??{id:"",number:"",name:"",dimensions:{length:180,width:120,height:50},basePrice:5,active:!0};return`
    <div class="admin-product-editor">
      <p class="eyebrow"><span></span> ${e?"Редагування товару":"Новий товар"}</p>
      <h2 id="admin-product-dialog-title">${e?`Коробка №${o(a.number)}`:"Додати коробку"}</h2>
      <p>Після збереження товар одразу оновиться в каталозі та калькуляторі.</p>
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
          <div class="admin-editor-price-preview"><span>На сайті зараз</span><strong>${y(N(a,1))}</strong><small>опт: ${y(N(a,K))}</small></div>
        </div>
        <label class="checkbox admin-editor-active"><input name="active" type="checkbox"${a.active?" checked":""} /><span>Показувати товар у каталозі</span></label>
        <div class="form-status" data-product-form-status aria-live="polite"></div>
        <div class="admin-editor-actions">
          <button class="button button--ghost" type="button" data-close-admin-product>Скасувати</button>
          <button class="button button--primary" type="submit">${e?"Зберегти зміни":"Створити товар"}</button>
        </div>
      </form>
    </div>
  `}function Ie(t){const e=document.querySelector("#admin-product-dialog"),a=document.querySelector("#admin-product-editor");if(!e||!a)return;const n=t?O().find(s=>s.id===t):void 0;a.innerHTML=en(n),typeof e.showModal=="function"?e.showModal():e.setAttribute("open",""),a.querySelector('input[name="number"]')?.focus()}async function an(t){t.classList.add("was-validated");const e=t.querySelector("[data-product-form-status]");if(!t.reportValidity()){e&&(e.className="form-status is-error",e.textContent="Перевірте обов’язкові поля.");return}const a=new FormData(t),n=String(a.get("productId")??""),s=String(a.get("number")??"").trim(),i=O(),r=i.find(u=>u.id===n);if(!Ue.test(s)){e&&(e.className="form-status is-error",e.textContent="У номері можна використовувати літери, цифри, крапку, дефіс і підкреслення.");return}if(i.some(u=>u.number.toLocaleLowerCase("uk-UA")===s.toLocaleLowerCase("uk-UA")&&u.id!==n)){e&&(e.className="form-status is-error",e.textContent="Товар із таким номером уже існує.");return}const d=a.get("active")==="on";if(r?.active&&!d&&M().length<=1){e&&(e.className="form-status is-error",e.textContent="У каталозі має залишитися хоча б один активний товар.");return}const c=r?.id??`box-${s.toLocaleLowerCase("uk-UA").replace(/[^a-zа-яіїєґ0-9]+/giu,"-")}-${Date.now().toString(36)}`,l={...r,id:c,number:s,name:String(a.get("name")??"").trim()||`Самозбірна коробка №${s}`,dimensions:{length:Number(a.get("length")),width:Number(a.get("width")),height:Number(a.get("height"))},basePrice:Number(a.get("basePrice")),active:d,updatedAt:new Date().toISOString()};if(A){try{const u=r?await k.updateProduct(r.id,l):await k.createProduct({number:l.number,name:l.name,dimensions:l.dimensions,basePrice:l.basePrice,sourceQuantity:l.sourceQuantity,active:l.active}),p=r?i.map(h=>h.id===r.id?u:h):[...i,u];j(p),Q(),document.querySelector("#admin-product-dialog")?.close(),q=r?`Товар №${s} оновлено.`:`Товар №${s} додано до каталогу.`,w()}catch(u){e&&(e.className="form-status is-error",e.textContent=B(u,"Не вдалося зберегти товар на сервері."))}return}const f=r?i.map(u=>u.id===r.id?l:u):[...i,l];j(f),Q(),document.querySelector("#admin-product-dialog")?.close(),q=r?`Товар №${s} оновлено.`:`Товар №${s} додано до каталогу.`,w()}function De(t,e){const a=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),n=URL.createObjectURL(a),s=document.createElement("a");s.href=n,s.download=t,s.click(),window.setTimeout(()=>URL.revokeObjectURL(n),0)}function nn(t,e,a){const n=new Blob([e],{type:a}),s=URL.createObjectURL(n),i=document.createElement("a");i.href=s,i.download=t,i.click(),window.setTimeout(()=>URL.revokeObjectURL(s),0)}function sn(t){const e=String(t);return/[;"\n\r]/.test(e)?`"${e.replaceAll('"','""')}"`:e}function rn(){const t=["number","name","length","width","height","basePrice","active"],e=O().map(a=>[a.number,a.name,a.dimensions.length,a.dimensions.width,a.dimensions.height,a.basePrice,a.active].map(sn).join(";"));return`\uFEFF${[t.join(";"),...e].join(`\r
`)}`}function on(){return{version:1,createdAt:new Date().toISOString(),accounts:J(),orders:W(),products:O(),cart:Y(),measurements:st(),fit:x?{dimensions:x,margin:C}:null}}function cn(t){if(!t||typeof t!="object")return!1;const e=t;if(e.version!==1||!Array.isArray(e.accounts)||!Array.isArray(e.orders)||!Array.isArray(e.products))return!1;const a=e.accounts.every(i=>i&&typeof i.id=="string"&&typeof i.phone=="string"&&(i.role==="admin"||i.role==="client")),n=e.products.every(i=>i&&typeof i.id=="string"&&typeof i.number=="string"&&Number.isFinite(i.basePrice)&&[i.dimensions?.length,i.dimensions?.width,i.dimensions?.height].every(r=>Number.isFinite(r)&&Number(r)>0)),s=e.orders.every(i=>i&&typeof i.id=="string"&&typeof i.phone=="string"&&Array.isArray(i.items)&&Number.isFinite(i.total));return a&&n&&s&&e.accounts.some(i=>i.role==="admin")}async function dn(t){const e=t.files?.[0];if(e){if(A){q="Серверну копію можна завантажити, а відновлення виконується тільки на сервері адміністратором інфраструктури.",t.value="",w();return}try{const a=JSON.parse(await e.text());if(!cn(a))throw new Error("Файл не є коректною резервною копією ToffiPacks.");if(!window.confirm("Відновити локальні дані з цієї копії? Поточні заявки, клієнти й товари буде замінено."))return;v(g.accounts,a.accounts),v(g.orders,a.orders),v(g.products,a.products),v(g.cart,Array.isArray(a.cart)?a.cart:[]),v(g.measurements,Array.isArray(a.measurements)?a.measurements:[]),a.fit?v(g.fit,a.fit):localStorage.removeItem(g.fit),x=a.fit?.dimensions??null,C=a.fit?.margin===5||a.fit?.margin===10?a.fit.margin:0,J().some(n=>n.id===localStorage.getItem(g.session))||localStorage.removeItem(g.session),Q(),Z(),V(),q=`Резервну копію від ${new Date(a.createdAt).toLocaleString("uk-UA")} відновлено.`,w()}catch(a){q=a instanceof Error?a.message:"Не вдалося відновити резервну копію.",w()}finally{t.value=""}}}function ln(t){const e=[];let a=[],n="",s=!1;for(let i=0;i<t.length;i+=1){const r=t[i];r==='"'?s&&t[i+1]==='"'?(n+='"',i+=1):s=!s:r===";"&&!s?(a.push(n.trim()),n=""):(r===`
`||r==="\r")&&!s?(r==="\r"&&t[i+1]===`
`&&(i+=1),a.push(n.trim()),a.some(Boolean)&&e.push(a),a=[],n=""):n+=r}return a.push(n.trim()),a.some(Boolean)&&e.push(a),e}function un(t){const e=ln(t.replace(/^\uFEFF/,"")),a=e.shift()?.map(l=>l.trim())??[],n=["number","name","length","width","height","basePrice","active"];if(!n.every(l=>a.includes(l)))throw new Error(`Потрібні колонки: ${n.join(", ")}`);const s=Object.fromEntries(a.map((l,f)=>[l,f])),i=O(),r=new Map(i.map(l=>[l.number.toLocaleLowerCase("uk-UA"),l])),d=e.map(l=>{const f=E=>l[s[E]]?.trim()??"",u=f("number"),p=E=>Number(f(E).replace(",",".")),h={length:p("length"),width:p("width"),height:p("height")},$=p("basePrice");if(!Ue.test(u)||!Object.values(h).every(E=>Number.isFinite(E)&&E>0)||!Number.isFinite($)||$<=0)throw new Error(`Некоректні дані для коробки ${u||"без номера"}.`);const H=r.get(u.toLocaleLowerCase("uk-UA")),F=f("active").toLocaleLowerCase("uk-UA");return{...H,id:H?.id??`box-${u.toLocaleLowerCase("uk-UA").replace(/[^a-zа-яіїєґ0-9]+/giu,"-")}-${Date.now().toString(36)}`,number:u,name:f("name")||H?.name||`Самозбірна коробка №${u}`,dimensions:h,basePrice:$,active:!["false","0","ні","no"].includes(F),updatedAt:new Date().toISOString()}}),c=new Set(d.map(l=>l.number.toLocaleLowerCase("uk-UA")));return[...i.filter(l=>!c.has(l.number.toLocaleLowerCase("uk-UA"))),...d]}async function pn(t){const e=t.files?.[0];if(e)try{const a=un(await e.text());if(!window.confirm(`Імпортувати ${a.length} товарів? Позиції з однаковими номерами буде оновлено.`))return;if(A){const n=await k.adminProducts();for(const s of a){const i=n.find(r=>r.id===s.id||r.number.toLocaleLowerCase("uk-UA")===s.number.toLocaleLowerCase("uk-UA"));i?await k.updateProduct(i.id,s):await k.createProduct({number:s.number,name:s.name,dimensions:s.dimensions,basePrice:s.basePrice,sourceQuantity:s.sourceQuantity,active:s.active})}j(await k.adminProducts()),Q(),q="CSV імпортовано на сервер. Каталог оновлено.",w();return}j(a),Q(),q="CSV імпортовано. Каталог оновлено.",w()}catch(a){q=a instanceof Error?a.message:"Не вдалося прочитати CSV.",w()}finally{t.value=""}}function te(){const t=document.querySelector("#admin-page"),e=document.querySelector("#account-page"),a=document.querySelector("#main"),n=document.querySelector(".site-header"),s=document.querySelector(".site-footer"),i=document.querySelector("#support-widget"),r=document.querySelector(".demo-strip"),d=["#admin","#admin-orders","#admin-clients","#admin-products"].includes(window.location.hash),c=window.location.hash==="#account";t&&(t.hidden=!d),e&&(e.hidden=!c),a&&(a.hidden=d||c),n&&(n.hidden=d||c),s&&(s.hidden=d||c),i&&(i.hidden=d),r&&(r.hidden=d||c),document.body.classList.toggle("is-admin",d),document.body.classList.toggle("is-account",c),d?(Bt(!1),w(),A&&bt()&&Qt().then(()=>w()).catch(l=>{q=B(l,"Не вдалося оновити дані адмінки."),w()}),window.scrollTo({top:0})):c&&(V(),A&&bt()&&Qt().then(()=>{Z(),V()}).catch(()=>{}),window.scrollTo({top:0}))}function mn(){const t=document.querySelectorAll(".reveal");if(!("IntersectionObserver"in window)){t.forEach(a=>a.classList.add("is-visible"));return}const e=new IntersectionObserver(a=>{a.forEach(n=>{n.isIntersecting&&(n.target.classList.add("is-visible"),e.unobserve(n.target))})},{threshold:.12});t.forEach(a=>e.observe(a))}document.querySelector("#menu-button")?.addEventListener("click",t=>{const e=t.currentTarget,a=document.querySelector("#site-nav"),n=e.getAttribute("aria-expanded")!=="true";e.setAttribute("aria-expanded",String(n)),a?.classList.toggle("is-open",n)});document.querySelector("#support-trigger")?.addEventListener("click",()=>{document.querySelector("#support-panel")?.hidden?wa():Bt()});document.querySelector("[data-support-close]")?.addEventListener("click",()=>{Bt()});document.querySelectorAll(".site-nav a").forEach(t=>{t.addEventListener("click",()=>{document.querySelector("#site-nav")?.classList.remove("is-open"),document.querySelector("#menu-button")?.setAttribute("aria-expanded","false")})});document.querySelector('.site-header .brand[href="#top"]')?.addEventListener("click",t=>{t.preventDefault(),window.location.hash!=="#top"&&(window.history.pushState(null,"","#top"),te()),window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});document.querySelector("#fit-form")?.addEventListener("submit",t=>{t.preventDefault();const e=t.currentTarget;e.classList.add("was-validated");const a=document.querySelector("#fit-message");if(!e.reportValidity()){a&&(a.textContent="Вкажіть три додатні розміри.",a.className="form-message is-error");return}const n=new FormData(e);x={length:Number(n.get("length")),width:Number(n.get("width")),height:Number(n.get("height"))};const s=Number(n.get("fitMargin"));C=s===5||s===10?s:0,Qe(x,C);const i=document.querySelector("#fold-box"),r=i?.classList.contains("is-fold-complete")??!1,d=i?.classList.contains("is-folding-pending")??!1;!r&&!d&&he(!0),G=!1,a&&(a.textContent=`Розміри застосовано · ${lt(C)}.`,a.className="form-message is-success"),kt();const c=()=>{document.querySelector("#catalog")?.scrollIntoView({behavior:"smooth"})};if(r)window.setTimeout(c,180);else if(i){const l=window.setTimeout(c,3200);i.addEventListener("foldcomplete",()=>{window.clearTimeout(l),window.setTimeout(c,140)},{once:!0})}});document.querySelector("#fit-form")?.addEventListener("input",()=>{he(!0)});document.querySelector("#catalog-search")?.addEventListener("input",t=>{Ht=t.currentTarget.value,G=!1,kt()});const at=document.querySelector("#catalog-sort"),ht=at?.querySelector(".catalog-sort__trigger"),$t=at?.querySelector(".catalog-sort__menu"),X=Array.from(at?.querySelectorAll("[data-sort-value]")??[]);function ee(t=!1){!ht||!$t||(ht.setAttribute("aria-expanded","false"),$t.hidden=!0,at?.classList.remove("is-open"),t&&ht.focus())}function oa(){!ht||!$t||(ht.setAttribute("aria-expanded","true"),$t.hidden=!1,at?.classList.add("is-open"))}function fn(t){const e=X.find(n=>n.dataset.sortValue===t),a=document.querySelector("#catalog-sort-value");!e||!at||!a||(oe=t,at.dataset.value=t,a.textContent=e.querySelector("span")?.textContent??e.textContent,X.forEach(n=>{n.setAttribute("aria-selected",String(n===e))}),ee(!0),kt())}ht?.addEventListener("click",()=>{$t?.hidden?oa():ee()});X.forEach(t=>{t.addEventListener("click",()=>{fn(t.dataset.sortValue)})});at?.addEventListener("keydown",t=>{const e=X.indexOf(document.activeElement),a=X.findIndex(s=>s.getAttribute("aria-selected")==="true");if(t.key==="Escape"){t.preventDefault(),ee(!0);return}if(t.key!=="ArrowDown"&&t.key!=="ArrowUp"&&t.key!=="Home"&&t.key!=="End")return;t.preventDefault(),$t?.hidden&&oa();let n=e>=0?e:a;t.key==="Home"&&(n=0),t.key==="End"&&(n=X.length-1),t.key==="ArrowDown"&&(n=(n+1)%X.length),t.key==="ArrowUp"&&(n=(n-1+X.length)%X.length),X[n]?.focus()});document.addEventListener("click",t=>{at?.contains(t.target)||ee()});document.querySelector("#reset-catalog")?.addEventListener("click",()=>{x=null,C=0,Ht="",G=!1;const t=document.querySelector("#catalog-search");t&&(t.value="");const e=document.querySelector("#fit-message");e&&(e.textContent=""),localStorage.removeItem(g.fit),kt()});document.querySelector("#catalog-more-button")?.addEventListener("click",()=>{G=!G,U(!1),G||document.querySelector("#catalog")?.scrollIntoView({behavior:"smooth",block:"start"})});window.addEventListener("resize",()=>U(!1));document.querySelector("#quantity-input")?.addEventListener("input",t=>{gt(Number(t.currentTarget.value))});document.querySelector("#hero-quantity-input")?.addEventListener("input",t=>{gt(Number(t.currentTarget.value))});document.querySelector("#request-form")?.addEventListener("submit",t=>{t.preventDefault(),Fa(t.currentTarget)});document.addEventListener("click",t=>{const e=t.target,a=e.closest("[data-support-topic]");if(a?.dataset.supportTopic){_a(a.dataset.supportTopic);return}if(e.closest("[data-support-back]")){Sa();return}if(e.closest("[data-support-action]")){Bt(!1);return}const n=e.closest("[data-product-picker-value]");if(n?.dataset.productPickerValue){const m=n.closest("[data-product-picker]");m&&ft(m,!0),Ge(n.dataset.productPickerValue);return}const s=e.closest("[data-product-picker-trigger]");if(s){const m=s.closest("[data-product-picker]");m&&Pa(m);return}e.closest("[data-product-picker]")||Ye(),e.closest("[data-order-status-control]")||Vt(),e.closest("[data-admin-calendar]")||ia();const i=e.closest("[data-order-status-trigger]");if(i){const m=i.closest("[data-order-status-control]"),b=m?.querySelector(".order-status-control__menu");if(!m||!b)return;const S=b.hidden;Vt(m),b.hidden=!S,m.classList.toggle("is-open",S),i.setAttribute("aria-expanded",String(S));return}const r=e.closest("[data-order-status-option]");if(r?.dataset.orderId&&r.dataset.orderStatusOption){ra(r.dataset.orderId,r.dataset.orderStatusOption);return}const d=e.closest("[data-calendar-trigger]");if(d){const m=d.closest("[data-admin-calendar]"),b=m?.querySelector(".admin-calendar__popover");if(!m||!b)return;const S=b.hidden;Vt(),b.hidden=!S,m.classList.toggle("is-open",S),d.setAttribute("aria-expanded",String(S));return}const c=e.closest("[data-calendar-month]");if(c?.dataset.calendarMonth){const m=Tt(Lt||Pt(new Date));m.setMonth(m.getMonth()+Number(c.dataset.calendarMonth),1),Lt=Pt(m),Rt(!0,`[data-calendar-month="${c.dataset.calendarMonth}"]`);return}const l=e.closest("[data-calendar-date]");if(l?.dataset.calendarDate){const m=l.dataset.calendarDate;Lt=m,!L||T?(L=m,T="",Rt(!0,`[data-calendar-date="${m}"]`)):(T=m,T<L&&([L,T]=[T,L]),Rt(!1)),Mt();return}if(e.closest("[data-calendar-clear]")){L="",T="",Rt(!1),Mt();return}const f=e.closest("[data-saved-measurement]");if(f?.dataset.savedMeasurement){const m=st().find(b=>b.id===f.dataset.savedMeasurement);m&&ba(m);return}if(e.closest("[data-clear-measurements]")){localStorage.removeItem(g.measurements),ze(),V();return}if(e.closest("[data-use-tight-fit]")&&x){C=0,Qe(x,C);const m=document.querySelector('#fit-form input[name="fitMargin"][value="0"]');m&&(m.checked=!0),kt();return}const u=e.closest("[data-open-product]");if(u?.dataset.openProduct){Pe(u.dataset.openProduct);return}const p=e.closest("[data-quantity]");if(p?.dataset.quantity){gt(Number(p.dataset.quantity));return}const h=e.closest("[data-quantity-step]");if(h?.dataset.quantityStep){gt(_+Number(h.dataset.quantityStep));return}const $=e.closest("[data-product-to-cart]");if($){Me(vt??et,_,$),At();return}const H=e.closest("[data-add-selected-to-cart]");if(H){Me(et,_,H);return}const F=e.closest("[data-cart-step]");if(F?.dataset.cartProduct&&F.dataset.cartStep){const m=Y().find(b=>b.productId===F.dataset.cartProduct);m&&ta(m.productId,m.quantity+Number(F.dataset.cartStep));return}const E=e.closest("[data-edit-cart]");if(E?.dataset.editCart){const m=Y().find(b=>b.productId===E.dataset.editCart);m&&(gt(m.quantity),Pe(m.productId));return}if(e.closest("[data-clear-cart]")){window.confirm("Очистити всі позиції кошика?")&&(v(g.cart,[]),tt());return}const I=e.closest("[data-repeat-order]");if(I?.dataset.repeatOrder){Ea(I.dataset.repeatOrder);return}const it=e.closest("[data-remove-cart]");if(it?.dataset.removeCart){Ma(it.dataset.removeCart);return}if(e.closest("[data-product-to-calculator]")){At(()=>{window.location.hash="calculator",document.querySelector("#calculator")?.scrollIntoView({behavior:"smooth",block:"start"})});return}if(e.closest("[data-close-dialog]")){At();return}if(e.closest("[data-edit-profile]")){Na();return}if(e.closest("[data-close-profile]")){document.querySelector("#profile-dialog")?.close();return}const rt=e.closest("[data-auth-tab]");if(rt?.dataset.authTab){const m=rt.closest(".auth-forms");m?.querySelectorAll("[data-auth-tab]").forEach(b=>{const S=b.dataset.authTab===rt.dataset.authTab;b.classList.toggle("is-active",S),b.setAttribute("aria-selected",String(S))}),m?.querySelectorAll("[data-auth-panel]").forEach(b=>{b.hidden=b.dataset.authPanel!==rt.dataset.authTab});return}if(e.closest("#logout-button")){A&&k.logout().catch(()=>ct()),localStorage.removeItem(g.session),Z(),R(),U(!1),V();return}const jt=e.closest("[data-account-price-product]");if(jt?.dataset.accountPriceProduct){const m=M().find(b=>b.id===jt.dataset.accountPriceProduct);m&&(et=m.id,R(),U(!1),window.location.hash="calculator");return}const ut=e.closest("[data-client-prices-toggle]");if(ut?.dataset.clientPricesToggle){const m=ut.dataset.clientPricesToggle,b=document.getElementById(`client-prices-${m}`),S=!ut.classList.contains("is-open");ut.classList.toggle("is-open",S),ut.setAttribute("aria-expanded",String(S)),S?(ot.add(m),b&&(b.hidden=!1,window.requestAnimationFrame(()=>b.classList.add("is-open")))):(ot.delete(m),b?.classList.remove("is-open"),window.setTimeout(()=>{b&&!b.classList.contains("is-open")&&(b.hidden=!0)},220));return}if(e.closest("[data-create-product]")){Ie();return}const ne=e.closest("[data-edit-product]");if(ne?.dataset.editProduct){Ie(ne.dataset.editProduct);return}if(e.closest("[data-close-admin-product]")){document.querySelector("#admin-product-dialog")?.close();return}const ve=e.closest("[data-toggle-product]");if(ve?.dataset.toggleProduct){const m=O(),b=m.find(S=>S.id===ve.dataset.toggleProduct);if(b){if(A){k.updateProduct(b.id,{active:!b.active}).then(S=>{j(m.map(_e=>_e.id===b.id?S:_e)),Q(),q=S.active?`Товар №${S.number} повернуто на сайт.`:`Товар №${S.number} приховано.`,w()}).catch(S=>{q=B(S,"Не вдалося змінити видимість товару."),w()});return}b.active&&M().length<=1?q="У каталозі має залишитися хоча б один активний товар.":(b.active=!b.active,b.updatedAt=new Date().toISOString(),j(m),Q(),q=b.active?`Товар №${b.number} повернуто на сайт.`:`Товар №${b.number} приховано.`),w()}return}const ye=e.closest("[data-delete-product]");if(ye?.dataset.deleteProduct){const m=O(),b=m.find(S=>S.id===ye.dataset.deleteProduct);if(!b)return;if(b.active&&M().length<=1){q="Не можна видалити останній активний товар.",w();return}if(window.confirm(`Видалити коробку №${b.number}? Цю дію не можна скасувати.`)){if(A){k.deleteProduct(b.id).then(()=>{j(m.filter(S=>S.id!==b.id)),v(g.cart,Y().filter(S=>S.productId!==b.id)),Q(),q=`Товар №${b.number} видалено.`,w()}).catch(S=>{q=B(S,"Не вдалося видалити товар."),w()});return}j(m.filter(S=>S.id!==b.id)),v(g.cart,Y().filter(S=>S.productId!==b.id)),Q(),q=`Товар №${b.number} видалено.`,w()}return}const $e=e.closest("[data-delete-order]");if($e?.dataset.deleteOrder){const m=W().find(b=>b.id===$e.dataset.deleteOrder);if(!m)return;if(window.confirm(`Видалити заявку ${m.id} від ${m.customerName}? Цю дію не можна скасувати.`)){if(A){k.deleteOrder(m.id).then(()=>{v(g.orders,W().filter(b=>b.id!==m.id)),q=`Заявку ${m.id} видалено.`,w()}).catch(b=>{q=B(b,"Не вдалося видалити заявку."),w()});return}v(g.orders,W().filter(b=>b.id!==m.id)),q=`Заявку ${m.id} видалено.`,w()}return}const we=e.closest("[data-product-filter]");if(we?.dataset.productFilter){mt=we.dataset.productFilter,w();return}const se=e.closest("[data-admin-order-filter]");if(se?.dataset.adminOrderFilter){zt=se.dataset.adminOrderFilter,document.querySelectorAll("[data-admin-order-filter]").forEach(m=>{m.classList.toggle("is-active",m===se)}),Mt();return}if(e.closest("[data-export-backup]")){if(A){k.backup().then(m=>{De(`toffipacks-server-backup-${new Date().toISOString().slice(0,10)}.json`,m)}).catch(m=>{q=B(m,"Не вдалося завантажити серверну копію."),w()});return}De(`toffipacks-backup-${new Date().toISOString().slice(0,10)}.json`,on());return}if(e.closest("[data-export-products]")){nn(`toffipacks-products-${new Date().toISOString().slice(0,10)}.csv`,rn(),"text/csv;charset=utf-8");return}if(e.closest("[data-reset-products]")){if(window.confirm("Відновити початковий каталог? Усі ручні зміни товарів буде втрачено.")){if(A){k.resetProducts().then(m=>{j(m),Q(),q="Початковий каталог відновлено.",w()}).catch(m=>{q=B(m,"Не вдалося відновити каталог."),w()});return}j(Yt.map(m=>({...m,active:!0,updatedAt:new Date().toISOString()}))),Q(),q="Початковий каталог відновлено.",w()}return}if(e.closest("#admin-logout")){A&&k.logout().catch(()=>ct()),localStorage.removeItem(g.session),Z(),R(),U(!1),window.location.hash="admin",w();return}});document.addEventListener("keydown",t=>{const e=t.target,a=document.querySelector("#support-panel");if(t.key==="Escape"&&a&&!a.hidden){t.preventDefault(),Bt();return}const n=e.closest("[data-support-topic]");if(n&&["ArrowDown","ArrowUp","Home","End"].includes(t.key)){t.preventDefault();const u=Array.from(document.querySelectorAll("[data-support-topic]")),p=u.indexOf(n);let h=p;t.key==="ArrowDown"&&(h=(p+1)%u.length),t.key==="ArrowUp"&&(h=(p-1+u.length)%u.length),t.key==="Home"&&(h=0),t.key==="End"&&(h=u.length-1),u[h]?.focus();return}const s=e.closest("[data-product-picker-trigger]");if(s){const u=s.closest("[data-product-picker]");if(u&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault(),Xe(u,!0);return}if(u&&t.key==="Escape"&&u.classList.contains("is-open")){t.preventDefault(),ft(u,!0);return}}const i=e.closest("[data-product-picker-value]");if(i){const u=i.closest("[data-product-picker]"),p=Array.from(u?.querySelectorAll("[data-product-picker-value]")??[]),h=p.indexOf(i);if(t.key==="Escape"){t.preventDefault(),u&&ft(u,!0);return}if(t.key==="Tab"){u&&ft(u);return}if(!["ArrowDown","ArrowUp","Home","End"].includes(t.key)||!p.length)return;t.preventDefault();let $=h;t.key==="ArrowDown"&&($=(h+1)%p.length),t.key==="ArrowUp"&&($=(h-1+p.length)%p.length),t.key==="Home"&&($=0),t.key==="End"&&($=p.length-1),p[$]?.focus(),p[$]?.scrollIntoView({block:"nearest"});return}const r=e.closest("[data-order-status-trigger]");if(r&&(t.key==="ArrowDown"||t.key==="ArrowUp")){t.preventDefault();const u=r.closest("[data-order-status-control]");u?.querySelector(".order-status-control__menu")?.hidden&&r.click();const h=Array.from(u?.querySelectorAll("[data-order-status-option]")??[]),$=Math.max(0,h.findIndex(H=>H.getAttribute("aria-selected")==="true"));h[t.key==="ArrowUp"?Math.max(0,$-1):$]?.focus();return}const d=e.closest("[data-order-status-option]");if(d){const u=d.closest("[data-order-status-control]"),p=Array.from(u?.querySelectorAll("[data-order-status-option]")??[]),h=p.indexOf(d);if(t.key==="Escape"){t.preventDefault(),Vt(),u?.querySelector("[data-order-status-trigger]")?.focus();return}if(!["ArrowDown","ArrowUp","Home","End"].includes(t.key))return;t.preventDefault();let $=h;t.key==="ArrowDown"&&($=(h+1)%p.length),t.key==="ArrowUp"&&($=(h-1+p.length)%p.length),t.key==="Home"&&($=0),t.key==="End"&&($=p.length-1),p[$]?.focus();return}const c=e.closest("[data-admin-calendar]");if(c&&t.key==="Escape"){t.preventDefault(),ia(),c.querySelector("[data-calendar-trigger]")?.focus();return}const l=e.closest("[data-calendar-trigger]");if(l&&t.key==="ArrowDown"){t.preventDefault(),c?.querySelector(".admin-calendar__popover")?.hidden&&l.click(),(c?.querySelector("[data-calendar-date].is-selected")??c?.querySelector("[data-calendar-date].is-today")??c?.querySelector("[data-calendar-date]:not(.is-outside)"))?.focus();return}const f=e.closest("[data-calendar-date]");if(f&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t.key)){t.preventDefault();const u=Array.from(c?.querySelectorAll("[data-calendar-date]")??[]),p=u.indexOf(f),h=t.key==="ArrowLeft"?-1:t.key==="ArrowRight"?1:t.key==="ArrowUp"?-7:7;u[p+h]?.focus()}});document.addEventListener("input",t=>{const e=t.target;if(e instanceof HTMLInputElement&&e.id==="modal-quantity-input"){gt(Number(e.value));return}if(e instanceof HTMLInputElement&&e.id==="admin-product-search"){fe=e.value,tn();return}if(e instanceof HTMLInputElement&&e.id==="admin-order-search"){ge=e.value,Mt();return}if(e instanceof HTMLInputElement&&e.id==="admin-client-search"){Ga(e.value);return}if(e instanceof HTMLInputElement&&e.name==="basePrice"&&e.closest("#admin-product-form")){const a=Number(e.value)||0,n={...St(),basePrice:a},s=e.closest("form")?.querySelector(".admin-editor-price-preview"),i=s?.querySelector("strong"),r=s?.querySelector("small");i&&(i.textContent=y(N(n,1))),r&&(r.textContent=`опт: ${y(N(n,K))}`)}});document.addEventListener("submit",t=>{const e=t.target;e instanceof HTMLFormElement&&(e.id==="login-form"?(t.preventDefault(),Ce(e)):e.id==="register-form"?(t.preventDefault(),Ha(e)):e.id==="admin-login-form"?(t.preventDefault(),Ce(e,!0)):e.id==="admin-product-form"?(t.preventDefault(),an(e)):e.id==="profile-form"&&(t.preventDefault(),Oa(e)))});document.addEventListener("change",t=>{const e=t.target;if(e instanceof HTMLInputElement&&e.matches("[data-import-products]")){pn(e);return}if(e instanceof HTMLInputElement&&e.matches("[data-import-backup]")){dn(e);return}if(e instanceof HTMLTextAreaElement&&e.dataset.orderNote){const a=W(),n=a.find(s=>s.id===e.dataset.orderNote);n&&(n.managerNote=e.value.trim(),v(g.orders,a),A&&k.updateOrder(n.id,{managerNote:n.managerNote}).then(s=>{v(g.orders,a.map(i=>i.id===s.id?s:i))}).catch(s=>{q=B(s,"Не вдалося зберегти нотатку менеджера."),w()}));return}if(e instanceof HTMLInputElement||e instanceof HTMLSelectElement){if(e instanceof HTMLInputElement&&e.dataset.cartQuantity){ta(e.dataset.cartQuantity,Number(e.value));return}if(e instanceof HTMLInputElement&&e.dataset.partnerToggle){const a=J(),n=a.find(s=>s.id===e.dataset.partnerToggle);if(n){if(n.partner=e.checked,n.partner&&!Object.keys(n.productPrices??{}).length&&(n.productPrices=Object.fromEntries(O().map(s=>[s.id,Math.round((s.basePrice+It)*100)/100]))),n.partner&&ot.add(n.id),v(g.accounts,a),A){k.updateClient(n.id,{partner:n.partner,productPrices:n.productPrices}).then(s=>{v(g.accounts,a.map(i=>i.id===s.id?s:i)),w()}).catch(s=>{q=B(s,"Не вдалося змінити статус клієнта."),w()});return}w()}return}if(e instanceof HTMLInputElement&&e.dataset.clientProductPrice&&e.dataset.clientId){const a=J(),n=a.find(s=>s.id===e.dataset.clientId);if(n){const s=e.value.trim(),i=Number(s);if(s&&(!Number.isFinite(i)||i<.01||i>1e4)){e.setCustomValidity("Вкажіть кінцеву ціну від 0,01 до 10 000 грн."),e.reportValidity();return}e.setCustomValidity(""),n.productPrices={...n.productPrices??{}},s?n.productPrices[e.dataset.clientProductPrice]=Math.round(i*100)/100:delete n.productPrices[e.dataset.clientProductPrice],ot.add(n.id),v(g.accounts,a);const r=O().filter(l=>Number(n.productPrices?.[l.id])>0).length,d=document.querySelector(`[data-client-prices-toggle="${CSS.escape(n.id)}"] strong`);d&&(d.textContent=`${r} із ${O().length}`);const c=e.closest(".client-product-price");if(c?.classList.remove("is-saved"),c&&(c.offsetWidth,c.classList.add("is-saved"),window.setTimeout(()=>c.classList.remove("is-saved"),900)),A){k.updateClient(n.id,{productPrices:n.productPrices}).then(l=>{v(g.accounts,a.map(f=>f.id===l.id?l:f))}).catch(l=>{q=B(l,"Не вдалося зберегти персональну ціну."),w()});return}}}}});document.querySelector("#product-dialog")?.addEventListener("click",t=>{t.target===t.currentTarget&&At()});document.querySelector("#product-dialog")?.addEventListener("cancel",t=>{t.preventDefault(),At()});document.querySelector("#admin-product-dialog")?.addEventListener("click",t=>{t.target===t.currentTarget&&t.currentTarget.close()});document.querySelector("#profile-dialog")?.addEventListener("click",t=>{t.target===t.currentTarget&&t.currentTarget.close()});window.addEventListener("hashchange",te);async function gn(){if(A){document.body.dataset.backend="loading";try{j(await k.products()),bt()&&await Qt(),document.body.dataset.backend="online",Q(),Z(),te()}catch(t){document.body.dataset.backend="offline",console.error("ToffiPacks backend is unavailable:",t),window.location.hash.startsWith("#admin")&&(q="Сервер тимчасово недоступний. Дані не змінено.",w())}}}function pe(){Z(),U(!1),R(),V()}async function ca(){if(!(!A||!bt()||z()?.role!=="client"))try{Ft(await k.me()),pe()}catch(t){t instanceof Ct&&t.status===401&&(ct(),localStorage.removeItem(g.session),pe())}}window.addEventListener("storage",t=>{t.key===g.accounts&&z()?.role==="client"&&pe()});window.addEventListener("focus",()=>{ca()});window.setInterval(()=>{document.visibilityState==="visible"&&ca()},2e4);U(!0);window.setTimeout(()=>U(!1),460);R();Z();te();mn();he(!1);gn();"serviceWorker"in navigator&&window.location.protocol==="https:"&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
