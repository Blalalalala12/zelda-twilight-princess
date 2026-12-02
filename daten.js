/* =====================================================================
   daten.js - alle Inhalte der App (Gebiete, Fundorte, Käfer, Kategorien)
   Hier ändern, wenn Orte, Pins oder Texte angepasst werden sollen.
   - REG   : die 12 Gebiete der Weltkarte (id, Name, x, y auf der gezeichneten Karte)
   - TYPES : Kategorien (Name, Symbol, Farbe)
   - BG    : Goldene Käfer (Art, Gebiet, Fundort-Text)
   - AREAS : Detailpläne je Gebiet (Teilgebiete Z, Verbindungen C, Ausgänge E,
             Fundorte I = [id, Kategorie, Teilgebiet, Name, Beschreibung, Käferart])
   ===================================================================== */
const REG=[{id:'ordon',n:'Ordon',x:344,y:628},{id:'faron',n:'Faron-Wald',x:331,y:550},{id:'feld',n:'Hyrule-Ebene',x:340,y:345},{id:'eldin',n:'Eldin / Todesberg',x:548,y:254},{id:'lanayru',n:'Hylia-See',x:234,y:350},{id:'schloss',n:'Hyrule-Schloss',x:321,y:252},{id:'wueste',n:'Gerudo-Wüste',x:134,y:405},{id:'schnee',n:'Schneegipfel',x:215,y:112},{id:'see',n:'Zoras Reich / Fluss',x:330,y:62},{id:'stadt',n:'Schloss-Stadt',x:321,y:296},{id:'kakariko',n:'Kakariko',x:521,y:384},{id:'hain',n:'Heiliger Hain',x:225,y:518}];
const TYPES={herz:['Herzteil','♥','#ff6b7a'],poe:['Irrlicht','✦','#8fe3ff'],kaefer:['Goldener Käfer','◆','#f2d98c'],truhe:['Truhe','▣','#e8894a'],notiz:['Notiz','✎','#c9b8ff']};
const BG=[['Ameise','kakariko','♂ Hinter dem Friedhof, am Baum nahe dem Loch · ♀ In einem Haus im Dorf'],
['Käfer','feld','Hyrule-Ebene in der Faron-Region (beide)'],
['Schmetterling','feld','Hyrule-Ebene östlich der Schloss-Stadt (Wii-Spiegelung; GameCube: westlich)'],
['Eintagsfliege','wueste','Gerudo-Wüste (beide)'],
['Libelle','see','♂ Am Wasserfallbecken des Zora-Flusses · ♀ Im oberen Zora-Fluss'],
['Heuschrecke','kakariko','Feld nördlich von Kakariko (beide)'],
['Marienkäfer','stadt','Feld südlich der Schloss-Stadt (beide)'],
['Gottesanbeterin','lanayru','Große Brücke von Hylia (beide)'],
['Stabschrecke','eldin','Brücke von Eldin (beide)'],
['Rollassel','eldin','In der Nähe der Kakariko-Schlucht (beide)'],
['Schnecke','hain','Heiliger Hain (beide)'],
['Hirschkäfer','schloss','Feld nördlich von Schloss Hyrule (beide)']];
const V3=[0,0,300,340];
const AREAS={
feld:{n:'Hyrule-Ebene',vb:[235,135,310,370],
Z:[['ulan','Ober-Lanayru',334,190,50,40],['llan','Unter-Lanayru',267,275,28,34],['mid','Zentral',334,332,28,24],['ueld','Ober-Eldin',448,285,66,60],['gorge','Kakariko-Schlucht',392,386,30,15],['leld','Unter-Eldin',444,430,38,18],['far','Faron-Feld',333,432,58,52]],
C:[['ulan','mid'],['llan','mid'],['ulan','llan'],['mid','far'],['mid','ueld'],['ueld','leld'],['gorge','far'],['gorge','leld']],
E:[['Zoras Fluss',334,142],['Schloss-Stadt',300,300],['Kakariko',520,392],['Faron-Wald',333,496],['Eldin-Brücke',512,262]],
I:[['h1','herz','far','Das Geheimnis des Baumes','Mitte des südlichen Feldes: Südlich der Brücke steht eine Baumgruppe, auf einem Ast liegt das Herzteil. Mit dem Windbumerang holen.'],
['h2','herz','gorge','Einsame Insel','Am Ostende der Kakariko-Schlucht ragt ein Felsen aus der Mitte. Oben liegt ein Herzteil. Windbumerang.'],
['h3','herz','gorge','Höhlenexpedition','Im Südwesten der Schlucht einen Felsen sprengen und in die Höhle: links, links, rechts, links. Dort eine Skulltula besiegen und die Fackeln anzünden, dann erscheint die Truhe.'],
['h4','herz','gorge','Superheld Link','Mit dem Doppel-Enterhaken im Südosten von Greifpunkt zu Greifpunkt über Felsen, Südwand und Ranken zur kleinen Felsformation.'],
['h5','herz','ueld','Klassisches Abenteuer','Nördlich von Kakariko am Feldeingang: Felsen auf der Westseite sprengen, Pfad nach Süden, nächsten Felsen sprengen, Ranke hoch und nach Norden.'],
['h6','herz','ueld','Mann aus Eisen','Nördlich der Brücke von Eldin eine Ranke hoch, nach Süden, dann westlich in eine Höhle. Mit Eisenstiefeln über Lücken, am Ende die Truhe.'],
['h7','herz','ueld','Vögel und Brücken','Nach Shads Hinweis die Eulenstatue am Nordende der Brücke von Eldin mit dem Dominion-Stab zum Südende führen, in die Nische im Osten, dann die Leiter hoch zur Truhe.'],
['h8','herz','llan','Bomben-Roulette','Nördlich der Großen Brücke von Hylia Felsen sprengen und mit dem Spinner auf den Schienen zur Klippe fahren.'],
['h9','herz','ulan','Blockdetektiv','Östlich der Schloss-Stadt, dann nach Norden. Südliche Abzweigung, Felsen sprengen, Eis mit Ball und Kette zerschlagen, dann das Blockrätsel in drei Räumen lösen.'],
['p1','poe','far','Irrlicht am Wasser','Nachts nahe den beiden Wasserstellen auf dem ersten Stück Feld hinter dem Faron-Wald.'],
['p2','poe','far','Irrlicht vor der Großen Brücke','Von der Faron-Region zur Großen Brücke von Hylia: Vor der Brücke wartet ein Irrlicht.'],
['p3','poe','gorge','Irrlicht auf der Klippe','Von der Brücke der Kakariko-Schlucht nach Osten: Klippe über den Weg nach Süden, oben ein Baum und ein Irrlicht.'],
['p4','poe','gorge','Irrlicht in der Höhle','Südlich der Brücke einen Felsen sprengen, mit voller Laterne nach Nordwesten durch die Höhle.'],
['p5','poe','ulan','Irrlicht auf der Nordbrücke','Nachts nördlich des Schlosses auf der Steinbrücke.'],
['p6','poe','ulan','Irrlicht in der Grabhöhle (1)','Im Osten der Nordebene zwischen zwei Bäumen graben. In der Höhle warten zwei Irrlichter.'],
['p7','poe','ulan','Irrlicht in der Grabhöhle (2)','Zweites Irrlicht in derselben Höhle.'],
['p8','poe','mid','Irrlicht am Südausgang','Auf dem Vorplatz am Südausgang der Schloss-Stadt.'],
['p9','poe','mid','Irrlicht auf der Holzbrücke','Am Westausgang der Schloss-Stadt auf der Holzbrücke (Wii-Version).'],
['p10','poe','llan','Irrlicht im Amphitheater','Östlich der Stadt im Amphitheater (Wii-Version), wo auch die Eulenstatue steht.'],
['k1','kaefer','far','Käfer','Hyrule-Ebene, Faron-Region (♂ und ♀).','Käfer'],
['g1','kaefer','ueld','Heuschrecke','Feld nördlich von Kakariko (♂ und ♀).','Heuschrecke'],
['b1','kaefer','ulan','Hirschkäfer','Feld nördlich von Schloss Hyrule (♂ und ♀).','Hirschkäfer'],
['s1','kaefer','llan','Schmetterling','Östlich der Schloss-Stadt in der Wii-Version (♂ und ♀).','Schmetterling'],
['m1','kaefer','mid','Marienkäfer','Feld südlich der Schloss-Stadt (♂ und ♀).','Marienkäfer']]},
ordon:{n:'Ordon-Dorf',vb:V3,Z:[['dorf','Ordon-Dorf',150,190,80,48],['ranch','Ordon-Ranch',150,275,60,30],['quelle','Ordon-Quelle',110,100,45,28]],C:[['dorf','ranch'],['dorf','quelle']],E:[['Faron-Wald',150,35]],
I:[['o1','herz','ranch','Link, der Ziegenhirte','Nach den Goronen-Minen und dem Wiedererhalt von Epona: Mit Fado die Ziegen hüten. Zur Belohnung gibt es ein Herzteil.']]},
faron:{n:'Faron-Wald',vb:V3,Z:[['s','Süd-Faron',150,270,85,45],['m','Mittel-Faron (Giftsumpf)',150,175,85,45],['n','Nord-Faron',150,90,85,40]],C:[['s','m'],['m','n']],E:[['Ordon',150,332],['Heiliger Hain',255,120],['Hyrule-Ebene',150,28]],
I:[['f1','herz','n','Feuer entfachen','In der Höhle mit dem Schlüssel zum Waldtempel die zwei Fackeln neben der Truhe anzünden, dann erscheint eine zweite Truhe mit dem Herzteil. Später ist der Bereich vergiftet, dann mit der Laterne einen Weg freimachen.'],
['f2','herz','n','Eulenstatue','Nördlich von Coros Hütte Felsen mit einer Bombe sprengen, die Statue mit dem Dominion-Stab in das flache Loch schieben, als Wolf auf den Vorsprung und den Weg hinunter.'],
['f3','poe','m','Irrlicht im Giftsumpf','Nachts als Wolf mit Midnas Hilfe zum riesigen hohlen Baumstumpf springen. Das Irrlicht schwebt darin.']]},
hain:{n:'Heiliger Hain',vb:V3,Z:[['maze','Irrgarten',100,200,60,45],['arena','Skull-Kid-Arena',190,120,60,38],['ms','Meisterschwert-Hain',210,260,50,35]],C:[['maze','arena'],['arena','ms']],E:[['Faron-Wald',60,320]],
I:[['s1','herz','arena','Schatz des Skull Kid','In der Arena vor dem Zeittempel den Felsen in der Mitte sprengen, als Wolf das Loch finden und graben. In der Höhle die Pflanzen besiegen und die Truhe öffnen.'],
['s2','poe','maze','Irrlicht im hohlen Stumpf','Im Irrgarten beim Versteck des Skull Kid: hohler Baumstumpf an einem kleinen Teich, über dem Eingang fließt ein Wasserfall.'],
['s3','poe','arena','Irrlicht in der Grotte','Nach der Begegnung mit dem Skull Kid den Felsen in der Mitte sprengen und in die Grotte graben.'],
['s4','poe','ms','Irrlicht am Meisterschwert','Nach dem Zeittempel zurück zum Fundort des Meisterschwerts: Dort schwebt ein Irrlicht.'],
['s5','kaefer','maze','Schnecke','Heiliger Hain (♂ und ♀).','Schnecke']]},
kakariko:{n:'Kakariko-Dorf',vb:V3,Z:[['dorf','Dorf',150,190,75,50],['turm','Aussichtsturm',170,90,42,28],['gruft','Friedhof',240,275,48,32],['quelle','Eldin-Quelle',70,265,40,30]],C:[['dorf','turm'],['dorf','gruft'],['dorf','quelle']],E:[['Hyrule-Ebene',150,28],['Todesberg',255,60],['Kakariko-Schlucht',60,330]],
I:[['k1','herz','turm','Meisterschütze','Nach den Goronen-Minen mit dem Heldenbogen auf Talos Turm (Leiter über den Goronen) und den kleinen Pfahl neben Talo treffen, ohne das Falkenauge.'],
['k2','herz','quelle','Macht der Schwerkraft','Beim Eintritt aus der Schlucht links einen Felsen nahe der Eldin-Quelle sprengen, dem Pfad hinter die Quelle folgen und mit Eisenstiefeln zum Grund des Beckens sinken.'],
['k3','herz','dorf','Explosiver Bogenschütze','Links oben auf der Klippe Felsen mit einem Bombenpfeil sprengen und das Herzteil mit dem Windbumerang holen.'],
['k4','herz','dorf','Teures Bad','Nach 1.000 Rubin Spende für die Brücke: Den Goronen-Ältesten vor dem Malo-Markt ansprechen und das heiße Wasser zum Goronen am Westeingang der Schloss-Stadt bringen. Zeitkritisch.'],
['k5','poe','dorf','Irrlicht am Bombenladen','Nachts in den Trümmern von Barnes Bombenladen.'],
['k6','poe','turm','Irrlicht am Aussichtsturm','Nachts auf der Veranda vor Talos Turm, den Hügel hinauf.'],
['k7','poe','gruft','Irrlicht auf dem Friedhof','Nachts auf dem Friedhof.'],
['k8','poe','gruft','Irrlicht unter dem Grabstein','Nachts als Wolf den Grabstein in der Südostecke des Friedhofs schieben.'],
['k9','kaefer','gruft','Ameise','♂ hinter dem Friedhof am Baum nahe dem Loch, ♀ in einem Haus im Dorf.','Ameise']]},
stadt:{n:'Schloss-Stadt',vb:V3,Z:[['markt','Marktplatz',150,170,60,50],['ost','Oststraße',240,150,45,38],['sued','Südstraße',150,265,50,30],['west','Weststraße',55,150,40,38]],C:[['markt','ost'],['markt','sued'],['markt','west']],E:[['Hyrule-Schloss',150,45],['Hyrule-Ebene (Süd)',150,332],['Hyrule-Ebene (Ost)',255,215],['Hyrule-Ebene (West)',45,215]],
I:[['t1','herz','ost','Liebe kaufen','Auf der Oststraße einen Mann in grünem Gewand mit 1.000 Rubin unterstützen. Er gibt dafür ein Herzteil.'],
['t2','poe','markt','Irrlicht in Jovanis Haus','Dieses Irrlicht muss für die Geschichte eingesammelt werden. Später kommst du als Wolf über die Südstraße zurück: Grabstelle rechts neben dem Haus mit den Katzen.']]},
lanayru:{n:'Hylia-See',vb:V3,Z:[['nord','Nordufer / Falbi',150,55,75,30],['bruecke','Große Brücke',150,112,30,14],['see','Hylia-See',150,185,85,50],['west','Westufer',45,200,35,35],['sued','Südufer',150,290,80,36],['quelle','Lanayru-Quelle',255,290,38,28]],C:[['nord','bruecke'],['bruecke','see'],['see','west'],['see','sued'],['sued','quelle']],E:[['Hyrule-Ebene',150,16],['Gerudo-Wüste',25,255]],
I:[['l1','herz','quelle','Leitendes Licht','In der Quelle, in der du Lanayru getroffen hast, mit dem Enterhaken zur hohen Klippe am Südende. Im Raum die Fackeln anzünden, dann erscheint die Truhe.'],
['l2','herz','sued','Die weniger bereiste Höhle','Am Südende östlich von Auru: Leiter hoch, den Felsen in der Wand sprengen, mit der Laterne durch die Höhle und am Ende die Fackeln anzünden.'],
['l3','herz','nord','Beeren-Bestes','Papagei Plumm nahe der Riesenkanone: Als Wolf Ballons platzen lassen. Ab 10.000 Punkten gibt es ein Herzteil.'],
['l4','herz','see','Huhn-Präzision','Mit Fyers Kanone zu Falbis Hühnerflug, dann auf einer Plattform in der Seemitte landen (zweitoberste). Eisenstiefel helfen beim Landen.'],
['l5','poe','sued','Laternenhöhle (1)','Beim Heulstein nach Süden: Felsen sprengen. Drei Irrlichter in der Höhle. Das erste liegt früh im Südwesten.'],
['l6','poe','sued','Laternenhöhle (2)','Auf halbem Weg, in einem Raum im Norden der Höhle.'],
['l7','poe','sued','Laternenhöhle (3)','Am Ende der Höhle nahe einem leuchtenden Ausgang.'],
['l8','poe','nord','Irrlicht auf der Preisplattform','Nachts bei Falbis Hühnerflug (20 Rubin) auf der Plattform des ersten Preises.'],
['l9','poe','nord','Irrlicht an der Nordwand','Nachts auf einem Felsvorsprung an der Nordwand: Beim Hühnerflug mitten im Flug wenden und dort landen.'],
['l10','poe','west','Irrlicht am Westufer','Auf einem Landstück an der Westseite des Sees.'],
['l11','poe','sued','Irrlicht an der Südküste','Auf den Felsvorsprüngen am Südufer.'],
['l12','poe','sued','Irrlicht am Aussichtsturm','Nachts am Fuß des Turms, auf dem Auru stand.'],
['l13','kaefer','bruecke','Gottesanbeterin','Große Brücke von Hylia (♂ und ♀).','Gottesanbeterin']]},
see:{n:'Zoras Reich / Fluss',vb:V3,Z:[['dom','Zoras Reich',150,80,70,40],['bucht','Westbucht',60,175,40,35],['fluss','Zoras Fluss',180,200,75,40],['teich','Angelteich',210,290,50,30]],C:[['dom','bucht'],['dom','fluss'],['fluss','teich']],E:[['Schneegipfel',150,25],['Hyrule-Ebene',50,332]],
I:[['z1','poe','bucht','Irrlicht in der Westbucht','Am Fuß des Wasserfalls nach Westen schwimmen und den Hang hinauf. Nachts siehst du von dort die Laterne.'],
['z2','poe','dom','Irrlicht hinter dem Wasserfall','Im Ostteil beim Eingang zum Schneegipfel: Mit zwei Wolfssprüngen in die Lücke hinter dem Wasserfall, nachts.'],
['z3','poe','fluss','Irrlicht auf dem Grashügel','Am Anfang von Zoras Fluss nach Süden schauen: ein Grashügel mit einem Irrlicht.'],
['z4','herz','fluss','Felsenangeln','Im Angelteich mit Hannah paddeln. Nordöstlich der Mittelinsel hängt das Herzteil am Felsen. Angeln oder vom Ufer mit dem Windbumerang.'],
['z5','kaefer','bucht','Libelle','♂ am Wasserfallbecken des Zora-Flusses, ♀ im oberen Zora-Fluss.','Libelle']]},
eldin:{n:'Eldin / Todesberg',vb:V3,Z:[['todes','Todesberg-Pfad',200,80,70,38],['dorf','Verstecktes Dorf',90,190,60,42],['bruecke','Brücke von Eldin',210,210,50,28],['schlucht','Kakariko-Schlucht',160,290,75,30]],C:[['todes','bruecke'],['dorf','bruecke'],['bruecke','schlucht']],E:[['Kakariko',250,30],['Hyrule-Ebene',160,332]],
I:[['e1','herz','todes','Goronen-Katapult','Auf dem Weg zum Goronen-Lager vor dem schmalen Pfad zum Felssturz: Den Goronen ansprechen, auf seinen Rücken, nach rechts ausrichten und nach Osten auf einen Vorsprung schießen. Nach Norden, dann in die Höhle im Osten zur Truhe.'],
['e2','herz','dorf','Wolfs-Roulette','Am Eingang zum Versteckten Dorf, auf der Ostseite nahe der kleinen Brücke: Spinner-Schienen nutzen, zu einem Vorsprung gleiten, als Wolf graben und in der Höhle drei Stalfos besiegen. Dann erscheint die Truhe.'],
['e3','herz','dorf','Katzenflüsterer','Nach dem Befreien des Dorfes als Wolf zum Hühnerführer im Südwesten. Mit allen 20 Katzen im Dorf sprechen, dann gibt sie das Herzteil.'],
['e4','poe','todes','Irrlicht am Todesberg-Pfad','Nachts: Der zweite Gorone schleudert dich auf eine Klippe rechts von ihm. Dort wartet das Irrlicht. Vorsicht vor dem Absturz.'],
['e5','poe','dorf','Irrlicht auf dem Balkon','Nachts im Versteckten Dorf: Auf der linken Seite per Enterhaken am Netz hoch, um die Ecke zum Irrlicht auf dem Balkon.'],
['e6','kaefer','bruecke','Stabschrecke','Brücke von Eldin (♂ und ♀).','Stabschrecke'],
['e7','kaefer','schlucht','Rollassel','In der Nähe der Kakariko-Schlucht (♂ und ♀).','Rollassel']]},
wueste:{n:'Gerudo-Wüste',vb:V3,Z:[['camp','Bulblin-Lager',70,70,55,38],['nord','Nord-Wüste',150,150,70,40],['arb','Wüstenburg-Eingang',230,230,55,35],['mesa','Plateau / Höhle der Prüfungen',90,250,60,35],['sued','Südwüste',170,310,70,25]],C:[['camp','nord'],['nord','arb'],['nord','mesa'],['arb','sued'],['mesa','sued']],E:[['Hylia-See',270,320],['Spiegelkammer',60,25]],
I:[['w1','herz','camp','Abendessen ist serviert','Im Lager der Feinde brät ein riesiges Schwein (Bulbo) am Spieß. Es so lange angreifen, bis ein Herzteil herausfällt.'],
['w2','poe','arb','Irrlicht am Kampfplatz','Nach dem Kampf gegen König Bulblin mit der Axt zum Kampfplatz zurück. Dort läuft ein Irrlicht herum.'],
['w3','poe','arb','Irrlicht neben dem Eingang','Vor dem Betreten der Wüstenburg rechts vom Eingang, nachts.'],
['w4','poe','nord','Irrlicht auf dem Felsvorsprung','Vor dem gewundenen Weg zum Lager nach Westen (nordzentrale Wüste): Mit dem Enterhaken am Baum auf den Felsvorsprung.'],
['w5','poe','nord','Irrlicht in der Grabhöhle (1)','Im selben Gebiet als Wolf nach einer grabbaren Stelle suchen und in die Höhle graben.'],
['w6','poe','nord','Irrlicht in der Grabhöhle (2)','Beim Verlassen der Höhle greift dich ein weiteres Irrlicht an. Zurückbeißen.'],
['w7','poe','camp','Irrlicht am Nebenweg','Auf dem schmalen Weg zum Lager gibt es rechts einen kleinen Seitenpfad. Vorsicht vor Sandwesen.'],
['w8','poe','mesa','Irrlicht am Eingang der Höhle','Auf dem Plateau mit dem mittleren Brückenstück von Eldin am Eingang der Höhle der Prüfungen.'],
['w9','poe','sued','Irrlicht in der Südwüste','Mit Fyers Kanone in die Wüste fliegen. Südlich des Landepunkts wandert ein Irrlicht allein.'],
['w10','poe','mesa','Höhle der Prüfungen (Etage 17)','Das erste der drei Irrlichter in der Höhle der Prüfungen.'],
['w11','poe','mesa','Höhle der Prüfungen (Etage 33)','Auf Etage 31 wird der Dominion-Stab zum Weiterkommen benötigt.'],
['w12','poe','mesa','Höhle der Prüfungen (Etage 44)','Auf Etage 41 wird der Doppel-Enterhaken benötigt.'],
['w13','kaefer','nord','Eintagsfliege','Gerudo-Wüste (♂ und ♀).','Eintagsfliege']]},
schnee:{n:'Schneegipfel',vb:V3,Z:[['ruine','Schneegipfel-Ruinen',90,260,65,38],['hang','Rodelstrecke',200,200,55,40],['klippe','Erste Klippen',90,150,65,35],['gipfel','Gipfel',180,70,70,38]],C:[['ruine','hang'],['hang','klippe'],['klippe','gipfel']],E:[['Zoras Reich',250,320]],
I:[['n1','herz','gipfel','Bergrennen','Nach dem Zwillingsspiegel-Stück in den Schneegipfel-Ruinen auf den Gipfel klettern (oder warpen). Yeto zum Snowboard-Rennen herausfordern, dann folgt Yeta. Gewinnst du beide, gibt es ein Herzteil. Abkürzung: über die kleinen Inseln der letzten Kurve springen.'],
['n2','poe','hang','Irrlicht auf der Rodelstrecke','Südwestlich vom Eingang der Ruinen: Als Wolf die Rodelstrecke zurück hinauf und das Irrlicht auf der Felskante angreifen. Nicht abstürzen.'],
['n3','poe','klippe','Irrlicht an Baum und Höhle','Auf der ersten Klippenstufe (süd-zentral) nahe einem Baum und einer Höhle, abseits des Reekfisch-Duftpfads.'],
['n4','poe','klippe','Irrlicht am großen Felsen','Auf derselben Stufe in Richtung Nordosten bei einem großen Felsbrocken. Erst die Gegner auf dem Weg besiegen.'],
['n5','poe','gipfel','Irrlicht im Eis','In der Höhle am Gipfel steckt ein Irrlicht in einer Eiswand. Zum Befreien wird die Kugel mit Kette benötigt.'],
['n6','poe','gipfel','Irrlicht am Baum','Dem Reekfisch-Duft bis zum Gipfel folgen. Vor der Höhle schwebt ein Irrlicht an einem Baum.']]}
};

