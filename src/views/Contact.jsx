import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { useTranslation } from 'react-i18next'
import emailjs from '@emailjs/browser'
import toast from 'react-hot-toast'
import pictures from '/img/nang.png'
import picture from '/img/picture1.png'

export default function Contact() {
    const { t } = useTranslation();
    const form = useRef();
    const [isLoading, setIsLoading] = useState(false);

    // Configuration EmailJS (à remplacer par vos propres clés)
    const SERVICE_ID = 'service_ir88q9i'; // Remplacez par votre Service ID
    const TEMPLATE_ID = 'template_z8kh5zs'; // Remplacez par votre Template ID  
    const PUBLIC_KEY = 'bbC-2xDBEyY-Wi2l1'; // Remplacez par votre Public Key

    const sendEmail = (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Toast de chargement
        const loadingToast = toast.loading('Envoi en cours...');

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then((result) => {
                console.log('Email envoyé avec succès:', result.text);
                toast.success('Message envoyé avec succès !', {
                    id: loadingToast,
                    duration: 4000,
                    style: {
                        background: '#10b981',
                        color: 'white',
                    },
                    iconTheme: {
                        primary: 'white',
                        secondary: '#10b981',
                    },
                });
                form.current.reset(); // Reset le formulaire
                setIsLoading(false);
            }, (error) => {
                console.error('Erreur lors de l\'envoi:', error.text);
                toast.error('Erreur lors de l\'envoi. Veuillez réessayer.', {
                    id: loadingToast,
                    duration: 4000,
                    style: {
                        background: '#ef4444',
                        color: 'white',
                    },
                    iconTheme: {
                        primary: 'white',
                        secondary: '#ef4444',
                    },
                });
                setIsLoading(false);
            });
    };

    // Variants pour les animations principales
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
                delayChildren: 0.2
            }
        }
    }

    // Animation du titre venant du haut
    const titleVariants = {
        hidden: {
            y: -100,
            opacity: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    }

    // Animation du paragraphe sortant du h1
    const paragraphVariants = {
        hidden: {
            y: -50,
            opacity: 0,
            scale: 0.8
        },
        visible: {
            y: 0,
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.7,
                ease: "easeOut",
                delay: 0.5
            }
        }
    }

    // Animation des éléments du formulaire venant de la gauche
    const formContainerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.8
            }
        }
    }

    const formItemVariants = {
        hidden: {
            x: -100,
            opacity: 0
        },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    }

    // Animation du cadre grandissant
    const cadreVariants = {
        hidden: {
            scale: 0,
            opacity: 0
        },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut",
                delay: 1.5
            }
        }
    }

    // Animation de l'image apparaissant
    const imageVariants = {
        hidden: {
            opacity: 0,
            scale: 0.5
        },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.7,
                ease: "easeOut",
                delay: 2.0
            }
        }
    }

    // Animation du cadre déco1 sortant du cadre principal
    const cadreDecoVariants = {
        hidden: {
            scale: 0,
            opacity: 0,
            x: -20,
            y: -20
        },
        visible: {
            scale: 1,
            opacity: 1,
            x: 0,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut",
                delay: 2.5
            }
        }
    }

    // Animation des liens venant du bas
    const linksContainerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05,
                delayChildren: 2.8
            }
        }
    }

    const linkTextVariants = {
        hidden: {
            y: 50,
            opacity: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.4,
                ease: "easeOut"
            }
        }
    }

    const socialLinkVariants = {
        hidden: {
            y: 50,
            opacity: 0,
            scale: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.3,
                ease: "easeOut"
            }
        }
    }

    // Animation du footer venant du bas
    const footerVariants = {
        hidden: {
            y: 100,
            opacity: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut",
                delay: 3.2
            }
        }
    }

    const footerContentVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    }

    const footerItemVariants = {
        hidden: {
            y: 30,
            opacity: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    }

    return (
        <>
            <motion.div
                className='contact-container'
                id='contacts'
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
            >
                <div className='container-content'>
                    <motion.div className='top' variants={titleVariants}>
                        <motion.h1
                            whileHover={{
                                scale: 1.05,
                                color: "#4f46e5",
                                transition: { duration: 0.3 }
                            }}
                        >
                            {t('contact.title')}
                        </motion.h1>
                    </motion.div>

                    <div className='bottom'>
                        <div className='left'>
                            <motion.p variants={paragraphVariants}>
                                {t('contact.description')}
                            </motion.p>

                            <motion.form
                                ref={form}
                                onSubmit={sendEmail}
                                variants={formContainerVariants}
                            >
                                <motion.input
                                    type="text"
                                    name="user_name"
                                    placeholder={t('contact.namePlaceholder')}
                                    required
                                    variants={formItemVariants}
                                    whileFocus={{
                                        scale: 1.02,
                                        borderColor: "#4f46e5",
                                        transition: { duration: 0.2 }
                                    }}
                                />
                                <motion.input
                                    type="email"
                                    name="user_email"
                                    placeholder={t('contact.emailPlaceholder')}
                                    required
                                    variants={formItemVariants}
                                    whileFocus={{
                                        scale: 1.02,
                                        borderColor: "#4f46e5",
                                        transition: { duration: 0.2 }
                                    }}
                                />
                                <motion.textarea
                                    name="message"
                                    placeholder={t('contact.messagePlaceholder')}
                                    required
                                    variants={formItemVariants}
                                    whileFocus={{
                                        scale: 1.02,
                                        borderColor: "#4f46e5",
                                        transition: { duration: 0.2 }
                                    }}
                                />
                                <motion.input
                                    type="submit"
                                    value={isLoading ? "Envoi en cours..." : t('contact.send')}
                                    disabled={isLoading}
                                    variants={formItemVariants}
                                    whileHover={{
                                        scale: isLoading ? 1 : 1.05,
                                        backgroundColor: isLoading ? "#9ca3af" : "#4f46e5",
                                        transition: { duration: 0.2 }
                                    }}
                                    whileTap={isLoading ? {} : { scale: 0.95 }}
                                    style={{
                                        opacity: isLoading ? 0.6 : 1,
                                        cursor: isLoading ? 'not-allowed' : 'pointer'
                                    }}
                                />
                            </motion.form>
                        </div>

                        <div className='rigth'>
                            <div className='cadre-container'>
                                <motion.div
                                    className='cadre-deco'
                                    variants={cadreVariants}
                                >
                                    <motion.img
                                        src={pictures}
                                        alt="picture"
                                        variants={imageVariants}
                                        whileHover={{
                                            scale: 1.1,
                                            rotate: 5,
                                            transition: { duration: 0.3 }
                                        }}
                                    />
                                </motion.div>
                                <motion.div
                                    className='cadre-deco1'
                                    variants={cadreDecoVariants}
                                />
                            </div>

                            <motion.div
                                className='links'
                                variants={linksContainerVariants}
                            >
                                <motion.p variants={linkTextVariants}>
                                    {t('contact.socialText')}
                                </motion.p>
                                <br />
                                <motion.div
                                    className='liens'
                                    variants={linksContainerVariants}
                                >
                                    <motion.a
                                        href="https://mail.google.com/mail/?view=cm&fs=1&to=romeofresnel@gmail.com"
                                        title={t('home.socialLinks.gmail')}
                                        variants={socialLinkVariants}
                                        whileHover={{
                                            scale: 1.2,
                                            rotate: 10,
                                            color: "#ea4335",
                                            transition: { duration: 0.2 }
                                        }}
                                    >
                                        <i className='fas fa-envelope'></i>
                                    </motion.a>
                                    <motion.a
                                        href="https://www.linkedin.com/in/roméo-fresnel-n-nang-moumbe-961995279"
                                        title={t('home.socialLinks.linkedin')}
                                        variants={socialLinkVariants}
                                        whileHover={{
                                            scale: 1.2,
                                            rotate: 10,
                                            color: "#0077b5",
                                            transition: { duration: 0.2 }
                                        }}
                                    >
                                        <i className='fab fa-linkedin-in'></i>
                                    </motion.a>
                                    <motion.a
                                        href="https://wa.me/237692385960?text=Bonjour%20je%20souhaite%20plus%20d'informations"
                                        title={t('home.socialLinks.whatsapp')}
                                        variants={socialLinkVariants}
                                        whileHover={{
                                            scale: 1.2,
                                            rotate: 10,
                                            color: "#25d366",
                                            transition: { duration: 0.2 }
                                        }}
                                    >
                                        <i className='fab fa-whatsapp'></i>
                                    </motion.a>
                                    <motion.a
                                        href="https://github.com/Romeofresnel"
                                        title={t('home.socialLinks.github')}
                                        variants={socialLinkVariants}
                                        whileHover={{
                                            scale: 1.2,
                                            rotate: 10,
                                            color: "#333",
                                            transition: { duration: 0.2 }
                                        }}
                                    >
                                        <i className='fab fa-github'></i>
                                    </motion.a>
                                    <motion.a
                                        href="#"
                                        title={t('home.socialLinks.twitter')}
                                        variants={socialLinkVariants}
                                        whileHover={{
                                            scale: 1.2,
                                            rotate: 10,
                                            color: "#1da1f2",
                                            transition: { duration: 0.2 }
                                        }}
                                    >
                                        <i className='fab fa-twitter'></i>
                                    </motion.a>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </div>

                <motion.div
                    className='foother'
                    variants={footerVariants}
                >
                    <motion.div
                        className='left'
                        variants={footerContentVariants}
                    >
                        <motion.ul variants={footerContentVariants}>
                            <motion.li variants={footerItemVariants}>
                                <Link
                                    to="accueil"
                                    smooth={true}
                                    duration={500}
                                    spy={true}
                                    offset={-70}
                                    style={{ cursor: 'pointer' }}
                                    onMouseEnter={(e) => {
                                        e.target.style.color = "#4f46e5";
                                        e.target.style.transform = "translateX(10px)";
                                        e.target.style.transition = "all 0.2s";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.color = "";
                                        e.target.style.transform = "translateX(0)";
                                    }}
                                >
                                    {t('nav.home')}
                                </Link>
                            </motion.li>
                            <motion.li variants={footerItemVariants}>
                                <Link
                                    to="apropos"
                                    smooth={true}
                                    duration={500}
                                    spy={true}
                                    offset={-70}
                                    style={{ cursor: 'pointer' }}
                                    onMouseEnter={(e) => {
                                        e.target.style.color = "#4f46e5";
                                        e.target.style.transform = "translateX(10px)";
                                        e.target.style.transition = "all 0.2s";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.color = "";
                                        e.target.style.transform = "translateX(0)";
                                    }}
                                >
                                    {t('nav.about')}
                                </Link>
                            </motion.li>
                            <motion.li variants={footerItemVariants}>
                                <Link
                                    to="competances"
                                    smooth={true}
                                    duration={500}
                                    spy={true}
                                    offset={-70}
                                    style={{ cursor: 'pointer' }}
                                    onMouseEnter={(e) => {
                                        e.target.style.color = "#4f46e5";
                                        e.target.style.transform = "translateX(10px)";
                                        e.target.style.transition = "all 0.2s";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.color = "";
                                        e.target.style.transform = "translateX(0)";
                                    }}
                                >
                                    {t('nav.skills')}
                                </Link>
                            </motion.li>
                            <motion.li variants={footerItemVariants}>
                                <Link
                                    to="projets"
                                    smooth={true}
                                    duration={500}
                                    spy={true}
                                    offset={-70}
                                    style={{ cursor: 'pointer' }}
                                    onMouseEnter={(e) => {
                                        e.target.style.color = "#4f46e5";
                                        e.target.style.transform = "translateX(10px)";
                                        e.target.style.transition = "all 0.2s";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.color = "";
                                        e.target.style.transform = "translateX(0)";
                                    }}
                                >
                                    {t('nav.projects')}
                                </Link>
                            </motion.li>
                            <motion.li variants={footerItemVariants}>
                                <Link
                                    to="contacts"
                                    smooth={true}
                                    duration={500}
                                    spy={true}
                                    offset={-70}
                                    style={{ cursor: 'pointer' }}
                                    onMouseEnter={(e) => {
                                        e.target.style.color = "#4f46e5";
                                        e.target.style.transform = "translateX(10px)";
                                        e.target.style.transition = "all 0.2s";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.color = "";
                                        e.target.style.transform = "translateX(0)";
                                    }}
                                >
                                    {t('nav.contact')}
                                </Link>
                            </motion.li>
                        </motion.ul>
                    </motion.div>
                    <motion.div
                        className='rigth'
                        variants={footerItemVariants}
                    >
                        <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
                    </motion.div>
                </motion.div>
            </motion.div>
        </>
    )
}