// Base de connaissance de l'assistant — immobilier en général (Sénégal et Afrique de l'Ouest).
// Explications générales, sans chiffre ni tarif : chaque situation se vérifie auprès d'un professionnel.

const VERIF = {
  fr: "\n_Ces informations sont générales : faites toujours confirmer votre situation par un notaire ou un professionnel._",
  en: "\n_This is general information: always have your situation confirmed by a notary or a professional._",
  es: "\n_Esta información es general: haga confirmar siempre su situación por un notario o un profesional._",
  de: "\n_Dies sind allgemeine Informationen: Lassen Sie Ihre Situation stets von einem Notar oder Fachmann bestätigen._",
  zh: "\n_以上为一般性信息，请务必由公证人或专业人士确认您的具体情况。_",
};
const withNote = (a) => Object.fromEntries(Object.entries(a).map(([k, v]) => [k, v + VERIF[k]]));

export const KB_IMMOBILIER = [
  {
    code: 'acheter-senegal', category: 'immobilier',
    keywords: 'acheter au senegal, achat immobilier, acheter une maison, acheter un terrain, comment acheter, etapes achat, devenir proprietaire, buy property, buying a house, buy land, how to buy, comprar una casa, comprar terreno, haus kaufen, grundstuck kaufen, immobilie kaufen, kaufen, im senegal, 买房, 购房, 买地',
    question: { fr: 'Comment acheter un bien au Sénégal ?', en: 'How do I buy property in Senegal?', es: '¿Cómo comprar un inmueble en Senegal?', de: 'Wie kaufe ich eine Immobilie im Senegal?', zh: '如何在塞内加尔购买房产？' },
    answer: withNote({
      fr: "Les grandes étapes d'un achat :\n- **Définir** votre projet et votre budget (apport, financement).\n- **Vérifier** le statut juridique du bien : titre foncier, bail ou délibération.\n- **Passer par un notaire**, qui contrôle les documents et rédige l'acte.\n- **Signer** l'acte de vente et payer les frais et droits.\n- **Faire enregistrer** la mutation à votre nom.\nPour la Résidence Moderne, nos conseillers répondent à vos questions à chaque étape : [WhatsApp]({{wa}}).",
      en: "The main steps of a purchase:\n- **Define** your project and budget (deposit, financing).\n- **Check** the legal status of the property: land title, lease or allocation.\n- **Use a notary**, who checks the documents and drafts the deed.\n- **Sign** the deed of sale and pay the fees and duties.\n- **Register** the transfer in your name.\nFor the Modern Residence, our advisors answer your questions at every step: [WhatsApp]({{wa}}).",
      es: "Las grandes etapas de una compra:\n- **Definir** su proyecto y su presupuesto (aportación, financiación).\n- **Verificar** la situación jurídica del bien: título de propiedad, arrendamiento o deliberación.\n- **Acudir a un notario**, que controla los documentos y redacta la escritura.\n- **Firmar** la escritura de venta y pagar los gastos y derechos.\n- **Registrar** la transmisión a su nombre.\nPara la Residencia Moderna, nuestros asesores responden a sus preguntas en cada etapa: [WhatsApp]({{wa}}).",
      de: "Die wichtigsten Schritte eines Kaufs:\n- **Projekt und Budget festlegen** (Eigenkapital, Finanzierung).\n- **Rechtsstatus prüfen**: Grundbuchtitel (titre foncier), Pacht (bail) oder Zuteilung (délibération).\n- **Einen Notar einschalten**, der die Unterlagen prüft und die Urkunde aufsetzt.\n- **Kaufvertrag unterschreiben** und Gebühren und Abgaben zahlen.\n- **Eigentumsübertragung eintragen** lassen.\nBei der Modernen Residenz beantworten unsere Berater Ihre Fragen bei jedem Schritt: [WhatsApp]({{wa}}).",
      zh: "购房的主要步骤：\n- **明确**项目和预算（首付、融资）。\n- **核实**房产的法律状态：土地产权证（titre foncier）、租约（bail）或分配决议（délibération）。\n- **委托公证人**审核文件并起草契约。\n- **签署**买卖契约并缴纳费用和税款。\n- **办理**过户登记。\n关于现代住宅，顾问会在每个环节解答您的问题：[WhatsApp]({{wa}})。",
    }),
  },
  {
    code: 'titre-foncier', category: 'immobilier',
    keywords: 'titre foncier, tf, bail, bail emphyteotique, deliberation, statut juridique, papiers du terrain, propriete, domaine national, land title, lease, legal status, titulo de propiedad, arrendamiento, grundbuch, eigentumstitel, 土地产权, 产权证, 租约',
    question: { fr: "Qu'est-ce qu'un titre foncier ?", en: 'What is a land title?', es: '¿Qué es un título de propiedad (titre foncier)?', de: 'Was ist ein Grundbuchtitel (titre foncier)?', zh: '什么是土地产权证（titre foncier）？' },
    answer: withNote({
      fr: "Au Sénégal, on rencontre surtout trois situations :\n- **Titre foncier (TF)** : la propriété est inscrite au livre foncier. C'est la forme la plus sûre.\n- **Bail** (souvent emphytéotique) : un droit d'usage de longue durée sur un terrain de l'État, qui peut sous conditions évoluer vers un titre foncier.\n- **Délibération** : une affectation par la commune d'un terrain du domaine national ; c'est un droit d'usage, moins protecteur.\nAvant tout achat, vérifiez ce statut auprès de la conservation foncière ou d'un notaire.",
      en: "In Senegal there are mainly three situations:\n- **Land title (TF)**: ownership is recorded in the land register. It is the most secure form.\n- **Lease** (often long-term emphyteutic): a long-term right of use on State land, which can, under conditions, be converted into a land title.\n- **Allocation (délibération)**: land of the national domain assigned by the municipality; a right of use, less protective.\nBefore any purchase, check this status with the land registry or a notary.",
      es: "En Senegal hay principalmente tres situaciones:\n- **Título de propiedad (TF)**: la propiedad está inscrita en el registro de la propiedad. Es la forma más segura.\n- **Arrendamiento** (a menudo enfitéutico): un derecho de uso de larga duración sobre un terreno del Estado, que bajo condiciones puede convertirse en título de propiedad.\n- **Deliberación**: asignación por el municipio de un terreno del dominio nacional; es un derecho de uso, menos protector.\nAntes de comprar, verifique este estatus en el registro de la propiedad o con un notario.",
      de: "Im Senegal gibt es vor allem drei Situationen:\n- **Grundbuchtitel (titre foncier, TF)**: Das Eigentum ist im Grundbuch eingetragen. Das ist die sicherste Form.\n- **Pacht (bail, oft Erbpacht)**: ein langfristiges Nutzungsrecht an staatlichem Land, das unter Bedingungen in einen Grundbuchtitel umgewandelt werden kann.\n- **Zuteilung (délibération)**: Zuweisung von Land der Nationaldomäne durch die Gemeinde; ein Nutzungsrecht mit geringerem Schutz.\nPrüfen Sie diesen Status vor jedem Kauf beim Grundbuchamt oder einem Notar.",
      zh: "在塞内加尔主要有三种情况：\n- **土地产权证（TF）**：所有权登记在土地登记簿上，是最安全的形式。\n- **租约（bail，通常为长期租赁）**：对国有土地的长期使用权，在满足条件时可转为土地产权证。\n- **分配决议（délibération）**：由市镇分配的国家领域土地，属于使用权，保障较弱。\n购买前，请到土地登记机关或公证人处核实该状态。",
    }),
  },
  {
    code: 'verifier-terrain', category: 'immobilier',
    keywords: 'verifier un terrain, arnaque, arnaques, escroquerie, eviter les arnaques, double vente, terrain litigieux, faux papiers, securiser mon achat, etat des droits reels, scam, fraud, avoid scams, verify land, estafa, fraude, betrug, verifizieren, 诈骗, 核实土地, 骗局',
    question: { fr: 'Comment éviter les arnaques foncières ?', en: 'How can I avoid land scams?', es: '¿Cómo evitar las estafas inmobiliarias?', de: 'Wie vermeide ich Grundstücksbetrug?', zh: '如何避免土地诈骗？' },
    answer: withNote({
      fr: "Quelques réflexes essentiels :\n- Demandez les **documents originaux** et vérifiez-les auprès de la conservation foncière (état des droits réels) ou du cadastre.\n- Faites intervenir un **notaire** avant tout paiement important.\n- Méfiez-vous des prix anormalement bas et des ventes pressées.\n- Ne payez jamais en espèces sans reçu ni contrat.\n- Visitez le terrain et vérifiez ses limites (bornage).\n- Privilégiez des promoteurs identifiés, avec un bureau et des projets visibles.",
      en: "A few essential reflexes:\n- Ask for the **original documents** and check them with the land registry (statement of real rights) or the cadastre.\n- Involve a **notary** before any significant payment.\n- Beware of abnormally low prices and rushed sales.\n- Never pay cash without a receipt or contract.\n- Visit the land and check its boundaries (survey markers).\n- Favour identified developers with an office and visible projects.",
      es: "Algunos reflejos esenciales:\n- Pida los **documentos originales** y verifíquelos en el registro de la propiedad (estado de derechos reales) o el catastro.\n- Recurra a un **notario** antes de cualquier pago importante.\n- Desconfíe de precios anormalmente bajos y de ventas apresuradas.\n- No pague nunca en efectivo sin recibo ni contrato.\n- Visite el terreno y compruebe sus límites (amojonamiento).\n- Prefiera promotores identificados, con oficina y proyectos visibles.",
      de: "Einige wichtige Regeln:\n- Verlangen Sie die **Originaldokumente** und prüfen Sie sie beim Grundbuchamt (Auszug der dinglichen Rechte) oder beim Kataster.\n- Schalten Sie vor jeder größeren Zahlung einen **Notar** ein.\n- Seien Sie vorsichtig bei ungewöhnlich niedrigen Preisen und überstürzten Verkäufen.\n- Zahlen Sie nie bar ohne Quittung oder Vertrag.\n- Besichtigen Sie das Grundstück und prüfen Sie die Grenzen (Vermarkung).\n- Bevorzugen Sie bekannte Bauträger mit Büro und sichtbaren Projekten.",
      zh: "几条基本原则：\n- 索取**原始文件**，并到土地登记机关（物权状况证明）或地籍部门核实。\n- 在支付大额款项前请**公证人**介入。\n- 警惕价格异常低廉或催促成交的交易。\n- 切勿在没有收据或合同的情况下支付现金。\n- 实地查看土地并核实边界（界桩）。\n- 优先选择有办公室和可见项目的正规开发商。",
    }),
  },
  {
    code: 'notaire', category: 'immobilier',
    keywords: 'notaire, role du notaire, acte de vente, acte notarie, compromis de vente, promesse de vente, signature, notary, deed of sale, notario, escritura, notar, kaufvertrag, 公证人, 买卖契约',
    question: { fr: 'Quel est le rôle du notaire ?', en: 'What does the notary do?', es: '¿Cuál es el papel del notario?', de: 'Welche Rolle hat der Notar?', zh: '公证人的作用是什么？' },
    answer: withNote({
      fr: "Le **notaire** sécurise la vente : il vérifie l'identité des parties et la situation juridique du bien, rédige la promesse puis l'**acte de vente**, perçoit les frais et droits, et accomplit les formalités d'enregistrement et de publicité foncière. Son intervention est fortement recommandée pour tout achat immobilier.",
      en: "The **notary** secures the sale: they check the parties' identities and the legal status of the property, draft the preliminary agreement and then the **deed of sale**, collect the fees and duties, and handle registration and land-registry formalities. Their involvement is strongly recommended for any property purchase.",
      es: "El **notario** asegura la venta: verifica la identidad de las partes y la situación jurídica del bien, redacta la promesa y luego la **escritura de venta**, cobra los gastos y derechos, y realiza los trámites de registro. Su intervención es muy recomendable en cualquier compra inmobiliaria.",
      de: "Der **Notar** sichert den Verkauf ab: Er prüft die Identität der Parteien und die Rechtslage der Immobilie, setzt den Vorvertrag und dann die **Kaufurkunde** auf, erhebt Gebühren und Abgaben und erledigt Registrierung und Grundbucheintragung. Seine Einschaltung wird bei jedem Immobilienkauf dringend empfohlen.",
      zh: "**公证人**保障交易安全：核实双方身份和房产的法律状况，起草预约合同和**买卖契约**，代收费用和税款，并办理登记和土地公示手续。任何房产购买都强烈建议委托公证人。",
    }),
  },
  {
    code: 'frais', category: 'immobilier',
    keywords: 'frais de notaire, frais d achat, droits d enregistrement, taxes, impots fonciers, frais annexes, cout total, closing costs, notary fees, taxes, gastos de notario, impuestos, notarkosten, steuern, nebenkosten, 公证费, 税费, 额外费用',
    question: { fr: "Quels frais prévoir lors d'un achat ?", en: 'What fees should I expect when buying?', es: '¿Qué gastos prever en una compra?', de: 'Mit welchen Nebenkosten muss ich rechnen?', zh: '购房需要预留哪些费用？' },
    answer: withNote({
      fr: "En plus du prix, prévoyez en général : les **frais et honoraires du notaire**, les **droits d'enregistrement** et de mutation, les frais de **publicité foncière**, et parfois des frais de bornage ou de dossier. Leur montant dépend du prix et de la nature du bien : demandez une **estimation écrite au notaire** avant de vous engager.",
      en: "On top of the price, generally plan for: **notary fees**, **registration and transfer duties**, **land-registry** fees, and sometimes surveying or file fees. The amounts depend on the price and type of property: ask the **notary for a written estimate** before committing.",
      es: "Además del precio, prevea en general: los **honorarios del notario**, los **derechos de registro** y de transmisión, los gastos de **publicidad registral**, y a veces gastos de amojonamiento o de expediente. Su importe depende del precio y del tipo de bien: pida una **estimación por escrito al notario** antes de comprometerse.",
      de: "Zusätzlich zum Preis sollten Sie in der Regel einplanen: **Notargebühren**, **Registrierungs- und Übertragungsabgaben**, Gebühren für die **Grundbucheintragung** und manchmal Vermessungs- oder Bearbeitungskosten. Die Höhe hängt vom Preis und der Art der Immobilie ab: Lassen Sie sich vorher eine **schriftliche Schätzung vom Notar** geben.",
      zh: "除房价外，一般还需预留：**公证费**、**登记和过户税**、**土地公示**费用，有时还有勘界费或手续费。金额取决于房价和房产类型，请在签约前向**公证人索取书面估算**。",
    }),
  },
  {
    code: 'financement', category: 'immobilier',
    keywords: 'financement, credit immobilier, pret immobilier, emprunt, banque, pret bancaire, apport personnel, taux, simulation, mortgage, home loan, bank loan, financing, credito hipotecario, prestamo, financiar, financiacion, hipoteca, finanzierung, finanzieren, hypothek, kredit, darlehen, 房贷, 贷款, 银行',
    question: { fr: 'Comment financer un achat immobilier ?', en: 'How can I finance a property purchase?', es: '¿Cómo financiar una compra inmobiliaria?', de: 'Wie finanziere ich einen Immobilienkauf?', zh: '如何为购房融资？' },
    answer: withNote({
      fr: "Les solutions courantes :\n- **Apport personnel** (épargne), souvent demandé par les banques.\n- **Crédit immobilier** auprès d'une banque : comparez plusieurs offres (durée, taux, assurance, frais de dossier).\n- **Offres dédiées à la diaspora**, proposées par certaines banques.\n- **Paiement échelonné** auprès du promoteur, selon les programmes.\nPour la Résidence Moderne, les conditions sont étudiées avec un conseiller : [WhatsApp]({{wa}}).",
      en: "Common solutions:\n- **Personal contribution** (savings), often required by banks.\n- **Mortgage** from a bank: compare several offers (term, rate, insurance, fees).\n- **Diaspora offers** provided by some banks.\n- **Instalment payments** with the developer, depending on the programme.\nFor the Modern Residence, terms are discussed with an advisor: [WhatsApp]({{wa}}).",
      es: "Las soluciones habituales:\n- **Aportación personal** (ahorro), a menudo exigida por los bancos.\n- **Crédito hipotecario** en un banco: compare varias ofertas (plazo, tipo, seguro, gastos).\n- **Ofertas para la diáspora** de algunos bancos.\n- **Pago fraccionado** con el promotor, según los programas.\nPara la Residencia Moderna, las condiciones se estudian con un asesor: [WhatsApp]({{wa}}).",
      de: "Übliche Lösungen:\n- **Eigenkapital** (Ersparnisse), von Banken oft verlangt.\n- **Immobilienkredit** bei einer Bank: Vergleichen Sie mehrere Angebote (Laufzeit, Zins, Versicherung, Gebühren).\n- **Angebote für die Diaspora** einiger Banken.\n- **Ratenzahlung** beim Bauträger, je nach Programm.\nFür die Moderne Residenz werden die Bedingungen mit einem Berater besprochen: [WhatsApp]({{wa}}).",
      zh: "常见方案：\n- **自有资金**（储蓄），银行通常要求一定比例。\n- 向银行申请**房屋贷款**：比较多家方案（期限、利率、保险、手续费）。\n- 部分银行提供的**海外侨民专项产品**。\n- 根据项目情况与开发商约定**分期付款**。\n现代住宅的付款条件可与顾问商定：[WhatsApp]({{wa}})。",
    }),
  },
  {
    code: 'diaspora', category: 'immobilier',
    keywords: 'diaspora, depuis l etranger, a distance, je vis a l etranger, senegalais de l exterieur, procuration, acheter a distance, abroad, from abroad, overseas, remote purchase, desde el extranjero, diaspora, aus dem ausland, 海外, 侨民, 远程购买',
    question: { fr: "Puis-je acheter depuis l'étranger ?", en: 'Can I buy from abroad?', es: '¿Puedo comprar desde el extranjero?', de: 'Kann ich aus dem Ausland kaufen?', zh: '我可以在海外购买吗？' },
    answer: withNote({
      fr: "Oui, c'est fréquent pour la diaspora. Bonnes pratiques :\n- échanger avec le promoteur par **WhatsApp ou visioconférence** et demander photos, vidéos et documents ;\n- confier les formalités à un **notaire** au Sénégal ;\n- donner si besoin une **procuration** à une personne de confiance ;\n- payer par **virement traçable**, jamais en liquide à un intermédiaire.\nNos conseillers peuvent vous accompagner à distance : [WhatsApp]({{wa}}).",
      en: "Yes, this is common for the diaspora. Good practices:\n- talk with the developer via **WhatsApp or video call** and ask for photos, videos and documents;\n- entrust the formalities to a **notary** in Senegal;\n- if needed, give a **power of attorney** to a trusted person;\n- pay by **traceable transfer**, never cash to an intermediary.\nOur advisors can support you remotely: [WhatsApp]({{wa}}).",
      es: "Sí, es habitual en la diáspora. Buenas prácticas:\n- hablar con el promotor por **WhatsApp o videollamada** y pedir fotos, vídeos y documentos;\n- confiar los trámites a un **notario** en Senegal;\n- si es necesario, dar un **poder** a una persona de confianza;\n- pagar por **transferencia rastreable**, nunca en efectivo a un intermediario.\nNuestros asesores pueden acompañarle a distancia: [WhatsApp]({{wa}}).",
      de: "Ja, das ist in der Diaspora üblich. Gute Praxis:\n- per **WhatsApp oder Videoanruf** mit dem Bauträger sprechen und Fotos, Videos und Unterlagen anfordern;\n- die Formalitäten einem **Notar** im Senegal übertragen;\n- bei Bedarf einer Vertrauensperson eine **Vollmacht** erteilen;\n- per **nachverfolgbarer Überweisung** zahlen, nie bar an Vermittler.\nUnsere Berater können Sie aus der Ferne begleiten: [WhatsApp]({{wa}}).",
      zh: "可以，海外侨民经常这样购房。建议：\n- 通过 **WhatsApp 或视频通话**与开发商沟通，索取照片、视频和文件；\n- 委托塞内加尔的**公证人**办理手续；\n- 如有需要，向可信赖的人出具**授权委托书**；\n- 通过**可追溯的转账**付款，切勿向中间人支付现金。\n我们的顾问可以为您提供远程服务：[WhatsApp]({{wa}})。",
    }),
  },
  {
    code: 'construire', category: 'immobilier',
    keywords: 'construire, construction, faire construire, batir ma maison, permis de construire, autorisation de construire, architecte, plans, etude de sol, chantier, suivi de chantier, build a house, building permit, construction, construir, permiso de construccion, bauen, baugenehmigung, 建房, 建筑许可, 施工',
    question: { fr: 'Comment faire construire sa maison ?', en: 'How do I build my house?', es: '¿Cómo construir mi casa?', de: 'Wie baue ich mein Haus?', zh: '如何建造自己的房子？' },
    answer: withNote({
      fr: "Les étapes habituelles :\n- s'assurer que le terrain est **juridiquement sûr** et viabilisé ;\n- faire dessiner les **plans** par un architecte, avec une étude de sol si nécessaire ;\n- déposer la demande de **permis de construire** auprès des services compétents ;\n- choisir une entreprise sérieuse et établir un **contrat** avec devis et délais ;\n- assurer un **suivi de chantier** régulier.\nLe groupe accompagne aussi les projets de construction : [Services](/services).",
      en: "The usual steps:\n- make sure the land is **legally secure** and serviced;\n- have **plans** drawn by an architect, with a soil study if needed;\n- apply for a **building permit** with the relevant authorities;\n- choose a reliable contractor and sign a **contract** with quote and deadlines;\n- ensure regular **site supervision**.\nThe group also supports construction projects: [Services](/services).",
      es: "Las etapas habituales:\n- asegurarse de que el terreno es **jurídicamente seguro** y urbanizado;\n- encargar los **planos** a un arquitecto, con estudio de suelo si es necesario;\n- solicitar el **permiso de construcción** ante los servicios competentes;\n- elegir una empresa seria y firmar un **contrato** con presupuesto y plazos;\n- asegurar un **seguimiento de obra** regular.\nEl grupo también acompaña proyectos de construcción: [Servicios](/services).",
      de: "Die üblichen Schritte:\n- sicherstellen, dass das Grundstück **rechtlich sicher** und erschlossen ist;\n- **Pläne** von einem Architekten zeichnen lassen, bei Bedarf mit Bodengutachten;\n- die **Baugenehmigung** bei den zuständigen Stellen beantragen;\n- ein seriöses Unternehmen wählen und einen **Vertrag** mit Angebot und Fristen schließen;\n- eine regelmäßige **Bauüberwachung** sicherstellen.\nDie Gruppe begleitet auch Bauprojekte: [Leistungen](/services).",
      zh: "一般步骤：\n- 确保土地**法律状态安全**且已通水电路；\n- 请建筑师设计**图纸**，必要时进行地质勘察；\n- 向主管部门申请**建筑许可证**；\n- 选择可靠的施工企业，签订包含报价和工期的**合同**；\n- 定期进行**施工监督**。\n集团也提供建设项目支持：[服务](/services)。",
    }),
  },
  {
    code: 'investir-immobilier', category: 'immobilier',
    keywords: 'pourquoi investir dans l immobilier, investissement immobilier, placement immobilier, rentabilite locative, revenus locatifs, plus value, patrimoine, real estate investment, rental yield, rental income, inversion inmobiliaria, rentabilidad, immobilieninvestition, mietrendite, 房地产投资, 租金收益, 资产',
    question: { fr: "Pourquoi investir dans l'immobilier ?", en: 'Why invest in real estate?', es: '¿Por qué invertir en inmobiliaria?', de: 'Warum in Immobilien investieren?', zh: '为什么投资房地产？' },
    answer: withNote({
      fr: "L'immobilier est un placement **concret et durable** : il constitue un patrimoine, peut générer des **revenus locatifs** et prendre de la valeur dans le temps. Comme tout investissement, il comporte des risques (statut juridique, emplacement, vacance locative) : choisissez un projet sécurisé, bien situé et porté par un promoteur fiable. Découvrez la [Résidence Moderne](/projets).",
      en: "Real estate is a **tangible, long-term** investment: it builds wealth, can generate **rental income** and gain value over time. Like any investment, it carries risks (legal status, location, vacancy): choose a secure, well-located project run by a reliable developer. Discover the [Modern Residence](/projets).",
      es: "La inmobiliaria es una inversión **concreta y duradera**: constituye un patrimonio, puede generar **ingresos por alquiler** y revalorizarse con el tiempo. Como toda inversión, tiene riesgos (situación jurídica, ubicación, desocupación): elija un proyecto seguro, bien situado y llevado por un promotor fiable. Descubra la [Residencia Moderna](/projets).",
      de: "Immobilien sind eine **greifbare, langfristige** Anlage: Sie bilden Vermögen, können **Mieteinnahmen** erzielen und an Wert gewinnen. Wie jede Investition birgt sie Risiken (Rechtsstatus, Lage, Leerstand): Wählen Sie ein sicheres, gut gelegenes Projekt eines zuverlässigen Bauträgers. Entdecken Sie die [Moderne Residenz](/projets).",
      zh: "房地产是一种**实在且长期**的投资：可以积累资产、带来**租金收入**并随时间增值。与任何投资一样，它也存在风险（法律状态、地段、空置），请选择安全、地段好且由可靠开发商开发的项目。了解[现代住宅](/projets)。",
    }),
  },
  {
    code: 'location', category: 'immobilier',
    keywords: 'louer, location, mettre en location, locataire, bail de location, loyer, caution, etat des lieux, rent, renting, tenant, rental agreement, deposit, alquilar, alquiler, inquilino, mieten, vermieten, miete, kaution, 租房, 出租, 租金, 押金',
    question: { fr: 'Comment bien louer un logement ?', en: 'How do I rent out or rent a home properly?', es: '¿Cómo alquilar bien una vivienda?', de: 'Wie vermiete oder miete ich richtig?', zh: '如何妥善出租或租房？' },
    answer: withNote({
      fr: "Pour une location sereine :\n- signez un **contrat de bail écrit** précisant loyer, durée, charges et conditions ;\n- prévoyez une **caution** et un **état des lieux** à l'entrée et à la sortie, avec photos ;\n- conservez les **quittances** de loyer ;\n- vérifiez le sérieux du locataire ou du bailleur.\nPropriétaire ? Notre service de **gestion immobilière** peut s'occuper de votre bien : [Services](/services).",
      en: "For a smooth rental:\n- sign a **written lease** stating rent, term, charges and conditions;\n- plan a **deposit** and a **check-in/check-out inventory** with photos;\n- keep the rent **receipts**;\n- check the reliability of the tenant or landlord.\nOwner? Our **property management** service can look after your property: [Services](/services).",
      es: "Para un alquiler tranquilo:\n- firme un **contrato de arrendamiento escrito** con alquiler, duración, gastos y condiciones;\n- prevea una **fianza** y un **inventario** de entrada y salida, con fotos;\n- conserve los **recibos** de alquiler;\n- compruebe la seriedad del inquilino o del arrendador.\n¿Propietario? Nuestro servicio de **gestión inmobiliaria** puede ocuparse de su bien: [Servicios](/services).",
      de: "Für eine entspannte Vermietung:\n- einen **schriftlichen Mietvertrag** mit Miete, Laufzeit, Nebenkosten und Bedingungen abschließen;\n- eine **Kaution** und ein **Übergabeprotokoll** bei Ein- und Auszug mit Fotos vorsehen;\n- **Mietquittungen** aufbewahren;\n- die Zuverlässigkeit von Mieter oder Vermieter prüfen.\nEigentümer? Unsere **Immobilienverwaltung** kümmert sich um Ihr Objekt: [Leistungen](/services).",
      zh: "顺利租赁的要点：\n- 签订**书面租赁合同**，写明租金、期限、费用和条件；\n- 约定**押金**，入住和退租时进行带照片的**房屋交接检查**；\n- 保留租金**收据**；\n- 核实租客或房东的可靠性。\n您是业主？我们的**物业管理**服务可以帮您打理房产：[服务](/services)。",
    }),
  },
  {
    code: 'vendre', category: 'immobilier',
    keywords: 'vendre, vendre mon bien, vendre ma maison, vendre mon terrain, mise en vente, estimation, estimer, valeur de mon bien, sell, sell my house, valuation, vender, tasacion, verkaufen, bewertung, 卖房, 出售, 估价',
    question: { fr: 'Comment vendre mon bien ?', en: 'How do I sell my property?', es: '¿Cómo vender mi inmueble?', de: 'Wie verkaufe ich meine Immobilie?', zh: '如何出售我的房产？' },
    answer: withNote({
      fr: "Pour vendre dans de bonnes conditions :\n- rassemblez les **documents** (titre ou acte, plans, autorisations) ;\n- faites **estimer** le bien au prix du marché ;\n- présentez-le avec de bonnes photos et une description précise ;\n- passez par un **notaire** pour la promesse et l'acte de vente.\nNotre service de **gestion immobilière** peut vous conseiller : décrivez votre bien sur [WhatsApp]({{wa}}).",
      en: "To sell under good conditions:\n- gather the **documents** (title or deed, plans, permits);\n- have the property **valued** at market price;\n- present it with good photos and an accurate description;\n- use a **notary** for the preliminary agreement and the deed of sale.\nOur **property management** service can advise you: describe your property on [WhatsApp]({{wa}}).",
      es: "Para vender en buenas condiciones:\n- reúna los **documentos** (título o escritura, planos, permisos);\n- haga **tasar** el bien a precio de mercado;\n- preséntelo con buenas fotos y una descripción precisa;\n- acuda a un **notario** para la promesa y la escritura de venta.\nNuestro servicio de **gestión inmobiliaria** puede asesorarle: describa su bien por [WhatsApp]({{wa}}).",
      de: "Für einen guten Verkauf:\n- die **Unterlagen** zusammenstellen (Titel oder Urkunde, Pläne, Genehmigungen);\n- die Immobilie zum Marktpreis **bewerten** lassen;\n- sie mit guten Fotos und einer genauen Beschreibung präsentieren;\n- einen **Notar** für Vorvertrag und Kaufurkunde einschalten.\nUnsere **Immobilienverwaltung** berät Sie: Beschreiben Sie Ihre Immobilie auf [WhatsApp]({{wa}}).",
      zh: "顺利出售的要点：\n- 准备**文件**（产权证或契约、图纸、许可证）；\n- 按市场价格进行**估价**；\n- 配上清晰的照片和准确的描述；\n- 委托**公证人**办理预约合同和买卖契约。\n我们的**物业管理**服务可以为您提供建议：请在 [WhatsApp]({{wa}}) 上描述您的房产。",
    }),
  },
  {
    code: 'documents-achat', category: 'immobilier',
    keywords: 'documents, pieces a fournir, papiers necessaires, dossier, quels documents, justificatifs, carte d identite, passeport, documents needed, required documents, documentos necesarios, unterlagen, dokumente, 所需文件, 材料',
    question: { fr: 'Quels documents faut-il pour acheter ?', en: 'Which documents are needed to buy?', es: '¿Qué documentos se necesitan para comprar?', de: 'Welche Unterlagen brauche ich für den Kauf?', zh: '购房需要哪些文件？' },
    answer: withNote({
      fr: "En général, l'acheteur fournit une **pièce d'identité** valide (carte d'identité ou passeport) et, en cas de crédit, les **justificatifs de revenus** demandés par la banque. Du côté du bien, il faut le **titre ou l'acte** de propriété, les plans et les autorisations. La liste exacte vous est donnée par le notaire ou par nos conseillers : [WhatsApp]({{wa}}).",
      en: "Generally, the buyer provides a valid **ID** (identity card or passport) and, if borrowing, the **proof of income** requested by the bank. For the property, you need the **title or deed**, plans and permits. The exact list is given by the notary or our advisors: [WhatsApp]({{wa}}).",
      es: "En general, el comprador aporta un **documento de identidad** válido (DNI o pasaporte) y, si hay crédito, los **justificantes de ingresos** que pida el banco. Por parte del bien, se necesita el **título o la escritura**, los planos y los permisos. La lista exacta se la da el notario o nuestros asesores: [WhatsApp]({{wa}}).",
      de: "In der Regel legt der Käufer einen gültigen **Ausweis** (Personalausweis oder Reisepass) vor und bei einer Finanzierung die von der Bank verlangten **Einkommensnachweise**. Für die Immobilie werden der **Titel oder die Urkunde**, Pläne und Genehmigungen benötigt. Die genaue Liste erhalten Sie vom Notar oder unseren Beratern: [WhatsApp]({{wa}}).",
      zh: "通常买方需提供有效的**身份证件**（身份证或护照），如需贷款还需提供银行要求的**收入证明**。房产方面需要**产权证或契约**、图纸和许可证。具体清单可向公证人或我们的顾问获取：[WhatsApp]({{wa}})。",
    }),
  },
  {
    code: 'villa-ou-appartement', category: 'immobilier',
    keywords: 'villa ou appartement, maison ou appartement, appartement, immeuble, difference villa appartement, house or apartment, villa or flat, casa o piso, apartamento, haus oder wohnung, wohnung, 别墅还是公寓, 公寓',
    question: { fr: 'Villa ou appartement : que choisir ?', en: 'Villa or apartment: which to choose?', es: '¿Villa o apartamento?', de: 'Villa oder Wohnung?', zh: '别墅还是公寓？' },
    answer: withNote({
      fr: "Une **villa** offre plus d'espace, un terrain privé, de l'intimité et des possibilités d'agrandissement ; elle convient aux familles. Un **appartement** demande souvent un budget d'entrée plus faible et moins d'entretien, en zone plus dense. Tout dépend de votre famille, de votre budget et de votre projet (habiter ou louer). Les villas de la [Résidence Moderne](/projets) sont toutes sur 225 m².",
      en: "A **villa** offers more space, a private plot, privacy and room to extend; it suits families. An **apartment** often needs a lower entry budget and less upkeep, in denser areas. It all depends on your family, budget and plans (live in or rent out). The [Modern Residence](/projets) villas all sit on 225 m².",
      es: "Una **villa** ofrece más espacio, terreno privado, intimidad y posibilidades de ampliación; conviene a las familias. Un **apartamento** suele requerir un presupuesto de entrada menor y menos mantenimiento, en zonas más densas. Todo depende de su familia, su presupuesto y su proyecto (vivir o alquilar). Las villas de la [Residencia Moderna](/projets) están todas sobre 225 m².",
      de: "Eine **Villa** bietet mehr Platz, ein eigenes Grundstück, Privatsphäre und Erweiterungsmöglichkeiten; sie eignet sich für Familien. Eine **Wohnung** erfordert oft ein geringeres Einstiegsbudget und weniger Pflege, in dichteren Lagen. Es hängt von Familie, Budget und Vorhaben ab (selbst wohnen oder vermieten). Die Villen der [Modernen Residenz](/projets) stehen alle auf 225 m².",
      zh: "**别墅**空间更大，拥有私人地块和私密性，并可扩建，适合家庭。**公寓**通常入门预算较低、维护较少，多位于人口密集区。选择取决于您的家庭、预算和用途（自住或出租）。[现代住宅](/projets)的别墅均位于 225 m² 地块上。",
    }),
  },
  {
    code: 'choisir-emplacement', category: 'immobilier',
    keywords: 'quel quartier, choisir un quartier, emplacement, bien situe, ou acheter, meilleur endroit, zone, choose a location, best area, where to buy, que barrio, donde comprar, welche gegend, wo kaufen, 哪个区, 地段, 在哪里买',
    question: { fr: 'Comment choisir un bon emplacement ?', en: 'How do I choose a good location?', es: '¿Cómo elegir una buena ubicación?', de: 'Wie wähle ich eine gute Lage?', zh: '如何选择好的地段？' },
    answer: withNote({
      fr: "Les critères qui comptent : **l'accès** (routes, transports), la **proximité des services** (écoles, santé, commerces), la **sécurité**, la **viabilisation** (eau, électricité, assainissement), le **statut foncier** et les projets d'aménagement prévus dans la zone. Une cité planifiée comme la [Résidence Moderne](/projets) réunit ces éléments dès sa conception.",
      en: "The criteria that matter: **access** (roads, transport), **nearby services** (schools, healthcare, shops), **safety**, **utilities** (water, electricity, sewerage), the **land status** and planned developments in the area. A planned community like the [Modern Residence](/projets) brings these together from the design stage.",
      es: "Los criterios importantes: el **acceso** (carreteras, transporte), la **cercanía de servicios** (escuelas, salud, comercios), la **seguridad**, la **urbanización** (agua, electricidad, saneamiento), el **estatus del suelo** y los proyectos previstos en la zona. Una ciudad planificada como la [Residencia Moderna](/projets) reúne estos elementos desde su diseño.",
      de: "Wichtige Kriterien: **Erreichbarkeit** (Straßen, Verkehr), **nahe Versorgung** (Schulen, Gesundheit, Geschäfte), **Sicherheit**, **Erschließung** (Wasser, Strom, Abwasser), der **Grundstücksstatus** und geplante Entwicklungen in der Gegend. Eine geplante Siedlung wie die [Moderne Residenz](/projets) vereint diese Elemente von Anfang an.",
      zh: "重要标准：**交通**（道路、公共交通）、**周边配套**（学校、医疗、商店）、**安全性**、**基础设施**（水、电、排污）、**土地状态**以及区域规划。像[现代住宅](/projets)这样的规划社区在设计之初就兼顾了这些要素。",
    }),
  },
];
