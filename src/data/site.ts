// All of the site's text lives in this file. Edit here, then run `npm run build`.
// Facts come from the December 2026 resumes.

export const profile = {
  name: 'Pallavi Das',
  title: 'Ph.D. Student in Electrical Engineering, Drexel University',
  lab: 'DISCO Lab, advised by Prof. Anup Das',
  photo: 'profile.jpeg',
  tagline:
    'I build spiking neural networks that plan the way brains do: finding optimal routes on real road networks and guiding robots in simulation.',
  bio: [
    "I'm a Ph.D. student at Drexel University working on reinforcement learning, neuromorphic computing and robot planning. I build spiking planners that learn edge costs with local, biologically plausible learning rules and find optimal routes on large real-world road networks, and I'm now testing them on robot navigation in NVIDIA Isaac Sim with ROS 2.",
    'Before Drexel, I earned my M.S. in Computer Science and Engineering and my B.S. in Computer Engineering at Penn State, where my thesis made a local-learning spiking neural network smaller and faster with quantization and pruning.',
  ],
  beyond:
    "Outside research, I'm a trained Indian classical dancer (Bharatanatyam, Mohiniyattam and Kuchipudi), a former school swimming champion and a keen badminton player.",
  interests: [
    'Reinforcement learning and sequential decision-making',
    'Neuromorphic computing and spiking neural networks',
    'Robot navigation and path planning',
    'Efficient AI: quantization, pruning, edge inference',
  ],
};

export const scholar = 'https://scholar.google.com/citations?user=qf1EzcwAAAAJ&hl=en';

export const links = [
  { label: 'Email', href: 'mailto:pdasgm2015@gmail.com', text: 'pdasgm2015@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/ppd5116', text: 'github.com/ppd5116' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/pallavi-d-114b26168/',
    text: 'linkedin.com/in/pallavi-d-114b26168',
  },
  {
    label: 'Scholar',
    href: scholar,
    text: 'Google Scholar profile',
  },
  // Add a CV PDF here, e.g. { label: 'CV', href: '/cv.pdf', text: 'CV (PDF)' }
];

export const stats = [
  { big: 'IJCNN 2026', small: 'First-author paper, Best Student Paper Award nominee' },
  { big: '75%', small: 'less weight memory in my thesis SNN, at near full-precision accuracy' },
  { big: '600+', small: 'competitors at HackPSU 2023, where my team won' },
  { big: '5', small: 'university courses supported as a teaching assistant' },
];

export const news = [
  { date: 'Fall 2026', text: 'Teaching Assistant for Python Programming and Circuit Devices at Drexel.' },
  { date: '2026', text: 'SwapGraph published at IEEE IJCNN 2026 and nominated for the Best Student Paper Award; received an INNS Travel Grant.' },
  { date: 'Spring 2026', text: 'Teaching Assistant for Robotic Navigation at Drexel.' },
  { date: '2025', text: 'Started my Ph.D. in the DISCO Lab at Drexel University and received the Allen Rothwarf Fellowship.' },
  { date: 'Dec 2024', text: 'Completed my M.S. in Computer Science and Engineering at Penn State.' },
];

export const research = [
  {
    title: 'Spiking shortest-path planning on real-world graphs',
    tag: 'IJCNN 2026',
    art: 'graph',
    text: 'SwapGraph is a biologically plausible spiking planner for weighted directed acyclic graphs. It scores paths by spike timing, learns edge costs as axonal delays with local E-Prop plasticity and no global cost access, and finds optimal paths on large real-world graphs with sparse storage suited to memory-limited neuromorphic hardware.',
    link: { text: 'Paper', href: 'https://ieeexplore.ieee.org/abstract/document/11729401' },
  },
  {
    title: 'Spiking robot path planning in NVIDIA Isaac Sim',
    tag: 'Ongoing',
    art: 'robot',
    text: 'Testing spiking planners on robot maps by converting Isaac Sim occupancy maps of warehouse and office scenes into weighted graphs, running the planned paths on a simulated mobile robot through ROS 2 and Nav2, and benchmarking path optimality and synaptic-operation cost against Dijkstra, GPU cuGraph SSSP and A*.',
  },
  {
    title: 'Bio-inspired neurorobotic navigation',
    tag: '2025',
    art: 'neuron',
    text: 'Integrated E-Prop online learning into a GPU-accelerated spiking wavefront planner (Python, SpikingJelly), so the planner learns on its own during SLAM-based robot navigation.',
  },
  {
    title: 'Quantization for local learning in spiking neural networks',
    tag: 'M.S. thesis, 2024',
    art: 'bits',
    text: '8-bit affine quantization-aware training plus unstructured pruning of the DECOLLE local-learning SNN on N-MNIST: 98.79% accuracy versus 99.01% at full precision, 27.6% faster execution, and 75% less weight memory (91.3% with pruning).',
    link: { text: 'Thesis', href: 'https://etda.libraries.psu.edu/catalog/27497ppd5116' },
  },
];

