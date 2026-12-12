import { useState } from 'react';

const whatsappUrl = `https://wa.me/79955152981?text=${encodeURIComponent('Здравствуйте, Владислав! Увидел демонстрационный сайт автосервиса. Хочу обсудить концепцию или её доработку.')}`;

const services = [
  { number: '01', title: 'Диагностика', copy: 'Симптомы → проверка → понятное заключение. Без замены деталей наугад.', tags: 'ХОДОВАЯ · ЭЛЕКТРИКА · ДВИГАТЕЛЬ' },
  { number: '02', title: 'Техническое обслуживание', copy: 'Регламентные работы и расходники — по пробегу, состоянию и согласованному списку.', tags: 'МАСЛО · ФИЛЬТРЫ · ЖИДКОСТИ' },
  { number: '03', title: 'Ремонт узлов', copy: 'Сначала дефектовка и оценка объёма. Затем решение: ремонтировать или наблюдать.', tags: 'ТОРМОЗА · ПОДВЕСКА · УЗЛЫ' },
];

const steps = [
  { num: '01', title: 'Опишите, что происходит', text: 'Напишите Владиславу в WhatsApp: марка, модель, год и что именно беспокоит. Фото или видео — если уместно.' },
  { num: '02', title: 'Разберёмся с причиной', text: 'Обсуждаем, какие проверки нужны. Любая диагностика начинается с согласованного объёма — не с обещания «сделать всё».' },
  { num: '03', title: 'Получите план до ремонта', text: 'Список найденного, варианты решения и ориентир по стоимости. Никаких дополнительных работ без отдельного согласования.' },
  { num: '04', title: 'Решение остаётся за вами', text: 'Вы принимаете решение после оценки. Этот сайт не оформляет запись и не подтверждает доступность услуг.' },
];

const flowDetails = [
  { label: 'Симптом', title: 'Сначала — ваши наблюдения', detail: 'Что происходит, когда проявляется и при каких условиях. Это отправная точка для разговора, а не диагноз.' },
  { label: 'Проверка', title: 'Объём проверки обсуждается', detail: 'Понятно объясняется, что и зачем проверять. Никаких обещаний определить причину по одному сообщению.' },
  { label: 'План', title: 'Результат — варианты и оценка', detail: 'После проверки обсуждаются найденное, возможные решения и ориентир стоимости до начала ремонта.' },
  { label: 'Решение', title: 'Следующий шаг выбираете вы', detail: 'Работы начинаются только после согласования. Этот макет не оформляет запись и не подтверждает доступность услуг.' },
];

const faqs = [
  { q: 'Это действующий автосервис?', a: 'Нет. Это демонстрационная концепция сайта для портфолио. Она не представляет работающую мастерскую и не подтверждает наличие услуг, адреса или свободных окон.' },
  { q: 'Цены на странице настоящие?', a: 'В этом макете нет подтверждённого прайса. Любые цены, сроки, условия диагностики, гарантийные обязательства и график работы, если они появятся в концепции, должны иметь пометку «пример» до проверки владельцем.' },
  { q: 'Что написать в первом сообщении?', a: 'Марку и модель автомобиля, год выпуска, короткое описание симптома и когда он проявляется. Не отправляйте документы и чувствительные персональные данные.' },
  { q: 'Куда ведёт кнопка связи?', a: 'На WhatsApp Владислава — автора портфолио. Сообщение помогает обсудить демонстрационный проект, но не создаёт запись на ремонт.' },
];

function Arrow() {
  return <span aria-hidden="true" className="ml-3 inline-block transition-transform duration-200 group-hover:translate-x-1">↗</span>;
}

