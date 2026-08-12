import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plane, Clock, ShieldCheck, Star, MessageCircle, Phone, MapPin, Wifi, Droplets, BadgeCheck, ArrowRight, Menu, X, Quote } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';
const WHATSAPP = '33749820997'; //'33612345678';
const heroImg = 'https://images.hostinger.com/416c4ff8-c052-4fc5-b6b2-15c2cfde367b.png';
const interiorImg = 'https://images.hostinger.com/416c4ff8-c052-4fc5-b6b2-15c2cfde367b.png'; //'https://images.hostinger.com/efd26e24-01a2-49e0-909a-a4ed21ab8aa0.png';
const chauffeurImg = '';
const services = [{
  icon: Plane,
  title: 'Transferts aéroports',
  text: 'Prise en charge et dépose à Nice Côte d’Azur, gare de Nice-Ville et héliport de Monaco. Suivi de vol, accueil personnalisé et bagages assurés.'
}, {
  icon: Clock,
  title: 'Mise à disposition',
  text: 'Un chauffeur dédié à l’heure ou à la journée sur toute la Riviera. Festival de Cannes, Grand Prix de Monaco, dîners à Saint-Tropez — votre temps vous appartient.'
}, {
  icon: ShieldCheck,
  title: 'Tout confort',
  text: 'Berline récente, climatisée et impeccable pour longer la baie des Anges et la Croisette. Discrétion, ponctualité et conduite souple garanties.'
}];
const perks = [{
  icon: Wifi,
  label: 'Wi-Fi à bord'
}, {
  icon: Droplets,
  label: 'Eau offerte'
}, {
  icon: BadgeCheck,
  label: 'Chauffeur pro'
}, {
  icon: Clock,
  label: 'Ponctualité'
}];
const reviews = [{
  name: 'Camille R.',
  rating: 5,
  date: 'il y a 2 semaines',
  text: 'Chauffeur ponctuel et très professionnel. Transfert Nice aéroport vers Cannes parfait. Je recommande JM VTC sans hésiter.'
}, {
  name: 'Thomas L.',
  rating: 5,
  date: 'il y a 1 mois',
  text: 'Mise à disposition impeccable durant le Grand Prix de Monaco. Discret, souple et toujours à l’heure.'
}, {
  name: 'Nadia B.',
  rating: 5,
  date: 'il y a 3 semaines',
  text: 'Réservation ultra simple via WhatsApp, réponse immédiate. Accueil chaleureux à l’aéroport de Nice avec pancarte à mon nom.'
}, {
  name: 'Julien M.',
  rating: 5,
  date: 'il y a 2 mois',
  text: 'Confort au top pour longer la Croisette, conduite très douce. Rapport qualité-prix excellent, mon VTC attitré sur la Côte d’Azur.'
}];
const waLink = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const HomePage = () => {
  const {
    toast
  } = useToast();
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    from: '',
    to: '',
    type: 'Transfert aéroport'
  });
  const update = k => e => setForm(f => ({
    ...f,
    [k]: e.target.value
  }));
  const handleSubmit = e => {
    e.preventDefault();
    const msg = `Bonjour JM VTC, je souhaite réserver.\n\nNom : ${form.name}\nTéléphone : ${form.phone}\nService : ${form.type}\nDate : ${form.date} à ${form.time}\nDépart : ${form.from}\nArrivée : ${form.to}`;
    toast({
      title: 'Demande envoyée',
      description: 'Nous vous confirmons votre course sur WhatsApp dans quelques instants.'
    });
    window.open(waLink(msg), '_blank', 'noopener');
  };
  return <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
            {/* Header */}
            <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/60">
                <div className="mx-auto max-w-[90rem] px-5 md:px-10 h-16 flex items-center justify-between">
                    <a href="#top" className="font-display text-2xl tracking-wide">J'M RIVIERA VTC</a>
                    <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
                        <a href="#services" className="hover:text-primary transition-colors">Services</a>
                        <a href="#confort" className="hover:text-primary transition-colors">Confort</a>
                        <a href="#avis" className="hover:text-primary transition-colors">Avis</a>
                        <a href="#reserver" className="hover:text-primary transition-colors">Réserver</a>
                    </nav>
                    <div className="hidden md:flex items-center gap-3">
                        <a href={waLink('Bonjour JM VTC, je souhaite être pris en charge rapidement.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform active:scale-95">
                            <MessageCircle className="h-4 w-4" /> WhatsApp
                        </a>
                    </div>
                    <button className="md:hidden text-foreground" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
                        {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
                {menuOpen && <div className="md:hidden border-t border-border/60 bg-background/95 px-5 py-4 flex flex-col gap-4 text-sm">
                        {['services', 'confort', 'avis', 'reserver'].map(s => <a key={s} href={`#${s}`} onClick={() => setMenuOpen(false)} className="capitalize text-muted-foreground">{s}</a>)}
                        <a href={waLink('Bonjour JM VTC, je souhaite réserver.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground w-fit">
                            <MessageCircle className="h-4 w-4" /> WhatsApp
                        </a>
                    </div>}
            </header>

            {/* Hero */}
            <section id="top" className="relative min-h-[100dvh] flex items-center overflow-hidden">
                <div className="absolute inset-0">
                    <img src={heroImg} alt="Berline JM VTC la nuit sur la Côte d’Azur" className="h-full w-full object-cover animate-kenburns" />
                    <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
                </div>

                <div className="relative mx-auto max-w-[90rem] w-full px-5 md:px-10 pt-24 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
                    <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          ease: 'easeOut'
        }}>
                        <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-primary">
                            VTC chauffeur privé · Nice, Cannes & Monaco
                        </span>
                        <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[0.95] font-semibold"><span style={{
              fontSize: "64px",
              lineHeight: "normal"
            }}>J'M&nbsp;<span style={{
                caretColor: "currentcolor",
                color: "rgb(247, 245, 243)"
              }}>RIVIERA VTC</span><br /></span></h1>
                        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                            JM VTC vous accompagne sur toute la Côte d’Azur — aéroport de Nice,
                            Cannes, Monaco et Saint-Tropez. Ponctualité, discrétion et sérénité.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a href="#reserver" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-transform active:scale-95">
                                Réserver un trajet <ArrowRight className="h-4 w-4" />
                            </a>
                            <a href={waLink('Bonjour JM VTC, j’ai besoin d’une prise en charge rapide.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium hover:border-primary hover:text-primary transition-colors">
                                <MessageCircle className="h-4 w-4" /> Prise en charge rapide
                            </a>
                        </div>
                        <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-primary text-primary" />)}</div>
                            4,9/5 · basé sur les avis Google clients
                        </div>
                    </motion.div>

                    {/* Booking widget */}
                    <motion.div id="reserver" initial={{
          opacity: 0,
          y: 40
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.15,
          ease: 'easeOut'
        }} className="rounded-2xl border border-border/80 bg-card/80 backdrop-blur-xl p-6 md:p-7 shadow-2xl shadow-black/50 scroll-mt-24">
                        <h2 className="font-display text-2xl">Réservez votre course</h2>
                        <p className="text-sm text-muted-foreground mt-1">Réponse et confirmation immédiates sur WhatsApp.</p>
                        <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-2 gap-3">
                            <Field className="col-span-2" label="Nom complet" value={form.name} onChange={update('name')} placeholder="Votre nom" required />
                            <Field label="Téléphone" type="tel" value={form.phone} onChange={update('phone')} placeholder="06 12 34 56 78" required />
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-medium text-muted-foreground">Type de service</label>
                                <select value={form.type} onChange={update('type')} className="h-11 rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-primary">
                                    <option>Transfert aéroport</option>
                                    <option>Mise à disposition</option>
                                    <option>Trajet ponctuel</option>
                                </select>
                            </div>
                            <Field label="Date" type="date" value={form.date} onChange={update('date')} required />
                            <Field label="Heure" type="time" value={form.time} onChange={update('time')} required />
                            <Field label="Départ" value={form.from} onChange={update('from')} placeholder="Adresse de départ" required />
                            <Field label="Arrivée" value={form.to} onChange={update('to')} placeholder="Destination" required />
                            <button type="submit" className="col-span-2 mt-1 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground transition-transform active:scale-[0.98]">
                                Soumettre ma demande <ArrowRight className="h-4 w-4" />
                            </button>
                            <a href={waLink('Bonjour JM VTC, je souhaite discuter d’une réservation.')} target="_blank" rel="noopener noreferrer" className="col-span-2 inline-flex items-center justify-center gap-2 rounded-md border border-[#25D366]/50 bg-[#25D366]/10 px-5 py-3 font-medium text-[#25D366] hover:bg-[#25D366]/20 transition-colors">
                                <MessageCircle className="h-4 w-4" /> Discussion & prise en charge rapide
                            </a>
                        </form>
                    </motion.div>
                </div>
            </section>

            {/* Marquee */}
            <div className="border-y border-border/60 bg-secondary/40 py-4 overflow-hidden">
                <div className="flex whitespace-nowrap animate-marquee">
                    {[...Array(2)].map((_, r) => <div key={r} className="flex items-center gap-10 pr-10 text-sm uppercase tracking-[0.25em] text-muted-foreground">
                            {['Nice Aéroport', 'Cannes', 'Monaco', 'Saint-Tropez', 'Antibes', 'Menton', 'Mise à disposition', 'Événements'].map(t => <span key={t} className="flex items-center gap-10">{t}<Star className="h-3 w-3 fill-primary text-primary" /></span>)}
                        </div>)}
                </div>
            </div>

            {/* Services */}
            <section id="services" className="mx-auto max-w-[72rem] px-5 md:px-10 py-24 scroll-mt-20">
                <div className="max-w-2xl">
                    <p className="text-primary text-sm uppercase tracking-[0.2em]">Nos prestations</p>
                    <h2 className="mt-3 font-display text-4xl md:text-5xl">Un service pensé pour votre tranquillité</h2>
                </div>
                <div className="mt-14 grid md:grid-cols-3 gap-6">
                    {services.map((s, i) => <motion.div key={s.title} initial={{
          opacity: 0,
          y: 24
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: i * 0.08
        }} className="group rounded-2xl border border-border/70 bg-card p-7 hover:border-primary/60 transition-colors">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <s.icon className="h-6 w-6" strokeWidth={1.6} />
                            </div>
                            <h3 className="mt-5 font-display text-2xl">{s.title}</h3>
                            <p className="mt-3 text-muted-foreground leading-relaxed">{s.text}</p>
                        </motion.div>)}
                </div>
            </section>

            {/* Confort split */}
            <section id="confort" className="border-y border-border/60 bg-secondary/20 scroll-mt-20">
                <div className="mx-auto max-w-[90rem] grid lg:grid-cols-2">
                    <div className="relative min-h-[380px] lg:min-h-[400px]">
                        {/* <video controls>
                            <source src="https://player.vimeo.com/progressive_redirect/download/798450726/container/5e541789-329c-4ed5-9af5-7745db31de88/1229f246/2023_corolla_hatchback_dpl_footage.mp4%20%281080p%29.mp4?expires=1785108486&loc=external&oauth2_token_id=1444374876&signature=2ee820876d4ecb513bf2d610b6957c4ecd36f897bad6f28039f388158d1cd672&user_id=9210540" type="video/mp4"></source>
                        </video> */}
                    <img src="https://horizons-cdn.hostinger.com/53cfe197-c825-4ad8-a2d8-779428a407a7/screenshot-2026-07-25-at-23.59.02-LnR2u.png" alt="Chauffeur privé JM VTC ouvrant la portière au passager sur la Promenade des Anglais à Nice" className="h-[300px] md:h-[520px] w-full object-cover animate-kenburns" />

                    </div>
                    <div className="px-5 md:px-14 py-16 flex flex-col justify-center">
                        <p className="text-primary text-sm uppercase tracking-[0.2em]">Le confort&nbsp;</p>
                        <h2 className="mt-3 font-display text-4xl md:text-5xl">Chaque détail compte</h2>
                        <p className="mt-5 text-muted-foreground max-w-lg leading-relaxed">
                            Une Berline récente, entretenue et parfaitement propre pour vos trajets sur la Riviera. Sièges soignés,
                            climatisation, silence à bord — vous voyagez comme il se doit.
                        </p>
                        <div className="mt-8 grid grid-cols-2 gap-4 max-w-md">
                            {perks.map(p => <div key={p.label} className="flex items-center gap-3 rounded-xl border border-border/70 bg-card px-4 py-3">
                                    <p.icon className="h-5 w-5 text-primary" strokeWidth={1.6} />
                                    <span className="text-sm">{p.label}</span>
                                </div>)}
                        </div>
                        <a href="#reserver" className="mt-9 inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all w-fit">
                            Réserver maintenant <ArrowRight className="h-4 w-4" />
                        </a>
                    </div>
                </div>
            </section>

            {/* Google reviews widget */}
            <section id="avis" className="mx-auto max-w-[72rem] px-5 md:px-10 py-24 scroll-mt-20">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <p className="text-primary text-sm uppercase tracking-[0.2em]">Ils nous font confiance</p>
                        <h2 className="mt-3 font-display text-4xl md:text-5xl">Avis Google</h2>
                    </div>
                    <div className="flex items-center gap-4 rounded-2xl border border-border/70 bg-card px-5 py-4">
                        <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
                            <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.5-1.7 4.4-5.5 4.4-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.9 3.3 14.7 2.3 12 2.3 6.8 2.3 2.6 6.5 2.6 12s4.2 9.7 9.4 9.7c5.4 0 9-3.8 9-9.2 0-.6-.1-1.1-.2-1.6H12z" />
                        </svg>
                        <div>
                            <div className="flex items-center gap-1">
                                <span className="font-semibold text-lg">4,9</span>
                                <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-primary text-primary" />)}</div>
                            </div>
                            <p className="text-xs text-muted-foreground">Note Google · 128 avis</p>
                        </div>
                    </div>
                </div>

                <div className="mt-12 grid sm:grid-cols-2 gap-6">
                    {reviews.map((r, i) => <motion.div key={r.name} initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.45,
          delay: i * 0.06
        }} className="relative rounded-2xl border border-border/70 bg-card p-6">
                            <Quote className="absolute right-5 top-5 h-8 w-8 text-primary/15" />
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary font-semibold">
                                    {r.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-medium">{r.name}</p>
                                    <p className="text-xs text-muted-foreground">{r.date}</p>
                                </div>
                            </div>
                            <div className="mt-3 flex">{[...Array(r.rating)].map((_, s) => <Star key={s} className="h-4 w-4 fill-primary text-primary" />)}</div>
                            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{r.text}</p>
                        </motion.div>)}
                </div>
            </section>

            {/* Animated chauffeur scene */}
            <section className="relative mx-auto max-w-[72rem] px-5 md:px-10 py-20">
                <div className="text-center max-w-xl mx-auto">
                    <p className="text-xs uppercase tracking-[0.3em] text-primary">L'accueil J'M VTC</p>
                    <h2 className="mt-3 font-display text-3xl md:text-5xl">La portière s'ouvre pour vous</h2>
                </div>
                <motion.div initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true,
        margin: '-80px'
      }} transition={{
        duration: 0.7,
        ease: 'easeOut'
      }} className="group relative mt-10 overflow-hidden rounded-2xl border border-border/60 shadow-2xl shadow-black/50">
                    <img src="https://horizons-cdn.hostinger.com/53cfe197-c825-4ad8-a2d8-779428a407a7/screenshot-2026-07-25-at-23.59.02-LnR2u.png" alt="Chauffeur privé JM VTC ouvrant la portière au passager sur la Promenade des Anglais à Nice" className="h-[300px] md:h-[520px] w-full object-cover animate-kenburns" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                    <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{
          background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.14) 50%, transparent 60%)',
          backgroundSize: '250% 100%'
        }} animate={{
          backgroundPosition: ['200% 0%', '-200% 0%']
        }} transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
          repeatDelay: 1.5
        }} />
                    <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/90 text-primary-foreground">
                            <ArrowRight className="h-5 w-5" />
                        </span>
                        <p className="text-sm text-foreground/90">Un geste d'élégance à chaque prise en charge.</p>
                    </div>
                </motion.div>
            </section>

            {/* CTA */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
                <div className="relative mx-auto max-w-[72rem] px-5 md:px-10 py-28 text-center">
                    <h2 className="font-display text-4xl md:text-6xl max-w-3xl mx-auto">Votre chauffeur vous attend</h2>
                    <p className="mt-5 text-muted-foreground max-w-xl mx-auto">
                        Réservez en quelques secondes ou discutez directement avec nous sur WhatsApp.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3 justify-center">
                        <a href="#reserver" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-transform active:scale-95">
                            Réserver un trajet <ArrowRight className="h-4 w-4" />
                        </a>
                        <a href={`tel:+${WHATSAPP}`} className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium hover:border-primary hover:text-primary transition-colors">
                            <Phone className="h-4 w-4" /> Appeler
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border/60 bg-background">
                <div className="mx-auto max-w-[90rem] px-5 md:px-10 py-12 grid md:grid-cols-3 gap-8">
                    <div>
                        <div className="font-display text-2xl">Priv<span className="text-primary">é</span>o</div>
                        <p className="mt-3 text-sm text-muted-foreground max-w-xs">
                            VTC chauffeur privé sur la Côte d’Azur — Nice, Cannes, Monaco. Mise à disposition et transferts aéroports, tout confort.
                        </p>
                    </div>
                    <div className="text-sm text-muted-foreground space-y-2">
                        <p className="text-foreground font-medium">Contact</p>
                        <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +33 7 49 82 09 97&nbsp;</p>
                        <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Nice · Cannes · Monaco</p>
                        <a href={waLink('Bonjour JM VTC')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                            <MessageCircle className="h-4 w-4 text-primary" /> Discuter sur WhatsApp
                        </a>
                    </div>
                    <div className="text-sm text-muted-foreground space-y-2">
                        <p className="text-foreground font-medium">Prestations</p>
                        <p>Transferts aéroports</p>
                        <p>Mise à disposition à l’heure</p>
                        <p>Trajets longue distance</p>
                    </div>
                </div>
                <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
                    © {new Date().getFullYear()} JM VTC — Tous droits réservés.
                </div>
            </footer>

            {/* Floating WhatsApp */}
            <a href={waLink('Bonjour JM VTC, je souhaite une prise en charge rapide.')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-[#25D366]/30 transition-transform hover:scale-105 active:scale-95">
                <MessageCircle className="h-7 w-7 text-white" />
            </a>

            <Toaster />
        </div>;
};
const Field = ({
  label,
  className = '',
  ...props
}) => <div className={`flex flex-col gap-2 ${className}`}>
        <label className="text-xs font-medium text-muted-foreground">{label}</label>
        <input {...props} className="h-11 rounded-md border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-primary" />
    </div>;
export default HomePage;