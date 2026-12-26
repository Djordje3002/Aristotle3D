<h1 align="center">Aristotle · The Lyceum</h1>

<p align="center">An interactive exhibition about the way Aristotle asks questions.</p>
<p align="center"><a href="https://djordje3002.github.io/Aristotle3D/"><strong>Enter the exhibition ↗</strong></a> &nbsp; · &nbsp; <a href="https://djordje3002.github.io/Aristotle3D/#work">Three lessons</a> &nbsp; · &nbsp; <a href="https://djordje3002.github.io/Aristotle3D/#orbit">Celestial motions</a></p>

<p align="center">
  <img src="aristotle.webp" width="26%" alt="A marble bust of Aristotle, lit from the side" />
  <img src="lyceum.webp" width="58%" alt="Late afternoon light falling across the stone floor of a Greek colonnade" />
</p>

## The experience

The exhibition opens with a still marble portrait framed by a rotating astronomical dial. Move the pointer to tilt the dial, or select **Align rings**. Scroll to reveal a bronze laptop. Its lid opens on a hinge and the camera moves into the display, where three illustrated covers lead to short exercises.

| Lesson | Question | Try it |
| --- | --- | --- |
| Logic | What follows from two premises? | Follow the nested circles from swans to birds to animals, then reveal the conclusion. |
| Nature | What explains a bowl? | Switch between four questions and the material, form, craft and purpose of a clay vessel. |
| Ethics | What makes an action courageous? | Compare the two extremes and consider what the situation calls for. |

Scroll past the lessons to watch three threads braid together, turn on independent axes and open into a tunnel. The path continues through a sunlit colonnade and ends with a reading list.

## Controls

- Scroll in either direction to move between chapters. **Scroll to open** plays the laptop sequence automatically. A wheel gesture, touch or Escape returns control.
- Choose a cover, press the left or right arrow key, or swipe across the gallery. Open the selected lesson to explore its diagram.
- Select **Next orbit** to move through the three circular studies.
- Use the menu for direct navigation, laptop replay or reduced motion. The initial motion setting follows the operating system.
- If WebGL 2 is unavailable, the page retains its portrait, simplified laptop, lessons and reading links.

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
| [graphics.js](graphics.js) | Three.js dial, laptop, gallery, orbital particles, instanced columns and Canvas diagrams |

The three studies use the same cover textures on the laptop and on the gallery meshes. A single shader moves 61,440 points through the orbital sequence. An instanced set of fluted columns forms the walk through the Lyceum.

## Reading and credits

The lessons use original modern examples. The instrument, laptop and architecture are artistic interpretations. The dial illustrates circular motion and does not reconstruct Aristotle’s cosmological model.

- Stanford Encyclopedia of Philosophy · [Aristotle](https://plato.stanford.edu/entries/aristotle/), [Logic](https://plato.stanford.edu/entries/aristotle-logic/), [Causality](https://plato.stanford.edu/entries/aristotle-causality/) and [Ethics](https://plato.stanford.edu/entries/aristotle-ethics/).
- A companion to [Kai Voss](https://github.com/Djordje3002/KaiVoss) by [Djordje3002](https://github.com/Djordje3002). The bust and colonnade are original AI-generated illustrations.
- Bundled [Three.js license](THREE-LICENSE.txt) and [Manrope license](Manrope-LICENSE.txt).
