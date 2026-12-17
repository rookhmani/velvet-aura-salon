const make = (slug, name, blurb, items) => ({ slug, name, blurb, items: items.map(([title, mins, price]) => ({ title, mins, price })) });

export const services = [
  make('hair', 'Hair', 'Cuts, colour and care shaped around your routine.', [['Cut and finish', 60, 900], ['Nourishing ritual', 45, 1200], ['Global colour', 120, 2800]]),
  make('skin', 'Skin', 'Gentle facials in a quiet, softly lit room.', [['Express cleanse', 30, 700], ['Classic facial', 60, 1500], ['De-tan care', 45, 1100]]),
  make('nails', 'Nails', 'Neat shaping, soft hands and your choice of shade.', [['Manicure', 45, 600], ['Pedicure', 60, 900], ['Nail art', 30, 500]]),
  make('makeup', 'Makeup', 'Looks for everyday plans and big occasions.', [['Day look', 45, 1800], ['Evening look', 60, 2500], ['Bridal trial', 90, 3500]]),
  make('spa', 'Spa', 'Slow massages and body rituals for an unhurried hour.', [['Head massage', 30, 600], ['Back massage', 45, 1400], ['Body ritual', 90, 3000]]),
  make('grooming', 'Grooming', 'Beard, brow and tidy-up services for everyone.', [['Beard shaping', 30, 400], ['Brow threading', 15, 150], ['Clean-up', 45, 800]]),
];

export const faqs = [
  ['Is Velvet Aura a real salon?', 'No. It is a fictional concept created by MANI10X.'],
  ['Are these prices real?', 'No. All prices and durations are sample figures.'],
  ['Can I book a visit?', 'The form shows how booking would work. No appointment is made.'],
  ['What if I have an allergy?', 'In a real salon, tell your stylist before any service begins.'],
];
