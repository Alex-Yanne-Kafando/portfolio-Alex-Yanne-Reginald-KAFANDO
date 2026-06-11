/* data.js — Données textuelles et I18N */

const T = {
fr:{
  n_about:'À propos',n_skills:'Compétences',n_proj:'Projets',n_exp:'Expériences',n_contact:'Contact',
  available:'Disponible pour un stage · 5–6 mois',je_suis:'Je suis un',
  cta1:'En savoir plus sur moi',cta2:'Mes projets',
  ab_lbl:'à propos',ab_title:'Qui suis-je ?',
  ab_p1:'Passionné d\'électronique et de systèmes intelligents, je termine mon <strong>Master 2 en Électronique et Systèmes de Télécommunication</strong> à l\'Université Côte d\'Azur, spécialisé en <strong>Systèmes Embarqués & IoT</strong>.',
  ab_p2:'Mes projets m\'ont amené à déployer de l\'IA sur des microcontrôleurs avec très peu de ressources, à concevoir des réseaux LoRa multi-sauts, et à programmer des systèmes temps réel avec Zephyr RTOS. Quand je ne débogue pas à 2h du matin, je joue de la guitare ou je fais de la gym.',
  ab_p3:'Je cherche un <strong>stage de fin d\'études de 5 à 6 mois</strong>, disponible immédiatement, pour contribuer à des projets ambitieux à l\'intersection du hardware et de l\'IA.',
  ab_cta:'Me contacter',
  st1_top:'Expérience', st2_top:'Réalisations', st3_top:'Expertise', st4_top:'Distinction',
  st1:'Stages professionnels',st2:'Projets techniques',st3:'Protocoles IoT maîtrisés',st4:'Prix Innovation Hackathon',
  sk_lbl:'compétences',sk_title:'Mon domaine d\'expertise',
  sk_sub:'Du firmware bas niveau à l\'IA embarquée, en passant par les protocoles sans fil.',
  sk_c1:'Systèmes Embarqués & OS',sk_c2:'Intelligence Artificielle & Data',
  sk_c3:'IoT, RF & Protocoles',sk_c4:'Outils & Développement',
  pj_lbl:'projets',pj_title:'Ce que j\'ai construit',pj_sub:'Des projets réels, pas des exercices de cours.',
  ex_lbl:'expériences',ex_title:'Mon parcours',
  dl_cv: 'Télécharger CV',
  ex2_lbl:'stages professionnels',edu_lbl:'formation',cert_lbl:'certifications & distinctions',
  cert1:'1er Prix Innovation',
  ct_lbl:'contact',ct_title:'Travaillons ensemble',
  ct_sub:'Un projet, une opportunité de stage, ou juste envie d\'échanger ? Je réponds toujours.',
  ct_intro: `Disponible immédiatement pour un stage 5–6 mois.<br>Basé à Nice, mobile en France et à l'international.`,
  ct_loc:'Localisation',
  f_prenom:'Prénom',f_nom:'Nom',f_obj:'Objet',f_msg:'Message',f_send:'Envoyer le message',
  form_ok:'Message envoyé ! Je vous réponds bientôt.',
  foot: '© 2025. All rights reserved. Made by Alex Yanne Reginald KAFANDO.'
},
en:{
  n_about:'About',n_skills:'Skills',n_proj:'Projects',n_exp:'Experience',n_contact:'Contact',
  available:'Available for internship · 5–6 months',je_suis:'I am a',
  cta1:'More about me',cta2:'My projects',
  ab_lbl:'about',ab_title:'Who am I?',
  ab_p1:'Passionate about electronics and intelligent systems, I\'m finishing my <strong>Master\'s in Electronics and Telecommunication Systems</strong> at Université Côte d\'Azur, specialized in <strong>Embedded Systems & IoT</strong>.',
  ab_p2:'My projects have led me to deploy AI on microcontrollers with very limited resources, design multi-hop LoRa networks, and program real-time systems with Zephyr RTOS. When I\'m not debugging at 2am, I\'m playing guitar or hitting the gym.',
  ab_p3:'I\'m looking for a <strong>5 to 6-month end-of-studies internship</strong>, available immediately, to contribute to ambitious projects at the intersection of hardware and AI.',
  ab_cta:'Get in touch',
  st1_top:'Experience', st2_top:'Achievements', st3_top:'Expertise', st4_top:'Distinction',
  st1:'Professional internships',st2:'Technical projects',st3:'IoT protocols mastered',st4:'Hackathon Innovation Award',
  sk_lbl:'skills',sk_title:'My areas of expertise',
  sk_sub:'From low-level firmware to embedded AI, through wireless protocols.',
  sk_c1:'Embedded Systems & OS',sk_c2:'Artificial Intelligence & Data',
  sk_c3:'IoT, RF & Protocols',sk_c4:'Tools & Development',
  pj_lbl:'projects',pj_title:'What I\'ve built',pj_sub:'Real projects, not coursework exercises.',
  ex_lbl:'experience',ex_title:'My journey',
  dl_cv: 'Download Resume',
  ex2_lbl:'professional internships',edu_lbl:'education',cert_lbl:'certifications & awards',
  cert1:'1st Innovation Prize',
  ct_lbl:'contact',ct_title:'Let\'s work together',
  ct_sub:'A project, an internship opportunity, or just want to chat? I always reply.',
  ct_intro:'Available immediately for a 5–6 month internship.<br>Based in Nice, mobile across France and internationally.',
  ct_loc:'Location',
  f_prenom:'First name',f_nom:'Last name',f_obj:'Subject',f_msg:'Message',f_send:'Send message',
  form_ok:'Message sent! I\'ll reply soon.',
  foot: '© 2025. All rights reserved. Made by Alex Yanne Reginald KAFANDO.'
}};

