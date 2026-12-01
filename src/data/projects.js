import meteImage from "../assets/Mete Perdana.png";
import agroImage1 from "../assets/Hargorojo1 (1).png";
import agroImage2 from "../assets/Hargorojo 2.png";
import agroImage3 from "../assets/Hargorojo 3.png";

export const projectsData = [
  {
    id: 1,
    titleKey: "projectData.meteTitle",
    category: "web",
    images: [meteImage],
    dateKey: "projectData.meteDate",
    locationKey: "projectData.meteLocation",
    descriptionKey: "projectData.meteDescription",
    tags: ["Vue.js", "PHP", "MySQL", "Laragon", "Midtrans"],
    roleKey: "projectData.meteRole",
    architectureKey: "projectData.meteArchitecture",
    schemaKey: "projectData.meteSchema",
    flowKey: "projectData.meteFlow",
    businessKey: "projectData.meteBusiness",
  },
  {
    id: 2,
    titleKey: "projectData.agroTitle",
    category: "backend",
    images: [agroImage1, agroImage2, agroImage3],
    dateKey: "projectData.agroDate",
    locationKey: "projectData.agroLocation",
    descriptionKey: "projectData.agroDescription",
    tags: ["Laravel 12", "MySQL", "Midtrans Payment Gateway"],
    roleKey: "projectData.agroRole",
    architectureKey: "projectData.agroArchitecture",
    schemaKey: "projectData.agroSchema",
    flowKey: "projectData.agroFlow",
    businessKey: "projectData.agroBusiness",
  },
];
