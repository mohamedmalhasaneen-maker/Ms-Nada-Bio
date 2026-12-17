import fs from 'fs';
import { SYSTEMS_EN_META, EXTRA_GLOBAL_DATA, ORGAN_ENRICHMENTS } from './enrich_part1.mjs';
import { ORGAN_ENRICHMENTS_PART2 } from './enrich_part2.mjs';

const basePath = '/app/applet/public/assets/aistudio/human_anatomy_database_ar_en_01de829f.json';
const outPath = '/app/applet/public/data/human-anatomy-db.json';

const rawDb = JSON.parse(fs.readFileSync(basePath, 'utf8'));
const ALL_ENRICHMENTS = { ...ORGAN_ENRICHMENTS, ...ORGAN_ENRICHMENTS_PART2 };

const LAYER_MODEL_URLS = {
  skeletal: { url: '/models/skeleton.glb', source: 'Z-Anatomy / BodyParts3D (DBCLS)', license: 'CC-BY-SA 4.0' },
  muscular: { url: '/models/muscles.glb', source: 'Z-Anatomy / BodyParts3D (DBCLS)', license: 'CC-BY-SA 4.0' },
  ligaments: { url: '/models/muscles.glb', source: 'Z-Anatomy / BodyParts3D (DBCLS)', license: 'CC-BY-SA 4.0' },
  nervous: { url: '/models/nerves.glb', source: 'Z-Anatomy / BodyParts3D (DBCLS)', license: 'CC-BY-SA 4.0' },
  organs: { url: '/models/organs.glb', source: 'Z-Anatomy / BodyParts3D (DBCLS)', license: 'CC-BY-SA 4.0' },
  cardiovascular: { url: '/models/nervous_system.glb', source: 'Z-Anatomy / BodyParts3D (DBCLS)', license: 'CC-BY-SA 4.0' },
  vessels: { url: '/models/nervous_system.glb', source: 'Z-Anatomy / BodyParts3D (DBCLS)', license: 'CC-BY-SA 4.0' },
  skin: { url: null, source: null, license: null }
};

// Override model_url for specific organs located in nervous_system.glb
const OVERRIDE_MODEL_URL = {
  lymphatic_immune_002: '/models/nervous_system.glb',
  lymphatic_immune_004: '/models/nervous_system.glb',
  endocrine_001: '/models/nervous_system.glb',
  cardiovascular_015: '/models/nervous_system.glb',
  skeletal_025: '/models/muscles.glb'
};