/* ---- Gebietsbilder: Ausschnitt (vb), Teilgebiete (Z), Ausgänge mit Ziel (E), eigene Beschriftungen (L) ----
   Koordinaten: Bildbreite = 1000 Einheiten. Bilder liegen als a-*.webp neben index.html. */
AREAS.lanayru.img='a-hylia.webp';AREAS.lanayru.ih=727;AREAS.lanayru.vb=[0, 0, 1000, 727];AREAS.lanayru.Z=[["nord", "Nordufer", 402, 103, 156, 48], ["bruecke", "Große Brücke", 721, 192, 68, 41], ["see", "Hylia-See", 497, 361, 190, 109], ["west", "Westufer", 260, 375, 61, 115], ["sued", "Südufer", 545, 647, 177, 41], ["quelle", "Lanayru-Quelle", 864, 640, 68, 61]];AREAS.lanayru.C=[];AREAS.lanayru.E=[["Hyrule-Ebene", 918, 83, "feld"], ["Gerudo-Wüste", 49, 307, "wueste"]];AREAS.lanayru.L=[];
AREAS.feld.img='a-ebene.webp';AREAS.feld.ih=746;AREAS.feld.vb=[0, 0, 1000, 746];AREAS.feld.Z=[["ulan", "Ober-Lanayru", 257, 178, 154, 100], ["llan", "Unter-Lanayru", 197, 312, 154, 74], ["mid", "Zentral", 505, 386, 134, 114], ["ueld", "Ober-Eldin", 819, 118, 134, 80], ["leld", "Unter-Eldin", 846, 278, 114, 74], ["gorge", "Kakariko-Schlucht", 839, 466, 134, 80], ["far", "Faron-Feld", 639, 600, 154, 94]];AREAS.feld.C=[];AREAS.feld.E=[["Zoras Reich", 652, 27, "see"], ["Schloss-Stadt", 505, 329, "stadt"], ["Kakariko-Dorf", 926, 560, "kakariko"], ["Faron-Wald", 578, 720, "faron"], ["Hylia-See", 297, 566, "lanayru"], ["Gerudo-Wüste", 63, 412, "wueste"], ["Todesberg", 906, 198, "eldin"]];AREAS.feld.L=[];
AREAS.faron.img='a-ordon-faron.webp';AREAS.faron.ih=978;AREAS.faron.vb=[0, 0, 1000, 978];AREAS.faron.Z=[["s", "Süd-Faron", 302, 817, 105, 66], ["m", "Mittel-Faron (Giftsumpf)", 545, 395, 152, 112], ["n", "Nord-Faron", 532, 46, 198, 59]];AREAS.faron.C=[];AREAS.faron.E=[["Heiliger Hain", 730, 33, "hain"], ["Ordon-Dorf", 644, 679, "ordon"], ["Hyrule-Ebene", 157, 46, "feld"]];AREAS.faron.L=[];
AREAS.ordon.img='a-ordon-faron.webp';AREAS.ordon.ih=978;AREAS.ordon.vb=[506, 520, 494, 458];AREAS.ordon.Z=[["dorf", "Ordon-Dorf", 677, 731, 105, 105], ["ranch", "Ordon-Ranch", 842, 744, 86, 66], ["quelle", "Ordon-Quelle", 651, 856, 59, 40]];AREAS.ordon.C=[];AREAS.ordon.E=[["Faron-Wald", 572, 659, "faron"]];AREAS.ordon.L=[];
AREAS.hain.img='a-hain-stadt.webp';AREAS.hain.ih=995;AREAS.hain.vb=[0, 0, 489, 995];AREAS.hain.Z=[["maze", "Irrgarten", 87, 537, 99, 73], ["arena", "Skull-Kid-Arena", 272, 478, 132, 86], ["ms", "Meisterschwert-Hain", 370, 577, 99, 59], ["heilig", "Heiliger Hain", 252, 175, 132, 73]];AREAS.hain.C=[];AREAS.hain.E=[["Faron-Wald", 183, 961, "faron"], ["Hyrule-Ebene", 453, 412, "feld"]];AREAS.hain.L=[["Alte Ruinen", 92, 303], ["Geheimer Eingang", 84, 877]];
AREAS.stadt.img='a-hain-stadt.webp';AREAS.stadt.ih=995;AREAS.stadt.vb=[555, 0, 445, 995];AREAS.stadt.Z=[["markt", "Marktplatz", 792, 610, 112, 99], ["ost", "Oststraße", 931, 597, 40, 99], ["sued", "Südstraße", 779, 755, 66, 73], ["west", "Weststraße", 614, 603, 40, 99], ["schloss", "Hyrule-Schloss", 792, 115, 152, 125]];AREAS.stadt.C=[];AREAS.stadt.E=[["Hyrule-Ebene", 779, 971, "feld"], ["Heiliger Hain", 595, 531, "hain"]];AREAS.stadt.L=[["Schloss-Stadt", 799, 425]];
AREAS.schnee.img='a-zora-schnee.webp';AREAS.schnee.ih=985;AREAS.schnee.vb=[0, 0, 487, 985];AREAS.schnee.Z=[["ruine", "Schneegipfel-Ruinen", 204, 142, 152, 112], ["gipfel", "Gipfel", 270, 273, 92, 40], ["hang", "Rodelstrecke", 303, 346, 92, 66], ["klippe", "Erste Klippen", 336, 422, 86, 59]];AREAS.schnee.C=[];AREAS.schnee.E=[["Zoras Reich", 507, 820, "see"]];AREAS.schnee.L=[];
AREAS.see.img='a-zora-schnee.webp';AREAS.see.ih=985;AREAS.see.vb=[474, -16, 526, 1001];AREAS.see.Z=[["dom", "Zoras Reich", 764, 227, 217, 152], ["bucht", "Wasserfallbecken", 863, 629, 86, 53], ["fluss", "Zoras Fluss", 804, 484, 112, 125]];AREAS.see.C=[];AREAS.see.E=[["Schneegipfel", 507, 761, "schnee"], ["Hyrule-Ebene", 817, 839, "feld"]];AREAS.see.L=[["Zoras Domäne", 629, 486]];
AREAS.wueste.img='a-wueste-eldin.webp';AREAS.wueste.ih=998;AREAS.wueste.vb=[0, 0, 626, 998];AREAS.wueste.Z=[["camp", "Bulblin-Lager", 224, 237, 132, 66], ["nord", "Nord-Wüste", 244, 375, 152, 79], ["arb", "Wüstenburg-Eingang", 369, 501, 105, 72], ["mesa", "Plateau / Höhle der Prüfungen", 250, 764, 152, 86], ["sued", "Südwüste", 487, 613, 105, 99]];AREAS.wueste.C=[];AREAS.wueste.E=[["Hyrule-Ebene", 534, 771, "feld"], ["Todesberg", 580, 296, "eldin"]];AREAS.wueste.L=[];
AREAS.eldin.img='a-wueste-eldin.webp';AREAS.eldin.ih=998;AREAS.eldin.vb=[422, 0, 578, 998];AREAS.eldin.Z=[["todes", "Todesberg-Pfad", 619, 224, 112, 72], ["dorf", "Verstecktes Dorf", 837, 343, 72, 53], ["bruecke", "Brücke von Eldin", 837, 415, 86, 40], ["schlucht", "Kakariko-Schlucht", 771, 586, 66, 105]];AREAS.eldin.C=[];AREAS.eldin.E=[["Kakariko-Dorf", 893, 807, "kakariko"], ["Hyrule-Ebene", 870, 912, "feld"], ["Gerudo-Wüste", 461, 547, "wueste"]];AREAS.eldin.L=[];
AREAS.kakariko.E=[['Hyrule-Ebene',150,28,'feld'],['Todesberg',255,60,'eldin'],['Kakariko-Schlucht',60,330,'feld']];
AREAS.schloss=AREAS.stadt;