const PROJECTS = {
fr:[
  {n:'01',ic:'fas fa-eye',     col:'#3B82F6',title:'Vision par Ordinateur Embarquée',
   desc:'Déploiement temps réel de YOLOv8 sur STM32N6570-DK. Quantification via NPU Neural-ART, gain en mémoire et performances. Télémétrie sécurisée MQTT/TLS avec interface web de supervision.',
   tags:['YOLOv8','STM32','MQTT/TLS','Edge AI','C']},
  {n:'02',ic:'fas fa-network-wired',col:'#10B981',title:'Réseau IoT LoRa Multi-Sauts',
   desc:'Architecture LoRa complète pour la collecte environnementale : nœuds ESP32 → broker Mosquitto → dashboard Node-RED. Deux algorithmes de routage : proactif QoS et maillé vecteur de distance.',
   tags:['LoRa','MQTT','Node-RED','ESP32','Routage']},
  {n:'03',ic:'fas fa-heartbeat', col:'#F59E0B',title:'Système de Rééducation Connectée',
   desc:'Collecte de données brutes d\'une centrale inertielle (IMU), modèle TinyML de classification de mouvements, intégration BLE. Fusion hardware/IA pour la santé connectée.',
   tags:['TinyML','BLE','IMU','Python','ML']},
  {n:'04',ic:'fas fa-cpu',       col:'#8B5CF6',title:'Firmware Temps Réel STM32',
   desc:'Configuration Zephyr RTOS sur STM32F103 : gestion des threads, interruptions, timers et ordonnancement bas niveau. Déploiement et test de mécanismes de synchronisation.',
   tags:['Zephyr RTOS','STM32F103','C','Temps réel']},
  {n:'05',ic:'fas fa-dna',        col:'#EC4899',title:'Classification Médicale par ML',
   desc:'Analyse et discrimination binaire de tumeurs à partir de biopsies réelles. Scikit-learn, NumPy et Python pour des modèles de classification avec forte précision diagnostique.',
   tags:['Python','Scikit-learn','NumPy','ML','Data']},
  {n:'06',ic:'fas fa-lock',       col:'#EF4444',title:'Sécurité Matérielle & Blockchain',
   desc:'Étude et sécurisation de crypto-processeurs pour les transactions blockchain au LEAT. Analyse des vulnérabilités matérielles et optimisation des protocoles cryptographiques.',
   tags:['Blockchain','Cryptographie','Hardware','LEAT']},
   // AJOUTE CETTE LIGNE ICI :
  {n:'07',ic:'fas fa-hourglass-half', col:'#9CA3AF',title:'Coming Soon', 
    desc:'Projet en cours de développement...', 
    tags:['En attente'], isComing: true}
],
en:[
  {n:'01',ic:'fas fa-eye',     col:'#3B82F6',title:'Embedded Computer Vision',
   desc:'Real-time YOLOv8 deployment on STM32N6570-DK. Neural-ART NPU quantization for memory & performance gains. Secure MQTT/TLS telemetry with web supervision interface.',
   tags:['YOLOv8','STM32','MQTT/TLS','Edge AI','C']},
  {n:'02',ic:'fas fa-network-wired',col:'#10B981',title:'Multi-Hop LoRa IoT Network',
   desc:'Complete LoRa architecture for environmental data collection: ESP32 nodes → Mosquitto broker → Node-RED dashboard. Two routing algorithms: proactive QoS and mesh distance-vector.',
   tags:['LoRa','MQTT','Node-RED','ESP32','Routing']},
  {n:'03',ic:'fas fa-heartbeat', col:'#F59E0B',title:'Connected Rehabilitation System',
   desc:'Raw IMU data collection, TinyML movement classification model, BLE integration. Hardware/AI fusion for connected healthcare.',
   tags:['TinyML','BLE','IMU','Python','ML']},
  {n:'04',ic:'fas fa-cpu',       col:'#8B5CF6',title:'Real-Time STM32 Firmware',
   desc:'Zephyr RTOS setup on STM32F103: thread management, interrupts, timers and low-level scheduling. Deployment and testing of synchronization mechanisms.',
   tags:['Zephyr RTOS','STM32F103','C','Real-time']},
  {n:'05',ic:'fas fa-dna',        col:'#EC4899',title:'Medical ML Classification',
   desc:'Binary tumor analysis from real biopsy data. Scikit-learn, NumPy and Python for classification models with high diagnostic accuracy.',
   tags:['Python','Scikit-learn','NumPy','ML','Data']},
  {n:'06',ic:'fas fa-lock',       col:'#EF4444',title:'Hardware Security & Blockchain',
   desc:'Study and hardening of crypto-processors for blockchain transactions at LEAT. Hardware vulnerability analysis and cryptographic protocol optimization.',
   tags:['Blockchain','Cryptography','Hardware','LEAT']},
   // AJOUTE CETTE LIGNE ICI :
  {n:'07',ic:'fas fa-hourglass-half', col:'#9CA3AF',title:'Coming Soon',
    desc:'Project under development...', 
    tags:['Pending'], isComing: true}
]};

