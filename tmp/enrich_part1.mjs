export const SYSTEMS_EN_META = {
  integumentary: {
    overview_en: "Covers and protects the body, regulates body temperature, enables cutaneous sensation, and minimizes water loss.",
    layer_id: "skin"
  },
  skeletal: {
    overview_en: "Supports the body frame, protects vital organs, enables movement via muscle leverage, stores calcium/phosphorus, and houses bone marrow.",
    layer_id: "skeletal"
  },
  muscular: {
    overview_en: "Generates force and movement, maintains posture and joint stability, propels substances inside hollow organs, and produces body heat.",
    layer_id: "muscular"
  },
  nervous: {
    overview_en: "Receives sensory stimuli, integrates and processes neural information, and coordinates rapid motor, cognitive, and autonomic responses.",
    layer_id: "nervous"
  },
  endocrine: {
    overview_en: "Regulates growth, metabolism, reproduction, fluid/electrolyte balance, and blood glucose through hormone secretion into the bloodstream.",
    layer_id: "organs"
  },
  cardiovascular: {
    overview_en: "Transports oxygen, nutrients, hormones, and immune cells to tissues while removing carbon dioxide and metabolic wastes.",
    layer_id: "cardiovascular"
  },
  lymphatic_immune: {
    overview_en: "Returns excess interstitial fluid to venous circulation, absorbs dietary lipids, and orchestrates innate and adaptive immune defense.",
    layer_id: "organs"
  },
  respiratory: {
    overview_en: "Supplies oxygen to the blood and eliminates carbon dioxide through pulmonary ventilation and alveolar gas exchange.",
    layer_id: "organs"
  },
  digestive: {
    overview_en: "Ingests food, performs mechanical and enzymatic digestion, absorbs nutrients, water, and electrolytes, and eliminates solid waste.",
    layer_id: "organs"
  },
  urinary: {
    overview_en: "Filters blood plasma, forms urine, regulates fluid volume, electrolyte balance, blood pH, and helps control systemic blood pressure.",
    layer_id: "organs"
  },
  reproductive: {
    overview_en: "Produces gametes (sperm and oocytes) and sex hormones, and supports fertilization, gestation, and human reproduction.",
    layer_id: "organs"
  }
};

export const EXTRA_GLOBAL_DATA = {
  anatomical_position_en: "Body standing upright, face and eyes directed forward, upper limbs at the sides with palms facing anteriorly, and feet parallel pointing forward.",
  planes_en: {
    "Sagittal": "Divides the body or an organ vertically into right and left portions.",
    "Coronal/Frontal": "Divides the body vertically into anterior (front) and posterior (back) portions.",
    "Transverse": "Divides the body horizontally into superior (upper) and inferior (lower) portions."
  },
  directional_terms_en: {
    "Superior": "Closer to the head or upper part of a structure.",
    "Inferior": "Closer to the feet or away from the head.",
    "Anterior": "Toward the front surface of the body (ventral).",
    "Posterior": "Toward the back surface of the body (dorsal).",
    "Medial": "Closer to the midline of the body.",
    "Lateral": "Farther from the midline of the body.",
    "Proximal": "Closer to the point of attachment of a limb to the trunk.",
    "Distal": "Farther from the point of attachment of a limb to the trunk.",
    "Superficial": "Closer to the external surface of the body.",
    "Deep": "Farther away from the external surface of the body."
  },
  organization_levels_en: {
    "Chemical level": "Atoms and essential molecules (water, proteins, lipids, nucleic acids).",
    "Cellular level": "Cells—the smallest living structural and functional units.",
    "Tissue level": "Groups of similar cells and extracellular matrix performing a shared function (epithelial, connective, muscular, nervous).",
    "Organ level": "Anatomical structures composed of two or more tissue types working together.",
    "Organ-system level": "Coordinated organs functioning together to accomplish major physiological tasks.",
    "Organism level": "The complete integrated living human body."
  }
};

