<a id="readme-top"></a>

<div align="center">
  <h1 align="center">TearDown Studio</h1>

  <p align="center">
    Interactive Product Management Case Study — Product Teardown, User Journey Mapping, RICE Prioritization &amp; Clickable UX Redesign for FreshCart.
    <br />
    <a href="https://teardown-studio-xi.vercel.app"><strong>View Live Demo »</strong></a>
    <br />
    <br />
    <a href="#about-the-project">About</a>
    &middot;
    <a href="#getting-started">Getting Started</a>
    &middot;
    <a href="#usage">Usage</a>
    &middot;
    <a href="#roadmap">Roadmap</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->
## About The Project

<div align="center">
  <a href="./teardown-studio-promo.mp4">
    <img src="./assets/teardown-demo.gif" alt="TearDown Studio interactive walkthrough demo" width="100%" />
  </a>
  <p>
    <a href="./teardown-studio-promo.mp4"><strong>Watch Full 1080p Promo Video (MP4)</strong></a>
    &middot;
    <a href="https://teardown-studio-xi.vercel.app"><strong>Try Live Interactive App</strong></a>
  </p>
</div>

**TearDown Studio** brings **Project 1: Product Teardown & Redesign** to life as an interactive, hiring-manager-ready web application. It demonstrates four core product management skills—**User Research**, **Problem Framing**, **Figma Wireframing**, and **RICE Prioritization**—through a teardown of **FreshCart**, a daily 15-minute grocery delivery app.

What the case study demonstrates:
* **Evidence over assumptions:** Pain points and opportunities traced directly to 5 moderated 1:1 user interviews.
* **Structured ranking over gut feel:** Candidate fixes scored transparently with `(Reach × Impact × Confidence) / Effort` (`Fix 1 · 84`, `Fix 2 · 61`, `Fix 3 · 37`).
* **Insight to validated prototype:** An interactive `Redesign.fig` canvas linking `Onboarding → Search → Checkout` with Before/After toggles and post-test usability metrics.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

* [![React][React.js]][React-url]
* [![TypeScript][TypeScript.org]][TypeScript-url]
* [![Vite][Vite.dev]][Vite-url]
* [![Tailwind CSS][TailwindCSS.com]][Tailwind-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->
## Getting Started

Run a local copy of TearDown Studio in a few steps.

### Prerequisites

* Node.js (v20+ recommended) and npm
  ```sh
  npm install npm@latest -g
  ```

### Installation

1. Clone the repository
   ```sh
   git clone https://github.com/AditiMondal25/teardown-studio.git
   ```
2. Navigate to the project folder
   ```sh
   cd teardown-studio
   ```
3. Install dependencies
   ```sh
   npm install
   ```
4. Start the local development server
   ```sh
   npm run dev
   ```
5. Build for production
   ```sh
   npm run build
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- USAGE -->
## Usage

1. **5 User Interviews:** Filter interview quotes, friction points, and opportunities by stage (`All`, `Onboarding`, `Search`, `Checkout`).
2. **End-to-End Journey Map:** Inspect drop-off rates across `Onboarding → Search → Checkout` and jump directly to each stage's linked fix.
3. **Interactive RICE Panel:** Select `Fix 1 · 84`, `Fix 2 · 61`, or `Fix 3 · 37` and adjust the `Reach`, `Impact`, `Confidence`, and `Effort` sliders to stress-test priorities, or reset to the baseline scores.
4. **`Redesign.fig` Clickable Prototype:** Toggle between **Before (Current)** and **After (Redesign)**, then click through the live mobile screens from Onboarding to Search to Checkout order confirmation.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ROADMAP -->
## Roadmap

- [x] 5 user interviews synthesis & stage filter
- [x] End-to-end journey map (`Onboarding → Search → Checkout`)
- [x] Interactive RICE prioritization calculator (`84`, `61`, `37`)
- [x] Clickable `Redesign.fig` Before/After prototype
- [x] Deployed live on Vercel (`https://teardown-studio-xi.vercel.app`)
- [ ] Add inline substitution preferences on out-of-stock items in Search

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTRIBUTING -->
## Contributing

Contributions are welcome. Fork the repository, create a feature branch, and open a pull request:

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- LICENSE -->
## License

Distributed under the MIT License.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->
## Contact

Live Deployment: [https://teardown-studio-xi.vercel.app](https://teardown-studio-xi.vercel.app)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ACKNOWLEDGMENTS -->
## Acknowledgments

* [Best-README-Template](https://github.com/othneildrew/Best-README-Template)
* [Lucide Icons](https://lucide.dev)
* [Vercel](https://vercel.com)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://react.dev/
[TypeScript.org]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[Vite.dev]: https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white
[Vite-url]: https://vite.dev/
[TailwindCSS.com]: https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
