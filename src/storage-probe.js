/* @8spine-meta
 * type: MODULE
 * category: modules
 * featured: false
 * trusted: false
 * nsfw: false
 */

async function searchTracks(query, limit) {
    const tracks = [{
        id: 'storage-probe-v1',
        title: '8SPINE module execution successful',
        artist: 'Storage Probe',
        album: 'Safe interface test',
        duration: 0,
        albumCover: ''
    }];

    return {
        tracks: tracks,
        total: tracks.length
    };
}

async function getTrackStreamUrl(trackId, preferredQuality, context) {
    throw new Error('This is a diagnostic module and has no audio streams.');
}

return {
    id: 'eightspine-storage-probe',
    name: '8SPINE Storage Probe',
    author: 'OpenAI',
    version: '1.1.0',
    labels: ['Diagnostic', 'Read Only'],
    description: 'Minimal compatibility test using only the documented 8SPINE module interface.',
    searchTracks: searchTracks,
    getTrackStreamUrl: getTrackStreamUrl
};
