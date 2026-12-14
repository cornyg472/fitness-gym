// Edit text, prices, photos and contact details here.
export const photo = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`

export const links = ['Home', 'About', 'Programs', 'Membership', 'Contact']

export const contact = {
  phone: '+254 748733068',
  email: 'geraldmutua2005@gmail.com',
  location: 'Your Street, Your Town, Kenya',
  whatsapp: '254748733068', // country code + number, digits only
}

export const social = { Instagram: 'https://instagram.com/', Facebook: 'https://facebook.com/', Youtube: 'https://youtube.com/' }

export const programs = [
  ['Strength Training', 'Build real power with barbells, racks and coached lifts.', '1517836357463-d25dfeac3438'],
  ['Weight Loss', 'Combine smart training and steady habits to reach a healthier weight.', '1571019614242-c5c5dee9f50b'],
  ['Cardio Training', 'Improve stamina and heart health with runs and intervals.', '1538805060514-97d9cc17730c'],
  ['Personal Training', 'One-to-one coaching shaped around your goals.', '1549060279-7e168fcee0c2'],
  ['Muscle Building', 'Add size with progressive, structured resistance work.', '1581009146145-b5ef050c2e1e'],
  ['Group Fitness', 'High-energy classes where the whole room pushes together.', '1518611012118-696072aa579a'],
]

export const plans = [
  { name: 'Basic', price: 2500, perks: ['Gym access', 'Basic equipment', 'Locker access'] },
  { name: 'Standard', price: 4500, featured: true, perks: ['Full gym access', 'Group classes', 'Fitness assessment'] },
  { name: 'Premium', price: 8000, perks: ['Full gym access', 'Personal training sessions', 'Nutrition guidance', 'Priority support'] },
]
