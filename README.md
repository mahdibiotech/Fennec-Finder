# Fennec-Finder
Interactive restriction site analyzer with Fennec mascot — FASTA parsing, palindrome detection, CSV export, Chart.js visualization.
🦊 README – Fennec Finder

Analyseur interactif de sites de restriction (ADN)

🌟 Présentation

Fennec Finder est un outil web intuitif permettant de détecter des sites de restriction putatifs (reverse palindromes) dans une séquence ADN fournie au format FASTA.

Ce projet combine :

🧬 Bioinformatique réelle

🎨 Interface moderne & responsive

🦊 Mascotte interactive (Fennec) réagissant aux actions de l’utilisateur

📊 Visualisation dynamique des résultats (Chart.js)

📁 Export CSV

🌙 Mode sombre / clair

C’est ton premier outil bioinfo avec une âme, un univers graphique, et une identité narrative.

🧬 Fonctionnalités principales
🔹 1. Analyse de sites de restriction (reverse palindromes)

Recherche automatique de motifs palindromiques pour des longueurs allant de 4 à 12 bases.

🔹 2. Visualisation en tableau

Affichage triable contenant :

Position

Longueur

Séquence

🔹 3. Graphique interactif

Histogramme montrant la distribution des sites.

🔹 4. Mascotte dynamique — le Fennec

Selon l’état du programme :

Idle → fennec_idle.gif

Analyse → fennec_work.gif

Résultats → fennec_happy.gif

🔹 5. Filtrage en direct

Champ texte permettant de filtrer les séquences détectées.

🔹 6. Export

Téléchargement d’un CSV des résultats filtrés.

🔹 7. Thème sombre / clair

Bascule automatique via bouton 🌙 / ☀️.

📁 Structure du projet
Fennec-Finder/
│
├── index.html           → Page principale du projet       :contentReference[oaicite:0]{index=0}
├── style.css            → Thème clair/sombre + design     :contentReference[oaicite:1]{index=1}
├── script.js            → Logique JS + analyse + fennec    :contentReference[oaicite:2]{index=2}
├── restriction_sites.py → Version ligne de commande (CLI)  :contentReference[oaicite:3]{index=3}
│
├── fennec_idle.gif
├── fennec_work.gif
└── fennec_happy.gif

🚀 Installation & Utilisation:

🖥️ Version Web 

Ouvre index.html dans un navigateur moderne.

Charge un fichier FASTA.

Choisis les longueurs min/max.

Clique sur Analyser.




La version Python permet une utilisation en ligne de commande.

▶️ Exécuter une analyse simple
python3 restriction_sites.py gene.fasta

▶️ Avec paramètres
python3 restriction_sites.py gene.fasta --min 6 --max 10

▶️ Supprimer les sous-sites
python3 restriction_sites.py gene.fasta --no-subsites

▶️ Affichage condensé
python3 restriction_sites.py gene.fasta -c

🧠 Algorithme utilisé

Lecture du FASTA

Parcours de la séquence base par base

Pour chaque position :

extraction d’un fragment de longueur L

calcul du reverse complement

comparaison pour déterminer un reverse palindrome

Ajout aux résultats s’il y a correspondance
