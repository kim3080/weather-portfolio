import{C as d,r as A,g as Q,p as H,T as N}from"./wardrobe-CPdOdTQD.js";const P="owm-demo-recent",T="owm-demo-favorites";function x(e){try{const t=JSON.parse(localStorage.getItem(e)||"[]");return Array.isArray(t)?t.filter(a=>d[a]):[]}catch{return[]}}function j(e,t){try{localStorage.setItem(e,JSON.stringify(t.slice(0,6)))}catch{}}let y=x(P),m=x(T);const $={Clear_hot:"linear-gradient(160deg,#f97316 0%,#ef4444 40%,#7c2d12 100%)",Clear_warm:"linear-gradient(160deg,#0ea5e9 0%,#0284c7 40%,#1e3a5f 100%)",Clear_cool:"linear-gradient(160deg,#38bdf8 0%,#0369a1 40%,#1e293b 100%)",Clear_cold:"linear-gradient(160deg,#2563eb 0%,#1d4ed8 42%,#1e3a5f 100%)",Clouds:"linear-gradient(160deg,#64748b 0%,#475569 40%,#1e293b 100%)",Rain:"linear-gradient(160deg,#475569 0%,#334155 40%,#0f172a 100%)",Snow:"linear-gradient(160deg,#475569 0%,#2563eb 45%,#1e3a5f 100%)",default:"linear-gradient(160deg,#1e293b 0%,#0f172a 100%)"},k={Clear_hot:"linear-gradient(160deg,#ffedd5 0%,#fecaca 40%,#e0e7ff 100%)",Clear_warm:"linear-gradient(160deg,#dbeafe 0%,#e0e7ff 45%,#fce7f3 100%)",Clear_cool:"linear-gradient(160deg,#e0f2fe 0%,#dbeafe 50%,#e2e8f0 100%)",Clear_cold:"linear-gradient(160deg,#eff6ff 0%,#dbeafe 50%,#e2e8f0 100%)",Clouds:"linear-gradient(160deg,#e2e8f0 0%,#cbd5e1 50%,#e2e8f0 100%)",Rain:"linear-gradient(160deg,#cbd5e1 0%,#94a3b8 45%,#e2e8f0 100%)",Snow:"linear-gradient(160deg,#f8fafc 0%,#e0f2fe 50%,#dbeafe 100%)",default:"linear-gradient(160deg,#e2e8f0 0%,#f1f5f9 100%)"},b=[{id:"search",title:"도시 검색",body:"PC 웹 헤더 검색창과 퀵 시티로 원하는 도시를 고릅니다.",mobileBody:"폰 상단 검색창과 퀵 시티 칩을 엄지로 탭해 원하는 도시를 고릅니다.",points:["한글·영문 검색","데스크톱 헤더 고정 검색바"],mobilePoints:["한글·영문 검색","한 손 조작 퀵 시티 칩"],city:"Seoul"},{id:"weather",title:"날씨",body:"좌측 컬럼에 기온·체감·습도·풍속을 크게 배치한 PC 레이아웃입니다.",mobileBody:"단일 세로 흐름 상단에 기온·체감·습도·풍속과 몰입형 배경을 배치했습니다.",points:["2열 그리드","날씨별 배경 톤 변화"],mobilePoints:["세로 단일 카드 스트림","날씨별 몰입형 그라데이션"],city:"Seoul"},{id:"air",title:"대기질",body:"PM10·PM2.5 등급을 날씨 카드 아래에 이어서 보여 줍니다.",mobileBody:"날씨 카드 바로 아래에서 PM10·PM2.5 수치와 4단계 등급을 확인합니다.",points:["나쁨 등급 시 코디에 마스크 연결","수치 + 등급 동시 표시"],mobilePoints:["나쁨 등급 시 코디에 마스크 연결","수치 + 등급 동시 표시"],city:"Daegu"},{id:"outfit",title:"오늘의 코디",body:"우측 넓은 영역에서 의상·필수 아이템·팁을 한눈에 봅니다.",mobileBody:"2×2 카드 그리드로 추천 의상 4종과 상황별 필수 아이템을 깔끔하게 보여 줍니다.",points:["6단계 기온 밴드","상황 시그널(비·눈·미세먼지·강풍·습도)"],mobilePoints:["6단계 기온 밴드","2×2 모바일 코디 카드"],city:"Gangneung"},{id:"forecast",title:"5일 예보",body:"PC에서는 예보를 가로 5칸으로 펼쳐 외출 계획을 돕습니다.",mobileBody:"모바일에서는 5일 예보를 세로 리스트로 정리해 좁은 화면에서도 가독성을 지킵니다.",points:["오늘~목 요약","최저/최고 기온"],mobilePoints:["세로 리스트 5일 예보","최저/최고 기온 한눈에 비교"],city:"Busan"},{id:"error",title:"오류 · 복구 UX",body:"없는 도시 입력 시 안내 카드와 서울로 복구 경로를 제공합니다.",mobileBody:"미지원 도시 입력 시 원인 안내 카드와 [서울로 돌아가기] 복구 버튼을 제공합니다.",points:["미지원 도시 안내","서울로 즉시 복구"],mobilePoints:["미지원 도시 안내","서울로 즉시 복구"],city:null,forceError:!0}],q=new URLSearchParams(location.search);let s=q.get("mode")==="mobile"?"mobile":"pc",u="Seoul",E=0,g=null;const n={app:document.getElementById("app"),steps:document.getElementById("steps"),hint:document.getElementById("hint"),nTitle:document.getElementById("nTitle"),nBody:document.getElementById("nBody"),nPoints:document.getElementById("nPoints"),autoPlay:document.getElementById("autoPlay"),modeMobile:document.getElementById("modeMobile"),modePc:document.getElementById("modePc"),mobileStage:document.getElementById("mobileStage"),pcStage:document.getElementById("pcStage"),mobileShell:document.getElementById("mobileShell"),pcShell:document.getElementById("pcShell"),mobileScroll:document.getElementById("mobileScroll"),pcScroll:document.getElementById("pcScroll"),mobileContent:document.getElementById("mobileContent"),pcContent:document.getElementById("pcContent"),mobileQuick:document.getElementById("mobileQuick"),pcQuick:document.getElementById("pcQuick"),mobileMemory:document.getElementById("mobileMemory"),pcMemory:document.getElementById("pcMemory"),mobileSearchInput:document.getElementById("mobileSearchInput"),pcSearchInput:document.getElementById("pcSearchInput"),mobileSearchBtn:document.getElementById("mobileSearchBtn"),pcSearchBtn:document.getElementById("pcSearchBtn")};function v(){return s==="mobile"?{shell:n.mobileShell,scroll:n.mobileScroll,content:n.mobileContent,quick:n.mobileQuick,searchInput:n.mobileSearchInput}:{shell:n.pcShell,scroll:n.pcScroll,content:n.pcContent,quick:n.pcQuick,searchInput:n.pcSearchInput}}function R(e){return e?e.condition==="Clear"?e.temperature>=28?"Clear_hot":e.temperature>=18?"Clear_warm":e.temperature>=8?"Clear_cool":"Clear_cold":$[e.condition]?e.condition:"default":"default"}function U(e){const t=e.charCodeAt(e.length-1);return t<44032||t>55203?`${e}를`:(t-44032)%28===0?`${e}를`:`${e}을`}function C(){const e=s==="mobile";n.app.classList.toggle("mode-mobile",e),n.app.classList.toggle("mode-pc",!e),n.mobileStage.hidden=!e,n.pcStage.hidden=e,n.modeMobile.classList.toggle("active",e),n.modePc.classList.toggle("active",!e);const t=new URL(location.href);t.searchParams.set("mode",s),history.replaceState(null,"",t),n.hint.textContent=e?"모바일 앱 규격(폰 UI)에서 시연합니다.":"PC 웹 레이아웃(브라우저 UI)에서 시연합니다."}function w(e){const t={search:null,weather:".weather-card",air:".aq",outfit:".outfit-card",forecast:".forecast-card",error:".error"},{scroll:a,content:i}=v(),l=t[e];requestAnimationFrame(()=>{var c;if(!l){a.scrollTo({top:0,behavior:"smooth"});return}(c=i.querySelector(l))==null||c.scrollIntoView({behavior:"smooth",block:"start"})})}function h(e,{cityId:t}={}){var i;E=e;const a=b[e],o=s==="mobile";if([...n.steps.querySelectorAll("button")].forEach((l,c)=>{l.classList.toggle("active",c===e)}),n.nTitle.textContent=a.title,n.nBody.textContent=o&&a.mobileBody?a.mobileBody:a.body,n.nPoints.innerHTML=(o&&a.mobilePoints?a.mobilePoints:a.points).map(l=>`<li>${l}</li>`).join(""),a.forceError)n.hint.textContent="존재하지 않는 도시 입력 → 오류 카드와 복구 경로";else{const l=((i=d[t||a.city])==null?void 0:i.display)||"",c=o?"모바일 앱":"PC 웹";n.hint.textContent=`${c} · ${l} 기준으로 ${U(a.title)} 보여 줍니다.`}}function G(e){const t=Object.entries(d).map(([a,i])=>`<button type="button" data-city="${a}" class="${e&&a===e?"active":""}">${i.emoji} ${i.display}</button>`).join("");n.mobileQuick.innerHTML=t,n.pcQuick.innerHTML=t,B(e)}function M(e){const t=m.map(l=>`<button type="button" data-city="${l}" class="${l===e?"active":""}">★ ${d[l].display}</button>`).join(""),a=y.map(l=>`<button type="button" data-city="${l}" class="${l===e?"active":""}">${d[l].display}</button>`).join(""),i=e?`<button type="button" data-favorite="${e}">${m.includes(e)?"즐겨찾기 해제":"즐겨찾기 추가"}</button>`:"";return`
    <div class="memory-row"><span>즐겨찾기</span>${t||"<em>아직 없음</em>"}${i}</div>
    <div class="memory-row"><span>최근 검색</span>${a||"<em>아직 없음</em>"}</div>
  `}function B(e){n.mobileMemory.innerHTML=M(e),n.pcMemory.innerHTML=M(e)}function O(e){y=[e,...y.filter(t=>t!==e)].slice(0,6),j(P,y)}function D(e){m=m.includes(e)?m.filter(t=>t!==e):[e,...m].slice(0,6),j(T,m),B(u)}function L(e){return`
    <div class="band-row">
      <strong>${e.title}</strong>
      <span class="band-pill" style="background:${e.band.color}22;color:${e.band.color};border:1px solid ${e.band.color}55">기온 ${e.band.range}</span>
    </div>
    <div class="scale">
      ${N.map((t,a)=>`<i style="background:${t.color}" class="${a===e.idx?"on":""}"></i>`).join("")}
    </div>
    <div class="section-label">추천 의상</div>
    <div class="grid4">
      ${e.clothes.map(t=>`<div class="item"><span class="emoji">${t.emoji}</span><span class="name">${t.name}</span></div>`).join("")}
    </div>
    ${e.extras.length?`<div class="section-label">필수 아이템</div>
           <div class="grid4">${e.extras.map(t=>`<div class="item ${t.urgent?"urgent":"extra"}"><span class="emoji">${t.emoji}</span><span class="name">${t.name}</span></div>`).join("")}</div>`:""}
    <div class="tip">💡 ${e.tip}</div>
  `}function F(e){const t=d[e],a=Q(t),i=H(t.pm10,t.pm25),l=R(t),{content:c}=v();if(s==="mobile"){n.mobileShell.style.background=$[l]||$.default,c.innerHTML=`
      <article class="card weather-card">
        <div class="city">${t.emoji} ${t.display} · ${e}</div>
        <div class="temp">${Math.round(t.temperature)}°</div>
        <div class="desc">${t.description} · 체감 ${Math.round(t.feelsLike)}°</div>
        <div class="metrics">
          <div><span class="k">습도</span><span class="v">${t.humidity}%</span></div>
          <div><span class="k">바람</span><span class="v">${t.windSpeed}m/s</span></div>
          <div><span class="k">상태</span><span class="v">${t.condition}</span></div>
        </div>
      </article>
      <article class="card aq">
        <div class="section-label">대기질</div>
        <div class="grade">${i}</div>
        <div class="detail">PM10 ${t.pm10} · PM2.5 ${t.pm25}</div>
      </article>
      <article class="card outfit-card">
        <div class="section-label">오늘의 코디</div>
        ${L(a)}
      </article>
      <article class="card forecast-card">
        <div class="section-label">5일 예보</div>
        <div class="forecast">
          ${t.forecast.map(o=>`<div class="forecast-row"><span class="day">${o.day}</span><span>${o.condition}</span><span class="range">${o.min}° / ${o.max}°</span></div>`).join("")}
        </div>
      </article>
    `;return}n.pcShell.style.background=k[l]||k.default,c.className="desktop-content",c.innerHTML=`
    <div class="col-left">
      <article class="card weather-card">
        <div class="city">${t.emoji} ${t.display} · ${e}</div>
        <div class="temp">${Math.round(t.temperature)}°</div>
        <div class="desc">${t.description} · 체감 ${Math.round(t.feelsLike)}°</div>
        <div class="metrics">
          <div><span class="k">습도</span><span class="v">${t.humidity}%</span></div>
          <div><span class="k">바람</span><span class="v">${t.windSpeed}m/s</span></div>
          <div><span class="k">상태</span><span class="v">${t.condition}</span></div>
        </div>
      </article>
      <article class="card aq">
        <div class="section-label">대기질</div>
        <div class="grade">${i}</div>
        <div class="detail">PM10 ${t.pm10} · PM2.5 ${t.pm25}</div>
      </article>
    </div>
    <div class="col-right">
      <article class="card outfit-card">
        <div class="section-label">오늘의 코디</div>
        ${L(a)}
      </article>
      <article class="card forecast-card">
        <div class="section-label">5일 예보</div>
        <div class="forecast">
          ${t.forecast.map(o=>`<div class="forecast-row"><span class="day">${o.day}</span><span>${o.condition}</span><span class="range">${o.min}° / ${o.max}°</span></div>`).join("")}
        </div>
      </article>
    </div>
  `}function K(e){return String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function z(e){var i;const{content:t}=v();s==="mobile"?n.mobileShell.style.background=$.default:(n.pcShell.style.background=k.default,t.className="desktop-content single");const a=K(e);t.innerHTML=`
    <article class="card error">
      <div style="font-size:28px;margin-bottom:8px">🔍</div>
      <strong style="display:block;margin-bottom:6px">"${a}" 도시를 찾을 수 없어요</strong>
      <p style="margin:0 0 12px;font-size:13px;line-height:1.5;opacity:.8">현재 시연은 국내 샘플 도시만 지원합니다. 퀵 시티에서 선택해 주세요.</p>
      <button type="button" id="resetCity">서울로 돌아가기</button>
    </article>
  `,(i=document.getElementById("resetCity"))==null||i.addEventListener("click",()=>{r(),p("Seoul",1)})}async function p(e,t=null,{errorQuery:a}={}){const{content:i,scroll:l,searchInput:c}=v();G(a?null:e),i.innerHTML='<div class="skeleton"></div><div class="skeleton" style="height:64px"></div><div class="skeleton" style="height:160px"></div>',l.scrollTo({top:0}),await new Promise(o=>setTimeout(o,380)),a?(z(a),u=null):(u=e,O(e),B(e),n.mobileSearchInput.value=d[e].display,n.pcSearchInput.value=d[e].display,F(e)),t!==null&&(h(t,{cityId:e||void 0}),w(b[t].id))}function f(e,{skipLoad:t=!1}={}){const a=b[e];h(e),t?w(a.id):a.forceError?(n.mobileSearchInput.value="파리",n.pcSearchInput.value="파리",p(null,e,{errorQuery:"파리"})):p(a.city,e)}function J(){n.steps.innerHTML=b.map((e,t)=>`<li><button type="button" data-step="${t}"><span class="idx">STEP ${String(t+1).padStart(2,"0")}</span>${e.title}</button></li>`).join("")}function r(){g&&(clearInterval(g),g=null,n.autoPlay.textContent="자동 시연 재생")}function V(){r(),n.autoPlay.textContent="시연 중지",f(0);let e=0;g=setInterval(()=>{if(e+=1,e>=b.length){r();return}f(e)},2800)}function S(e){r();const t=e==="mobile"?n.mobileSearchInput.value:n.pcSearchInput.value,a=A(t);if(!a){p(null,b.length-1,{errorQuery:t||"알 수 없음"});return}p(a,null).then(()=>{v().scroll.scrollTo({top:0}),h(1,{cityId:a})})}n.steps.addEventListener("click",e=>{const t=e.target.closest("button[data-step]");t&&(r(),f(Number(t.dataset.step)))});function I(e){const t=e.target.closest("button[data-city]");if(!t)return;r();const a=t.dataset.city;p(a,null).then(()=>{v().scroll.scrollTo({top:0}),h(3,{cityId:a})})}function _(e){const t=e.target.closest("button[data-favorite]");if(t){r(),D(t.dataset.favorite);return}I(e)}n.mobileQuick.addEventListener("click",I);n.pcQuick.addEventListener("click",I);n.mobileMemory.addEventListener("click",_);n.pcMemory.addEventListener("click",_);n.mobileSearchBtn.addEventListener("click",()=>S("mobile"));n.pcSearchBtn.addEventListener("click",()=>S("pc"));n.mobileSearchInput.addEventListener("keydown",e=>{e.key==="Enter"&&S("mobile")});n.pcSearchInput.addEventListener("keydown",e=>{e.key==="Enter"&&S("pc")});n.autoPlay.addEventListener("click",()=>{g?r():V()});n.modeMobile.addEventListener("click",()=>{s!=="mobile"&&(r(),s="mobile",C(),u?p(u,null).then(()=>{n.mobileScroll.scrollTo({top:0}),h(E,{cityId:u})}):(f(E),n.mobileScroll.scrollTo({top:0})))});n.modePc.addEventListener("click",()=>{s!=="pc"&&(r(),s="pc",C(),u?p(u,null).then(()=>{h(E,{cityId:u})}):f(E))});J();C();f(0);
