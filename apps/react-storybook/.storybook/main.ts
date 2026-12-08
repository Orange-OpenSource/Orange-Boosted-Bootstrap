import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
    stories: ['../../../libs/react/**/*.stories.@(js|jsx|ts|tsx|mdx)'],
    addons: ['@storybook/addon-docs'],
    framework: {
        name: '@storybook/react-vite',
        options: {
            builder: {
                viteConfigPath: '../../libs/react/vite.config.ts',
            },
        },
    },
    docs: {
        defaultName: 'Documentation',
    },
    viteFinal: async (config: any) =>
        mergeConfig(
            {
                ...config,
                // Markdown files are copied by the React library build, not Storybook.
                plugins: (config.plugins ?? [])
                    .flat()
                    .filter(
                        (plugin: any) =>
                            !plugin?.name?.startsWith(
                                'vite-plugin-static-copy:',
                            ),
                    ),
            },
            {
                resolve: {
                    tsconfigPaths: true,
                },
            },
        ),
};

export default config;

// To customize your Vite configuration you can use the viteFinal field.
// Check https://storybook.js.org/docs/react/builders/vite#configuration
// and https://nx.dev/recipes/storybook/custom-builder-configs
