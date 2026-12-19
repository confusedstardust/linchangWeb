"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./little-lion-app.module.css";

type Language = "en" | "zh";
type Screen = "home" | "lesson" | "studio" | "parents";

const LIVE_LESSON = "https://www.narrativeos.cn/narrativeos/play/b7b89dcf7c1141308dacd245aeaf7f32/";

const copy = {
  en: {
    brandName: "little lion", brandSub: "LEARNING",
    navExplore: "Explore", navStudio: "Story studio", navParents: "For parents", start: "Start exploring",
    eyebrow: "SPARK OS × LITTLE LION LEARNING", titleA: "Little adventures.", titleB: "Big discoveries.",
    hero: "Explore, play and truly understand. Discover a new way to learn through interactive stories, personalised AI companions and wonderful worlds of knowledge.",
    heroNote: "Learn in English and Chinese. Free lessons to explore.", heroCta: "Start Exploring", heroSecondary: "Discover How It Works",
    discover: "LEARNING ADVENTURES", discoverTitle: "A classroom without walls.",
    discoverText: "Step into Singapore's colourful streets, explore its stories and traditions, solve real-world challenges and discover how knowledge comes alive.",
    miniLabel: "PLAY HERE · 3 MIN", miniTitle: "The garden mystery", miniDesc: "Help Leo and Kiki follow clues in a city garden. Make three choices and see what you discover.",
    miniCta: "Play now", liveLabel: "PUBLISHED LESSON", liveTitle: "The Little Prince", liveDesc: "Explore a story about friendship and responsibility in an existing NarrativeOS interactive lesson.",
    liveCta: "Open lesson", liveNote: "This published lesson opens on the existing NarrativeOS player.",
    studioLabel: "LEARN ANYTHING WITH AI", studioTitle: "Your curiosity decides what comes next.", studioDesc: "Have a question? A tricky homework topic? Something you've always wanted to understand? Turn questions into a learning adventure.",
    studioCta: "Start My Own Adventure", companions: "Two little friends. Endless ways to learn.", leo: "Leo — The Little Adventurer", leoText: "Hello, explorer! I'm Leo. Let's step inside stories, bring ideas to life and discover amazing things together!",
    kiki: "Kiki — The Curious Thinker", kikiText: "Hi! I'm Kiki. Together, we'll connect ideas, solve puzzles and figure out how things really work.",
    parentsLabel: "FOR PARENTS", parentsTitle: "More than screen time. Meaningful learning time.",
    parentsText: "Little Lion Learning encourages curiosity, independent thinking and deeper understanding, in English or Chinese and at a comfortable pace.",
    parentBenefits: ["Learning with a purpose", "Personalised explanations", "English and Chinese, at your pace"],
    parentsCta: "Learn More for Parents", footer: "Little Lion Learning — Powered by curiosity.",
    companionDesc: "Every child learns differently. Meet Leo and Kiki, two curious companions who help children explore ideas, make connections and discover the joy of understanding.",
    leoCta: "Explore with Leo", kikiCta: "Learn with Kiki",
    featuredNext: "NEXT ADVENTURES", previewTag: "In development", chinatownTitle: "Leo's Chinatown Adventure", chinatownDesc: "Follow Leo through Singapore's Chinatown. Discover traditional shophouses, uncover cultural stories and complete exciting missions along the way.", chinatownTags: "Chinese Heritage · Language · Story Adventure",
    hawkerTitle: "Maths at the Hawker Centre", hawkerDesc: "Visit a Singapore hawker centre with Kiki. Choose your favourite food, count your money and master maths through everyday challenges.", hawkerTags: "Mathematics · Everyday Life · Interactive Challenges",
    philosophyLabel: "OUR LEARNING PHILOSOPHY", philosophyTitle: "Turn curiosity into understanding.", philosophyText: "Knowing the right answer is not the same as understanding it. Children learn best when they can explore, experiment, ask questions and discover meaning for themselves.", principles: ["Explore actively.", "Understand deeply.", "Grow confidently."],
    singaporeLabel: "MADE FOR SINGAPORE", singaporeTitle: "Rooted in Singapore. Open to the world.", singaporeText: "Inspired by Singapore's cultural heritage, everyday adventures and multilingual community, we bring familiar experiences into a new world of learning.", singaporeNote: "Local stories. Global knowledge. Personalised learning.",
    modes: ["Watch & Understand", "Play & Discover", "Connect & Think"], modeTexts: ["See difficult ideas come to life through visual explanations.", "Step into interactive stories and learn through meaningful choices.", "Explore how ideas fit together and build a clearer picture."], guidedPreview: "Guided preview · AI generation is coming later",
    membershipLabel: "MEMBERSHIP & COURSES", membershipTitle: "One little adventure can lead to a lifetime of learning.", membershipText: "Start with free adventures, explore specially designed learning collections, or discover a more personalised experience with Little Lion Plus.", planTitles: ["Free Explorer", "Course Collections", "Little Lion Plus"], planTexts: ["Start exploring for free.", "Discover interactive learning adventures.", "Your personal AI learning companion."], planNotes: ["Available now", "Coming soon", "Coming soon"],
    closingTitle: "Ready for your next big discovery?", closingText: "A wonderful world of knowledge is waiting for you. Let's explore it together!", closingCta: "Let's Get Started",
    back: "Back to explore", question: "CHALLENGE", next: "Next clue", finish: "See what we found", again: "Play again", correct: "Great thinking!", retry: "Try another clue.",
    completeTitle: "You solved the garden mystery!", completeText: "You observed, made a prediction and checked the evidence. That is how explorers learn.",
    studioIntro: "Where should we explore?", studioQuestion: "What are we curious about?", studioMake: "Create my quest", studioReset: "Make another quest",
    places: ["A city garden", "The beach", "A night market"], questions: ["What lives here?", "How does it work?", "What happens next?"],
    studioResult: "Leo spots something unusual. Kiki asks us to look closer. What clues could help us answer the question?", studioTip: "Your next step: draw one clue, ask someone what they think, then test your idea.",
    parentPoint1: "Explore together", parentPoint1Text: "Start with a short public activity and let your child choose the path.",
    parentPoint2: "Ask open questions", parentPoint2Text: "What did you notice? What might happen if we choose differently?",
    parentPoint3: "Built for a careful pilot", parentPoint3Text: "This preview uses sample activities. Accounts, payments and AI generation are not part of this pilot page yet.",
  },
  zh: {
    brandName: "小狮学园", brandSub: "LITTLE LION LEARNING",
    navExplore: "探索", navStudio: "故事工坊", navParents: "家长专区", start: "开始探索",
    eyebrow: "SPARK OS × LITTLE LION LEARNING", titleA: "小小探险，", titleB: "大大发现。",
    hero: "在探索中学习，在体验中理解。通过互动故事、个性化 AI 学习伙伴和充满想象力的知识世界，开启属于你的全新学习旅程。",
    heroNote: "支持中英双语学习，精选课程免费体验。", heroCta: "开始探索", heroSecondary: "了解学习方式",
    discover: "精品互动课程", discoverTitle: "没有围墙的知识课堂。",
    discoverText: "走进新加坡色彩缤纷的街道，探索文化与传统，解决真实生活中的挑战，发现知识原来也可以如此生动。",
    miniLabel: "站内体验 · 约 3 分钟", miniTitle: "花园里的谜题", miniDesc: "跟乐乐、知知在城市花园里寻找线索。做出三个选择，看看你能发现什么。",
    miniCta: "开始玩", liveLabel: "已发布课程", liveTitle: "小王子", liveDesc: "走进 NarrativeOS 现有互动课，探索关于友谊与责任的故事。",
    liveCta: "打开课程", liveNote: "这节已发布课程会在现有 NarrativeOS 播放器中打开。",
    studioLabel: "用 AI 学习任何你感兴趣的知识", studioTitle: "下一站，由你的好奇心决定。", studioDesc: "有一个想不明白的问题？遇到了难以理解的作业？还是突然对某个新知识产生了兴趣？从一个问题开始探索。",
    studioCta: "开启我的专属学习之旅", companions: "两个小伙伴，无限种学习可能。", leo: "乐乐 — 小探险家", leoText: "你好，小探险家！我是乐乐。让我们一起走进故事，让知识活起来，发现世界中的奇妙之处！",
    kiki: "知知 — 好奇的思考家", kikiText: "你好！我是知知。让我们连接知识、破解难题，一起弄懂事物背后的原理。",
    parentsLabel: "家长专区", parentsTitle: "不只是屏幕时间，更是有意义的学习时间。",
    parentsText: "小狮学园鼓励好奇心、独立思考和真正的理解，让孩子按自己的节奏进行中英双语学习。",
    parentBenefits: ["有明确目标的互动体验", "适应不同需要的讲解", "中英双语，按自己的节奏"],
    parentsCta: "家长了解更多", footer: "小狮学园，让好奇心驱动学习。",
    companionDesc: "每个孩子都有自己理解世界的方式。认识乐乐和知知，让两个充满好奇心的小伙伴陪伴孩子探索知识、建立联系，发现真正理解的快乐。",
    leoCta: "跟乐乐去探险", kikiCta: "跟知知学知识",
    featuredNext: "下一站 · 新加坡故事", previewTag: "内容制作中", chinatownTitle: "小狮子的牛车水奇遇记", chinatownDesc: "跟随乐乐走进新加坡牛车水，探索传统店屋，发现华族文化故事，在有趣的任务中认识历史与文化。", chinatownTags: "华族文化 · 华文学习 · 互动故事",
    hawkerTitle: "知知的熟食中心数学挑战", hawkerDesc: "和知知一起走进新加坡熟食中心，通过计算价格、付款和找零，在生活情境中理解数学。", hawkerTags: "数学学习 · 生活情境 · 互动挑战",
    philosophyLabel: "我们的教育理念", philosophyTitle: "让好奇心，成为真正的理解。", philosophyText: "知道正确答案，并不意味着真正理解知识。孩子最有意义的学习，来自亲身探索、主动提问、动手实践，以及自主发现知识背后的意义。", principles: ["主动探索。", "深入理解。", "自信成长。"],
    singaporeLabel: "为新加坡孩子打造", singaporeTitle: "扎根新加坡，探索更广阔的世界。", singaporeText: "受到新加坡文化、日常生活及多语言环境的启发，我们将孩子熟悉的场景转化为充满趣味的学习体验。", singaporeNote: "本地文化 · 全球知识 · 个性化学习",
    modes: ["看动画，懂知识", "玩中学，去探索", "连知识，学思考"], modeTexts: ["通过视觉化讲解，让抽象知识变得具体。", "进入互动故事，在探索与选择中理解知识。", "探索知识之间的联系，建立清晰的理解框架。"], guidedPreview: "引导式体验 · AI 生成即将接入",
    membershipLabel: "会员与课程方案", membershipTitle: "一次小小的探险，开启持续不断的学习旅程。", membershipText: "从免费互动课程开始，探索精心设计的学习内容，未来还可以通过 Little Lion Plus 获得个性化学习体验。", planTitles: ["免费探索", "精品课程包", "Little Lion Plus"], planTexts: ["免费体验，发现学习乐趣。", "探索精心设计的互动课程。", "属于你的个性化 AI 学习伙伴。"], planNotes: ["现在可体验", "即将推出", "即将推出"],
    closingTitle: "准备好迎接下一次大发现了吗？", closingText: "一个充满惊喜的知识世界，正在等待你的探索。让我们一起出发吧！", closingCta: "开启学习之旅",
    back: "返回探索", question: "探索任务", next: "下一条线索", finish: "看看发现", again: "再玩一次", correct: "想得真棒！", retry: "再看看其他线索。",
    completeTitle: "你解开了花园里的谜题！", completeText: "你观察、猜想，再用证据验证。探险家就是这样学习的。",
    studioIntro: "我们去哪里探索？", studioQuestion: "你想知道什么？", studioMake: "创造我的冒险", studioReset: "再创造一个",
    places: ["城市花园", "海边", "夜市"], questions: ["谁住在这里？", "它是怎样运作的？", "接下来会怎样？"],
    studioResult: "乐乐发现了不寻常的东西。知知邀请我们仔细观察。哪些线索能帮我们找到答案？", studioTip: "下一步：画下一条线索，问问身边人的想法，再试着验证。",
    parentPoint1: "一起探索", parentPoint1Text: "从一段公开的短活动开始，让孩子自己选择方向。",
    parentPoint2: "问开放的问题", parentPoint2Text: "你看到了什么？如果换一种选择，会发生什么？",
    parentPoint3: "谨慎试点", parentPoint3Text: "此页目前使用示例活动，账号、支付和 AI 生成尚未接入这个试点页面。",
  },
} as const;

