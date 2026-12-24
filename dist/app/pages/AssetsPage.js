import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { ConfiguredButton } from '../buttons.js';
function toDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            resolve(typeof reader.result === 'string' ? reader.result : '');
        };
        reader.onerror = () => {
            reject(reader.error ?? new Error('file read failed'));
        };
        reader.readAsDataURL(file);
    });
}
export function AssetsPage(props) {
    const { config, adapter } = props;
    const [assets, setAssets] = useState();
    const [message, setMessage] = useState('');
    const refresh = () => {
        adapter.listAssets().then(setAssets, () => {
            setMessage('Could not load assets');
        });
    };
    useEffect(refresh, []);
    const upload = (file) => {
        toDataUrl(file)
            .then((dataUrl) => adapter.uploadAsset(file.name, dataUrl))
            .then(() => {
            setMessage(`Uploaded ${file.name}`);
            refresh();
        }, () => {
            setMessage('Upload failed');
        });
    };
    const remove = (id) => {
        adapter.deleteAsset(id).then(refresh, () => {
            setMessage('Could not delete the asset');
        });
    };
    const copy = (id) => {
        navigator.clipboard.writeText(`asset:${id}`).then(() => {
            setMessage(`Copied asset:${id}`);
        }, () => {
            setMessage(`asset:${id}`);
        });
    };
    return (_jsxs("main", { className: "dsa-page", children: [_jsxs("header", { className: "dsa-page-head", children: [_jsx("h1", { children: "Assets" }), _jsx(ConfiguredButton, { config: config.buttons?.uploadAsset, fallbackLabel: "Upload image", onClick: () => {
                            document.getElementById('dsa-asset-input')?.click();
                        } }), _jsx("input", { id: "dsa-asset-input", type: "file", hidden: true, accept: "image/png,image/jpeg,image/gif,image/webp", onChange: (event) => {
                            const file = event.target.files?.[0];
                            if (file !== undefined)
                                upload(file);
                            event.target.value = '';
                        } })] }), message !== '' ? _jsx("p", { role: "status", children: message }) : null, assets?.length === 0 ? _jsx("p", { role: "status", children: "No images yet" }) : null, _jsx("ul", { className: "dsa-cards", children: assets?.map(({ id, url, size }) => (_jsxs("li", { className: "dsa-card", children: [_jsx("img", { src: url, alt: id }), _jsx("strong", { children: id }), _jsxs("span", { children: [Math.ceil(size / 1024), " KB"] }), _jsxs("div", { children: [_jsx("button", { type: "button", onClick: () => {
                                        copy(id);
                                    }, children: "Copy reference" }), _jsx(ConfiguredButton, { config: config.buttons?.delete, fallbackLabel: "Delete", onClick: () => {
                                        remove(id);
                                    } })] })] }, id))) })] }));
}
