import { FONT_FACES_CSS } from './ui/fonts.generated.js';
import { INSPECTOR_CSS } from './inspector-css.js';
const TOKENS = `
.dsd-root{--b:#f1f5f9;--p:#fff;--p2:#f8fafc;--l:#e2e8f0;--ls:#cbd5e1;--t:#0f172a;--m:#475569;--f:#64748b;--a:#4f46e5;--as:#312e81;--ao:#eef2ff;--al:#a5b4fc;--d:#991b1b;--do:#fef2f2;--w:#92400e;--wo:#fffbeb;--k:#065f46;--ko:#ecfdf5;--r:6px;--sh:0 1px 2px rgba(15,23,42,.06),0 1px 3px rgba(15,23,42,.08);--pp:0 2px 8px rgba(15,23,42,.04),0 12px 32px -8px rgba(15,23,42,.08)}
.dsd-root{--ds-success:#059669;--ds-on-success:#1c1c1c;--ds-success-container:#ecfdf5;--ds-on-success-container:#065f46;--ds-warning:#d97706;--ds-on-warning:#2a2a2a;--ds-warning-container:#fffbeb;--ds-on-warning-container:#92400e;--ds-binding:#6d28d9;--ds-on-binding:#fff;--ds-binding-container:#f5f3ff;--ds-on-binding-container:#5b21b6;--ds-primary:#4f46e5;--ds-on-primary:#fff;--ds-primary-container:#eef2ff;--ds-on-primary-container:#312e81;--ds-secondary:#2563eb;--ds-on-secondary:#fff;--ds-secondary-container:#eff6ff;--ds-on-secondary-container:#1e40af;--ds-tertiary:#0891b2;--ds-on-tertiary:#070707;--ds-tertiary-container:#ecfeff;--ds-on-tertiary-container:#155e75;--ds-error:#dc2626;--ds-on-error:#fff;--ds-error-container:#fef2f2;--ds-on-error-container:#991b1b;--ds-background:#f1f5f9;--ds-on-background:#0f172a;--ds-surface:#fff;--ds-surface-dim:#e2e8f0;--ds-surface-bright:#fff;--ds-surface-container-lowest:#fff;--ds-surface-container-low:#f8fafc;--ds-surface-container:#f1f5f9;--ds-surface-container-high:#e2e8f0;--ds-surface-container-highest:#cbd5e1;--ds-on-surface:#0f172a;--ds-surface-variant:#f8fafc;--ds-on-surface-variant:#475569;--ds-outline:#64748b;--ds-outline-variant:#e2e8f0;--ds-inverse-surface:#0f172a;--ds-inverse-on-surface:#f8fafc;--ds-inverse-primary:#a5b4fc;--ds-shadow:#0f172a;--ds-scrim:#0f172a}
.dsd-root{--ds-space-1:4px;--ds-space-2:8px;--ds-space-3:12px;--ds-space-4:16px;--ds-space-5:20px;--ds-space-6:24px;--ds-panel-pad:16px;--ds-toolbar-h:44px;--ds-radius-sm:4px;--ds-radius:6px;--ds-radius-md:8px;--ds-radius-lg:12px;--ds-radius-full:9999px;--ds-motion-state:160ms cubic-bezier(.2,0,0,1);--ds-motion-panel:200ms cubic-bezier(.2,0,0,1)}
.dsd-root{--ds-font-sans:Inter,system-ui,sans-serif;--ds-font-mono:'JetBrains Mono',ui-monospace,monospace;--ds-text-headline-md-sz:22px;--ds-text-headline-md-w:600;--ds-text-headline-md-ln:30px;--ds-text-headline-md-ls:-.3px;--ds-text-headline-sm-sz:18px;--ds-text-headline-sm-w:600;--ds-text-headline-sm-ln:24px;--ds-text-headline-sm-ls:-.2px;--ds-text-title-md-sz:15px;--ds-text-title-md-w:600;--ds-text-title-md-ln:20px;--ds-text-title-md-ls:-.1px;--ds-text-title-sm-sz:14px;--ds-text-title-sm-w:600;--ds-text-title-sm-ln:20px;--ds-text-title-sm-ls:-.1px;--ds-text-body-md-sz:14px;--ds-text-body-md-w:400;--ds-text-body-md-ln:20px;--ds-text-body-md-ls:0px;--ds-text-body-sm-sz:13px;--ds-text-body-sm-w:400;--ds-text-body-sm-ln:18px;--ds-text-body-sm-ls:0px;--ds-text-label-lg-sz:13px;--ds-text-label-lg-w:500;--ds-text-label-lg-ln:18px;--ds-text-label-lg-ls:0px;--ds-text-label-md-sz:12px;--ds-text-label-md-w:500;--ds-text-label-md-ln:16px;--ds-text-label-md-ls:0px;--ds-text-label-sm-sz:12px;--ds-text-label-sm-w:600;--ds-text-label-sm-ln:16px;--ds-text-label-sm-ls:.3px;--ds-text-mono-md-sz:13px;--ds-text-mono-md-w:400;--ds-text-mono-md-ln:19px;--ds-text-mono-md-ls:0px;--ds-text-mono-sm-sz:12px;--ds-text-mono-sm-w:400;--ds-text-mono-sm-ln:16px;--ds-text-mono-sm-ls:0px}
`;
const BASE = `
.dsd-root{box-sizing:border-box;overflow:hidden;display:grid;grid-template:auto minmax(0,1fr)/minmax(0,1fr);gap:var(--ds-space-4);height:100%;min-height:0;padding:var(--ds-space-4);~l;font:13px/1.45 var(--ds-font-sans);~t;~g;}
.dsd-root *{box-sizing:border-box}
.dsd-root h2,.dsd-root h3{margin:0}
.dsd-root code{font:12px var(--ds-font-mono);~g;padding:1px 5px;border-radius:4px;~t}
.dsd-icon{flex:none;display:block}
.dsd-root input,.dsd-root select,.dsd-root textarea{font:inherit;color:inherit;~b;border:1px solid var(--ls);~r;padding:4px 8px;min-height:28px;}
.dsd-root input[type=checkbox],.dsd-root input[type=radio]{min-height:0;accent-color:var(--a)}
.dsd-root select{appearance:none;padding-inline-end:26px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%23667085' stroke-width='2'%3E%3Cpath d='M3.5 6 8 10.5 12.5 6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-size:12px;background-position:right 8px center}
.dsd-root [aria-invalid=true]{border-color:var(--d)}
.dsd-btn:focus-visible,.dsd-ibtn:focus-visible,.dsd-seg-item:focus-visible,.dsd-row:focus-visible,.dsd-tab:focus-visible,.dsd-group-head:focus-visible,.dsd-frame:focus-visible,iframe:focus-visible,[role=combobox]:focus-visible,.dsd-root input:focus-visible,.dsd-root select:focus-visible,.dsd-root textarea:focus-visible{outline:2px solid var(--a);outline-offset:1px}
.dsd-root input:focus-visible,.dsd-root select:focus-visible,.dsd-root textarea:focus-visible{outline-offset:-1px;border-color:var(--a)}
.dsd-btn{~f;~a;~q;gap:6px;min-height:28px;padding:3px 10px;border:1px solid var(--ls);~r;~b;~t;font:inherit;~w;~u;box-shadow:0 1px 0 #1018280a;}
.dsd-btn:hover:not(:disabled){~h;border-color:var(--f)}
.dsd-btn:disabled{opacity:.45;cursor:default;box-shadow:none}
.dsd-btn[aria-pressed=true]{~o;border-color:var(--al);color:var(--as)}
.dsd-ibtn{~l;flex:none;display:inline-grid;place-items:center;width:28px;height:28px;padding:0;border:0;~r;background:transparent;~c;~u;}
.dsd-ibtn:hover:not(:disabled){~g;~t}
.dsd-ibtn:disabled{opacity:.35;cursor:default}
.dsd-ibtn[aria-pressed=true]{~o;color:var(--as)}
`;
const SHELL = `
.dsd-top{~l;z-index:5}
.dsd-toolbar-row{~d;gap:8px;~x;align-items:flex-start;justify-content:space-between}
.dsd-toolbar{~d;gap:6px;~a;min-height:var(--ds-toolbar-h);padding:0 12px;~b;~x;border-radius:var(--ds-radius-lg);box-shadow:var(--pp)}
.dsd-tgroup{~d;flex:none;gap:6px;~a}
.dsd-zoomgroup{gap:2px;padding:2px;border-radius:var(--ds-radius-full);background:var(--b)}
.dsd-zoomgroup .dsd-zoom{border:0;background:transparent;min-height:24px}
.dsd-sep{width:1px;height:20px;margin-inline:6px;background:var(--l)}
.dsd-spacer{flex:1}
.dsd-zoom{width:76px;min-height:28px;padding-block:2px;text-align:start}
.dsd-seg{~f;gap:1px;padding:2px;~B;border-radius:8px;~g}
.dsd-seg-item{~f;~a;gap:5px;padding:3px 10px;border:0;border-radius:6px;background:transparent;~c;font:inherit;~w;~u}
.dsd-seg-item[aria-checked=true]{~b;~t;box-shadow:var(--sh)}
.dsd-status{~f;~a;gap:6px;padding:2px 10px;border-radius:999px;background:var(--ko);color:var(--k);~s;~w}
.dsd-status::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
.dsd-status[data-state=unsaved]{background:var(--wo);color:var(--w)}
.dsd-main{~l;display:grid;min-height:0}
.dsd-main[data-start=closed]>.dsd-side:not(.dsd-right),.dsd-main[data-end=closed]>.dsd-right,.dsd-main[data-start=closed]>.dsd-splitter:nth-child(2),.dsd-main[data-end=closed]>.dsd-splitter:nth-child(4){visibility:hidden;~v}
.dsd-splitter{background:linear-gradient(var(--l),var(--l)) center/1px 100% no-repeat;cursor:col-resize;~y}
.dsd-splitter:focus-visible{outline:2px solid var(--a);outline-offset:-2px;background-color:var(--ao)}
.dsd-side{~d;~k;min-height:0;min-width:0;overflow:auto;~b;container-type:inline-size;~l;border-radius:var(--ds-radius-lg);box-shadow:var(--pp)}
.dsd-side-tabs{~d;gap:2px;padding:6px 8px 0;~e;flex:none;overflow-x:auto;scrollbar-width:none}.dsd-root .dsd-tabs::-webkit-scrollbar{display:none}
.dsd-side:not(.dsd-right){overflow:auto}
.dsd-toolbox,.dsd-layers{flex:none}
.dsd-layers{border-block-end:0}
.dsd-toolbox>.dsd-group>.dsd-group-head,.dsd-layers>.dsd-group>.dsd-group-head{~t;~m;~z;text-transform:uppercase;letter-spacing:.07em}
.dsd-layers>.dsd-group>.dsd-group-body{padding-inline:6px}
.dsd-fill{flex:1 1 auto;min-height:0;~d;~k}
.dsd-fill[hidden]{display:none}
.dsd-fill .dsd-json,.dsd-fill .dsd-sample-json{flex:1 1 auto;min-height:160px;resize:none;width:auto;align-self:stretch}
.dsd-json-head{flex:none;padding-block-end:6px}
.dsd-json-body{flex:1 1 auto;min-height:0;~d;gap:8px}
.dsd-json-outline{flex:none;width:180px;min-height:0;overflow:auto;~d;~k;gap:4px}
.dsd-json-outline h3{margin:0 0 4px;~z;~m;~c;text-transform:uppercase;letter-spacing:.07em}
.dsd-json-outline ul{~i;margin:0;padding:0;~d;~k;gap:2px}
.dsd-json-outline-item{~d;~k;gap:0;width:100%;padding:4px 8px;text-align:start;~z}
@container (max-width:480px){.dsd-json-body{~k}.dsd-json-outline{width:auto;max-height:30%}.dsd-panel .dsd-json-body textarea.dsd-json{width:auto}}
.dsd-fill>.dsd-group[data-open=true]:first-child{flex:1 0 auto;~d;~k}
.dsd-fill>.dsd-group[data-open=true]:first-child>.dsd-group-body{flex:1 1 auto;min-height:0;~d;~k}
.dsd-root .dsd-panel .dsd-group-body textarea{width:100%;margin-inline:0}
.dsd-fill .dsd-empty{flex:1;~q}
.dsd-scrim{~p;inset:0;z-index:15;background:#10182859}
.dsd-panel{padding:12px;~e}
.dsd-panel h2{margin:0 0 10px;~z;~m;text-transform:uppercase;letter-spacing:.07em;~c}
.dsd-panel h3{margin:14px 0 8px;~s;~m;~t}
.dsd-tabs{~d;gap:2px;padding:6px 8px 0;~e;flex:none;overflow-x:auto;scrollbar-width:none}.dsd-root .dsd-tabs::-webkit-scrollbar{display:none}
.dsd-tab{~f;flex:1 1 auto;~q;~a;gap:6px;padding:7px 4px;border:0;border-block-end:2px solid transparent;background:transparent;~c;font:inherit;~w;~n;~u;border-radius:6px 6px 0 0}
.dsd-tab[aria-selected=true]{~t;border-block-end-color:var(--a)}
.dsd-chip-tag[data-position=fixed]{background:var(--ds-binding-container);color:var(--ds-on-binding-container)}
.dsd-note{padding:6px 12px;background:var(--wo);color:var(--w);~s}
.dsd-cond{display:inline-grid;place-items:center;color:var(--w);flex:none}
.dsd-ghost{~f;~a;gap:8px;height:32px;padding:0 12px;border:1px solid var(--a);~r;~b;color:var(--as);~w;box-shadow:var(--pp);cursor:grabbing;~n}
.dsd-dragging,.dsd-dragging *{cursor:grabbing!important;user-select:none}
.dsd-canvas[data-drop=refused]{box-shadow:inset 0 0 0 2px #fda29b;cursor:not-allowed}
.dsd-drop-hint{position:sticky;bottom:12px;inset-inline:0;margin:0 auto;width:max-content;max-width:90%;padding:6px 12px;border-radius:999px;background:#101828;color:#fff;~s;~w;z-index:6;~j}
.dsd-bottom-drawer{~p;inset-inline-start:50%;bottom:12px;transform:translateX(-50%);~d;~k;align-items:center;gap:0;z-index:4;~j;max-width:min(560px,calc(100% - 32px))}
.dsd-bottom-drawer>*{pointer-events:auto}
.dsd-bottom-pill{~f;~a;gap:6px;height:30px;padding:0 14px;border-radius:999px;border:1px solid var(--ls);~b;~t;box-shadow:var(--pp);font:inherit;~w;~u}
.dsd-bottom-pill[data-tone=danger]{border-color:var(--d);color:var(--d)}
.dsd-bottom-pill[data-tone=warning]{border-color:var(--w);color:var(--w)}
.dsd-bottom-panel{~d;~k;width:min(560px,90vw);max-height:40vh;margin-block-end:8px;border:1px solid var(--l);border-radius:var(--ds-radius-lg);~b;box-shadow:var(--pp);overflow:hidden}
.dsd-bottom-tabs{~d;flex:none;border-block-end:1px solid var(--l)}
.dsd-bottom-tab{~f;flex:1 1 auto;~q;~a;padding:7px 6px;border:0;border-block-end:2px solid transparent;background:transparent;~c;font:inherit;~w;~u}
.dsd-bottom-tab[aria-selected=true]{~t;border-block-end-color:var(--a)}
.dsd-bottom-body{flex:1 1 auto;min-height:0;overflow:auto;padding:8px 10px}
.dsd-bottom-pre{margin:0;font:11px/1.5 var(--ds-font-mono);white-space:pre-wrap;word-break:break-word}
.dsd-sr,.dsd-live,.dsd-group-body>div>h3:first-child,.dsd-group-body>h3:first-child,.dsd-group-body>section>h3:first-child{~p;width:1px;height:1px;~v;clip:rect(0 0 0 0);margin:0;~n}
.dsd-empty{~d;~k;~a;gap:6px;padding:28px 16px;~c;text-align:center;~s}
.dsd-empty strong{~t;font-size:13px}
.dsd-muted{~c;~z}
.dsd-warn{color:var(--w)}
@media (pointer:coarse){.dsd-ibtn{width:36px;height:36px}.dsd-btn,.dsd-tool,.dsd-tab,.dsd-row{min-height:40px}.dsd-handle{width:16px;height:16px;margin:-8px}.dsd-root input,.dsd-root select{min-height:36px}}
@media (max-width:700px){.dsd-toolbar-row{gap:6px}.dsd-toolbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding-inline:max(8px,env(safe-area-inset-left))}.dsd-toolbar>*{flex:none}.dsd-spacer{flex:0 0 4px}}
@media (max-width:900px){
.dsd-status{font-size:0;padding:5px 7px;gap:0}
.dsd-seg-item span{display:none}
.dsd-seg-item{padding:3px 8px}
.dsd-toolbar{gap:4px;padding:0 8px}
.dsd-sep{margin-inline:2px}
.dsd-main{grid-template-columns:minmax(0,1fr)!important}
.dsd-main .dsd-splitter{display:none}
.dsd-side{~p;z-index:20;top:0;bottom:0;width:min(88vw,340px);box-shadow:var(--pp);inset-inline-start:0;border-inline-end:1px solid var(--l)}
.dsd-side.dsd-right{inset-inline-start:auto;inset-inline-end:0;border-inline-end:0;border-inline-start:1px solid var(--l)}
.dsd-main[data-start=closed] .dsd-side:not(.dsd-right),.dsd-main[data-end=closed] .dsd-right{display:none}
.dsd-workspace{grid-column:1}
.dsd-main[data-start=open] .dsd-bottom-drawer,.dsd-main[data-end=open] .dsd-bottom-drawer{display:none}
}
`;
const SCROLL = `
@supports not selector(::-webkit-scrollbar){.dsd-root *{scrollbar-width:thin;scrollbar-color:#98a2b3 transparent}}
.dsd-root ::-webkit-scrollbar{width:5px;height:5px}
.dsd-root ::-webkit-scrollbar-track{background:transparent}
.dsd-root ::-webkit-scrollbar-thumb{background:#98a2b3;border-radius:3px}
.dsd-root ::-webkit-scrollbar-corner{background:transparent}
`;
const TOOLS = `
.dsd-tools{display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:4px}
.dsd-tool{justify-content:flex-start;gap:8px;padding:0 10px;height:32px;~s;~n;~y;box-shadow:none;border-color:var(--l)}
.dsd-tool .dsd-icon{~c;}
.dsd-tool:hover:not(:disabled){border-color:var(--al);~o}
.dsd-asset-search{~d;~a;gap:6px;padding:8px 12px;~e}
.dsd-asset-search input{flex:1;min-width:0;height:28px;padding:0 8px;border:1px solid var(--ls);border-radius:var(--r);background:var(--p);color:var(--t);font:inherit}
.dsd-asset-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;padding:10px 12px}
.dsd-asset-card{~d;flex-direction:column;align-items:flex-start;gap:4px;padding:8px;~s;~n;~y;box-shadow:none;border:1px solid var(--l);border-radius:var(--r);background:var(--p);text-align:start;overflow:hidden}
.dsd-asset-card:hover:not(:disabled){border-color:var(--al);~o}
.dsd-asset-thumb{display:grid;place-items:center;width:100%;height:56px;border-radius:4px;background:var(--b);~c;overflow:hidden}
.dsd-asset-thumb img{width:100%;height:100%;object-fit:cover}
.dsd-asset-name{width:100%;font-weight:500;~v;text-overflow:ellipsis}
.dsd-asset-meta{~c;font-size:11px}
.dsd-pages-zone+.dsd-pages-zone{margin-block-start:10px}
.dsd-pages-row{width:100%;cursor:pointer;border:1px solid transparent;background:transparent}
.dsd-pages-row[aria-selected=true]{~o;border-color:var(--al)}
.dsd-pages-row .dsd-asset-meta{margin-inline-start:auto}
.dsd-bind-workbench{display:flex;flex-direction:column;gap:6px}
.dsd-bind-list{padding:0 12px 10px}
.dsd-bind-key{display:flex;flex-direction:column}
.dsd-bind-row{width:100%;cursor:pointer;border:1px solid transparent;background:transparent}
.dsd-bind-row .dsd-asset-meta{margin-inline-start:auto}
.dsd-bind-detail{display:flex;flex-direction:column;gap:6px;padding:4px 6px 8px 28px}
.dsd-bind-locations{display:flex;flex-direction:column;gap:4px;margin:0;padding:0;list-style:none}
.dsd-bind-locations .dsd-btn{width:100%;justify-content:flex-start}
.dsd-tree{~i;margin:0;padding:0}
.dsd-tree .dsd-tree{margin-inline-start:6px;padding-inline-start:3px;border-inline-start:1px solid var(--l)}
.dsd-row{~l;~d;gap:6px;~a;min-height:28px;padding:2px 4px 2px 6px;~r;~t;cursor:default;border:1px solid transparent}
.dsd-row[aria-selected=true]{~o;border-color:var(--al)}
.dsd-row.dsd-hidden{opacity:.6}
.dsd-row[data-region]{~c;cursor:pointer}
.dsd-region-row{~c;cursor:default}
.dsd-row[data-table-row]{~c;cursor:pointer}
.dsd-row[data-table-row][aria-pressed=true]{~o;color:var(--as);border-color:var(--al)}
.dsd-brow[data-row-focused=true],.dsd-footer-row[data-row-focused=true]{outline:2px solid var(--a);outline-offset:2px}
.dsd-row[data-region][aria-pressed=true]{~o;color:var(--as);border-color:var(--al)}
.dsd-row .dsd-grip{display:grid;place-items:center;cursor:grab;~y;color:var(--f)}
.dsd-row-icon{~c;display:grid;place-items:center}
.dsd-row[aria-selected=true] .dsd-row-icon{color:var(--a)}
.dsd-row-name{flex:1;min-width:0;~v;text-overflow:ellipsis;~n}
.dsd-row-act{width:24px;height:24px}
.dsd-toolbox .dsd-group .dsd-group:last-child,.dsd-layers .dsd-region-group,.dsd-layers>.dsd-group,.dsd-side .dsd-layers{border-block-end:0}
.dsd-region-head{padding:6px 4px;~z;text-transform:uppercase;letter-spacing:.06em;border-radius:var(--r)}
.dsd-region-head[aria-pressed=true]{~o;color:var(--as)}
.dsd-region-group>.dsd-group-body{padding:0 0 6px}
.dsd-drop-before{box-shadow:inset 0 2px 0 var(--a)}
.dsd-drop-after{box-shadow:inset 0 -2px 0 var(--a)}
.dsd-drop-inside{box-shadow:inset 0 0 0 2px var(--a);~o}
`;
const CANVAS = `
.dsd-workspace{~l;display:grid;grid-template:22px minmax(0,1fr)/22px minmax(0,1fr);min-width:0;min-height:0;direction:ltr;~b}
.dsd-ruler-corner{~h;border-inline-end:1px solid var(--l);~e}
.dsd-ruler{display:block;~h;~v;font:10px var(--ds-font-sans);~c;user-select:none}
.dsd-ruler-x{~e}
.dsd-ruler-y{border-inline-end:1px solid var(--l)}
.dsd-ruler-page{fill:#fff}
.dsd-ruler-range{fill:#4f46e52e}
.dsd-ruler-marker{stroke:#f04438;stroke-width:1;shape-rendering:crispEdges}
.dsd-ruler-marker-label{fill:#fff;font-size:10px;~m}
.dsd-ruler-ticks{stroke:var(--f);stroke-width:1;fill:none;shape-rendering:crispEdges}
.dsd-ruler-label{fill:var(--m);font-size:10px}
.dsd-root[dir=rtl] .dsd-canvas{direction:rtl}
.dsd-canvas{~l;scrollbar-gutter:stable;min-height:0;padding:28px 8px 64px;background-color:#e8eaef;}
.dsd-canvas>div{margin-inline:auto}
.dsd-canvas>.dsd-note{margin:-28px -8px 20px;position:sticky;top:-28px;z-index:3}
.dsd-stage{~l;transform-origin:0 0;width:max-content}
.dsd-stage>div:first-child{filter:drop-shadow(0 4px 12px #1018283d);background:#fff}
.dsd-stage iframe{display:block;border:0;background:transparent}
.dsd-overlay{~p;inset:0;~j}
.dsd-sel{~p;border:1.5px solid var(--a);background:#3b5bfd12}
.dsd-hover{~p;border:1px dashed var(--a);background:#3b5bfd0a}
.dsd-col-band{~p;background:#3b5bfd0f;border-inline:1px dashed var(--a)}
.dsd-col-sel{~p;border:2px solid var(--d);background:#d92d201a}
.dsd-indicator{~p;background:var(--a);border-radius:2px;box-shadow:0 0 0 2px #3b5bfd40}
.dsd-guide{~p;background:#f04438;box-shadow:0 0 0 .5px #f0443859;~j;z-index:3}
.dsd-frame{~p;border:1.5px solid var(--a);background:#3b5bfd12;pointer-events:auto;cursor:move;~y}
.dsd-handle{~p;width:9px;height:9px;margin:-4.5px;background:#fff;border:1.5px solid var(--a);border-radius:2px;pointer-events:auto;~y}
.dsd-rotate{~p;left:50%;top:-26px;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:#fff;border:1.5px solid var(--a);cursor:grab;pointer-events:auto;~y}
.dsd-bind-pop{position:fixed;z-index:30;width:260px;max-height:300px;~d;~k;~b;border:1px solid var(--ls);border-radius:8px;box-shadow:var(--pp);~v}
.dsd-bind-pop h3{margin:0;padding:8px 10px;~z;~m;~c;text-transform:uppercase;letter-spacing:.06em;~e}
.dsd-bind-pop ul{margin:0;padding:4px;~i;overflow:auto}
.dsd-bind-pop li button{~d;~a;gap:8px;width:100%;padding:5px 8px;border:0;border-radius:5px;background:transparent;~t;font:inherit;~s;text-align:start;~u}
.dsd-bind-pop li button:hover,.dsd-bind-pop li button:focus-visible{~o}
.dsd-bind-pop li span{margin-inline-start:auto;~c}
.dsd-bind-pop p{margin:0;padding:10px;~c;~s}
.dsd-move-handle{~p;top:-21px;inset-inline-start:-1px;padding:1px 7px;background:var(--a);color:#fff;border-radius:4px 4px 0 0;~z;~w;cursor:grab;pointer-events:auto;~y;~n}
.dsd-canvas-empty{~p;inset:0;~d;~q;align-items:flex-start;padding-top:120px;~j;z-index:2}
.dsd-canvas-empty .dsd-empty{padding:22px 28px;~b;border:1px dashed var(--ls);border-radius:10px;box-shadow:var(--sh)}
`;
const FORMS = `
.dsd-panel table{width:100%;border-collapse:collapse;~s}
.dsd-panel th,.dsd-panel td{padding:4px 6px;text-align:start;~e}
.dsd-panel textarea{width:100%}
.dsd-panel>label,.dsd-group-body>label,[data-testid=publish-form]>label{~d;~k;gap:4px;margin-block-end:8px;~c;~s}
.dsd-panel>label input,.dsd-panel>label select,.dsd-panel>label textarea,.dsd-group-body>label input,.dsd-group-body>label textarea,[data-testid=publish-form]>label input,[data-testid=publish-form]>label select,[data-testid=publish-form]>label textarea{width:100%}
.dsd-btnrow{~d;gap:6px;~x;~a;margin-block:8px}
.dsd-btnrow>.dsd-btn{height:30px;min-height:30px;padding-block:0;margin:0!important;~a;~q}
.dsd-primary:not(:disabled){background:var(--a);border-color:var(--as);color:#fff}
.dsd-primary:hover:not(:disabled){background:var(--as);border-color:var(--as);color:#fff}
.dsd-primary:disabled{background:var(--p2);color:var(--m)}
.dsd-alert,.dsd-error[role=alert],div.dsd-error{margin-block:8px;padding:8px 10px;border:1px solid #fda29b;~r;background:var(--do);color:var(--d);~s}
.dsd-paths{~i;margin:6px 0;padding:0!important;~d;~k;gap:2px}
.dsd-diag .dsd-btn{min-height:20px;padding:0 8px;~z;text-transform:capitalize}
.dsd-diag-path{flex-basis:100%;~c;overflow-wrap:anywhere}
.dsd-library{~i;margin:8px 0;padding:0!important;~d;~k;gap:8px}
.dsd-pins{~i;margin:8px 0 0;padding:0}
.dsd-pins>li{padding-block:10px}
.dsd-pins>li+li{border-block-start:1px solid var(--l)}
.dsd-pins>li:first-child{padding-block-start:0}
.dsd-pin-actions{~d;justify-content:space-between;gap:6px;~x;margin-block:6px}
.dsd-pin-actions>.dsd-btn{flex:1 1 auto;min-height:30px;padding-inline:8px;~q}
.dsd-history-list{~i;margin:0;padding:10px 12px;display:grid;gap:8px}
.dsd-history-row{~d;~a;justify-content:space-between;gap:10px;padding:8px 10px;border:1px solid var(--l);border-radius:var(--r);background:var(--p)}
.dsd-history-info{~d;~k;gap:2px;min-width:0}
.dsd-history-time{~c;~z}
.dsd-history-notes{~c;~z}
.dsd-range{~d;~a;gap:10px;min-height:28px}
.dsd-root .dsd-range input[type=range]{appearance:none;flex:1 1 auto;min-width:0;height:4px!important;min-height:4px!important;padding:0!important;border:0!important;border-radius:2px;cursor:pointer}
.dsd-range input[type=range]::-webkit-slider-runnable-track{height:4px;background:transparent}
.dsd-range input[type=range]::-webkit-slider-thumb{appearance:none;width:16px;height:16px;margin-top:-6px;border-radius:50%;~b;border:2px solid var(--a);box-shadow:var(--sh)}
.dsd-range input[type=range]::-moz-range-track{height:4px;background:transparent}
.dsd-range input[type=range]::-moz-range-thumb{width:12px;height:12px;border-radius:50%;~b;border:2px solid var(--a);box-shadow:var(--sh)}
.dsd-range input[type=range]:focus-visible{outline:2px solid var(--al);outline-offset:6px}
.dsd-range input[type=range]:disabled{opacity:.45;cursor:default}
.dsd-range output{min-width:34px;text-align:end;~t;~s}
.dsd-tooltip{position:fixed;z-index:40;width:max-content;max-width:260px;padding:5px 9px;border-radius:6px;background:#101828;color:#fff;font-size:12px;line-height:1.35;font-weight:500;box-shadow:var(--pp);pointer-events:none;transform:translateX(-50%);overflow-wrap:anywhere}
.dsd-tooltip[data-above=true]{transform:translate(-50%,-100%)}
.dsd-action{height:30px;min-height:30px;padding-inline:12px}
.dsd-submit-error{align-self:center;color:var(--d);white-space:nowrap}
.dsd-modal{position:fixed;inset:0;z-index:35;~d;~q;align-items:center;padding:24px;background:#10182873}
.dsd-modal-card{~d;~k;width:min(1000px,100%);height:min(94vh,100%);~b;border-radius:12px;box-shadow:var(--pp);~v}
.dsd-modal-head{~d;~a;gap:12px;padding:10px 16px;~e;flex:none}
.dsd-modal-head h2{~z;~m;~c;text-transform:uppercase;letter-spacing:.07em;margin:0}
.dsd-modal-slot{flex:1 1 auto;min-height:0;overflow:auto;~d}
.dsd-preview-stage-wrap{flex:none;margin:auto}
.dsd-modal-frame{border:0;background:#e6e6e6}
.dsd-preview-stage{display:block}
.dsd-modal .dsd-alert{margin:12px 16px 0;flex:none;max-height:40%;overflow:auto}
.dsd-route{grid-column:1/-1;grid-row:1/-1;~d;~k;min-height:0;~b;z-index:2}
.dsd-route-head{~d;~a;gap:8px;padding:10px 16px;border-block-end:1px solid var(--l);flex:none}
.dsd-route-head h2{~z;~m;~c;text-transform:uppercase;letter-spacing:.07em;margin:0}
.dsd-route-body{flex:1 1 auto;min-height:0;overflow:auto;padding:16px}
.dsd-diag-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px;align-content:start}
.dsd-diag-card{display:grid;gap:6px;padding:12px;~B;border-radius:var(--ds-radius-lg);~b}
.dsd-diag-card[data-severity=error]{border-color:var(--d)}
.dsd-diag-card[data-severity=warning]{border-color:var(--w)}
.dsd-diag-card-message{margin:0;~t;~w}
.dsd-diag-card-location{margin:0;font:12px var(--ds-font-mono)}
.dsd-catalog-body{~d;flex:1 1 auto;min-height:0}
.dsd-catalog-list{width:260px;flex:none;~d;~k;min-height:0;overflow:auto;border-inline-end:1px solid var(--l);padding:10px}
.dsd-catalog-list input[type=search]{width:100%;margin-block-end:8px}
.dsd-catalog-group h3{margin:10px 0 4px;~z;~m;~c;text-transform:uppercase;letter-spacing:.07em}
.dsd-catalog-items{~i;margin:0;padding:0;~d;~k;gap:2px}
.dsd-catalog-item{~f;~a;gap:8px;width:100%;padding:6px 8px;border:0;border-radius:6px;background:transparent;~t;font:inherit;~u;text-align:start}
.dsd-catalog-item:hover{~g}
.dsd-catalog-item[aria-pressed=true]{~o;color:var(--as)}
.dsd-catalog-detail{flex:1 1 auto;min-height:0;overflow:auto;padding:16px}
.dsd-catalog-detail h3{~d;~a;gap:8px;margin:0 0 8px}
.dsd-catalog-detail h4{margin:16px 0 6px;~z;~m;~c;text-transform:uppercase;letter-spacing:.07em}
.dsd-catalog-settings{~i;margin:0;padding:0;~d;~k;gap:4px}
.dsd-catalog-settings li{~d;~a;justify-content:space-between;gap:8px;padding:4px 0;border-block-end:1px solid var(--l)}
@media (max-width:700px){.dsd-modal{padding:0}.dsd-modal-card{height:100%;border-radius:0}.dsd-catalog-body{~k}.dsd-catalog-list{width:100%;max-height:40%;border-inline-end:0;border-block-end:1px solid var(--l)}}
.dsd-suggest{~d;~x;~a;gap:4px;margin-block-end:8px}
.dsd-chip-btn{min-height:24px;padding:0 8px;~s}
.dsd-library>li{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:8px;align-items:end;padding:10px;~B;border-radius:8px;~b}
.dsd-library>li>strong,.dsd-library>li>p,.dsd-library>li>ul{grid-column:1/-1;margin:0}
.dsd-root .dsd-library>li>label{~d;~k;gap:4px;margin:0!important;~c;~s;min-width:0}
.dsd-library>li>.dsd-btn,.dsd-library>li .dsd-select{height:30px;min-height:30px;box-sizing:border-box}
.dsd-versions{~i;padding:0!important;~d;~k;gap:2px;~s;~c}
.dsd-versions li{~d;gap:8px;~a;justify-content:space-between}
.dsd-panel>.dsd-group{margin-inline:-12px}
.dsd-toolbox>.dsd-group{border-block-end:0}
.dsd-toolbox>.dsd-group .dsd-group-body{padding-block-start:0}
.dsd-toolbox .dsd-group-body{padding-inline:8px}
.dsd-panel>.dsd-group:last-child{border-block-end:0}
.dsd-group-body[hidden]{display:none}
.dsd-group{~e}
.dsd-group-head{~d;~a;gap:6px;width:100%;padding:9px 12px;border:0;background:transparent;~t;font:inherit;~s;~m;text-align:start;~u}
.dsd-group-head .dsd-icon{~c}
.dsd-group-body{padding:2px 12px 12px}
.dsd-json,.dsd-sample-json{width:100%;min-height:320px;font:12px/1.5 var(--ds-font-mono);resize:vertical;~h}
.dsd-diag{margin:0;padding:0;~i;~d;~k;gap:6px}
.dsd-diag li{~d;~x;gap:4px 8px;~a;padding:8px 10px;~B;~r;~h;~s}
.dsd-diag .dsd-sev-error{border-color:var(--d);background:var(--do)}
.dsd-diag .dsd-sev-warning{border-color:var(--w);background:var(--wo)}
.dsd-sev-error{color:var(--d)}
.dsd-sev-warning{color:var(--w)}
.dsd-expr{~d;~k;gap:6px;padding:8px;~B;~r;~h}
.dsd-expr-node{~d;~x;gap:6px;~a}
.dsd-expr-children{flex-basis:100%;padding-inline-start:12px;border-inline-start:2px solid var(--ls)}
.dsd-expr-arg{~d;~x;gap:6px;~a;margin-block:2px}
.dsd-path{~l;~d;~a;min-width:0;gap:4px;padding-inline-start:4px;border-radius:var(--r);background:var(--ds-binding-container);color:var(--ds-on-binding-container)}
.dsd-path>.dsd-icon{flex:none;width:12px;height:12px;color:var(--ds-binding)}
.dsd-path>input{flex:1 1 auto;min-width:0;width:auto;border:0;background:transparent;font:12px var(--ds-font-mono);color:inherit}
.dsd-options{~p;z-index:25;inset-inline-start:0;margin:4px 0 0;padding:4px;~i;max-height:200px;overflow:auto;~b;border:1px solid var(--ls);border-radius:8px;box-shadow:var(--pp);min-width:240px}
.dsd-options li{padding:5px 8px;border-radius:5px;~u}
.dsd-options li[aria-selected=true]{~o}
.dsd-preview{padding:6px 8px;~b;border:1px dashed var(--ls);~r;~s}
.dsd-segment-list{margin:0;padding:0;~i;~d;~k;gap:6px}
.dsd-chip{max-width:100%;~v;text-overflow:ellipsis;~n}
.dsd-rule,.dsd-column,.dsd-footer-row{margin-block:8px;padding:8px;~B;border-radius:8px;~b}
.dsd-column[data-selected=true]{border-color:var(--d);box-shadow:0 0 0 1px var(--d)}
.dsd-footer-cell{~d;~x;gap:6px;~a;margin-block:6px}
.dsd-table-designer label:not(.dsd-check){display:grid;gap:4px;margin-block-end:8px;color:var(--m)}
.dsd-table-designer label select,.dsd-table-designer label input:not([type=checkbox]){width:100%}
.dsd-table-designer .dsd-column,.dsd-table-designer .dsd-brow{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;min-width:0;margin-inline:0}
.dsd-table-designer legend{padding:0 4px;font-weight:600;color:var(--t)}
.dsd-table-session{~d;~a;justify-content:space-between;gap:8px;padding:8px 12px;margin-block-end:8px;background:var(--wo);color:var(--w);border-radius:var(--r);~s}
.dsd-check{display:flex;align-items:center;gap:6px;color:var(--t)}
.dsd-trio{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:8px}
.dsd-trio label{margin:0}
.dsd-column-actions,.dsd-brow-tools{display:flex;flex-wrap:wrap;gap:4px}
.dsd-column-actions .dsd-btn,.dsd-brow-tools .dsd-btn{min-height:24px;padding:0 8px;font-size:12px}
.dsd-more{border-top:1px solid var(--l);padding-top:6px}
.dsd-more>summary{cursor:pointer;color:var(--m);font-weight:600;padding:4px 0}
.dsd-more[open]>summary{margin-block-end:8px}
.dsd-quick{display:grid;gap:8px}
.dsd-quick-toggles{display:flex;gap:16px}
.dsd-quick-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px}
.dsd-quick-grid .dsd-field{margin:0}
.dsd-setup{display:grid;gap:12px}
.dsd-setup-size{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;align-items:end}
.dsd-setup-size .dsd-field{margin:0;min-width:0}
.dsd-setup-size input{width:100%;min-width:0}
.dsd-setup-size .dsd-btn{grid-column:1/-1}
.dsd-templates{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}
.dsd-template{display:grid;justify-items:center;gap:4px;padding:8px 4px;border:1px solid var(--l);border-radius:8px;background:var(--p);color:var(--t);font:inherit;font-size:12px;cursor:pointer}
.dsd-template:hover:not(:disabled){border-color:var(--al);background:var(--ao)}
.dsd-template:focus-visible{outline:2px solid var(--a);outline-offset:1px}
.dsd-brows{display:grid;gap:8px;margin-block-end:8px}
.dsd-brow{padding:8px;border:1px solid var(--l);border-radius:8px}
.dsd-brow-cells{display:grid;gap:6px;overflow-x:auto}
.dsd-bcell{display:grid;gap:3px;min-width:0}
.dsd-bcell label{margin:0;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsd-bcell input{width:100%;min-width:0}
.dsd-bcell-format{min-height:22px;padding:0 6px;font-size:11px}
.dsd-bcell-calc{min-height:28px}
.dsd-cellpanel{display:grid;gap:8px;padding:8px;border-radius:8px;background:var(--p2)}
.dsd-hint{margin:0 0 8px;color:var(--m)}
`;
const BADGE = `
.dsd-badge{~f;~a;~q;flex:none;min-width:16px;height:16px;padding:0 5px;border-radius:var(--ds-radius-full);font-size:11px;font-weight:600;line-height:1;white-space:nowrap}
.dsd-badge-numeric{background:var(--ds-primary);color:var(--ds-on-primary)}
.dsd-badge-status{background:var(--ds-surface-container-high);color:var(--ds-on-surface-variant);height:auto;padding:2px 8px}
.dsd-badge-status[data-tone=primary]{background:var(--ds-primary-container);color:var(--ds-on-primary-container)}
.dsd-badge-binding{background:var(--ds-binding-container);color:var(--ds-on-binding-container);height:auto;padding:2px 8px;font-weight:400}
.dsd-badge-binding code{font:inherit;background:none;padding:0;color:inherit}
.dsd-badge-diagnostic{height:auto;padding:2px 8px}
.dsd-badge-diagnostic[data-severity=error]{background:var(--ds-error-container);color:var(--ds-on-error-container)}
.dsd-badge-diagnostic[data-severity=warning]{background:var(--ds-warning-container);color:var(--ds-on-warning-container)}
.dsd-badge-diagnostic[data-severity=info]{background:var(--ds-secondary-container);color:var(--ds-on-secondary-container)}
.dsd-badge-preview{height:auto;padding:2px 8px}
.dsd-badge-preview[data-state=ok]{background:var(--ds-success-container);color:var(--ds-on-success-container)}
.dsd-badge-preview[data-state=unavailable]{background:var(--ds-warning-container);color:var(--ds-on-warning-container)}
.dsd-badge-preview[data-state=invalid],.dsd-badge-preview[data-state=failed]{background:var(--ds-error-container);color:var(--ds-on-error-container)}
.dsd-badge-dot{min-width:0;width:8px;height:8px;padding:0;background:transparent}
.dsd-badge-dot>span{width:8px;height:8px;border-radius:50%;background:var(--ds-error)}
`;
const SHORT = {
    a: 'align-items:center',
    c: 'color:var(--m)',
    p: 'position:absolute',
    s: 'font-size:12px',
    t: 'color:var(--t)',
    b: 'background:var(--p)',
    w: 'font-weight:500',
    g: 'background:var(--b)',
    r: 'border-radius:var(--r)',
    h: 'background:var(--p2)',
    e: 'border-block-end:1px solid var(--l)',
    k: 'flex-direction:column',
    z: 'font-size:11px',
    n: 'white-space:nowrap',
    l: 'position:relative',
    x: 'flex-wrap:wrap',
    o: 'background:var(--ao)',
    v: 'overflow:hidden',
    y: 'touch-action:none',
    i: 'list-style:none',
    f: 'display:inline-flex',
    d: 'display:flex',
    q: 'justify-content:center',
    u: 'cursor:pointer',
    m: 'font-weight:600',
    j: 'pointer-events:none',
    B: 'border:1px solid var(--l)',
};
export const DESIGNER_CSS = `${FONT_FACES_CSS}${TOKENS}${BASE}${SCROLL}${SHELL}${TOOLS}${CANVAS}${FORMS}${BADGE}${INSPECTOR_CSS}`.replace(/~(\w)/g, (match, key) => SHORT[key] ?? match);
