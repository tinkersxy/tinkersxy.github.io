(() => {

  /*
   * =========================================================
   * LANGUAGE
   * =========================================================
   */

  let currentLang =
    localStorage.getItem('lang') || 'en';

  const LANG_TEXT = {

    en: {

      nav: {
        home: 'Home',
        recruitment: 'Join Us',
        news: 'News',
        publications: 'Publications',
        group: 'Group',
        grants: 'Grants & Awards',
      },

      hero: {
        title: 'TrustLLM Group',
        subtitle:
          'Trustworthy LLM Reasoning and Real-World Applications',
        keywords: [
          'Trustworthy LLMs',
          'Medical AI',
          'Multimodal Reasoning',
          'Knowledge & Causality',
          'Clinical NLP',
          'AI Agents',
          'Real-world Applications',
        ],
      },

      section: {
        pi: 'Principal Investigator',
        research: 'Research Vision',
        news: 'News',
        pubs: 'Selected Publications',
        group: 'Group Members',
        grants: 'Grants & Awards',
        research_grants: 'Research Grants',
        awards: 'Awards',
        services: 'Professional Services',
      },

      group: {
        phd: 'Ph.D. Students',
        ms: 'MS Students',
        visiting: 'Visiting Students',
        alumni: 'Alumni',
      },

      recruitment: {
        badge: '2026 Admissions',
        status: 'Applications open',
        eyebrow: 'Build trustworthy AI with us',
        title: 'Join TrustLLM Group',
        lead:
          'We welcome motivated students who are excited about trustworthy LLM reasoning and real-world applications.',
        positions: [
          {
            count: '2–3',
            label: 'positions',
            title: 'Recommended Admission (Master’s)',
            audience: 'BIT students',
            desc:
              'For current Beijing Institute of Technology undergraduates who are eligible for recommended graduate admission.',
          },
          {
            count: '1',
            label: 'position',
            title: 'Ph.D. Student',
            audience: 'Open to all universities',
            desc:
              'Both direct Ph.D. and regular Ph.D. routes are welcome; candidates from BIT and other universities may apply.',
          },
        ],
        support_title: 'What the group provides',
        supports: [
          {
            icon: 'fa-server',
            title: 'Strong computing support',
            desc:
              'Multiple 8-GPU A100/A800 servers, together with funded AutoDL and Qudong Cloud resources, support research and experimentation.',
          },
          {
            icon: 'fa-building',
            title: 'Industry opportunities',
            desc:
              'We support and recommend internships at leading technology companies. Group members have joined talent programs at ByteDance, JD.com, and Baidu.',
          },
          {
            icon: 'fa-earth-americas',
            title: 'International exchange',
            desc:
              'Outstanding students may be recommended for academic visits to universities such as UC Berkeley, the University of Auckland, KCL, and the University of Oxford, subject to available opportunities and institutional policies.',
          },
        ],
        fit_title: 'Who will thrive here',
        fit_intro:
          'We value long-term potential and the way you approach research more than a polished résumé.',
        mentoring_note:
          'We emphasize regular discussion, timely feedback, and learning through collaboration. Students are encouraged to gradually develop their own research judgment with active guidance and support.',
        qualities: [
          {
            title: 'Think proactively',
            desc:
              'Stay curious, identify worthwhile questions, and contribute your own reasoned ideas during discussion.',
          },
          {
            title: 'Keep learning',
            desc:
              'Learn with persistence and turn ideas into testable, reproducible work through discussion and mentoring.',
          },
          {
            title: 'Work reliably',
            desc:
              'Communicate openly, follow through on commitments, and grow together with the team.',
          },
        ],
        requirements_title: 'Expected foundations',
        requirements: [
          'Practical Python programming experience and hands-on use of PyTorch or a similar deep-learning framework, with a willingness to understand, modify, and validate code.',
          'Foundations in machine learning and mathematics, including linear algebra and probability, plus the ability to read research papers in English.',
        ],
        note:
          'Publications and prior research projects are a plus, not a prerequisite. Genuine interest, sustained effort, and a willingness to grow matter more.',
        application_title: 'How to apply',
        application_intro:
          'Please send your CV to tinkersxy@gmail.com.',
        application_hint:
          'A short note about your research interests and representative projects or achievements is welcome.',
        email: 'tinkersxy@gmail.com',
        apply_link: 'Send application',
        research_link: 'Explore our research',
      },

      footer:
        '© 2026 TrustLLM Group. All Rights Reserved.',
    },

    zh: {

      nav: {
        home: '首页',
        recruitment: '招生',
        news: '新闻',
        publications: '论文',
        group: '成员',
        grants: '项目与奖励',
      },

      hero: {
        title: 'TrustLLM Group',
        subtitle:
          '可信大模型推理与应用',
        keywords: [
          '可信大模型',
          '医疗人工智能',
          '多模态推理',
          '知识与因果',
          '临床自然语言处理',
          '智能体应用',
          '真实场景应用',
        ],
      },

      section: {
        pi: '负责人',
        research: '研究愿景',
        news: '新闻动态',
        pubs: '代表性论文',
        group: '实验室成员',
        grants: '科研项目与奖励',
        research_grants: '科研项目',
        awards: '获奖情况',
        services: '学术服务',
      },

      group: {
        phd: '博士生',
        ms: '硕士生',
        visiting: '访问学生',
        alumni: '毕业生',
      },

      recruitment: {
        badge: '2026 年招生计划',
        status: '名额开放中',
        eyebrow: '一起探索可信智能',
        title: '加入 TrustLLM Group',
        lead:
          '我们期待与对可信大模型推理及真实场景应用有热情的同学共同成长。',
        positions: [
          {
            count: '2–3',
            label: '名',
            title: '推免硕士研究生',
            audience: '面向本校学生',
            desc:
              '现有 2–3 个本校推免名额，欢迎符合推免条件的北京理工大学本科生联系。',
          },
          {
            count: '1',
            label: '名',
            title: '博士研究生',
            audience: '校内外开放',
            desc:
              '可申请直博或普通博士，面向校内、校外优秀同学开放。',
          },
        ],
        support_title: '课题组支持',
        supports: [
          {
            icon: 'fa-server',
            title: '充足算力',
            desc:
              '配备多台 8 卡 A100、A800 服务器，并提供 AutoDL、趋动云等云平台资源，保障科研实验所需。',
          },
          {
            icon: 'fa-building',
            title: '实习机会',
            desc:
              '支持并推荐同学赴互联网大厂实习，近年已有多名同学入选字节、京东、百度等企业的人才计划。',
          },
          {
            icon: 'fa-earth-asia',
            title: '国际交流',
            desc:
              '根据合作机会与个人发展择优推荐海外高校交流访问，包括 UC Berkeley、University of Auckland、KCL、University of Oxford 等，以实际机会和学校政策为准。',
          },
        ],
        fit_title: '我们期待这样的你',
        fit_intro:
          '我们更看重长期潜力与做事方式，而不只看一份已经“完成”的履历。',
        mentoring_note:
          '课题组重视充分讨论、及时反馈与共同成长。我们希望同学在积极指导和支持下，逐步形成自己的研究判断。',
        qualities: [
          {
            title: '主动思考',
            desc:
              '对研究问题保持好奇，愿意发现值得研究的问题，并在讨论中提出有依据的想法。',
          },
          {
            title: '持续学习',
            desc:
              '愿意踏实学习，在充分沟通和指导下，把想法逐步落实为可验证、可复现的工作。',
          },
          {
            title: '可靠协作',
            desc:
              '沟通坦诚、认真负责，能够与团队成员相互支持、共同成长。',
          },
        ],
        requirements_title: '基础能力',
        requirements: [
          '具备 Python 编程能力，有 PyTorch 或同类深度学习框架的实际使用经验，愿意理解、修改和验证代码。',
          '具备机器学习与数学基础（如线性代数、概率统计），能够阅读英文论文。',
        ],
        note:
          '已有论文或科研项目经历是加分项，但不是必要条件；真正的兴趣、持续投入和成长意愿更重要。',
        application_title: '申请方式',
        application_intro:
          '请将个人简历发送至 tinkersxy@gmail.com。',
        application_hint:
          '建议在邮件中简要介绍个人背景、研究兴趣，以及最能代表自己的项目或成果。',
        email: 'tinkersxy@gmail.com',
        apply_link: '发送申请材料',
        research_link: '了解研究方向',
      },

      footer:
        '© 2026 TrustLLM Group 版权所有',
    }

  };

  /*
   * =========================================================
   * HERO IMAGES
   * =========================================================
   */

  const HERO_IMAGES = [

    'hero-collage-01.jpg',

    'hero-collage-02.jpg',

    'hero-collage-03.jpg',

    'hero-collage-04.jpg',

    'hero-collage-05.jpg',

  ];

  /*
   * =========================================================
   * PI
   * =========================================================
   */

  const PI_INFO = {

    en: {

      name: 'Ge Shi',

      title:
        'Associate Professor / Special Research Fellow · Ph.D. Supervisor · Beijing Institute of Technology',

      desc: [

        `Dr. Ge Shi received his Ph.D. degree from the School of Computer Science,
        Beijing Institute of Technology in 2020. His research focuses on
        trustworthy LLM reasoning and real-world applications, with emphasis on
        knowledge- and causality-enhanced intelligence, multimodal understanding,
        and medical AI.`,

        `He has published more than 60 papers in top-tier conferences and journals,
        including ACL, EMNLP, TKDE, Information Fusion, ACM TOIS, and IEEE TCSVT.`,

        `He has led or participated in multiple national-level projects,
        including the National Natural Science Foundation of China,
        National Key R&D Programs, and interdisciplinary medical AI projects.`,

        `He has served as Area Chair or Senior Program Committee member
        for major conferences such as ACL, COLING, CCKS, and ICAUS.`,

      ],

    },

    zh: {

      name: '石戈',

      title:
        '北京理工大学 副教授 / 特别研究员 · 博士生导师',

      desc: [

        `石戈，博士，北京理工大学副教授/特别研究员，博士生导师。
        2020年毕业于北京理工大学计算机学院智能处理与内容安全工信部重点实验室，
        获得计算机科学与技术博士学位。`,

        `主要从事可信大模型推理与应用研究，重点关注知识与因果增强智能、
        多模态理解、医疗人工智能等方向。`,

        `在 ACL、EMNLP、TKDE、Information Fusion、
        ACM TOIS、IEEE TCSVT 等国际顶级期刊会议发表论文60余篇。`,

        `主持或参与国家重点研发计划子课题、
        国家自然科学基金重点项目、面上项目、
        青年项目等多项科研任务。`,

        `多次担任 ACL（CCF A 类）、COLING（CCF B 类）、
        CCKS 等国际会议领域主席与程序委员会成员。`,

      ],

    }

  };

  /*
   * =========================================================
   * PUBLICATIONS
   * =========================================================
   */

  const PUBLICATIONS = [

    {
      authors:
        'Wenbo Yan, Chong Feng, Ge Shi*, Xusong Fu',

      title_en:
        'BASED: Branch-Aware Soft Embedding Distillation for Reasoning LLMs',

      title_zh:
        'BASED：面向推理大语言模型的分支感知软嵌入蒸馏',

      venue:
        'ICLR 2027 (CCF A)',
    },

    {
      authors:
        'Ruojin Wang, Chong Feng, Ge Shi, Fang Liu, Yue Feng',

      title_en:
        'Subjective Annotation Quality Evaluation with Interpretable Risk Signals',

      title_zh:
        '基于可解释风险信号的主观标注质量评估',

      venue:
        'AAAI 2027 (CCF A)',
    },

    {
      authors:
        'Xiang Lin, Chong Feng, Jiu Sha, Ge Shi, Hang Lin, Chunji Lv, Jiawei Chen, Shuanghong Huang, Yanghao Zhou',

      title_en:
        'SpaceSlot: Source-Aware Perception and Language Reasoning for Dynamic Binaural Scenes',

      title_zh:
        'SpaceSlot：面向动态双耳音频场景的声源感知与语言推理',

      venue:
        'AAAI 2027 (CCF A)',
    },

    {
      authors:
        'Kaiyuan Zhang, Chong Feng*, Ge Shi, Lingnan Xu, Bo Wang',

      title_en:
        'TSA-RAG: Structure-Preserving Retrieval-Augmented Generation via Tiered Document Graph',

      title_zh:
        'TSA-RAG：基于分层文档图的结构保持型检索增强生成',

      venue:
        'Findings of EMNLP 2026',

      url:
        'https://aclanthology.org/2026.findings-emnlp.754/',
    },

    {
      authors:
        'Changsen Yuan, Yueying Liu, Ge Shi*, Yanghao Zhou, Chong Feng',

      title_en:
        'Resolving Perceptual Aliasing: Dual-Perspective Alignment Network for Text-to-Image Geo-Localization',

      title_zh:
        '消解感知混叠：面向文本到图像地理定位的双视角对齐网络',

      venue:
        'ACM Multimedia 2026 (CCF A)',
    },

    {
      authors:
        'Yan Zhuang, Bo Wang, Chengliang Yin, Junyan Zhang, Fanqing Meng, Jianfei Zhao, Qingyong Su, Xuan Zhao, Xiuxing Li, Ping Hu, Shiyuan Liu, Rilige Wu, Yun Hua, Wei Dong, Bing Wei, Lei Zheng, João Conde, Ge Shi*, Chong Feng*, Kunlun He*',

      title_en:
        'Clinical Large Language Model Centered on Electronic Medical Records',

      title_zh:
        '面向电子病历的临床大语言模型',

      venue:
        'npj Digital Medicine, 2026 (SCI Q1, Nature Portfolio)',
    },

    {
      authors:
        'Mengxiao Zhu, Haixu Chen, Jiu Sha, Jie Liu, Ge Shi*',

      title_en:
        'Beyond Atomic Characters: Glyph-Aware Sub-character Alignment for Low-Resource Multilingual OCR',

      title_zh:
        '超越原子字符：面向低资源多语种 OCR 的字形感知子字符对齐方法',

      venue:
        'ACL 2026 (CCF A)',
    },

    {
      authors:
        'Changsen Yuan, Yanghao Zhou, Chong Feng, Ge Shi*',

      title_en:
        'Simulating Crisis Cognition: A Computational Framework for Hypothesis Generation in Crisis Communication',

      title_zh:
        '模拟危机认知：面向危机传播假设生成的计算框架',

      venue:
        'Findings of ACL 2026',
    },

    {
      authors:
        'Tuo Wang, Meng Jian, Ge Shi*, Lifang Wu, Yashen Wang',

      title_en:
        'MSR-Rec: Multi-Step Reasoning-Enhanced LLM for Sequential Recommendation',

      title_zh:
        'MSR-Rec：面向序列推荐的多步推理增强大语言模型',

      venue:
        'AAAI 2026 (CCF A)',

      url:
        'https://ojs.aaai.org/index.php/AAAI/article/view/38620',
    },

    {
      authors:
        'Meng Jian, Ruoxi Li, Tuo Wang, Ge Shi*, Lifang Wu',

      title_en:
        'Large Multimodal Model-based Intent Prompting Learning for Multimedia Recommendation',

      title_zh:
        '面向多媒体推荐的大型多模态模型意图提示学习方法',

      venue:
        'Information Fusion, 2026 (SCI Q1)',

      url:
        'https://www.sciencedirect.com/science/article/pii/S1566253525009431',
    },

    {
      authors:
        'Fanqing Meng, Chong Feng, Ge Shi*, Xia Liu*, Bo Wang, Kaiyuan Zhang, Yan Zhuang',

      title_en:
        'Medical Knowledge-Driven Contrastive Learning for Similar Patient Retrieval',

      title_zh:
        '面向相似患者检索的医学知识驱动对比学习方法',

      venue:
        'IEEE Journal of Biomedical and Health Informatics, 2026 (SCI Q1)',

      url:
        'https://doi.org/10.1109/JBHI.2026.3690515',
    },

    {
      authors:
        'Qingyong Su, Chong Feng, Ge Shi*, Bo Wang, Yan Zhuang',

      title_en:
        'Enhancing Discriminative Ability in Multimodal LLMs: A Contrastive Learning Approach for CT Report Generation',

      title_zh:
        '增强多模态大模型判别能力的 CT 报告生成对比学习方法',

      venue:
        'Information Fusion, 2025 (SCI Q1)',

      url:
        'https://www.sciencedirect.com/science/article/pii/S1566253525003136',
    },

    {
      authors:
        'Meng Jian, Tuo Wang, Zhuoyang Xia, Ge Shi*, Richang Hong, Lifang Wu',

      title_en:
        'Geometric-Augmented Self-Distillation for Graph-Based Recommendation',

      title_zh:
        '基于图推荐的几何增强自蒸馏方法',

      venue:
        'ACM Transactions on Information Systems, 2025 (CCF A)',

      url:
        'https://doi.org/10.1145/3729223',

    },

    {
      authors:
        'Xinyu Zhang, Limei Hu*, Luhao Zhang, Wentao Cheng, Yashen Wang, Ge Shi*, Chong Feng, Liqiang Nie',

      title_en:
        'Bi-Tuning with Collaborative Information for Controllable LLM-based Sequential Recommendation',

      title_zh:
        '面向可控大语言模型序列推荐的协同信息双向调优方法',

      venue:
        'ACL 2025 (CCF A)',

      url:
        'https://aclanthology.org/2025.acl-long.949/',

    },

    {
      authors:
        'Qingyong Su, Chong Feng, Bo Wang, Ge Shi*, Yan Zhuang',

      title_en:
        'ClearView: A Quality-aware Cross-modal Alignment Framework for CT Report Generation',

      title_zh:
        '面向 CT 报告生成的质量感知跨模态对齐框架',

      venue:
        'ICMR 2025 (CCF B)',

      url:
        'https://doi.org/10.1145/3731715.3733287',

    },

    {
      authors:
        'Xuefen Li, Bo Wang, Ge Shi*, Chong Feng, Jiahao Teng',

      title_en:
        'Mitigating the Discrepancy Between Video and Text Temporal Sequences: A Time-Perception Enhanced Video Grounding Method',

      title_zh:
        '缓解视频与文本时间序列差异：一种时间感知增强的视频定位方法',

      venue:
        'COLING 2024 (CCF B)',

      url:
        'https://aclanthology.org/2025.coling-main.655/',

    },

    {
      authors:
        'Ge Shi, Sinuo Deng, Bo Wang, Chong Feng, Yan Zhuang, Xiaomei Wang',

      title_en:
        'One for All: A Unified Generative Framework for Image Emotion Classification',

      title_zh:
        'One for All：面向图像情感分类的统一生成式框架',

      venue:
        'IEEE Transactions on Circuits and Systems for Video Technology, 2024 (SCI Q1, ESI Highly Cited Paper, ESI Hot Paper)',

      url:
        'https://doi.org/10.1109/TCSVT.2023.3309582',

    },

    {
      authors:
        'Sinuo Deng, Lifang Wu, Ge Shi*',

      title_en:
        'Learning to Compose Diversified Prompts for Image Emotion Classification',

      title_zh:
        '面向图像情感分类的多样化提示组合学习方法',

      venue:
        'Computational Visual Media, 2023 (SCI Q1, ESI Highly Cited Paper, ESI Hot Paper)',

      url:
        'https://doi.org/10.1007/s41095-023-0367-5',

    },

    {
      authors:
        'Bo Wang, He-Yan Huang, Xiaochi Wei, Ge Shi, Xiao Liu, Chong Feng, Tong Zhou, Shuaiqiang Wang, Dawei Yin',

      title_en:
        'Boosting Event Extraction with Denoised Structure-to-Text Augmentation',

      title_zh:
        '基于去噪结构到文本增强的事件抽取方法',

      venue:
        'Findings of ACL 2023',

      url:
        'https://aclanthology.org/2023.findings-acl.716/',

    },

    {
      authors:
        'Ge Shi, Yunyue Su, Yongliang Ma, Ming Zhou',

      title_en:
        'A Hybrid Detection and Generation Framework with Separate Encoders for Event Extraction',

      title_zh:
        '面向事件抽取的分离编码器混合检测与生成框架',

      venue:
        'EACL 2023',

      url:
        'https://aclanthology.org/2023.eacl-main.231/',

    },

    {
      authors:
        'Heyan Huang, Xiao Liu, Ge Shi, Qian Liu',

      title_en:
        'Event Extraction with Dynamic Prefix Tuning and Relevance Retrieval',

      title_zh:
        '基于动态前缀调优与相关性检索的事件抽取',

      venue:
        'IEEE Transactions on Knowledge and Data Engineering, 2023 (CCF A)',

      url:
        'https://doi.org/10.1109/TKDE.2023.3266495',

    },

    {
      authors:
        'Sinuo Deng, Lifang Wu, Ge Shi*, Lehao Xing, Wenjin Hu, Heng Zhang, Ye Xiang',

      title_en:
        'Simple but Powerful, a Language-Supervised Method for Image Emotion Classification',

      title_zh:
        '简单而强大：面向图像情感分类的语言监督方法',

      venue:
        'IEEE Transactions on Affective Computing, 2023 (SCI Q1)',

      url:
        'https://doi.org/10.1109/TAFFC.2022.3225049',

    },

    {
      authors:
        'Wenjin Hu, Yukun Chen, Lifang Wu, Ge Shi*, Meng Jian, Sinuo Deng',

      title_en:
        'Boundary-Guided Probability Hashing',

      title_zh:
        '边界引导的概率哈希方法',

      venue:
        'ICME 2022 (CCF B)',

      url:
        'https://dblp.org/rec/conf/icmcs/HuCW0JD22',

    },

    {
      authors:
        'Xiao Liu, He-Yan Huang, Ge Shi, Bo Wang',

      title_en:
        'Dynamic Prefix-Tuning for Generative Template-based Event Extraction',

      title_zh:
        '面向生成式模板事件抽取的动态前缀调优方法',

      venue:
        'ACL 2022 (CCF A)',

      url:
        'https://aclanthology.org/2022.acl-long.358/',

    },

    {
      authors:
        'Sinuo Deng#, Ge Shi#, Lifang Wu, Lehao Xing, Wenjin Hu, Heng Zhang, Ye Xiang',

      title_en:
        'SimEmotion: A Simple Knowledgeable Prompt Tuning Method for Image Emotion Classification',

      title_zh:
        'SimEmotion：面向图像情感分类的简单知识化提示调优方法',

      venue:
        'DASFAA 2022 (CCF B)',

      url:
        'https://doi.org/10.1007/978-3-031-00129-1_15',

    },

  ];

  /*
   * =========================================================
   * RESEARCH VISION
   * =========================================================
   */

  const RESEARCH_VISION = {

    en: {

      intro:
        'TrustLLM Group studies trustworthy LLM reasoning for high-stakes real-world applications. We aim to build AI systems that can reason reliably, act responsibly through agents, and support decision-making in domains such as healthcare, finance, and public communication.',

      areas: [

        {
          title:
            'Trustworthy LLM Reasoning',

          desc:
            'Knowledge-enhanced, causality-aware, interpretable, and reliable reasoning methods for large language models.',
        },

        {
          title:
            'LLM Agents and Tool Use',

          desc:
            'Agentic systems that combine planning, tool use, memory, and human alignment to support controllable and accountable task execution.',
        },

        {
          title:
            'High-Stakes Real-World Applications',

          desc:
            'Trustworthy AI applications in healthcare, finance, public communication, and other domains where reliability and accountability are essential.',
        },

      ],

    },

    zh: {

      intro:
        'TrustLLM Group 聚焦面向高风险真实场景的可信大模型推理，研究可解释、可泛化、可靠的大模型方法，并探索其在医疗健康、金融与公共传播等领域的负责任应用。',

      areas: [

        {
          title:
            '可信大模型推理',

          desc:
            '研究知识增强、因果感知、可解释与可靠的大语言模型推理方法，提升模型在复杂任务中的可信决策能力。',
        },

        {
          title:
            '大模型智能体与工具使用',

          desc:
            '研究融合规划、工具调用、记忆机制与人类对齐的大模型智能体，支撑可控、可追踪、可问责的复杂任务执行。',
        },

        {
          title:
            '高风险真实场景应用',

          desc:
            '面向医疗健康、金融、公共传播等高风险场景，探索可靠性、可解释性与责任边界明确的可信人工智能应用。',
        },

      ],

    },

  };

  /*
   * =========================================================
   * GROUP
   * =========================================================
   */

  const GROUPS = {

    phd: [

      {
        name_en: 'Jiahao Teng',
        name_zh: '滕嘉豪',

        role_en:
          'Ph.D. Student',

        role_zh:
          '博士生',

        desc_en:
          'Research on Large Language Models, Multimodal Alignment, and Medical AI.',

        desc_zh:
          '研究方向包括大语言模型、多模态对齐与医疗人工智能。',
      }

    ],

    ms: [

      {
        name_en: 'Yi Yu',
        name_zh: '于怡',

        role_en:
          'M.S. Student',

        role_zh:
          '硕士研究生',

        desc_en:
          'Research on Medical Multimodal LLMs, Causal Reasoning, and Medical Agents.',

        desc_zh:
          '研究方向包括医学多模态大模型、因果推理与医疗智能体。',
      },

      {
        name_en: 
          'Xuan Wang',

        name_zh: 
          '王瑄',

        role_en:
          'M.S. Student',

        role_zh:
          '硕士研究生',

        desc_en:
          'Research on NLP, Multimodal QA, Dataset Construction, and Efficient LLM Inference.',

        desc_zh:
          '研究方向包括 NLP、多模态问答、数据集构建与高效推理。',
      }

    ],

    visiting: [

      {
        name_en: 'Ruihan Yang',
        name_zh: '杨睿晗',

        role_en:
          'Visiting Student · Zhengzhou University',

        role_zh:
          '访问学生 · 郑州大学',

        desc_en:
          'Research collaboration on multimodal reasoning and medical AI.',

        desc_zh:
          '参与多模态推理与医疗人工智能方向合作研究。',
      }

    ],

    alumni: [

      {
        name_en: 'Xuefen Li',
        name_zh: '李雪芬',

        role_en:
          'Patent Examination Cooperation Center of Hubei',

        role_zh:
          '国家知识产权局专利局专利审查协作湖北中心',
      },

      {
        name_en: 'Yang Jie',
        name_zh: '杨杰',

        role_en:
          'Tsinghua University, School of Automation',

        role_zh:
          '保研至清华大学自动化学院',
      },

      {
        name_en: 'Sinuo Deng',
        name_zh: '邓斯诺',

        role_en:
          'China National Petroleum Corporation',

        role_zh:
          '中国石油天然气集团有限公司',
      },

      {
        name_en: 'Heng Zhang',
        name_zh: '张恒',

        role_en:
          'Software Development Center, Agricultural Bank of China',

        role_zh:
          '中国农业银行软件开发中心',
      },

      {
        name_en: 'Yepeng Zhang',
        name_zh: '张晔鹏',

        role_en:
          'Direct Ph.D. Program, Beijing Institute of Technology',

        role_zh:
          '直博至北京理工大学',
      },

      {
        name_en: 'Tong Zhou',
        name_zh: '周同',

        role_en:
          'M.S. Program, Virginia Tech',

        role_zh:
          '赴美国 Virginia Tech 攻读硕士',
      }

    ]

  };

  /*
   * =========================================================
   * NEWS
   * =========================================================
   */

  const NEWS_LIMIT = 8;

  // Add new entries at the top so the homepage shows the latest news.
  const TIMELINE = [

    {
      date: 'Dec 2026',

      title_en:
        'BASED Accepted at ICLR 2027',

      title_zh:
        'BASED 被 ICLR 2027 录用',

      desc_en:
        'Wenbo Yan and coauthors introduce BASED, a branch-aware soft embedding distillation method for reasoning LLMs.',

      desc_zh:
        'Wenbo Yan 等人提出了 BASED，一种面向推理大语言模型的分支感知软嵌入蒸馏方法。',
    },

    {
      date: 'Nov 2026',

      title_en:
        'Two Papers Accepted at AAAI 2027',

      title_zh:
        '两篇论文被 AAAI 2027 录用',

      desc_en:
        'Ruojin Wang and coauthors use interpretable risk signals to evaluate subjective annotation quality. Xiang Lin and coauthors introduce SpaceSlot for sound source perception and language reasoning in dynamic binaural scenes.',

      desc_zh:
        '两项研究分别探索如何利用可解释的风险信号评估主观标注质量，以及如何通过 SpaceSlot 在动态双耳音频场景中感知声源并进行语言推理。',
    },

    {
      date: 'Aug 2026',

      title_en:
        'TSA-RAG Accepted to Findings of EMNLP 2026',

      title_zh:
        'TSA-RAG 被 EMNLP 2026 Findings 录用',

      desc_en:
        'TSA-RAG uses a tiered document graph to retrieve evidence across documents while preserving the structure of each document.',

      desc_zh:
        'TSA-RAG 将文档间的关联和文档内部的层次结构整合到同一张图中，使模型在跨文档检索证据时保留原文的上下文。',
    },

    {
      date: 'Jul 2026',

      title_en:
        'ACM Multimedia 2026 Paper Accepted',

      title_zh:
        'ACM Multimedia 2026 论文录用',

      desc_en:
        'The paper "Resolving Perceptual Aliasing: Dual-Perspective Alignment Network for Text-to-Image Geo-Localization" was accepted by ACM Multimedia 2026.',

      desc_zh:
        '论文“Resolving Perceptual Aliasing: Dual-Perspective Alignment Network for Text-to-Image Geo-Localization”被 ACM Multimedia 2026 录用。',
    },

    {
      date: 'May 2026',

      title_en:
        'SCI Q1 Journal Paper Accepted',

      title_zh:
        'SCI 一区期刊论文录用',

      desc_en:
        'The paper "Medical Knowledge-Driven Contrastive Learning for Similar Patient Retrieval" was accepted by IEEE Journal of Biomedical and Health Informatics.',

      desc_zh:
        '论文“Medical Knowledge-Driven Contrastive Learning for Similar Patient Retrieval”被 IEEE Journal of Biomedical and Health Informatics 录用。',
    },

    {
      date: 'May 2026',

      title_en:
        'npj Digital Medicine Paper Accepted',

      title_zh:
        'npj Digital Medicine 论文录用',

      desc_en:
        'The paper "Clinical Large Language Model Centered on Electronic Medical Records" was accepted by npj Digital Medicine, a Nature Portfolio journal.',

      desc_zh:
        '论文“Clinical Large Language Model Centered on Electronic Medical Records”被 Nature 子刊 npj Digital Medicine 录用。',
    },

    {
      date: 'Apr 2026',

      title_en:
        'Two Papers Accepted by ACL 2026',

      title_zh:
        '两篇论文被 ACL 2026 录用',

      desc_en:
        'Two papers were accepted by ACL 2026: "Beyond Atomic Characters" in the main conference, and "Simulating Crisis Cognition" in Findings of ACL.',

      desc_zh:
        '两篇论文被 ACL 2026 录用：“Beyond Atomic Characters”入选 ACL 主会，“Simulating Crisis Cognition”入选 ACL Findings。',
    },

    {
      date: 'Mar 2026',

      title_en:
        'Information Fusion Paper Published',

      title_zh:
        'Information Fusion 论文发表',

      desc_en:
        'The paper "Large Multimodal Model-based Intent Prompting Learning for Multimedia Recommendation" was published in Information Fusion.',

      desc_zh:
        '论文“Large Multimodal Model-based Intent Prompting Learning for Multimedia Recommendation”发表于 Information Fusion。',
    },

    {
      date: 'Mar 2026',

      title_en:
        'MSR-Rec Accepted by AAAI 2026',

      title_zh:
        'MSR-Rec 被 AAAI 2026 录用',

      desc_en:
        'The paper "MSR-Rec: Multi-Step Reasoning-Enhanced LLM for Sequential Recommendation" was accepted by AAAI 2026.',

      desc_zh:
        '论文“MSR-Rec: Multi-Step Reasoning-Enhanced LLM for Sequential Recommendation”被 AAAI 2026 录用。',
    },

    {
      date: '2025',

      title_en:
        'ACL 2025 Paper Accepted',

      title_zh:
        'ACL 2025 论文录用',

      desc_en:
        'Sequential recommendation research accepted by ACL 2025.',

      desc_zh:
        '序列推荐方向工作被 ACL 2025 录用。',
    },

    {
      date: '2025',

      title_en:
        'Information Fusion Publication',

      title_zh:
        'Information Fusion 论文发表',

      desc_en:
        'CT Report Generation work published in Information Fusion.',

      desc_zh:
        'CT 报告生成工作发表于 Information Fusion。',
    },

  ];

  /*
   * =========================================================
   * GRANTS
   * =========================================================
   */

  const GRANTS = {

    en: [

      'National Natural Science Foundation of China Youth Project: Unified Knowledge Extraction Based on Multi-adapter Decoupling and Fusion, Principal Investigator.',

      'XXXXXX Pre-research Project: XXXXXX Emotion Recognition, Task Principal Investigator.',

      'Beijing Natural Science Foundation - Haidian Original Innovation Joint Fund: Precision Diagnosis and Treatment Model for Rheumatoid Arthritis Based on Large-scale Language Models and Personalized Multi-omics Data, Task Principal Investigator.',

      'XXXXXX Pre-research Project: Construction and Application of XXXXXX Reasoning Large Models, Task Principal Investigator.',

      'National Natural Science Foundation of China Key Project: Knowledge-driven Theories and Methods for Multimodal Semantic Understanding in Complex Scenarios, Core Research Member.',

    ],

    zh: [

      '国家自然科学基金青年基金项目：基于多适配器解耦、融合的统一知识抽取方法研究，项目负责人。',

      'XXXXXX 预先研究项目：XXXXXX 情绪识别，课题负责人。',

      '北京市自然科学基金-海淀原始创新联合基金：基于大规模语言模型和个性化多组学数据的类风湿性关节炎精准诊疗模型研究，课题负责人。',

      'XXXXXX 预先研究项目：XXXXXX 推理大模型构建与应用，课题负责人。',

      '国家自然科学基金重点项目：知识驱动的复杂场景多模态语义理解理论与方法，核心骨干。',

    ]

  };

  /*
   * =========================================================
   * AWARDS
   * =========================================================
   */

  const AWARDS = {

    en: [

      'Best Paper Award, International Conference on Multilingual Intelligent Information Processing (IMLIP 2025).',

      '1st Place, CCL 2025 Chinese Electronic Medical Record ICD Diagnosis Coding Evaluation Track, Chinese Information Processing Society of China.',

      'Outstanding Resource Paper Award, CCKS 2023, Chinese Information Processing Society of China.',

      'First-class Achievement, CAAI Teaching Achievement Incentive Program (Ranked 2nd), 2023.',

      'Champion, NLPCC 2022 Evaluation Competition, China Computer Federation.',

      'Outstanding Undergraduate Thesis Advisor, Beijing, 2022.',

      'Champion, NLPCC 2021 Evaluation Competition, China Computer Federation.',

      'Best Paper Nomination, PRCV 2021.',

    ],

    zh: [

      '国际多语种智能信息处理会议 IMLIP2025 最佳论文。',

      '中国中文信息学会 CCL2025 中文电子病历 ICD 诊断编码评测赛道第 1 名。',

      '中国中文信息学会全国知识图谱和语义计算大会 CCKS2023 优秀资源论文。',

      '中国人工智能学会教学成果激励计划一类成果（序2），2023。',

      '中国计算机学会 NLPCC2022 评测竞赛冠军。',

      '2022 北京市优秀本科毕业设计指导教师。',

      '中国计算机学会 NLPCC2021 评测竞赛冠军。',

      '中国模式识别与计算机视觉大会 PRCV2021 最佳论文提名。',

    ]

  };

  /*
   * =========================================================
   * SERVICES
   * =========================================================
   */

  const SERVICES = {

    en: [

      'Area Chair for ACL, COLING, CCKS and ICAUS.',

      'Committee Member of NLPCC and CCF Multimedia Committee.',

    ],

    zh: [

      '担任 ACL、COLING、CCKS、ICAUS 等会议领域主席。',

      '担任中国计算机学会多媒体专委会委员等。',

    ]

  };

  /*
   * =========================================================
   * HELPERS
   * =========================================================
   */

  function qs(selector) {
    return document.querySelector(selector);
  }

  function clear(el) {
    if (el) el.innerHTML = '';
  }

  /*
   * =========================================================
   * THEME
   * =========================================================
   */

  function initThemeToggle() {

    const toggleBtn = qs('.theme-toggle');

    toggleBtn?.addEventListener('click', () => {

      const htmlEl = document.documentElement;

      const current =
        htmlEl.getAttribute('data-theme');

      const next =
        current === 'light'
          ? 'dark'
          : 'light';

      htmlEl.setAttribute('data-theme', next);

      localStorage.setItem('theme', next);

    });

  }

  /*
   * =========================================================
   * LANGUAGE TOGGLE
   * =========================================================
   */

  function initLanguageToggle() {

    const btn =
      qs('.lang-toggle');

    if (!btn) return;

    btn.textContent =
      currentLang === 'en'
        ? '中文'
        : 'English';

    btn.addEventListener('click', () => {

      currentLang =
        currentLang === 'en'
          ? 'zh'
          : 'en';

      localStorage.setItem(
        'lang',
        currentLang
      );

      location.reload();

    });

  }

  /*
   * =========================================================
   * STATIC TEXT
   * =========================================================
   */

  function initStaticText() {

    const t =
      LANG_TEXT[currentLang];

    /*
     * nav
     */

    const navLabels = {
      '#intro': t.nav.home,
      '#timeline': t.nav.news,
      '#publications': t.nav.publications,
      '#group': t.nav.group,
      '#grants': t.nav.grants,
      '#recruitment': t.nav.recruitment,
    };

    Object.entries(navLabels).forEach(([href, label]) => {
      const link = qs(`.nav-links a[href="${href}"]`);
      if (link) link.textContent = label;
    });

    /*
     * hero
     */

    qs('.hero-content h1').textContent =
      t.hero.title;

    qs('.hero-content p').textContent =
      t.hero.subtitle;

    document
      .querySelectorAll('.floating-keywords span')
      .forEach((span, index) => {
        span.textContent =
          t.hero.keywords[index] || '';
      });

    /*
     * section titles
     */

    const titles =
      document.querySelectorAll('h2');

    titles[0].textContent = t.section.pi;
    titles[1].textContent = t.section.research;
    titles[2].textContent = t.section.news;
    titles[3].textContent = t.section.pubs;
    titles[4].textContent = t.section.group;
    titles[5].textContent = t.section.grants;

    /*
     * grants titles
     */

    const h3s =
      document.querySelectorAll('#grants h3');

    h3s[0].textContent =
      t.section.research_grants;

    h3s[1].textContent =
      t.section.awards;

    h3s[2].textContent =
      t.section.services;

    /*
     * footer
     */

    qs('footer').textContent =
      t.footer;

  }

  /*
   * =========================================================
   * RECRUITMENT
   * =========================================================
   */

  function initRecruitment() {

    const data =
      LANG_TEXT[currentLang].recruitment;

    const container =
      qs('.recruitment-card');

    if (!container || !data) return;

    container.innerHTML = `

      <div class="recruitment-glow" aria-hidden="true"></div>

      <div class="recruitment-topline">

        <span class="recruitment-badge">
          <i class="fas fa-bullhorn" aria-hidden="true"></i>
          ${data.badge}
        </span>

        <span class="recruitment-status">
          <span class="recruitment-status-dot" aria-hidden="true"></span>
          ${data.status}
        </span>

      </div>

      <div class="recruitment-heading">

        <div>

          <p class="recruitment-eyebrow">
            ${data.eyebrow}
          </p>

          <h2 id="recruitment-title">
            ${data.title}
          </h2>

          <p class="recruitment-lead">
            ${data.lead}
          </p>

        </div>

        <a class="recruitment-primary-link" href="mailto:${data.email}">
          <i class="fas fa-envelope" aria-hidden="true"></i>
          ${data.apply_link}
        </a>

      </div>

      <div class="recruitment-positions">

        ${data.positions.map((position, index) => `

          <article class="recruitment-position">

            <div class="recruitment-position-icon" aria-hidden="true">
              <i class="fas ${index === 0 ? 'fa-user-graduate' : 'fa-microscope'}"></i>
            </div>

            <div class="recruitment-position-content">

              <div class="recruitment-position-meta">
                <span class="recruitment-count">
                  ${position.count}
                  <small>${position.label}</small>
                </span>
                <span class="recruitment-audience">
                  ${position.audience}
                </span>
              </div>

              <h3>${position.title}</h3>

              <p>${position.desc}</p>

            </div>

          </article>

        `).join('')}

      </div>

      <div class="recruitment-support">

        <div class="recruitment-subheading">
          <h3>${data.support_title}</h3>
        </div>

        <div class="recruitment-support-grid">

          ${data.supports.map(item => `

            <div class="recruitment-support-item">

              <span class="recruitment-support-icon" aria-hidden="true">
                <i class="fas ${item.icon}"></i>
              </span>

              <h4>${item.title}</h4>

              <p>${item.desc}</p>

            </div>

          `).join('')}

        </div>

      </div>

      <div class="recruitment-fit">

        <div class="recruitment-fit-heading">

          <h3>${data.fit_title}</h3>

          <p>${data.fit_intro}</p>

        </div>

        <p class="recruitment-mentoring">
          <i class="fas fa-comments" aria-hidden="true"></i>
          ${data.mentoring_note}
        </p>

        <div class="recruitment-quality-grid">

          ${data.qualities.map((quality, index) => `

            <div class="recruitment-quality">

              <span class="recruitment-quality-index">
                0${index + 1}
              </span>

              <div>

                <h4>${quality.title}</h4>

                <p>${quality.desc}</p>

              </div>

            </div>

          `).join('')}

        </div>

        <div class="recruitment-requirements">

          <h4>${data.requirements_title}</h4>

          <ul>

            ${data.requirements.map(item => `
              <li>
                <i class="fas fa-check" aria-hidden="true"></i>
                <span>${item}</span>
              </li>
            `).join('')}

          </ul>

        </div>

        <p class="recruitment-note">
          <i class="fas fa-seedling" aria-hidden="true"></i>
          ${data.note}
        </p>

      </div>

      <div class="recruitment-footer">

        <div>

          <h3>${data.application_title}</h3>

          <p>${data.application_intro}</p>

          <small>${data.application_hint}</small>

        </div>

        <div class="recruitment-footer-actions">

          <a class="recruitment-email" href="mailto:${data.email}">
            <i class="fas fa-envelope" aria-hidden="true"></i>
            <span>${data.email}</span>
          </a>

          <a class="recruitment-research-link" href="#research">
            ${data.research_link}
            <i class="fas fa-arrow-down" aria-hidden="true"></i>
          </a>

        </div>

      </div>

    `;

  }

  /*
   * =========================================================
   * PI
   * =========================================================
   */

  function initPI() {

    const pi =
      PI_INFO[currentLang];

    const container =
      document.querySelector('.pi-right');

    if (!container) return;

    container.innerHTML = `

      <h2>${pi.name}</h2>

      <div class="pi-title">
        ${pi.title}
      </div>

      <div class="pi-links">

        <a
          href="https://beta-nlp.github.io/"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${
            currentLang === 'en'
              ? 'BetaNLP Team'
              : 'BetaNLP 团队'
          }
        </a>

        <a
          href="https://scholar.google.com/citations?user=I0C2oxMAAAAJ&hl=en"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Scholar
        </a>

      </div>

      <p class="pi-affiliation-note">
        ${
          currentLang === 'en'
            ? 'This research group is part of the BetaNLP team.'
            : '本研究团队隶属于 BetaNLP 团队。'
        }
      </p>

      ${pi.desc.map(d => `
        <p>${d}</p>
      `).join('')}

      <div class="project-tags">

        <span class="project-tag">
          ${
            currentLang === 'en'
              ? 'Trustworthy LLMs'
              : '可信大模型'
          }
        </span>

        <span class="project-tag">
          ${
            currentLang === 'en'
              ? 'LLM Reasoning'
              : '大模型推理'
          }
        </span>

        <span class="project-tag">
          ${
            currentLang === 'en'
              ? 'Knowledge & Causality'
              : '知识与因果'
          }
        </span>

        <span class="project-tag">
          ${
            currentLang === 'en'
              ? 'Medical AI'
              : '医疗人工智能'
          }
        </span>

        <span class="project-tag">
          ${
            currentLang === 'en'
              ? 'Multimodal Intelligence'
              : '多模态智能'
          }
        </span>

      </div>

    `;

  }

  /*
   * =========================================================
   * HERO COLLAGE
   * =========================================================
   */

  function initHeroCollage() {

    const collage =
      qs('.hero-collage');

    if (!collage) return;

    clear(collage);

    HERO_IMAGES.forEach((file, index) => {

      const item =
        document.createElement('div');

      item.className =
        `hero-collage-item hero-collage-item-${index + 1}`;

      item.innerHTML = `
        <img
          src="assets/images/${file}"
          alt="TrustLLM Group moment ${index + 1}"
          loading="${index < 2 ? 'eager' : 'lazy'}"
        />
      `;

      collage.appendChild(item);

    });

  }

  /*
   * =========================================================
   * RESEARCH VISION
   * =========================================================
   */

  function initResearchVision() {

    const data =
      RESEARCH_VISION[currentLang];

    const intro =
      qs('.research-intro');

    const grid =
      qs('.research-grid');

    if (!intro || !grid) return;

    intro.innerHTML = `
      <p>${data.intro}</p>
    `;

    clear(grid);

    data.areas.forEach((area, index) => {

      const item =
        document.createElement('div');

      item.className =
        'research-card';

      item.innerHTML = `

        <div class="research-index">
          0${index + 1}
        </div>

        <h3>${area.title}</h3>

        <p>${area.desc}</p>

      `;

      grid.appendChild(item);

    });

  }

  /*
   * =========================================================
   * PUBLICATIONS
   * =========================================================
   */

  function initPublications() {

    const container =
      qs('.publication-list');

    if (!container) return;

    clear(container);

    PUBLICATIONS.forEach((pub, index) => {

      const title =
        currentLang === 'en'
          ? pub.title_en
          : pub.title_zh;

      const titleText =
        `"${title}."`;

      const titleHtml =
        pub.url
          ? `<a class="pub-title-link" href="${pub.url}" target="_blank" rel="noopener noreferrer">${titleText}</a>`
          : titleText;

      const linkHtml =
        pub.url
          ? `<a class="pub-link" href="${pub.url}" target="_blank" rel="noopener noreferrer">${
              currentLang === 'en'
                ? 'Paper'
                : '论文'
            }</a>`
          : '';

      const item =
        document.createElement('div');

      item.className =
        'pub-item';

      item.innerHTML = `

        <div class="pub-index">
          [${index + 1}]
        </div>

        <div class="pub-content">

          <div class="pub-title">
            ${pub.authors}.
            ${titleHtml}
          </div>

          <div class="pub-meta">
            <span class="pub-venue">
              ${pub.venue}
            </span>

            ${linkHtml}
          </div>

        </div>


      `;

      container.appendChild(item);

    });

  }

  /*
   * =========================================================
   * GROUP
   * =========================================================
   */

  function initGroups() {

    const t =
      LANG_TEXT[currentLang];

    const container =
      qs('#group-container');

    clear(container);

    const mapping = [

      [t.group.phd, GROUPS.phd],

      [t.group.ms, GROUPS.ms],

      [t.group.visiting, GROUPS.visiting],

      [t.group.alumni, GROUPS.alumni],

    ];

    mapping.forEach(([title, members]) => {

      const block =
        document.createElement('div');

      block.className =
        'group-category';

      block.innerHTML = `

        <h3>${title}</h3>

        <div class="member-grid">

          ${members.map(m => `

            <div class="member-card">

              <div class="member-name">
                ${
                  currentLang === 'en'
                    ? (m.name_en || m.name)
                    : (m.name_zh || m.name)
                }
              </div>

              <div class="member-role">
                ${
                  currentLang === 'en'
                    ? m.role_en
                    : m.role_zh
                }
              </div>

              <div class="member-desc">
                ${
                  currentLang === 'en'
                    ? (m.desc_en || '')
                    : (m.desc_zh || '')
                }
              </div>

            </div>

          `).join('')}

        </div>

      `;

      container.appendChild(block);

    });

  }

  /*
   * =========================================================
   * NEWS
   * =========================================================
   */

  function initTimeline() {

    const container =
      qs('.timeline-container');

    clear(container);

    TIMELINE.slice(0, NEWS_LIMIT).forEach(event => {

      const item =
        document.createElement('div');

      item.className =
        'timeline-item';

      item.innerHTML = `

        <div class="timeline-dot"></div>

        <span class="timeline-date">
          ${event.date}
        </span>

        <div class="timeline-content">

          <h3>
            ${
              currentLang === 'en'
                ? event.title_en
                : event.title_zh
            }
          </h3>

          <p>
            ${
              currentLang === 'en'
                ? event.desc_en
                : event.desc_zh
            }
          </p>

        </div>

      `;

      container.appendChild(item);

    });

  }

  /*
   * =========================================================
   * LIST RENDER
   * =========================================================
   */

  function renderSimpleList(id, arr) {

    const ul =
      qs(id);

    clear(ul);

    arr.forEach(item => {

      const li =
        document.createElement('li');

      li.textContent = item;

      ul.appendChild(li);

    });

  }

  /*
   * =========================================================
   * INIT
   * =========================================================
   */

  document.addEventListener('DOMContentLoaded', () => {

    initThemeToggle();

    initLanguageToggle();

    initStaticText();

    initRecruitment();

    initHeroCollage();

    initPI();

    initResearchVision();

    initPublications();

    initGroups();

    initTimeline();

    renderSimpleList(
      '#grant-list',
      GRANTS[currentLang]
    );

    renderSimpleList(
      '#award-list',
      AWARDS[currentLang]
    );

    renderSimpleList(
      '#service-list',
      SERVICES[currentLang]
    );

  });

})();
