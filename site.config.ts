
export const site = {
  title: "[FILM TITLE]",
  logline: "An 11-minute choreography of grief and release.",
  posterUrl: "/poster.jpg",
  laurels: [
    { label: "Grant Recipient — Dance on Camera, 2024" },
    { label: "Official Selection — Dance Miami Film Festival" },
  ],
  trailer: {
    type: "youtube" as const, // or "vimeo"
    id: "dQw4w9WgXcQ"
  },
  synopsis: `[1–2 paragraphs about the film. Describe the concept, collaborators, and what the camera discovers in motion.]`,
  directorStatement: `[Optional director/choreographer statement about vision, process, and themes.]`,
  screenings: [
    { when: "Dec 7, 2025", where: "Dance Miami Film Festival", detail: "Miami, FL — Screening Block B" }
  ],
  cast: [
    { name: "Dancer One", role: "Principal Dancer", headshot: "/headshots/dancer1.jpg", bio: "Short bio — companies, training, notable works." },
    { name: "Dancer Two", role: "Ensemble", headshot: "/headshots/dancer2.jpg", bio: "Short bio." }
  ],
  crew: [
    { name: "Your Name", role: "Director / Choreographer", headshot: "/headshots/director.jpg", bio: "Brief background + previous works." },
    { name: "Cinematographer Name", role: "Director of Photography", headshot: "/headshots/dp.jpg", bio: "Short bio." },
    { name: "Composer Name", role: "Composer / Sound", headshot: "/headshots/composer.jpg", bio: "Short bio." },
    { name: "Editor Name", role: "Editor", headshot: "/headshots/editor.jpg", bio: "Short bio." }
  ],
  bts: [
    { src: "/bts/bts1.jpg", alt: "Rehearsal still" },
    { src: "/bts/bts2.jpg", alt: "On set" },
    { src: "/bts/bts3.jpg", alt: "Camera move" },
    { src: "/bts/bts4.jpg", alt: "Lighting cue" },
    { src: "/bts/bts5.jpg", alt: "Composer in studio" },
    { src: "/bts/bts6.jpg", alt: "Wardrobe detail" }
  ],
  musicCredits: [
    { title: "[Track Title]", by: "[Composer / Ensemble]", link: "#" }
  ],
  pressKitUrl: "/press/EPK.zip",
  contact: {
    email: "hello@yourstudio.com",
    instagram: "https://instagram.com/yourfilm"
  }
}
