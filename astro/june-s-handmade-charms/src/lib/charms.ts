// The four kinds are June's own words from her quick brief. Photos are generated stand-ins.
import phone1 from '../assets/gen-phone-1.jpg';
import phone2 from '../assets/gen-phone-2.jpg';
import phone3 from '../assets/gen-phone-3.jpg';
import bookmark2 from '../assets/gen-bookmark-2.jpg';
import bag1 from '../assets/gen-bag-1.jpg';
import bag2 from '../assets/gen-bag-2.jpg';
import key1 from '../assets/gen-key-1.jpg';

export type Listing = { photo: ImageMetadata; alt: string };
export type Kind = { id: string; name: string; single: string; listings: Listing[] };

export const kinds: Kind[] = [
  { id: 'phone', name: 'Phone charms', single: 'Phone charm', listings: [
    { photo: phone1, alt: 'Short beaded charm tied to the corner of a plain cream phone case' },
    { photo: phone2, alt: 'Three short beaded phone charms with cream, marigold and green loop cords' },
    { photo: phone3, alt: 'Hand holding a sage green phone case with a beaded charm hanging from it' },
  ] },
  { id: 'bookmark', name: 'Bookmark charms', single: 'Bookmark charm', listings: [
    { photo: bookmark2, alt: 'Two beaded bookmark charms with green and marigold tassels on a linen book' },
  ] },
  { id: 'bag', name: 'Bag charms', single: 'Bag charm', listings: [
    { photo: bag1, alt: 'Beaded bag charm with a brass clip hanging from a canvas tote handle' },
    { photo: bag2, alt: 'Beaded bag charm in green and marigold clipped to a tan leather bag' },
  ] },
  { id: 'key', name: 'Keychains', single: 'Keychain', listings: [
    { photo: key1, alt: 'Beaded keychain loop with two brass keys on a timber table' },
  ] },
];
