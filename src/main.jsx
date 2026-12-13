/* App entry — bundled by Vite.
   React / ReactDOM / the design-system are already on `window` (vendored classic
   scripts in index.html). The section files below assign their components to
   `window`; we import them in order for their side effects, then render. */
import '../styles.css';
import './sections/Sections1.jsx';
import './sections/Sections2.jsx';
import './sections/Sections3.jsx';
import './sections/Sections4.jsx';
import './sections/Work.jsx';
import './sections/Home.jsx';
import './sections/Local.jsx';
import { WaitlistModal } from './waitlist.jsx';

const {
  Header, Hero, Steps, Services, WhyHongix, Pricing, Faq, BookCall, Footer, WorkShowcase,
  ExperienceStrip, SelectedWork, MeetGitta, Teardown,
} = window;

const TEARDOWN = 'Free design teardown';

// NOTE: TrustBar (stats) and Testimonials are intentionally not rendered yet —
// no track record / real testimonials to show. The components are kept in the
// section files; re-enable them below when we have real numbers and quotes.

function App() {
  const [waitlist, setWaitlist] = React.useState({ open: false, plan: null });

  const onNav = (id, arg) => {
    if (id === 'waitlist' || id === 'teardown') {
      setWaitlist({ open: true, plan: id === 'teardown' ? TEARDOWN : arg || null });
      return;
    }
    const el = document.getElementById(id === 'top' ? 'top' : id);
    if (el) window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 80, behavior: 'smooth' });
  };

  // Arriving from /work via /#call etc.: the browser's own jump fires before React
  // has rendered the section, so scroll once mounted (with the header offset).
  // Also marks the page as rendered for the build-time prerender (prerender.mjs).
  React.useEffect(() => {
    document.documentElement.dataset.rendered = 'landing';
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) requestAnimationFrame(() => onNav(id));
  }, []);

  return (
    <React.Fragment>
      <Header onNav={onNav} />
      <main>
        {/* Order: promise → proof → person → free first step → how → what (with who it's for) → why it's safe → pricing.
            TrustBar (stats) and Testimonials stay off until there are real numbers and quotes. */}
        <Hero onNav={onNav} />
        <ExperienceStrip />
        <SelectedWork />
        <MeetGitta onNav={onNav} />
        <Teardown onNav={onNav} />
        <Steps />
        <Services />
        <WhyHongix />
        <Pricing onNav={onNav} />
        <Faq />
        <BookCall onNav={onNav} />
      </main>
      <Footer onNav={onNav} />
      <WaitlistModal open={waitlist.open} plan={waitlist.plan} onClose={() => setWaitlist({ open: false, plan: null })} />
    </React.Fragment>
  );
}

/* The /work product-design page — same Header/Footer/modal as the landing,
   with cross-page nav (in-page anchors live on the landing). */
function WorkPage() {
  const [waitlist, setWaitlist] = React.useState({ open: false, plan: null });
  const onNav = (id, arg) => {
    if (id === 'waitlist' || id === 'teardown') { setWaitlist({ open: true, plan: id === 'teardown' ? TEARDOWN : arg || null }); return; }
    window.location.href = '/#' + (id === 'top' ? 'top' : id);
  };
  React.useEffect(() => { document.documentElement.dataset.rendered = 'work'; }, []);
  return (
    <React.Fragment>
      <Header onNav={onNav} />
      <main>
        <WorkShowcase onNav={onNav} />
      </main>
      <Footer onNav={onNav} />
      <WaitlistModal open={waitlist.open} plan={waitlist.plan} onClose={() => setWaitlist({ open: false, plan: null })} />
    </React.Fragment>
  );
}

const route = window.location.pathname.replace(/\/+$/, '') || '/';
ReactDOM.createRoot(document.getElementById('root')).render(
  route === '/work' ? <WorkPage /> : route === '/grande-prairie' ? <window.LocalPage /> : <App />
);
