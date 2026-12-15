import { createDiagnostic } from '../diagnostics.js';
import { parseExpression } from '../expr/parse.js';
import { appendPointer } from '../pointer.js';
export function deeper(context, alias) {
    return {
        depth: context.depth + 1,
        index: true,
        rows: true,
        props: context.props,
        aliases: alias === undefined ? context.aliases : new Set([...context.aliases, alias]),
    };
}
export function checkExpression(check, input, pointer, context) {
    const parsed = parseExpression(input, { limits: check.limits, basePath: pointer });
    for (const diagnostic of parsed.diagnostics)
        check.collector.add(diagnostic);
    if (parsed.expression === undefined)
        return;
    const pending = [
        { node: parsed.expression.root, context },
    ];
    for (let next = pending.pop(); next !== undefined; next = pending.pop()) {
        const { node } = next;
        if (node.kind === 'literal')
            continue;
        if (node.kind === 'path') {
            reportScope(check, node, next.context);
            if (node.fallback !== undefined)
                pending.push({ node: node.fallback, context: next.context });
            continue;
        }
        if (node.fn === 'format') {
            const name = node.args[0];
            if (check.knownFormatters !== undefined &&
                name?.kind === 'literal' &&
                typeof name.value === 'string' &&
                !check.knownFormatters.has(name.value)) {
                check.collector.add(createDiagnostic('UNKNOWN_FORMATTER', 'warning', `unknown formatter "${name.value}"`, appendPointer(node.pointer, 'args')));
            }
        }
        for (const arg of node.args)
            pending.push({ node: arg, context: next.context });
        if (node.of !== undefined)
            pending.push({ node: node.of, context: deeper(next.context) });
    }
}
function reportScope(check, node, context) {
    const problem = scopeProblem(node.base, node.parents, node.alias, context);
    if (problem === undefined)
        return;
    check.collector.add(createDiagnostic('SCOPE_VIOLATION', 'error', `"${node.source}" ${problem}`, node.pointer));
}
function scopeProblem(base, parents, alias, context) {
    if (parents > context.depth)
        return 'climbs above the outermost scope';
    if (base === 'props' && !context.props)
        return 'uses $props outside a component';
    if (base === 'index' && !context.index)
        return 'uses $index outside a repeater or table row';
    if (base === 'count' && !context.index && !context.rows) {
        return 'uses $count outside a repeater or table';
    }
    if (base === 'rows' && !context.rows)
        return 'uses $rows outside a repeater or table';
    if (base === 'alias' && (alias === undefined || !context.aliases.has(alias))) {
        return `uses the alias "${alias ?? ''}" that no enclosing repeater declares`;
    }
    return undefined;
}
