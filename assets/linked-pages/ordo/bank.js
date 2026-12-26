/* Ordo: the noun and verb bank, and the sentence maker.
   Two checks run on every sentence: the pairings below keep it sensible,
   and clear() makes sure the endings allow only one reading. */
(function(root){
'use strict';

/* Nouns: nominative, genitive, declension, gender, English, English plural, options.
   Options: sg (singular only) · mass (never "a") · bare (never "a" or "the") · ium (genitive plural -ium)
   · noPl (no genitive, dative or ablative plural) · on (English says "on," not "in") */
const NOUNS=`
puella puellae 1 f girl girls
regina reginae 1 f queen queens
femina feminae 1 f woman women
magistra magistrae 1 f teacher teachers
filia filiae 1 f daughter daughters noPl
discipula discipulae 1 f student students
amica amicae 1 f friend friends
ancilla ancillae 1 f maid maids
dea deae 1 f goddess goddesses noPl
nauta nautae 1 m sailor sailors
agricola agricolae 1 m farmer farmers
poeta poetae 1 m poet poets
pirata piratae 1 m pirate pirates
aquila aquilae 1 f eagle eagles
vacca vaccae 1 f cow cows
capra caprae 1 f goat goats
columba columbae 1 f dove doves
rosa rosae 1 f rose roses
corona coronae 1 f crown crowns
epistula epistulae 1 f letter letters
hasta hastae 1 f spear spears
cena cenae 1 f dinner dinners
fabula fabulae 1 f story stories
gemma gemmae 1 f jewel jewels
toga togae 1 f toga togas
statua statuae 1 f statue statues
porta portae 1 f gate gates
fenestra fenestrae 1 f window windows
sella sellae 1 f chair chairs on
mensa mensae 1 f table tables on
herba herbae 1 f grass grass sg,mass
stella stellae 1 f star stars
luna lunae 1 f moon moons sg
unda undae 1 f wave waves
aqua aquae 1 f water water sg,mass
pecunia pecuniae 1 f money money sg,mass
cura curae 1 f worry worries sg,bare
silva silvae 1 f forest forests
via viae 1 f road roads on
insula insulae 1 f island islands on
villa villae 1 f house houses
ripa ripae 1 f riverbank riverbanks on
schola scholae 1 f school schools
taberna tabernae 1 f shop shops
puer pueri 2 m boy boys
vir viri 2 m man men
servus servi 2 m slave slaves
filius filii 2 m son sons
amicus amici 2 m friend friends
discipulus discipuli 2 m student students
magister magistri 2 m teacher teachers
nuntius nuntii 2 m messenger messengers
legatus legati 2 m ambassador ambassadors
medicus medici 2 m doctor doctors
equus equi 2 m horse horses
lupus lupi 2 m wolf wolves
ursus ursi 2 m bear bears
taurus tauri 2 m bull bulls
agnus agni 2 m lamb lambs
asinus asini 2 m donkey donkeys
porcus porci 2 m pig pigs
gallus galli 2 m rooster roosters
liber libri 2 m book books
gladius gladii 2 m sword swords
anulus anuli 2 m ring rings
cibus cibi 2 m food food sg,mass
hortus horti 2 m garden gardens
ager agri 2 m field fields
campus campi 2 m plain plains on
murus muri 2 m wall walls
nidus nidi 2 m nest nests
ventus venti 2 m wind winds
donum doni 2N n gift gifts
telum teli 2N n weapon weapons
scutum scuti 2N n shield shields
saxum saxi 2N n rock rocks
verbum verbi 2N n word words
periculum periculi 2N n danger dangers sg,bare
templum templi 2N n temple temples
oppidum oppidi 2N n town towns
forum fori 2N n forum forums sg
theatrum theatri 2N n theater theaters
vinum vini 2N n wine wine sg,mass
pomum pomi 2N n apple apples
ovum ovi 2N n egg eggs
aurum auri 2N n gold gold sg,mass
frumentum frumenti 2N n grain grain sg,mass
poculum poculi 2N n cup cups
consilium consilii 2N n plan plans
auxilium auxilii 2N n help help sg,bare
monstrum monstri 2N n monster monsters
antrum antri 2N n cave caves
tectum tecti 2N n roof roofs on
bellum belli 2N n war wars
rex regis 3 m king kings
pater patris 3 m father fathers
mater matris 3 f mother mothers
frater fratris 3 m brother brothers
soror sororis 3 f sister sisters
uxor uxoris 3 f wife wives
miles militis 3 m soldier soldiers
dux ducis 3 m leader leaders
imperator imperatoris 3 m general generals
custos custodis 3 m guard guards
gladiator gladiatoris 3 m gladiator gladiators
mercator mercatoris 3 m merchant merchants
venator venatoris 3 m hunter hunters
piscator piscatoris 3 m fisherman fishermen
pastor pastoris 3 m shepherd shepherds
iudex iudicis 3 m judge judges
hostis hostis 3 m enemy enemies ium
canis canis 3 m dog dogs
leo leonis 3 m lion lions
avis avis 3 f bird birds ium
serpens serpentis 3 f snake snakes ium
piscis piscis 3 m fish fish ium,noPl
flos floris 3 m flower flowers
panis panis 3 m bread bread sg,mass
arbor arboris 3 f tree trees
lapis lapidis 3 m stone stones
vestis vestis 3 f garment garments ium
navis navis 3 f ship ships ium,on
urbs urbis 3 f city cities ium
mons montis 3 m mountain mountains ium,on
collis collis 3 m hill hills ium,on
pons pontis 3 m bridge bridges ium,on
ignis ignis 3 m fire fires ium
sol solis 3 m sun suns sg
lux lucis 3 f light lights sg
vox vocis 3 f voice voices
clamor clamoris 3 m shout shouts
lex legis 3 f law laws
timor timoris 3 m fear fears sg,bare
dolor doloris 3 m pain pains sg,bare
nox noctis 3 f night nights sg
hiems hiemis 3 f winter winters sg
aestas aestatis 3 f summer summers sg
flumen fluminis 3N n river rivers
carmen carminis 3N n song songs
nomen nominis 3N n name names
litus litoris 3N n shore shores on
nemus nemoris 3N n grove groves
munus muneris 3N n gift gifts
onus oneris 3N n load loads
opus operis 3N n work works
fulmen fulminis 3N n lightning lightning sg,mass
vulnus vulneris 3N n wound wounds
exercitus exercitus 4 m army armies
magistratus magistratus 4 m magistrate magistrates
senatus senatus 4 m senate senates sg
currus currus 4 m chariot chariots
fructus fructus 4 m fruit fruit sg,mass
arcus arcus 4 m bow bows noPl
portus portus 4 m harbor harbors noPl
lacus lacus 4 m lake lakes noPl
fluctus fluctus 4 m wave waves
sonitus sonitus 4 m sound sounds
cantus cantus 4 m singing singing sg,mass
metus metus 4 m fear fears sg,bare
effigies effigiei 5 f statue statues noPl
facies faciei 5 f face faces noPl
res rei 5 f thing things
dies diei 5 m day days
spes spei 5 f hope hopes sg,bare
fides fidei 5 f loyalty loyalty sg,bare
acies aciei 5 f battle_line battle_lines sg
planities planitiei 5 f plain plains sg,on
glacies glaciei 5 f ice ice sg,mass
`.trim().split('\n').map(l=>l.split(' ').map(x=>x.replace('_',' ')));

/* Groups, so a pairing can say "kids" instead of naming every child. */
const GROUPS={
 kids:'puer puella filius filia',pupils:'discipulus discipula',teachers:'magister magistra',grown:'vir femina',
 kin:'pater mater frater soror uxor',friends:'amicus amica',help:'servus ancilla',
 trades:'agricola nauta poeta medicus mercator pastor piscator venator',envoys:'nuntius legatus magistratus',
 rulers:'rex regina dux imperator',arms:'miles custos',
 beasts:'lupus leo ursus taurus serpens',tame:'canis equus agnus vacca capra asinus porcus',birds:'avis aquila columba gallus',
 weapons:'gladius hasta scutum telum arcus',
 presents:'rosa corona gemma liber donum munus anulus pomum flos',
 town:'via forum taberna villa hortus oppidum urbs templum',wild:'silva ager campus mons collis ripa litus nemus insula planities'
};
GROUPS.family='kids kin friends grown';GROUPS.folk='family pupils teachers help trades envoys rulers arms';
GROUPS.fighters='miles rex dux imperator vir';GROUPS.foes='hostis pirata';

/* video has no passive here, because videtur usually means "seems." */
/* Verbs: principal parts | conjugation | English | with he/she/it | participle for the passive ("-" for none).
   Conjugation: 1 2 3 3i 4, with d for a deponent.
   Then one or more pairings:
   s who does it · o to whom or what · to / for people who receive (! = always there)
   with / from / by / time ablatives with no preposition · in, into, ad, per, cum, ex, sine, pro, de, sub, a prepositional phrases.
   Only verbs whose object is accusative belong here: no utor, fruor, fungor, potior, vescor,
   and no credo, pareo, noceo, faveo or other verbs whose object is dative.
   Leave out a verb whose present and perfect look alike without macrons (venit, legit, bibit, fugit, defendit). */
const VERBS=`
amo, amare, amavi, amatum | 1 | love | loves | loved
 s folk canis; o family tame -porcus -asinus rex regina poeta
 s folk; o rosa liber carmen fabula insula hortus
laudo, laudare, laudavi, laudatum | 1 | praise | praises | praised
 s folk senatus; o family pupils teachers rulers arms envoys poeta medicus
 s folk; o carmen cena liber fides opus templum consilium statua effigies
voco, vocare, vocavi, vocatum | 1 | call | calls | called
 s folk; o family pupils help trades arms canis equus; in villa hortus via forum
saluto, salutare, salutavi, salutatum | 1 | greet | greets | greeted
 s folk; o folk; in via forum taberna hortus templum portus
specto, spectare, spectavi, spectatum | 1 | watch | watches | watched
 s folk; o folk tame birds navis stella luna unda ignis fluctus
 s folk; o leo ursus gladiator; in theatrum
 s beasts; o agnus capra vacca equus
video, videre, vidi, visum | 2 | see | sees | -
 s folk; o folk; in via forum hortus silva taberna templum urbs portus
 s folk; o beasts tame birds; in silva ager campus via collis planities
 s folk; o navis urbs templum mons flumen insula portus lacus facies res monstrum statua effigies lux nidus hostis exercitus acies antrum glacies
 s beasts tame; o folk tame aqua ignis
audio, audire, audivi, auditum | 4 | hear | hears | heard
 s folk; o folk; in hortus forum villa via templum
 s folk; o carmen fabula verbum flumen ventus vox clamor sonitus cantus canis lupus avis gallus
 s tame lupus; o vox clamor sonitus pastor agricola venator
timeo, timere, timui | 2 | fear | fears | feared
 s folk; o beasts foes monstrum periculum nox hiems bellum ignis unda fluctus fulmen dolor
 s tame; o beasts ignis fulmen
quaero, quaerere, quaesivi, quaesitum | 3 | seek | seeks | sought
 s folk; o kids friends servus nuntius medicus canis equus agnus; in silva via forum hortus oppidum ager
 s folk; o cibus aqua pecunia corona auxilium anulus gemma aurum consilium spes res
 s beasts tame; o aqua cibus
duco, ducere, duxi, ductum | 3 | lead | leads | led
 s dux imperator rex; o miles exercitus; into urbs oppidum silva; ad flumen urbs portus lacus; per silva planities
 s pastor agricola puer servus; o tame -canis -porcus; into ager; ad flumen lacus ripa; per campus
 s mater pater magister magistra; o kids pupils; into templum schola hortus villa; ad forum templum
culpo, culpare, culpavi, culpatum | 1 | blame | blames | blamed
 s folk; o family pupils servus trades arms envoys rulers
supero, superare, superavi, superatum | 1 | defeat | defeats | defeated
 s fighters gladiator exercitus; o hostis pirata miles gladiator exercitus; with gladius hasta telum
 s venator vir; o beasts; with hasta gladius telum
oppugno, oppugnare, oppugnavi, oppugnatum | 1 | attack | attacks | attacked
 s exercitus hostis miles dux imperator pirata; o urbs oppidum insula navis exercitus portus
vulnero, vulnerare, vulneravi, vulneratum | 1 | wound | wounds | wounded
 s miles hostis gladiator venator; o miles hostis gladiator pirata beasts; with gladius hasta telum saxum
 s leo ursus taurus lupus; o venator gladiator equus
terreo, terrere, terrui, territum | 2 | frighten | frightens | frightened
 s beasts foes canis; o folk tame -canis
 s monstrum fulmen fluctus unda ignis clamor sonitus nox periculum; o folk tame
 s pastor venator agricola; o lupus ursus leo; with hasta saxum clamor vox
delecto, delectare, delectavi, delectatum | 1 | please | pleases | pleased
 s donum munus carmen flos corona rosa fabula gemma cantus cena liber pomum fructus lux; o folk
 s folk; o family rulers teachers; with donum rosa corona flos carmen epistula fabula munus gemma
orno, ornare, ornavi, ornatum | 1 | decorate | decorates | decorated
 s folk; o villa templum statua effigies mensa porta murus currus; with rosa flos corona
libero, liberare, liberavi, liberatum | 1 | free | frees | freed
 s rulers miles legatus senatus dea; o servus amicus frater filius nauta ancilla insula urbs; from cura periculum timor metus
habeo, habere, habui, habitum | 2 | have | has | -
 s folk; o canis equus filius filia frater soror amicus pecunia villa hortus liber anulus donum spes consilium cibus aurum
 s agricola pastor; o agnus vacca capra porcus asinus ager
 s nauta mercator piscator; o navis
teneo, tenere, tenui, tentum | 2 | hold | holds | held
 s family pupils trades help; o liber flos rosa poculum epistula pomum avis columba lapis donum
 s fighters arms hostis; o weapons
porto, portare, portavi, portatum | 1 | carry | carries | carried
 s folk; o donum munus liber cibus aqua frumentum epistula pomum panis vestis fructus vinum onus; to family rulers teachers; into villa templum; ad forum villa portus
 s arms hostis exercitus; o weapons; into acies
 s asinus equus; o onus frumentum aqua; ad oppidum flumen
do, dare, dedi, datum | 1 | give | gives | -
 s folk; o presents pecunia cibus panis vestis poculum fructus; to! folk
 s rulers custos; o weapons; to! miles custos
 s folk; o cibus aqua; to! tame
 s folk; o herba frumentum; to! equus asinus vacca capra agnus
 s dea rex amicus; o auxilium spes; to! folk
monstro, monstrare, monstravi, monstratum | 1 | show | shows | -
 s folk; o via urbs templum donum liber equus navis hortus villa statua effigies munus stella flumen portus insula nidus gemma; to! folk
mitto, mittere, misi, missum | 3 | send | sends | -
 s folk; o epistula donum munus pecunia liber corona flos nuntius; to! folk
 s rex regina senatus dux; o legatus nuntius auxilium frumentum miles; to! imperator rex dux regina legatus
narro, narrare, narravi, narratum | 1 | tell | tells | -
 s folk; o fabula; to! folk
paro, parare, paravi, paratum | 1 | prepare | prepares | prepared
 s family help; o cena cibus panis vinum; for family rulers friends
 s nauta mercator dux; o navis
 s dux rex imperator; o bellum exercitus
promitto, promittere, promisi, promissum | 3 | promise | promises | -
 s folk; o donum pecunia auxilium munus; to! folk
 s miles dux legatus; o fides; to! rex regina imperator senatus
scribo, scribere, scripsi, scriptum | 3 | write | writes | written
 s folk; o epistula; to folk; in schola villa hortus
 s poeta; o carmen fabula liber; for rex regina amicus puella; in hortus silva
vendo, vendere, vendidi, venditum | 3 | sell | sells | sold
 s mercator; o vinum gemma vestis anulus toga poculum equus liber fructus; to folk; in forum taberna oppidum
 s agricola pastor; o vacca agnus capra porcus frumentum ovum pomum asinus fructus; to mercator vir femina; in forum oppidum
 s piscator; o piscis; to femina vir mercator ancilla; in forum portus
trado, tradere, tradidi, traditum | 3 | hand over | hands over | handed over
 s folk; o epistula liber pecunia donum munus; to! folk
aedifico, aedificare, aedificavi, aedificatum | 1 | build | builds | built
 s vir servus agricola; o villa murus porta tectum; for kin rex
 s rex imperator senatus; o templum murus theatrum navis; for dea; in urbs insula oppidum
 s avis aquila columba; o nidus; in arbor
exploro, explorare, exploravi, exploratum | 1 | explore | explores | explored
 s family trades miles dux; o silva insula antrum planities urbs mons litus nemus
visito, visitare, visitavi, visitatum | 1 | visit | visits | visited
 s folk; o family teachers poeta medicus; in urbs insula oppidum villa
 s folk; o templum urbs insula oppidum
invito, invitare, invitavi, invitatum | 1 | invite | invites | invited
 s folk; o family teachers poeta legatus magistratus pupils; into villa hortus; ad villa templum
accuso, accusare, accusavi, accusatum | 1 | accuse | accuses | accused
 s family trades envoys; o pirata servus mercator custos frater amicus; in forum
servo, servare, servavi, servatum | 1 | save | saves | saved
 s miles dux nauta medicus pater dea rex amicus; o kids kin friends urbs oppidum nauta exercitus; ex ignis
 s puer puella pastor agricola; o agnus canis capra avis; ex ignis
rogo, rogare, rogavi, rogatum | 1 | question | questions | questioned
 s iudex magister magistra rex custos medicus; o pupils kids nuntius mercator servus nauta miles
vito, vitare, vitavi, vitatum | 1 | avoid | avoids | avoided
 s folk; o beasts foes periculum bellum mercator glacies
lavo, lavare, lavi, lautum | 1 | wash | washes | washed
 s family help; o vestis toga poculum canis equus fenestra; with aqua; in flumen
gusto, gustare, gustavi, gustatum | 1 | taste | tastes | tasted
 s folk; o cibus panis pomum fructus cena ovum
celo, celare, celavi, celatum | 1 | hide | hides | hidden
 s family trades pirata; o aurum gemma pecunia epistula anulus donum; in antrum hortus villa arbor silva
recito, recitare, recitavi, recitatum | 1 | recite | recites | recited
 s poeta pupils kids; o carmen verbum; for rex regina magister magistra mater pater; in theatrum schola forum
moneo, monere, monui, monitum | 2 | warn | warns | warned
 s folk dea; o family pupils trades rulers arms
doceo, docere, docui, doctum | 2 | teach | teaches | taught
 s magister magistra pater mater poeta; o pupils kids; in schola hortus villa
deleo, delere, delevi, deletum | 2 | destroy | destroys | destroyed
 s hostis exercitus ignis monstrum; o urbs oppidum templum pons navis murus porta villa
 s fluctus unda fulmen flumen; o navis pons templum villa
rego, regere, rexi, rectum | 3 | rule | rules | ruled
 s rex regina dux; o insula urbs oppidum
traho, trahere, traxi, tractum | 3 | pull | pulls | pulled
 s equus; o currus; per via urbs campus
 s asinus taurus servus vir; o onus saxum navis
gero, gerere, gessi, gestum | 3 | wear | wears | -
 s vir magistratus rex legatus iudex poeta; o toga anulus; in forum templum urbs
 s regina rex dea; o corona gemma
 s folk; o vestis anulus
pono, ponere, posui, positum | 3 | place | places | placed
 s family help; o cibus panis poculum liber epistula flos pomum; in mensa sella
 s folk; o donum corona flos statua; in templum
frango, frangere, fregi, fractum | 3 | break | breaks | broken
 s puer puella servus ancilla canis; o poculum fenestra ovum sella
 s miles hostis; o porta scutum hasta gladius
colo, colere, colui, cultum | 3 | cultivate | cultivates | cultivated
 s agricola vir femina servus; o ager hortus
capio, capere, cepi, captum | 3i | capture | captures | captured
 s miles dux custos exercitus imperator; o hostis pirata urbs oppidum
 s venator; o avis lupus ursus leo; in silva mons nemus
 s piscator; o piscis; in flumen lacus
 s lupus aquila; o agnus
facio, facere, feci, factum | 3i | make | makes | made
 s mater pater ancilla femina; o vestis cena panis toga corona; for kids kin friends
 s servus vir; o mensa sella gladius poculum; for rex miles
custodio, custodire, custodivi, custoditum | 4 | guard | guards | guarded
 s custos miles canis; o porta templum rex regina villa urbs aurum pons senatus; with gladius hasta
 s pastor canis; o agnus capra vacca; in ager collis campus
punio, punire, punivi, punitum | 4 | punish | punishes | punished
 s rex iudex imperator dea magistratus; o pirata hostis
aperio, aperire, aperui, apertum | 4 | open | opens | opened
 s folk; o fenestra epistula liber
 s folk; o porta; to nuntius amicus legatus
curo, curare, curavi, curatum | 1 | heal | heals | healed
 s medicus; o folk vulnus equus; in villa templum
respondeo, respondere, respondi, responsum | 2 | reply | replies
 s folk; to folk
canto, cantare, cantavi, cantatum | 1 | sing | sings
 s folk; for family rulers dea; in theatrum templum hortus via villa; cum family pupils
 s avis columba; in silva hortus arbor nemus
clamo, clamare, clamavi, clamatum | 1 | shout | shouts
 s folk; in via forum theatrum silva
laboro, laborare, laboravi, laboratum | 1 | work | works
 s agricola servus vir femina ancilla frater pater; for rex regina mercator kin; in ager hortus villa; cum family help; time hiems aestas nox
 s mercator; in taberna forum portus
 s pupils; in schola; cum friends pupils
salto, saltare, saltavi, saltatum | 1 | dance | dances
 s kids grown friends mater soror regina ancilla; for rex regina dea; in theatrum hortus via villa; cum family
dormio, dormire, dormivi, dormitum | 4 | sleep | sleeps
 s folk; in villa hortus navis; sub arbor; time nox
 s beasts canis; in silva antrum collis nemus; sub arbor; time nox
 s equus vacca capra agnus asinus porcus; in ager campus; sub arbor; time nox hiems
 s ursus serpens; in antrum; time hiems
pugno, pugnare, pugnavi, pugnatum | 1 | fight | fights
 s fighters custos exercitus; with gladius hasta telum; pro rex regina urbs insula; cum hostis pirata; sine metus scutum; in acies campus planities mons
 s gladiator; with gladius hasta; cum leo taurus ursus; in theatrum; sine scutum
 s hostis pirata; in navis litus campus; cum miles dux
ambulo, ambulare, ambulavi, ambulatum | 1 | walk | walks
 s folk; in hortus via silva forum litus ripa; cum family canis pupils; ad forum templum flumen portus; into villa templum hortus taberna; per silva urbs hortus oppidum ager
curro, currere, cucurri, cursum | 3 | run | runs
 s family pupils arms servus nuntius; in via hortus silva campus litus; into villa silva oppidum; ad mater pater porta flumen urbs medicus; per silva urbs forum ager; ex villa urbs antrum templum
 s equus lupus canis capra; in campus silva ager planities; per silva ager planities campus; ad flumen; ex silva
nato, natare, natavi, natatum | 1 | swim | swims
 s kids nauta frater amicus miles; in flumen lacus; ad litus ripa navis insula; per unda; cum friends frater soror
 s piscis; in flumen lacus; per aqua unda
navigo, navigare, navigavi, navigatum | 1 | sail | sails
 s nauta mercator miles dux pirata legatus piscator; ad insula urbs portus litus; cum nauta miles amicus frater; per unda fluctus; ex portus
habito, habitare, habitavi, habitatum | 1 | live | lives
 s folk; in insula villa oppidum urbs; cum kin friends
 s beasts; in silva antrum mons
sto, stare, steti, statum | 1 | stand | stands
 s folk; in via forum pons litus ripa collis; cum family; sub arbor
 s miles custos; in porta murus acies navis; ad porta
 s statua effigies; in templum forum hortus villa
 s arbor; in hortus ager campus ripa collis
sedeo, sedere, sedi, sessum | 2 | sit | sits
 s folk; in hortus theatrum navis templum; sub arbor; cum family
 s avis columba aquila; in arbor nidus tectum murus
rideo, ridere, risi, risum | 2 | laugh | laughs
 s folk; in theatrum hortus schola; cum friends frater soror
fleo, flere, flevi, fletum | 2 | cry | cries
 s kids family; in villa templum via; cum mater soror
maneo, manere, mansi, mansum | 2 | stay | stays
 s folk; in villa urbs oppidum insula templum navis; cum family; time hiems nox
luceo, lucere, luxi | 2 | shine | shines
 s sol luna stella; per fenestra nemus silva
 s gemma aurum lux; in templum antrum
cresco, crescere, crevi, cretum | 3 | grow | grows
 s flos rosa herba frumentum arbor; in ager hortus campus collis ripa planities; time aestas
cado, cadere, cecidi, casum | 3 | fall | falls
 s puer puella miles gladiator nauta; de equus murus arbor navis; into flumen aqua lacus
 s pomum nidus fructus; de arbor; into flumen
 s saxum lapis; de mons collis tectum murus; into flumen lacus
fluo, fluere, fluxi, fluxum | 3 | flow | flows
 s flumen; per silva urbs ager oppidum planities campus nemus; ad litus
 s aqua; per ager hortus; de mons collis; into lacus flumen
sono, sonare, sonui, sonitum | 1 | sound | sounds
 s vox carmen clamor cantus; in theatrum templum silva via; per urbs silva
sequor, sequi, secutus sum | 3d | follow | follows
 s folk; o family rulers nuntius; into villa templum silva urbs; per silva urbs; ad forum portus
 s miles exercitus; o dux imperator rex; into acies urbs; per silva planities
 s canis agnus; o puer puella pastor venator agricola; per silva ager; into ager
hortor, hortari, hortatus sum | 1d | encourage | encourages
 s folk; o family pupils arms trades; in schola via forum
 s dux imperator rex; o miles exercitus; in acies campus
miror, mirari, miratus sum | 1d | admire | admires
 s folk; o rulers poeta statua effigies templum gemma navis equus stella facies urbs opus vox mons
vereor, vereri, veritus sum | 2d | dread | dreads
 s folk; o beasts foes bellum hiems nox ignis monstrum dolor fulmen
tueor, tueri, tutus sum | 2d | protect | protects
 s miles custos pater mater canis dea rex; o kids villa urbs templum oppidum; with gladius hasta scutum
 s pastor canis; o agnus capra vacca; in campus collis ager
venor, venari, venatus sum | 1d | hunt | hunts
 s venator vir rex; o lupus ursus leo avis; in silva mons nemus; with arcus hasta
imitor, imitari, imitatus sum | 1d | imitate | imitates
 s kids pupils; o magister magistra pater mater frater avis gallus
consolor, consolari, consolatus sum | 1d | comfort | comforts
 s family dea medicus; o family pupils servus nauta; with verbum carmen vox
loquor, loqui, locutus sum | 3d | speak | speaks
 s folk; cum folk; in forum templum hortus via taberna villa
proficiscor, proficisci, profectus sum | 3d | depart | departs
 s nauta miles legatus mercator dux exercitus nuntius; ad urbs insula portus litus; ex oppidum urbs villa; cum nauta miles amicus; time aestas nox
progredior, progredi, progressus sum | 3id | advance | advances
 s exercitus miles dux hostis; into urbs acies silva; ad flumen urbs collis pons; per silva campus planities ager; cum exercitus miles
moror, morari, moratus sum | 1d | linger | lingers
 s folk; in forum hortus taberna via litus portus templum; cum family
`;
const PREPS={
 in:{c:'abl',en:'in'},into:{la:'in',c:'acc',en:'into'},ad:{c:'acc',en:'to'},per:{c:'acc',en:'through'},
 cum:{c:'abl',en:'with'},ex:{c:'abl',en:'out of'},sine:{c:'abl',en:'without',a:1},pro:{c:'abl',en:'for'},
 de:{c:'abl',en:'down from'},sub:{c:'abl',en:'under'},a:{c:'abl',en:'by'}
};
/* Who or what can belong to whom. */
const OF=pairs(`
pater mater: puer puella discipulus discipula miles nauta poeta rex regina amicus
frater soror: puer puella discipulus miles nauta poeta rex regina amica
filius filia: rex regina agricola nauta mercator magister magistra medicus poeta dux pastor iudex magistratus
uxor: rex dux agricola nauta mercator poeta medicus imperator magistratus legatus
amicus amica: kids poeta nauta magister rex regina miles frater soror
servus ancilla: rex regina mercator magistratus
discipulus discipula: magister magistra poeta
magister magistra: kids pupils
miles: rex dux imperator exercitus
dux imperator: exercitus miles
rex regina: insula urbs oppidum
nuntius legatus: rex regina urbs senatus imperator
custos: templum porta urbs rex pons
canis: puer puella agricola pastor venator soror
equus: miles rex dux puer nuntius frater imperator
agnus vacca capra: agricola pastor
asinus porcus: agricola mercator
liber: poeta magister magistra discipulus puella medicus
epistula: rex mater nauta amicus pater legatus uxor magistratus
corona: rex regina dea
anulus gemma: regina femina uxor mercator rex
gladius scutum hasta: miles rex dux gladiator custos imperator
villa: agricola mercator poeta pater medicus amicus
hortus: regina mater poeta villa mercator
ager: agricola pater
navis: nauta mercator pirata rex piscator legatus
porta: urbs templum villa oppidum
murus: urbs oppidum hortus villa
templum: dea urbs oppidum insula
statua effigies: dea rex poeta regina imperator
carmen: poeta puella avis nauta
fabula: poeta nauta mater
vox: poeta regina mater dea magister puella
cantus: avis columba
donum munus: rex mater amicus poeta legatus
aqua: flumen lacus
ripa: flumen lacus
flos: hortus silva ager nemus
herba: campus ager planities
nomen: puer puella urbs flumen rex insula poeta
facies: puella dea luna mater monstrum
lux: sol luna stella dies ignis
currus: rex dux imperator gladiator
fructus: arbor ager
nidus: avis aquila columba
tectum: villa templum taberna
via: urbs oppidum insula
forum: urbs oppidum
portus: insula urbs oppidum
fenestra: villa taberna schola
sonitus: unda flumen ventus fluctus bellum
clamor: miles hostis puer exercitus
vestis toga: pater frater magistratus poeta
consilium: dux rex senatus imperator
opus: poeta servus magister
vulnus: miles gladiator equus
`);
/* Heads that a single owner has only one of: "the fathers of the boy" is impossible. */
const ONE='pater mater rex regina uxor dux imperator facies nomen vox tectum forum corona portus';
/* Who can be what, for sentences with est and sunt. */
const LINKS=pairs(`
femina mater soror: magistra regina poeta agricola amica discipula
puella: discipula regina poeta amica filia
vir pater frater: agricola nauta poeta magister miles rex dux medicus mercator iudex custos venator pastor piscator nuntius legatus gladiator imperator magistratus amicus
puer: discipulus nuntius amicus
regina: amica magistra
servus: medicus poeta magister amicus
nauta: pirata mercator piscator
donum munus: liber rosa equus gemma corona anulus poculum
`);
const YOU='magistra regina poeta agricola discipula nauta magister miles dux medicus mercator iudex custos venator pastor piscator nuntius legatus gladiator pirata discipulus amicus amica magistratus';

/* ---------- reading the lists above ---------- */
const CASES=['nom','gen','dat','acc','abl'];
const DECLS=['1','2','2N','3','3N','4','5'];
const nouns={};
for(const [nom,gen,decl,g,en,pl,opt=''] of NOUNS){
 const n={id:nom,nom,gen,decl,g,en,pl};for(const o of opt.split(','))if(o)n[o]=true;
 n.forms=decline(n);nouns[nom]=n;
}
/* Turns "kids canis -filia" into a list of nouns, and stops on a misspelled one. */
function group(text){
 const yes=new Set(),no=new Set();
 for(const w of text.trim().split(/\s+/)){
  const cut=w[0]==='-',k=cut?w.slice(1):w,to=cut?no:yes;
  if(GROUPS[k])group(GROUPS[k]).forEach(x=>to.add(x));
  else if(nouns[k])to.add(k);else throw Error('Unknown noun: '+k);
 }
 return [...yes].filter(x=>!no.has(x));
}
function pairs(text){
 const out={};
 for(const l of text.trim().split('\n')){const [a,b]=l.split(':');for(const h of a.trim().split(' '))out[h]=(out[h]||'')+' '+b.trim()}
 return out;
}
const OFS={},LINK={};
for(const k in OF)OFS[k]=group(OF[k]);for(const k in LINKS)LINK[k]=group(LINKS[k]);
const FOLK=group('folk'),YOUS=group(YOU),ONES=group(ONE),EACH=['facies','nomen','vox','tectum','uxor'];
const ALIVE=new Set([...FOLK,...group('beasts tame birds foes gladiator exercitus dea senatus piscis')]);
const verbs=[];
for(const l of VERBS.trim().split('\n')){
 if(l[0]!==' '){
  const [parts,conj,en,en3,pp]=l.split('|').map(x=>x.trim()),id=parts.split(',')[0];
  verbs.push({id,parts,en,en3,pp:pp&&pp!=='-'?pp:'',dep:conj.includes('d'),frames:[],...conjugate(id,conj)});continue;
 }
 const f={p:[]};
 for(const bit of l.split(';')){
  const [k,...rest]=bit.trim().split(' ');if(!k)continue;const ids=group(rest.join(' '));
  if(k==='s'||k==='o')f[k]=ids;
  else if(k==='to'||k==='for'||k==='to!')f.d={en:k.replace('!',''),must:k==='to!',ids};
  else if(['with','from','by','time'].includes(k))f.by={en:k==='time'?'in':k,style:k==='with'?'a':'',ids};
  else if(PREPS[k])f.p.push({k,ids});else throw Error('Unknown pairing: '+k);
 }
 verbs[verbs.length-1].frames.push(f);
}
for(const v of verbs){v.trans=!!v.frames[0].o;v.d=(v.frames.find(f=>f.d)||{}).d;v.must=v.frames.every(f=>f.d&&f.d.must)}
verbs.push({id:'sum',parts:'sum, esse',en:'be',link:true,frames:[],act:['sum','es','est','sumus','estis','sunt']});
const verb=id=>verbs.find(v=>v.id===id);

function decline(n){
 const cut={1:2,2:1,'2N':1,3:2,'3N':2,4:2,5:2}[n.decl],st=n.gen.slice(0,-cut);
 const e={
  1:[['a','ae','ae','am','a'],['ae','arum','is','as','is']],
  2:[[0,'i','o','um','o'],['i','orum','is','os','is']],
  '2N':[['um','i','o','um','o'],['a','orum','is','a','is']],
  3:[[0,'is','i','em','e'],['es',n.ium?'ium':'um','ibus','es','ibus']],
  '3N':[[0,'is','i',0,'e'],['a','um','ibus','a','ibus']],
  4:[['us','us','ui','um','u'],['us','uum','ibus','us','ibus']],
  5:[['es','ei','ei','em','e'],['es','erum','ebus','es','ebus']]
 }[n.decl],f={};
 ['s','p'].forEach((num,i)=>CASES.forEach((c,j)=>{
  if(num==='p'&&(n.sg||(n.noPl&&'gen dat abl'.includes(c))))return;
  f[c+num]={text:e[i][j]===0?n.nom:st+e[i][j],end:e[i][j]===0?'':e[i][j]};
 }));
 return f;
}
function readings(n,text){return Object.keys(n.forms).filter(k=>n.forms[k].text===text).map(k=>({c:k.slice(0,3),n:k[3]}))}
function entry(n){return n.nom+', '+n.gen+' '+n.g+'.'}
function conjugate(first,c){
 const d=c.includes('d'),k=c.replace('d',''),st=first.slice(0,d?-2:-1),add=(a,s=st)=>a.map(e=>s+e);
 const act={1:['o','as','at','amus','atis','ant'],2:['o','s','t','mus','tis','nt'],3:['o','is','it','imus','itis','unt'],'3i':['o','s','t','mus','tis','unt'],4:['o','s','t','mus','tis','unt']}[k];
 const pas={1:['or','aris','atur','amur','amini','antur'],2:['or','ris','tur','mur','mini','ntur'],3:['or','eris','itur','imur','imini','untur'],'3i':['or','','tur','mur','mini','untur'],4:['or','ris','tur','mur','mini','untur']}[k];
 const p=add(pas);if(k==='3i')p[1]=st.slice(0,-1)+'eris';
 return {act:d?p:add(act),pas:p};
}
/* The part of the verb that names its subject. */
function ending(w){return (w.text.match(w.r?/(mini|ntur|mur|tur|ris|r)$/:/(mus|tis|nt|o|m|s|t)$/)||[''])[0]}
const PRON=[['I'],['you'],['he / she / it'],['we'],['you all'],['they']];

/* ---------- making a sentence ---------- */
const any=(a,r)=>a[Math.floor(r()*a.length)];
function shuffle(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
/* set = {cases:[...], decls:[...], passive:bool, deponent:bool} */
function attempt(set,r){
 const has=c=>set.cases.includes(c),used=new Set();
 const pick=(ids,c,number)=>{
  let l=ids.map(i=>nouns[i]).filter(n=>set.decls.includes(n.decl)&&!used.has(n.en));if(!l.length)return null;
  // Choose a declension first, so small declensions turn up as often as large ones.
  const d=any([...new Set(l.map(n=>n.decl))],r);l=l.filter(n=>n.decl===d);
  const n=any(l,r);let num=number||(r()<.38?'p':'s');
  if(!n.forms[c+num]){if(number)return null;num='s'}
  used.add(n.en);return {t:'noun',id:n.id,text:n.forms[c+num].text,c,n:num};
 };
 if(r()<.1)return linking(r,pick);
 const pas=!!set.passive&&r()<.3,dep=!pas&&!!set.deponent&&r()<.3;
 const list=verbs.filter(v=>!v.link&&v.dep===dep&&(pas?v.trans&&v.pp:!v.trans||has('acc')));if(!list.length)return null;
 const v=any(list,r),f=any(v.frames,r),who=pas?f.o:f.s;
 const inside=r()<.27;if(inside&&!who.some(x=>FOLK.includes(x)))return null;
 const person=inside?any([0,0,1,2,3,3,4,5],r):-1;
 const S=inside?null:pick(who,'nom');if(!inside&&!S)return null;
 let O=null,D=null,A=null,P=null,G=null,extra=null;
 if(v.trans&&!pas){O=pick(f.o,'acc');if(!O)return null}
 // One extra piece at most, so sentences stay very short.
 const ways=[],preps=f.p.filter(p=>PREPS[p.k].c==='acc'||has('abl'));
 if(f.d&&!pas&&has('dat'))ways.push('d','d');
 if(f.by&&has('abl')&&(pas||inside||ALIVE.has(S.id)))ways.push('by','by');
 if(pas&&has('abl')&&f.s.some(x=>ALIVE.has(x)))ways.push('agent','agent','agent','agent');
 if(preps.length)ways.push('p','p');
 if(has('gen'))ways.push('gen');
 if(f.d&&f.d.must&&!pas){if(!has('dat'))return null;extra='d'}
 else if(ways.length&&r()<(O?.6:.95))extra=any(ways,r);
 // A bare subject and verb teaches little, so it is used only now and then.
 if(!O&&(!extra||extra==='gen')&&(v.id==='habito'||r()<(pas?.4:.93)))return null;
 const prep=(k,N)=>{const p=PREPS[k];N.prep=k;N.en=k==='in'&&nouns[N.id].on?'on':k==='ex'&&['servo','proficiscor'].includes(v.id)?'from':k==='ad'&&v.id==='sto'?'at':p.en;N.style=p.a?'a':'';
  return [{t:'prep',text:k==='a'&&/^[aeiouh]/.test(N.text)?'ab':p.la||k,k},N]};
 if(extra==='d'){D=pick(f.d.ids,'dat');if(!D)return null;D.en=f.d.en}
 if(extra==='by'){A=pick(f.by.ids,'abl');if(!A)return null;A.en=f.by.en;A.style=f.by.style}
 if(extra==='agent'){const N=pick(f.s.filter(x=>ALIVE.has(x)),'abl');if(!N)return null;P=prep('a',N)}
 if(extra==='p'){const w=any(preps,r),N=pick(w.ids,PREPS[w.k].c,['cum','per','a'].includes(w.k)?undefined:'s');if(!N||(w.k==='per'&&N.n==='s'&&['unda','fluctus'].includes(N.id)))return null;P=prep(w.k,N)}
 if(extra==='gen'){
  const H=any([S,O].filter(Boolean),r);if(!H||!OFS[H.id])return null;
  G=pick(OFS[H.id],'gen');if(!G)return null;G.of=H;
  if(ONES.includes(H.id)&&H.n==='p'&&G.n==='s')return null;
  if(EACH.includes(H.id)&&H.n!==G.n)return null;
 }
 const per=S?(S.n==='p'?5:2):person;
 const V={t:'verb',id:v.id,text:(pas?v.pas:v.act)[per],per,r:pas||v.dep};
 const own=N=>G&&G.of===N?[N,G]:[N],parts=[];
 if(S)parts.push(own(S));if(O)parts.push(own(O));parts.push([V]);
 if(D)parts.push([D]);if(A)parts.push([A]);if(P)parts.push(P);if(G)delete G.of;
 // Try several orders. Subject – verb – object is kept rare on purpose.
 for(let i=0;i<8;i++){
  const order=shuffle(parts,r),flat=order.flat();
  if(S&&order[0][0]===S&&order[1][0]===V&&parts.length>2&&r()<.85)continue;
  if(parts.length===3&&S&&O&&order[0][0]===S&&r()<.4)continue;
  const s={words:flat,verb:v.id,inside:!S,per,passive:pas,trans:v.trans&&!pas};
  if(clear(s))return s;
 }
 return null;
}
function linking(r,pick){
 const inside=r()<.35,v=verb('sum');let toks,per;
 if(inside){
  per=any([0,1,3,4],r);const P=pick(YOUS,'nom',per>2?'p':'s');if(!P)return null;P.pred=true;
  toks=[P,{t:'verb',id:'sum',text:v.act[per],per}];
 }else{
  const S=pick(Object.keys(LINK),'nom'),P=S&&pick(LINK[S.id],'nom',S.n);if(!P)return null;
  P.pred=true;per=S.n==='p'?5:2;const V={t:'verb',id:'sum',text:v.act[per],per};toks=r()<.5?[S,P,V]:[S,V,P];
 }
 const s={words:toks,verb:'sum',inside,per,trans:false};return clear(s)?s:null;
}

/* ---------- every grammatical way to read it ---------- */
function dative_or_ablative(w){
 const c=readings(nouns[w.id],w.text).map(x=>x.c);return !w.prep&&c.includes('dat')&&c.includes('abl');
}
function parses(s){
 const v=verb(s.verb),out=[],W=s.words;
 const opts=W.map((w,i)=>{
  if(w.t!=='noun')return [null];
  if(w.prep)return [{c:w.c,n:w.n}];
  return readings(nouns[w.id],w.text).filter(x=>{
   // A person needs a preposition in the ablative (a rege, cum rege). A thing receives nothing.
   if(x.c==='abl')return !ALIVE.has(w.id)&&!v.link;
   // Any action can be done "for" a person, so the dative is open to people with every verb but sum.
   if(x.c==='dat')return !v.link&&ALIVE.has(w.id);
   return true;
  });
 });
 const plural=s.per>2,third=s.per===2||s.per===5;
 (function go(i,a){
  if(i<W.length){for(const o of opts[i])go(i+1,[...a,o]);return}
  const bare=a.filter((x,j)=>x&&!W[j].prep),of=c=>bare.filter(x=>x.c===c).length;
  // A genitive may stand apart from its noun: Magistram curant medici, "They heal the doctor's teacher."
  if(a.some(x=>x&&x.c==='gen')&&!a.some(x=>x&&x.c!=='gen'))return;
  if(of('abl')>1||of('dat')>1||of('acc')!==(s.trans?1:0)||(v.must&&!s.passive&&!of('dat')))return;
  if(bare.some(x=>x.c==='nom'&&(x.n==='p')!==plural))return;
  const need=v.link?1:0,noms=of('nom');
  let inside;if(noms===need)inside=true;else if(noms===need+1&&third)inside=false;else return;
  out.push(W.map((w,j)=>w.t==='prep'?null:w.t==='verb'?{k:'verb',pron:inside?s.per:null}:{k:a[j].c,n:a[j].n}));
 })(0,[]);
 return out;
}
const same=(a,b)=>a.k===b.k&&(a.k==='verb'?a.pron===b.pron:a.n===b.n);
const equal=(a,b)=>a.every((x,i)=>!x||(b[i]&&same(x,b[i])));
function truth(s){return s.words.map(w=>w.t==='noun'?{k:w.c,n:w.n}:w.t==='verb'?{k:'verb',pron:s.inside?w.per:null}:null)}
/* The answers that count as right: the intended reading first, then any other. */
function answers(s){const t=truth(s);return [t,...parses(s).filter(p=>!equal(t,p))]}
function clear(s){
 const W=s.words;
 for(let i=0;i<W.length;i++){
  const w=W[i];if(w.t!=='noun')continue;
  // A genitive follows its noun and never sits against a second one.
  if(w.c==='gen'&&W[i+1]&&W[i+1].t==='noun')return false;
  // Without a stated subject, no word may look like one.
  if(s.inside&&!w.pred&&!w.prep&&(s.per===2||s.per===5)&&readings(nouns[w.id],w.text).some(x=>x.c==='nom'&&(x.n==='p')===(s.per===5)))return false;
 }
 const t=truth(s),p=parses(s);
 return p.length<8&&p.some(x=>equal(t,x));
}

/* ---------- a round ---------- */
function round(set,count,r=Math.random,focus={}){
 const pool=[],seen=new Set();
 for(let i=0;i<14000&&pool.length<450;i++){
  const s=attempt(set,r);if(!s)continue;
  const k=s.words.map(w=>w.text).join(' ');if(seen.has(k))continue;seen.add(k);
  s.ways=answers(s).length;
  s.marks=[...new Set([s.passive?'passive':verb(s.verb).dep?'deponent':'active',...s.words.flatMap(w=>w.t!=='noun'?[]:['c'+w.c,'d'+nouns[w.id].decl,'n'+w.n,...(w.pred?['link']:[]),...(w.prep?['prep'+w.c]:[])])])];
  pool.push(s);
 }
 const tally={},recent=[],out=[];
 while(out.length<count&&pool.length){
  let best=null,top=-1e9;
  for(const s of pool){
   if(out.includes(s))continue;
   let sc=r()*.35-(s.ways-1)*.03;
   // Average need, plus a bonus for anything the round has not shown yet.
   for(const m of s.marks)sc+=(1+(focus[m]||0))/(1+(tally[m]||0))/s.marks.length+(tally[m]?0:.6);
   if(recent.includes(s.verb))sc-=1.6;
   for(const w of s.words)if(w.t==='noun'&&recent.includes(w.id))sc-=.7;
   if(sc>top){top=sc;best=s}
  }
  if(!best)break;
  out.push(best);for(const m of best.marks)tally[m]=(tally[m]||0)+1;
  recent.push(best.verb,...best.words.filter(w=>w.t==='noun').map(w=>w.id));while(recent.length>30)recent.shift();
 }
 return shuffle(out,r);
}

/* ---------- English, built from the student's own marks ---------- */
const an=w=>/^[aeiou]/.test(w)?'an':'a';
function english(s,marks){
 const W=s.words,v=verb(s.verb),link=v.link,chunks=[],done=new Set(),P=['am','are','is','are','are','are'];
 const article=(id,num,style)=>{
  const n=nouns[id];if(n.bare)return '';
  if(style==='a')return num==='p'||n.mass?'':an(n.en);
  return 'the';
 };
 const kin=i=>{ // the noun a genitive leans on: the nearest one, and the earlier of two equals
  const near=W.map((w,j)=>j).filter(j=>j!==i&&W[j].t==='noun'&&marks[j]&&!['gen','verb'].includes(marks[j].k));
  return near.sort((a,b)=>Math.abs(a-i)-Math.abs(b-i)||a-b)[0]??-1;
 };
 const put=(i,role,label,helper,style)=>{
  if(done.has(i))return;done.add(i);const w=W[i],m=marks[i];
  if(w.t==='verb')chunks.push({i,role,label,helper,art:'',text:v.en});
  else chunks.push({i,role,label,helper,art:article(w.id,m.n,style),text:m.n==='p'?nouns[w.id].pl:nouns[w.id].en});
  W.forEach((g,j)=>{if(marks[j]&&marks[j].k==='gen'&&kin(j)===i)put(j,'gen','of whom / of what','of')});
 };
 const is=(k,test=()=>true)=>W.map((w,i)=>i).filter(i=>marks[i]&&marks[i].k===k&&!done.has(i)&&test(W[i]));
 const gap=(role,label)=>chunks.push({i:-1,role,label,helper:'',art:'',text:'',gap:true});
 const vi=W.findIndex(w=>w.t==='verb'),vm=marks[vi]||{};
 // subject
 const inside=vm.k==='verb'&&vm.pron!=null;
 if(inside)chunks.push({i:vi,pron:true,role:'nom',label:'Subject',helper:'',art:'',text:PRON[vm.pron][0]});
 const noms=is('nom',w=>!w.prep);
 if(link&&!inside){if(noms.length)put(noms[0],'nom','Subject')}
 else if(!link)noms.forEach((i,k)=>put(i,'nom','Subject',k||inside?'and':''));
 if(!chunks.length)gap('nom','Subject');
 // verb
 const vs=is('verb');
 if(vm.k==='verb'){
  done.add(vi);const p=W[vi].per;
  chunks.push({i:vi,role:'verb',label:'Verb',helper:'',art:'',text:link?P[p]:s.passive?P[p]+' '+v.pp:p===2?v.en3:v.en});
 }else if(!vs.length)gap('verb','Verb');
 vs.forEach(i=>put(i,'verb','Verb'));
 if(link){const p=is('nom');p.forEach(i=>put(i,'nom','Predicate nominative','','a'));if(!p.length)gap('nom','Predicate nominative')}
 // object, dative, ablative, prepositional phrases
 const accs=is('acc',w=>!w.prep);accs.forEach((i,k)=>put(i,'acc','Object',k?'and':''));
 if(s.trans&&!accs.length)gap('acc','Object');
 is('dat').forEach(i=>put(i,'dat','To / for',W[i].c==='dat'?W[i].en:ALIVE.has(W[i].id)?(v.d?v.d.en:'for'):'to / for'));
 is('abl',w=>!w.prep).forEach(i=>{const w=W[i],own=w.c==='abl',thing=!ALIVE.has(w.id);put(i,'abl','By / with / from',own?w.en:thing?'with':'by / with',own?w.style:thing?'a':'')});
 W.forEach((w,i)=>{
  if(w.t!=='prep')return;
  const m=marks[i+1],k=m&&m.k,o=W[i+1];
  const en=w.text==='in'?(k==='acc'?'into':k==='abl'?(o.c==='abl'?o.en:'in'):'in / into'):o.en||PREPS[w.k].en;
  if((k==='acc'||k==='abl')&&!done.has(i+1)){put(i+1,k,'After '+w.text,en,o.style);chunks.find(c=>c.i===i+1).prep=i}
  else chunks.push({i:-1,prep:i,role:'prep',label:'After '+w.text,helper:en,art:'',text:'',gap:true});
 });
 W.forEach((w,i)=>{if(marks[i]&&!done.has(i))put(i,marks[i].k,'',marks[i].k==='gen'?'of':'')});
 return chunks;
}
function sentence(chunks){
 const t=chunks.map(c=>[c.helper,c.art,c.gap?'___':c.text].filter(Boolean).join(' ')).join(' ');
 return t[0].toUpperCase()+t.slice(1)+'.';
}

root.Ordo={nouns,verbs,verb,CASES,DECLS,PREPS,PRON,ending,readings,entry,attempt,round,clear,parses,answers,truth,same,equal,english,sentence,dative_or_ablative};
})(typeof window==='undefined'?globalThis:window);
