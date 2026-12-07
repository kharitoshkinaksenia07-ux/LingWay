import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
} from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import SituationIcon from "../components/SituationIcon";

const image = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;
const features = [
  {
    title: "В аэропорту",
    text: "Регистрация на рейс, багаж и выход на посадку.",
    slug: "airport" as const,
    photo: "airport.jpg",
    number: "01",
  },
  {
    title: "В отеле",
    text: "Бронирование, заселение и вопросы на ресепшене.",
    slug: "hotel" as const,
    photo: "hotel.jpg",
    number: "02",
  },
  {
    title: "В кафе",
    text: "Заказ любимых блюд, пожелания и оплата счёта.",
    slug: "cafe" as const,
    photo: "cafe.jpg",
    number: "03",
  },
];
const steps = [
  {
    title: "Выберите свой маршрут",
    text: "Начните с ситуации, которая ближе всего к вашей поездке.",
  },
  {
    title: "Познакомьтесь с фразами",
    text: "Изучайте полезные выражения вместе с переводом на русский.",
  },
  {
    title: "Возьмите английский с собой",
    text: "Возвращайтесь к нужным фразам перед поездкой и в дороге.",
  },
];
const faq = [
  {
    q: "Подойдёт ли мне LingWay?",
    a: "Да, если вы только начинаете учить английский или хотите вспомнить основы перед поездкой. Материалы рассчитаны на уровни A1–A2.",
  },
  {
    q: "Нужно ли платить за обучение?",
    a: "Нет. LingWay — бесплатный учебный проект, платных тарифов сейчас нет.",
  },
  {
    q: "Можно заниматься с телефона?",
    a: "Да. Сайт работает в браузере на телефоне, планшете и компьютере. Устанавливать приложение не нужно.",
  },
];
export default function Landing() {
  return (
    <div className="page-container">
      <section className="travel-hero mt-6" aria-labelledby="hero-title">
        <img
          className="hero-photo"
          src={image("travel-hero.jpg")}
          alt=""
          width={1920}
          height={1280}
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="hero-kicker">ОТКРЫВАЙТЕ МИР С LINGWAY</p>
          <h1 id="hero-title">
            Английский,
            <br />с которым <span>мир ближе.</span>
          </h1>
          <p className="hero-description">
            Путешествуйте свободнее. Говорите увереннее.
            <br className="hidden md:block" /> Полезные фразы для каждого момента поездки.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/register" variant="accent" size="lg">
              Начать учиться <ArrowUpRightIcon size={20} aria-hidden="true" />
            </Button>
            <Button to="/phrasebook" variant="light" size="lg">
              Открыть разговорник
            </Button>
          </div>
          <div className="hero-bottom">
            <p>
              A1–A2 <span> / </span> БЕСПЛАТНО <span> / </span> В БРАУЗЕРЕ
            </p>
            <button
              type="button"
              aria-label="Перейти к ситуациям"
              onClick={() =>
                document.getElementById("situations")?.scrollIntoView({
                  behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "instant"
                    : "smooth",
                })
              }
            >
              <ArrowDownIcon size={20} />
            </button>
          </div>
        </div>
        <div className="hero-destination" aria-hidden="true">
          <span>ВАШ СЛЕДУЮЩИЙ МАРШРУТ</span>
          <p>
            Anywhere you want. <ArrowUpRightIcon size={24} />
          </p>
        </div>
      </section>

      <section
        id="situations"
        className="scenario-grid scroll-mt-40"
        aria-label="Ситуации в путешествии"
      >
        {features.map((feature) => (
          <Link
            key={feature.slug}
            to={`/situation/${feature.slug}`}
            className="scenario-card group"
          >
            <div className="scenario-photo">
              <img src={image(feature.photo)} alt="" width={900} height={600} loading="lazy" />
              <span className="scenario-number">{feature.number} / TRAVEL ENGLISH</span>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="heading-5">{feature.title}</h2>
                <SituationIcon name={feature.slug} />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{feature.text}</p>
              <div className="scenario-link">
                <span className="arrow-tile">
                  <ArrowRightIcon size={18} aria-hidden="true" />
                </span>
                Подробнее
              </div>
            </div>
          </Link>
        ))}
      </section>

      <section className="editorial-section about-section">
        <div className="section-intro">
          <div>
            <p className="section-kicker">О ПРОЕКТЕ</p>
            <h2 className="section-heading">
              Не просто слова.
              <br />
              <span>Новые возможности.</span>
            </h2>
          </div>
          <p className="section-description">
            LingWay помогает подготовиться к реальным разговорам в путешествии. У стойки
            регистрации, на ресепшене или за столиком в кафе — нужные слова ближе, чем кажется.
          </p>
        </div>
        <div className="about-grid">
          <div className="about-photo">
            <img
              src={image("hotel.jpg")}
              alt="Отель с бассейном и пальмами"
              width={900}
              height={600}
              loading="lazy"
            />
            <div className="phrase-overlay">
              <p lang="en">I have a reservation.</p>
              <span>У меня есть бронирование.</span>
              <span className="phrase-label">ВАШ ПЕРВЫЙ РАЗГОВОР В ОТЕЛЕ</span>
            </div>
          </div>
          <div className="benefit-list">
            {[
              [
                "airport" as const,
                "Фразы для вашей ситуации",
                "Изучайте то, что пригодится в поездке: от регистрации на рейс до заказа завтрака.",
              ],
              [
                "city" as const,
                "Понятно с первого шага",
                "Короткие выражения, перевод на русский и знакомые ситуации помогают начать без лишней сложности.",
              ],
              [
                "plane" as const,
                "В своём темпе, в любой точке",
                "Открывайте сайт с телефона или компьютера и возвращайтесь к материалам, когда удобно.",
              ],
            ].map(([icon, title, text]) => (
              <div className="benefit-row" key={title}>
                <SituationIcon name={icon as "airport" | "city" | "plane"} />
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </div>
            ))}
            <section className="stat-grid" aria-label="О LingWay">
        {[
          ["8", "ситуаций в путешествии"],
          ["A1–A2", "для начинающих"],
          ["0 ₽", "бесплатный проект"],
          ["2", "темы оформления"],
        ].map(([value, caption]) => (
          <div key={caption}>
            <p>{value}</p>
            <span>{caption}</span>
          </div>
        ))}
      </section>
          </div>
        </div>
      </section>

      <section className="editorial-section workflow-section">
        <div className="section-intro">
          <div>
            <p className="section-kicker">КАК ЭТО РАБОТАЕТ</p>
            <h2 className="section-heading">
              Три шага
              <br />
              <span>к новому маршруту.</span>
            </h2>
          </div>
          <p className="section-description">
            Начните с ближайшей поездки. Выберите нужную тему и двигайтесь в комфортном для себя
            темпе.
          </p>
        </div>
        <div className="steps-grid">
          {steps.map((step, i) => (
            <article key={step.title}>
              <p className="step-number">
                0{i + 1}
                <ArrowUpRightIcon size={24} aria-hidden="true" />
              </p>
              <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="travel-cta">
        <img src={image("cafe.jpg")} alt="" width={900} height={600} loading="lazy" />
        <div className="cta-shade" />
        <div className="relative">
          <p className="hero-kicker">НОВЫЕ МЕСТА. НОВЫЕ РАЗГОВОРЫ.</p>
          <h2>
            Следующая остановка —<br />
            уверенный английский.
          </h2>
          <p className="mt-4 flex items-center gap-2 text-sm">
            <CheckCircleIcon size={20} aria-hidden="true" />
            Бесплатно. Без установки. В вашем темпе.
          </p>
          <Button to="/register" variant="accent" className="mt-8">
            Создать аккаунт <ArrowUpRightIcon size={20} aria-hidden="true" />
          </Button>
        </div>
      </section>

      <section className="faq-section">
        <div>
          <p className="section-kicker">ВСЁ ПРОСТО</p>
          <h2 className="section-heading">
            Остались
            <br />
            <span>вопросы?</span>
          </h2>
        </div>
        <div>
          {faq.map(({ q, a }) => (
            <details key={q} className="faq-item group">
              <summary>
                {q}
                <span aria-hidden="true" className="group-open:rotate-45">
                  +
                </span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
