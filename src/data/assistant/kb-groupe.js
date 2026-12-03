// Base de connaissance de l'assistant — conversation, groupe, plateforme.
// Les repères {{…}} sont remplacés à l'affichage par le contenu à jour du site (administration) :
// {{fixe}} {{whatsapp}} {{email}} {{adresse}} {{maps}} {{wa}} {{services}} {{partenaires}} {{afrique}}
// {{entreprises}} {{villas}} {{villa:CODE}} {{capacite}} {{operations}} {{engagements}} {{commodites}} {{lotissement}}

export const KB_GROUPE = [
  // ───────── Conversation ─────────
  {
    code: 'bonjour', category: 'conversation',
    keywords: 'bonjour, salut, bonsoir, coucou, hello, hi, hey, good morning, hola, buenos dias, buenas, hallo, guten tag, guten morgen, 你好, 您好, salam, assalamou aleykoum, nanga def',
    question: { fr: 'Bonjour', en: 'Hello', es: 'Hola', de: 'Hallo', zh: '你好' },
    answer: {
      fr: "Bonjour et bienvenue ! Je suis l'assistant de **Groupe Ndoye Africa Holding**. Posez-moi vos questions sur la Résidence Moderne, nos villas, nos services, l'investissement, la plateforme ou l'immobilier en général.",
      en: "Hello and welcome! I am the **Groupe Ndoye Africa Holding** assistant. Ask me about the Modern Residence, our villas, our services, investment, the platform or real estate in general.",
      es: "¡Hola y bienvenido! Soy el asistente de **Groupe Ndoye Africa Holding**. Pregúnteme sobre la Residencia Moderna, nuestras villas, nuestros servicios, la inversión, la plataforma o el sector inmobiliario en general.",
      de: "Hallo und willkommen! Ich bin der Assistent von **Groupe Ndoye Africa Holding**. Fragen Sie mich zur Modernen Residenz, unseren Villen, unseren Leistungen, Investitionen, der Plattform oder zu Immobilien im Allgemeinen.",
      zh: "您好，欢迎！我是 **Groupe Ndoye Africa Holding** 的助手。您可以向我咨询现代住宅、别墅、我们的服务、投资、平台或一般房地产问题。",
    },
  },
  {
    code: 'merci', category: 'conversation',
    keywords: 'merci, merci beaucoup, super, parfait, genial, top, thanks, thank you, great, perfect, gracias, perfecto, danke, vielen dank, 谢谢, 感谢, jerejef',
    question: { fr: 'Merci', en: 'Thank you', es: 'Gracias', de: 'Danke', zh: '谢谢' },
    answer: {
      fr: "Avec plaisir ! Si vous avez une autre question, je suis là. Pour parler à un conseiller, écrivez-nous sur [WhatsApp]({{wa}}).",
      en: "You're welcome! If you have another question, I'm here. To speak with an advisor, write to us on [WhatsApp]({{wa}}).",
      es: "¡Con gusto! Si tiene otra pregunta, aquí estoy. Para hablar con un asesor, escríbanos por [WhatsApp]({{wa}}).",
      de: "Gern geschehen! Bei weiteren Fragen bin ich für Sie da. Um mit einem Berater zu sprechen, schreiben Sie uns auf [WhatsApp]({{wa}}).",
      zh: "不客气！如有其他问题，我随时为您解答。如需与顾问交流，请通过 [WhatsApp]({{wa}}) 联系我们。",
    },
  },
  {
    code: 'au-revoir', category: 'conversation',
    keywords: 'au revoir, a bientot, bonne journee, bonne soiree, bye, goodbye, see you, adios, hasta luego, tschuss, auf wiedersehen, 再见',
    question: { fr: 'Au revoir', en: 'Goodbye', es: 'Adiós', de: 'Auf Wiedersehen', zh: '再见' },
    answer: {
      fr: "Merci de votre visite et à bientôt chez **Groupe Ndoye Africa Holding** ! Bâtir l'Afrique de demain.",
      en: "Thank you for your visit, see you soon at **Groupe Ndoye Africa Holding**! Building tomorrow's Africa.",
      es: "¡Gracias por su visita y hasta pronto en **Groupe Ndoye Africa Holding**! Construyendo el África del mañana.",
      de: "Danke für Ihren Besuch und bis bald bei **Groupe Ndoye Africa Holding**! Das Afrika von morgen bauen.",
      zh: "感谢您的访问，期待再次与您相见！**Groupe Ndoye Africa Holding** —— 建设明日非洲。",
    },
  },
  {
    code: 'assistant', category: 'conversation',
    keywords: 'qui es tu, tu es qui, assistant, robot, chatbot, ia, intelligence artificielle, que peux tu faire, aide, aidez moi, help, who are you, what can you do, quien eres, ayuda, wer bist du, hilfe, 你是谁, 帮助',
    question: { fr: 'Que pouvez-vous faire ?', en: 'What can you do?', es: '¿Qué puede hacer?', de: 'Was können Sie tun?', zh: '你能做什么？' },
    answer: {
      fr: "Je réponds à vos questions sur :\n- la **Résidence Moderne** et ses villas F3, F4 et F5\n- les **services** et les **projets** du groupe\n- l'**investissement** et la **collaboration**\n- l'utilisation de la **plateforme**\n- l'**immobilier au Sénégal** (achat, titre foncier, financement…)\nPour un prix ou un rendez-vous, un conseiller vous répond sur [WhatsApp]({{wa}}).",
      en: "I can answer your questions about:\n- the **Modern Residence** and its F3, F4 and F5 villas\n- the group's **services** and **projects**\n- **investment** and **collaboration**\n- how to use the **platform**\n- **real estate in Senegal** (buying, land title, financing…)\nFor a price or an appointment, an advisor will answer on [WhatsApp]({{wa}}).",
      es: "Respondo a sus preguntas sobre:\n- la **Residencia Moderna** y sus villas F3, F4 y F5\n- los **servicios** y **proyectos** del grupo\n- la **inversión** y la **colaboración**\n- el uso de la **plataforma**\n- el **sector inmobiliario en Senegal** (compra, título de propiedad, financiación…)\nPara un precio o una cita, un asesor le responde por [WhatsApp]({{wa}}).",
      de: "Ich beantworte Ihre Fragen zu:\n- der **Modernen Residenz** und ihren Villen F3, F4 und F5\n- den **Leistungen** und **Projekten** der Gruppe\n- **Investitionen** und **Zusammenarbeit**\n- der Nutzung der **Plattform**\n- **Immobilien im Senegal** (Kauf, Grundbuchtitel, Finanzierung…)\nFür einen Preis oder einen Termin antwortet Ihnen ein Berater auf [WhatsApp]({{wa}}).",
      zh: "我可以回答以下问题：\n- **现代住宅**及其 F3、F4、F5 别墅\n- 集团的**服务**和**项目**\n- **投资**与**合作**\n- **平台**的使用方法\n- **塞内加尔房地产**（购买、土地产权、融资等）\n如需报价或预约，顾问会在 [WhatsApp]({{wa}}) 上为您解答。",
    },
  },

  // ───────── Le groupe ─────────
  {
    code: 'groupe', category: 'groupe',
    keywords: 'gnah, g.n.a.h, groupe ndoye, ndoye, qui etes vous, qui sommes nous, presentation, presentez, votre entreprise, la societe, about, who are you company, about the company, your company, the company, company, firm, quienes son, la empresa, uber uns, das unternehmen, 关于, 公司介绍, 集团',
    question: { fr: 'Qui est Groupe Ndoye Africa Holding ?', en: 'Who is Groupe Ndoye Africa Holding?', es: '¿Quién es Groupe Ndoye Africa Holding?', de: 'Wer ist Groupe Ndoye Africa Holding?', zh: 'Groupe Ndoye Africa Holding 是谁？' },
    answer: {
      fr: "**Groupe Ndoye Africa Holding (G.N.A.H)** est présent depuis **2015**. Le groupe est spécialisé dans le développement et la structuration de projets, l'infrastructure publique, l'agriculture, la construction et l'immobilier. Ses bureaux sont aux **Almadies, à Dakar**. En savoir plus : [À propos](/a-propos).",
      en: "**Groupe Ndoye Africa Holding (G.N.A.H)** has been active since **2015**. The group specialises in project development and structuring, public infrastructure, agriculture, construction and real estate. Its offices are in **Almadies, Dakar**. Learn more: [About](/a-propos).",
      es: "**Groupe Ndoye Africa Holding (G.N.A.H)** está presente desde **2015**. El grupo está especializado en desarrollo y estructuración de proyectos, infraestructura pública, agricultura, construcción e inmobiliaria. Sus oficinas están en **Almadies, Dakar**. Más información: [Acerca de](/a-propos).",
      de: "**Groupe Ndoye Africa Holding (G.N.A.H)** ist seit **2015** tätig. Die Gruppe ist auf Projektentwicklung und -strukturierung, öffentliche Infrastruktur, Landwirtschaft, Bau und Immobilien spezialisiert. Ihr Büro befindet sich in **Almadies, Dakar**. Mehr dazu: [Über uns](/a-propos).",
      zh: "**Groupe Ndoye Africa Holding（G.N.A.H）** 自 **2015 年**起开展业务，专注于项目开发与结构设计、公共基础设施、农业、建筑和房地产。办公室位于**达喀尔 Almadies**。了解更多：[关于我们](/a-propos)。",
    },
  },
  {
    code: 'histoire', category: 'groupe',
    keywords: 'depuis quand, creation, cree, fondee, fondation, 2015, histoire, experience, combien d annees, anciennete, since when, founded, company founded, when was, established, history, years of experience, desde cuando, fundada, historia, seit wann, gegrundet, geschichte, 成立, 历史, 哪一年',
    question: { fr: 'Depuis quand existe le groupe ?', en: 'Since when has the group existed?', es: '¿Desde cuándo existe el grupo?', de: 'Seit wann gibt es die Gruppe?', zh: '集团成立于何时？' },
    answer: {
      fr: "Le groupe est présent sur le marché depuis **2015**, soit **plus de 10 ans d'expérience** dans les grands projets africains : immobilier, infrastructures, agriculture et énergie.",
      en: "The group has been on the market since **2015**, which means **more than 10 years of experience** in major African projects: real estate, infrastructure, agriculture and energy.",
      es: "El grupo está en el mercado desde **2015**, es decir, **más de 10 años de experiencia** en grandes proyectos africanos: inmobiliaria, infraestructuras, agricultura y energía.",
      de: "Die Gruppe ist seit **2015** am Markt, also **mehr als 10 Jahre Erfahrung** mit großen afrikanischen Projekten: Immobilien, Infrastruktur, Landwirtschaft und Energie.",
      zh: "集团自 **2015 年**进入市场，在非洲大型项目（房地产、基础设施、农业和能源）方面拥有 **10 年以上经验**。",
    },
  },
  {
    code: 'equipe', category: 'groupe',
    keywords: 'equipe, experts, ingenieurs, architectes, techniciens, specialistes, personnel, team, engineers, architects, equipo, ingenieros, team, ingenieure, architekten, 团队, 工程师, 建筑师',
    question: { fr: "Qui compose l'équipe ?", en: 'Who is on the team?', es: '¿Quién forma el equipo?', de: 'Wer gehört zum Team?', zh: '团队由哪些人组成？' },
    answer: {
      fr: "Le groupe s'appuie sur une équipe de **spécialistes, techniciens, ingénieurs et architectes**, qui apporte l'expertise nécessaire pour mener chaque projet à bien, de la conception à la livraison.",
      en: "The group relies on a team of **specialists, technicians, engineers and architects**, bringing the expertise needed to carry each project through, from design to delivery.",
      es: "El grupo cuenta con un equipo de **especialistas, técnicos, ingenieros y arquitectos**, que aporta la experiencia necesaria para llevar a cabo cada proyecto, del diseño a la entrega.",
      de: "Die Gruppe stützt sich auf ein Team aus **Spezialisten, Technikern, Ingenieuren und Architekten**, das die nötige Expertise für jedes Projekt mitbringt – von der Planung bis zur Übergabe.",
      zh: "集团拥有由**专家、技术人员、工程师和建筑师**组成的团队，具备从设计到交付顺利完成每个项目所需的专业能力。",
    },
  },
  {
    code: 'engagements', category: 'groupe',
    keywords: 'engagements, valeurs, valeur, ethique, qualite, durable, transparence, confiance, commitments, values, compromisos, valores, werte, verpflichtungen, 承诺, 价值观',
    question: { fr: 'Quelles sont vos valeurs ?', en: 'What are your values?', es: '¿Cuáles son sus valores?', de: 'Was sind Ihre Werte?', zh: '你们的价值观是什么？' },
    answer: {
      fr: "Nos engagements :\n{{engagements}}\nDétails sur la page [Engagements](/engagements).",
      en: "Our commitments:\n{{engagements}}\nDetails on the [Commitments](/engagements) page.",
      es: "Nuestros compromisos:\n{{engagements}}\nDetalles en la página [Compromisos](/engagements).",
      de: "Unsere Verpflichtungen:\n{{engagements}}\nDetails auf der Seite [Verpflichtungen](/engagements).",
      zh: "我们的承诺：\n{{engagements}}\n详情请见[承诺](/engagements)页面。",
    },
  },
  {
    code: 'slogan', category: 'groupe',
    keywords: 'slogan, devise, mission, vision, batir l afrique, afrique de demain, building tomorrow, tomorrow s africa, construyendo, manana, afrika von morgen, 建设明日非洲, 使命, 愿景',
    question: { fr: 'Quelle est votre mission ?', en: 'What is your mission?', es: '¿Cuál es su misión?', de: 'Was ist Ihre Mission?', zh: '你们的使命是什么？' },
    answer: {
      fr: "Notre mission tient en une phrase : **Bâtir l'Afrique de demain**. Nous faisons de l'immobilier au vrai sens du mot, et nous accompagnons les projets de développement, d'infrastructure, d'agriculture et d'énergie, de la conception à la livraison.",
      en: "Our mission fits in one sentence: **Building tomorrow's Africa**. We do real estate in the truest sense, and we support development, infrastructure, agriculture and energy projects, from design to delivery.",
      es: "Nuestra misión cabe en una frase: **Construir el África del mañana**. Hacemos inmobiliaria en el verdadero sentido de la palabra y acompañamos proyectos de desarrollo, infraestructura, agricultura y energía, del diseño a la entrega.",
      de: "Unsere Mission in einem Satz: **Das Afrika von morgen bauen**. Wir machen Immobilien im wahrsten Sinne des Wortes und begleiten Entwicklungs-, Infrastruktur-, Landwirtschafts- und Energieprojekte von der Planung bis zur Übergabe.",
      zh: "我们的使命可以用一句话概括：**建设明日非洲**。我们践行真正意义上的房地产事业，并从设计到交付全程支持开发、基础设施、农业和能源项目。",
    },
  },
  {
    code: 'diademe', category: 'groupe',
    keywords: 'diademe, le diademe, club d affaires, club des affaires, business club, club de negocios, wirtschaftsclub, 商业俱乐部',
    question: { fr: "Qu'est-ce que le club d'affaires Le Diadème ?", en: 'What is the Le Diadème business club?', es: '¿Qué es el club de negocios Le Diadème?', de: 'Was ist der Wirtschaftsclub Le Diadème?', zh: 'Le Diadème 商业俱乐部是什么？' },
    answer: {
      fr: "**Le Diadème** est le club d'affaires qui réunit, avec le consortium **Hassaman State**, des entreprises partenaires du groupe. Vous les retrouvez à la même adresse que nous, aux **Almadies, à Dakar**. Pour en savoir plus ou rencontrer l'équipe, écrivez-nous sur [WhatsApp]({{wa}}).",
      en: "**Le Diadème** is the business club that brings together, with the **Hassaman State** consortium, partner companies of the group. You will find them at the same address as us, in **Almadies, Dakar**. To learn more or meet the team, write to us on [WhatsApp]({{wa}}).",
      es: "**Le Diadème** es el club de negocios que reúne, junto con el consorcio **Hassaman State**, a empresas socias del grupo. Se encuentran en la misma dirección que nosotros, en **Almadies, Dakar**. Para saber más o conocer al equipo, escríbanos por [WhatsApp]({{wa}}).",
      de: "**Le Diadème** ist der Wirtschaftsclub, der zusammen mit dem Konsortium **Hassaman State** Partnerunternehmen der Gruppe vereint. Sie finden sie an derselben Adresse wie uns, in **Almadies, Dakar**. Mehr erfahren oder das Team treffen: schreiben Sie uns auf [WhatsApp]({{wa}}).",
      zh: "**Le Diadème** 是一家商业俱乐部，与 **Hassaman State** 联合体一起汇聚了集团的合作企业。它们与我们位于同一地址：**达喀尔 Almadies**。如需了解更多或与团队会面，请通过 [WhatsApp]({{wa}}) 联系我们。",
    },
  },
  {
    code: 'hassaman', category: 'groupe',
    keywords: 'hassaman, hassaman state, consortium, consorcio, konsortium, ltc advisory, citrine, belle cite, acimmo, sobus, safar, intracon, guelewar, ougkou, nebeday, delta green, w2b, pandor, 联合体, 财团',
    question: { fr: "Qu'est-ce que le consortium Hassaman State ?", en: 'What is the Hassaman State consortium?', es: '¿Qué es el consorcio Hassaman State?', de: 'Was ist das Konsortium Hassaman State?', zh: 'Hassaman State 联合体是什么？' },
    answer: {
      fr: "**Hassaman State** est le consortium qui regroupe, avec le club d'affaires **Le Diadème**, des entreprises partenaires du groupe, à la même adresse aux **Almadies**. Les entreprises du consortium : LTC Advisory, Terratransport, Citrine Holding, Belle Cité Immobilier, ACIMMO Group, Sobus Groupe, 18 Safar Industrie, Intracon Corporation, Guélewar Industrie, Ougkou Technologie, Nebeday Corporation, Delta Green, W2B, AzaRatti, PanDor, AzaRatti 1 of 1.\nVoir aussi la page [Entreprises](/entreprises).",
      en: "**Hassaman State** is the consortium that groups, together with the **Le Diadème** business club, partner companies of the group, at the same address in **Almadies**. The consortium companies: LTC Advisory, Terratransport, Citrine Holding, Belle Cité Immobilier, ACIMMO Group, Sobus Groupe, 18 Safar Industrie, Intracon Corporation, Guélewar Industrie, Ougkou Technologie, Nebeday Corporation, Delta Green, W2B, AzaRatti, PanDor, AzaRatti 1 of 1.\nSee also the [Companies](/entreprises) page.",
      es: "**Hassaman State** es el consorcio que agrupa, junto con el club de negocios **Le Diadème**, a empresas socias del grupo, en la misma dirección en **Almadies**. Las empresas del consorcio: LTC Advisory, Terratransport, Citrine Holding, Belle Cité Immobilier, ACIMMO Group, Sobus Groupe, 18 Safar Industrie, Intracon Corporation, Guélewar Industrie, Ougkou Technologie, Nebeday Corporation, Delta Green, W2B, AzaRatti, PanDor, AzaRatti 1 of 1.\nVea también la página [Empresas](/entreprises).",
      de: "**Hassaman State** ist das Konsortium, das zusammen mit dem Wirtschaftsclub **Le Diadème** Partnerunternehmen der Gruppe an derselben Adresse in **Almadies** vereint. Die Unternehmen des Konsortiums: LTC Advisory, Terratransport, Citrine Holding, Belle Cité Immobilier, ACIMMO Group, Sobus Groupe, 18 Safar Industrie, Intracon Corporation, Guélewar Industrie, Ougkou Technologie, Nebeday Corporation, Delta Green, W2B, AzaRatti, PanDor, AzaRatti 1 of 1.\nSiehe auch Seite [Unternehmen](/entreprises).",
      zh: "**Hassaman State** 是一个联合体，与 **Le Diadème** 商业俱乐部一起，在 **Almadies** 同一地址汇聚了集团的合作企业。联合体企业：LTC Advisory, Terratransport, Citrine Holding, Belle Cité Immobilier, ACIMMO Group, Sobus Groupe, 18 Safar Industrie, Intracon Corporation, Guélewar Industrie, Ougkou Technologie, Nebeday Corporation, Delta Green, W2B, AzaRatti, PanDor, AzaRatti 1 of 1。\n另请查看[企业](/entreprises)页面。",
    },
  },
  {
    code: 'partenaires', category: 'groupe',
    keywords: 'partenaires, partenaire, partenaires mondiaux, international, pays partenaires, turquie, chine, russie, etats unis, malaisie, royaume uni, inde, partners, global partners, turkey, china, russia, usa, malaysia, united kingdom, india, socios, alemania, partner, weltweit, 合作伙伴, 全球, 土耳其, 中国, 俄罗斯, 美国, 马来西亚, 英国, 印度',
    question: { fr: 'Qui sont vos partenaires dans le monde ?', en: 'Who are your global partners?', es: '¿Quiénes son sus socios en el mundo?', de: 'Wer sind Ihre weltweiten Partner?', zh: '你们的全球合作伙伴有哪些？' },
    answer: {
      fr: "Le groupe travaille avec **7 partenaires dans le monde** :\n{{partenaires}}\nVoir la page [Partenaires](/partenaires).",
      en: "The group works with **7 partners worldwide**:\n{{partenaires}}\nSee the [Partners](/partenaires) page.",
      es: "El grupo trabaja con **7 socios en el mundo**:\n{{partenaires}}\nVea la página [Socios](/partenaires).",
      de: "Die Gruppe arbeitet mit **7 Partnern weltweit**:\n{{partenaires}}\nSiehe Seite [Partner](/partenaires).",
      zh: "集团与**全球 7 个合作伙伴**合作：\n{{partenaires}}\n请查看[合作伙伴](/partenaires)页面。",
    },
  },
  {
    code: 'afrique', category: 'groupe',
    keywords: 'pays africains, afrique, 11 pays, onze pays, ou intervenez, quels pays, presence, senegal, cote d ivoire, nigeria, gabon, ghana, cameroun, mali, burkina, guinee, togo, benin, african countries, which countries, paises africanos, afrikanische lander, 非洲国家, 哪些国家',
    question: { fr: 'Dans quels pays africains êtes-vous présents ?', en: 'In which African countries are you active?', es: '¿En qué países africanos están presentes?', de: 'In welchen afrikanischen Ländern sind Sie tätig?', zh: '你们在哪些非洲国家开展业务？' },
    answer: {
      fr: "Le groupe compte **11 pays africains partenaires** : {{afrique}}.",
      en: "The group has **11 African partner countries**: {{afrique}}.",
      es: "El grupo cuenta con **11 países africanos socios**: {{afrique}}.",
      de: "Die Gruppe hat **11 afrikanische Partnerländer**: {{afrique}}.",
      zh: "集团拥有 **11 个非洲合作国家**：{{afrique}}。",
    },
  },
  {
    code: 'entreprises', category: 'groupe',
    keywords: 'entreprises, entreprises partenaires, filiales, ecosysteme, reseau, terratransport, azaratti, azaratti 1 of 1, companies, subsidiaries, network, empresas, red, unternehmen, netzwerk, 企业, 生态系统',
    question: { fr: 'Quelles sont les entreprises du réseau ?', en: 'Which companies are in the network?', es: '¿Qué empresas forman la red?', de: 'Welche Unternehmen gehören zum Netzwerk?', zh: '网络中有哪些企业？' },
    answer: {
      fr: "Les entreprises partenaires présentées sur la plateforme :\n{{entreprises}}\nVoir la page [Entreprises](/entreprises).",
      en: "The partner companies presented on the platform:\n{{entreprises}}\nSee the [Companies](/entreprises) page.",
      es: "Las empresas socias presentadas en la plataforma:\n{{entreprises}}\nVea la página [Empresas](/entreprises).",
      de: "Die auf der Plattform vorgestellten Partnerunternehmen:\n{{entreprises}}\nSiehe Seite [Unternehmen](/entreprises).",
      zh: "平台上展示的合作企业：\n{{entreprises}}\n请查看[企业](/entreprises)页面。",
    },
  },
  {
    code: 'rejoindre-reseau', category: 'groupe',
    keywords: 'rejoindre le reseau, ajouter mon entreprise, mon entreprise dans votre reseau, devenir entreprise partenaire, integrer le reseau, join the network, add my company, unirse a la red, mi empresa, netzwerk beitreten, mein unternehmen, 加入网络, 我的公司',
    question: { fr: 'Comment mon entreprise peut-elle rejoindre le réseau ?', en: 'How can my company join the network?', es: '¿Cómo puede mi empresa unirse a la red?', de: 'Wie kann mein Unternehmen dem Netzwerk beitreten?', zh: '我的公司如何加入网络？' },
    answer: {
      fr: "Sur la page [Entreprises](/entreprises), la section « Votre entreprise dans notre réseau ? » vous permet de nous contacter directement sur WhatsApp. Vous pouvez aussi proposer un partenariat via la page [Collaboration](/collaboration).",
      en: "On the [Companies](/entreprises) page, the \"Your company in our network?\" section lets you contact us directly on WhatsApp. You can also propose a partnership via the [Collaboration](/collaboration) page.",
      es: "En la página [Empresas](/entreprises), la sección «¿Su empresa en nuestra red?» le permite contactarnos directamente por WhatsApp. También puede proponer una asociación en la página [Colaboración](/collaboration).",
      de: "Auf der Seite [Unternehmen](/entreprises) können Sie uns über den Abschnitt „Ihr Unternehmen in unserem Netzwerk?“ direkt per WhatsApp kontaktieren. Sie können auch über die Seite [Zusammenarbeit](/collaboration) eine Partnerschaft vorschlagen.",
      zh: "在[企业](/entreprises)页面的“您的企业加入我们的网络？”部分，您可以直接通过 WhatsApp 联系我们。也可以通过[合作](/collaboration)页面提出合作意向。",
    },
  },
  {
    code: 'operations', category: 'groupe',
    keywords: 'projets en cours, operations, operations en cours, realisations, references, port de dabou, dabou, autoroute abuja lagos, abuja, lagos, programme eden, eden, gabon, current projects, ongoing projects, highway, port, proyectos en curso, laufende projekte, 进行中的项目, 港口, 高速公路',
    question: { fr: 'Quels sont vos projets en cours ?', en: 'What are your ongoing projects?', es: '¿Cuáles son sus proyectos en curso?', de: 'Welche Projekte laufen derzeit?', zh: '你们有哪些在建项目？' },
    answer: {
      fr: "Opérations en cours présentées sur la plateforme :\n{{operations}}\nVoir la page [Partenaires](/partenaires) et [Projets](/projets).",
      en: "Ongoing operations shown on the platform:\n{{operations}}\nSee the [Partners](/partenaires) and [Projects](/projets) pages.",
      es: "Operaciones en curso presentadas en la plataforma:\n{{operations}}\nVea las páginas [Socios](/partenaires) y [Proyectos](/projets).",
      de: "Auf der Plattform vorgestellte laufende Vorhaben:\n{{operations}}\nSiehe Seiten [Partner](/partenaires) und [Projekte](/projets).",
      zh: "平台上展示的在建项目：\n{{operations}}\n请查看[合作伙伴](/partenaires)和[项目](/projets)页面。",
    },
  },

  // ───────── La plateforme ─────────
  {
    code: 'pages', category: 'plateforme',
    keywords: 'pages, plan du site, menu, rubriques, que trouve t on, que contient le site, naviguer, navigation, sitemap, site map, what is on the site, mapa del sitio, seiten, menu, 网站地图, 页面, 菜单',
    question: { fr: 'Que trouve-t-on sur le site ?', en: 'What can I find on the site?', es: '¿Qué hay en el sitio?', de: 'Was finde ich auf der Website?', zh: '网站上有哪些内容？' },
    answer: {
      fr: "Les pages de la plateforme :\n- [Accueil](/) : vidéo, chiffres clés, villa en 3D\n- [Services](/services) : les 6 métiers et le formulaire de demande\n- [Projets](/projets) : la Résidence Moderne et la réservation\n- [Partenaires](/partenaires) et [Entreprises](/entreprises)\n- [Investisseurs](/investisseurs) et [Collaboration](/collaboration)\n- [Engagements](/engagements) et [À propos](/a-propos)\n- [Galerie](/galerie) et [Vidéos](/videos)\n- [Contact](/contact)",
      en: "The platform's pages:\n- [Home](/): video, key figures, 3D villa\n- [Services](/services): the 6 business lines and the request form\n- [Projects](/projets): the Modern Residence and booking\n- [Partners](/partenaires) and [Companies](/entreprises)\n- [Investors](/investisseurs) and [Collaboration](/collaboration)\n- [Commitments](/engagements) and [About](/a-propos)\n- [Gallery](/galerie) and [Videos](/videos)\n- [Contact](/contact)",
      es: "Las páginas de la plataforma:\n- [Inicio](/): vídeo, cifras clave, villa en 3D\n- [Servicios](/services): las 6 actividades y el formulario de solicitud\n- [Proyectos](/projets): la Residencia Moderna y la reserva\n- [Socios](/partenaires) y [Empresas](/entreprises)\n- [Inversores](/investisseurs) y [Colaboración](/collaboration)\n- [Compromisos](/engagements) y [Acerca de](/a-propos)\n- [Galería](/galerie) y [Vídeos](/videos)\n- [Contacto](/contact)",
      de: "Die Seiten der Plattform:\n- [Startseite](/): Video, Kennzahlen, 3D-Villa\n- [Leistungen](/services): die 6 Geschäftsbereiche und das Anfrageformular\n- [Projekte](/projets): die Moderne Residenz und die Reservierung\n- [Partner](/partenaires) und [Unternehmen](/entreprises)\n- [Investoren](/investisseurs) und [Zusammenarbeit](/collaboration)\n- [Verpflichtungen](/engagements) und [Über uns](/a-propos)\n- [Galerie](/galerie) und [Videos](/videos)\n- [Kontakt](/contact)",
      zh: "平台页面：\n- [首页](/)：视频、关键数据、3D 别墅\n- [服务](/services)：6 大业务及申请表\n- [项目](/projets)：现代住宅及预订\n- [合作伙伴](/partenaires)和[企业](/entreprises)\n- [投资者](/investisseurs)和[合作](/collaboration)\n- [承诺](/engagements)和[关于我们](/a-propos)\n- [图库](/galerie)和[视频](/videos)\n- [联系我们](/contact)",
    },
  },
  {
    code: 'langues', category: 'plateforme',
    keywords: 'langue, langues, changer de langue, traduction, anglais, en anglais, espagnol, allemand, chinois, francais, language, languages, change language, english, in english, spanish, german, chinese, idioma, idiomas, sprache, sprachen, 语言, 中文, 英文',
    question: { fr: 'Le site est-il disponible en plusieurs langues ?', en: 'Is the site available in several languages?', es: '¿El sitio está disponible en varios idiomas?', de: 'Ist die Website in mehreren Sprachen verfügbar?', zh: '网站有多种语言版本吗？' },
    answer: {
      fr: "Oui, la plateforme est disponible en **5 langues** : français, anglais, espagnol, allemand et chinois. Changez de langue avec le sélecteur **FR** en haut de la page ; votre choix est mémorisé.",
      en: "Yes, the platform is available in **5 languages**: French, English, Spanish, German and Chinese. Switch with the **FR** selector at the top of the page; your choice is remembered.",
      es: "Sí, la plataforma está disponible en **5 idiomas**: francés, inglés, español, alemán y chino. Cambie de idioma con el selector **FR** en la parte superior de la página; su elección se guarda.",
      de: "Ja, die Plattform ist in **5 Sprachen** verfügbar: Französisch, Englisch, Spanisch, Deutsch und Chinesisch. Wechseln Sie über die Auswahl **FR** oben auf der Seite; Ihre Wahl wird gespeichert.",
      zh: "是的，平台提供 **5 种语言**：法语、英语、西班牙语、德语和中文。可通过页面顶部的 **FR** 选择器切换语言，系统会记住您的选择。",
    },
  },
  {
    code: 'application', category: 'plateforme',
    keywords: 'application, appli, app, installer, telecharger, ecran d accueil, telephone, mobile, pwa, play store, app store, install, download, home screen, instalar, descargar, aplicacion, installieren, herunterladen, 应用, 安装, 下载, 手机',
    question: { fr: "Comment installer l'application ?", en: 'How do I install the app?', es: '¿Cómo instalo la aplicación?', de: 'Wie installiere ich die App?', zh: '如何安装应用？' },
    answer: {
      fr: "La plateforme s'installe comme une application, sans passer par un store :\n- en bas de chaque page, touchez **Installer l'application** ;\n- sur iPhone (Safari) : bouton **Partager**, puis **Sur l'écran d'accueil** ;\n- sur Android (Chrome) : menu **⋮**, puis **Installer l'application**.\nL'icône du groupe apparaît alors sur votre écran d'accueil.",
      en: "The platform installs like an app, without any store:\n- at the bottom of every page, tap **Install the app**;\n- on iPhone (Safari): **Share** button, then **Add to Home Screen**;\n- on Android (Chrome): **⋮** menu, then **Install app**.\nThe group's icon then appears on your home screen.",
      es: "La plataforma se instala como una aplicación, sin pasar por una tienda:\n- al pie de cada página, toque **Instalar la aplicación**;\n- en iPhone (Safari): botón **Compartir** y luego **Añadir a pantalla de inicio**;\n- en Android (Chrome): menú **⋮** y luego **Instalar aplicación**.\nEl icono del grupo aparecerá en su pantalla de inicio.",
      de: "Die Plattform lässt sich wie eine App installieren, ohne Store:\n- unten auf jeder Seite auf **App installieren** tippen;\n- auf dem iPhone (Safari): **Teilen**, dann **Zum Home-Bildschirm**;\n- auf Android (Chrome): Menü **⋮**, dann **App installieren**.\nDas Symbol der Gruppe erscheint dann auf Ihrem Startbildschirm.",
      zh: "平台无需应用商店即可像应用一样安装：\n- 在每个页面底部点击**安装应用**；\n- iPhone（Safari）：点击**分享**按钮，再选**添加到主屏幕**；\n- Android（Chrome）：点击菜单 **⋮**，再选**安装应用**。\n集团图标随即出现在您的主屏幕上。",
    },
  },
  {
    code: 'galerie', category: 'plateforme',
    keywords: 'galerie, photos, images, voir des photos, album, gallery, pictures, galeria, fotos, galerie, bilder, 图库, 照片, 图片',
    question: { fr: 'Où voir les photos ?', en: 'Where can I see photos?', es: '¿Dónde ver las fotos?', de: 'Wo sehe ich Fotos?', zh: '在哪里看照片？' },
    answer: {
      fr: "La [Galerie](/galerie) présente Groupe Ndoye Africa Holding en images : l'entreprise, nos projets, nos événements et nos réalisations, classés par catégories. Cliquez sur une photo pour l'agrandir.",
      en: "The [Gallery](/galerie) shows Groupe Ndoye Africa Holding in pictures: the company, our projects, our events and our achievements, sorted by category. Click a photo to enlarge it.",
      es: "La [Galería](/galerie) presenta Groupe Ndoye Africa Holding en imágenes: la empresa, nuestros proyectos, nuestros eventos y nuestras realizaciones, por categorías. Haga clic en una foto para ampliarla.",
      de: "Die [Galerie](/galerie) zeigt Groupe Ndoye Africa Holding in Bildern: das Unternehmen, unsere Projekte, unsere Veranstaltungen und unsere Realisierungen, nach Kategorien sortiert. Klicken Sie auf ein Foto, um es zu vergrößern.",
      zh: "[图库](/galerie)以图片展示 Groupe Ndoye Africa Holding：公司、项目、活动和成果，按类别分类。点击照片即可放大。",
    },
  },
  {
    code: 'videos', category: 'plateforme',
    keywords: 'videos, video, regarder, film, youtube, tiktok, visite video, watch, vídeos, ver video, ansehen, 视频, 观看',
    question: { fr: 'Où regarder les vidéos ?', en: 'Where can I watch the videos?', es: '¿Dónde ver los vídeos?', de: 'Wo kann ich die Videos ansehen?', zh: '在哪里观看视频？' },
    answer: {
      fr: "La page [Vidéos](/videos) réunit les vidéos du groupe : présentation de l'entreprise, avancement de nos projets, événements et partenariats. Elles se regardent directement sur le site et sont aussi publiées sur nos réseaux (YouTube, TikTok, Facebook, Instagram).",
      en: "The [Videos](/videos) page gathers the group's videos: company presentation, progress of our projects, events and partnerships. They play directly on the site and are also published on our networks (YouTube, TikTok, Facebook, Instagram).",
      es: "La página [Vídeos](/videos) reúne los vídeos del grupo: presentación de la empresa, avance de nuestros proyectos, eventos y alianzas. Se ven directamente en el sitio y también se publican en nuestras redes (YouTube, TikTok, Facebook, Instagram).",
      de: "Die Seite [Videos](/videos) versammelt die Videos der Gruppe: Unternehmenspräsentation, Fortschritt unserer Projekte, Veranstaltungen und Partnerschaften. Sie laufen direkt auf der Website und erscheinen auch in unseren Netzwerken (YouTube, TikTok, Facebook, Instagram).",
      zh: "[视频](/videos)页面汇集集团视频：公司介绍、项目进展、活动与合作。视频可直接在网站上观看，也发布在我们的社交平台（YouTube、TikTok、Facebook、Instagram）。",
    },
  },
  {
    code: 'reseaux', category: 'plateforme',
    keywords: 'reseaux sociaux, facebook, instagram, tiktok, youtube, linkedin, threads, suivre, abonner, social media, follow, redes sociales, seguir, soziale netzwerke, folgen, 社交媒体, 关注',
    question: { fr: 'Êtes-vous sur les réseaux sociaux ?', en: 'Are you on social media?', es: '¿Están en las redes sociales?', de: 'Sind Sie in den sozialen Netzwerken?', zh: '你们有社交媒体吗？' },
    answer: {
      fr: "Oui ! Retrouvez **Groupe Ndoye Africa Holding** sur YouTube, TikTok, Facebook, Instagram et LinkedIn. Les liens sont en bas de chaque page et sur la page [Contact](/contact). Il suffit de taper notre nom dans la recherche de chaque réseau.",
      en: "Yes! Find **Groupe Ndoye Africa Holding** on YouTube, TikTok, Facebook, Instagram and LinkedIn. The links are at the bottom of every page and on the [Contact](/contact) page. Just type our name in each network's search.",
      es: "¡Sí! Encuentre a **Groupe Ndoye Africa Holding** en YouTube, TikTok, Facebook, Instagram y LinkedIn. Los enlaces están al pie de cada página y en la página [Contacto](/contact). Basta con escribir nuestro nombre en el buscador de cada red.",
      de: "Ja! Sie finden **Groupe Ndoye Africa Holding** auf YouTube, TikTok, Facebook, Instagram und LinkedIn. Die Links stehen unten auf jeder Seite und auf der Seite [Kontakt](/contact). Geben Sie einfach unseren Namen in die Suche des Netzwerks ein.",
      zh: "是的！您可以在 YouTube、TikTok、Facebook、Instagram 和 LinkedIn 上找到 **Groupe Ndoye Africa Holding**。链接位于每个页面底部和[联系我们](/contact)页面。只需在各平台搜索我们的名称即可。",
    },
  },
  {
    code: 'formulaires', category: 'plateforme',
    keywords: 'formulaire, envoyer un message, envoyer ma demande, comment vous ecrire, message, formulaire whatsapp, ma demande est partie, form, send a message, formulario, enviar, formular, nachricht senden, 表格, 发送信息',
    question: { fr: 'Comment fonctionnent les formulaires du site ?', en: 'How do the site forms work?', es: '¿Cómo funcionan los formularios?', de: 'Wie funktionieren die Formulare?', zh: '网站表格如何使用？' },
    answer: {
      fr: "Chaque formulaire (service, réservation, investissement, collaboration, contact) prépare votre message et l'ouvre directement dans **WhatsApp**, adressé au groupe. Il vous suffit d'appuyer sur **Envoyer** dans WhatsApp : un conseiller vous répond rapidement.",
      en: "Each form (service, booking, investment, collaboration, contact) prepares your message and opens it directly in **WhatsApp**, addressed to the group. Just press **Send** in WhatsApp and an advisor will reply quickly.",
      es: "Cada formulario (servicio, reserva, inversión, colaboración, contacto) prepara su mensaje y lo abre directamente en **WhatsApp**, dirigido al grupo. Solo tiene que pulsar **Enviar** en WhatsApp: un asesor le responderá rápidamente.",
      de: "Jedes Formular (Leistung, Reservierung, Investition, Zusammenarbeit, Kontakt) bereitet Ihre Nachricht vor und öffnet sie direkt in **WhatsApp**, adressiert an die Gruppe. Tippen Sie in WhatsApp einfach auf **Senden** – ein Berater antwortet Ihnen schnell.",
      zh: "每个表格（服务、预订、投资、合作、联系）都会为您准备好信息，并直接在 **WhatsApp** 中打开，发送给集团。您只需在 WhatsApp 中点击**发送**，顾问会尽快回复。",
    },
  },
  {
    code: 'cube-3d', category: 'plateforme',
    keywords: 'cube, 3d, villa en 3d, faire tourner, tourner la villa, visite virtuelle, terrain bati exterieur interieur, explorer la residence, 3d villa, virtual tour, rotate, recorrido virtual, girar, virtueller rundgang, drehen, 三维, 3d别墅, 虚拟参观',
    question: { fr: 'Comment voir une villa en 3D ?', en: 'How can I see a villa in 3D?', es: '¿Cómo ver una villa en 3D?', de: 'Wie sehe ich eine Villa in 3D?', zh: '如何查看 3D 别墅？' },
    answer: {
      fr: "Sur l'[Accueil](/), la section **300 villas haut standing** affiche un cube 3D : faites-le glisser du doigt ou à la souris pour faire tourner la villa. Choisissez le modèle (F3, F4 PP, F4 Duplex, F5), puis la vue : **Terrain, Bâti, Extérieur ou Intérieur**.",
      en: "On the [Home](/) page, the **300 high-end villas** section shows a 3D cube: drag it with your finger or mouse to rotate the villa. Choose the model (F3, F4 PP, F4 Duplex, F5), then the view: **Plot, Building, Exterior or Interior**.",
      es: "En el [Inicio](/), la sección **300 villas de alto standing** muestra un cubo 3D: arrástrelo con el dedo o el ratón para girar la villa. Elija el modelo (F3, F4 PP, F4 Dúplex, F5) y luego la vista: **Terreno, Construido, Exterior o Interior**.",
      de: "Auf der [Startseite](/) zeigt der Bereich **300 hochwertige Villen** einen 3D-Würfel: Ziehen Sie ihn mit dem Finger oder der Maus, um die Villa zu drehen. Wählen Sie das Modell (F3, F4 PP, F4 Duplex, F5) und dann die Ansicht: **Grundstück, Bau, Außen oder Innen**.",
      zh: "在[首页](/)的**300 栋高端别墅**部分有一个 3D 立方体：用手指或鼠标拖动即可旋转别墅。先选择户型（F3、F4 PP、F4 Duplex、F5），再选择视图：**地块、建筑、外观或室内**。",
    },
  },
  {
    code: 'partager', category: 'plateforme',
    keywords: 'partager le site, qr code, code qr, scanner, recommander, envoyer le lien, lien du site, adresse du site, site web, share, website link, compartir, enlace, teilen, link, 分享, 二维码, 网址',
    question: { fr: 'Comment partager la plateforme ?', en: 'How can I share the platform?', es: '¿Cómo compartir la plataforma?', de: 'Wie teile ich die Plattform?', zh: '如何分享平台？' },
    answer: {
      fr: "L'adresse est **www.groupendoyeafrica.com**. Vous pouvez la partager avec le bouton **Partager le site** en bas de chaque page, ou faire scanner le **code QR** de la page [À propos](/a-propos).",
      en: "The address is **www.groupendoyeafrica.com**. Share it with the **Share the site** button at the bottom of every page, or let someone scan the **QR code** on the [About](/a-propos) page.",
      es: "La dirección es **www.groupendoyeafrica.com**. Puede compartirla con el botón **Compartir el sitio** al pie de cada página, o hacer escanear el **código QR** de la página [Acerca de](/a-propos).",
      de: "Die Adresse lautet **www.groupendoyeafrica.com**. Teilen Sie sie über die Schaltfläche **Website teilen** unten auf jeder Seite oder lassen Sie den **QR-Code** auf der Seite [Über uns](/a-propos) scannen.",
      zh: "网址是 **www.groupendoyeafrica.com**。您可以使用每个页面底部的**分享网站**按钮，或让对方扫描[关于我们](/a-propos)页面上的**二维码**。",
    },
  },
  {
    code: 'trouver-google', category: 'plateforme',
    keywords: 'google, google maps, trouver sur google, rechercher, itineraire, localisation corrigee, gps, comment vous trouver, find you on google, directions, buscar en google, como llegar, wegbeschreibung, 谷歌, 地图, 导航, 路线',
    question: { fr: 'Comment vous trouver sur Google Maps ?', en: 'How do I find you on Google Maps?', es: '¿Cómo encontrarles en Google Maps?', de: 'Wie finde ich Sie auf Google Maps?', zh: '如何在谷歌地图上找到你们？' },
    answer: {
      fr: "Tapez simplement **GROUPE NDOYE AFRICA HOLDING** sur Google ou Google Maps. Notre localisation a été corrigée : l'itinéraire vous conduit exactement devant notre bureau aux Almadies. Lien direct : [ouvrir dans Google Maps]({{maps}}).",
      en: "Simply type **GROUPE NDOYE AFRICA HOLDING** on Google or Google Maps. Our location has been corrected: the route takes you right to our office in Almadies. Direct link: [open in Google Maps]({{maps}}).",
      es: "Escriba simplemente **GROUPE NDOYE AFRICA HOLDING** en Google o Google Maps. Nuestra ubicación ha sido corregida: el itinerario le lleva exactamente frente a nuestra oficina en Almadies. Enlace directo: [abrir en Google Maps]({{maps}}).",
      de: "Geben Sie einfach **GROUPE NDOYE AFRICA HOLDING** bei Google oder Google Maps ein. Unser Standort wurde korrigiert: Die Route führt Sie direkt vor unser Büro in Almadies. Direkter Link: [in Google Maps öffnen]({{maps}}).",
      zh: "只需在谷歌或谷歌地图中输入 **GROUPE NDOYE AFRICA HOLDING**。我们的位置已更正，导航会直接带您到 Almadies 的办公室门口。直接链接：[在谷歌地图中打开]({{maps}})。",
    },
  },
];