const clues = {
  en: [
    { scene: "Leo finds tiny holes in a leaf. What should we do first?", options: ["Look closely at both sides of the leaf", "Guess that the wind made them", "Walk away"], answer: 0, why: "Careful observation gives us evidence before we guess." },
    { scene: "Kiki spots a caterpillar nearby. Which clue could tell us if it made the holes?", options: ["Its colour", "Fresh bite marks near where it sits", "The size of the garden"], answer: 1, why: "A clue near the caterpillar helps connect cause and effect." },
    { scene: "The caterpillar is eating. What might happen next?", options: ["The leaf will grow immediately", "The caterpillar may become a butterfly", "The garden will disappear"], answer: 1, why: "Caterpillars grow and change into butterflies or moths." },
  ],
  zh: [
    { scene: "乐乐发现叶子上有小洞。我们应该先做什么？", options: ["仔细看看叶子的两面", "猜是风吹出来的", "直接走开"], answer: 0, why: "先认真观察，才能找到证据。" },
    { scene: "知知在旁边发现一只毛毛虫。什么线索能说明小洞可能是它咬的？", options: ["毛毛虫的颜色", "它附近的新鲜咬痕", "花园的大小"], answer: 1, why: "毛毛虫附近的线索能帮助我们判断原因。" },
    { scene: "毛毛虫正在吃叶子。接下来可能发生什么？", options: ["叶子立刻长回来", "毛毛虫可能变成蝴蝶", "花园会消失"], answer: 1, why: "毛毛虫长大后会变成蝴蝶或飞蛾。" },
  ],
} as const;

