// Update this file when event details, lineup, playlist, or the archive changes.
const assets = {
  partner0: new URL('../assets/partner0.png', import.meta.url).href,
  partner1: new URL('../assets/partner00.png', import.meta.url).href,
  partner2: new URL('../assets/partners000.jpg', import.meta.url).href,
  partner3: new URL('../assets/partners0000.jpg', import.meta.url).href,
  partner4: new URL('../assets/partners00000.jpg', import.meta.url).href,
  partner5: new URL('../assets/partners000000.png', import.meta.url).href
};

export const currentEvent = {
  year: 2026,
  edition: '4.0',
  theme: 'Goodly Heritage',
  date: '2026-12-27',
  timeZone: 'Africa/Lagos',
  startTime: '4:00pm',
  venue: 'Solutions Arena',
  location: 'Onipanu, Lagos, Nigeria',
  directions: 'https://www.google.com/maps/search/?api=1&query=Solutions+Arena+Onipanu+Lagos+Nigeria',
  hero: {
    src: '/images/worship.jpg',
    alt: 'The congregation gathered before the Asher Praise stage at a previous concert',
    caption: 'A moment from Asher Praise.',
    invitation: ['A gathering of hearts.', 'An offering of praise.', 'A heritage we share.']
  },
  registration: {
    status: 'open',
    priceLabel: 'free',
    openLabel: 'Free registration',
    closedLabel: 'Registration closed',
    endpoint: 'https://bitsos-backend-123.onrender.com/asherpraise',
    closedMessage: 'Registration for this event is currently closed.'
  },
  volunteer: {
    endpoint: 'https://bitsos-backend-123.onrender.com/asherpraise/volunteer'
  },
  prayer: {
    endpoint: 'https://bitsos-backend-123.onrender.com/asherpraise/playlist'
  },
  playlist: {
    tracks: [
      { artist: 'Lekan Remilekun Amos', title: 'Breaking News', platform: 'Apple Music', src: 'https://music.apple.com/us/album/breaking-news-single/1799713838' },
      { artist: 'Favour Ojo', title: '55 Minutes Soaking Worship', platform: 'YouTube', src: 'https://www.youtube.com/watch?v=aIDIG5XjDnw' },
      { artist: 'Oyinkansola feat. Samson, Kenny Smith and HATTYLOLA', title: 'Goodness of God (spoken word)', platform: 'Audiomack profile', src: 'https://audiomack.com/oyinkansolla-1' },
      { artist: 'Solomon Mayowa', title: 'Maa Bo (Come to Him)', platform: 'Apple Music', src: 'https://music.apple.com/us/album/maa-bo-come-to-him-single/6829330044' },
      { artist: 'Tosin Bee', title: 'Songs of Joy', platform: 'YouTube', src: 'https://www.youtube.com/watch?v=9x1jpT2R6WA' },
      { artist: 'George Oluwafemi Sunday feat. Israel Classic', title: 'Emi Mimo Wole', platform: 'Apple Music', src: 'https://music.apple.com/us/song/1744032887' },
      { artist: 'Saelem', title: 'Pain Killer', platform: 'YouTube', src: 'https://www.youtube.com/watch?v=taq7u99UBuc' },
      { artist: 'Judikay', title: 'The Conqueror’s Chant (Agalliao)', platform: 'YouTube', src: 'https://www.youtube.com/watch?v=okduuYtZV_8' },
      { artist: 'Harjovy', title: 'OTIWO (Live)', platform: 'Apple Music', src: 'https://music.apple.com/us/album/otiwo-live-single/1812319643' }
    ]
  },
  partners: [
    { src: assets.partner0, alt: 'Asher Praise event partner' },
    { src: assets.partner1, alt: 'Asher Praise event partner' },
    { src: assets.partner2, alt: 'Asher Praise event partner' },
    { src: assets.partner3, alt: 'Asher Praise event partner' },
    { src: assets.partner4, alt: 'Asher Praise event partner' },
    { src: assets.partner5, alt: 'Asher Praise event partner' }
  ],
  ministers: [
    ['Lekan Remilekun Amos', 'lekan-remilekun-amos.jpeg'],
    ['Favour Ojo', 'favour-ojo.jpeg'],
    ['HATTYLOLA', 'hattylola.jpeg'],
    ['Solomon Mayowa', 'solomon-mayowa.jpeg'],
    ['Tosin Bee', 'tosin-bee.jpeg'],
    ['Israel Classic', 'israel-classic.webp'],
    ['Saelem', 'saelem.jpeg'],
    ['Judikay', 'judikay.jpeg'],
    ['Harjovy', 'harjovy.jpeg']
  ].map(([name, filename]) => ({
    id: name.toLowerCase().replaceAll(' ', '-'),
    name,
    status: 'announced',
    publicationApproved: true,
    image: new URL(`../assets/ministers/${filename}`, import.meta.url).href
  }))
};

