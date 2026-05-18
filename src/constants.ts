import { Service } from './types';
import nailImage1 from '@/src/assets/images/regenerated_image_1778963959469.png';
import nailImage2 from '@/src/assets/images/regenerated_image_1778963964095.png';
import hairImage1 from '@/src/assets/images/regenerated_image_1778964791056.png';

export const SERVICES: Service[] = [
  {
    id: 'f1',
    name: 'Glow Signature Facial',
    description: 'A rejuvenating 60-minute facial that deep cleanses and restores your natural glow using organic botanical extracts.',
    price: 85,
    duration: '60 min',
    category: 'Facial',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'f2',
    name: 'Hydrating Seaweed Wrap',
    description: 'Intense hydration treatment with cold-pressed seaweed extracts to firm and detoxify the skin.',
    price: 120,
    duration: '75 min',
    category: 'Facial',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'm1',
    name: 'Deep Tissue Balance',
    description: 'Focuses on realigning deeper layers of muscles and connective tissue to relieve chronic aches.',
    price: 110,
    duration: '60 min',
    category: 'Massage',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'm2',
    name: 'Aromatherapy Zen',
    description: 'A gentle massage using essential oils to promote relaxation and reduce stress levels.',
    price: 95,
    duration: '60 min',
    category: 'Massage',
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'n1',
    name: 'Luxury Gel Manicure',
    description: 'Premium nail care including shaping, cuticle work, and a long-lasting gel finish with a relaxing hand massage.',
    price: 55,
    duration: '45 min',
    category: 'Nails',
    image: nailImage1,
  },
  {
    id: 'n2',
    name: 'Spa Pedicure Ritual',
    description: 'An indulgent treatment for your feet involving exfoliation, hydration, and expert nail care.',
    price: 65,
    duration: '60 min',
    category: 'Nails',
    image: nailImage2,
  },
  {
    id: 'h1',
    name: 'Botanical Hair Therapy',
    description: 'Deep conditioning treatment using plant-based proteins to restore hair health and shine.',
    price: 75,
    duration: '50 min',
    category: 'Hair',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'h2',
    name: 'Style & Blowout',
    description: 'Perfect for any occasion. Includes wash, scalp massage, and expert styling.',
    price: 45,
    duration: '40 min',
    category: 'Hair',
    image: hairImage1,
  }
];

export const SALON_INFO = {
  name: 'The Beauty Hub & Spa',
  whatsapp: '27635596978',
  address: '14 Devereaux Avenue, East London, South Africa, 5200',
  phone: '063 559 6978',
  facebook: 'https://web.facebook.com/profile.php?id=61569411265263',
};

export const TIME_SLOTS = [
  '09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
];

