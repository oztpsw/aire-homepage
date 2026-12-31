// One scheduled transition, also rechecked on wake and bfcache restores.
(() => {
  const start = Date.parse('2027-01-01T00:00:00+09:00');
  const content = document.getElementById('content');
  if (!content) return;
  const rows = [
    ['Energy',60,120,'에너지 · 수분·보습 케어','Hydration and moisture','水分補給・保湿ケア','补水保湿护理'],
    ['Line & Volume',90,170,'라인&볼륨 · 탄력·얼굴선 정리 / 기기 관리 / 상체 부분 관리 포함','Firming and facial contour care / Device treatment / Partial upper-body care','ハリ・フェイスラインケア / 機器ケア / 上半身の部分ケア','紧致轮廓 / 仪器护理 / 局部上身护理'],
    ['Energy Ritual',90,170,'에너지 리추얼 · 후면 부분 케어 30분 / 페이셜 60분','Back care 30 min / Facial 60 min','背面部分ケア30分 / フェイシャル60分','背部局部护理30分钟 / 面部护理60分钟'],
    ['Energy Complete',150,270,'에너지 컴플리트 · 전신 케어 90분 / 페이셜 60분','Full body 90 min / Facial 60 min','全身ケア90分 / フェイシャル60分','全身护理90分钟 / 面部护理60分钟'],
    ['Energy Sereno',180,330,'에너지 세레노 · 전신 케어 120분 / 페이셜 60분','Full body 120 min / Facial 60 min','全身ケア120分 / フェイシャル60分','全身护理120分钟 / 面部护理60分钟'],
    ['Line & Volume Ritual',120,220,'라인&볼륨 리추얼 · 후면 부분 케어 30분 / 페이셜 90분 / 기기 관리','Back care 30 min / Facial 90 min / Device treatment','背面部分ケア30分 / フェイシャル90分 / 機器ケア','背部局部护理30分钟 / 面部护理90分钟 / 仪器护理'],
    ['Line & Volume Complete',150,280,'라인&볼륨 컴플리트 · 전신 케어 60분 / 페이셜 90분 / 기기 관리','Full body 60 min / Facial 90 min / Device treatment','全身ケア60分 / フェイシャル90分 / 機器ケア','全身护理60分钟 / 面部护理90分钟 / 仪器护理'],
    ['Line & Volume Sereno',180,350,'라인&볼륨 세레노 · 전신 케어 90분 / 페이셜 90분 / 기기 관리','Full body 90 min / Facial 90 min / Device treatment','全身ケア90分 / フェイシャル90分 / 機器ケア','全身护理90分钟 / 面部护理90分钟 / 仪器护理'],
    ['Sanctuary Ritual',120,250,'생추어리 리추얼 · 전신 케어 / 뱀부 테라피','Full body / Bamboo therapy','全身ケア / バンブーセラピー','全身护理 / 竹疗'],
    ['Sanctuary Complete',150,300,'생추어리 컴플리트 · 전신 케어 / 뱀부 테라피 / 전신 스크럽','Full body / Bamboo therapy / Full-body scrub','全身ケア / バンブーセラピー / 全身スクラブ','全身护理 / 竹疗 / 全身磨砂']
  ];
  function apply() {
    const groups = content.querySelector('.facial-groups');
    if (!groups || groups.dataset.menuYear === '2027') return;
    const i = ['ko','en','ja','zh'].indexOf(document.documentElement.lang.slice(0,2));
    if (i < 0) return;
    const titles = [...groups.querySelectorAll('.group-title')].map(el => el.textContent);
    const unit = ['분',' min','分','分钟'][i];
    const course = row => {
      const [name,minutes,k] = row;
      const price = (i === 1 ? 'KRW ' : '') + k + ',000' + ['원','','ウォン','韩元'][i];
      const oil = name.endsWith('Sereno') ? ['바디케어 시 프리미엄 오일 사용','Premium oil for body care','ボディケアにプレミアムオイルを使用','身体护理使用高端精油'][i] : '';
      const summary = row[i+3].split(' / ').map((part, index, parts) =>
        `<span class="care-step">${part}${index < parts.length - 1 ? ' /' : ''}</span>`
      ).join(' ');
      return `<article class="course"><h4>${name.toUpperCase()}</h4><p class="course-summary">${summary}</p><p class="course-price"><span>${minutes}${unit}</span><strong>${price}</strong></p><p class="desc">${oil}</p></article>`;
    };
    groups.innerHTML = [rows.slice(0,2), rows.slice(2,8), rows.slice(8)].map((list,n) =>
      `<article class="subcard face-body-group"><h3 class="group-title">${n===2?'AIRE SANCTUARY':titles[n]}</h3><div class="face-body-courses">${list.map(course).join('')}</div></article>`
    ).join('');
    groups.dataset.menuYear = '2027';
    for (const card of content.querySelectorAll('.signature')) {
      const items = card.querySelectorAll('li');
      if (items.length === 3 || items.length === 5) items[items.length - (items.length === 3 ? 1 : 2)].textContent =
        ['에너지 페이셜','Energy Facial','エナジーフェイシャル','ENERGY 面部护理'][i];
    }
  }
  let timer;
  function check() {
    clearTimeout(timer);
    const delay = start - Date.now();
    if (delay > 0) timer = setTimeout(check, Math.min(delay,2147483647));
    else apply();
  }
  new MutationObserver(check).observe(content,{childList:true});
  document.addEventListener('visibilitychange', check);
  window.addEventListener('pageshow', check);
  check();
})();