export const site = {
  name: 'Asher Praise Concert',
  url: 'https://asherpraiseconcert.com',
  logo: '/images/logo.png',
  email: 'pr@asherpraiseconcert.com',
  phones: ['+2348067021210', '+2348166906999'],
  socials: [{
    name: 'Instagram',
    url: 'https://www.instagram.com/asherpraiseconcert/'
  }, {
    name: 'Facebook',
    url: 'https://web.facebook.com/groups/3619767918302573/'
  }, {
    name: 'YouTube',
    url: 'https://www.youtube.com/@adegokeadedamola159'
  }],
  convener: {
    name: 'ADEGOKE.',
    image: '/images/convener.jpg',
    quote: 'O Praise ye the LORD\nAll ye heavenly hosts\nThe great hour is at hand',
    paragraphs: ['With this song one Saturday evening, a young man who had witnessed the miraculous heralded the manifestation of the promised. Barely three decades before, a sexton at the St. Saviour’s Church Ijebu Ode had shared his dreams about the outpouring of the Holy Spirit, nudging parishioners into prayers.', 'Because we believe in the mighty power of God to intervene in our own time, we sing the promised in ASHERS PRAISE expectant of another outpouring of the Holy Spirit.', 'Join us as we tell the story of manifestation, and as we plan a most impactful Praise Concert in the city of Lagos, mindful of the historicity of our endeavor, and confident of what it brings to bear.']
  }
};

