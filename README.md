<h1 align="center">Aristotle · The Lyceum</h1>

<p align="center">Move a ring of light across marble, test a deduction and walk through a sunlit reconstruction of the Lyceum.</p>
<p align="center"><a href="https://djordje3002.github.io/Aristotle3D/"><strong>Enter the exhibition ↗</strong></a> &nbsp; · &nbsp; <a href="https://djordje3002.github.io/Aristotle3D/#work">Three lessons</a> &nbsp; · &nbsp; <a href="https://djordje3002.github.io/Aristotle3D/#orbit">Celestial motions</a></p>

<p align="center">
  <a href="https://djordje3002.github.io/Aristotle3D/"><img src="aristotle.webp" width="26%" alt="A marble bust of Aristotle, lit from the side" />
  <img src="lyceum.webp" width="58%" alt="Late afternoon light falling across the stone floor of a Greek colonnade" /></a>
</p>

## From portrait to book cover

Gold and blue particles circle the pointer over a high-resolution marble portrait. Hold down to draw the ring inward. Move quickly and the outer grains leave a curved trail while a ripple travels through the grid. Scroll and the ring gathers into the rosette on the cover of *Logic*.

## Three ways to ask a question

<p align="center">
  <a href="https://djordje3002.github.io/Aristotle3D/#work"><img width="32%" src="docs/logic.webp" alt="Logic cover with a gold rosette"> <img width="32%" src="docs/nature.webp" alt="Nature cover with a spiral of seeds"> <img width="32%" src="docs/ethics.webp" alt="Ethics cover with a fan of gold ellipses"></a>
</p>

The gallery draws these covers in Canvas 2D. The rosette repeats a circle, the spiral places each seed at a new angle, and the last cover varies the height of a single ellipse. [See the drawing code](graphics.js).

| Lesson | Question | Try it |
| --- | --- | --- |
| Logic | What follows from two premises? | Follow the nested circles from swans to birds to animals, then reveal the conclusion. |
| Nature | What explains a bowl? | Examine the clay, the shape, the potter’s work and the purpose of the vessel. |
| Ethics | What makes an action courageous? | Compare the two extremes and consider what the situation calls for. |

## From orbits to architecture

Scroll past the lessons to watch three threads braid together, turn on independent axes and open into a tunnel. The path continues through a sunlit colonnade and ends with a reading list.

## Controls

- Move your pointer or touch the page to guide the light, then press to send out a wave. **Scan portrait** switches to a cool blue sweep. The same control sits at the lower right of the portrait on phones.
- Scroll in either direction. **Explore lessons** opens the gallery, and **Logic**, **Nature** or **Ethics** jumps to the corresponding cover. A wheel gesture, touch or Escape stops automatic navigation.
- Choose a cover, press the left or right arrow key, or swipe across the gallery. Open the selected lesson to explore its diagram.
- Select **Next orbit** to move through the three circular studies.
- Use the menu for direct navigation or reduced motion. The initial motion setting follows the operating system.
- If WebGL 2 is unavailable, the page retains the full-resolution opening image, a lighter canvas effect, lessons and reading links.

## Run locally

The page uses relative assets and requires no build or API key.

```sh
git clone https://github.com/Djordje3002/Aristotle3D.git
cd Aristotle3D
python3 -m http.server 8080
```

Visit [localhost](http://localhost:8080). To deploy a fork, publish the root of the main branch through GitHub Pages.

## Inside the project

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Exhibition chapters, reading list and accessible controls |
| [style.css](style.css) | Editorial type, responsive composition and reduced motion |
| [main.js](main.js) | Scroll timing, chapter navigation, gestures and lesson state |
| [field.js](field.js) | Pointer tracking, curved mesh, GPU particles and a Canvas fallback |
| [graphics.js](graphics.js) | Three.js gallery, orbital particles, instanced columns and Canvas diagrams |

The browser displays a 1122 × 1402 image between a curved grid and a WebGL layer of 62,500 particles. Independent rendering keeps the carved features sharp even when the cursor moves. The first cover opens through a circular mask under the particles. On high-density displays the covers render at up to 2160 × 1350. A single shader moves 61,440 points through the orbital sequence. An instanced set of fluted columns forms the walk through the Lyceum.

## Reading and credits

The lessons use original modern examples. The particle patterns and architecture are artistic interpretations. The three orbits echo the themes of the lessons.

- Stanford Encyclopedia of Philosophy · [Aristotle](https://plato.stanford.edu/entries/aristotle/), [Logic](https://plato.stanford.edu/entries/aristotle-logic/), [Causality](https://plato.stanford.edu/entries/aristotle-causality/) and [Ethics](https://plato.stanford.edu/entries/aristotle-ethics/).
- A companion to [Kai Voss](https://github.com/Djordje3002/KaiVoss) by [Djordje3002](https://github.com/Djordje3002). The portrait and colonnade are original AI-generated illustrations.
- Bundled [Three.js license](THREE-LICENSE.txt) and [Manrope license](Manrope-LICENSE.txt).

[Enter the exhibition ↗](https://djordje3002.github.io/Aristotle3D/) · [More interactive projects](https://github.com/Djordje3002#03--creative-development--3d)