export const publications = [
  {
    authors: '<b>P. Das</b>, A. Das',
    title: 'SwapGraph: Biologically Plausible Shortest Path Planning on Real-World Graphs',
    venue: 'IEEE International Joint Conference on Neural Networks (IJCNN), 2026',
    note: 'Best Student Paper Award nominee',
    href: 'https://ieeexplore.ieee.org/abstract/document/11729401',
  },
  {
    authors: '<b>P. Das</b>',
    title: 'Quantization Technique Approach for Local Learning in Spiking Neural Networks',
    venue: 'M.S. Thesis, The Pennsylvania State University, 2024',
    href: 'https://etda.libraries.psu.edu/catalog/27497ppd5116',
  },
];

export const experience = [
  {
    role: 'Graduate Research and Teaching Assistant',
    org: 'DISCO Lab, Drexel University',
    place: 'Philadelphia, PA',
    dates: 'Jan 2025 to present',
    points: [
      'Spiking planners that learn edge costs with local learning rules and find optimal routes on large real-world graphs (SwapGraph, IJCNN 2026).',
      'Teaching Assistant for Robotic Navigation (Spring 2026) and Python Programming and Circuit Devices (Fall 2026): labs, lectures, office hours and grading.',
    ],
  },
  {
    role: 'Graduate Research and Teaching Assistant',
    org: 'HPC Lab, The Pennsylvania State University (advisor Prof. Chita R. Das)',
    place: 'University Park, PA',
    dates: 'Jan 2022 to Dec 2024',
    points: [
      'M.S. thesis on quantization-aware training and pruning of the DECOLLE local-learning SNN.',
      'Teaching Assistant for Advanced Computer Architecture (CSE 530; co-designed GPGPU-Sim/HotSpot and gem5 assignments), MATLAB (CMPSC 200) and Digital Design (CMPEN 270); student approval of at least 4.8/5.',
    ],
  },
  {
    role: 'ML Engineer Intern',
    org: 'Strative.ai',
    place: 'Remote',
    dates: 'May 2024 to Aug 2024',
    points: [
      'Built a retrieval-augmented generation pipeline with LangChain, LlamaIndex and Elasticsearch, then scaled it on a Ray cluster with Milvus and PostgreSQL, raising QA accuracy from 85% to 88.7%.',
      'Compared PEFT and RLHF fine-tuning of LLMs for hallucination reduction.',
    ],
  },
  {
    role: 'HPC Software Consultant',
    org: 'Institute for Computational and Data Sciences, Penn State',
    place: 'University Park, PA',
    dates: 'Jan 2024 to May 2024',
    points: ['Supported researchers using the Roar Collab HPC cluster, including SLURM job scheduling.'],
  },
  {
    role: 'DevOps Engineer',
    org: 'Flexon Technologies Inc.',
    place: 'Pleasanton, CA',
    dates: 'Jun 2021 to Dec 2021',
    points: ['Built a CI/CD pipeline for a banking application with Spring Boot, AWS EC2, Jenkins, Docker and Kubernetes.'],
  },
  {
    role: 'Software Engineer',
    org: 'JPMorgan Chase & Co.',
    place: 'Remote',
    dates: 'Jun 2020 to Aug 2020',
    points: ['Interfaced with a stock price data feed and wrote Python unit tests to validate it.'],
  },
];

export const education = [
  { school: 'Drexel University', degree: 'Ph.D. in Electrical Engineering', dates: 'Expected Dec 2027' },
  { school: 'The Pennsylvania State University', degree: 'M.S. in Computer Science and Engineering', dates: 'Dec 2024' },
  { school: 'The Pennsylvania State University', degree: 'B.S. in Computer Engineering, Minor in Cybersecurity', dates: 'May 2021' },
];

