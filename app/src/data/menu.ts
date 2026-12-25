import filterKaapi from "../assets/dishes/filter-kaapi.jpg";
import cortado from "../assets/dishes/cortado.jpg";
import cappuccino from "../assets/dishes/cappuccino.jpg";
import icedLatte from "../assets/dishes/kafal-iced-latte.jpg";
import coldBrew from "../assets/dishes/cold-brew.jpg";
import pourOver from "../assets/dishes/pour-over.jpg";
import masalaChai from "../assets/dishes/masala-chai.jpg";
import hotChocolate from "../assets/dishes/hot-chocolate.jpg";
import butterCroissant from "../assets/dishes/butter-croissant.jpg";
import almondCroissant from "../assets/dishes/almond-croissant.jpg";
import brownie from "../assets/dishes/bal-mithai-brownie.jpg";
import cinnamonRoll from "../assets/dishes/cinnamon-roll.jpg";
import bananaBread from "../assets/dishes/banana-bread.jpg";
import cheesecake from "../assets/dishes/blueberry-cheesecake.jpg";
import thali from "../assets/dishes/pahadi-thali.jpg";
import alooGutke from "../assets/dishes/aloo-ke-gutke.jpg";
import manduaRoti from "../assets/dishes/mandua-roti.jpg";
import kafuli from "../assets/dishes/kafuli.jpg";
import churkani from "../assets/dishes/bhatt-ki-churkani.jpg";
import maggi from "../assets/dishes/maggi.jpg";
import grilledCheese from "../assets/dishes/grilled-cheese-sandwich.jpg";
import chickenSandwich from "../assets/dishes/chicken-sandwich.jpg";
import eggToast from "../assets/dishes/egg-bhurji-toast.jpg";
import salad from "../assets/dishes/garden-salad.jpg";

export type Dish = {
  id: string;
  name: string;
  price: number;
  desc: string;
  veg: boolean;
  photo: string;
  tag?: string;
  serves?: string;
};

export type Section = { id: string; title: string; note: string; items: Dish[] };

