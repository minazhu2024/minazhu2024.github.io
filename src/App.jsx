import ColorBends from './components/ColorBends/ColorBends.jsx';
import SplitText from './components/SplitText/SplitText.jsx';

const filters = ['全部 (18)', '网页', 'UI', '前端', '摄影', '其他'];

const projects = [
  {
    category: 'Web',
    index: '018',
    title: 'MINA UI Component Library',
    description: '个人开源组件库',
    featured: true,
    visual: 'browser',
  },
  {
    category: 'UI',
    index: '017',
    title: 'Travel Story App',
    description: '旅行社交应用界面设计',
    visual: 'phone',
  },
  {
    category: 'Web',
    index: '016',
    title: 'Minimalist Portfolio Theme',
    description: '极简风作品集主题开发',
    visual: 'panel',
  },
];

function App() {
  return (
    <div className="page">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Mina home">
          <span className="logo">M</span>
          <span className="badge">DESIGN</span>
          <span className="magic">Magic Click!</span>
        </a>

        <nav className="nav" aria-label="Primary navigation">
          <a className="active" href="#home">
            首页
          </a>
          <a href="#projects">作品</a>
          <a href="#about">关于</a>
          <a href="#notes">博客 ↗</a>
          <span className="theme-toggle" aria-label="Theme toggle">
            <span>☀️</span>
          </span>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <ColorBends
            className="hero-bends"
            colors={['#ff5c7a', '#8a5cff', '#00ffd1']}
            rotation={90}
            speed={0.2}
            scale={1}
            frequency={1}
            warpStrength={1}
            mouseInfluence={1}
            noise={0.15}
            parallax={0.5}
            iterations={1}
            intensity={1.5}
            bandWidth={6}
            transparent
            autoRotate={0}
            color="#A855F7"
          />

          <div className="float compass" aria-hidden="true">
            ◉
          </div>
          <div className="float rocket" aria-hidden="true">
            🚀
          </div>
          <div className="float coffee" aria-hidden="true">
            ☕
          </div>
          <div className="float chip" aria-hidden="true">
            ⌘
          </div>
          <span className="trail one" aria-hidden="true" />
          <span className="trail two" aria-hidden="true" />

          <div className="hero-content">
            <span className="eyebrow">PORTFOLIO</span>
            <SplitText
              tag="h1"
              text="HI HERE IS MINA"
              className="hero-title"
              delay={80}
              duration={0.9}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 70, rotateX: -45, filter: 'blur(8px)' }}
              to={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
            />
            <p className="intro">
              我是Mina，一个喜欢折腾的AI产品经理，目前主要专注在B端SaaS产品的智能化落地，
              自我定位方向是 AI-Native PM。平时也研究研究大模型（LLM）的应用层架构，
              也有还算丰富的复杂业务系统设计经验。在这里了解我的部分项目案例，
              或者阅读我的一些产品思考和笔记...
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#contact">
                联系我
              </a>
              <a className="button secondary" href="#projects">
                查看作品
              </a>
            </div>
            <div className="socials" aria-label="Social links">
              <span>◎</span>
              <span>&lt;&gt;</span>
              <span>⌁</span>
              <span>Be</span>
              <span>RSS</span>
            </div>
          </div>
        </section>

        <div className="filters" aria-label="Project filters">
          {filters.map((filter, index) => (
            <button className={`filter ${index === 0 ? 'active' : ''}`} key={filter}>
              {filter}
            </button>
          ))}
        </div>

        <section className="section" id="projects">
          <div className="project-grid">
            {projects.map(project => (
              <article className="project" key={project.index}>
                <div className="meta">
                  <span>- {project.category} -</span>
                  <span>({project.index})</span>
                </div>
                <div className={`visual ${project.visual}`}>
                  <div className={`${project.visual}-card`} aria-hidden="true" />
                </div>
                <div className="project-info">
                  <div>
                    <h3 className="project-title">
                      {project.featured && <span className="tag">推荐</span>}
                      {project.title}
                    </h3>
                    <p className="project-desc">{project.description}</p>
                  </div>
                  <a className="arrow" href="#" aria-label="Open project">
                    ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-head">
            <div>
              <div className="section-label">About</div>
              <h2>关于 Mina</h2>
            </div>
          </div>
          <div className="info-grid">
            <div className="info-panel">
              <p>
                Mina 关注 AI 产品策略、B2B SaaS 工作流和复杂业务系统设计之间的交叉地带。
                她希望把大语言模型能力转化成真正可落地、可解释、可持续迭代的产品体验。
              </p>
              <div className="chips">
                <span className="chip-pill">AI-Native PM</span>
                <span className="chip-pill">B2B SaaS</span>
                <span className="chip-pill">LLM Applications</span>
              </div>
            </div>
            <div className="info-panel" id="contact">
              <div className="section-label">Contact</div>
              <div className="contact-list">
                <a className="contact-item" href="#">
                  <span>WeChat</span>
                  <span>↗</span>
                </a>
                <a className="contact-item" href="#">
                  <span>GitHub</span>
                  <span>↗</span>
                </a>
                <a className="contact-item" href="#">
                  <span>小红书</span>
                  <span>↗</span>
                </a>
                <a className="contact-item" href="#">
                  <span>Email</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="notes">© 2026 MINA / AI PRODUCT PORTFOLIO</footer>
    </div>
  );
}

export default App;
