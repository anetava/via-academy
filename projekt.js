(() => {
  const select = id => document.getElementById(id);
  const tabs = [...document.querySelectorAll('[data-task]')];
  const tasks = tabs.map(button => select(button.dataset.task));
  function activate(id, moveFocus = false, updateUrl = true) {
    const current = tabs.find(button => button.dataset.task === id);
    if (!current) return;
    for (const button of tabs) button.setAttribute('aria-pressed', String(current === button));
    for (const task of tasks) task.hidden = task.id !== id;
    if (updateUrl && location.hash !== '#' + id) {
      history.replaceState(null, '', '#' + id);
    }
    if (moveFocus) {
      current.focus({preventScroll: true});
      current.parentElement.scrollIntoView({block: 'start'});
    }
  }
  tabs.forEach(button => button.addEventListener('click', () => activate(button.dataset.task)));
  document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => activate(button.dataset.go, true)));
  function fromHash() {
    if (tasks.some(task => '#' + task.id === location.hash)) {
      activate(location.hash.slice(1), true, false);
    }
  }
  fromHash();
  window.addEventListener('hashchange', fromHash);

  const sliders = [select('dev'), select('promo')];
  const choices = [...document.querySelectorAll('input[name="choice"]')];
  const initial = 1000000, operating = 200000, target = 100000;
  const money = n => currency.format(n);
  const show = (id, value) => { select(id).textContent = value; };
  const offers = {
    accept: {
      amount: 0, title: 'Pozor, nabídka je v rozporu se slibem.',
      info: 'Hlas může člověka prozradit i bez jména. Dva roky trénování AI se neslučují s okamžitým smazáním. Tým předání pozastavil a s platbou zatím nepočítá.',
      question: 'Co bys ve smlouvě změnil/a, aby tým mohl dodržet slib uživatelům?'
    },
    counter: {
      amount: 100000, title: 'Partner přijal protinávrh.',
      info: 'V této simulaci získáváš 100 000 Kč za uměle vytvořené ukázky. Ve smlouvě výslovně vyluč použití skutečných nahrávek. Přípravu ukázek pokrývá rozpočet vývoje.',
      question: 'Jak partnerovi předvedeš, že i bez nahrávek uživatelů mají ukázky hodnotu?'
    },
    decline: {
      amount: 0, title: 'Nahrávky zůstávají mimo obchod.',
      info: 'Dodržíš slib a zachováš si nezávislost. Náklady teď musíš pokrýt z původního milionu.',
      question: 'Kterému jinému partnerovi bys aplikaci nabídl/a a za co by ti zaplatil?'
    }
  };
  function render() {
    for (const slider of sliders) {
      const percent = 100 * (slider.value - slider.min) / (slider.max - slider.min);
      slider.style.setProperty('--pos', percent + '%');
      show(slider.id + 'Sum', money(+slider.value));
      slider.setAttribute('aria-valuetext', money(+slider.value));
    }
    const [dev, promo] = sliders.map(s => Number(s.value));
    const total = dev + promo + operating;
    const reserve = initial - total;
    show('expenses', money(total));
    show('balanceLabel', reserve < 0 ? 'Překročení rozpočtu' : 'Rezerva bez partnera');
    show('margin', money(Math.abs(reserve)));
    show('advice', reserve >= target
      ? 'Rezerva stačí. Co na prototypu otestuješ před první placenou reklamou?'
      : 'K dosažení cíle sniž výdaje o ' + money(target - reserve) + '. Kde můžeš ušetřit?');
    const offer = offers[choices.find(c => c.checked)?.value];
    select('case-result').hidden = !offer;
    select('retry').disabled = !offer;
    const balance = reserve + (offer?.amount || 0);
    show('verdict', offer?.title || '');
    show('reason', offer ? offer.info + (balance < 0 ? ' Chybí ti ' : ' Zbývá ti ') + money(Math.abs(balance)) + '.' : '');
    show('plan', 'Na vývoj dáváš ' + money(dev) + ', na propagaci ' + money(promo) + ' a na provoz ' + money(operating) + '. ' + (offer?.title || 'O nabídce partnera ještě nebylo rozhodnuto.'));
    show('total', money(total));
    show('deal', offer ? money(offer.amount) : 'Čeká na volbu');
    show('resultLabel', balance < 0 ? 'Schází' : 'Zbývá');
    show('result', money(Math.abs(balance)));
    show('finding', reserve >= target ? 'Rezervu pokryješ i bez partnera.' :
      (balance >= target ? 'Rezerva závisí na partnerovi. ' : '') +
      'Pro rezervu 100 000 Kč bez partnera potřebuješ ušetřit ' + money(target - reserve) + '.');
    show('question', !offer ? 'Jak odpovíš partnerovi? Nejdřív si v části Smlouva vyber postup.' :
      balance < 0 ? 'Který výdaj snížíš jako první, abys pokryl/a chybějících ' + money(-balance) + '?' : offer.question);
    show('negotiate', offer ? 'Upravit dohodu' : 'Vybrat odpověď');
  }
  sliders.forEach(s => s.addEventListener('input', render));
  choices.forEach(c => c.addEventListener('change', render));
  select('restore').addEventListener('click', () => {
    sliders.forEach(s => { s.value = s.defaultValue; });
    render();
  });
  select('retry').addEventListener('click', () => {
    choices.forEach(c => { c.checked = false; });
    render();
    choices[0].focus();
  });
  window.addEventListener('pageshow', render);
  render();
})();
