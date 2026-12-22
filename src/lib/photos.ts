import type { StaticImageData } from "next/image";
import idPortrait from "@/assets/photos/id-portrait.jpg";
import hero from "@/assets/photos/hero.jpg";
import carpenter from "@/assets/photos/carpenter.jpg";
import welder from "@/assets/photos/welder.jpg";
import show from "@/assets/photos/show.jpg";
import assess from "@/assets/photos/assess.jpg";
import verify from "@/assets/photos/verify.jpg";
import join from "@/assets/photos/join.jpg";
import demonstrate from "@/assets/photos/demonstrate.jpg";
import assessed from "@/assets/photos/assessed.jpg";
import opportunities from "@/assets/photos/opportunities.jpg";
import informal from "@/assets/photos/informal.jpg";
import pathways from "@/assets/photos/pathways.jpg";
import rural from "@/assets/photos/rural.jpg";
import plumber from "@/assets/photos/plumber.jpg";
import women from "@/assets/photos/women.jpg";
import disability from "@/assets/photos/disability.jpg";
import sunset from "@/assets/photos/sunset.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** CSS object-position, where the default centre crop would cut off the subject. */
  position?: string;
  credit: {
    title: string;
    author: string;
    licence: string;
    licenceUrl?: string;
    page: string;
    place?: string;
  };
};

const documentary = {
  hero: {
    src: hero,
    alt: "A metalworker in dark overalls grinds a steel chair frame in a workshop, sparks flying around him",
    credit: {
      title: "Welding 1",
      author: "Kehvkevv",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:Welding_1.jpg",
      place: "Kenya",
    },
  },
  carpenter: {
    src: carpenter,
    alt: "A carpenter's dusty hands guide a sander along the edge of a wooden door panel",
    credit: {
      title: "Menuisier 08",
      author: "Minette Lontsie",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:Menuisier_08.jpg",
      place: "Cameroon",
    },
  },
  welder: {
    src: welder,
    alt: "A young welder crouches at a steel gate as the joint glows orange",
    position: "50% 50%",
    credit: {
      title: "A welder at work welding a metal together (1)",
      author: "Kwameghana(Bright Kwame Ayisi)",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:A_welder_at_work_welding_a_metal_together_(1).jpg",
      place: "Ghana",
    },
  },
  show: {
    src: show,
    alt: "A welder in a mask joins steel casing in a burst of blue-white light",
    position: "30% 50%",
    credit: {
      title: "Welding in casing installation",
      author: "Tish Madesh",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:Welding_in_casing_installation.jpg",
      place: "Kenya",
    },
  },
  assess: {
    src: assess,
    alt: "Three metalworkers look over a frame together outside their workshop",
    credit: {
      title: "A group of welders at work",
      author: "Minette Lontsie",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:A_group_of_welders_at_work.jpg",
      place: "Cameroon",
    },
  },
  verify: {
    src: verify,
    alt: "A carpenter in grey overalls finishes a door panel by hand",
    position: "32% 50%",
    credit: {
      title: "Menuisier 09",
      author: "Minette Lontsie",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:Menuisier_09.jpg",
      place: "Cameroon",
    },
  },
  join: {
    src: join,
    alt: "A young phone repairer sits at his wooden workbench, looking at a smartphone",
    credit: {
      title: "Le Réparateur de Téléphones, un Artisan de la Technologie",
      author: "Ntahonsigaye",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:Le_R%C3%A9parateur_de_T%C3%A9l%C3%A9phones,_un_Artisan_de_la_Technologie.jpg",
    },
  },
  demonstrate: {
    src: demonstrate,
    alt: "A metalworker in overalls grinds a piece of steel, sending out sparks",
    credit: {
      title: "A welder using an angle grinder to grind steel",
      author: "Adygrafix250",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:A_welder_using_an_angle_grinder_to_grind_steel.jpg",
    },
  },
  assessed: {
    src: assessed,
    alt: "A site supervisor and a builder talk through a job beside steel reinforcement",
    credit: {
      title: "L1S Priority image Building a parking under a street at Cape Quarter IMG 0121 07",
      author: "Laurence1savary",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:L1S_Priority_image_Building_a_parking_under_a_street_at_Cape_Quarter_IMG_0121_07.jpg",
      place: "South Africa",
    },
  },
  opportunities: {
    src: opportunities,
    alt: "A mason in a green helmet plasters above a window opening",
    credit: {
      title: "Skilled",
      author: "Krishanthajayawardene",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:Skilled.jpg",
      place: "Tanzania",
    },
  },
  informal: {
    src: informal,
    alt: "A young craftsman in his workshop shows a model car he has built",
    position: "62% 50%",
    credit: {
      title: "Reinventing the wheel",
      author: "Sarah Tan",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:Reinventing_the_wheel.jpg",
      place: "Zimbabwe",
    },
  },
  pathways: {
    src: pathways,
    alt: "Trainees in blue overalls and hard hats laugh together outside a workshop",
    position: "50% 30%",
    credit: {
      title: "In worksuits",
      author: "Nqoba Ncube",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:In_worksuits.jpg",
      place: "Zimbabwe",
    },
  },
  rural: {
    src: rural,
    alt: "A young man with a backpack stands on a dirt road beside dry woodland",
    position: "50% 30%",
    credit: {
      title: "Delvin Maviri (21394)",
      author: "Delvin maviri",
      licence: "CC0",
      licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      page: "https://commons.wikimedia.org/wiki/File:Delvin_Maviri_(21394).jpg",
      place: "Zimbabwe",
    },
  },
  plumber: {
    src: plumber,
    alt: "A plumber in navy overalls joins a green water pipe along a rough wall",
    position: "36% 50%",
    credit: {
      title: "Installing water pipes",
      author: "Mungai Kiroga",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:Installing_water_pipes.jpg",
      place: "Kenya",
    },
  },
  women: {
    src: women,
    alt: "A mason in a hard hat and high-visibility vest presses wet concrete into place by hand",
    position: "55% 40%",
    credit: {
      title: "A woman mason in northern Ghana 01",
      author: "Tahiru Rajab",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:A_woman_mason_in_northern_Ghana_01.jpg",
      place: "Ghana",
    },
  },
  disability: {
    src: disability,
    alt: "A man rides a hand-powered tricycle along a rural road",
    position: "48% 40%",
    credit: {
      title: "A Tricycle for the disabled",
      author: "Ndahiro derrick",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:A_Tricycle_for_the_disabled.jpg",
      place: "Uganda",
    },
  },
  sunset: {
    src: sunset,
    alt: "Builders work high on a steel roof frame in Harare as a crane lowers a truss, toned in navy and gold",
    position: "60% 60%",
    credit: {
      title: "Construction in harare 01",
      author: "Dariusmutamba",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      page: "https://commons.wikimedia.org/wiki/File:Construction_in_harare_01.jpg",
      place: "Zimbabwe",
    },
  },
} satisfies Record<string, Photo>;

type Role = keyof typeof documentary;

/** Everything shown on the credits page. */
export const photoList: Photo[] = Object.values(documentary);

export const photos = {
  ...(documentary as Record<Role, Photo>),
  /** The person on the sample ID card is computer generated, from the brand reference. */
  idPortrait: { src: idPortrait },
};
