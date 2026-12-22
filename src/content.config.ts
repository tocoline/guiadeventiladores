import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const categorias = ['comparativos', 'marcas-e-modelos', 'tipos-de-ventilador', 'climatizadores', 'energia', 'limpeza', 'problemas', 'saude', 'industrial-e-comercial', 'dicas'] as const;

const artigos = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/artigos' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(70).optional(),
    subtitulo: z.string().optional(),
    description: z.string().max(165),
    categoria: z.enum(categorias),
    subcategoria: z.string().optional(),
    tags: z.array(z.string()).default([]),
    palavraChave: z.string(),
    palavrasSecundarias: z.array(z.string()).default([]),
    autor: z.enum(['equipe-editorial']).default('equipe-editorial'),
    status: z.enum(['publicado', 'rascunho']).default('publicado'),
    tipo: z.enum(['guia', 'tutorial', 'comparativo', 'receita', 'diagnostico', 'guia-de-compra', 'tabela']).default('guia'),
    receita: z.object({ porcoes: z.string(), preparo: z.string(), tempoTotal: z.string(), temperatura: z.string(), ingredientes: z.array(z.string()), passos: z.array(z.string()) }).optional(),
    publicado: z.coerce.date(),
    atualizado: z.coerce.date(),
    respostaCurta: z.string(),
    resumo: z.array(z.string()),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    imagem: z.string().optional(),
    imagemAlt: z.string().optional(),
    relacionados: z.array(z.string()).default([]),
    calculadora: z.string().optional(),
    destaque: z.boolean().default(false),
    popular: z.number().default(0),
  }),
});

export const collections = { artigos };