// Additional expanded verified anatomical structures (preserving 100% of original IDs and extending coverage)
const EXPANDED_ORGANS_BY_SYSTEM = {
  skeletal: [
    {
      id: 'skeletal_026',
      name_ar: 'العظم الوتدي والغربالي',
      name_en: 'Sphenoid and Ethmoid bones',
      location_ar: 'قاعدة القحف الوسطى والأمامية بين تجاويف الدماغ والعينين والأنف.',
      location_en: 'Central and anterior cranial base forming the sella turcica, orbital walls, and superior nasal roof.',
      function_ar: 'الوتدي يُعد حجر الزاوية في قاعدة الجمجمة ويحوي السرج التركي للغدة النخامية؛ والغربالي يشكل الصفيحة المصفوية لمرور العصب الشمي.',
      function_en: 'Sphenoid acts as the cranial keystone housing the pituitary in the sella turcica; ethmoid forms the cribriform plate transmitting olfactory fibers.',
      structure_ar: 'عظمان مفردان معقدان يحتويان الجيوب الوتدية والخلايا الغربالية الهوائية.',
      structure_en: 'Unpaired complex pneumatic cranial bones housing the sphenoidal sinuses and ethmoidal air cells.',
      substructures: [
        { ar: 'السرج التركي (Sella turcica)', en: 'Sella turcica' },
        { ar: 'الصفيحة المصفوية والعمودية', en: 'Cribriform & perpendicular plates' }
      ],
      related_system_ids: ['skeletal', 'nervous', 'endocrine'],
      mesh_names: ['Sphenoid bone', 'Sinus of sphenoid bone', 'Ethmoid bone', 'Anterior cells of ethmoid bone', 'Middle cells of ethmoid bone', 'Posterior cells of ethmoid bone'],
      layer_id: 'skeletal',
      ref: 'OpenStax A&P 2e, Ch. 7.2'
    },
    {
      id: 'skeletal_027',
      name_ar: 'العظم اللامي',
      name_en: 'Hyoid bone',
      location_ar: 'في مقدمة العنق أسفل الفك السفلي وأعلى الغضروف الدرقي، دون تمفصل مباشر مع أي عظم آخر.',
      location_en: 'Suspended in the anterior neck below the mandible and above the larynx; articulates with no other bone.',
      function_ar: 'يرتكز عليه اللسان وعضلات أرضية الفم والحنجرة للبلع والنطق.',
      function_en: 'Provides a mobile anchor for the tongue and suprahyoid/infrahyoid muscles during swallowing and speech.',
      structure_ar: 'عظم مفرد على شكل حدوة حصان يتكون من جسم وقرنين كبيرين وقرنين صغيرين.',
      structure_en: 'U-shaped unpaired bone consisting of a central body and paired greater and lesser horns (cornua).',
      substructures: [
        { ar: 'جسم العظم اللامي', en: 'Body of hyoid' },
        { ar: 'القرنان الكبيران والصغيران', en: 'Greater & lesser horns' }
      ],
      related_system_ids: ['skeletal', 'muscular', 'digestive'],
      mesh_names: ['Hyoid bone'],
      layer_id: 'skeletal',
      ref: 'OpenStax A&P 2e, Ch. 7.2'
    },
    {
      id: 'skeletal_028',
      name_ar: 'الفك العلوي والعظمان الوجنيان',
      name_en: 'Maxillae and Zygomatic bones',
      location_ar: 'مقدمة الوجه لتشكيل الفك العلوي وقاع الحجاج وعظمتي الخد.',
      location_en: 'Anterior midface forming the upper jaw, hard palate anterior part, orbital floors, and cheekbones.',
      function_ar: 'حمل الأسنان العلوية، وتشكيل تجويف الحجاج والأنف، وتوفير مرتكز لعضلات المضغ وتعبير الوجه.',
      function_en: 'Support upper teeth, frame the orbits and nasal aperture, and anchor facial expression and masseter muscles.',
      structure_ar: 'عظما الفك العلوي المزدوجان (يحويان الجيب الفكي) وعظما الوجنة (الخد) المتصلان بالقوس الوجنية.',
      structure_en: 'Paired maxillae (enclosing maxillary sinuses and palatine processes) and paired zygomatic bones forming the zygomatic arches.',
      substructures: [
        { ar: 'الفك العلوي والأسناخ السنية', en: 'Maxilla & alveolar process' },
        { ar: 'القوس الوجنية', en: 'Zygomatic arch' }
      ],
      related_system_ids: ['skeletal', 'respiratory', 'digestive'],
      mesh_names: ['Maxilla', 'Zygomatic bone', 'Nasal bone', 'Palatine bone', 'Lacrimal bone', 'Vomer', 'Inferior nasal concha bone'],
      layer_id: 'skeletal',
      ref: 'OpenStax A&P 2e, Ch. 7.2'
    }
  ],
  muscular: [
    {
      id: 'muscular_016',
      name_ar: 'العضلة القصية الترقوية الحلمية',
      name_en: 'Sternocleidomastoid muscle',
      location_ar: 'على جانبي العنق مائلة من القص والترقوة إلى النتوء الحلمي خلف الأذن.',
      location_en: 'Paired superficial strap muscle running obliquely across the anterolateral neck.',
      function_ar: "انقباضها من جانب واحد يميل الرأس ويدير الذقن للجهة المقابلة؛ وانقباضها الثنائي يثني الرقبة للأمام.",
      function_en: "Unilaterally laterally flexes and rotates head to opposite side; bilaterally flexes the neck.",
      structure_ar: "عضلة طويلة ذات رأسين سفليين (قصي وترقوي) تلتقيان في بطن عضلي قوي.",
      structure_en: "Two-headed neck muscle with a rounded sternal head and flat clavicular head inserting onto the mastoid process.",
      origin_ar: "قبضة القص والثلث الإنسي للترقوة.",
      origin_en: "Manubrium of sternum and medial third of clavicle.",
      insertion_ar: "النتوء الحلمي للعظم الصدغي.",
      insertion_en: "Mastoid process of the temporal bone.",
      substructures: [
        { ar: "الرأس القصي والترقوي", en: "Sternal & clavicular heads" }
      ],
      related_system_ids: ['muscular', 'skeletal'],
      mesh_names: ['Sternocleidomastoid muscle'],
      layer_id: 'muscular',
      ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 11.4"
    },
    {
      id: 'muscular_017',
      name_ar: 'العضلة الماضغة',
      name_en: 'Masseter muscle',
      location_ar: 'على جانب الفك السفلي من القوس الوجنية إلى زاوية الفك.',
      location_en: 'Thick quadrilateral muscle over the lateral mandibular ramus.',
      function_ar: 'أقوى عضلة في رفع الفك السفلي وإغلاق الفم أثناء المضغ.',
      function_en: 'Primary elevator of the mandible generating high bite force during mastication.',
      structure_ar: 'تتألف من جزء سطحي أكبر وجزء عميق متداخلين لتعزيز القوة الإطباقية.',
      structure_en: 'Composed of thick superficial and deep muscular layers spanning the zygomatic arch and mandible.',
      origin_ar: 'الحافة السفلية والسطح الإنسي للقوس الوجنية.',
      origin_en: 'Zygomatic arch and maxillary process of zygomatic bone.',
      insertion_ar: 'السطح الوحشي لزاوية وفرع الفك السفلي.',
      insertion_en: 'Lateral surface of mandibular ramus and angle.',
      substructures: [
        { ar: "الجزء السطحي", en: "Superficial part" },
        { ar: "الجزء العميق", en: "Deep part" }
      ],
      related_system_ids: ['muscular', 'skeletal', 'digestive'],
      mesh_names: ['Superficial part of masseter', 'Deep part of masseter'],
      layer_id: 'muscular',
      ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 11.3"
    },
    {
      id: 'muscular_018',
      name_ar: 'العضلة الخياطية (السارتوريوس)',
      name_en: 'Sartorius muscle',
      location_ar: 'تعبر الفخذ بشكل مائل من أعلى الوحشي إلى أسفل الإنسي؛ أطول عضلة في جسم الإنسان.',
      location_en: 'Longest muscle in the human body, running obliquely across the anterior thigh.',
      function_ar: 'ثني وتبعيد وتدوير الورك للخارج، والمساعدة في ثني الركبة (وضعية التربع).',
      function_en: 'Flexes, abducts, and laterally rotates the thigh at the hip and flexes the leg at the knee.',
      structure_ar: 'عضلة شريطية طويلة تساهم في تشكيل وتر رجل الإوزة (Pes anserinus) عند الركبة.',
      structure_en: 'Long ribbon-like parallel-fibered muscle inserting into the proximal medial tibia (pes anserinus).',
      origin_ar: 'الشوكة الحرقفية الأمامية العلوية (ASIS).',
      origin_en: 'Anterior superior iliac spine (ASIS).',
      insertion_ar: 'الجزء العلوي الإنسي للظنبوب.',
      insertion_en: 'Superior medial surface of the tibia (pes anserinus).',
      substructures: [{ ar: "مرتكز رجل الإوزة", en: "Pes anserinus insertion" }],
      related_system_ids: ['muscular', 'skeletal'],
      mesh_names: ['Sartorius muscle'],
      layer_id: 'muscular',
      ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 11.6"
    },
    {
      id: 'muscular_019',
      name_ar: 'الظنبوبية الأمامية',
      name_en: 'Tibialis anterior muscle',
      location_ar: 'المقصورة الأمامية للساق وحشياً لعرف الظنبوب.',
      location_en: 'Superficial muscle of the anterior leg compartment lateral to the tibial crest.',
      function_ar: 'ثني القدم للأعلى (Dorsiflexion) وعكسها للداخل (Inversion) ودعم قوس القدم أثناء المشي.',
      function_en: 'Primary dorsiflexor and invertor of the foot; prevents foot-slap during walking.',
      structure_ar: 'بطن عضلي مغزلي ينتهي بوتر طويل يعبر أمام الكاحل تحت القيد الباسط.',
      structure_en: 'Thick anterior muscle tapering into a long tendon passing beneath the extensor retinacula to the medial midfoot.',
      origin_ar: 'اللقمة الوحشية والنصف العلوي للظنبوب والغشاء بين العظمي.',
      origin_en: 'Lateral condyle and proximal lateral tibia plus interosseous membrane.',
      insertion_ar: 'العظم الإسفيني الإنسي وقاعدة المشط الأول للقدم.',
      insertion_en: 'Medial cuneiform and base of first metatarsal.',
      substructures: [{ ar: "غمد وتر الظنبوبية الأمامية", en: "Tendon sheath of tibialis anterior" }],
      related_system_ids: ['muscular', 'skeletal'],
      mesh_names: ['Tibialis anterior muscle', 'Tendon sheath of tibialis anterior'],
      layer_id: 'muscular',
      ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 11.6"
    },
    {
      id: 'muscular_020',
      name_ar: 'وتر العرقوب (وتر أخيل) والأوتار والرباط الإربي',
      name_en: 'Calcaneal (Achilles) tendon & Major Ligaments',
      location_ar: 'وتر العرقوب خلف الساق والكاحل؛ والرباط الإربي وأقبية الرضفة في الحوض والركبة.',
      location_en: 'Posterior distal leg/ankle (calcaneal tendon), groin (inguinal ligament), and knee retinacula.',
      function_ar: 'نقل قوة الانقباض العضلي عالية الشد إلى العظام وتثبيت المفاصل ومنع انحراف الأوتار.',
      function_en: 'Transmits high-tensile muscle forces to bone (calcaneal tendon) and stabilizes joint capsules and tendon paths.',
      structure_ar: 'نسيج ضام ليفي كثيف منتظم غني بألياف الكولاجين المتوازية من النوع I.',
      structure_en: 'Dense regular collagenous connective tissue arranged linearly along lines of mechanical tension.',
      substructures: [
        { ar: 'وتر العرقوب (Calcaneal tendon)', en: 'Calcaneal (Achilles) tendon' },
        { ar: 'الرباط الإربي (Inguinal ligament)', en: 'Inguinal ligament' },
        { ar: 'القيد الرضفي الإنسي والوحشي', en: 'Medial & lateral patellar retinacula' }
      ],
      related_system_ids: ['muscular', 'skeletal'],
      mesh_names: ['Calcaneal tendon', 'Inguinal ligament', 'Medial patellar retinaculum', 'Lateral patellar retinaculum', 'Epicranial aponeurosis'],
      layer_id: 'ligaments',
      ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 9 & 11"
    }
  ],
  nervous: [
    {
      id: 'nervous_016',
      name_ar: 'العصب المبهم / الحائر (القحفي العاشر X)',
      name_en: 'Vagus nerve (Cranial nerve X)',
      location_ar: 'ينشأ من النخاع المستطيل ويمر عبر العنق والصدر إلى البطن.',
      location_en: 'Emerges from medulla oblongata, descends through neck carotid sheath and thorax into abdomen.',
      function_ar: 'العصب الرئيسي للجهاز نظير الودي؛ يبطئ نبض القلب وينشط حركة وإفراز المعدة والأمعاء وينظم التنفس والبلع والكلام.',
      function_en: 'Major parasympathetic conduit slowing heart rate, stimulating GI motility/secretion, and supplying laryngeal/pharyngeal muscles.',
      pathway_ar: 'النخاع المستطيل ← الثقبة الوداجية ← الغمد السباتي ← الضفائر الرئوية والقلبية والمريئية ← البطن.',
      pathway_en: 'Medulla → Jugular foramen → Carotid sheath → Cardiac/Pulmonary/Esophageal plexuses → Abdominal viscera.',
      structure_ar: 'عصب قحفي مختلط (حسي وحركي ونظير ودي) يُعد أطول وأوسع الأعصاب القحفية انتشاراً.',
      structure_en: 'Mixed sensory, somatic motor, and preganglionic parasympathetic cranial nerve with widest visceral distribution.',
      substructures: [
        { ar: 'العصب الحنجري الراجع', en: 'Recurrent laryngeal nerve' },
        { ar: 'الضفيرتان القلبية والمعدية', en: 'Cardiac & gastric branches' }
      ],
      related_system_ids: ['nervous', 'cardiovascular', 'digestive', 'respiratory'],
      mesh_names: ['Vagus nerve (X)'],
      layer_id: 'nervous',
      ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 13.4"
    },
    {
      id: 'nervous_017',
      name_ar: 'العصب الوركي',
      name_en: 'Sciatic nerve',
      location_ar: 'ينشأ من الضفيرة العجزية (L4–S3) ويهبط خلف الفخذ حتى الحفرة المأبضية.',
      location_en: 'Arises from sacral plexus (L4–S3), exits pelvis beneath piriformis, and descends posterior thigh.',
      function_ar: 'أطول وأضخم عصب في الجسم؛ يغذي عضلات خلف الفخذ وكل عضلات الساق والقدم وحس الجلد.',
      function_en: 'Largest nerve in the body; innervates posterior thigh muscles and all muscles/skin of the leg and foot via tibial & common fibular divisions.',
      pathway_ar: 'L4–S3 ← الثقبة الوركية الكبرى ← خلف الفخذ ← ينقسم إلى الظنبوبي والشظوي الأصلي.',
      pathway_en: 'Sacral plexus (L4–S3) → Greater sciatic foramen → Posterior thigh → Tibial & common fibular nerves.',
      structure_ar: 'حزمتان عصبيتان مغلفتان معاً (العصب الظنبوبي والعصب الشظوي المشترك).',
      structure_en: 'Two distinct nerve trunks (tibial and common fibular) bound within a common epineurial sheath.',
      substructures: [
        { ar: 'العصب الظنبوبي', en: 'Tibial nerve division' },
        { ar: 'العصب الشظوي المشترك', en: 'Common fibular division' }
      ],
      related_system_ids: ['nervous', 'muscular', 'skeletal'],
      mesh_names: ['Sciatic nerve'],
      layer_id: 'nervous',
      ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 13.4"
    },
    {
      id: 'nervous_018',
      name_ar: 'الضفيرة العضدية وأعصاب الطرف العلوي (المتوسط، الزندي، الكعبري)',
      name_en: 'Brachial plexus & Upper limb nerves (Median, Ulnar, Radial)',
      location_ar: 'تمتد من الرقبة (C5–T1) عبر الإبط إلى كامل الذراع والساعد واليد.',
      location_en: 'Network from spinal roots C5–T1 passing through the axilla to supply the upper limb.',
      function_ar: 'تغذية جميع العضلات والإحساس الجلدي في الكتف والذراع والساعد واليد.',
      function_en: 'Provides complete motor and cutaneous sensory innervation of the shoulder, arm, forearm, and hand.',
      pathway_ar: 'الجذور C5–T1 ← الجذوع ← الأقسام ← الحبال ← الأعصاب الطرفية النهائية.',
      pathway_en: 'Roots (C5–T1) → Trunks → Divisions → Cords → Terminal nerves (Median, Ulnar, Radial, Musculocutaneous, Axillary).',
      structure_ar: 'شبكة متشابكة تنتهي بخمسة أعصاب رئيسية أبرزها المتوسط والزندي والكعبري.',
      structure_en: 'Anastomosing spinal nerve network dividing into major terminal branches including median, ulnar, and radial nerves.',
      substructures: [
        { ar: 'العصب الكعبري (Radial)', en: 'Radial nerve' },
        { ar: 'العصب المتوسط (Median)', en: 'Median nerve' },
        { ar: 'العصب الزندي (Ulnar)', en: 'Ulnar nerve' }
      ],
      related_system_ids: ['nervous', 'muscular'],
      mesh_names: ['Radial nerve', 'Ulnar nerve', 'Median nerve', 'Roots of brachial plexus', 'Superior trunk of brachial plexus', 'Middle trunk of brachial plexus', 'Inferior trunk of brachial plexus'],
      layer_id: 'nervous',
      ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 13.4"
    },
    {
      id: 'nervous_019',
      name_ar: 'العصب البصري (القحفي الثاني II) والعصب الشمي (I)',
      name_en: 'Optic nerve (II) and Olfactory nerve (I)',
      location_ar: 'من شبكية العين وسقف التجويف الأنفي إلى قاعدة الدماغ.',
      location_en: 'Anterior cranial base connecting the retina and olfactory mucosa to the brain.',
      function_ar: 'العصب البصري ينقل السيالات البصرية من الشبكية؛ والعصب الشمي ينقل حاسة الشم.',
      function_en: 'Optic nerve transmits visual signals to the thalamus/visual cortex; olfactory nerve transmits smell.',
      pathway_ar: 'الشبكية ← العصب البصري ← التصالب البصري ← السبيل البصري ← القشرة البصرية.',
      pathway_en: 'Retina → Optic nerve → Optic chiasm → Optic tract → LGN → Occipital cortex.',
      structure_ar: 'ألياف عصبية حسية متخصصة مغلفة بغمد السحايا في العصب البصري.',
      structure_en: 'Special sensory cranial pathways; the optic nerve is developmentally a CNS tract ensheathed in meninges.',
      substructures: [
        { ar: 'العصب البصري والتصالب البصري', en: 'Optic nerve & optic chiasm' },
        { ar: 'العصب الشمي', en: 'Olfactory nerve (I)' }
      ],
      related_system_ids: ['nervous'],
      mesh_names: ['Optic nerve (II)', 'Optic chiasm', 'Olfactory nerve (I)'],
      layer_id: 'nervous',
      ref: "OpenStax A&P 2e, Ch. 13.4"
    }
  ],
  cardiovascular: [
    {
      id: 'cardiovascular_015',
      name_ar: 'الجذع الشرياني الرئوي',
      name_en: 'Pulmonary trunk',
      location_ar: 'يخرج من البطين الأيمن أمام الأبهر الصاعد ويتفرع تحت قوس الأبهر إلى الشريانين الرئويين الأيمن والأيسر.',
      location_en: 'Emerges from the right ventricle in the middle mediastinum and bifurcates into right and left pulmonary arteries.',
      function_ar: 'يحمل الدم غير المؤكسج من البطين الأيمن إلى الرئتين لتبادل الغازات.',
      function_en: 'Carries deoxygenated blood from the right ventricle to the lungs for alveolar oxygenation.',
      pathway_ar: 'البطين الأيمن ← الصمام الرئوي ← الجذع الرئوي ← الشريان الرئوي الأيمن والأيسر ← الرئتان.',
      pathway_en: 'Right ventricle → Pulmonary valve → Pulmonary trunk → Right & left pulmonary arteries → Lungs.',
      structure_ar: 'شريان مرن قصير وعريض (~5 سم طولاً و3 سم قطراً) يتفرع عند مستوى زاوية القص.',
      structure_en: 'Short wide elastic artery (~5 cm long) bifurcating beneath the aortic arch at the level of T4–T5.',
      substructures: [
        { ar: 'الشريان الرئوي الأيمن والأيسر', en: 'Right & left pulmonary arteries' }
      ],
      related_system_ids: ['cardiovascular', 'respiratory'],
      mesh_names: ['Pulmonary trunk'],
      layer_id: "cardiovascular",
      ref: "OpenStax A&P 2e, Ch. 19.1 & 20.5"
    },
    {
      id: 'cardiovascular_016',
      name_ar: 'الوريدان الأجوفان العلوي والسفلي',
      name_en: 'Superior and Inferior Venae Cavae',
      location_ar: 'أكبر وريدين جهازيين يصبان مباشرة في الأذين الأيمن للقلب.',
      location_en: 'The two largest systemic veins emptying directly into the right atrium.',
      function_ar: 'إعادة الدم غير المؤكسج من الرأس والذراعين والصدر (الأجوف العلوي) ومن البطن والحوض والساقين (الأجوف السفلي).',
      function_en: 'Return venous blood from upper body above the diaphragm (SVC) and lower body below the diaphragm (IVC) to the heart.',
      pathway_ar: 'الأوردة العضدية الرأسية ← الأجوف العلوي ← الأذين الأيمن | الأوردة الحرقفية المشتركة ← الأجوف السفلي ← الأذين الأيمن.',
      pathway_en: 'Brachiocephalic veins → SVC → Right atrium | Common iliac veins → IVC → Right atrium.',
      structure_ar: 'أوعية وريدية كبيرة ذات جدار رقيق نسبياً وتجويف واسع منخفض المقاومة.',
      structure_en: 'Large-lumen thin-walled systemic venous trunks lacking muscular valves near their atrial entry.',
      substructures: [
        { ar: 'الوريد الأجوف العلوي (SVC)', en: 'Superior vena cava' },
        { ar: 'الوريد الأجوف السفلي (IVC)', en: 'Inferior vena cava' }
      ],
      related_system_ids: ['cardiovascular'],
      layer_id: "vessels",
      ref: "OpenStax A&P 2e, Ch. 20.5"
    }
  ]
};