function App() {
  const [activeFlow, setActiveFlow] = useState(0);
  return (
    <>
      <div className="bg-[#10161c] text-[#dbe2e9]">
        <div className="page-shell flex min-h-9 items-center justify-between gap-4">
          <span className="eyebrow text-[9px] text-[#aeb9c5]" data-testid="banner-demo">Демонстрационный концепт · не действующий автосервис</span>
          <span className="mono hidden text-[9px] tracking-wide text-[#728090] sm:block" data-testid="text-project-code">OMSK / AUTO SERVICE</span>
        </div>
      </div>
      <header className="sticky top-0 z-20 border-b border-[#d1d7dd] bg-[rgba(238,241,243,.94)] backdrop-blur-md" data-testid="header-site">
        <div className="page-shell flex min-h-[70px] items-center justify-between">
          <a href="#top" className="flex min-h-12 items-center gap-3 no-underline" data-testid="link-home">
            <span className="flex h-10 w-10 items-center justify-center bg-[var(--cobalt)] text-[12px] font-extrabold tracking-[-.08em] text-white">АС<span className="ml-0.5">/</span></span>
            <span className="leading-tight"><b className="block text-[12px] tracking-[.08em]">АВТОСЕРВИС</b><span className="mono mt-1 block text-[9px] tracking-[.15em] text-[#67727d]">КОНЦЕПТ · ОМСК</span></span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Основная навигация">
            <a className="min-h-12 content-center text-[12px] font-semibold text-[#48535e] transition-colors hover:text-[var(--cobalt)]" href="#services" data-testid="link-nav-services">Направления</a>
            <a className="min-h-12 content-center text-[12px] font-semibold text-[#48535e] transition-colors hover:text-[var(--cobalt)]" href="#process" data-testid="link-nav-process">Порядок работы</a>
            <a className="min-h-12 content-center text-[12px] font-semibold text-[#48535e] transition-colors hover:text-[var(--cobalt)]" href="#faq" data-testid="link-nav-faq">Вопросы</a>
            <a className="min-h-12 content-center text-[12px] font-semibold text-[#48535e] transition-colors hover:text-[var(--cobalt)]" href="#contact" data-testid="link-nav-contact">Связь</a>
          </nav>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center bg-[var(--graphite)] px-4 text-[11px] font-bold text-white transition-colors hover:bg-[var(--cobalt)]" data-testid="link-header-whatsapp">Написать Владиславу<Arrow /></a>
        </div>
        <nav className="page-shell flex min-h-11 items-center gap-6 overflow-x-auto border-t border-[#d1d7dd] lg:hidden" aria-label="Быстрая навигация" data-testid="nav-mobile">
          <a className="shrink-0 text-[10px] font-semibold text-[#48535e]" href="#services" data-testid="link-mobile-nav-services">Направления</a>
          <a className="shrink-0 text-[10px] font-semibold text-[#48535e]" href="#process" data-testid="link-mobile-nav-process">Порядок</a>
          <a className="shrink-0 text-[10px] font-semibold text-[#48535e]" href="#faq" data-testid="link-mobile-nav-faq">Вопросы</a>
          <a className="shrink-0 text-[10px] font-semibold text-[#48535e]" href="#contact" data-testid="link-mobile-nav-contact">Связь</a>
        </nav>
      </header>

      <main className="overflow-hidden bg-[var(--paper)] text-[var(--ink)]">
      <section id="top" className="hero-grid text-white" data-testid="section-hero">
        <div className="page-shell relative grid min-h-[650px] items-center gap-12 py-16 md:grid-cols-[1.05fr_.95fr] md:py-20">
          <div className="reveal relative z-10">
            <p className="eyebrow mb-6 flex items-center gap-3 text-[#8eafff]" data-testid="text-hero-kicker"><span className="h-[2px] w-8 bg-[var(--cobalt)]" /> ПОНЯТНО ДО ПЕРВОЙ ГАЙКИ</p>
            <h1 className="display max-w-[760px] text-[clamp(58px,9.3vw,116px)] font-bold leading-[.82] tracking-[-.035em]" data-testid="heading-hero">Сначала<br />причина.<br /><span className="text-[#4d85ff]">Потом ремонт.</span></h1>
            <p className="mt-7 max-w-[500px] text-[14px] leading-[1.8] text-[#c0c9d2] md:text-[16px]" data-testid="text-hero-subtitle">Концепт автосервиса, где путь от симптома до решения разложен по шагам. Без работ «на всякий случай» и без цены, появившейся в конце.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#process" className="group inline-flex min-h-14 items-center justify-center bg-[var(--cobalt)] px-6 text-[12px] font-bold tracking-wide text-white transition-colors hover:bg-[#3e7df3]" data-testid="link-hero-process">Посмотреть порядок<Arrow /></a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-14 items-center justify-center border border-[#5d6b78] px-6 text-[12px] font-bold tracking-wide text-white transition-colors hover:border-white hover:bg-white/5" data-testid="link-hero-whatsapp">Обсудить с Владиславом<Arrow /></a>
            </div>
            <p className="mono mt-5 max-w-[420px] text-[9px] leading-relaxed text-[#8794a1]">Переход в WhatsApp — контакт с автором демонстрации. Не запись на услугу.</p>
          </div>
          <div className="reveal-delay relative z-0 mx-auto w-full max-w-[510px]">
            <div className="technical-visual min-h-[350px] border border-[#53616e] p-5 sm:min-h-[440px] sm:p-7">
              <div className="relative z-[1] flex items-center justify-between">
                <span className="mono text-[9px] tracking-[.14em] text-[#aeb9c5]">СХЕМА ПОДХОДА / 001</span><span className="mono text-[9px] text-[#6885b2]">КОНЦЕПТ</span>
              </div>
              <div className="absolute inset-x-[8%] top-[24%] z-[1] h-[1px] bg-[#637487]/60" />
              <div className="absolute inset-x-[8%] top-[72%] z-[1] h-[1px] bg-[#637487]/60" />
              <div className="absolute left-[50%] top-[19%] z-[1] h-[59%] w-px bg-[#637487]/50" />
              <div className="absolute left-[15%] top-[39%] z-[1] h-24 w-24 rounded-full border border-[#718296] sm:h-32 sm:w-32">
                <div className="absolute inset-[17%] rounded-full border border-dashed border-[#62758b]" />
                <div className="absolute inset-[35%] rounded-full border border-[#4d85ff]" />
                <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4d85ff]" />
              </div>
              <div className="absolute left-[48%] top-[49%] z-[2] h-px w-[37%] bg-[#4d85ff]" />
              <div className="scan-line absolute left-[48%] top-[44%] z-[2] h-3 w-3 rounded-full border border-[#91b2ff] bg-[var(--cobalt)]" />
              <div className="absolute right-[9%] top-[32%] z-[2] max-w-[130px]">
                <span className="mono block text-[9px] text-[#91b2ff]">01 / ПРОВЕРКА</span>
                <span className="mt-2 block text-[12px] font-semibold leading-snug text-[#e2e8ef]">Найти причину, не угадывать</span>
              </div>
              <div className="absolute bottom-[10%] left-[8%] right-[8%] z-[2] flex items-end justify-between border-t border-[#566474] pt-4">
                <span className="mono max-w-[185px] text-[9px] leading-relaxed text-[#95a2af]">СИМПТОМ → ПРОВЕРКА → СОГЛАСОВАНИЕ</span>
                <span className="display text-4xl font-bold tracking-tight text-[#4d85ff]">01—03</span>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between px-1 text-[9px] text-[#8996a3]"><span className="mono">ТЕХНИЧЕСКАЯ ИЛЛЮСТРАЦИЯ</span><span>Не схема конкретного автомобиля</span></div>
          </div>
          <div className="reveal-later col-span-full grid grid-cols-2 border-t border-[#4a5661] pt-5 md:grid-cols-4">
            {[
              ['01', 'Описать симптом'],
              ['02', 'Проверить причину'],
              ['03', 'Согласовать план'],
              ['04', 'Решить без давления'],
            ].map(([n, t]) => <div key={n} className="flex items-center gap-3 py-2"><span className="mono text-[10px] text-[#6897ff]">{n}</span><span className="text-[10px] font-semibold tracking-wide text-[#c5cdd5]">{t}</span></div>)}
          </div>
        </div>
      </section>

      <section id="services" className="page-shell py-20 md:py-28" data-testid="section-services">
        <div className="mb-10 grid gap-5 md:grid-cols-[1fr_280px] md:items-end">
          <div><p className="eyebrow mb-4 text-[var(--cobalt)]">01 / ЧТО ОБСУЖДАЕМ</p><h2 className="display text-[clamp(44px,7vw,76px)] font-bold leading-[.9] tracking-[-.025em]" data-testid="heading-services">От симптома<br className="hidden sm:block" /> к плану действий</h2></div>
          <p className="max-w-[280px] text-[12px] leading-[1.8] text-[#606b76]" data-testid="text-services-disclaimer">Направления ниже — часть демонстрационного макета. Это не подтверждённый перечень услуг мастерской.</p>
        </div>
        <div className="grid gap-px border border-[#c9d0d7] bg-[#c9d0d7] md:grid-cols-3">
          {services.map((item) => <article key={item.number} className="group flex min-h-[270px] flex-col bg-[#f7f8f8] p-6 transition-colors hover:bg-white sm:p-8" data-testid={`card-service-${item.number}`}>
            <div className="flex items-start justify-between"><span className="mono text-[11px] text-[var(--cobalt)]">{item.number} / 03</span><span className="h-7 w-7 border border-[#bdc6cf] text-center leading-[25px] text-[#64717e] transition-colors group-hover:border-[var(--cobalt)] group-hover:text-[var(--cobalt)]">↗</span></div>
            <h3 className="display mt-10 text-[34px] font-semibold leading-none" data-testid={`heading-service-${item.number}`}>{item.title}</h3>
            <p className="mt-4 max-w-[310px] text-[12px] leading-[1.8] text-[#596571]" data-testid={`text-service-${item.number}`}>{item.copy}</p>
            <p className="mono mt-auto pt-8 text-[8px] tracking-[.08em] text-[#85909a]">{item.tags}</p>
          </article>)}
        </div>
        <div className="mt-4 flex items-start gap-3 border-l-2 border-[var(--cobalt)] py-1 pl-4 text-[10px] leading-relaxed text-[#65717d]" data-testid="text-services-demo-note"><span className="mono shrink-0 text-[9px] text-[var(--cobalt)]">ПРИМЕЧАНИЕ</span><span>Стоимость, сроки и доступность работ в концепте не указаны как факты. Их можно публиковать только после проверки владельцем.</span></div>
      </section>

      <section id="process" className="bg-[var(--graphite)] text-white" data-testid="section-process">
        <div className="page-shell py-20 md:py-28">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div><p className="eyebrow mb-4 text-[#7fa5ff]">02 / ПРОЗРАЧНЫЙ ПРОЦЕСС</p><h2 className="display text-[clamp(46px,7vw,78px)] font-bold leading-[.88]" data-testid="heading-process">Никакой магии.<br /><span className="text-[#7fa5ff]">Только этапы.</span></h2></div>
            <p className="max-w-[270px] text-[12px] leading-[1.8] text-[#a7b1bb]" data-testid="text-process-intro">Понятная последовательность вместо обещаний «починим всё». Каждый следующий шаг — после вашего решения.</p>
          </div>
          <div className="mb-12 border border-[#455260] bg-[#1c252e] p-5 sm:p-7" role="region" aria-labelledby="flow-title" data-testid="region-process-explainer">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div><p className="eyebrow text-[9px] text-[#7fa5ff]">СХЕМА ВЗАИМОДЕЙСТВИЯ</p><h3 id="flow-title" className="mt-2 text-[15px] font-bold">Путь от симптома к решению</h3><p className="mt-2 text-[11px] text-[#9daab6]">Не диагностика автомобиля. Нажмите этап, чтобы увидеть, что он означает.</p></div>
              <span className="mono text-[9px] tracking-wider text-[#9daab6]">ДЕМО / 01—04</span>
            </div>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4" role="group" aria-label="Выберите этап процесса">
              {flowDetails.map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setActiveFlow(index)}
                  aria-pressed={activeFlow === index}
                  className={`flow-step min-h-[78px] border px-4 py-3 text-left transition-colors ${activeFlow === index ? 'border-[#7fa5ff] bg-[#263b59] text-white' : 'border-[#455260] text-[#aeb9c4] hover:border-[#71859b] hover:bg-white/[.03]'}`}
                  data-testid={`button-flow-step-${index + 1}`}
                >
                  <span className="mono block text-[9px] text-[#7fa5ff]">0{index + 1}</span>
                  <span className="mt-2 block text-[12px] font-bold">{item.label}</span>
                </button>
              ))}
            </div>
            <div className="mt-5 grid gap-4 border-t border-[#455260] pt-5 sm:grid-cols-[140px_1fr] sm:items-start" role="status" aria-live="polite" aria-atomic="true" data-testid="status-flow-detail">
              <span className="mono text-[9px] tracking-wide text-[#7fa5ff]">ЭТАП 0{activeFlow + 1}</span>
              <div><h3 className="text-[15px] font-bold tracking-[-.02em]">{flowDetails[activeFlow].title}</h3><p className="mt-2 max-w-[650px] text-[11px] leading-[1.8] text-[#aab4be]">{flowDetails[activeFlow].detail}</p></div>
            </div>
          </div>
          <div className="border-t border-[#49545f]">
            {steps.map((step) => <article key={step.num} className="grid gap-4 border-b border-[#49545f] py-7 sm:grid-cols-[90px_1fr_1fr] sm:items-start sm:gap-7 md:py-8" data-testid={`card-step-${step.num}`}>
              <span className="mono text-[12px] text-[#7fa5ff]">{step.num}<span className="text-[#687681]"> / 04</span></span>
              <h3 className="text-[18px] font-bold tracking-[-.03em] sm:text-[20px]" data-testid={`heading-step-${step.num}`}>{step.title}</h3>
              <p className="max-w-[430px] text-[12px] leading-[1.8] text-[#aab4be]" data-testid={`text-step-${step.num}`}>{step.text}</p>
            </article>)}
          </div>
          <div className="mt-8 flex flex-col gap-4 border border-[#485562] bg-[#202a34] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div><p className="eyebrow text-[9px] text-[#7fa5ff]">ПРИНЦИП МАКЕТА</p><p className="mt-2 text-[15px] font-bold">Нет согласия — нет дополнительных работ.</p></div>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-12 items-center justify-center bg-[var(--cobalt)] px-5 text-[11px] font-bold text-white transition-colors hover:bg-[#3e7df3]" data-testid="link-process-whatsapp">Обсудить концепцию<Arrow /></a>
          </div>
        </div>
      </section>

      <section className="page-shell py-20 md:py-28" data-testid="section-approach">
        <div className="grid gap-12 md:grid-cols-[.72fr_1.28fr] md:gap-20">
          <div><p className="eyebrow mb-4 text-[var(--cobalt)]">03 / БЕЗ ЛИШНИХ СЛОВ</p><h2 className="display max-w-[360px] text-[clamp(42px,6vw,70px)] font-bold leading-[.9]" data-testid="heading-approach">Ремонт —<br />не чёрный ящик.</h2><p className="mt-5 max-w-[290px] text-[12px] leading-[1.8] text-[#65717d]" data-testid="text-approach-intro">В этой концепции важнее всего показать логику и убрать неподтверждённые обещания.</p></div>
          <div className="border-t border-[#aeb8c1]">
            {[
              ['А', 'Сначала объяснить', 'Что проверяем и зачем — простыми словами, до начала работ.'],
              ['Б', 'Показать варианты', 'Если есть несколько решений, описать различия и последствия.'],
              ['В', 'Согласовать объём', 'Стоимость и список работ фиксируются до ремонта, не задним числом.'],
              ['Г', 'Не обещать лишнего', 'Никаких выдуманных гарантий, сроков или «бесплатной диагностики».'],
            ].map(([letter, title, desc]) => <div key={letter} className="grid grid-cols-[36px_1fr] gap-4 border-b border-[#cbd2d9] py-5 sm:grid-cols-[52px_1fr] sm:gap-6" data-testid={`row-principle-${letter}`}><span className="mono text-[11px] text-[var(--cobalt)]">{letter}</span><div><h3 className="text-[14px] font-extrabold tracking-[-.02em]">{title}</h3><p className="mt-2 max-w-[480px] text-[11px] leading-[1.8] text-[#66727d]">{desc}</p></div></div>)}
          </div>
        </div>
      </section>

      <section id="faq" className="border-y border-[#ccd3da] bg-[#e4e8eb]" data-testid="section-faq">
        <div className="page-shell grid gap-10 py-20 md:grid-cols-[.75fr_1.25fr] md:gap-20 md:py-24">
          <div><p className="eyebrow mb-4 text-[var(--cobalt)]">04 / СРАЗУ ОТВЕТЫ</p><h2 className="display text-[clamp(44px,6vw,68px)] font-bold leading-[.88]" data-testid="heading-faq">Прежде чем<br />написать</h2><p className="mt-5 max-w-[260px] text-[11px] leading-[1.8] text-[#65717d]" data-testid="text-faq-intro">Чтобы было ясно, где заканчивается демонстрация и начинается реальный разговор.</p></div>
          <div className="border-t border-[#aeb8c1]">
            {faqs.map((faq, index) => <details key={faq.q} className="faq-item border-b border-[#c2cbd3] py-5" data-testid={`item-faq-${index + 1}`}>
              <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-5 text-[13px] font-bold tracking-[-.02em] [&::-webkit-details-marker]:hidden" data-testid={`summary-faq-${index + 1}`}>{faq.q}<span className="faq-plus mono text-[20px] font-normal text-[var(--cobalt)]" aria-hidden="true">+</span></summary>
              <p className="max-w-[580px] pb-2 pr-8 pt-2 text-[11px] leading-[1.85] text-[#596571]">{faq.a}</p>
            </details>)}
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden bg-[var(--cobalt)] text-white" data-testid="section-contact">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96" />
        <div className="absolute -right-5 -top-5 h-52 w-52 rounded-full border border-white/10 sm:h-72 sm:w-72" />
        <div className="page-shell relative grid gap-10 py-16 md:grid-cols-[1.05fr_.95fr] md:items-end md:py-20">
          <div><p className="eyebrow mb-4 text-[#d8e4ff]">05 / КОНТАКТ АВТОРА</p><h2 className="display text-[clamp(48px,8vw,88px)] font-bold leading-[.82]" data-testid="heading-contact">Обсудим<br />идею?</h2><p className="mt-6 max-w-[440px] text-[12px] leading-[1.8] text-[#e1eaff]" data-testid="text-contact-prompt">Напишите Владиславу в WhatsApp, если хотите обсудить демонстрационный сайт или его доработку. Это не заявка в автосервис.</p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="group mt-7 inline-flex min-h-14 items-center bg-[#17212a] px-6 text-[12px] font-bold text-white transition-colors hover:bg-[#263746]" data-testid="link-contact-whatsapp">Связаться с Владиславом<Arrow /></a>
          </div>
          <div className="border-t border-white/35 md:border-t-0 md:border-l md:pl-8">
            <div className="eyebrow border-b border-white/30 py-4 text-[9px] text-[#d8e4ff]">СВЕДЕНИЯ О ПРОЕКТЕ</div>
            <div className="grid grid-cols-[104px_1fr] gap-3 border-b border-white/30 py-4 sm:grid-cols-[130px_1fr]"><span className="mono pt-1 text-[9px] text-[#d8e4ff]">ФОРМАТ</span><p className="text-[12px] font-semibold">Портфолио · демонстрационный макет</p></div>
            <div className="grid grid-cols-[104px_1fr] gap-3 border-b border-white/30 py-4 sm:grid-cols-[130px_1fr]"><span className="mono pt-1 text-[9px] text-[#d8e4ff]">ЛОКАЦИЯ</span><p className="text-[12px] font-semibold">Омск — часть концепции, адрес не указан</p></div>
            <div className="grid grid-cols-[104px_1fr] gap-3 border-b border-white/30 py-4 sm:grid-cols-[130px_1fr]"><span className="mono pt-1 text-[9px] text-[#d8e4ff]">ДАННЫЕ</span><p className="text-[11px] leading-relaxed text-[#e1eaff]">Цены, адрес, часы, сроки и гарантийные условия не заявлены. Контакт ведёт к автору сайта.</p></div>
          </div>
        </div>
      </section>

      </main>
      <footer className="page-shell flex min-h-[100px] flex-col justify-center gap-4 py-5 sm:flex-row sm:items-center sm:justify-between" data-testid="footer-site">
        <div><p className="text-[11px] font-bold tracking-wide">АВТОСЕРВИС / КОНЦЕПТ</p><p className="mt-1 text-[9px] text-[#73808c]">Демонстрационный сайт. Не является предложением услуг автосервиса.</p></div>
        <a href="#top" className="min-h-11 content-center text-[10px] font-bold text-[#53606c] hover:text-[var(--cobalt)]" data-testid="link-back-top">В НАЧАЛО ↑</a>
      </footer>
    </>
  );
}

export default App;