export const MENU_CATEGORIES = [
  {
    title: "HAIR STYLES",
    items: [
      { id: "hs1", name: "Shave + wash", price: 100 },
      { id: "hs2", name: "Shave blade", price: 100 },
      { id: "hs3", name: "Bay fade & wash", price: 80 },
      { id: "hs4", name: "Fade / men & wash", price: 100 },
      { id: "hs5", name: "Ladies cut & wash", price: 150 },
      { id: "hs6", name: "Kids cut & wash (Big)", price: 150 },
      { id: "hs7", name: "Kids cut & wash (Small)", price: 60 },
      { id: "hs8", name: "Beard", price: 50 },
      { id: "hs9", name: "Cut & dye black", price: 150 },
      { id: "hs10", name: "S-curls & cut", price: 260 },
      { id: "hs11", name: "S-curls cut & dye", price: 360 },
      { id: "hs12", name: "Blow out", price: 150 },
      { id: "hs13", name: "Soft'n free", price: 250 },
      { id: "hs14", name: "Dark & lovely", price: 250 },
      { id: "hs15", name: "Long & lasting", price: 250 },
      { id: "hs16", name: "Dye black", price: 150 },
      { id: "hs17", name: "English cut & iron", price: 250 },
      { id: "hs18", name: "Hair wash", price: 100 },
      { id: "hs19", name: "Bleach", price: 200 },
      { id: "hs20", name: "Perm", price: 230 },
      { id: "hs21", name: "English cut, relaxer & iron", price: 350 },
      { id: "hs22", name: "Colour grey / white", price: 450 },
      { id: "hs23", name: "Other colours & cut", price: 250 },
      { id: "hs24", name: "Eyebrow tint", price: 200 },
      { id: "hs25", name: "Hair treatment", price: 150 },
      { id: "hs26", name: "Facial scrub & cut", price: 250 },
      { id: "hs27", name: "Facial scrub only", price: 150 },
      { id: "hs28", name: "Treatment", price: 150 },
    ]
  },
  {
    title: "WAXING & THREADING",
    items: [
      { id: "wt1", name: "Lip Wax", price: 60 },
      { id: "wt2", name: "Brown Shape Only", price: 50 },
      { id: "wt3", name: "Brown Shape & Lip Wax", price: 100 },
      { id: "wt4", name: "Lip & Chin", price: 100 },
      { id: "wt5", name: "Lip, Chin & Brow Shape", price: 150 },
      { id: "wt6", name: "Full Facial Wax / Thread", price: 160 },
      { id: "wt7", name: "Under Arm", price: 100 },
      { id: "wt8", name: "Forearm", price: 160 },
      { id: "wt9", name: "Full Arm", price: 130 },
      { id: "wt10", name: "Bikini (Basic)", price: 140 },
      { id: "wt11", name: "Brazilian", price: 220 },
      { id: "wt12", name: "Hollywood", price: 200 },
      { id: "wt13", name: "Half Leg Wax", price: 180 },
      { id: "wt14", name: "Three Quarter Leg Wax", price: 300 },
      { id: "wt15", name: "Full Leg Wax", price: 330 },
      { id: "wt16", name: "Half Leg Wax & Brazilian/Hollywood", price: 360 },
      { id: "wt17", name: "3/4 Leg Wax & Brazilian/Hollywood", price: 250 },
      { id: "wt18", name: "Full Leg Wax & Brazilian/Hollywood", price: 250 },
      { id: "wt19", name: "Back", price: 250 },
      { id: "wt20", name: "Chest & Stomach", price: 200 },
    ]
  },
  {
    title: "HAIR WASH ( Afro )",
    items: [
      { id: "hwa1", name: "Hair Wash (Afro)", price: 250 },
      { id: "hwa2", name: "Restore", price: 80.00 },
      { id: "hwa3", name: "Plaits (Own Hair)", price: 200 },
      { id: "hwa4", name: "Plaits (Fibre)", price: 250 },
      { id: "hwa5", name: "Conrows (Small)", price: 270 },
      { id: "hwa6", name: "Conrows (Lines)", price: 350 },
      { id: "hwa7", name: "Plaits (Fibre)", price: 250 },
      { id: "hwa8", name: "Side Conrows", price: 370 },
      { id: "hwa9", name: "Upstyles", price: 400 },
    ]
  },
  {
    title: "BRAIDS",
    items: [
      { id: "br1", name: "Jumbo Braids", price: 400 },
      { id: "br2", name: "Beaded Braids (Bob)", price: 350 },
      { id: "br3", name: "Beaded Braids (Long)", price: 400 },
      { id: "br4", name: "Medium Braids", price: 450 },
      { id: "br5", name: "Small Braids", price: 500 },
      { id: "br6", name: "Knotless Braids", price: 600 },
      { id: "br7", name: "Knotless Braids (Bob)", price: 400 },
      { id: "br8", name: "Fulani Braids", price: 650 },
      { id: "br9", name: "Twisted Braids", price: 750 },
    ]
  },
  {
    title: "WIGS",
    items: [
      { id: "wg1", name: "Wig / Weaves Installation", price: 400 },
      { id: "wg2", name: "Wig / Weaves Styling", price: 150 },
      { id: "wg3", name: "Wig / Weaves Making", price: 300 },
      { id: "wg4", name: "Wig / Weaves Wash Or Treatment", price: 300 },
    ]
  },
  {
    title: "GEL NAILS",
    items: [
      { id: "gn1", name: "Gel overlay on hands plain", price: 250 },
      { id: "gn2", name: "Gel overlay on hands & nail art", price: 300 },
      { id: "gn3", name: "Gel overlay on toes plain", price: 200 },
      { id: "gn4", name: "Gel overlay on toes & nail art", price: 250 },
      { id: "gn5", name: "Gel Overlay on toes with tips plain", price: 300 },
      { id: "gn6", name: "Gel Full set on hands with short plain", price: 350 },
      { id: "gn7", name: "Gel Full set on hands medium length plain", price: 450 },
      { id: "gn8", name: "Gel full set on hands long length plain", price: 750 },
      { id: "gn9", name: "XL Plain", price: 850 },
      { id: "gn10", name: "2XL Plain", price: 650 },
      { id: "gn11", name: "3XL Plain", price: 400 },
      { id: "gn12", name: "Full set of French nails short length plain", price: 350 },
      { id: "gn13", name: "Two tips on toes & gel plain", price: 230 },
      { id: "gn14", name: "Full set of matte nails", price: 450 },
      { id: "gn15", name: "Full set of chrome nails", price: 450 },
      { id: "gn16", name: "Full set of cat eye nails", price: 450 },
      { id: "gn17", name: "Full set of glow in the dark", price: 450 },
    ]
  },
  {
    title: "SOAK OFF",
    items: [
      { id: "so1", name: "Gel / Acrylic soak off", price: 100 },
      { id: "so2", name: "Steam soak off", price: 150 },
      { id: "so3", name: "Non-Redo nail soak off", price: 100 },
    ]
  },
  {
    title: "ACRYLIC NAILS",
    items: [
      { id: "an1", name: "Acrylic overlay plain", price: 300 },
      { id: "an2", name: "Acrylic overlay & nail art", price: 350 },
      { id: "an3", name: "Full set acrylic nails", price: 400 },
      { id: "an4", name: "Full set of acrylic & nail art", price: 450 },
    ]
  },
  {
    title: "BODY MASSAGE",
    items: [
      { id: "bm1", name: "Feet massage 30mins", price: 200 },
      { id: "bm2", name: "Swedish full Body massage 60mins", price: 550 },
      { id: "bm3", name: "Swedish back, neck & shoulder massage 30mins", price: 350 },
      { id: "bm4", name: "Hot stone full body massage 60mins", price: 400 },
      { id: "bm5", name: "Hot stone Back, Neck & shoulder massage 30mins", price: 600 },
      { id: "bm6", name: "Aromatherapy Full Body massage 30mins", price: 400 },
      { id: "bm7", name: "Aromatherapy Full back, neck & shoulder massage 30mins", price: 550 },
      { id: "bm8", name: "Indian Head Massage 30mins", price: 250 },
      { id: "bm9", name: "Electric therapy massage & feet scrub 30mins", price: 550 },
      { id: "bm10", name: "Gel overlay on toes or Cut & buff / Gloss", price: 350 },
    ]
  },
  {
    title: "FEET TREATMENT",
    items: [
      { id: "ft1", name: "Nail Polish", price: 200 },
      { id: "ft2", name: "Cut & Buff / Gloss", price: 200 },
      { id: "ft3", name: "Only Feet scrub", price: 350 },
    ]
  },
  {
    title: "NAIL ART",
    items: [
      { id: "na1", name: "Crystal stone 2 nail", price: 100 },
      { id: "na2", name: "Glittering art nails", price: 50 },
      { id: "na3", name: "Chrome art 2 nails", price: 100 },
      { id: "na4", name: "Marble art nails", price: 80 },
      { id: "na5", name: "Acrylic dry flower two nails", price: 100 },
    ]
  },
  {
    title: "NAIL FILLS",
    items: [
      { id: "nf1", name: "Full set of acrylic refill plain", price: 300 },
      { id: "nf2", name: "Full set of acrylic refill & nail art", price: 350 },
      { id: "nf3", name: "Gel overlay refill plain", price: 250 },
      { id: "nf4", name: "Gel overlay refill & nail art", price: 270 },
    ]
  },
  {
    title: "PERMANENT & SEMI PERMANENT BROWS",
    items: [
      { id: "pb1", name: "Ombre Brow semi/permanent", price: 1500 },
      { id: "pb2", name: "Micro shedding/shedding", price: 1600 },
      { id: "pb3", name: "On special come 2 for", price: 2000 },
      { id: "pb4", name: "Touch up", price: 850 },
      { id: "pb5", name: "Tweezing / shaping", price: 50 },
    ]
  },
  {
    title: "EYELASHES EXTENSION",
    items: [
      { id: "ee1", name: "Classic set", price: 350 },
      { id: "ee2", name: "Volume set", price: 400 },
      { id: "ee3", name: "Classic 2-3 weeks", price: 250 },
      { id: "ee4", name: "Volume 2-3 weeks", price: 300 },
    ]
  }
];