// Build unified DB object
const enrichedSystems = rawDb.systems.map((sys) => {
  const sysMeta = SYSTEMS_EN_META[sys.id] || {};
  const baseOrgans = sys.organs.map((org) => {
    const enr = ALL_ENRICHMENTS[org.id] || {};
    const layerId = enr.layer_id || sysMeta.layer_id || 'organs';
    const layerInfo = LAYER_MODEL_URLS[layerId] || { url: null, source: null, license: null };
    const overrideUrl = OVERRIDE_MODEL_URL[org.id];
    const meshNames = enr.mesh_names || [];
    const hasMesh = meshNames.length > 0 && Boolean(overrideUrl || layerInfo.url);

    return {
      id: org.id,
      system_id: sys.id,
      layer_id: layerId,
      name_ar: org.name_ar,
      name_en: org.name_en,
      location_ar: org.location_ar,
      location_en: enr.location_en || org.location_ar,
      function_ar: org.function_ar,
      function_en: enr.function_en || org.function_ar,
      structure_ar: enr.structure_ar || org.structure_ar || `${org.name_ar}: تركيب تشريحي متخصص ضمن ${sys.name_ar}.`,
      structure_en: enr.structure_en || `${org.name_en}: specialized anatomical structure within the ${sys.name_en}.`,
      origin_ar: enr.origin_ar || null,
      origin_en: enr.origin_en || null,
      insertion_ar: enr.insertion_ar || null,
      insertion_en: enr.insertion_en || null,
      pathway_ar: enr.pathway_ar || null,
      pathway_en: enr.pathway_en || null,
      substructures: enr.substructures || [],
      related_system_ids: org.related_system_ids || [sys.id],
      education_level: org.education_level || 'ثانوي',
      education_level_en: 'High School & Baccalaureate',
      references: [enr.ref || 'OpenStax Anatomy and Physiology 2e'],
      model_3d: {
        available: hasMesh,
        model_url: hasMesh ? (overrideUrl || layerInfo.url) : null,
        mesh_names: meshNames,
        source_name: hasMesh ? layerInfo.source : null,
        license: hasMesh ? layerInfo.license : null,
        note_ar: hasMesh
          ? 'متاح للتحديد والتكبير والتدوير المباشر داخل مجسم 3D المعتمد.'
          : 'بيانات تشريحية موثقة بالكامل؛ لا يتوفر مجسم GLB مستقل لهذا الجزء في الحزمة المحلية الحالية.',
        note_en: hasMesh
          ? 'Available for direct 3D selection, inspection, and layer isolation.'
          : 'Verified anatomical data; a dedicated 3D GLB mesh for this structure is not present in the local model bundle.'
      }
    };
  });

  // Append expanded organs for this system (deduplicated by id)
  const existingIds = new Set(baseOrgans.map((o) => o.id));
  const extras = (EXPANDED_ORGANS_BY_SYSTEM[sys.id] || [])
    .filter((ex) => !existingIds.has(ex.id))
    .map((ex) => {
      const layerId = ex.layer_id || sysMeta.layer_id || 'organs';
      const layerInfo = LAYER_MODEL_URLS[layerId] || { url: null, source: null, license: null };
      const overrideUrl = OVERRIDE_MODEL_URL[ex.id];
      const meshNames = ex.mesh_names || [];
      const hasMesh = meshNames.length > 0 && Boolean(overrideUrl || layerInfo.url);
      return {
        id: ex.id,
        system_id: sys.id,
        layer_id: layerId,
        name_ar: ex.name_ar,
        name_en: ex.name_en,
        location_ar: ex.location_ar,
        location_en: ex.location_en,
        function_ar: ex.function_ar,
        function_en: ex.function_en,
        structure_ar: ex.structure_ar,
        structure_en: ex.structure_en,
        origin_ar: ex.origin_ar || null,
        origin_en: ex.origin_en || null,
        insertion_ar: ex.insertion_ar || null,
        insertion_en: ex.insertion_en || null,
        pathway_ar: ex.pathway_ar || null,
        pathway_en: ex.pathway_en || null,
        substructures: ex.substructures || [],
        related_system_ids: ex.related_system_ids || [sys.id],
        education_level: 'ثانوي',
        education_level_en: 'High School & Baccalaureate',
        references: [ex.ref || 'OpenStax Anatomy and Physiology 2e'],
        model_3d: {
          available: hasMesh,
          model_url: hasMesh ? (overrideUrl || layerInfo.url) : null,
          mesh_names: meshNames,
          source_name: hasMesh ? layerInfo.source : null,
          license: hasMesh ? layerInfo.license : null,
          note_ar: hasMesh
            ? 'متاح للتحديد والتكبير والتدوير المباشر داخل مجسم 3D المعتمد.'
            : 'بيانات تشريحية موثقة بالكامل؛ لا يتوفر مجسم GLB مستقل لهذا الجزء في الحزمة المحلية الحالية.',
          note_en: hasMesh
            ? 'Available for direct 3D selection, inspection, and layer isolation.'
            : 'Verified anatomical data; a dedicated 3D GLB mesh for this structure is not present in the local model bundle.'
        }
      };
    });

  return {
    id: sys.id,
    name_ar: sys.name_ar,
    name_en: sys.name_en,
    overview_ar: sys.overview_ar,
    overview_en: sysMeta.overview_en || sys.overview_ar,
    layer_id: sysMeta.layer_id || 'organs',
    organs: [...baseOrgans, ...extras]
  };
});

