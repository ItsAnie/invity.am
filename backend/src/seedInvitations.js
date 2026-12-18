const db = require('./config/firebase');

const invitations = [
  {
    id: 'invitation-001',
    title: {
      hy: 'Elegance',
      ru: 'Elegance',
      en: 'Elegance'
    },
    category: 'wedding',
    price: 13000,
    image: 'https://invity-am.vercel.app/invitations/framy-img1.png',
    previewUrl: 'https://elegant-wedding-phi.vercel.app/',
    description: {
      hy: 'Նուրբ շեշտադրումներով և մինիմալիստական էսթետիկայով շքեղ հրավիրատոմս:',
      ru: 'Роскошное приглашение с элегантными акцентами и минималистичной эстетикой.',
      en: 'A elegant digital invitation featuring soft gold accents and timeless typography.'
    },
    features: ['rsvp', 'music', 'map', 'countdown', 'gallery']
  },

  {
    id: 'invitation-002',
    title: {
      hy: 'Velvet',
      ru: 'Velvet',
      en: 'Velvet'
    },
    category: 'wedding',
    price: 13000,
    image: 'https://invity-am.vercel.app/invitations/framy-img2.png',
    previewUrl: 'https://luxe-invitation.vercel.app/',
    description: {
      hy: 'Տաք երանգներ, անիմացիոն վառ շեշտադրումներ և ռոմանտիկ մթնոլորտ:',
      ru: 'Тёплые оттенки, яркие анимационные акценты и романтическая атмосфера.',
      en: 'Warm tones, vibrant animated accents, and a romantic atmosphere.'
    },
    features: ['rsvp', 'music', 'map', 'countdown', 'schedule']
  },

  {
    id: 'invitation-004',
    title: {
      hy: 'Bluebell',
      ru: 'Bluebell',
      en: 'Bluebell'
    },
    category: 'birthday',
    price: 10900,
    image: 'https://invity-am.vercel.app/invitations/birthday.png',
    previewUrl: 'https://birthday-invitation-omega.vercel.app/',
    description: {
      hy: 'Վառ, ժամանակակից և հանդիսավոր դիզայն ծննդյան տոնակատարությունների համար:',
      ru: 'Яркий, современный и торжественный дизайн для празднования дня рождения.',
      en: 'Vibrant, modern, and celebratory design for memorable birthday milestones.'
    },
    features: ['rsvp', 'map', 'countdown', 'gallery']
  },

  {
    id: 'invitation-006',
    title: {
      hy: 'Classic',
      ru: 'Classic',
      en: 'Classic'
    },
    category: 'wedding',
    price: 13900,
    image: 'https://invity-am.vercel.app/invitations/museum.png',
    previewUrl: 'https://elaris-wedding-003.vercel.app/',
    description: {
      hy: 'Նրբաճաշակ սպիտակ ծաղիկների կոմպոզիցիա և թեթև անիմացիոն էֆեկտներ:',
      ru: 'Композиция из белых цветов с деликатными анимационными эффектами.',
      en: 'Graceful white florals paired with delicate animations for refined weddings.'
    },
    features: ['rsvp', 'map', 'countdown', 'gallery']
  },
];

async function seedInvitations() {
  try {
    for (const invitation of invitations) {
      const { id, ...data } = invitation;

      await db.collection('invitations').doc(id).set(data);

      console.log(`✅ Added: ${id}`);
    }

    console.log('\n🎉 All invitations added successfully!');
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

seedInvitations();