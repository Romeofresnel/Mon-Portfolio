// src/i18n.js - Version améliorée
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Ressources de traduction étendues
const resources = {
    fr: {
        translation: {
            // Navigation
            nav: {
                home: "Accueil",
                about: "À propos",
                skills: "Compétences",
                projects: "Projets",
                contact: "Contact"
            },
            // Page d'accueil
            home: {
                title: "Développeur Web Full-Stack Expert",
                subtitle: "Créateur d'Expériences Digitales Innovantes",
                description: "Spécialisé dans la création d'applications web modernes et performantes, je transforme vos idées les plus ambitieuses en solutions digitales concrètes. De la conception UX/UI au déploiement en production, j'accompagne startups et entreprises dans leur transformation numérique avec des technologies de pointe.",
                downloadCV: "Télécharger mon CV ✨",
                contactUs: "Nous contacter",
                socialLinks: {
                    gmail: "Gmail",
                    linkedin: "LinkedIn",
                    whatsapp: "WhatsApp",
                    github: "GitHub",
                    twitter: "Twitter"
                }
            },
            // Section À propos
            about: {
                title: "À propos de moi",
                description: "Je m'appelle <strong>N'nang Moumbe Romeo Fresnel</strong>, développeur web full-stack passionné par les <strong>technologies modernes</strong>, l'<strong>innovation</strong> et le <strong>design d'interfaces</strong>. Curieux et déterminé, je suis constamment à la recherche de nouvelles opportunités pour évoluer, apprendre et repousser mes limites.",
                description2: "Mon objectif est clair : mettre mes compétences techniques et créatives au service de projets ambitieux, en veillant toujours à la <strong>satisfaction du client</strong> et à la <strong>qualité de l'expérience utilisateur</strong>. Que ce soit en front-end ou en back-end, je m'engage à livrer des solutions performantes, modernes et adaptées aux besoins réels des utilisateurs.",
                skillsButton: "Mes Compétences 🚀",
                experience: "Expérience",
                education: "Formation",
                skills: "Compétences techniques"
            },
            // Section Compétences
            skills: {
                title: "Compétences",
                description: "En tant que développeur web, je m'appuie sur un ensemble de compétences solides pour concevoir des solutions numériques modernes",
                description2: ", performantes et adaptées aux besoins des utilisateurs. De la programmation front-end à la gestion du back-end, chaque technologie que je maîtrise joue un rôle essentiel dans la création d'expériences web efficaces.",
                projectsButton: "Mes projets ✨",
                frontend: "Front-End",
                backend: "Back-End",
                database: "Bases de données",
                tools: "Outils & Technologies"
            },
            // Section Projets
            projects: {
                title: "Mes Projets",
                viewProject: "Voir le projet",
                viewCode: "Voir le code",
                technologies: "Technologies utilisées",
                // Projets individuels
                mboaCare: {
                    description: "Mboa-care, c'est la solution tout-en-un pour le suivi patient. Ajoutez patients et médecins, planifiez les rendez-vous, enregistrez les consultations, suivez le dossier médical du début de l'hospitalisation jusqu'à l'opération. Gérez aussi les prescriptions et les caisses, le tout depuis une plateforme simple et intuitive."
                },
                blueStock: {
                    description: "Blue-stock est une application web dédiée à la gestion complète des stocks d'un magasin. Elle permet d'ajouter de nouveaux produits, d'enregistrer les ventes et d'éditer automatiquement les factures. Les commerçants peuvent également ajouter des clients afin de consulter et suivre leurs états, ainsi qu'ajouter des fournisseurs et gérer leurs informations. Blue-stock facilite aussi la gestion des commandes passées par le magasinier aux fournisseurs, offrant ainsi un suivi fluide et organisé de l'approvisionnement jusqu'à la vente."
                },
                gicBonus: {
                    description: "GIC-Bonus est un site vitrine conçu pour mettre en valeur l'entreprise et ses activités. Il présente son identité, ses services, ses réalisations et ses valeurs, tout en offrant aux visiteurs une navigation simple et intuitive. Grâce à une présentation soignée et un contenu clair, le site permet de mieux connaître l'entreprise et de faciliter la prise de contact avec ses équipes."
                },
                vitrineStage: {
                    name: "Site Vitrine Stage",
                    description: "Le site vitrine stage est un projet réalisé dans le cadre d'un stage, ayant pour objectif de mettre en pratique et démontrer nos compétences en développement web. Il consiste à reproduire et améliorer un site existant, tout en y apportant des optimisations visuelles et fonctionnelles. Ce projet permet ainsi de tester nos aptitudes en conception, intégration, design et optimisation d'un site vitrine professionnel."
                },
                apiMboaCare: {
                    description: "L'API REST de Mboa-care est le cœur technique qui permet à l'application médicale de fonctionner et de communiquer efficacement avec ses différentes interfaces. Elle offre des points d'accès sécurisés pour gérer toutes les données : ajout et mise à jour des patients, médecins, consultations, rendez-vous, dossiers médicaux, prescriptions, parcours de soins et gestion des caisses. Grâce à cette API, les développeurs peuvent intégrer ou étendre les fonctionnalités de Mboa-care avec d'autres systèmes tout en garantissant la sécurité et la cohérence des informations."
                },
                apiBlueStock: {
                    description: "API REST Blue-stock – Gérez vos stocks depuis n'importe où. Produits, ventes, factures, clients, fournisseurs, commandes… tout est accessible via des endpoints rapides et sécurisés"
                }
            },
            // Section Contact
            contact: {
                title: "Contactez-Nous",
                subtitle: "Discutons de votre projet",
                description: "Prêt à donner vie à votre projet ? Discutons-en ! Que ce soit pour une collaboration, une question technique ou simplement pour échanger, je suis à votre écoute.",
                name: "Nom",
                email: "Email",
                subject: "Sujet",
                message: "Message",
                send: "Envoyer",
                sending: "Envoi en cours...",
                success: "Message envoyé avec succès !",
                error: "Erreur lors de l'envoi du message",
                namePlaceholder: "Entrer votre nom",
                emailPlaceholder: "Ex: Name@gmail.com",
                messagePlaceholder: "Entrer votre message",
                socialText: "Ou par nos réseaux sociaux tels que"
            },
            // Langues
            languages: {
                french: "Français",
                english: "English"
            },
            // Messages communs
            common: {
                loading: "Chargement...",
                error: "Une erreur s'est produite",
                success: "Succès",
                readMore: "Lire plus",
                readLess: "Lire moins",
                close: "Fermer",
                open: "Ouvrir",
                yes: "Oui",
                no: "Non",
                cancel: "Annuler",
                confirm: "Confirmer"
            },
            // Footer
            footer: {
                copyright: "© {{year}} RomDev. Tous droits réservés.",
                madeWith: "Fait avec",
                by: "par"
            }
        }
    },
    en: {
        translation: {
            // Navigation
            nav: {
                home: "Home",
                about: "About",
                skills: "Skills",
                projects: "Projects",
                contact: "Contact"
            },
            // Page d'accueil
            home: {
                title: "Expert Full-Stack Web Developer",
                subtitle: "Creator of Innovative Digital Experiences",
                description: "Specialized in creating modern and high-performance web applications, I transform your most ambitious ideas into concrete digital solutions. From UX/UI design to production deployment, I support startups and businesses in their digital transformation with cutting-edge technologies.",
                downloadCV: "Download my CV ✨",
                contactUs: "Contact us",
                socialLinks: {
                    gmail: "Gmail",
                    linkedin: "LinkedIn",
                    whatsapp: "WhatsApp",
                    github: "GitHub",
                    twitter: "Twitter"
                }
            },
            // Section À propos
            about: {
                title: "About me",
                description: "My name is <strong>N'nang Moumbe Romeo Fresnel</strong>, a full-stack web developer passionate about <strong>modern technologies</strong>, <strong>innovation</strong>, and <strong>interface design</strong>. Curious and determined, I am constantly seeking new opportunities to evolve, learn, and push my limits.",
                description2: "My goal is clear: to put my technical and creative skills at the service of ambitious projects, always ensuring <strong>client satisfaction</strong> and <strong>user experience quality</strong>. Whether in front-end or back-end, I am committed to delivering high-performance, modern solutions tailored to users' real needs.",
                skillsButton: "My Skills 🚀",
                experience: "Experience",
                education: "Education",
                skills: "Technical skills"
            },
            // Section Compétences
            skills: {
                title: "Skills",
                description: "As a web developer, I rely on a solid set of skills to design modern digital solutions",
                description2: ", high-performance and adapted to user needs. From front-end programming to back-end management, each technology I master plays an essential role in creating efficient web experiences.",
                projectsButton: "My projects ✨",
                frontend: "Front-End",
                backend: "Back-End",
                database: "Databases",
                tools: "Tools & Technologies"
            },
            // Section Projets
            projects: {
                title: "My Projects",
                viewProject: "View project",
                viewCode: "View code",
                technologies: "Technologies used",
                // Individual projects
                mboaCare: {
                    description: "Mboa-care is the all-in-one solution for patient monitoring. Add patients and doctors, schedule appointments, record consultations, track medical records from hospitalization to surgery. Also manage prescriptions and cash registers, all from a simple and intuitive platform."
                },
                blueStock: {
                    description: "Blue-stock is a web application dedicated to comprehensive stock management for stores. It allows adding new products, recording sales, and automatically generating invoices. Merchants can also add customers to view and track their status, as well as add suppliers and manage their information. Blue-stock also facilitates the management of orders placed by store managers to suppliers, providing smooth and organized tracking from supply to sale."
                },
                gicBonus: {
                    description: "GIC-Bonus is a showcase website designed to highlight the company and its activities. It presents its identity, services, achievements, and values, while offering visitors simple and intuitive navigation. Thanks to a polished presentation and clear content, the site allows better understanding of the company and facilitates contact with its teams."
                },
                vitrineStage: {
                    name: "Showcase Website Internship",
                    description: "The showcase website internship is a project carried out as part of an internship, aimed at putting into practice and demonstrating our web development skills. It consists of reproducing and improving an existing site, while bringing visual and functional optimizations. This project thus allows testing our skills in design, integration, design, and optimization of a professional showcase site."
                },
                apiMboaCare: {
                    description: "The Mboa-care REST API is the technical core that allows the medical application to function and communicate effectively with its various interfaces. It provides secure access points to manage all data: adding and updating patients, doctors, consultations, appointments, medical records, prescriptions, care pathways, and cash register management. Thanks to this API, developers can integrate or extend Mboa-care functionalities with other systems while ensuring the security and consistency of information."
                },
                apiBlueStock: {
                    description: "Blue-stock REST API – Manage your inventory from anywhere. Products, sales, invoices, customers, suppliers, orders... everything is accessible via fast and secure endpoints"
                }
            },
            // Section Contact
            contact: {
                title: "Contact Us",
                subtitle: "Let's discuss your project",
                description: "Ready to bring your project to life? Let's talk about it! Whether for collaboration, a technical question, or simply to exchange ideas, I'm here to listen.",
                name: "Name",
                email: "Email",
                subject: "Subject",
                message: "Message",
                send: "Send",
                sending: "Sending...",
                success: "Message sent successfully!",
                error: "Error sending message",
                namePlaceholder: "Enter your name",
                emailPlaceholder: "Ex: Name@gmail.com",
                messagePlaceholder: "Enter your message",
                socialText: "Or through our social networks such as"
            },
            // Langues
            languages: {
                french: "Français",
                english: "English"
            },
            // Messages communs
            common: {
                loading: "Loading...",
                error: "An error occurred",
                success: "Success",
                readMore: "Read more",
                readLess: "Read less",
                close: "Close",
                open: "Open",
                yes: "Yes",
                no: "No",
                cancel: "Cancel",
                confirm: "Confirm"
            },
            // Footer
            footer: {
                copyright: "© {{year}} RomDev. All rights reserved.",
                madeWith: "Made with",
                by: "by"
            }
        }
    }
};