// Expand relationships accurately (fixing any original relation ID notes: note rel_003 originally referenced muscular_010 & respiratory_001 -> diaphragm is muscular_011 & lungs are respiratory_009/010, and rel_005 liver is digestive_015 & gallbladder is digestive_016!)
const relationships = [
  {
    id: 'rel_001',
    from: 'respiratory_008',
    to: 'cardiovascular_010',
    type: 'gas_exchange',
    description_ar: 'تبادل الغازات بين الحويصلات الهوائية والشعيرات الدموية الرئوية عبر الغشاء التنفسي.',
    description_en: 'Alveolar-capillary gas exchange of O2 and CO2 across the respiratory membrane.'
  },
  {
    id: 'rel_002',
    from: 'urinary_004',
    to: 'urinary_001',
    type: 'functional_unit',
    description_ar: 'النيفرون هو الوحدة الوظيفية المجهرية للكلية (~مليون نيفرون في كل كلية).',
    description_en: 'The nephron is the microscopic functional filtration unit of each kidney.'
  },
  {
    id: 'rel_003',
    from: 'muscular_011',
    to: 'respiratory_009',
    type: 'respiratory_mechanics',
    description_ar: 'انقباض الحجاب الحاجز يوسع التجويف الصدري رأسياً ويساعد الرئتين على الشهيق.',
    description_en: 'Contraction of the diaphragm increases thoracic volume to draw air into the lungs.'
  },
  {
    id: 'rel_004',
    from: 'skeletal_007',
    to: 'nervous_010',
    type: 'protection',
    description_ar: 'القناة الفقرية داخل العمود الفقري تحيط بالحبل الشوكي وتحميه من الصدمات.',
    description_en: 'The vertebral canal encloses and mechanically protects the spinal cord.'
  },
  {
    id: 'rel_005',
    from: 'digestive_015',
    to: 'digestive_016',
    type: 'bile_storage',
    description_ar: 'الكبد ينتج العصارة الصفراوية والمرارة تخزنها وتركزها وتضخها عبر القنوات الصفراوية.',
    description_en: 'The liver synthesizes bile while the gallbladder stores, concentrates, and releases it.'
  },
  {
    id: 'rel_006',
    from: 'endocrine_001',
    to: 'endocrine_002',
    type: 'neuroendocrine_axis',
    description_ar: 'تحت المهاد ينظم إفرازات الفص الأمامي للنخامية ويزود الفص الخلفي بهرموني ADH والأوكسيتوسين.',
    description_en: 'The hypothalamus controls anterior pituitary secretion and supplies ADH and oxytocin to the posterior pituitary.'
  },
  {
    id: 'rel_007',
    from: 'cardiovascular_003',
    to: 'cardiovascular_015',
    type: 'pulmonary_circulation',
    description_ar: 'البطين الأيمن يضخ الدم غير المؤكسج عبر الصمام الرئوي إلى الجذع الشرياني الرئوي.',
    description_en: 'The right ventricle ejects deoxygenated blood through the pulmonary valve into the pulmonary trunk.'
  },
  {
    id: 'rel_008',
    from: 'muscular_013',
    to: 'skeletal_022',
    type: 'biomechanical_leverage',
    description_ar: 'الرضفة تنغرز في وتر العضلة رباعية الرؤوس الفخذية فتزيد عزم الدوران لبسط مفصل الركبة.',
    description_en: 'The patella sits within the quadriceps tendon, increasing leverage for knee extension.'
  },
  {
    id: 'rel_009',
    from: 'digestive_017',
    to: 'endocrine_010',
    type: 'dual_gland',
    description_ar: 'البنكرياس غدة مشتركة تحوي عنيبات قنوية هاضمة وجزر لانجرهانز الصماء المفرزة للإنسولين والجلوكاجون.',
    description_en: 'The pancreas pairs exocrine digestive acini with endocrine islets secreting insulin and glucagon.'
  },
  {
    id: 'rel_010',
    from: 'nervous_001',
    to: 'skeletal_001',
    type: 'cranial_protection',
    description_ar: 'عظام القحف في الجمجمة تغلف الدماغ والسحايا وتوفر لهما الحماية الصلبة.',
    description_en: 'The cranial vault of the skull encloses and shields the brain and meninges.'
  }
];