function Character({ name, animated = false, hero = false, card = false }: { name: "Leo" | "Kiki"; animated?: boolean; hero?: boolean; card?: boolean }) {
  return (
    <span className={`${styles.character} ${hero ? styles.heroCharacter : ""} ${card ? styles.cardCharacter : ""} ${animated ? styles.characterActive : ""}`}>
      <Image className={styles.staticCharacter} src={`/little-lion/${name}-standee.png`} alt={name} width={360} height={460} unoptimized />
      {animated && <Image className={styles.animatedCharacter} src={`/little-lion/${name}-${name === "Leo" ? (card ? "wave" : "welcome") : "think"}.webp`} alt="" width={384} height={342} unoptimized />}
    </span>
  );
}

export default function LittleLionApp() {
  const [language, setLanguage] = useState<Language>("en");
  const [screen, setScreen] = useState<Screen>("home");
  const [activeCharacter, setActiveCharacter] = useState<"Leo" | "Kiki" | null>(null);
  const [activeCard, setActiveCard] = useState<"Leo" | "Kiki" | null>(null);
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [place, setPlace] = useState(0);
  const [question, setQuestion] = useState(0);
  const [storyReady, setStoryReady] = useState(false);
  const t = copy[language];
  const task = clues[language][step];
  const completed = step >= clues[language].length;

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.slice(1);
      setScreen(hash === "lesson" || hash === "studio" || hash === "parents" ? hash : "home");
    };
    const initialSync = window.setTimeout(() => {
      const saved = window.localStorage.getItem("little-lion-language");
      if (saved === "en" || saved === "zh") setLanguage(saved);
      syncHash();
    }, 0);
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.clearTimeout(initialSync);
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  function changeLanguage(next: Language) {
    setLanguage(next);
    window.localStorage.setItem("little-lion-language", next);
    document.documentElement.lang = next === "en" ? "en" : "zh-CN";
  }

  function navigate(next: Screen) {
    window.location.hash = next === "home" ? "" : next;
    setScreen(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function restartLesson() {
    setStep(0);
    setChoice(null);
    navigate("lesson");
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <button className={styles.brand} onClick={() => navigate("home")} aria-label="Little Lion Learning home">
          <span className={styles.brandMark}>✦</span><span>{t.brandName}<span className={styles.brandSub}>{t.brandSub}</span></span>
        </button>
        <nav className={styles.nav} aria-label="Little Lion Learning">
          <button onClick={() => navigate("home")} aria-current={screen === "home" ? "page" : undefined}>{t.navExplore}</button>
          <button onClick={() => navigate("studio")} aria-current={screen === "studio" ? "page" : undefined}>{t.navStudio}</button>
          <button onClick={() => navigate("parents")} aria-current={screen === "parents" ? "page" : undefined}>{t.navParents}</button>
        </nav>
        <div className={styles.headerActions}>
          <div className={styles.languageSwitch} aria-label="Language"><button className={language === "en" ? styles.activeLanguage : ""} onClick={() => changeLanguage("en")}>EN</button><button className={language === "zh" ? styles.activeLanguage : ""} onClick={() => changeLanguage("zh")}>中文</button></div>
          <button className={styles.headerCta} onClick={restartLesson}>{t.start} <span aria-hidden>↗</span></button>
        </div>
      </header>

      <main>
        {screen === "home" && <>
          <section className={styles.hero}>
            <div className={styles.heroCopy}><span className={styles.eyebrow}><span className={styles.sparkle}>✺</span> {t.eyebrow}</span><h1>{t.titleA}<br /><em>{t.titleB}</em></h1><p>{t.hero}</p><div className={styles.heroButtons}><button className={styles.primaryButton} onClick={restartLesson}>{t.heroCta} <span>↗</span></button><button className={styles.textButton} onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}>{t.heroSecondary} <span>↓</span></button></div><div className={styles.heroNote}><span>✦ ✦ ✦</span>{t.heroNote}</div></div>
            <div className={styles.heroArt}>
              <div className={styles.heroSun} />
              <svg className={styles.heroOrbit} viewBox="0 0 620 460" aria-hidden="true">
                <path id="little-lion-orbit" d="M310 36 C465 30 600 105 600 230 C600 355 465 430 310 424 C155 430 20 355 20 230 C20 105 155 30 310 36 Z" />
                <circle className={styles.orbitDot} r="7"><animateMotion dur="13s" repeatCount="indefinite"><mpath href="#little-lion-orbit" /></animateMotion></circle>
              </svg>
              <button type="button" className={`${styles.heroLeo} ${styles.heroCharacterButton}`} aria-label={language === "en" ? "See Leo celebrate" : "看乐乐开心地打招呼"} aria-pressed={activeCharacter === "Leo"} onPointerEnter={() => setActiveCharacter("Leo")} onPointerLeave={() => setActiveCharacter(null)} onFocus={() => setActiveCharacter("Leo")} onBlur={() => setActiveCharacter(null)} onClick={() => setActiveCharacter("Leo")}><Character name="Leo" hero animated={activeCharacter === "Leo"} /><span className={styles.heroReaction} aria-hidden="true">✦ ✧ ✦</span></button>
              <button type="button" className={`${styles.heroKiki} ${styles.heroCharacterButton}`} aria-label={language === "en" ? "See Kiki think" : "看知知认真思考"} aria-pressed={activeCharacter === "Kiki"} onPointerEnter={() => setActiveCharacter("Kiki")} onPointerLeave={() => setActiveCharacter(null)} onFocus={() => setActiveCharacter("Kiki")} onBlur={() => setActiveCharacter(null)} onClick={() => setActiveCharacter("Kiki")}><Character name="Kiki" hero animated={activeCharacter === "Kiki"} /><span className={styles.heroReaction} aria-hidden="true">? ✦</span></button>
              <span className={`${styles.floatingNote} ${styles.noteOne}`}>★</span><span className={`${styles.floatingNote} ${styles.noteTwo}`}>✳</span><div className={styles.artCaption}>LEO & KIKI · LEARNING COMPANIONS</div>
            </div>
          </section>
          <section className={styles.companions} id="companions">
            <div className={styles.sectionIntro}><span className={styles.eyebrow}>LEO & KIKI</span><h2>{t.companions}</h2><p>{t.companionDesc}</p></div>
            <div className={styles.companionGrid}>
              <article className={styles.companionCard}>
                <button type="button" className={`${styles.companionFigure} ${styles.companionLeo}`} aria-label={t.leoCta} aria-pressed={activeCard === "Leo"} onPointerEnter={() => setActiveCard("Leo")} onPointerLeave={() => setActiveCard(null)} onFocus={() => setActiveCard("Leo")} onBlur={() => setActiveCard(null)} onClick={() => setActiveCard("Leo")}><Character name="Leo" card animated={activeCard === "Leo"} /></button>
                <div className={styles.companionCopy}><h3>{t.leo}</h3><p>{t.leoText}</p><button onClick={restartLesson}>{t.leoCta} <span>↗</span></button></div>
              </article>
              <article className={styles.companionCard}>
                <button type="button" className={`${styles.companionFigure} ${styles.companionKiki}`} aria-label={t.kikiCta} aria-pressed={activeCard === "Kiki"} onPointerEnter={() => setActiveCard("Kiki")} onPointerLeave={() => setActiveCard(null)} onFocus={() => setActiveCard("Kiki")} onBlur={() => setActiveCard(null)} onClick={() => setActiveCard("Kiki")}><Character name="Kiki" card animated={activeCard === "Kiki"} /></button>
                <div className={styles.companionCopy}><h3>{t.kiki}</h3><p>{t.kikiText}</p><button onClick={() => navigate("studio")}>{t.kikiCta} <span>↗</span></button></div>
              </article>
            </div>
          </section>
          <section className={styles.adventures} id="adventures">
            <div className={styles.sectionIntro}><span className={styles.eyebrow}>{t.discover}</span><h2>{t.discoverTitle}</h2><p>{t.discoverText}</p></div>
            <div className={styles.cards}>
              <article className={`${styles.card} ${styles.cardMini}`}><div className={styles.cardVisual}><div className={styles.leaf}>✳</div><span className={styles.cardVisualSmall}>01 / EXPLORE</span></div><div className={styles.cardBody}><span className={styles.cardLabel}>{t.miniLabel}</span><h3>{t.miniTitle}</h3><p>{t.miniDesc}</p><button onClick={restartLesson}>{t.miniCta} <span>↗</span></button></div></article>
              <article className={`${styles.card} ${styles.cardLive}`}><div className={styles.cardVisual}><Image src="/cases/bg-b612.png" alt="The Little Prince course artwork" fill sizes="(max-width: 768px) 100vw, 50vw" className={styles.princeArt} /><span className={styles.cardVisualSmall}>02 / STORY</span></div><div className={styles.cardBody}><span className={styles.cardLabel}>{t.liveLabel}</span><h3>{t.liveTitle}</h3><p>{t.liveDesc}</p><a href={LIVE_LESSON} target="_blank" rel="noopener noreferrer">{t.liveCta} <span>↗</span></a><small>{t.liveNote}</small></div></article>
            </div>
            <div className={styles.upcomingHeading}><span className={styles.eyebrow}>{t.featuredNext}</span><span>{t.previewTag}</span></div>
            <div className={styles.upcomingGrid}>
              <article><span className={styles.upcomingIcon}>◈</span><div><h3>{t.chinatownTitle}</h3><p>{t.chinatownDesc}</p><small>{t.chinatownTags}</small></div></article>
              <article><span className={styles.upcomingIcon}>⌗</span><div><h3>{t.hawkerTitle}</h3><p>{t.hawkerDesc}</p><small>{t.hawkerTags}</small></div></article>
            </div>
          </section>
          <section className={styles.aiSection} id="how-it-works">
            <div className={styles.aiLead}><span className={styles.eyebrow}>{t.studioLabel}</span><h2>{t.studioTitle}</h2><p>{t.studioDesc}</p><div className={styles.aiAction}><button className={styles.primaryButton} onClick={() => navigate("studio")}>{t.studioCta} <span>↗</span></button><span>{t.guidedPreview}</span></div></div>
            <div className={styles.modeGrid}>{t.modes.map((mode, index) => <article key={mode}><span>0{index + 1}</span><h3>{mode}</h3><p>{t.modeTexts[index]}</p></article>)}</div>
          </section>
          <section className={styles.philosophySection}><div><span className={styles.eyebrow}>{t.philosophyLabel}</span><h2>{t.philosophyTitle}</h2><p>{t.philosophyText}</p></div><ol>{t.principles.map((principle, index) => <li key={principle}><span>0{index + 1}</span>{principle}</li>)}</ol></section>
          <section className={styles.singaporeSection}><div className={styles.singaporeArt} aria-hidden="true"><span>SG</span><i>✳</i><b>✦</b></div><div><span className={styles.eyebrow}>{t.singaporeLabel}</span><h2>{t.singaporeTitle}</h2><p>{t.singaporeText}</p><strong>{t.singaporeNote}</strong></div></section>
          <section className={styles.parentsBanner}><span className={styles.eyebrow}>{t.parentsLabel}</span><h2>{t.parentsTitle}</h2><p>{t.parentsText}</p><div className={styles.parentBenefits}>{t.parentBenefits.map((benefit, index) => <span key={benefit}><b>0{index + 1}</b>{benefit}</span>)}</div><button className={styles.textButton} onClick={() => navigate("parents")}>{t.parentsCta} <span>↗</span></button></section>
          <section className={styles.membershipSection}><div className={styles.sectionIntro}><span className={styles.eyebrow}>{t.membershipLabel}</span><h2>{t.membershipTitle}</h2><p>{t.membershipText}</p></div><div className={styles.planGrid}>{t.planTitles.map((title, index) => <article key={title}><span className={styles.planIcon}>{index === 0 ? "✳" : index === 1 ? "◈" : "✦"}</span><small>{t.planNotes[index]}</small><h3>{title}</h3><p>{t.planTexts[index]}</p>{index === 0 && <button onClick={restartLesson}>{t.heroCta} <span>↗</span></button>}</article>)}</div></section>
          <section className={styles.closingSection}><span>✦</span><h2>{t.closingTitle}</h2><p>{t.closingText}</p><button className={styles.primaryButton} onClick={restartLesson}>{t.closingCta} <span>↗</span></button></section>
        </>}

        {screen === "lesson" && <section className={styles.activity}><button className={styles.backButton} onClick={() => navigate("home")}>← {t.back}</button><div className={styles.activityPanel}><div className={styles.activityTop}><span className={styles.eyebrow}>{t.miniLabel}</span><span>{Math.min(step + 1, 3)} / 3</span></div><div className={styles.progress}><span style={{ width: `${completed ? 100 : ((step + 1) / 3) * 100}%` }} /></div>{completed ? <div className={styles.activityComplete}><div className={styles.completeStar}>★</div><h1>{t.completeTitle}</h1><p>{t.completeText}</p><button className={styles.primaryButton} onClick={restartLesson}>{t.again} ↺</button></div> : <div className={styles.lessonGrid}><div className={styles.lessonIllustration}><Character name={step === 1 ? "Kiki" : "Leo"} /><span className={styles.lessonLeaf}>✳</span></div><div className={styles.lessonContent}><span className={styles.eyebrow}>{t.question} {step + 1}</span><h1>{task.scene}</h1><div className={styles.options}>{task.options.map((option, index) => <button key={option} className={choice === index ? styles.selectedOption : ""} onClick={() => setChoice(index)}><span>{String.fromCharCode(65 + index)}</span>{option}</button>)}</div>{choice !== null && <div className={`${styles.feedback} ${choice === task.answer ? styles.correct : ""}`} role="status"><strong>{choice === task.answer ? t.correct : t.retry}</strong><span>{choice === task.answer ? task.why : ""}</span></div>}<button className={styles.primaryButton} disabled={choice !== task.answer} onClick={() => { setStep(step + 1); setChoice(null); }}>{step === 2 ? t.finish : t.next} <span>→</span></button></div></div>}</div></section>}

        {screen === "studio" && <section className={styles.activity}><button className={styles.backButton} onClick={() => navigate("home")}>← {t.back}</button><div className={`${styles.activityPanel} ${styles.studioPanel}`}><div className={styles.studioHeading}><span className={styles.eyebrow}>{t.studioLabel}</span><h1>{t.studioTitle}</h1><p>{t.studioDesc}</p></div><div className={styles.studioGrid}><div><h2>01 · {t.studioIntro}</h2><div className={styles.chips}>{t.places.map((item, index) => <button key={item} className={place === index ? styles.activeChip : ""} onClick={() => { setPlace(index); setStoryReady(false); }}>{item}</button>)}</div></div><div><h2>02 · {t.studioQuestion}</h2><div className={styles.chips}>{t.questions.map((item, index) => <button key={item} className={question === index ? styles.activeChip : ""} onClick={() => { setQuestion(index); setStoryReady(false); }}>{item}</button>)}</div></div></div><button className={styles.primaryButton} onClick={() => setStoryReady(!storyReady)}>{storyReady ? t.studioReset : t.studioMake} <span>✦</span></button>{storyReady && <div className={styles.storyResult} role="status"><span className={styles.eyebrow}>LEO & KIKI&apos;S QUEST</span><h2>{t.places[place]} · {t.questions[question]}</h2><p>{t.studioResult}</p><div>{t.studioTip}</div></div>}</div></section>}

        {screen === "parents" && <section className={styles.activity}><button className={styles.backButton} onClick={() => navigate("home")}>← {t.back}</button><div className={`${styles.activityPanel} ${styles.parentsPanel}`}><span className={styles.eyebrow}>{t.parentsLabel}</span><h1>{t.parentsTitle}</h1><p className={styles.parentsLead}>{t.parentsText}</p><div className={styles.parentPoints}><article><span>01</span><h2>{t.parentPoint1}</h2><p>{t.parentPoint1Text}</p></article><article><span>02</span><h2>{t.parentPoint2}</h2><p>{t.parentPoint2Text}</p></article><article><span>03</span><h2>{t.parentPoint3}</h2><p>{t.parentPoint3Text}</p></article></div><button className={styles.primaryButton} onClick={restartLesson}>{t.heroCta} <span>↗</span></button></div></section>}
      </main>
      <footer className={styles.footer}><span>{t.brandName}<b>{t.brandSub}</b></span><p>{t.footer}</p><span>© {new Date().getFullYear()} NarrativeOS</span></footer>
    </div>
  );
}
