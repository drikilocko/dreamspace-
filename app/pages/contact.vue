<template>
  <div>
    <PageHero :eyebrow="t.nav.contact" :title="c.title" :lead="c.lead" />

    <section class="section">
      <div class="wrap two">
        <!-- Formulaire qualifié : envoyé sous forme de message WhatsApp déjà rédigé -->
        <form class="form" @submit.prevent="send">
          <div class="row">
            <label><span>{{ c.f.name }} *</span><input v-model.trim="form.name" required autocomplete="name" /></label>
            <label><span>{{ c.f.company }} *</span><input v-model.trim="form.company" required autocomplete="organization" /></label>
          </div>
          <div class="row">
            <label><span>{{ c.f.role }}</span><input v-model.trim="form.role" autocomplete="organization-title" /></label>
            <label><span>{{ c.f.email }}</span><input v-model.trim="form.email" type="email" autocomplete="email" /></label>
          </div>
          <div class="row">
            <label><span>{{ c.f.sector }}</span>
              <select v-model="form.sector">
                <option value="">—</option>
                <option v-for="s in sectors" :key="s.slug" :value="tr(s.title)">{{ tr(s.title) }}</option>
                <option :value="c.other">{{ c.other }}</option>
              </select>
            </label>
            <label><span>{{ c.f.service }}</span>
              <select v-model="form.service">
                <option value="">—</option>
                <option v-for="s in services" :key="s.id" :value="tr(s.title)">{{ tr(s.title) }}</option>
              </select>
            </label>
          </div>
          <div class="row">
            <label><span>{{ c.f.budget }}</span>
              <select v-model="form.budget">
                <option value="">—</option>
                <option v-for="b in c.budgets" :key="b" :value="b">{{ b }}</option>
              </select>
            </label>
            <label><span>{{ c.f.timing }}</span>
              <select v-model="form.timing">
                <option value="">—</option>
                <option v-for="d in c.timings" :key="d" :value="d">{{ d }}</option>
              </select>
            </label>
          </div>
          <label><span>{{ c.f.message }}</span><textarea v-model.trim="form.message" rows="5" /></label>
          <div class="submit">
            <button type="submit" class="btn btn-primary">{{ c.send }} <span class="arrow">→</span></button>
            <p class="muted small">{{ c.sendNote }}</p>
          </div>
        </form>

        <aside class="aside">
          <div class="box">
            <p class="eyebrow">{{ c.direct }}</p>
            <a :href="whatsapp" target="_blank" rel="noopener" class="direct">
              <span class="h3">WhatsApp</span><span class="muted">{{ contactPhone }}</span>
            </a>
            <a v-if="hasEmail" :href="`mailto:${contactEmail}`" class="direct">
              <span class="h3">E-mail</span><span class="muted">{{ contactEmail }}</span>
            </a>
            <div class="direct">
              <span class="h3">{{ c.office }}</span><span class="muted">Lomé, Togo</span>
            </div>
          </div>
          <div class="next">
            <p class="eyebrow">{{ c.nextEyebrow }}</p>
            <ol>
              <li v-for="(x, i) in c.next" :key="i"><span class="n">{{ i + 1 }}</span>{{ x }}</li>
            </ol>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup>
import { sectors, services } from '~/data/site.js'
import { whatsappLink } from '~/composables/useLang'
const { siteName, contactPhone, contactEmail } = useRuntimeConfig().public
const { t, tr, lang } = useLang()
const hasEmail = !/exemple\.com$/.test(contactEmail)
const whatsapp = computed(() => whatsappLink(contactPhone, t.value.talkMessage))

const form = reactive({ name: '', company: '', role: '', email: '', sector: '', service: '', budget: '', timing: '', message: '' })

