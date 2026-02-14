export const experiences = [
    {
        role: "Applied Scientist",
        company: "Amazon",
        location: "Turin, IT",
        period: "Feb 2023 - Present",
        description: "Working as Applied Scientist at Amazon Alexa Devices.",
        skills: ["Deep Learning", "Audio Analysis", "Speech Processing"]
    },
    {
        role: "Machine Learning Researcher",
        company: "Huawei",
        location: "Dublin, IE",
        period: "Feb 2023 - Present",
        description: "Design and implementation of Anomaly Detection and Root Cause Analysis algorithms aimed at the development of Autonomous Networks. Collaboration with customers to develop Networking Monitoring Standards (IETF).",
        skills: ["Anomaly Detection", "Networking", "Autonomous Networks"]
    },
    {
        role: "Applied Scientist Internship",
        company: "Amazon Alexa",
        location: "Turin, IT",
        period: "Jun 2022 - Sep 2022",
        description: "Developed Speech-to-Text deep learning algorithms to deploy on board of Alexa devices. Data-driven model design based on large-scale databases.",
        skills: ["STT", "Model Design", "Large-scale Systems"]
    },
    {
        role: "Visiting Researcher",
        company: "GREYC Laboratory",
        location: "Caen, FR",
        period: "Jul 2021 - Oct 2021",
        description: "Research project: 'Speech analysis for Speaker Identification and Soft-Biometrics recognition based on Deep Learning methods'. Collaboration with the IMAGE team.",
        skills: ["Biometrics", "Speaker ID", "Research"]
    },
    {
        role: "Erasmus research experience",
        company: "Rijksuniversiteit Groningen",
        location: "Groningen, NL",
        period: "Sep 2018 - Dec 2018",
        description: "Erasmus period in collaboration with the Intelligent Systems research group on the topic 'Financial time series forecasting'.",
        skills: ["Time Series Forecasting", "Machine Learning", "Research"]
    },
    {
        role: "Research Grant",
        company: "University of Salerno",
        location: "Salerno, IT",
        period: "Dec 2018 - Nov 2019",
        description: "Research grant for developing deep learning algorithms for Sound Event Detection.",
        skills: ["Sound Event Detection", "Deep Learning"]
    },
    {
        role: "Full-stack Developer",
        company: "Lojo s.r.l.s.",
        location: "Eboli, IT",
        period: "Jul 2017 - Dec 2018",
        description: "Development of the front-end and the back-end of cross-platform mobile applications for Android and iOS.",
        skills: ["Mobile Development", "Full-stack", "React Native"]
    }
];

