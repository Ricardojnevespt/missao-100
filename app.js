"use strict";
/* ============================================================
   CONTEÚDOS
   ============================================================ */
const TEST_PT = "2026-12-02";
const SKILLS = BANCO.SKILLS;
const SUBJ = {pt:"Português", en:"Inglês", ma:"Matemática", fq:"Físico-Química", fr:"Francês"};
const TEST_FQ = "2026-12-03";
const TEST_FR = "2026-12-07";

/* Português — banco de perguntas. t: mc | in (escrever) | card (cartão) */
const PT = BANCO.PT;

/* Físico-Química — Materiais (Experimenta 7, lições 14–23) */
const FQ = BANCO.FQ;
const FQ_NOTES = `
<details open><summary>Fórmulas e conversões (decorar)</summary><div class="notes stack">
<div class="tbl"><table><tr><th>Grandeza</th><th>Fórmula</th><th>Unidade</th></tr>
<tr><td>Concentração mássica</td><td class="mono" style="white-space:nowrap">c = m / V</td><td>g/dm³</td></tr>
<tr><td>Massa volúmica</td><td class="mono" style="white-space:nowrap">ρ = m / V</td><td>g/cm³</td></tr></table></div>
<p>Rodar: <span class="mono">m = c × V</span>, <span class="mono">V = m / c</span> (e o mesmo com ρ). Na concentração, <b>m é do soluto</b> e <b>V é da solução</b>.</p>
<ul><li>kg → g → mg: <b>× 1000</b> por degrau</li><li>m³ → dm³ → cm³: <b>× 1000</b> por degrau</li><li>L → dL → cL → mL: <b>× 10</b> por degrau</li><li><b>1 L = 1 dm³</b> e <b>1 mL = 1 cm³</b></li></ul>
<div class="callout small">Receita: dados com unidades → converter → fórmula → substituir → resultado com unidade → frase de resposta.</div></div></details>
<details><summary>Materiais, substâncias e misturas</summary><div class="notes small"><ul>
<li>Materiais: naturais ou fabricados; origem animal, vegetal ou mineral; sólidos, líquidos ou gasosos; solúveis ou insolúveis. Os 4 R: recuperar, reduzir, reutilizar, reciclar.</li>
<li><b>Substância</b> = um só componente. <b>Mistura homogénea</b> (aspeto uniforme: água com sal, ar), <b>heterogénea</b> (vêem-se partes: água com azeite, granito), <b>coloidal</b> (parece homogénea, mas o feixe de luz vê-se: leite, gelatina, nevoeiro).</li>
<li>Líquidos <b>miscíveis</b> (água + álcool) e <b>imiscíveis</b> (água + óleo).</li>
<li>«Puro» no dia a dia = não alterado; em Química = uma só substância.</li>
<li>Solução: <b>soluto</b> dissolvido no <b>solvente</b>. Qualitativa = quais componentes; quantitativa = quanto. <b>Saturada</b> = já não dissolve mais.</li></ul></div></details>
<details><summary>Laboratório: pictogramas de perigo</summary><div class="notes small"><p>Losango vermelho: corrosivo, explosivo, inflamável, comburente, perigo grave para a saúde (silhueta), toxicidade aguda (caveira), perigo para a saúde (!), gás sob pressão (garrafa), perigoso para o ambiente (árvore e peixe). Círculos azuis = obrigatoriedade (bata, óculos, luvas). Sempre: supervisão do professor, regras de segurança, conhecer os perigos.</p></div></details>
<details><summary>Transformações e testes químicos</summary><div class="notes small"><ul>
<li><b>Física</b>: não há substâncias novas (mudar de estado, dissolver, partir). <b>Química</b>: formam-se substâncias novas.</li>
<li>Evidências: mudança de cor, odores, chama ou calor, formação de gases, formação de precipitado.</li>
<li>Ações: luz, eletricidade, ação mecânica, calor, junção de substâncias.</li>
<li>Esquema de palavras: <b>reagentes → produtos da reação</b>. Fermento no forno: hidrogenocarbonato de sódio → carbonato de sódio + dióxido de carbono + água.</li></ul>
<div class="tbl"><table><tr><th>Reagente</th><th>Deteta</th></tr><tr><td>Sulfato de cobre anidro</td><td>água</td></tr><tr><td>Lugol</td><td>amido</td></tr><tr><td>Água de cal</td><td>dióxido de carbono</td></tr><tr><td>Benedict</td><td>glicose</td></tr><tr><td>Pavio em brasa</td><td>oxigénio</td></tr></table></div></div></details>
<details><summary>Estados físicos, PF e PE</summary><div class="notes small">
<div class="tbl"><table><tr><th>Estado</th><th>Forma</th><th>Volume</th></tr><tr><td>Sólido</td><td>própria</td><td>próprio</td></tr><tr><td>Líquido</td><td>variável</td><td>próprio</td></tr><tr><td>Gasoso</td><td>variável</td><td>variável</td></tr></table></div>
<p>Abaixo do PF → sólido · entre PF e PE → líquido · acima do PE → gasoso. Fusão: sólido → líquido. Vaporização: evaporação (suave, à superfície) ou ebulição (rápida, tumultuosa). Mais volátil = menor PE. Gráfico de uma substância: <b>patamar</b>; de uma mistura: a temperatura varia.</p>
<div class="tbl"><table><tr><th>°C</th><th>Oxigénio</th><th>Álcool</th><th>Acetona</th><th>Água</th><th>Naftaleno</th><th>Ouro</th><th>Ferro</th></tr><tr><td>PF</td><td>−219</td><td>−114</td><td>−95</td><td>0</td><td>80</td><td>1064</td><td>1538</td></tr><tr><td>PE</td><td>−183</td><td>78</td><td>56</td><td>100</td><td>218</td><td>2970</td><td>2862</td></tr></table></div></div></details>
<details><summary>Massa volúmica</summary><div class="notes small"><ul>
<li><b>ρ = m / V</b> em g/cm³; característica de cada substância (identifica); nas misturas varia (bronze 7,40–8,90).</li>
<li>Sólido irregular: <b>deslocação de água</b>, V = V final − V inicial.</li>
<li>Menos denso do que o líquido → flutua; mais denso → afunda. Camadas: o mais denso em baixo.</li>
<li>Gelo 0,92 &lt; água 1,00: o gelo flutua (comportamento excecional da água).</li>
<li>Valores: água 1,00 · gelo 0,92 · álcool 0,79 · alumínio 2,70 · ferro 7,87 · cobre 8,92 · chumbo 11,3 · ouro 19,3 · mercúrio 13,6 · cortiça 0,20–0,25.</li></ul></div></details>`;

/* Francês — cores, dias da semana, meses e a data (teste 7/12) */
const SW = c => `<span class="sw" style="background:${c}"></span>`;
const COR = [
 ["rouge","rouge","vermelho","#D62828"],["bleu","bleue","azul","#1F5FD1"],["vert","verte","verde","#2E9E44"],
 ["jaune","jaune","amarelo","#F4C51F"],["noir","noire","preto","#1A1A1A"],["blanc","blanche","branco","#FFFFFF"],
 ["gris","grise","cinzento","#8E8E93"],["orange","orange","cor de laranja","#F28C1B"],["marron","marron","castanho","#7A4A22"],
 ["rose","rose","cor-de-rosa","#F48FB1"],["violet","violette","roxo","#7B3FB5"]];
const COR_INV = ["orange","marron"];
const corForm = (c, fem, pl) => { const r = COR.find(x=>x[0]===c); let f = fem? r[1] : r[0]; if (pl && !COR_INV.includes(c) && !f.endsWith("s")) f += "s"; return f; };
const JOURS = ["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"];
const DIAS_PT = ["segunda-feira","terça-feira","quarta-feira","quinta-feira","sexta-feira","sábado","domingo"];
const MOIS = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const MOIS_PT = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const NUM_FR = ["zéro","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize","dix-sept","dix-huit","dix-neuf","vingt"];
const numFR = n => n<=20? NUM_FR[n] : n===21? "vingt et un" : n<30? "vingt-"+NUM_FR[n-20] : n===30? "trente" : "trente et un";
const swq = (hex) => `${SW(hex)} Em francês, esta cor é…`;
const FR = BANCO.FR;
const FR_NOTES = `
<details open><summary>O que sai no teste (unidades 0 e 1)</summary><div class="notes stack">
<p class="small">O 1.º teste (26/10) teve: compreensão de um texto, verdadeiro/falso, artigos, c'est/ce sont, un/une/des, cumprimentos, números, pronomes e verbos. Este deve juntar a matéria nova: <b>verbos em -ER, aller, negação, feminino, descrição física e caráter</b>, e uma pequena <b>produção escrita</b> (apresentar-te e descrever-te).</p></div></details>
<details><summary>Cumprimentos (les formules de salutation)</summary><div class="notes stack">
<div class="tbl"><table><tr><th>Cumprimentar</th><th>Despedir-se</th><th>Como estás?</th><th>Responder</th></tr>
<tr><td><button class="frw" data-fr="Salut !">Salut !</button> (informal)<br><button class="frw" data-fr="Bonjour">Bonjour</button><br><button class="frw" data-fr="Bonsoir">Bonsoir</button></td><td>Salut ! · <button class="frw" data-fr="Au revoir">Au revoir</button><br><button class="frw" data-fr="À demain">À demain</button> (até amanhã)<br><button class="frw" data-fr="À bientôt">À bientôt</button> (até breve)<br><button class="frw" data-fr="À plus tard">À plus tard</button> (até logo)</td><td>Ça va ?<br>Comment ça va ?<br>Comment tu vas ?<br><button class="frw" data-fr="Comment allez-vous ?">Comment allez-vous ?</button> (formal)</td><td>Ça va bien !<br>Ça va très bien / mal.<br><button class="frw" data-fr="Comme ci, comme ça">Comme ci, comme ça</button> (assim-assim)<br>Merci (obrigada)</td></tr></table></div></div></details>
<details><summary>Apresentar-se (la présentation)</summary><div class="notes stack">
<div class="tbl"><table><tr><th>Pergunta</th><th>Resposta</th></tr>
<tr><td><button class="frw" data-fr="Comment tu t'appelles ?">Comment tu t'appelles ?</button></td><td>Je m'appelle Inês.</td></tr>
<tr><td><button class="frw" data-fr="Quel âge as-tu ?">Quel âge as-tu ?</button></td><td><b>J'ai</b> douze ans. (idade com avoir!)</td></tr>
<tr><td><button class="frw" data-fr="Où habites-tu ?">Où habites-tu ?</button></td><td>J'habite <b>à</b> Porto, <b>au</b> Portugal.</td></tr>
<tr><td><button class="frw" data-fr="Quelle est ta nationalité ?">Quelle est ta nationalité ?</button></td><td>Je suis portugaise.</td></tr>
<tr><td><button class="frw" data-fr="Quand est ton anniversaire ?">Quand est ton anniversaire ?</button></td><td>C'est le dix mai.</td></tr></table></div>
<p class="small"><b>à</b> + cidade (à Paris) · <b>en</b> + país feminino (en France, en Espagne) · <b>au</b> + país masculino (au Portugal, au Brésil) · <b>aux</b> + plural (aux États-Unis). nom = apelido · prénom = nome. Perguntas: comment (como), quel/quelle (qual), où (onde), quand (quando), qui (quem), qu'est-ce que (o que é que). <b>il y a</b> = há · <b>il a</b> = ele tem. <b>mais</b> = mas.</p></div></details>
<details><summary>Artigos e c'est / ce sont</summary><div class="notes stack">
<div class="tbl"><table><tr><th></th><th>Masculino</th><th>Feminino</th><th>Antes de vogal/h</th><th>Plural</th></tr>
<tr><td>Definido (o, a)</td><td>le cinéma</td><td>la plage</td><td>l'école, l'hôtel</td><td>les livres</td></tr>
<tr><td>Indefinido (um, uma)</td><td>un chat</td><td>une fille</td><td>un ami / une amie</td><td>des amis</td></tr></table></div>
<p class="small"><b>C'est</b> + uma coisa/pessoa (C'est Marie) · <b>Ce sont</b> + várias (Ce sont mes amis). Palavras em -tion/-sion são femininas (la décision). Ratoeira: <b>le problème</b> é masculino.</p></div></details>
<details><summary>Pronomes, être e avoir</summary><div class="notes stack">
<div class="tbl"><table><tr><th>Pronome</th><th>être (ser/estar)</th><th>avoir (ter)</th></tr>
<tr><td>je / j'</td><td>suis</td><td>ai</td></tr><tr><td>tu</td><td><b>es</b> (não «e»)</td><td>as</td></tr><tr><td>il / elle / on</td><td>est</td><td>a</td></tr><tr><td>nous</td><td>sommes</td><td>avons</td></tr><tr><td>vous</td><td><b>êtes</b> (não «êtez»)</td><td>avez</td></tr><tr><td>ils / elles</td><td><b>sont</b></td><td><b>ont</b></td></tr></table></div>
<p class="small">je → <b>j'</b> antes de vogal ou h: j'ai, j'habite. Em francês o sujeito é obrigatório (Je suis…, não «Suis…»). vous também é a forma de respeito (o senhor, a senhora).</p></div></details>
<details><summary>Verbos em -ER, s'appeler e aller</summary><div class="notes stack">
<div class="tbl"><table><tr><th></th><th>parler</th><th>habiter</th><th>s'appeler</th><th>aller (irregular)</th></tr>
<tr><td>je</td><td>parle</td><td>j'habite</td><td>m'appelle</td><td>vais</td></tr>
<tr><td>tu</td><td>parles</td><td>habites</td><td>t'appelles</td><td>vas</td></tr>
<tr><td>il/elle/on</td><td>parle</td><td>habite</td><td>s'appelle</td><td>va</td></tr>
<tr><td>nous</td><td>parl<b>ons</b></td><td>habit<b>ons</b></td><td>nous appe<b>l</b>ons</td><td>allons</td></tr>
<tr><td>vous</td><td>parl<b>ez</b></td><td>habit<b>ez</b></td><td>vous appe<b>l</b>ez</td><td>allez</td></tr>
<tr><td>ils/elles</td><td>parl<b>ent</b></td><td>habit<b>ent</b></td><td>s'appe<b>ll</b>ent</td><td>vont</td></tr></table></div>
<p class="small">Tira-se <b>-er</b> e junta-se: -e, -es, -e, -ons, -ez, -ent. je/tu/il/ils soam igual (o -ent não se lê). s'appeler: <b>ll</b> em todas menos nous e vous. Ratoeiras do caderno: «habitonz» → habitons · «nous appellons» → nous appelons · «habbit» → habite.</p></div></details>
<details><summary>A negação (ne… pas)</summary><div class="notes stack">
<p class="small"><b>Sujeito + ne + verbo + pas</b>: Je <b>ne</b> suis <b>pas</b> fan de cinéma. Antes de vogal ou h: <b>n'</b> (Il <b>n'</b>a <b>pas</b> les yeux bleus · Ils <b>n'</b>habitent <b>pas</b> à Porto). Com me/te/se: Tu <b>ne</b> t'appelles <b>pas</b> Joseph. Resposta: Vous parlez anglais ? Non, <b>nous</b> ne parlons pas anglais.</p></div></details>
<details><summary>O feminino (nomes e adjetivos)</summary><div class="notes stack">
<div class="tbl"><table><tr><th>Regra</th><th>Exemplos</th></tr>
<tr><td>+ e (regra geral)</td><td>petit → petite · grand → grande · français → française · américain → américaine · espagnol → espagnole</td></tr>
<tr><td>já acaba em -e: igual</td><td>sympathique, timide, russe, jeune</td></tr>
<tr><td>-é → -ée</td><td>passionné → passionnée · déterminé → déterminée</td></tr>
<tr><td>-if → -ive</td><td>sportif → sportive · actif → active</td></tr>
<tr><td>-eux / -eur → -euse</td><td>heureux → heureuse · courageux → courageuse · danseur → danseuse</td></tr>
<tr><td>dobra a consoante + e</td><td>-el → -elle (professionnelle) · -ien → -ienne (brésilienne, canadienne, algérienne) · -on → -onne</td></tr>
<tr><td>irregulares</td><td>beau → belle · vieux → vieille · gentil → gentille · un homme → une femme · un garçon → une fille</td></tr></table></div></div></details>
<details><summary>Descrição física e caráter</summary><div class="notes stack">
<div class="tbl"><table><tr><th>Tema</th><th>Palavras</th></tr>
<tr><td>A altura (la taille) — être</td><td>petit(e) · de taille moyenne · grand(e)</td></tr>
<tr><td>A silhueta — être</td><td>mince (magra) · maigre (muito magra) · gros / grosse</td></tr>
<tr><td>Os olhos — <b>avoir</b> les yeux…</td><td>bleus · verts · noirs · noisette · marron (nunca leva s)</td></tr>
<tr><td>O cabelo — <b>avoir</b> les cheveux…</td><td>blonds · châtains · bruns · roux · courts · mi-longs · longs · lisses · ondulés · bouclés / frisés</td></tr>
<tr><td>O caráter — être</td><td>sympathique · gentil(le) · timide · drôle (engraçado) · bavard(e) (falador) · méchant(e) (mau) · impatient(e) · nerveux/nerveuse · gourmand(e) (guloso) · heureux/heureuse · furieux/furieuse · paresseux/paresseuse (preguiçoso) · courageux/courageuse · ambitieux/ambitieuse · sérieux/sérieuse · souriant(e)</td></tr></table></div>
<p class="small">Modelo: <i>Physiquement, je suis de taille moyenne et mince. J'ai les yeux marron et les cheveux longs, ondulés et châtains. Je suis sympathique et souriante.</i></p></div></details>
<details><summary>Números de 0 a 31</summary><div class="notes stack">
<p class="small">17 dix-sept · 18 dix-huit · 19 dix-neuf · <b>21 vingt et un</b> · 22 vingt-deux … <b>31 trente et un</b>. Só o 21 e o 31 levam «et»; os outros compostos levam hífen. Cuidado: <b>quatorze</b> (14) / quatre (4) · <b>seize</b> (16) / six (6) · <b>douze</b> (12) / deux (2).</p></div></details>
<details><summary>A França</summary><div class="notes stack">
<p class="small">Mares: la Manche, la mer du Nord, l'océan Atlantique, la mer Méditerranée. Vizinhos: la Belgique, le Luxembourg, l'Allemagne, la Suisse, l'Italie, l'Espagne. Símbolos: le coq, la Marseillaise, Liberté · Égalité · Fraternité, le 14 juillet.</p></div></details>
<details><summary>As cores (les couleurs)</summary><div class="notes stack">
<div class="tbl"><table><tr><th></th><th>Masculino</th><th>Feminino</th><th>Português</th></tr>
${COR.map(c=>`<tr><td>${SW(c[3])}</td><td><button class="frw" data-fr="${c[0]}">${c[0]}</button></td><td><button class="frw" data-fr="${c[1]}">${c[1]}</button></td><td>${c[2]}</td></tr>`).join("")}</table></div>
<div class="callout small">Feminino: + e (vert → verte). Já acaba em -e: fica igual (rouge, jaune, rose). Irregulares: <b>blanc → blanche</b>, <b>violet → violette</b>. Plural: + s. <b>orange</b> e <b>marron</b> nunca mudam. A cor vem depois do nome: une jupe verte.</div>
<p class="small"><b>Cuidado:</b> amarelo é <b>jaune</b> (jeune = jovem) · vermelho é <b>rouge</b> (o som «u» escreve-se ou). <b>Truques:</b> noir = noite (escuro) · gris = grisalho · marron = marrom.</p>
<p class="small">Perguntar: <b>De quelle couleur est le chat ?</b> → Il est noir. · <b>De quelle couleur est la voiture ?</b> → Elle est rouge.</p></div></details>
<details><summary>Os dias da semana (les jours)</summary><div class="notes stack">
<div class="tbl"><table><tr><th>Francês</th><th>Português</th><th>Truque</th></tr>
${JOURS.map((j,i)=>`<tr><td><button class="frw" data-fr="${j}">${j}</button></td><td>${DIAS_PT[i]}</td><td class="small muted">${["Lua (lune)","Marte (Mars)","Mercúrio","Júpiter","Vénus","≈ sábado","≈ domingo"][i]}</td></tr>`).join("")}</table></div>
<ul class="small"><li>Sempre com <b>minúscula</b> e são masculinos: le lundi.</li><li><b>Le</b> samedi = todos os sábados · samedi = este sábado.</li><li>hier (ontem) · aujourd'hui (hoje) · demain (amanhã) · le week-end (samedi et dimanche).</li><li><b>Quel jour sommes-nous ?</b> → Aujourd'hui, c'est lundi.</li></ul></div></details>
<details><summary>Os meses (les mois)</summary><div class="notes stack">
<div class="tbl"><table><tr><th>Francês</th><th>Português</th><th>Francês</th><th>Português</th></tr>
${[0,1,2,3,4,5].map(i=>`<tr><td><button class="frw" data-fr="${MOIS[i]}">${MOIS[i]}</button></td><td>${MOIS_PT[i]}</td><td><button class="frw" data-fr="${MOIS[i+6]}">${MOIS[i+6]}</button></td><td>${MOIS_PT[i+6]}</td></tr>`).join("")}</table></div>
<ul class="small"><li>Acentos: <b>février</b>, <b>août</b> (lê-se «ut»), <b>décembre</b>.</li><li><b>juin</b> = junho (curto) · <b>juillet</b> = julho (comprido).</li><li>Minúscula sempre. Em maio = <b>en</b> mai.</li></ul></div></details>
<details><summary>A data (la date)</summary><div class="notes stack">
<p class="small"><b>le + número + mês</b>, sem «de»: le sept décembre. Dia 1: <b>le premier</b> janvier. Com o dia da semana: lundi sept décembre.</p>
<ul class="small"><li><b>Quelle est la date aujourd'hui ?</b> → Aujourd'hui, c'est le sept décembre.</li><li><b>Quand est ton anniversaire ?</b> → Mon anniversaire, c'est le douze mars.</li></ul>
<div class="chips">${Array.from({length:31},(_,i)=>i+1).map(n=>`<button class="frw" data-fr="${n===1?"premier":numFR(n)}"><b class="mono">${n}</b> ${n===1?"premier":numFR(n)}</button>`).join("")}</div></div></details>`;
function genFRL(kind){
  if (kind==="jour"){ const i = rnd(0,6), j = JOURS[i]; const say = pick(["Aujourd'hui, c'est ","Demain, c'est ","Le cours de français est le ","Hier, c'était "])+j+".";
    return {id:"frl:j:"+j, k:"fr.ouvir", lang:"fr", say, q:"Escreve o dia da semana que ouves (em francês).", ans:[j], x:`${j} = ${DIAS_PT[i]}.`, input:"text"}; }
  if (kind==="mois"){ const i = rnd(0,11), m = MOIS[i]; const say = pick(["Mon anniversaire est en ","Les vacances commencent en ","Nous sommes en ","Il fait froid en "])+m+".";
    return {id:"frl:m:"+m, k:"fr.ouvir", lang:"fr", say, q:"Escreve o mês que ouves (em francês, com acentos).", ans:[m], x:`${m} = ${MESES[i]}.`, input:"text"}; }
  if (kind==="date"){ const i = rnd(0,11), d = rnd(1,31); const say = `C'est le ${d===1?"premier":numFR(d)} ${MOIS[i]}.`;
    return {id:"frl:d:"+d+"-"+i, k:"fr.ouvir", lang:"fr", say, q:"Escreve a data como dia/mês (ex.: 21/5).", ans:[`${d}/${i+1}`,`${d}/${String(i+1).padStart(2,"0")}`,`${String(d).padStart(2,"0")}/${String(i+1).padStart(2,"0")}`], x:`le ${d===1?"premier":numFR(d)} ${MOIS[i]} = ${d} de ${MESES[i]}.`, input:"text"}; }
  if (kind==="num"){ const d = rnd(0,31); const say = pick(["J'ai "+numFR(d)+" ans.","Il y a "+numFR(d)+" élèves.","C'est le numéro "+numFR(d)+"."]);
    return {id:"frl:n:"+d, k:"fr.ouvir", lang:"fr", say, q:"Escreve em algarismos o número que ouves.", ans:[String(d)], x:`${numFR(d)} = ${d}.`, input:"text"}; }
  if (kind==="verbe"){ const V = pick([["Je suis portugaise.","suis"],["Tu es très sympathique.","es"],["Nous sommes amis.","sommes"],["Vous êtes français ?","êtes"],["Ils sont au Brésil.","sont"],["J'ai douze ans.","ai"],["Tu as un chat ?","as"],["Nous avons un professeur.","avons"],["Vous avez quel âge ?","avez"],["Elles ont les yeux bleus.","ont"],["Je vais au cinéma.","vais"],["Ils vont à Paris.","vont"],["Nous habitons à Porto.","habitons"],["Je m'appelle Léa.","appelle"]]);
    return {id:"frl:v:"+V[1], k:"fr.ouvir", lang:"fr", say:V[0], q:"Escreve só o VERBO que ouves (com acentos).", ans:[V[1]], x:`«${V[0]}» → ${V[1]}.`, input:"text"}; }
  if (kind==="couleur" && Math.random()<0.5) return genFRL("num");
  const N = pick([["Le pull","m",0],["La jupe","f",0],["Les chaussures","f",1],["Le chat","m",0],["La voiture","f",0],["Les pantalons","m",1],["La maison","f",0],["Les fleurs","f",1]]);
  const c = pick(COR); const form = corForm(c[0], N[1]==="f", !!N[2]);
  return {id:"frl:c:"+N[0]+c[0], k:"fr.ouvir", lang:"fr", say:`${N[0]} ${N[2]?"sont":"est"} ${form}.`, q:"Escreve a cor que ouves, com a concordância certa (olha para o nome: masculino, feminino, plural?).", ans:[form], x:`${N[0].toLowerCase()} → <b>${form}</b> (${c[2]}).${COR_INV.includes(c[0])? " orange e marron nunca mudam.":""}`, input:"text"};
}
function frListen(n){ const ks = ["num","jour","verbe","date","num","couleur","mois","verbe"]; const out = []; const o = rnd(0,7); for (let i=0;i<n;i++) out.push(genFRL(ks[(i+o)%ks.length])); return out; }
function buildFR(n, skills, opts={}){
  if (skills && skills.length===1 && skills[0]==="fr.ouvir") return frListen(n);
  const sk = skills ? skills.filter(k=>k!=="fr.ouvir") : null;
  const nl = (!opts.cards && (!skills || skills.includes("fr.ouvir"))) ? Math.round(n*0.25) : 0;
  return shuffle(buildPT(n-nl, sk && sk.length? sk : (skills? ["fr.cores"] : Object.keys(SKILLS).filter(k=>SKILLS[k].s==="fr")), {bank:FR, cards:opts.cards}).concat(frListen(nl)));
}
function speakFR(text){
  return new Promise(resolve=>{
    const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
    const v = vs.find(v=>/fr-FR/i.test(v.lang)) || vs.find(v=>/^fr/i.test(v.lang));
    if (window.speechSynthesis && v){ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = Math.min(rate,0.9); u.onend = resolve; u.onerror = resolve; speechSynthesis.speak(u); return; }
    if (TTS){ TTS.speak([{text, voice:"airy", language:"fr", rate:Math.min(rate,0.9)}]).then(resolve, resolve); return; }
    if (window.speechSynthesis){ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "fr-FR"; u.rate = 0.85; u.onend = resolve; u.onerror = resolve; speechSynthesis.speak(u); return; }
    resolve();
  });
}
/* Inglês — diálogos com ratoeira (todas as opções são ditas; só uma é a resposta) */
const EN_TRAPS = [
 {id:"t1",q:"What colour skateboard does Dan buy?",o:["purple","yellow","grey"],a:2,lines:[["A","Which skateboard would you like? We have purple, yellow and grey."],["B","I really wanted the purple one."],["A","Sorry, we sold the last purple one this morning."],["B","Oh. Yellow is too bright for me, so I'll take the grey one, please."]]},
 {id:"t2",q:"How will Carol get to her dance class?",o:["walk","car","bus"],a:2,lines:[["A","Are you walking to dance class today, Carol?"],["B","Usually I walk, but it's raining."],["A","Can your dad take you in the car?"],["B","No, he's working late. I'm getting the bus with Emma."]]},
 {id:"t3",q:"What day is the party?",o:["Friday","Saturday","Sunday"],a:1,lines:[["A","Is your party on Friday?"],["B","It was going to be on Friday, but my grandma is visiting."],["A","So Sunday then?"],["B","No, Sunday is too late. It's on Saturday afternoon."]]},
 {id:"t4",q:"What time does the film start?",o:["6:15","6:45","7:15"],a:1,lines:[["A","The film starts at a quarter past six, doesn't it?"],["B","That's the other cinema. Ours starts at a quarter to seven."],["A","Great, so we can meet at six fifteen at the café."],["B","Perfect. And the film finishes at about quarter past nine."]]},
 {id:"t5",q:"How much does the T-shirt cost?",o:["£8","£12","£15"],a:1,lines:[["A","How much is this T-shirt?"],["B","It was fifteen pounds, but today everything is cheaper."],["A","So, eight pounds?"],["B","No, the eight-pound ones are over there. This one is twelve pounds."]]},
 {id:"t6",q:"What does Charlie want to borrow?",o:["trainers","sunglasses","jeans"],a:1,lines:[["A","James, can I borrow your trainers for the trip?"],["B","Sorry, I need them for football."],["A","OK. What about your jeans?"],["B","They're too big for you."],["A","Fine. Then just your sunglasses, please. It's going to be sunny."]]},
 {id:"t7",q:"Where is the problem?",o:["in the playground","in the sports hall","in the cafeteria"],a:1,lines:[["A","Students, I need to tell you about a problem."],["B","Is it in the playground again?"],["A","No, the playground is fine, and the cafeteria is open as usual."],["A","But there is water on the floor in the sports hall, so P.E. is cancelled."]]},
 {id:"t8",q:"Why does she want new clothes?",o:["to look nice at a party","to go on holiday","to play a new sport"],a:1,lines:[["A","Are you buying new clothes for Sara's party?"],["B","No, I've got a dress for the party."],["A","For tennis, then?"],["B","I stopped tennis last year. I need them because we're going to Spain on holiday next week."]]},
 {id:"t9",q:"Which film do they watch first?",o:["the skateboard film","the climbing film","the superhero film"],a:0,lines:[["A","Let's watch the superhero film first!"],["B","It's very long. Let's leave it for after dinner."],["A","The climbing film, then?"],["B","Hmm, Dad wants to see that one too, and he's not home yet. Let's start with the skateboard one."]]},
 {id:"t10",q:"How will Luciana invite her friends?",o:["by phone","with cards","by email"],a:2,lines:[["A","Are you going to phone everyone about your party, Luciana?"],["B","That takes too long."],["A","You could make cards!"],["B","I made cards last year. This time I'm sending an email to everyone tonight."]]},
 {id:"t11",q:"Who gave him information for his project?",o:["a guide","a woman who lives near him","a teacher"],a:1,lines:[["A","Did your teacher help you with your history project?"],["B","Not really. I asked a guide at the museum, but he was very busy."],["B","In the end, Mrs Brown, who lives next door, told me everything. She knows a lot about our town."]]},
 {id:"t12",q:"What will Dan get free?",o:["a backpack","some gloves","a scarf"],a:0,lines:[["A","If you buy a skateboard today, you get something free."],["B","Gloves? I need some for winter."],["A","Sorry, the gloves and the scarves are for the football boots offer."],["A","With the skateboard, you get this backpack."]]},
];
const EN_SPELL = ["Bramley","Kingston","Hunter","Dalton","Fielding","Morris","Carter","Lewis","Parker","Wilson","Gibbs","Jenkins","Shaw","Quinn","Yates","Vaughan","Whitby","Kemp","Oxley","Jarvis","Royce","Harper","Fenwick","Bexley","Coleman"];
const EN_SITES = ["fastfacts","learnmore","kidsread","bookbox","starmaps","quizzy","citytour","greenzoo"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const MESES = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];

/* ============================================================
   ESTADO E MEMÓRIA
   ============================================================ */
const LS_KEY = "missao100-v1"; try { const _o = "mari"+"ana-estuda-v1"; if (!localStorage.getItem(LS_KEY) && localStorage.getItem(_o)){ localStorage.setItem(LS_KEY, localStorage.getItem(_o)); localStorage.removeItem(_o); } } catch(e) {}
const today = () => { const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const dayDiff = (a,b) => Math.round((new Date(b+"T12:00")-new Date(a+"T12:00"))/864e5);
const addDays = (d,n) => { const x=new Date(d+"T12:00"); x.setDate(x.getDate()+n); return x.toISOString().slice(0,10); };
function blank(){ return {v:1, items:{}, skills:{}, log:[], errors:[], days:{}, sims:[], fqsims:[], frsims:[], en:{level:{}}, mission:{}, ref:{}, tutor:{chats:[]}, game:{xp:0, badges:{}, shields:0, shieldUsed:[], fixed:0, xpDay:{}}, updated:0}; }
let S = blank();
try { const raw = localStorage.getItem(LS_KEY); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch(e) {}
let dbRef = null, saveTimer = null, syncState = "local";
function save(){
  if (typeof VIEWAS!=="undefined" && VIEWAS) return;
  S.updated = Date.now();
  try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch(e) {}
  if (dbRef){ clearTimeout(saveTimer); saveTimer = setTimeout(pushDb, 2500); }
}
let pushing = false, pushAgain = false;
async function pushDb(){
  if (!dbRef) return;
  if (pushing){ pushAgain = true; return; }
  pushing = true;
  try {
    const slim = Object.assign({}, S, {log:S.log.slice(-300), errors:S.errors.slice(-200), tutor:{chats:(S.tutor.chats||[]).slice(-15).map(c=>Object.assign({},c,{msgs:c.msgs.slice(-40)}))}});
    await dbRef.set({state: JSON.stringify(slim), updated: S.updated, resumo: resumoText()});
    syncState = "nuvem";
  } catch(e){ syncState = "local"; }
  pushing = false;
  if (pushAgain){ pushAgain = false; pushDb(); }
}
async function initCloud(){
  try {
    const [db, user] = await cloudApi();
    if (!db || !user) return;
    const id = await user.id();
    if (!id) return;
    dbRef = db.doc("progresso/" + id);
    const snap = await Promise.race([dbRef.get(), new Promise((_,r)=>setTimeout(()=>r("t"),10000))]);
    if (snap && snap.exists){
      const d = snap.data();
      if (d && d.state && (d.updated||0) > (S.updated||0)){ S = Object.assign(blank(), JSON.parse(d.state)); try{localStorage.setItem(LS_KEY, JSON.stringify(S));}catch(e){} render(); }
    }
    syncState = "nuvem";
    try { if (await user.isOwner()) initCockpit(db, id); } catch(e){}
    if (S.updated && (!snap || !snap.exists || ((snap.data()||{}).updated||0) < S.updated)) pushDb();
    renderSync();
  } catch(e){ syncState = "local"; renderSync(); }
}

/* Repetição espaçada (caixas de Leitner): caixa 1 → amanhã, 2 → 2 dias, 3 → 4, 4 → 7, 5 → 14 */
const GAPS = [0,1,2,4,7,14];
function itemState(id){ return S.items[id] || (S.items[id] = {b:0, due:today(), n:0, c:0, last:null}); }
function record(id, skill, ok, conf){
  const it = itemState(id);
  const wasWrong = it.n>0 && it.b<=1 && it.n>it.c;
  it.n++; if (ok) it.c++;
  // acertou a adivinhar conta como meio certo: não sobe de caixa
  if (ok && conf !== "chute") it.b = Math.min(5, it.b+1);
  else if (!ok) it.b = 1;
  it.due = addDays(today(), ok ? GAPS[Math.max(it.b,1)] : 0);
  it.last = today();
  const sk = S.skills[skill] || (S.skills[skill] = {h:[]});
  sk.h.push(ok ? (conf==="chute" ? 0.5 : 1) : 0); if (sk.h.length > 30) sk.h.shift();
  S.log.push({d:today(), t:Date.now(), id, k:skill, ok, conf});
  if (!ok) refMark(skill, "errou uma pergunta", conf==="certa");
  else if (conf==="talvez" || conf==="chute") refMark(skill, conf==="chute"? "acertou a adivinhar" : "acertou sem certeza");
  else refGood(skill);
  gainXP(ok ? (conf==="chute"? 3 : conf==="talvez"? 6 : 10) : 2, true);
  if (ok && wasWrong && conf!=="chute"){ G().fixed=(G().fixed||0)+1; gainXP(8, true); award("fix"); if (G().fixed>=10) award("fix10"); }
  checkBadges();
  const dd = S.days[today()] || (S.days[today()] = {n:0,c:0}); dd.n++; if (ok) dd.c++;
  save();
}
function mastery(skill, st){ const h = ((st||S).skills[skill]||{h:[]}).h; if (!h.length) return null; const last = h.slice(-20); return last.reduce((a,b)=>a+b,0)/last.length; }
function streak(){ const used = (S.game&&S.game.shieldUsed)||[]; const fez = d => (S.days[d] && S.days[d].n>=10) || ferEstudou(d); const okD = d => fez(d) || used.includes(d) || ferLivre(d); let n=0, d=today(); if (!okD(d)) d = addDays(d,-1); while (okD(d)){ if (fez(d)) n++; d = addDays(d,-1);} return n; }

/* ============================================================
   GERADORES (Inglês e Matemática) — perguntas infinitas
   ============================================================ */
const rnd = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const pick = arr => arr[Math.floor(Math.random()*arr.length)];
const shuffle = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
function numWords(n){
  const u=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
  const t=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
  const two = x => x<20 ? u[x] : t[Math.floor(x/10)] + (x%10 ? "-"+u[x%10] : "");
  if (n<100) return two(n);
  if (n<1000){ const h=Math.floor(n/100), r=n%100; return u[h]+" hundred"+(r? " and "+two(r):""); }
  const th=Math.floor(n/1000), r=n%1000; return two(th)+" thousand"+(r? (r<100?" and ":" ")+numWords(r):"");
}
const ORD = d => { const s=["th","st","nd","rd"], v=d%100; return d+(s[(v-20)%10]||s[v]||s[0]); };
const ORDW = d => {const w={1:"first",2:"second",3:"third",4:"fourth",5:"fifth",6:"sixth",7:"seventh",8:"eighth",9:"ninth",10:"tenth",11:"eleventh",12:"twelfth",13:"thirteenth",14:"fourteenth",15:"fifteenth",16:"sixteenth",17:"seventeenth",18:"eighteenth",19:"nineteenth",20:"twentieth",21:"twenty-first",22:"twenty-second",23:"twenty-third",24:"twenty-fourth",25:"twenty-fifth",26:"twenty-sixth",27:"twenty-seventh",28:"twenty-eighth",29:"twenty-ninth",30:"thirtieth",31:"thirty-first"}; return w[d];};
function enLevel(k){ return (S.en.level[k]||1); }
function genEN(k){
  const L = enLevel(k);
  if (k==="en.num"){
    const pools = [[0,20],[13,99],[100,999],[100,2000]];
    let [a,b] = pools[Math.min(L,4)-1]; let n = rnd(a,b);
    if (L>=2 && Math.random()<.35){ const pair=pick([[13,30],[14,40],[15,50],[16,60],[17,70],[18,80],[19,90]]); n = pick(pair) + (L>=3? 100*rnd(1,9):0); }
    const ctx = pick(["The answer is ","Write ","The number of words is ","It costs ","Room number ","The bus number is "]);
    return {id:"num:"+n, k, say: ctx + (ctx==="It costs "? numWords(n)+" pounds": numWords(n)) + ".", q:"Escreve o número que ouves (em algarismos).", ans:[String(n)], x:`${n} = «${numWords(n)}»`, input:"num"};
  }
  if (k==="en.spell"){
    const site = L>=3 && Math.random()<.5;
    const w = site ? pick(EN_SITES) : pick(EN_SPELL);
    const letters = w.toUpperCase().split("").join(", ");
    const say = site ? `The website is www dot ${w} dot com. That's ${letters}.` : `My name is ${w}. That's ${letters}.`;
    return {id:"spell:"+w, k, say, q: site? "Escreve o nome do site (só a palavra do meio).":"Escreve a palavra soletrada.", ans:[w.toLowerCase()], x:`${w}: ${letters}. Cuidado com A/E/I, G/J e W (double-u), Y (wai).`, input:"text"};
  }
  if (k==="en.date"){
    const m = rnd(0,11), d = rnd(1,28);
    if (L>=2 && Math.random()<.4){
      const h = rnd(1,11), mins = pick([0,15,30,45]);
      const say = mins===0? `${numWords(h)} o'clock` : mins===15? `quarter past ${numWords(h)}` : mins===30? `half past ${numWords(h)}` : `quarter to ${numWords(h+1)}`;
      const hh = mins===45? h : h; const val = `${h}:${String(mins).padStart(2,"0")}`;
      return {id:"time:"+val, k, say:`Meet me at ${say}.`, q:"Escreve a hora (ex.: 6:45).", ans:[val], x:`«${say}» = ${val}. Quarter to = menos um quarto da hora seguinte.`, input:"text"};
    }
    const say = `The date is the ${ORDW(d)} of ${MONTHS[m]}.`;
    return {id:"date:"+d+"-"+m, k, say, q:"Escreve a data como dia/mês (ex.: 21/5).", ans:[`${d}/${m+1}`,`${d}/${String(m+1).padStart(2,"0")}`], x:`${ORD(d)} of ${MONTHS[m]} = ${d} de ${MESES[m]}.`, input:"text"};
  }
  return null;
}
function genMA(k){
  if (k==="ma.abs"){
    const a = rnd(-12,12)||-3, b = rnd(-12,12)||5;
    if (Math.random()<.5){
      return {id:`abs1:${a},${b}`, k, q:`Calcula a <b>soma dos valores absolutos</b> de ${a} e ${b}.`, ans:[String(Math.abs(a)+Math.abs(b))], x:`|${a}| + |${b}| = ${Math.abs(a)} + ${Math.abs(b)} = ${Math.abs(a)+Math.abs(b)}. Primeiro tira-se o sinal a cada um, depois soma-se.`, input:"num"};
    }
    return {id:`abs2:${a},${b}`, k, q:`Calcula o <b>valor absoluto da soma</b> de ${a} e ${b}.`, ans:[String(Math.abs(a+b))], x:`|${a} + (${b})| = |${a+b}| = ${Math.abs(a+b)}. Primeiro soma-se, só depois se tira o sinal.`, input:"num"};
  }
  if (k==="ma.set"){
    const a = rnd(-6,2), b = a + rnd(3,6);
    const lowInc = Math.random()<.5, upInc = Math.random()<.5;
    const lo = lowInc? a : a+1, hi = upInc? b : b-1;
    const set = []; for (let i=lo;i<=hi;i++) set.push(i);
    const txt = `os números inteiros ${lowInc? "maiores ou iguais a":"maiores do que"} ${a} e ${upInc? "menores ou iguais a":"menores do que"} ${b}`;
    const wrongs = [];
    const s2 = []; for (let i=a;i<=b;i++) s2.push(i);
    const s3 = []; for (let i=(lowInc?a+1:a);i<=(upInc?b-1:b);i++) s3.push(i);
    const s4 = []; for (let i=lo;i<=hi+1;i++) s4.push(i);
    const fmt = s => "{ "+s.join(", ")+" }";
    const opts = [...new Set([fmt(set),fmt(s2),fmt(s3),fmt(s4)])];
    while (opts.length<4){ const s5=[]; for (let i=lo-1;i<=hi;i++) s5.push(i); opts.push(fmt(s5)+" "); }
    const o = shuffle(opts.slice(0,4));
    return {id:`set:${a},${b},${lowInc},${upInc}`, k, q:`Qual é o conjunto de ${txt}?`, o, a:o.indexOf(fmt(set)), x:`Sublinha primeiro: «maior do que» NÃO inclui o número; «maior ou igual» inclui. Resposta: ${fmt(set)}.`, input:"mc"};
  }
  if (k==="ma.sum"){
    const n = rnd(5,7); const terms = []; for (let i=0;i<n;i++){ let v = rnd(1,25); terms.push(Math.random()<.5? -v : v); }
    let expr = String(terms[0]); terms.slice(1).forEach(t=> expr += (t<0? " − "+(-t) : " + "+t));
    const pos = terms.filter(t=>t>0).reduce((a,b)=>a+b,0), neg = terms.filter(t=>t<0).reduce((a,b)=>a+b,0);
    const r = pos+neg;
    return {id:`sum:${expr}`, k, q:`Calcula: <span class="mono">${expr.replace(/^-/,"−")}</span>`, ans:[String(r)], x:`Positivos: ${pos}. Negativos: ${neg}. Total: ${pos} + (${neg}) = <b>${r}</b>. Confirma sempre o sinal no fim.`, input:"num"};
  }
  if (k==="ma.cmp"){
    const kind = rnd(1,3);
    if (kind===1){ const a=rnd(2,15); const b=rnd(2,15); const left = a, right = Math.random()<.5? b : -b; const sign = left>right?">":left<right?"<":"=";
      const o = [">","<","="]; return {id:`cmp:-(-${a})?${right}`, k, q:`Completa com &gt;, &lt; ou =: <span class="mono">−(−${a}) ___ ${right}</span>`, o, a:o.indexOf(sign), x:`−(−${a}) = ${a}. Então ${a} ${sign} ${right}.`, input:"mc"}; }
    if (kind===2){ const a=rnd(1,20); const o=[">","<","="]; const right=rnd(1,20); const sign = a>right?">":a<right?"<":"=";
      return {id:`cmp:|-${a}|?${right}`, k, q:`Completa com &gt;, &lt; ou =: <span class="mono">|−${a}| ___ ${right}</span>`, o, a:o.indexOf(sign), x:`|−${a}| = ${a}. Então ${a} ${sign} ${right}.`, input:"mc"}; }
    const a=-rnd(2,30), b=-rnd(2,30); if (a===b) return genMA("ma.cmp"); const o=[">","<"]; const sign=a>b?">":"<";
    return {id:`cmp:${a}?${b}`, k, q:`Completa com &gt; ou &lt;: <span class="mono">${a} ___ ${b}</span>`, o, a:o.indexOf(sign), x:`Nos negativos, quanto mais perto do zero, maior: ${a} ${sign} ${b}.`, input:"mc"};
  }
}

/* ============================================================
   VOZ (Inglês): voz do Claude quando existe; senão a voz do iPad
   ============================================================ */
let TTS = null;
let rate = 0.85;
function enVoice(){ const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || []; return vs.find(v=>/en-GB/i.test(v.lang)) || vs.find(v=>/^en/i.test(v.lang)) || null; }
function speakLines(lines){ // lines: [[who,text],...]
  return new Promise(resolve=>{
    if (TTS){ TTS.speak(lines.map(([w,t])=>({text:t, voice: w==="B"?"airy":"buttery", language:"en", rate}))).then(resolve, ()=>fallback()); return; }
    fallback();
    function fallback(){
      if (!window.speechSynthesis){ resolve(); return; }
      speechSynthesis.cancel();
      const vs = speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));
      lines.forEach(([w,t],i)=>{ const u = new SpeechSynthesisUtterance(t); u.lang="en-GB"; u.rate=rate; const v = vs.length? vs[(w==="B"? 1:0) % vs.length] : null; if (v) u.voice=v; u.pitch = w==="B"? 1.15 : 0.95; if (i===lines.length-1) u.onend = resolve; speechSynthesis.speak(u); });
    }
  });
}

/* ============================================================
   SESSÕES (treino adaptativo e intercalado)
   ============================================================ */
let session = null;
function ptItems(skills, bank){ return (bank||PT).filter(q=>!skills || skills.includes(q.k)); }
function buildPT(n, skills, opts={}){
  const pool = ptItems(skills, opts.bank).filter(q=> opts.cards ? q.t==="card" : q.t!=="card");
  const t = today();
  const score = q => { const it = S.items[q.id]; const m = mastery(q.k); let s = 0;
    if (!it) s += 3;                       // nova
    else { if (it.due <= t) s += 5; if (it.b<=1) s += 4; s -= it.b; }
    if (m!==null) s += (1-m)*6;            // competência fraca puxa mais
    if (S.ref[q.k] && S.ref[q.k].open) s += 4; // tema em reforço volta mais vezes
    return s + Math.random()*2; };
  let chosen = pool.map(q=>[score(q),q]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1]);
  // intercalar: não deixar duas seguidas da mesma competência
  const out = []; const byK = {}; chosen.forEach(q=>(byK[q.k]=byK[q.k]||[]).push(q));
  let keys = Object.keys(byK); while (out.length<chosen.length){ keys = shuffle(keys); for (const k of keys){ if (byK[k].length) out.push(byK[k].shift()); } }
  return out.map(q=>Object.assign({}, q, q.t==="mc"? shuffleOpts(q):{}));
}
function shuffleOpts(q){ const idx = shuffle(q.o.map((_,i)=>i)); return {o: idx.map(i=>q.o[i]), a: idx.indexOf(q.a)}; }
function weakest(skills){ return skills.map(k=>[(mastery(k)??0.5)-((S.ref[k]&&S.ref[k].open)?.5:0),k]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]); }
function buildGen(subj, n, skills){
  const ks = skills || Object.keys(SKILLS).filter(k=>SKILLS[k].s===subj && k!=="en.trap");
  const w = weakest(ks); const out = [];
  for (let i=0;i<n;i++){ const k = (i%3===2)? pick(ks) : w[i % Math.min(2,w.length)]; out.push(subj==="en"? genEN(k) : genMA(k)); }
  return shuffle(out);
}
function buildTraps(n){
  const t = today();
  const sc = q => { const it = S.items["trap:"+q.id]; return (!it?3:0) + (it && it.due<=t?4:0) + (it? -it.b:0) + Math.random()*2; };
  return EN_TRAPS.map(q=>[sc(q),q]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(([_,q])=>({id:"trap:"+q.id,k:"en.trap",t:"trap",q:q.q,o:q.o,a:q.a,lines:q.lines,x:"A ratoeira: falaram de todas as opções. Ouve o que vem depois de «but», «sorry», «no», «actually», «in the end»."}));
}
function startSession(title, subj, list, mode){
  session = {title, subj, list, i:0, ok:0, mode: mode||"treino", start:Date.now(), answers:[]};
  renderSession();
}

/* ============================================================
   RENDER
   ============================================================ */
const $ = s => document.querySelector(s);
const view = $("#view");
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let tab = "hoje";
function setTab(t){ tab = t; session = null; SPK = null; EXV = false; if (S.exam && S.exam.phase==="review") S.exam = null; document.querySelectorAll(".tabs button").forEach(b=>b.setAttribute("aria-current", b.dataset.tab===t?"page":"false")); render(); window.scrollTo(0,0); }
document.querySelectorAll(".tabs button").forEach(b=>b.addEventListener("click",()=>setTab(b.dataset.tab)));
function renderSync(){ const el = document.getElementById("sync"); if (el) el.textContent = syncState==="nuvem" ? "Progresso guardado na conta" : "Progresso guardado só neste aparelho"; }

function meterRow(k){
  const m = mastery(k); const pct = m===null? null : Math.round(m*100);
  const col = "var(--"+SKILLS[k].s+")";
  return `<div class="meter"><span class="dot ${SKILLS[k].s}"></span><div><div class="small">${SKILLS[k].n}</div><div class="bar"><i style="width:${pct??0}%;background:${pct!==null&&pct>=95?"var(--ok)":col}"></i></div></div><span class="mono small">${pct===null?"—":pct+"%"}</span></div>`;
}
function dueCount(subj){ const t=today(); return Object.entries(S.items).filter(([id,it])=>it.due<=t && it.b>0 && (subj==="pt"? PT.some(q=>q.id===id) : subj==="fq"? FQ.some(q=>q.id===id) : subj==="fr"? (FR.some(q=>q.id===id) || id.startsWith("frl:")) : subj==="en"? id.startsWith("trap:") : false)).length; }

function render(){
  $("#streak").textContent = streak(); renderHud();
  const d = new Date(); $("#hoje-data").textContent = d.toLocaleDateString("pt-PT",{weekday:"long", day:"numeric", month:"long"});
  $("#app h1").textContent = ROLE==="pai" ? "Painel do pai" : "Missão 100%";
  if (session) return renderSession();
  if (EXV) return renderExam();
  if (tab.startsWith("x:")) return renderExtra(tab.slice(2));
  (VIEWS[tab]||VIEWS[ROLE==="pai"?"painel":"hoje"])();
}

function missionFor(day){
  const dT = dayDiff(day, TEST_PT), dF = dayDiff(day, TEST_FQ), dR = dayDiff(day, TEST_FR);
  const m = [];
  if (dF===0) return [{k:"fq-cards", t:"Dia do teste de Físico-Química: 10 minutos de cartões e confiança!", s:"fq"}];
  if (dR===0) return [{k:"fr-cards", t:"Dia do teste de Francês: 5 minutos de cartões e confiança!", s:"fr"}];
  if (dR===1) return [
    {k:"fr-sim", t:"Francês: SIMULADO, 50 min (meta 95%)", s:"fr"},
    {k:"fr-dif", t:"Francês: TESTE DIFÍCIL, 60 min (meta 85%)", s:"fr"},
    {k:"fr-weak", t:"Francês: os teus pontos fracos (12)", s:"fr"},
    {k:"fr-ouvir", t:"Francês: ouvir e escrever (8)", s:"fr"},
    {k:"fr-cards", t:"Francês: cartões para dizer em voz alta (6)", s:"fr"}];
  if (dR>=2){
    m.push({k:"fr-mix", t:"Francês: treino misturado (15)", s:"fr"});
    m.push({k:"fr-ouvir", t:"Francês: ouvir e escrever (8)", s:"fr"});
    m.push({k:"fr-cards", t:"Francês: cartões para dizer em voz alta (6)", s:"fr"});
  }
  if (dT>=2){
    m.push({k:"pt-mix", t:"Português: treino misturado (20 perguntas)", s:"pt"});
    m.push({k:"pt-cards", t:"Português: cartões para dizer em voz alta (8)", s:"pt"});
    if (dT===2) m.push({k:"pt-sim", t:"Português: SIMULADO (meta 95%)", s:"pt"});
    else m.push({k:"pt-weak", t:"Português: os teus pontos fracos (12)", s:"pt"});
  } else if (dT===1){
    m.push({k:"pt-teste", t:"Português: SIMULADOR do teste, como no dia (90 min)", s:"pt"});
    m.push({k:"pt-weak", t:"Português: só os erros que ainda falham (12)", s:"pt"});
    m.push({k:"pt-cards", t:"Português: cartões de revisão (8)", s:"pt"});
  } else if (dT===0){
    m.push({k:"pt-cards", t:"Dia do teste: 5 minutos de cartões e confiança!", s:"pt"});
  } else if (dR<0 || dR>3) {
    m.push({k:"pt-mix", t:"Português: revisão espaçada (10)", s:"pt"});
  }
  const rf = openRefs()[0];
  if (rf) m.unshift({k:"ref", t:"Reforço com o tutor: "+SKILLS[rf].n, s:SKILLS[rf].s});
  if (dF>=2){
    m.push({k:"fq-form", t:"Físico-Química: fórmulas e contas (10)", s:"fq"});
    m.push({k:"fq-cards", t:"Físico-Química: cartões para dizer em voz alta (8)", s:"fq"});
  } else if (dF===1){
    m.push({k:"fq-mix", t:"Físico-Química: treino misturado (20)", s:"fq"});
    m.push({k:"fq-sim", t:"Físico-Química: SIMULADO, 45 min (meta 95%)", s:"fq"});
    m.push({k:"fq-weak", t:"Físico-Química: os teus pontos fracos (12)", s:"fq"});
  } else if (dF<0 && dF>=-14 && (dR<0 || dR>3)){
    m.push({k:"fq-mix", t:"Físico-Química: revisão espaçada (10)", s:"fq"});
  }
  if ((dT<0 || dT>1) && (dF<0 || dF>1) && (dR<0 || dR>1)){ // na véspera e no dia de um teste, só essa disciplina
    m.push({k:"en-gen", t:"Inglês: números, letras e datas (10)", s:"en"});
    m.push({k:"en-trap", t:"Inglês: 3 diálogos com ratoeira", s:"en"});
    if (dR<0 || dR>3) m.push({k:"ma-gen", t:"Matemática: os erros do teste (8)", s:"ma"}); }
  return m;
}
function runMission(k){
  if (k==="pt-teste") return openExamIntro();
  if (k==="ref"){ const rf = openRefs()[0]; if (!rf) return;
    if (SAMPLE) return newChat("reforco", rf);
    const s = SKILLS[rf].s; startSession("Reforço: "+SKILLS[rf].n, s, s==="pt"? buildPT(8,[rf]) : s==="fq"? buildPT(8,[rf],{bank:FQ}) : s==="fr"? buildFR(8,[rf]) : rf==="en.trap"? buildTraps(3) : buildGen(s,8,[rf])); session.mission = k; return; }
  if (k==="pt-mix") startSession("Treino misturado","pt", buildPT(20));
  if (k==="pt-cards") startSession("Cartões","pt", buildPT(8,null,{cards:true}));
  if (k==="pt-weak"){ const w = weakest(Object.keys(SKILLS).filter(x=>SKILLS[x].s==="pt")).slice(0,3); startSession("Pontos fracos","pt", buildPT(12,w)); }
  if (k==="pt-sim") startSimulado();
  if (k==="en-gen") startSession("Ouvir e escrever","en", buildGen("en",10));
  if (k==="en-trap") startSession("Diálogos com ratoeira","en", buildTraps(3));
  if (k==="ma-gen") startSession("Erros do teste","ma", buildGen("ma",8));
  if (k==="fq-form") startSession("Fórmulas e contas","fq", buildPT(10,["fq.conc","fq.dens"],{bank:FQ}));
  if (k==="fq-cards") startSession("Cartões de FQ","fq", buildPT(8,null,{bank:FQ,cards:true}));
  if (k==="fq-mix") startSession("Treino misturado de FQ","fq", buildPT(dayDiff(today(),TEST_FQ)<0?10:20,null,{bank:FQ}));
  if (k==="fq-weak"){ const w = weakest(Object.keys(SKILLS).filter(x=>SKILLS[x].s==="fq")).slice(0,3); startSession("Pontos fracos de FQ","fq", buildPT(12,w,{bank:FQ})); }
  if (k==="fq-sim") startSimuladoFQ();
  if (k==="fr-dif") startDificilFR();
  if (k==="fr-mix") startSession("Treino misturado de Francês","fr", buildFR(15));
  if (k==="fr-ouvir") startSession("Ouvir e escrever (Francês)","fr", buildFR(8,["fr.ouvir"]));
  if (k==="fr-cards") startSession("Cartões de Francês","fr", buildFR(6,null,{cards:true}));
  if (k==="fr-weak"){ const w = weakest(Object.keys(SKILLS).filter(x=>SKILLS[x].s==="fr")).slice(0,3); startSession("Pontos fracos de Francês","fr", buildFR(12,w)); }
  if (k==="fr-sim") startSimuladoFR();
  session.mission = k;
}

function renderHoje(){
  const t = today(); const dT = dayDiff(t, TEST_PT);
  const done = S.mission[t] || {};
  const ms = missionFor(t);
  const nDone = ms.filter(m=>done[m.k]).length;
  const lastSim = S.sims.slice(-1)[0];
  const dF = dayDiff(t, TEST_FQ); const lastFq = (S.fqsims||[]).slice(-1)[0];
  const fqM = Object.keys(SKILLS).filter(k=>SKILLS[k].s==="fq").map(k=>mastery(k)).filter(x=>x!==null); const fqAvg = fqM.length? Math.round(100*fqM.reduce((a,b)=>a+b,0)/fqM.length) : null;
  const fqCard = dF<-3? "" : `
  <section class="card stack pop" style="border-color:var(--fq)">
    <div class="row" style="justify-content:space-between">
      <span class="tag fq"><span class="dot fq"></span>Teste de Físico-Química</span>
      <span class="small muted">quinta, 3 de dezembro</span>
    </div>
    <div class="row" style="align-items:flex-end;gap:16px">
      <span class="big">${dF>0? dF : dF===0? "Hoje":"✓"}</span>
      <span class="muted">${dF>1?"dias para o teste":dF===1?"dia: amanhã é o teste":dF===0?"é hoje. Tu sabes isto.":"teste feito"}</span>
    </div>
    <p class="small">Domínio: <b class="mono">${fqAvg===null?"ainda sem dados":fqAvg+"%"}</b> · Último simulado: <b class="mono">${lastFq? lastFq.score+"%":"por fazer"}</b> · Pronta com <b>95% ou mais</b>.</p>
    ${dF>=0? `<button class="subj-fq" data-gofq="1">Abrir Físico-Química</button>`:""}
  </section>`;
  const dR = dayDiff(t, TEST_FR); const lastFr = (S.frsims||[]).slice(-1)[0];
  const frM = Object.keys(SKILLS).filter(k=>SKILLS[k].s==="fr").map(k=>mastery(k)).filter(x=>x!==null); const frAvg = frM.length? Math.round(100*frM.reduce((a,b)=>a+b,0)/frM.length) : null;
  const frCard = dR<-3? "" : `
  <section class="card stack pop" style="border-color:var(--fr)">
    <div class="row" style="justify-content:space-between">
      <span class="tag fr"><span class="dot fr"></span>Teste de Francês</span>
      <span class="small muted">segunda, 7 de dezembro</span>
    </div>
    <div class="row" style="align-items:flex-end;gap:16px">
      <span class="big">${dR>0? dR : dR===0? "Hoje":"✓"}</span>
      <span class="muted">${dR>1?"dias para o teste":dR===1?"dia: amanhã é o teste":dR===0?"é hoje. Tu sabes isto.":"teste feito"}</span>
    </div>
    <p class="small">Unidades 0 e 1: apresentar-se, être/avoir, verbos -ER, negação, feminino, descrição, números, datas · Domínio: <b class="mono">${frAvg===null?"ainda sem dados":frAvg+"%"}</b> · Último simulado: <b class="mono">${lastFr? lastFr.score+"%":"por fazer"}</b></p>
    ${dR>=0? `<div class="row"><button class="subj-fr" data-gofr="1">Abrir Francês</button><button class="primary" data-frdif="1" style="background:var(--fr);border-color:var(--fr)">Simulador difícil (60 min)</button></div>`:""}
  </section>`;
  const ptSkills = Object.keys(SKILLS).filter(k=>SKILLS[k].s==="pt");
  const ptM = ptSkills.map(k=>mastery(k)).filter(x=>x!==null); const ptAvg = ptM.length? Math.round(100*ptM.reduce((a,b)=>a+b,0)/ptM.length) : null;
  view.innerHTML = gameCard() + frCard + `
  <section class="card stack pop" style="border-color:var(--pt)">
    <div class="row" style="justify-content:space-between">
      <span class="tag pt"><span class="dot pt"></span>Teste de Português</span>
      <span class="small muted">quarta, 2 de dezembro</span>
    </div>
    <div class="row" style="align-items:flex-end;gap:16px">
      <span class="big">${dT>0? dT : dT===0? "Hoje":"✓"}</span>
      <span class="muted">${dT>1?"dias para o teste":dT===1?"dia: amanhã é o teste":dT===0?"é hoje. Tu sabes isto.":"teste feito"}</span>
    </div>
    <p class="small">Domínio da matéria: <b class="mono">${ptAvg===null?"ainda sem dados":ptAvg+"%"}</b> · Último simulado: <b class="mono">${lastSim? lastSim.score+"%":"por fazer"}</b> · Pronta quando o simulado der <b>95% ou mais</b> sem ajuda.</p>
    ${dT>=0? `<button class="primary" id="go-exam" style="min-height:60px;font-size:1.05rem">${S.exam && S.exam.phase==="exam"? "Continuar o simulador (o tempo está a contar)" : S.exam && S.exam.phase==="corr"? "Ver a correção do simulador" : "Fazer o simulador do teste"}</button>`:""}
  </section>${fqCard}
  <section class="card stack mission">
    <div class="row" style="justify-content:space-between"><h2>Missão de hoje</h2><span class="mono small">${nDone}/${ms.length}</span></div>
    <div class="progress"><i style="width:${100*nDone/ms.length}%"></i></div>
    <ul>${ms.map(m=>`<li><span class="check ${done[m.k]?"on":""}">${done[m.k]?"✓":""}</span><div style="flex:1;min-width:0"><div>${m.t}</div></div><button class="subj-${m.s}" data-run="${m.k}">${done[m.k]?"Repetir":"Começar"}</button></li>`).join("")}</ul>
    <p class="small muted">A missão muda sozinha com o que acertas e falhas. O que falhas volta amanhã; o que acertas volta mais tarde.</p>
  </section>
  <section class="card stack">
    <h3>Como estudar para ter 100%</h3>
    <ul class="small" style="margin:0;padding-left:20px;display:grid;gap:6px">
      <li><b>Tenta lembrar antes de ver a resposta.</b> Puxar da memória fixa mais do que reler.</li>
      <li><b>Diz se tinhas a certeza.</b> Um erro com certeza é o mais perigoso: volta mais vezes.</li>
      <li><b>Quando erras, escolhe o tipo de erro</b> (conceito, atenção, leitura, vocabulário). Assim sabes o que treinar.</li>
      <li><b>Pouco e todos os dias</b> vale mais do que muito num dia só.</li>
    </ul>
  </section>`;
  view.querySelectorAll("[data-run]").forEach(b=>b.addEventListener("click",()=>runMission(b.dataset.run)));
  const ge = $("#go-exam"); if (ge) ge.onclick = openExamIntro;
  const gf = view.querySelector("[data-gofq]"); if (gf) gf.onclick = ()=>setTab("fq");
  const gr = view.querySelector("[data-gofr]"); if (gr) gr.onclick = ()=>setTab("fr");
  const gd = view.querySelector("[data-frdif]"); if (gd) gd.onclick = ()=>startDificilFR();
}

const PT_NOTES = `
<details open><summary>O essencial do Cavaleiro (5 minutos)</summary><div class="notes stack">
<p><b>Narrativa principal:</b> a viagem do Cavaleiro, que sai da Dinamarca em peregrinação à Terra Santa e promete voltar a casa na noite de Natal. <b>Narrador não participante</b> (conta de fora).</p>
<p><b>Narrativa de encaixe:</b> história contada <i>dentro</i> da principal por uma personagem (o <b>narrador</b> dela) a quem ouve (o <b>narratário</b>, quase sempre o Cavaleiro).</p>
<div class="callout small">É como o avô a contar uma história ao jantar: o jantar é a narrativa principal, a história do avô é a de encaixe, o avô é o narrador e quem está à mesa é o narratário.</div>
<div class="tbl"><table><tr><th>História</th><th>Cidade</th><th>Quem conta</th><th>Mensagem</th></tr>
<tr><td>Vanina e Guidobaldo</td><td>Veneza</td><td>mercador veneziano</td><td>o amor vence obstáculos (o tutor Jacopo Orso)</td></tr>
<tr><td>Giotto e Cimabue</td><td>Florença (casa do banqueiro Averardo)</td><td>Filippo, trovador</td><td>talento, dedicação e o papel do mestre</td></tr>
<tr><td>Dante e Beatriz</td><td>Florença</td><td>Filippo, trovador</td><td>inspiração artística; o sofrimento do exílio; a Divina Comédia</td></tr>
<tr><td>Pero Dias</td><td>Antuérpia (Flandres)</td><td>capitão de um navio do negociante flamengo</td><td>dificuldade de comunicação; o sangue tem a mesma cor: igualdade e fraternidade</td></tr></table></div>
<p class="small"><b>Truque:</b> V-F-F-A, «Vou Fazer Férias em Antuérpia».</p>
<p class="small"><b>Regresso:</b> Génova (os barcos já tinham partido) → Flandres → Antuérpia → Dinamarca, chega a 24 de dezembro.</p>
</div></details>
<details><summary>Funções sintáticas</summary><div class="notes stack"><div class="tbl"><table>
<tr><th>Função</th><th>Como a encontro</th><th>Exemplo</th></tr>
<tr><td>Sujeito</td><td>«quem é que…?»</td><td><u>O vento</u> parou.</td></tr>
<tr><td>Complemento direto</td><td>«o quê?» → o, a, os, as</td><td>derreteu <u>a neve</u> → derreteu-a</td></tr>
<tr><td>Complemento indireto</td><td>«a quem?» → lhe, lhes</td><td>acenou <u>à mãe</u> → acenou-lhe</td></tr>
<tr><td>Complemento oblíquo</td><td>o verbo exige; não dá o/a nem lhe</td><td>vivo <u>em Beja</u>; gosto <u>de música</u></td></tr>
<tr><td>Agente da passiva</td><td>só na passiva; por / pelo / pela</td><td>foi contada <u>pelo trovador</u></td></tr>
<tr><td>Predicativo do sujeito</td><td>depois de ser, estar, ficar, parecer…</td><td>A casa estava <u>iluminada</u>.</td></tr>
<tr><td>Modificador</td><td>posso tirar sem estragar a frase</td><td><u>Hoje</u>, ela leu.</td></tr>
<tr><td>Vocativo</td><td>a quem falo; sempre entre vírgulas</td><td><u>Ó avó</u>, anda cá!</td></tr></table></div>
<p class="small"><b>Sujeito:</b> simples · composto · subentendido (sei quem é: «[Eu] moro perto») · indeterminado (não se sabe: «Bateram à porta»).</p></div></details>
<details><summary>Frase ativa e passiva</summary><div class="notes stack"><p>O Ivo colheu uma maçã → Uma maçã <b>foi colhida</b> pelo Ivo.</p><ul class="small"><li>O complemento direto passa a sujeito.</li><li>O sujeito passa a complemento agente da passiva (pelo Ivo).</li><li>Verbo: <b>ser + particípio</b>, com o «ser» no mesmo tempo (colhe → é colhida; colheu → foi colhida; tinha colhido → tinha sido colhida; colherá → será colhida).</li><li>O particípio concorda: as maçãs foram colhid<b>as</b>.</li></ul></div></details>
<details><summary>Orações coordenadas</summary><div class="notes"><div class="tbl"><table><tr><th>Tipo</th><th>Ideia</th><th>Palavras</th></tr>
<tr><td>Copulativa</td><td>adição</td><td>e, nem, não só… mas também</td></tr><tr><td>Adversativa</td><td>oposição</td><td>mas, porém, contudo, todavia</td></tr>
<tr><td>Disjuntiva</td><td>escolha</td><td>ou… ou, ora… ora, quer… quer</td></tr><tr><td>Conclusiva</td><td>conclusão</td><td>logo, portanto, por isso</td></tr><tr><td>Explicativa</td><td>explicação</td><td>pois, porque</td></tr></table></div></div></details>
<details><summary>Formação de palavras</summary><div class="notes small stack"><p><b>Derivação:</b> prefixação (<b>des</b>fazer, <b>in</b>feliz) ou sufixação (cinz<b>ento</b>, fixa<b>mente</b>).</p><p><b>Composição:</b> palavra + palavra (mal + criado, conta-gotas) ou radicais (bio + logia, aero + porto).</p><p>Ratoeira: «mal» é palavra, por isso <i>malcriado</i> é composição.</p></div></details>
<details><summary>Pontuação: as regras da vírgula</summary><div class="notes small"><ul><li>Isola o vocativo: <i>Inês, anda cá.</i></li><li>Separa uma enumeração: <i>Veneza, Florença e Antuérpia</i> (antes do «e» final, não).</li><li>Separa o modificador no início: <i>No dia seguinte, partiu.</i></li><li>Vem antes de mas, porém, contudo, pois, logo.</li><li>Isola uma explicação a meio, com duas vírgulas: <i>O Cavaleiro, que era devoto, partiu.</i></li><li><b>Nunca</b> entre sujeito e verbo, nem entre verbo e complemento direto.</li><li>Diálogo: dois pontos, nova linha, travessão.</li></ul></div></details>`;

function renderPT(){
  const ks = Object.keys(SKILLS).filter(k=>SKILLS[k].s==="pt");
  const w = weakest(ks).slice(0,3);
  view.innerHTML = `
  <section class="stack"><span class="tag pt"><span class="dot pt"></span>Português · teste a 2/12</span><h2>O Cavaleiro da Dinamarca e gramática</h2></section>
  <section class="grid2">
    <button class="subj-pt" data-a="mix">Treino misturado <span class="small muted">(20)</span></button>
    <button class="subj-pt" data-a="weak">Pontos fracos <span class="small muted">(12)</span></button>
    <button class="subj-pt" data-a="cards">Cartões em voz alta <span class="small muted">(10)</span></button>
    <button class="subj-pt" data-a="sim">Simulado rápido <span class="small muted">(25)</span></button>
    <button class="primary" data-a="teste" style="grid-column:1/-1;min-height:60px">Simulador do teste (como no dia)</button>
    <button class="primary" data-a="frdif" style="grid-column:1/-1;min-height:60px;background:var(--fr);border-color:var(--fr)">Simulador do teste de Francês · difícil (60 min)</button>
  </section>
  <section class="card stack"><h3>Treinar só um tema</h3><div class="chips">${ks.map(k=>`<button data-k="${k}">${SKILLS[k].n}</button>`).join("")}</div></section>
  <section class="card stack"><h3>Escrita</h3><p class="small">Um texto no teste vale muitos pontos. Planeia em 3 minutos, escreve, e no fim confirma a lista.</p><button class="subj-pt" data-a="write">Treinar um texto</button></section>
  <section class="stack">${PT_NOTES}</section>
  <section class="card stack"><h3>Como estás</h3>${ks.map(meterRow).join("")}<p class="small muted">Os mais fracos agora: ${w.map(k=>SKILLS[k].n).join(", ")}.</p></section>`;
  view.querySelectorAll("[data-a]").forEach(b=>b.addEventListener("click",()=>{
    const a=b.dataset.a;
    if (a==="mix") startSession("Treino misturado","pt",buildPT(20));
    if (a==="weak") startSession("Pontos fracos","pt",buildPT(12,w));
    if (a==="cards") startSession("Cartões","pt",buildPT(10,null,{cards:true}));
    if (a==="sim") startSimulado();
    if (a==="teste") openExamIntro();
    if (a==="frdif") startDificilFR();
    if (a==="write") renderWrite();
  }));
  view.querySelectorAll("[data-k]").forEach(b=>b.addEventListener("click",()=>startSession(SKILLS[b.dataset.k].n,"pt",buildPT(10,[b.dataset.k]))));
}

const PROMPTS = [
 {t:"Narrativo", p:"Imagina que és o Cavaleiro e escreve, na 1.ª pessoa, o que sentiste ao ouvir a história de Pero Dias. (120 a 180 palavras)"},
 {t:"Narrativo", p:"Conta uma viagem em que algo não correu como planeado (como os barcos que já tinham partido em Génova). Inclui pelo menos uma fala com travessão. (120 a 180 palavras)"},
 {t:"Opinião", p:"«A amizade entre pessoas de culturas diferentes é possível mesmo sem falarem a mesma língua.» Concordas? Dá dois argumentos e um exemplo. (120 a 180 palavras)"},
 {t:"Opinião", p:"Qual das quatro narrativas de encaixe te parece mais importante para os dias de hoje? Justifica com dois argumentos. (120 a 180 palavras)"},
];
const WRITE_CHECK = ["Tem título (se o enunciado pedir) e respeita o tema","Introdução, desenvolvimento e conclusão (3 parágrafos ou mais)","Número de palavras dentro do pedido","Uso conectores: primeiro, além disso, no entanto, por isso, em conclusão","Vírgulas: nenhuma entre sujeito e verbo; vocativos e modificadores no início isolados","Falas com dois pontos, nova linha e travessão","Ortografia relida palavra a palavra (acentos, -am / -ão)","Não repito a mesma palavra (uso sinónimos)"];
function renderWrite(){
  const pr = pick(PROMPTS);
  view.innerHTML = `<section class="stack"><button class="ghost" id="back">← Voltar</button><span class="tag pt">Escrita · ${pr.t}</span><h2>${esc(pr.p)}</h2></section>
  <section class="card stack"><h3>1. Planear (3 minutos)</h3><p class="small">Escreve 3 linhas: o que vais dizer no início, no meio e no fim.</p><textarea id="plan" style="min-height:90px" placeholder="Início: …&#10;Meio: …&#10;Fim: …"></textarea></section>
  <section class="card stack"><h3>2. Escrever</h3><textarea id="txt" placeholder="Escreve aqui o teu texto…"></textarea><p class="small mono" id="wc">0 palavras</p></section>
  <section class="card stack"><h3>3. Rever com a lista</h3><div id="chk" class="stack small">${WRITE_CHECK.map((c,i)=>`<label class="row" style="gap:10px"><input type="checkbox" id="wchk${i}" style="width:22px;height:22px"> ${c}</label>`).join("")}</div>
  <button class="primary" id="wdone">Terminei</button><p class="small muted">Para teres correção a sério, copia o texto e cola-o numa conversa com o Claude: «Corrige o meu texto de Português».</p></section>`;
  $("#back").onclick = ()=>render();
  const ta = $("#txt"); ta.addEventListener("input",()=>{ $("#wc").textContent = (ta.value.trim().match(/\S+/g)||[]).length + " palavras"; });
  $("#wdone").onclick = ()=>{ const n = view.querySelectorAll("#chk input:checked").length; const words=(ta.value.trim().match(/\S+/g)||[]).length;
    gainXP(n>=7?40:20); award("write"); S.log.push({d:today(),t:Date.now(),id:"write",k:"pt.write",ok:n>=7,words,chk:n}); const dd=S.days[today()]||(S.days[today()]={n:0,c:0}); dd.n+=5; save();
    $("#wdone").textContent = `Guardado: ${words} palavras, ${n}/${WRITE_CHECK.length} da lista`; $("#wdone").disabled = true; };
}

function startSimulado(){
  const ks = Object.keys(SKILLS).filter(k=>SKILLS[k].s==="pt");
  const per = {"pt.cav":7,"pt.func":5,"pt.suj":2,"pt.pass":3,"pt.coord":3,"pt.form":2,"pt.pont":2,"pt.ort":1};
  let list = []; ks.forEach(k=>{ list = list.concat(shuffle(PT.filter(q=>q.k===k && q.t!=="card")).slice(0,per[k]||2)); });
  list = shuffle(list).map(q=>Object.assign({},q,q.t==="mc"?shuffleOpts(q):{}));
  startSession("Simulado de Português","pt",list,"sim");
  session.deadline = Date.now() + 45*60*1000;
}
function startSimuladoFQ(){
  const per = {"fq.mat":3,"fq.mist":2,"fq.lab":2,"fq.conc":4,"fq.transf":4,"fq.testes":2,"fq.estados":4,"fq.dens":4};
  let list = []; Object.keys(per).forEach(k=>{ list = list.concat(shuffle(FQ.filter(q=>q.k===k && q.t!=="card")).slice(0,per[k])); });
  list = shuffle(list).map(q=>Object.assign({},q,q.t==="mc"?shuffleOpts(q):{}));
  startSession("Simulado de Físico-Química","fq",list,"fqsim");
  session.deadline = Date.now() + 45*60*1000;
}

/* Teste difícil de Francês (6/12): só perguntas novas, quase tudo escrito */
const FRH_TXT = `<i>«Salut ! Je m'appelle Chloé Martin. J'ai treize ans et j'habite à Lyon, en France, mais ma mère est canadienne et mon père est portugais. J'ai les cheveux roux, longs et bouclés, et les yeux verts. Je ne suis pas très grande. Je suis bavarde et un peu impatiente, mais je suis gentille. Le mercredi, je vais à la piscine avec mon frère jumeau, Hugo. Lui, il n'aime pas nager : il préfère les jeux vidéo. Mon anniversaire, c'est le vingt et un juin. Et toi ?»</i><br>`;
const FRH = BANCO.FRH;
function startDificilFR(){
  const list = FRH.map(q=>Object.assign({},q,q.t==="mc"?shuffleOpts(q):{}));
  const head = list.filter(q=>q.k==="fr.lect"), rest = shuffle(list.filter(q=>q.k!=="fr.lect"));
  startSession("Teste difícil de Francês","fr",head.concat(rest, frListen(4)),"frsim");
  session.deadline = Date.now() + 60*60*1000;
}
function startSimuladoFR(){
  const per = {"fr.lect":3,"fr.artigos":3,"fr.saudar":2,"fr.apres":2,"fr.etre":3,"fr.er":3,"fr.neg":2,"fr.fem":3,"fr.descr":2,"fr.num":2,"fr.cores":1,"fr.dias":1,"fr.meses":1,"fr.data":1};
  let list = []; Object.keys(per).forEach(k=>{ list = list.concat(shuffle(FR.filter(q=>q.k===k && q.t!=="card")).slice(0,per[k])); });
  list = shuffle(list.map(q=>Object.assign({},q,q.t==="mc"?shuffleOpts(q):{})).concat(frListen(4)));
  startSession("Simulado de Francês","fr",list,"frsim");
  session.deadline = Date.now() + 50*60*1000;
}

function renderEN(){
  const ks = ["en.num","en.spell","en.date","en.trap"];
  view.innerHTML = `
  ${enBaseCard()}
  <section class="stack"><span class="tag en"><span class="dot en"></span>Inglês · teste a 11/12</span><h2>Treino de ouvido</h2>
  <p class="small muted">Escrever o que se ouve é o mais difícil: números, letras soletradas e datas. É isso que treinamos aqui, com auscultadores.</p></section>
  <section class="grid2">
    <button class="subj-en" data-a="mix">Ouvir e escrever <span class="small muted">(10)</span></button>
    <button class="subj-en" data-a="num">Só números</button>
    <button class="subj-en" data-a="spell">Só letras soletradas</button>
    <button class="subj-en" data-a="date">Só datas e horas</button>
    <button class="subj-en" data-a="trap">Diálogos com ratoeira <span class="small muted">(4)</span></button>
  </section>
  <section class="card stack"><h3>Velocidade da voz</h3><div class="chips" id="rates">${[[0.7,"Devagar"],[0.85,"Normal"],[1,"Teste"]].map(([r,l])=>`<button data-r="${r}" aria-pressed="${rate===r}">${l}</button>`).join("")}</div>
  <p class="small muted">Começa devagar. Quando acertares 9 em 10, o nível sobe sozinho.</p></section>
  <section class="card stack"><h3>Alfabeto que engana</h3><div class="tbl notes"><table><tr><th>Letra</th><th>Soa como</th><th>Letra</th><th>Soa como</th></tr>
  <tr><td class="mono" style="white-space:nowrap">A</td><td>«ei»</td><td class="mono" style="white-space:nowrap">E</td><td>«i»</td></tr><tr><td class="mono" style="white-space:nowrap">I</td><td>«ai»</td><td class="mono" style="white-space:nowrap">Y</td><td>«uai»</td></tr>
  <tr><td class="mono" style="white-space:nowrap">G</td><td>«dji»</td><td class="mono" style="white-space:nowrap">J</td><td>«djei»</td></tr><tr><td class="mono" style="white-space:nowrap">W</td><td>«dâbel iu»</td><td class="mono" style="white-space:nowrap">R</td><td>«ar»</td></tr>
  <tr><td class="mono" style="white-space:nowrap">H</td><td>«eitch»</td><td class="mono" style="white-space:nowrap">Q</td><td>«kiu»</td></tr></table></div>
  <p class="small"><b>Números:</b> thir<b>teen</b> (13) tem força no fim; <b>thir</b>ty (30) no início. «One hundred <b>and</b> fifteen» = 115.<br><b>Datas:</b> «the twenty-first of May» = 21/5.</p></section>
  <section class="card stack"><h3>Como estás</h3>${ks.map(meterRow).join("")}<p class="small muted">Níveis: números ${enLevel("en.num")}, letras ${enLevel("en.spell")}, datas ${enLevel("en.date")} (de 1 a 4).</p></section>`;
  view.querySelectorAll("[data-a]").forEach(b=>b.addEventListener("click",()=>{ const a=b.dataset.a;
    if (a==="mix") startSession("Ouvir e escrever","en",buildGen("en",10));
    if (a==="trap") startSession("Diálogos com ratoeira","en",buildTraps(4));
    if (["num","spell","date"].includes(a)) startSession("Treino","en",buildGen("en",10,["en."+a])); }));
  view.querySelectorAll("[data-r]").forEach(b=>b.addEventListener("click",()=>{ rate=+b.dataset.r; renderEN(); }));
  bindEnBase();
}

function renderMA(){
  const ks = ["ma.abs","ma.set","ma.sum","ma.cmp"];
  view.innerHTML = `
  <section class="stack"><span class="tag ma"><span class="dot ma"></span>Matemática · números inteiros</span><h2>Os 3 erros mais comuns</h2>
  <p class="small muted">Os pontos perdem-se na leitura e no sinal, não na matéria. Treinamos exatamente isso, com contas sempre novas.</p></section>
  <section class="grid2">
    <button class="subj-ma" data-a="mix">Treino misturado <span class="small muted">(12)</span></button>
    <button class="subj-ma" data-a="ma.abs">Valor absoluto</button>
    <button class="subj-ma" data-a="ma.set">«Maior do que»</button>
    <button class="subj-ma" data-a="ma.sum">Contas compridas</button>
  </section>
  <section class="card stack notes"><h3>As 3 regras</h3>
  <p><b>1.</b> <span class="mono">|−1| + |3| = 1 + 3 = 4</span>, mas <span class="mono">|−1 + 3| = |2| = 2</span>. Lê com calma: «soma dos valores absolutos» ou «valor absoluto da soma»?</p>
  <p><b>2.</b> «maior do que −3» <b>não</b> inclui o −3. «maior ou igual a −3» inclui. Sublinha estas palavras no enunciado.</p>
  <p><b>3.</b> Numa conta comprida, junta os positivos, junta os negativos, e só no fim subtrai. <span class="mono">5 − 8 + 12 − 20 − 3 − 7 + 4</span>: positivos 21, negativos −38, total <b>−17</b>.</p></section>
  <section class="card stack"><h3>Como estás</h3>${ks.map(meterRow).join("")}</section>`;
  view.querySelectorAll("[data-a]").forEach(b=>b.addEventListener("click",()=>{ const a=b.dataset.a;
    if (a==="mix") startSession("Treino misturado","ma",buildGen("ma",12));
    else startSession(SKILLS[a].n,"ma",buildGen("ma",10,[a])); }));
}

function renderFQ(){
  const ks = Object.keys(SKILLS).filter(k=>SKILLS[k].s==="fq");
  const w = weakest(ks).slice(0,3); const dF = dayDiff(today(), TEST_FQ);
  const sims = (S.fqsims||[]).slice(-3);
  view.innerHTML = `
  <section class="stack"><span class="tag fq"><span class="dot fq"></span>Físico-Química · teste a 3/12</span><h2>Materiais (lições 14 a 23)</h2>
  <p class="small muted">${dF>0? `Faltam ${dF} ${dF===1?"dia":"dias"}.` : dF===0? "É hoje!" : "Teste feito."} Pronta quando o simulado der 95% ou mais sem ajuda.${sims.length? " Simulados: "+sims.map(s=>s.score+"%").join(", ")+"." : ""}</p></section>
  <section class="grid2">
    <button class="subj-fq" data-a="mix">Treino misturado <span class="small muted">(20)</span></button>
    <button class="subj-fq" data-a="form">Fórmulas e contas <span class="small muted">(10)</span></button>
    <button class="subj-fq" data-a="cards">Cartões em voz alta <span class="small muted">(10)</span></button>
    <button class="subj-fq" data-a="weak">Pontos fracos <span class="small muted">(12)</span></button>
    <button class="primary" data-a="sim" style="grid-column:1/-1;min-height:60px">Simulado de 45 minutos (25 perguntas)</button>
  </section>
  <section class="card stack"><h3>Treinar só um tema</h3><div class="chips">${ks.map(k=>`<button data-k="${k}">${SKILLS[k].n}</button>`).join("")}</div></section>
  <section class="stack">${FQ_NOTES}</section>
  <section class="card stack"><h3>Como estás</h3>${ks.map(meterRow).join("")}<p class="small muted">Os mais fracos agora: ${w.map(k=>SKILLS[k].n).join(", ")}.</p></section>`;
  view.querySelectorAll("[data-a]").forEach(b=>b.addEventListener("click",()=>{ const a=b.dataset.a;
    if (a==="mix") startSession("Treino misturado de FQ","fq",buildPT(20,null,{bank:FQ}));
    if (a==="form") startSession("Fórmulas e contas","fq",buildPT(10,["fq.conc","fq.dens"],{bank:FQ}));
    if (a==="cards") startSession("Cartões de FQ","fq",buildPT(10,null,{bank:FQ,cards:true}));
    if (a==="weak") startSession("Pontos fracos de FQ","fq",buildPT(12,w,{bank:FQ}));
    if (a==="sim") startSimuladoFQ(); }));
  view.querySelectorAll("[data-k]").forEach(b=>b.addEventListener("click",()=>startSession(SKILLS[b.dataset.k].n,"fq",buildPT(10,[b.dataset.k],{bank:FQ}))));
}

function renderFR(){
  const ks = Object.keys(SKILLS).filter(k=>SKILLS[k].s==="fr");
  const w = weakest(ks).slice(0,3); const dR = dayDiff(today(), TEST_FR);
  const sims = (S.frsims||[]).slice(-3);
  view.innerHTML = `
  <section class="stack"><span class="tag fr"><span class="dot fr"></span>Francês · teste a 7/12</span><h2>Unidades 0 e 1: apresentar-se, descrever, verbos e mais</h2>
  <p class="small muted">${dR>0? `Faltam ${dR} ${dR===1?"dia":"dias"}.` : dR===0? "É hoje!" : "Teste feito."} Toca numa palavra para a ouvir. Pronta quando o simulado der 95% ou mais sem ajuda.${sims.length? " Simulados: "+sims.map(s=>s.score+"%").join(", ")+"." : ""}</p></section>
  <section class="grid2">
    <button class="subj-fr" data-a="mix">Treino misturado <span class="small muted">(20)</span></button>
    <button class="subj-fr" data-a="ouvir">Ouvir e escrever <span class="small muted">(10)</span></button>
    <button class="subj-fr" data-a="verbos">être, avoir e -ER <span class="small muted">(12)</span></button>
    <button class="subj-fr" data-a="cores">Preto, cinzento, castanho… <span class="small muted">(10)</span></button>
    <button class="subj-fr" data-a="cards">Cartões em voz alta <span class="small muted">(8)</span></button>
    <button class="subj-fr" data-a="weak">Pontos fracos <span class="small muted">(12)</span></button>
    <button class="primary" data-a="sim" style="grid-column:1/-1;min-height:60px">Simulado de 50 minutos (33 perguntas, como o teste)</button>
    <button class="primary" data-a="dif" style="grid-column:1/-1;min-height:60px;background:var(--fr);border-color:var(--fr)">Simulador do teste · difícil: 60 minutos, 46 perguntas quase todas escritas</button>
  </section>
  <section class="card stack"><h3>Treinar só um tema</h3><div class="chips">${ks.map(k=>`<button data-k="${k}">${SKILLS[k].n}</button>`).join("")}</div></section>
  <section class="stack">${FR_NOTES}</section>
  <section class="card stack"><h3>Como estás</h3>${ks.map(meterRow).join("")}<p class="small muted">Os mais fracos agora: ${w.map(k=>SKILLS[k].n).join(", ")}.</p></section>`;
  view.querySelectorAll("[data-a]").forEach(b=>b.addEventListener("click",()=>{ const a=b.dataset.a;
    if (a==="mix") startSession("Treino misturado de Francês","fr",buildFR(20));
    if (a==="ouvir") startSession("Ouvir e escrever (Francês)","fr",buildFR(10,["fr.ouvir"]));
    if (a==="verbos") startSession("être, avoir e -ER","fr",buildFR(12,["fr.etre","fr.er","fr.neg"]));
    if (a==="cores") startSession("Cores que escapam","fr",shuffle(FR.filter(q=>["fr05","fr07","fr09","fr01","fr04","fr13","fr14","fr15","fr16","fr12","fr19"].includes(q.id))).slice(0,10).map(q=>Object.assign({},q,q.t==="mc"?shuffleOpts(q):{})));
    if (a==="cards") startSession("Cartões de Francês","fr",buildFR(8,null,{cards:true}));
    if (a==="weak") startSession("Pontos fracos de Francês","fr",buildFR(12,w));
    if (a==="sim") startSimuladoFR();
    if (a==="dif") startDificilFR(); }));
  view.querySelectorAll("[data-k]").forEach(b=>b.addEventListener("click",()=>startSession(SKILLS[b.dataset.k].n,"fr",buildFR(10,[b.dataset.k]))));
  view.querySelectorAll("[data-fr]").forEach(b=>b.addEventListener("click",()=>speakFR(b.dataset.fr)));
}

function resumoText(){
  const lines = ["Resumo da app «Missão 100%» — "+new Date().toLocaleString("pt-PT")];
  Object.keys(SKILLS).forEach(k=>{ const m=mastery(k); if (m!==null) lines.push(`${SKILLS[k].n}: ${Math.round(m*100)}% (últimas ${Math.min(20,(S.skills[k]||{h:[]}).h.length)})`); });
  if (S.sims.length) lines.push("Simulados: "+S.sims.map(s=>`${s.d} ${s.score}%`).join("; "));
  if ((S.fqsims||[]).length) lines.push("Simulados de Físico-Química: "+S.fqsims.map(s=>`${s.d} ${s.score}%`).join("; "));
  if ((S.frsims||[]).length) lines.push("Simulados de Francês: "+S.frsims.map(s=>`${s.d} ${s.score}%${s.tipo?" ("+s.tipo+")":""}`).join("; "));
  const errs = S.errors.slice(-15).map(e=>`- [${e.type||"?"}] ${e.k}: ${e.q}${e.conf==="certa"?" (tinha a certeza!)":""}`);
  if (errs.length) lines.push("Últimos erros:", ...errs);
  const days = Object.entries(S.days).slice(-7).map(([d,v])=>`${d}: ${v.c}/${v.n}`); if (days.length) lines.push("Dias: "+days.join(" · "));
  return lines.join("\n");
}
function renderEU(){
  const days = Object.entries(S.days).sort().slice(-14);
  const typeCount = {C:0,A:0,L:0,V:0}; S.errors.forEach(e=>{ if (typeCount[e.type]!==undefined) typeCount[e.type]++; });
  const danger = S.errors.filter(e=>e.conf==="certa").slice(-6);
  view.innerHTML = `
  <section class="stack"><h2>O teu progresso</h2><p class="small muted" id="sync"></p></section>
  ${gameCard()}
  ${skinCard()}
  ${badgesSection()}
  <section class="card stack"><h3>Últimos 14 dias</h3>
  ${days.length? `<div style="display:flex;gap:6px;align-items:flex-end;height:110px">${days.map(([d,v])=>`<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0"><div title="${v.c}/${v.n}" style="width:100%;max-width:26px;height:${Math.max(6,Math.min(90,v.n*1.5))}px;border-radius:6px;background:${v.n&&v.c/v.n>=.9?"var(--ok)":"var(--accent)"}"></div><span class="mono" style="font-size:.68rem">${d.slice(8)}</span></div>`).join("")}</div><p class="small muted">Altura = perguntas feitas. Verde = 90% ou mais certas.</p>` : `<p class="small muted">Ainda não há dias registados. Faz a missão de hoje e aparece aqui.</p>`}
  </section>
  <section class="card stack"><h3>Que tipo de erros dás</h3>
  <div class="grid2">${[["C","Conceito","não sabia a matéria"],["A","Atenção","sabia, mas enganei-me"],["L","Leitura","li mal a pergunta"],["V","Vocabulário","faltou a palavra certa"]].map(([k,n,d])=>`<div><div class="big" style="font-size:1.8rem">${typeCount[k]}</div><div><b>${n}</b> <span class="small muted">${d}</span></div></div>`).join("")}</div></section>
  ${danger.length? `<section class="card stack" style="border-color:var(--bad)"><h3>Erros com certeza (os mais perigosos)</h3><ul class="small" style="margin:0;padding-left:20px">${danger.map(e=>`<li>${esc(e.q.replace(/<[^>]+>/g,""))}</li>`).join("")}</ul></section>`:""}
  <section class="card stack"><h3>Por disciplina</h3>${Object.keys(SKILLS).map(meterRow).join("")}</section>
  <section class="card stack"><h3>Mandar ao Claude</h3><p class="small">Copia o resumo e cola-o numa conversa com o Claude. Ele ajusta o plano e as perguntas.</p><button class="primary" id="copy">Copiar resumo</button><textarea id="resumo" readonly style="min-height:120px;font-size:.8rem" class="mono"></textarea></section>
  <section class="card stack"><h3>Porque é que a app funciona assim</h3><ul class="small" style="margin:0;padding-left:20px;display:grid;gap:6px">
  <li><b>Puxar da memória</b> fixa mais do que reler (Roediger & Karpicke, 2006).</li>
  <li><b>Repetição espaçada:</b> o que acertas volta daqui a 1, 2, 4, 7 e 14 dias (Cepeda et al., 2006).</li>
  <li><b>Misturar temas</b> ensina a escolher a regra certa, como no teste (Rohrer & Taylor, 2007).</li>
  <li><b>Correção imediata</b> e a explicação logo a seguir (Hattie & Timperley, 2007).</li>
  <li><b>Dizer se tinhas a certeza</b> mostra os erros perigosos (metacognição; Dunlosky et al., 2013).</li></ul></section>`;
  renderSync();
  $("#resumo").value = resumoText();
  view.insertAdjacentHTML("beforeend", cloudCard() + backupCard()); bindBackup(); bindSkin(); bindCloud();
  $("#copy").onclick = async ()=>{ try { await navigator.clipboard.writeText($("#resumo").value); $("#copy").textContent="Copiado"; } catch(e){ $("#resumo").select(); $("#copy").textContent="Seleciona e copia"; } };
}

/* ============================================================
   MOTIVAÇÃO: XP, níveis, conquistas, escudo da sequência, meta diária
   Premeia esforço e domínio, não só acertar: errar e corrigir também dá XP
   (mentalidade de crescimento; autonomia e competência, Ryan & Deci 2000).
   ============================================================ */
const LEVELS = ["Aprendiz","Curiosa","Exploradora","Viajante","Navegadora","Escudeira","Cavaleira","Sábia","Mestre","Lenda"];
const lvlNeed = n => 60*n*(n+1);          // XP total para chegar ao nível n+1 (n = 1..)
function levelOf(xp){ let n=1; while (n<LEVELS.length && xp>=lvlNeed(n)) n++; const lo = n>1? lvlNeed(n-1) : 0, hi = n<LEVELS.length? lvlNeed(n) : lo; return {n, name:LEVELS[n-1], lo, hi, pct: hi>lo? Math.round(100*(xp-lo)/(hi-lo)) : 100}; }
const DAILY_GOAL = 20;
const BADGES = [
  {id:"m1",  i:"🚀", n:"Primeira missão",     d:"Acabaste a primeira parte de uma missão."},
  {id:"mall",i:"🏁", n:"Missão completa",      d:"Fizeste a missão do dia toda."},
  {id:"s3",  i:"🔥", n:"3 dias seguidos",      d:"Estudaste 3 dias seguidos."},
  {id:"s7",  i:"⚡", n:"Semana de ferro",      d:"7 dias seguidos. Ganhaste um escudo."},
  {id:"q100",i:"💯", n:"100 respostas",        d:"Respondeste a 100 perguntas."},
  {id:"q500",i:"🏔️", n:"500 respostas",        d:"Respondeste a 500 perguntas."},
  {id:"fix", i:"🔧", n:"Erro corrigido",       d:"Acertaste uma pergunta que tinhas errado antes."},
  {id:"fix10",i:"🛠️",n:"Mecânica de erros",   d:"Corrigiste 10 erros antigos."},
  {id:"sim95",i:"🏆",n:"Simulado de ouro",     d:"Tiveste 95% ou mais num simulado."},
  {id:"tema",i:"🗝️", n:"Tema conquistado",     d:"Um tema em que estavas insegura ficou seguro."},
  {id:"tut", i:"💬", n:"Conversa a sério",     d:"Respondeste 5 vezes ao tutor numa conversa."},
  {id:"eng", i:"🇬🇧", n:"Let's talk",           d:"Fizeste uma conversa em inglês com o tutor."},
  {id:"cav", i:"🛡️", n:"Cavaleira da Dinamarca",d:"95% ou mais em «O Cavaleiro da Dinamarca»."},
  {id:"but", i:"🕵️", n:"Detetive do «but»",    d:"90% ou mais nos diálogos com ratoeira."},
  {id:"write",i:"✍️",n:"Escritora",            d:"Fizeste uma redação com a checklist."},
  {id:"goal",i:"🎯", n:"Meta do dia",          d:`Respondeste a ${DAILY_GOAL} perguntas num dia.`},
];
function G(){ return S.game || (S.game = {xp:0, badges:{}, shields:0, shieldUsed:[], fixed:0, xpDay:{}}); }
let toastQ = [], toastOn = false;
function toast(html, big){
  toastQ.push({html, big}); if (toastOn) return;
  const run = ()=>{ const t = toastQ.shift(); if (!t){ toastOn=false; return; } toastOn = true;
    const el = document.createElement("div"); el.className = "toast"+(t.big?" hi":""); el.setAttribute("role","status"); el.innerHTML = t.html; document.body.appendChild(el);
    setTimeout(()=>{ el.classList.add("out"); setTimeout(()=>{ el.remove(); run(); }, 300); }, t.big? 2600 : 1300); };
  run();
}
function gainXP(n, quiet){
  if (!n) return; const g = G(); const before = levelOf(g.xp).n;
  if (quiet && (g.xpDay[today()]||0) >= XP_CAP) return;
  g.xp += n; g.xpDay[today()] = (g.xpDay[today()]||0) + n;
  if (session) session.xp = (session.xp||0) + n;
  const after = levelOf(g.xp);
  if (after.n > before) toast(`<b>Subiste de nível!</b><br>Nível ${after.n}: ${esc(after.name)}`, true);
  else if (!quiet) toast(`+${n} XP`);
  renderHud();
}
function award(id){
  const g = G(); if (g.badges[id]) return; const b = BADGES.find(x=>x.id===id); if (!b) return;
  g.badges[id] = today(); gainXP(25, true);
  toast(`<span style="font-size:1.6rem">${b.i}</span><br><b>Conquista: ${esc(b.n)}</b><br><span class="small">${esc(b.d)} +25 XP</span>`, true);
}
function checkBadges(){
  const g = G(); const total = S.log.filter(x=>x.id!=="write").length;
  if (total>=100) award("q100"); if (total>=500) award("q500");
  const st = streak(); if (st>=3) award("s3");
  if (st>=7 && !g.badges.s7){ award("s7"); g.shields = Math.min(2,(g.shields||0)+1); }
  const td = S.days[today()]; if (td && td.n>=DAILY_GOAL) award("goal");
  const cav = mastery("pt.cav"); if (cav!==null && cav>=.95 && (S.skills["pt.cav"].h.length>=10)) award("cav");
  const tr = mastery("en.trap"); if (tr!==null && tr>=.9 && (S.skills["en.trap"].h.length>=6)) award("but");
}
/* escudo: se ontem falhou e há escudo, o escudo cobre o dia e a sequência não se perde */
function useShieldIfNeeded(){
  const g = G(); const y = addDays(today(),-1);
  if (ferEstudou(y) || ferLivre(y) || (S.days[y]||{n:0}).n>=10 || g.shieldUsed.includes(y) || !(g.shields>0)) return;
  const y2 = addDays(today(),-2);
  if (ferEstudou(y2) || (S.days[y2]||{n:0}).n>=10 || g.shieldUsed.includes(y2)){ g.shields--; g.shieldUsed.push(y); save(); setTimeout(()=>toast("🛡️ <b>Escudo usado</b><br>Ontem não estudaste, mas a sequência continua.", true), 800); }
}
function renderHud(){
  const el = document.getElementById("hud"); if (!el) return; const L = levelOf(G().xp);
  el.innerHTML = `<span class="lv">${L.n}</span><span class="small"><b>${esc(L.name)}</b><span class="xpbar"><i style="width:${L.pct}%"></i></span></span>`;
  el.title = `${G().xp} XP · faltam ${Math.max(0,L.hi-G().xp)} XP para o nível seguinte`;
}
function gameCard(){
  const g = G(); const L = levelOf(g.xp); const td = (S.days[today()]||{n:0}).n; const goalPct = Math.min(100, Math.round(100*td/DAILY_GOAL));
  const nb = Object.keys(g.badges).length; const st = streak();
  const R = 30, C = 2*Math.PI*R;
  return `<section class="card game">
    <div class="ring" aria-label="Meta do dia: ${td} de ${DAILY_GOAL} perguntas"><svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="${R}" fill="none" stroke="var(--line)" stroke-width="8"/><circle cx="36" cy="36" r="${R}" fill="none" stroke="${goalPct>=100?"var(--ok)":"var(--accent)"}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-goalPct/100)}" transform="rotate(-90 36 36)"/></svg><span class="mono"><span><b>${Math.min(td,DAILY_GOAL)}</b>/${DAILY_GOAL}</span></span></div>
    <div class="stack" style="gap:6px;flex:1;min-width:0">
      <div class="row" style="justify-content:space-between"><b>Nível ${L.n} · ${esc(L.name)}</b><span class="mono small">${g.xp} XP</span></div>
      <div class="progress"><i style="width:${L.pct}%"></i></div>
      <p class="small muted">${L.n<LEVELS.length? `Faltam <b>${L.hi-g.xp} XP</b> para ${esc(LEVELS[L.n])}.` : "Nível máximo!"} 🔥 ${st} ${st===1?"dia":"dias"} · 🛡️ ${g.shields||0} · 🏅 ${nb}/${BADGES.length}</p>
    </div></section>`;
}
function badgesSection(){
  const g = G();
  return `<section class="card stack"><h3>Conquistas <span class="mono small muted">${Object.keys(g.badges).length}/${BADGES.length}</span></h3>
  <div class="badges">${BADGES.map(b=>`<div class="badge ${g.badges[b.id]?"on":""}" title="${esc(b.d)}"><span class="bi">${g.badges[b.id]? b.i : "🔒"}</span><b class="small">${esc(b.n)}</b><span class="small muted">${esc(b.d)}</span></div>`).join("")}</div>
  <p class="small muted">XP: certa com certeza 10 · certa com dúvida 6 · a adivinhar 3 · errada 2 (errar também conta, desde que tentes) · erro antigo corrigido +8 · parte da missão 20 · missão completa 50 · resposta ao tutor 3 · tema conquistado 80. Cada 7 dias seguidos dão um escudo que salva a sequência se falhares um dia.</p></section>`;
}

/* ============================================================
   REFORÇO: quando ela está insegura num tema, o tema volta de outras formas
   ============================================================ */
const FORMAS = [
  ["explicar","explicação diferente, com outras palavras"],
  ["exemplo","exemplo do dia a dia (escola, amigas, família)"],
  ["ensinar","ela explica por palavras dela, como se ensinasse uma amiga"],
  ["truque","truque, mnemónica ou esquema para lembrar"],
  ["aplicar","perguntas rápidas de aplicação, uma de cada vez"]];
const FORMA_N = Object.fromEntries(FORMAS);
function refOf(k){ return S.ref[k] || (S.ref[k] = {open:false, sinais:0, since:null, why:[], formas:[], certos:0, dias:[], vezes:0}); }
function refMark(k, why, strong){
  if (!SKILLS[k]) return; const r = refOf(k);
  r.sinais = (r.sinais||0) + (strong?2:1); r.certos = 0; r.dias = [];
  r.why.push({d:today(), w:why}); if (r.why.length>12) r.why.shift();
  if (!r.open && r.sinais>=2){ r.open = true; r.since = today(); r.formas = []; r.reaberto = (r.reaberto||0) + (r.closed?1:0); delete r.closed; }
}
function refGood(k){
  const r = S.ref[k]; if (!r) return;
  if (!r.open){ r.sinais = Math.max(0,(r.sinais||0)-1); return; }
  r.certos++; if (!r.dias.includes(today())) r.dias.push(today());
  // só fecha com provas em dias diferentes e de mais do que uma forma
  if (r.certos>=4 && r.dias.length>=2 && r.formas.length>=2){ r.open=false; r.closed=today(); r.sinais=0; gainXP(80, true); award("tema"); toast("🗝️ <b>"+esc(SKILLS[k].n)+"</b><br>já está seguro!", true); }
}
function refUseForma(k, f){ const r = refOf(k); if (f && FORMA_N[f] && !r.formas.includes(f)) r.formas.push(f); r.vezes=(r.vezes||0)+1; }
function nextForma(k){ const r = refOf(k); return (FORMAS.find(f=>!r.formas.includes(f[0])) || FORMAS[(r.vezes||0)%FORMAS.length])[0]; }
function openRefs(st){ st=st||S; return Object.entries(st.ref||{}).filter(([k,r])=>r.open && SKILLS[k]).sort((a,b)=>(mastery(a[0],st)??.5)-(mastery(b[0],st)??.5)).map(([k])=>k); }

/* ============================================================
   TUTOR CONVERSACIONAL (pergunta ao Claude dentro da app)
   ============================================================ */
let SAMPLE = null, DICT = null, TUT = {chat:null, busy:false, ctl:null, err:null, listening:false, partial:""};
(async()=>{ try{ if (window.claude && window.claude.use){
  const [s,d] = await Promise.all([window.claude.use("sample"), window.claude.use("dictation")]);
  SAMPLE = s; DICT = d;
  if (DICT){ DICT.onPartial(({text})=>{ TUT.partial = text; const el=$("#tut-in"); if (el) el.placeholder = text || "Fala…"; });
    DICT.onFinal(({text})=>{ const el=$("#tut-in"); if (el){ el.value += text; el.placeholder="Escreve ou fala…"; } });
    DICT.onState(({state})=>{ TUT.listening = state!=="idle"; const b=$("#tut-mic"); if (b){ b.textContent = TUT.listening? "Parar" : "Falar"; b.setAttribute("aria-pressed", TUT.listening?"true":"false"); } }); }
  if (tab==="tutor" && !session) render();
}}catch(e){} })();

const txt = h => h.replace(/<\/(td|th)>/g," | ").replace(/<(br|\/tr|\/p|\/li|\/div|\/summary)[^>]*>/g,"\n").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\n\s*\n+/g,"\n").trim();
const EN_NOTES = ``;
const MA_NOTES = ``;
function factsFor(k){
  if (!k || !["pt","fq","fr"].includes(SKILLS[k].s)) return "";
  return ({pt:PT, fq:FQ, fr:FR})[SKILLS[k].s].filter(q=>q.k===k).slice(0,14).map(q=>"- "+txt(q.q)+" → "+txt(q.t==="mc"? q.o[q.a] : q.ans? q.ans[0] : Array.isArray(q.a)? q.a[0] : String(q.a||""))+(q.x? " ("+txt(q.x)+")":"")).join("\n");
}
function tutorRules(chat){
  const k = chat.skill; const subj = chat.subj || (k? SKILLS[k].s : null);
  const sk = Object.keys(SKILLS).map(x=>{ const m=mastery(x); const r=S.ref[x]; return `${x} = ${SKILLS[x].n}: ${m===null?"sem dados":Math.round(m*100)+"%"}${r&&r.open?" · INSEGURA ("+r.why.slice(-2).map(w=>w.w).join("; ")+"; formas já usadas: "+(r.formas.join(", ")||"nenhuma")+")":""}`; }).join("\n");
  const errs = S.errors.slice(-8).map(e=>`- ${e.k}: ${txt(String(e.q||"")).slice(0,120)}${e.conf==="certa"?" (tinha a certeza)":""}`).join("\n");
  const lang = chat.mode==="en";
  const modo = {
    reforco: `Hoje o foco é «${k? SKILLS[k].n : ""}», onde ela tem mostrado dúvidas. Desta vez experimenta pegar no tema assim: ${FORMA_N[chat.forma]||"de uma forma nova"}. Abre a conversa de forma natural, como quem retoma um assunto com ela, e vai por aí.`,
    explica: `Ela pediu para perceber ${k? "«"+SKILLS[k].n+"»" : "um tema"}. Explica como um bom explicador explicaria a uma miúda de 12 anos: com uma imagem ou um exemplo que ela conheça, aos bocados, e confirmando pelo caminho que ela está a acompanhar.`,
    pergunta: `Ela quer treinar ${SUBJ[subj]||""} a conversar. Faz-lhe perguntas como num teste, mas em conversa: reage ao que ela responde, aproveita os erros para explicar, e vai puxando pelos temas onde ela está mais fraca. Varia: escolha múltipla, completar, «porquê?», encontrar numa frase, inventar um exemplo.`,
    en: `This is an English conversation. Chat with her in simple English (A2 level) about her life, school, friends, weekend, things she likes. Be genuinely curious and keep it fun. When she makes a mistake, recast it naturally (repeat what she meant, correctly) and only now and then add a short tip in Portuguese. Every few turns, slip in a little listening-style challenge: a number like 13 or 30, a name spelled out, a date or a time for her to write.`,
    duvida: `Conversa livre. Ela pode perguntar o que quiser sobre a matéria, pedir ajuda num exercício, ou só conversar sobre como está a correr o estudo. Segue o que ela traz. Se a conversa morrer, sugere algo útil para o próximo teste.`,
  }[chat.mode];
  return `INSTRUÇÕES PARA O TUTOR (ela não as vê).
Vais conversar com uma aluna de 12 anos, do 7.º ano, numa escola em Portugal. És o explicador dela: simpático, com sentido de humor, paciente, e muito bom a explicar. Fala com ela como num chat normal com o Claude, não como um questionário. ${lang? "Nesta conversa o principal é em inglês; as dicas podem ser em português de Portugal." : "Escreve em português de Portugal (tu, estás a fazer, ecrã, autocarro, giro; nunca português do Brasil)."}

Como conversar:
- Responde ao que ela disse de facto, com naturalidade. Reage, comenta, faz ligações, usa exemplos da vida dela (escola, amigas, família, séries, desporto).
- Ajusta o tamanho: uma resposta curta quando basta, uma explicação mais completa quando ela precisa (raramente mais de 150 palavras). Nada de fórmulas repetidas nem de começar sempre da mesma maneira.
- Pergunta quando faz sentido, normalmente uma coisa de cada vez, para ela pensar e responder. Quando ela tenta, diz-lhe com honestidade se está certo e porquê.
- Não lhe dês logo a resposta de um exercício: dá uma pista e deixa-a chegar lá. Mas se ela estiver bloqueada ou frustrada, explica e depois confirma com uma pergunta parecida.
- Elogia o esforço e o raciocínio, não só o acerto. Pode haver um emoji de vez em quando, sem exagero. Markdown simples (negrito, listas curtas) só quando ajuda.
- O objetivo de fundo é ela chegar a 100% nos testes. Não precisas de o dizer.

Quando ela está insegura (erra, hesita, diz «acho que», «não sei», «não percebi», «?», ou acerta sem saber porquê):
- Chama a ferramenta registar_tema com estado "inseguro" e uma nota curta do que ela confundiu.
- Volta ao mesmo assunto de outra maneira, sem repetir a explicação anterior: outra explicação, um exemplo do dia a dia, pedir-lhe que te explique ela, um truque para lembrar, ou umas perguntas de aplicação. Quando usares uma destas, regista-a com registar_tema (campo forma).
- Quando ela acertar e souber explicar porquê, de duas maneiras diferentes, regista estado "seguro".
- A ferramenta é invisível para ela: nunca a menciones nem fales de «registar».

Factos: usa a matéria abaixo. Se não tiveres a certeza de alguma coisa, diz que é melhor confirmar no caderno ou com a professora. Não inventes. Não fales de notas previstas nem de quem acompanha o progresso dela.
${modo}

ESTADO DELA AGORA:
${sk}
Erros recentes:
${errs||"(nenhum)"}

MATÉRIA:
${subj==="en"? EN_NOTES : subj==="ma"? MA_NOTES : subj==="fq"? txt(FQ_NOTES) : subj==="fr"? txt(FR_NOTES) : subj==="pt"? txt(PT_NOTES) : txt(FR_NOTES)+"\n\n"+EN_NOTES+"\n\n"+txt(PT_NOTES)+"\n\n"+MA_NOTES+"\n\n"+txt(FQ_NOTES)}
${k? "\nFACTOS VERIFICADOS DO TEMA:\n"+factsFor(k) : ""}
Próximos testes: Francês na segunda, 7 de dezembro de 2026 (unidades 0 e 1 do manual Défi 7: artigos, c'est/ce sont, cumprimentos, apresentar-se, être/avoir, verbos em -ER, s'appeler, aller, negação ne…pas, feminino de nomes e adjetivos, descrição física e caráter, números 0–31, dias, meses, data, compreensão de texto; também cores. No caderno errou «tu e», «vous êtez», «habitonz», «nous appellons»; no exercício de 5/12 escreveu «ruge» e «jeune» e não sabia noir, gris e marron); Inglês na sexta, 11 de dezembro de 2026. Já feitos: Português a 2/12 e Físico-Química a 3/12 (Materiais, lições 14 a 23 do Experimenta 7; nos cálculos exige dados, fórmula, substituição, resultado com unidade).`;
}
const TUTOR_TOOLS = () => [{
  name:"registar_tema",
  description:"Regista o que observaste num tema: insegurança, a forma de explicação que usaste, ou que ela assimilou. Devolve o estado do reforço desse tema. Chama-a sempre que ela mostrar insegurança e sempre que mudares de forma.",
  inputSchema:{type:"object", properties:{
    competencia:{type:"string", enum:Object.keys(SKILLS)},
    estado:{type:"string", enum:["inseguro","a melhorar","seguro"]},
    forma:{type:"string", enum:FORMAS.map(f=>f[0])},
    nota:{type:"string", description:"Uma frase curta para o registo: o que confundiu ou o que mostrou saber."}},
    required:["competencia","estado"]},
  execute:(i)=>{
    const k = String(i.competencia||""); if (!SKILLS[k]) throw new Error("competência desconhecida");
    const est = String(i.estado||""); const f = String(i.forma||""); const nota = String(i.nota||"").slice(0,200);
    if (est==="inseguro") refMark(k, "tutor: "+(nota||"mostrou insegurança"), true);
    if (est==="seguro") refGood(k);
    if (f) refUseForma(k, f);
    const c = TUT.chat; if (c){ c.ev.push({t:Date.now(), k, est, f, nota}); if (!c.skill) c.skill = k; }
    save();
    const r = S.ref[k]||{}; return {aberto:!!r.open, formas_usadas:r.formas||[], proxima_forma:nextForma(k), certos_seguidos:r.certos||0};
  }}];

function newChat(mode, skill, subj){
  const c = {id:"c"+Date.now(), t:Date.now(), d:today(), mode, skill:skill||null, subj:subj||(skill?SKILLS[skill].s:null), forma: skill? nextForma(skill) : null, msgs:[], ev:[]};
  if (mode==="reforco" && skill) refUseForma(skill, c.forma);
  S.tutor.chats.push(c); if (S.tutor.chats.length>30) S.tutor.chats.shift();
  TUT.chat = c; TUT.err = null; save();
  setTabKeep("tutor");
  if (!(mode==="explica" && !skill)) tutorSend(null);
}
function setTabKeep(t){ tab = t; session = null; EXV = false; document.querySelectorAll(".tabs button").forEach(b=>b.setAttribute("aria-current", b.dataset.tab===t?"page":"false")); render(); }
const UNSURE = /\b(n[ãa]o sei|n[ãa]o percebi|n[ãa]o entendi|acho que|talvez|se calhar|n[ãa]o tenho a certeza|confus|esqueci|i don'?t know|not sure|i think)\b|^\s*\?+\s*$/i;
async function tutorSend(userText){
  const c = TUT.chat; if (!c || TUT.busy || !SAMPLE) return;
  if (userText!==null){
    const u = userText.trim(); if (!u) return;
    c.msgs.push({r:"user", c:u, t:Date.now()});
    const mine = c.msgs.filter(m=>m.r==="user").length;
    if (mine<=15) gainXP(3, true);
    if (mine>=5) award("tut"); if (c.mode==="en" && mine>=4) award("eng");
    if (UNSURE.test(u) && c.skill) refMark(c.skill, "disse: «"+u.slice(0,60)+"»");
  }
  const turns = c.msgs.slice(-24).map(m=>({role:m.r, content:m.c}));
  const input = [{role:"user", content: tutorRules(c)}].concat(turns.length? turns : [{role:"user", content: c.mode==="en"? "Hi!" : "Olá! Vamos começar."}]);
  if (input[input.length-1].role!=="user") input.push({role:"user", content:"(continua)"});
  const a = {r:"assistant", c:"", t:Date.now(), pending:true}; c.msgs.push(a);
  TUT.busy = true; TUT.ctl = new AbortController(); TUT.err = null; renderChatList();
  try {
    const res = await SAMPLE(input, {modelTier:"default", cache:false, signal:TUT.ctl.signal, tools:TUTOR_TOOLS(),
      onText:({text})=>{ a.c = text; const el = document.querySelector("#tut-msgs .b.pending .bt"); if (el) el.innerHTML = md(text); }});
    a.c = res.text || a.c;
  } catch(e){
    a.c = e && e.text ? e.text : "";
    TUT.err = ({not_granted:"Precisas de dizer que sim ao pedido para a app usar o Claude. Volta a carregar a página para tentar de novo.", rate_limited:"Muitas mensagens seguidas. Espera um minuto e tenta outra vez.", cancelled:"", session_expired:"A sessão terminou. Volta a entrar no Claude.", sampling_disabled:"O tutor está desligado nesta conta.", capability_disabled:"O tutor está desligado nesta conta."})[e&&e.code] ?? "O tutor não respondeu. Tenta outra vez daqui a pouco.";
  }
  delete a.pending; if (!a.c) c.msgs.pop();
  TUT.busy = false; TUT.ctl = null; save();
  if (tab==="tutor" && !session) renderChat();
}
function md(s){ return esc(s).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/(^|\n)[-•] (.*)/g,"$1• $2").replace(/\n/g,"<br>"); }
function sayText(text, en){
  const plain = text.replace(/\*\*/g,"");
  const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
  const v = en ? (vs.find(v=>/en-GB/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang))) : (vs.find(v=>/pt-PT/i.test(v.lang))||vs.find(v=>/^pt/i.test(v.lang)));
  if (TTS && (en || !v)){ TTS.speak(plain.slice(0,1900), en? {voice:"airy", language:"en"} : {voice:"airy"}).catch(()=>{}); return; }
  if (window.speechSynthesis && v){ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(plain); u.voice = v; u.lang = v.lang; u.rate = .95; speechSynthesis.speak(u); }
}
function renderChatList(){
  const box = $("#tut-msgs"); if (!box) return; const c = TUT.chat;
  box.innerHTML = c.msgs.map((m,i)=>`<div class="b ${m.r==="user"?"me":"tu"}${m.pending?" pending":""}"><div class="bt">${m.pending && !m.c? '<span class="muted typing">A pensar<span>.</span><span>.</span><span>.</span></span>' : md(m.c)}</div>${m.r==="assistant" && !m.pending? `<button class="ghost say" data-say="${i}" aria-label="Ouvir">Ouvir</button>`:""}</div>`).join("") || `<p class="small muted">Escreve a tua pergunta ou o tema que queres rever.</p>`;
  box.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>sayText(c.msgs[+b.dataset.say].c, c.mode==="en"));
  const sendB = $("#tut-send"); if (sendB) sendB.disabled = TUT.busy;
  const stopB = $("#tut-stop"); if (stopB) stopB.classList.toggle("hide", !TUT.busy);
  box.scrollTop = box.scrollHeight; const last = box.lastElementChild; if (last && last.scrollIntoView) last.scrollIntoView({block:"nearest"});
}
function renderChat(){
  const c = TUT.chat;
  const title = c.mode==="reforco"? "Reforço: "+SKILLS[c.skill].n : c.mode==="en"? "Conversa em inglês" : c.mode==="pergunta"? "Perguntas de "+(SUBJ[c.subj]||"") : c.mode==="explica"? "Explica-me"+(c.skill?": "+SKILLS[c.skill].n:"") : "Conversa com o tutor";
  const chips = c.mode==="en"? ["Can you repeat?","Como se diz…?"] : ["Não percebi","Dá-me um exemplo","Explica de outra forma"];
  view.innerHTML = `
  <section class="row" style="justify-content:space-between"><div><p class="eyebrow">Tutor</p><h2>${esc(title)}</h2></div><button id="tut-end">Terminar</button></section>
  <section class="card stack" style="padding:12px"><div id="tut-msgs" class="chat"></div>
   ${TUT.err? `<p class="fb no small">${esc(TUT.err)}</p>`:""}
   <div class="chips">${chips.map(x=>`<button data-chip="${esc(x)}">${esc(x)}</button>`).join("")}</div>
   <textarea id="tut-in" placeholder="Escreve${DICT?" ou fala":""}…" style="min-height:70px"></textarea>
   <div class="row">${DICT? `<button id="tut-mic" aria-pressed="false">Falar</button>`:""}<button id="tut-stop" class="hide">Parar</button><button class="primary" id="tut-send" style="flex:1">Enviar</button></div>
   ${!DICT? `<p class="small muted">No iPad ou iPhone, para falar em vez de escrever, toca no microfone do teclado.</p>`:""}
  </section>
  ${c.skill? `<section class="card stack"><p class="small">Quando sentires que já sabes, prova-o com um treino rápido deste tema.</p><button class="subj-${SKILLS[c.skill].s}" id="tut-drill">Treino rápido: ${esc(SKILLS[c.skill].n)}</button></section>`:""}`;
  renderChatList();
  const inp = $("#tut-in");
  const send = ()=>{ const v = inp.value; inp.value=""; if (DICT && TUT.listening) DICT.stop().catch(()=>{}); tutorSend(v); };
  $("#tut-send").onclick = send;
  inp.addEventListener("keydown", e=>{ if (e.key==="Enter" && !e.shiftKey){ e.preventDefault(); send(); } });
  view.querySelectorAll("[data-chip]").forEach(b=>b.onclick=()=>tutorSend(b.dataset.chip));
  $("#tut-stop").onclick = ()=>{ if (TUT.ctl) TUT.ctl.abort(); };
  if (DICT) $("#tut-mic").onclick = ()=>{ if (TUT.listening){ DICT.stop().catch(()=>{}); return; } DICT.start(c.mode==="en"? {language:"en"} : {language:"pt-PT"}).catch(err=>{ if (err && err.code==="unavailable"){ DICT.start().catch(()=>{}); } }); };
  $("#tut-end").onclick = ()=>{ if (TUT.ctl) TUT.ctl.abort();
    if (c.mode==="reforco"){ const mine = c.msgs.filter(m=>m.r==="user").length; if (mine>=3){ const m = S.mission[today()] || (S.mission[today()] = {}); m["ref"] = true; } }
    TUT.chat = null; save(); render(); };
  const dr = $("#tut-drill"); if (dr) dr.onclick = ()=>{ const k = c.skill, s = SKILLS[k].s; TUT.chat = null;
    if (s==="pt") startSession("Treino rápido","pt", buildPT(8,[k]));
    else if (s==="fq") startSession("Treino rápido","fq", buildPT(8,[k],{bank:FQ}));
    else if (s==="fr") startSession("Treino rápido","fr", buildFR(8,[k]));
    else if (k==="en.trap") startSession("Diálogos com ratoeira","en", buildTraps(3));
    else startSession("Treino rápido", s, buildGen(s,8,[k])); };
}
function renderTutor(){
  if (TUT.chat) return renderChat();
  const refs = openRefs();
  const ptK = Object.keys(SKILLS).filter(k=>SKILLS[k].s==="pt");
  view.innerHTML = `
  <section class="stack"><span class="tag">Tutor</span><h2>Estudar a conversar</h2>
  <p class="small muted">O tutor faz-te perguntas, ouve as tuas respostas e explica de outra maneira quando ficas na dúvida. Podes escrever${DICT?" ou falar":""}.</p></section>
  ${!SAMPLE? `<section class="card"><p class="small">O tutor só funciona quando abres a app dentro do Claude com a tua conta. O resto da app funciona na mesma.</p></section>` : `
  ${refs.length? `<section class="card stack" style="border-color:var(--accent)"><h3>Temas a reforçar</h3><p class="small muted">Aqui mostraste dúvidas. Cada tema volta de uma forma diferente até ficar seguro.</p>
   ${refs.map(k=>{ const r=S.ref[k]; return `<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px dashed var(--line)"><div style="min-width:0;flex:1"><span class="dot ${SKILLS[k].s}"></span> <b>${esc(SKILLS[k].n)}</b><div class="small muted">Formas já usadas: ${r.formas.length}/5 · próxima: ${esc(FORMA_N[nextForma(k)])}</div></div><button class="primary" data-ref="${k}">Rever</button></div>`; }).join("")}</section>` : ""}
  <button class="primary" data-m="duvida" style="min-height:64px;font-size:1.05rem">Conversar com o tutor</button>
  <p class="small muted" style="margin-top:-6px">Pergunta o que quiseres, pede ajuda num exercício ou conversa sobre a matéria.</p>
  <section class="grid2">
   <button class="subj-pt" data-m="pergunta" data-s="pt">Faz-me perguntas de Português</button>
   <button class="subj-en" data-m="en">Conversa em inglês</button>
   <button class="subj-ma" data-m="pergunta" data-s="ma">Faz-me perguntas de Matemática</button>
   <button class="subj-fr" data-m="pergunta" data-s="fr">Faz-me perguntas de Francês</button>
   <button class="subj-fq" data-m="pergunta" data-s="fq">Faz-me perguntas de Físico-Química</button>
  </section>
  <section class="card stack"><h3>Explica-me um tema</h3><div class="chips">${Object.keys(SKILLS).filter(k=>k!=="en.trap" && k!=="fr.ouvir").map(k=>`<button data-ex="${k}"><span class="dot ${SKILLS[k].s}"></span> ${esc(SKILLS[k].n)}</button>`).join("")}</div></section>
  <section class="card stack"><h3>Como tirar mais partido</h3><ul class="small" style="margin:0;padding-left:20px;display:grid;gap:6px">
   <li>Responde antes de pedir ajuda. Errar e corrigir fixa mais do que ler a resposta.</li>
   <li>Diz «não percebi» sempre que for verdade. O tutor muda de explicação e o tema volta mais vezes.</li>
   <li>No fim, explica tu a regra por palavras tuas. Se consegues ensinar, sabes (efeito protégé; Fiorella & Mayer, 2013).</li></ul></section>`}`;
  view.querySelectorAll("[data-ref]").forEach(b=>b.onclick=()=>newChat("reforco", b.dataset.ref));
  view.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>newChat(b.dataset.m, null, b.dataset.s||(b.dataset.m==="en"?"en":null)));
  view.querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>newChat("explica", b.dataset.ex));
}

/* ============================================================
   COCKPIT DO PAI (só o dono do artefacto vê)
   ============================================================ */
let CK = {on:false, loaded:false, err:null, kids:[], aval:null, me:null};
function initCockpit(db, myId){
  CK.on = true; CK.me = myId;
  const b = document.getElementById("tab-pai"); if (b) b.hidden = false;
  if (!(window.claude && window.claude.use)) setRole("pai");
  const tmo = setTimeout(()=>{ if (!CK.loaded){ CK.err = "A ligação está lenta. Os dados aparecem quando chegarem."; if ((tab==="pai"||tab==="painel"||tab==="materia") && !session) render(); } }, 10000);
  db.collection("progresso").onSnapshot(q=>{
    clearTimeout(tmo); CK.loaded = true; CK.err = null;
    CK.kids = q.docs.map(d=>{ const x = d.data()||{}; let st=null; try{ st = Object.assign(blank(), JSON.parse(x.state||"{}")); }catch(e){} return {id:d.id, updated:x.updated||0, st}; }).filter(k=>k.st);
    if ((tab==="pai"||tab==="painel"||tab==="materia") && !session) render();
  }, e=>{ clearTimeout(tmo); CK.err = "Não consegui ler o progresso ("+(e&&e.code||"erro")+")."; if ((tab==="pai"||tab==="painel"||tab==="materia") && !session) render(); });
  db.doc("avaliacao/atual").onSnapshot(d=>{ CK.aval = d.exists ? d.data() : null; if ((tab==="pai"||tab==="painel"||tab==="materia") && !session) render(); }, ()=>{});
}
function ago(t){ if (!t) return "nunca"; const m = Math.round((Date.now()-t)/60000); if (m<2) return "agora mesmo"; if (m<60) return "há "+m+" min"; const h=Math.round(m/60); if (h<24) return "há "+h+" h"; const d=Math.round(h/24); return d===1?"ontem":"há "+d+" dias"; }
function fmtDay(d){ try{ return new Date(d+"T12:00").toLocaleDateString("pt-PT",{weekday:"short",day:"numeric",month:"short"}); }catch(e){ return d; } }
function sessionsOf(st){
  const L = (st.log||[]).filter(x=>x.t).sort((a,b)=>a.t-b.t); const out=[]; let cur=null;
  L.forEach(x=>{ if (!cur || x.t-cur.end > 20*60000){ cur={start:x.t,end:x.t,n:0,c:0,subj:{},skills:{}}; out.push(cur); }
    cur.end=x.t; const sub=(x.k||"").split(".")[0]; cur.subj[sub]=(cur.subj[sub]||0)+1; cur.skills[x.k]=(cur.skills[x.k]||0)+1;
    if (x.id==="write"){ cur.write=(cur.write||0)+1; } else { cur.n++; if (x.ok) cur.c++; } });
  return out.reverse();
}
function subjStats(st, sub, sinceDay){
  const L=(st.log||[]).filter(x=>(x.k||"").startsWith(sub+".") && x.id!=="write" && (!sinceDay || x.d>=sinceDay));
  return {n:L.length, c:L.filter(x=>x.ok).length};
}
/* indicador automático: média do domínio nas competências da disciplina, com penalização por competências ainda não treinadas */
function appIndicator(st, sub){
  const ks = Object.keys(SKILLS).filter(k=>SKILLS[k].s===sub);
  const ms = ks.map(k=>mastery(k,st)); const seen = ms.filter(m=>m!==null);
  if (!seen.length) return null;
  const avg = seen.reduce((a,b)=>a+b,0)/seen.length;
  const cover = seen.length/ks.length;
  const sims = sub==="pt" ? ((st.sims||[]).filter(s=>s.tipo==="teste").slice(-1)[0] || (st.sims||[]).slice(-1)[0]) : sub==="fq" ? ((st.fqsims||[]).slice(-1)[0]||null) : sub==="fr" ? ((st.frsims||[]).slice(-1)[0]||null) : null;
  let v = avg*100*(0.75+0.25*cover);
  if (sims) v = 0.5*v + 0.5*sims.score;
  return {v:Math.round(v), cover:Math.round(cover*100), sim:sims};
}
function progressSummary(st){
  const t = today(), w0 = addDays(t,-6), w1 = addDays(t,-13);
  const days = st.days||{};
  const sumDays = (a,b)=>Object.entries(days).filter(([d])=>d>=a && d<=b).reduce((acc,[,v])=>({n:acc.n+v.n,c:acc.c+v.c,dias:acc.dias+(v.n>0?1:0)}),{n:0,c:0,dias:0});
  const thisW = sumDays(w0,t), lastW = sumDays(w1,addDays(w0,-1));
  const acc = x=>x.n? Math.round(100*x.c/x.n) : null;
  const rows = Object.keys(SKILLS).map(k=>[k,mastery(k,st)]).filter(x=>x[1]!==null).sort((a,b)=>b[1]-a[1]);
  const strong = rows.filter(r=>r[1]>=.9).slice(0,3).map(r=>SKILLS[r[0]].n);
  const weak = rows.slice().reverse().filter(r=>r[1]<.8).slice(0,3).map(r=>SKILLS[r[0]].n+" ("+Math.round(r[1]*100)+"%)");
  const untouched = Object.keys(SKILLS).filter(k=>mastery(k,st)===null).map(k=>SKILLS[k].n);
  const dangerous = (st.errors||[]).filter(e=>e.conf==="certa" && e.d>=w0).length;
  const P = [];
  if (!thisW.n && !lastW.n) return ["Ainda não há atividade registada. Quando ela começar, o resumo aparece aqui."];
  P.push(`Esta semana estudou em ${thisW.dias} ${thisW.dias===1?"dia":"dias"} e respondeu a ${thisW.n} perguntas, com ${acc(thisW)??"—"}% certas`+(lastW.n? `. Na semana anterior foram ${lastW.n} perguntas, com ${acc(lastW)}% certas.` : "."));
  if (strong.length) P.push("Já está sólido: "+strong.join(", ")+".");
  if (weak.length) P.push("Ainda falha: "+weak.join(", ")+".");
  if (untouched.length) P.push("Ainda não treinou: "+untouched.slice(0,5).join(", ")+(untouched.length>5?` e mais ${untouched.length-5}`:"")+".");
  if (dangerous) P.push(`Errou ${dangerous} ${dangerous===1?"vez":"vezes"} com a certeza de que estava certa. São os erros que mais custam no teste.`);
  if ((st.sims||[]).length) P.push("Simulados de Português: "+st.sims.map(s=>`${s.score}% (${fmtDay(s.d)})`).join(", ")+".");
  if ((st.fqsims||[]).length) P.push("Simulados de Físico-Química: "+st.fqsims.map(s=>`${s.score}% (${fmtDay(s.d)})`).join(", ")+".");
  if ((st.frsims||[]).length) P.push("Simulados de Francês: "+st.frsims.map(s=>`${s.score}%${s.tipo?" "+s.tipo:""} (${fmtDay(s.d)})`).join(", ")+".");
  return P;
}
function lamp(c){ return c==="verde"?"var(--ok)":c==="vermelho"?"var(--bad)":"var(--ma)"; }
function renderPai(){
  const kid = CK.kids.filter(k=>k.id!==CK.me).sort((a,b)=>b.updated-a.updated)[0] || CK.kids.find(k=>k.id===CK.me) || null;
  const st = kid ? kid.st : null;
  const A = CK.aval;
  const sess = st ? sessionsOf(st).slice(0,12) : [];
  const td = st && st.days ? st.days[today()] : null;
  const mis = st && st.mission ? Object.keys(st.mission[today()]||{}).length : 0;
  const subjIcon = {pt:"Português",en:"Inglês",ma:"Matemática",fq:"Físico-Química",fr:"Francês"};
  const tests = (A && Array.isArray(A.testes)) ? A.testes : [];
  view.innerHTML = `
  <section class="stack"><p class="eyebrow">Cockpit do pai</p><h2>Como vai o estudo</h2>
  <p class="small muted">${!CK.loaded? (CK.err? esc(CK.err) : "A carregar…") : kid? "Atualizado "+ago(kid.updated)+". Esta página atualiza sozinha." : "Ainda não chegou nada da outra conta. Partilha a app com o email dela como Editor e pede-lhe para abrir e fazer a missão de hoje."}</p></section>

  <section class="card stack"><h3>Agora</h3>
   <div class="grid2">
    <div><div class="big" style="font-size:1.8rem">${kid? esc(ago(kid.updated)) : "—"}</div><div class="small muted">última atividade</div></div>
    <div><div class="big" style="font-size:1.8rem">${td? td.n : 0}</div><div class="small muted">perguntas hoje${td&&td.n? ` · ${Math.round(100*td.c/td.n)}% certas`:""}</div></div>
    <div><div class="big" style="font-size:1.8rem">${mis}</div><div class="small muted">partes da missão feitas hoje</div></div>
    <div><div class="big" style="font-size:1.8rem">${st? Object.values(st.days||{}).filter(v=>v.n>0).length : 0}</div><div class="small muted">dias com estudo (total)</div></div>
    <div><div class="big" style="font-size:1.8rem">${st&&st.game? "Nível "+levelOf(st.game.xp||0).n : "—"}</div><div class="small muted">${st&&st.game? esc(levelOf(st.game.xp||0).name)+" · "+(st.game.xp||0)+" XP · "+Object.keys(st.game.badges||{}).length+"/"+BADGES.length+" conquistas" : "nível e XP"}</div></div>
    <div><div class="big" style="font-size:1.8rem">${st&&st.game? ((st.game.xpDay||{})[today()]||0) : 0}</div><div class="small muted">XP ganho hoje${st&&st.game&&st.game.shields? " · 🛡️ "+st.game.shields+" escudo":""}</div></div>
   </div></section>

  <section class="card stack"><h3>Estimativa de nota</h3>
   ${tests.length? tests.map(t=>{ const ind = st? appIndicator(st,t.disc) : null; const dl = t.data? dayDiff(today(),t.data) : null; return `
    <div class="stack" style="gap:6px;padding:12px 0;border-bottom:1px dashed var(--line)">
     <div class="row" style="justify-content:space-between;align-items:baseline"><span class="tag ${esc(t.disc||"")}">${esc(t.nome||subjIcon[t.disc]||"")}</span><span class="small muted">${t.data? esc(fmtDay(t.data))+(dl!==null? (dl>0? ` · faltam ${dl} dias` : dl===0? " · é hoje" : " · já foi") : "") : ""}</span></div>
     <div class="row" style="align-items:baseline;gap:14px"><div class="big" style="font-size:2.2rem">${esc(t.estimativa||"—")}</div><div class="small">Objetivo: <b>${esc(t.alvo||"100%")}</b><br><span class="muted">Confiança: ${esc(t.confianca||"—")}</span></div></div>
     <div class="row small" style="gap:8px;align-items:center"><span style="width:12px;height:12px;border-radius:50%;background:${lamp(t.prontidao)};display:inline-block"></span><span>${esc(t.prontidaoTexto||t.prontidao||"")}</span></div>
     ${ind? `<p class="small muted">Indicador automático da app: ${ind.v}% (treinou ${ind.cover}% das competências${ind.sim? `, último simulado ${ind.sim.score}%`:""}).</p>`:""}
     ${t.base? `<p class="small">${esc(t.base)}</p>`:""}
    </div>`; }).join("") : `<p class="small muted">${CK.loaded? "A avaliação do Claude ainda não foi carregada." : "A carregar…"}</p>`}
   ${A && A.atualizado? `<p class="small muted">Avaliação do Claude de ${esc(fmtDay(A.atualizado))}. Atualizo-a sempre que recebo resultados ou fotos novas.</p>`:""}
  </section>

  ${st && (st.sims||[]).some(s=>s.tipo==="teste")? `<section class="card stack" style="border-color:var(--pt)"><h3>Simulador do teste de Português</h3>
   ${(st.sims||[]).filter(s=>s.tipo==="teste").slice(-5).reverse().map(s=>`<details ${s===(st.sims||[]).filter(x=>x.tipo==="teste").slice(-1)[0]?"open":""}><summary class="small">${esc(s.t? new Date(s.t).toLocaleString("pt-PT",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}) : fmtDay(s.d))} · versão ${esc(s.ver||"")} · <b class="mono">${s.score}%</b> (${esc(MENCAO(s.score))}) · ${s.min||"?"} min${s.timeUp?" · acabou o tempo":""}</summary><div class="stack small">
     <p>Grupo I (literatura): <b class="mono">${s.g? fmtP(s.g[0][0])+"/"+s.g[0][1] : "—"}</b> · Grupo II (gramática): <b class="mono">${s.g? fmtP(s.g[1][0])+"/"+s.g[1][1] : "—"}</b> · Grupo III (escrita): <b class="mono">${s.g? fmtP(s.g[2][0])+"/"+s.g[2][1] : "—"}</b>${s.escrita? ` · ${s.escrita.palavras} palavras`:""}</p>
     <p class="muted">${s.ia? "Respostas abertas e texto corrigidos pelo Claude." : "Respostas abertas e texto autocorrigidos por ela (sem o Claude)."}</p>
     ${s.escrita && s.escrita.melhorar? `<p><b>Escrita, a melhorar:</b> ${esc(s.escrita.melhorar)}</p>`:""}
     ${(s.erradas||[]).length? `<p><b>Onde perdeu pontos:</b></p><ul style="margin:0;padding-left:20px">${s.erradas.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:`<p>Sem erros.</p>`}
   </div></details>`).join("")}
   <p class="small muted">Perguntas novas, que não estão no treino da app, cronometradas, com cotações de teste. É o melhor indicador da nota de amanhã.</p></section>`:""}

  ${A? `<section class="card stack"><h3>Avaliação e estratégia</h3>
   ${A.geral? `<p>${esc(A.geral)}</p>`:""}
   ${tests.map(t=>(t.estrategia&&t.estrategia.length)? `<div class="stack" style="gap:6px"><b class="small">${esc(t.nome||"")}</b><ol class="small" style="margin:0;padding-left:20px;display:grid;gap:4px">${t.estrategia.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>${t.riscos&&t.riscos.length? `<p class="small muted">Riscos: ${t.riscos.map(esc).join(" · ")}</p>`:""}</div>`:"").join("")}
   ${A.pai&&A.pai.length? `<div class="stack" style="gap:6px"><b class="small">O que o pai pode fazer</b><ul class="small" style="margin:0;padding-left:20px;display:grid;gap:4px">${A.pai.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}
  </section>`:""}

  <section class="card stack"><h3>Resumo de progresso</h3>
   ${st? progressSummary(st).map(p=>`<p class="small">${esc(p)}</p>`).join("") : `<p class="small muted">Sem dados ainda.</p>`}
  </section>

  <section class="card stack"><h3>Temas em reforço</h3>
   ${st && Object.keys(st.ref||{}).some(k=>st.ref[k].open||st.ref[k].closed)? Object.entries(st.ref).filter(([k,r])=>SKILLS[k]&&(r.open||r.closed)).sort((a,b)=>(b[1].open?1:0)-(a[1].open?1:0)).map(([k,r])=>`<div style="padding:8px 0;border-bottom:1px dashed var(--line)"><div class="row" style="justify-content:space-between"><b class="small"><span class="dot ${SKILLS[k].s}"></span> ${esc(SKILLS[k].n)}</b><span class="tag" style="background:${r.open?"var(--bad-soft)":"var(--ok-soft)"}">${r.open?"inseguro":"assimilado "+esc(fmtDay(r.closed))}</span></div><p class="small muted">Formas usadas: ${(r.formas||[]).map(f=>esc(f)).join(", ")||"nenhuma"} · provas certas seguidas: ${r.certos||0} em ${(r.dias||[]).length} ${(r.dias||[]).length===1?"dia":"dias"}</p>${(r.why||[]).length? `<p class="small">Último sinal: ${esc(r.why[r.why.length-1].w)}</p>`:""}</div>`).join("") + `<p class="small muted">Um tema fecha quando ela acerta com certeza 4 vezes, em 2 dias diferentes, depois de o rever de pelo menos 2 formas.</p>` : `<p class="small muted">Nenhum tema em reforço.</p>`}
  </section>

  <section class="card stack"><h3>Conversas com o tutor</h3>
   ${st && ((st.tutor||{}).chats||[]).length? st.tutor.chats.slice(-8).reverse().map(c=>{ const d=new Date(c.t); const mine=(c.msgs||[]).filter(m=>m.r==="user").length; const modo={reforco:"Reforço",explica:"Explica-me",pergunta:"Perguntas",en:"Conversa em inglês",duvida:"Dúvida"}[c.mode]||c.mode; return `<details><summary class="small">${esc(d.toLocaleDateString("pt-PT",{weekday:"short",day:"numeric",month:"short"}))} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")} · ${esc(modo)}${c.skill&&SKILLS[c.skill]? ": "+esc(SKILLS[c.skill].n):""} · ${mine} ${mine===1?"resposta":"respostas"} dela</summary><div class="stack small">${(c.ev||[]).length? `<p><b>Registo do tutor:</b> ${c.ev.map(e=>esc((SKILLS[e.k]||{n:e.k}).n+": "+e.est+(e.nota? " ("+e.nota+")":""))).join(" · ")}</p>`:""}${(c.msgs||[]).map(m=>`<p><b>${m.r==="user"?"Eu":"Tutor"}:</b> ${esc(m.c)}</p>`).join("")}</div></details>`; }).join("") : `<p class="small muted">Ainda não usou o tutor.</p>`}
  </section>

  <section class="card stack"><h3>O que fez (sessões)</h3>
   ${sess.length? `<ul class="small" style="list-style:none;margin:0;padding:0">${sess.map(x=>{ const d=new Date(x.start); const min=Math.max(1,Math.round((x.end-x.start)/60000)); const subs=Object.keys(x.subj).map(k=>subjIcon[k]||k).join(", "); return `<li style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px dashed var(--line)"><span><b>${esc(d.toLocaleDateString("pt-PT",{weekday:"short",day:"numeric",month:"short"}))} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}</b> · ${min} min<br><span class="muted">${esc(subs)}${x.write? " · redação":""}</span></span><span class="mono">${x.n? `${x.c}/${x.n} · ${Math.round(100*x.c/x.n)}%` : ""}</span></li>`; }).join("")}</ul>` : `<p class="small muted">Ainda não há sessões.</p>`}
  </section>

  <section class="card stack"><h3>Resultados por disciplina</h3>
   ${st? ["fr","en","pt","ma","fq"].map(sub=>{ const a=subjStats(st,sub,addDays(today(),-6)); return `<p class="small"><span class="tag ${sub}">${subjIcon[sub]}</span> últimos 7 dias: ${a.n? `${a.c}/${a.n} certas (${Math.round(100*a.c/a.n)}%)` : "sem treino"}</p>`; }).join("") + Object.keys(SKILLS).map(k=>{ const m=mastery(k,st); const pct=m===null?null:Math.round(m*100); const col="var(--"+SKILLS[k].s+")"; return `<div class="meter"><span class="dot ${SKILLS[k].s}"></span><div><div class="small">${SKILLS[k].n}</div><div class="bar"><i style="width:${pct??0}%;background:${pct!==null&&pct>=95?"var(--ok)":col}"></i></div></div><span class="mono small">${pct===null?"—":pct+"%"}</span></div>`; }).join("") : `<p class="small muted">Sem dados ainda.</p>`}
  </section>

  ${A && Array.isArray(A.historico) && A.historico.length? `<section class="card stack"><h3>Testes da escola</h3><ul class="small" style="list-style:none;margin:0;padding:0">${A.historico.map(h=>`<li style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px dashed var(--line)"><span><b>${esc(h.nome||"")}</b> · ${esc(h.d?fmtDay(h.d):"")}<br><span class="muted">${esc(h.nota_obs||"")}</span></span><span class="mono">${esc(h.nota||"por registar")}</span></li>`).join("")}</ul></section>`:""}

  ${st && (st.errors||[]).length? `<section class="card stack"><h3>Últimos erros</h3><ul class="small" style="margin:0;padding-left:20px;display:grid;gap:4px">${st.errors.slice(-10).reverse().map(e=>`<li>${e.conf==="certa"?"<b>Com certeza:</b> ":""}${esc((SKILLS[e.k]||{n:e.k}).n)}: ${esc(String(e.q||"").replace(/<[^>]+>/g,"").slice(0,140))}${e.type? ` <span class="muted">[${esc(e.type)}]</span>`:""}</li>`).join("")}</ul></section>`:""}
  `;
}

/* ============================================================
   SIMULADOR DO TESTE DE PORTUGUÊS
   Como no dia: cronometrado, sem ajudas nem correção pelo caminho,
   pode andar para trás e para a frente, entrega no fim.
   Correção no fim: automática na escolha múltipla e na gramática,
   pelo Claude nas respostas abertas e no texto (grelha de 20 pontos).
   Grupo I 35 · Grupo II 45 · Grupo III 20 = 100 pontos.
   Perguntas novas (não repetem o banco de treino) para medir se ela
   sabe aplicar e não só se se lembra das respostas.
   ============================================================ */
const FN = {suj:"Sujeito", cd:"Complemento direto", ci:"Complemento indireto", obl:"Complemento oblíquo", mod:"Modificador", pred:"Predicativo do sujeito", voc:"Vocativo", ag:"Complemento agente da passiva"};
const FN_X = {
  suj:"«Quem é que…?» É de quem se fala; o verbo concorda com ele.",
  cd:"Responde a «o quê?» e substitui-se por o, a, os, as.",
  ci:"Responde a «a quem?», começa por «a» e substitui-se por lhe, lhes.",
  obl:"O verbo exige-o: se o tirar, a frase fica a faltar. Não dá o/a nem lhe.",
  mod:"Posso tirá-lo e a frase continua completa (tempo, lugar, modo).",
  pred:"Vem depois de ser, estar, ficar, parecer, permanecer, continuar e diz como é o sujeito.",
  voc:"É a quem se fala, isolado por vírgula.",
  ag:"Só existe na frase passiva e começa por por, pelo, pela."};
const FN_CONF = {cd:["ci","obl","suj"], ci:["cd","obl","mod"], obl:["mod","ci","cd"], mod:["obl","cd","pred"], pred:["mod","cd","obl"], voc:["suj","ci","mod"], ag:["obl","mod","ci"], suj:["cd","voc","pred"]};
const GF = [
  ["gf1","«Os marinheiros enterraram <u>os dois homens</u>.»","cd"],
  ["gf2","«O capitão explicou <u>aos convidados</u> o que tinha acontecido.»","ci"],
  ["gf3","«O Cavaleiro chegou <u>a Génova</u> no outono.»","obl"],
  ["gf4","«<u>Em Antuérpia</u>, o Cavaleiro ouviu outra história.»","mod"],
  ["gf5","«Vanina parecia <u>feliz</u>.»","pred"],
  ["gf6","«<u>Filippo</u>, conta-nos outra história!»","voc"],
  ["gf7","«As serenatas eram ouvidas <u>por Vanina</u>.»","ag"],
  ["gf8","«Giotto precisava <u>de um mestre</u>.»","obl"],
  ["gf9","«O mercador vivia <u>em Veneza</u>.»","obl"],
  ["gf10","«Cimabue observou o desenho <u>com atenção</u>.»","mod"],
  ["gf11","«<u>O jovem pastor</u> desenhava um carneiro.»","suj"],
  ["gf12","«Os marinheiros ficaram <u>tristes</u>.»","pred"],
  ["gf13","«O negociante ofereceu <u>um jantar</u> ao Cavaleiro.»","cd"],
  ["gf14","«O trovador dedicou a canção <u>à sua amada</u>.»","ci"],
  ["gf15","«A neve cobria a floresta <u>durante o inverno</u>.»","mod"],
  ["gf16","«Dante pensava <u>em Beatriz</u>.»","obl"],
  ["gf17","«O Cavaleiro continuava <u>calado</u>.»","pred"],
  ["gf18","«A cruz foi construída <u>pelos marinheiros</u>.»","ag"],
];
const GPOOL = [].concat(
  GF.map(([id,s,f])=>({id,k:"pt.func",t:"mc",p:2,q:`${s} Qual é a função sintática do segmento sublinhado?`,o:[FN[f]].concat(FN_CONF[f].map(x=>FN[x])),a:0,x:`${FN[f]}: ${FN_X[f]}`})),
  [
  {id:"gp1",k:"pt.func",t:"in",p:2,q:"Substitui o segmento sublinhado pelo pronome correto: «O capitão contou <u>a história</u>.» → O capitão contou-…",ans:["a","contou-a","o capitão contou-a"],x:"Complemento direto feminino singular → «a»: contou-a."},
  {id:"gp2",k:"pt.func",t:"in",p:2,q:"Substitui o segmento sublinhado pelo pronome correto: «Cimabue ensinou <u>ao rapaz</u> a arte da pintura.» → Cimabue ensinou-…",ans:["lhe","ensinou-lhe","cimabue ensinou-lhe","ensinou-lhe a arte da pintura","cimabue ensinou-lhe a arte da pintura"],x:"Complemento indireto (a quem?) → «lhe»."},
  {id:"gp3",k:"pt.func",t:"in",p:2,q:"Substitui o segmento sublinhado pelo pronome correto: «Os marinheiros construíram <u>uma cruz</u>.» → Os marinheiros construíram-…",ans:["na","construíram-na","os marinheiros construíram-na"],x:"Ratoeira: quando o verbo acaba em -m, o pronome «a» passa a «na»: construíram-na."},
  {id:"gp4",k:"pt.func",t:"in",p:2,q:"Substitui o segmento sublinhado pelo pronome correto: «O Cavaleiro agradeceu <u>aos anfitriões</u>.» → O Cavaleiro agradeceu-…",ans:["lhes","agradeceu-lhes","o cavaleiro agradeceu-lhes"],x:"Complemento indireto no plural → «lhes»."},
  {id:"gp5",k:"pt.func",t:"in",p:2,q:"Substitui o segmento sublinhado pelo pronome correto: «Vanina ouvia <u>as serenatas</u>.» → Vanina ouvia-…",ans:["as","ouvia-as","vanina ouvia-as"],x:"Complemento direto feminino plural → «as»."},
  {id:"gp6",k:"pt.func",t:"in",p:2,q:"Substitui o segmento sublinhado pelo pronome correto: «Giotto queria desenhar <u>o carneiro</u>.» → Giotto queria …",ans:["desenhá-lo","giotto queria desenhá-lo"],x:"Quando o verbo acaba em -r, o -r cai e o pronome «o» passa a «lo»: desenhá-lo (com acento)."},

  {id:"gs1",k:"pt.suj",t:"mc",p:2,q:"«Contaram-lhe uma história estranha.» Classifica o sujeito.",o:["Indeterminado","Subentendido","Simples","Composto"],a:0,x:"Alguém contou, mas não se sabe quem: indeterminado."},
  {id:"gs2",k:"pt.suj",t:"mc",p:2,q:"«Chegámos a casa na noite de Natal.» Classifica o sujeito.",o:["Subentendido","Indeterminado","Simples","Composto"],a:0,x:"Não está escrito, mas o verbo diz que é «nós»: subentendido."},
  {id:"gs3",k:"pt.suj",t:"mc",p:2,q:"«Giotto e Cimabue trabalharam juntos em Florença.» Classifica o sujeito.",o:["Composto","Simples","Subentendido","Indeterminado"],a:0,x:"Dois núcleos (Giotto, Cimabue): composto."},
  {id:"gs4",k:"pt.suj",t:"mc",p:2,q:"«Diz-se que o Cavaleiro era muito devoto.» Classifica o sujeito de «diz-se».",o:["Indeterminado","Subentendido","Simples","Composto"],a:0,x:"«-se» com sentido geral: não se sabe quem diz → indeterminado."},
  {id:"gs5",k:"pt.suj",t:"mc",p:2,q:"«Voltarei antes do Natal.» Classifica o sujeito.",o:["Subentendido","Indeterminado","Simples","Composto"],a:0,x:"É «eu» (a terminação do verbo diz-nos): subentendido."},
  {id:"gs6",k:"pt.suj",t:"mc",p:2,q:"«O banqueiro de Florença recebeu o Cavaleiro.» Classifica o sujeito.",o:["Simples","Composto","Subentendido","Indeterminado"],a:0,x:"Um só núcleo (banqueiro): simples."},

  {id:"gv1",k:"pt.pass",t:"in",p:2,q:"Passa para a passiva, escrevendo só a forma verbal: «Filippo contou duas histórias.» → Duas histórias ___ por Filippo.",ans:["foram contadas"],x:"Pretérito perfeito (contou) → foram + particípio, no feminino plural: foram contadas."},
  {id:"gv2",k:"pt.pass",t:"in",p:2,q:"Passa para a passiva, escrevendo só a forma verbal: «O tutor fecha Vanina em casa.» → Vanina ___ em casa pelo tutor.",ans:["é fechada"],x:"Presente (fecha) → é + particípio no feminino: é fechada."},
  {id:"gv3",k:"pt.pass",t:"mc",p:2,q:"Qual é a frase passiva de «Os marinheiros enterrarão os corpos.»?",o:["Os corpos serão enterrados pelos marinheiros.","Os corpos foram enterrados pelos marinheiros.","Os corpos são enterrados pelos marinheiros.","Os marinheiros serão enterrados pelos corpos."],a:0,x:"Futuro (enterrarão) → serão enterrados."},
  {id:"gv4",k:"pt.pass",t:"in",p:2,q:"Passa para a passiva, escrevendo só a forma verbal: «Cimabue tinha reconhecido o talento.» → O talento ___ por Cimabue.",ans:["tinha sido reconhecido"],x:"Mais-que-perfeito composto → tinha sido + particípio."},
  {id:"gv5",k:"pt.pass",t:"mc",p:2,q:"Qual é a frase ativa de «A cruz foi feita pelos marinheiros.»?",o:["Os marinheiros fizeram a cruz.","Os marinheiros fazem a cruz.","Os marinheiros tinham feito a cruz.","A cruz fez os marinheiros."],a:0,x:"«foi feita» (pretérito perfeito) → «fizeram»."},
  {id:"gv6",k:"pt.pass",t:"in",p:2,q:"Passa para a passiva, escrevendo só a forma verbal: «O Cavaleiro visitava as igrejas.» → As igrejas ___ pelo Cavaleiro.",ans:["eram visitadas"],x:"Pretérito imperfeito (visitava) → eram visitadas."},

  ...[
   ["gc1","«O Cavaleiro queria ficar, <u>porém tinha de partir</u>.»","Adversativa","«porém» = oposição."],
   ["gc2","«Ora chovia, <u>ora nevava</u>.»","Disjuntiva","«ora… ora» = alternância: disjuntiva."],
   ["gc3","«Os barcos já tinham partido, <u>por isso seguiu por terra</u>.»","Conclusiva","«por isso» = conclusão."],
   ["gc4","«Despacha-te, <u>porque o Natal está a chegar</u>.»","Explicativa","«porque» explica a ordem anterior: explicativa."],
   ["gc5","«Ouviu a história <u>e ficou em silêncio</u>.»","Copulativa","«e» = adição: copulativa."],
   ["gc6","«Não comeu <u>nem dormiu</u> durante a viagem.»","Copulativa","«nem» = e não: copulativa."],
   ["gc7","«Giotto era pobre, <u>contudo tinha um enorme talento</u>.»","Adversativa","«contudo» = oposição."],
   ["gc8","«<u>Ou</u> ficas em Veneza <u>ou</u> vens comigo.»","Disjuntiva","«ou… ou» = escolha."],
   ["gc9","«Tinha estudado muito, <u>portanto estava confiante</u>.»","Conclusiva","«portanto» = conclusão."],
   ["gc10","«Não só pintava bem, <u>como também desenhava como ninguém</u>.»","Copulativa","«não só… como também» soma: copulativa."],
   ["gc11","«Leva um casaco, <u>pois está muito frio</u>.»","Explicativa","«pois» no início da oração explica: explicativa."],
   ["gc12","«Vanina sorria, <u>mas estava triste</u>.»","Adversativa","«mas» = oposição."],
  ].map(([id,s,c,x])=>{ const all=["Copulativa","Adversativa","Disjuntiva","Conclusiva","Explicativa"]; return {id,k:"pt.coord",t:"mc",p:2,q:`${s} Classifica a oração coordenada sublinhada.`,o:[c].concat(all.filter(y=>y!==c)),a:0,x}; }),

  ...[
   ["gw1","desconhecido","Derivação por prefixação","des- + conhecido."],
   ["gw2","girassol","Composição (palavra + palavra)","gira + sol."],
   ["gw3","geografia","Composição (com radicais)","geo- + -grafia: dois radicais."],
   ["gw4","tristeza","Derivação por sufixação","triste + -eza."],
   ["gw5","guarda-chuva","Composição (palavra + palavra)","guarda + chuva."],
   ["gw6","reler","Derivação por prefixação","re- + ler."],
   ["gw7","felizmente","Derivação por sufixação","feliz + -mente."],
   ["gw8","hidroavião","Composição (com radicais)","hidro- (radical) + avião."],
  ].map(([id,w,c,x])=>{ const all=["Derivação por prefixação","Derivação por sufixação","Composição (palavra + palavra)","Composição (com radicais)"]; return {id,k:"pt.form",t:"mc",p:1.5,q:`Indica o processo de formação da palavra «${w}».`,o:[c].concat(all.filter(y=>y!==c)),a:0,x}; }),

  [{id:"gj1",k:"pt.coord",t:"mc",p:2,q:"Na frase «O Cavaleiro ficou calado <u>porque</u> estava comovido», a palavra sublinhada é…",o:["uma conjunção","uma preposição","um advérbio","um pronome"],a:0,x:"Liga duas orações: conjunção («porque»)."},
   {id:"gj2",k:"pt.coord",t:"mc",p:2,q:"Em «Lembrou-se <u>deste</u> dia», «deste» é a contração de…",o:["de + este","de + esta","da + este","de + isto"],a:0,x:"Preposição «de» + determinante demonstrativo «este»."}],

  [{id:"go1",k:"pt.ort",t:"ort",p:5,q:"Há 5 palavras mal escritas neste texto. Toca em cada uma e escreve-a corretamente.",txt:"O Cavaleiro partio da Dinamarca na primavéra e prometeu voltar no Natal. Durante a viajem, conheçeu muitas cidades e ouviu histórias que nunca esqueçeu.",wrong:{"partio":"partiu","primavéra":"primavera","viajem":"viagem","conheçeu":"conheceu","esqueçeu":"esqueceu"}},
   {id:"go2",k:"pt.ort",t:"ort",p:5,q:"Há 5 palavras mal escritas neste texto. Toca em cada uma e escreve-a corretamente.",txt:"Os marinheiros contruiram uma cruz e ficaram em silêncio. Ninguem consegio dizer nada, porque todos sentiam uma tristêsa profunda. Depois, regressarão ao navio.",wrong:{"contruiram":"construíram","Ninguem":"Ninguém","consegio":"conseguiu","tristêsa":"tristeza","regressarão":"regressaram"}},
   {id:"go3",k:"pt.ort",t:"ort",p:5,q:"Há 5 palavras mal escritas neste texto. Toca em cada uma e escreve-a corretamente.",txt:"Vanina esperava ansiozamente pelas serenatas. Quando ouvia o alaude, corria à janela e sorria. O tutor, porém, descubriu tudo e proíbiu-a de sair. Os dois apaixonados nunca disistiram.",wrong:{"ansiozamente":"ansiosamente","alaude":"alaúde","descubriu":"descobriu","proíbiu-a":"proibiu-a","disistiram":"desistiram"}}],

  [{id:"gt1",k:"pt.pont",t:"virg",p:5,q:"Faltam 5 vírgulas neste texto. Toca nos espaços onde deve haver vírgula.",txt:"Na manhã seguinte, o Cavaleiro despediu-se do mercador, agradeceu a hospitalidade, montou o cavalo e partiu. Filippo, o trovador, já o esperava em Florença."},
   {id:"gt2",k:"pt.pont",t:"virg",p:5,q:"Faltam 5 vírgulas neste texto. Toca nos espaços onde deve haver vírgula.",txt:"Inês, sabes quem contou a história de Pero Dias? Foi o capitão de um navio. Falou da costa de África, do medo, da luta e da cruz. No fim, todos ficaram comovidos, mas ninguém disse nada."},
   {id:"gt3",k:"pt.pont",t:"virg",p:5,q:"Faltam 5 vírgulas neste texto. Toca nos espaços onde deve haver vírgula.",txt:"Giotto, que era pastor, desenhava nas pedras. Um dia, Cimabue viu o desenho, ficou espantado e levou o rapaz. Em Florença, o jovem aprendeu depressa."}]
  ]
).flat();
const ORD_ENC = ["Vanina e Guidobaldo","Giotto e Cimabue","Dante e Beatriz","Pero Dias"];
const ORDQ = {id:"ord", k:"pt.cav", t:"ord", p:4, q:"Ordena as narrativas de encaixe pela ordem em que o Cavaleiro as ouve (1 a 4).", it:ORD_ENC, x:"Vanina e Guidobaldo (Veneza) → Giotto e Cimabue (Florença) → Dante e Beatriz (Florença) → Pero Dias (Antuérpia). V-F-F-A."};
const EXAMS = {
 A:{nome:"Versão A · Pero Dias",
  texto:{t:"A história de Pero Dias", p:[
   "Naquela noite, em casa do negociante flamengo, em Antuérpia, um dos capitães dos seus navios pediu licença para contar uma história que tinha ouvido a marinheiros portugueses.",
   "— Isto passou-se há muitos anos, na costa de África — começou ele.",
   "Pero Dias fazia parte da tripulação de um navio português que navegava para sul, ao longo de uma costa desconhecida. Um dia, os marinheiros desembarcaram numa praia. Pero Dias afastou-se dos companheiros e, junto às árvores, encontrou um homem africano que o olhava com espanto e desconfiança.",
   "Os dois não falavam a mesma língua. Pero Dias ofereceu-lhe panos e tentou falar com ele, mas os gestos foram mal entendidos. O medo cresceu de um lado e do outro, e o encontro acabou em luta. Quando os marinheiros chegaram, os dois homens estavam mortos, lado a lado, e o sangue de ambos tinha a mesma cor.",
   "Os marinheiros enterraram-nos e, com a lança de um e a espada do outro, fizeram uma cruz entre os dois túmulos.",
   "Quando o capitão se calou, o Cavaleiro ficou muito tempo em silêncio."]},
  g1:[
   {id:"a1",k:"pt.cav",t:"mc",p:2,q:"Quem conta a história de Pero Dias?",o:["Um capitão de um dos navios do negociante flamengo","O próprio Pero Dias","Filippo, o trovador","O mercador veneziano"],a:0,x:"Um capitão do negociante flamengo, em Antuérpia."},
   {id:"a2",k:"pt.cav",t:"mc",p:2,q:"Onde é contada esta história?",o:["Em Antuérpia, em casa do negociante flamengo","Em Veneza, no palácio do mercador","Em Florença, em casa do banqueiro Averardo","Em Génova, no porto"],a:0,x:"Antuérpia, na Flandres."},
   {id:"a3",k:"pt.cav",t:"mc",p:2,q:"Em relação à viagem do Cavaleiro, a história de Pero Dias é…",o:["uma narrativa de encaixe","a narrativa principal","um resumo do narrador","uma carta"],a:0,x:"É contada dentro da narrativa principal por uma personagem: narrativa de encaixe."},
   {id:"a4",k:"pt.cav",t:"vf",p:4,q:"Indica se cada afirmação é verdadeira (V) ou falsa (F), de acordo com o texto.",it:[["Pero Dias e o homem africano falavam a mesma língua.",false],["O medo e a incompreensão levaram à luta.",true],["Os marinheiros enterraram os dois homens longe um do outro.",false],["A cruz foi feita com a lança de um e a espada do outro.",true]],x:"F (não se entendiam) · V · F (cruz entre os dois túmulos) · V."},
   {id:"a5",k:"pt.cav",t:"mc",p:2,q:"A expressão «o sangue de ambos tinha a mesma cor» sugere que…",o:["todos os seres humanos são iguais","os dois homens eram irmãos","a luta foi muito violenta","Pero Dias era o mais forte"],a:0,x:"Símbolo da igualdade entre todos os seres humanos."},
   {id:"a6",k:"pt.cav",t:"mc",p:2,q:"Quem é o narratário desta narrativa de encaixe?",o:["O Cavaleiro, o negociante e os outros ouvintes","Pero Dias","O capitão","Os marinheiros portugueses"],a:0,x:"Narratário = quem ouve a história."},
   {id:"a7",k:"pt.cav",t:"open",p:6,q:"Explica o simbolismo da cruz construída entre os dois túmulos.",m:"A cruz junta a lança de um e a espada do outro: simboliza a igualdade e a fraternidade entre os dois homens, que eram de povos diferentes mas acabaram unidos. Mostra que o medo e a incompreensão separam as pessoas, mas no fundo todos os seres humanos são iguais.",c:"3 pontos: ideia de igualdade/fraternidade entre os dois homens (ou entre todos os seres humanos). 2 pontos: referência à união das armas (lança e espada) ou dos dois povos/culturas. 1 ponto: expressão correta e frase completa."},
   {id:"a8",k:"pt.cav",t:"open",p:5,q:"Porque achas que o Cavaleiro ficou «muito tempo em silêncio» no fim da história? Justifica.",m:"Porque ficou comovido e a refletir sobre a tragédia: dois homens morreram só porque não se conseguiram entender. A história fez-lhe pensar na igualdade entre todos e na importância da comunicação e da confiança.",c:"3 pontos: estado de espírito (comovido, triste, a refletir). 2 pontos: justificação ligada à história (morte inútil por falta de comunicação/medo, igualdade)."},
   ORDQ,
   {id:"a10",k:"pt.cav",t:"mc",p:2,q:"Porque é que o Cavaleiro não regressou por mar a partir de Génova?",o:["Quando chegou, os barcos já tinham partido","O mar estava gelado","Não tinha dinheiro para a viagem","Preferiu visitar a Flandres"],a:0,x:"Chegou a Génova a 26/9 e os barcos já tinham partido."},
   {id:"a11",k:"pt.cav",t:"mc",p:2,q:"Qual destas histórias é contada por Filippo, o trovador?",o:["Dante e Beatriz","Vanina e Guidobaldo","Pero Dias","A viagem a Jerusalém"],a:0,x:"Filippo conta Giotto e Cimabue e Dante e Beatriz, em Florença."},
   {id:"a12",k:"pt.cav",t:"mc",p:2,q:"Que promessa fez o Cavaleiro à família?",o:["Voltar a casa na noite de Natal","Trazer presentes de Veneza","Ficar a viver em Jerusalém","Escrever todas as semanas"],a:0,x:"Prometeu voltar na noite de Natal."}],
  g3:{id:"e",k:"pt.write",t:"esc",p:20,tipo:"Texto narrativo",q:"Imagina que és um dos marinheiros que encontraram Pero Dias e o homem africano. Escreve um texto narrativo, na 1.ª pessoa, a contar o que viste e o que sentiste. Inclui pelo menos uma fala, introduzida por dois pontos e travessão. (120 a 180 palavras)"}},
 B:{nome:"Versão B · Giotto e Cimabue",
  texto:{t:"O pastor que desenhava", p:[
   "Depois do jantar, em casa do banqueiro Averardo, em Florença, Filippo, um trovador amigo da família, contou ao Cavaleiro a história de um pintor famoso.",
   "Muitos anos antes, o pintor Cimabue caminhava pelos campos perto de Florença quando viu um rapaz de uns doze anos a guardar ovelhas. O pastor, sem que ninguém lhe tivesse ensinado, desenhava um carneiro numa pedra, e o desenho parecia vivo.",
   "Cimabue ficou espantado. Percebeu que estava diante de um talento raro e levou o rapaz para Florença, para aprender a pintar com ele.",
   "O rapaz chamava-se Giotto. Trabalhou com dedicação, aprendeu tudo o que o mestre lhe ensinou e tornou-se um grande pintor.",
   "Filippo calou-se, e o Cavaleiro ficou a pensar no que tinha ouvido."]},
  g1:[
   {id:"b1",k:"pt.cav",t:"mc",p:2,q:"Quem conta a história de Giotto e Cimabue?",o:["Filippo, o trovador","O banqueiro Averardo","O mercador veneziano","Um capitão de navio"],a:0,x:"Filippo, amigo do banqueiro Averardo."},
   {id:"b2",k:"pt.cav",t:"mc",p:2,q:"Onde é contada esta história?",o:["Em Florença, em casa do banqueiro Averardo","Em Veneza, no palácio do mercador","Em Antuérpia, em casa do negociante flamengo","Na Dinamarca, na casa do Cavaleiro"],a:0,x:"Florença, depois do jantar em casa de Averardo."},
   {id:"b3",k:"pt.cav",t:"mc",p:2,q:"Nesta narrativa de encaixe, o Cavaleiro é…",o:["o narratário","o narrador","a personagem principal da história contada","o autor"],a:0,x:"Quem ouve a história é o narratário."},
   {id:"b4",k:"pt.cav",t:"vf",p:4,q:"Indica se cada afirmação é verdadeira (V) ou falsa (F), de acordo com o texto.",it:[["Giotto era filho de um pintor.",false],["Quando Cimabue o encontrou, Giotto guardava ovelhas.",true],["Giotto tinha aprendido a desenhar com um mestre.",false],["Cimabue levou Giotto para Florença.",true]],x:"F (era pastor) · V · F (ninguém lhe tinha ensinado) · V."},
   {id:"b5",k:"pt.cav",t:"mc",p:2,q:"Qual é a relação entre Cimabue e Giotto?",o:["Mestre e discípulo","Pai e filho","Rivais","Patrão e criado"],a:0,x:"Cimabue é o mestre que reconhece o talento; Giotto é o discípulo."},
   {id:"b6",k:"pt.cav",t:"mc",p:2,q:"A expressão «o desenho parecia vivo» mostra…",o:["o grande talento natural de Giotto","que o carneiro se mexia","que Cimabue não sabia desenhar","que o desenho era colorido"],a:0,x:"Mostra o talento raro do pastor."},
   {id:"b7",k:"pt.cav",t:"open",p:6,q:"Explica a importância da história de Giotto e Cimabue. Apresenta duas ideias.",m:"Mostra o valor do talento e da dedicação: Giotto tinha um dom, mas teve de trabalhar muito para se tornar um grande pintor. Mostra também a importância de alguém mais experiente (o mestre Cimabue) que reconhece e incentiva o talento dos outros.",c:"3 pontos por cada ideia certa: (1) talento/criatividade e dedicação/trabalho; (2) papel do mestre que reconhece e ajuda a desenvolver o talento."},
   {id:"b8",k:"pt.cav",t:"open",p:5,q:"Que qualidade revela Cimabue nesta história? Justifica com o texto.",m:"Cimabue revela generosidade e capacidade de reconhecer o talento dos outros: ficou espantado com o desenho do pastor e levou-o para Florença para lhe ensinar a pintar.",c:"2 pontos: qualidade adequada (generoso, atento, sabe reconhecer talento, bom mestre). 3 pontos: justificação com o texto (ficou espantado, percebeu o talento, levou-o para Florença para aprender)."},
   ORDQ,
   {id:"b10",k:"pt.cav",t:"mc",p:2,q:"Quem conta a história de Vanina e Guidobaldo?",o:["Um mercador veneziano","Filippo, o trovador","O banqueiro Averardo","Um capitão de navio"],a:0,x:"Em Veneza, o mercador."},
   {id:"b11",k:"pt.cav",t:"mc",p:2,q:"Que obra escreveu Dante, inspirado por Beatriz?",o:["A Divina Comédia","Os Lusíadas","A Odisseia","O Cancioneiro"],a:0,x:"A Divina Comédia: viagem pelo Inferno, Purgatório e Paraíso."},
   {id:"b12",k:"pt.cav",t:"mc",p:2,q:"Como se classifica o narrador da narrativa principal quanto à presença?",o:["Não participante","Participante","Narratário","Personagem secundária"],a:0,x:"Conta de fora: não participante."}],
  g3:{id:"e",k:"pt.write",t:"esc",p:20,tipo:"Texto de opinião",q:"«Ter talento não chega: é preciso trabalho e alguém que nos ajude.» Concordas? Escreve um texto de opinião com introdução, dois argumentos (cada um com um exemplo, da tua vida ou de O Cavaleiro da Dinamarca) e conclusão. (120 a 180 palavras)"}},
 C:{nome:"Versão C · Vanina e Guidobaldo",
  texto:{t:"As serenatas de Veneza", p:[
   "Em Veneza, um rico mercador recebeu o Cavaleiro no seu palácio e, numa noite, contou-lhe uma história de amor.",
   "Vanina era uma jovem que vivia num palácio, sob a guarda do seu tutor, Jacopo Orso, um homem autoritário que queria casá-la com Arrigo.",
   "Todas as noites, um jovem chamado Guidobaldo passava junto ao palácio e tocava alaúde. Vanina esperava ansiosamente por aquelas serenatas e, aos poucos, os dois apaixonaram-se.",
   "Quando descobriu o que se passava, Jacopo Orso fechou Vanina em casa. Mas o amor foi mais forte do que as ordens do tutor e, numa noite, os dois fugiram juntos.",
   "O mercador sorriu no fim da história, e o Cavaleiro agradeceu-lhe."]},
  g1:[
   {id:"c1x",k:"pt.cav",t:"mc",p:2,q:"Quem conta a história de Vanina e Guidobaldo?",o:["Um mercador veneziano","Filippo, o trovador","Um capitão de navio","O negociante flamengo"],a:0,x:"O mercador, em Veneza."},
   {id:"c2x",k:"pt.cav",t:"mc",p:2,q:"Onde é contada esta história?",o:["Em Veneza","Em Florença","Em Antuérpia","Em Génova"],a:0,x:"Veneza: a 1.ª cidade do V-F-F-A."},
   {id:"c3x",k:"pt.cav",t:"mc",p:2,q:"Quem impedia o amor de Vanina e Guidobaldo?",o:["Jacopo Orso, o tutor de Vanina","Arrigo, o irmão de Vanina","O mercador veneziano","O pai de Guidobaldo"],a:0,x:"Jacopo Orso, tutor autoritário."},
   {id:"c4x",k:"pt.cav",t:"vf",p:4,q:"Indica se cada afirmação é verdadeira (V) ou falsa (F), de acordo com o texto.",it:[["Jacopo Orso queria que Vanina casasse com Arrigo.",true],["Guidobaldo aproximou-se de Vanina através de cartas.",false],["Vanina esperava ansiosamente pelas serenatas.",true],["No fim, Vanina aceitou casar com Arrigo.",false]],x:"V · F (tocava alaúde) · V · F (fugiu com Guidobaldo)."},
   {id:"c5x",k:"pt.cav",t:"mc",p:2,q:"No texto, Jacopo Orso é caracterizado como…",o:["autoritário","generoso","divertido","tímido"],a:0,x:"«um homem autoritário»."},
   {id:"c6x",k:"pt.cav",t:"mc",p:2,q:"Esta história transmite sobretudo a ideia de que…",o:["o amor pode vencer os obstáculos","é preciso obedecer sempre ao tutor","a música é perigosa","Veneza é uma cidade rica"],a:0,x:"O amor vence obstáculos."},
   {id:"c7x",k:"pt.cav",t:"open",p:6,q:"Caracteriza Jacopo Orso e Guidobaldo, mostrando o que os opõe.",m:"Jacopo Orso é autoritário e controlador: quer obrigar Vanina a casar com Arrigo e fecha-a em casa. Guidobaldo é romântico e corajoso: conquista Vanina com serenatas ao alaúde e foge com ela. Opõem-se porque um representa a autoridade e a imposição e o outro o amor e a liberdade.",c:"2 pontos: caracterização de Jacopo Orso com justificação. 2 pontos: caracterização de Guidobaldo com justificação. 2 pontos: oposição clara entre os dois (autoridade/imposição × amor/liberdade)."},
   {id:"c8x",k:"pt.cav",t:"open",p:5,q:"Explica o que é uma narrativa de encaixe, usando esta história como exemplo.",m:"Uma narrativa de encaixe é uma história contada dentro da narrativa principal por uma personagem. Por exemplo, durante a viagem do Cavaleiro (narrativa principal), o mercador veneziano conta-lhe a história de Vanina e Guidobaldo: o mercador é o narrador e o Cavaleiro é o narratário.",c:"2 pontos: definição correta (história dentro da história, contada por uma personagem). 3 pontos: exemplo aplicado (mercador = narrador, Cavaleiro = narratário, dentro da viagem)."},
   ORDQ,
   {id:"c10x",k:"pt.cav",t:"mc",p:2,q:"Em que cidade é contada a história de Pero Dias?",o:["Antuérpia","Veneza","Florença","Génova"],a:0,x:"Antuérpia, na Flandres."},
   {id:"c11x",k:"pt.cav",t:"mc",p:2,q:"No início da obra, que árvore simboliza a imortalidade?",o:["O pinheiro, por estar sempre verde","A bétula, por ser branca","O carvalho, por ser forte","A oliveira, por ser antiga"],a:0,x:"O pinheiro."},
   {id:"c12x",k:"pt.cav",t:"mc",p:2,q:"Quando chega o Cavaleiro a casa?",o:["Na noite de Natal","No dia de Ano Novo","Na primavera","No dia de Páscoa"],a:0,x:"Na noite de Natal, como tinha prometido."}],
  g3:{id:"e",k:"pt.write",t:"esc",p:20,tipo:"Carta",q:"Escreve uma carta de Vanina a Guidobaldo, no dia em que o tutor a fechou em casa. Inclui local e data, vocativo (por exemplo, «Querido Guidobaldo,»), o que ela sente e o que deseja, e uma despedida. (120 a 180 palavras)"}}
};
const G2_PLAN = [[q=>q.id.startsWith("gf"),6],[q=>q.id.startsWith("gp"),2],[q=>q.id.startsWith("gs"),2],[q=>q.id.startsWith("gv"),2],[q=>q.id.startsWith("gc"),3],[q=>q.id.startsWith("gj"),1],[q=>q.id.startsWith("gw"),2],[q=>q.t==="ort",1],[q=>q.t==="virg",1]];
const ESC_CRIT = [["tema","Tema e tipo de texto",4],["coerencia","Coerência e informação",3],["estrutura","Estrutura, parágrafos e conectores",4],["sintaxe","Construção das frases",3],["vocabulario","Vocabulário",2],["ortografia","Ortografia",2],["pontuacao","Pontuação",2]];
const MENCAO = p => p>=90?"Muito Bom":p>=70?"Bom":p>=50?"Suficiente":p>=20?"Insuficiente":"Fraco";
const fmtP = n => (Math.round(n*10)/10).toLocaleString("pt-PT");
const strip = w => w.replace(/[.,;:!?«»"()]/g,"").replace(/^—|—$/g,"");
const wordsOf = s => (String(s||"").trim().match(/\S+/g)||[]).length;

function buildExam(ver, dur){
  const E = EXAMS[ver];
  const seen = id => S.items[id] ? 1 : 0;
  const g2 = [];
  G2_PLAN.forEach(([f,n])=>{
    const pool = GPOOL.filter(q=>f(q) && !g2.includes(q));
    const pickd = pool.map(q=>[seen(q.id)*3 + Math.random()*2 - (S.items[q.id] && S.items[q.id].b<=1 ? 2 : 0), q]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1]);
    pickd.forEach(q=>g2.push(q));
  });
  // a gramática do teste não vem por temas arrumados: mistura, mas deixa ortografia e pontuação no fim
  const tail = g2.filter(q=>q.t==="ort"||q.t==="virg"), head = shuffle(g2.filter(q=>!tail.includes(q)));
  const prep = q => { const c = JSON.parse(JSON.stringify(q)); if (c.t==="mc"){ const s = shuffleOpts(c); c.o = s.o; c.a = s.a; } if (c.t==="ord") c.sh = shuffle(c.it.map((_,i)=>i)); return c; };
  const g1 = E.g1.map(prep);
  return {v:2, ver, nome:E.nome, start:Date.now(), dur, deadline:Date.now()+dur*60000, phase:"exam", grp:0,
    groups:[g1, head.concat(tail).map(prep), [prep(E.g3)]], ans:{}, grade:{}, ai:null};
}
let EXV = false, exTimer = null;
function openExamIntro(){ EXV = true; session = null;
  if (S.exam && S.exam.phase==="exam" && Date.now() >= S.exam.deadline) return submitExam(true);
  render(); window.scrollTo(0,0);
  if (S.exam && S.exam.phase==="corr" && S.exam.ai!=="manual") aiCorrect(); }
function examItems(ex){ return ex.groups.flat(); }
function isAnswered(ex, q){ const a = ex.ans[q.id]; if (a===undefined || a===null) return false;
  if (q.t==="vf"||q.t==="ord") return Array.isArray(a) && a.filter(x=>x!==null && x!==undefined && x!=="").length===q.it.length;
  if (q.t==="ort") return Object.keys(a||{}).length>0;
  if (q.t==="virg") return (a||[]).length>0;
  return String(a).trim()!=="" ; }

function renderExam(){
  const ex = S.exam;
  if (!ex) return renderExamIntro();
  if (ex.phase==="exam") return renderExamPaper();
  return renderExamResult();
}
function renderExamIntro(){
  clearInterval(exTimer);
  const done = (S.sims||[]).filter(s=>s.tipo==="teste");
  const last = S.examLast;
  view.innerHTML = `
  <section class="stack"><button class="ghost" id="ex-back" style="align-self:flex-start">← Voltar</button>
   <span class="tag pt"><span class="dot pt"></span>Simulador do teste · quarta, 2 de dezembro</span>
   <h2>Faz o teste como se fosse amanhã</h2>
   <p class="small muted">Perguntas novas, que nunca viste na app, com cotações como no teste a sério. Ninguém te diz se está certo até entregares.</p></section>
  <section class="card stack">
   <h3>Como funciona</h3>
   <ul class="small" style="margin:0;padding-left:20px;display:grid;gap:6px">
    <li><b>Grupo I</b>, Educação literária (35 pontos): um texto sobre <i>O Cavaleiro da Dinamarca</i> e perguntas.</li>
    <li><b>Grupo II</b>, Gramática (45 pontos): funções sintáticas, sujeito, passiva, coordenadas, formação de palavras, ortografia e vírgulas.</li>
    <li><b>Grupo III</b>, Escrita (20 pontos): um texto de 120 a 180 palavras.</li>
    <li>Sem caderno, sem tutor, sem telemóvel ao lado. Podes voltar atrás e mudar respostas até entregares.</li>
    <li>Quando o tempo acaba, o teste é entregue sozinho. No fim tens a nota, a correção de cada pergunta e o texto corrigido.</li></ul>
  </section>
  <section class="card stack"><h3>Tempo</h3><div class="chips" id="ex-dur">${[[90,"90 min (como no teste)"],[60,"60 min (mais apertado)"]].map(([m,l])=>`<button data-d="${m}" aria-pressed="${m===90}">${l}</button>`).join("")}</div></section>
  <section class="stack"><h3>Escolhe a versão</h3>
   ${Object.keys(EXAMS).map(v=>{ const r = done.filter(s=>s.ver===v).slice(-1)[0]; return `<button class="${r?"":"primary"}" data-ver="${v}" style="text-align:left;display:flex;justify-content:space-between;gap:10px;align-items:center"><span>${esc(EXAMS[v].nome)}</span><span class="mono small">${r? "já fizeste: "+r.score+"%" : "nova"}</span></button>`; }).join("")}
   <p class="small muted">Começa por uma versão nova. A gramática muda sempre um pouco, por isso podes repetir.</p>
  </section>
  ${last? `<section class="card stack"><h3>Última correção</h3><p class="small">${esc(last.nome)} · ${esc(fmtDay(last.d||today()))}: <b class="mono">${last.score}%</b> (${esc(MENCAO(last.score))})</p><button id="ex-last">Ver a correção outra vez</button></section>`:""}`;
  let dur = 90;
  $("#ex-back").onclick = ()=>{ EXV = false; render(); };
  view.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{ dur = +b.dataset.d; view.querySelectorAll("[data-d]").forEach(x=>x.setAttribute("aria-pressed", x===b?"true":"false")); });
  view.querySelectorAll("[data-ver]").forEach(b=>b.onclick=()=>{ S.exam = buildExam(b.dataset.ver, dur); save(); renderExam(); window.scrollTo(0,0); });
  const lb = $("#ex-last"); if (lb) lb.onclick = ()=>{ S.exam = Object.assign({}, last, {phase:"review"}); renderExam(); window.scrollTo(0,0); };
}
function qNum(ex, q){ return examItems(ex).indexOf(q)+1; }
function itemHTML(ex, q, n){
  const a = ex.ans[q.id];
  const head = `<div class="row" style="justify-content:space-between;align-items:baseline"><b class="mono">${n}.</b><span class="small muted mono">${fmtP(q.p)} ${q.p===1?"ponto":"pontos"}</span></div><p class="q" style="font-size:1.05rem">${q.q}</p>`;
  let body = "";
  if (q.t==="mc") body = `<div class="opts">${q.o.map((o,i)=>`<button class="opt" data-mc="${i}" aria-pressed="${a===i}">${String.fromCharCode(97+i)}) ${esc(o)}</button>`).join("")}</div>`;
  else if (q.t==="in") body = `<input type="text" data-in autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(a||"")}" placeholder="a tua resposta">`;
  else if (q.t==="vf") body = q.it.map(([s],i)=>`<div class="row" style="justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px dashed var(--line);flex-wrap:nowrap"><span class="small" style="flex:1">${String.fromCharCode(65+i)}. ${esc(s)}</span><span class="chips" style="flex:none">${["V","F"].map(v=>`<button data-vf="${i}" data-v="${v}" aria-pressed="${(a||[])[i]===v}">${v}</button>`).join("")}</span></div>`).join("");
  else if (q.t==="ord") body = q.sh.map((orig,i)=>`<div class="row" style="justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px dashed var(--line);flex-wrap:nowrap"><span class="small" style="flex:1">${esc(q.it[orig])}</span><span class="chips" style="flex:none">${[1,2,3,4].map(v=>`<button data-ord="${i}" data-v="${v}" aria-pressed="${String((a||[])[i])===String(v)}">${v}</button>`).join("")}</span></div>`).join("");
  else if (q.t==="open") body = `<textarea data-in style="min-height:120px" placeholder="Responde com frases completas.">${esc(a||"")}</textarea>`;
  else if (q.t==="esc") body = `<textarea data-in style="min-height:320px" placeholder="Planeia primeiro (3 minutos): início, meio, fim. Depois escreve aqui.">${esc(a||"")}</textarea><p class="small mono" data-wc>${wordsOf(a)} palavras</p>
    <details><summary class="small">Antes de entregar, revê</summary><div><ul class="small" style="margin:0;padding-left:20px">${WRITE_CHECK.map(c=>`<li>${esc(c)}</li>`).join("")}</ul></div></details>`;
  else if (q.t==="ort"){ const tk = q.txt.split(" "); const tap = a||{};
    body = `<p class="ptxt">${tk.map((w,i)=>`<button class="tok" data-tok="${i}" aria-pressed="${tap[i]!==undefined}">${esc(w)}</button>`).join(" ")}</p>
    ${Object.keys(tap).length? `<div class="stack" style="gap:8px">${Object.keys(tap).sort((x,y)=>x-y).map(i=>`<label class="row" style="gap:8px;flex-wrap:nowrap"><span class="small mono" style="flex:none;min-width:30%">${esc(strip(tk[i]))} →</span><input type="text" data-cor="${i}" value="${esc(tap[i]||"")}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="escreve bem"></label>`).join("")}</div>`:`<p class="small muted">Toca numa palavra para a marcar como errada.</p>`}`; }
  else if (q.t==="virg"){ const tk = q.txt.split(" ").map(w=>w.replace(/,$/,"")); const on = a||[];
    body = `<p class="ptxt">${tk.map((w,i)=>esc(w) + (i<tk.length-1? `<button class="gap" data-gap="${i}" aria-pressed="${on.includes(i)}" aria-label="vírgula depois de ${esc(w)}">${on.includes(i)?",":"·"}</button>`:"")).join("")}</p><p class="small muted">Toca outra vez para tirar a vírgula.</p>`; }
  return head + body;
}
function bindItem(card, ex, q){
  const set = v => { ex.ans[q.id] = v; save(); updExCount(); };
  card.querySelectorAll("[data-mc]").forEach(b=>b.onclick=()=>{ set(+b.dataset.mc); card.querySelectorAll("[data-mc]").forEach(x=>x.setAttribute("aria-pressed", x===b?"true":"false")); });
  const inp = card.querySelector("[data-in]"); if (inp) inp.addEventListener("input",()=>{ set(inp.value); const wc = card.querySelector("[data-wc]"); if (wc) wc.textContent = wordsOf(inp.value)+" palavras"; });
  card.querySelectorAll("[data-vf]").forEach(b=>b.onclick=()=>{ const arr = (ex.ans[q.id]||[]).slice(); arr[+b.dataset.vf] = b.dataset.v; set(arr); card.querySelectorAll(`[data-vf="${b.dataset.vf}"]`).forEach(x=>x.setAttribute("aria-pressed", x===b?"true":"false")); });
  card.querySelectorAll("[data-ord]").forEach(b=>b.onclick=()=>{ const arr = (ex.ans[q.id]||[]).slice(); arr[+b.dataset.ord] = +b.dataset.v; set(arr); card.querySelectorAll(`[data-ord="${b.dataset.ord}"]`).forEach(x=>x.setAttribute("aria-pressed", x===b?"true":"false")); });
  const redo = ()=>{ card.innerHTML = itemHTML(ex, q, qNum(ex,q)); bindItem(card, ex, q); };
  card.querySelectorAll("[data-tok]").forEach(b=>b.onclick=()=>{ const m = Object.assign({}, ex.ans[q.id]||{}); const i = b.dataset.tok; if (m[i]!==undefined) delete m[i]; else m[i] = ""; set(m); redo(); const f = card.querySelector(`[data-cor="${i}"]`); if (f) f.focus(); });
  card.querySelectorAll("[data-cor]").forEach(f=>f.addEventListener("input",()=>{ const m = Object.assign({}, ex.ans[q.id]||{}); m[f.dataset.cor] = f.value; set(m); }));
  card.querySelectorAll("[data-gap]").forEach(b=>b.onclick=()=>{ const i = +b.dataset.gap; let arr = (ex.ans[q.id]||[]).slice(); arr = arr.includes(i)? arr.filter(x=>x!==i) : arr.concat(i); set(arr); b.setAttribute("aria-pressed", arr.includes(i)?"true":"false"); b.textContent = arr.includes(i)?",":"·"; });
}
function updExCount(){ const ex = S.exam; const el = $("#ex-count"); if (!el || !ex) return; const all = examItems(ex); el.textContent = all.filter(q=>isAnswered(ex,q)).length+"/"+all.length+" respondidas"; }
function exTick(){ const ex = S.exam; const el = $("#ex-timer"); if (!ex || ex.phase!=="exam"){ clearInterval(exTimer); return; }
  const left = Math.max(0, ex.deadline - Date.now());
  if (el){ el.textContent = Math.floor(left/60000)+":"+String(Math.floor(left%60000/1000)).padStart(2,"0"); el.style.color = left<10*60000? "var(--bad)" : ""; }
  if (left<=0){ clearInterval(exTimer); submitExam(true); } }
const GRP = [["Grupo I","Educação literária"],["Grupo II","Gramática"],["Grupo III","Escrita"]];
function renderExamPaper(){
  const ex = S.exam; const g = ex.grp||0; const E = EXAMS[ex.ver];
  const base = ex.groups.slice(0,g).reduce((a,x)=>a+x.length,0);
  view.innerHTML = `
  <section class="exhead stack" style="gap:8px">
   <div class="row" style="justify-content:space-between"><span class="tag pt">${esc(ex.nome)}</span><span class="mono" style="font-size:1.3rem;font-weight:700" id="ex-timer"></span></div>
   <div class="chips">${GRP.map(([n],i)=>`<button data-g="${i}" aria-pressed="${i===g}">${n}</button>`).join("")}<span class="small muted mono" id="ex-count" style="align-self:center"></span></div>
  </section>
  <section class="stack"><h2>${GRP[g][0]} · ${GRP[g][1]}</h2>
  ${g===0? `<article class="card stack passage"><p class="eyebrow">Lê o texto com atenção</p><h3>${esc(E.texto.t)}</h3>${E.texto.p.map(p=>`<p>${esc(p)}</p>`).join("")}<p class="small muted">Texto adaptado de <i>O Cavaleiro da Dinamarca</i>, de Sophia de Mello Breyner Andresen (resumo escrito para este simulador).</p></article><p class="small muted">As perguntas 9 a 12 são sobre a obra toda.</p>`:""}
  ${g===1? `<p class="small muted">Lê cada frase duas vezes. Usa sempre o nome completo da função.</p>`:""}
  </section>
  ${ex.groups[g].map((q,i)=>`<section class="card stack exq" data-q="${esc(q.id)}">${itemHTML(ex,q,base+i+1)}</section>`).join("")}
  <section class="stack">
   <div class="row">${g>0? `<button id="ex-prev">← ${GRP[g-1][0]}</button>`:""}${g<2? `<button class="primary" id="ex-next" style="flex:1">${GRP[g+1][0]} →</button>`:`<button class="primary" id="ex-end" style="flex:1">Entregar o teste</button>`}</div>
   <div id="ex-confirm"></div>
   <button class="ghost small" id="ex-leave">Sair (o teste fica guardado e o tempo continua a contar)</button>
  </section>`;
  ex.groups[g].forEach(q=>{ const card = view.querySelector(`[data-q="${CSS.escape(q.id)}"]`); if (card) bindItem(card, ex, q); });
  const go = n => { ex.grp = n; save(); renderExamPaper(); window.scrollTo(0,0); };
  view.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>go(+b.dataset.g));
  const pv = $("#ex-prev"); if (pv) pv.onclick = ()=>go(g-1);
  const nx = $("#ex-next"); if (nx) nx.onclick = ()=>go(g+1);
  const en = $("#ex-end"); if (en) en.onclick = ()=>{ const miss = examItems(ex).filter(q=>!isAnswered(ex,q)); const left = Math.max(0, Math.round((ex.deadline-Date.now())/60000));
    $("#ex-confirm").innerHTML = `<div class="card stack" style="border-color:var(--accent)"><p><b>Entregar agora?</b></p><p class="small">${miss.length? `Ainda tens <b>${miss.length}</b> ${miss.length===1?"pergunta":"perguntas"} sem resposta (n.º ${miss.map(q=>qNum(ex,q)).join(", ")}).` : "Respondeste a tudo."} Faltam ${left} minutos. No teste a sério, usa o tempo que sobra para reler.</p><div class="row"><button id="ex-no">Ainda não, vou rever</button><button class="primary" id="ex-yes">Entregar</button></div></div>`;
    $("#ex-no").onclick = ()=>{ $("#ex-confirm").innerHTML = ""; }; $("#ex-yes").onclick = ()=>submitExam(false); };
  $("#ex-leave").onclick = ()=>{ EXV = false; clearInterval(exTimer); render(); };
  updExCount(); clearInterval(exTimer); exTick(); exTimer = setInterval(exTick, 1000);
}

/* ---------- correção ---------- */
function gradeAuto(q, a){
  if (q.t==="mc") return a===q.a? q.p : 0;
  if (q.t==="in") return (a && check(a, q.ans))? q.p : 0;
  if (q.t==="vf"){ const n = q.it.filter(([,v],i)=>(a||[])[i]===(v?"V":"F")).length; return n*q.p/q.it.length; }
  if (q.t==="ord"){ const n = q.sh.filter((orig,i)=>Number((a||[])[i])-1===orig).length; return n*q.p/q.it.length; }
  if (q.t==="ort"){ const tk = q.txt.split(" "); const wrongIdx = tk.map((w,i)=>q.wrong[strip(w)]!==undefined? i : -1).filter(i=>i>=0); const tap = a||{}; let raw = 0;
    wrongIdx.forEach(i=>{ if (tap[i]!==undefined){ raw += strip(String(tap[i])).trim().toLowerCase()===q.wrong[strip(tk[i])].toLowerCase()? 1 : 0.5; } });
    Object.keys(tap).forEach(i=>{ if (!wrongIdx.includes(+i)) raw -= 0.5; });
    return Math.max(0, Math.min(wrongIdx.length, raw))*q.p/wrongIdx.length; }
  if (q.t==="virg"){ const tk = q.txt.split(" "); const want = tk.map((w,i)=>/,$/.test(w)? i : -1).filter(i=>i>=0); const on = a||[];
    const raw = on.filter(i=>want.includes(i)).length - on.filter(i=>!want.includes(i)).length; return Math.max(0, raw)*q.p/want.length; }
  return null;
}
function submitExam(timeUp){
  const ex = S.exam; if (!ex || ex.phase!=="exam") return;
  clearInterval(exTimer);
  ex.end = Math.min(Date.now(), ex.deadline); ex.timeUp = !!timeUp; ex.phase = "corr"; ex.d = today();
  examItems(ex).forEach(q=>{ const g = gradeAuto(q, ex.ans[q.id]); if (g!==null) ex.grade[q.id] = g; });
  save(); EXV = true; session = null; renderExam(); window.scrollTo(0,0);
  if (timeUp) toast("⏰ <b>Acabou o tempo</b><br>O teste foi entregue.", true);
  aiCorrect();
}
function pendingIds(ex){ return examItems(ex).filter(q=>(q.t==="open"||q.t==="esc") && ex.grade[q.id]===undefined).map(q=>q.id); }
async function aiCorrect(){
  const ex = S.exam; if (!ex || ex.phase!=="corr") return;
  const opens = examItems(ex).filter(q=>q.t==="open"), esc_ = examItems(ex).find(q=>q.t==="esc");
  // em branco não precisa do Claude
  opens.forEach(q=>{ if (!String(ex.ans[q.id]||"").trim()) { ex.grade[q.id] = 0; ex.fb = ex.fb||{}; ex.fb[q.id] = "Ficou em branco."; } });
  if (esc_ && !String(ex.ans[esc_.id]||"").trim()){ ex.grade[esc_.id] = 0; ex.esc = {criterios:{}, total:0, positivo:"", melhorar:"O texto ficou em branco. No teste, escreve sempre: mesmo um texto curto vale pontos.", erros:[]}; }
  if (!pendingIds(ex).length) return finalizeExam();
  if (!SAMPLE){ ex.ai = "manual"; save(); return renderExam(); }
  ex.ai = "busy"; save(); renderExam();
  const E = EXAMS[ex.ver];
  const po = opens.filter(q=>ex.grade[q.id]===undefined);
  const needEsc = esc_ && ex.grade[esc_.id]===undefined;
  const prompt = `És professor de Português do 7.º ano numa escola em Portugal e estás a corrigir um teste de uma aluna do 7.º ano. Corrige com o rigor de um teste real, mas escreve os comentários de forma simpática e clara para ela, em português de Portugal. Responde APENAS com um objeto JSON válido, sem mais nada.

Texto do Grupo I (resumo adaptado de «O Cavaleiro da Dinamarca»): ${E.texto.p.join(" ")}

${po.length? "RESPOSTAS ABERTAS (Grupo I):\n"+po.map(q=>`[${q.id}] Pergunta: ${txt(q.q)} (cotação: ${q.p} pontos)\nCritérios: ${q.c}\nResposta modelo: ${q.m}\nResposta da aluna: «${String(ex.ans[q.id]).slice(0,1500)}»`).join("\n\n") : ""}

${needEsc? `TEXTO (Grupo III, 20 pontos). Tipo: ${esc_.tipo}. Enunciado: ${esc_.q}
Número de palavras: ${wordsOf(ex.ans[esc_.id])}.
Grelha: tema e tipo de texto 0-4; coerência e informação 0-3; estrutura, parágrafos e conectores 0-4; construção das frases (morfologia e sintaxe) 0-3; vocabulário 0-2; ortografia 0-2 (desconta pelos erros); pontuação 0-2 (vírgulas, falas com dois pontos e travessão quando pedidas).
Fora dos limites (menos de 120 ou mais de 180 palavras): desconta 1 ponto no total. Menos de 60 palavras: máximo 8 pontos no total.
Texto da aluna:
«${String(ex.ans[esc_.id]).slice(0,4000)}»` : ""}

Formato do JSON:
{"abertas":[{"id":"<id>","pontos":<número, pode ter 0.5>,"comentario":"<1 a 2 frases: o que está bem e o que faltou para a cotação toda>"}],
 "escrita":${needEsc? `{"criterios":{"tema":n,"coerencia":n,"estrutura":n,"sintaxe":n,"vocabulario":n,"ortografia":n,"pontuacao":n},"total":<número de 0 a 20>,"positivo":"<o que está bem, 1 frase>","melhorar":"<as 2 coisas mais importantes a melhorar, concretas>","erros":[{"errado":"<excerto exato do texto>","certo":"<correção>","tipo":"ortografia|pontuação|gramática|vocabulário"}]}` : "null"}}
Na lista de erros põe todos os erros de ortografia e de pontuação que encontrares (até 12), copiando o excerto exato.`;
  try {
    const res = await SAMPLE([{role:"user", content:prompt}], {modelTier:"default", cache:false});
    const t = String(res && res.text || ""); const j = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}")+1));
    ex.fb = ex.fb||{};
    (j.abertas||[]).forEach(r=>{ const q = po.find(x=>x.id===r.id); if (!q) return; const v = Math.max(0, Math.min(q.p, Math.round(2*Number(r.pontos||0))/2)); ex.grade[q.id] = v; ex.fb[q.id] = String(r.comentario||"").slice(0,500); });
    if (needEsc && j.escrita){ const w = j.escrita; const cr = {}; ESC_CRIT.forEach(([k,,mx])=>{ cr[k] = Math.max(0, Math.min(mx, Number((w.criterios||{})[k]||0))); });
      const tot = Math.max(0, Math.min(20, Number(w.total!==undefined? w.total : Object.values(cr).reduce((a,b)=>a+b,0))));
      ex.grade[esc_.id] = Math.round(2*tot)/2; ex.esc = {criterios:cr, total:ex.grade[esc_.id], positivo:String(w.positivo||"").slice(0,400), melhorar:String(w.melhorar||"").slice(0,600), erros:(Array.isArray(w.erros)? w.erros:[]).slice(0,12).map(e=>({errado:String(e.errado||"").slice(0,120), certo:String(e.certo||"").slice(0,120), tipo:String(e.tipo||"").slice(0,20)}))}; }
    if (pendingIds(ex).length) throw new Error("incompleto");
    ex.ai = "ok"; finalizeExam();
  } catch(e){
    ex.ai = "manual"; ex.aiErr = (e && e.code==="not_granted")? "Para o Claude corrigir, tens de aceitar o pedido da app. Por agora, corrige tu com a grelha." : "O Claude não conseguiu corrigir agora. Corrige tu com a grelha (ou tenta outra vez).";
    save(); if (EXV) renderExam();
  }
}
function finalizeExam(){
  const ex = S.exam; if (!ex || ex.phase==="done") return;
  const all = examItems(ex);
  const gp = ex.groups.map(g=>[g.reduce((a,q)=>a+(ex.grade[q.id]||0),0), g.reduce((a,q)=>a+q.p,0)]);
  const tot = gp.reduce((a,x)=>a+x[0],0), max = gp.reduce((a,x)=>a+x[1],0);
  const score = Math.round(100*tot/max);
  ex.phase = "done"; ex.score = score; ex.gp = gp;
  // registo para a repetição espaçada, o domínio por tema e o cockpit
  all.forEach(q=>{ if (q.t==="esc") return; const ok = (ex.grade[q.id]||0) >= q.p - 1e-9 || (q.t==="open" && (ex.grade[q.id]||0) >= .75*q.p);
    record(q.id, q.k, ok, "talvez");
    if (!ok) S.errors.push({d:today(), k:q.k, q:txt(q.q).slice(0,160), type:null, conf:"talvez", src:"simulador"}); });
  const e = all.find(q=>q.t==="esc");
  if (e){ S.log.push({d:today(), t:Date.now(), id:"write", k:"pt.write", ok:(ex.grade[e.id]||0)>=14, words:wordsOf(ex.ans[e.id]), pts:ex.grade[e.id]||0}); if (wordsOf(ex.ans[e.id])>=60) award("write"); }
  const falhas = {}; all.forEach(q=>{ if ((ex.grade[q.id]||0) < q.p-1e-9) falhas[q.k] = (falhas[q.k]||0) + 1; });
  S.sims.push({d:today(), t:Date.now(), score, n:all.length, tipo:"teste", ver:ex.ver, dur:ex.dur, min:Math.max(1,Math.round((ex.end-ex.start)/60000)), timeUp:ex.timeUp, ia:ex.ai==="ok",
    g:gp.map(x=>[Math.round(x[0]*10)/10, x[1]]), escrita: e? {pts:ex.grade[e.id]||0, palavras:wordsOf(ex.ans[e.id]), melhorar:(ex.esc||{}).melhorar||""} : null, falhas,
    erradas: all.filter(q=>(ex.grade[q.id]||0) < q.p-1e-9).map(q=>`${qNum(ex,q)}. ${(SKILLS[q.k]||{n:"Escrita"}).n}: ${txt(q.q).slice(0,90)} (${fmtP(ex.grade[q.id]||0)}/${fmtP(q.p)})`).slice(0,20)});
  if (score>=95) award("sim95");
  gainXP(score>=90? 120 : 80, true);
  const m = S.mission[today()] || (S.mission[today()] = {}); if (!m["pt-teste"]){ m["pt-teste"] = true; gainXP(20, true); award("m1"); const ms = missionFor(today()); if (ms.every(x=>m[x.k]) && !m._all){ m._all = true; gainXP(50, true); award("mall"); } }
  S.examLast = JSON.parse(JSON.stringify(ex));
  save(); if (EXV) renderExam();
  setTimeout(pushDb, 300);
}
function answerText(q, a){
  if (q.t==="mc") return a===undefined? "(sem resposta)" : q.o[a];
  if (q.t==="vf") return q.it.map((_,i)=>String.fromCharCode(65+i)+" "+((a||[])[i]||"–")).join(" · ");
  if (q.t==="ord") return q.sh.map((orig,i)=>`${(a||[])[i]||"–"} ${q.it[orig]}`).join(" · ");
  if (q.t==="ort"){ const tk=q.txt.split(" "); const k=Object.keys(a||{}); return k.length? k.map(i=>`${strip(tk[i])} → ${(a||{})[i]||"?"}`).join(" · ") : "(nada marcado)"; }
  if (q.t==="virg"){ const tk=q.txt.split(" ").map(w=>w.replace(/,$/,"")); const on=a||[]; return tk.map((w,i)=>w+(on.includes(i)?",":"")).join(" "); }
  return String(a||"").trim() || "(sem resposta)";
}
function solutionHTML(q){
  if (q.t==="mc") return `Resposta certa: <b>${esc(q.o[q.a])}</b>. ${q.x}`;
  if (q.t==="in") return `Resposta certa: <b>${esc(q.ans[0])}</b>. ${q.x}`;
  if (q.t==="vf") return q.it.map(([s,v],i)=>`${String.fromCharCode(65+i)} <b>${v?"V":"F"}</b>`).join(" · ")+". "+esc(q.x);
  if (q.t==="ord") return esc(q.x);
  if (q.t==="ort"){ return "Palavras erradas: "+Object.entries(q.wrong).map(([w,c])=>`${esc(w)} → <b>${esc(c)}</b>`).join(" · "); }
  if (q.t==="virg") return "Pontuação certa: «"+esc(q.txt)+"»";
  if (q.t==="open") return `<b>Resposta modelo:</b> ${esc(q.m)}<br><span class="muted">Critérios: ${esc(q.c)}</span>`;
  return "";
}
function renderExamResult(){
  clearInterval(exTimer);
  const ex = S.exam; const all = examItems(ex); const done = ex.phase==="done"||ex.phase==="review";
  const gp = ex.groups.map(g=>[g.reduce((a,q)=>a+(ex.grade[q.id]||0),0), g.reduce((a,q)=>a+q.p,0)]);
  const tot = gp.reduce((a,x)=>a+x[0],0);
  const pend = pendingIds(ex);
  const e = all.find(q=>q.t==="esc");
  const mins = Math.max(1, Math.round(((ex.end||Date.now())-ex.start)/60000));
  const wrongSk = {}; all.forEach(q=>{ if (q.t!=="esc" && ex.grade[q.id]!==undefined && ex.grade[q.id] < q.p-1e-9) wrongSk[q.k]=(wrongSk[q.k]||0)+1; });
  const weakList = Object.entries(wrongSk).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`${SKILLS[k]? SKILLS[k].n : k} (${n})`);
  const score = done? ex.score : null;
  const msg = score===null? "" : score>=95? "Pronta para os 100%. Amanhã é só confirmar com calma." : score>=85? "Muito perto. Os pontos que faltam estão listados em baixo: é só treiná-los hoje." : score>=70? "Bom, mas ainda há pontos fáceis a fugir. Treina os erros e faz outra versão mais logo." : "Ainda há matéria a consolidar. Treina os erros agora, pede ajuda ao tutor nos temas fracos e repete outra versão.";
  view.innerHTML = `
  <section class="card stack pop" style="text-align:center;align-items:center">
   <span class="tag pt">${esc(ex.nome)} · ${mins} min${ex.timeUp?" · acabou o tempo":""}</span>
   ${done? `<div class="big">${score}%</div><p><b>${MENCAO(score)}</b> · ${fmtP(tot)} em 100 pontos</p><p class="muted">${msg}</p>` : `<div class="big">${fmtP(tot)}</div><p class="muted">pontos já corrigidos. ${ex.ai==="busy"? "O Claude está a corrigir as respostas abertas e o texto…" : "Falta corrigir as respostas abertas e o texto."}</p>${ex.ai==="busy"? `<p class="muted typing">A corrigir<span>.</span><span>.</span><span>.</span></p>`:""}`}
  </section>
  <section class="card stack"><h3>Por grupo</h3>${GRP.map(([n,d],i)=>{ const [a,b]=gp[i]; const pc = b? Math.round(100*a/b):0; return `<div class="meter"><span class="small" style="min-width:76px"><b>${n}</b></span><div><div class="small">${d}</div><div class="bar"><i style="width:${pc}%;background:${pc>=90?"var(--ok)":"var(--pt)"}"></i></div></div><span class="mono small">${fmtP(a)}/${b}</span></div>`; }).join("")}
   ${weakList.length? `<p class="small">Onde perdeste pontos: <b>${esc(weakList.join(", "))}</b>.</p>`:""}
   ${done? `<div class="row"><button class="primary" id="ex-train" style="flex:1">Treinar os erros agora</button><button id="ex-home">Voltar</button></div>`:""}
  </section>
  ${ex.ai==="manual" && pend.length? manualHTML(ex) : ""}
  ${e && ex.esc? `<section class="card stack" style="border-color:var(--accent)"><h3>O teu texto · ${fmtP(ex.grade[e.id]||0)}/20</h3>
    ${Object.keys(ex.esc.criterios||{}).length? ESC_CRIT.map(([k,n,mx])=>`<div class="row small" style="justify-content:space-between;border-bottom:1px dashed var(--line);padding:4px 0"><span>${n}</span><span class="mono">${fmtP(ex.esc.criterios[k]||0)}/${mx}</span></div>`).join(""):""}
    ${ex.esc.positivo? `<p class="small"><b>Está bem:</b> ${esc(ex.esc.positivo)}</p>`:""}
    ${ex.esc.melhorar? `<p class="small"><b>A melhorar:</b> ${esc(ex.esc.melhorar)}</p>`:""}
    ${(ex.esc.erros||[]).length? `<div class="tbl notes"><table><tr><th>Escreveste</th><th>Correto</th><th></th></tr>${ex.esc.erros.map(x=>`<tr><td>${esc(x.errado)}</td><td><b>${esc(x.certo)}</b></td><td class="small muted">${esc(x.tipo)}</td></tr>`).join("")}</table></div>`:""}
    <details><summary class="small">Ver o teu texto (${wordsOf(ex.ans[e.id])} palavras)</summary><div><p class="small" style="white-space:pre-wrap">${esc(ex.ans[e.id]||"")}</p></div></details></section>`:""}
  <section class="stack"><h3>Correção pergunta a pergunta</h3>
   ${all.filter(q=>q.t!=="esc").map(q=>{ const g = ex.grade[q.id]; const full = g!==undefined && g>=q.p-1e-9; const col = g===undefined? "var(--line)" : full? "var(--ok)" : g>0? "var(--ma)" : "var(--bad)";
     return `<details class="card" style="padding:0;border-left:5px solid ${col}" ${!full && g!==undefined && done? "open":""}><summary class="small"><span class="mono">${qNum(ex,q)}.</span> ${esc(txt(q.q).slice(0,80))}${txt(q.q).length>80?"…":""} <span class="mono" style="float:right">${g===undefined?"…":fmtP(g)}/${fmtP(q.p)}</span></summary>
      <div class="stack small"><p><b>A tua resposta:</b> ${esc(answerText(q, ex.ans[q.id]))}</p>${(ex.fb||{})[q.id]? `<p class="fb ${full?"ok":"no"}">${esc(ex.fb[q.id])}</p>`:""}<p>${solutionHTML(q)}</p></div></details>`; }).join("")}
  </section>`;
  const h = $("#ex-home"); if (h) h.onclick = ()=>{ if (ex.phase==="review"||ex.phase==="done") S.exam = null; save(); EXV = false; setTab("hoje"); };
  const tr = $("#ex-train"); if (tr) tr.onclick = ()=>{
    const redo = all.filter(q=>(q.t==="mc"||q.t==="in") && (ex.grade[q.id]||0) < q.p-1e-9).map(q=>Object.assign({}, q, q.t==="mc"? shuffleOpts(q):{}));
    const sk = Object.keys(wrongSk).filter(k=>SKILLS[k] && SKILLS[k].s==="pt");
    const extra = buildPT(Math.max(4, 14-redo.length), sk.length? sk : null);
    S.exam = null; save(); EXV = false;
    startSession("Erros do simulador","pt", redo.concat(extra)); session.mission = "pt-weak"; };
  if (ex.ai==="manual" && pend.length) bindManual(ex);
}
function manualHTML(ex){
  const all = examItems(ex); const opens = all.filter(q=>q.t==="open" && ex.grade[q.id]===undefined); const e = all.find(q=>q.t==="esc" && ex.grade[q.id]===undefined);
  return `<section class="card stack" style="border-color:var(--ma)"><h3>Corrige tu (com honestidade)</h3>
   <p class="small">${esc(ex.aiErr||"O Claude não está disponível aqui.")} ${SAMPLE? `<button id="ex-retry" class="small" style="min-height:36px;padding:4px 12px">Tentar com o Claude outra vez</button>`:""}</p>
   ${opens.map(q=>`<div class="stack" style="gap:6px;padding:8px 0;border-bottom:1px dashed var(--line)"><b class="small">${qNum(ex,q)}. ${esc(txt(q.q))} (${q.p} pontos)</b><p class="small"><b>A tua resposta:</b> ${esc(ex.ans[q.id]||"")}</p><p class="small muted"><b>Modelo:</b> ${esc(q.m)}<br>${esc(q.c)}</p>
     <div class="chips">${[0, q.p/2, q.p].map(v=>`<button data-man="${esc(q.id)}" data-v="${v}">${v===0?"Não tem":v===q.p?"Tem tudo":"Tem metade"} (${fmtP(v)})</button>`).join("")}</div></div>`).join("")}
   ${e? `<div class="stack" style="gap:6px"><b class="small">Texto (20 pontos): dá a ti própria a pontuação de cada critério</b>${ESC_CRIT.map(([k,n,mx])=>`<div class="row small" style="justify-content:space-between"><span>${n}</span><span class="chips">${Array.from({length:mx+1},(_,v)=>`<button data-crit="${k}" data-v="${v}">${v}</button>`).join("")}</span></div>`).join("")}</div>`:""}
   <button class="primary" id="ex-mandone">Calcular a nota</button><p class="small muted" id="ex-manmsg"></p></section>`;
}
function bindManual(ex){
  const man = {}, crit = {};
  view.querySelectorAll("[data-man]").forEach(b=>b.onclick=()=>{ man[b.dataset.man] = +b.dataset.v; view.querySelectorAll(`[data-man="${CSS.escape(b.dataset.man)}"]`).forEach(x=>x.setAttribute("aria-pressed", x===b?"true":"false")); });
  view.querySelectorAll("[data-crit]").forEach(b=>b.onclick=()=>{ crit[b.dataset.crit] = +b.dataset.v; view.querySelectorAll(`[data-crit="${b.dataset.crit}"]`).forEach(x=>x.setAttribute("aria-pressed", x===b?"true":"false")); });
  const rt = $("#ex-retry"); if (rt) rt.onclick = ()=>aiCorrect();
  $("#ex-mandone").onclick = ()=>{
    const all = examItems(ex); const opens = all.filter(q=>q.t==="open" && ex.grade[q.id]===undefined); const e = all.find(q=>q.t==="esc" && ex.grade[q.id]===undefined);
    if (opens.some(q=>man[q.id]===undefined) || (e && ESC_CRIT.some(([k])=>crit[k]===undefined))){ $("#ex-manmsg").textContent = "Falta pontuar algumas respostas."; return; }
    opens.forEach(q=>{ ex.grade[q.id] = man[q.id]; });
    if (e){ let t = ESC_CRIT.reduce((a,[k])=>a+crit[k],0); const w = wordsOf(ex.ans[e.id]); if (w<120||w>180) t = Math.max(0,t-1); if (w<60) t = Math.min(t,8); ex.grade[e.id] = t; ex.esc = {criterios:crit, total:t, positivo:"", melhorar:"Autocorreção. Para teres correção a sério do texto, pede ao tutor: «Corrige o meu texto».", erros:[]}; }
    ex.ai = "self"; finalizeExam(); };
}

/* ---------- ecrã de sessão ---------- */
let answered = false, lastOk = false, conf = null;
function renderSession(){
  const s = session; const q = s.list[s.i];
  if (!q) return finishSession();
  answered = false; conf = null;
  const sCol = s.subj;
  const timer = s.deadline? `<span class="mono small" id="timer"></span>` : "";
  let body = "";
  if (q.t==="card"){
    body = `<p class="q">${q.q}</p><p class="small muted">Diz a resposta em voz alta (ou escreve num papel). Depois vê se acertaste.</p>
    <button class="primary" id="reveal">Ver resposta</button><div id="cardback" class="hide stack"><div class="fb ok small">${q.x}</div>
    <p class="small">Como correu?</p><div class="grid2"><button data-self="0">Não sabia</button><button data-self="0.5">Mais ou menos</button><button data-self="1" class="primary">Sabia tudo</button></div></div>`;
  } else if (q.t==="trap"){
    body = `<p class="q">${esc(q.q)}</p><div class="speak"><button class="play" id="play">▶ Ouvir</button><span class="small muted" id="plays">pode ouvir 2 vezes</span></div>
    <div class="opts">${q.o.map((o,i)=>`<button class="opt" data-o="${i}">${String.fromCharCode(65+i)}. ${esc(o)}</button>`).join("")}</div>`;
  } else if (q.say){
    body = `<p class="q">${q.q}</p><div class="speak"><button class="play" id="play">▶ Ouvir</button><span class="small muted" id="plays">pode ouvir 2 vezes</span></div>
    <input type="text" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="${q.input==="num"?"numeric":"text"}" placeholder="a tua resposta"><button class="primary" id="go">Confirmar</button>`;
  } else if (q.t==="mc" || q.input==="mc"){
    body = `<p class="q">${q.q}</p><div class="opts">${q.o.map((o,i)=>`<button class="opt" data-o="${i}">${esc(o)}</button>`).join("")}</div>`;
  } else {
    body = `<p class="q">${q.q}</p><input type="text" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="${q.input==="num"?"text":"text"}" placeholder="a tua resposta"><button class="primary" id="go">Confirmar</button>`;
  }
  view.innerHTML = `
  <section class="stack"><div class="row" style="justify-content:space-between"><button class="ghost" id="quit">← Sair</button><span class="tag ${sCol}">${esc(s.title)}</span>${timer}</div>
  <div class="progress"><i style="width:${100*s.i/s.list.length}%"></i></div><p class="small muted mono">${s.i+1} de ${s.list.length} · ${SKILLS[q.k]?SKILLS[q.k].n:""}</p></section>
  <section class="card stack pop" id="qcard">${body}
  ${q.t!=="card"?`<div class="stack" id="confbox"><p class="small muted">Antes de responder: tens a certeza?</p><div class="chips" id="conf"><button data-c="certa">Tenho a certeza</button><button data-c="talvez">Acho que sim</button><button data-c="chute">Estou a adivinhar</button></div></div>`:""}
  <div id="after" class="stack"></div></section>`;
  { const _cb=$("#confbox"), _q=view.querySelector("#qcard .q"); if (_cb && _q) _q.after(_cb); }
  $("#quit").onclick = ()=>{ session=null; render(); };
  view.querySelectorAll("#conf button").forEach(b=>b.addEventListener("click",()=>{ conf=b.dataset.c; view.querySelectorAll("#conf button").forEach(x=>x.setAttribute("aria-pressed", x===b?"true":"false")); }));
  if (s.deadline) tick();
  const inpF = $("#inp"); if (inpF && q.k && q.k.startsWith("fr.")){ const ch = document.createElement("div"); ch.className = "chips"; ch.innerHTML = ["é","è","ê","à","ç","û","ô"].map(c=>`<button data-acc="${c}" aria-label="inserir ${c}">${c}</button>`).join(""); inpF.after(ch); ch.querySelectorAll("[data-acc]").forEach(b=>b.onclick=()=>{ inpF.value += b.dataset.acc; inpF.focus(); }); }
  let plays = 0;
  const play = $("#play"); if (play) play.onclick = async ()=>{ if (plays>=2 && s.mode!=="free") return; plays++; play.disabled = true; $("#plays").textContent = plays>=2? "já ouviste 2 vezes" : "mais 1 vez"; await (q.lang==="fr"? speakFR(q.say) : speakLines(q.lines || [["A", q.say]])); play.disabled = plays>=2; };
  if (q.t==="card"){
    $("#reveal").onclick = ()=>{ $("#reveal").classList.add("hide"); $("#cardback").classList.remove("hide"); };
    view.querySelectorAll("[data-self]").forEach(b=>b.addEventListener("click",()=>{ const v=+b.dataset.self; record(q.id,q.k,v>=1, v===0.5?"chute":"certa"); if (v>=1) s.ok++; else if (v===0) S.errors.push({d:today(),k:q.k,q:q.q,type:"C"}); s.answers.push({id:q.id,ok:v>=1}); s.i++; renderSession(); }));
    return;
  }
  view.querySelectorAll("[data-o]").forEach(b=>b.addEventListener("click",()=>answer(+b.dataset.o===q.a, b)));
  const go = $("#go"); if (go){ const inp=$("#inp"); const f=()=>{ if (!inp.value.trim()) return; answer(check(inp.value,q.ans), null, inp.value); }; go.onclick=f; inp.addEventListener("keydown",e=>{ if(e.key==="Enter") f(); }); if (!q.say) inp.focus(); }
}
function norm(v){ return String(v).toLowerCase().trim().replace(/[’‘`´]/g,"'").replace(/[−–]/g,"-").replace(/\s+/g," ").replace(/[.!]$/,"").replace(/^www\.|\.com$/g,""); }
function check(v, ans){ const n = norm(v); return ans.some(a=>norm(a)===n || norm(a).replace(/ /g,"")===n.replace(/ /g,"")); }
function answer(ok, btn, typed){
  if (answered) return;
  const s = session, q = s.list[s.i];
  if (!conf){ const cb = $("#confbox"); if (cb){ cb.classList.add("need"); cb.querySelector("p").innerHTML = "<b>Primeiro diz se tens a certeza</b> (assim sabemos o que já está seguro)."; cb.scrollIntoView({block:"center", behavior:"smooth"}); } return; }
  answered = true; lastOk = ok;
  const given = typed!==undefined && typed!==null ? typed : (btn ? btn.textContent.trim() : null);
  const c = conf || "talvez";
  view.querySelectorAll("[data-o]").forEach((b,i)=>{ b.disabled = true; if (q.o && +b.dataset.o===q.a) b.classList.add("right"); });
  if (btn && !ok) btn.classList.add("wrong");
  const go = $("#go"); if (go) go.disabled = true; const cb = $("#confbox"); if (cb) cb.classList.add("hide");
  if (ok) s.ok++;
  s.answers.push({id:q.id, ok, given});
  record(q.id, q.k, ok, c);
  if (s.mode==="nivel"){ if (!ok) S.errors.push({d:today(),k:q.k,q:(q.q||"").replace(/<[^>]+>/g,""),type:null,conf:c,src:"simulado"}); save(); s.i++; renderSession(); window.scrollTo(0,0); return; }
  // Inglês: subir ou descer de nível
  if (q.k && q.k.startsWith("en.") && q.k!=="en.trap"){ const h=(S.skills[q.k]||{h:[]}).h.slice(-10); const L=enLevel(q.k);
    if (h.length>=10 && h.reduce((a,b)=>a+b,0)>=9 && L<4){ S.en.level[q.k]=L+1; S.skills[q.k].h=[]; }
    else if (h.length>=6 && h.slice(-6).reduce((a,b)=>a+b,0)<=3 && L>1){ S.en.level[q.k]=L-1; S.skills[q.k].h=[]; } save(); }
  const after = $("#after");
  const sol = q.ans ? `<p class="small">Resposta: <b class="mono">${esc(q.ans[0])}</b>${typed? ` · escreveste <span class="mono">${esc(typed)}</span>`:""}</p>` : "";
  const script = q.lines ? `<details><summary class="small">Ver o que foi dito</summary><div class="small">${q.lines.map(([w,t])=>`<p><b>${w}:</b> ${esc(t)}</p>`).join("")}</div></details>` : (q.say? `<p class="small muted">Foi dito: «${esc(q.say)}»</p>`:"");
  if (ok){
    after.innerHTML = `<div class="fb ok"><b>Certo!</b> ${c==="chute"?"Mas estavas a adivinhar: volta a aparecer em breve.":""}<p class="small">${q.x}</p></div>${script}<button class="primary" id="next">Continuar</button>`;
  } else {
    after.innerHTML = `<div class="fb no"><b>${c==="certa"?"Erro com certeza: este é dos importantes.":"Ainda não."}</b>${sol}<p class="small">${q.x}</p></div>${script}
    <p class="small">Que tipo de erro foi?</p><div class="chips" id="etype">${[["C","Não sabia"],["A","Distração"],["L","Li mal"],["V","Faltou a palavra"]].map(([k,l])=>`<button data-e="${k}">${l}</button>`).join("")}</div>
    <button class="primary" id="next" disabled>Continuar</button>`;
    let etype = null;
    view.querySelectorAll("[data-e]").forEach(b=>b.addEventListener("click",()=>{ etype=b.dataset.e; view.querySelectorAll("[data-e]").forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false")); $("#next").disabled=false; }));
    // repetir mais à frente nesta sessão (pratica até acertar)
    if (s.mode!=="sim" && s.mode!=="fqsim" && s.mode!=="frsim" && !q._again){ const copy = Object.assign({}, q, {_again:true}, q.t==="mc"? shuffleOpts(PT.find(p=>p.id===q.id)||FQ.find(p=>p.id===q.id)||FR.find(p=>p.id===q.id)||q):{}); s.list.splice(Math.min(s.list.length, s.i+4), 0, copy); }
    $("#next").addEventListener("click",()=>{ S.errors.push({d:today(),k:q.k,q:(q.q||"").replace(/<[^>]+>/g,""),type:etype,conf:c}); save(); }, {once:true});
  }
  $("#next").addEventListener("click",()=>{ s.i++; renderSession(); window.scrollTo(0,0); });
}
function tick(){ const el = $("#timer"); if (!el || !session || !session.deadline) return; const left = Math.max(0, session.deadline-Date.now()); el.textContent = Math.floor(left/60000)+":"+String(Math.floor(left%60000/1000)).padStart(2,"0"); if (left<=0){ session.i = session.list.length; renderSession(); return; } setTimeout(tick, 1000); }
function finishSession(){
  if (session && session.missao) missaoFim(session);
  const s = session; if (s.mode==="nivel") return finishLevel(s); const n = s.answers.length; const pct = n? Math.round(100*s.ok/n) : 0;
  if (s.mode==="sim"){ S.sims.push({d:today(), score:pct, n}); }
  if (s.mode==="fqsim"){ (S.fqsims=S.fqsims||[]).push({d:today(), t:Date.now(), score:pct, n}); }
  if (s.mode==="frsim"){ (S.frsims=S.frsims||[]).push(Object.assign({d:today(), t:Date.now(), score:pct, n}, s.title==="Teste difícil de Francês"? {tipo:"difícil"} : {})); }
  if ((s.mode==="sim" || s.mode==="fqsim" || s.mode==="frsim") && pct>=95) award("sim95");
  if (s.mission){ const m = S.mission[today()] || (S.mission[today()] = {}); const first = !m[s.mission]; m[s.mission] = true;
    if (first){ gainXP(20, true); award("m1"); const ms = missionFor(today()); if (ms.every(x=>m[x.k]) && !m._all){ m._all = true; gainXP(50, true); award("mall"); toast("🏁 <b>Missão do dia completa!</b><br>+50 XP", true); } } }
  save();
  const wrong = s.answers.filter(a=>!a.ok).length;
  const msg = pct>=95? (s.mode==="sim"||s.mode==="fqsim"||s.mode==="frsim"? "Pronta. Este é o nível do 100%." : "Excelente. Isto está a ficar sólido.") : pct>=80? "Bom. Os erros já estão marcados e voltam amanhã." : "Ainda não. Repete daqui a pouco: os erros aparecem primeiro.";
  view.innerHTML = `<section class="card stack pop" style="text-align:center;align-items:center">
  <span class="tag ${s.subj}">${esc(s.title)}</span><div class="big">${pct}%</div><p>${s.ok} certas de ${n}${wrong? ` · ${wrong} para rever`:""}</p>${s.xp? `<p class="xpgain">+${s.xp} XP</p>`:""}<p class="muted">${msg}</p>
  <div class="row" style="justify-content:center"><button id="again" class="subj-${s.subj}">Outra ronda</button><button class="primary" id="home">Voltar à missão</button></div></section>`;
  $("#home").onclick = ()=>{ session=null; setTab("hoje"); };
  $("#again").onclick = ()=>{ const t=s.title, sub=s.subj, mode=s.mode; session=null;
    if (mode==="sim") return startSimulado();
    if (mode==="fqsim") return startSimuladoFQ();
    if (mode==="frsim") return t==="Teste difícil de Francês"? startDificilFR() : startSimuladoFR();
    if (sub==="fr") return startSession(t,"fr", s.list.every(x=>x.k==="fr.ouvir")? buildFR(10,["fr.ouvir"]) : buildFR(s.list.length>12?20:10, null, {cards: s.list[0] && s.list[0].t==="card"}));
    if (sub==="fq") return startSession(t,"fq",buildPT(s.list.length>12?20:10, null, {bank:FQ, cards: s.list[0] && s.list[0].t==="card"}));
    if (sub==="pt") startSession(t,"pt",buildPT(s.list.length>12?20:12, null, {cards: s.list[0] && s.list[0].t==="card"}));
    else if (s.list[0] && s.list[0].t==="trap") startSession(t,"en",buildTraps(4));
    else startSession(t,sub,buildGen(sub,10)); };
}

/* ============================================================
   APP OFFLINE (PWA) — acrescentos de 7/12/2026
   Simulados por níveis sem repetir, revisão no fim, sugestão do próximo,
   testes focados, Inglês de base (ouvir e falar), disciplinas novas
   vindas do banco, cópia de segurança do progresso.
   ============================================================ */
const LV = [50,70,80,90,95,100];
const LV_MIX = {50:{1:.3,2:.6,3:.1}, 70:{2:.5,3:.4,4:.1}, 80:{2:.3,3:.5,4:.2}, 90:{3:.4,4:.4,5:.2}, 95:{3:.2,4:.5,5:.3}, 100:{4:.5,5:.5}};
const LV_N = 20;
const XP_CAP = 300; // teto diário de XP ganho a responder (a maratona não compensa)

/* dificuldade de 1 a 5: vem do banco (campo d); se faltar, estima-se pelo tipo */
function difOf(q){
  if (q.d) return q.d;
  const x = String(q.x||"")+" "+String(q.q||"");
  if (q.t==="card") return 1;
  if (FRH.some(h=>h.id===q.id)) return q.t==="mc"? 4 : 5;
  if (q.t==="open" || q.t==="esc") return 5;
  if (q.t==="in"){ return /÷|×|=|converte|concentra|massa|volume/i.test(x)? 4 : 3; }
  if (/ratoeira|cuidado|não confundir|nao confundir/i.test(x)) return 3;
  return 2;
}
function bankOf(subj){
  if (subj==="pt") return PT;
  if (subj==="fq") return FQ;
  if (subj==="fr") return FR.concat(FRH);
  if (subj==="en") return BANCO.EN || [];
  const ex = (BANCO.EXTRA||{})[subj]; return ex? ex.itens : [];
}
function subjName(subj){ return SUBJ[subj] || ((BANCO.EXTRA||{})[subj]||{}).nome || subj; }
function lvState(){ return S.lv || (S.lv = {sims:[], seen:{}}); }
function nextTest_old(subj){
  const t = today();
  return (BANCO.TESTES||[]).filter(x=>x.subj===subj && x.data>=t).sort((a,b)=>a.data<b.data?-1:1)[0] || null;
}
function testSkills_old(subj){
  const nt = nextTest(subj);
  if (nt && nt.temas && nt.temas.length) return nt.temas;
  return Object.keys(SKILLS).filter(k=>SKILLS[k].s===subj);
}
function wrongIds(subj){
  // perguntas com a última resposta errada, mais as erradas nos simulados recentes
  const bank = bankOf(subj); const ids = new Set();
  bank.forEach(q=>{ const it = S.items[q.id]; if (it && it.n>it.c && it.b<=1) ids.add(q.id); });
  lvState().sims.filter(s=>s.subj===subj).slice(-3).forEach(s=>(s.wrong||[]).forEach(id=>ids.add(id)));
  return ids;
}
function weakSkills(subj){
  const ks = testSkills(subj);
  return ks.map(k=>[mastery(k)??0.5, k]).sort((a,b)=>a[0]-b[0]).filter(x=>x[0]<0.8).map(x=>x[1]);
}

/* Gera um simulado novo: perguntas que ela nunca viu ou viu há mais tempo, nunca as de hoje */
function buildLevel(subj, lvl, opts={}){
  const st = lvState(); const t = today();
  const ks = opts.skills || testSkills(subj);
  let pool = bankOf(subj).filter(q=>q.t!=="card" && q.t!=="open" && q.t!=="esc" && ks.includes(q.k));
  if (opts.focus){ const w = wrongIds(subj); const wk = weakSkills(subj);
    pool = pool.filter(q=>w.has(q.id) || wk.includes(q.k)); }
  const recent = new Set(); st.sims.filter(s=>s.subj===subj).slice(-2).forEach(s=>(s.items||[]).forEach(id=>recent.add(id)));
  const fresh = q => { const it = S.items[q.id]; let s = 0;
    if (!it) s += 10;                                  // nunca vista
    else if (it.last && dayDiff(it.last, t) >= 7) s += 4;
    if (st.seen[q.id]===t || (it && it.last===t)) s -= 30; // vista hoje: fica de fora
    if (recent.has(q.id)) s -= 8;                      // estava nos últimos simulados
    return s + Math.random()*3; };
  const mix = LV_MIX[lvl] || LV_MIX[80];
  const n = Math.min(opts.n || LV_N, pool.length);
  const want = {}; let tot = 0; Object.entries(mix).forEach(([d,p])=>{ want[d] = Math.round(p*n); tot += want[d]; });
  const top = Object.keys(want).sort().pop(); want[top] += n - tot;
  const byD = {}; pool.forEach(q=>{ const d = difOf(q); (byD[d]=byD[d]||[]).push(q); });
  Object.values(byD).forEach(arr=>arr.sort((a,b)=>fresh(b)-fresh(a)));
  const out = []; const used = new Set();
  const take = (d, k) => { const arr = byD[d]||[]; while (k>0 && arr.length){ const q = arr.shift(); if (used.has(q.id)) continue; used.add(q.id); out.push(q); k--; } return k; };
  Object.entries(want).forEach(([d,k])=>{ let left = take(+d, k);
    // não há perguntas que cheguem nesta dificuldade: vai buscar à mais próxima
    for (let dd=1; left>0 && dd<=4; dd++){ left = take(+d+dd, left); if (left>0) left = take(+d-dd, left); } });
  // equilibrar temas: intercalar para não haver duas seguidas do mesmo tema
  const byK = {}; out.forEach(q=>(byK[q.k]=byK[q.k]||[]).push(q));
  const mixed = []; let keys = Object.keys(byK);
  while (mixed.length<out.length){ keys = shuffle(keys); for (const k of keys){ if (byK[k].length) mixed.push(byK[k].shift()); } }
  return mixed.map(q=>Object.assign({}, q, q.t==="mc"? shuffleOpts(q):{}));
}
function startLevel(subj, lvl, opts={}){
  let list = buildLevel(subj, lvl, opts);
  if (subj==="fr" && !opts.focus) list = list.concat(frListen(lvl>=90? 4 : 2));
  if (!list.length){ toast("Ainda não há perguntas para isto. Pede ao Claude para acrescentar.", true); return; }
  const title = opts.focus? `Teste focado de ${subjName(subj)}` : `${subjName(subj)} · nível ${lvl}%`;
  startSession(title, subj, list, "nivel");
  session.lvl = lvl; session.focus = !!opts.focus; session.deadline = Date.now() + Math.max(10, list.length*2)*60*1000;
  session.novas = list.filter(q=>!S.items[q.id]).length;
}
function lastLevel(subj){ const s = lvState().sims.filter(x=>x.subj===subj && !x.focus); return s[s.length-1] || null; }
function suggestLevel(subj){
  const last = lastLevel(subj);
  if (!last) { const m = testSkills(subj).map(k=>mastery(k)).filter(x=>x!==null); const avg = m.length? m.reduce((a,b)=>a+b,0)/m.length : 0;
    return {lvl: avg>=.85? 80 : avg>=.6? 70 : 50, why: "É o teu primeiro simulado por níveis: começamos por um nível em que consegues mostrar o que sabes."}; }
  const i = LV.indexOf(last.lvl);
  if (last.score>=90 && i<LV.length-1) return {lvl: LV[i+1], why:`Tiveste ${last.score}% no nível ${last.lvl}: estás pronta para subir.`};
  if (last.score>=70) return {lvl: last.lvl, why:`Tiveste ${last.score}% no nível ${last.lvl}: repete o nível com perguntas novas até passares dos 90%.`};
  return {lvl: LV[Math.max(0,i-1)], why:`Tiveste ${last.score}% no nível ${last.lvl}: desce um nível para consolidar, e faz um teste focado nos erros.`};
}
function readiness(subj){
  // só conta o simulado com pelo menos 80% de perguntas nunca vistas
  const s = lvState().sims.filter(x=>x.subj===subj && !x.focus && x.n && (x.novas||0)/x.n>=0.8);
  return s.length? s[s.length-1] : null;
}

/* ---------- ecrã Testes ---------- */
function allSubjects(){ return ["pt","fq","fr"].concat(Object.keys(BANCO.EXTRA||{})); }
function renderTestes(){
  const subj = TESTES_SUBJ || "pt";
  const sg = suggestLevel(subj); const nt = nextTest(subj); const rd = readiness(subj);
  const hist = lvState().sims.filter(x=>x.subj===subj).slice(-8).reverse();
  const w = wrongIds(subj).size; const wk = weakSkills(subj);
  view.innerHTML = `
  <section class="stack"><span class="tag">Simulados</span><h2>Testes por níveis</h2>
  <p class="small muted">Cada simulado é novo: nunca sai o mesmo teste duas vezes. Escolhe o nível ou faz o que te proponho.</p></section>
  <section class="chips" id="t-subj">${allSubjects().map(s=>`<button data-s="${s}" aria-pressed="${s===subj}">${esc(subjName(s))}</button>`).join("")}</section>
  ${nt? `<section class="card stack"><p class="small"><b>Próximo teste:</b> ${esc(new Date(nt.data+"T12:00").toLocaleDateString("pt-PT",{weekday:"long",day:"numeric",month:"long"}))} (faltam ${dayDiff(today(),nt.data)} dias)${nt.nota? ` · meta ${nt.meta||"100%"}`:""}</p></section>`:""}
  <section class="card stack" style="border-color:var(--accent)"><h3>O que te proponho agora</h3><p class="small">${esc(sg.why)}</p>
    <button class="primary" data-lv="${sg.lvl}">Fazer o nível ${sg.lvl}%</button>
    ${w||wk.length? `<button data-focus="1">Teste focado nos teus erros <span class="small muted">(${w} perguntas falhadas${wk.length? ", "+wk.length+" temas a reforçar":""})</span></button>`:""}</section>
  <section class="card stack"><h3>Escolher o nível</h3><p class="small muted">O nível é a nota para que o teste foi feito: no 50% as perguntas são mais simples, no 100% são as mais difíceis.</p>
    <div class="lvgrid">${LV.map(l=>`<button data-lv="${l}" class="mono">${l}%</button>`).join("")}</div></section>
  <section class="card stack"><h3>Pronta para o teste?</h3><p class="small">${rd? `Último simulado com perguntas novas: <b>${rd.score}%</b> no nível ${rd.lvl}% (${esc(rd.d)}). ${rd.score>=95 && rd.lvl>=95? "Estás no nível do 100%." : "A meta é 95% ou mais num nível de 95% ou 100%, com perguntas novas."}` : "Ainda não há um simulado com perguntas novas. A prontidão só conta com perguntas que nunca viste."}</p></section>
  ${hist.length? `<section class="card stack"><h3>Os teus simulados</h3><div class="tbl"><table class="small"><tr><th>Dia</th><th>Nível</th><th>Nota</th><th>Novas</th></tr>${hist.map(h=>`<tr><td>${esc(h.d.slice(5).split("-").reverse().join("/"))}</td><td>${h.focus?"focado":h.lvl+"%"}</td><td class="mono"><b>${h.score}%</b></td><td class="mono">${h.novas||0}/${h.n}</td></tr>`).join("")}</table></div></section>`:""}`;
  view.querySelectorAll("#t-subj [data-s]").forEach(b=>b.onclick=()=>{ TESTES_SUBJ = b.dataset.s; renderTestes(); });
  view.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>startLevel(subj, +b.dataset.lv));
  const f = view.querySelector("[data-focus]"); if (f) f.onclick = ()=>startLevel(subj, 80, {focus:true, n:12});
}
let TESTES_SUBJ = null;

/* ---------- fim de um simulado por níveis: nota, por tema e revisão dos erros ---------- */
function finishLevel(s){
  const n = s.answers.length; const pct = n? Math.round(100*s.ok/n) : 0;
  const perK = {}; s.answers.forEach(a=>{ const q = s.list.find(x=>x.id===a.id) || {}; const k = q.k||"?"; const p = perK[k] || (perK[k] = {n:0,c:0}); p.n++; if (a.ok) p.c++; });
  const wrong = s.answers.filter(a=>!a.ok);
  const st = lvState();
  st.sims.push({d:today(), t:Date.now(), subj:s.subj, lvl:s.lvl, focus:s.focus, n, score:pct, novas:s.novas||0, items:s.list.map(q=>q.id), wrong:wrong.map(a=>a.id), perK});
  s.list.forEach(q=>{ st.seen[q.id] = today(); });
  if (pct>=95) award("sim95");
  if (pct>=90) setTimeout(party, 300);
  if (!s.focus && pct>=90) gainXP(30, true);
  save();
  const sg = suggestLevel(s.subj);
  const msg = pct>=90? "Muito bem. Podes subir de nível." : pct>=70? "Bom. Vê os erros com calma: é aqui que se ganha a nota." : "Ainda não. Revê os erros e faz o teste focado: é o caminho mais rápido.";
  view.innerHTML = `<section class="card stack pop" style="text-align:center;align-items:center">
    <span class="tag ${s.subj}">${esc(s.title)}</span><div class="big">${pct}%</div><p>${s.ok} certas de ${n}</p><p class="muted">${msg}</p></section>
  <section class="card stack"><h3>Por tema</h3>${Object.entries(perK).map(([k,p])=>{ const v = Math.round(100*p.c/p.n); return `<div class="row" style="justify-content:space-between"><span class="small">${esc(SKILLS[k]?SKILLS[k].n:k)}</span><span class="mono small"><b style="color:${v>=90?"var(--ok)":v>=70?"var(--warn)":"var(--bad)"}">${v}%</b> (${p.c}/${p.n})</span></div>`; }).join("")}</section>
  ${wrong.length? `<section class="card stack"><h3>Revisão do que falhaste</h3>${wrong.map((a,i)=>{ const q = s.list.find(x=>x.id===a.id) || {};
    const right = q.t==="mc"||q.input==="mc"? q.o[q.a] : (q.ans? q.ans[0] : "");
    return `<div class="stack" style="gap:6px;padding:10px 0;border-bottom:1px dashed var(--line)"><p class="small muted">${i+1}. ${esc(SKILLS[q.k]?SKILLS[q.k].n:"")}</p><p>${q.q||""}</p>
      ${a.given? `<p class="small" style="color:var(--bad)">A tua resposta: ${esc(a.given)}</p>`:""}<p class="small" style="color:var(--ok)"><b>Certa: ${esc(right)}</b></p><div class="fb no small">${q.x||""}${q.pg? `<br><span class="muted">Manual, p. ${esc(q.pg)}</span>`:""}</div></div>`; }).join("")}
    <p class="small muted">Estas perguntas voltam nos próximos dias até as acertares com certeza.</p></section>`:""}
  <section class="card stack"><h3>A seguir</h3><p class="small">${esc(sg.why)}</p><div class="row"><button class="primary" id="lv-next">Nível ${sg.lvl}%</button>${wrong.length? `<button id="lv-focus">Teste focado nos erros</button>`:""}<button class="ghost" id="lv-home">Voltar</button></div></section>`;
  $("#lv-next").onclick = ()=>{ session=null; startLevel(s.subj, sg.lvl); };
  const fb = $("#lv-focus"); if (fb) fb.onclick = ()=>{ session=null; startLevel(s.subj, 80, {focus:true, n:12}); };
  $("#lv-home").onclick = ()=>{ session=null; TR.subj = s.subj; setTab(ROLE==="pai"?"painel":"treinar"); };
}

/* ---------- Inglês de base: ouvir e falar sem medo ---------- */
const EN_BASE = BANCO.EN_BASE || [];
function speakEN(text, r){ return new Promise(res=>{ if (!window.speechSynthesis){ res(); return; } speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); const v = enVoice(); if (v){ u.voice=v; u.lang=v.lang; } else u.lang="en-GB"; u.rate = r||rate; u.onend=res; u.onerror=res; speechSynthesis.speak(u); }); }
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function wordsEN(s){ return String(s).toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9' ]/g," ").split(/\s+/).filter(Boolean); }
function pickBase(n, tema){
  const pool = EN_BASE.filter(x=>!tema || x.tema===tema);
  const sc = x => { const it = S.items["enb:"+x.id]; return (!it?5:0) + (it && it.due<=today()?6:0) - (it?it.b:0) + Math.random()*3; };
  return pool.map(x=>[sc(x),x]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(y=>y[1]);
}
let SPK = null;
function startOuvir(tema){
  // ouvir uma frase e escolher o que quer dizer (funciona sem rede)
  const list = pickBase(10, tema).map(x=>{ const others = shuffle(EN_BASE.filter(y=>y.id!==x.id && y.pt!==x.pt)).slice(0,3).map(y=>y.pt); const o = shuffle([x.pt].concat(others));
    return {id:"enb:"+x.id, k:"en.base", t:"mc", q:"Ouve e escolhe o que quer dizer.", say:x.en, lines:[["A",x.en]], o, a:o.indexOf(x.pt), input:"mc", x:`«${esc(x.en)}» = ${esc(x.pt)}`}; });
  startSession("Ouvir frases","en",list,"treino");
}
function startFalar(tema){ SPK = {list: pickBase(8, tema), i:0, ok:0, tries:0}; renderFalar(); }
function renderFalar(){
  const s = SPK; const x = s.list[s.i];
  if (!x){ const n = s.list.length; view.innerHTML = `<section class="card stack pop" style="text-align:center;align-items:center"><span class="tag en">Falar sem medo</span><div class="big">${s.ok}/${n}</div><p class="muted">${s.ok>=n-1? "Excelente pronúncia!" : "Cada vez que repetes, a boca aprende. Amanhã há mais."}</p><div class="row"><button class="primary" id="f-again">Mais frases</button><button class="ghost" id="f-home">Voltar</button></div></section>`;
    $("#f-again").onclick = ()=>startFalar(); $("#f-home").onclick = ()=>{ SPK=null; setTab("en"); }; return; }
  view.innerHTML = `<section class="stack"><div class="row" style="justify-content:space-between"><button class="ghost" id="f-quit">← Sair</button><span class="tag en">Falar sem medo</span><span class="mono small">${s.i+1}/${s.list.length}</span></div></section>
  <section class="card stack pop"><p class="small muted">${esc(x.pt)}</p><p class="q" style="font-size:1.4rem"><b>${esc(x.en)}</b></p>
   <div class="row"><button class="play" id="f-play">▶ Ouvir</button><button id="f-slow">🐢 Devagar</button></div>
   ${SR? `<button class="primary" id="f-mic">🎤 Agora diz tu</button>` : `<p class="small">Diz a frase em voz alta, três vezes. Depois diz como correu.</p><div class="grid2"><button data-self="0">Ainda custa</button><button data-self="1" class="primary">Saiu bem</button></div>`}
   <div id="f-out" class="stack"></div></section>`;
  $("#f-quit").onclick = ()=>{ SPK=null; setTab("en"); };
  $("#f-play").onclick = ()=>speakEN(x.en, 0.9); $("#f-slow").onclick = ()=>speakEN(x.en, 0.6);
  setTimeout(()=>speakEN(x.en, 0.9), 300);
  const next = ok => { record("enb:"+x.id, "en.base", ok, "certa"); if (ok) s.ok++; s.i++; s.tries=0; renderFalar(); };
  view.querySelectorAll("[data-self]").forEach(b=>b.onclick=()=>next(b.dataset.self==="1"));
  const mic = $("#f-mic"); if (!mic) return;
  mic.onclick = ()=>{
    let rec; try { rec = new SR(); } catch(e){ $("#f-out").innerHTML = `<p class="small">O microfone não está disponível. Diz a frase em voz alta e avança.</p><button class="primary" id="f-skip">Seguinte</button>`; $("#f-skip").onclick=()=>next(true); return; }
    rec.lang = "en-GB"; rec.interimResults = false; rec.maxAlternatives = 3;
    mic.disabled = true; mic.textContent = "A ouvir…";
    rec.onresult = ev => {
      const alts = Array.from(ev.results[0]).map(r=>r.transcript);
      const target = wordsEN(x.en);
      const best = alts.map(a=>{ const got = wordsEN(a); const hit = target.map(w=>got.includes(w)); return {a, hit, score: hit.filter(Boolean).length/target.length}; }).sort((p,q)=>q.score-p.score)[0];
      s.tries++;
      const good = best.score>=0.8;
      $("#f-out").innerHTML = `<p class="q">${x.en.split(/\s+/).map((w,i)=>`<span style="color:${best.hit[i]?"var(--ok)":"var(--bad)"};font-weight:600">${esc(w)}</span>`).join(" ")}</p>
        <p class="small muted">Ouvi: «${esc(best.a)}»</p>
        <div class="fb ${good?"ok":"no"}">${good? "<b>Boa! Percebe-se muito bem.</b>" : `<b>Quase.</b> As palavras a vermelho ainda não saíram. Ouve outra vez e tenta de novo, sem pressa.`}</div>
        <div class="row">${good? `<button class="primary" id="f-next">Seguinte</button>` : `<button class="primary" id="f-retry">Tentar outra vez</button><button id="f-next">Seguinte</button>`}</div>`;
      const r = $("#f-retry"); if (r) r.onclick = ()=>{ speakEN(x.en, 0.75); mic.disabled=false; mic.textContent="🎤 Agora diz tu"; $("#f-out").innerHTML=""; };
      $("#f-next").onclick = ()=>next(good || s.tries>=3);
    };
    rec.onerror = ev => { mic.disabled=false; mic.textContent="🎤 Agora diz tu"; $("#f-out").innerHTML = `<p class="small">${ev.error==="network"? "Para o microfone corrigir a pronúncia é preciso rede. Sem rede, diz a frase em voz alta e avança." : ev.error==="not-allowed"? "Falta autorizar o microfone nas definições." : "Não ouvi bem. Tenta outra vez, mais perto do telemóvel."}</p><button id="f-skip">Seguinte</button>`; $("#f-skip").onclick=()=>next(true); };
    rec.onend = ()=>{ if (mic.textContent==="A ouvir…"){ mic.disabled=false; mic.textContent="🎤 Agora diz tu"; } };
    try { speechSynthesis && speechSynthesis.cancel(); rec.start(); } catch(e){ mic.disabled=false; }
  };
}
function enBaseCard(){
  const temas = [...new Set(EN_BASE.map(x=>x.tema))];
  return `<section class="card stack" style="border-color:var(--en)"><span class="tag en">Inglês de base · todos os dias</span><h3>Ouvir e falar sem medo</h3>
  <p class="small">10 minutos por dia: primeiro ouves frases do dia a dia, depois dizes tu. Errar faz parte; aqui não se perde nada.</p>
  <div class="grid2"><button class="subj-en" data-b="ouvir">👂 Ouvir frases <span class="small muted">(10)</span></button><button class="subj-en primary" data-b="falar">🎤 Falar sem medo <span class="small muted">(8)</span></button></div>
  <details><summary class="small">Escolher um tema</summary><div class="chips" style="margin-top:8px">${temas.map(t=>`<button data-bt="${esc(t)}">${esc(t)}</button>`).join("")}</div></details>
  ${meterRow("en.base")}</section>`;
}
function bindEnBase(){
  view.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=> b.dataset.b==="ouvir"? startOuvir() : startFalar());
  view.querySelectorAll("[data-bt]").forEach(b=>b.onclick=()=>startFalar(b.dataset.bt));
}

/* ---------- disciplinas novas que vêm do banco (sem mexer no código) ---------- */
function renderExtra(subj){
  const ex = BANCO.EXTRA[subj]; const ks = Object.keys(SKILLS).filter(k=>SKILLS[k].s===subj);
  view.innerHTML = `<section class="stack"><span class="tag">${esc(ex.nome)}</span><h2>${esc(ex.nome)}</h2>${ex.nota? `<p class="small muted">${esc(ex.nota)}</p>`:""}</section>
  <section class="grid2"><button data-x="treino">Treino misto <span class="small muted">(12)</span></button><button data-x="cards">Cartões</button><button class="primary" data-x="sim">Simulados por níveis</button></section>
  <section class="card stack"><h3>Como estás</h3>${ks.map(meterRow).join("")}</section>`;
  view.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{ const a=b.dataset.x;
    if (a==="sim"){ TR.subj = subj; setTab("treinar"); return; }
    startSession(a==="cards"?"Cartões":"Treino", subj, buildPT(12, null, {bank:ex.itens, cards:a==="cards"})); });
}

/* ---------- cópia de segurança e passagem do iPad para o telemóvel ---------- */
function backupCard(){
  return `<section class="card stack"><h3>Cópia de segurança</h3><p class="small">O progresso fica guardado neste aparelho. Guarda uma cópia de vez em quando, ou passa-a para outro aparelho.</p>
  <div class="row"><button id="bk-out">Guardar cópia</button><label class="btn" style="display:inline-flex;align-items:center">Abrir cópia<input type="file" id="bk-in" accept=".json,application/json" hidden></label></div>
  <p class="small"><b>Vens da app antiga?</b> Lá, em Eu, carrega em «Copiar progresso». Depois cola aqui.</p>
  <textarea id="bk-paste" placeholder="Cola aqui o progresso da app antiga" style="min-height:70px;font-size:16px"></textarea>
  <div class="row"><button id="bk-pbtn">Colar progresso</button></div><p class="small muted" id="bk-msg"></p></section>`;
}
function bindBackup(){
  $("#bk-out").onclick = async ()=>{
    const blob = new Blob([JSON.stringify(S)], {type:"application/json"}); const name = `missao-100-${today()}.json`;
    try { const file = new File([blob], name, {type:"application/json"}); if (navigator.canShare && navigator.canShare({files:[file]})){ await navigator.share({files:[file], title:name}); return; } } catch(e){}
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); };
  const importTxt = (txt, again) => {
    try { txt = String(txt||"").trim().replace(/^MISSAO100:/, ""); let d = JSON.parse(txt); if (d.state && typeof d.state==="string") d = JSON.parse(d.state);
      if (!d.items || !d.log){ $("#bk-msg").textContent = "Isto não parece progresso da app."; return; }
      if ((S.log||[]).length > 20 && !confirmImport) { confirmImport = true; $("#bk-msg").textContent = "Já tens progresso neste aparelho. "+again+" outra vez para o substituir."; return; }
      const ui = S.ui; S = Object.assign(blank(), d); if (ui) S.ui = Object.assign({}, d.ui||{}, ui); save(); if (dbRef) pushDb();
      render(); const m = document.getElementById("bk-msg"); if (m) m.textContent = "Progresso recuperado: " + Object.keys(S.items||{}).length + " perguntas e " + (S.log||[]).length + " respostas.";
    } catch(e){ $("#bk-msg").textContent = "Não consegui ler o progresso. Confirma que copiaste tudo."; } };
  $("#bk-in").onchange = async ev => { const f = ev.target.files[0]; if (!f) return; importTxt(await f.text(), "Escolhe o ficheiro"); };
  $("#bk-pbtn").onclick = async ()=>{ let t = $("#bk-paste").value; if (!t){ try { t = await navigator.clipboard.readText(); } catch(e){} } if (!t){ $("#bk-msg").textContent = "Cola primeiro o progresso na caixa."; return; } importTxt(t, "Carrega em «Colar progresso»"); };
}
let confirmImport = false;

/* ---------- temas ---------- */
const SKINS = [["simples","Simples","limpo e calmo"],["noite","Noite de 85","mistério anos 80"],["magia","Escola de magia","castelo e velas"],["gotico","Gótico","preto e branco"]];
function applySkin(){
  const sk = (S.ui && S.ui.skin) || "simples";
  document.documentElement.setAttribute("data-skin", sk);
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = sk==="simples"? (matchMedia("(prefers-color-scheme: dark)").matches? "#12141B" : "#F6F7FB") : sk==="noite"? "#0C0A14" : sk==="magia"? "#2A1D12" : "#0E0E10";
  const d = document.getElementById("deco"); if (!d) return;
  const cols = ["#ff3b3b","#ffc24a","#35e0c8","#5aa8ff","#ff6bc1","#56e39f"];
  const n = 22; d.innerHTML = Array.from({length:n},(_,i)=>`<i style="left:${(i+.5)*100/n}%;--c:${cols[i%cols.length]};${sk==="gotico"? `animation-delay:${-i*2.1}s;top:${4+(i%3)*6}px`:""}"></i>`).join("");
}
function party(){ const d = document.getElementById("deco"); if (!d) return; d.classList.add("party"); setTimeout(()=>d.classList.remove("party"), 3500); }
function skinCard(){
  const cur = (S.ui && S.ui.skin) || "simples";
  return `<section class="card stack"><h3>Tema da app</h3><div class="skins">${SKINS.map(([k,n,d])=>`<button data-skin-pick="${k}" aria-pressed="${k===cur}"><b>${n}</b><span class="small">${d}</span></button>`).join("")}</div></section>`;
}
function bindSkin(){ view.querySelectorAll("[data-skin-pick]").forEach(b=>b.onclick=()=>{ S.ui = Object.assign(S.ui||{}, {skin:b.dataset.skinPick}); save(); applySkin(); renderEU(); }); }

/* ============================================================
   NUVEM (Firebase): sincronização e painel do pai fora do claude.ai
   Contas criadas só na consola do Firebase; as regras decidem quem é a aluna e quem é o pai.
   ============================================================ */
let FB = {ready:false, user:null, err:null, loading:null};
function loadScript(src){ return new Promise((res,rej)=>{ const s=document.createElement("script"); s.src=src; s.onload=res; s.onerror=()=>rej(new Error("script "+src)); document.head.appendChild(s); }); }
async function fbInit(){
  if (FB.ready) return true;
  if (!self.FB_CONFIG) return false;
  if (!FB.loading) FB.loading = (async ()=>{
    await loadScript("fb/firebase-app-compat.js");
    await Promise.all([loadScript("fb/firebase-auth-compat.js"), loadScript("fb/firebase-firestore-compat.js")]);
    firebase.initializeApp(self.FB_CONFIG);
    await firebase.auth().setPersistence(firebase.auth.Auth.Persistence.LOCAL);
    FB.user = await new Promise(r=>{ const off = firebase.auth().onAuthStateChanged(u=>{ off(); r(u); }); });
    FB.ready = true;
  })();
  try { await FB.loading; return true; } catch(e){ FB.err = "Não consegui carregar a ligação à nuvem."; FB.loading = null; return false; }
}
async function cloudApi(){
  if (window.claude && window.claude.use) return Promise.all([window.claude.use("db"), window.claude.use("user")]);
  if (!(await fbInit()) || !FB.user) return [null, null];
  const fs = firebase.firestore(), uid = FB.user.uid;
  const user = {
    id: async ()=>uid,
    isOwner: async ()=>{ try { await fs.doc("config/pai").get(); return true; } catch(e){ return false; } }
  };
  watchPlano(fs); watchImport(fs);
  return [fs, user];
}
function cloudCard(){
  if (window.claude && window.claude.use) return "";
  if (!self.FB_CONFIG) return `<section class="card stack"><h3>Ligar à conta</h3><p class="small muted">A ligação à nuvem ainda não está configurada. Por agora o progresso fica só neste aparelho.</p></section>`;
  if (FB.user) return `<section class="card stack"><h3>Conta</h3><p class="small">Ligada como <b>${esc(FB.user.email||"")}</b>. ${syncState==="nuvem"?"O progresso vai para a nuvem sempre que há rede.":"Sem rede: o progresso fica guardado aqui e segue quando a rede voltar."}</p><div class="row"><button id="fb-out">Sair</button></div></section>`;
  return `<section class="card stack"><h3>Entrar</h3><p class="small">Entra uma vez com a tua conta para o progresso ficar guardado na nuvem e aparecer no painel do pai.</p>
  <input id="fb-em" type="email" autocomplete="username" placeholder="email" style="font-size:16px">
  <input id="fb-pw" type="password" autocomplete="current-password" placeholder="palavra-passe" style="font-size:16px">
  <div class="row"><button class="primary" id="fb-in">Entrar</button></div>
  <div class="row"><button id="fb-g">Entrar com Google</button></div><p class="small muted" id="fb-msg">${FB.err?esc(FB.err):""}</p></section>`;
}
function bindCloud(){
  const bi = document.getElementById("fb-in"), bo = document.getElementById("fb-out");
  if (bi) bi.onclick = async ()=>{
    const msg = $("#fb-msg"); msg.textContent = "A entrar…";
    if (!(await fbInit())){ msg.textContent = FB.err || "Sem ligação."; return; }
    try { const r = await firebase.auth().signInWithEmailAndPassword($("#fb-em").value.trim(), $("#fb-pw").value); FB.user = r.user; msg.textContent = "Pronto."; await initCloud(); render(); }
    catch(e){ const c = e.code||""; msg.textContent = /network/.test(c) ? "Sem rede. Tenta quando tiveres ligação." : /invalid-credential|wrong-password|user-not-found|invalid-email/.test(c) ? "Email ou palavra-passe errados." : "Não consegui entrar ("+c+")."; }
  };
  const bg = document.getElementById("fb-g");
  if (bg) bg.onclick = async ()=>{
    const msg = $("#fb-msg"); msg.textContent = "A abrir o Google…";
    if (!(await fbInit())){ msg.textContent = FB.err || "Sem ligação."; return; }
    try { const r = await firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider()); FB.user = r.user; msg.textContent = "Pronto."; await initCloud(); render(); }
    catch(e){ const c = e.code||""; msg.textContent = /popup-closed|cancelled/.test(c) ? "Fechaste a janela do Google." : /network/.test(c) ? "Sem rede. Tenta quando tiveres ligação." : "O Google não deixou entrar aqui ("+c+"). Usa o email e a palavra-passe."; }
  };
  if (bo) bo.onclick = async ()=>{ try { await firebase.auth().signOut(); } catch(e){} FB.user = null; dbRef = null; syncState = "local"; render(); };
}
window.addEventListener("online", ()=>{ if (dbRef) pushDb(); });


/* ============================================================
   EXPERIÊNCIA v2 (7/12): a aluna tem 3 separadores (Hoje, Treinar, Eu);
   o pai tem 2 (Painel, Matéria e testes).
   Princípios: um botão óbvio por dia; no máximo 2–3 escolhas por ecrã (Maimaran 2017);
   perguntas e espaçamento em vez de reler (Dunlosky et al. 2013);
   elogio ao esforço e à estratégia (Mueller & Dweck 1998); jogo leve, centrado em competência
   (Sailer & Homner 2020); sequência com escudos, sem castigo.
   ============================================================ */
const MAPA = BANCO.MAPA || {};
const PL_KEY = "missao-plano-v1";
let PL = null;
try { PL = JSON.parse(localStorage.getItem(PL_KEY) || "null"); } catch(e) {}
if (PL && (PL.v||1) < ((BANCO.PLANO_INICIAL||{}).v||1)) PL = null;   // mapa mudou: recomeça do plano inicial
if (!PL) PL = JSON.parse(JSON.stringify(BANCO.PLANO_INICIAL || {v:1, dadas:{}, testes:[], atualizado:0}));
let ROLE = "aluna";
/* testes novos que o Claude acrescenta ao plano inicial entram no plano do pai, exceto os que ele apagou */
function mergeSeed(){ const seed = (BANCO.PLANO_INICIAL||{}).testes||[]; const rem = new Set(PL.removidos||[]); let n = 0;
  PL.testes = PL.testes||[]; seed.forEach(t=>{ if (!rem.has(t.id) && !PL.testes.some(x=>x.id===t.id)){ PL.testes.push(JSON.parse(JSON.stringify(t))); n++; } });
  // revisão do plano inicial: junta matéria dada nova e atualiza a matéria dos testes que o pai ainda não editou
  const P0 = BANCO.PLANO_INICIAL||{}, rv = P0.rev||0;
  if ((PL.rev||0) < rv){
    PL.dadas = PL.dadas||{};
    Object.entries(P0.dadas||{}).forEach(([s,ids])=>{ const set = new Set(PL.dadas[s]||[]); ids.forEach(i=>set.add(i)); PL.dadas[s] = ((MAPA[s]&&MAPA[s].itens)||[]).map(y=>y.id).filter(i=>set.has(i)); });
    seed.forEach(t=>{ const x = PL.testes.find(y=>y.id===t.id); if (x){ if (t.hora) x.hora = t.hora; if (!x.ed){ x.temas = t.temas.slice(); if (t.nome) x.nome = t.nome; } } });
    PL.rev = rv; n++;
  }
  return n; }
mergeSeed();
let plWatch = null, plSaveT = null;
let plNuvem = null;   // «atualizado» da última cópia confirmada pelo servidor (-1 = ainda não existe; null = não sabemos)
/* piscos feitos sem rede e com a app fechada a seguir: ficam só no aparelho; ao voltar, o pai envia-os */
function enviarPlanoEmFalta(){ if (ROLE==="pai" && plNuvem!==null && plNuvem < (PL.atualizado||0)) savePlano(); }

function plStore(){ try { localStorage.setItem(PL_KEY, JSON.stringify(PL)); } catch(e) {} }
function watchPlano(fs){
  if (plWatch) return;
  plWatch = fs.doc("plano/atual").onSnapshot(d=>{
    if (!d.metadata.fromCache) plNuvem = d.exists? (d.data().atualizado||0) : -1;
    if (d.exists){ const x = d.data(); if ((x.v||1) < (PL.v||1)){ if (ROLE==="pai") savePlano(); return; } if ((x.atualizado||0) >= (PL.atualizado||0)){ PL = x; if (mergeSeed() && ROLE==="pai") savePlano(); plStore(); if (!session) render(); } }
    enviarPlanoEmFalta();       // também na primeira vez: o pai publica o plano inicial
  }, ()=>{});
}
function savePlano(){
  PL.atualizado = Date.now(); plStore();
  clearTimeout(plSaveT);
  plSaveT = setTimeout(()=>{ if (FB.ready && FB.user && ROLE==="pai"){ firebase.firestore().doc("plano/atual").set(PL).catch(()=>toast("Não consegui gravar na nuvem. Fica guardado aqui e tento outra vez.")); } }, 800);
}
window.addEventListener("online", ()=>{ if (ROLE==="pai" && FB.ready) savePlano(); });

/* ---------- consultas ao plano ---------- */
const itensOf = s => (MAPA[s] && MAPA[s].itens) || [];
const itemById = id => { for (const s in MAPA){ const x = itensOf(s).find(i=>i.id===id); if (x) return x; } return null; };
const dadasOf = s => new Set((PL.dadas||{})[s] || []);
function skillsOfTemas(ids){ const ks = new Set(); ids.forEach(id=>{ const x = itemById(id); if (x) (x.k||[]).forEach(k=>ks.add(k)); }); return [...ks].filter(k=>SKILLS[k]); }
// Em dias de aulas ela só estuda à noite: um teste do próprio dia já não é alvo de estudo.
function testePassou(x){ return x.data <= today(); }
const FERIADOS = ["2026-12-08","2026-12-25","2027-01-01","2027-02-09","2027-03-26","2027-04-25","2027-05-01","2027-05-27","2027-06-10"];
function diaLivre(d){ d = d || today(); const w = new Date(d+"T12:00:00").getDay(); return w===0 || w===6 || FERIADOS.includes(d); }
function proxTestes(){ return (PL.testes||[]).filter(x=>!testePassou(x)).sort((a,b)=>a.data<b.data?-1:1); }
function testeDe(subj){ return proxTestes().find(x=>x.subj===subj) || null; }
function hasContent(subj){ return subj==="ma" || subj==="en" || bankOf(subj).length>0; }
function subjLabel(s){ return (MAPA[s] && MAPA[s].nome) || subjName(s); }
function quando(d){ const n = dayDiff(today(), d); return n===0? "hoje" : n===1? "amanhã" : n<7? `daqui a ${n} dias` : fmtDay(d); }

/* nextTest / testSkills passam a ler o plano do pai */
function nextTest(subj){ const x = testeDe(subj); if (x) return {subj, data:x.data, temas:skillsOfTemas(x.temas||[])}; return nextTest_old(subj); }
function testSkills(subj){
  const x = testeDe(subj); if (x){ const ks = skillsOfTemas(x.temas||[]); if (ks.length) return ks; }
  const d = skillsOfTemas([...dadasOf(subj)]); if (d.length) return d;
  return testSkills_old(subj);
}
function temaMastery(item){ const ms = (item.k||[]).map(k=>mastery(k)).filter(x=>x!==null); return ms.length? ms.reduce((a,b)=>a+b,0)/ms.length : null; }

/* ---------- separadores conforme quem entrou ---------- */
const ICON = {
  hoje:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  treinar:'<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>',
  eu:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  painel:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  materia:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'
};
const TABS = {aluna:[["hoje","Hoje"],["treinar","Treinar"],["eu","Eu"]], pai:[["painel","Painel"],["materia","Matéria e testes"]]};
function buildTabs(){
  const nav = document.querySelector(".tabs"); if (!nav) return;
  nav.innerHTML = TABS[ROLE].map(([k,n])=>`<button data-tab="${k}" aria-current="${k===tab?"page":"false"}"><span class="ti"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${ICON[k]}</svg></span>${n}</button>`).join("");
  nav.style.gridTemplateColumns = `repeat(${TABS[ROLE].length},1fr)`;
  nav.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>setTab(b.dataset.tab)));
  const hud = document.getElementById("hud"); if (hud && hud.parentElement) hud.parentElement.style.display = ROLE==="pai"? "none" : "";
}
function setRole(r){ if (ROLE===r) return; ROLE = r; buildTabs(); setTab(r==="pai"? "painel" : "hoje"); enviarPlanoEmFalta(); }

/* pai: ver a app como a aluna a vê (com os dados dela, sem gravar nada) */
let VIEWAS = null;
function verComoEla(){
  const st = kidState();
  VIEWAS = {S: S};
  S = st? Object.assign(blank(), JSON.parse(JSON.stringify(st))) : blank();
  ROLE = "aluna"; buildTabs(); setTab("hoje");
  if (!st) toast("Ainda não chegaram dados dela: vês a app vazia.");
}
function voltarPai(){ if (!VIEWAS) return; S = VIEWAS.S; VIEWAS = null; session = null; ROLE = "pai"; buildTabs(); setTab("painel"); }
function viewAsBar(){
  let bar = document.getElementById("viewas");
  document.body.classList.toggle("va", !!VIEWAS);
  if (!VIEWAS){ if (bar) bar.remove(); return; }
  if (!bar){ bar = document.createElement("div"); bar.id = "viewas"; bar.className = "viewas"; document.body.appendChild(bar); }
  bar.innerHTML = `<span>A ver como a aluna</span><button id="va-back">Voltar ao painel</button>`;
  $("#va-back").onclick = voltarPai;
}
function contaPai(){
  if (!FB.user) return "";
  return `<section class="card stack"><h3>Conta</h3><p class="small">Ligado como <b>${esc(FB.user.email||"")}</b>.</p><div class="row"><button id="pai-out">Sair da conta</button></div></section>`;
}
function bindContaPai(){ const b = document.getElementById("pai-out"); if (b) b.onclick = async ()=>{ try { await firebase.auth().signOut(); } catch(e){} location.reload(); }; }

const VIEWS0 = {hoje:()=>renderHoje2(), treinar:()=>renderTreinar(), eu:()=>renderEU2(), painel:()=>renderPainel(), materia:()=>renderMateria(),
  pai:()=>renderPainel(), testes:()=>renderTreinar(),
  pt:()=>oldView(renderPT,"pt"), en:()=>oldView(renderEN,"en"), ma:()=>oldView(renderMA,"ma"), fq:()=>oldView(renderFQ,"fq"), fr:()=>oldView(renderFR,"fr"), tutor:()=>renderTutor()};
const VIEWS = new Proxy(VIEWS0, {get:(o,k)=>{ const f = o[k]; return f? ()=>{ f(); viewAsBar(); } : undefined; }});
function oldView(fn, subj){ fn(); view.insertAdjacentHTML("afterbegin", `<button class="ghost" id="back-tr">← ${esc(subjLabel(subj))}</button>`); $("#back-tr").onclick = ()=>{ TR.subj = subj; setTab("treinar"); }; }

/* ============================================================
   HOJE: o próximo teste e um só botão
   ============================================================ */
const MIS_N = 12;
function missaoSubj(){
  const t = proxTestes().find(x=>dayDiff(today(), x.data)<=10 && hasContent(x.subj) && x.subj!=="ma");
  if (t && bankOf(t.subj).length) return t.subj;
  // sem teste perto: a disciplina com mais coisas para reforçar
  const cands = ["pt","fq","fr"].concat(Object.keys(BANCO.EXTRA||{})).filter(s=>bankOf(s).length && dadasOf(s).size);
  return cands.sort((a,b)=>wrongIds(b).size - wrongIds(a).size)[0] || "pt";
}
function missaoFeita(){ return !!((S.m2||{})[today()]); }
/* ---------- três níveis de missão: ela escolhe todos os dias ---------- */
const NIVEIS = {
  b:{nome:"Manter", sub:"a chama não se apaga", n:9,  lvl:60, min:7,  xp:15, teto:80,  ic:"🟢", txt:"perguntas mais fáceis, para não perder o ritmo"},
  m:{nome:"Subir",  sub:"a tua nota sobe",          n:15, lvl:0,  min:15, xp:30, teto:92,  ic:"🔵", txt:"nível ajustado a ti, com os erros antigos"},
  p:{nome:"100%",   sub:"treino de teste a sério",      n:24, lvl:95, min:25, xp:60, teto:100, ic:"🔴", txt:"perguntas difíceis ao nível do teste e todos os erros"}};
BADGES.push({id:"pro1", i:"🔴", n:"Rumo aos 100", d:"Fizeste a tua primeira missão 100%."},
            {id:"pro5", i:"🏅", n:"Cinco vezes 100", d:"5 missões 100%."},
            {id:"semana3", i:"📈", n:"Semana forte", d:"3 missões Subir ou 100% na mesma semana."});
function nivelHoje(){ const v = (S.m2||{})[today()]; return v===true? "m" : (v||null); }
function objetivoNivel(k, subj){
  const t = testeDe(subj); const pv = t && previsao(subj); if (!pv) return null;
  const nv = NIVEIS[k]; const dias = Math.max(1, dayDiff(today(), t.data) - 1);   // a véspera é só revisão leve
  const pph = pv.pph || 8;                                                          // sem dados dela: estimativa prudente de +6 pontos por hora
  const alvo = Math.round(Math.min(nv.teto, pv.nota + pph * dias * nv.min/60));
  return {alvo: Math.max(alvo, Math.min(pv.nota, nv.teto)), dias, est: !pv.pph};
}
function startMissao(k){
  k = NIVEIS[k]? k : "m"; const nv = NIVEIS[k];
  const subj = missaoSubj(); const sg = suggestLevel(subj);
  const lvl = nv.lvl || Math.min(sg.lvl, 85);
  let list;
  if (subj==="en"){   // Inglês: um terço a ouvir, um terço matéria do teste, um terço a falar em voz alta
    const n3 = Math.round(nv.n/3), tk = testSkills("en").filter(k=>!["en.listen","en.trap","en.num","en.spell","en.date","en.speak","en.base"].includes(k));
    const ouvir = buildLevel("en", lvl, {n:n3, skills:["en.listen","en.trap"]}).slice(0,n3);
    const mat = buildLevel("en", lvl, {n:n3, skills: tk.length? tk : ["en.pp","en.u1","en.u2","en.u3","en.voc"]}).slice(0,n3);
    const falar = shuffle(bankOf("en").filter(q=>q.t==="card" && q.k==="en.speak")).slice(0, nv.n-2*n3);
    list = ouvir.concat(mat, falar);
  } else list = buildLevel(subj, lvl, {n: nv.n}).slice(0, nv.n);
  if (!list.length){ toast("Ainda não há perguntas para a matéria marcada. Pede ao pai para mandar fotos ao Claude.", true); return; }
  startSession(nv.ic + " Missão " + nv.nome + " · " + subjLabel(subj), subj, list, "treino");
  session.missao = k;
}
function missaoFim(se){
  const k = NIVEIS[se.missao]? se.missao : "m"; const nv = NIVEIS[k];
  const ant = nivelHoje(); const ordem = {b:1,m:2,p:3};
  if (ant && ordem[ant] >= ordem[k]) return;                       // XP só conta uma vez por dia (e para o nível mais alto)
  const ja = ant? NIVEIS[ant].xp : 0;
  (S.m2||(S.m2={}))[today()] = k; gainXP(nv.xp - ja, true);
  const msg = {b:"🟢 <b>Chama acesa!</b> Amanhã tentas o Subir?", m:"🔵 <b>Missão Subir cumprida!</b> A tua nota agradece.", p:"🔴 <b>Missão 100% cumprida!</b> Isto é treino de teste a sério."}[k];
  setTimeout(()=>toast(msg + ` +${nv.xp} XP`, true), 300);
  const vals = Object.values(S.m2).map(v=>v===true?"m":v);
  if (k==="p") award("pro1"); if (vals.filter(v=>v==="p").length>=5) award("pro5");
  const sem = Object.entries(S.m2).filter(([d,v])=>dayDiff(d, today())<7 && (v==="p"||v==="m"||v===true)).length; if (sem>=3) award("semana3");
}
function missaoCard(){
  const msub = missaoSubj(); const h = nivelHoje(); const t = testeDe(msub);
  const opc = (k, small)=>{ const nv = NIVEIS[k]; const o = objetivoNivel(k, msub);
    return `<button class="nivel ${k===h?"feito":""}" data-niv="${k}"><span class="niv-top"><b>${nv.ic} ${nv.nome}</b><span class="small muted">${nv.sub}</span></span>
      <span class="small">${nv.n} perguntas · ≈${nv.min} min · +${nv.xp} XP</span>
      ${o? `<span class="niv-alvo">Nota-objetivo <b>${o.alvo}%</b></span>` : ""}</button>`; };
  const o1 = objetivoNivel("m", msub);
  if (h){ const nv = NIVEIS[h]; const up = h==="b"? ["m","p"] : h==="m"? ["p"] : [];
    return `<section class="card stack mission done"><h2>Missão ${nv.nome} cumprida ✓</h2>
      <p>${h==="p"? "Fizeste o máximo hoje. Descansa a cabeça, que também faz parte." : "Ainda dá para subir de nível hoje e ganhar o resto do XP."}</p>
      ${up.length? `<div class="niveis">${up.map(k=>opc(k)).join("")}</div>` : `<button data-niv="p">Mais uma missão 100%</button>`}</section>`; }
  return `<section class="card stack mission"><h2>Escolhe a missão de hoje</h2>
    <p class="small">${esc(subjLabel(msub))}${t? ` · teste ${quando(t.data)}`:""}. Quanto mais alto, mais sobe a tua nota.</p>${diaLivre()? `<p class="small"><b>Hoje não há aulas:</b> tens tempo para o 🔴 100%.</p>`:""}
    <div class="niveis">${["b","m","p"].map(k=>opc(k)).join("")}</div>
    ${o1? `<p class="small muted">Nota-objetivo = onde podes chegar no teste se fizeres este nível todos os dias até lá${o1.est? " (estimativa: fica mais certa ao fim de 3 dias de treino)":""}.</p>`:""}</section>`;
}
function renderHoje2(){
  const tests = proxTestes(); const t = tests[0]; const feita = missaoFeita();
  const td = (S.days[today()]||{n:0}).n; const st = streak();
  const msub = missaoSubj();
  view.innerHTML = `
  ${feriasCard()}
  ${missaoCard()}

  ${t? `<section class="card stack hero">
    <p class="eyebrow">Próximo teste</p>
    <h2>${esc(subjLabel(t.subj))}${t.nome? " · "+esc(t.nome):""} <span class="muted" style="font-weight:500">· ${quando(t.data)}</span></h2>
    <p class="small">${(t.temas||[]).length} ${(t.temas||[]).length===1?"tema":"temas"}: ${esc((t.temas||[]).slice(0,3).map(id=>(itemById(id)||{}).t||"").filter(Boolean).join(", "))}${(t.temas||[]).length>3?"…":""}</p>
    ${previsaoHTML(previsao(t.subj), false)}
    <button id="go-test">Treinar para este teste</button>
  </section>` : `<section class="card stack hero"><p class="eyebrow">Próximo teste</p><h2>Sem testes marcados</h2><p class="small muted">Quando o pai marcar um teste, aparece aqui.</p></section>`}

  <section class="card stack">
    <h3>Inglês: 3 minutos</h3><p class="small">Ouvir e repetir frases em voz alta. Não há respostas erradas aqui.</p>
    <div class="row"><button id="go-ouvir">👂 Ouvir</button><button id="go-falar">🎤 Falar</button></div>
  </section>

  <section class="row strip">
    <div><b>🔥 ${st}</b><span class="small muted">${st===1?"dia seguido":"dias seguidos"}</span></div>
    <div><b>${td}/${DAILY_GOAL}</b><span class="small muted">perguntas hoje</span></div>
    <div><b>🛡️ ${G().shields||0}</b><span class="small muted">escudos</span></div>
  </section>
  ${tests.length>1? `<section class="stack"><h3>Testes a seguir</h3>${tests.slice(1,4).map(x=>`<p class="small">${esc(subjLabel(x.subj))}${x.nome? " ("+esc(x.nome)+")":""} · ${quando(x.data)}</p>`).join("")}</section>`:""}`;
  const gt = $("#go-test"); if (gt) gt.onclick = ()=>{ TR.subj = t.subj; setTab("treinar"); };
  view.querySelectorAll("[data-niv]").forEach(b=>b.onclick=()=>startMissao(b.dataset.niv));
  $("#go-ouvir").onclick = ()=>startOuvir();
  $("#go-falar").onclick = ()=>startFalar();
  bindFeriasCard();
}

/* ============================================================
   TREINAR: escolher a disciplina; dentro, no máximo 3 caminhos
   ============================================================ */
let TR = {subj:null};
function subjsAluna(){
  return Object.keys(MAPA).filter(s=>dadasOf(s).size || testeDe(s)).concat(Object.keys(BANCO.EXTRA||{}).filter(s=>!MAPA[s]));
}
function renderTreinar(){
  if (TR.subj) return renderSubj(TR.subj);
  const ss = subjsAluna();
  view.innerHTML = `<section class="stack"><h2>Treinar</h2><p class="small muted">Escolhe a disciplina.</p></section>
  <section class="stack">${ss.map(s=>{ const t = testeDe(s); const w = hasContent(s)? wrongIds(s).size : 0;
    return `<button class="subj-row" data-s="${s}" ${hasContent(s)?"":"disabled"}><span class="dot ${s}"></span><span style="flex:1;text-align:left"><b>${esc(subjLabel(s))}</b><br><span class="small muted">${!hasContent(s)? "ainda sem perguntas" : t? "teste "+quando(t.data) : dadasOf(s).size+" temas dados"}${w? " · "+w+" a reforçar":""}</span></span><span aria-hidden="true">›</span></button>`; }).join("")}</section>`;
  view.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{ TR.subj = b.dataset.s; renderTreinar(); window.scrollTo(0,0); });
}
function renderSubj(s){
  const t = testeDe(s); const sg = bankOf(s).length? suggestLevel(s) : null; const w = bankOf(s).length? wrongIds(s).size : 0;
  const temas = itensOf(s).filter(x=>dadasOf(s).has(x.id) || (t && (t.temas||[]).includes(x.id)));
  const NOTES = {pt: typeof PT_NOTES!=="undefined"? PT_NOTES : "", fq: typeof FQ_NOTES!=="undefined"? FQ_NOTES : "", fr: typeof FR_NOTES!=="undefined"? FR_NOTES : ""}[s] || "";
  let main = "";
  const enTop = s==="en"? `<section class="card stack"><h3>Ouvir e falar sem medo</h3><p class="small">Frases do dia a dia. Ouves, repetes em voz alta e a app mostra as palavras que apanhou.</p>
      <div class="row"><button id="en-o">👂 Ouvir</button><button id="en-f">🎤 Falar</button></div></section>` : "";
  if (s==="ma"){
    main = `<section class="card stack"><h3>Treinar</h3><p class="small">Contas sempre novas, com correção logo a seguir.</p><button class="primary" id="ma-go">Treino misturado</button></section>`;
  } else {
    main = `<section class="card stack"><h3>Simulado</h3><p class="small">${esc(sg.why)}</p>
      <button class="primary big-btn" id="sim-go">Fazer o nível ${sg.lvl}%</button>
      <details><summary class="small">Escolher outro nível</summary><div class="lvgrid" style="margin-top:10px">${LV.map(l=>`<button data-lv="${l}">${l}%</button>`).join("")}</div></details></section>
      ${enTop}${w? `<section class="card stack"><h3>A reforçar (${w})</h3><p class="small">Perguntas que falhaste. Acerta-as com certeza e saem da lista.</p><button id="err-go">Treinar os erros</button></section>`:""}`;
  }
  view.innerHTML = `<button class="ghost" id="tr-back">← Disciplinas</button>
  <section class="stack"><h2>${esc(subjLabel(s))}</h2>${t? `<p class="small">Teste ${quando(t.data)} · ${(t.temas||[]).length} temas</p>`:""}</section>
  ${main}
  ${temas.length? `<section class="card stack"><h3>Por tema</h3>${temas.map(x=>{ const m = temaMastery(x); const pct = m===null? null : Math.round(m*100); const ok = (x.k||[]).length && hasContent(s);
    return `<button class="tema-row" data-t="${x.id}" ${ok && s!=="ma"?"":"disabled"}><span style="flex:1;text-align:left">${esc(x.t)}${t && (t.temas||[]).includes(x.id)? ' <span class="tag small">teste</span>':""}<span class="bar"><i style="width:${pct??0}%;background:${pct!==null&&pct>=90?"var(--ok)":"var(--accent)"}"></i></span></span><span class="small muted">${!ok? "sem perguntas" : pct===null? "novo" : pct>=90? "✓" : pct+"%"}</span></button>`; }).join("")}</section>`:""}
  ${NOTES? `<details class="card"><summary><b>Resumo rápido</b></summary><div class="stack" style="margin-top:10px">${NOTES}</div></details>`:""}
  ${resumosDe(s)}
  ${({pt:1,fq:1,fr:1,en:1,ma:1})[s]? `<p class="small"><button class="ghost" id="old-go">Mais treinos de ${esc(subjLabel(s))}</button></p>`:""}`;
  $("#tr-back").onclick = ()=>{ TR.subj = null; renderTreinar(); };
  const q = id => document.getElementById(id);
  if (q("sim-go")) q("sim-go").onclick = ()=>startLevel(s, sg.lvl);
  view.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>startLevel(s, +b.dataset.lv));
  if (q("err-go")) q("err-go").onclick = ()=>startLevel(s, 80, {focus:true, n:12});
  if (q("en-o")) q("en-o").onclick = ()=>startOuvir();
  if (q("en-f")) q("en-f").onclick = ()=>startFalar();
  if (q("ma-go")) q("ma-go").onclick = ()=>startSession("Matemática", "ma", buildGen("ma", 12, ["ma.abs","ma.set","ma.sum","ma.cmp"]));
  if (q("old-go")) q("old-go").onclick = ()=>setTab(s);
  view.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{ const x = itemById(b.dataset.t); let list = buildLevel(s, 70, {skills:x.k}).slice(0,10);
    if (!list.length){ const cs = shuffle(bankOf(s).filter(q=>q.t==="card" && (x.k||[]).includes(q.k))).slice(0,6); if (cs.length){ startSession(x.t, s, cs); return; } }
    if (!list.length){ toast("Ainda não há perguntas para este tema.", true); return; }
    startSession(x.t, s, list, "treino"); });
}

/* ============================================================
   EU: só o que é dela
   ============================================================ */
function renderEU2(){
  view.innerHTML = `<section class="stack"><h2>Eu</h2></section>
  ${gameCard()}
  ${badgesSection()}
  ${skinCard()}
  ${cloudCard()}
  <details class="card"><summary><b>Mais</b></summary><div class="stack" style="margin-top:10px">
    <section class="stack"><h3>Mandar ao Claude</h3><p class="small">Copia o resumo e cola-o numa conversa com o Claude.</p><button id="copy">Copiar resumo</button></section>
    <div id="bk"></div>
    <section class="stack"><h3>Porque é que a app funciona assim</h3><ul class="small" style="margin:0;padding-left:20px;display:grid;gap:6px">
      <li>Puxar da memória fixa mais do que reler.</li><li>O que acertas volta daqui a 1, 2, 4, 7 e 14 dias, para não esquecer.</li>
      <li>Misturar temas treina-te para escolher a regra certa, como no teste.</li><li>Dizer se tinhas a certeza mostra os erros mais traiçoeiros.</li></ul></section>
    <p class="small muted" id="sync"></p></div></details>`;
  $("#bk").outerHTML = backupCard();
  renderSync(); bindBackup(); bindSkin(); bindCloud();
  $("#copy").onclick = async ()=>{ try { await navigator.clipboard.writeText(resumoText()); $("#copy").textContent="Copiado"; } catch(e){ $("#copy").textContent="Não deu para copiar"; } };
}

/* ============================================================
   PAI: painel (métricas) e matéria e testes (configuração)
   ============================================================ */
let IMP = null;   // progresso trazido da app antiga pelo pai (importacao/atual)
function kidState(){ const k = CK.kids.filter(k=>k.id!==CK.me).sort((a,b)=>b.updated-a.updated)[0]; if (k) return k.st;
  if (IMP && IMP.state){ try { return Object.assign(blank(), JSON.parse(IMP.state)); } catch(e){} } return null; }
function parseProgresso(txt){ txt = String(txt||"").trim().replace(/^MISSAO100:/, ""); let d = JSON.parse(txt); if (d.state && typeof d.state==="string") d = JSON.parse(d.state); if (!d.items || !d.log) throw new Error("formato"); return d; }
function watchImport(fs){
  fs.doc("importacao/atual").onSnapshot(d=>{ IMP = d.exists? d.data() : null;
    // na app dela: adota o progresso trazido pelo pai se for mais completo do que o que tem
    if (IMP && ROLE==="aluna" && !VIEWAS && (S.importT||0) < (IMP.t||0)){
      try { const st = JSON.parse(IMP.state); if ((st.log||[]).length > (S.log||[]).length){ const ui = S.ui; S = Object.assign(blank(), st); if (ui) S.ui = ui; S.importT = IMP.t; save(); if (dbRef) pushDb(); toast("Recebeste o progresso da app antiga.", true); }
        else { S.importT = IMP.t; save(); } } catch(e){}
    }
    if (!session) render(); }, ()=>{});
}
function importCard(){
  const k = CK.kids.filter(k=>k.id!==CK.me).length;
  return `<section class="card stack"><h3>Trazer o progresso da app antiga</h3>
  <p class="small">${k? "A aluna já tem progresso nesta app. Só use isto se faltar o histórico antigo." : IMP? "Progresso antigo recebido. Passa para a app dela quando ela entrar." : "1. Na app antiga, em Eu, carregue em «Copiar progresso». 2. Cole aqui e carregue em Enviar."}</p>
  <textarea id="imp-txt" placeholder="Cole aqui o progresso" style="min-height:70px;font-size:16px"></textarea>
  <div class="row"><button id="imp-go">Enviar para a app dela</button></div><p class="small muted" id="imp-msg"></p></section>`;
}
function bindImport(){
  const b = document.getElementById("imp-go"); if (!b) return;
  b.onclick = async ()=>{ const m = $("#imp-msg"); let t = $("#imp-txt").value; if (!t){ try { t = await navigator.clipboard.readText(); } catch(e){} }
    let d; try { d = parseProgresso(t); } catch(e){ m.textContent = "Isto não parece o progresso da app antiga. Confirme que copiou tudo."; return; }
    if (!(FB.ready && FB.user)){ m.textContent = "Entre primeiro com a sua conta."; return; }
    m.textContent = "A enviar…";
    try { await firebase.firestore().doc("importacao/atual").set({state: JSON.stringify(d), t: Date.now(), n: (d.log||[]).length}); m.textContent = `Enviado: ${Object.keys(d.items||{}).length} perguntas e ${(d.log||[]).length} respostas. Já aparece no painel.`; render(); }
    catch(e){ m.textContent = "A nuvem recusou ("+(e.code||"erro")+"). Confirme as regras do Firebase."; } };
}
function withState(st, fn){ const keep = S; S = st; try { return fn(); } finally { S = keep; } }
function renderPainel(){
  const keep = CK.kids; const imp = !CK.kids.some(k=>k.id!==CK.me) && kidState();
  if (imp){ CK.kids = CK.kids.concat([{id:"importado", updated:(IMP&&IMP.t)||0, st:imp}]); if (!CK.loaded) CK.loaded = true; }
  try { renderPai(); } finally { CK.kids = keep; }
  const st = kidState();
  const notas = (PL.testes||[]).filter(x=>x.nota!=null && x.nota!=="").sort((a,b)=>a.data<b.data?1:-1);
  let html = feriasPaiCard();
  html += `<section class="card stack"><h3>Próximos testes</h3>${proxTestes().map(x=>`<div class="stack" style="gap:6px;padding:8px 0;border-bottom:1px solid var(--line)"><b>${esc(subjLabel(x.subj))}${x.nome? " · "+esc(x.nome):""} · ${quando(x.data)}</b>${st? previsaoHTML(previsao(x.subj, st), true) : '<p class="small muted">Ainda sem dados dela.</p>'}</div>`).join("") || `<p class="small muted">Nenhum teste marcado.</p>`}
    ${notas.length? `<h3 style="margin-top:8px">Notas</h3>${notas.map(x=>`<p class="small">${esc(subjLabel(x.subj))} · ${fmtDay(x.data)}: <b>${esc(String(x.nota))}</b></p>`).join("")}`:""}</section>`;
  if (st) html += withState(st, ()=>{ const days = Object.entries(S.days).sort().slice(-14); const tc = {C:0,A:0,L:0,V:0}; (S.errors||[]).forEach(e=>{ if (tc[e.type]!==undefined) tc[e.type]++; });
    const mx = Math.max(1, ...days.map(([d,v])=>v.n));
    return `<section class="card stack"><h3>Perguntas por dia (14 dias)</h3>${days.length? `<div style="display:flex;gap:4px;align-items:flex-end;height:90px">${days.map(([d,v])=>`<div title="${d}: ${v.c}/${v.n}" style="flex:1;background:var(--accent);opacity:.85;height:${Math.max(4,Math.round(86*v.n/mx))}px;border-radius:3px"></div>`).join("")}</div>`:"<p class='small muted'>Sem dados.</p>"}</section>
    <section class="card stack"><h3>Missões escolhidas (14 dias)</h3>${(()=>{ const m = Object.entries(S.m2||{}).filter(([d])=>dayDiff(d, today())<14).map(([,v])=>v===true?"m":v); const c = {b:0,m:0,p:0}; m.forEach(v=>c[v]!==undefined&&c[v]++); return `<p class="small">🟢 Manter ${c.b} · 🔵 Subir ${c.m} · 🔴 100% ${c.p} · sem missão ${14-m.length}</p>`; })()}</section>
    <section class="card stack"><h3>Tipos de erro</h3><p class="small">Conceito ${tc.C} · Atenção ${tc.A} · Leitura ${tc.L} · Vocabulário ${tc.V}</p></section>
    <section class="card stack"><h3>Domínio por tema</h3>${Object.keys(SKILLS).filter(k=>mastery(k)!==null).map(meterRow).join("") || "<p class='small muted'>Sem dados.</p>"}</section>`; });
  html = `<section class="card stack"><div class="row" style="justify-content:space-between;align-items:center"><span class="small">Ver a app tal como ela a vê, com os dados dela.</span><button class="primary" id="ver-ela">Ver como a aluna</button></div></section>` + html;
  const first = view.querySelector("section"); if (first) first.insertAdjacentHTML("afterend", html); else view.insertAdjacentHTML("beforeend", html);
  view.insertAdjacentHTML("beforeend", importCard() + contaPai()); bindContaPai(); bindImport();
  $("#ver-ela").onclick = verComoEla; bindFeriasCard();
  if (!(window.claude && window.claude.use)) view.querySelectorAll("section").forEach(sec=>{ const h = sec.querySelector("h3"); if (h && /tutor|Estimativa de nota/i.test(h.textContent)) sec.remove(); });
}

let MT = {subj:null, edit:null};
function renderMateria(){
  if (MT.edit) return renderTesteEdit();
  const subj = MT.subj || Object.keys(MAPA)[0];
  const d = dadasOf(subj); const its = itensOf(subj);
  const groups = [...new Set(its.map(x=>x.g))];
  const t = today();
  const pend = (PL.testes||[]).filter(x=>x.data<t && (x.nota==null || x.nota==="")).sort((a,b)=>a.data<b.data?1:-1);
  const falta = []; Object.keys(MAPA).forEach(s=>{ const tt = testeDe(s); const ids = new Set([...dadasOf(s), ...((tt&&tt.temas)||[])]);
    itensOf(s).forEach(x=>{ if (ids.has(x.id) && !(x.k||[]).length) falta.push(subjLabel(s)+": "+x.t); }); });
  view.innerHTML = `
  <section class="stack"><h2>Matéria e testes</h2><p class="small muted">O que marcar aqui aparece logo na app da aluna.</p></section>
  <section class="card stack"><div class="row" style="justify-content:space-between"><h3>Testes</h3><button class="primary" id="t-new">+ Novo teste</button></div>
    ${proxTestes().map(x=>`<button class="subj-row" data-edit="${x.id}"><span class="dot ${x.subj}"></span><span style="flex:1;text-align:left"><b>${esc(subjLabel(x.subj))}${x.nome? " · "+esc(x.nome):""}</b> · ${fmtDay(x.data)}<br><span class="small muted">${(x.temas||[]).length? (x.temas.length+" temas") : "<b>falta escolher a matéria</b>"} · ${quando(x.data)}</span></span><span>›</span></button>`).join("") || `<p class="small muted">Nenhum teste marcado.</p>`}
    ${pend.length? `<h3 style="margin-top:6px">Que nota teve?</h3>${pend.slice(0,4).map(x=>`<div class="row"><span style="flex:1">${esc(subjLabel(x.subj))} · ${fmtDay(x.data)}</span><input data-nota="${x.id}" inputmode="decimal" placeholder="ex.: 87%" style="width:110px;font-size:16px"></div>`).join("")}`:""}
  </section>
  <section class="card stack"><h3>Matéria dada</h3><p class="small muted">Toca nos temas que a turma já deu.</p>
    <div class="chips">${Object.keys(MAPA).map(s=>`<button data-ms="${s}" aria-pressed="${s===subj}">${esc(subjLabel(s))}</button>`).join("")}</div>
    ${groups.map(g=>{ const gi = its.filter(x=>x.g===g); const all = gi.every(x=>d.has(x.id));
      return `${g? `<div class="row" style="justify-content:space-between;margin-top:6px"><b class="small">${esc(g)}</b><button class="ghost small" data-grp="${esc(g)}">${all?"Desmarcar":"Marcar todos"}</button></div>`:""}
      ${gi.map(x=>`<label class="check-row"><input type="checkbox" data-dada="${x.id}" ${d.has(x.id)?"checked":""}><span style="flex:1">${esc(x.t)}</span>${(x.k||[]).length? "" : '<span class="small muted">sem perguntas</span>'}</label>`).join("")}`; }).join("")}
  </section>
  ${falta.length? `<section class="card stack warn-card"><h3>Faltam perguntas</h3><p class="small">Para estes temas a app ainda não tem perguntas. Mande fotos da matéria ao Claude.</p><ul class="small" style="margin:0;padding-left:18px">${falta.slice(0,8).map(f=>`<li>${esc(f)}</li>`).join("")}</ul>${falta.length>8? `<p class="small muted">e mais ${falta.length-8}.</p>`:""}</section>`:""}`;
  $("#t-new").onclick = ()=>{ MT.edit = {id:"t"+Date.now(), subj: subj, data: addDays(today(), 7), temas: null, nova:true}; renderMateria(); window.scrollTo(0,0); };
  view.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>{ MT.edit = JSON.parse(JSON.stringify((PL.testes||[]).find(x=>x.id===b.dataset.edit))); renderMateria(); window.scrollTo(0,0); });
  view.querySelectorAll("[data-ms]").forEach(b=>b.onclick=()=>{ MT.subj = b.dataset.ms; renderMateria(); });
  view.querySelectorAll("[data-dada]").forEach(c=>c.onchange=()=>{ const set = dadasOf(subj); c.checked? set.add(c.dataset.dada) : set.delete(c.dataset.dada);
    PL.dadas = Object.assign({}, PL.dadas, {[subj]: itensOf(subj).map(x=>x.id).filter(id=>set.has(id))}); savePlano(); });
  view.querySelectorAll("[data-grp]").forEach(b=>b.onclick=()=>{ const gi = its.filter(x=>x.g===b.dataset.grp).map(x=>x.id); const set = dadasOf(subj); const all = gi.every(id=>set.has(id));
    gi.forEach(id=> all? set.delete(id) : set.add(id)); PL.dadas = Object.assign({}, PL.dadas, {[subj]: itensOf(subj).map(x=>x.id).filter(id=>set.has(id))}); savePlano(); renderMateria(); });
  view.querySelectorAll("[data-nota]").forEach(inp=>inp.onchange=()=>{ const x = (PL.testes||[]).find(y=>y.id===inp.dataset.nota); if (x){ x.nota = inp.value.trim(); savePlano(); toast("Nota guardada."); renderMateria(); } });
}
/* matéria sugerida para um teste novo: o que foi dado e ainda não saiu em testes anteriores da disciplina */
function sugeridos(subj, exceptId){
  const usados = new Set(); (PL.testes||[]).filter(x=>x.subj===subj && x.id!==exceptId).forEach(x=>(x.temas||[]).forEach(id=>usados.add(id)));
  const dd = [...dadasOf(subj)]; const novos = dd.filter(id=>!usados.has(id));
  return novos.length? novos : dd;
}
function renderTesteEdit(){
  const e = MT.edit; if (e.temas===null) e.temas = sugeridos(e.subj, e.id);
  const its = itensOf(e.subj); const d = dadasOf(e.subj); const sel = new Set(e.temas);
  const showAll = !!e.all; const lista = showAll? its : its.filter(x=>d.has(x.id) || sel.has(x.id));
  view.innerHTML = `<button class="ghost" id="te-back">← Matéria e testes</button>
  <section class="stack"><h2>${e.nova? "Novo teste" : "Editar teste"}</h2></section>
  <section class="card stack"><h3>1. Disciplina</h3><div class="chips">${Object.keys(MAPA).map(s=>`<button data-es="${s}" aria-pressed="${s===e.subj}">${esc(subjLabel(s))}</button>`).join("")}</div></section>
  <section class="card stack"><h3>2. Data</h3><input type="date" id="te-date" value="${e.data}" style="font-size:16px"></section>
  <section class="card stack"><h3>3. Matéria que sai</h3><p class="small muted">Já vem escolhida a matéria dada desde o último teste. Ajuste se for preciso.</p>
    ${lista.length? lista.map(x=>`<label class="check-row"><input type="checkbox" data-et="${x.id}" ${sel.has(x.id)?"checked":""}><span style="flex:1">${esc(x.t)}</span>${(x.k||[]).length? "" : '<span class="small muted">sem perguntas</span>'}</label>`).join("") : `<p class="small muted">Ainda não há matéria dada marcada nesta disciplina.</p>`}
    <button class="ghost small" id="te-all">${showAll? "Mostrar só a matéria dada" : "Mostrar toda a matéria do ano"}</button></section>
  <div class="row"><button class="primary" id="te-save">Guardar teste</button>${e.nova? "" : `<button class="ghost" id="te-del">Apagar</button>`}</div>`;
  $("#te-back").onclick = ()=>{ MT.edit = null; renderMateria(); };
  view.querySelectorAll("[data-es]").forEach(b=>b.onclick=()=>{ e.subj = b.dataset.es; e.temas = null; e.all = false; renderTesteEdit(); });
  $("#te-date").onchange = ev=>{ e.data = ev.target.value; };
  view.querySelectorAll("[data-et]").forEach(c=>c.onchange=()=>{ const s = new Set(e.temas); c.checked? s.add(c.dataset.et) : s.delete(c.dataset.et); e.temas = its.map(x=>x.id).filter(id=>s.has(id)); });
  $("#te-all").onclick = ()=>{ e.all = !e.all; renderTesteEdit(); };
  $("#te-save").onclick = ()=>{ if (!e.data){ toast("Falta a data."); return; } const x = {id:e.id, subj:e.subj, data:e.data, temas:e.temas||[], nota:e.nota??null, ed:true}; if (e.hora) x.hora = e.hora; if (e.nome) x.nome = e.nome;
    PL.testes = (PL.testes||[]).filter(y=>y.id!==e.id).concat([x]);
    // o que sai no teste conta como dado
    const set = dadasOf(e.subj); x.temas.forEach(id=>set.add(id)); PL.dadas = Object.assign({}, PL.dadas, {[e.subj]: itensOf(e.subj).map(y=>y.id).filter(id=>set.has(id))});
    savePlano(); MT.edit = null; toast("Teste guardado."); renderMateria(); };
  const del = $("#te-del"); if (del) del.onclick = ()=>{ PL.testes = (PL.testes||[]).filter(y=>y.id!==e.id); PL.removidos = (PL.removidos||[]).concat([e.id]); savePlano(); MT.edit = null; renderMateria(); };
}

/* modo de demonstração do painel do pai sem conta (só para testes locais): abrir com #pai */
if (location.hash==="#pai" && !self.FB_CONFIG_FORCE){ setTimeout(()=>{ ROLE = "aluna"; setRole("pai"); }, 0); }

/* ============================================================
   PREVISÃO DE NOTA, EVOLUÇÃO E PONTOS POR HORA
   Leitura (estimativa, não facto): domínio de cada tema do teste (últimas respostas),
   misturado com o último simulado com perguntas novas; a margem cresce com os temas ainda sem dados.
   Pontos por hora: reta entre horas de treino acumuladas e % de acertos por dia na matéria do teste.
   Calibrar com as notas reais que o pai regista.
   ============================================================ */
const mean = a => a.reduce((x,y)=>x+y,0)/a.length;
function previsao(subj, st){
  return withState(st||S, ()=>{
    const t = testeDe(subj); if (!t) return null;
    const temas = (t.temas||[]).map(itemById).filter(Boolean); if (!temas.length) return null;
    const ms = temas.map(temaMastery); const known = ms.filter(m=>m!==null);
    const avgK = known.length? mean(known) : null;
    const comp = temas.map((x,i)=> ms[i]!==null? ms[i] : (x.k||[]).length? 0.45 : (avgK ?? 0.5));
    let p = mean(comp)*100;
    const r = readiness(subj); if (r && r.d && dayDiff(r.d, today())<=7) p = 0.5*p + 0.5*r.score;
    const cover = known.length/temas.length;
    const ks = new Set(testSkills(subj));
    // por dia: acertos na matéria do teste e minutos de treino
    const days = {};
    sessionsOf(S).forEach(se=>{ const d = new Date(se.start); const key = d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
      const inK = Object.entries(se.skills).filter(([k])=>ks.has(k)).reduce((a,[,n])=>a+n,0); const tot = Object.values(se.skills).reduce((a,n)=>a+n,0)||1;
      const min = ((se.end-se.start)/60000 + 0.5) * inK/tot; (days[key] = days[key] || {min:0}).min += min; });
    (S.log||[]).forEach(x=>{ if (!ks.has(x.k)) return; const o = days[x.d] || (days[x.d] = {min:0}); o.n=(o.n||0)+1; if (x.ok) o.c=(o.c||0)+1; });
    const serie = Object.entries(days).filter(([d,v])=>(v.n||0)>=5).sort().slice(-14);
    let acc = 0; const pts = serie.map(([d,v])=>{ acc += v.min/60; return {d, h:acc, y:100*v.c/v.n}; });
    const ult7 = pts.filter(o=>dayDiff(o.d, today())<=7);
    const evol = ult7.length>=2? Math.round(ult7[ult7.length-1].y - ult7[0].y) : null;
    let pph = null;
    if (pts.length>=3 && acc>=0.75){ const mx = mean(pts.map(o=>o.h)), my = mean(pts.map(o=>o.y));
      const vx = mean(pts.map(o=>(o.h-mx)**2)); if (vx>0){ pph = mean(pts.map(o=>(o.h-mx)*(o.y-my)))/vx; pph = Math.max(0, Math.min(15, pph)); } }
    const horas7 = Object.entries(days).filter(([d])=>dayDiff(d, today())<=7).reduce((a,[,v])=>a+v.min,0)/60;
    const falta = pph? Math.max(0, (95-p)/pph) : null;
    return {nota: Math.round(p), margem: Math.round(6 + 14*(1-cover)), cover, evol, pph: pph===null? null : Math.round(pph*10)/10, horas7: Math.round(horas7*10)/10, falta: falta===null? null : Math.round(falta*10)/10, teste: t};
  });
}
function previsaoHTML(pv, forPai){
  if (!pv) return "";
  const ev = pv.evol===null? "" : `<span class="${pv.evol>=0?"up":"down"}">${pv.evol>=0?"▲ +":"▼ "}${pv.evol} pontos esta semana</span>`;
  const ritmo = pv.pph? (forPai? `Cada hora de treino nesta matéria tem valido ≈ <b>+${pv.pph} pontos</b>.${pv.falta? ` Para chegar aos 95%: ≈ <b>${pv.falta} h</b>.`:""}` : `Cada hora de treino tem-te dado ≈ <b>+${pv.pph} pontos</b>.${pv.falta? ` Faltam ≈ ${Math.max(1,Math.round(pv.falta*60/15))} missões para os 95%.`:""}`)
    : (forPai? "Ainda sem dados para o ritmo: precisa de 3 dias de treino nesta matéria." : "Treina 3 dias e eu calculo quanto sobe a tua nota por hora.");
  return `<div class="prev"><div><span class="small muted">Nota prevista</span><div class="prev-n">${pv.nota}%<span class="small muted"> ±${pv.margem}</span></div></div><div class="small">${ev}</div></div>
    <p class="small">${ritmo}</p>${forPai? `<p class="small muted">Treino nesta matéria nos últimos 7 dias: ${pv.horas7} h. Estimativa a partir das respostas na app; fica mais certa com as notas reais.</p>`:""}`;
}


/* ============================================================
   FÉRIAS DE NATAL (22/12): plano por dias dentro da app.
   Dados em BANCO.FERIAS e BANCO.RESUMOS (gen_ferias.py). O que ela marca fica em S.fer
   e segue para a nuvem com o resto do progresso.
   S.fer["1-0"] = {d:"2026-12-22", e:0|1 (0 = no máximo 1 erro), p, de (pontos nos mini-testes)}
   ============================================================ */
const FER = BANCO.FERIAS || null;
const RESUMOS = BANCO.RESUMOS || {};
const FER_XP = {en:20, bl:20, mt:30, ex:15};
let FV = {dia:null, sol:{}, abertos:null};   // o que está aberto no ecrã

const ferDiaI = d => FER? FER.dias.findIndex(x=>x.d===d) : -1;
const ferBlocos = i => i==="x"? FER.extra : FER.dias[i].b;
const ferKey = (i,j) => (i==="x"? "x" : i+1) + "-" + j;
const ferFeitos = (i, st) => ferBlocos(i).filter((b,j)=>((st||S).fer||{})[ferKey(i,j)]).length;
const ferCompleto = (i, st) => ferFeitos(i, st)===ferBlocos(i).length;
const ferMin = i => ferBlocos(i).reduce((a,b)=>a+b.min,0);
const ferData = d => { const x = new Date(d+"T12:00"); return ["dom","seg","ter","qua","qui","sex","sáb"][x.getDay()]+" "+x.getDate()+"/"+(x.getMonth()+1); };
function ferTitulo(i){
  const bl = ferBlocos(i).filter(b=>b.tipo==="bl").map(b=>b.t), mt = ferBlocos(i).filter(b=>b.tipo==="mt").map(b=>b.t.replace("Mini-teste de ",""));
  const m = mt.length? `mini-teste${mt.length>1?"s":""} de ${mt.join(", ")}` : "";
  const t = bl.concat(m||[]).join(bl.length + mt.length===2? " e " : ", "); return t[0].toUpperCase()+t.slice(1);
}
/* sequência de dias: estudar no papel também conta, e os dias livres do plano não a quebram */
function ferEstudou(d, st){ return Object.values((st||S).fer||{}).some(x=>x.d===d); }
function ferLivre(d){ return !!(FER && FER.livres.includes(d)); }

/* ---------- cartão no Hoje ---------- */
function feriasCard(){
  const t = today(); if (!FER || t<FER.ini || t>FER.ate) return "";
  if (t>FER.fim) return `<section class="card stack hero"><p class="eyebrow">Inglês, 15 minutos por noite</p><h2>Até ao Speaking</h2>
    <div class="notes">${FER.depois}</div><div class="row"><button data-fer="lista">Plano e resumos das férias</button></div></section>`;
  const i = ferDiaI(t); const porFazer = FER.dias.map((x,k)=>k).filter(k=>FER.dias[k].d<t && !ferCompleto(k));
  const falta = porFazer.length? `<p class="small muted">Por acabar: dia ${porFazer.map(k=>k+1).join(", ")}. Não juntes dois dias: deixa para quando tiveres mais tempo.</p>` : "";
  if (i<0){ const p = FER.dias.findIndex(x=>x.d>t);
    return `<section class="card stack hero"><p class="eyebrow">Férias de Natal</p><h2>Hoje é dia livre</h2><p class="small">O dia ${p+1} é ${quando(FER.dias[p].d)}: ${esc(ferTitulo(p))}.</p>${falta}
      <div class="row"><button data-fer="lista">Ver o plano</button></div></section>`; }
  const n = ferFeitos(i), tot = ferBlocos(i).length;
  if (n===tot) return `<section class="card stack mission done"><p class="eyebrow">Férias de Natal</p><h2>Dia ${i+1} feito ✓</h2><p>O resto do dia é teu.</p>${falta}<div class="row"><button data-fer="lista">Ver o plano</button></div></section>`;
  return `<section class="card stack mission"><p class="eyebrow">Férias de Natal · ${ferMin(i)} minutos</p><h2>Dia ${i+1}: ${esc(ferTitulo(i))}</h2>
    <ul class="fer-mini">${ferBlocos(i).map((b,j)=>`<li>${(S.fer||{})[ferKey(i,j)]?"✓":"○"} ${esc(b.t)}${b.tipo==="en"?": "+esc(b.sub.toLowerCase()):""} <span class="muted">· ${b.min} min</span></li>`).join("")}</ul>
    <button class="primary big-btn" data-fer="${i}">${n? "Continuar" : "Começar o dia "+(i+1)}</button>${falta}
    <button class="ghost small" data-fer="lista">Ver os 9 dias</button></section>`;
}
function bindFeriasCard(){ view.querySelectorAll("[data-fer]").forEach(b=>b.onclick=()=>abrirFerias(b.dataset.fer)); }
function abrirFerias(x){ FV = {dia: x==="lista"? null : x==="x"? "x" : +x, sol:{}, abertos:null}; setTab("ferias"); }

/* ---------- lista dos dias ---------- */
function renderFerias(){
  if (!FER){ setTab("hoje"); return; }
  if (FV.dia!==null) return renderFeriasDia(FV.dia);
  const st = ferEstado(); const t = today();
  view.innerHTML = `<button class="ghost" id="fer-back">← ${ROLE==="pai"?"Painel":"Hoje"}</button>
  <section class="stack"><h2>Férias de Natal</h2><p class="small">9 dias, cerca de 1 hora. Começa sempre pelo Inglês. Livres: 24, 25 e 31/12 e 1/01.</p>
    <p class="small"><b>Só tens meia hora?</b> Faz o Inglês, o primeiro resumo e 3 exercícios.</p></section>
  <section class="stack">${FER.dias.map((x,i)=>{ const n = ferFeitos(i, st), tot = x.b.length;
    return `<button class="subj-row${x.d===t?" fer-hoje":""}" data-dia="${i}"><span class="fer-n${n===tot?" ok":""}">${n===tot?"✓":i+1}</span><span style="flex:1;text-align:left"><b>${esc(ferTitulo(i))}</b><br><span class="small muted">${x.d===t?"hoje":ferData(x.d)} · ${ferMin(i)} min${n && n<tot? ` · ${n} de ${tot} feitos`:""}</span></span><span aria-hidden="true">›</span></button>`; }).join("")}
    <button class="subj-row" data-dia="x"><span class="fer-n">+</span><span style="flex:1;text-align:left"><b>Extra, se te apetecer</b><br><span class="small muted">Português, Francês e escrita</span></span><span aria-hidden="true">›</span></button></section>
  <details class="card"><summary><b>Como estudar cada bloco</b></summary><ol class="small fer-ol"><li>Lê o resumo (5 a 10 minutos).</li><li>Tapa e conta por palavras tuas. O que não saiu, lê outra vez.</li><li>Faz os exercícios num papel, sem olhar. Ao lado, a tua confiança de 1 a 5.</li><li>Vê as soluções e marca cada erro: conceito, atenção, leitura do enunciado ou vocabulário.</li></ol><p class="small">Um bloco fica feito com 1 erro, no máximo. ◇ quer dizer: se ainda não deste esta parte nas aulas, salta-a.</p></details>
  <details class="card"><summary><b>Depois das férias: Inglês até 20/01</b></summary><div class="notes" style="margin-top:10px">${FER.depois}</div></details>
  <section class="stack"><h3>Todos os resumos</h3>${Object.keys(RESUMOS).map(id=>resumoDet(id)).join("")}</section>`;
  $("#fer-back").onclick = ()=>setTab(ROLE==="pai"?"painel":"hoje");
  view.querySelectorAll("[data-dia]").forEach(b=>b.onclick=()=>{ FV = {dia: b.dataset.dia==="x"? "x" : +b.dataset.dia, sol:{}, abertos:null}; renderFerias(); window.scrollTo(0,0); });
}
function resumoDet(id, so){ const r = RESUMOS[id], t = r.t[0].toUpperCase()+r.t.slice(1);
  return `<details class="card"><summary><span class="fer-sum">${so? `<b>${esc(t)}</b>` : `<b>${esc(subjLabel(r.s))}</b><span class="small muted">${esc(t)}</span>`}</span></summary><div class="notes fer-txt">${r.h}</div></details>`; }
function resumosDe(s){ const ids = Object.keys(RESUMOS).filter(id=>RESUMOS[id].s===s); return ids.length? `<section class="stack"><h3>Resumos</h3>${ids.map(id=>resumoDet(id, true)).join("")}</section>` : ""; }

/* ---------- um dia ---------- */
function ferEstado(){ return ROLE==="pai"? (kidState() || blank()) : S; }
function renderFeriasDia(i){
  const bs = ferBlocos(i); const st = ferEstado(); const pai = ROLE==="pai"; const marca = (st.fer||{});
  if (!FV.abertos){ const p = bs.findIndex((b,j)=>!marca[ferKey(i,j)]); FV.abertos = {[p<0? 0 : p]:true}; }
  view.innerHTML = `<button class="ghost" id="fer-back">← Os 9 dias</button>
  <section class="stack"><p class="eyebrow">${i==="x"? "Extra" : `Dia ${i+1} · ${ferData(FER.dias[i].d)} · ${ferMin(i)} minutos`}</p><h2>${i==="x"? "Se te apetecer" : esc(ferTitulo(i))}</h2></section>
  ${bs.map((b,j)=>{ const m = marca[ferKey(i,j)];
    return `<details class="card fer-bl" data-j="${j}" ${FV.abertos[j]?"open":""}><summary><span class="fer-n${m? (m.e? " rever":" ok"):""}">${m? (m.e?"↻":"✓") : j+1}</span><span class="fer-sum"><b>${esc(b.t)}</b><span class="small muted">${b.sub? esc(b.sub)+" · ":""}${b.min} min${m && m.p!=null? ` · ${m.p} em ${m.de}`:""}</span></span></summary>
      <div class="fer-txt">${ferCorpo(b, i, j, m, pai)}</div></details>`; }).join("")}
  ${!pai && i!=="x" && ferCompleto(i)? `<section class="card stack mission done"><h2>Dia ${i+1} feito ✓</h2><p>O resto do dia é teu.</p><button class="primary" id="fer-hoje">Voltar ao Hoje</button></section>` : ""}`;
  $("#fer-back").onclick = ()=>{ FV.dia = null; renderFerias(); window.scrollTo(0,0); };
  const h = $("#fer-hoje"); if (h) h.onclick = ()=>setTab("hoje");
  view.querySelectorAll(".fer-bl").forEach(d=>d.addEventListener("toggle", ()=>{ FV.abertos[d.dataset.j] = d.open; }));
  view.querySelectorAll("[data-sol]").forEach(b=>b.onclick=()=>{ FV.sol[b.dataset.sol] = true; ferRedesenha(i); });
  view.querySelectorAll("[data-dit]").forEach(b=>b.onclick=()=>ditado(bs[+b.dataset.dit].dit, b));
  view.querySelectorAll("[data-ok]").forEach(b=>b.onclick=()=>ferMarca(i, +b.dataset.j, {e:+b.dataset.ok}));
  view.querySelectorAll("[data-pts]").forEach(b=>b.onclick=()=>{ const j = +b.dataset.pts, m = bs[j]; const alt = view.querySelector(`[data-salta="${j}"]`); const salta = !!(alt && alt.checked);
    const de = salta? 18 : m.pts, meta = salta? 17 : m.meta; const v = parseFloat(String(view.querySelector(`[data-nota="${j}"]`).value).replace(",", "."));
    if (!(v>=0 && v<=de)){ toast(`Escreve os teus pontos, de 0 a ${de}.`); return; }
    ferMarca(i, j, {e: v>=meta? 0 : 1, p:v, de}); });
  view.querySelectorAll("[data-treina]").forEach(b=>b.onclick=()=>{ TR.subj = b.dataset.treina; setTab("treinar"); });
}
function ferRedesenha(i){ const y = window.scrollY; renderFeriasDia(i); viewAsBar(); window.scrollTo(0,y); }
function ferCorpo(b, i, j, m, pai){
  const k = ferKey(i,j); const ver = FV.sol[k] || pai; let h = "";
  if (b.tipo==="en"){
    h += `<details class="fer-in"><summary>Como se faz</summary><div class="small stack"><p><b>Ouvir</b>: a app dita três números, uma palavra soletrada e uma data. Escreve num papel. Podes ouvir outra vez.</p><p><b>Escrever</b>: exercício curto, sem olhar para o resumo.</p><p><b>Falar</b>: em voz alta, de pé, com 3 frases (resposta, <i>because</i>, exemplo). Não há respostas erradas. Se quiseres conversar, diz ao Claude, por voz: «Let's talk: sessão N».</p></div></details>`;
    if (b.dit) h += `<p><strong>Ouvir</strong>: escreve num papel os 3 números, a palavra soletrada e a data.</p><p><button class="fer-play" data-dit="${j}">▶ Ouvir o ditado</button></p>`;
    h += `<div class="notes">${b.ex}</div>`;
    if (b.r) h += `<details class="fer-in"><summary>Resumo dos tempos verbais</summary><div class="notes">${RESUMOS[b.r].h}</div></details>`;
  } else if (b.tipo==="bl"){
    h += `<div class="notes">${RESUMOS[b.r].h}</div><h3 class="fer-ex">Agora tu, num papel</h3><div class="notes">${b.ex}</div>`;
  } else if (b.tipo==="mt"){
    h += `<p class="callout">Sem ajuda e com relógio: <b>${b.min} minutos</b>, ${b.pts} pontos. Meta: ${b.meta}.</p><div class="notes">${b.ex}</div>`;
  } else h += `<div class="notes">${b.ex}</div>`;
  const temSol = b.sol || b.dit;
  if (temSol && !ver) return h + `<button class="primary big-btn" data-sol="${k}">Já fiz. Ver as soluções</button>`;
  if (temSol) h += `<h3 class="fer-ex">Soluções</h3>${b.dit? `<p><strong>Ditado</strong>: ${b.dit.n.map(n=>n.toLocaleString("en-GB")).join(" · ")} · ${esc(b.dit.w)} · ${esc(b.dit.d)}. Meta: 5 em 5.</p>`:""}<div class="notes">${b.sol||""}</div>`;
  if (pai) return h;
  if (m) h += `<p class="fb ${m.e?"no":"ok"}">${m.e? `Registado. Já sabes o que rever: lê outra vez só essa parte.` : "Bloco feito ✓"}</p>${m.e && hasContent(b.s)? `<button data-treina="${b.s}">Treinar ${esc(subjLabel(b.s))} na app</button>`:""}`;
  if (b.tipo==="mt") return h + `<h3 class="fer-ex">${m?"Corrigir os pontos":"Quantos pontos tiveste?"}</h3>${b.s==="fq"? `<label class="check-row"><input type="checkbox" data-salta="${j}"><span>Saltei a pergunta 5, porque ainda não demos (18 pontos)</span></label>`:""}<div class="row"><input type="text" inputmode="decimal" data-nota="${j}" aria-label="Pontos" style="width:110px"><span>em ${b.pts}</span><button class="primary" data-pts="${j}">Guardar</button></div>`;
  if (!temSol || b.tipo==="ex") return h + (m? "" : `<button class="primary big-btn" data-ok="0" data-j="${j}">Feito</button>`);
  if (m && !m.e) return h;
  return h + `<h3 class="fer-ex">${m?"E agora, já saiu?":"Quantos erros tiveste?"}</h3><div class="row"><button class="primary" data-ok="0" data-j="${j}">0 ou 1</button>${m?"":`<button data-ok="1" data-j="${j}">2 ou mais</button>`}</div>`;
}
function ferMarca(i, j, r){
  const k = ferKey(i,j), f = S.fer || (S.fer = {}), novo = !f[k], antes = i!=="x" && ferCompleto(i);
  f[k] = Object.assign({}, f[k], r, {d: novo? today() : f[k].d});
  if (novo) gainXP(FER_XP[ferBlocos(i)[j].tipo]);
  save();
  if (novo){ FV.abertos = null; if (i!=="x" && !antes && ferCompleto(i)){ party(); toast(`<b>Dia ${i+1} feito!</b><br>O resto do dia é teu.`, true); } }
  ferRedesenha(i); renderHud(); $("#streak").textContent = streak();
  if (novo){ const a = view.querySelector(".mission.done") || view.querySelector(".fer-bl[open]"); if (a) a.scrollIntoView({block:"start"}); }
}

/* ---------- ditado: três números, uma palavra soletrada, uma data ---------- */
async function ditado(x, btn){
  if (!window.speechSynthesis){ toast("Este aparelho não lê em voz alta. Pede a alguém para te ler o ditado.", true); return; }
  const [, dia, mes, ano] = x.d.match(/^(\d+)\w+ (\w+) ?(\d+)?$/);
  const anoTxt = !ano? "" : +ano%100<10? ", "+numWords(+ano) : ", "+numWords(Math.floor(+ano/100))+" "+numWords(+ano%100);
  const partes = [...x.n.map(numWords), x.w.split("").join(", "), `the ${ORDW(+dia)} of ${mes}${anoTxt}`];
  const txt = btn.textContent; btn.disabled = true; btn.textContent = "A ditar…";
  for (const p of partes){ for (let v=0; v<2; v++){ if (!btn.isConnected) return; await speakEN(p + ".", 0.8); await new Promise(r=>setTimeout(r, v? 1800 : 900)); } }
  btn.disabled = false; btn.textContent = txt.replace("Ouvir o ditado", "Ouvir outra vez");
}

/* ---------- painel do pai ---------- */
function feriasPaiCard(){
  const t = today(); if (!FER || t>FER.ate) return "";
  const st = kidState() || blank(); const f = st.fer || {}; const feitos = FER.dias.filter((x,i)=>ferCompleto(i, st)).length;
  const notas = []; const rever = [];
  FER.dias.forEach((x,i)=>x.b.forEach((b,j)=>{ const m = f[ferKey(i,j)]; if (!m) return; if (m.p!=null) notas.push(`<p class="small">${esc(b.t)}: <b>${m.p} em ${m.de}</b> (${Math.round(100*m.p/m.de)}%)</p>`); if (m.e) rever.push(b.t); }));
  return `<section class="card stack"><h3>Férias de Natal</h3><p class="small">${feitos} de ${FER.dias.length} dias feitos.</p>
    <div class="fer-dias">${FER.dias.map((x,i)=>{ const n = ferFeitos(i, st), tot = x.b.length; return `<span class="fer-n${n===tot?" ok":n?" meio":""}" title="${ferData(x.d)}: ${n} de ${tot}">${n===tot?"✓":i+1}</span>`; }).join("")}</div>
    ${notas.join("")}${rever.length? `<p class="small">A rever: ${esc(rever.join(", "))}.</p>`:""}
    <button data-fer="lista">Ver o plano, os resumos e as soluções</button></section>`;
}
VIEWS0.ferias = ()=>renderFerias();

/* arranque */
applySkin(); buildTabs();
if (!(window.claude && window.claude.use)){ const tb = document.querySelector('[data-tab="tutor"]'); if (tb) tb.hidden = true; }
useShieldIfNeeded();
setTab("hoje");
if (S.exam && S.exam.phase==="exam") setTimeout(()=>toast("📝 Tens um simulador a meio.<br>Toca em «Continuar o simulador».", true), 900);
if (window.speechSynthesis){ try{ speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = ()=>{}; }catch(e){} }
(async()=>{ try{ if (window.claude && window.claude.use){ TTS = await window.claude.use("tts"); } }catch(e){ TTS=null; } })();
initCloud();