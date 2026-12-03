(() => {
  const form = document.getElementById('budget-form');
  const output = document.getElementById('budget-result');
  const button = document.getElementById('budget-calculate');
  if (!form || !output || !button) return;
  const ids = ['people','days','rooms','nights','international','domestic','hotel','transport','food','activities','connectivity','insurance','buffer'];
  const read = id => Math.max(0, Number(document.getElementById('budget-' + id)?.value || 0));
  const money = value => new Intl.NumberFormat('id-ID', {style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Math.round(value));
  const calculate = () => {
    const people = Math.max(1, read('people'));
    const days = Math.max(1, read('days'));
    const rooms = Math.max(1, read('rooms'));
    const nights = read('nights');
    const perPerson = read('international') + read('domestic') + read('food') * days + read('activities') + read('connectivity') + read('insurance');
    const base = perPerson * people + read('hotel') * rooms * nights + read('transport');
    const bufferRate = Math.min(100, read('buffer'));
    const reserve = base * bufferRate / 100;
    const total = base + reserve;
    output.innerHTML = '<strong>예상 총예산: ' + money(total) + '</strong><p>예비비 포함 1인 기준: <b>' + money(total / people) + '</b></p><p>기본 예상액: ' + money(base) + ' · 예비비(' + bufferRate + '%): ' + money(reserve) + '</p><p class="small muted">이 결과는 입력한 견적을 합산한 참고값입니다. 누락된 세금·서비스료·수하물·환전 수수료가 없는지 확인하세요.</p>';
  };
  button.addEventListener('click', calculate);
  form.addEventListener('input', calculate);
  calculate();
})();