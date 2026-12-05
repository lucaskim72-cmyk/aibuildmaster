// 12-05 B-D6 '가': "토리 소식 받기" 메일 한 칸 (선물 = 토리 미니 피규어 STL / 다음 AI 대결 지시문)
// 쓰는 법: <div class="newsbox" data-gift="figure|prompt" data-place="home|kit|xr"></div> + <script src="assets/news.js"></script>
// 접수 = 키트와 같은 Apps Script 웹 앱 (apps_script_kit.gs). gift 칸으로 시트 '선물' 칸 구분.
// 웹 앱 새 버전 배포 전에도 동작: who = '소식·피규어' 처럼 관심 대상 칸에 같이 적고, 피규어 받는 곳은 이 페이지에서 바로 보여 줌.
(() => {
  const ENDPOINT = "https://script.google.com/macros/s/AKfycbx5ssJb_Z13Zqj5noJI9zSnXAN4_2YVDsjbvfsafnUiY19pZy3oA3JsRZotpNnIerXO/exec";
  const GIFT_URL = "gift/f-7c3e91b4/";   // deploy.py GIFT_SLUG 와 같게
  const root = document.currentScript.src.replace(/assets\/news\.js.*$/, "");
  const TXT = {
    figure: {
      kicker: "Free · 토리 소식 받기",
      title: "토리 미니 피규어, 출력 파일 드려요 🌰",
      lead: "3D 프린터로 바로 뽑는 키 7 cm 토리 (4색 STL). 메일 주소만 넣으면 이 자리에서 바로 받아요.<br>프린터가 없어도 괜찮아요. <b>토리가 실물로 처음 걷는 날</b> 가장 먼저 알려 드릴게요.",
      btn: "피규어 파일 받기 🌰",
      who: "소식·피규어",
      img: "assets/media/tori_mini.jpg",
    },
    prompt: {
      kicker: "Free · 다음 AI 대결",
      title: "다음 Gemini vs Claude 지시문, 먼저 보내 드려요",
      lead: "새 3D 대결을 만들 때마다 쓴 지시문 전문을 영상보다 먼저 메일로 보내 드려요.<br>토리 소식도 같이 가요. 매주 오는 메일이 아니에요.",
      btn: "지시문 먼저 받기",
      who: "소식·지시문",
      img: "",
    },
  };
  const css = `.newsbox{margin:0}.nb{display:grid;grid-template-columns:1fr minmax(280px,380px);gap:28px;align-items:center}
.nb.noimg{grid-template-columns:1fr minmax(280px,420px)}
.nb .nb-copy h2{font-size:clamp(24px,3.2vw,34px);margin:6px 0 10px}.nb .nb-copy p{margin:0;color:var(--muted);line-height:1.7}
.nb .nb-copy img{width:100%;max-width:320px;border-radius:14px;border:1px solid var(--line);margin-top:16px;display:block}
.nb form .row{display:flex;gap:8px}.nb form .row input{flex:1}.nb form .btn{margin-top:12px}
.nb details{font-size:12px;color:var(--muted);margin-top:8px}.nb pre{white-space:pre-wrap;font-size:12px}
@media (max-width:900px){.nb,.nb.noimg{grid-template-columns:1fr}.nb .nb-copy img{max-width:220px}}`;
  if (!document.getElementById("nb-css")) {
    const s = document.createElement("style"); s.id = "nb-css"; s.textContent = css; document.head.appendChild(s);
  }
  document.querySelectorAll(".newsbox").forEach((box, k) => {
    const gift = box.dataset.gift === "prompt" ? "prompt" : "figure", t = TXT[gift], id = "nb" + k;
    box.innerHTML = `<div class="nb ${t.img ? "" : "noimg"}">
  <div class="nb-copy"><p class="kicker">${t.kicker}</p><h2>${t.title}</h2><p>${t.lead}</p>${t.img ? `<img src="${root}${t.img}" alt="키 7 cm 토리 미니 피규어 (3D 렌더 미리보기)" loading="lazy">` : ""}</div>
  <div class="form-box">
    <form id="${id}f">
      <label for="${id}e">이메일</label><input id="${id}e" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com" required>
      <input id="${id}h" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
      <label class="check"><input id="${id}a" type="checkbox" required><span>[필수] 개인정보 수집·이용에 동의합니다.</span></label>
      <details><summary>동의 내용 보기</summary><pre>[필수] 개인정보 수집·이용 동의
1. 수집하는 항목: 이메일 주소
2. 수집·이용 목적: 선물(${gift === "figure" ? "토리 미니 피규어 출력 파일" : "AI 대결 지시문"}) 전달, 토리 제작 소식 메일 발송
3. 보유·이용 기간: 구독을 끊을 때까지. 구독을 끊으면 지체 없이 파기합니다.
4. 동의를 거부할 권리: 동의하지 않으실 수 있어요. 다만 동의하지 않으시면 선물과 소식을 받으실 수 없어요.
운영: AI Build Master · 문의: lucaskim72@gmail.com</pre></details>
      <button class="btn btn-gold" id="${id}b" type="submit">${t.btn}</button>
      <p class="note">광고 메일은 보내지 않아요. 메일 맨 아래에서 언제든 끊을 수 있어요.</p>
    </form>
    <div id="${id}d" hidden style="text-align:center;padding:16px 0 4px">
      <div style="font-size:44px">🌰</div><h3 style="font-size:21px;margin-top:6px">신청됐어요!</h3>
      ${gift === "figure"
        ? `<p class="muted" style="margin:10px 0 16px">아래에서 바로 받으세요. 같은 주소를 메일로도 보내 드려요.</p><a class="btn btn-gold" href="${root}${GIFT_URL}">피규어 파일 받으러 가기 →</a>`
        : `<p class="muted" style="margin:10px 0 0">다음 대결 지시문이 나오면 가장 먼저 메일로 보내 드릴게요.<br>몇 분 안에 확인 메일이 안 오면 스팸함·프로모션함도 봐 주세요.</p>`}
    </div>
  </div>
</div>`;
    const $ = s => document.getElementById(id + s);
    $("f").addEventListener("submit", async e => {
      e.preventDefault();
      const q = new URLSearchParams(location.search), em = $("e").value.trim();
      const src = [q.get("utm_source"), q.get("utm_campaign")].filter(Boolean).join("/") || document.referrer || "direct";
      const data = { email: em, name: em.split("@")[0].slice(0, 40), who: t.who, gift, agree: $("a").checked, ads: false, hp: $("h").value,
                     source: `news-${box.dataset.place || "?"}/${src}`.slice(0, 80) };
      $("b").disabled = true; $("b").textContent = "보내는 중…";
      try {
        await fetch(ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) });
        $("f").hidden = true; $("d").hidden = false;
      } catch (err) {
        $("b").disabled = false; $("b").textContent = "연결이 끊겼어요 — 다시 누르기";
      }
    });
  });
})();
