// Single source for the CV. Both the PDF (CVDocument) and the on-page preview
// (CVHTMLDocument) render from here, so they can never drift apart.

export type CVLang = "en" | "es";

export interface CVEntry {
  role: string;
  place: string;
  dates: string;
  bullets: string[];
}

export interface CVData {
  headline: string;
  profile: string;
  sections: { experience: string; education: string; skills: string; other: string };
  experience: CVEntry[];
  education: CVEntry[];
  skills: { label: string; value: string }[];
  other: string;
}

export const CV_NAME = "Ioritz Tubío Sánchez";

export const CV_CONTACT = {
  phone: "+34 640 676 944",
  email: "ioritztubio1@gmail.com",
  linkedin: "linkedin.com/in/ioritz-tubio",
  web: "ioritztubio.dev",
};

export const CV: Record<CVLang, CVData> = {
  es: {
    headline: "Product Engineer · Desarrollador full stack · Donostia-San Sebastián",
    profile:
      "Desarrollo aplicaciones web completas, desde la interfaz hasta el servidor y el despliegue en la nube. Desde 2025 trabajo en productos que usan personas reales, y ahora curso un máster en inteligencia artificial para incorporar modelos de IA a lo que construyo.",
    sections: {
      experience: "Experiencia",
      education: "Formación",
      skills: "Tecnologías e idiomas",
      other: "Otra experiencia",
    },
    experience: [
      {
        role: "Product Engineer · Ingeniero de software full stack",
        place: "Swap Energía · Donostia",
        dates: "sep 2026 – actualidad",
        bullets: [
          "Desarrollo el ERP interno con PHP y Vue, y sus servicios con Python, FastAPI y MySQL.",
          "Llevo cada funcionalidad de principio a fin, desde el diseño de la arquitectura y la interfaz hasta las pruebas y el seguimiento en producción.",
          "Uso IA en el desarrollo, con Claude y flujos automáticos que revisan código y corrigen errores.",
        ],
      },
      {
        role: "Ingeniero de software full stack",
        place: "Skootik · Donostia · entré como becario en julio de 2025",
        dates: "jul 2025 – ago 2026",
        bullets: [
          "Oris Dental Scan, prediagnóstico dental con IA a partir de una foto. Hice la interfaz web, parte del servidor y la infraestructura en AWS con Next.js y Django.",
          "Renové la aplicación de gestión de un laboratorio hecha sobre un sistema antiguo. Entrevisté a los trabajadores para adaptarla a su día a día y algunas pantallas cargan tres veces más rápido.",
          "Trato directo con clientes y despliegues en AWS con Docker y Jenkins.",
        ],
      },
      {
        role: "Desarrollador de software en prácticas",
        place: "Alerion Technologies · Donostia",
        dates: "jul – ago 2024",
        bullets: [
          "Software de control de misión para drones autónomos con TypeScript, Python y ROS. Programé desde cero una brújula que muestra la orientación del dron en tiempo real.",
        ],
      },
    ],
    education: [
      {
        role: "Máster Universitario en Inteligencia Artificial",
        place: "UNIR · en línea · en curso",
        dates: "may 2026 – may 2027",
        bullets: [
          "Aprendizaje automático, redes neuronales, lenguaje natural y visión por computador. TFM sobre cómo reducir modelos de IA para detectar fallos en rodamientos desde un microcontrolador.",
        ],
      },
      {
        role: "Grado en Ingeniería Informática, mención en Ingeniería del Software",
        place: "UPV/EHU · Donostia",
        dates: "sep 2021 – ene 2026",
        bullets: [
          "Trabajo de fin de grado: plataforma de gestión académica para el centro de FP Cebanc, con Next.js, Django, PostgreSQL y AWS.",
        ],
      },
    ],
    skills: [
      { label: "Lenguajes", value: "TypeScript, Python, PHP, JavaScript" },
      { label: "Frontend", value: "React, Next.js, Vue, Tailwind CSS" },
      { label: "Backend y datos", value: "Django REST, FastAPI, Node.js, PostgreSQL, MySQL" },
      { label: "Nube y herramientas", value: "AWS, Docker, Jenkins, Git" },
      { label: "Idiomas", value: "castellano (nativo), euskera (C1), inglés (intermedio)" },
    ],
    other:
      "Mientras estudiaba, camarero en restaurante y catering (2022–2023) y un mes en una imprenta (2023).",
  },

  en: {
    headline: "Product Engineer · Full stack developer · Donostia-San Sebastián, Spain",
    profile:
      "I build complete web applications, from the interface to the server and cloud deployment. Since 2025 I have worked on products used by real people, and I am now studying a master's in artificial intelligence to bring AI models into what I build.",
    sections: {
      experience: "Experience",
      education: "Education",
      skills: "Technologies and languages",
      other: "Other experience",
    },
    experience: [
      {
        role: "Product Engineer · Full stack software engineer",
        place: "Swap Energía · Donostia",
        dates: "Sep 2026 – present",
        bullets: [
          "I develop the internal ERP with PHP and Vue, and its services with Python, FastAPI and MySQL.",
          "I own each feature end to end, from architecture and interface design to testing and follow-up in production.",
          "I use AI in development, with Claude and automated workflows that review code and fix bugs.",
        ],
      },
      {
        role: "Full stack software engineer",
        place: "Skootik · Donostia · joined as an intern in July 2025",
        dates: "Jul 2025 – Aug 2026",
        bullets: [
          "Oris Dental Scan, AI dental pre-diagnosis from a photo. I built the web interface, part of the server and the AWS infrastructure with Next.js and Django.",
          "Rebuilt a laboratory's management app that ran on a legacy system. I interviewed the staff to fit it to their daily work and some screens now load three times faster.",
          "Worked directly with clients and deployed on AWS with Docker and Jenkins.",
        ],
      },
      {
        role: "Software developer intern",
        place: "Alerion Technologies · Donostia",
        dates: "Jul – Aug 2024",
        bullets: [
          "Mission control software for autonomous drones with TypeScript, Python and ROS. I built from scratch a compass that shows the drone's orientation in real time.",
        ],
      },
    ],
    education: [
      {
        role: "Master's degree in Artificial Intelligence",
        place: "UNIR · online · in progress",
        dates: "May 2026 – May 2027",
        bullets: [
          "Machine learning, neural networks, natural language and computer vision. Thesis on shrinking AI models to detect bearing faults on a microcontroller.",
        ],
      },
      {
        role: "Bachelor's degree in Computer Engineering, Software Engineering track",
        place: "University of the Basque Country (UPV/EHU) · Donostia",
        dates: "Sep 2021 – Jan 2026",
        bullets: [
          "Final project: academic management platform for the Cebanc vocational training centre, with Next.js, Django, PostgreSQL and AWS.",
        ],
      },
    ],
    skills: [
      { label: "Languages", value: "TypeScript, Python, PHP, JavaScript" },
      { label: "Frontend", value: "React, Next.js, Vue, Tailwind CSS" },
      { label: "Backend and data", value: "Django REST, FastAPI, Node.js, PostgreSQL, MySQL" },
      { label: "Cloud and tools", value: "AWS, Docker, Jenkins, Git" },
      { label: "Spoken", value: "Spanish (native), Basque (C1), English (intermediate)" },
    ],
    other:
      "While studying, waiter in a restaurant and at catering events (2022–2023) and a month at a printing company (2023).",
  },
};