const EXP = {
fr:[
  {p:'Oct. 2025',t:'Stage – Vision par Ordinateur Embarquée',o:'Fablab Campus Valrose · Université Côte d\'Azur, Nice',
   li:['Déploiement & optimisation YOLOv8 temps réel sur STM32N6570-DK','Quantification via NPU Neural-ART (gains mémoire + performance)','Télémétrie sécurisée MQTT/TLS et interface web de supervision'],
   tags:['YOLOv8','STM32','MQTT','C']},
  {p:'Oct. 2024 – Jan. 2025',t:'Stage – Sécurité Matérielle & Blockchain',o:'LEAT · Université Côte d\'Azur, Nice',
   li:['Sécurisation de crypto-processeurs pour les transactions blockchain','Analyse des vulnérabilités matérielles et protocoles cryptographiques'],
   tags:['Blockchain','Cryptographie','Hardware']},
  {p:'Avr. – Juil. 2023',t:'Stage – Automatisation Industrielle',o:'Aéroport International de Ouagadougou · Burkina Faso',
   li:['Optimisation énergétique de l\'aérogare par automatisation du circuit d\'éclairage','Analyse des besoins opérationnels d\'une infrastructure aéroportuaire'],
   tags:['Automatisation','Énergie','PLC']},
],
en:[
  {p:'Oct. 2025',t:'Internship – Embedded Computer Vision',o:'Fablab Campus Valrose · Université Côte d\'Azur, Nice',
   li:['Real-time YOLOv8 deployment & optimization on STM32N6570-DK','Neural-ART NPU quantization (memory + performance gains)','Secure MQTT/TLS telemetry & web supervision interface'],
   tags:['YOLOv8','STM32','MQTT','C']},
  {p:'Oct. 2024 – Jan. 2025',t:'Internship – Hardware Security & Blockchain',o:'LEAT · Université Côte d\'Azur, Nice',
   li:['Hardening crypto-processors for blockchain transactions','Hardware vulnerability analysis and cryptographic protocols'],
   tags:['Blockchain','Cryptography','Hardware']},
  {p:'Apr. – Jul. 2023',t:'Internship – Industrial Automation',o:'Ouagadougou International Airport · Burkina Faso',
   li:['Energy optimization via smart lighting automation','Critical operational needs analysis for airport infrastructure'],
   tags:['Automation','Energy','PLC']},
]};

const EDU = {
fr:[
  {p:'2024 – 2026',t:'Master 2 ESTEL',o:'Université Côte d\'Azur, Nice',
   li:['Électronique & Systèmes de Télécommunication','Spécialisation Systèmes Embarqués & IoT'],tags:['M2']},
  {p:'2022 – 2023',t:'Licence Pro. Génie Électrique',o:'Université Aube Nouvelle, Ouagadougou',
   li:['Option EEA · <strong>Prix Major de Promotion</strong>'],tags:['L3','Major']},
],
en:[
  {p:'2024 – 2026',t:'M2 – Electronics & Telecom Systems',o:'Université Côte d\'Azur, Nice',
   li:['Electronics & Telecommunication Systems','Specialization: Embedded Systems & IoT'],tags:['M2']},
  {p:'2022 – 2023',t:'Professional Degree – Electrical Engineering',o:'Université Aube Nouvelle, Ouagadougou',
   li:['EEA option · <strong>Class Valedictorian</strong>'],tags:['L3','Top student']},
]};

const ROLES = {
fr:['Ingénieur Systèmes Embarqués','Développeur IoT','Passionné d\'IA Embarquée','Étudiant M2 · UCA Nice','Hackathon Winner 🏆'],
en:['Embedded Systems Engineer','IoT Developer','Edge AI Enthusiast','M2 Student · UCA Nice','Hackathon Winner 🏆']};

const DESCS = {
fr:['ingénieur','pythoniste','technophile','analyste','curieux','rigoureux','passionné','créatif'],
en:['engineer','pythonista','technophile','analyst','curious mind','detail-oriented','passionate','creative']};