/* ==========================================================================
   pcodo.in — database (built-in copy)

   Website pehle Google Sheet se data leti hai (neeche sheet.id).
   Sheet na khule toh yeh copy dikhti hai. Naya content Sheet me hi daalein.

   Sheet: https://docs.google.com/spreadsheets/d/1w7eKZCvCZs7NMBNtTkR0ZtMCYZy_sA_goKt_0rroqYA/edit
   ========================================================================== */
window.PCODO_DB = {
  sheet: {
    id: '1w7eKZCvCZs7NMBNtTkR0ZtMCYZy_sA_goKt_0rroqYA',
    enabled: true
  },

  site: {
    name: 'pcodo.in',
    tagline: 'Videos, apps and files in one clean place.',
    description: 'Download MP4 videos, Android apps and more. Direct links, no ads and no pop-ups.',
    email: '',
    showDemo: 'yes',
    footer: 'Direct downloads. No ads, no pop-ups.'
  },

  apps: [
    {
      id: 'demo-app', name: 'Demo app', version: '1.0.0', date: '2026-11-30',
      icon: '', color: '#0f766e',
      description: 'Sample app card. Apni asli APK ka link links tab me daalein — yeh placeholder file install nahi hogi.',
      demo: 'yes'
    }
  ],

  movies: [
    {
      id: 'demo-movie-1', title: 'Demo movie one', year: '2026', language: 'Hindi', genre: 'Sample',
      poster: '', color: '', date: '2026-11-28',
      description: 'Sample folder: movie ke andar quality options kaise dikhte hain. Asli movie ka link aap daalenge.',
      demo: 'yes'
    },
    {
      id: 'demo-movie-2', title: 'Demo movie two', year: '2025', language: 'Hindi', genre: 'Sample',
      poster: '', color: '', date: '2026-09-14',
      description: 'Doosra sample folder, sirf layout dikhane ke liye.',
      demo: 'yes'
    }
  ],

  files: [
    {
      id: 'intro-video', name: 'Intro video', type: 'video', size: '99 KB', date: '2026-12-02',
      description: 'Five-second test clip. Use the info button to preview it before downloading.',
      featured: 'yes', url: 'files/intro-video.mp4', demo: 'yes'
    },
    {
      id: 'guide', name: 'How to use this page', type: 'document', size: '5 KB', date: '2026-10-20',
      description: 'Two-page guide for the site owner: add files, edit the list, upload.',
      featured: 'no', url: 'files/guide.pdf', demo: 'yes'
    },
    {
      id: 'starter-kit', name: 'Starter kit', type: 'archive', size: '646 B', date: '2026-09-30',
      description: 'Small zip with a readme, notes and a CSV file.',
      featured: 'no', url: 'files/starter-kit.zip', demo: 'yes'
    },
    {
      id: 'release-notes', name: 'Release notes', type: 'document', size: '408 B', date: '2026-09-18',
      description: 'Plain-text summary of what this template includes.',
      featured: 'no', url: 'files/release-notes.txt', demo: 'yes'
    }
  ],

  links: [
    { item: 'demo-app', label: 'v1.0.0 · universal', size: '310 B', url: 'files/demo-app.apk' },
    { item: 'demo-app', label: 'v1.0.0 · arm64-v8a', size: '310 B', url: 'files/demo-app.apk' },
    { item: 'demo-movie-1', label: '480p x264', size: '998 MB', url: 'files/intro-video.mp4' },
    { item: 'demo-movie-1', label: '720p x264', size: '1.4 GB', url: 'files/intro-video.mp4' },
    { item: 'demo-movie-1', label: '1080p HEVC', size: '2.3 GB', url: 'files/intro-video.mp4' },
    { item: 'demo-movie-2', label: '480p x264', size: '650 MB', url: 'files/intro-video.mp4' },
    { item: 'demo-movie-2', label: '720p x264', size: '1.1 GB', url: 'files/intro-video.mp4' }
  ],

  youtube: [
    {
      id: 'demo-youtube', title: 'Demo YouTube link', url: 'https://www.youtube.com/', date: '2026-11-20',
      description: 'Apna YouTube video link yahan daalein.', demo: 'yes'
    }
  ],

  socials: [
    { network: 'youtube', url: '' },
    { network: 'instagram', url: '' },
    { network: 'facebook', url: '' },
    { network: 'telegram', url: '' },
    { network: 'whatsapp', url: '' },
    { network: 'app', url: '' }
  ]
};