export const sections: Section[] = [
  {
    id: "coffee",
    title: "Coffee & chai",
    note: "Beans roasted in the room on Tuesdays",
    items: [
      { id: "filter-kaapi", name: "Filter kaapi", price: 140, veg: true, photo: filterKaapi, tag: "Bestseller", serves: "180 ml", desc: "Chicory-heavy decoction from a stainless steel filter, poured hot into boiled milk and pulled between two tumblers until it foams." },
      { id: "cortado", name: "Cortado", price: 160, veg: true, photo: cortado, serves: "150 ml", desc: "Two shots of the house espresso cut with the same volume of steamed milk. Small, sharp, no foam." },
      { id: "cappuccino", name: "Cappuccino", price: 170, veg: true, photo: cappuccino, serves: "180 ml", desc: "Espresso under a dome of milk foam, dusted with cocoa. The one we make most often." },
      { id: "kafal-iced-latte", name: "Kafal iced latte", price: 220, veg: true, photo: icedLatte, tag: "Must try", serves: "300 ml", desc: "Cold milk, a double shot, and a spoon of kafal berry syrup we cook down in June. Sweet, a little tart." },
      { id: "cold-brew", name: "Cold brew", price: 200, veg: true, photo: coldBrew, serves: "300 ml", desc: "Steeped eighteen hours, served over one big cube. Low acid, tastes of cocoa and dried fruit." },
      { id: "pour-over", name: "Pour over, single estate", price: 240, veg: true, photo: pourOver, serves: "250 ml", desc: "Ask what is on the bar this week. Usually a washed Chikmagalur lot, brewed to order in a V60." },
      { id: "masala-chai", name: "Masala chai", price: 90, veg: true, photo: masalaChai, serves: "150 ml", desc: "Assam leaf boiled with ginger, green cardamom and a little black pepper. Two spoons of sugar unless you say otherwise." },
      { id: "hot-chocolate", name: "Hot chocolate", price: 190, veg: true, photo: hotChocolate, serves: "200 ml", desc: "Dark 55% chocolate melted into milk, no cocoa powder shortcuts. Thick enough to coat the cup." },
    ],
  },
  {
    id: "bakery",
    title: "Bakery & desserts",
    note: "Baked at 6am, gone by evening",
    items: [
      { id: "butter-croissant", name: "Butter croissant", price: 130, veg: true, photo: butterCroissant, tag: "Bestseller", desc: "Laminated over three days with cultured butter. Shatters when you press it." },
      { id: "almond-croissant", name: "Almond croissant", price: 170, veg: true, photo: almondCroissant, desc: "Yesterday's croissant soaked in syrup, filled with frangipane, almonds on top." },
      { id: "bal-mithai-brownie", name: "Bal mithai brownie", price: 140, veg: true, photo: brownie, tag: "Must try", desc: "A dense dark brownie with pieces of Kumaoni bal mithai folded through and a white sugar coating on the top edge." },
      { id: "cinnamon-roll", name: "Cinnamon roll", price: 150, veg: true, photo: cinnamonRoll, desc: "Soft enriched dough, cinnamon sugar spiral, cream cheese glaze poured on while it is still warm." },
      { id: "banana-bread", name: "Banana bread", price: 120, veg: true, photo: bananaBread, desc: "One thick slice, toasted, with salted butter on the side. Made with the bananas that went too far." },
      { id: "blueberry-cheesecake", name: "Blueberry cheesecake", price: 260, veg: true, photo: cheesecake, desc: "Baked New York style on a digestive base, with a blueberry compote spooned over the top." },
    ],
  },
  {
    id: "plates",
    title: "Pahadi plates",
    note: "From a home kitchen, cooked to order",
    items: [
      { id: "pahadi-thali", name: "Pahadi thali", price: 320, veg: true, photo: thali, tag: "Bestseller", desc: "Kafuli, bhatt ki churkani, aloo ke gutke, mandua roti, rice and a spoon of ghee. The whole hill on one plate." },
      { id: "aloo-ke-gutke", name: "Aloo ke gutke", price: 180, veg: true, photo: alooGutke, desc: "Boiled potatoes tossed in mustard oil with jakhiya seeds and red chilli. Hot, oily, exactly right." },
      { id: "mandua-roti", name: "Mandua roti with ghee", price: 90, veg: true, photo: manduaRoti, desc: "Two finger millet rotis, cooked on the tawa and finished with white butter." },
      { id: "kafuli", name: "Kafuli with rice", price: 280, veg: true, photo: kafuli, desc: "Spinach and fenugreek ground smooth and simmered with rice flour until thick. Eaten with steamed rice." },
      { id: "bhatt-ki-churkani", name: "Bhatt ki churkani", price: 260, veg: true, photo: churkani, desc: "Black soybeans slow-cooked with tomato, ginger and asafoetida. Dark, heavy, best with rice." },
      { id: "maggi", name: "Maggi with mountain cheese", price: 160, veg: true, photo: maggi, desc: "Two packets, extra masala, a fried egg optional, and grated local cheese on top. Served in the pan." },
    ],
  },
  {
    id: "sandwiches",
    title: "Sandwiches & bowls",
    note: "For the table by the window",
    items: [
      { id: "grilled-cheese-sandwich", name: "Grilled cheese sandwich", price: 220, veg: true, photo: grilledCheese, desc: "Sourdough, three cheeses, a smear of mustard and pickled onion. Pressed until the cheese runs." },
      { id: "chicken-sandwich", name: "Chicken sandwich", price: 260, veg: false, photo: chickenSandwich, desc: "Shredded chicken in a yoghurt and mint dressing, lettuce, on toasted multigrain." },
      { id: "egg-bhurji-toast", name: "Egg bhurji toast", price: 180, veg: false, photo: eggToast, desc: "Scrambled eggs with onion, tomato and green chilli, piled on buttered sourdough." },
      { id: "garden-salad", name: "Garden salad", price: 210, veg: true, photo: salad, desc: "Whatever came in from the Mandal farm that morning, with a lemon and mustard dressing." },
    ],
  },
];

export const allDishes: Dish[] = sections.flatMap((s) => s.items);

export function dishById(id: string): Dish | undefined {
  return allDishes.find((d) => d.id === id);
}
