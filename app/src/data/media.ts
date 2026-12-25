import heroVideo from "../assets/video/hero.mp4";
import heroPoster from "../assets/video/hero-poster.jpg";
import storyVideo from "../assets/video/story.mp4";
import storyPoster from "../assets/video/story-poster.jpg";
import clip1 from "../assets/video/clip1.mp4";
import clip1Poster from "../assets/video/clip1-poster.jpg";
import clip2 from "../assets/video/clip2.mp4";
import clip2Poster from "../assets/video/clip2-poster.jpg";
import room from "../assets/photos/room.jpg";
import counter from "../assets/photos/counter.jpg";
import bake from "../assets/photos/bake.jpg";
import beans from "../assets/photos/beans.jpg";
import pour from "../assets/photos/pour.jpg";
import espresso from "../assets/photos/espresso.jpg";
import terrace from "../assets/photos/cafe-terrace.jpg";
import barista from "../assets/photos/cafe-barista.jpg";
import windowTable from "../assets/photos/cafe-window.jpg";

export const hero = { src: heroVideo, poster: heroPoster };
export const story = { src: storyVideo, poster: storyPoster };
export const clips = [
  { src: clip1, poster: clip1Poster, caption: "Beans going into the roaster on Tuesday" },
  { src: clip2, poster: clip2Poster, caption: "The sign on Rajpur Road after dark" },
];

export const gallery = [
  { src: room, caption: "The long table, first thing in the morning", wide: true },
  { src: counter, caption: "The counter and the chalkboard menu" },
  { src: terrace, caption: "The terrace, three tables under the deodar" },
  { src: barista, caption: "Akshay on the bar, pulling a double" },
  { src: windowTable, caption: "The window table, booked most evenings" },
  { src: bake, caption: "The 6am bake coming out" },
  { src: beans, caption: "This week's lot, from Chikmagalur" },
  { src: pour, caption: "Pour over, brewed to order" },
  { src: espresso, caption: "Two shots, ready to be cut with milk" },
];
