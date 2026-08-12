// src/lib/data/projects.ts
export type Project = {
    id: string;
    name: string;
    description: string;
    longDescription?: string;
    image?: string;
    video?: string;
    tech: string[];
    repo?: string;
    url?: string;
    post?: string;
    year?: string;
    status?: 'active' | 'shipped' | 'archived';
};

export const projects: Project[] = [
    {
        id: 'mind-slice',
        name: 'Mind Slice',
        description: 'A node-graph interface for navigating notes and the links between them.',
        tech: ['Svelte', 'TypeScript'],
        year: '2026',
        status: 'active'
    },
    {
        id: 'jlens-experiments',
        name: 'J-Lens Experiments',
        description:
            "Hands-on experiments with the Jacobian lens for reading model internals.",
        tech: ['Python', 'PyTorch'],
        post: 'jlens',
        year: '2026',
        status: 'active'
    },
    {
        id: 'ml-from-scratch',
        name: 'ML From Scratch',
        description:
            'Rebuilding core architectures from first principles, starting with GPT-2.',
        tech: ['Python', 'PyTorch', 'Jupyter'],
        repo: 'https://github.com/emma-x1/ml-from-scratch',
        post: 'transformer-from-scratch',
        year: '2026',
        status: 'active'
    },
    {
        id: 'sparse-attention',
        name: 'Sparse Attention',
        description: 'Exploring attention sparsity and what it costs at inference time.',
        tech: ['Python', 'PyTorch'],
        post: 'intro-to-ml',
        year: '2026',
        status: 'archived'
    },
    {
        id: 'vm',
        name: 'Vm',
        description:
            'Clone of text editor vm, complete with insert/command mode and command execution.',
        tech: ['C++', 'Ncurses'],
        year: '2025',
        status: 'shipped'
    },
];
