/* The firm's people. This is the only file to edit when someone joins.
   Copy an entry, change the details and add a photo to the images folder.
   The home page, team page, practice pages, profile and contact form update themselves.

   slug    used in the profile link: attorney.html?name=slug
   areas   any of: class, wages, agreements, trade-secrets, workplace
   photo   a 4:5 portrait, about 880 by 1100 pixels
   sample  true shows a "Sample profile" label. Remove it for real people. */
window.ATTORNEYS = [
  {
    slug: "michael-cohen",
    name: "Michael B. Cohen",
    role: "Founder",
    areas: ["class", "wages", "agreements", "trade-secrets", "workplace"],
    photo: "../images/michael-cohen.jpg",
    focus: "Board Certified Specialist in Employment Law",
    bio: [
      "Michael founded Cohen Employment Law. He has represented employees and employers, from individuals to large companies, in wage and hour class actions, restrictive covenant and trade secret cases, and leave and accommodation disputes.",
      "Before founding the firm, he practiced at Troutman Pepper Locke and at Ogletree, Deakins, Nash, Smoak & Stewart. He began his career at a boutique firm that litigated wage and hour class actions."
    ],
    recognition: ["Board Certified Specialist in Employment Law, North Carolina State Bar", "Best Lawyers: Ones to Watch, Labor and Employment Law, 2023 to 2027", "Super Lawyers Rising Star, North Carolina, 2018 to 2026"],
    admissions: ["North Carolina", "Virginia", "U.S. Court of Appeals for the Fourth Circuit", "U.S. District Courts for the Eastern, Middle and Western Districts of North Carolina", "U.S. District Courts for the Eastern and Western Districts of Virginia"],
    education: ["University of North Carolina School of Law, J.D., 2016", "George Washington University, B.A., cum laude, 2013"]
  },
  {
    slug: "danielle-whitaker",
    name: "Danielle Whitaker",
    role: "Attorney",
    sample: true,
    areas: ["class", "wages"],
    photo: "../images/danielle-whitaker.jpg",
    focus: "Wage and hour claims and class actions",
    bio: [
      "Danielle represents hourly and salaried employees in overtime, tip and misclassification cases, including claims brought on behalf of large groups.",
      "This is a sample profile. Replace it with the attorney's own biography, admissions and education."
    ]
  },
  {
    slug: "arjun-mehta",
    name: "Arjun Mehta",
    role: "Attorney",
    sample: true,
    areas: ["trade-secrets", "agreements"],
    photo: "../images/arjun-mehta.jpg",
    focus: "Trade secrets and restrictive covenants",
    bio: [
      "Arjun handles disputes over confidential information and non-competes, for people changing jobs and for the companies on either side of the move.",
      "This is a sample profile. Replace it with the attorney's own biography, admissions and education."
    ]
  },
  {
    slug: "claire-donnelly",
    name: "Claire Donnelly",
    role: "Attorney",
    sample: true,
    areas: ["workplace", "agreements"],
    photo: "../images/claire-donnelly.jpg",
    focus: "Severance, leave and retaliation",
    bio: [
      "Claire advises people who have lost a job, been offered severance or been refused leave, and helps smaller employers handle the same situations properly.",
      "This is a sample profile. Replace it with the attorney's own biography, admissions and education."
    ]
  }
];

window.AREA_NAMES = {
  "class": "Class actions",
  "wages": "Wages and overtime",
  "agreements": "Agreements and severance",
  "trade-secrets": "Trade secrets",
  "workplace": "Workplace rights"
};
