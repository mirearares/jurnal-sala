# Jurnal de sală

Aplicație web pentru telefon: notezi fiecare zi de sală, bifezi o listă zilnică și păstrezi poze și video-uri de progres. Merge ca o aplicație normală, cu iconiță pe ecranul principal și fără bara browserului.

**Deschide aplicația:** https://mirearares.github.io/jurnal-sala/

## Ce face

- **Zile:** calendar pe luni, colorat după antrenament (push, pull, picioare, zi liberă, ratat). Pentru fiecare zi:
  - bifa „Zi completată”;
  - lista zilnică de bifat;
  - ce ai lucrat și cum te-ai simțit;
  - gramele de creatină;
  - poze și video-uri.
- **Reguli:** regulile tale, cu abaterile notate pe date. Tot aici se editează lista zilnică.
- **Greutate:** cântăririle, cu grafic.
- **Backup:** exporți tot jurnalul, inclusiv pozele, într-un fișier `.zip` și îl imporți înapoi oricând.

## Unde stau datele

Datele și pozele se salvează **doar pe dispozitivul tău**, în memoria browserului (IndexedDB). Nu se trimit nicăieri și nu ajung în acest repository. Codul de aici e public, dar jurnalul tău nu e.

Fă din când în când un backup, mai ales înainte să schimbi telefonul sau să ștergi datele din Safari.

## Instalare pe iPhone

1. Deschide link-ul de mai sus în **Safari**.
2. Apasă **Partajare → Adaugă pe ecranul principal** și lasă pornit „Deschide ca aplicație web”.
3. Deschide aplicația din iconița nouă. Dacă ai un backup, apasă **Importă backup** și alege fișierul `.zip`.

## Fișiere

- `index.html`: toată aplicația, într-un singur fișier.
- `manifest.webmanifest`, `sw.js`, `icon-*.png`, `apple-touch-icon.png`: ce o face să meargă ca aplicație instalată și fără internet.

Aceeași pagină rulează și ca artifact în Claude. Acolo își salvează datele în contul Claude și are un buton de export, ca să le poți muta aici.

## Ce mai are (versiunea 4)

- **Progres**: seria de zile de sală, serii pentru fiecare punct din listă, cât din listă ai bifat pe săptămâni, câte antrenamente push / pull / picioare ai făcut luna asta.
- **Durere umăr**: notezi de la 0 la 10 în fiecare zi și vezi graficul pe ultimele 45 de zile.
- **Înainte și acum**: alegi două poze din orice zile și le compari una lângă alta sau cu un glisor. Poți salva comparația ca o singură imagine, cu data, ziua și greutatea.
- **Aducere aminte de backup**: dacă n-ai mai făcut backup de 7 zile, aplicația îți amintește.
