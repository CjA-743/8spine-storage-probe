// @8spine-export STORAGE_PROBE
/* @8spine-meta
 * type: MODULE
 * category: modules
 * featured: false
 * trusted: false
 * nsfw: false
 */

function buildDiagnosticTrack(id, title, detail) {
    return {
        id: id,
        title: title,
        artist: detail,
        album: '8SPINE runtime diagnostic',
        duration: 0,
        albumCover: ''
    };
}

async function searchTracks(query, limit = 60, context) {
    const tracks = [];
    const maxRows = Math.min(Math.max(Number(limit) || 60, 1), 80);

    function add(title, detail) {
        if (tracks.length < maxRows) {
            tracks.push(buildDiagnosticTrack(
                'probe-' + tracks.length,
                String(title),
                String(detail)
            ));
        }
    }

    function check(label, fn) {
        try {
            add(label, fn());
        } catch (error) {
            add(label, 'throws: ' + String(error));
        }
    }

    let root = null;
    check('globalThis', function () {
        root = typeof globalThis !== 'undefined' ? globalThis : null;
        return root ? 'available' : 'not available';
    });

    add('Diagnostic status', 'Read-only test completed. No storage was changed.');

    // Check only whether common runtime interfaces exist. Do not read user data.
    check('AsyncStorage (global)', function () { return typeof AsyncStorage; });
    check('NativeModules (global)', function () { return typeof NativeModules; });
    check('require (global)', function () { return typeof require; });
    check('__turboModuleProxy (global)', function () { return typeof __turboModuleProxy; });
    check('nativeModuleProxy (global)', function () { return typeof nativeModuleProxy; });
    check('__fbBatchedBridge (global)', function () { return typeof __fbBatchedBridge; });
    check('localStorage (global)', function () { return typeof localStorage; });
    check('indexedDB (global)', function () { return typeof indexedDB; });
    check('fetch (global)', function () { return typeof fetch; });
    check('console (global)', function () { return typeof console; });

    // Inspect global property NAMES only, never values or application storage.
    if (root) {
        let names = [];
        check('Global property names', function () {
            names = Object.getOwnPropertyNames(root).sort();
            return 'listed ' + names.length + ' global names';
        });

        const interesting = names.filter(function (name) {
            return /(storage|native|module|bridge|react|async|file|filesystem|sqlite|realm|database|mmkv|turbo|batched|expo|require|playlist|library|local|persist)/i.test(name);
        });

        add('Relevant global property names', interesting.length ? interesting.join(', ') : '(none found)');

        const props = [
            'AsyncStorage',
            'NativeModules',
            'TurboModuleRegistry',
            '__turboModuleProxy',
            'nativeModuleProxy',
            '__fbBatchedBridge',
            'RN$Bridgeless',
            'HermesInternal'
        ];

        for (let i = 0; i < props.length; i++) {
            const name = props[i];
            check('globalThis.' + name, function () {
                return typeof root[name];
            });
        }
    }

    return {
        tracks: tracks,
        total: tracks.length
    };
}

async function getTrackStreamUrl(trackId, preferredQuality, context) {
    throw new Error('[Storage Probe] This diagnostic-only module does not provide audio streams.');
}

return {
    id: 'eightspine-storage-probe',
    name: '8SPINE Storage Probe',
    author: 'OpenAI',
    version: '1.0.0',
    labels: ['Diagnostic', 'Read Only'],
    description: 'Read-only diagnostic for checking which runtime and storage interfaces a custom module can access.',
    searchTracks: searchTracks,
    getTrackStreamUrl: getTrackStreamUrl
};
