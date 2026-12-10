/* @8spine-meta
 * type: MODULE
 * category: modules
 * featured: false
 * trusted: false
 * nsfw: false
 */

async function searchTracks(query, limit, context) {
    const tracks = [];
    function add(title, detail) {
        tracks.push({
            id: 'interface-probe-' + tracks.length,
            title: String(title),
            artist: String(detail),
            album: '8SPINE interface diagnostic',
            duration: 0,
            albumCover: ''
        });
    }

    add('Module execution successful', 'Read-only interface inspection.');

    function inspectObject(label, value) {
        if (value === null || value === undefined) {
            add(label, 'not available');
            return;
        }
        add(label, typeof value);
        try {
            const keys = Object.keys(value);
            add(label + ' property names', keys.length ? keys.join(', ') : '(none)');
            for (let i = 0; i < keys.length && i < 40; i++) {
                const key = keys[i];
                let kind = 'unavailable';
                try {
                    const item = value[key];
                    kind = typeof item;
                    if (item === null) kind = 'null';
                } catch (error) {
                    kind = 'throws';
                }
                add(label + '.' + key, kind);
            }
        } catch (error) {
            add(label + ' inspection', 'failed: ' + String(error));
        }
    }

    if (context === null || context === undefined) {
        add('Context argument', 'not supplied');
    } else {
        add('Context argument', typeof context);
        inspectObject('context.fileSystem', context.fileSystem);
        inspectObject('context.settings', context.settings);
        inspectObject('context.signal', context.signal);
    }

    return { tracks: tracks, total: tracks.length };
}

async function getTrackStreamUrl(trackId, preferredQuality, context) {
    throw new Error('This is a diagnostic-only module and has no audio streams.');
}

return {
    id: 'eightspine-storage-probe',
    name: '8SPINE Storage Probe',
    author: 'OpenAI',
    version: '1.3.0',
    labels: ['Diagnostic', 'Read Only'],
    description: 'Read-only inspection of property names and value types on documented module context interfaces.',
    searchTracks: searchTracks,
    getTrackStreamUrl: getTrackStreamUrl
};
