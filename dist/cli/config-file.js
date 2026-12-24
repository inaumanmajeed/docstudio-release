export const CONFIG_FILENAME = 'docstudio.config.ts';
const FILE_NOTE = [
    "DocStudio app configuration. Every value below is the library's own current",
    'default; change only what you want different, and delete a field to fall back to',
    'that default again. Every field here is optional.',
];
const FIELDS = [
    {
        key: 'routes',
        note: [
            "Paths the library's own pages answer to. Add paths to alias a page, or set one",
            'to [] to serve that page from your own app instead; a route with ":id" receives',
            'the template id or component name.',
        ],
        body: [
            '{',
            "    templates: ['/templates', '/'],",
            "    newTemplate: ['/templates/new'],",
            "    template: ['/templates/:id'],",
            "    components: ['/components'],",
            "    newComponent: ['/components/new'],",
            "    component: ['/components/:id'],",
            "    assets: ['/assets'],",
            '  }',
        ].join('\n'),
    },
    {
        key: 'header',
        body: ['{', '    visible: true,', '  }'].join('\n'),
    },
    {
        key: 'buttons',
        note: [
            '"label" and "className" restyle the built in <button>; "component" replaces it',
            'with your own element and receives only { onClick }, for example:',
            '  component: (props) => <Button onClick={props.onClick}>New template</Button>',
        ],
        body: [
            '{',
            "    newTemplate: { label: 'New template' },",
            "    newComponent: { label: 'New component' },",
            "    uploadAsset: { label: 'Upload image' },",
            "    delete: { label: 'Delete' },",
            "    cancel: { label: 'Cancel' },",
            '  }',
        ].join('\n'),
    },
    {
        key: 'sidebars',
        body: ['{', '    maxOpenSections: 2,', '  }'].join('\n'),
    },
    {
        key: 'inspector',
        note: ['No settings exist yet; leave this empty.'],
        body: '{}',
    },
    {
        key: 'units',
        body: "'px'",
    },
    {
        key: 'typography',
        note: [
            'Only "sizes" has a built in default, shown below. "family", "size", "color",',
            '"lineHeight" and "weight" have none and inherit from your own page styles',
            'until you set them.',
        ],
        body: ['{', '    sizes: { heading: 18, subheading: 14, body: 10, small: 8 },', '  }'].join('\n'),
    },
];
const PACKAGE_NAME = 'docstudio';
export function renderConfigFile() {
    const header = FILE_NOTE.map((line) => `// ${line}`).join('\n');
    const fields = FIELDS.map((field) => {
        const note = field.note === undefined ? '' : `${field.note.map((line) => `  // ${line}`).join('\n')}\n`;
        return `${note}  ${field.key}: ${field.body},`;
    }).join('\n\n');
    const importLine = `import { defineConfig } from '${PACKAGE_NAME}/app';`;
    return `${header}\n${importLine}\n\nexport default defineConfig({\n${fields}\n});\n`;
}
