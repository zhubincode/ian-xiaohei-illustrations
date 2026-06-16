import boyImage from "../assets/xiaohei-boy-cutout.png";
import qrImage from "../assets/ian-wechat-qr.jpg";

const topics = [
  {
    title: "AI 入门",
    description: "把看起来很复杂的 AI 概念，拆成人人都能跟上的第一步。",
  },
  {
    title: "效率方法",
    description: "从工具到习惯，帮你更轻松地组织信息、安排动作、完成输出。",
  },
  {
    title: "有趣新知识",
    description: "把那些值得知道、但不该讲得无聊的新东西，讲得更好懂。",
  },
];

const traits = [
  "讲得清楚",
  "不装深奥",
  "有耐心",
  "带一点少年感",
];

const highlights = [
  "每次只讲清一个点",
  "先理解，再解释",
  "适合普通粉丝持续关注",
];

function App() {
  return (
    <div className="page-shell">
      <div className="page-glow page-glow-left" aria-hidden="true" />
      <div className="page-glow page-glow-right" aria-hidden="true" />

      <header className="topbar">
        <div className="brand-mark">
          <span className="brand-dot" />
          小黑的知识星球
        </div>
        <a className="topbar-link" href="#follow">
          关注更新
        </a>
      </header>

      <main>
        <section className="hero section-block">
          <div className="hero-copy">
            <p className="eyebrow">Knowledge Boy IP</p>
            <h1>把复杂知识，讲成你愿意看下去的样子。</h1>
            <p className="hero-text">
              这是一个会讲 AI、效率和新知识的少年角色。不是冷冰冰的工具，更像一个先理解、再讲给你听的知识伙伴。
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#about">
                先认识他
              </a>
              <a className="secondary-button" href="#topics">
                看看讲什么
              </a>
            </div>

            <ul className="highlight-list" aria-label="角色亮点">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="hero-visual">
            <div className="hero-card hero-card-top">
              <span>AI 入门</span>
              <strong>讲得清楚</strong>
            </div>
            <div className="hero-card hero-card-bottom">
              <span>效率方法</span>
              <strong>记得住</strong>
            </div>
            <div className="portrait-frame">
              <img src={boyImage} alt="知识型少年 IP 头像" />
            </div>
          </div>
        </section>

        <section className="section-block info-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">About Him</p>
            <h2>他不是在卖弄知识，而是在帮你把难懂的东西听明白。</h2>
          </div>

          <div className="about-grid">
            <article className="content-panel">
              <p>
                他不是客服口吻的 AI，也不是一本正经站着讲课的老师。他更像一个会先把问题消化掉，再用你愿意看下去的方式讲出来的少年伙伴。
              </p>
              <p>
                如果某个概念太绕，他会拆开讲。如果一个方法太空，他会补上动作。如果新知识太杂，他会先帮你理出顺序。
              </p>
            </article>

            <aside className="quote-panel">
              <p>“先理解，再解释。先讲清，再讲多。”</p>
            </aside>
          </div>
        </section>

        <section className="section-block info-section" id="topics">
          <div className="section-heading">
            <p className="eyebrow">What He Shares</p>
            <h2>未来的内容，会稳定围绕这三类展开。</h2>
          </div>

          <div className="topic-grid">
            {topics.map((topic) => (
              <article className="topic-card" key={topic.title}>
                <span className="topic-pill">{topic.title}</span>
                <p>{topic.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block info-section">
          <div className="section-heading">
            <p className="eyebrow">Why Fans Stay</p>
            <h2>比起“懂很多”，这个角色更重要的是“讲得让人想继续看”。</h2>
          </div>

          <div className="traits-layout">
            <div className="traits-copy">
              <p>
                他的人设重点不是全能，而是稳定、亲切、好懂。对普通粉丝来说，这种可持续的解释感，比一次性的信息轰炸更有黏性。
              </p>
            </div>

            <ul className="traits-grid" aria-label="角色特点">
              {traits.map((trait) => (
                <li key={trait}>{trait}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-block follow-section" id="follow">
          <div className="section-heading">
            <p className="eyebrow">Follow Updates</p>
            <h2>站点是起点，后面的更新会继续补上。</h2>
          </div>

          <div className="follow-panel">
            <div className="follow-copy">
              <p>
                现在先把这个知识型 IP 的首页立起来。后续会继续补内容封面、角色姿态、栏目入口和更多可追踪的更新渠道。
              </p>
              <p className="follow-status">当前状态：官网首发版准备中</p>
            </div>

            <div className="qr-card">
              <img src={qrImage} alt="微信二维码" />
              <p>扫码或保存二维码，先接住后续更新。</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