// Verified anatomical enrichments keyed by stable organ ID
export const ORGAN_ENRICHMENTS = {
  // === INTEGUMENTARY ===
  integumentary_001: {
    location_en: "Covers the entire external surface of the body; composed of the epidermis, dermis, and underlying hypodermis.",
    function_en: "Physical, chemical, and microbial protection; thermoregulation; cutaneous sensation; vitamin D synthesis.",
    structure_ar: "أكبر عضو في جسم الإنسان مساحةً؛ يتألف من طبقتين رئيستين هما البشرة الطلائية الظهارية والأدمة الضامة الليفية، تستقران فوق النسيج تحت الجلدي الدهني.",
    structure_en: "The body's largest organ by surface area; consists of a stratified squamous epithelial epidermis over a dense connective-tissue dermis, anchored to the subcutaneous hypodermis.",
    substructures: [
      { ar: "البشرة (Epidermis)", en: "Epidermis" },
      { ar: "الأدمة (Dermis)", en: "Dermis" },
      { ar: "النسيج تحت الجلدي (Hypodermis)", en: "Subcutaneous tissue (Hypodermis)" }
    ],
    layer_id: "skin",
    ref: "OpenStax Anatomy and Physiology 2e, Ch. 5"
  },
  integumentary_002: {
    location_en: "The superficial avascular outer layer of the skin.",
    function_en: "Forms a waterproof keratinized barrier against pathogens, UV radiation, and mechanical abrasion while continuously renewing cells.",
    structure_ar: "نسيج طلائي حرشفي طبقي متقرن يخلو من الأوعية الدموية، يتكون من خمس طبقات في الجلد السميك (القاعدية، الشوكية، الحبيبية، الشفافة، والقرنية) ويحتوي الخلايا الكيراتينية والخلايا الصبغية (Melanocytes).",
    structure_en: "Keratinized stratified squamous epithelium lacking blood vessels; organized into strata (basale, spinosum, granulosum, lucidum in thick skin, corneum) containing keratinocytes and melanocytes.",
    substructures: [
      { ar: "الطبقة القاعدية (Stratum basale)", en: "Stratum basale" },
      { ar: "الطبقة القرنية (Stratum corneum)", en: "Stratum corneum" },
      { ar: "الخلايا الصبغية (Melanocytes)", en: "Melanocytes" }
    ],
    layer_id: "skin",
    ref: "OpenStax Anatomy and Physiology 2e, Ch. 5.1"
  },
  integumentary_003: {
    location_en: "Lies directly beneath the epidermis; rich in blood vessels, nerve endings, glands, and hair follicles.",
    function_en: "Nourishes the avascular epidermis, provides tensile strength and elasticity, and houses sensory receptors and thermoregulatory vessels.",
    structure_ar: "طبقة ضامة غنية بألياف الكولاجين والإيلاستين، تنقسم إلى الطبقة الحليمية السطحية (Papillary layer) والطبقة الشبكية العميقة (Reticular layer).",
    structure_en: "Vascularized connective tissue rich in collagen and elastic fibers, divided into a superficial papillary layer and a deeper dense irregular reticular layer.",
    substructures: [
      { ar: "الطبقة الحليمية", en: "Papillary layer" },
      { ar: "الطبقة الشبكية", en: "Reticular layer" },
      { ar: "المستقبلات الحسية الجلدية", en: "Cutaneous mechanoreceptors" }
    ],
    layer_id: "skin",
    ref: "OpenStax Anatomy and Physiology 2e, Ch. 5.1"
  },
  integumentary_004: {
    location_en: "Coiled tubular glands embedded in the dermis whose ducts open onto the skin surface or hair follicles.",
    function_en: "Secrete sweat to cool the body through evaporative heat loss and excrete small amounts of water and salts.",
    structure_ar: "غدد قنوية أنبوبية ملتفة تنقسم إلى غدد عرقية ناتحة (Eccrine) منتشرة في معظم الجلد وغدد مفترزة (Apocrine) في الإبط والعانة.",
    structure_en: "Coiled tubular exocrine glands classified into widespread eccrine glands for thermoregulatory sweating and localized apocrine glands in axillary/inguinal regions.",
    substructures: [
      { ar: "الغدد العرقية الناتحة (Eccrine)", en: "Eccrine sweat glands" },
      { ar: "الغدد العرقية المفترزة (Apocrine)", en: "Apocrine sweat glands" }
    ],
    layer_id: "skin",
    ref: "OpenStax Anatomy and Physiology 2e, Ch. 5.2"
  },
  integumentary_005: {
    location_en: "Located in the dermis, usually opening into the upper portion of hair follicles.",
    function_en: "Secrete oily sebum to lubricate hair and skin, prevent dryness, and inhibit bacterial growth.",
    structure_ar: "غدد حويصلية متفرعة من النوع الكلي الإفراز (Holocrine) تتجمع حول جريبات الشعر في معظم أنحاء الجسم عدا راحتي اليد وأخمصي القدمين.",
    structure_en: "Branched acinar holocrine glands associated with hair follicles across the body except the palms and soles.",
    substructures: [
      { ar: "الحويصلات الإفرازية الدهنية", en: "Sebaceous acini" },
      { ar: "القناة الدهنية", en: "Sebaceous duct" }
    ],
    layer_id: "skin",
    ref: "OpenStax Anatomy and Physiology 2e, Ch. 5.2"
  },
  integumentary_006: {
    location_en: "Hair shafts emerge from tubular epidermal invaginations (follicles) extending into the dermis.",
    function_en: "Protect exposed regions (scalp, eyes, nasal vestibule), detect light touch via root hair plexuses, and reduce heat loss.",
    structure_ar: "خيط كيراتيني يتكون من ساق وجذر وبصلة الشعر، يرتبط بعضلة ناصبة للشعر (Arrector pili) ملساء لا إرادية.",
    structure_en: "Keratinized filament comprising a shaft, root, and bulb within a follicle supplied by a dermal papilla and smooth arrector pili muscle.",
    substructures: [
      { ar: "ساق الشعرة وجذرها", en: "Hair shaft and root" },
      { ar: "البصلة والحليمة الجلدية", en: "Hair bulb and dermal papilla" },
      { ar: "العضلة الناصبة للشعرة", en: "Arrector pili muscle" }
    ],
    layer_id: "skin",
    ref: "OpenStax Anatomy and Physiology 2e, Ch. 5.2"
  },
  integumentary_007: {
    location_en: "Densely packed keratinized plates covering the dorsal surfaces of the distal phalanges.",
    function_en: "Protect delicate fingertip tissues, act as counterforce for tactile discrimination, and assist in grasping small objects.",
    structure_ar: "صفيحة ظفرية صلبة من الكيراتين الكثيف تستند على سرير الظفر وتنمو من مطرس الظفر (Nail matrix).",
    structure_en: "Hard keratinous nail plate resting upon the vascular nail bed and growing continuously from the proximal nail matrix.",
    substructures: [
      { ar: "صفيحة الظفر", en: "Nail plate" },
      { ar: "سرير الظفر ومطرسه", en: "Nail bed and nail matrix" },
      { ar: "الهليل (Lunula)", en: "Lunula" }
    ],
    layer_id: "skin",
    ref: "OpenStax Anatomy and Physiology 2e, Ch. 5.2"
  },

  // === SKELETAL ===
  skeletal_001: {
    location_en: "Bony framework of the head comprising the 8 cranial bones and 14 facial bones.",
    function_en: "Protects the brain and special sense organs (eyes, inner ears) and supports facial muscles, airway, and mastication.",
    structure_ar: "يتألف من القحف العصبي (Neurocranium) الذي يضم 8 عظام متصلة بدرزات ليفية، والهيكل الوجهي (Viscerocranium) المكون من 14 عظماً.",
    structure_en: "Consists of the neurocranium (8 sutured bones enclosing the cranial cavity) and the facial skeleton (14 bones forming orbits, nasal cavity, and jaws).",
    substructures: [
      { ar: "عظام القحف (8 عظام)", en: "Cranial bones (8 bones)" },
      { ar: "عظام الوجه (14 عظمة)", en: "Facial bones (14 bones)" },
      { ar: "الدرزات الليفية", en: "Cranial sutures" }
    ],
    mesh_names: ["Frontal bone", "Parietal bone", "Temporal bone", "Occipital bone", "Mandible", "Maxilla", "Zygomatic bone", "Sphenoid bone", "Ethmoid bone", "Nasal bone", "Lacrimal bone", "Palatine bone", "Vomer"],
    layer_id: "skeletal",
    ref: "OpenStax Anatomy and Physiology 2e, Ch. 7.2; NCBI NBK537199"
  },
  skeletal_002: {
    location_en: "Forms the forehead, superior roofs of the orbits, and the anterior cranial fossa floor.",
    function_en: "Protects the frontal lobes of the brain and forms the superior rim of the eye sockets.",
    structure_ar: "عظم قحفي مفرد مسطح يضم الصدفة الجبهية والأجزاء الحجاجية والجيوب الهوائية الجبهية.",
    structure_en: "Unpaired flat cranial bone consisting of a squamous part, orbital plates, and paired frontal paranasal sinuses.",
    substructures: [
      { ar: "الصدفة الجبهية", en: "Squamous part" },
      { ar: "الجيب الجبهي", en: "Frontal sinus" },
      { ar: "الحافة فوق الحجاجية", en: "Supraorbital margin" }
    ],
    mesh_names: ["Frontal bone", "Sinus of frontal bone"],
    layer_id: "skeletal",
    ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 7.2"
  },
  skeletal_003: {
    location_en: "Paired quadrilateral bones forming most of the superior roof and lateral walls of the cranium.",
    function_en: "Shield the parietal lobes and cerebral meninges from external impact.",
    structure_ar: "عظمان مزدوجان مسطحان يلتقيان عند الدرز السهمي ويتصلان بالعظم الجبهي عبر الدرز الإكليلي وبالقذالي عبر الدرز اللامي.",
    structure_en: "Paired curved flat bones meeting along the sagittal suture and articulating with frontal, occipital, temporal, and sphenoid bones.",
    substructures: [
      { ar: "الدرز السهمي", en: "Sagittal suture border" },
      { ar: "الخطوط الصدغية", en: "Superior & inferior temporal lines" }
    ],
    mesh_names: ["Parietal bone"],
    layer_id: "skeletal",
    ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 7.2"
  },
  skeletal_004: {
    location_en: "Inferolateral aspects of the skull surrounding the external, middle, and inner ears.",
    function_en: "Houses the auditory ossicles and inner ear (cochlea/vestibule) and forms the temporomandibular joint socket.",
    structure_ar: "عظم معقد يتكون من الجزء الصدفي والجزء الطبلي والجزء الصخري (Petrous part) الذي يحوي الأذن الداخلية، إضافة للنتوء الحلمي والإبري.",
    structure_en: "Paired composite bone comprising squamous, tympanic, mastoid, and dense petrous portions housing the hearing and balance organs.",
    substructures: [
      { ar: "الجزء الصخري (Petrous)", en: "Petrous part" },
      { ar: "النتوء الحلمي والإبري", en: "Mastoid & styloid processes" },
      { ar: "العظيمات السمعية (المطرقة والسندان والركاب)", en: "Auditory ossicles (Malleus, Incus, Stapes)" }
    ],
    mesh_names: ["Temporal bone", "Incus", "Malleus", "Stapes"],
    layer_id: "skeletal",
    ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 7.2"
  },
  skeletal_005: {
    location_en: "Posterior and inferior base of the cranium.",
    function_en: "Protects the cerebellum and occipital lobes, articulates with the atlas (C1), and transmits the brainstem/spinal cord via the foramen magnum.",
    structure_ar: "عظم مفرد منحني يضم الثقبة العظمى (Foramen magnum) واللقمتين القذاليتين والناشزة القذالية الخارجية.",
    structure_en: "Unpaired trapezoidal bone featuring the large foramen magnum, paired occipital condyles for C1 articulation, and external occipital protuberance.",
    substructures: [
      { ar: "الثقبة العظمى (Foramen magnum)", en: "Foramen magnum" },
      { ar: "اللقمتان القذاليتان", en: "Occipital condyles" },
      { ar: "الناشزة القذالية الخارجية", en: "External occipital protuberance" }
    ],
    mesh_names: ["Occipital bone"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 7.2; Netter's Atlas"
  },
  skeletal_006: {
    location_en: "The only movable bone of the facial skeleton (aside from auditory ossicles), forming the lower jaw.",
    function_en: "Holds the lower teeth and provides leverage for mastication muscles and speech articulation.",
    structure_ar: "يتكون من جسم أفقي على شكل حدوة حصان وفرعين صاعدين ينتهي كل منهما بالنتوء اللقمي (للمفصل الصدغي الفكي) والنتوء المنقاري.",
    structure_en: "U-shaped horizontal body bearing the alveolar arch and two vertical rami ending in condylar and coronoid processes.",
    substructures: [
      { ar: "جسم الفك السفلي", en: "Mandibular body" },
      { ar: "الفرع الصاعد واللقمة الفكية", en: "Ramus and condylar process" },
      { ar: "القوس السنخية السفلية", en: "Mandibular alveolar arch" }
    ],
    mesh_names: ["Mandible", "Lower medial incisor", "Lower lateral incisor", "Lower canine", "Lower first premolar", "Lower second premolar", "Lower first molar tooth", "Lower second molar tooth"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 7.2"
  },
  skeletal_007: {
    location_en: "Extends along the posterior midline from the base of the skull to the pelvis; 33 developmental vertebrae (26 in adults after fusion).",
    function_en: "Supports axial body weight, protects the spinal cord inside the vertebral canal, and permits controlled flexion, extension, and rotation.",
    structure_ar: "يتألف من 7 فقرات عنقية و12 صدرية و5 قطنية و5 عجزية ملتحمة و4 عصعصية ملتحمة، تفصل بينها أقراص غضروفية ليفية ماصة للصدمات.",
    structure_en: "Composed of 7 cervical, 12 thoracic, 5 lumbar, 5 fused sacral, and 4 fused coccygeal vertebrae separated by fibrocartilaginous intervertebral discs.",
    substructures: [
      { ar: "الفقرات العنقية (7)", en: "Cervical vertebrae (7)" },
      { ar: "الفقرات الصدرية (12)", en: "Thoracic vertebrae (12)" },
      { ar: "الفقرات القطنية (5)", en: "Lumbar vertebrae (5)" },
      { ar: "العجز والعصعص", en: "Sacrum & Coccyx" }
    ],
    mesh_names: ["Atlas (C1)", "Axis (C2)", "Vertebra C3", "Vertebra C4", "Vertebra C5", "Vertebra C6", "Vertebra C7", "Vertebra T1", "Vertebra T2", "Vertebra T3", "Vertebra T4", "Vertebra T5", "Vertebra T6", "Vertebra T7", "Vertebra T8", "Vertebra T9", "Vertebra T10", "Vertebra T11", "Vertebra T12", "Vertebra L1", "Vertebra L2", "Vertebra L3", "Vertebra L4", "Vertebra L5", "Sacrum", "Coccyx"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 7.3; Gray's Anatomy"
  },
  skeletal_008: {
    location_en: "Seven small vertebrae in the neck region (C1–C7).",
    function_en: "Support the cranium, transmit vertebral arteries through transverse foramina, and allow wide head mobility.",
    structure_ar: "تتميز بوجود ثقوب مستعرضة (Transverse foramina) لمرور الشرايين الفقرية، ونتوء شوكي مشقوق غالباً في الفقرات C2–C6.",
    structure_en: "Distinguished by bilateral transverse foramina transmitting the vertebral arteries, small oval bodies, and bifid spinous processes (C2–C6).",
    substructures: [
      { ar: "الثقب المستعرض", en: "Transverse foramen" },
      { ar: "الفقرة الشامخة C7", en: "Vertebra prominens (C7)" }
    ],
    mesh_names: ["Atlas (C1)", "Axis (C2)", "Vertebra C3", "Vertebra C4", "Vertebra C5", "Vertebra C6", "Vertebra C7"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 7.3"
  },
  skeletal_009: {
    location_en: "The first two cervical vertebrae (C1 Atlas and C2 Axis) directly beneath the occipital bone.",
    function_en: "Atlas permits nodding ('yes' motion) at the atlanto-occipital joint; Axis provides the odontoid dens pivot for head rotation ('no' motion).",
    structure_ar: "الأطلس (C1) حلقي الشكل دون جسم فقري؛ والمحور (C2) يتميز ببروز سني (Dens / Odontoid process) يتجه لأعلى ليتمفصل مع الأطلس.",
    structure_en: "Atlas (C1) is a bony ring lacking a vertebral body or spinous process; Axis (C2) features the vertical dens (odontoid process) acting as a pivot.",
    substructures: [
      { ar: "الفقرة الأولى (الأطلس C1)", en: "Atlas (C1)" },
      { ar: "الفقرة الثانية (المحور C2) والسنّ", en: "Axis (C2) & Dens" }
    ],
    mesh_names: ["Atlas (C1)", "Axis (C2)"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 7.3; Netter's Atlas"
  },
  skeletal_010: {
    location_en: "Twelve mid-back vertebrae (T1–T12) articulating posteriorly with all twelve pairs of ribs.",
    function_en: "Support the posterior thoracic cage and limit excessive flexion while permitting axial trunk rotation.",
    structure_ar: "تحتوي على وجيهات ضلعية (Costal facets) على الأجسام والنتوءات المستعرضة للتمفصل مع رؤوس وحديبات الأضلاع، ونتوء شوكي طويل مائل للأسفل.",
    structure_en: "Feature costal facets on vertebral bodies and transverse processes for rib articulation, heart-shaped bodies, and long downward-sloping spinous processes.",
    substructures: [
      { ar: "الوجيهات الضلعية", en: "Costal facets" },
      { ar: "النتوء الشوكي المائل", en: "Sloping spinous process" }
    ],
    mesh_names: ["Vertebra T1", "Vertebra T2", "Vertebra T3", "Vertebra T4", "Vertebra T5", "Vertebra T6", "Vertebra T7", "Vertebra T8", "Vertebra T9", "Vertebra T10", "Vertebra T11", "Vertebra T12"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 7.3"
  },
  skeletal_011: {
    location_en: "Five large vertebrae in the lower back (L1–L5) between the thorax and sacrum.",
    function_en: "Bear the greatest share of upper-body mechanical weight and provide attachment for deep back and psoas muscles.",
    structure_ar: "أضخم الفقرات غير الملتحمة؛ تمتاز بأجسام كلوية الشكل سميكة ونتوءات شوكية قصيرة وعريضة موجهة أفقياً للخلف.",
    structure_en: "Largest unfused vertebrae with massive kidney-shaped bodies, sturdy pedicles, and short, thick hatchet-shaped spinous processes.",
    substructures: [
      { ar: "جسم الفقرة القطنية الضخم", en: "Massive lumbar body" },
      { ar: "النتوءات الحلمية والملحقة", en: "Mammillary & accessory processes" }
    ],
    mesh_names: ["Vertebra L1", "Vertebra L2", "Vertebra L3", "Vertebra L4", "Vertebra L5"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 7.3"
  },
  skeletal_012: {
    location_en: "Fused inferior end of the vertebral column forming the posterior pelvic wall.",
    function_en: "Transfers axial torso weight to the pelvic girdle via the sacroiliac joints and anchors pelvic floor muscles and ligaments.",
    structure_ar: "العجز عظم مثلث يتكون من التحام 5 فقرات عجزية (S1–S5)، يليه العصعص المكون من التحام 3–5 فقرات أثرية صغيرة.",
    structure_en: "Triangular sacrum formed by 5 fused sacral vertebrae (S1–S5) with anterior/posterior sacral foramina, joined inferiorly to the small coccyx.",
    substructures: [
      { ar: "العجز (Sacrum)", en: "Sacrum" },
      { ar: "العصعص (Coccyx)", en: "Coccyx" },
      { ar: "الوجيه الأذني الحرقفي", en: "Auricular surface (sacroiliac joint)" }
    ],
    mesh_names: ["Sacrum", "Coccyx"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 7.3"
  },
  skeletal_013: {
    location_en: "Osteocartilaginous cage formed by the sternum, 12 pairs of ribs, costal cartilages, and thoracic vertebrae.",
    function_en: "Protects the heart, great vessels, and lungs, supports the pectoral girdle, and expands/contracts during breathing.",
    structure_ar: "قفص مرن مخروطي الشكل يتسع لأسفل، تسمح غضاريفه الضلعية الزجاجية بارتفاع الأضلاع أثناء الشهيق.",
    structure_en: "Conical osteocartilaginous framework whose hyaline costal cartilages grant compliance during respiratory rib elevation.",
    substructures: [
      { ar: "عظم القص", en: "Sternum" },
      { ar: "الأضلاع (12 زوجاً)", en: "Ribs (12 pairs)" },
      { ar: "الغضاريف الضلعية", en: "Costal cartilages" }
    ],
    mesh_names: ["Manubrium of sternum", "Body of sternum", "Xiphoid process", "First rib", "Second rib", "Third rib", "Fourth rib", "Fifth rib", "Sixth rib", "Seventh rib", "Eighth rib", "Ninth rib", "Tenth rib", "Eleventh rib", "Twelfth rib"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 7.4"
  },
  skeletal_014: {
    location_en: "Elongated flat bone along the anterior midline of the chest.",
    function_en: "Articulates with the clavicles and upper seven costal cartilages while shielding the heart and mediastinum.",
    structure_ar: "يتكون من ثلاثة أجزاء رئيسة: قبضة القص (Manubrium) في الأعلى، وجسم القص (Body) في الوسط، والنتوء الخنجري (Xiphoid process) الغضروفي-العظمي في الأسفل.",
    structure_en: "Flat bone divided into the superior manubrium, central body, and inferior xiphoid process.",
    substructures: [
      { ar: "قبضة القص (Manubrium)", en: "Manubrium" },
      { ar: "جسم القص (Body)", en: "Body of sternum" },
      { ar: "النتوء الخنجري (Xiphoid)", en: "Xiphoid process" }
    ],
    mesh_names: ["Manubrium of sternum", "Body of sternum", "Xiphoid process"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 7.4"
  },
  skeletal_015: {
    location_en: "12 curved pairs forming the lateral and posterior walls of the thorax: 7 true, 3 false, and 2 floating pairs.",
    function_en: "Protect thoracic and upper abdominal viscera and move like bucket handles to alter thoracic volume during respiration.",
    structure_ar: "عظام مسطحة مقوسة تتصل خلفياً بالفقرات الصدرية، وتتصل أمامياً بالقص عبر غضاريف ضلعية (الأزواج 1–7 مباشرة، 8–10 عبر غضروف السابع، و11–12 سائبة).",
    structure_en: "Curved flat bones articulating posteriorly with T1–T12; ribs 1–7 attach directly to the sternum, 8–10 attach indirectly, and 11–12 end freely in abdominal musculature.",
    substructures: [
      { ar: "الأضلاع الحقيقية (1–7)", en: "True ribs (1–7)" },
      { ar: "الأضلاع الكاذبة (8–10)", en: "False ribs (8–10)" },
      { ar: "الأضلاع العائمة (11–12)", en: "Floating ribs (11–12)" }
    ],
    mesh_names: ["First rib", "Second rib", "Third rib", "Fourth rib", "Fifth rib", "Sixth rib", "Seventh rib", "Eighth rib", "Ninth rib", "Tenth rib", "Eleventh rib", "Twelfth rib", "Costal cartilage of first rib", "Costal cartilage of second rib", "Costal cartilage of third rib", "Costal cartilage of fourth rib", "Costal cartilage of fifth rib", "Costal cartilage of sixth rib", "Costal cartilage of seventh rib"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 7.4"
  },
  skeletal_016: {
    location_en: "Pectoral (shoulder) girdle uniting each upper limb to the axial skeleton.",
    function_en: "Provides high shoulder mobility and anchors muscles moving the upper limb.",
    structure_ar: "الترقوة عظم S الشكل يصل القص بالأخرم، ولوح الكتف عظم مثلث مسطح على الظهر يحوي التجويف الأروحي (Glenoid cavity) والشوكة الكتفية والنتوء الغرابي.",
    structure_en: "S-shaped clavicle bracing the shoulder anteriorly, paired with the triangular posterior scapula bearing the glenoid cavity, spine, acromion, and coracoid process.",
    substructures: [
      { ar: "الترقوة (Clavicle)", en: "Clavicle" },
      { ar: "لوح الكتف (Scapula)", en: "Scapula" },
      { ar: "التجويف الأروحي والأخرم", en: "Glenoid cavity & Acromion" }
    ],
    mesh_names: ["Clavicle", "Scapula"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 8.1"
  },
  skeletal_017: {
    location_en: "Single long bone of the arm extending from the shoulder joint to the elbow.",
    function_en: "Articulates proximally with the scapula (glenohumeral joint) and distally with the radius and ulna (elbow joint).",
    structure_ar: "يضم رأس العضد الكروي، والحديبتين الكبرى والصغرى، والأحدوبة الدالية، واللقمتين الإنسية والوحشية، والبكرة والرؤيس في النهاية السفلية.",
    structure_en: "Long bone featuring a hemispherical head, greater/lesser tubercles, deltoid tuberosity, trochlea, capitulum, and olecranon fossa.",
    substructures: [
      { ar: "رأس العضد والرقبة الجراحية", en: "Humeral head & surgical neck" },
      { ar: "الأحدوبة الدالية", en: "Deltoid tuberosity" },
      { ar: "البكرة والرؤيس", en: "Trochlea & capitulum" }
    ],
    mesh_names: ["Humerus"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 8.2"
  },
  skeletal_018: {
    location_en: "Paired parallel long bones of the forearm; radius is lateral (thumb side), ulna is medial (little-finger side).",
    function_en: "Ulna forms the primary elbow hinge via the olecranon; radius rotates around the ulna for pronation and supination and bears the wrist joint.",
    structure_ar: "يرتبط العظمان معاً بمفصلين كعبريين زنديين علوي وسفلي وبغشاء بين عظمي ليفي قوي.",
    structure_en: "Parallel bones linked by an interosseous membrane; the ulna features the proximal olecranon and trochlear notch, while the radius expands distally at the wrist.",
    substructures: [
      { ar: "الكعبرة (Radius)", en: "Radius" },
      { ar: "الزند والنتوء المرفقي (Ulna)", en: "Ulna & Olecranon" }
    ],
    mesh_names: ["Radius", "Ulna"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 8.2"
  },
  skeletal_019: {
    location_en: "27 bones in each hand: 8 carpals (wrist), 5 metacarpals (palm), and 14 phalanges (digits).",
    function_en: "Enable power grip, fine precision pinch, and versatile wrist flexion/extension/abduction.",
    structure_ar: "8 عظام رسغ في صفين (قريب وبعيد)، و5 عظام مشط مرقمة من الإبهام (1–5)، و14 سلامية (2 في الإبهام و3 في كل من الأصابع الأربعة).",
    structure_en: "8 carpal bones in two rows, 5 metacarpals numbered I–V from thumb to little finger, and 14 phalanges (2 in thumb, 3 in fingers 2–5).",
    substructures: [
      { ar: "عظام الرسغ (8)", en: "Carpals (8)" },
      { ar: "عظام المشط (5)", en: "Metacarpals (5)" },
      { ar: "السلاميات (14)", en: "Phalanges (14)" }
    ],
    mesh_names: ["Scaphoid bone", "Lunate bone", "Triquetrum bone", "Pisiform bone", "Trapezium bone", "Trapezoid bone", "Capitate bone", "Hamate bone", "First metacarpal bone", "Second metacarpal bone", "Third metacarpal bone", "Fourth metacarpal bone", "Fifth metacarpal bone", "Proximal phalanx of first finger of hand", "Distal phalanx of first finger of hand"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 8.2"
  },
  skeletal_020: {
    location_en: "Basin-shaped ring formed by the two hip (coxal) bones, sacrum, and coccyx.",
    function_en: "Transfers upper body weight to the lower limbs, protects pelvic viscera (bladder, rectum, reproductive organs), and forms the birth canal.",
    structure_ar: "يتكون كل عظم ورك من التحام ثلاثة عظام عند التجويف الحقي (Acetabulum): الحرقفة (Ilium) والإسك (Ischium) والعانة (Pubis).",
    structure_en: "Each hip bone fuses three developmental elements—ilium, ischium, and pubis—at the acetabular socket for the femoral head.",
    substructures: [
      { ar: "الحرقفة (Ilium)", en: "Ilium" },
      { ar: "الإسك (Ischium)", en: "Ischium" },
      { ar: "العانة والارتفاق العاني", en: "Pubis & Pubic symphysis" }
    ],
    mesh_names: ["Hip bone"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 8.3"
  },
  skeletal_021: {
    location_en: "The longest, heaviest, and strongest bone in the human body, extending from hip to knee.",
    function_en: "Supports body weight during standing and locomotion and forms both the hip and knee joints.",
    structure_ar: "رأس كروي ينغرز في الحُق، ورقبة مائلة، والمدوران الأكبر والأصغر، وجسم طويل، ولقمتان إنسية ووحشية في النهاية السفلية.",
    structure_en: "Features a spherical head with fovea capitis, angled neck, greater and lesser trochanters, linea aspera shaft ridge, and medial/lateral distal condyles.",
    substructures: [
      { ar: "رأس وعنق الفخذ", en: "Femoral head & neck" },
      { ar: "المدوران الأكبر والأصغر", en: "Greater & lesser trochanters" },
      { ar: "اللقمتان الفخذيتان", en: "Medial & lateral condyles" }
    ],
    mesh_names: ["Femur"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 8.4; NCBI NBK537199"
  },
  skeletal_022: {
    location_en: "Triangular sesamoid bone embedded within the quadriceps tendon anterior to the distal femur.",
    function_en: "Protects the anterior knee joint and increases the mechanical leverage (moment arm) of the quadriceps femoris muscle.",
    structure_ar: "أكبر عظم سمسمي في الجسم؛ سطحه الأمامي خشن محدب والخلفي أملس مفصلي مغطى بغضروف زجاجي سميك.",
    structure_en: "Largest sesamoid bone, featuring a rough anterior surface and a smooth, thick hyaline-cartilage posterior articular surface.",
    substructures: [
      { ar: "قاعدة وقمة الرضفة", en: "Base & apex of patella" },
      { ar: "السطح المفصلي الخلفي", en: "Posterior articular facet" }
    ],
    mesh_names: ["Patella"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 8.4"
  },
  skeletal_023: {
    location_en: "Two long bones of the leg; the stout tibia lies medially and the slender fibula lies laterally.",
    function_en: "Tibia transmits weight from femur to talus; fibula stabilizes the ankle (lateral malleolus) and provides muscle attachment without bearing primary weight.",
    structure_ar: "يمتلك الظنبوب لقمتين علويتين وأحدوبة ظنبوبية وكعباً إنسياً؛ وتمتلك الشظية رأساً علوياً وكعباً وحشياً.",
    structure_en: "The tibia carries medial/lateral condyles, tibial tuberosity, and medial malleolus; the fibula has a head, slender shaft, and lateral malleolus.",
    substructures: [
      { ar: "القصبة / الظنبوب (Tibia)", en: "Tibia" },
      { ar: "الشظية (Fibula)", en: "Fibula" },
      { ar: "الغشاء بين العظمي للساق", en: "Crural interosseous membrane" }
    ],
    mesh_names: ["Tibia", "Fibula"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 8.4"
  },
  skeletal_024: {
    location_en: "26 bones per foot: 7 tarsals, 5 metatarsals, and 14 phalanges forming the ankle, arches, and toes.",
    function_en: "Support full body weight, absorb ground-reaction shock through arches, and propel gait.",
    structure_ar: "عظام الرصغ السبع (أبرزها القعب والعقب)، وخمسة أمشاط قدم، و14 سلامية أصابع مرتبة لتكوين الأقواس الطولية والعرضية للقدم.",
    structure_en: "7 tarsal bones (including talus and calcaneus), 5 metatarsals, and 14 phalanges arranged into shock-absorbing longitudinal and transverse arches.",
    substructures: [
      { ar: "عظام الرصغ (7 — القعب والعقب)", en: "Tarsals (7 — Talus, Calcaneus, etc.)" },
      { ar: "عظام مشط القدم (5)", en: "Metatarsals (5)" },
      { ar: "سلاميات القدم (14)", en: "Pedal phalanges (14)" }
    ],
    mesh_names: ["Talus", "Calcaneus", "Navicular bone", "Cuboid bone", "Medial cuneiform bone", "Intermediate cuneiform bone", "Lateral cuneiform bone", "First metatarsal bone", "Second metatarsal bone", "Third metatarsal bone", "Fourth metatarsal bone", "Fifth metatarsal bone"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 8.4"
  },
  skeletal_025: {
    location_en: "Articulations where bones meet, cushioned by cartilage and stabilized by fibrous ligaments.",
    function_en: "Allow controlled movement, reduce bone-on-bone friction, absorb mechanical shock, and restrict excessive joint displacement.",
    structure_ar: "تصنف المفاصل وظيفياً (ثابتة، محدودة الحركة، حرة الحركة) وبنيوياً (ليفية، غضروفية، زلالية تحتوي سائل زلالي وغضروف زجاجي).",
    structure_en: "Classified structurally as fibrous, cartilaginous, or synovial joints (with articular hyaline cartilage, capsule, synovial fluid, and reinforcing ligaments).",
    substructures: [
      { ar: "المفاصل الزلالية", en: "Synovial joints" },
      { ar: "الغضاريف المفصلية والليفة", en: "Hyaline & fibrocartilage" },
      { ar: "الأربطة الليفية", en: "Articular ligaments" }
    ],
    mesh_names: ["Articular capsule of hip joint", "Interosseous membrane of leg", "Inguinal ligament"],
    layer_id: "ligaments",
    ref: "OpenStax A&P 2e, Ch. 9"
  },

  // === MUSCULAR ===
  muscular_001: {
    location_en: "Voluntary striated muscles attached primarily to bones by dense collagenous tendons.",
    function_en: "Produce voluntary locomotion, maintain body posture, stabilize joints, and generate metabolic heat.",
    structure_ar: "ألياف عضلية أسطوانية طويلة عديدة الأنوية، تبدي تخطيطاً عرضياً منتظماً بسبب تداخل خيوط الأكتين الرفيعة والميوسين السميكة داخل الساركوميرات.",
    structure_en: "Long cylindrical multinucleated fibers exhibiting cross-striations formed by repeating sarcomeres of overlapping actin and myosin myofilaments.",
    substructures: [
      { ar: "الليف العضلي والساركومير", en: "Muscle fiber & Sarcomere" },
      { ar: "الوصلة العصبية العضلية", en: "Neuromuscular junction" },
      { ar: "الوتر الكولاجيني", en: "Tendon attachment" }
    ],
    mesh_names: ["Rectus abdominis muscle", "Pectoralis major muscle", "Deltoid muscle"],
    layer_id: "muscular",
    ref: "OpenStax A&P 2e, Ch. 10.2"
  },
  muscular_002: {
    location_en: "Walls of hollow visceral organs (stomach, intestines, bladder, uterus), airways, and blood vessels.",
    function_en: "Involuntarily propels contents via peristalsis and regulates luminal diameter (vasoconstriction/bronchoconstriction).",
    structure_ar: "خلايا مغزلية الشكل وحيدة النواة غير مخططة تتحكم فيها الإشارات العصبية الذاتية والهرمونات.",
    structure_en: "Non-striated, spindle-shaped uninucleated cells arranged in circular and longitudinal sheets under autonomic and hormonal control.",
    substructures: [
      { ar: "العضلات الملساء الحشوية (وحدة واحدة)", en: "Single-unit visceral smooth muscle" },
      { ar: "العضلات الملساء متعددة الوحدات", en: "Multi-unit smooth muscle" }
    ],
    layer_id: "muscular",
    ref: "OpenStax A&P 2e, Ch. 10.7"
  },
  muscular_003: {
    location_en: "Forms the thick muscular middle layer (myocardium) of the heart wall.",
    function_en: "Contracts rhythmically and involuntarily throughout life to pump blood into the pulmonary and systemic circuits.",
    structure_ar: "خلايا عضلية مخططة متفرعة وحيدة النواة غالباً، تتصل ببعضها عبر الأقراص البينية (Intercalated discs) التي تحوي موصلات فجوية لتزامن الانقباض.",
    structure_en: "Striated, branched, typically uninucleated cardiomyocytes joined end-to-end by intercalated discs containing desmosomes and gap junctions.",
    substructures: [
      { ar: "الخلايا العضلية القلبية", en: "Cardiomyocytes" },
      { ar: "الأقراص البينية", en: "Intercalated discs" }
    ],
    layer_id: "cardiovascular",
    ref: "OpenStax A&P 2e, Ch. 10.6"
  },
  muscular_004: {
    location_en: "Thick triangular muscle capping the glenohumeral (shoulder) joint.",
    function_en: "Abducts the arm (middle fibers), flexes and medially rotates (anterior fibers), and extends and laterally rotates (posterior fibers).",
    structure_ar: "عضلة مثلثة ذات ثلاثة أجزاء ليفية: ترقوي أمامي وأخرمي أوسط وشوكي خلفي، تتجمع معاً في وتر قوي.",
    structure_en: "Multipennate triangular muscle divided into clavicular (anterior), acromial (middle), and spinal (posterior) parts.",
    origin_ar: "الثلث الوحشي للترقوة، والأخرم، وشوكة لوح الكتف.",
    origin_en: "Lateral third of clavicle, acromion, and spine of scapula.",
    insertion_ar: "الأحدوبة الدالية على السطح الوحشي لعظم العضد.",
    insertion_en: "Deltoid tuberosity of the humerus.",
    substructures: [
      { ar: "الجزء الترقوي", en: "Clavicular part" },
      { ar: "الجزء الأخرمي", en: "Acromial part" },
      { ar: "الجزء الشوكي", en: "Spinal part" }
    ],
    mesh_names: ["Acromial part of deltoid muscle", "Clavicular part of deltoid muscle", "Spinal part of deltoid muscle"],
    layer_id: "muscular",
    ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 11.5"
  },
  muscular_005: {
    location_en: "Anterior compartment of the upper arm between the shoulder and elbow.",
    function_en: "Powerful supinator of the forearm and flexor of the elbow joint; assists in shoulder flexion.",
    structure_ar: "عضلة مغزلية ذات رأسين علويين (طويل وقصير) يندمجان في بطن عضلي واحد وينتهيان بوتر يرتكز على الكعبرة.",
    structure_en: "Fusiform two-headed anterior brachial muscle (long head and short head) converging onto the radial tuberosity and bicipital aponeurosis.",
    origin_ar: "الرأس القصير من النتوء الغرابي؛ والرأس الطويل من الحديبة فوق الأروحي للكتف.",
    origin_en: "Short head: coracoid process; Long head: supraglenoid tubercle of scapula.",
    insertion_ar: "الأحدوبة الكعبرية وصفاق ذات الرأسين.",
    insertion_en: "Radial tuberosity and bicipital aponeurosis.",
    substructures: [
      { ar: "الرأس الطويل", en: "Long head of biceps brachii" },
      { ar: "الرأس القصير", en: "Short head of biceps brachii" }
    ],
    mesh_names: ["Long head of biceps brachii", "Short head of biceps brachii"],
    layer_id: "muscular",
    ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 11.5"
  },
  muscular_006: {
    location_en: "Posterior compartment of the upper arm.",
    function_en: "Primary extensor of the forearm at the elbow joint; long head assists in shoulder extension.",
    structure_ar: "عضلة كبيرة ثلاثية الرؤوس (طويل، وحشي، إنسي) تجتمع في وتر مشترك عريض يرتكز على النتوء المرفقي.",
    structure_en: "Large posterior brachial muscle formed by long, lateral, and medial heads converging onto a common distal tendon.",
    origin_ar: "الحُديبة تحت الأروحي (الطويل) والسطح الخلفي لعظم العضد (الوحشي والإنسي).",
    origin_en: "Infraglenoid tubercle (long head) and posterior humerus (lateral and medial heads).",
    insertion_ar: "النتوء المرفقي لعظم الزند (Olecranon).",
    insertion_en: "Olecranon process of the ulna.",
    substructures: [
      { ar: "الرأس الطويل", en: "Long head" },
      { ar: "الرأس الوحشي", en: "Lateral head" },
      { ar: "الرأس الإنسي", en: "Medial head" }
    ],
    mesh_names: ["Long head of triceps brachii", "Lateral head of triceps brachii", "Medial head of triceps brachii"],
    layer_id: "muscular",
    ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 11.5"
  },
  muscular_007: {
    location_en: "Broad fan-shaped muscle covering the upper anterior chest wall.",
    function_en: "Adducts, medially rotates, and flexes the humerus at the shoulder joint.",
    structure_ar: "عضلة مروحية الشكل تمتلك رأساً ترقوياً علوياً ورأساً قصياً ضلعياً أوسع تتقارب أليافها نحو العضد.",
    structure_en: "Thick fan-shaped muscle with clavicular, sternocostal, and abdominal heads converging toward the intertubercular sulcus.",
    origin_ar: "النصف الإنسي للترقوة، والسطح الأمامي للقص، والغضاريف الضلعية 1–6.",
    origin_en: "Medial half of clavicle, anterior sternum, and upper six costal cartilages.",
    insertion_ar: "الشفة الوحشية للأخدود بين الحديبتين بعظم العضد.",
    insertion_en: "Lateral lip of intertubercular sulcus of humerus.",
    substructures: [
      { ar: "الجزء الترقوي", en: "Clavicular head" },
      { ar: "الجزء القصي الضلعي", en: "Sternocostal head" }
    ],
    mesh_names: ["Clavicular part of pectoralis major", "Sternocostal part of pectoralis major", "Abdominal part of pectoralis major"],
    layer_id: "muscular",
    ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 11.5"
  },
  muscular_008: {
    location_en: "Large superficial diamond-shaped muscle spanning the posterior neck and upper back.",
    function_en: "Elevates, retracts, depresses, and upwardly rotates the scapula while extending or laterally flexing the neck.",
    structure_ar: "تنقسم إلى ثلاثة أجزاء وظيفية: ألياف علوية هابطة، وألياف وسطى مستعرضة، وألياف سفلية صاعدة.",
    structure_en: "Broad diamond-shaped muscle divided into descending (superior), transverse (middle), and ascending (inferior) fiber bundles.",
    origin_ar: "العظم القذالي، والرباط القفوي، والنتوءات الشوكية للفقرات C7–T12.",
    origin_en: "External occipital protuberance, nuchal ligament, and spinous processes C7–T12.",
    insertion_ar: "الثلث الوحشي للترقوة، والأخرم، وشوكة لوح الكتف.",
    insertion_en: "Lateral third of clavicle, acromion, and spine of scapula.",
    substructures: [
      { ar: "الجزء الهابط", en: "Descending part" },
      { ar: "الجزء المستعرض", en: "Transverse part" },
      { ar: "الجزء الصاعد", en: "Ascending part" }
    ],
    mesh_names: ["Descending part of trapezius muscle", "Transverse part of trapezius muscle", "Ascending part of trapezius muscle"],
    layer_id: "muscular",
    ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 11.5"
  },
  muscular_009: {
    location_en: "Widest muscle of the lower and lateral back.",
    function_en: "Extends, adducts, and medially rotates the arm; assists in climbing and forced expiration.",
    structure_ar: "عضلة مثلثة مسطحة واسعة تنشأ عبر الصفاق الصدري القطني وتتجمع في وتر رفيع ينغرز في العضد.",
    structure_en: "Expansive flat triangular muscle arising via the thoracolumbar fascia and spiraling onto the proximal humerus.",
    origin_ar: "النتوءات الشوكية T7–L5، اللفافة الصدرية القطنية، العرف الحرقفي، والأضلاع السفلية.",
    origin_en: "Spinous processes T7–L5, thoracolumbar fascia, iliac crest, and lower ribs.",
    insertion_ar: "قاع الأخدود بين الحديبتين لعظم العضد.",
    insertion_en: "Floor of the intertubercular sulcus of the humerus.",
    substructures: [{ ar: "اللفافة الصدرية القطنية", en: "Thoracolumbar fascia origin" }],
    mesh_names: ["Latissimus dorsi muscle"],
    layer_id: "muscular",
    ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 11.5"
  },
  muscular_010: {
    location_en: "Paired long strap muscles running vertically along the anterior abdominal wall on either side of the linea alba.",
    function_en: "Flexes the lumbar vertebral column, compresses abdominal viscera, and stabilizes pelvic tilt.",
    structure_ar: "عضلة مسطحة مخططة تقسمها تقاطعات وترية (Tendinous intersections) إلى مقاطع، وتغلفها غمد المستقيمة الليفي.",
    structure_en: "Paired vertical strap muscle segmented by 3–4 fibrous tendinous intersections and enclosed within the rectus sheath.",
    origin_ar: "العرف العاني والارتفاق العاني.",
    origin_en: "Pubic crest and pubic symphysis.",
    insertion_ar: "الغضاريف الضلعية 5–7 والنتوء الخنجري للقص.",
    insertion_en: "Costal cartilages 5–7 and xiphoid process.",
    substructures: [
      { ar: "التقاطعات الوترية", en: "Tendinous intersections" },
      { ar: "الخط الأبيض (Linea alba)", en: "Linea alba" }
    ],
    mesh_names: ["Rectus abdominis muscle", "Linea alba"],
    layer_id: "muscular",
    ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 11.4"
  },
  muscular_011: {
    location_en: "Dome-shaped musculotendinous partition separating the thoracic cavity above from the abdominal cavity below.",
    function_en: "Principal muscle of inspiration; contraction flattens the dome, expanding thoracic volume and drawing air into the lungs.",
    structure_ar: "تتألف من جزء عضلي محيطي يرتكز في مركز وتري ثلاثي الفصوص، وتعبرها ثلاث فتحات رئيسة: فتحة الأجوف، والمريء، والأبهر.",
    structure_en: "Peripheral skeletal muscle fibers converging onto a trefoil central tendon, pierced by caval, esophageal, and aortic hiatuses.",
    origin_ar: "النتوء الخنجري، الأضلاع السفلية الستة، والفقرات القطنية L1–L3.",
    origin_en: "Xiphoid process, lower six ribs/costal cartilages, and lumbar vertebrae L1–L3.",
    insertion_ar: "الوتر المركزي للحجاب الحاجز.",
    insertion_en: "Central tendon of the diaphragm.",
    substructures: [
      { ar: "الوتر المركزي", en: "Central tendon" },
      { ar: "الساقان اليمنى واليسرى", en: "Right & left crura" }
    ],
    mesh_names: ["Diaphragm", "Diaphragmatic fascia"],
    layer_id: "muscular",
    ref: "OpenStax A&P 2e, Ch. 11.4 & 22.3"
  },
  muscular_012: {
    location_en: "Largest and most superficial muscle of the gluteal (buttock) region.",
    function_en: "Powerful extensor and lateral rotator of the hip joint; essential when rising from sitting or climbing stairs.",
    structure_ar: "عضلة رباعية سميكة ذات حزم عضلية خشنة تغطي العصب الوركي وتنتهي في السبيل الحرقفي الظنبوبي والأحدوبة الألوية.",
    structure_en: "Massive quadrilateral muscle with coarse fascicles inserting into the iliotibial tract and gluteal tuberosity of the femur.",
    origin_ar: "السطح الخلفي للحرقفة، العجز، العصعص، والرباط العجزي الحدبي.",
    origin_en: "Posterior ilium, dorsal sacrum/coccyx, and sacrotuberous ligament.",
    insertion_ar: "السبيل الحرقفي الظنبوبي والأحدوبة الألوية لعظم الفخذ.",
    insertion_en: "Iliotibial tract and gluteal tuberosity of the femur.",
    substructures: [{ ar: "السبيل الحرقفي الظنبوبي", en: "Iliotibial tract attachment" }],
    mesh_names: ["Gluteus maximus muscle"],
    layer_id: "muscular",
    ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 11.6"
  },
  muscular_013: {
    location_en: "Anterior compartment of the thigh; a four-headed muscle group.",
    function_en: "Primary extensor of the leg at the knee joint; rectus femoris also assists in hip flexion.",
    structure_ar: "يتكون من أربع عضلات: المستقيمة الفخذية والواسعة الوحشية والواسعة الإنسية والواسعة الوسطى، وتجتمع في وتر الرضفة.",
    structure_en: "Four muscles—rectus femoris, vastus lateralis, vastus medialis, and vastus intermedius—converging onto the quadriceps tendon and patellar ligament.",
    origin_ar: "الحرقفة (المستقيمة الفخذية) وجسم عظم الفخذ (العضلات الواسعة الثلاث).",
    origin_en: "Anterior inferior iliac spine (rectus femoris) and femoral shaft (vasti).",
    insertion_ar: "الأحدوبة الظنبوبية عبر الرضفة والرباط الرضفي.",
    insertion_en: "Tibial tuberosity via patella and patellar ligament.",
    substructures: [
      { ar: "المستقيمة الفخذية", en: "Rectus femoris" },
      { ar: "الواسعة الوحشية", en: "Vastus lateralis" },
      { ar: "الواسعة الإنسية", en: "Vastus medialis" },
      { ar: "الواسعة الوسطى", en: "Vastus intermedius" }
    ],
    mesh_names: ["Rectus femoris muscle", "Vastus lateralis muscle", "Vastus medialis muscle", "Vastus intermedius muscle"],
    layer_id: "muscular",
    ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 11.6"
  },
  muscular_014: {
    location_en: "Posterior compartment of the thigh.",
    function_en: "Flex the leg at the knee joint and extend the thigh at the hip joint.",
    structure_ar: "ثلاث عضلات طولية: ذات الرأسين الفخذية (وحشياً) ونصف الوترية ونصف الغشائية (إنسياً).",
    structure_en: "Three posterior thigh muscles: biceps femoris (long & short heads), semitendinosus, and semimembranosus.",
    origin_ar: "الحدوبة الإسكية (الجزء الأكبر) والخط الخشن للفخذ (الرأس القصير).",
    origin_en: "Ischial tuberosity (and linea aspera for short head of biceps femoris).",
    insertion_ar: "رأس الشظية (وحشياً) والجزء العلوي الإنسي للظنبوب (إنسياً).",
    insertion_en: "Head of fibula (laterally) and proximal medial tibia (medially).",
    substructures: [
      { ar: "ذات الرأسين الفخذية", en: "Biceps femoris" },
      { ar: "نصف الوترية", en: "Semitendinosus" },
      { ar: "نصف الغشائية", en: "Semimembranosus" }
    ],
    mesh_names: ["Long head of biceps femoris", "Short head of biceps femoris", "Semitendinosus muscle", "Semimembranosus muscle"],
    layer_id: "muscular",
    ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 11.6"
  },
  muscular_015: {
    location_en: "Superficial posterior compartment of the lower leg (calf).",
    function_en: "Plantarflex the foot at the ankle, elevate the heel during walking/jumping, and assist knee flexion (gastrocnemius).",
    structure_ar: "العضلة التوأمية (برأسين إنسي ووحشي) والعضلة النعلية العميقة تجتمعان في وتر العرقوب (وتر أخيل) الأقوى في الجسم.",
    structure_en: "Two-headed superficial gastrocnemius and broad deep soleus uniting distally as the calcaneal (Achilles) tendon.",
    origin_ar: "اللقمتان الفخذيتان (التوأمية) وأعلى الشظية والظنبوب (النعلية).",
    origin_en: "Femoral condyles (gastrocnemius) and proximal fibula/tibia (soleus).",
    insertion_ar: "السطح الخلفي لعظم العقب عبر وتر العرقوب.",
    insertion_en: "Posterior calcaneus via the calcaneal (Achilles) tendon.",
    substructures: [
      { ar: "التوأمية (الرأس الإنسي والوحشي)", en: "Gastrocnemius (medial & lateral heads)" },
      { ar: "النعلية (Soleus)", en: "Soleus" },
      { ar: "وتر العرقوب (أخيل)", en: "Calcaneal (Achilles) tendon" }
    ],
    mesh_names: ["Medial head of gastrocnemius", "Lateral head of gastrocnemius", "Soleus muscle", "Calcaneal tendon"],
    layer_id: "muscular",
    ref: "Gray's Anatomy; OpenStax A&P 2e, Ch. 11.6"
  }
};