const COPY = {
  fr: {
    title: 'Parlons-en.',
    lead: 'Par le formulaire ou en direct, comme vous préférez.',
    f: { name: 'Nom', company: 'Entreprise', role: 'Fonction', email: 'E-mail', sector: 'Secteur', service: 'Besoin', budget: 'Budget indicatif', timing: 'Délai souhaité', message: 'Votre projet en quelques lignes' },
    other: 'Autre',
    budgets: ['Moins de 1 M FCFA', '1 à 3 M FCFA', '3 à 8 M FCFA', '8 à 20 M FCFA', 'Plus de 20 M FCFA', 'À définir'],
    timings: ['Moins d’un mois', '1 à 3 mois', '3 à 6 mois', 'Pas encore défini'],
    send: 'Envoyer sur WhatsApp',
    sendNote: 'Le message s’ouvre dans WhatsApp, prêt à envoyer.',
    direct: 'Contact direct',
    office: 'Bureau',
    nextEyebrow: 'La suite',
    next: ['Réponse sous 24 h ouvrées', 'Appel de cadrage de 30 min', 'Proposition chiffrée sous 72 h'],
    msg: 'Bonjour Dreamspace, voici ma demande de projet :',
    seoTitle: 'Contact : devis de site web corporate',
    seoDesc: 'Parlez-nous de votre projet de site corporate. Réponse sous 24 h ouvrées, un appel de cadrage de 30 min, puis une proposition chiffrée sous 72 h.',
  },
  en: {
    title: 'Let’s talk.',
    lead: 'Use the form or reach us directly, whichever you prefer.',
    f: { name: 'Name', company: 'Company', role: 'Position', email: 'Email', sector: 'Sector', service: 'Need', budget: 'Indicative budget', timing: 'Desired timeline', message: 'Your project in a few lines' },
    other: 'Other',
    budgets: ['Under 1M XOF', '1 to 3M XOF', '3 to 8M XOF', '8 to 20M XOF', 'Over 20M XOF', 'To be defined'],
    timings: ['Under a month', '1 to 3 months', '3 to 6 months', 'Not defined yet'],
    send: 'Send via WhatsApp',
    sendNote: 'The message opens in WhatsApp, ready to send.',
    direct: 'Direct contact',
    office: 'Office',
    nextEyebrow: 'What happens next',
    next: ['Reply within one business day', '30-minute scoping call', 'Costed proposal within 72 hours'],
    msg: 'Hello Dreamspace, here is my project request:',
    seoTitle: 'Contact us for a corporate website quote',
    seoDesc: 'Tell us about your corporate website project. Reply within one business day, a 30-minute scoping call, then a costed proposal within 72 hours.',
  },
}
const c = computed(() => COPY[lang.value])

function send() {
  const f = c.value.f
  const lines = [
    c.value.msg,
    '',
    `${f.name} : ${form.name}`,
    `${f.company} : ${form.company}`,
    form.role && `${f.role} : ${form.role}`,
    form.email && `${f.email} : ${form.email}`,
    form.sector && `${f.sector} : ${form.sector}`,
    form.service && `${f.service} : ${form.service}`,
    form.budget && `${f.budget} : ${form.budget}`,
    form.timing && `${f.timing} : ${form.timing}`,
    form.message && `\n${form.message}`,
  ].filter(Boolean)
  window.open(whatsappLink(contactPhone, lines.join('\n')), '_blank', 'noopener')
}

useSeoMeta({ title: () => c.value.seoTitle, description: () => c.value.seoDesc, ogTitle: () => `${c.value.seoTitle} · ${siteName}`, ogDescription: () => c.value.seoDesc })
</script>

<style scoped>
.two { display: grid; grid-template-columns: 1.4fr 1fr; gap: clamp(40px, 6vw, 96px); align-items: start; }
.form { display: grid; gap: 20px; }
.row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
label { display: grid; gap: 8px; font-size: 14px; font-weight: 500; }
input, select, textarea {
  width: 100%; padding: 14px 16px; border: 1px solid var(--line); border-radius: 10px;
  background: var(--paper); color: var(--tc); font: inherit; font-weight: 400; font-size: 16px;
  transition: border-color .25s, box-shadow .25s;
}
input:focus, select:focus, textarea:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
textarea { resize: vertical; }
.submit { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 24px; margin-top: 8px; }
.submit p { max-width: 36ch; }

.aside { display: grid; gap: 28px; position: sticky; top: 110px; }
.box { display: grid; gap: 8px; padding: 32px; border-radius: 16px; background: var(--ink); color: #F5F3EF; }
.box .eyebrow { color: #9FC7B6; margin-bottom: 8px; }
.box .muted { color: rgba(245, 243, 239, .62); }
.direct { display: grid; gap: 4px; padding: 16px 0; border-top: 1px solid rgba(245, 243, 239, .14); }
a.direct:hover .h3 { color: #9FC7B6; }
.next ol { list-style: none; margin: 18px 0 0; padding: 0; display: grid; gap: 14px; }
.next li { display: flex; gap: 14px; align-items: baseline; }
.n { font-family: var(--font-serif); color: var(--accent); font-size: 22px; min-width: 18px; }
@media (max-width: 960px) {
  .two { grid-template-columns: 1fr; }
  .aside { position: static; }
}
@media (max-width: 560px) { .row { grid-template-columns: 1fr; } }
</style>
