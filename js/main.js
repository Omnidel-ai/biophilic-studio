(function () {
  'use strict'

  var B = window.BS_BUSINESS || {}

  function waUrl(text) {
    var digits = B.phoneDigits || '919123987344'
    var msg = text || B.whatsappPrefill || ''
    return 'https://wa.me/' + digits + (msg ? '?text=' + encodeURIComponent(msg) : '')
  }

  function telUrl() {
    return 'tel:' + (B.phoneE164 || '+919123987344')
  }

  function mailtoUrl(subject) {
    var email = B.email || 'connect@ky21c.org'
    return (
      'mailto:' +
      email +
      (subject ? '?subject=' + encodeURIComponent(subject) : '')
    )
  }

  function wireBusinessLinks() {
    var phoneDisplay = B.phoneDisplay || '+91 91239 87344'
    var email = B.email || 'connect@ky21c.org'
    var mapsSearch = (B.maps && B.maps.searchUrl) || '#'
    var mapsDir = (B.maps && B.maps.directionsUrl) || mapsSearch
    var mapsEmbed = (B.maps && B.maps.embedUrl) || ''
    var formEmbed = B.googleFormEmbed || ''
    var formPublic = B.googleFormPublic || ''

    document.querySelectorAll('[data-bs-tel]').forEach(function (el) {
      el.setAttribute('href', telUrl())
      // Do not overwrite translated labels (data-i18n)
      if (el.hasAttribute('data-i18n')) return
      if (el.getAttribute('data-bs-tel') === 'label') {
        el.textContent = phoneDisplay
      } else if (el.getAttribute('data-bs-tel') === 'phone-label') {
        el.textContent = 'Phone: ' + phoneDisplay
      }
    })

    document.querySelectorAll('[data-bs-wa]').forEach(function (el) {
      var mode = el.getAttribute('data-bs-wa')
      el.setAttribute('href', waUrl())
      el.setAttribute('target', '_blank')
      el.setAttribute('rel', 'noopener noreferrer')
      if (el.hasAttribute('data-i18n')) return
      if (mode === 'label') el.textContent = 'WhatsApp ' + phoneDisplay
      if (mode === 'footer') el.textContent = 'WhatsApp: ' + phoneDisplay
    })

    document.querySelectorAll('[data-bs-email]').forEach(function (el) {
      var mode = el.getAttribute('data-bs-email')
      el.setAttribute('href', mailtoUrl('Biophilic Studio enquiry'))
      if (el.hasAttribute('data-i18n')) return
      if (mode === 'label') el.textContent = email
      if (mode === 'footer') el.textContent = 'Email: ' + email
    })

    document.querySelectorAll('[data-bs-maps]').forEach(function (el) {
      el.setAttribute('href', mapsSearch)
      el.setAttribute('target', '_blank')
      el.setAttribute('rel', 'noopener noreferrer')
    })

    document.querySelectorAll('[data-bs-directions]').forEach(function (el) {
      el.setAttribute('href', mapsDir)
      el.setAttribute('target', '_blank')
      el.setAttribute('rel', 'noopener noreferrer')
    })

    var embed = document.getElementById('maps-embed')
    if (embed && mapsEmbed) embed.setAttribute('src', mapsEmbed)

    var form = document.getElementById('enquiry-google-form')
    if (form && formEmbed) form.setAttribute('src', formEmbed)

    var formFallback = document.getElementById('enquiry-form-fallback')
    if (formFallback && formPublic) formFallback.setAttribute('href', formPublic)

    var stickyWa = document.getElementById('sticky-wa')
    if (stickyWa) stickyWa.setAttribute('href', waUrl())
    var stickyCall = document.getElementById('sticky-call')
    if (stickyCall) stickyCall.setAttribute('href', telUrl())
  }

  // Language toggle FIRST so it always works even if later UI code fails
  var I18N = {
    en: {
      brand: 'Biophilic Studio',
      menu: 'Menu',
      menu_open: 'Open menu',
      menu_close: 'Close menu',
      skip: 'Skip to content',
      nav_about: 'About',
      nav_services: 'Services',
      nav_podcast: 'Podcast Studio',
      nav_rates: 'Rates',
      nav_gallery: 'Gallery',
      nav_findus: 'Find Us',
      nav_faq: 'FAQ',
      nav_contact: 'Contact',
      nav_book: 'Book Free Consultation',
      hero_title: 'Biophilic Studio',
      hero_support:
        'Professional podcast & video recording studio in Downtown Mall, New Town, Kolkata — nature-soaked sets from ₹1,000/hour.',
      cta_start: 'Book Studio',
      cta_contact: 'WhatsApp Us',
      cta_call: 'Call now',
      cta_email: 'Email us',
      cta_directions: 'Get Directions',
      cta_maps: 'Open in Google Maps',
      sticky_book: 'Book',
      sticky_call: 'Call',
      sticky_wa: 'WhatsApp',
      about_eyebrow: 'About us',
      about_title: 'A calm, camera-ready room inside Vātika',
      about_lede:
        "Biophilic Studio is karmyog Vātika's rentable creative space at Downtown Mall, New Town (F-127, First Floor). Warm light, living greens, and production gear come together so hosts, teams, and creators can work without scrambling for a set.",
      about_more:
        'Built under the same biophilic craft that shaped Rosedale Plaza, Downtown Mall’s planter studio, and C2 Uniworld — fifteen years of putting nature back into spaces people actually use.',
      about_cta_book: 'Book Free Consultation',
      about_cta_services: 'Our Services',
      podcast_eyebrow: 'Podcast Studio in New Town',
      podcast_title: 'Podcast Studio New Town Kolkata — ready to record',
      podcast_lede:
        'Searching for a podcast studio in New Town or a podcast studio near you in Kolkata? Biophilic Studio at Downtown Mall offers audio and video podcast recording with condenser mics, multi-channel mixing, acoustic treatment, cameras, and living biophilic sets — ready when you arrive.',
      podcast_1_t: 'Audio podcast sessions',
      podcast_1_d:
        'Clean dialogue capture with professional condenser mics and a multi-channel mixer for hosts and guests.',
      podcast_2_t: 'Video podcast & content',
      podcast_2_d:
        'Camera-ready framing with lights and interchangeable biophilic backdrops for YouTube and social clips.',
      podcast_3_t: 'Studio rental packages',
      podcast_3_d:
        'Hourly and block rates from ₹1,000 — transparent pricing for short sessions or full production days.',
      podcast_cta: 'Check availability',
      services_eyebrow: 'Our services',
      services_title: 'Podcasts · meetings · content',
      services_lede:
        'Creators, teams, interviewers & workshop hosts — one calm space with gear included.',
      svc_pod_title: 'For podcasts',
      svc_pod_1: 'Professional condenser mics',
      svc_pod_2: 'Multi-channel audio mixer',
      svc_pod_3: 'Acoustic treatments',
      svc_meet_title: 'For official meetings',
      svc_meet_1: 'High-speed Wi-Fi',
      svc_meet_2: 'Wireless presentation screen',
      svc_meet_3: 'Comfortable breakout seating',
      svc_content_title: 'For content creation',
      svc_content_1: 'Pro video camera & lights',
      svc_content_2: 'Interchangeable backdrops',
      svc_content_3: 'Vibrant biophilic sets',
      svc_also: 'Also suited for interviews, workshops & creator collaborations.',
      rates_eyebrow: 'On rent',
      rates_title: 'Simple hourly packages',
      rates_lede: 'Gear & biophilic sets included.',
      rate_hour: '/ hour',
      rate_4h: '/ 4 hours',
      rate_6h: '/ 6 hours',
      rate_85h: '/ 8.5 hours',
      rates_cta: 'Fill Enquiry Form',
      why_eyebrow: 'Why choose us',
      why_title: 'Ready to shoot. Easy to book.',
      why_lede:
        'No kit haul, no sterile conference room — a living set with production basics already in place.',
      why_1_t: 'Gear included',
      why_1_d:
        'Mics, mixer, cameras, lights, and presentation screen — so you focus on the conversation.',
      why_2_t: 'Biophilic sets',
      why_2_d:
        'Plant walls, warm timber, and lattice light that look premium on camera without a stylist day.',
      why_3_t: 'Prime New Town location',
      why_3_d: 'F-127, First Floor, Downtown Mall (Block-C) — simple to find, park, and host guests.',
      why_4_t: 'Transparent packages',
      why_4_d:
        'Clear hourly and block rates from ₹1,000 — book by WhatsApp or enquiry form.',
      process_eyebrow: 'How we work',
      process_title: 'From enquiry to wrap',
      process_lede:
        'Four clear steps. No long onboarding — just a confirmed slot and a ready room.',
      proc_1_t: 'Send an enquiry',
      proc_1_d: 'Share date, duration, and what you’re recording or hosting.',
      proc_2_t: 'Confirm your slot',
      proc_2_d: 'We lock availability and package — usually the same day.',
      proc_3_t: 'Arrive & create',
      proc_3_d: 'Walk into a lit, miked, biophilic set. Start when you’re ready.',
      proc_4_t: 'Optional greenery',
      proc_4_d: 'Ask about Office Greenery Project installs starting at ₹10,000.',
      benefits_eyebrow: 'Benefits',
      benefits_title: 'Why teams keep coming back',
      benefits_1_t: 'Faster setup',
      benefits_1_d: ' — room and kit are already staged for conversation and camera.',
      benefits_2_t: 'Better on-screen presence',
      benefits_2_d: ' — living plants and warm light instead of blank walls.',
      benefits_3_t: 'Flexible blocks',
      benefits_3_d: ' — book an hour or a full 8.5-hour day.',
      benefits_4_t: 'One brand ecosystem',
      benefits_4_d: ' — studio today, workplace greenery next from the same Vātika team.',
      benefits_cta: 'Get Started',
      gallery_eyebrow: 'Inside the studio',
      gallery_title: 'Warm light, living greens',
      video_eyebrow: 'Watch',
      video_title: 'Studio in motion',
      video_lede: 'See the room, the sets, and the recording setup before you book.',
      green_eyebrow: 'Also from Vātika',
      green_title: 'Office Greenery Project',
      green_lede: 'Bring living plants into your workplace. Starting at ₹10,000.',
      green_cta: 'Enquire today',
      trust_eyebrow: 'Trust',
      trust_title: 'Credentials, proven on the ground',
      trust_lede:
        'Biophilic Studio sits inside karmyog Vātika’s New Town practice — the same craft behind landmark biophilic builds.',
      trust_quote:
        'Every space, every home, every workplace can become a vatika — a living garden that nurtures both people and planet.',
      trust_quote_attr: '— Mission Biophilia, karmyog Vātika',
      trust_stat1: '15 Years',
      trust_stat1_d: 'On the ground in Newtown',
      trust_stat2: 'Green City',
      trust_stat2_d: 'Certification partner roots',
      trust_stat3: '4,000 sq ft',
      trust_stat3_d: 'Rosedale Plaza experience',
      trust_stat4: '3.2M',
      trust_stat4_d: 'Views of our craft work',
      trust_refs:
        'Flagship references: Rosedale Plaza · Downtown Mall · C2 Uniworld · IIT Kharagpur Research Park',
      findus_eyebrow: 'Location',
      findus_title: 'Find us at Downtown Mall, New Town',
      findus_lede:
        'Biophilic Studio operates inside karmyog Vātika at Downtown Mall (Uniworld City Commercial Complex), New Town, Kolkata — easy parking and guest access for podcast sessions and meetings.',
      findus_address_label: 'Studio address',
      findus_hours_label: 'Availability',
      findus_hours_text: 'Confirm your slot on WhatsApp or by phone before you visit.',
      findus_note:
        'Map shows Downtown Mall. Ask for karmyog Vātika / Biophilic Studio at F-127, First Floor when you arrive. Older materials may say Shop No. 127 — confirm the entrance with Operations if needed.',
      faq_eyebrow: 'FAQ',
      faq_title: 'Before you book',
      faq_q1: 'What is included in the rental?',
      faq_a1:
        'Studio room access plus biophilic sets and core gear — condenser mics, mixer, acoustic treatments, Wi-Fi, presentation screen, cameras and lights depending on your package needs. Confirm specifics when you enquire.',
      faq_q2: 'What are your hours?',
      faq_a2:
        'Studio slots are confirmed when you book on WhatsApp or by phone. Share preferred dates early for weekends and long shoots.',
      faq_q3: 'How do I book?',
      faq_a3:
        'WhatsApp +91 91239 87344, call the same number, email connect@ky21c.org, or fill the enquiry form below.',
      faq_q4: 'Where are you located?',
      faq_a4:
        'F-127, First Floor, Downtown Mall, Uniworld City Commercial Complex, New Town, Kolkata, West Bengal 700156.',
      faq_q5: 'Do you also do office plants?',
      faq_a5:
        'Yes. Vātika’s Office Greenery Project starts at ₹10,000 — ask when you enquire about the studio.',
      faq_q6: 'Is this a good podcast studio near me in Kolkata?',
      faq_a6:
        'If you are searching for a podcast studio in New Town or near Action Area III / Downtown Mall, yes — Biophilic Studio is a professional podcast and video recording room with gear included. Message +91 91239 87344 with your date and format (audio or video podcast) and we will confirm the right package.',
      contact_eyebrow: 'Contact',
      contact_title: 'Reserve your slot',
      contact_lede:
        'Book Free Consultation — tell us your date, duration, and what you are creating.',
      contact_hours_label: 'Availability:',
      contact_hours_text: 'confirm your slot on WhatsApp or by phone',
      contact_email_label: 'Email:',
      contact_address_label: 'Address:',
      form_title: 'Fill Enquiry Form',
      form_lede:
        'Share your details below. After submit, check your email for a copy — you can download or print it. Studio copy goes to connect@ky21c.org.',
      form_fallback: 'Form not loading?',
      form_fallback_link: 'Open enquiry form in a new tab →',
      footer_blurb:
        'Nature-soaked podcast recording studio and creative rental for meetings and content creation in New Town, Kolkata.',
      footer_contact: 'Contact',
      footer_explore: 'Explore',
      footer_social: 'Social',
      footer_services: 'Services',
      footer_rates: 'Rates',
      footer_faq: 'FAQ',
      footer_book: 'Book',
      footer_map: 'Google Map',
      footer_findus: 'Find Us',
      footer_phone: 'Phone: +91 91239 87344',
      footer_whatsapp: 'WhatsApp: +91 91239 87344',
      footer_email: 'Email: connect@ky21c.org',
      lang_aria: 'Language',
    },
    bn: {
      brand: 'বায়োফিলিক স্টুডিও',
      menu: 'মেনু',
      menu_open: 'মেনু খুলুন',
      menu_close: 'মেনু বন্ধ করুন',
      skip: 'সরাসরি কন্টেন্টে যান',
      nav_about: 'আমাদের সম্পর্কে',
      nav_services: 'সেবা',
      nav_podcast: 'পডকাস্ট স্টুডিও',
      nav_rates: 'রেট',
      nav_gallery: 'গ্যালারি',
      nav_findus: 'লোকেশন',
      nav_faq: 'প্রশ্নোত্তর',
      nav_contact: 'যোগাযোগ',
      nav_book: 'ফ্রি কনসালটেশন বুক করুন',
      hero_title: 'বায়োফিলিক স্টুডিও',
      hero_support:
        'ডাউনটাউন মল, নিউ টাউন, কলকাতায় পেশাদার পডকাস্ট ও ভিডিও রেকর্ডিং স্টুডিও — প্রকৃতিময় সেট, ঘণ্টায় ₹১,০০০ থেকে।',
      cta_start: 'স্টুডিও বুক করুন',
      cta_contact: 'হোয়াটসঅ্যাপে যোগাযোগ',
      cta_call: 'এখনই কল করুন',
      cta_email: 'ইমেইল করুন',
      cta_directions: 'দিকনির্দেশনা নিন',
      cta_maps: 'গুগল ম্যাপে খুলুন',
      sticky_book: 'বুক',
      sticky_call: 'কল',
      sticky_wa: 'হোয়াটসঅ্যাপ',
      about_eyebrow: 'আমাদের কথা',
      about_title: 'ভাতিকার ভেতরে শান্ত, ক্যামেরা-রেডি একটি ঘর',
      about_lede:
        'বায়োফিলিক স্টুডিও হলো কর্মযোগ ভাতিকার ভাড়ায় নেওয়া যায় এমন সৃজনশীল স্পেস — ডাউনটাউন মল, নিউ টাউন (এফ-১২৭, প্রথম তলা)। উষ্ণ আলো, সবুজ গাছপালা ও প্রোডাকশন গিয়ার একসাথে, যাতে হোস্ট, টিম ও ক্রিয়েটররা সেট নিয়ে দৌড়াতে না হয়।',
      about_more:
        'রোজডেল প্লাজা, ডাউনটাউন মলের প্ল্যান্টার স্টুডিও ও সি২ ইউনিওয়ার্ল্ড — যেই বায়োফিলিক ক্রাফট দিয়ে গড়া, সেই অভিজ্ঞতায় পনেরো বছর। মানুষ যেখানে থাকে ও কাজ করে, সেখানেই প্রকৃতিকে ফিরিয়ে আনা।',
      about_cta_book: 'ফ্রি কনসালটেশন বুক করুন',
      about_cta_services: 'আমাদের সেবা',
      podcast_eyebrow: 'নিউ টাউনের পডকাস্ট স্টুডিও',
      podcast_title: 'পডকাস্ট স্টুডিও নিউ টাউন কলকাতা — রেকর্ডের জন্য প্রস্তুত',
      podcast_lede:
        'নিউ টাউনে পডকাস্ট স্টুডিও বা কাছাকাছি পডকাস্ট স্টুডিও খুঁজছেন? ডাউনটাউন মলের বায়োফিলিক স্টুডিওতে অডিও ও ভিডিও পডকাস্ট রেকর্ডিং — কনডেন্সার মাইক, মাল্টি-চ্যানেল মিক্সিং, অ্যাকোস্টিক ট্রিটমেন্ট, ক্যামেরা ও জীবন্ত বায়োফিলিক সেটসহ।',
      podcast_1_t: 'অডিও পডকাস্ট সেশন',
      podcast_1_d:
        'হোস্ট ও অতিথির জন্য প্রফেশনাল কনডেন্সার মাইক ও মাল্টি-চ্যানেল মিক্সার দিয়ে পরিষ্কার সংলাপ ধারণ।',
      podcast_2_t: 'ভিডিও পডকাস্ট ও কনটেন্ট',
      podcast_2_d:
        'ইউটিউব ও সোশ্যাল ক্লিপের জন্য লাইট ও বদলানো যায় এমন বায়োফিলিক ব্যাকড্রপসহ ক্যামেরা-রেডি ফ্রেমিং।',
      podcast_3_t: 'স্টুডিও ভাড়া প্যাকেজ',
      podcast_3_d:
        '₹১,০০০ থেকে ঘণ্টা ও ব্লক রেট — ছোট সেশন বা পুরো প্রোডাকশন দিনের জন্য স্বচ্ছ মূল্য।',
      podcast_cta: 'উপলভ্যতা জানুন',
      services_eyebrow: 'আমাদের সেবা',
      services_title: 'পডকাস্ট · মিটিং · কনটেন্ট',
      services_lede:
        'ক্রিয়েটর, টিম, সাক্ষাৎকার ও ওয়ার্কশপ আয়োজকদের জন্য — গিয়ারসহ এক শান্ত জায়গা।',
      svc_pod_title: 'পডকাস্টের জন্য',
      svc_pod_1: 'প্রফেশনাল কনডেন্সার মাইক',
      svc_pod_2: 'মাল্টি-চ্যানেল অডিও মিক্সার',
      svc_pod_3: 'অ্যাকোস্টিক ট্রিটমেন্ট',
      svc_meet_title: 'অফিসিয়াল মিটিংয়ের জন্য',
      svc_meet_1: 'হাই-স্পিড ওয়াই-ফাই',
      svc_meet_2: 'ওয়্যারলেস প্রেজেন্টেশন স্ক্রিন',
      svc_meet_3: 'আরামদায়ক ব্রেকআউট সিটিং',
      svc_content_title: 'কনটেন্ট তৈরির জন্য',
      svc_content_1: 'প্রো ভিডিও ক্যামেরা ও লাইট',
      svc_content_2: 'বদলানো যায় এমন ব্যাকড্রপ',
      svc_content_3: 'প্রাণবন্ত বায়োফিলিক সেট',
      svc_also: 'সাক্ষাৎকার, ওয়ার্কশপ ও ক্রিয়েটর সহযোগিতার জন্যও উপযোগী।',
      rates_eyebrow: 'ভাড়ায়',
      rates_title: 'সহজ ঘণ্টাভিত্তিক প্যাকেজ',
      rates_lede: 'গিয়ার ও বায়োফিলিক সেট অন্তর্ভুক্ত।',
      rate_hour: '/ ঘণ্টা',
      rate_4h: '/ ৪ ঘণ্টা',
      rate_6h: '/ ৬ ঘণ্টা',
      rate_85h: '/ ৮.৫ ঘণ্টা',
      rates_cta: 'এনকোয়ারি ফর্ম পূরণ করুন',
      why_eyebrow: 'কেন আমাদের বেছে নেবেন',
      why_title: 'শুটের জন্য প্রস্তুত। বুক করা সহজ।',
      why_lede:
        'কিট নিয়ে দৌড় নয়, নির্জীব কনফারেন্স রুম নয় — প্রোডাকশন বেসিকসহ একটি জীবন্ত সেট।',
      why_1_t: 'গিয়ার অন্তর্ভুক্ত',
      why_1_d:
        'মাইক, মিক্সার, ক্যামেরা, লাইট ও প্রেজেন্টেশন স্ক্রিন — আপনি কথোপকথনে মন দিন।',
      why_2_t: 'বায়োফিলিক সেট',
      why_2_d:
        'প্ল্যান্ট ওয়াল, উষ্ণ কাঠ ও ল্যাটিস আলো — স্টাইলিস্ট ছাড়াই ক্যামেরায় প্রিমিয়াম লুক।',
      why_3_t: 'নিউ টাউনের প্রধান লোকেশন',
      why_3_d: 'এফ-১২৭, প্রথম তলা, ডাউনটাউন মল (ব্লক-সি) — খুঁজে পাওয়া, পার্কিং ও অতিথি আনা সহজ।',
      why_4_t: 'স্বচ্ছ প্যাকেজ',
      why_4_d:
        '₹১,০০০ থেকে স্পষ্ট ঘণ্টা ও ব্লক রেট — হোয়াটসঅ্যাপ বা এনকোয়ারি ফর্মে বুক করুন।',
      process_eyebrow: 'কীভাবে কাজ হয়',
      process_title: 'এনকোয়ারি থেকে শেষ পর্যন্ত',
      process_lede:
        'চারটি স্পষ্ট ধাপ। লম্বা অনবোর্ডিং নয় — নিশ্চিত স্লট ও প্রস্তুত রুম।',
      proc_1_t: 'এনকোয়ারি পাঠান',
      proc_1_d: 'তারিখ, সময়কাল এবং আপনি কী রেকর্ড বা হোস্ট করবেন জানান।',
      proc_2_t: 'স্লট নিশ্চিত করুন',
      proc_2_d: 'আমরা উপলভ্যতা ও প্যাকেজ লক করি — সাধারণত একই দিনে।',
      proc_3_t: 'এসে তৈরি করুন',
      proc_3_d: 'লাইট ও মাইক করা বায়োফিলিক সেটে ঢুকুন। প্রস্তুত হলে শুরু করুন।',
      proc_4_t: 'ঐচ্ছিক সবুজায়ন',
      proc_4_d: 'অফিস গ্রিনারি প্রজেক্ট ইনস্টল সম্পর্কে জানুন — ₹১০,০০০ থেকে।',
      benefits_eyebrow: 'সুবিধা',
      benefits_title: 'টিমগুলো কেন বারবার আসে',
      benefits_1_t: 'দ্রুত সেটআপ',
      benefits_1_d: ' — কথোপকথন ও ক্যামেরার জন্য রুম ও কিট আগে থেকেই সাজানো।',
      benefits_2_t: 'স্ক্রিনে ভালো উপস্থিতি',
      benefits_2_d: ' — খালি দেয়ালের বদলে জীবন্ত গাছ ও উষ্ণ আলো।',
      benefits_3_t: 'নমনীয় সময়ব্লক',
      benefits_3_d: ' — এক ঘণ্টা বা পুরো ৮.৫ ঘণ্টার দিন বুক করুন।',
      benefits_4_t: 'একই ব্র্যান্ড ইকোসিস্টেম',
      benefits_4_d: ' — আজ স্টুডিও, পরে একই ভাতিকা টিম থেকে কর্মক্ষেত্রের সবুজায়ন।',
      benefits_cta: 'শুরু করুন',
      gallery_eyebrow: 'স্টুডিওর ভেতর',
      gallery_title: 'উষ্ণ আলো, জীবন্ত সবুজ',
      video_eyebrow: 'দেখুন',
      video_title: 'স্টুডিও চলমান ছবিতে',
      video_lede: 'বুক করার আগে রুম, সেট ও রেকর্ডিং সেটআপ দেখে নিন।',
      green_eyebrow: 'ভাতিকা থেকে আরও',
      green_title: 'অফিস গ্রিনারি প্রজেক্ট',
      green_lede: 'কর্মক্ষেত্রে জীবন্ত গাছ আনুন। শুরু ₹১০,০০০ থেকে।',
      green_cta: 'আজই এনকোয়ারি করুন',
      trust_eyebrow: 'বিশ্বাস',
      trust_title: 'মাঠে প্রমাণিত ক্রেডেনশিয়াল',
      trust_lede:
        'বায়োফিলিক স্টুডিও কর্মযোগ ভাতিকার নিউ টাউন অনুশীলনের অংশ — যেই ক্রাফট দিয়ে ল্যান্ডমার্ক বায়োফিলিক প্রজেক্ট হয়েছে।',
      trust_quote:
        'প্রতিটি স্থান, প্রতিটি বাড়ি, প্রতিটি কর্মক্ষেত্র একটি ভাতিকা হয়ে উঠতে পারে — মানুষ ও প্রকৃতি দুজনকেই লালন করা জীবন্ত উদ্যান।',
      trust_quote_attr: '— মিশন বায়োফিলিয়া, কর্মযোগ ভাতিকা',
      trust_stat1: '১৫ বছর',
      trust_stat1_d: 'নিউটাউনে মাঠের অভিজ্ঞতা',
      trust_stat2: 'গ্রিন সিটি',
      trust_stat2_d: 'সার্টিফিকেশন পার্টনার রুটস',
      trust_stat3: '৪,০০০ বর্গফুট',
      trust_stat3_d: 'রোজডেল প্লাজার অভিজ্ঞতা',
      trust_stat4: '৩.২ মি.',
      trust_stat4_d: 'আমাদের কাজের ভিউ',
      trust_refs:
        'ফ্ল্যাগশিপ রেফারেন্স: রোজডেল প্লাজা · ডাউনটাউন মল · সি২ ইউনিওয়ার্ল্ড · আইআইটি খড়গপুর রিসার্চ পার্ক',
      findus_eyebrow: 'লোকেশন',
      findus_title: 'ডাউনটাউন মল, নিউ টাউনে আমাদের খুঁজুন',
      findus_lede:
        'বায়োফিলিক স্টুডিও চলে কর্মযোগ ভাতিকার ডাউনটাউন মল স্পেস থেকে (ইউনিওয়ার্ল্ড সিটি কমার্শিয়াল কমপ্লেক্স), নিউ টাউন, কলকাতা — পডকাস্ট সেশন ও মিটিংয়ের জন্য সহজ পার্কিং ও অতিথি প্রবেশ।',
      findus_address_label: 'স্টুডিও ঠিকানা',
      findus_hours_label: 'প্রাপ্যতা',
      findus_hours_text: 'আসার আগে হোয়াটসঅ্যাপ বা ফোনে আপনার স্লট নিশ্চিত করুন।',
      findus_note:
        'ম্যাপে ডাউনটাউন মল দেখা যাবে। পৌঁছালে এফ-১২৭, প্রথম তলায় কর্মযোগ ভাতিকা / বায়োফিলিক স্টুডিও জিজ্ঞাসা করুন। পুরনো উপকরণে শপ নং ১২৭ থাকতে পারে — প্রয়োজনে অপারেশনস-এর সাথে প্রবেশপথ নিশ্চিত করুন।',
      faq_eyebrow: 'প্রশ্নোত্তর',
      faq_title: 'বুক করার আগে',
      faq_q1: 'ভাড়ায় কী কী পাওয়া যায়?',
      faq_a1:
        'স্টুডিও রুম অ্যাক্সেসসহ বায়োফিলিক সেট ও মূল গিয়ার — কনডেন্সার মাইক, মিক্সার, অ্যাকোস্টিক ট্রিটমেন্ট, ওয়াই-ফাই, প্রেজেন্টেশন স্ক্রিন, প্রয়োজন অনুযায়ী ক্যামেরা ও লাইট। এনকোয়ারির সময় বিস্তারিত নিশ্চিত করুন।',
      faq_q2: 'খোলার সময় কী?',
      faq_a2:
        'হোয়াটসঅ্যাপ বা ফোনে বুক করার সময় স্টুডিও স্লট নিশ্চিত করা হয়। উইকএন্ড ও লম্বা শুটের জন্য আগে তারিখ জানান।',
      faq_q3: 'কীভাবে বুক করব?',
      faq_a3:
        'হোয়াটসঅ্যাপ +৯১ ৯১২৩৯ ৮৭৩৪৪, একই নম্বরে কল, ইমেইল connect@ky21c.org, অথবা নিচের এনকোয়ারি ফর্ম পূরণ করুন।',
      faq_q4: 'আপনাদের লোকেশন কোথায়?',
      faq_a4:
        'এফ-১২৭, প্রথম তলা, ডাউনটাউন মল, ইউনিওয়ার্ল্ড সিটি কমার্শিয়াল কমপ্লেক্স, নিউ টাউন, কলকাতা, পশ্চিমবঙ্গ ৭০০১৫৬।',
      faq_q5: 'অফিস প্ল্যান্টও করেন?',
      faq_a5:
        'হ্যাঁ। ভাতিকার অফিস গ্রিনারি প্রজেক্ট ₹১০,০০০ থেকে শুরু — স্টুডিও এনকোয়ারির সময় জিজ্ঞাসা করুন।',
      faq_q6: 'কলকাতায় কাছাকাছি ভালো পডকাস্ট স্টুডিও কি এটি?',
      faq_a6:
        'নিউ টাউন / অ্যাকশন এরিয়া III আশেপাশে থাকলে হ্যাঁ — বায়োফিলিক স্টুডিও ডাউনটাউন মলের ভেতরে গিয়ারসহ পেশাদার পডকাস্ট ও ভিডিও রেকর্ডিং রুম। তারিখ ও ফরম্যাট (অডিও বা ভিডিও পডকাস্ট) জানিয়ে মেসেজ করুন, আমরা সঠিক প্যাকেজ নিশ্চিত করব।',
      contact_eyebrow: 'যোগাযোগ',
      contact_title: 'আপনার স্লট সংরক্ষণ করুন',
      contact_lede:
        'ফ্রি কনসালটেশন বুক করুন — তারিখ, সময়কাল এবং আপনি কী তৈরি করবেন জানান।',
      contact_hours_label: 'প্রাপ্যতা:',
      contact_hours_text: 'হোয়াটসঅ্যাপ বা ফোনে আপনার স্লট নিশ্চিত করুন',
      contact_email_label: 'ইমেইল:',
      contact_address_label: 'ঠিকানা:',
      form_title: 'এনকোয়ারি ফর্ম পূরণ করুন',
      form_lede:
        'নিচে আপনার বিবরণ দিন। সাবমিটের পর ইমেইলে কপি পাবেন — ডাউনলোড বা প্রিন্ট করতে পারবেন। স্টুডিও কপি যাবে connect@ky21c.org-এ।',
      form_fallback: 'ফর্ম লোড হচ্ছে না?',
      form_fallback_link: 'নতুন ট্যাবে এনকোয়ারি ফর্ম খুলুন →',
      footer_blurb:
        'নিউ টাউন, কলকাতায় পডকাস্ট রেকর্ডিং স্টুডিও এবং মিটিং ও কনটেন্ট তৈরির জন্য প্রকৃতিময় ভাড়া স্পেস।',
      footer_contact: 'যোগাযোগ',
      footer_explore: 'এক্সপ্লোর',
      footer_social: 'সোশ্যাল',
      footer_services: 'সেবা',
      footer_rates: 'রেট',
      footer_faq: 'প্রশ্নোত্তর',
      footer_book: 'বুক',
      footer_map: 'গুগল ম্যাপ',
      footer_findus: 'লোকেশন',
      footer_phone: 'ফোন: +৯১ ৯১২৩৯ ৮৭৩৪৪',
      footer_whatsapp: 'হোয়াটসঅ্যাপ: +৯১ ৯১২৩৯ ৮৭৩৪৪',
      footer_email: 'ইমেইল: connect@ky21c.org',
      lang_aria: 'ভাষা',
    },
  }

  function applyLang(lang) {
    var dict = I18N[lang] || I18N.en
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en'
    document.documentElement.setAttribute('data-lang', lang === 'bn' ? 'bn' : 'en')
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n')
      if (key && dict[key] != null) el.textContent = dict[key]
    })
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria')
      if (key && dict[key] != null) el.setAttribute('aria-label', dict[key])
    })
    var enBtn = document.getElementById('lang-en')
    var bnBtn = document.getElementById('lang-bn')
    if (enBtn && bnBtn) {
      enBtn.setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false')
      bnBtn.setAttribute('aria-pressed', lang === 'bn' ? 'true' : 'false')
    }
    var langToggle = document.querySelector('.lang-toggle')
    if (langToggle && dict.lang_aria) langToggle.setAttribute('aria-label', dict.lang_aria)
    try {
      localStorage.setItem('bs_lang', lang)
    } catch (e) {}
  }

  function bindLangToggle() {
    var root = document.querySelector('.lang-toggle')
    if (root) {
      root.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-lang]')
        if (!btn || !root.contains(btn)) return
        e.preventDefault()
        applyLang(btn.getAttribute('data-lang') === 'bn' ? 'bn' : 'en')
      })
    }
    var langEn = document.getElementById('lang-en')
    var langBn = document.getElementById('lang-bn')
    if (langEn) {
      langEn.addEventListener('click', function (e) {
        e.preventDefault()
        applyLang('en')
      })
    }
    if (langBn) {
      langBn.addEventListener('click', function (e) {
        e.preventDefault()
        applyLang('bn')
      })
    }
    var savedLang = 'en'
    try {
      savedLang = localStorage.getItem('bs_lang') || 'en'
    } catch (e) {}
    applyLang(savedLang === 'bn' ? 'bn' : 'en')
  }

  function track(eventName, detail) {
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, detail || {})
      }
      window.dispatchEvent(
        new CustomEvent('bs:track', { detail: Object.assign({ event: eventName }, detail || {}) })
      )
    } catch (e) {}
  }

  /**
   * GA4 loader — privacy first.
   * - Loads NOTHING (no script, no cookies) until a real Measurement ID is set in
   *   business-config.js -> analytics.ga4MeasurementId.
   * - Skips entirely when the browser sends Do-Not-Track or Global Privacy Control.
   * - Consent Mode defaults: ad_storage / ad_user_data / ad_personalization = denied;
   *   analytics_storage follows analytics.analyticsStorageDefault ('granted' | 'denied').
   * - Google signals and ad personalisation are disabled; no PII is ever sent.
   * Expose window.BSAnalytics.setConsent(true|false) for a future consent banner.
   */
  function initAnalytics() {
    var cfg = B.analytics || {}
    var id = cfg.ga4MeasurementId || ''
    if (!/^G-[A-Z0-9]{6,12}$/.test(id)) return
    var dnt =
      navigator.doNotTrack === '1' ||
      window.doNotTrack === '1' ||
      navigator.globalPrivacyControl === true
    if (dnt && cfg.respectDoNotTrack !== false) return
    window.dataLayer = window.dataLayer || []
    window.gtag = function () {
      window.dataLayer.push(arguments)
    }
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: cfg.analyticsStorageDefault === 'denied' ? 'denied' : 'granted',
    })
    window.gtag('js', new Date())
    window.gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    })
    var s = document.createElement('script')
    s.async = true
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id)
    document.head.appendChild(s)
    window.BSAnalytics = {
      setConsent: function (granted) {
        window.gtag('consent', 'update', {
          analytics_storage: granted ? 'granted' : 'denied',
        })
      },
    }
  }

  /** Map a tracked element to a lead method, or '' if it is plain navigation. */
  function leadMethod(el) {
    var href = (el.getAttribute('href') || '').toLowerCase()
    var key = (el.getAttribute('data-track') || '').toLowerCase()
    if (href.indexOf('tel:') === 0) return 'phone'
    if (href.indexOf('wa.me/') !== -1 || href.indexOf('whatsapp.com') !== -1) return 'whatsapp'
    if (href.indexOf('mailto:') === 0) return 'email'
    if (href.indexOf('docs.google.com/forms') !== -1 || key.indexOf('form_fallback') !== -1) return 'form'
    return ''
  }

  function bindTracking() {
    document.querySelectorAll('[data-track]').forEach(function (el) {
      el.addEventListener('click', function () {
        var key = el.getAttribute('data-track')
        track(key, {
          href: el.getAttribute('href') || '',
          label: (el.textContent || '').trim().slice(0, 80),
        })
        var method = leadMethod(el)
        if (method) {
          // Lead INTENT (contact click) — not a confirmed booking.
          track('generate_lead', {
            lead_method: method,
            lead_source: key,
            page_path: window.location.pathname,
            currency: 'INR',
          })
        }
      })
    })
  }

  function renderPromoVideos() {
    var section = document.getElementById('promo-video')
    var host = document.getElementById('promo-video-list')
    var videos = B.promoVideos || []
    if (!section || !host) return
    if (!videos.length) {
      section.hidden = true
      section.setAttribute('hidden', '')
      return
    }
    section.hidden = false
    section.removeAttribute('hidden')
    host.innerHTML = ''
    videos.forEach(function (v, i) {
      if (!v || !v.src) return
      var figure = document.createElement('figure')
      figure.className = 'promo-video-card'
      var video = document.createElement('video')
      video.setAttribute('controls', '')
      video.setAttribute('playsinline', '')
      video.setAttribute('preload', 'none')
      video.setAttribute('title', v.title || 'Biophilic Studio promotional video ' + (i + 1))
      if (v.poster) video.setAttribute('poster', v.poster)
      var source = document.createElement('source')
      source.src = v.src
      source.type = v.type || 'video/mp4'
      video.appendChild(source)
      var cap = document.createElement('figcaption')
      cap.textContent = v.title || 'Biophilic Studio'
      figure.appendChild(video)
      figure.appendChild(cap)
      host.appendChild(figure)
    })
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      wireBusinessLinks()
      bindLangToggle()
      renderPromoVideos()
      initAnalytics()
      bindTracking()
    })
  } else {
    wireBusinessLinks()
    bindLangToggle()
    renderPromoVideos()
    initAnalytics()
    bindTracking()
  }

  var STUDIO_EMAIL = B.email || 'connect@ky21c.org'
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  var yearEl = document.getElementById('year')
  if (yearEl) yearEl.textContent = String(new Date().getFullYear())

  // Mobile nav
  var toggle = document.getElementById('nav-toggle')
  var menu = document.getElementById('nav-menu')
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = !menu.classList.contains('hidden')
      open = !open
      menu.classList.toggle('hidden', !open)
      menu.classList.toggle('flex', open)
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
      var dict = I18N[document.documentElement.getAttribute('data-lang') || 'en'] || I18N.en
      toggle.setAttribute('aria-label', open ? dict.menu_close : dict.menu_open)
    })
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.matchMedia('(max-width: 767px)').matches) {
          menu.classList.add('hidden')
          menu.classList.remove('flex')
          toggle.setAttribute('aria-expanded', 'false')
          var dict = I18N[document.documentElement.getAttribute('data-lang') || 'en'] || I18N.en
          toggle.setAttribute('aria-label', dict.menu_open)
        }
      })
    })
  }

  // Scroll reveals
  var reveals = document.querySelectorAll('.reveal')
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) {
      el.classList.add('in')
    })
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    reveals.forEach(function (el) {
      if (el.closest('#top')) {
        el.classList.add('in')
      } else {
        io.observe(el)
      }
    })
  }

  // Lightbox
  var lb = document.getElementById('lightbox')
  if (lb) {
    var lbImg = lb.querySelector('img')
    var closeBtn = lb.querySelector('.lightbox-close')

    function openLightbox(src, alt) {
      lbImg.src = src
      lbImg.alt = alt || ''
      lb.hidden = false
      lb.classList.remove('hidden')
      lb.classList.add('flex')
      document.body.style.overflow = 'hidden'
      closeBtn.focus()
    }

    function closeLightbox() {
      lb.hidden = true
      lb.classList.add('hidden')
      lb.classList.remove('flex')
      lbImg.src = ''
      document.body.style.overflow = ''
    }

    document.querySelectorAll('.g-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var src = btn.getAttribute('data-full') || btn.querySelector('img').src
        var alt = (btn.querySelector('img') || {}).alt || ''
        openLightbox(src, alt)
      })
    })

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox)
    lb.addEventListener('click', function (e) {
      if (e.target === lb) closeLightbox()
    })
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lb.hidden) closeLightbox()
    })
  }

  // Legacy enquiry form guards (Google Form is primary)
  var form = document.getElementById('enquiry-form')
  var receipt = document.getElementById('enquiry-receipt')
  var receiptBody = document.getElementById('receipt-body')
  var errorEl = document.getElementById('enq-error')
  var lastPayload = null

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
  }

  function readForm() {
    var nameEl = document.getElementById('enq-name')
    if (!nameEl) return null
    return {
      fullName: (nameEl.value || '').trim(),
      company: ((document.getElementById('enq-company') || {}).value || '').trim(),
      mobile: ((document.getElementById('enq-mobile') || {}).value || '').trim(),
      email: ((document.getElementById('enq-email') || {}).value || '').trim(),
      service: ((document.getElementById('enq-service') || {}).value || '').trim(),
      message: ((document.getElementById('enq-message') || {}).value || '').trim(),
      submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    }
  }

  function validate(data) {
    if (!data.fullName) return 'Please enter your full name.'
    if (!data.mobile || data.mobile.replace(/\D/g, '').length < 10) return 'Please enter a valid mobile number.'
    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return 'Please enter a valid email address.'
    if (!data.service) return 'Please select a service.'
    return ''
  }

  function renderReceipt(data) {
    if (!receiptBody) return
    var phone = B.phoneDisplay || '+91 91239 87344'
    var rows = [
      ['Full Name', data.fullName],
      ['Company Name', data.company || '—'],
      ['Mobile Number', data.mobile],
      ['Email Address', data.email],
      ['Service Interested In', data.service],
      ['Message', data.message || '—'],
      ['Submitted', data.submittedAt + ' IST'],
    ]
    receiptBody.innerHTML =
      '<p class="mb-4 font-display text-xl text-forest">Biophilic Studio · karmyog Vātika</p>' +
      '<p class="mb-4 text-xs text-forest/60">F-127, First Floor, Downtown Mall, New Town, Kolkata · ' +
      escapeHtml(phone) +
      '</p>' +
      '<dl>' +
      rows
        .map(function (row) {
          return (
            '<div><dt>' +
            escapeHtml(row[0]) +
            '</dt><dd>' +
            escapeHtml(row[1]).replace(/\n/g, '<br>') +
            '</dd></div>'
          )
        })
        .join('') +
      '</dl>'
  }

  function emailBody(data) {
    var phone = B.phoneDisplay || '+91 91239 87344'
    return [
      'Biophilic Studio — Booking Enquiry',
      '',
      'Full Name: ' + data.fullName,
      'Company Name: ' + (data.company || '—'),
      'Mobile Number: ' + data.mobile,
      'Email Address: ' + data.email,
      'Service Interested In: ' + data.service,
      'Message: ' + (data.message || '—'),
      'Submitted: ' + data.submittedAt + ' IST',
      '',
      'F-127, First Floor, Downtown Mall, New Town, Kolkata',
      'Studio WhatsApp/Call: ' + phone,
    ].join('\n')
  }

  function mailtoLink(to, subject, body) {
    return (
      'mailto:' +
      encodeURIComponent(to) +
      '?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(body)
    )
  }

  function downloadCopy(data) {
    var html =
      '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Biophilic Studio Enquiry — ' +
      escapeHtml(data.fullName) +
      '</title></head><body><h1>Biophilic Studio</h1><pre>' +
      escapeHtml(emailBody(data)) +
      '</pre></body></html>'
    var blob = new Blob([html], { type: 'text/html;charset=utf-8' })
    var url = URL.createObjectURL(blob)
    var a = document.createElement('a')
    a.href = url
    a.download =
      'biophilic-studio-enquiry-' +
      data.fullName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') +
      '.html'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  if (form && receipt && receiptBody) {
    form.addEventListener('submit', function (e) {
      e.preventDefault()
      var data = readForm()
      if (!data) return
      var err = validate(data)
      if (err) {
        if (errorEl) {
          errorEl.textContent = err
          errorEl.classList.remove('hidden')
        }
        return
      }
      if (errorEl) errorEl.classList.add('hidden')
      lastPayload = data
      renderReceipt(data)
      track('enquiry_submit_legacy', { service: data.service })

      var body = emailBody(data)
      var emailMe = document.getElementById('receipt-email-me')
      var emailStudio = document.getElementById('receipt-email-studio')
      if (emailMe) emailMe.href = mailtoLink(data.email, 'Your Biophilic Studio enquiry copy', body)
      if (emailStudio) {
        emailStudio.href = mailtoLink(STUDIO_EMAIL, 'Biophilic Studio enquiry — ' + data.fullName, body)
      }

      form.classList.add('hidden')
      receipt.hidden = false
      receipt.classList.remove('hidden')
      receipt.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    })

    var printBtn = document.getElementById('receipt-print')
    var dlBtn = document.getElementById('receipt-download')
    var againBtn = document.getElementById('receipt-again')
    if (printBtn) printBtn.addEventListener('click', function () { window.print() })
    if (dlBtn) {
      dlBtn.addEventListener('click', function () {
        if (lastPayload) downloadCopy(lastPayload)
      })
    }
    if (againBtn) {
      againBtn.addEventListener('click', function () {
        form.reset()
        receipt.hidden = true
        receipt.classList.add('hidden')
        form.classList.remove('hidden')
        lastPayload = null
        form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      })
    }
  }
})()
