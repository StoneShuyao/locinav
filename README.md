# LociNav

[Project page](https://stoneshuyao.github.io/locinav/) for *LociNav: Pose-Indexed Visual Caching and Retrieval for Iterative Object-Goal Navigation*, ICLR 2027. Shuyao Shi and Kang G. Shin, University of Michigan, Ann Arbor.

Open `index.html` directly or serve this directory on localhost. GitHub Pages publishes the root of `main`. No build step or third-party scripts are required.

- The teaser illustrates how a robot stores views across object searches, retrieves a route to a previously seen pillow and reuses cached computation on the way back. The MP4 files and matching posters use side-by-side and stacked layouts. Playback respects the reduced motion setting and pauses outside the viewport.
- The architecture is Figure 2. The chart in `depth.js` uses Figures 3 and 8. Keep the default HTML table synchronized with OVON-Tour Unseen SR so that the scores are available without JavaScript.
- The trajectory panels use Figures 5 and 9. The full tour is above the selected episode for each model.
- To activate the Paper button, add the public paper URL as the `href` of `a.paper` in `index.html`. The stylesheet hides the placeholder automatically.

The ICLR mark comes from [ICLR](https://iclr.cc/static/core/img/iclr-navbar-logo.svg). The layout follows [Feeling the Space](https://stoneshuyao.github.io/feeling-the-space/).

The Store, Retrieve and Reuse labels also seek to the respective chapters. Keep the timestamps and positions in the markup and CSS aligned with the movie when replacing it.