export const archive = {
  year: 2024,
  url: 'https://drive.google.com/drive/folders/1z-KL5MZZnRHSel9emznLdSCLVVXoUQtF',
  video: 'https://www.youtube.com/watch?v=M0Vcngki7Cs',
  photos: [{
    src: new URL('../assets/homepage/AYAM2053.jpg', import.meta.url).href,
    alt: 'A singer in white raises one hand under green stage lights',
    caption: 'A hand raised in praise'
  }, {
    src: new URL('../assets/homepage/AYAM4978.jpg', import.meta.url).href,
    alt: 'A vocalist sings into a microphone in front of the concert screen',
    caption: 'A song of worship'
  }, {
    src: new URL('../assets/homepage/AYAM5162.jpg', import.meta.url).href,
    alt: 'A concertgoer worships with eyes closed among the red seats',
    caption: 'A moment of prayer'
  }],
  galleryImages: [
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYTU4HGpevxPFU1uKP5lWF-Pyg13qomE55dP4T9uoZjyWKmu9b4TfY7HeITTjXz4PGAp0ZclPP68WfbyJxBRRmQecXjbsg=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYQMEJmEe0vt4Gkqzi66RX2ZDcPv3zey3MA3Imx99gKuuqXyVGWOigqXLL6JPXXBeBoToqNg2Va5MFhqHri_IM736Is1=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYRNoB7nS2UrtWTNwXTL75FKug0WVOHN8viTrxJwnVvUwdrAEWMFRo7a_FXJUnrG2Tgj0KJHmAovn0rB9BCRkZQF_9-k=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYTvrC1PriH5q_s3zdSFxPhv4sDYcA86E79OBcx-sGvxiR3m-FaUe9ze-3d5WzMDC37D9MT3hEyKGpMi5J9gFe7gnArTUQ=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYTGvxuyZ6eY6DVGxmk8EZkH2T3BDJx3r-Op9j3gk-DUwY-LXdIA6YDK5HDsz5IQYfsPuMFkitklU9Lp40IlxgVInFjK=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AKGpihaYjl1YdcDskPhAAG2FRlGya3SK6LLLBGQYp1NEkd4sBYpG8HknKWGEG8WtBlnBjMYS58LzqBOPcvVXFf84zgLambMehw=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AKGpihYnhb-Ee3uf525rUVh678WkVPJcMBkU4IvDHbZnuad_0rGbIz1R48FfngW8kXF4YaMq8m8JchJn8FaZ6C4s2Un0RbEgNQ=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AKGpihZPeNQhR16NyiaPlqmHiJ0QYQuUgR5SMLvEh_7d_9q_ShiN5zTfXy_O4AZyFrpiEdKcuHT_5bLkIGgkg2UJfu2oqfusXg=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYQXqql-0gMhbGA_QtJAR2lhA4AEXI4pZzany7x0kD8auEELV3L28TwjkqdYSGCJQ2sV8SYqr6u8B6rWBx1aPpsAYjCd=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYQjPyOtz3va6I4alf44FtZBtvcTDirT_jk7W8FaLAWnXsQfgo_KoPI86oECo-40ZBep4ZlqPoExOADgW28HRV8ZR5x01w=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYR6xctOp_iFQUgh5fsM4rJRJ13v1JYUzbr7PW5qlMCwIdlfbwccfNhOjpGotd_SV467me3Old3JK8hlBx8v5oqUdXIipg=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYQdzjM40XOaR4y0QAJKYH_YZYwRtGwdvksj9E7ZwW8ygZyN4Qq6IyZFJpnboYH3g-LuCaEzFUtXiQTiWH4t8B2jciSPxA=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYQnkTr8RKtp7zWgcBoPBSjkpFXmgIo4MMLfx-G2KSjd3hfrBymK7Dr79Yztzo4jKWnCZnpQ67CvHWM5bjRxMJmtroypVg=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AKGpihZ5fEOrocoZzS_VC7n2dGdSMJoX91w4-uZpIGdWFxdlToB6ax50eDElZ23zq8P4KCX82jJbVoPzAaZjF0MIVWjG4MWc=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYQgxofBD3QFxR6N3WZu4LGhNxrH_AemDllk2XW8T0tKa1vcPPWoMu7sm1LihThPYGg_G-aj0d8qZsqv860c2sF1PULLNA=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYQDR87Z9kjR6VgLUYaA4jxIIgussAA1XDdBKrZkgwinylAwzZOsoQ0cWl3Zusct6gkEugVWDZelcejl7kXsdAcbH6nmOQ=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AKGpihaWfqg6JAhSxhTQydSZE8BR4ZO0LD24G8D-ny0Yr4GhIDsAjh68cqpJx_63_2xvHGi3e08WUfzwvQ4oUhItXHTDauyPsA=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYTCRzgteRftr8AIZM5O5WlXrL5NKVJOi2051otCfbJsw9ikRSCovH6J9o8tgcWrJLcqeXKQYOEuGpTMNykTFPG485k5=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYSSMzq_epdz5QrRuOFRfcK-lO7i_35oz3fX27FHs5a-VLXWTTucYtx6rRzK8pHPibGNfffNMV2AqfVxcx7hm3vxXAZswg=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYSY_RmFHqS1WHt0N0uMNLSxM1go7Bo29qOtm4Ij2_jpu9UbWiPpB_LmHcqTKDWYKp5G11Z3jCu_i5ciXw8X8PnzbOP6=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYSFX3Lgp5F96uQeuIDHgfz9q0fu3uLSqtnhnttloHhwRCphsqU-7nhDM_MWsEZO-TqoOHz-0f7CKdbUn5zBBGYRDitKWQ=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYRve6iZvMJvUfaiIErp0wRQISMZ9ef2EnJfDmPJkrPpoN444TvWYEvi28h4XdqvwTrzxleCyFtcJyHTGr9IX1tdOu71RA=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYRHRpY2jjavpUdVrSNv6iaN-7pK7RMrL11jb2SsLwuer8AzZDgoq4SQbB9CRTb_v7Xlxw2B4bVKTGIoFjpNdJjFMzbabQ=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYTgLhB1vZ3Q5GY1tqXshc0s6X-4sftUybwl5Mx8L71zJh7PQO2X81iFB20FLk0o3jQTpiw2wlamUGpMfavu7MT1oMbHKQ=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYQxPWaC_e-qa1srIsPL1QOA4CpHZaqL6WZVH0kV1Cb4Dx8elqqOF_9StgHwz55rVTIkZUrmFuAPA73rni5FT6GXCov_=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYQ4OWuewWjooKCYZnv5YZMkSlGdFTtOXUIImgyci2ZXTr9EsByOEmfR0OIe2zKhMT0kSmr08uEeAVKhjVPewixXly-hiQ=s1600',
    'https://lh3.googleusercontent.com/drive-viewer/AEYmBYRXr4WAron5UGNMjapWHasNBkU3R0JnZeOAfJc2ie3xB1WZEesJvQei24CbbAuKPB4aLZQqSUHIHRoozRdP8gjrNXBRpQ=s1600'
  ]
};

export function publishedMinisters(ministers = currentEvent.ministers) {
  return ministers.filter(minister => minister.publicationApproved === true && ['confirmed', 'announced'].includes(minister.status));
}

export function concertDateLabel(event = currentEvent) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: event.timeZone || 'Africa/Lagos'
  }).format(new Date(`${event.date}T12:00:00Z`));
}
