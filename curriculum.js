/* SHOSHO ACADEMY — curriculum, progress and SHOSHO GUIDE */
(()=>{'use strict';
const STORE='shosho_curriculum_progress_v2', GUIDE='shosho_guide_seen_v1';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const subjects=[
{key:'accounting',icon:'🧾',name:'Comptabilité',ar:'المحاسبة',topics:['La régulation des stocks','Les amortissements','Les provisions','La régulation des comptes des charges et produits','Cas de synthèse','L’analyse de bilan','L’analyse de l’exploitation']},
{key:'french',icon:'🇫🇷',name:'Français',ar:'اللغة الفرنسية',topics:['Candide — Voltaire (الرواية كاملة)','Production écrite — التعبير الكتابي']},
{key:'english',icon:'🇬🇧',name:'English',ar:'اللغة الإنجليزية',topics:['Grammar: Present Simple, Present Continuous, Past Simple','Past Continuous & Present Perfect','Future, Modal Verbs & Passive Voice','Conditionals, Comparatives & Articles','Vocabulary, Reading, Writing & Translation'],note:'منهج عام مبدئي إلى أن تصل قائمة الدروس الرسمية'},
{key:'law',icon:'⚖️',name:'Droit',ar:'القانون',topics:['Introduction au droit','Droit des contrats','Droit de l’entreprise']},
{key:'economics',icon:'📈',name:'L’économie générale',ar:'الاقتصاد العام',topics:['Le marché','La monnaie','Les agrégats','Les échanges internationaux','La croissance et le développement']},
{key:'organization',icon:'🏢',name:'L’organisation',ar:'المقاولات',topics:['Notion de stratégie','Planification stratégique','Options stratégiques','Croissance','Concentration','Enjeux GRH','Relations humaines','Communication','Recrutement','Formation','Carrières','Plan social','Rémunération']},
{key:'math',icon:'📐',name:'Mathématiques',ar:'الرياضيات',topics:['Les suites','Les fonctions','Les probabilités','La statistique']}
];
const excelLessons=[
['Découvrir Excel','التعرف على واجهة Excel والخلايا والصفوف والأعمدة ودفاتر العمل'],
['Saisir et organiser les données','إدخال البيانات وتنسيق الخلايا والجداول وترتيبها وتصفيتها'],
['Les calculs de base','الجمع والطرح والضرب والقسمة وأولوية العمليات'],
['Les fonctions essentielles','SUM وAVERAGE وMIN وMAX وCOUNT'],
['Les fonctions conditionnelles','IF وCOUNTIF وSUMIF مع أمثلة عملية'],
['Les tableaux et graphiques','إنشاء الجداول والرسوم البيانية وقراءة النتائج'],
['Excel pour la comptabilité','حساب المصاريف والإيرادات والأرباح والمخزون'],
['Projet pratique','إنشاء جدول محاسبي متكامل وتقييمه']
];

const candideChapters=["نشأة كانديد في قصر البارون في وستفاليا وتربيته على فلسفة بانغلوس المتفائلة بأن كل شيء يجري للأفضل في أفضل العوالم الممكنة. يُطرد بعد اكتشاف علاقته بكونيغوند.","يُجند كانديد قسرًا في جيش البلغار، ويتعرض للعقاب والقسوة، ثم يهرب بعد أن يرى عنف الحرب.","يشاهد آثار الحرب والقرى المدمرة، ويهرب إلى هولندا. يرفضه واعظ متعصب، بينما يساعده يعقوب الأنابابتست.","يلتقي بانغلوس وقد أصابه المرض والفقر، ويعرف أن عائلة كونيغوند قُتلت. يصطحبه يعقوب إلى لشبونة.","تتعرض السفينة لعاصفة ويغرق يعقوب وهو يحاول إنقاذ بحار. يصل كانديد وبانغلوس إلى لشبونة قبيل الزلزال.","بعد الزلزال تقرر السلطات إقامة محاكمة دينية واحتفال تكفيري لمنع كوارث جديدة؛ يُعاقب بانغلوس ويُجلد كانديد.","تنقذ امرأة عجوز كانديد سرًا وتعتني به، ثم تقوده إلى لقاء كونيغوند.","تروي كونيغوند ما تعرضت له بعد الهجوم على قصر أسرتها، وكيف أصبحت تحت سيطرة رجلين يتقاسمان امتلاكها.","يقتل كانديد المفتش الكبير ثم دون إساخار دفاعًا عن نفسه وعن كونيغوند، ويهرب مع كونيغوند والعجوز.","تغادر المجموعة لشبونة وتتجه نحو قادش، وتواجه مشكلات الطريق والمال، ثم تصل إلى بوينس آيرس حيث يطمع الحاكم في كونيغوند.","تبدأ العجوز رواية قصتها: أصلها النبيل، واختطافها، وتقلب حظها بين الأسر والبيع والعبودية.","تواصل العجوز سرد معاناتها، بما فيها المجاعة والحصار وفقدان جزء من جسدها، وتشرح كيف تعلمت احتمال المصائب.","يحاول الحاكم الاستحواذ على كونيغوند، ويقترب الخطر من كانديد بعد كشف جريمة المفتش؛ يضطر إلى الفرار، بينما تبقى كونيغوند مع العجوز.","يصل كانديد إلى إقليم الباراغواي مع خادمه كاكامبو، ويلتقي قائدًا من اليسوعيين يتبين أنه شقيق كونيغوند.","يرفض شقيق كونيغوند زواجها من كانديد بسبب اختلاف المكانة، فيشتد الخلاف ويطعنه كانديد ثم يهرب.","يقع كانديد وكاكامبو في أسر شعب الأوريون، لكن كاكامبو يشرح أنهما ليسا يسوعيين، فيطلق سراحهما.","يدخلان بلد إلدورادو العجيب، حيث يسود السلام والوفرة والتسامح ولا قيمة كبيرة للذهب في حياة الناس.","يتعرفان إلى نظام إلدورادو ومدارسه وثرواته، ثم يقرران مغادرته بحثًا عن كونيغوند، ويحصلان على أحجار ثمينة تساعدهما في الرحلة.","في سورينام يلتقي كانديد عبدًا تعرض للتشويه في مزرعة السكر، فيدرك قسوة الاستغلال الاستعماري. ثم يخدعه التاجر فاندردور.","يسافر كانديد بحرًا مع مارتان، وهو رجل متشائم يرى الشر غالبًا في البشر والعالم، ويبدأ الاثنان نقاشًا حول طبيعة الإنسان.","يواصل كانديد ومارتان الحديث عن الخير والشر وأحوال البشر، ويختلفان في تفسير الأحداث التي يمران بها.","يصل كانديد إلى باريس، ويتعرض للخداع والاستغلال من أشخاص يستغلون سذاجته وثروته، فيتورط في مشكلات اجتماعية ومالية.","يسافر إلى إنجلترا ويشاهد إعدام أدميرال، فيستغرب العنف الرسمي ويغادر دون أن يتعمق في البلد.","في البندقية يلتقي باكييت والأخ جيروفليه، ويكتشف أن كليهما يعيش تعاسة رغم اختلاف ظروفهما ومكانتهما.","يزور السيناتور بوكوكورانتي الثري، فيجده ساخطًا وملولًا رغم امتلاكه الفن والكتب والرفاهية.","يتناول كانديد وكاكامبو العشاء مع ستة ملوك مخلوعين، فيرى كيف يمكن أن تتغير السلطة والثروة والمكانة بسرعة.","يكتشف كانديد أن كاكامبو يعمل في القسطنطينية، وأن كونيغوند موجودة هناك، كما يعرف أن شقيقها وبانغلوس ما زالا على قيد الحياة.","يلتقي كانديد ببنغلوس وشقيق كونيغوند في ظروف العبودية، ويسمع كيف نجا كل منهما من الموت.","يصل إلى كونيغوند والعجوز، ويجد أن الزمن والمصائب غيرا مظهر كونيغوند، بينما يصر شقيقها على رفض زواجها من كانديد.","يشتري كانديد حرية رفاقه ويستقرون في مزرعة صغيرة. يتجادلون حول الفلسفة، ثم يدركون أن العمل والعناية بشؤون الحياة أفضل من الجدل العقيم."];
const lessonDetails={
'La régulation des stocks':['نقارن بين SI (Stock initial) وSF (Stock final). احسبي الفرق كما يطلب عنوان الحساب في الدرس: في مخزون البضائع تظهر عادة Variation = SI − SF ضمن المشتريات، بينما مخزون المنتجات التامة يعتمد SF − SI ضمن الإنتاج المخزن. لا تعممي إشارة واحدة قبل تحديد نوع المخزون.','SI = Stock initial · SF = Stock final · Variation = الفرق بينهما','مثال: SI=2 500 وSF=3 000، الفرق 500. حددي أولًا هل هو مخزون بضائع أم منتجات قبل تسجيل القيد.'],
'Les amortissements':['الإهتلاك يوزع القيمة القابلة للإهتلاك للأصل على مدة استعماله. في الطريقة الثابتة يكون القسط السنوي غالبًا ثابتًا، وفي المتناقصة يتغير حسب قاعدة الحساب ومعدل الإهتلاك.','Annuité linéaire = Valeur amortissable × taux × durée de présence','مثال: قيمة 72 000 DH ومعدل 20% لسنة كاملة تعطي قسطًا 14 400 DH قبل أي تعديلات أو prorata.'],
'Les provisions':['المؤونة تسجل خسارة أو عبئًا محتملًا مرجحًا يمكن تقديره في تاريخ الجرد. يجب مراجعتها في نهاية كل فترة وفق المعلومات الجديدة.','Provision · Risque · Dépréciation · Reprise','مثال: إذا انخفضت قيمة عنصر أو ظهر خطر على تحصيل دين، ندرس تكوين مؤونة وفق قواعد المقرر.'],
'La régulation des comptes des charges et produits':['الهدف هو تحميل كل فترة بالمصاريف والإيرادات التي تخصها فقط. نراجع المصاريف المدفوعة مقدمًا والمصاريف المستحقة والإيرادات المقبوضة مقدمًا والإيرادات المستحقة.','Charges constatées d’avance · Charges à payer · Produits constatés d’avance · Produits à recevoir','مثال: تأمين مدفوع في ديسمبر ويخص السنة القادمة يحتاج إلى تسوية الجزء الذي لا يخص السنة الحالية.'],
'Cas de synthèse':['ابدئي بقراءة المعطيات واستخراج التواريخ والقيم والمدة والمعدلات. رتبي العمليات حسب المحاور، أنجزي الجداول، ثم القيود، وبعدها راجعي توازن المدين والدائن.','Données · Calculs · Tableaux · Journal · Vérification','نصيحة: اكتبي كل نتيجة وسيطة قبل نقلها إلى الجدول النهائي.'],
'L’analyse de bilan':['الميزانية تعرض ما تملكه المؤسسة (Actif) ومصادر التمويل (Passif). التحليل يدرس السيولة والتمويل والتوازن بين الموارد والاستخدامات.','Actif · Passif · Fonds de roulement · Besoin en fonds de roulement · Trésorerie','ابدئي بتصنيف الأصول والخصوم حسب طبيعتها واستحقاقها قبل حساب المؤشرات التي يطلبها الأستاذ.'],
'L’analyse de l’exploitation':['تحليل الاستغلال يدرس نشاط المؤسسة ونتيجته من خلال الإيرادات والمصاريف ومؤشرات الأداء. ركزي على معنى كل رصيد وكيف ينتقل الحساب من رقم الأعمال إلى النتيجة.','Chiffre d’affaires · Charges · Produits · Résultat d’exploitation','مثال مبسط: Résultat = Produits − Charges وفق نطاق الحسابات المعتمد في الدرس.'],
'Notion de stratégie':['الاستراتيجية هي اختيارات طويلة الأجل تحدد اتجاه المؤسسة وكيف توزع مواردها لتحقيق أهدافها مع مراعاة البيئة والمنافسين.','Finalité · Mission · Métier · Objectifs','مثال: مؤسسة تختار التركيز على منتج واحد بدل التوسع في منتجات كثيرة.'],
'Planification stratégique':['تبدأ بالتشخيص الداخلي والخارجي، ثم تحديد الأهداف والاختيارات، ثم تحويلها إلى خطط عملية وميزانيات ومتابعة.','Diagnostic · Plan stratégique · Plans opérationnels · Budgets','رتبيها: تشخيص ← أهداف ← خطة استراتيجية ← خطط تشغيلية ← متابعة.'],
'Options stratégiques':['من الخيارات: التخصص (Spécialisation)، التنويع (Diversification)، التكامل (Intégration)، التفويض أو الاستعانة بمصادر خارجية (Impartition)، والتدويل (Internationalisation).','Spécialisation · Diversification · Intégration · Impartition','قارني كل خيار حسب هدفه ومخاطره بدل حفظ الأسماء فقط.'],
'Croissance':['النمو الداخلي يكون بتوسيع موارد المؤسسة بنفسها، والخارجي يكون بالاندماج أو الاستحواذ أو الشراكة. ادرسي المزايا والقيود لكل طريقة.','Croissance interne · Croissance externe','مثال: فتح فرع جديد نمو داخلي، وشراء مؤسسة منافسة نمو خارجي.'],
'Concentration':['التركيز الأفقي يجمع مؤسسات في النشاط نفسه، والعمودي يجمع مراحل مختلفة من سلسلة الإنتاج أو التوزيع، والتكتلي يجمع أنشطة مختلفة.','Concentration horizontale · verticale · conglomérale','مثال: مصنع يشتري مورد المواد الأولية = تركيز عمودي.'],
'Enjeux GRH':['إدارة الموارد البشرية تهتم بتوفير الكفاءات وتطويرها وتحفيزها وتنظيم العلاقة بين العامل والمؤسسة.','GRH · Compétences · Motivation · Effectifs','اربطِي كل مجال بهدفه: اختيار الشخص المناسب، تطوير مهاراته، وتحفيزه.'],
'Relations humaines':['العلاقات الإنسانية تركز على التواصل والاحترام والتحفيز والعمل الجماعي وحل النزاعات داخل المؤسسة.','Motivation · Groupe · Conflit · Coopération','مثال: الاستماع للعاملين وإشراكهم قد يحسن الانتماء والإنتاجية.'],
'Communication':['التواصل الداخلي ينقل المعلومات والتعليمات بين الإدارة والعاملين. قد يكون نازلًا أو صاعدًا أو أفقيًا، وشفهيًا أو كتابيًا.','Communication descendante · ascendante · horizontale','حددي المرسل والرسالة والوسيلة والمتلقي والتغذية الراجعة.'],
'Recrutement':['يمر التوظيف عادة بتحديد الحاجة والمنصب، إعداد الوصف الوظيفي، البحث عن المرشحين، الانتقاء، المقابلة ثم الاختيار والإدماج.','Besoin · Profil · Sélection · Entretien · Intégration','فرقي بين الوصف الوظيفي (poste) ومواصفات المرشح (profil).'],
'Formation':['التكوين يطور معارف ومهارات العاملين. يبدأ بتحديد الحاجة ثم اختيار الهدف والمحتوى والوسيلة وتقييم النتائج.','Besoin de formation · Objectif · Évaluation','مثال: تدريب موظف على برنامج جديد لسد فجوة مهارية.'],
'Carrières':['تدبير المسار المهني ينظم تطور العامل داخل المؤسسة من حيث المسؤوليات والترقية والتنقل والتكوين.','Carrière · Promotion · Mobilité','اربطي الترقية بالكفاءة والخبرة وحاجات المؤسسة ومعاييرها.'],
'Plan social':['الخطة الاجتماعية ترتبط بإجراءات المؤسسة عند إعادة الهيكلة أو تقليص النشاط، مع مراعاة القوانين والحقوق والإجراءات المعمول بها.','Restructuration · Licenciement · Accompagnement','لا تحفظي إجراءً قانونيًا محددًا دون الرجوع إلى النص الذي اعتمده الأستاذ.'],
'Rémunération':['الأجر قد يتكون من جزء ثابت ومتغير وتعويضات ومزايا. يجب التمييز بين الأجر الإجمالي والصافي والتكلفة التي تتحملها المؤسسة.','Salaire de base · Primes · Brut · Net','مثال: الأجر الصافي ليس هو الأجر الإجمالي بعد الاقتطاعات.'],
'Le marché':['السوق مكان أو آلية يلتقي فيها العرض والطلب لتحديد السعر والكمية. يتأثر الطلب بالدخل والأذواق والأسعار البديلة، ويتأثر العرض بتكاليف الإنتاج والتكنولوجيا.','Offre · Demande · Prix · Équilibre','عند ارتفاع الطلب مع ثبات العرض يميل السعر إلى الارتفاع في النموذج البسيط.'],
'La monnaie':['للنقود وظائف أساسية: وسيط للتبادل، وحدة للحساب، ومخزن للقيمة. تطورت أشكالها من النقود السلعية إلى الورقية والكتابية والإلكترونية.','Moyen d’échange · Unité de compte · Réserve de valeur','مثال: نستخدم النقود لشراء سلعة، ولتحديد سعرها، ولادخار قيمة يمكن استخدامها لاحقًا.'],
'Les agrégats':['المجاميع الاقتصادية مؤشرات كلية تلخص النشاط الاقتصادي مثل الإنتاج والدخل والاستهلاك والاستثمار. راجعي تعريف كل مؤشر وطريقة احتسابه في المقرر.','PIB · Consommation · Investissement · Revenu','لا تخلطي بين PIB الاسمي والحقيقي إذا كان التفريق موجودًا في الدرس.'],
'Les échanges internationaux':['التجارة الدولية تشمل الصادرات والواردات. تدرس أسباب التبادل والميزة النسبية وسعر الصرف والميزان التجاري.','Exportations · Importations · Balance commerciale · Change','الميزان التجاري = قيمة الصادرات − قيمة الواردات.'],
'La croissance et le développement':['النمو ارتفاع مستمر في الإنتاج أو الناتج، أما التنمية فهي أوسع وتشمل تحسن ظروف المعيشة والتعليم والصحة وتوزيع الفرص.','Croissance économique · Développement · IDH','قد يتحقق نمو في الناتج دون تحسن متساوٍ في جميع جوانب التنمية.'],
'Les suites':['المتتالية مجموعة حدود مرتبة يحدد كل حد فيها برتبة. قد تُعرّف بحدها العام أو بعلاقة رجعية. ادرسي الحسابية والهندسية إذا كانتا ضمن المقرر.','Terme général · Récurrence · Suite arithmétique · Suite géométrique','حسابية: u(n+1)=u(n)+r. هندسية: u(n+1)=q×u(n).'],
'Les fonctions':['ابدئي بمجال التعريف، ثم النهايات إن وجدت، وإشارة المشتقة، وجدول التغيرات، والتمثيل البياني حسب المطلوب.','Domaine de définition · Dérivée · Variations · Courbe','إذا كانت f’ موجبة على مجال فإن f متزايدة عليه.'],
'Les probabilités':['حددي مجموعة النتائج الممكنة ثم الأحداث. في حالة تساوي فرص النتائج، احتمال الحدث يساوي عدد الحالات الملائمة على عدد الحالات الممكنة.','Univers · Événement · Probabilité','P(A)=nombre de cas favorables / nombre de cas possibles عند تساوي الإمكانات.'],
'La statistique':['نظم البيانات في جدول تكرارات، ثم احسبي المتوسط والوسيط والمنوال والمدى ومقاييس التشتت التي يطلبها الدرس.','Effectif · Fréquence · Moyenne · Médiane · Mode','المتوسط = مجموع القيم مضروبة في تكراراتها ÷ مجموع التكرارات.'],
'Introduction au droit':['القانون مجموعة قواعد عامة ومجردة وملزمة تنظم المجتمع. ادرسي خصائص القاعدة القانونية ومصادر القانون وتقسيماته كما وردت في الدرس.','Règle de droit · Source · Sanction · Droit objectif','ميزي بين القاعدة القانونية والقاعدة الأخلاقية من حيث الجزاء والإلزام.'],
'Droit des contrats':['العقد اتفاق ينشئ التزامات بين أطرافه. راجعي شروط تكوينه وآثاره وتنفيذه وانحلاله وفق القانون الذي يدرسه المقرر.','Consentement · Capacité · Objet · Cause / contenu · Obligations','في تحليل حالة عملية: حددي الأطراف، الرضا، الأهلية، محل الالتزام، ثم الأثر القانوني.'],
'Droit de l’entreprise':['يدرس الإطار القانوني لنشاط المؤسسة والتاجر والشركات والتزاماتها ومسؤولياتها حسب محاور المقرر.','Entreprise · Commerçant · Société · Responsabilité','حددي الشكل القانوني للمؤسسة ثم استخرجي الحقوق والالتزامات المرتبطة به.'],
'Production écrite — التعبير الكتابي':['اكتبي مقدمة تقدم الموضوع، عرضًا منظمًا بأفكار مترابطة، وخاتمة تلخص الموقف. استعملي أدوات الربط وراجعي الأزمنة والاتفاقات.','D’abord · Ensuite · Cependant · En effet · Enfin · Pour conclure','خطة بسيطة: introduction → deux idées développées → conclusion.'],
'Candide — Voltaire (الرواية كاملة)':['الرواية قصة فلسفية ساخرة تتبع رحلة كانديد بعد طرده من قصر البارون. يواجه الحروب والظلم والكوارث ويكتشف التناقض بين التفاؤل النظري والواقع. ادرسي تطور الشخصيات والسخرية ونقد المجتمع.','Optimisme · Ironie · Guerre · Intolérance · Bonheur','سؤال مراجعة: كيف يستخدم فولتير المواقف المبالغ فيها لنقد التفاؤل الأعمى؟'],
'Grammar: Present Simple, Present Continuous, Past Simple':['Present Simple للعادات والحقائق، Present Continuous لما يحدث الآن أو حول هذه الفترة، Past Simple لحدث انتهى في الماضي.','I work / I am working / I worked','مثال: She studies every day. She is studying now. She studied yesterday.'],
'Past Continuous & Present Perfect':['Past Continuous يصف فعلًا كان مستمرًا في وقت ماضٍ، وPresent Perfect يربط تجربة أو حدثًا ماضيًا بالحاضر.','was/were + verb-ing · have/has + past participle','I was reading when she called. / I have finished my homework.'],
'Future, Modal Verbs & Passive Voice':['Will للتنبؤ أو القرار السريع، going to للخطة أو الدليل، modal verbs للقدرة والنصيحة والاحتمال، والمبني للمجهول يركز على الفعل أو المتلقي.','will · be going to · can · should · must · be + past participle','The lesson is explained by the teacher.'],
'Conditionals, Comparatives & Articles':['راجعي أنواع الشرط الأساسية، وصيغ المقارنة والتفضيل، واستعمال a/an/the أو عدم وضع أداة حسب الاسم والسياق.','if · than · the most · a / an / the','If you study, you will improve. / Shosho is more confident now.']
};

const help={
'La régulation des stocks':'فهم المخزون الأولي SI والمخزون النهائي SF وكيفية حساب التغير وتسجيل قيود التسوية حسب نوع المخزون وطريقة الأستاذ.',
'Les amortissements':'تعلمي قيمة الدخول ومدة الاستخدام ومعدل الإهتلاك والقسط السنوي والمتراكم والقيمة الصافية VNA مع التمييز بين الثابت والمتناقص.',
'Les provisions':'التعرف على سبب تكوين المؤونة وكيفية تقديرها وتسجيلها ومراجعتها عند نهاية الفترة.',
'La régulation des comptes des charges et produits':'مراجعة المصاريف والإيرادات التي تخص الفترة وتصحيح الحسابات قبل إعداد القوائم.',
'Cas de synthèse':'ربط عدة محاور محاسبية في تمرين شامل من قراءة المعطيات إلى القيود والنتيجة.',
'L’analyse de bilan':'قراءة الميزانية وتحليل الأصول والخصوم والسيولة والتوازن المالي.',
'L’analyse de l’exploitation':'تحليل نشاط المؤسسة والإيرادات والمصاريف والنتائج ومؤشرات الأداء.',
'Candide — Voltaire (الرواية كاملة)':'قراءة الرواية كاملة وفهم تسلسل الأحداث والشخصيات والأفكار الساخرة والرسائل التي يناقشها فولتير.',
'Production écrite — التعبير الكتابي':'تنظيم المقدمة والعرض والخاتمة واستعمال الروابط والأمثلة ومراجعة اللغة قبل تسليم الموضوع.',
'Notion de stratégie':'فهم معنى الاستراتيجية وأهداف المؤسسة ومهمتها ومجال نشاطها.',
'Planification stratégique':'التعرف على التشخيص الاستراتيجي والخطة الاستراتيجية والخطط العملية والميزانيات.',
'Options stratégiques':'مقارنة التخصص والتنويع والتكامل والاستعانة بمصادر خارجية والتوسع الدولي.',
'Croissance':'دراسة النمو الداخلي والخارجي وأسبابه ومزاياه وحدوده.',
'Concentration':'تمييز التركيز الأفقي والعمودي والتكتلي وأهداف كل نوع.',
'Le marché':'فهم العرض والطلب والسعر وأنواع الأسواق والعوامل التي تؤثر فيها.',
'La monnaie':'التعرف على وظائف النقود وأشكالها ودورها في المبادلات والاقتصاد.',
'Les agrégats':'فهم المؤشرات والمجاميع الاقتصادية وكيف تُستخدم لوصف النشاط الاقتصادي.',
'Les échanges internationaux':'دراسة أسباب التجارة الدولية والصادرات والواردات والميزان التجاري.',
'La croissance et le développement':'التمييز بين النمو الاقتصادي والتنمية ومؤشراتهما والعوامل المؤثرة فيهما.',
'Les suites':'فهم المتتاليات العددية وطرق تعريفها وحساب حدودها ودراسة اتجاه تغيرها.',
'Les fonctions':'دراسة مجال التعريف والنهايات والتغيرات والتمثيل البياني حسب الدرس.',
'Les probabilités':'فهم التجارب العشوائية والأحداث وحساب الاحتمالات.',
'La statistique':'تنظيم البيانات وحساب التكرارات والمتوسط والوسيط ومقاييس التشتت.'
};
function read(){try{return JSON.parse(localStorage.getItem(STORE)||'{}')}catch(e){return {}}}
let progress=read();
function save(){localStorage.setItem(STORE,JSON.stringify(progress))}
function completed(key){return Array.isArray(progress[key])?progress[key]:[]}
function allTopics(){return subjects.reduce((n,s)=>n+s.topics.length,0)+excelLessons.length}
function totalDone(){return subjects.reduce((n,s)=>n+completed(s.key).length,0)+completed('excel').length}
function install(){
 const home=$('dashboardCurriculum')||$('home');if(!home||$('curriculumHub'))return;
 const hub=document.createElement('section');hub.id='curriculumHub';
 hub.innerHTML='<div class="ch-head"><div><div class="ch-kicker">SHOSHO ACADEMY · YOUR WORLD · YOUR FUTURE</div><h2>مساحتك للتعلم والتطور ✨</h2><p>كل موادك ومهاراتك في مكان واحد. اختاري المادة وكملي من آخر درس وصلتي له.</p></div><button class="ch-guide-open" type="button" data-guide>دليل الاستخدام ؟</button></div><div class="ch-overview"><div><strong id="ch-done">0</strong><span>محاور مكتملة</span></div><div><strong id="ch-total">0</strong><span>إجمالي المحاور</span></div><div class="ch-overview-progress"><div class="ch-progress"><i id="ch-progress-fill"></i></div><span id="ch-progress-label">0% من رحلتك</span></div></div><label class="ch-search-label">ابحثي عن مادة أو درس<input id="ch-search" type="search" placeholder="مثال: amortissement أو الاحتمالات" autocomplete="off"></label><div class="ch-grid" id="ch-subject-grid"></div><div class="ch-hint">💡 تقدري ترجعي لأي مادة بأي وقت، وإنجازاتك محفوظة على هذا الجهاز.</div>';
 const view=document.createElement('section');view.id='curriculumView';view.hidden=true;
 home.insertBefore(hub,home.children[1]||null);home.parentNode.insertBefore(view,home.nextSibling);
 if(!$('ch-global-help')){const helpButton=document.createElement('button');helpButton.id='ch-global-help';helpButton.type='button';helpButton.textContent='؟';helpButton.setAttribute('aria-label','دليل استخدام SHOSHO ACADEMY');helpButton.onclick=showGuide;document.body.appendChild(helpButton)}
 if(!view.dataset.actionsBound){view.addEventListener('click',lessonAction);view.dataset.actionsBound='yes'}
 renderHub();
 hub.addEventListener('click',e=>{const b=e.target.closest('[data-subject]');if(b)open(b.dataset.subject);if(e.target.closest('[data-guide]'))showGuide()});
 $('ch-search').addEventListener('input',renderHub);
}
function renderHub(){
 const grid=$('ch-subject-grid');if(!grid)return;
 const q=($('ch-search')?.value||'').trim().toLocaleLowerCase();
 const cards=subjects.map(s=>({...s,done:completed(s.key).length,total:s.topics.length})).concat([{key:'excel',icon:'📊',name:'EXCEL ACADEMY',ar:'تعلمي Excel بالتطبيق العملي',done:completed('excel').length,total:excelLessons.length}]);
 const filtered=cards.filter(s=>(s.name+' '+s.ar+' '+(s.topics||excelLessons.map(x=>x[0])).join(' ')).toLocaleLowerCase().includes(q));
 grid.innerHTML=filtered.length?filtered.map(s=>'<button class="ch-card" data-subject="'+s.key+'"><span class="ch-card-top"><span class="ch-icon">'+s.icon+'</span><span class="ch-card-count">'+s.done+'/'+s.total+'</span></span><b>'+esc(s.name)+'</b><small>'+esc(s.ar)+'</small><span class="ch-card-progress"><i style="width:'+(s.total?Math.round(s.done/s.total*100):0)+'%"></i></span></button>').join(''):'<div class="ch-empty">ما لقينا نتيجة مطابقة. جربي كلمة ثانية.</div>';
 const done=totalDone(),total=allTopics();$('ch-done').textContent=done;$('ch-total').textContent=total;$('ch-progress-fill').style.width=Math.round(done/total*100)+'%';$('ch-progress-label').textContent=Math.round(done/total*100)+'% من رحلتك';
}
function shell(title,sub,body){return '<button class="ch-back" data-ch-back>← رجوع للمواد</button><div class="ch-kicker" style="margin-top:18px">SHOSHO ACADEMY</div><h2 class="ch-page-title">'+title+'</h2><p class="ch-muted">'+sub+'</p>'+body}
function open(key){
 const view=$('curriculumView'),hub=$('curriculumHub');if(!view||!hub)return;
 if(key==='excel'){view.innerHTML=shell('EXCEL ACADEMY','تعلمي Excel من الصفر حتى تنجزي جداولك بثقة',excelMarkup());}
 else {const s=subjects.find(x=>x.key===key);if(!s)return;const done=completed(key);view.innerHTML=shell(s.icon+' '+esc(s.name),esc(s.ar)+(s.note?' · '+esc(s.note):''),'<div class="ch-subject-summary"><b>'+done.length+' من '+s.topics.length+' محاور مكتملة</b><span>اختاري المحور لعرض هدفه ثم علّميه كمكتمل بعد دراسته</span></div><div class="ch-lesson-list">'+s.topics.map((t,i)=>(key==='organization'&&i===0?'<div class="ch-part-heading">Partie 1 · La stratégie</div>':key==='organization'&&i===5?'<div class="ch-part-heading">Partie 2 · GRH · Gestion des ressources humaines</div>':'')+lessonCard(key,t,i,done.includes(i))).join('')+'</div>')}
 hub.hidden=true;view.hidden=false;view.scrollIntoView({behavior:'smooth',block:'start'});
 view.querySelector('[data-ch-back]').onclick=()=>{view.hidden=true;hub.hidden=false;renderHub();hub.scrollIntoView({behavior:'smooth',block:'start'})};
 if(key==='excel')bindExcel();
}
function lessonCard(key,title,i,isDone){
 const desc=help[title]||'هذا المحور جزء من المنهج. ابدئي بمراجعة تعريفاته الأساسية ثم الأمثلة التي أعطاها الأستاذ، وبعدها حلي تمرينًا بنفسك.';
 const detail=lessonDetails[title];
 const extra=detail?'<div class="ch-study-block"><b>الشرح المختصر</b><p>'+esc(detail[0])+'</p><b>مصطلحات مهمة</b><p>'+esc(detail[1])+'</p><b>مثال تطبيقي</b><p>'+esc(detail[2])+'</p></div>':'';
 const novel=title.startsWith('Candide')?'<details class="ch-novel"><summary>شرح فصول الرواية الثلاثين · افتحي كل فصل</summary>'+candideChapters.map((chapter,n)=>'<article><b>Chapitre '+(n+1)+'</b><p>'+esc(chapter)+'</p></article>').join('')+'</details>':'';
 return '<article class="ch-lesson"><div class="ch-lesson-row"><span class="ch-number">'+String(i+1).padStart(2,'0')+'</span><div class="ch-lesson-main"><h3>'+esc(title)+'</h3><span class="ch-muted">'+(isDone?'مكتمل ✓':'ضمن خطة الدراسة')+'</span></div><button class="ch-expand" data-expand="'+i+'" aria-expanded="false">فتح الدرس</button></div><div class="ch-lesson-detail" id="ch-detail-'+i+'" hidden><p>'+esc(desc)+'</p>'+extra+novel+'<p class="ch-muted">طريقة المراجعة: اقرئي الشرح بالفرنسية والعربية، اكتبي الفكرة بكلماتك، ثم طبقيها على مثال من الدرس.</p><button class="ch-complete '+(isDone?'is-done':'')+'" data-complete="'+i+'" data-key="'+key+'">'+(isDone?'إلغاء علامة الإنجاز':'أنهيت دراسة هذا المحور ✓')+'</button></div></article>';
}
function lessonAction(e){
 const expand=e.target.closest('[data-expand]');if(expand){const d=$('ch-detail-'+expand.dataset.expand),openNow=d.hidden;d.hidden=!openNow;expand.textContent=openNow?'إخفاء الهدف':'عرض الهدف';expand.setAttribute('aria-expanded',String(openNow));}
 const done=e.target.closest('[data-complete]');if(done){const key=done.dataset.key,i=Number(done.dataset.complete),arr=completed(key);progress[key]=arr.includes(i)?arr.filter(x=>x!==i):arr.concat(i);save();if(!arr.includes(i)){window.ShoshoSuite?.recordStudy?.('إكمال درس: '+(subjects.find(s=>s.key===key)?.name||key),10);window.ShoshoNotify?.send('study_activity',{xp:10})}open(key);renderHub();}
}
function excelMarkup(){
 return '<div class="ch-subject-summary"><b>مسار من 8 دروس</b><span>علّمي الدرس بعد إتقانه. التقدم محفوظ على هذا الجهاز.</span></div><div class="ch-lesson-list">'+excelLessons.map((x,i)=>'<article class="ch-lesson ch-excel-lesson"><label><input type="checkbox" data-xl-done="'+i+'"><span><b>'+(i+1)+'. '+esc(x[0])+'</b><small>'+esc(x[1])+'</small></span></label></article>').join('')+'</div><div class="ch-lesson"><h3>مختبر Excel · جدول المصاريف</h3><p class="ch-muted">عدلي الأرقام في العمود B ثم جربي كتابة دالة Excel. مثال: =SUM(B2:B5)</p><div style="overflow:auto"><table class="ch-sheet"><thead><tr><th>Cell</th><th>A · المصروف</th><th>B · المبلغ (DH)</th></tr></thead><tbody>'+[['Bureau','1200'],['Transport','350'],['Internet','250'],['Fournitures','180']].map((r,i)=>'<tr><td>'+(i+2)+'</td><td>'+r[0]+'</td><td><input type="number" data-xl-value="'+i+'" value="'+r[1]+'"></td></tr>').join('')+'</tbody></table></div><label class="ch-field">اكتبي المعادلة <input id="xl-formula" value="=SUM(B2:B5)" autocomplete="off" autocapitalize="off"></label><div class="ch-actions"><button class="ch-btn" id="xl-run">احسبي المعادلة</button><button class="ch-btn alt" id="xl-reset">إعادة المثال</button></div><div id="xl-result" class="ch-result" aria-live="polite">النتيجة ستظهر هنا</div></div><div class="ch-hint">الدوال المدعومة حاليًا: SUM وAVERAGE وMIN وMAX وCOUNT. هذا مختبر تدريبي مبسط وليس نسخة كاملة من Excel.</div>';
}
function bindExcel(){
 let done=completed('excel');document.querySelectorAll('[data-xl-done]').forEach(c=>{c.checked=done.includes(Number(c.dataset.xlDone));c.onchange=()=>{const i=Number(c.dataset.xlDone),a=completed('excel');progress.excel=c.checked?(a.includes(i)?a:a.concat(i)):a.filter(x=>x!==i);save();renderHub()}});
 const vals=()=>Array.from(document.querySelectorAll('[data-xl-value]')).map(x=>Number(x.value||0));
 $('xl-run').onclick=()=>{const formula=$('xl-formula').value.trim().toUpperCase().replace(/\s/g,'');const m=formula.match(/^=(SUM|AVERAGE|MIN|MAX|COUNT)\(B(\d+):B(\d+)\)$/);if(!m){$('xl-result').textContent='صيغة غير مدعومة. جربي مثل =SUM(B2:B5) أو =AVERAGE(B2:B5)';return}const numbers=vals(),start=Number(m[2])-2,end=Number(m[3])-2;if(start<0||end>=numbers.length||end<start){$('xl-result').textContent='نطاق الخلايا غير صحيح في هذا الجدول';return}const a=numbers.slice(start,end+1);let result=0;switch(m[1]){case'SUM':result=a.reduce((x,y)=>x+y,0);break;case'AVERAGE':result=a.reduce((x,y)=>x+y,0)/a.length;break;case'MIN':result=Math.min(...a);break;case'MAX':result=Math.max(...a);break;case'COUNT':result=a.length;break}$('xl-result').textContent='نتيجة '+m[1]+' = '+result.toLocaleString('fr-FR',{maximumFractionDigits:2})+(m[1]==='COUNT'?' خلية':' DH')};
 $('xl-reset').onclick=()=>{[1200,350,250,180].forEach((v,i)=>document.querySelector('[data-xl-value="'+i+'"]').value=v);$('xl-formula').value='=SUM(B2:B5)';$('xl-result').textContent='تمت إعادة المثال'};
}
const guideSteps=[
['أهلًا شوشو 💜','هذا دليلك السريع للتعرف على SHOSHO ACADEMY. كل شيء مرتب حتى تدرسي بدون ما تتوهي.'],
['اختاري المادة','من الصفحة الرئيسية اختاري المادة التي تريدين مراجعتها، مثل المحاسبة أو الفرنسية أو الرياضيات.'],
['افتحي المحور','داخل المادة ستجدين المحاور مرتبة. اضغطي «عرض الهدف» لتعرفي ما الذي تركزين عليه أثناء الدراسة.'],
['تابعي تقدمك','بعد ما تخلصي محورًا، اضغطي «علّمت هذا المحور كمكتمل». الموقع يحسب تقدمك ويحفظه على هذا الجهاز.'],
['تعلمي Excel','قسم EXCEL ACADEMY فيه دروس تدريجية ومختبر بسيط لتجربة بعض المعادلات بنفسك.'],
['ارجعي للدليل وقت ما تحتاجي','زر «دليل الاستخدام ؟» يفتح هذا الشرح مرة ثانية. بالتوفيق يا شوشو!']
];
let guideIndex=0;
function showGuide(){
 if($('ch-guide-modal'))$('ch-guide-modal').remove();
 guideIndex=0;const modal=document.createElement('div');modal.id='ch-guide-modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','دليل استخدام الموقع');
 modal.innerHTML='<div class="ch-guide-card"><div class="ch-guide-top"><span>SHOSHO GUIDE</span><button type="button" data-guide-close aria-label="إغلاق">✕</button></div><div class="ch-guide-mark">✦</div><div class="ch-guide-step" id="ch-guide-step"></div><div class="ch-guide-text" id="ch-guide-text"></div><div class="ch-guide-dots" id="ch-guide-dots"></div><details class="ch-guide-extra"><summary>أسئلة سريعة وقاموس المصطلحات</summary><input id="ch-guide-search" type="search" placeholder="ابحثي عن سؤال أو مصطلح..."/><div id="ch-guide-results"></div></details><div class="ch-guide-actions"><button type="button" class="ch-guide-next" id="ch-guide-next">التالي ←</button><button type="button" class="ch-guide-skip" data-guide-close>إغلاق الدليل</button></div></div>';
 document.body.appendChild(modal);const paint=()=>{$('ch-guide-step').textContent=guideSteps[guideIndex][0];$('ch-guide-text').textContent=guideSteps[guideIndex][1];$('ch-guide-dots').innerHTML=guideSteps.map((_,i)=>'<i class="'+(i===guideIndex?'active':'')+'"></i>').join('');$('ch-guide-next').textContent=guideIndex===guideSteps.length-1?'فهمت! ✓':'التالي ←'};
 paint();const faq=[['كيف أبدأ الدراسة؟','اختاري المادة من البطاقات ثم افتحي المحور الذي تريدين دراسته.'],['كيف أحفظ تقدمي؟','اضغطي زر أنهيت دراسة هذا المحور. يتم حفظ التقدم على هذا الجهاز.'],['هل يمكنني فتح الدليل مرة أخرى؟','نعم، اضغطي زر علامة الاستفهام الثابت أسفل الشاشة.'],['أين أجد ملفاتي؟','افتحي قسم مكتبتي الرقمية وأضيفي ملفات PDF أو الملخصات.'],['كيف أستخدم حموودي؟','اختاري المادة وطريقة الشرح ثم اكتبي سؤالك. يتطلب تفعيل الخدمة مفتاحًا آمنًا في إعدادات الاستضافة.'],['هل يتزامن التقدم بين الأجهزة؟','حاليًا يُحفظ محليًا على الجهاز والمتصفح نفسه، ولا يوجد مزامنة سحابية بعد.'],['Stock','مخزون'],['Amortissement','الإهتلاك'],['Provision','مؤونة'],['Chiffre d’affaires','رقم المعاملات'],['Croissance','النمو'],['Stratégie','استراتيجية'],['Recruitment','التوظيف'],['Training / Formation','التكوين'],['Revenue','الإيرادات']];const drawFaq=()=>{const q=($('ch-guide-search').value||'').toLowerCase();$('ch-guide-results').innerHTML=faq.filter(x=>(x[0]+' '+x[1]).toLowerCase().includes(q)).map(x=>'<div class="ch-guide-result"><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div>').join('')||'<p class="ch-muted">ما لقينا نتيجة مطابقة</p>'};$('ch-guide-search').addEventListener('input',drawFaq);drawFaq();modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('[data-guide-close]')){localStorage.setItem(GUIDE,'yes');modal.remove()}});$('ch-guide-next').onclick=()=>{if(guideIndex<guideSteps.length-1){guideIndex++;paint()}else{localStorage.setItem(GUIDE,'yes');modal.remove()}};
}
document.addEventListener('DOMContentLoaded',()=>{install();if(!localStorage.getItem(GUIDE))setTimeout(()=>{if($('curriculumHub'))showGuide()},700)});
if(document.readyState!=='loading')install();
window.ShoshoCurriculum={open,subjects,excelLessons,showGuide,version:'0.2.0'};
})();