export const publications = [
    {
        title: "Identity, Gender, Age, and Emotion Recognition from Speaker Voice with Multi-task Deep Networks for Cognitive Robotics",
        authors: "P. Foggia, A. Greco, A. Roberto, A. Saggese, M. Vento",
        journal: "Cognitive Computation, Springer US",
        date: "Feb 2024",
        link: "https://link.springer.com/article/10.1007/s12559-023-10241-5"
    },
    {
        title: "A social robot architecture for personalized real-time human-robot interaction",
        authors: "P. Foggia, A. Greco, A. Roberto, A. Saggese, M. Vento",
        journal: "IEEE Internet of Things Journal, IEEE",
        date: "Aug 2023",
        link: "https://ieeexplore.ieee.org/abstract/document/10210662/"
    },
    {
        title: "DEGramNet: Effective audio analysis based on a fully learnable time-frequency representation",
        authors: "P. Foggia, A. Greco, A. Roberto, A. Saggese, M. Vento",
        journal: "Neural Computing and Applications, Springer",
        date: "Oct 2022",
        link: "https://link.springer.com/article/10.1007/s00521-023-08849-7",
        extra: [
            { label: "PyTorch Code", link: "https://github.com/robertanto/DEGramNet-torch" },
            { label: "Tensorflow Code", link: "https://github.com/MiviaLab/DEGramNet" }
        ]
    },
    {
        title: "Few-shot re-identification of the speaker by social robots",
        authors: "P. Foggia, A. Greco, A. Roberto, A. Saggese, M. Vento",
        journal: "Autonomous Robot, Springer",
        date: "Oct 2022",
        link: "https://link.springer.com/article/10.1007/s10514-022-10073-6"
    },
    {
        title: "Efficient Transformers for On-Robot Natural Language Understanding",
        authors: "A. Greco, A. Roberto, A. Saggese, M. Vento",
        journal: "2022 IEEE-RAS 21st International Conference on Humanoid Robots (Humanoids)",
        date: "Nov 2022",
        link: "https://doi.org/10.1109/Humanoids53995.2022.10000085"
    },
    {
        title: "Predicting Polypharmacy Side Effects Through a Relation-Wise Graph Attention Network",
        authors: "V. Carletti, P. Foggia, A. Greco, A. Roberto, M. Vento",
        journal: "Joint IAPR International Workshops (SSPR/SPR)",
        date: "Apr 2021",
        link: "https://link.springer.com/chapter/10.1007/978-3-030-73973-7_12"
    },
    {
        title: "Which are the factors affecting the performance of audio surveillance systems?",
        authors: "A. Greco, A. Roberto, A. Saggese, M. Vento",
        journal: "25th International Conference on Pattern Recognition (ICPR)",
        date: "Jan 2021",
        link: "https://ieeexplore.ieee.org/abstract/document/9412573"
    },
    {
        title: "DENet: a deep architecture for audio surveillance applications",
        authors: "A. Greco, A. Roberto, A. Saggese, M. Vento",
        journal: "Journal of Neural Computing and Applications, Springer",
        date: "Jan 2021",
        link: "https://link.springer.com/article/10.1007/s00521-020-05572-5",
        extra: [
            { label: "Github", link: "https://github.com/MiviaLab/DENet" }
        ]
    },
    {
        title: "A deep convolutionary network for automatic detection of audio events",
        authors: "A. Roberto, A. Saggese, M. Vento",
        journal: "3rd International Conference on Applications of Intelligent Systems",
        date: "Jan 2020",
        link: "https://dl.acm.org/doi/abs/10.1145/3378184.3378186"
    },
    {
        title: "Emotion analysis from faces for social robotics",
        authors: "A. Greco, A. Roberto, A. Saggese, M. Vento, V. Vigilante",
        journal: "IEEE International Conference on Systems, Man and Cybernetics (SMC)",
        date: "Oct 2019",
        link: "https://ieeexplore.ieee.org/abstract/document/8914039"
    },
    {
        title: "A Challenging Voice Dataset for Robotic Applications in Noisy Environments",
        authors: "A. Roberto, A. Saggese, M. Vento",
        journal: "International Conference on Computer Analysis of Images and Patterns",
        date: "Sep 2019",
        link: "https://link.springer.com/chapter/10.1007/978-3-030-29891-3_31"
    }
];

export const projects = [
    {
        title: "ANTAGONIST - Time Series Tagging",
        tech: ["Python", "Grafana", "PostgreSQL"],
        description: "AnTagOnIst (Anomaly Tagging On hIstorical data) is a tool that supports the visual analysis and the tagging of anomalies on telemetry data. It provides a user-friendly interface to 'Tag' anomalous data on multiple telemetry metrics.",
        link: "https://github.com/vriccobene/antagonist",
        date: "Aug 2024"
    },
    {
        title: "Social Robotics Application",
        tech: ["Python", "ROS"],
        description: "Design and development of a Social Robotic application for a National fair. Spoken Language Understanding, Dialogue Management, Soft-Biometrics Recognition, and People Tracking at edge on NVIDIA Jetson Xavier NX.",
        date: "Nov 2021"
    },
    {
        title: "Open-Set One-Shot Face-Recognition",
        tech: ["Python"],
        description: "Python implementation of a Face Recognition system working with just ONE image per face. Works in an open-set configuration to reject unknown people.",
        link: "https://github.com/robertanto/Open-Set-One-Shot-Face-Recognition",
        date: "May 2021"
    },
    {
        title: "Real Time Sound Event Detection",
        tech: ["Python"],
        description: "Python implementation of a Sound Event Detection system working in real time.",
        link: "https://github.com/robertanto/Real-Time-Sound-Event-Detection",
        date: "May 2021"
    }
];
