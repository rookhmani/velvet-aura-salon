import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ImageSlot, usePageMeta } from './ui.jsx';
import { services, faqs } from './data/site.js';

const Book = () => <Link to="/contact" className="btn">Book a Visit</Link>;

function Hero({ title, text, image }) {
  return (
    <section className="wrap grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
      <div>
        <h1 className="text-[clamp(3rem,8vw,6.5rem)]">{title}</h1>
        <p className="my-6 max-w-md text-lg">{text}</p>
        <Book />
      </div>
      <div className="mx-auto w-full max-w-md">
        <ImageSlot name={image} alt={`${title} (concept imagery)`} ratio="4/5" arch eager />
      </div>
    </section>
  );
}

function Planner() {
  const [picked, setPicked] = useState([]);
  const options = services.map((s) => s.items[0]);
  const chosen = options.filter((o) => picked.includes(o.title));
  const toggle = (t) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));
  return (
    <section className="bg-plum py-20 text-ivory">
      <div className="wrap">
        <h2 className="mb-8 text-4xl">Build your visit</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {options.map((o) => (
            <label key={o.title} className="flex min-h-[44px] items-center gap-3 rounded-2xl border border-rose p-4">
              <input type="checkbox" checked={picked.includes(o.title)} onChange={() => toggle(o.title)} />
              {o.title} (₹{o.price})
            </label>
          ))}
        </div>
        <p className="mt-6 text-xl" aria-live="polite">
          Sample total: {chosen.reduce((n, o) => n + o.mins, 0)} min, ₹{chosen.reduce((n, o) => n + o.price, 0)}
        </p>
      </div>
    </section>
  );
}

