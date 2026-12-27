// Set storeUrl to the Chrome Web Store page once an extension is out:
// its "Coming soon" label turns into an "Add to Chrome" button.
export const chromeExtensions = [
  {
    slug: "woodshed",
    name: "Woodshed",
    tagline: "Loop, count-in and speed ladder for YouTube",
    icon: "/chrome/woodshed/icon.png",
    storeUrl: null,
    summary:
      "Learning a drum fill or a solo from a video? Mark the hard part, slow it down, and climb back to full speed one clean rep at a time.",
    free: ["Loop any part of a video", "Slow it down without changing the pitch", "Count-in before each rep", "3 saved loops"],
    pass: ["The speed ladder", "As many saved loops as you like"],
  },
  {
    slug: "nah",
    name: "Nah",
    tagline: "Catches shopping tricks",
    icon: "/chrome/nah/icon.png",
    storeUrl: null,
    summary:
      "Nah marks shopping pages in red pen: countdowns that move, extras ticked for you, late fees and guilt-trip buttons. Then it grades the page, A to F.",
    free: ["Every mark and grade on 27 shopping and travel sites", "What it remembers stays on your computer"],
    pass: ["Check any other site too", "Copy a dated note of what was seen"],
  },
  {
    slug: "carbon-copy",
    name: "Carbon Copy",
    tagline: "Gets back text a page lost",
    icon: "/chrome/carbon-copy/icon.png",
    storeUrl: null,
    summary:
      "You write a long reply, press Post, and the page breaks. Go back and your words are there, faint, in the box you typed them in.",
    free: ["Put lost text back, one box at a time", "Lost text kept for 1 day", "Skips passwords and card details"],
    pass: ["Put a whole form back in one click", "Keep lost text for up to 30 days"],
  },
]