const finalDb = {
  dataset_id: rawDb.dataset_id,
  title_ar: rawDb.title_ar,
  title_en: rawDb.title_en,
  language: ['ar', 'en'],
  target_level_ar: rawDb.target_level,
  target_level_en: 'High School & Baccalaureate',
  detail_level_ar: rawDb.detail_level,
  detail_level_en: 'Detailed Educational Reference',
  schema_version: '2.0.0',
  notes_ar: rawDb.notes,
  notes_en: [
    'Educational anatomy reference; not intended for clinical diagnosis or medical treatment.',
    'Counts and anatomical divisions reflect typical adult human anatomy; normal biological variations exist.',
    'Lymphatic and immune organs are presented as a dedicated study system for clarity.',
    'Only verified local 3D GLB models with documented provenance and license are linked; unavailable 3D meshes are reported transparently.'
  ],
  anatomical_position: {
    name_ar: rawDb.anatomical_position.name_ar,
    name_en: rawDb.anatomical_position.name_en,
    description_ar: rawDb.anatomical_position.description_ar,
    description_en: EXTRA_GLOBAL_DATA.anatomical_position_en,
    planes: rawDb.anatomical_position.planes.map((p) => ({
      ar: p.ar,
      en: p.en,
      meaning_ar: p.meaning,
      meaning_en: EXTRA_GLOBAL_DATA.planes_en[p.en] || p.meaning
    })),
    directional_terms: rawDb.anatomical_position.directional_terms.map(([ar, en, meaning_ar]) => ({
      ar,
      en,
      meaning_ar,
      meaning_en: EXTRA_GLOBAL_DATA.directional_terms_en[en] || meaning_ar
    }))
  },
  organization_levels: rawDb.organization_levels.map(([ar, en, meaning_ar]) => ({
    ar,
    en,
    meaning_ar,
    meaning_en: EXTRA_GLOBAL_DATA.organization_levels_en[en] || meaning_ar
  })),
  layers: [
    { id: 'skin', name_ar: 'الجلد (الجهاز اللحافي)', name_en: 'Skin (Integumentary)', color: '#fbbf24', model_url: null, coverage: 'data_only', note_ar: 'بيانات تشريحية كاملة؛ لا يتوفر ملف GLB للجلد في الحزمة المحلية.', note_en: 'Complete anatomical data; no local Skin GLB model is bundled.' },
    { id: 'muscular', name_ar: 'العضلات', name_en: 'Muscular System', color: '#f43f5e', model_url: '/models/muscles.glb', coverage: 'full', note_ar: 'مجسم GLB واقعي كامل للعضلات الهيكلية.', note_en: 'Full realistic skeletal muscle GLB model.' },
    { id: 'skeletal', name_ar: 'الهيكل العظمي', name_en: 'Skeletal System', color: '#f8fafc', model_url: '/models/skeleton.glb', coverage: 'full', note_ar: 'مجسم GLB واقعي كامل لـ 206 عظمة وغضاريف.', note_en: 'Full realistic human skeleton GLB model.' },
    { id: 'nervous', name_ar: 'الجهاز العصبي', name_en: 'Nervous System', color: '#eab308', model_url: '/models/nerves.glb', coverage: 'full', note_ar: 'مجسم GLB واقعي للدماغ والحبل الشوكي والأعصاب.', note_en: 'Full realistic CNS and peripheral nerves GLB model.' },
    { id: 'cardiovascular', name_ar: 'الجهاز الدوري', name_en: 'Circulatory System', color: '#ef4444', model_url: '/models/nervous_system.glb', coverage: 'partial', note_ar: 'يتوفر الجذع الشرياني الرئوي 3D؛ بقية حجرات القلب والأوعية الكبرى موثقة علمياً وبانتظار حزمة GLB وعائية.', note_en: 'Pulmonary trunk GLB mesh available; full heart chambers documented scientifically awaiting licensed vascular GLB.' },
    { id: 'organs', name_ar: 'الأعضاء الداخلية', name_en: 'Internal Organs', color: '#10b981', model_url: '/models/organs.glb', coverage: 'full', note_ar: 'مجسم GLB واقعي للأعضاء الصدرية والبطنية والحوضية والغدد الصماء.', note_en: 'Full realistic GLB model of thoracic, abdominal, pelvic, and endocrine organs.' },
    { id: 'vessels', name_ar: 'الأوعية الدموية', name_en: 'Blood Vessels', color: '#dc2626', model_url: '/models/nervous_system.glb', coverage: 'partial', note_ar: 'يتوفر الجذع الرئوي 3D؛ الشبكة الشريانية والوريدية الكاملة موثقة بالبيانات العلمية.', note_en: 'Pulmonary trunk mesh available in 3D; systemic vascular tree documented scientifically.' },
    { id: 'ligaments', name_ar: 'الأربطة والأوتار', name_en: 'Ligaments & Tendons', color: '#38bdf8', model_url: '/models/muscles.glb', coverage: 'full', note_ar: 'الأربطة والأوتار والأقبية واللفافات والمحافظ المفصلية مستخلصة من GLB.', note_en: 'Real ligaments, tendons, retinacula, fasciae, and joint capsules extracted from GLB.' }
  ],
  systems: enrichedSystems,
  relationships,
  sources: [
    ...rawDb.sources,
    {
      name: "Gray's Anatomy (42nd Edition, Anatomical Basis of Clinical Practice)",
      url: 'https://www.elsevier.com/books/grays-anatomy/standring/978-0-7020-7705-0'
    },
    {
      name: "Netter's Atlas of Human Anatomy (8th Edition)",
      url: 'https://www.elsevier.com/books/atlas-of-human-anatomy/netter/978-0-323-68042-4'
    },
    {
      name: 'Z-Anatomy / BodyParts3D (DBCLS) — 3D Anatomical GLB Models (CC-BY-SA 4.0)',
      url: 'https://www.z-anatomy.com/'
    }
  ]
};

// Validation check
const seenIds = new Set();
let totalOrgans = 0;
let with3d = 0;
for (const sys of finalDb.systems) {
  for (const org of sys.organs) {
    if (seenIds.has(org.id)) throw new Error('Duplicate ID: ' + org.id);
    seenIds.add(org.id);
    if (!org.name_ar || !org.name_en || !org.location_ar || !org.location_en || !org.function_ar || !org.function_en) {
      throw new Error('Missing required bilingual field on ' + org.id);
    }
    totalOrgans++;
    if (org.model_3d.available) with3d++;
  }
}

fs.writeFileSync(outPath, JSON.stringify(finalDb, null, 2), 'utf8');
console.log(`Generated ${outPath}: ${finalDb.systems.length} systems, ${totalOrgans} structures (${with3d} mapped to 3D GLB meshes), ${relationships.length} relationships.`);
