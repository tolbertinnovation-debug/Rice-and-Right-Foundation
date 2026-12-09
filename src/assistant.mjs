// Builds the knowledge base for the on-site assistant ("Ask RRF") from the
// same content files as the website, so answers stay in step with the pages.
// Output: dist/assets/data/assistant.json, loaded by assets/js/assistant.js.

const faqA = (faq, start) => (faq.find((f) => f.q.toLowerCase().startsWith(start.toLowerCase())) || {}).a || '';
const list = (items) => items.map((t) => `• ${t}`).join('\n');

export function buildAssistant({ site, programmes, impact, stories, partners, events, resources, faq }) {
  const years = new Date().getFullYear() - site.founded;
  const main = programmes.filter((p) => p.kind === 'programme');
  const cross = programmes.filter((p) => p.kind === 'cross');
  const momoReady = site.donate.orange.number && !/confirm/i.test(site.donate.orange.number);
  const story = (slug) => stories.find((s) => s.slug === slug);
  const nl = story('new-liberty-gold-mine-icm');

  const progKeys = {
    'land-governance': ['land governance', 'land title', 'land rights', 'customary land', 'deed', 'tenure', 'boundary', 'land law', 'land formalisation', 'formalization', 'title'],
    'natural-resources': ['natural resources', 'forest', 'forestry', 'mining', 'mineral', 'carbon', 'concession', 'oil palm', 'palm oil', 'logging', 'extractive', 'environment', 'climate'],
    'agriculture-food-security': ['agriculture', 'farming', 'farm', 'farmer', 'food', 'food security', 'rice', 'crops', 'livelihood', 'income'],
    'women-empowerment': ['women', 'woman', 'gender', 'girls', 'girl', 'sgbv', 'gender based violence', 'female', 'empowerment of women'],
    'human-rights': ['human rights', 'rights violation', 'abuse', 'violated', 'rights education', 'justice'],
    'community-empowerment': ['community empowerment', 'empower', 'community organising', 'community organizing', 'cbo', 'community structures', 'participation'],
  };

  const intents = [
    { id: 'greet', keys: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'greetings'],
      a: `Hello! I'm the RRF assistant. I can tell you about our work, how to donate or volunteer, and how to reach our team. What would you like to know?`,
      follow: ['What does RRF do?', 'How can I donate?', 'Contact details'] },
    { id: 'thanks', keys: ['thank', 'thanks', 'thank you', 'appreciate', 'great', 'ok thanks'],
      a: `You're welcome! Is there anything else you'd like to know about ${site.short}?`, follow: ['Our programmes', 'Get involved', 'Contact details'] },
    { id: 'about', keys: ['what is rrf', 'what does rrf do', 'what do you do', 'about rrf', 'about you', 'who are you', 'organisation', 'organization', 'foundation', 'ngo', 'rrf'],
      a: faqA(faq, 'What does'), links: [['About RRF', 'about.html'], ['Our programmes', 'programmes.html']], follow: ['Our programmes', 'Where do you work?', 'Our impact'] },
    { id: 'name', keys: ['why rights and rice', 'name', 'meaning', 'why rice', 'rights and rice'],
      a: faqA(faq, 'Why'), links: [['Our story', 'about.html']] },
    { id: 'history', keys: ['founded', 'history', 'since when', 'how long', 'started', 'start', 'established', 'when', 'old', 'year'],
      a: `${site.name} was founded in ${site.foundedLabel}. For ${years} years we have worked with Liberia's communities on land rights, natural resources and livelihoods, from village level to national policy.`,
      links: [['Our story', 'about.html']], follow: ['Our impact', 'Who leads RRF?'] },
    { id: 'mission', keys: ['mission', 'vision', 'values', 'objective', 'goal', 'aim', 'purpose', 'believe', 'respect', 'equity'],
      a: `Vision: ${site.vision}\n\nMission: ${site.mission}\n\nOur core values are ${site.values.map((v) => v.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`,
      links: [['About RRF', 'about.html']] },
    { id: 'programmes', keys: ['programme', 'programmes', 'program', 'programs', 'projects', 'project', 'focus', 'areas of work', 'what work', 'your work', 'activities', 'sectors'],
      a: `RRF has three programmes:\n${list(main.map((p) => `${p.title}: ${p.summary}`))}\n\nAcross all our work we focus on ${cross.map((p) => p.title).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`,
      links: [['All programmes', 'programmes.html']], follow: main.map((p) => p.title) },
    ...programmes.map((p) => ({ id: `prog-${p.slug}`, keys: [p.title.toLowerCase(), ...(progKeys[p.slug] || [])],
      a: `${p.title}: ${p.summary}${p.points?.length ? `\n\nThis includes:\n${list(p.points.slice(0, 4))}` : ''}`,
      links: [[`Read about ${p.title}`, `programmes.html#${p.slug}`]], follow: ['Our impact', 'Get involved'] })),
    { id: 'where', keys: ['where do you work', 'where do you operate', 'where are you active', 'which county', 'county', 'counties', 'location', 'locations', 'which areas', 'operate', 'lofa', 'nimba', 'bong', 'grand cape mount', 'liberia'],
      a: `${faqA(faq, 'Where')}\n\n${list(impact.areas.map((r) => `${r.name}: ${r.text}`))}`, links: [['Our impact', 'impact.html']] },
    { id: 'registered', keys: ['registered', 'registration', 'legal', 'legit', 'legitimate', 'licensed', 'accredited', 'official'],
      a: faqA(faq, 'Is RRF'), links: [['About RRF', 'about.html']] },
    { id: 'donate', keys: ['donate', 'donation', 'give', 'giving', 'money', 'contribute', 'support', 'fund', 'mobile money', 'momo', 'orange money', 'mtn', 'pay', 'payment', 'card', 'paypal', 'bank'],
      a: `Thank you for wanting to help! You can give from anywhere:\n• In Liberia: Orange Money or MTN Mobile Money.${momoReady ? '' : ' Message us on WhatsApp and we will send you the number right away.'}\n• Abroad: card/PayPal or bank transfer for institutions.\n\n${site.donate.bank}`,
      links: [['Go to the Donate page', 'donate.html'], ['Get the MoMo number on WhatsApp', `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hello RRF, please send me your Mobile Money number for a donation.')}`]],
      follow: ['How is my donation used?'] },
    { id: 'use', keys: ['donation used', 'donation be used', 'how is my donation', 'used', 'use my donation', 'spend', 'spent', 'accountability', 'transparent', 'transparency', 'where does the money go', 'receipt'],
      a: faqA(faq, 'How will'), links: [['Donate', 'donate.html']] },
    { id: 'volunteer', keys: ['get involved', 'volunteer', 'volunteering', 'intern', 'internship', 'help out', 'join you', 'skills', 'student'],
      a: faqA(faq, 'Can I volunteer'), links: [['Volunteer form', 'get-involved.html#volunteer']] },
    { id: 'jobs', keys: ['job', 'jobs', 'career', 'careers', 'vacancy', 'vacancies', 'hiring', 'employment', 'work for you', 'work with you', 'cv', 'recruit'],
      a: `We post vacancies, internships and volunteer roles on our Get Involved page. If nothing is open, you are welcome to send your CV and a short cover letter to ${site.email}; we keep it on file.`,
      links: [['Careers', 'get-involved.html#careers']] },
    { id: 'partner', keys: ['partner with', 'partnership', 'collaborate', 'collaboration', 'cooperate', 'work together', 'my organisation', 'my organization', 'investor', 'invest'],
      a: faqA(faq, 'How can my'), links: [['Partner with us', 'get-involved.html#partner'], ['Contact us', 'contact.html']] },
    { id: 'partners', keys: ['partners', 'donors', 'funders', 'who funds', 'funded by', 'supporters', 'sponsors', 'eu', 'usaid', 'fao', 'un women', 'welthungerhilfe', 'osiwa', 'ilc', 'rri', 'bmz', 'land authority', 'lla', 'ministry of agriculture', 'forestry development authority', 'fda', 'epa', 'government'],
      a: `Our sponsors:\n${list(partners.filter((p) => p.type === 'Sponsor').map((p) => p.name))}\n\nOur partners:\n${list(partners.filter((p) => p.type === 'Partner').map((p) => p.name))}`, links: [['Our partners', 'partners.html']] },
    { id: 'impact', keys: ['impact', 'achieve', 'achieved', 'achievement', 'achievements', 'accomplish', 'results', 'success', 'accomplished', 'laws', 'law', 'policies', 'policy', 'changed', 'difference'],
      a: `Some of the national laws and policies RRF helped shape:\n${list(impact.policies.map((p) => p.title))}\n\nWe also support communities in Lofa, Nimba and Bong to formalise their customary land, and mining-affected communities to seek redress.`,
      links: [['See our impact', 'impact.html']], follow: ['New Liberty Gold Mine', 'Latest news'] },
    { id: 'news', keys: ['news', 'story', 'stories', 'update', 'updates', 'latest', 'blog', 'articles'],
      a: `Our latest stories from the field:\n${list(stories.map((s) => s.title))}`, links: [['All news & stories', 'news.html']] },
    { id: 'events', keys: ['event', 'events', 'meeting', 'conference', 'forum', 'workshop', 'dialogue', 'training', 'upcoming'],
      a: `Recent events include:\n${list(events.recent.slice(0, 4).map((e) => e.title))}\n\nWe also convene ${events.items.filter((e) => !e.date).map((e) => e.title).join(', ').replace(/, ([^,]*)$/, ' and $1')}. New dates are announced on the Events page.`,
      links: [['Events', 'events.html']] },
    { id: 'reports', keys: ['report', 'reports', 'publication', 'publications', 'document', 'documents', 'pdf', 'annual report', 'research', 'profile', 'brief', 'download'],
      a: `Our publications include:\n${list(resources.items.map((r) => r.title))}\n\nYou can download them or request a copy by email from the Resources page.`,
      links: [['Reports & publications', 'resources.html']] },
    { id: 'team', keys: ['director', 'leader', 'leadership', 'head', 'ceo', 'founder', 'team', 'staff', 'board', 'yarsiah', 'james', 'who runs', 'who leads', 'management'],
      a: `RRF is led by ${site.director.name}, ${site.director.role}. The Executive Director leads RRF's strategy, partnerships and advocacy. RRF is governed by an independent Board of Directors.`,
      links: [['Team & Board', 'team.html']] },
    { id: 'contact', keys: ['contact', 'phone', 'call', 'number', 'email', 'reach', 'talk to', 'speak', 'whatsapp', 'message', 'get in touch'],
      a: `You can reach RRF on:\n• Phone/WhatsApp: ${site.phone}\n• Email: ${site.email}\n• Office: ${site.address.join(', ')}`,
      links: [['Contact page', 'contact.html'], ['WhatsApp us', `https://wa.me/${site.whatsapp}`], ['Email us', `mailto:${site.email}`]] },
    { id: 'office', keys: ['where is your office', 'where are you located', 'address', 'office', 'located', 'visit', 'headquarters', 'directions', 'map', 'paynesville', 'monrovia'],
      a: `Our office is at ${site.address.join(', ')}.`, links: [['Map and directions', 'contact.html']] },
    { id: 'newliberty', keys: ['new liberty', 'gold mine', 'bea mountain', 'icm', 'complaint mechanism', 'mining company', 'jawajeh', 'jenneh brown'],
      a: nl ? `${nl.title}: ${nl.excerpt}` : '', links: nl ? [['Read the story', `news/${nl.slug}.html`]] : [] },
    { id: 'help', keys: ['my land', 'land dispute', 'land grabbed', 'land taken', 'help me', 'need help', 'my rights', 'my community', 'complaint', 'report a case', 'advice'],
      a: `If you or your community need support with land, natural resources or a rights violation, please contact our team directly. Tell us your name, community and county, and what is happening. Our staff will advise you on next steps.`,
      links: [['WhatsApp our team', `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hello RRF, my community needs support with:')}`], ['Contact form', 'contact.html']] },
    { id: 'gallery', keys: ['photo', 'photos', 'pictures', 'gallery', 'images', 'video'],
      a: `See photos from our forums, conferences and community work in the gallery.`, links: [['Gallery', 'gallery.html']] },
    { id: 'faq', keys: ['faq', 'questions', 'frequently asked'],
      a: `Here are the questions people ask us most:\n${list(faq.map((f) => f.q))}`, links: [['FAQ page', 'faq.html']] },
  ].filter((i) => i.a);

  return {
    greeting: `Hello! 👋 I'm the RRF assistant. Ask me about Rights & Rice Foundation: our work, where we operate, how to donate, volunteer or partner, or how to reach us.`,
    suggestions: ['What does RRF do?', 'Our programmes', 'Where do you work?', 'How can I donate?', 'Volunteer or intern', 'Contact details'],
    fallback: `Sorry, I don't have an answer to that yet. Our team will be happy to help: message us on WhatsApp or send an email, and we'll get back to you.`,
    fallbackLinks: [['WhatsApp our team', `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hello Rights & Rice Foundation,')}`], ['Email us', `mailto:${site.email}`]],
    whatsapp: site.whatsapp,
    intents,
  };
}