i18n
    .use(LanguageDetector) // Détection automatique de la langue
    .use(initReactI18next) // Passe i18n vers react-i18next
    .init({
        resources,

        // Configuration de la détection de langue
        detection: {
            order: ['localStorage', 'navigator', 'htmlTag', 'path', 'subdomain'],
            lookupFromPathIndex: 0,
            lookupFromSubdomainIndex: 0,
            caches: ['localStorage'],
            excludeCacheFor: ['cimode'], // Languages to not persist (cookie, localStorage)
            checkWhitelist: true // Options for language detection
        },

        fallbackLng: 'fr', // Langue de secours
        debug: process.env.NODE_ENV === 'development',

        interpolation: {
            escapeValue: false // React échappe déjà par défaut
        },

        // Configuration pour le formatage des dates, nombres, etc.
        react: {
            useSuspense: true, // Utilise Suspense pour le chargement asynchrone
            bindI18n: 'languageChanged',
            bindI18nStore: '',
            transEmptyNodeValue: '',
            transSupportBasicHtmlNodes: true,
            transKeepBasicHtmlNodesFor: ['br', 'strong', 'i', 'em', 'span']
        },

        // Sauvegarde automatique de la langue sélectionnée
        saveMissing: process.env.NODE_ENV === 'development', // Enregistre les traductions manquantes en dev

        // Namespace par défaut
        defaultNS: 'translation',
        ns: ['translation'],

        // Options de formatage
        formatting: {
            number: {
                EUR: {
                    style: 'currency',
                    currency: 'EUR',
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }
            }
        }
    });

// Fonction utilitaire pour changer de langue et persister le choix
export const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('i18nextLng', lng);

    // Déclencher un événement personnalisé pour notifier les autres composants
    window.dispatchEvent(new CustomEvent('languageChanged', {
        detail: { language: lng }
    }));
};

// Fonction pour obtenir la langue actuelle
export const getCurrentLanguage = () => i18n.language || 'fr';

// Fonction pour obtenir les langues disponibles
export const getAvailableLanguages = () => Object.keys(resources);

export default i18n;