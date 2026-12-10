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
            id: 'context-probe-' + tracks.length,
            title: String(title),
            artist: String(detail),
            album: '8SPINE context diagnostic',
            duration: 0,
            albumCover: ''
        });
    }

    add('Module execution successful', 'The searchTracks method is running.');

    if (context === null || context === undefined) {
        add('Context argument', 'not supplied');
    } else {
        add('Context argument', typeof context);
        try {
            const contextKeys = Object.keys(context);
            add('Context property names', contextKeys.length ? contextKeys.join(', ') : '(none)');
            for (let i = 0; i < contextKeys.length && i < 30; i++) {
                const key = contextKeys[i];
                let valueType = 'unavailable';
                try { valueType = typeof context[key]; } catch (error) { valueType = 'throws'; }
                add('context.' + key, valueType);
            }
        } catch (error) {
            add('Context inspection', 'failed: ' + String(error));
        }

        try {
            if (context.settings && typeof context.settings === 'object') {
                const settingKeys = Object.keys(context.settings);
                add('Settings property names', settingKeys.length ? settingKeys.join(', ') : '(none)');
            } else {
                add('Settings object', 'not exposed');
            }
        } catch (error) {
            add('Settings inspection', 'failed: ' + String(error));
        }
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
    version: '1.2.0',
    labels: ['Diagnostic', 'Read Only'],
    description: 'Read-only inspection of the documented context object passed to module methods.',
    searchTracks: searchTracks,
    getTrackStreamUrl: getTrackStreamUrl
};