export function Home() {
  usePageMeta('Beauty, unhurried', 'A concept salon and spa website by MANI10X.');
  return (
    <>
      <Hero title="Beauty, unhurried." text="A calm space for hair, skin, nails and quiet hours. Arrive as you are and take your time." image="home-hero" />
      <section className="bg-blush py-20">
        <div className="wrap grid items-center gap-10 md:grid-cols-2">
          <ImageSlot name="home-welcome" alt="A warm welcome at reception" />
          <div>
            <h2 className="text-4xl">Come in and slow down</h2>
            <p className="mt-4">We picture a salon where every visit starts with a conversation, and nobody rushes you out of the chair.</p>
          </div>
        </div>
      </section>
      <section className="wrap py-20">
        <h2 className="mb-10 text-4xl">The Velvet Aura visit</h2>
        <ol className="grid gap-6 md:grid-cols-4">
          {[['Arrive', 'Settle in with a quiet moment.'], ['Consult', 'Tell us what you would like.'], ['Treat', 'Relax while we work.'], ['Finish', 'Leave with simple care tips.']].map(([t, d], i) => (
            <li key={t} className="border-t border-rose pt-4">
              <h3 className="text-2xl">{i + 1}. {t}</h3>
              <p className="mt-2">{d}</p>
            </li>
          ))}
        </ol>
      </section>
      <Planner />
      <section className="wrap max-w-3xl py-20">
        <h2 className="mb-8 text-4xl">Questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q} className="border-b border-champagne py-4">
            <summary className="min-h-[44px] cursor-pointer font-semibold">{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}

export function Services() {
  usePageMeta('Services', 'Sample salon and spa services with sample pricing.');
  const [filter, setFilter] = useState('all');
  return (
    <>
      <Hero title="Our services" text="Six categories, each with sample durations and sample pricing." image="services-hero" />
      <div className="wrap flex flex-wrap gap-2" role="group" aria-label="Filter services">
        {['all', ...services.map((s) => s.slug)].map((key) => (
          <button key={key} onClick={() => setFilter(key)} aria-pressed={filter === key} className={`min-h-[44px] rounded-full border border-rose px-5 capitalize ${filter === key ? 'bg-plum text-white' : ''}`}>
            {key}
          </button>
        ))}
      </div>
      {services.filter((s) => filter === 'all' || s.slug === filter).map((s, i) => (
        <section key={s.slug} className="wrap grid items-center gap-10 py-16 md:grid-cols-2">
          <div className={i % 2 ? 'md:order-2' : ''}>
            <ImageSlot name={s.slug} alt={`${s.name} service`} />
          </div>
          <div>
            <h2 className="text-4xl">{s.name}</h2>
            <p className="my-4">{s.blurb}</p>
            <table className="mb-6 w-full text-left">
              <caption className="text-left text-sm text-deeprose">Sample pricing</caption>
              <tbody>
                {s.items.map((t) => (
                  <tr key={t.title} className="border-b border-champagne">
                    <th scope="row" className="py-3 font-medium">{t.title}</th>
                    <td>{t.mins} min</td>
                    <td className="text-right">₹{t.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link className="btn" to={`/contact?service=${s.slug}`}>Book this</Link>
          </div>
        </section>
      ))}
    </>
  );
}

const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

export function Contact() {
  usePageMeta('Book a Visit', 'Demo booking form for the Velvet Aura concept site.');
  const [params] = useSearchParams();
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  async function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    if (data.company) return;
    const found = {};
    if (!data.name.trim()) found.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(data.email)) found.email = 'Enter a valid email.';
    if (!/^\+?\d{8,15}$/.test(data.phone.replace(/[\s()-]/g, ''))) found.phone = 'Enter 8 to 15 digits.';
    if (!data.service) found.service = 'Choose a service.';
    if (!data.date || data.date < today()) found.date = 'Choose today or a later date.';
    setErrors(found);
    setStatus('');
    if (Object.keys(found).length) return;
    const url = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;
    if (!url) return setStatus('Not sent: no form service is connected to this demo yet.');
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      setStatus(res.ok ? 'Request sent.' : 'Could not send. Please try again.');
    } catch {
      setStatus('Could not send. Check your connection and try again.');
    }
  }

  const field = (name, label, control) => (
    <label className="block">
      {label}
      {control({ name, className: 'field', 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `${name}-error` : undefined })}
      {errors[name] && <span id={`${name}-error`} className="text-sm text-deeprose">{errors[name]}</span>}
    </label>
  );

  return (
    <>
      <Hero title="Book a visit" text="123 Sample Street, Your City. Sample hours: every day, 10 am to 8 pm." image="contact-hero" />
      <form onSubmit={submit} noValidate className="wrap grid max-w-3xl gap-4 pb-24 sm:grid-cols-2">
        {field('name', 'Name', (p) => <input {...p} />)}
        {field('email', 'Email', (p) => <input type="email" {...p} />)}
        {field('phone', 'Phone', (p) => <input type="tel" {...p} />)}
        {field('service', 'Service', (p) => (
          <select {...p} defaultValue={params.get('service') || ''}>
            <option value="">Select</option>
            {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
          </select>
        ))}
        {field('date', 'Preferred date', (p) => <input type="date" min={today()} defaultValue={params.get('date') || ''} {...p} />)}
        {field('time', 'Preferred time', (p) => (
          <select {...p} defaultValue={params.get('time') || 'Morning'}>
            <option>Morning</option><option>Afternoon</option><option>Evening</option>
          </select>
        ))}
        <div className="sm:col-span-2">{field('message', 'Message', (p) => <textarea rows="4" {...p} />)}</div>
        <input name="company" tabIndex="-1" autoComplete="off" className="hidden" aria-hidden="true" />
        <button className="btn justify-center sm:col-span-2">Send request</button>
        <p role="status" className="sm:col-span-2">{status}</p>
      </form>
    </>
  );
}

export function NotFound() {
  usePageMeta('Page not found', 'This page does not exist.');
  return (
    <section className="wrap py-32 text-center">
      <h1 className="mb-6 text-5xl">This page slipped out for a blow-dry.</h1>
      <Link to="/" className="btn">Back home</Link>
    </section>
  );
}