export const projects = [
  {
    title: 'AWS DeepRacer autonomous driving agent',
    cat: 'RL and robotics',
    date: 'Apr 2024',
    tech: 'PyTorch, Reinforcement Learning, Intel OpenVINO',
    text: 'Trained an end-to-end autonomous racing agent in the AWS DeepRacer simulator with PPO and SAC in under 45 minutes, then optimized the policy with OpenVINO for on-car inference on an Intel Atom processor.',
  },
  {
    title: 'Multimodal vision-language models',
    cat: 'Machine learning',
    date: 'Mar to Apr 2022',
    tech: 'PyTorch, CNN, ResNet, LSTM, RoBERTa',
    text: 'Visual question answering with MUTAN fusion of CNN image and LSTM question embeddings (93% answer accuracy), and video moment retrieval fusing ResNet video features with fine-tuned RoBERTa (92.3% accuracy).',
    links: [
      { text: 'VQA code', href: 'https://github.com/ppd5116/VQA' },
      { text: 'Video retrieval code', href: 'https://github.com/ppd5116/SVMR' },
    ],
  },
  {
    title: 'ProductSense AI (HackPSU Fall 2023 winner)',
    cat: 'Machine learning',
    date: 'Oct 2023',
    tech: 'Python, OpenAI GPT-3.5 Turbo, OCR, PyQt5, Flask',
    text: 'Led a team that built an app pairing OCR with GPT-3.5 Turbo to analyze product ingredients from photos and give recommendations. Won among 600+ competitors.',
    links: [{ text: 'Code', href: 'https://github.com/ppd5116/ProductSense_AI' }],
  },
  {
    title: 'ANN to SNN conversion',
    cat: 'Neuromorphic',
    date: 'Apr 2024',
    tech: 'PyTorch, Keras, CUDA',
    text: 'Converted a trained MNIST network into a spiking network that keeps its accuracy across timesteps, and tuned firing rates to cut energy under synaptic device constraints.',
  },
  {
    title: 'GPU all-pairs shortest path',
    cat: 'Systems',
    date: 'Apr 2023',
    tech: 'CUDA, OpenMPI',
    text: 'Blocked all-pairs shortest path in CUDA with better cache locality and large speedups over CPU and non-blocked versions.',
  },
];

export const earlierProjects = [
  'Parallel Sudoku solver (C++, OpenMP), 2023',
  'Optimized adder circuit (Cadence Virtuoso), 2023',
  'Operating system process simulator (C++), 2021',
  'Tone-control karaoke circuit (MultiSim, PCB design), 2020',
  'Processor design space exploration (FPGA, MIPS), 2020',
];

export const skills = [
  { area: 'RL and planning', items: 'PPO, SAC, RLHF, PEFT/LoRA, E-Prop, Dijkstra, A*, cuGraph SSSP' },
  { area: 'Robotics and simulation', items: 'NVIDIA Isaac Sim, Isaac ROS, ROS 2, Nav2, Arduino, OpenVINO' },
  { area: 'ML and neuromorphic', items: 'PyTorch, TensorFlow, Keras, scikit-learn, snnTorch, SpikingJelly, DECOLLE' },
  { area: 'Efficient AI', items: 'Quantization-aware training, pruning, ANN-to-SNN conversion' },
  { area: 'LLMs', items: 'RAG, LangChain, LlamaIndex, Milvus, Ray' },
  { area: 'Programming and tools', items: 'Python, C++, C, CUDA, MATLAB, Java, SQL, Git, Docker, Kubernetes, SLURM, GCP, AWS' },
  { area: 'Hardware and architecture', items: 'Cadence Virtuoso, gem5, GPGPU-Sim, HotSpot, Verilog, FPGA' },
];

export const awards = [
  { year: '2026', text: 'Best Student Paper Award Nominee and INNS Travel Grant, IEEE IJCNN 2026' },
  { year: '2025', text: 'Allen Rothwarf Fellowship 2024 to 2025, Drexel University' },
  { year: '2025', text: 'NVIDIA Generative AI and LLM Associate Certification' },
  { year: '2024', text: 'AWS AI and ML Scholarship' },
  { year: '2023', text: 'Winner, HackPSU Fall 2023 (600+ competitors); ICPC Regionals 2023' },
  { year: '2019', text: 'Best Robot Design, Penn State Robotics' },
  { year: '2018 to 2024', text: "Dean's List (12 semesters), The Pennsylvania State University" },
  { year: 'Earlier', text: 'Winner, National Programming Language Contest 2017 (NIT Warangal); Ramanujan and Gulf Mathematics Olympiads' },
];
