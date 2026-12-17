export const ORGAN_ENRICHMENTS_PART2 = {
  // === NERVOUS ===
  nervous_001: {
    location_en: "Housed inside the cranial cavity; comprises the cerebrum, diencephalon, cerebellum, and brainstem.",
    function_en: "Integrates sensory input, generates conscious thought, memory, emotion, coordinated movement, and autonomic homeostatic regulation.",
    structure_ar: "يضم نصفَي الكرة المخية، الدماغ البيني (المهاد وتحت المهاد)، المخيخ، وجذع الدماغ؛ ويتكون من مادة رمادية خارجية (قشرة) ومادة بيضاء داخلية.",
    structure_en: "Organized into cerebral hemispheres, diencephalon (thalamus/hypothalamus), cerebellum, and brainstem, featuring outer gray-matter cortex and deep white-matter tracts.",
    substructures: [
      { ar: "المخ (Cerebrum)", en: "Cerebrum" },
      { ar: "الدماغ البيني", en: "Diencephalon" },
      { ar: "المخيخ (Cerebellum)", en: "Cerebellum" },
      { ar: "جذع الدماغ", en: "Brainstem" }
    ],
    mesh_names: ["Superior frontal gyrus", "Middle frontal gyrus", "Superior parietal lobule", "Superior temporal gyrus (Lateral part)", "Lateral occipital gyrus (Middle occipital gyrus*)", "Medulla oblongata", "Pons", "Midbrain", "Lingula of cerebellum", "Tonsil of cerebellum"],
    layer_id: "nervous",
    ref: "OpenStax A&P 2e, Ch. 13.2; NCBI NBK542179"
  },
  nervous_002: {
    location_en: "Largest superior region of the brain, divided by the longitudinal fissure into right and left hemispheres.",
    function_en: "Seat of conscious perception, language, reasoning, memory consolidation, and voluntary skeletal muscle initiation.",
    structure_ar: "سطح خارجي متعرج من تلافيف (Gyri) وأخاديد (Sulci) لزيادة المساحة السطحية، وينقسم كل نصف كرة إلى فصوص ويرتبطان بالجسم الثفني.",
    structure_en: "Folded cerebral cortex (gyri and sulci) over subcortical white matter and basal nuclei, linked across the midline by the corpus callosum.",
    substructures: [
      { ar: "القشرة المخية", en: "Cerebral cortex" },
      { ar: "النوى القاعدية", en: "Basal nuclei" },
      { ar: "الجسم الثفني", en: "Corpus callosum" }
    ],
    mesh_names: ["Superior frontal gyrus", "Middle frontal gyrus", "Superior parietal lobule", "Superior temporal gyrus (Lateral part)", "Lateral occipital gyrus (Middle occipital gyrus*)"],
    layer_id: "nervous",
    ref: "OpenStax A&P 2e, Ch. 13.2; NCBI NBK542179"
  },
  nervous_003: {
    location_en: "Anterior portion of each cerebral hemisphere, rostral to the central sulcus.",
    function_en: "Executive planning, decision making, working memory, expressive speech (Broca area), and primary voluntary motor output.",
    structure_ar: "يشمل التلفيف أمام المركزي (القشرة الحركية الأولية) وقشرة الفص الجبهي الأمامي وباحة بروكا للكلام.",
    structure_en: "Includes the precentral gyrus (primary motor cortex), premotor cortex, prefrontal association cortex, and Broca's speech area.",
    substructures: [
      { ar: "القشرة الحركية الأولية", en: "Primary motor cortex (Precentral gyrus)" },
      { ar: "القشرة الجبهية الأمامية", en: "Prefrontal cortex" }
    ],
    mesh_names: ["Superior frontal gyrus", "Middle frontal gyrus", "Opercular part of inferior frontal gyrus", "Triangular part of inferior frontal gyrus", "Orbital part of  inferior frontal gyrus"],
    layer_id: "nervous",
    ref: "OpenStax A&P 2e, Ch. 13.2"
  },
  nervous_004: {
    location_en: "Superior-posterior region of the cerebrum, between the central sulcus and parieto-occipital sulcus.",
    function_en: "Processes somatosensory input (touch, temperature, pain, proprioception) and spatial orientation.",
    structure_ar: "يحتوي على التلفيف خلف المركزي (القشرة الحسية الجسدية الأولية) والفصيصين الجداريين العلوي والسفلي.",
    structure_en: "Contains the postcentral gyrus (primary somatosensory cortex) and superior/inferior parietal association lobules.",
    substructures: [
      { ar: "القشرة الحسية الجسدية الأولية", en: "Primary somatosensory cortex" },
      { ar: "القشرة الترابطية الجدارية", en: "Parietal association cortex" }
    ],
    mesh_names: ["Superior parietal lobule", "Intraparietal sulcus", "Subparietal sulcus"],
    layer_id: "nervous",
    ref: "OpenStax A&P 2e, Ch. 13.2"
  },
  nervous_005: {
    location_en: "Inferolateral aspect of each cerebral hemisphere beneath the lateral sulcus.",
    function_en: "Processes auditory signals, language comprehension (Wernicke area), olfaction, and declarative memory (hippocampus).",
    structure_ar: "يضم التلافيف الصدغية العلوي والأوسط والسفلي، والقشرة السمعية الأولية، والحصين واللوزة الدماغية في عمقه.",
    structure_en: "Houses the primary auditory cortex, superior/middle/inferior temporal gyri, Wernicke's area, and deep limbic structures (hippocampus, amygdala).",
    substructures: [
      { ar: "القشرة السمعية الأولية", en: "Primary auditory cortex" },
      { ar: "الحصين (Hippocampus)", en: "Hippocampus" }
    ],
    mesh_names: ["Superior temporal gyrus (Lateral part)", "Middle temporal gyrus", "Inferior temporal gyrus", "Temporal pole"],
    layer_id: "nervous",
    ref: "OpenStax A&P 2e, Ch. 13.2"
  },
  nervous_006: {
    location_en: "Posterior pole of each cerebral hemisphere resting above the tentorium cerebelli.",
    function_en: "Receives and interprets visual stimuli (color, motion, orientation, depth perception).",
    structure_ar: "تتركز فيه القشرة البصرية الأولية على جانبي الثلم المهمازي (Calcarine sulcus) محاطة بباحات الترابط البصري.",
    structure_en: "Contains the primary visual cortex bordering the calcarine sulcus surrounded by visual association areas.",
    substructures: [{ ar: "القشرة البصرية الأولية", en: "Primary visual cortex (V1)" }],
    mesh_names: ["Occipital pole", "Lateral occipital gyrus (Middle occipital gyrus*)", "Superior occipital gyri", "Inferior occipital gyrus and sulcus*"],
    layer_id: "nervous",
    ref: "OpenStax A&P 2e, Ch. 13.2"
  },
  nervous_007: {
    location_en: "Posterior cranial fossa inferior to the occipital lobes and dorsal to the pons and medulla.",
    function_en: "Coordinates smooth, precise motor execution, posture, muscle tone, and vestibular balance.",
    structure_ar: "نصفا كرة مخيخيان متصلان بالدودة الوسطى (Vermis)، بقشرة رمادية دقيقة الطيات وشجرة حياة بيضاء داخلية (Arbor vitae).",
    structure_en: "Two cerebellar hemispheres joined by the midline vermis, with finely foliated cortex over branching internal white matter (arbor vitae).",
    substructures: [
      { ar: "نصفا الكرة المخيخيان", en: "Cerebellar hemispheres" },
      { ar: "السويقات المخيخية", en: "Cerebellar peduncles" }
    ],
    mesh_names: ["Lingula of cerebellum", "Tonsil of cerebellum", "Superior cerebellar peduncle"],
    layer_id: "nervous",
    ref: "OpenStax A&P 2e, Ch. 13.2"
  },
  nervous_008: {
    location_en: "Stalk connecting the diencephalon superiorly to the spinal cord inferiorly; composed of midbrain, pons, and medulla oblongata.",
    function_en: "Transmits ascending/descending tracts, houses nuclei of cranial nerves III–XII, and regulates heart rate, breathing, and consciousness.",
    structure_ar: "ثلاثة أقسام متتالية من أعلى لأسفل: الدماغ الأوسط، الجسر (Pons)، والنخاع المستطيل، وتحتوي على التكوين الشبكي.",
    structure_en: "Three continuous segments—midbrain, pons, and medulla oblongata—containing cranial nerve nuclei, autonomic centers, and the reticular formation.",
    substructures: [
      { ar: "الدماغ الأوسط (Midbrain)", en: "Midbrain" },
      { ar: "الجسر (Pons)", en: "Pons" },
      { ar: "النخاع المستطيل (Medulla)", en: "Medulla oblongata" }
    ],
    mesh_names: ["Midbrain", "Pons", "Medulla oblongata"],
    layer_id: "nervous",
    ref: "OpenStax A&P 2e, Ch. 13.2; NCBI NBK542179"
  },
  nervous_009: {
    location_en: "Most inferior segment of the brainstem, continuous with the spinal cord at the foramen magnum.",
    function_en: "Houses vital autonomic reflex centers regulating heart rate, blood pressure, respiration rhythm, swallowing, and coughing.",
    structure_ar: "يضم الأهرامات النخاعية (حيث تتصالب معظم الألياف الحركية) والزيتونة النخاعية ونوى الأعصاب القحفية السفلية.",
    structure_en: "Features ventral medullary pyramids (site of corticospinal decussation), olivary nuclei, and cardiovascular/respiratory rhythm centers.",
    substructures: [
      { ar: "الأهرامات النخاعية", en: "Medullary pyramids" },
      { ar: "المراكز القلبية والتنفسية", en: "Cardiovascular & respiratory centers" }
    ],
    mesh_names: ["Medulla oblongata", "Pyramid of medulla oblongata"],
    layer_id: "nervous",
    ref: "OpenStax A&P 2e, Ch. 13.2"
  },
  nervous_010: {
    location_en: "Cylindrical nerve cord inside the vertebral canal extending from the foramen magnum to L1–L2.",
    function_en: "Conducts sensory/motor nerve impulses between brain and body and executes rapid spinal reflex arcs.",
    structure_ar: "مادة رمادية مركزية على شكل حرف H (قرون أمامية وخلفية) تحيط بها مادة بيضاء من مسالك صاعدة وهابطة، وتخرج منها 31 زوجاً من الأعصاب الشوكية.",
    structure_en: "Central H-shaped gray matter (dorsal and ventral horns) surrounded by white matter columns, giving rise to 31 pairs of spinal nerves.",
    substructures: [
      { ar: "القرنان الأماميان والخلفيان", en: "Anterior & posterior gray horns" },
      { ar: "القناة المركزية", en: "Central canal" },
      { ar: "ذيل الفرس (Cauda equina)", en: "Cauda equina" }
    ],
    mesh_names: ["Central canal'", "Anterior horn of spinal cord", "Posterior horn of spinal cord", "Spinal dura"],
    layer_id: "nervous",
    ref: "OpenStax A&P 2e, Ch. 13.3; NCBI NBK542179"
  },
  nervous_011: {
    location_en: "Three concentric protective connective-tissue membranes enclosing the brain and spinal cord.",
    function_en: "Protect CNS tissue, anchor it inside skull/vertebral canal, form dural venous sinuses, and contain cerebrospinal fluid.",
    structure_ar: "من الخارج للداخل: الأم الجافية (Dura mater) السميكة، الأم العنكبوتية (Arachnoid mater)، والأم الحنون (Pia mater) الرقيقة الملتصقة بالنسيج العصبي.",
    structure_en: "From superficial to deep: tough fibrous dura mater, delicate arachnoid mater, and highly vascular pia mater adhering directly to neural tissue.",
    substructures: [
      { ar: "الأم الجافية (Dura mater)", en: "Dura mater" },
      { ar: "الأم العنكبوتية", en: "Arachnoid mater" },
      { ar: "الأم الحنون", en: "Pia mater" }
    ],
    mesh_names: ["Spinal dura", "Tentorium cerebelli"],
    layer_id: "nervous",
    ref: "OpenStax A&P 2e, Ch. 13.1"
  },
  nervous_012: {
    location_en: "Circulates within the brain ventricles, central canal, and subarachnoid space around brain and spinal cord.",
    function_en: "Cushions the brain against mechanical shock (buoyancy), removes metabolic waste, and maintains stable ionic composition.",
    structure_ar: "سائل شفاف عديم اللون تفرزه الضفائر المشيمية (Choroid plexuses) داخل البطينات الدماغية ويمتص إلى الجيوب الوريدية عبر الزغابات العنكبوتية.",
    structure_en: "Clear filtrate produced by choroid plexuses in the ventricles, circulating through the fourth ventricle and subarachnoid space before venous reabsorption.",
    substructures: [
      { ar: "البطين الرابع وقناة سيلفيوس", en: "Fourth ventricle & cerebral aqueduct" },
      { ar: "الحيز تحت العنكبوتي", en: "Subarachnoid space" }
    ],
    mesh_names: ["Aqueduct of midbrain", "Fourth ventricle"],
    layer_id: "nervous",
    ref: "OpenStax A&P 2e, Ch. 13.1"
  },
  nervous_013: {
    location_en: "12 pairs of cranial nerves emerging from the brain/brainstem and 31 pairs of spinal nerves emerging along the spinal cord.",
    function_en: "Relay somatic and visceral sensory input to the CNS and transmit motor/autonomic commands to muscles and glands.",
    structure_ar: "تشمل 12 زوجاً قحفياً (I–XII) مثل العصب الشمي والبصري والمبهم (الحائر)، و31 زوجاً شوكياً (8 عنقية، 12 صدرية، 5 قطنية، 5 عجزية، 1 عصعصي).",
    structure_en: "12 cranial nerve pairs (CN I–XII) and 31 spinal nerve pairs (8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal) forming plexuses such as brachial and lumbosacral.",
    substructures: [
      { ar: "الأعصاب القحفية (12 زوجاً)", en: "Cranial nerves (12 pairs)" },
      { ar: "الضفيرة العضدية والأعصاب الطرفية", en: "Brachial plexus & limb nerves" },
      { ar: "العصب الوركي", en: "Sciatic nerve" }
    ],
    mesh_names: ["Olfactory nerve (I)", "Optic nerve (II)", "Oculomotor nerve (III)", "Trigeminal nerve (V)", "Facial nerve (VII)", "Vagus nerve (X)", "Radial nerve", "Ulnar nerve", "Median nerve", "Femoral nerve", "Sciatic nerve"],
    layer_id: "nervous",
    ref: "OpenStax A&P 2e, Ch. 13.4"
  },
  nervous_014: {
    location_en: "Microscopic functional and supportive cells distributed throughout central and peripheral nervous tissue.",
    function_en: "Neurons generate and conduct action potentials across synapses; glial cells myelinate axons, nourish neurons, and maintain blood-brain barrier.",
    structure_ar: "يتكون العصبون من جسم الخلية والتشعبات الشجيرية والمحور الأسطواني؛ بينما تشمل الخلايا الدبقية الخلايا النجمية والدبقية قليلة التغصن وخلايا شوان.",
    structure_en: "Neurons possess a soma, dendrites, and axon; neuroglia include astrocytes, oligodendrocytes, microglia, ependymal cells (CNS), and Schwann/satellite cells (PNS).",
    substructures: [
      { ar: "جسم العصبون والتشعبات والمحور", en: "Soma, Dendrites & Axon" },
      { ar: "خلايا شوان والدبقية قليلة التغصن", en: "Schwann cells & Oligodendrocytes" }
    ],
    layer_id: "nervous",
    ref: "OpenStax A&P 2e, Ch. 12.2"
  },
  nervous_015: {
    location_en: "Visceral motor division spanning brainstem nuclei, thoracolumbar/craniosacral cord segments, and autonomic ganglia.",
    function_en: "Involuntarily regulates cardiac output, smooth muscle tone, digestion, airway caliber, and exocrine/endocrine secretion via dual sympathetic/parasympathetic control.",
    structure_ar: "ينقسم إلى فرعين متكاملين غالباً متضادي التأثير: الجهاز الودي (السمبثاوي لحالات الطوارئ) ونظير الودي (الباراسمبثاوي للراحة والهضم).",
    structure_en: "Divided into the sympathetic ('fight-or-flight', thoracolumbar) and parasympathetic ('rest-and-digest', craniosacral including Vagus nerve X) divisions.",
    substructures: [
      { ar: "الجهاز العصبي الودي (Sympathetic)", en: "Sympathetic division" },
      { ar: "نظير الودي (Parasympathetic)", en: "Parasympathetic division" }
    ],
    mesh_names: ["Vagus nerve (X)"],
    layer_id: "nervous",
    ref: "OpenStax A&P 2e, Ch. 15"
  },

  // === ENDOCRINE ===
  endocrine_001: {
    location_en: "Ventral region of the diencephalon beneath the thalamus, connected to the pituitary by the infundibulum.",
    function_en: "Master integrator linking the nervous and endocrine systems; regulates body temperature, hunger, thirst, circadian rhythms, and pituitary hormone release.",
    structure_ar: "مجموعة نوى عصبية صماء تفرز هرمونات مُحرِّرة ومُثبِّطة تنظم الفص الأمامي للنخامية، وتصنع الأوكسيتوسين وADH المنقولين للفص الخلفي.",
    structure_en: "Collection of neurosecretory nuclei releasing hypophysiotropic factors via the hypophyseal portal system and synthesizing oxytocin and ADH.",
    substructures: [
      { ar: "النوى تحت المهادية", en: "Hypothalamic neurosecretory nuclei" },
      { ar: "القمع النخامي (Infundibulum)", en: "Infundibulum (Pituitary stalk)" }
    ],
    mesh_names: ["Hypothalamus"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 17.3"
  },
  endocrine_002: {
    location_en: "Pea-sized gland nestled inside the sella turcica of the sphenoid bone at the skull base.",
    function_en: "Secretes master tropic hormones governing growth, thyroid activity, adrenal cortex, gonads, lactation, and water balance.",
    structure_ar: "تتكون من فصين رئيسيين مختلفي المنشأ: الفص الأمامي الغدي (Adenohypophysis) والفص الخلفي العصبي (Neurohypophysis).",
    structure_en: "Comprises two functionally distinct lobes: the glandular anterior pituitary (adenohypophysis) and neural posterior pituitary (neurohypophysis).",
    substructures: [
      { ar: "الفص الأمامي الغدي", en: "Anterior pituitary (Adenohypophysis)" },
      { ar: "الفص الخلفي العصبي", en: "Posterior pituitary (Neurohypophysis)" }
    ],
    mesh_names: ["Adenohypophysis", "Neurohypophysis"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 17.3"
  },
  endocrine_003: {
    location_en: "Anterior glandular lobe of the pituitary gland inside the sella turcica.",
    function_en: "Synthesizes and secretes GH, TSH, ACTH, FSH, LH, and Prolactin under hypothalamic releasing/inhibiting control.",
    structure_ar: "نسيج ظهاري غدي غني بأنواع متعددة من الخلايا المفرزة للهرمونات، تغذيه شبكة الأوعية البابية النخامية.",
    structure_en: "Epithelial endocrine tissue containing somatotropes, thyrotropes, corticotropes, gonadotropes, and lactotropes supplied by the hypophyseal portal plexus.",
    substructures: [{ ar: "الجزء القاصي والحدبي", en: "Pars distalis & pars tuberalis" }],
    mesh_names: ["Adenohypophysis"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 17.3"
  },
  endocrine_004: {
    location_en: "Posterior neural lobe of the pituitary connected directly to hypothalamic axons.",
    function_en: "Stores and releases Antidiuretic Hormone (ADH / vasopressin) and Oxytocin synthesized in the hypothalamus.",
    structure_ar: "امتداد لألياف عصبية محورها من تحت المهاد (السبيل تحت المهادي النخامي) مدعومة بخلايا نخاعية دبقية.",
    structure_en: "Composed of unmyelinated axon terminals from supraoptic and paraventricular hypothalamic nuclei supported by pituicytes.",
    substructures: [{ ar: "أجسام هيرنغ العصبية الإفرازية", en: "Herring bodies (neurosecretory terminals)" }],
    mesh_names: ["Neurohypophysis"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 17.3"
  },
  endocrine_005: {
    location_en: "Small pinecone-shaped gland located along the posterior roof of the third ventricle in the epithalamus.",
    function_en: "Secretes melatonin in response to darkness to entrain the sleep-wake circadian cycle.",
    structure_ar: "تحتوي على خلايا صنوبرية مفرزة للميلاتونين (Pinealocytes) تتلقى إشارات ضوئية غير مباشرة من الشبكية.",
    structure_en: "Contains secretory pinealocytes and glial cells regulated by retinohypothalamic light input via the superior cervical ganglia.",
    substructures: [{ ar: "الخلايا الصنوبرية", en: "Pinealocytes" }],
    mesh_names: ["Pineal gland"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 17.7"
  },
  endocrine_006: {
    location_en: "Butterfly-shaped gland in the anterior neck wrapping the anterolateral trachea just below the larynx.",
    function_en: "Produces thyroxine (T4) and triiodothyronine (T3) to set basal metabolic rate, plus calcitonin to lower blood calcium.",
    structure_ar: "فصان أيمن وأيسر يصل بينهما برزخ، وتحتوي حويصلات درقية مملوءة بالغرواني وخلايا مجاورة للحويصلات (C-cells).",
    structure_en: "Right and left lateral lobes joined by a midline isthmus; composed of colloid-filled thyroid follicles and parafollicular C cells.",
    substructures: [
      { ar: "الفصان الأيمن والأيسر والبرزخ", en: "Right/left lobes & isthmus" },
      { ar: "الحويصلات الدرقية", en: "Thyroid follicles" }
    ],
    mesh_names: ["Thyroid gland"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 17.4"
  },
  endocrine_007: {
    location_en: "Usually four small ovoid glands embedded on the posterior surface of the thyroid lobes.",
    function_en: "Secrete Parathyroid Hormone (PTH), the primary regulator raising blood calcium levels via bone, kidney, and vitamin D activation.",
    structure_ar: "تضم الخلايا الرئيسية (Chief cells) المفرزة لهرمون PTH والخلايا الحمضية (Oxyphil cells) محاطة بمحفظة رقيقة.",
    structure_en: "Two superior and two inferior glands composed mainly of PTH-secreting chief (principal) cells and oxyphil cells.",
    substructures: [
      { ar: "جارات الدرقية العلوية (2)", en: "Superior parathyroid glands" },
      { ar: "جارات الدرقية السفلية (2)", en: "Inferior parathyroid glands" }
    ],
    mesh_names: ["Superior parathyroid gland", "Inferior parathyroid gland"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 17.5"
  },
  endocrine_008: {
    location_en: "Paired retroperitoneal glands perched atop the superior poles of the right and left kidneys.",
    function_en: "Coordinate short-term and long-term stress responses, sodium/potassium homeostasis, blood pressure, and glucose metabolism.",
    structure_ar: "تتألف كل غدة كظرية من طبقة خارجية غدية هي القشرة (80–90%) ولب داخلي عصبي الإفراز هو النخاع.",
    structure_en: "Dual endocrine organs formed by an outer steroid-producing cortex and an inner catecholamine-secreting medulla.",
    substructures: [
      { ar: "قشرة الكظر", en: "Adrenal cortex" },
      { ar: "نخاع الكظر", en: "Adrenal medulla" }
    ],
    mesh_names: ["Suprarenal gland"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 17.6"
  },
  endocrine_009: {
    location_en: "Outer three-zone cortex and central neuroendocrine medulla within each adrenal (suprarenal) gland.",
    function_en: "Cortex secretes aldosterone, cortisol, and adrenal androgens; medulla secretes epinephrine and norepinephrine during sympathetic activation.",
    structure_ar: "القشرة مقسمة لثلاث مناطق: الكبيبية (الأملاح)، الحزمية (الكورتيزول)، والشبكية (الأندروجينات)، والنخاع يضم خلايا الكرومافين.",
    structure_en: "Cortex comprises zona glomerulosa, zona fasciculata, and zona reticularis; medulla houses sympathetic chromaffin cells.",
    substructures: [
      { ar: "المناطق القشرية الثلاث", en: "Zona glomerulosa, fasciculata & reticularis" },
      { ar: "خلايا الكرومافين بالنخاع", en: "Medullary chromaffin cells" }
    ],
    mesh_names: ["Suprarenal gland"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 17.6"
  },
  endocrine_010: {
    location_en: "Microscopic endocrine cell clusters (Islets of Langerhans) scattered throughout the pancreas.",
    function_en: "Maintain blood glucose homeostasis via insulin (beta cells), glucagon (alpha cells), and somatostatin (delta cells).",
    structure_ar: "تجمعات وعائية من أربعة أنواع خلوية رئيسية أبرزها خلايا ألفا (تفرز الجلوكاجون) وخلايا بيتا (تفرز الإنسولين).",
    structure_en: "Highly vascularized endocrine islands embedded within exocrine pancreatic acini, composed primarily of alpha, beta, delta, and PP cells.",
    substructures: [
      { ar: "خلايا بيتا (الإنسولين)", en: "Beta cells (Insulin)" },
      { ar: "خلايا ألفا (الجلوكاجون)", en: "Alpha cells (Glucagon)" }
    ],
    mesh_names: ["Pancreas"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 17.9"
  },
  endocrine_011: {
    location_en: "Ovaries within the female pelvic cavity; testes suspended in the male scrotum.",
    function_en: "Produce haploid gametes (ova and sperm) and steroid sex hormones (estrogens, progesterone, and testosterone).",
    structure_ar: "غدد تناسلية مختلطة الوظيفة؛ تنتج الأمشاج في المبيضين أو الأنابيب المنوية بالخصيتين وتفرز الهرمونات في الدم.",
    structure_en: "Dual exocrine (gametogenic) and endocrine organs regulated by hypothalamic GnRH and pituitary FSH/LH.",
    substructures: [
      { ar: "المبيضان (الأنثى)", en: "Ovaries (Female)" },
      { ar: "الخصيتان (الذكر)", en: "Testes (Male)" }
    ],
    mesh_names: ["Testis"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 17.8 & 27"
  },

  // === CARDIOVASCULAR ===
  cardiovascular_001: {
    location_en: "Hollow muscular organ in the middle mediastinum between the lungs, tilted obliquely toward the left.",
    function_en: "Pumps deoxygenated blood through the pulmonary circuit and oxygenated blood throughout the systemic circuit.",
    structure_ar: "أربع حجرات (أذينان وبطينان) تحيط بها أغشية التامور (Pericardium)، ويتألف جداره من الشغاف وعضلة القلب والنخاب.",
    structure_en: "Four-chambered muscular pump enclosed in the pericardial sac, with three wall layers: epicardium, myocardium, and endocardium.",
    substructures: [
      { ar: "الحجرات الأربع", en: "Four cardiac chambers" },
      { ar: "الصمامات وجهاز التوصيل القلبي", en: "Heart valves & conduction system" }
    ],
    layer_id: "cardiovascular",
    ref: "OpenStax A&P 2e, Ch. 19.1"
  },
  cardiovascular_002: {
    location_en: "Superior right chamber of the heart.",
    function_en: "Receives systemic venous blood from the superior/inferior venae cavae and coronary sinus, then delivers it through the tricuspid valve.",
    structure_ar: "جدار رقيق نسبياً يحوي العضلات المشطية والعقدة الجيب-أذينية (SA node) صانع خطو القلب الطبيعي.",
    structure_en: "Thin-walled chamber containing pectinate muscles, the fossa ovalis, and the sinoatrial (SA) pacemaker node.",
    substructures: [{ ar: "العقدة الجيب أذينية (SA Node)", en: "Sinoatrial (SA) node" }],
    layer_id: "cardiovascular",
    ref: "OpenStax A&P 2e, Ch. 19.1"
  },
  cardiovascular_003: {
    location_en: "Inferior anterior-right chamber forming most of the anterior surface of the heart.",
    function_en: "Pumps deoxygenated venous blood past the pulmonary valve into the pulmonary trunk toward the lungs.",
    structure_ar: "جدار عضلي متوسط السماكة يحوي الترابيق اللحمية والعضلات الحليمية والحبال الوترية المرتبطة بالصمام ثلاثي الشرفات.",
    structure_en: "Crescent-shaped muscular chamber containing trabeculae carneae, papillary muscles, and chordae tendineae.",
    substructures: [{ ar: "القمع الرئوي والصمام ثلاثي الشرفات", en: "Conus arteriosus & papillary muscles" }],
    layer_id: "cardiovascular",
    ref: "OpenStax A&P 2e, Ch. 19.1"
  },
  cardiovascular_004: {
    location_en: "Superior posterior-left chamber of the heart.",
    function_en: "Receives oxygenated blood returning from the lungs via four pulmonary veins and pumps it into the left ventricle.",
    structure_ar: "تجويف أملس الجدار يستقبل الأوردة الرئوية الأربعة (اثنين من كل رئة) ويفتح على البطين الأيسر بالصمام الميترالي.",
    structure_en: "Smooth-walled posterior chamber receiving four pulmonary veins and emptying through the mitral (bicuspid) valve.",
    substructures: [{ ar: "الأذينة اليسرى والفتحات الرئوية", en: "Left auricle & pulmonary vein ostia" }],
    layer_id: "cardiovascular",
    ref: "OpenStax A&P 2e, Ch. 19.1"
  },
  cardiovascular_005: {
    location_en: "Inferior left chamber forming the apex of the heart; possesses a myocardium ~3× thicker than the right ventricle.",
    function_en: "Generates high systemic systolic pressure to eject oxygenated blood through the aortic valve into the aorta.",
    structure_ar: "جدار عضلي سميك جداً للتغلب على مقاومة الدورة الجهازية الطويلة، ويحوي عضلتين حليميتين كبيرتين.",
    structure_en: "Conical thick-walled chamber generating high systemic arterial pressure via concentric myocardial contraction.",
    substructures: [{ ar: "قمة القلب وجدار البطين السميك", en: "Cardiac apex & thick myocardium" }],
    layer_id: "cardiovascular",
    ref: "OpenStax A&P 2e, Ch. 19.1"
  },
  cardiovascular_006: {
    location_en: "Located at the atrioventricular orifices (tricuspid, mitral) and ventricular outflow tracts (pulmonary, aortic).",
    function_en: "Ensure strictly unidirectional blood flow through the heart by opening and closing passively with pressure gradients.",
    structure_ar: "صمامان أذينيان بطينيان (ثلاثي الشرفات والميترالي) مدعمان بحبال وترية، وصمامان هلاليان (الرئوي والأبهري) بثلاث شرفات هلالية.",
    structure_en: "Two atrioventricular valves anchored by chordae tendineae and two tricuspid semilunar valves situated within fibrous cardiac rings.",
    substructures: [
      { ar: "ثلاثي الشرفات والتاجي (الميترالي)", en: "Tricuspid & Mitral (AV) valves" },
      { ar: "الرئوي والأبهري (الهلاليان)", en: "Pulmonary & Aortic semilunar valves" }
    ],
    layer_id: "cardiovascular",
    ref: "OpenStax A&P 2e, Ch. 19.1"
  },
  cardiovascular_007: {
    location_en: "Muscular and membranous partition separating the right and left sides of the heart.",
    function_en: "Prevents mixing of deoxygenated blood (right) and oxygenated blood (left) while housing bundle branches of the conduction system.",
    structure_ar: "يشمل الحاجز بين الأذينين (يضم الحفرة البيضية) والحاجز بين البطينين (جزء غشائي علوي وجزء عضلي سميك).",
    structure_en: "Comprises the thin interatrial septum and the thick interventricular septum (membranous and muscular parts).",
    substructures: [
      { ar: "الحاجز بين الأذينين", en: "Interatrial septum" },
      { ar: "الحاجز بين البطينين", en: "Interventricular septum" }
    ],
    layer_id: "cardiovascular",
    ref: "OpenStax A&P 2e, Ch. 19.1"
  },
  cardiovascular_008: {
    location_en: "Largest elastic artery in the body, arising from the left ventricle and descending through thorax and abdomen to L4.",
    function_en: "Distributes oxygenated blood to every systemic region and smooths pulsatile blood flow via elastic recoil.",
    structure_ar: "جدار غني بالصفائح المرنة؛ ينقسم إلى الأبهر الصاعد، وقوس الأبهر (تخرج منه شرايين الرأس والذراعين)، والأبهر الصدري، والأبهر البطني.",
    structure_en: "Thick elastic-walled vessel divided into ascending aorta, aortic arch (brachiocephalic, left common carotid, left subclavian), thoracic aorta, and abdominal aorta.",
    substructures: [
      { ar: "الأبهر الصاعد وقوس الأبهر", en: "Ascending aorta & Aortic arch" },
      { ar: "الأبهر الصدري والبطني", en: "Thoracic & Abdominal aorta" }
    ],
    layer_id: "vessels",
    ref: "OpenStax A&P 2e, Ch. 20.5"
  },
  cardiovascular_009: {
    location_en: "Distributed throughout all organs and tissues of the body.",
    function_en: "Arteries carry blood away from the heart under higher pressure; veins return blood back to the heart aided by one-way venous valves.",
    structure_ar: "ثلاث غلالات: الغلالة الباطنة الطلائية، الغلالة الوسطى العضلية-المرنة (أسمك في الشرايين)، والغلالة البرانية الليفية.",
    structure_en: "Three concentric tunics (tunica intima, media, externa); arteries feature thicker muscular/elastic media while veins contain thinner walls and venous valves.",
    substructures: [
      { ar: "الشرايين المرنة والعضلية", en: "Elastic & muscular arteries" },
      { ar: "الأوردة والصمامات الوريدية", en: "Veins & venous valves" }
    ],
    layer_id: "vessels",
    ref: "OpenStax A&P 2e, Ch. 20.1"
  },
  cardiovascular_010: {
    location_en: "Microscopic vascular beds linking terminal arterioles to postcapillary venules inside nearly all body tissues.",
    function_en: "Primary site of O2/CO2 gas exchange, nutrient delivery, hormone transfer, and waste diffusion between blood and interstitial fluid.",
    structure_ar: "جدار رقيق من طبقة واحدة من الخلايا البطانية وغشاء قاعدي فقط؛ وتصنف إلى متصلة ومنفذة وجيوب دموية.",
    structure_en: "Single layer of endothelial cells on a basement membrane; classified into continuous, fenestrated, and sinusoidal capillaries.",
    substructures: [
      { ar: "الشعيرات المتصلة والمنفذة", en: "Continuous & fenestrated capillaries" },
      { ar: "الجيوب الدموية", en: "Sinusoids" }
    ],
    layer_id: "vessels",
    ref: "OpenStax A&P 2e, Ch. 20.1"
  },
  cardiovascular_011: {
    location_en: "Specialized fluid connective tissue circulating continuously inside the heart and blood vessels.",
    function_en: "Transports gases, nutrients, hormones, and heat; regulates pH and osmotic pressure; defends against infection and mediates clotting.",
    structure_ar: "يتكون من البلازما السائلة (~55% من الحجم) والعناصر الخلوية المتشكلة (~45%: كريات حمراء وبيضاء وصفائح دموية).",
    structure_en: "Liquid extracellular matrix called plasma (~55%) suspending formed elements (~45%: erythrocytes, leukocytes, and platelets).",
    substructures: [
      { ar: "البلازما (Plasma)", en: "Plasma" },
      { ar: "العناصر المتشكلة", en: "Formed elements" }
    ],
    layer_id: "cardiovascular",
    ref: "OpenStax A&P 2e, Ch. 18.1"
  },
  cardiovascular_012: {
    location_en: "Circulate in blood (~4.5–5.5 million/µL); produced in red bone marrow.",
    function_en: "Transport nearly all oxygen bound to hemoglobin (oxyhemoglobin) and assist in CO2 buffering and transport.",
    structure_ar: "أقراص مقعرة الوجهين عديمة النواة عند النضج، مملوءة ببروتين الهيموجلوبين الحاوي على الحديد، ومرنة للمرور في أضيق الشعيرات.",
    structure_en: "Biconcave anucleate discs packed with iron-containing hemoglobin, maximizing surface-to-volume ratio for gas diffusion.",
    substructures: [{ ar: "الهيموجلوبين", en: "Hemoglobin molecules" }],
    layer_id: "cardiovascular",
    ref: "OpenStax A&P 2e, Ch. 18.3"
  },
  cardiovascular_013: {
    location_en: "Circulate in blood and migrate into lymphatic and peripheral tissues.",
    function_en: "Defend the body against bacteria, viruses, parasites, toxins, and abnormal cells via phagocytosis and adaptive immunity.",
    structure_ar: "خلايا منواة تنقسم إلى محببة (متعادلة، حامضية، قاعدية) وغير محببة (خلايا ليمفاوية T و B ووحيدات نواة).",
    structure_en: "Nucleated immune cells divided into granulocytes (neutrophils, eosinophils, basophils) and agranulocytes (lymphocytes and monocytes).",
    substructures: [
      { ar: "الخلايا المحببة", en: "Granulocytes" },
      { ar: "الخلايا الليمفاوية ووحيدات النواة", en: "Lymphocytes & Monocytes" }
    ],
    layer_id: "cardiovascular",
    ref: "OpenStax A&P 2e, Ch. 18.4"
  },
  cardiovascular_014: {
    location_en: "Small discoid cytoplasmic fragments circulating in plasma (150,000–400,000/µL).",
    function_en: "Aggregate at vascular injury sites to form a temporary platelet plug and release clotting factors for hemostasis.",
    structure_ar: "شظايا خلوية عديمة النواة تنشأ من تفتت الخلايا العملاقة لنخاع العظم (Megakaryocytes) وتحتوي حبيبات مخثرة.",
    structure_en: "Anucleate membrane-bound cytoplasmic fragments budded from bone marrow megakaryocytes.",
    substructures: [{ ar: "حبيبات ألفا والدلتا", en: "Alpha & dense granules" }],
    layer_id: "cardiovascular",
    ref: "OpenStax A&P 2e, Ch. 18.5"
  },

  // === LYMPHATIC & IMMUNE ===
  lymphatic_immune_001: {
    location_en: "Blind-ended lymphatic capillaries in interstitial spaces merging into collecting vessels, trunks, and thoracic/right ducts.",
    function_en: "Drain excess interstitial fluid (~3 L/day) as lymph, absorb chylomicrons from intestinal lacteals, and return fluid to subclavian veins.",
    structure_ar: "أوعية رقيقة الجدران مزودة بصمامات هلالية دقيقة لضمان سريان الليمف في اتجاه واحد نحو الوريدين تحت الترقويين.",
    structure_en: "Thin-walled valved conduits beginning as overlapping endothelial minivalves in interstitial tissue and draining via the thoracic duct and right lymphatic duct.",
    substructures: [
      { ar: "الشعيرات الليمفاوية والخملات اللبنية", en: "Lymphatic capillaries & lacteals" },
      { ar: "القناة الصدرية", en: "Thoracic duct" }
    ],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 21.1"
  },
  lymphatic_immune_002: {
    location_en: "Bean-shaped capsules clustered along lymphatic pathways in the cervical, axillary, inguinal, thoracic, and abdominal regions.",
    function_en: "Filter lymph of pathogens/debris via macrophages and serve as activation hubs for B and T lymphocytes.",
    structure_ar: "تحاط بمحفظة ليفية وترسل حواجز للداخل؛ وتنقسم إلى قشرة خارجية تحوي جريبات لمفاوية ونخاع داخلي يحتوي حبالاً وجيوباً لمفاوية.",
    structure_en: "Fibrous capsule enclosing an outer cortex (lymphoid follicles with B-cells), paracortex (T-cells), and inner medulla with medullary sinuses.",
    substructures: [
      { ar: "القشرة والجريبات الليمفاوية", en: "Cortex & lymphoid follicles" },
      { ar: "النخاع والجيوب الليمفاوية", en: "Medulla & sinuses" }
    ],
    mesh_names: ["Inferior diaphragmatic nodes"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 21.1"
  },
  lymphatic_immune_003: {
    location_en: "Left upper abdominal quadrant tucked beneath the diaphragm and lateral to the stomach.",
    function_en: "Monitors bloodborne antigens (white pulp), recycles aged erythrocytes/platelets (red pulp), and stores blood/platelets.",
    structure_ar: "أكبر عضو لمفاوي في الجسم؛ يتكون نسيجه من اللب الأبيض (تجمعات ليمفاوية مناعية) واللب الأحمر (جيوب دموية وبلعميات كبيرة).",
    structure_en: "Largest secondary lymphoid organ, organized internally into immunological white pulp (periarteriolar lymphoid sheaths) and blood-filtering red pulp.",
    substructures: [
      { ar: "اللب الأبيض", en: "White pulp" },
      { ar: "اللب الأحمر", en: "Red pulp" }
    ],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 21.1"
  },
  lymphatic_immune_004: {
    location_en: "Superior anterior mediastinum posterior to the sternum and anterior to the great vessels.",
    function_en: "Primary lymphoid organ where precursor T-cells mature and gain immunocompetence and self-tolerance.",
    structure_ar: "غدة ثنائية الفص تتكون من قشرة ونخاع وتفرز هرمون الثيموسين؛ تبلغ ذروة نشاطها في الطفولة ثم تضمر تدريجياً بعد البلوغ.",
    structure_en: "Bilobed primary lymphoid organ partitioned into lobules with cortical and medullary zones, secreting thymic hormones (thymosins).",
    substructures: [
      { ar: "الفصان الأيمن والأيسر", en: "Right & left thymic lobes" },
      { ar: "جسيمات هاسال", en: "Hassall's corpuscles" }
    ],
    mesh_names: ["Left lobe of thymus"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 21.1"
  },
  lymphatic_immune_005: {
    location_en: "Ring of mucosa-associated lymphoid tissue encircling the entrance to the pharynx (palatine, pharyngeal, lingual).",
    function_en: "Traps and initiates immune responses against inhaled or ingested bacteria and viruses.",
    structure_ar: "أنسجة لمفاوية غير محفظة تغطيها خبايا طلائية عميقة لالتقاط المستضدات وتحفيز الخلايا الليمفاوية.",
    structure_en: "Partially encapsulated lymphoid tissue featuring deep epithelial crypts that sample inhaled and ingested antigens (Waldeyer's ring).",
    substructures: [
      { ar: "اللوزتان الحنكيتان", en: "Palatine tonsils" },
      { ar: "اللحمية (اللوزة البلعومية)", en: "Pharyngeal tonsil (Adenoid)" }
    ],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 21.1"
  },
  lymphatic_immune_006: {
    location_en: "Spongy cavities of flat/irregular bones and proximal epiphyses of long bones (red marrow).",
    function_en: "Site of hematopoiesis (producing all red/white blood cells and platelets) and maturation of B lymphocytes.",
    structure_ar: "نسيج شبكي وعائي غني بالخلايا الجذعية المكونة للدم (Hematopoietic stem cells) في النخاع الأحمر، ونسيج دهني في النخاع الأصفر.",
    structure_en: "Vascularized reticular connective tissue housing hematopoietic stem cells (red marrow) and adipocytes (yellow marrow).",
    substructures: [
      { ar: "نخاع العظم الأحمر", en: "Red bone marrow" },
      { ar: "نخاع العظم الأصفر", en: "Yellow bone marrow" }
    ],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 18.2 & 21.1"
  },

  // === RESPIRATORY ===
  respiratory_001: {
    location_en: "External facial prominence and internal nasal cavity divided by the nasal septum.",
    function_en: "Filters, warms, and humidifies inspired air; houses olfactory epithelium; serves as vocal resonance chamber.",
    structure_ar: "هيكل عظمي غضروفي مقسوم بالحاجز الأنفي، ويضم ثلاث قرينات أنفية (Conchae) مغطاة بغشاء مخاطي مهدب وعائي.",
    structure_en: "Osteocartilaginous cavity divided by the nasal septum, containing superior, middle, and inferior conchae lined by pseudostratified ciliated respiratory mucosa.",
    substructures: [
      { ar: "الحاجز والقرينات الأنفية", en: "Nasal septum & conchae" },
      { ar: "الظهارة الشمية", en: "Olfactory mucosa" }
    ],
    mesh_names: ["Mucosa of nasal cavity", "Nasal septal cartilage", "Major alar cartilage", "Nasal bone"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 22.1"
  },
  respiratory_002: {
    location_en: "Air-filled cavities inside the frontal, sphenoid, ethmoid, and maxillary skull bones.",
    function_en: "Lighten the skull weight, produce mucus draining into the nasal cavity, and provide vocal resonance.",
    structure_ar: "أربعة أزواج من الجيوب (الجبهي، الفكي، الوتدي، والغربالي) مبطنة بغشاء مخاطي مهدب متصل بالتجويف الأنفي.",
    structure_en: "Four paired mucosa-lined cavities (frontal, maxillary, sphenoidal, ethmoidal) communicating with the nasal meatuses.",
    substructures: [
      { ar: "الجيب الجبهي والوتدي", en: "Frontal & sphenoidal sinuses" },
      { ar: "الخلايا الغربالية والجيب الفكي", en: "Ethmoidal cells & maxillary sinus" }
    ],
    mesh_names: ["Sinus of frontal bone", "Sinus of sphenoid bone", "Anterior cells of ethmoid bone", "Middle cells of ethmoid bone", "Posterior cells of ethmoid bone"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 22.1"
  },
  respiratory_003: {
    location_en: "Muscular funnel posterior to the nasal cavity, oral cavity, and larynx.",
    function_en: "Conducts air from nasal cavity to larynx and propels food boluses from mouth to esophagus.",
    structure_ar: "ينقسم تشريحياً إلى ثلاث مناطق: البلعوم الأنفي، البلعوم الفموي، والبلعوم الحنجري.",
    structure_en: "Subdivided into three regions: nasopharynx (respiratory), oropharynx, and laryngopharynx (shared respiratory/digestive).",
    substructures: [
      { ar: "البلعوم الأنفي", en: "Nasopharynx" },
      { ar: "البلعوم الفموي", en: "Oropharynx" },
      { ar: "البلعوم الحنجري", en: "Laryngopharynx" }
    ],
    mesh_names: ["Nasopharynx", "Oropharynx", "Laryngopharynx", "Pharynx"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 22.1"
  },
  respiratory_004: {
    location_en: "Anterior neck between the pharynx/hyoid bone superiorly and the trachea inferiorly (C3–C6).",
    function_en: "Maintains an open airway, prevents food aspiration during swallowing, and produces voice via vocal fold vibration.",
    structure_ar: "إطار من تسعة غضاريف (الدرقي، الحلقي، لسان المزمار المفردة؛ والطرجهالي والقريني والإسفيني المزدوجة) تحوي الأحبال الصوتية.",
    structure_en: "Cartilaginous framework of 9 cartilages (thyroid, cricoid, epiglottis, paired arytenoids, corniculates, cuneiforms) housing true vocal cords.",
    substructures: [
      { ar: "الأحبال الصوتية", en: "Vocal folds" },
      { ar: "الغضروف الدرقي والحلقي", en: "Thyroid & cricoid cartilages" }
    ],
    mesh_names: ["Thyroid cartilage", "Cricoid cartilage", "Arytenoid cartilage", "Corniculate cartilage", "Epiglottis"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 22.1"
  },
  respiratory_005: {
    location_en: "Leaf-shaped elastic cartilage projecting superiorly behind the tongue root at the laryngeal inlet.",
    function_en: "Folds posteriorly over the glottis during swallowing to divert food and liquids toward the esophagus.",
    structure_ar: "صفيحة مرنة من الغضروف المرن مغطاة بغشاء مخاطي غير متقرن.",
    structure_en: "Flexible spoon-shaped plate of elastic cartilage attached anteriorly to the thyroid cartilage.",
    substructures: [{ ar: "السويقة والصفيحة المرنة", en: "Stalk & elastic lamina" }],
    mesh_names: ["Epiglottis"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 22.1"
  },
  respiratory_006: {
    location_en: "Fibromuscular tube extending from the cricoid cartilage (C6) down into the mediastinum to the carina (T4–T5).",
    function_en: "Conducts air continuously between the larynx and primary bronchi while clearing inhaled particles via the mucociliary escalator.",
    structure_ar: "مدعمة بـ 16–20 حلقة غضروفية زجاجية على شكل حرف C تمنع انخماصها مع جدار خلفي مرن يتيح تمدد المريء.",
    structure_en: "Reinforced by 16–20 C-shaped hyaline cartilage rings bridged posteriorly by the trachealis smooth muscle, lined by ciliated pseudostratified epithelium.",
    substructures: [
      { ar: "الحلقات الغضروفية C", en: "C-shaped tracheal cartilages" },
      { ar: "الجؤجؤ (Carina)", en: "Tracheal carina" }
    ],
    mesh_names: ["Trachea"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 22.1"
  },
  respiratory_007: {
    location_en: "Branching bronchial tree extending from the tracheal bifurcation into all lobes and lobules of both lungs.",
    function_en: "Distributes inspired air evenly and regulates airflow resistance via smooth muscle bronchoconstriction/bronchodilation.",
    structure_ar: "شعبة رئيسية يمنى (أعرض وأقصر وأكثر عمودية) ويسرى، تتفرع لشعب فصية ثم قطعية ثم شعيبات دقيقة خالية من الغضاريف.",
    structure_en: "Right and left main bronchi dividing into lobar, segmental bronchi, and cartilage-free smooth-muscle-walled terminal/respiratory bronchioles.",
    substructures: [
      { ar: "الشعبتان الرئيسيتان اليمنى واليسرى", en: "Right & left main bronchi" },
      { ar: "الشعب الفصية والقطعية", en: "Lobar & segmental bronchi" }
    ],
    mesh_names: ["Right main bronchus", "Left main bronchus", "Right superior lobar bronchus", "Middle lobar bronchus", "Right inferior lobar bronchus", "Left superior lobar bronchus", "Left inferior lobar bronchus"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 22.1"
  },
  respiratory_008: {
    location_en: "Microscopic grape-like air sacs clustering at the ends of alveolar ducts (~300–480 million per adult lung).",
    function_en: "Site of external gas exchange: O2 diffuses across the respiratory membrane into pulmonary capillaries while CO2 diffuses out.",
    structure_ar: "جدار رقيق جداً (~0.5 ميكرومتر) من خلايا سنخية نمط I للانتشار ونمط II المفرزة لمادة السورفاكتانت، وبلعميات سنخية.",
    structure_en: "Thin-walled sacs formed by squamous type I alveolar cells, surfactant-secreting type II cells, and alveolar macrophages.",
    substructures: [
      { ar: "الغشاء التنفسي", en: "Respiratory membrane" },
      { ar: "خلايا النمط I والنمط II", en: "Type I & II pneumocytes" }
    ],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 22.1"
  },
  respiratory_009: {
    location_en: "Occupies the right pleural cavity inside the right hemithorax above the right hemidiaphragm.",
    function_en: "Oxygenates venous blood arriving via the right pulmonary artery and expels CO2 during expiration.",
    structure_ar: "أوسع وأقصر قليلاً من اليسرى (لارتفاع الكبد أسفلها)، وتنقسم بشقين أفقي ومائل إلى ثلاثة فصوص (علوي، أوسط، سفلي).",
    structure_en: "Slightly shorter and wider than the left lung due to the liver; divided by horizontal and oblique fissures into superior, middle, and inferior lobes.",
    substructures: [
      { ar: "الفص العلوي الأيمن", en: "Superior lobe of right lung" },
      { ar: "الفص الأوسط الأيمن", en: "Middle lobe of right lung" },
      { ar: "الفص السفلي الأيمن", en: "Inferior lobe of right lung" }
    ],
    mesh_names: ["Superior lobe of right lung", "Middle lobe of right lung", "Inferior lobe of right lung"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 22.2"
  },
  respiratory_010: {
    location_en: "Occupies the left pleural cavity inside the left hemithorax.",
    function_en: "Performs gas exchange while accommodating the left-tilted apex of the heart via the cardiac notch.",
    structure_ar: "تنقسم بشق مائل واحد إلى فصين فقط (علوي وسفلي)، وتحتوي في حافتها الأمامية على الثلمة القلبية (Cardiac notch) واللُّسين.",
    structure_en: "Divided by a single oblique fissure into superior and inferior lobes, featuring the anterior cardiac notch and lingula.",
    substructures: [
      { ar: "الفص العلوي الأيسر واللُّسين", en: "Superior lobe & cardiac notch" },
      { ar: "الفص السفلي الأيسر", en: "Inferior lobe of left lung" }
    ],
    mesh_names: ["Superior lobe of left lung", "Inferior lobe of left lung"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 22.2"
  },
  respiratory_011: {
    location_en: "Double-layered serous membrane enclosing each lung and lining the thoracic wall.",
    function_en: "Reduces friction during breathing movements and generates negative intrapleural pressure keeping the lungs expanded.",
    structure_ar: "طبقة حشوية ملتصقة بسطح الرئة وطبقة جدارية تبطن القفص الصدري، بينهما تجويف الجنب الحاوي على سائل مصلي زلق.",
    structure_en: "Visceral pleura adhered to lung surface and parietal pleura lining thoracic wall, separated by the fluid-filled pleural cavity.",
    substructures: [
      { ar: "الجنب الحشوي", en: "Visceral pleura" },
      { ar: "الجنب الجداري", en: "Parietal pleura" }
    ],
    mesh_names: ["Pleura"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 22.2"
  },

  // === DIGESTIVE ===
  digestive_001: {
    location_en: "Anterior opening and cavity of the alimentary canal bounded by lips, cheeks, palate, and tongue.",
    function_en: "Ingests food, performs mastication and bolus formation, initiates starch digestion via salivary amylase, and enables speech.",
    structure_ar: "ينقسم إلى دهليز الفم وتجويف الفم الحقيقي، مسقوفاً بالحنك الصلب والرخو ومبطناً بظهارة حرشفية طبقية.",
    structure_en: "Divided into the oral vestibule and oral cavity proper, roofed by the hard and soft palates and lined by stratified squamous mucosa.",
    substructures: [
      { ar: "الحنك الصلب والرخو واللهاة", en: "Hard/soft palate & uvula" },
      { ar: "اللثة والغشاء المخاطي", en: "Gingiva & oral mucosa" }
    ],
    mesh_names: ["Soft palate", "Uvula of palate", "Gingiva"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.3"
  },
  digestive_002: {
    location_en: "Anchored in the alveolar sockets of the maxilla and mandible (32 permanent teeth in adults).",
    function_en: "Mechanically cut (incisors), tear (canines), and crush/grind (premolars and molars) ingested food.",
    structure_ar: "تاج مغطى بالمينا الصلبة (Enamel)، وعنق، وجذر مغطى بالملاط؛ وفي الداخل العاج ولب السن الوعائي العصبي.",
    structure_en: "Composed of enamel-capped crown, neck, and cementum-covered root around dentin and neurovascular pulp cavity.",
    substructures: [
      { ar: "القواطع والأنياب", en: "Incisors & canines" },
      { ar: "الضواحك والأضراس", en: "Premolars & molars" }
    ],
    mesh_names: ["Upper medial incisor", "Upper lateral incisor", "Upper canine", "Upper first premolar", "Upper first molar tooth", "Lower medial incisor", "Lower canine", "Lower first molar tooth"],
    layer_id: "skeletal",
    ref: "OpenStax A&P 2e, Ch. 23.3"
  },
  digestive_003: {
    location_en: "Muscular organ occupying the floor of the oral cavity and extending posteriorly into the oropharynx.",
    function_en: "Manipulates food during chewing, compacts the bolus for swallowing, houses taste buds, and shapes speech sounds.",
    structure_ar: "عضلات هيكلية داخلية وخارجية مغطاة بغشاء مخاطي يحوي الحليمات الذوقية (الكأسية والفطرية والخيطية والورقية).",
    structure_en: "Interlacing intrinsic and extrinsic skeletal muscle bundles covered by dorsal papillae bearing gustatory taste buds.",
    substructures: [{ ar: "الحليمات الذوقية وجسم اللسان", en: "Lingual papillae & body" }],
    mesh_names: ["Tongue"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.3"
  },
  digestive_004: {
    location_en: "Three major paired extrinsic glands: parotid (anterior to ears), submandibular (jaw angle), and sublingual (mouth floor).",
    function_en: "Secrete saliva containing water, mucins, lysozyme, IgA, and salivary amylase to lubricate food and initiate starch hydrolysis.",
    structure_ar: "غدد عنيبية قنوية مركبة تفرز إفرازات مصلية ومخاطية عبر قنوات ستينسون ووارتون وريفيينوس.",
    structure_en: "Compound tubuloacinar exocrine glands delivering serous and mucous saliva through parotid, submandibular, and sublingual ducts.",
    substructures: [
      { ar: "الغدة النكفية وقناتها", en: "Parotid gland & duct" },
      { ar: "الغدة تحت الفك وقناتها", en: "Submandibular gland & duct" },
      { ar: "الغدة تحت اللسان", en: "Sublingual gland" }
    ],
    mesh_names: ["Parotid gland", "Parotid duct", "Submandibular gland", "Submandibular duct", "Sublingual gland"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.3"
  },
  digestive_005: {
    location_en: "Muscular passageway posterior to the oral cavity and larynx.",
    function_en: "Coordinates the involuntary pharyngeal phase of deglutition (swallowing) to propel food into the esophagus.",
    structure_ar: "طبقات عضلية مخططة (العضلات العاصرة البلعومية العلوية والوسطى والسفلية) مبطنة بظهارة حرشفية طبقية واقية.",
    structure_en: "Circular superior, middle, and inferior pharyngeal constrictors and longitudinal elevators lined by protective nonkeratinized stratified squamous epithelium.",
    substructures: [{ ar: "البلعوم الفموي والحنجري", en: "Oropharynx & laryngopharynx" }],
    mesh_names: ["Oropharynx", "Laryngopharynx", "Pharynx"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.3"
  },
  digestive_006: {
    location_en: "Collapsible muscular tube (~25 cm) descending posterior to the trachea through the mediastinum and diaphragm.",
    function_en: "Transports food boluses and liquids from the pharynx to the stomach via coordinated peristalsis.",
    structure_ar: "تتدرج عضلاته من هيكلية في الثلث العلوي إلى مختلطة في الأوسط وملساء في الثلث السفلي، وينتهي بالعضلة العاصرة المريئية السفلية.",
    structure_en: "Muscular tube transitioning from skeletal (upper third) to mixed to smooth muscle (lower third), guarded distally by the lower esophageal sphincter.",
    substructures: [{ ar: "المصرة المريئية العلوية والسفلية", en: "Upper & lower esophageal sphincters" }],
    mesh_names: ["Oesophagus"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.3"
  },
  digestive_007: {
    location_en: "J-shaped muscular organ in the left upper abdominal quadrant immediately beneath the diaphragm.",
    function_en: "Stores ingested meals, churns food into acidic chyme, secretes HCl and intrinsic factor, and begins protein digestion via pepsin.",
    structure_ar: "جدار عضلي من ثلاث طبقات ملساء (مائلة ودائرية وطولية) وبطانة ذات طيات معدية (Rugae) وغدد معدية.",
    structure_en: "J-shaped sac featuring three smooth muscle layers (oblique, circular, longitudinal) and gastric rugae housing parietal, chief, and G cells.",
    substructures: [
      { ar: "الفؤاد والقاع والجسم والبواب", en: "Cardia, fundus, body & pylorus" },
      { ar: "الطيات والغدد المعدية", en: "Gastric rugae & mucosa" }
    ],
    mesh_names: ["Stomach", "Mucosa of stomach"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.4"
  },
  digestive_008: {
    location_en: "Four sequential anatomical regions of the stomach from esophageal inlet to duodenal outlet.",
    function_en: "Cardia receives food; fundus stores gas/food; body mixes gastric secretions; pylorus grinds chyme and meters gastric emptying.",
    structure_ar: "يضبط البواب (Pylorus) خروج الكيموس عبر الصمام العضلي البوابي بكميات صغيرة نحو الاثني عشر.",
    structure_en: "Progressive regional specialization culminating at the muscular pyloric sphincter regulating duodenal chyme delivery.",
    substructures: [
      { ar: "الفؤاد والقاع", en: "Cardia & Fundus" },
      { ar: "جسم المعدة والبواب", en: "Body & Pyloric sphincter" }
    ],
    mesh_names: ["Stomach"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.4"
  },
  digestive_009: {
    location_en: "Coiled ~6 m muscular tube filling the central and lower abdominal cavity between pylorus and ileocecal valve.",
    function_en: "Completes chemical digestion of carbohydrates, proteins, and lipids and absorbs ~90% of nutrients and water.",
    structure_ar: "يتألف من ثلاثة أقسام: الاثني عشر (Duodenum)، الصائم (Jejunum)، واللفائفي (Ileum)، ويحوي طيات دائرية وزغابات.",
    structure_en: "Three segments—duodenum (~25 cm), jejunum (~2.5 m), and ileum (~3.5 m)—amplified by circular folds, villi, and microvilli.",
    substructures: [
      { ar: "الاثنا عشر (Duodenum)", en: "Duodenum" },
      { ar: "الصائم (Jejunum)", en: "Jejunum" },
      { ar: "اللفائفي (Ileum)", en: "Ileum" }
    ],
    mesh_names: ["Duodenum", "Jejunum"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.5"
  },
  digestive_010: {
    location_en: "Millions of finger-like mucosal projections lining the lumen of the small intestine.",
    function_en: "Dramatically expand absorptive surface area (~600× combined with microvilli) to absorb monosaccharides, amino acids, fatty acids, and vitamins.",
    structure_ar: "تحتوي كل زغابة على شبكة شعيرات دموية لامتصاص السكريات والأحماض الأمينية، ووعاء لبني مركزي (Lacteal) لامتصاص الدهون.",
    structure_en: "Each villus houses an arteriole-capillary-venule plexus for water-soluble nutrients and a central lymphatic lacteal for dietary lipids.",
    substructures: [
      { ar: "الشعيرات الدموية والوعاء اللبني", en: "Capillary bed & central lacteal" },
      { ar: "الخملات الدقيقة (Microvilli)", en: "Brush-border microvilli" }
    ],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.5"
  },
  digestive_011: {
    location_en: "Frames the small intestine around the abdominal cavity from the right iliac fossa to the anus (~1.5 m).",
    function_en: "Reabsorbs remaining water and electrolytes, hosts vitamin-synthesizing gut microbiota (vitamins K & B), and compacts feces.",
    structure_ar: "أعرض قطراً من الدقيقة وتتميز بأشرطة قولونية (Taeniae coli) وجيوب منتفخة (Haustra) وزوائد ثربية دهنية.",
    structure_en: "Wider lumen featuring longitudinal taeniae coli, haustra pouches, and epiploic appendages across cecum, colon, rectum, and anal canal.",
    substructures: [
      { ar: "الأعور والزائدة الدودية", en: "Cecum & appendix" },
      { ar: "القولون (الصاعد والمستعرض والنازل والسيني)", en: "Colon (ascending, transverse, descending, sigmoid)" },
      { ar: "المستقيم والقناة الشرجية", en: "Rectum & anal canal" }
    ],
    mesh_names: ["Ascending colon", "Transverse colon", "Descending colon", "Sigmoid colon", "Vermiform appendix", "Free taenia"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.5"
  },
  digestive_012: {
    location_en: "Right lower abdominal quadrant (right iliac fossa) at the junction with the terminal ileum.",
    function_en: "Cecum receives ileal chyme via the ileocecal valve; the vermiform appendix houses mucosal lymphoid follicles and beneficial flora.",
    structure_ar: "كيس أعور أوسع جزء في الأمعاء الغليظة تتصل بخلفيته الزائدة الدودية الغنية بالنسيج الليمفاوي.",
    structure_en: "Pouch-like proximal large intestine bearing the slender lymphoid-rich vermiform appendix.",
    substructures: [
      { ar: "الأعور (Cecum)", en: "Cecum" },
      { ar: "الزائدة الدودية (Appendix)", en: "Vermiform appendix" }
    ],
    mesh_names: ["Vermiform appendix", "Meso-appendix"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.5"
  },
  digestive_013: {
    location_en: "Continuous four-part arch ascending on the right, crossing under stomach/liver, descending on the left, and curving into pelvis.",
    function_en: "Absorbs water and electrolytes via haustral churning and propels solid waste toward the rectum.",
    structure_ar: "يتكون من أربعة أجزاء: القولون الصاعد، القولون المستعرض، القولون النازل، والقولون السيني.",
    structure_en: "Four continuous divisions: ascending colon, transverse colon, descending colon, and S-shaped sigmoid colon.",
    substructures: [
      { ar: "القولون الصاعد", en: "Ascending colon" },
      { ar: "القولون المستعرض", en: "Transverse colon" },
      { ar: "القولون النازل والسيني", en: "Descending & sigmoid colon" }
    ],
    mesh_names: ["Ascending colon", "Transverse colon", "Descending colon", "Sigmoid colon"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.5"
  },
  digestive_014: {
    location_en: "Terminal pelvic segment anterior to the sacrum/coccyx terminating at the anus.",
    function_en: "Stores feces temporarily and coordinates voluntary and involuntary defecation via internal and external anal sphincters.",
    structure_ar: "المستقيم يخلو من الأشرطة القولونية ويحوي صمامات مستعرضة؛ والقناة الشرجية محاطة بمصرة داخلية ملساء وخارجية هيكلية.",
    structure_en: "Rectum features internal rectal valves; the anal canal is guarded by an involuntary smooth internal sphincter and voluntary skeletal external sphincter.",
    substructures: [
      { ar: "المستقيم (Rectum)", en: "Rectum" },
      { ar: "المصرتان الشرجيتان", en: "Internal & external anal sphincters" }
    ],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.5"
  },
  digestive_015: {
    location_en: "Largest internal gland (~1.4 kg), occupying the right upper abdominal quadrant beneath the diaphragm.",
    function_en: "Synthesizes bile salts, processes absorbed nutrients from the portal vein, stores glycogen/vitamins/iron, detoxifies drugs, and makes plasma proteins.",
    structure_ar: "فصان تشريحيان كبيران (أيمن وأيسر) وثمانية قطاعات وظيفية (I–VIII) مؤلفة من فصيصات كبدية سداسية.",
    structure_en: "Anatomically divided into right, left, caudate, and quadrate lobes and 8 Couinaud functional segments (I–VIII) composed of hexagonal hepatic lobules.",
    substructures: [
      { ar: "القطاعات الكبدية الثمانية (I–VIII)", en: "Hepatic functional segments (I–VIII)" },
      { ar: "الفصيصات الكبدية", en: "Hepatic lobules" }
    ],
    mesh_names: ["Liver", "Anterior lateral segment of liver (VI)", "Anterior medial segment of liver (V)", "Left anterior lateral segment of liver (III)", "Left medial segment of liver (IV)", "Left posterior lateral segment of liver (II)", "Posterior lateral segment of liver (VII)", "Posterior medial segment of liver (VIII)", "Posterior segment of liver (I)"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.6; Gray's Anatomy"
  },
  digestive_016: {
    location_en: "Pear-shaped muscular sac nestled in a shallow fossa on the inferior visceral surface of the liver.",
    function_en: "Stores and concentrates hepatic bile by absorbing water/ions, then contracts (under CCK stimulus) to eject bile into the duodenum.",
    structure_ar: "تتألف من القاع والجسم والعنق، وتبطنها طيات مخاطية وتتصل بالقناة المرارية (Cystic duct).",
    structure_en: "Comprises fundus, body, and neck lined by rugated columnar epithelium, draining via the cystic duct.",
    substructures: [{ ar: "القاع والجسم والعنق", en: "Fundus, body & neck" }],
    mesh_names: ["Gallbladder"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.6"
  },
  digestive_017: {
    location_en: "Retroperitoneal elongated gland extending transversely behind the stomach from the duodenal C-loop to the spleen.",
    function_en: "Exocrine acini secrete bicarbonate and digestive enzymes (amylase, trypsinogen, lipase); endocrine islets secrete insulin and glucagon.",
    structure_ar: "ينقسم إلى رأس وعنق وجسم وذيل، ويضم عنيبات قنوية (99%) وجزر لانجرهانز الصماء (1%).",
    structure_en: "Head cradled by the duodenum, neck, body, and tail; composed of exocrine acinar clusters (~99%) and endocrine pancreatic islets (~1%).",
    substructures: [
      { ar: "رأس وجسم وذيل البنكرياس", en: "Head, body & tail" },
      { ar: "القناة البنكرياسية الرئيسية", en: "Main pancreatic duct" }
    ],
    mesh_names: ["Pancreas", "Pancreatic duct", "Accessory pancreatic duct"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.6"
  },
  digestive_018: {
    location_en: "Biliary ductal tree connecting the liver and gallbladder to the descending duodenum.",
    function_en: "Conducts bile from hepatic canaliculi into the gallbladder for storage and into the duodenum to emulsify dietary fats.",
    structure_ar: "تتحد القناتان الكبديتان في القناة الكبدية المشتركة، وتلتقي بالقناة المرارية لتكوين القناة الصفراوية المشتركة (Common bile duct).",
    structure_en: "Right/left hepatic ducts merge into the common hepatic duct, joining the cystic duct to form the common bile duct.",
    substructures: [{ ar: "القناة الصفراوية المشتركة", en: "Common bile duct" }],
    mesh_names: ["Bile duct"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 23.6"
  },

  // === URINARY ===
  urinary_001: {
    location_en: "Paired bean-shaped retroperitoneal organs flanking T12–L3 vertebrae; the right kidney sits slightly lower due to the liver.",
    function_en: "Filter ~180 L of plasma daily to form urine, regulate extracellular fluid volume, osmolarity, electrolytes, blood pH, blood pressure (renin), and erythropoietin.",
    structure_ar: "تتكون من قشرة خارجية محببة ونخاع داخلي مقسم لأهرامات مالبيجي، وحوض كلية مجمّع محاط بمحفظة ليفية.",
    structure_en: "Enclosed by a fibrous renal capsule, divided internally into an outer granular cortex, inner medullary pyramids, and central renal pelvis.",
    substructures: [
      { ar: "القشرة الكلوية", en: "Renal cortex" },
      { ar: "النخاع الكلوي", en: "Renal medulla" },
      { ar: "حوض الكلية", en: "Renal pelvis" }
    ],
    mesh_names: ["Kidney", "Renal pelvis"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 25.2"
  },
  urinary_002: {
    location_en: "Superficial outer band of renal parenchyma beneath the fibrous capsule.",
    function_en: "Houses all renal corpuscles (glomeruli + Bowman's capsules) and proximal/distal convoluted tubules for blood filtration and initial reabsorption.",
    structure_ar: "طبقة فاتحة اللون ذات مظهر محبب لاحتوائها على نحو مليون كبيبة كلوية وتمتد منها أعمدة كلوية بين الأهرامات.",
    structure_en: "Lighter reddish-brown granular zone housing renal corpuscles and convoluted tubules, sending renal columns between medullary pyramids.",
    substructures: [{ ar: "الأعمدة الكلوية", en: "Renal columns (of Bertin)" }],
    mesh_names: ["Kidney"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 25.2"
  },
  urinary_003: {
    location_en: "Deep inner zone of the kidney organized into 8–18 conical renal pyramids.",
    function_en: "Establishes the hyperosmotic medullary gradient via loops of Henle and collecting ducts to concentrate urine and conserve water.",
    structure_ar: "تتجه قواعد الأهرامات نحو القشرة وتنتهي قممها (الحليمات الكلوية) داخل الكؤيسات الصغرى.",
    structure_en: "Cone-shaped renal pyramids whose papillae drip urine into minor calyces.",
    substructures: [{ ar: "الأهرامات والحليمات الكلوية", en: "Renal pyramids & papillae" }],
    mesh_names: ["Kidney"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 25.2"
  },
  urinary_004: {
    location_en: "Microscopic functional units (~1 million per kidney) spanning the renal cortex and medulla.",
    function_en: "Perform the three core urine-formation processes: glomerular filtration, tubular reabsorption, and tubular secretion.",
    structure_ar: "يتألف كل نيفرون من الجسيم الكلوي (الكبيبة + محفظة بومان) والأنبوبة الكلوية (القريب، عروة هنلي، والبعيد).",
    structure_en: "Each nephron consists of a renal corpuscle (glomerulus + Bowman's capsule) and a renal tubule (proximal tubule, loop of Henle, distal tubule).",
    substructures: [
      { ar: "الكبيبة ومحفظة بومان", en: "Glomerulus & Bowman's capsule" },
      { ar: "الأنبوبة الملتفة القريبة وعروة هنلي والبعيدة", en: "PCT, Loop of Henle & DCT" }
    ],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 25.3"
  },
  urinary_005: {
    location_en: "Cortical origin of every nephron (the renal corpuscle).",
    function_en: "Filters water and small plasma solutes across fenestrated capillaries and podocyte filtration slits while retaining blood cells and large proteins.",
    structure_ar: "تتكون الكبيبة من شبكة شعيرات دموية عالية الضغط بين شُرين وارد وشُرين صادر، تحيط بها محفظة بومان ذات طبقتين.",
    structure_en: "High-pressure capillary tuft fed by an afferent arteriole and drained by an efferent arteriole inside double-walled Bowman's capsule.",
    substructures: [{ ar: "الخلايا القدمية (Podocytes)", en: "Podocyte filtration membrane" }],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 25.3"
  },
  urinary_006: {
    location_en: "Coiled cortical segment immediately exiting Bowman's capsule.",
    function_en: "Reabsorbs ~65% of filtered water/NaCl and nearly 100% of filtered glucose and amino acids while secreting organic acids/bases.",
    structure_ar: "ظهارة مكعبة بسيطة ذات حافة فرشاتية كثيفة من الخملات الدقيقة والميتوكوندريا لتوليد الطاقة للنقل النشط.",
    structure_en: "Simple cuboidal epithelium bearing dense apical microvilli (brush border) and abundant mitochondria for active transport.",
    substructures: [{ ar: "الحافة الفرشاتية النشطة", en: "Microvillous brush border" }],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 25.5"
  },
  urinary_007: {
    location_en: "Hairpin U-shaped tubular loop descending from cortex into renal medulla and ascending back.",
    function_en: "Operates as a countercurrent multiplier; descending limb reabsorbs water, thick ascending limb actively pumps out Na+/K+/Cl-.",
    structure_ar: "طرف هابط رقيق منفذ للماء، وطرف صاعد رقيق ثم سميك غير منفذ للماء ينشط فيه النقل الأيوني.",
    structure_en: "Water-permeable thin descending limb and water-impermeable ascending limb driving medullary osmotic gradient.",
    substructures: [
      { ar: "الطرف الهابط", en: "Descending limb" },
      { ar: "الطرف الصاعد السميك", en: "Thick ascending limb" }
    ],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 25.5"
  },
  urinary_008: {
    location_en: "Terminal cortical nephron tubule emptying into shared medullary collecting ducts.",
    function_en: "Fine-tune Na+/K+ reabsorption (aldosterone), H+/HCO3- pH balance, and final water reabsorption (ADH / aquaporins).",
    structure_ar: "قنوات مبطنة بخلايا رئيسية (تستجيب لـ ADH والألدوستيرون) وخلايا مقحمة لتنظيم حموضة الدم.",
    structure_en: "Lined by principal cells (ADH and aldosterone targets) and acid-base-regulating intercalated cells.",
    substructures: [{ ar: "الخلايا الرئيسية والمقحمة", en: "Principal & intercalated cells" }],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 25.5"
  },
  urinary_009: {
    location_en: "Funnel-shaped expansion at the renal hilum continuous with the upper end of the ureter.",
    function_en: "Collects urine draining from the major calyces and funnels it smoothly into the ureter.",
    structure_ar: "تجويف عضلي مخاطي مبطن بظهارة انتقالية مرنة.",
    structure_en: "Funnel-shaped chamber lined by distensible transitional epithelium receiving major calyces.",
    substructures: [{ ar: "الكؤيسات الكبرى والصغرى", en: "Major & minor calyces" }],
    mesh_names: ["Renal pelvis"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 25.2"
  },
  urinary_010: {
    location_en: "Paired retroperitoneal muscular tubes (~25–30 cm) descending from each renal pelvis to the posterior bladder base.",
    function_en: "Propel urine downward into the urinary bladder via smooth-muscle peristaltic waves and prevent vesicoureteral reflux.",
    structure_ar: "جدار من ثلاث طبقات: غشاء مخاطي انتقالي، طبقتان عضليتان ملساوان، وغلاف ليفي.",
    structure_en: "Muscular conduits lined by transitional epithelium that enter the bladder obliquely to create a functional one-way flap valve.",
    substructures: [{ ar: "الفتحة الحالبية المثانية", en: "Ureterovesical orifice" }],
    mesh_names: ["Ureter"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 25.1"
  },
  urinary_011: {
    location_en: "Collapsible retroperitoneal muscular sac on the pelvic floor posterior to the pubic symphysis.",
    function_en: "Temporarily stores up to ~500–600 mL of urine comfortably and contracts during micturition.",
    structure_ar: "جدار عضلي سميك (العضلة الدافعة للبول Detrusor) وبطانة انتقالية ذات طيات، ويضم المثلث المثاني في قاعدته.",
    structure_en: "Comprises the smooth detrusor muscle coat, rugated transitional mucosa, and smooth triangular trigone at its base.",
    substructures: [
      { ar: "العضلة الدافعة للبول (Detrusor)", en: "Detrusor muscle" },
      { ar: "المثلث المثاني (Trigone)", en: "Bladder trigone" }
    ],
    mesh_names: ["Urinary bladder"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 25.1"
  },
  urinary_012: {
    location_en: "Fibromuscular tube extending from the internal urethral orifice of the bladder neck to the external urethral meatus.",
    function_en: "Conveys urine out of the body; in males, also transmits semen during ejaculation.",
    structure_ar: "قصيرة في الأنثى (~4 سم)، وطويلة في الذكر (~20 سم) وتنقسم إلى إحليل بروستاتي وغشائي وإسفنجي، وتضبطها مصرتان (داخلية لا إرادية وخارجية إرادية).",
    structure_en: "Short in females (~4 cm); divided in males (~20 cm) into prostatic, membranous, and spongy (penile) segments, guarded by internal and external sphincters.",
    substructures: [{ ar: "المصرتان الإحليليتان الداخلية والخارجية", en: "Internal & external urethral sphincters" }],
    mesh_names: ["Urethra"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 25.1"
  },

  // === REPRODUCTIVE ===
  reproductive_001: {
    location_en: "Paired oval gonads suspended outside the pelvic cavity within the scrotum (~2–3°C cooler than core body temperature).",
    function_en: "Produce spermatozoa through spermatogenesis and secrete testosterone from interstitial Leydig cells.",
    structure_ar: "محاطة بالغلالة البيضاء الليفية التي تقسمها إلى فصيصات تحوي الأنابيب المنوية الملتفة وخلايا سرتولي الداعمة.",
    structure_en: "Enclosed by the fibrous tunica albuginea dividing each testis into 200–300 lobules packed with seminiferous tubules and interstitial Leydig cells.",
    substructures: [
      { ar: "الأنابيب المنوية", en: "Seminiferous tubules" },
      { ar: "الخلايا البينية (ليديغ)", en: "Interstitial (Leydig) cells" }
    ],
    mesh_names: ["Testis"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 27.1"
  },
  reproductive_002: {
    location_en: "Tightly coiled microscopic tubules filling the lobules inside each testis.",
    function_en: "Site of spermatogenesis (sperm production) nourished and protected by Sertoli cells (blood-testis barrier).",
    structure_ar: "تحتوي على الخلايا الجرثومية في مراحل الانقسام المتوالية وخلايا سرتولي العمودية الداعمة.",
    structure_en: "Lined by spermatogenic germ cells at progressive meiotic stages and columnar sustentacular (Sertoli) cells.",
    substructures: [{ ar: "خلايا سرتولي والحاجز الدموي الخصوي", en: "Sertoli cells & blood-testis barrier" }],
    mesh_names: ["Testis"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 27.1"
  },
  reproductive_003: {
    location_en: "Comma-shaped coiled duct (~6 m uncoiled) capping the superior and posterior border of each testis.",
    function_en: "Stores spermatozoa while they undergo physiological maturation, gaining motility and fertilizing capacity.",
    structure_ar: "يتكون من رأس وجسم وذيل متصل بالأسهر، ومبطن بظهارة كاذبة التطبق ذات أهداب ساكنة.",
    structure_en: "Divided into head, body, and tail; lined by pseudostratified columnar epithelium with stereocilia.",
    substructures: [{ ar: "الرأس والجسم والذيل", en: "Head, body & tail of epididymis" }],
    mesh_names: ["Epididymis"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 27.1"
  },
  reproductive_004: {
    location_en: "Thick-walled muscular tube (~45 cm) ascending in the spermatic cord through the inguinal canal into the pelvis.",
    function_en: "Propels mature sperm rapidly via peristalsis from the epididymis to the ejaculatory duct during emission.",
    structure_ar: "جدار من ثلاث طبقات عضلية ملساء سميكة تجعله ملمساً صلباً، ويتسع قرب نهايته مكوناً أمبولة الأسهر.",
    structure_en: "Thick three-layered smooth muscle duct widening distally into the ampulla before uniting with the seminal vesicle duct.",
    substructures: [{ ar: "الأمبولة وقناة الدفق", en: "Ampulla & ejaculatory duct junction" }],
    mesh_names: ["Ductus deferens", "Ejaculatory duct"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 27.1"
  },
  reproductive_005: {
    location_en: "Paired lobulated glands resting along the posterior inferior surface of the urinary bladder.",
    function_en: "Secrete ~60–70% of seminal fluid volume, rich in fructose (energy for sperm), prostaglandins, and alkaline buffers.",
    structure_ar: "أنبوبة غدية متعرجة تطلق إفرازاتها القلوية الغنية بالفركتوز في قناة الدفق.",
    structure_en: "Tortuous tubular glands whose ducts merge with the ampullae of the ductus deferens to form the ejaculatory ducts.",
    substructures: [{ ar: "القناة المفرزة المنوية", en: "Excretory duct" }],
    mesh_names: ["Seminal gland"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 27.1"
  },
  reproductive_006: {
    location_en: "Walnut-sized single gland immediately inferior to the bladder neck encircling the prostatic urethra.",
    function_en: "Secretes ~25–30% of semen volume (slightly acidic milky fluid with citrate, PSA, and proteolytic enzymes activating sperm).",
    structure_ar: "تتألف من نسيج غدي عنيبي محاط بنسيج ليفي عضلي أملس ينقبض أثناء القذف.",
    structure_en: "Chestnut-sized gland of 20–30 tubuloalveolar glands embedded in fibromuscular stroma surrounding the urethra.",
    substructures: [{ ar: "الإحليل البروستاتي والنسيج الليفي العضلي", en: "Prostatic urethra & fibromuscular stroma" }],
    mesh_names: ["Prostate"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 27.1"
  },
  reproductive_007: {
    location_en: "Paired pea-sized glands inferior to the prostate within the deep perineal pouch flanking the membranous urethra.",
    function_en: "Secrete clear alkaline mucus prior to ejaculation to neutralize acidic urine residue in the urethra and lubricate.",
    structure_ar: "غدد عنيبية أنبوبية مركبة تفتح قنواتها في الإحليل الإسفنجي.",
    structure_en: "Compound tubuloalveolar mucous glands (Cowper's glands) draining into the proximal spongy urethra.",
    substructures: [{ ar: "القناة البصلية الإحليلية", en: "Bulbourethral duct" }],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 27.1"
  },
  reproductive_008: {
    location_en: "External male genitalia at the anterior perineum.",
    function_en: "Scrotum regulates testicular temperature for viable spermatogenesis; penis delivers urine and semen via erectile tissue.",
    structure_ar: "يتألف القضيب من ثلاثة أعمدة نسيجية انتصابية (جسمان كهفيان وجسم إسفنجي يحيط بالإحليل وينتهي بالحشفة)؛ والصفن يحوي عضلة السلوخ والمعلقة.",
    structure_en: "Penis houses paired corpora cavernosa and ventral corpus spongiosum ending in the glans; scrotum contains dartos and cremaster thermoregulatory muscles.",
    substructures: [
      { ar: "الجسمان الكهفيان والجسم الإسفنجي", en: "Corpora cavernosa & corpus spongiosum" },
      { ar: "الحشفة وكيس الصفن", en: "Glans penis & scrotal sac" }
    ],
    mesh_names: ["Corpus cavernosum of penis", "Corpus spongiosum of penis", "Glans penis"],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 27.1"
  },
  reproductive_009: {
    location_en: "Paired almond-shaped gonads suspended in the pelvic ovarian fossae on either side of the uterus.",
    function_en: "Produce secondary oocytes via oogenesis/ovulation and secrete estrogens and progesterone regulating the menstrual cycle and pregnancy.",
    structure_ar: "قشرة خارجية تحوي الجريبات المبيضية في مراحل تطورها والجسم الأصفر، ونخاع داخلي وعائي.",
    structure_en: "Outer ovarian cortex containing primordial/growing follicles and corpora lutea surrounding a vascularized medulla.",
    substructures: [
      { ar: "الجريبات المبيضية", en: "Ovarian follicles" },
      { ar: "الجسم الأصفر", en: "Corpus luteum" }
    ],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 27.2"
  },
  reproductive_010: {
    location_en: "Paired ~10–12 cm muscular tubes extending from the uterine horns laterally toward each ovary.",
    function_en: "Capture the ovulated oocyte via fimbriae, serve as the usual site of fertilization (ampulla), and transport the zygote/morula to the uterus.",
    structure_ar: "أربعة أجزاء: القمع ذو الخملات، الأمبولة (موقع الإخصاب الشائع)، البرزخ، والجزء الرحمي؛ مبطنة بخلايا مهدبة.",
    structure_en: "Four regions—infundibulum with fimbriae, ampulla (typical fertilization site), isthmus, and uterine part—lined by ciliated and peg cells.",
    substructures: [
      { ar: "القمع والخملات", en: "Infundibulum & fimbriae" },
      { ar: "الأمبولة والبرزخ", en: "Ampulla & isthmus" }
    ],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 27.2"
  },
  reproductive_011: {
    location_en: "Pear-shaped thick-walled hollow muscular organ in the true pelvis between bladder and rectum.",
    function_en: "Receives, implants, nourishes, and protects the developing embryo/fetus throughout gestation and expels the infant at birth.",
    structure_ar: "يتألف من القاع العلوي، والجسم الرئيسي، وعنق الرحم السفلي؛ ويتكون جداره من ثلاث طبقات: النفيج وعضل الرحم وبطانة الرحم.",
    structure_en: "Divided into fundus, body, isthmus, and cervix, with three wall layers: perimetrium, myometrium, and endometrium.",
    substructures: [
      { ar: "القاع والجسم", en: "Uterine fundus & body" },
      { ar: "عنق الرحم", en: "Cervix" }
    ],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 27.2"
  },
  reproductive_012: {
    location_en: "Inner mucosal lining (endometrium) and middle smooth-muscle coat (myometrium) of the uterine wall.",
    function_en: "Endometrium thickens cyclically for blastocyst implantation; myometrium generates coordinated contractions during labor.",
    structure_ar: "بطانة الرحم تنقسم إلى الطبقة الوظيفية (التي تتساقط في الحيض) والطبقة القاعدية الدائمة؛ وعضل الرحم ثلاث طبقات ملساء متشابكة.",
    structure_en: "Endometrium comprises functionalis and basalis layers; myometrium consists of interlacing smooth-muscle bundles responsive to oxytocin.",
    substructures: [
      { ar: "الطبقة الوظيفية والقاعدية للبطانة", en: "Stratum functionalis & basalis" },
      { ar: "طبقات عضل الرحم", en: "Myometrial smooth muscle" }
    ],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 27.2"
  },
  reproductive_013: {
    location_en: "Narrow cylindrical inferior neck of the uterus projecting into the upper vagina.",
    function_en: "Produces mucus regulating sperm entry and seals the uterine cavity during pregnancy before dilating during childbirth.",
    structure_ar: "جدار ليفي عضلي كثيف يحوي القناة العنقية وغدد مخاطية عنقية.",
    structure_en: "Dense fibromuscular neck enclosing the endocervical canal and mucus-secreting cervical glands.",
    substructures: [{ ar: "الفوهة الداخلية والخارجية لعنق الرحم", en: "Internal & external cervical os" }],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 27.2"
  },
  reproductive_014: {
    location_en: "Fibromuscular collapsible canal (~8–10 cm) extending between cervix and vestibule posterior to the urethra.",
    function_en: "Serves as copulatory organ, menstrual outflow tract, and lower birth canal.",
    structure_ar: "مبطنة بظهارة حرشفية طبقية غير متقرنة ذات طيات مستعرضة (Rugae) تدعمها طبقة عضلية ملساء.",
    structure_en: "Lined by rugated nonkeratinized stratified squamous epithelium rich in glycogen over smooth muscle and elastic adventitia.",
    substructures: [{ ar: "قبو المهبل والطيات المهبلية", en: "Vaginal fornices & rugae" }],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 27.2"
  },
  reproductive_015: {
    location_en: "External female genitalia spanning the perineal region inferior to the pubic symphysis.",
    function_en: "Protects the urethral and vaginal orifices and provides sensory innervation during sexual arousal.",
    structure_ar: "تشمل جبل العانة، والشفرين الكبيرين والصغيرين، والبظر، ودهليز الفرج وغدتي بارتولين.",
    structure_en: "Includes the mons pubis, labia majora and minora, clitoris, vestibule, and greater vestibular (Bartholin) glands.",
    substructures: [
      { ar: "الشفران الكبيران والصغيران", en: "Labia majora & minora" },
      { ar: "الدهليز والبظر", en: "Vestibule & clitoris" }
    ],
    layer_id: "organs",
    ref: "OpenStax A&P 2e, Ch. 27.2"
  }
};
